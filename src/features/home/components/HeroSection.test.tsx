import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { HERO_AGENTS } from '../lib/heroAgents';
import { HeroSection } from './HeroSection';

/** matchMedia stub: `reduced` answers prefers-reduced-motion; every other query (breakpoints) is false. */
const stubMatchMedia = (reduced: boolean) =>
	vi.stubGlobal(
		'matchMedia',
		vi.fn((query: string) => ({
			matches: reduced && query.includes('prefers-reduced-motion'),
			media: query,
			onchange: null,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			addListener: vi.fn(),
			removeListener: vi.fn(),
			dispatchEvent: vi.fn(),
		})),
	);

const samples = () => screen.getByRole('region', { name: 'Example agents at work' });

describe('HeroSection (home hero)', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/');
		stubMatchMedia(false);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('shows the message, the search and the two side links', () => {
		renderWithProviders(<HeroSection />);

		const title = screen.getByRole('heading', { level: 1 });
		expect(title).toHaveTextContent('Grow and automate your business with AI agents.');
		expect(within(title).getByText('AI agents.')).toBeInTheDocument();
		expect(screen.getByText('Marketplace for AI agents')).toHaveAttribute('lang', 'en');
		expect(screen.getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
		expect(screen.getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup?role=CREATOR');
	});

	it('searches the agents catalog with the typed text', async () => {
		const user = userEvent.setup();
		renderWithProviders(<HeroSection />);

		await user.type(screen.getByRole('searchbox', { name: 'Search agents' }), '  support bot  ');
		await user.click(screen.getByRole('button', { name: 'Search agents' }));
		expect(mockRouter.asPath).toBe('/agents?q=support+bot');
	});

	it('shows every example once to screen readers, marked as an example', () => {
		renderWithProviders(<HeroSection />);

		// The second copy that makes the loop seamless is aria-hidden, so it is not counted.
		const items = within(samples()).getAllByRole('listitem');
		expect(items).toHaveLength(HERO_AGENTS.length);
		expect(items[0]).toHaveTextContent('Support Agent');
		expect(items[0]).toHaveTextContent('Answered 312 customer questions today');
		expect(items[0]).toHaveTextContent('Avg reply8 sec');
		expect(screen.getByText('Example')).toBeInTheDocument();
		expect(screen.getByText('Example tasks agents can run on AiHubs')).toBeInTheDocument();
	});

	it('closes with the three promises', () => {
		renderWithProviders(<HeroSection />);
		const promises = within(screen.getByRole('list', { name: 'Why AiHubs' })).getAllByRole('listitem');
		expect(promises.map((item) => item.textContent)).toEqual([
			'Contacts stay private. Telegram usernames are shown only to signed-in members. Phone numbers and emails are never shown.',
			'Clear pricing. Free, one-time, monthly or custom, in USD or soʻm.',
			'Fair ranking. Real likes and views decide, not volume.',
		]);
	});

	it('stops every animation in the hero with the Pause button', async () => {
		const user = userEvent.setup();
		renderWithProviders(<HeroSection />);

		const pause = screen.getByRole('button', { name: 'Pause animation' });
		expect(pause).toHaveAttribute('aria-pressed', 'false');
		await user.click(pause);
		expect(pause).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByRole('heading', { level: 1 }).closest('section')).toHaveAttribute('data-paused', 'true');

		await user.click(pause);
		expect(pause).toHaveAttribute('aria-pressed', 'false');
		expect(screen.getByRole('heading', { level: 1 }).closest('section')).not.toHaveAttribute('data-paused');
	});

	it('has nothing to pause under prefers-reduced-motion', async () => {
		stubMatchMedia(true);
		renderWithProviders(<HeroSection />);

		await waitFor(() => expect(screen.queryByRole('button', { name: 'Pause animation' })).not.toBeInTheDocument());
		expect(within(samples()).getAllByRole('listitem')).toHaveLength(HERO_AGENTS.length);
	});
});
