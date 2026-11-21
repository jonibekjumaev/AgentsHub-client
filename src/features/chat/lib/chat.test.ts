import { describe, expect, it } from 'vitest';
import { makeMessage } from '../test/fixtures';
import { conversationHref, isNotificationPush, mergeMessages, otherParty, parseChatPush } from './chat';

const { __typename: _typename, ...message } = makeMessage();

describe('parseChatPush (D-49)', () => {
	it('reads a chat:message frame and a chat:read frame', () => {
		const frame = JSON.stringify({ event: 'chat:message', data: { conversationId: message.conversationId, message } });
		expect(parseChatPush(frame)).toEqual({ event: 'chat:message', conversationId: message.conversationId, message });
		expect(parseChatPush(JSON.stringify({ event: 'chat:read', data: { conversationId: 'c1' } }))).toEqual({
			event: 'chat:read',
			conversationId: 'c1',
		});
	});

	it.each([
		['not JSON', 'hello'],
		['an unknown event', JSON.stringify({ event: 'other', data: { conversationId: 'c1' } })],
		['no conversationId', JSON.stringify({ event: 'chat:read', data: {} })],
		['a message missing a field', JSON.stringify({ event: 'chat:message', data: { conversationId: 'c1', message: { _id: 'x' } } })],
		['a non-string frame', 42],
	])('ignores %s', (_label, raw) => {
		expect(parseChatPush(raw)).toBeNull();
	});
});

describe('mergeMessages', () => {
	const a = { ...message, _id: '6ac7992dd87bde19b9217001', clientMessageId: 'a' };
	const b = { ...message, _id: '6ac7992dd87bde19b9217002', clientMessageId: 'b' };
	const pending = { ...message, _id: 'pending:c', clientMessageId: 'c' };

	it('keeps one copy per _id, in _id order, pending ones last', () => {
		expect(mergeMessages([b, pending], [a, b])).toEqual([a, b, pending]);
	});

	it('replaces a pending message with the stored one carrying the same clientMessageId', () => {
		const stored = { ...pending, _id: '6ac7992dd87bde19b9217003' };
		expect(mergeMessages([a, pending], [stored])).toEqual([a, stored]);
	});
});

describe('helpers', () => {
	it('links a conversation with ?c=', () => {
		expect(conversationHref('abc')).toBe('/dashboard/messages?c=abc');
	});

	it('picks the other member', () => {
		const user = { _id: 'u' } as never;
		const creator = { _id: 'c' } as never;
		const conversation = { userId: 'u', creatorId: 'c', userData: user, creatorData: creator };
		expect(otherParty(conversation as never, 'u')).toBe(creator);
		expect(otherParty(conversation as never, 'c')).toBe(user);
	});
});

describe('isNotificationPush (D-50)', () => {
	it('recognises notification:new and notification:read, nothing else', () => {
		expect(isNotificationPush(JSON.stringify({ event: 'notification:new', data: { notificationId: 'n1' } }))).toBe(true);
		expect(isNotificationPush(JSON.stringify({ event: 'notification:read', data: {} }))).toBe(true);
		expect(isNotificationPush(JSON.stringify({ event: 'chat:read', data: { conversationId: 'c1' } }))).toBe(false);
		expect(isNotificationPush('not json')).toBe(false);
		expect(isNotificationPush(42)).toBe(false);
	});
});
