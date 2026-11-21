import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AcceptOfferMutation, BriefOffersQuery } from '../graphql/offers';
import { BRIEF_ID, CREATOR_ID, OFFER_ID, makeOffer, ownerMe } from '../test/fixtures';
import { BRIEF_OFFERS_PAGE_SIZE, BriefOffersSection } from './BriefOffersSection';

const creatorData = {
	__typename: 'Member' as const,
	_id: CREATOR_ID,
	memberNick: 'nova_labs',
	memberFullName: 'Nova Labs',
	memberImage: '',
};
const listMock = (list: object[]): MockedResponse => ({
	request: {
		query: BriefOffersQuery,
		variables: { input: { page: 1, limit: BRIEF_OFFERS_PAGE_SIZE, search: { briefId: BRIEF_ID } } },
	},
	result: {
		data: {
			getBriefOffers: { __typename: 'Offers', list, metaCounter: [{ __typename: 'TotalCounter', total: list.length }] },
		},
	},
});

const pending = { ...makeOffer(), invited: true, creatorData };
const declined = {
	...makeOffer({ _id: '6ac7992dd87bde19b9216e02', offerStatus: 'DECLINED', expiresAt: null }),
	invited: false,
	creatorData: { ...creatorData, _id: '6ac7992dd87bde19b9216c98', memberNick: 'echo_ai', memberFullName: 'Echo AI' },
};
const ofDeletedCreator = { ...makeOffer({ _id: '6ac7992dd87bde19b9216e03' }), invited: false, creatorData: null };

describe('BriefOffersSection (D-48)', () => {
	it('lists the offers: the creator, invited mark, status; Accept / Decline only on PENDING ones', async () => {
		renderWithProviders(<BriefOffersSection briefId={BRIEF_ID} />, {
			mocks: [listMock([pending, declined, ofDeletedCreator])],
			auth: { status: 'member', me: ownerMe as Me },
		});

		const first = await screen.findByRole('article', { name: 'Offer from Nova Labs' });
		expect(within(first).getByRole('link', { name: '@nova_labs' })).toHaveAttribute('href', `/members/${CREATOR_ID}`);
		expect(within(first).getByText('Invited')).toBeInTheDocument();
		expect(within(first).getByRole('button', { name: 'Accept' })).toBeInTheDocument();

		// a final status: no actions
		const second = screen.getByRole('article', { name: 'Offer from Echo AI' });
		expect(within(second).getByText('Declined')).toBeInTheDocument();
		expect(within(second).queryByRole('button')).not.toBeInTheDocument();

		// a deleted creator (D-38): no link, and nothing to accept
		const third = screen.getByRole('article', { name: 'Offer from Deleted member' });
		expect(within(third).queryByRole('link')).not.toBeInTheDocument();
		expect(within(third).queryByRole('button')).not.toBeInTheDocument();
	});

	it('accepting asks first, then calls acceptOffer', async () => {
		const user = userEvent.setup();
		const accepted = vi.fn(() => ({ data: { acceptOffer: makeOffer({ offerStatus: 'ACCEPTED', expiresAt: null }) } }));
		renderWithProviders(<BriefOffersSection briefId={BRIEF_ID} />, {
			mocks: [
				listMock([pending]),
				{ request: { query: AcceptOfferMutation, variables: { offerId: OFFER_ID } }, result: accepted },
				listMock([{ ...pending, offerStatus: 'ACCEPTED', expiresAt: null }]), // the refetch
			],
			auth: { status: 'member', me: ownerMe as Me },
		});

		await user.click(await screen.findByRole('button', { name: 'Accept' }));
		const dialog = await screen.findByRole('dialog', { name: 'Accept the offer from @nova_labs?' });
		expect(accepted).not.toHaveBeenCalled();
		await user.click(within(dialog).getByRole('button', { name: 'Accept' }));

		await waitFor(() => expect(accepted).toHaveBeenCalled());
		expect(await screen.findByText('Offer accepted. Contact the creator to start.')).toBeInTheDocument();
	});

	it('no offers yet: a hint how creators find the brief', async () => {
		renderWithProviders(<BriefOffersSection briefId={BRIEF_ID} />, {
			mocks: [listMock([])],
			auth: { status: 'member', me: ownerMe as Me },
		});
		expect(await screen.findByText(/No offers yet/)).toBeInTheDocument();
	});
});
