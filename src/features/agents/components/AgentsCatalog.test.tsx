import type { MockedResponse } from '@apollo/client/testing';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AgentsCatalogQuery, ProductFacetsQuery } from '../graphql/agents';
import { DEFAULT_FILTERS, agentsListVariables, parseAgentFilters, type AgentFilters } from '../lib/listQuery';
import { makeCatalogAgent, makeFacets } from '../test/fixtures';
import { AgentsCatalog } from './AgentsCatalog';
import { SEARCH_DEBOUNCE_MS } from './catalog/SearchHero';

const agentsOf = (count: number, start = 0) => Array.from({ length: count }, (_, index) => makeCatalogAgent({}, start + index));

const listMock = (
	filters: AgentFilters,
	agents: ReturnType<typeof makeCatalogAgent>[],
	total = agents.length,
	extra: Partial<MockedResponse> = {},
): MockedResponse => ({
	request: { query: AgentsCatalogQuery, variables: agentsListVariables(filters) },
	result: {
		data: {
			getProducts: {
				__typename: 'Products',
				list: agents,
				// The API sends [] when nothing matches (FRONTEND_MIGRATION §1.5).
				metaCounter: total ? [{ __typename: 'TotalCounter', total }] : [],
			},
		},
	},
	...extra,
});

/** The same counts for every search (the filtered and the "everything" query). */
const facetsMock = (facets = makeFacets({ CUSTOMER_SUPPORT: 2, CONTENT: 1 }, { FREE: 1, SUBSCRIPTION: 2 })): MockedResponse => ({
	request: { query: ProductFacetsQuery },
	variableMatcher: () => true,
	maxUsageCount: Number.POSITIVE_INFINITY,
	result: { data: { getProductFacets: facets } },
});

const at = (url: string) => {
	mockRouter.setCurrentUrl(url);
	return parseAgentFilters(mockRouter.query);
};

const renderCatalog = (mocks: MockedResponse[], auth: Parameters<typeof renderWithProviders>[1] = {}) =>
	renderWithProviders(<AgentsCatalog />, { mocks: [...mocks, facetsMock()], auth: { status: 'guest' }, ...auth });

/** The polite live region above the results. */
const summary = () => screen.getAllByRole('status').find((element) => element.getAttribute('aria-live') === 'polite');

const results = () => screen.findByRole('list', { name: 'Agents' });

describe('AgentsCatalog', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/agents');
	});

	it('shows skeletons while loading, then the whole page, one agent per card, with the total', async () => {
		renderCatalog([listMock(at('/agents'), agentsOf(14), 14, { delay: 30 })]);

		expect(screen.getByRole('status', { name: 'Loading agents…' })).toHaveAttribute('aria-busy', 'true');

		const list = await results();
		expect(within(list).getAllByRole('article')).toHaveLength(14);
		expect(screen.getByText('Showing 1–14 of 14')).toBeInTheDocument();
		expect(summary()).toHaveTextContent('14 agents');
		// No "Show more" step and no layout switch: the page is shown whole.
		expect(screen.queryByRole('button', { name: /^Show \d+ more/ })).not.toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Grid view' })).not.toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
		// One page only: no pagination.
		expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
	});

	it('shows a card with the full detail: category, demo, every tag, creator, update, comments, price model', async () => {
		renderCatalog([
			listMock(at('/agents'), [
				makeCatalogAgent({ productTags: ['support', 'tickets', 'zendesk', 'slack'], productComments: 2 }),
				makeCatalogAgent({ productDemoUrl: null, productComments: 0, productPricing: 'CUSTOM', productPrice: null }, 1),
			]),
		]);
		const [first, second] = within(await results()).getAllByRole('article');

		expect(within(first).getByRole('heading', { level: 2, name: 'SupportPilot 0' })).toBeInTheDocument();
		expect(within(first).getByRole('link', { name: 'SupportPilot 0' })).toHaveAttribute('href', '/agents/6ac7992dd87bde19b9216c00');
		expect(first).toHaveTextContent('Customer support');
		expect(within(first).getByText('Live demo')).toBeInTheDocument();
		const tags = within(first).getByRole('list', { name: 'Tags' });
		expect(within(tags).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['support', 'tickets', 'zendesk', 'slack']);
		expect(first).toHaveTextContent('by @nova_labs');
		expect(first).toHaveTextContent(/Updated .+ ago/);
		expect(first).toHaveTextContent('2 comments');
		expect(first).toHaveTextContent('Monthly subscription');
		expect(within(first).getByRole('button', { name: 'Like SupportPilot 0, 12 likes' })).toBeInTheDocument();

		expect(within(second).queryByText('Live demo')).not.toBeInTheDocument();
		expect(second).not.toHaveTextContent('comment');
		expect(second).toHaveTextContent('Quoted per project');
	});

	it('shows 15 per page, then the page links with the filters in them', async () => {
		const filters = at('/agents?category=sales&sort=rank');
		renderCatalog([listMock(filters, agentsOf(15), 45)]);

		expect(within(await results()).getAllByRole('article')).toHaveLength(15);
		const pagination = await screen.findByRole('navigation', { name: 'Pagination' });
		expect(within(pagination).getByRole('link', { name: 'Page 2' })).toHaveAttribute('href', '/agents?category=sales&sort=rank&page=2');
		expect(within(pagination).getByRole('link', { name: 'Page 3' })).toBeInTheDocument();
		expect(within(pagination).getByRole('link', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
		expect(screen.getByText('Showing 1–15 of 45')).toBeInTheDocument();
	});

	it('counts the shown agents from the start of the page on page 2', async () => {
		renderCatalog([listMock(at('/agents?page=2'), agentsOf(15, 15), 45)]);
		await results();
		expect(screen.getByText('Showing 16–30 of 45')).toBeInTheDocument();
	});

	it('shows the live counts and disables an option with no results (D-43)', async () => {
		renderCatalog([listMock(at('/agents'), agentsOf(3))]);
		await results();

		const categories = screen.getByRole('group', { name: 'Category' });
		await waitFor(() => expect(within(categories).getByRole('button', { name: 'Customer support 2' })).toBeEnabled());
		expect(within(categories).getByRole('button', { name: 'All 3' })).toHaveAttribute('aria-pressed', 'true');
		expect(within(categories).getByRole('button', { name: 'Sales 0' })).toBeDisabled();

		const pricing = screen.getByRole('group', { name: 'Pricing' });
		expect(within(pricing).getByRole('button', { name: 'Free 1' })).toBeEnabled();
		expect(within(pricing).getByRole('button', { name: 'Custom 0' })).toBeDisabled();
		// The hero counts every agent.
		expect(screen.getByText(/descriptions from 3 agents\./)).toBeInTheDocument();
	});

	it('writes a category to the URL and resets the page', async () => {
		const user = userEvent.setup();
		const filters = at('/agents?page=2');
		renderCatalog([listMock(filters, agentsOf(3), 23), listMock({ ...DEFAULT_FILTERS, categories: ['CONTENT'] }, agentsOf(1))]);
		await results();

		await user.click(screen.getByRole('button', { name: 'Content 1' }));

		expect(mockRouter.asPath).toBe('/agents?category=content');
		expect(await screen.findByRole('button', { name: 'Remove filter: Content' })).toBeInTheDocument();
	});

	it('"All" drops the category filter', async () => {
		const user = userEvent.setup();
		renderCatalog([listMock(at('/agents?category=content&pricing=free'), agentsOf(1))]);
		await results();

		await user.click(screen.getByRole('button', { name: /^All/ }));
		expect(mockRouter.asPath).toBe('/agents?pricing=free');
	});

	it('shows the empty state with a brief for the search text, and "Clear all" keeps the sort', async () => {
		const user = userEvent.setup();
		const filters = at('/agents?q=zzz&sort=rank');
		renderCatalog([listMock(filters, []), listMock({ ...DEFAULT_FILTERS, sort: 'rank' }, agentsOf(2))]);

		expect(await screen.findByRole('heading', { name: 'No agent does this yet' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Post a brief for “zzz”' })).toHaveAttribute('href', '/dashboard/briefs/new?title=zzz');

		await user.click(screen.getByRole('button', { name: 'Clear all filters' }));
		expect(mockRouter.asPath).toBe('/agents?sort=rank');
		expect(await results()).toBeInTheDocument();
	});

	it('offers the first page when the page number is past the results', async () => {
		renderCatalog([listMock(at('/agents?page=9'), [], 5)]);
		expect(await screen.findByRole('link', { name: 'Go to the first page' })).toHaveAttribute('href', '/agents');
	});

	it('shows the error state with a working retry', async () => {
		const user = userEvent.setup();
		const filters = at('/agents');
		renderCatalog([
			{ request: { query: AgentsCatalogQuery, variables: agentsListVariables(filters) }, error: new TypeError('Failed to fetch') },
			listMock(filters, agentsOf(2)),
		]);

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent("We couldn't load the agents");
		await user.click(within(alert).getByRole('button', { name: 'Try again' }));
		expect(await results()).toBeInTheDocument();
	});

	it('removes one filter from its chip', async () => {
		const user = userEvent.setup();
		renderCatalog([listMock(at('/agents?category=sales&tag=crm'), agentsOf(2))]);
		await results();

		await user.click(screen.getByRole('button', { name: 'Remove filter: #crm' }));
		expect(mockRouter.asPath).toBe('/agents?category=sales');
	});

	it('changes the sort through the URL; the default (most liked) stays out of it', async () => {
		const user = userEvent.setup();
		renderCatalog([listMock(at('/agents?sort=newest'), agentsOf(2))]);
		await results();

		const sort = screen.getByRole('combobox', { name: /^Sort/ });
		expect(sort).toHaveTextContent('Newest');
		await user.click(sort);
		const menu = await screen.findByRole('listbox');
		expect(within(menu).getAllByRole('option').map((option) => option.textContent)).toEqual([
			'Most liked',
			'Newest',
			'Most viewed',
			'Top ranked',
			'Price: low to high',
			'Price: high to low',
		]);
		expect(within(menu).getByRole('option', { name: 'Newest' })).toHaveAttribute('aria-selected', 'true');
		await user.click(within(menu).getByRole('option', { name: 'Most liked' }));
		expect(mockRouter.asPath).toBe('/agents');
	});

	it('debounces the search box into the URL', async () => {
		const user = userEvent.setup();
		renderCatalog([listMock(at('/agents'), agentsOf(2))]);
		await results();

		await user.type(screen.getByRole('searchbox', { name: 'Search agents' }), 'bot');
		expect(mockRouter.asPath).toBe('/agents');
		await waitFor(() => expect(mockRouter.asPath).toBe('/agents?q=bot'), { timeout: SEARCH_DEBOUNCE_MS * 4 });
	});

	it('keeps a picked sort when a search starts (D-52: only the default one becomes "Best match")', async () => {
		const user = userEvent.setup();
		renderCatalog([listMock(at('/agents?sort=newest'), agentsOf(2))]);
		await results();

		await user.type(screen.getByRole('searchbox', { name: 'Search agents' }), 'bot');
		await waitFor(() => expect(mockRouter.asPath).toBe('/agents?q=bot&sort=newest'), { timeout: SEARCH_DEBOUNCE_MS * 4 });
	});

	it('shows skeletons during a non-shallow navigation (pagination)', async () => {
		renderCatalog([listMock(at('/agents'), agentsOf(15), 30)]);
		await results();

		act(() => {
			mockRouter.events.emit('routeChangeStart', '/agents?page=2', { shallow: false });
		});
		expect(screen.getByRole('status', { name: 'Loading agents…' })).toBeInTheDocument();
	});
});
