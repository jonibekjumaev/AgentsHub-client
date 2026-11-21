/**
 * The paths the offer views link to. Kept here, not imported from @/features/briefs: the brief page imports this
 * feature, so the other direction would be a cycle between the two index files.
 */
export const BRIEFS_PATH = '/briefs';
export const NEW_BRIEF_PATH = '/dashboard/briefs/new';
export const OFFERS_PATH = '/dashboard/offers';
export const INVITES_PATH = '/dashboard/invites';

export const briefPath = (briefId: string) => `/briefs/${briefId}`;
/** The owner's offers list on the brief page. */
export const briefOffersPath = (briefId: string) => `/briefs/${briefId}#offers`;
