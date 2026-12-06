import { graphql } from '@/gql';

/** What an answer shows, typed or spoken. Picks carry what a compact agent row needs. */
export const AssistantAnswerFields = graphql(`
	fragment AssistantAnswerFields on AssistantAnswer {
		status
		answer
		outOfScope
		needsDetails
		contactSupport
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
				productCurrency
				productCategory
				memberData {
					_id
					memberNick
				}
			}
		}
	}
`);

/** D-54: one question to the AI assistant. */
export const AskAssistantMutation = graphql(`
	mutation AskAssistant($input: AssistantInput!) {
		askAssistant(input: $input) {
			...AssistantAnswerFields
		}
	}
`);

/** D-56: whether the API takes voice questions (a speech key is set); the phone button shows only then. */
export const AssistantVoiceEnabledQuery = graphql(`
	query AssistantVoiceEnabled {
		assistantVoiceEnabled
	}
`);

/** D-56: one spoken question: the words heard, the answer, and a link that reads it aloud. */
export const AskAssistantByVoiceMutation = graphql(`
	mutation AskAssistantByVoice($audio: Upload!, $input: AssistantVoiceInput!) {
		askAssistantByVoice(audio: $audio, input: $input) {
			status
			transcript
			loginRequired
			remainingVoiceToday
			speechUrl
			answer {
				...AssistantAnswerFields
			}
		}
	}
`);
