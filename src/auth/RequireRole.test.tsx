import { screen, waitFor } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockAuth, renderWithProviders } from '@/test/renderWithProviders';
import type { Me } from './AuthProvider';
import { RequireRole } from './RequireRole';

const member = (memberType: Me['memberType']): Me => ({
	_id: '6ac7992dd87bde19b9216c8b',
	memberType,
	memberStatus: 'ACTIVE',
	memberNick: 'aria',
	memberFullName: null,
	memberImage: '',
	memberPhone: '+998901234567',
	memberEmail: null,
	memberTelegram: null,
});

const renderGuarded = (auth: Parameters<typeof mockAuth>[0]) =>
	renderWithProviders(
		<RequireRole roles={['CREATOR']}>
			<p>Creator content</p>
		</RequireRole>,
		{ auth },
	);

describe('RequireRole', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard/agents?tab=paused');
	});

	it('shows a skeleton while the session is loading', () => {
		renderGuarded({ status: 'loading' });

		expect(screen.getByLabelText('Loading…')).toHaveAttribute('aria-busy', 'true');
		expect(screen.queryByText('Creator content')).not.toBeInTheDocument();
		expect(mockRouter.asPath).toBe('/dashboard/agents?tab=paused');
	});

	it('sends a guest to /login with the current path as next', async () => {
		renderGuarded({ status: 'guest' });

		await waitFor(() => expect(mockRouter.pathname).toBe('/login'));
		expect(mockRouter.query).toEqual({ next: '/dashboard/agents?tab=paused' });
		expect(screen.queryByText('Creator content')).not.toBeInTheDocument();
	});

	it('tells a member with the wrong role that the page is for another account type, not that it is missing', () => {
		renderGuarded({ status: 'member', me: member('USER') });

		expect(screen.getByRole('heading', { level: 1, name: 'This page is not for your account type' })).toBeInTheDocument();
		expect(screen.getByText('403')).toBeInTheDocument();
		expect(screen.queryByText('Page not found')).not.toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Go to my dashboard' })).toHaveAttribute('href', '/dashboard');
		expect(screen.queryByText('Creator content')).not.toBeInTheDocument();
	});

	it('renders the children for a member with the right role', () => {
		renderGuarded({ status: 'member', me: member('CREATOR') });

		expect(screen.getByText('Creator content')).toBeInTheDocument();
		expect(mockRouter.pathname).toBe('/dashboard/agents');
	});
});
