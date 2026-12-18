import { screen } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { SIGNUP_CHANNELS } from '../lib/signupChannels';
import { SignupForm } from './SignupForm';

// The first test pays for loading MUI, react-hook-form and zod in this file.
describe('SignupForm with Telegram paused (email only)', { timeout: 15_000 }, () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/signup');
	});

	it('offers only email', () => {
		expect(SIGNUP_CHANNELS).toEqual(['EMAIL']);
	});

	it('shows the email field with no Telegram or channel toggle', async () => {
		renderWithProviders(<SignupForm />, { auth: { status: 'guest' } });

		expect(await screen.findByRole('textbox', { name: 'Email' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Telegram' })).not.toBeInTheDocument();
		expect(screen.queryByRole('textbox', { name: 'Phone number' })).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Send code' })).toBeInTheDocument();
		// no "phone number or an email" left on the page
		expect(screen.getByText('First, confirm your email. We send a 6-digit code there.')).toBeInTheDocument();
		expect(screen.getByText(/Your email stays private: no other member ever sees it\./)).toBeInTheDocument();
		expect(screen.queryByText(/phone number/i)).not.toBeInTheDocument();
	});
});
