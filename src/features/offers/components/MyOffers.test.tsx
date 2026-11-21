import type { MockedResponse } from '@apollo/client/testing';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { MyOffersQuery, OfferBriefsQuery } from '../graphql/offers';
import { BRIEF_ID, creatorMe, makeOffer, ownerMe } from '../test/fixtures';
import { MY_OFFERS_PAGE_SIZE, MyOffers } from './MyOffers';
import { RECEIVED_OFFERS_PAGE_SIZE, ReceivedOffers } from './ReceivedOffers';

const briefData = {
	__typename: 'Brief',
	_id: BRIEF_ID,
	briefTitle: 'Bakery bot',
	briefStatus: 'OPEN',
	memberData: { __typename: 'Member', _id: '6ac7992dd87bde19b9216d99', memberNick: 'dilnoza_bakes' },
};

describe('MyOffers (creator, D-48)', () => {
	it('lists each offer with its brief, price and status', async () => {
		const mock: MockedResponse = {
			request: { query: MyOffersQuery, variables: { input: { page: 1, limit: MY_OFFERS_PAGE_SIZE } } },
			result: {
				data: {
					getMyOffers: {
						__typename: 'Offers',
						list: [{ ...makeOffer({ offerStatus: 'ACCEPTED', expiresAt: null }), briefData }],
						metaCounter: [{ __typename: 'TotalCounter', total: 1 }],
					},
				},
			},
		};
		renderWithProviders(<MyOffers />, { mocks: [mock], auth: { status: 'member', me: creatorMe as Me } });

		const list = await screen.findByRole('list', { name: 'My offers' });
		expect(within(list).getByRole('link', { name: 'Bakery bot' })).toHaveAttribute('href', `/briefs/${BRIEF_ID}`);
		expect(within(list).getByText('$300')).toBeInTheDocument();
		expect(within(list).getByText('Accepted')).toBeInTheDocument();
		expect(within(list).getByText(/by @dilnoza_bakes/)).toBeInTheDocument();
	});
});

describe('ReceivedOffers (user, D-48)', () => {
	it("lists the user's briefs with their offer counts, linking to the offers on the brief page", async () => {
		const mock: MockedResponse = {
			request: {
				query: OfferBriefsQuery,
				variables: { input: { page: 1, limit: RECEIVED_OFFERS_PAGE_SIZE, search: {} } },
			},
			result: {
				data: {
					getMyBriefs: {
						__typename: 'Briefs',
						list: [
							{
								__typename: 'Brief',
								_id: BRIEF_ID,
								briefTitle: 'Bakery bot',
								briefStatus: 'OPEN',
								briefOffers: 3,
								createdAt: '2026-11-01T10:00:00.000Z',
							},
						],
						metaCounter: [{ __typename: 'TotalCounter', total: 1 }],
					},
				},
			},
		};
		renderWithProviders(<ReceivedOffers />, { mocks: [mock], auth: { status: 'member', me: ownerMe as Me } });

		const list = await screen.findByRole('list', { name: 'Offers' });
		expect(within(list).getByText('3 offers')).toBeInTheDocument();
		expect(within(list).getByRole('link', { name: 'View offers' })).toHaveAttribute(
			'href',
			`/briefs/${BRIEF_ID}#offers`,
		);
	});
});
