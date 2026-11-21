import { describe, expect, it } from 'vitest';
import { creatorOfferAction, daysLeft } from './offerState';

describe('creatorOfferAction (D-48)', () => {
	it.each([
		[null, 'OPEN', 'send'],
		[null, 'CLOSED', 'none'],
		[{ offerStatus: 'PENDING', offerCloseReason: null }, 'OPEN', 'manage'],
		[{ offerStatus: 'WITHDRAWN', offerCloseReason: null }, 'OPEN', 'resend'],
		[{ offerStatus: 'EXPIRED', offerCloseReason: null }, 'OPEN', 'resend'],
		[{ offerStatus: 'EXPIRED', offerCloseReason: null }, 'CLOSED', 'none'],
		[{ offerStatus: 'DECLINED', offerCloseReason: 'BRIEF_CLOSED' }, 'OPEN', 'resend'], // the brief reopened
		[{ offerStatus: 'DECLINED', offerCloseReason: null }, 'OPEN', 'none'], // declined by the owner: final
		[{ offerStatus: 'ACCEPTED', offerCloseReason: null }, 'OPEN', 'none'],
	] as const)('%o on a %s brief → %s', (offer, briefStatus, action) => {
		expect(creatorOfferAction(offer, briefStatus)).toBe(action);
	});
});

describe('daysLeft', () => {
	const now = new Date('2026-11-13T12:00:00.000Z');

	it('rounds up to whole days and never goes below 0', () => {
		expect(daysLeft('2026-11-27T12:00:00.000Z', now)).toBe(14);
		expect(daysLeft('2026-11-13T13:00:00.000Z', now)).toBe(1);
		expect(daysLeft('2026-11-12T12:00:00.000Z', now)).toBe(0);
	});

	it('null without an expiry', () => {
		expect(daysLeft(null, now)).toBeNull();
	});
});
