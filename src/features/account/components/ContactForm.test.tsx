import type { MockedResponse } from '@apollo/client/testing';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AccountQuery, ChangeVerifiedChannelMutation, RequestChannelChangeCodeMutation } from '../graphql/account';
import { AccountSettings } from './AccountSettings';

const ID = '6ac7992dd87bde19b9216c8c';

const accountMock: MockedResponse = {
	request: { query: AccountQuery },
	result: {
		data: {
			getMe: {
				__typename: 'Member',
				_id: ID,
				memberType: 'USER',
				memberAuthType: 'TELEGRAM',
				memberNick: 'aria',
				memberFullName: null,
				memberImage: '',
				memberPhone: '+998901234567',
				memberPhoneVerified: true,
				memberEmail: null,
				memberEmailVerified: false,
				memberTelegram: null,
				memberDesc: null,
				memberBrowsePrivately: false,
			},
		},
	},
};

const requestMock = (result: MockedResponse['result'], currentPassword = 'my-password'): MockedResponse => ({
	request: {
		query: RequestChannelChangeCodeMutation,
		variables: { input: { channel: 'EMAIL', target: 'aria@mail.uz', currentPassword } },
	},
	result,
});

const sent = {
	data: {
		requestChannelChangeCode: {
			__typename: 'VerificationCodeSent',
			channel: 'EMAIL',
			maskedTarget: 'a***@mail.uz',
			resendAfterSec: 60,
			expiresInSec: 300,
		},
	},
};

const changeMock: MockedResponse = {
	request: {
		query: ChangeVerifiedChannelMutation,
		variables: { input: { channel: 'EMAIL', target: 'aria@mail.uz', verificationCode: '123456' } },
	},
	result: {
		data: {
			changeVerifiedChannel: {
				__typename: 'Member',
				_id: ID,
				memberAuthType: 'EMAIL',
				memberPhone: '+998901234567',
				memberPhoneVerified: true,
				memberEmail: 'aria@mail.uz',
				memberEmailVerified: true,
			},
		},
	},
};

const section = async () => within(await screen.findByRole('region', { name: 'Phone and email' }));

const startAddingEmail = async (password = 'my-password') => {
	const user = userEvent.setup();
	const contact = await section();
	await user.click(contact.getByRole('button', { name: 'Add' }));
	await user.type(contact.getByLabelText('New email'), ' Aria@Mail.uz ');
	await user.type(contact.getByLabelText('Current password'), password);
	await user.click(contact.getByRole('button', { name: 'Send code' }));
	return { user, contact };
};

describe('Phone and email (settings, D-68 step 5)', () => {
	it('shows the verified phone number and where reset codes go', async () => {
		renderWithProviders(<AccountSettings />, { mocks: [accountMock] });
		const contact = await section();
		expect(contact.getByText('+998901234567')).toBeInTheDocument();
		expect(contact.getByText('Confirmed')).toBeInTheDocument();
		expect(contact.getByText('Reset codes go here')).toBeInTheDocument();
		expect(contact.getByText('Not added')).toBeInTheDocument();
		expect(contact.getByRole('button', { name: 'Change' })).toBeInTheDocument();
	});

	it('adds an email: password + code, then the row shows it as where reset codes go', async () => {
		renderWithProviders(<AccountSettings />, { mocks: [accountMock, requestMock(sent), changeMock] });
		const { user, contact } = await startAddingEmail();

		expect(await contact.findByText(/We sent a code to a\*\*\*@mail\.uz/)).toBeInTheDocument();
		await user.type(contact.getByLabelText('Code'), '123 456');
		await user.click(contact.getByRole('button', { name: 'Confirm' }));

		expect(await screen.findByText('Email confirmed. Reset codes now go to it.')).toBeInTheDocument();
		expect(contact.getByText('aria@mail.uz')).toBeInTheDocument();
		expect(contact.getAllByText('Reset codes go here')).toHaveLength(1);
		expect(contact.queryByLabelText('Code')).not.toBeInTheDocument();
	});

	it('puts "wrong password" under the password and stays on the first step', async () => {
		const wrong = { errors: [{ message: 'Wrong password, try again!', extensions: { code: 'BAD_REQUEST' } }] };
		renderWithProviders(<AccountSettings />, { mocks: [accountMock, requestMock(wrong, 'nope')] });
		const { contact } = await startAddingEmail('nope');

		expect(await contact.findByText('The current password is wrong.')).toBeInTheDocument();
		expect(contact.getByLabelText('New email')).toBeInTheDocument();
	});

	it('checks the address and the password before asking the API', async () => {
		renderWithProviders(<AccountSettings />, { mocks: [accountMock] });
		const user = userEvent.setup();
		const contact = await section();
		await user.click(contact.getByRole('button', { name: 'Add' }));
		await user.type(contact.getByLabelText('New email'), 'not-an-email');
		await user.click(contact.getByRole('button', { name: 'Send code' }));

		expect(contact.getByLabelText('New email')).toHaveAttribute('aria-invalid', 'true');
		expect(contact.getByText('Enter your current password.')).toBeInTheDocument();
	});
});
