import type { OfferFieldsFragment } from '@/gql/graphql';

export const BRIEF_ID = '6ac7992dd87bde19b9216d01';
export const OWNER_ID = '6ac7992dd87bde19b9216d99';
export const CREATOR_ID = '6ac7992dd87bde19b9216c99';
export const OFFER_ID = '6ac7992dd87bde19b9216e01';

/** An offer as the API returns it (with __typename, for Apollo's MockedProvider). */
export const makeOffer = (patch: Partial<OfferFieldsFragment> = {}) => ({
	__typename: 'Offer' as const,
	_id: OFFER_ID,
	briefId: BRIEF_ID,
	creatorId: CREATOR_ID,
	offerStatus: 'PENDING' as OfferFieldsFragment['offerStatus'],
	offerCloseReason: null as OfferFieldsFragment['offerCloseReason'],
	offerPrice: 300,
	offerCurrency: 'USD' as const,
	offerDeliveryDays: 7,
	offerMessage: 'I built three support bots like this one.',
	sentAt: '2026-11-10T10:00:00.000Z',
	expiresAt: '2026-11-24T10:00:00.000Z' as string | null,
	closedAt: null as string | null,
	productData: null as { __typename: 'Product'; _id: string; productTitle: string } | null,
	...patch,
});

export const creatorMe = { _id: CREATOR_ID, memberType: 'CREATOR', memberStatus: 'ACTIVE', memberNick: 'nova_labs' };
export const ownerMe = { _id: OWNER_ID, memberType: 'USER', memberStatus: 'ACTIVE', memberNick: 'dilnoza_bakes' };
