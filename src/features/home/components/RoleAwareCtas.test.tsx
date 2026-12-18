import { screen, within } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { CtaBand } from './CtaBand';
import { HeroSection } from './HeroSection';
import { HowItWorks } from './HowItWorks';

const me = (memberType: Me['memberType']): Me => ({
	_id: '6ac7992dd87bde19b9216c8b',
	memberType,
	memberStatus: 'ACTIVE',
	memberNick: 'aria',
	memberFullName: null,
	memberImage: '',
	memberPhone: null,
	memberEmail: 'aria@example.com',
	memberTelegram: null,
});
const asBuyer = { status: 'member' as const, me: me('USER') };
const asCreator = { status: 'member' as const, me: me('CREATOR') };

const stubMatchMedia = () =>
	vi.stubGlobal(
		'matchMedia',
		vi.fn((query: string) => ({
			matches: false,
			media: query,
			onchange: null,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			addListener: vi.fn(),
			removeListener: vi.fn(),
			dispatchEvent: vi.fn(),
		})),
	);

describe('home calls to action follow the account type', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/');
		stubMatchMedia();
	});

	it('hero: a buyer sees only "Post a brief", a creator only "Sell your agent" to the new agent form', () => {
		const buyer = renderWithProviders(<HeroSection />, { auth: asBuyer });
		expect(screen.getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
		expect(screen.queryByRole('link', { name: 'Sell your agent' })).not.toBeInTheDocument();
		buyer.unmount();

		renderWithProviders(<HeroSection />, { auth: asCreator });
		expect(screen.getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/dashboard/agents/new');
		expect(screen.queryByRole('link', { name: 'Post a brief' })).not.toBeInTheDocument();
	});

	it('CTA band: both paths for a guest, only the brief (and its own text) for a buyer, nothing for a creator', () => {
		const guest = renderWithProviders(<CtaBand />, { auth: { status: 'guest' } });
		expect(screen.getByRole('heading', { name: 'Tell creators what to build next.' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Post a brief' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup?role=CREATOR');
		expect(screen.getByText(/Already built an agent\?/)).toBeInTheDocument();
		guest.unmount();

		const buyer = renderWithProviders(<CtaBand />, { auth: asBuyer });
		expect(screen.getByRole('heading', { name: 'Tell creators what to build next.' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
		expect(screen.queryByRole('link', { name: 'Sell your agent' })).not.toBeInTheDocument();
		expect(screen.queryByText(/Already built an agent\?/)).not.toBeInTheDocument();
		buyer.unmount();

		renderWithProviders(<CtaBand />, { auth: asCreator });
		expect(screen.queryByRole('heading', { name: 'Tell creators what to build next.' })).not.toBeInTheDocument();
	});

	it('how it works: a creator opens on the creator side, with "Sell your agent" to the form and no brief button', () => {
		renderWithProviders(<HowItWorks />, { auth: asCreator });
		expect(screen.getByRole('tab', { name: 'For creators' })).toHaveAttribute('aria-selected', 'true');
		const panel = screen.getByRole('tabpanel');
		expect(within(panel).getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/dashboard/agents/new');
		expect(panel).not.toHaveTextContent('Listing is free.');
	});

	it('how it works: a buyer gets no "Sell your agent" on the creator side', async () => {
		const { default: userEvent } = await import('@testing-library/user-event');
		const user = userEvent.setup();
		renderWithProviders(<HowItWorks />, { auth: asBuyer });
		expect(within(screen.getByRole('tabpanel')).getByRole('link', { name: 'Post a brief' })).toBeInTheDocument();
		await user.click(screen.getByRole('tab', { name: 'For creators' }));
		const panel = screen.getByRole('tabpanel');
		expect(within(panel).queryByRole('link', { name: 'Sell your agent' })).not.toBeInTheDocument();
		expect(within(panel).getByRole('link', { name: 'Open briefs' })).toBeInTheDocument();
	});
});
