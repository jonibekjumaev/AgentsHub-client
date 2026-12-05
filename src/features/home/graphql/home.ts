import { graphql } from '@/gql';

/** A home agent card: the shared card fields plus the description its body shows (two lines). */
export const HomeAgentFragment = graphql(`
	fragment HomeAgent on Product {
		...AgentCard
		productDesc
	}
`);

/** The three home agent lists (top, newest, free). Public: built at ISR time without a token. */
export const HomeAgentsQuery = graphql(`
	query HomeAgents($input: ProductsInquiry!) {
		getProducts(input: $input) {
			list {
				...HomeAgent
			}
			metaCounter {
				total
			}
		}
	}
`);
