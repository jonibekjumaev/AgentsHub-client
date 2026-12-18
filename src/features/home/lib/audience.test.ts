import { describe, expect, it } from 'vitest';
import { SIGNUP_AS_CREATOR_HREF, canPostBriefFrom, canSellFrom, homeAudience, sellHrefFor } from './audience';

describe('home audience: who sees "Post a brief" and "Sell your agent"', () => {
	it('treats a loading session like a guest (what the static page renders), and members by account type', () => {
		expect(homeAudience('loading', undefined)).toBe('guest');
		expect(homeAudience('guest', undefined)).toBe('guest');
		expect(homeAudience('member', 'USER')).toBe('buyer');
		expect(homeAudience('member', 'CREATOR')).toBe('creator');
		expect(homeAudience('member', 'ADMIN')).toBe('none');
	});

	it('lets a guest do both, a buyer only post, a creator only sell, an admin neither', () => {
		expect([canPostBriefFrom('guest'), canSellFrom('guest')]).toEqual([true, true]);
		expect([canPostBriefFrom('buyer'), canSellFrom('buyer')]).toEqual([true, false]);
		expect([canPostBriefFrom('creator'), canSellFrom('creator')]).toEqual([false, true]);
		expect([canPostBriefFrom('none'), canSellFrom('none')]).toEqual([false, false]);
	});

	it('sends a creator to the new agent form, a guest to signup as a creator', () => {
		expect(sellHrefFor('creator')).toBe('/dashboard/agents/new');
		expect(sellHrefFor('guest')).toBe(SIGNUP_AS_CREATOR_HREF);
		expect(SIGNUP_AS_CREATOR_HREF).toBe('/signup?role=CREATOR');
	});
});
