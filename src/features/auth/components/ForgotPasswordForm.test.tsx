import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { RequestPasswordResetMutation, ResetPasswordMutation, VerifyPasswordResetCodeMutation } from '../graphql/auth';
import { ForgotPasswordForm } from './ForgotPasswordForm';

const requestMock: MockedResponse = {
	request: { query: RequestPasswordResetMutation, variables: { input: { memberNick: 'dilnoza' } } },
	result: { data: { requestPasswordReset: { __typename: 'PasswordResetRequested', resendAfterSec: 60, expiresInSec: 300 } } },
};

const verifyMock = (code: string, extra: Partial<MockedResponse> = {}): MockedResponse => ({
	request: { query: VerifyPasswordResetCodeMutation, variables: { input: { memberNick: 'dilnoza', verificationCode: code } } },
	result: { data: { verifyPasswordResetCode: { __typename: 'VerificationPassed', verificationToken: 'reset.jwt', expiresInSec: 900 } } },
	...extra,
});

const resetMock = (extra: Partial<MockedResponse> = {}): MockedResponse => ({
	request: { query: ResetPasswordMutation, variables: { input: { verificationToken: 'reset.jwt', newPassword: 'brand-new-pass' } } },
	result: { data: { resetPassword: { __typename: 'Member', _id: '6ac7992dd87bde19b9216c99', accessToken: 'token-9' } } },
	...extra,
});

const gqlError = (message: string, code: string) => ({ result: { errors: [{ message, extensions: { code } }] } });

const toCode = async (user: ReturnType<typeof userEvent.setup>) => {
	await user.click(screen.getByRole('textbox', { name: 'Nickname' }));
	await user.paste('dilnoza');
	await user.click(screen.getByRole('button', { name: 'Send code' }));
	await user.click(await screen.findByRole('textbox', { name: 'Code' }));
	await user.paste('123456');
	await user.click(screen.getByRole('button', { name: 'Confirm' }));
};

const newPassword = async (user: ReturnType<typeof userEvent.setup>, confirm = 'brand-new-pass') => {
	await user.click(await screen.findByLabelText('New password', { selector: 'input' }));
	await user.paste('brand-new-pass');
	await user.click(screen.getByLabelText('Repeat the new password', { selector: 'input' }));
	await user.paste(confirm);
	await user.click(screen.getByRole('button', { name: 'Save and log in' }));
};

describe('ForgotPasswordForm (D-68)', { timeout: 15_000 }, () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/forgot-password');
	});

	it('checks the nickname before asking the API', async () => {
		renderWithProviders(<ForgotPasswordForm />, { auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await user.click(screen.getByRole('textbox', { name: 'Nickname' }));
		await user.paste('ab');
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		expect(await screen.findByText('Nickname must be 3 to 12 characters.')).toBeInTheDocument();
	});

	it('says the code went to the confirmed phone or email *if* there is one, and counts down', async () => {
		renderWithProviders(<ForgotPasswordForm />, { mocks: [requestMock], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await user.click(screen.getByRole('textbox', { name: 'Nickname' }));
		await user.paste('dilnoza');
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		expect(await screen.findByText(/If @dilnoza has a confirmed phone number or email/)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /Send again in 60 s/ })).toBeDisabled();
	});

	it('resets the password, logs in and goes home', async () => {
		const startSession = vi.fn(async () => undefined);
		renderWithProviders(<ForgotPasswordForm />, {
			mocks: [requestMock, verifyMock('123456'), resetMock()],
			auth: { status: 'guest', startSession },
		});
		const user = userEvent.setup({ delay: null });
		await toCode(user);
		await newPassword(user);

		await waitFor(() => expect(startSession).toHaveBeenCalledWith('token-9'));
		await waitFor(() => expect(mockRouter.asPath).toBe('/'));
	});

	it('the two new passwords must match', async () => {
		renderWithProviders(<ForgotPasswordForm />, { mocks: [requestMock, verifyMock('123456')], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await toCode(user);
		await newPassword(user, 'something-else');

		expect(await screen.findByText('The passwords don’t match.')).toBeInTheDocument();
	});

	it('a wrong code keeps the code step', async () => {
		renderWithProviders(<ForgotPasswordForm />, {
			mocks: [requestMock, verifyMock('123456', gqlError('Wrong or expired code. Check it or request a new one!', 'BAD_REQUEST'))],
			auth: { status: 'guest' },
		});
		await toCode(userEvent.setup({ delay: null }));

		expect(await screen.findByRole('alert')).toHaveTextContent('Wrong or expired code. Check it, or send a new one.');
		expect(screen.getByRole('textbox', { name: 'Code' })).toBeInTheDocument();
	});

	it('an expired token goes back to the nickname, saying why', async () => {
		renderWithProviders(<ForgotPasswordForm />, {
			mocks: [requestMock, verifyMock('123456'), resetMock(gqlError('Your verification has expired. Verify again!', 'BAD_REQUEST'))],
			auth: { status: 'guest' },
		});
		const user = userEvent.setup({ delay: null });
		await toCode(user);
		await newPassword(user);

		expect(await screen.findByRole('alert')).toHaveTextContent('Your confirmation has expired.');
		expect(screen.getByRole('textbox', { name: 'Nickname' })).toBeInTheDocument();
	});
});
