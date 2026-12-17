import { describe, expect, it } from 'vitest';
import followsUz from '../../../../public/locales/uz/follows.json';

/** Product decision: in Uzbek the follow button and follower counts stay in English ("Follow", "followers"). */
describe('uz keeps follow labels in English', () => {
	it('follow button and follower counts', () => {
		expect([followsUz.follow, followsUz.following, followsUz.unfollow]).toEqual(['Follow', 'Following', 'Unfollow']);
		expect(followsUz.followLabel).toBe('Follow @{{nick}}');
		expect(followsUz.followers_other).toBe('{{formatted}} followers');
	});
});
