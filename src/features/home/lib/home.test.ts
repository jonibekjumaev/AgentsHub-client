import { describe, expect, it } from 'vitest';
import {
	STATS_MIN_LIKES,
	STATS_MIN_VIEWS,
	categoryAgentsVariables,
	homeAgentsVariables,
	latestBriefsVariables,
	showsAgentStats,
} from './home';

describe('home list variables', () => {
	it('asks for six agents per tab: ranked, newest, free', () => {
		expect(homeAgentsVariables('top')).toEqual({
			input: { page: 1, limit: 6, sort: 'productRank', direction: 'DESC', search: {} },
		});
		expect(homeAgentsVariables('newest').input.sort).toBe('createdAt');
		expect(homeAgentsVariables('free').input).toMatchObject({ sort: 'productRank', search: { pricingList: ['FREE'] } });
	});

	it('shows the three newest briefs that are open and not past their deadline', () => {
		expect(latestBriefsVariables()).toEqual({
			input: {
				page: 1,
				limit: 3,
				sort: 'createdAt',
				direction: 'DESC',
				search: { briefStatus: 'OPEN', hidePastDeadline: true },
			},
		});
	});

	it('asks for three names per category', () => {
		expect(categoryAgentsVariables('SALES')).toEqual({
			input: { page: 1, limit: 3, sort: 'productRank', direction: 'DESC', search: { categoryList: ['SALES'] } },
		});
	});
});

describe('showsAgentStats', () => {
	it('shows the counts from 10 likes or 100 views, otherwise the card says "New"', () => {
		expect(showsAgentStats({ productLikes: 1, productViews: 3 })).toBe(false);
		expect(showsAgentStats({ productLikes: STATS_MIN_LIKES - 1, productViews: STATS_MIN_VIEWS - 1 })).toBe(false);
		expect(showsAgentStats({ productLikes: STATS_MIN_LIKES, productViews: 0 })).toBe(true);
		expect(showsAgentStats({ productLikes: 0, productViews: STATS_MIN_VIEWS })).toBe(true);
	});
});
