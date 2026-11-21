import { Direction } from '@/gql/enums';

export const ADMIN_PAGE_SIZE = 20;

/** One shape for every admin list: newest first, page, optional status and text. */
export type AdminListState = { status: string; text: string; page: number };
export const DEFAULT_ADMIN_LIST: AdminListState = { status: 'all', text: '', page: 1 };

/**
 * `Search` is the table's search input type. The status comes from the table's own status list (one of the
 * field's enum values), and `withText` is false for inputs without `text` (ABAISearch).
 */
export const adminVariables = <Search extends object>(state: AdminListState, statusField: keyof Search & string, withText = true) => ({
	input: {
		page: state.page,
		limit: ADMIN_PAGE_SIZE,
		sort: 'createdAt',
		direction: Direction.Desc,
		search: {
			...(state.status !== 'all' && { [statusField]: state.status }),
			...(withText && state.text && { text: state.text }),
		} as Search,
	},
});

/**
 * Allowed transitions (§3.5, §3.7, §3.12, D-28, D-29, D-30). "remove" is the second, permanent step and
 * exists only for items already in DELETE.
 */
export type AdminAction = 'pause' | 'resume' | 'close' | 'reopen' | 'delete' | 'remove' | 'block' | 'unblock' | 'lock' | 'unlock';

export const productAdminActions = (status: string): AdminAction[] =>
	status === 'ACTIVE' ? ['pause', 'delete'] : status === 'PAUSED' ? ['resume', 'delete'] : status === 'DELETE' ? ['remove'] : [];

export const briefAdminActions = (status: string): AdminAction[] =>
	status === 'OPEN' ? ['close', 'delete'] : status === 'CLOSED' ? ['reopen', 'delete'] : status === 'DELETE' ? ['remove'] : [];

export const articleAdminActions = (status: string): AdminAction[] => (status === 'ACTIVE' ? ['delete'] : status === 'DELETE' ? ['remove'] : []);

/** Admins are not moderated from here; a deleted member can't come back from this screen. */
export const memberAdminActions = (status: string, type: string): AdminAction[] => {
	if (type === 'ADMIN') return [];
	if (status === 'ACTIVE') return ['block', 'delete'];
	if (status === 'BLOCK') return ['unblock', 'delete'];
	return [];
};

/** D-49: a conversation is locked or not; nothing else is changed from here. */
export const conversationAdminActions = (lockedByAdmin: boolean): AdminAction[] => (lockedByAdmin ? ['unlock'] : ['lock']);

/** The lock filter of the conversations table, as ConversationsAdminInquiry wants it. */
export const CONVERSATION_LOCK_STATES = ['LOCKED', 'UNLOCKED'] as const;
export const conversationAdminVariables = (state: AdminListState) => ({
	input: {
		page: state.page,
		limit: ADMIN_PAGE_SIZE,
		...(state.status !== 'all' && { lockedByAdmin: state.status === 'LOCKED' }),
	},
});

/**
 * Delete and remove can't be undone in the UI; blocking signs the member out on their next request (B17); locking stops
 * two members mid-conversation.
 */
export const adminNeedsConfirm = (action: AdminAction): boolean =>
	action === 'delete' || action === 'remove' || action === 'block' || action === 'lock';
