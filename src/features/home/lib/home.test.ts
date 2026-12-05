import { describe, expect, it } from 'vitest';
import { categoryAgentsVariables, homeAgentsVariables, latestBriefsVariables } from './home';

describe('home list variables', () => {
	it('asks for eight agents per tab: ranked, newest, free', () => {
		expect(homeAgentsVariables('top')).toEqual({
			input: { page: 1, limit: 8, sort: 'productRank', direction: 'DESC', search: {} },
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

