import { graphql } from '@/gql';

/**
 * One offer (D-48), as every offer view needs it. `offerStatus` is already the status the caller should see: a
 * PENDING offer past `expiresAt` comes back as EXPIRED, with expiresAt null.
 */
export const OfferFieldsFragment = graphql(`
	fragment OfferFields on Offer {
		_id
		briefId
		creatorId
		offerStatus
		offerCloseReason
		offerPrice
		offerCurrency
		offerDeliveryDays
		offerMessage
		sentAt
		expiresAt
		closedAt
		productData {
			_id
			productTitle
		}
	}
`);

/**
 * The offer views keep the brief page fresh by refetching it by name after any change: briefOffers, meOffer and the
 * owner's list all depend on the move the server really made (a re-send of an expired offer changes no count).
 */
export const OFFER_REFETCH = ['BriefDetail', 'BriefViewer', 'BriefOffers'];

export const CreateOfferMutation = graphql(`
	mutation CreateOffer($input: OfferInput!) {
		createOffer(input: $input) {
			...OfferFields
		}
	}
`);

export const UpdateOfferMutation = graphql(`
	mutation UpdateOffer($input: OfferUpdate!) {
		updateOffer(input: $input) {
			...OfferFields
		}
	}
`);

export const WithdrawOfferMutation = graphql(`
	mutation WithdrawOffer($offerId: String!) {
		withdrawOffer(offerId: $offerId) {
			...OfferFields
		}
	}
`);

export const AcceptOfferMutation = graphql(`
	mutation AcceptOffer($offerId: String!) {
		acceptOffer(offerId: $offerId) {
			...OfferFields
		}
	}
`);

export const DeclineOfferMutation = graphql(`
	mutation DeclineOffer($offerId: String!) {
		declineOffer(offerId: $offerId) {
			...OfferFields
		}
	}
`);

/** The brief owner's list of one brief's offers, with the creator and the "invited" mark. */
export const BriefOffersQuery = graphql(`
	query BriefOffers($input: BriefOffersInquiry!) {
		getBriefOffers(input: $input) {
			list {
				...OfferFields
				invited
				creatorData {
					_id
					memberNick
					memberFullName
					memberImage
				}
			}
			metaCounter {
				total
			}
		}
	}
`);

/** /dashboard/offers for a creator: their offers with the brief they answer. */
export const MyOffersQuery = graphql(`
	query MyOffers($input: MyOffersInquiry!) {
		getMyOffers(input: $input) {
			list {
				...OfferFields
				briefData {
					_id
					briefTitle
					briefStatus
					memberData {
						_id
						memberNick
					}
				}
			}
			metaCounter {
				total
			}
		}
	}
`);

/** /dashboard/invites for a creator. */
export const MyInvitesQuery = graphql(`
	query MyInvites($input: OrdinaryInquiry!) {
		getMyInvites(input: $input) {
			list {
				_id
				createdAt
				briefData {
					_id
					briefTitle
					briefStatus
					briefBudget
					briefCurrency
					briefOffers
				}
				userData {
					_id
					memberNick
				}
			}
			metaCounter {
				total
			}
		}
	}
`);

/**
 * The owner's briefs with their offer counts: /dashboard/offers for a user, and the brief picker of the invite dialog
 * (OPEN only there).
 */
export const OfferBriefsQuery = graphql(`
	query OfferBriefs($input: MyBriefsInquiry!) {
		getMyBriefs(input: $input) {
			list {
				_id
				briefTitle
				briefStatus
				briefOffers
				createdAt
			}
			metaCounter {
				total
			}
		}
	}
`);

export const InviteCreatorMutation = graphql(`
	mutation InviteCreator($briefId: String!, $creatorId: String!) {
		inviteCreator(briefId: $briefId, creatorId: $creatorId) {
			_id
			briefId
			creatorId
		}
	}
`);

/** The creator's own ACTIVE agents, for "attach an agent" in the offer form. */
export const OfferAgentsQuery = graphql(`
	query OfferAgents {
		getCreatorProducts(input: { page: 1, limit: 50, search: { productStatus: ACTIVE } }) {
			list {
				_id
				productTitle
			}
		}
	}
`);
