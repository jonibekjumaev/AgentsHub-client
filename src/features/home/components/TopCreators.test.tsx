import type { MockedResponse } from '@apollo/client/testing';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CreatorsCatalogQuery } from '@/features/creators';
import { renderWithProviders } from '@/test/renderWithProviders';
import { HOME_CREATORS, topCreatorsVariables } from '../lib/home';
import { TopCreators } from './TopCreators';

const creator = (index: number, patch: Record<string, unknown> = {}) => ({
	__typename: 'Member',
	_id: `6ac7992dd87bde19b9216e${String(index).padStart(2, '0')}`,
	memberNick: `creator_${index}`,
	memberFullName: `Creator ${index}`,
	memberImage: '',
	memberDesc: `Builds support bots, number ${index}.`,
	memberRankPosition: index + 1,
	memberActiveProducts: 3,
	memberFollowers: 12,
	memberLikes: 40,
	memberCategories: [],
	memberTopProducts: [],
	meFollowed: [],
	...patch,
});

const creatorsMock = (list: unknown[]): MockedResponse => ({
	request: { query: CreatorsCatalogQuery, variables: topCreatorsVariables() },
	result: {
		data: {
			getCreators: { __typename: 'Members', list, metaCounter: [{ __typename: 'TotalCounter', total: list.length }] },
		},
	},
});

describe('TopCreators', () => {
	it('asks for the eight best-ranked creators, the /creators order', () => {
		expect(HOME_CREATORS).toBe(8);
		expect(topCreatorsVariables().input).toMatchObject({ page: 1, limit: 8, sort: 'memberRank', direction: 'DESC' });
	});

	it('shows two rows of four short cards: profile link, rank, bio and the agent count, no Follow, then "All creators"', async () => {
		const list = Array.from({ length: HOME_CREATORS }, (_, index) => creator(index));
		renderWithProviders(<TopCreators />, { auth: { status: 'guest' }, mocks: [creatorsMock(list)] });

		const ranked = await screen.findByRole('list', { name: 'Top Creators' });
		const items = within(ranked).getAllByRole('listitem');
		expect(items).toHaveLength(8);
		expect(within(items[0]).getByRole('link', { name: 'Creator 0' })).toHaveAttribute('href', '/members/6ac7992dd87bde19b9216e00');
		expect(within(items[0]).getByLabelText('Rank 1')).toHaveTextContent('#1');
		expect(within(items[0]).getByText('@creator_0')).toBeInTheDocument();
		expect(within(items[0]).getByText('Builds support bots, number 0.')).toBeInTheDocument();
		expect(items[0]).toHaveTextContent('3 agents');
		expect(items[0]).not.toHaveTextContent('follower');
		expect(within(items[0]).queryByRole('button')).not.toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'All creators' })).toHaveAttribute('href', '/creators');
	});

	it('shows the nick when there is no full name, and no rank before the first nightly ranking', async () => {
		renderWithProviders(<TopCreators />, {
			auth: { status: 'guest' },
			mocks: [creatorsMock([creator(0, { memberFullName: '', memberRankPosition: null, memberDesc: '' })])],
		});

		const item = within(await screen.findByRole('list', { name: 'Top Creators' })).getByRole('listitem');
		expect(within(item).getByRole('link', { name: 'creator_0' })).toBeInTheDocument();
		expect(within(item).queryByLabelText(/^Rank/)).not.toBeInTheDocument();
	});

	it('leaves the block out when there are no creators', async () => {
		const { container } = renderWithProviders(<TopCreators />, { auth: { status: 'guest' }, mocks: [creatorsMock([])] });
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(container).toBeEmptyDOMElement();
		expect(screen.queryByRole('heading', { name: 'Top Creators' })).not.toBeInTheDocument();
	});
});
