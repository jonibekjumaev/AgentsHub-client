import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { RequestSignupCodeMutation, SignupMutation, VerifySignupCodeMutation } from '../graphql/auth';
import { SignupForm } from './SignupForm';

// These tests cover both channels: Telegram is paused in SIGNUP_CHANNELS (email only), not removed.
vi.mock('../lib/signupChannels', () => ({ SIGNUP_CHANNELS: ['TELEGRAM', 'EMAIL'] }));

const PHONE = '+998901234567';
const TOKEN = 'verification.jwt';

const requestMock = (channel: string, target: string, extra: Partial<MockedResponse> = {}): MockedResponse => ({
	request: { query: RequestSignupCodeMutation, variables: { input: { channel, target } } },
	result: {
		data: {
			requestSignupCode: {
				__typename: 'VerificationCodeSent',
				channel,
				maskedTarget: channel === 'TELEGRAM' ? '+99890***67' : 'd***@bakery.uz',
				resendAfterSec: 60,
				expiresInSec: 300,
			},
		},
	},
	...extra,
});

const verifyMock = (code: string, extra: Partial<MockedResponse> = {}): MockedResponse => ({
	request: {
		query: VerifySignupCodeMutation,
		variables: { input: { channel: 'TELEGRAM', target: PHONE, verificationCode: code } },
	},
	result: { data: { verifySignupCode: { __typename: 'VerificationPassed', verificationToken: TOKEN, expiresInSec: 900 } } },
	...extra,
});

const input = { memberType: 'CREATOR', memberNick: 'nova_labs', memberPassword: 'bakery2026', verificationToken: TOKEN };

const signupMock = (extra: Partial<MockedResponse> = {}): MockedResponse => ({
	request: { query: SignupMutation, variables: { input } },
	result: {
		data: { signup: { __typename: 'Member', _id: '6ac7992dd87bde19b9216c8b', memberType: 'CREATOR', accessToken: 'token-2' } },
	},
	...extra,
});

const gqlError = (message: string, code: string) => ({ result: { errors: [{ message, extensions: { code } }] } });

/** Step 1: the phone number (as people type it), then the code. */
const verifyPhone = async (user: ReturnType<typeof userEvent.setup>, code = '123456') => {
	await user.click(screen.getByRole('textbox', { name: 'Phone number' }));
	await user.paste('+998 90 123-45-67');
	await user.click(screen.getByRole('button', { name: 'Send code' }));
	await user.click(await screen.findByRole('textbox', { name: 'Code' }));
	await user.paste(code);
	await user.click(screen.getByRole('button', { name: 'Confirm' }));
};

/** Step 2: the account. */
const fillAccount = async (user: ReturnType<typeof userEvent.setup>, { role = true } = {}) => {
	if (role) await user.click(await screen.findByRole('radio', { name: /I'm a creator, building agents/ }));
	await user.click(await screen.findByRole('textbox', { name: 'Nickname' }));
	await user.paste('nova_labs');
	await user.click(screen.getByLabelText('Password', { selector: 'input' }));
	await user.paste('bakery2026');
	await user.click(screen.getByRole('button', { name: 'Create account' }));
};

// The first test pays for loading MUI, react-hook-form and zod in this file (~4–5 s on a busy machine).
describe('SignupForm (D-68: verify first, then the account)', { timeout: 15_000 }, () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/signup');
	});

	it('starts with Telegram and checks the phone format before asking the API', async () => {
		renderWithProviders(<SignupForm />, { auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });

		expect(screen.getByRole('button', { name: 'Telegram' })).toHaveAttribute('aria-pressed', 'true');
		await user.click(screen.getByRole('textbox', { name: 'Phone number' }));
		await user.paste('901234567');
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		const phone = screen.getByRole('textbox', { name: 'Phone number' });
		await waitFor(() => expect(phone).toHaveAttribute('aria-invalid', 'true'));
		expect(phone).toHaveAccessibleDescription('Use the international format with country code, e.g. +998901234567.');
		// No mocks: a request would surface as an "unknown" form error.
		expect(screen.queryByText(/Something went wrong/)).not.toBeInTheDocument();
	});

	it('sends the normalized number, says where the code went and counts down to "Send again"', async () => {
		renderWithProviders(<SignupForm />, { mocks: [requestMock('TELEGRAM', PHONE)], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await user.click(screen.getByRole('textbox', { name: 'Phone number' }));
		await user.paste('+998 90 123-45-67');
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		expect(await screen.findByText(/We sent a code to \+99890\*\*\*67 in Telegram/)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /Send again in 60 s/ })).toBeDisabled();
		expect(screen.getByRole('textbox', { name: 'Code' })).toHaveAttribute('autocomplete', 'one-time-code');
	});

	it('switches to email', async () => {
		renderWithProviders(<SignupForm />, { mocks: [requestMock('EMAIL', 'd@bakery.uz')], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await user.click(screen.getByRole('button', { name: 'Email' }));
		await user.click(screen.getByRole('textbox', { name: 'Email' }));
		await user.paste(' D@Bakery.uz ');
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		expect(await screen.findByText(/We sent a code to d\*\*\*@bakery\.uz/)).toBeInTheDocument();
	});

	it('suggests email when the number is not on Telegram', async () => {
		renderWithProviders(<SignupForm />, {
			mocks: [
				requestMock('TELEGRAM', PHONE, gqlError('This phone number is not on Telegram. Choose email instead!', 'BAD_REQUEST')),
			],
			auth: { status: 'guest' },
		});
		const user = userEvent.setup({ delay: null });
		await user.click(screen.getByRole('textbox', { name: 'Phone number' }));
		await user.paste(PHONE);
		await user.click(screen.getByRole('button', { name: 'Send code' }));

		expect(await screen.findByRole('alert')).toHaveTextContent('This number is not on Telegram. Choose email instead.');
	});

	it('shows a wrong code without leaving the code step', async () => {
		renderWithProviders(<SignupForm />, {
			mocks: [
				requestMock('TELEGRAM', PHONE),
				verifyMock('111111', gqlError('Wrong or expired code. Check it or request a new one!', 'BAD_REQUEST')),
			],
			auth: { status: 'guest' },
		});
		await verifyPhone(userEvent.setup({ delay: null }), '111111');

		expect(await screen.findByRole('alert')).toHaveTextContent('Wrong or expired code. Check it, or send a new one.');
		expect(screen.getByRole('textbox', { name: 'Code' })).toBeInTheDocument();
	});

	it('has "Agent creator" picked when the visitor came from "Sell your agent" (?role=CREATOR), and lets them switch', async () => {
		mockRouter.setCurrentUrl('/signup?role=CREATOR');
		renderWithProviders(<SignupForm />, { mocks: [requestMock('TELEGRAM', PHONE), verifyMock('123456')], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);

		const creator = await screen.findByRole('radio', { name: /I'm a creator, building agents/ });
		expect(creator).toBeChecked();
		const client = screen.getByRole('radio', { name: /I'm a client, ordering agents/ });
		await user.click(client);
		expect(client).toBeChecked();
		expect(creator).not.toBeChecked();
	});

	it('requires choosing an account type and sends nothing without it', async () => {
		renderWithProviders(<SignupForm />, { mocks: [requestMock('TELEGRAM', PHONE), verifyMock('123456')], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);
		expect(await screen.findByText('+99890***67 confirmed')).toBeInTheDocument();
		await fillAccount(user, { role: false });

		expect(await screen.findByText('Choose an account type to continue.')).toBeInTheDocument();
		expect(screen.getByRole('group', { name: 'Choose your account type' })).toBeInTheDocument();
		expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription(/AiHubs has two kinds of accounts/);
		expect(screen.getByRole('radio', { name: /I'm a client, ordering agents/ })).toBeInTheDocument();
		expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByText("You can't switch account type later. To do both, use two accounts.")).toBeInTheDocument();
	});

	it('signs up with the token, starts the session and goes to next', async () => {
		mockRouter.setCurrentUrl('/signup?next=%2Fdashboard');
		const startSession = vi.fn(async () => undefined);
		renderWithProviders(<SignupForm />, {
			mocks: [requestMock('TELEGRAM', PHONE), verifyMock('123456'), signupMock()],
			auth: { status: 'guest', startSession },
		});
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);
		await fillAccount(user);

		await waitFor(() => expect(startSession).toHaveBeenCalledWith('token-2'));
		await waitFor(() => expect(mockRouter.asPath).toBe('/dashboard'));
	});

	it('shows a form-level error when the nick is taken', async () => {
		renderWithProviders(<SignupForm />, {
			mocks: [
				requestMock('TELEGRAM', PHONE),
				verifyMock('123456'),
				signupMock(gqlError('Already used member nick, phone number or email', 'CONFLICT')),
			],
			auth: { status: 'guest' },
		});
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);
		await fillAccount(user);

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent('This nickname is already used. Try another one.');
		expect(alert).not.toHaveTextContent('Already used member nick');
	});

	it('goes back to the first step when the token has expired', async () => {
		renderWithProviders(<SignupForm />, {
			mocks: [
				requestMock('TELEGRAM', PHONE),
				verifyMock('123456'),
				signupMock(gqlError('Your verification has expired. Verify again!', 'BAD_REQUEST')),
			],
			auth: { status: 'guest' },
		});
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);
		await fillAccount(user);

		expect(await screen.findByRole('alert')).toHaveTextContent('Your confirmation has expired.');
		expect(screen.getByRole('button', { name: 'Send code' })).toBeInTheDocument();
	});

	it('turns the password hint green once the rule is met', async () => {
		renderWithProviders(<SignupForm />, { mocks: [requestMock('TELEGRAM', PHONE), verifyMock('123456')], auth: { status: 'guest' } });
		const user = userEvent.setup({ delay: null });
		await verifyPhone(user);
		const password = await screen.findByLabelText('Password', { selector: 'input' });

		expect(password).toHaveAttribute('autocomplete', 'new-password');
		await user.type(password, '1234567');
		expect(screen.queryByTestId('CheckIcon')).not.toBeInTheDocument();
		await user.type(password, '8');
		expect(screen.getByTestId('CheckIcon')).toBeInTheDocument();
		expect(password).toHaveAccessibleDescription('At least 8 characters');
	});

	it('shows the "Why AiHubs" panel', () => {
		renderWithProviders(<SignupForm />, { auth: { status: 'guest' } });
		expect(screen.getByRole('complementary', { name: 'Why AiHubs', hidden: true })).toBeInTheDocument();
	});
});
