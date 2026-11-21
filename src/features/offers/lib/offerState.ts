import { BriefStatus, OfferCloseReason, OfferStatus } from '@/gql/enums';
import type { OfferFieldsFragment } from '@/gql/graphql';

/**
 * What a creator can do with their offer on a brief (§3.6a): send one, manage a pending one, send it again, or nothing
 * (final, or the brief is closed). Mirrors the D-48 state machine; the API stays the judge.
 */
export type CreatorOfferAction = 'send' | 'manage' | 'resend' | 'none';

export const creatorOfferAction = (
	offer: Pick<OfferFieldsFragment, 'offerStatus' | 'offerCloseReason'> | null | undefined,
	briefStatus: string,
): CreatorOfferAction => {
	const open = briefStatus === BriefStatus.Open;
	if (!offer) return open ? 'send' : 'none';
	if (offer.offerStatus === OfferStatus.Pending) return 'manage';
	const resendable =
		offer.offerStatus === OfferStatus.Withdrawn ||
		offer.offerStatus === OfferStatus.Expired ||
		(offer.offerStatus === OfferStatus.Declined && offer.offerCloseReason === OfferCloseReason.BriefClosed);
	return resendable && open ? 'resend' : 'none';
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days left before a PENDING offer expires, at least 0; null without an expiry. */
export const daysLeft = (expiresAt: string | null | undefined, now: Date = new Date()): number | null => {
	if (!expiresAt) return null;
	const left = new Date(expiresAt).getTime() - now.getTime();
	return Number.isNaN(left) ? null : Math.max(0, Math.ceil(left / DAY_MS));
};
