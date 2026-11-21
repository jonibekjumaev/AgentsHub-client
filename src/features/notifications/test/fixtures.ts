import type { NotificationFieldsFragment } from '@/gql/graphql';

export const ME_ID = '6ac7992dd87bde19b9216c99';
export const AUTHOR_ID = '6ac7992dd87bde19b9216d99';
export const BRIEF_ID = '6ac7992dd87bde19b9216d01';

export const creatorMe = { _id: ME_ID, memberType: 'CREATOR', memberStatus: 'ACTIVE', memberNick: 'nova_labs' };

/** A notification as the API returns it (with __typename, for MockedProvider). */
export const makeNotification = (patch: Partial<NotificationFieldsFragment> = {}) => ({
	__typename: 'Notification' as const,
	_id: '6ac7992dd87bde19b9218001',
	notificationType: 'OFFER_ACCEPTED' as NotificationFieldsFragment['notificationType'],
	notificationStatus: 'WAIT' as NotificationFieldsFragment['notificationStatus'],
	notificationGroup: 'BRIEF' as NotificationFieldsFragment['notificationGroup'],
	notificationTitle: 'Support bot for a bakery',
	notificationDesc: null as string | null,
	authorId: AUTHOR_ID,
	receiverId: ME_ID,
	productId: null as string | null,
	briefId: BRIEF_ID as string | null,
	articleId: null as string | null,
	createdAt: '2026-11-12T10:00:00.000Z',
	authorData: {
		__typename: 'Member' as const,
		_id: AUTHOR_ID,
		memberNick: 'dilnoza_bakes',
		memberFullName: 'Dilnoza Karimova',
		memberImage: '',
	} as NotificationFieldsFragment['authorData'],
	...patch,
});
