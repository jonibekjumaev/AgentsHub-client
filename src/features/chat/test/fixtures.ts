import type { ChatMessageFieldsFragment, ConversationFieldsFragment } from '@/gql/graphql';

export const CONVERSATION_ID = '6ac7992dd87bde19b9216f01';
export const OFFER_ID = '6ac7992dd87bde19b9216e01';
export const BRIEF_ID = '6ac7992dd87bde19b9216d01';
export const OWNER_ID = '6ac7992dd87bde19b9216d99';
export const CREATOR_ID = '6ac7992dd87bde19b9216c99';

export const ownerMe = { _id: OWNER_ID, memberType: 'USER', memberStatus: 'ACTIVE', memberNick: 'dilnoza_bakes' };
export const creatorMe = { _id: CREATOR_ID, memberType: 'CREATOR', memberStatus: 'ACTIVE', memberNick: 'nova_labs' };

const member = (_id: string, memberNick: string, memberFullName: string) => ({
	__typename: 'Member' as const,
	_id,
	memberNick,
	memberFullName,
	memberImage: '',
});

/** A conversation as the API returns it (with __typename, for MockedProvider). */
export const makeConversation = (patch: Partial<ConversationFieldsFragment> = {}) => ({
	__typename: 'Conversation' as const,
	_id: CONVERSATION_ID,
	offerId: OFFER_ID,
	briefId: BRIEF_ID,
	userId: OWNER_ID,
	creatorId: CREATOR_ID,
	lastMessageAt: '2026-11-12T10:00:00.000Z' as string | null,
	lastMessagePreview: 'Can you start Monday?' as string | null,
	lastSenderId: OWNER_ID as string | null,
	meUnread: 0,
	canWrite: true,
	readOnlyReason: null as ConversationFieldsFragment['readOnlyReason'],
	userData: member(OWNER_ID, 'dilnoza_bakes', 'Dilnoza Karimova') as ConversationFieldsFragment['userData'],
	creatorData: member(CREATOR_ID, 'nova_labs', 'Nova Labs') as ConversationFieldsFragment['creatorData'],
	briefData: {
		__typename: 'ConversationBrief' as const,
		_id: BRIEF_ID,
		briefTitle: 'Support bot for a bakery',
		briefStatus: 'OPEN',
	} as ConversationFieldsFragment['briefData'],
	offerData: {
		__typename: 'ConversationOffer' as const,
		_id: OFFER_ID,
		offerStatus: 'ACCEPTED',
		offerPrice: 300,
		offerCurrency: 'USD' as const,
		offerDeliveryDays: 7,
	} as ConversationFieldsFragment['offerData'],
	...patch,
});

export const makeMessage = (patch: Partial<ChatMessageFieldsFragment> = {}) => ({
	__typename: 'ChatMessage' as const,
	_id: '6ac7992dd87bde19b9217001',
	conversationId: CONVERSATION_ID,
	senderId: OWNER_ID,
	messageText: 'Can you start Monday?',
	clientMessageId: '0b5b1c1e-6f0a-4e0e-9a51-6a2c1f0b0001',
	createdAt: '2026-11-12T10:00:00.000Z',
	...patch,
});
