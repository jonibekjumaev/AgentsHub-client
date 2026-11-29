import { AiWritingStatus, type AssistantLocale } from '@/gql/enums';
import type { AiAgentDraftInput, AiBriefDraftInput } from '@/gql/graphql';

/**
 * D-58 "Write with AI": the owner's rough notes become a draft for the brief or agent form. The draft only
 * fills the fields; the owner reads, edits and publishes it themselves. Limits mirror the API.
 */
export const AI_NOTES_MIN = 10;
export const AI_NOTES_MAX = 1500;
/** The API takes at most this many current tags (AiAgentDraftInput.currentTags). */
const CURRENT_TAGS_MAX = 10;

export type AiWritingKind = 'brief' | 'agent';

/** Enough to ask for a draft: the API rejects shorter notes with a validation error. */
export const canDraft = (notes: string): boolean => notes.trim().length >= AI_NOTES_MIN;

/** Trimmed text, or nothing: an empty field is not sent, so the helper writes it from scratch. */
const filled = (value: string): string | undefined => {
	const text = value.trim();
	return text ? text : undefined;
};

export type BriefCurrent = { title: string; content: string };
export type AgentCurrent = { title: string; desc: string; tags: string[] };

/** What the form holds already goes along, so a second try improves the owner's text instead of replacing it. */
export const toBriefDraftInput = (notes: string, current: BriefCurrent, locale: AssistantLocale): AiBriefDraftInput => {
	const currentTitle = filled(current.title);
	const currentContent = filled(current.content);
	return {
		notes: notes.trim(),
		locale,
		...(currentTitle ? { currentTitle } : {}),
		...(currentContent ? { currentContent } : {}),
	};
};

export const toAgentDraftInput = (notes: string, current: AgentCurrent, locale: AssistantLocale): AiAgentDraftInput => {
	const currentTitle = filled(current.title);
	const currentDesc = filled(current.desc);
	const currentTags = current.tags.slice(0, CURRENT_TAGS_MAX);
	return {
		notes: notes.trim(),
		locale,
		...(currentTitle ? { currentTitle } : {}),
		...(currentDesc ? { currentDesc } : {}),
		...(currentTags.length > 0 ? { currentTags } : {}),
	};
};

/** The message for a result without a draft (common.json assistant.writing.status.*). */
export const writingStatusKey = (status: AiWritingStatus): string | null => {
	switch (status) {
		case AiWritingStatus.Unclear:
			return 'common:assistant.writing.status.unclear';
		case AiWritingStatus.LimitReached:
			return 'common:assistant.writing.status.limit';
		case AiWritingStatus.Unavailable:
			return 'common:assistant.writing.status.unavailable';
		default:
			return null;
	}
};
