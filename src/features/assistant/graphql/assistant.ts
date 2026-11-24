import { graphql } from '@/gql';

/** D-54: one question to the AI assistant. Picks carry what a compact agent row needs. */
export const AskAssistantMutation = graphql(`
	mutation AskAssistant($input: AssistantInput!) {
		askAssistant(input: $input) {
			status
			answer
			outOfScope
			loginRequired
			remainingToday
			brief {
				title
				content
			}
			picks {
				reason
				product {
					_id
					productTitle
					productPricing
					productPrice
					productImages
					memberData {
						_id
						memberNick
					}
				}
			}
		}
	}
`);
