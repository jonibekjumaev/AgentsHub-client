import type { AskAssistantMutation, AssistantHistoryTurn } from '@/gql/graphql';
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

/** Conversations keep their last turns only, so the panel stays light. */
export const ASSISTANT_TURNS_KEPT = 10;

/** D-71: the server's limits on the conversation sent with a question (more turns or longer answers are refused). */
export const ASSISTANT_HISTORY_TURNS = 6;
export const ASSISTANT_HISTORY_ANSWER_MAX = 600;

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
 * What the assistant said in a turn, as the conversation sends it back: its text, and the agents it showed by title, so
 * "a cheaper one?" or "why this one?" can be read. Cut to the server's limit.
 */
const spokenOf = (answer: AssistantAnswer): string => {
	const titles = answer.picks.map((pick) => pick.product.productTitle);
	const text = [answer.answer.trim(), titles.length ? `Agents shown: ${titles.join(', ')}` : ''].filter(Boolean).join('\n');
	return text.slice(0, ASSISTANT_HISTORY_ANSWER_MAX);
};

/**
 * D-71: the conversation a question is read against: the last turns that got an answer from the assistant, oldest
 * first. A failed request, a turn still waiting or a used-up allowance does not count, so "I said it above" still
 * refers to what was really answered.
 */
export const historyOf = (turns: AssistantTurn[]): AssistantHistoryTurn[] =>
	turns
		.flatMap((turn) =>
			turn.answer && turn.answer.status !== 'LIMIT_REACHED' ? [{ question: turn.question, answer: spokenOf(turn.answer) }] : [],
		)
		.slice(-ASSISTANT_HISTORY_TURNS);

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
