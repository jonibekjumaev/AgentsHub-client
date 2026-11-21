import { describe, expect, it } from 'vitest';
import { AUTHOR_ID, BRIEF_ID, ME_ID, makeNotification } from '../test/fixtures';
import { notificationHref, notificationTextKey } from './notifications';

describe('notificationHref (§3.6c)', () => {
	it.each([
		['OFFER_RECEIVED', 'BRIEF', `/briefs/${BRIEF_ID}#offers`],
		['OFFER_WITHDRAWN', 'BRIEF', `/briefs/${BRIEF_ID}#offers`],
		['OFFER_ACCEPTED', 'BRIEF', `/briefs/${BRIEF_ID}`],
		['OFFER_DECLINED', 'BRIEF', `/briefs/${BRIEF_ID}`],
		['INVITE', 'BRIEF', `/briefs/${BRIEF_ID}`],
		['COMMENT', 'BRIEF', `/briefs/${BRIEF_ID}`],
		['FOLLOW', 'MEMBER', `/members/${AUTHOR_ID}`],
		['COMMENT', 'MEMBER', `/members/${ME_ID}`],
	] as const)('%s on %s → %s', (notificationType, notificationGroup, href) => {
		expect(notificationHref(makeNotification({ notificationType, notificationGroup }))).toBe(href);
	});

	it('comments on an agent and an article open them', () => {
		expect(
			notificationHref(makeNotification({ notificationType: 'COMMENT', notificationGroup: 'PRODUCT', productId: 'p1' })),
		).toBe('/agents/p1');
		expect(
			notificationHref(makeNotification({ notificationType: 'COMMENT', notificationGroup: 'ARTICLE', articleId: 'a1' })),
		).toBe('/community/a1');
	});

	it('nothing to open without the id, or for a type this client does not know', () => {
		expect(notificationHref(makeNotification({ briefId: null }))).toBeNull();
		expect(notificationHref(makeNotification({ notificationType: 'NEW_THING' as never }))).toBeNull();
	});
});

describe('notificationTextKey', () => {
	it('words each type, a profile comment on its own, and an unknown type generically', () => {
		expect(notificationTextKey(makeNotification())).toBe('common:notifications.type.OFFER_ACCEPTED');
		expect(notificationTextKey(makeNotification({ notificationType: 'COMMENT', notificationGroup: 'MEMBER' }))).toBe(
			'common:notifications.type.COMMENT_PROFILE',
		);
		expect(notificationTextKey(makeNotification({ notificationType: 'NEW_THING' as never }))).toBe(
			'common:notifications.type.unknown',
		);
	});
});
