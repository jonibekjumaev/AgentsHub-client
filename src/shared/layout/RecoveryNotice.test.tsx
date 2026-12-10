import type { MockedResponse } from '@apollo/client/testing';
import { screen } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { RecoveryStatusQuery } from './graphql';
import { RecoveryNotice } from './RecoveryNotice';

const statusOf = (memberPhoneVerified: boolean, memberEmailVerified: boolean): MockedResponse => ({
	request: { query: RecoveryStatusQuery },
	result: {
		data: { getMe: { __typename: 'Member', _id: '6ac7992dd87bde19b9216c8d', memberPhoneVerified, memberEmailVerified } },
	},
});

describe('RecoveryNotice (D-68)', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard');
	});

	it('asks a member with no confirmed phone or email to confirm one, linking to Settings', async () => {
		renderWithProviders(<RecoveryNotice />, { auth: { status: 'member' }, mocks: [statusOf(false, false)] });
		expect(await screen.findByText('Confirm a phone number or email')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Confirm now' })).toHaveAttribute('href', '/dashboard/settings#contact-settings');
	});

	it('shows nothing once either one is confirmed', async () => {
		renderWithProviders(<RecoveryNotice />, { auth: { status: 'member' }, mocks: [statusOf(false, true)] });
		await new Promise((resolve) => setTimeout(resolve, 50));
		expect(screen.queryByText('Confirm a phone number or email')).not.toBeInTheDocument();
	});

	it('stays away from Settings, where the section itself is', async () => {
		mockRouter.setCurrentUrl('/dashboard/settings');
		renderWithProviders(<RecoveryNotice />, { auth: { status: 'member' }, mocks: [statusOf(false, false)] });
		await new Promise((resolve) => setTimeout(resolve, 50));
		expect(screen.queryByText('Confirm a phone number or email')).not.toBeInTheDocument();
	});
});
