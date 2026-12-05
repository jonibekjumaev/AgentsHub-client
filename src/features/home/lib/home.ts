import { AgentCategory, BriefStatus, Direction, ProductPricing } from '@/gql/enums';

/**
 * Home sections: a few items each, the same documents as the full lists (one cache, no new types).
 * Every list is fetched at build / ISR time without a token (public data only).
 */
export const HOME_AGENTS = 6;
export const HOME_BRIEFS = 3;
/** Agent names shown on a category tile. */
export const CATEGORY_AGENT_NAMES = 3;

/**
 * Below both of these, a home agent card says "New" instead of "1 like · 2 views": small numbers on a showcase
 * read as "nobody is here". The agent page always shows the real counts.
 */
export const STATS_MIN_LIKES = 10;
export const STATS_MIN_VIEWS = 100;

export const showsAgentStats = (agent: { productLikes: number; productViews: number }): boolean =>
	agent.productLikes >= STATS_MIN_LIKES || agent.productViews >= STATS_MIN_VIEWS;

/** The tabs above the home agents grid. */
export const HOME_AGENT_TABS = ['top', 'newest', 'free'] as const;
export type HomeAgentTab = typeof HOME_AGENT_TABS[number];

/** Order of the category tiles (the same eight the catalog filters by). */
export const HOME_CATEGORIES: AgentCategory[] = [
	AgentCategory.CustomerSupport,
	AgentCategory.Sales,
	AgentCategory.Marketing,
	AgentCategory.Content,
	AgentCategory.DataAnalysis,
	AgentCategory.Automation,
	AgentCategory.Education,
	AgentCategory.Other,
];

/** Top-ranked: the nightly productRank. Newest: createdAt. Free: the FREE pricing, ranked. */
export const homeAgentsVariables = (tab: HomeAgentTab) => ({
	input: {
		page: 1,
		limit: HOME_AGENTS,
		sort: tab === 'newest' ? 'createdAt' : 'productRank',
		direction: Direction.Desc,
		search: tab === 'free' ? { pricingList: [ProductPricing.Free] } : {},
	},
});

/**
 * The newest briefs a creator can still answer: open and not past their deadline (an expired brief on the
 * home page reads as "this place is dead").
 */
export const latestBriefsVariables = () => ({
	input: {
		page: 1,
		limit: HOME_BRIEFS,
		sort: 'createdAt',
		direction: Direction.Desc,
		search: { briefStatus: BriefStatus.Open, hidePastDeadline: true },
	},
});

/** A few top-ranked agent names for one category tile. */
export const categoryAgentsVariables = (category: AgentCategory) => ({
	input: {
		page: 1,
		limit: CATEGORY_AGENT_NAMES,
		sort: 'productRank',
		direction: Direction.Desc,
		search: { categoryList: [category] },
	},
});
