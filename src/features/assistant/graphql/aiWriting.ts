import { graphql } from '@/gql';

/** D-58: whether the API can write drafts (an LLM key is set); the "Write with AI" panel shows only then. */
export const AiWritingEnabledQuery = graphql(`
	query AiWritingEnabled {
		aiWritingEnabled
	}
`);

/** D-58: a brief draft from a business owner's notes (USER only). Fills the form, never publishes. */
export const DraftBriefWithAiMutation = graphql(`
	mutation DraftBriefWithAi($input: AiBriefDraftInput!) {
		draftBriefWithAi(input: $input) {
			status
			remainingToday
			draft {
				briefTitle
				briefCategory
				briefContent
			}
		}
	}
`);

/** D-58: an agent listing draft from a creator's notes (CREATOR only). Images, pricing and the demo link stay theirs. */
export const DraftAgentWithAiMutation = graphql(`
	mutation DraftAgentWithAi($input: AiAgentDraftInput!) {
		draftAgentWithAi(input: $input) {
			status
			remainingToday
			draft {
				productTitle
				productCategory
				productDesc
				productTags
			}
		}
	}
`);
