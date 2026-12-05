import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { AgentsListQuery } from '@/features/agents';
import { BriefsListQuery, OpenBriefStatsQuery } from '@/features/briefs';
import { renderWithProviders } from '@/test/renderWithProviders';
import { rankMedals } from '@/theme/tokens';
import { HomeAgentsQuery } from '../graphql/home';
import {
	HOME_CATEGORIES,
	categoryAgentsVariables,
	homeAgentsVariables,
	latestBriefsVariables,
	type HomeAgentTab,
} from '../lib/home';
import { BriefsList } from './BriefsList';
import { CategoryGrid } from './CategoryGrid';
import { Faq } from './Faq';
import { HowItWorks } from './HowItWorks';
import { RankedAgents, medalColors } from './RankedAgents';

const agent = (index: number, patch: Record<string, unknown> = {}) => ({
	__typename: 'Product',
	_id: `6ac7992dd87bde19b9216f${String(index).padStart(2, '0')}`,
	productTitle: `Agent ${index}`,
	productCategory: 'CUSTOMER_SUPPORT',
	productPricing: 'SUBSCRIPTION',
	productPrice: 49,
	productImages: [],
	productLikes: 1,
	productViews: 3,
	productDesc: `Answers the questions of shop ${index}.`,
	memberData: { __typename: 'Member', _id: '6ac7992dd87bde19b9216c99', memberNick: 'seed_nova' },
	...patch,
});

const productsResult = (list: unknown[]) => ({
	data: {
		getProducts: { __typename: 'Products', list, metaCounter: [{ __typename: 'TotalCounter', total: list.length }] },
	},
});

const tabMock = (tab: HomeAgentTab, list: unknown[]): MockedResponse => ({
	request: { query: HomeAgentsQuery, variables: homeAgentsVariables(tab) },
	result: productsResult(list),
	maxUsageCount: Number.POSITIVE_INFINITY,
});

const brief = (index: number) => ({
	__typename: 'Brief',
	_id: `6ac7992dd87bde19b9216d${String(index).padStart(2, '0')}`,
	briefTitle: `Brief ${index}`,
	briefContent: 'Need an agent.',
	briefCategory: 'AUTOMATION',
	briefStatus: 'OPEN',
	briefBudget: index === 0 ? 1200 : null,
	briefDeadline: null,
	briefViews: 1,
	briefComments: index,
	briefOffers: 0,
	createdAt: '2026-10-10T00:00:00.000Z',
	closedAt: null,
	meSaved: false,
	memberData: { __typename: 'Member', _id: '6ac7992dd87bde19b9216c20', memberNick: 'seed_ben' },
});

const briefsMocks = (list: unknown[], openNow: number, budgetTotal: number): MockedResponse[] => [
	{
		request: { query: BriefsListQuery, variables: latestBriefsVariables() },
		result: { data: { getBriefs: { __typename: 'Briefs', list, metaCounter: [] } } },
	},
	{
		request: { query: OpenBriefStatsQuery },
		result: { data: { getOpenBriefStats: { __typename: 'OpenBriefStats', openNow, budgetTotal } } },
	},
];

beforeEach(() => {
	mockRouter.setCurrentUrl('/');
});

describe('RankedAgents', () => {
	it('shows the top list right away: positions, descriptions, and "New" instead of small counts', async () => {
		renderWithProviders(<RankedAgents />, {
			mocks: [tabMock('top', [agent(1), agent(2, { productLikes: 12, productViews: 340 })])],
			auth: { status: 'guest' },
		});

		const top = await screen.findByRole('list', { name: 'Top-ranked' });
		const [first, second] = within(top).getAllByRole('listitem');
		expect(within(first).getByLabelText('Number 1 in this list')).toHaveTextContent('#1');
		expect(within(first).getByRole('link', { name: 'Agent 1' })).toHaveAttribute('href', `/agents/${agent(1)._id}`);
		expect(first).toHaveTextContent('by @seed_nova');
		expect(first).toHaveTextContent('Answers the questions of shop 1.');
		expect(first).toHaveTextContent('Customer support');
		// 1 like and 3 views are below the threshold: the card says "New".
		expect(within(first).getByText('New')).toBeInTheDocument();
		expect(first).not.toHaveTextContent('1 like');
		// 12 likes are enough to show the counts.
		expect(second).toHaveTextContent('12 likes · 340 views');
		expect(within(second).queryByText('New')).not.toBeInTheDocument();
	});

	it('fills the last row of a short list with an invitation, and keeps the total on the "all" button', async () => {
		const user = userEvent.setup();
		renderWithProviders(<RankedAgents />, {
			mocks: [
				tabMock('top', [agent(1), agent(2), agent(3), agent(4)]),
				tabMock('free', [agent(5, { productTitle: 'Inbox Sorter', productPricing: 'FREE', productPrice: null })]),
			],
			auth: { status: 'guest' },
		});

		const top = await screen.findByRole('list', { name: 'Top-ranked' });
		expect(within(top).getAllByRole('listitem')).toHaveLength(5);
		expect(within(top).getByRole('heading', { name: 'Built an agent?' })).toBeInTheDocument();
		expect(within(top).getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup');
		expect(screen.getByRole('link', { name: 'Browse all 4 agents' })).toHaveAttribute('href', '/agents?sort=rank');

		await user.click(screen.getByRole('tab', { name: 'Free' }));
		const free = await screen.findByRole('list', { name: 'Free' });
		expect(within(free).getByRole('heading', { name: 'Inbox Sorter' })).toBeInTheDocument();
		// Positions belong to the ranked list only.
		expect(within(free).queryByLabelText('Number 1 in this list')).not.toBeInTheDocument();
		expect(within(free).getByRole('heading', { name: 'Have a free agent?' })).toBeInTheDocument();
		expect(screen.getByRole('tab', { name: 'Free' })).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByRole('link', { name: 'Browse all 4 agents' })).toBeInTheDocument();
	});

	it('adds no invitation when the rows are full', async () => {
		renderWithProviders(<RankedAgents />, {
			mocks: [tabMock('top', [agent(1), agent(2), agent(3)])],
			auth: { status: 'guest' },
		});
		const top = await screen.findByRole('list', { name: 'Top-ranked' });
		expect(within(top).getAllByRole('listitem')).toHaveLength(3);
		expect(within(top).queryByRole('heading', { name: 'Built an agent?' })).not.toBeInTheDocument();
	});

	it('invites creators when a list is empty', async () => {
		renderWithProviders(<RankedAgents />, { mocks: [tabMock('top', [])], auth: { status: 'guest' } });
		expect(await screen.findByRole('heading', { name: 'No agents in this list yet' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup');
		expect(screen.getByRole('link', { name: 'Browse all agents' })).toBeInTheDocument();
	});

	it('colors the badges #1–3 gold, silver, bronze (the /creators medals), then light grey', () => {
		expect(medalColors(1)).toEqual([rankMedals[1].bg, rankMedals[1].text]);
		expect(medalColors(3)).toEqual([rankMedals[3].bg, rankMedals[3].text]);
		expect(medalColors(6)).toEqual(['#EAECF0', '#344054']);
	});
});

describe('CategoryGrid', () => {
	it('shows the eight categories with their top agent names, or an invitation to post a brief', async () => {
		const mocks = HOME_CATEGORIES.map((category) => ({
			request: { query: AgentsListQuery, variables: categoryAgentsVariables(category) },
			result: productsResult(
				category === 'SALES' ? [agent(1, { productTitle: 'Lead Scout' }), agent(2, { productTitle: 'Closer' })] : [],
			),
		}));
		renderWithProviders(<CategoryGrid />, { mocks, auth: { status: 'guest' } });

		const list = screen.getByRole('list', { name: 'Agent categories' });
		expect(within(list).getAllByRole('listitem')).toHaveLength(8);
		const sales = within(list).getByRole('link', { name: /Sales/ });
		await waitFor(() => expect(sales).toHaveTextContent('Lead Scout · Closer'));
		expect(sales).toHaveAttribute('href', '/agents?category=sales');
		expect(sales).toHaveTextContent('Find leads and follow up on time.');
		expect(within(list).getByRole('link', { name: /Marketing/ })).toHaveTextContent('Post a brief for one');
		// No counts and no sliding: a plain grid of links.
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});
});

describe('HowItWorks', () => {
	it('shows the three steps of the chosen side and where to go next', async () => {
		const user = userEvent.setup();
		renderWithProviders(<HowItWorks />, { auth: { status: 'guest' } });

		const panel = screen.getByRole('tabpanel');
		expect(
			within(panel)
				.getAllByRole('heading')
				.map((heading) => heading.textContent),
		).toEqual(['Search or browse agents', 'No match? Post a brief', 'Contact the creator directly']);
		expect(within(panel).getByRole('link', { name: 'Browse agents' })).toHaveAttribute('href', '/agents');
		expect(within(panel).getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');

		await user.click(screen.getByRole('tab', { name: 'For creators' }));
		expect(screen.getByRole('tab', { name: 'For creators' })).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getByRole('heading', { name: 'List your agent' })).toBeInTheDocument();
		expect(within(panel).getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup');
		expect(within(panel).getByRole('link', { name: 'Open briefs' })).toHaveAttribute('href', '/briefs');
		expect(panel).toHaveTextContent('Listing is free.');
	});
});

describe('BriefsList', () => {
	it('lists the briefs a creator can still answer, with the live count, then the invitation', async () => {
		renderWithProviders(<BriefsList />, {
			mocks: briefsMocks([brief(0), brief(1)], 4, 2700),
			auth: { status: 'guest' },
		});

		const list = screen.getByRole('list', { name: 'Open briefs' });
		const links = await within(list).findAllByRole('link', { name: /Brief \d/ });
		expect(links.map((link) => link.getAttribute('href'))).toEqual([
			`/briefs/${brief(0)._id}`,
			`/briefs/${brief(1)._id}`,
		]);
		expect(links[0]).toHaveTextContent('$1,200');
		expect(links[1]).toHaveTextContent('Open to offers');
		expect(await screen.findByText('4 briefs open now, $2,700 in posted budgets')).toBeInTheDocument();
		// A plain list: every brief once, nothing hidden for a loop.
		expect(document.querySelectorAll('[aria-hidden="true"] a')).toHaveLength(0);
		expect(within(list).getByRole('heading', { name: 'Need an agent too?' })).toBeInTheDocument();
		expect(within(list).getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
	});

	it('still invites a brief when none is open', async () => {
		renderWithProviders(<BriefsList />, { mocks: briefsMocks([], 0, 0), auth: { status: 'guest' } });

		const list = screen.getByRole('list', { name: 'Open briefs' });
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(within(list).getAllByRole('listitem')).toHaveLength(1);
		expect(within(list).getByRole('heading', { name: 'Need an agent too?' })).toBeInTheDocument();
		expect(screen.queryByText(/open now/)).not.toBeInTheDocument();
	});
});

describe('Faq', () => {
	it('opens one answer at a time, the first one to start', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Faq />, { auth: { status: 'guest' } });

		const pricing = screen.getByRole('button', { name: 'How does pricing work?' });
		const brief = screen.getByRole('button', { name: 'What is a brief?' });
		expect(pricing).toHaveAttribute('aria-expanded', 'true');
		expect(brief).toHaveAttribute('aria-expanded', 'false');

		await user.click(brief);
		expect(brief).toHaveAttribute('aria-expanded', 'true');
		expect(pricing).toHaveAttribute('aria-expanded', 'false');
		expect(screen.getByRole('region', { name: 'What is a brief?' })).toHaveTextContent(
			/Budget and deadline are optional/,
		);

		await user.click(brief);
		expect(brief).toHaveAttribute('aria-expanded', 'false');
	});
});
