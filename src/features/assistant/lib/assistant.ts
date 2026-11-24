import type { AskAssistantMutation } from '@/gql/graphql';
import { AssistantLocale } from '@/gql/enums';

export type AssistantAnswer = AskAssistantMutation['askAssistant'];

/** One question and what came back: an answer, a request error, or nothing yet (pending). */
export type AssistantTurn = {
	id: number;
	question: string;
	answer: AssistantAnswer | null;
	error: unknown;
};

/** The server's limit (D-54); the field stops typing at it. */
export const ASSISTANT_QUESTION_MAX = 500;

/** Conversations keep their last turns only: the panel stays light, and only the last question is sent back. */
export const ASSISTANT_TURNS_KEPT = 10;

/** A home-page visitor sees the assistant after scrolling past the hero (D-54); other pages show it at once. */
export const HOME_REVEAL_SCROLL_Y = 480;

/**
 * Public pages that carry the widget (D-54). Login/signup, the dashboard and the admin are left out, and so are pages
 * whose translations lack the error texts the panel may need (FAQ, about).
 */
const ASSISTANT_ROUTES = new Set([
	'/',
	'/agents',
	'/agents/[id]',
	'/briefs',
	'/briefs/[id]',
	'/creators',
	'/members/[id]',
	'/community',
	'/community/[id]',
]);

export const assistantShownOn = (pathname: string): boolean => ASSISTANT_ROUTES.has(pathname);

const LOCALES: Record<string, AssistantLocale> = {
	en: AssistantLocale.En,
	uz: AssistantLocale.Uz,
	ko: AssistantLocale.Ko,
};

/** The site language as the API names it; English for anything unknown. */
export const toAssistantLocale = (locale: string | undefined): AssistantLocale => LOCALES[locale ?? ''] ?? AssistantLocale.En;

/**
 * The question a follow-up is read against (review issue 3): the last one that got an answer from the assistant. A
 * failed request or a used-up allowance does not count, so "a cheaper one?" still refers to the real question.
 */
export const previousQuestionOf = (turns: AssistantTurn[]): string | undefined => {
	for (let i = turns.length - 1; i >= 0; i--) {
		const answer = turns[i].answer;
		if (answer && answer.status !== 'LIMIT_REACHED') return turns[i].question;
	}
	return undefined;
};

/** Questions left today, as the last answer reported it; null before the first answer. */
export const remainingOf = (turns: AssistantTurn[]): number | null => {
	for (let i = turns.length - 1; i >= 0; i--) {
		const answer = turns[i].answer;
		if (answer) return answer.remainingToday;
	}
	return null;
};

/** The login page, back to `next` afterwards (the pattern of the rest of the site). */
export const loginHref = (next: string): string => `/login?${new URLSearchParams({ next })}`;
