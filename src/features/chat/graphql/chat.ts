import { graphql } from '@/gql';

/** One message (D-49). Plain text. */
export const ChatMessageFieldsFragment = graphql(`
	fragment ChatMessageFields on ChatMessage {
		_id
		conversationId
		senderId
		messageText
		clientMessageId
		createdAt
	}
`);

/** A conversation as the inbox and the thread header need it. canWrite / readOnlyReason are computed on every read. */
export const ConversationFieldsFragment = graphql(`
	fragment ConversationFields on Conversation {
		_id
		offerId
		briefId
		userId
		creatorId
		lastMessageAt
		lastMessagePreview
		lastSenderId
		meUnread
		canWrite
		readOnlyReason
		userData {
			_id
			memberNick
			memberFullName
			memberImage
		}
		creatorData {
			_id
			memberNick
			memberFullName
			memberImage
		}
		briefData {
			_id
			briefTitle
			briefStatus
		}
		offerData {
			_id
			offerStatus
			offerPrice
			offerCurrency
			offerDeliveryDays
		}
	}
`);

export const MyConversationsQuery = graphql(`
	query MyConversations($input: OrdinaryInquiry!) {
		getMyConversations(input: $input) {
			list {
				...ConversationFields
			}
			metaCounter {
				total
			}
		}
	}
`);

export const ConversationQuery = graphql(`
	query Conversation($conversationId: String!) {
		getConversation(conversationId: $conversationId) {
			...ConversationFields
		}
	}
`);

/** Whether an offer has a conversation yet (the creator's "Message" button). */
export const OfferConversationQuery = graphql(`
	query OfferConversation($offerId: String!) {
		getOfferConversation(offerId: $offerId) {
			_id
			canWrite
		}
	}
`);

/** History by cursor (no cursor: latest; before: older; after: newer). Always oldest first. */
export const MessagesQuery = graphql(`
	query Messages($input: MessagesInquiry!) {
		getMessages(input: $input) {
			list {
				...ChatMessageFields
			}
			hasMore
		}
	}
`);

export const OpenConversationMutation = graphql(`
	mutation OpenConversation($offerId: String!) {
		openConversation(offerId: $offerId) {
			...ConversationFields
		}
	}
`);

export const SendMessageMutation = graphql(`
	mutation SendMessage($input: SendMessageInput!) {
		sendMessage(input: $input) {
			...ChatMessageFields
		}
	}
`);

export const MarkConversationReadMutation = graphql(`
	mutation MarkConversationRead($conversationId: String!) {
		markConversationRead(conversationId: $conversationId) {
			_id
			meUnread
		}
	}
`);
