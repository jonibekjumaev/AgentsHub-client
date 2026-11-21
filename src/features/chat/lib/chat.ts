import type { ChatMessageFieldsFragment, ConversationFieldsFragment } from '@/gql/graphql';

/** D-49 / §3.6b limits, mirrored from the API (it stays the judge). */
export const CHAT_TEXT_MAX = 3000;
export const CHAT_SEND_INTERVAL_MS = 1000;
export const CHAT_PAGE_SIZE = 30;
export const MESSAGES_PATH = '/dashboard/messages';

export const conversationHref = (conversationId: string) => `${MESSAGES_PATH}?c=${conversationId}`;

/** A pushed 1:1 chat frame (the community chat's frames on the same socket are not these and are ignored). */
export type ChatPush =
	| { event: 'chat:message'; conversationId: string; message: ChatMessageFieldsFragment }
	| { event: 'chat:read'; conversationId: string };

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const toMessage = (value: unknown): ChatMessageFieldsFragment | null => {
	if (!isObject(value)) return null;
	const { _id, conversationId, senderId, messageText, clientMessageId, createdAt } = value;
	if ([_id, conversationId, senderId, messageText, clientMessageId, createdAt].some((field) => typeof field !== 'string')) {
		return null;
	}
	return {
		_id: _id as string,
		conversationId: conversationId as string,
		senderId: senderId as string,
		messageText: messageText as string,
		clientMessageId: clientMessageId as string,
		createdAt: createdAt as string,
	};
};

/** Defensive: anything unknown or malformed is null and ignored, never shown. */
export const parseChatPush = (raw: unknown): ChatPush | null => {
	let frame: unknown;
	try {
		frame = typeof raw === 'string' ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
	if (!isObject(frame) || !isObject(frame.data) || typeof frame.data.conversationId !== 'string') return null;
	const { conversationId } = frame.data;
	if (frame.event === 'chat:read') return { event: 'chat:read', conversationId };
	if (frame.event === 'chat:message') {
		const message = toMessage(frame.data.message);
		return message ? { event: 'chat:message', conversationId, message } : null;
	}
	return null;
};

/** D-50: `notification:new` / `notification:read` on the same socket. Only the event name matters: they say "refetch". */
export const isNotificationPush = (raw: unknown): boolean => {
	try {
		const frame: unknown = typeof raw === 'string' ? JSON.parse(raw) : null;
		return isObject(frame) && (frame.event === 'notification:new' || frame.event === 'notification:read');
	} catch {
		return false;
	}
};

/**
 * Adds messages to a thread: one per _id (a send answers with the message AND the socket pushes it), ordered by _id
 * (ObjectIds sort by creation time). Pending local messages (no server _id yet) stay at the end in their order.
 */
export const mergeMessages = <M extends { _id: string; clientMessageId: string }>(current: M[], incoming: M[]): M[] => {
	const byId = new Map<string, M>();
	for (const message of [...current, ...incoming]) byId.set(message._id, message);
	// a stored message replaces the pending one that carried the same clientMessageId
	const values = Array.from(byId.values());
	const stored = new Set(values.filter((m) => !m._id.startsWith('pending:')).map((m) => m.clientMessageId));
	const all = values.filter((m) => !(m._id.startsWith('pending:') && stored.has(m.clientMessageId)));
	const pending = all.filter((m) => m._id.startsWith('pending:'));
	const saved = all.filter((m) => !m._id.startsWith('pending:')).sort((a, b) => (a._id < b._id ? -1 : a._id > b._id ? 1 : 0));
	return [...saved, ...pending];
};

/** A UUID per message (§3.6b): a retry with the same id stores nothing new. */
export const newClientMessageId = (): string => {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
	// very old browsers: RFC 4122 v4 from Math.random (only an idempotency key, not a secret)
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
		const random = (Math.random() * 16) | 0;
		return (char === 'x' ? random : (random & 0x3) | 0x8).toString(16);
	});
};

type Party = NonNullable<ConversationFieldsFragment['userData']>;

/** The other member of a conversation for this viewer; null when that member was deleted (D-38). */
export const otherParty = (conversation: Pick<ConversationFieldsFragment, 'userId' | 'userData' | 'creatorData'>, meId: string): Party | null =>
	conversation.userId === meId ? conversation.creatorData ?? null : conversation.userData ?? null;
