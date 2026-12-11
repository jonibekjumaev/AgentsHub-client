import { describe, expect, it } from 'vitest';
import {
	ASSISTANT_HISTORY_ANSWER_MAX,
	ASSISTANT_HISTORY_TURNS,
	assistantShownOn,
	historyOf,
	loginHref,
	remainingOf,
	toAssistantLocale,
	type AssistantAnswer,
	type AssistantTurn,
} from './assistant';

const answer = (overrides: Partial<AssistantAnswer> = {}): AssistantAnswer => ({
	status: 'ANSWERED',
	answer: 'ok',
	outOfScope: false,
	needsDetails: false,
	contactSupport: false,
	loginRequired: false,
	remainingToday: 10,
	brief: null,
	picks: [],
	...overrides,
});
const turn = (id: number, question: string, result: AssistantAnswer | null, error: unknown = null): AssistantTurn => ({
	id,
	question,
	answer: result,
	error,
});

describe('assistant lib (D-54)', () => {
	it('shows the widget on public pages only', () => {
		for (const path of ['/', '/agents', '/agents/[id]', '/briefs', '/briefs/[id]', '/creators', '/members/[id]', '/community']) {
			expect(assistantShownOn(path)).toBe(true);
		}
		for (const path of ['/login', '/signup', '/dashboard', '/dashboard/briefs/new', '/admin', '/faq', '/404']) {
			expect(assistantShownOn(path)).toBe(false);
		}
	});

	it('names the site language as the API does, English otherwise', () => {
		expect(toAssistantLocale('uz')).toBe('UZ');
		expect(toAssistantLocale('ko')).toBe('KO');
		expect(toAssistantLocale('en')).toBe('EN');
		expect(toAssistantLocale(undefined)).toBe('EN');
		expect(toAssistantLocale('fr')).toBe('EN');
	});

	it('sends back the answered turns only, skipping errors, waiting turns and used-up allowances (D-71)', () => {
		expect(historyOf([])).toEqual([]);
		expect(
			historyOf([
				turn(1, 'Instagram bot', answer({ answer: 'Which tasks?' })),
				turn(2, 'cheaper?', null, new Error('network')),
				turn(3, 'again', answer({ status: 'LIMIT_REACHED' })),
				turn(4, 'pending', null),
			]),
		).toEqual([{ question: 'Instagram bot', answer: 'Which tasks?' }]);
		// search results only: no text, but the agents shown still tell what was answered
		const pick = { reason: '', product: { productTitle: 'InstaReply' } } as AssistantAnswer['picks'][number];
		expect(historyOf([turn(1, 'a', answer({ status: 'SEARCH_ONLY', answer: '', picks: [pick] }))])).toEqual([
			{ question: 'a', answer: 'Agents shown: InstaReply' },
		]);
	});

	it('keeps the last turns and cuts long answers to the server limits (D-71)', () => {
		const many = Array.from({ length: ASSISTANT_HISTORY_TURNS + 3 }, (_, i) => turn(i, `q${i}`, answer({ answer: 'x'.repeat(900) })));
		const history = historyOf(many);
		expect(history).toHaveLength(ASSISTANT_HISTORY_TURNS);
		expect(history[0].question).toBe('q3');
		expect(history.every((item) => item.answer.length === ASSISTANT_HISTORY_ANSWER_MAX)).toBe(true);
	});

	it('reads the questions left from the last answer', () => {
		expect(remainingOf([])).toBeNull();
		expect(remainingOf([turn(1, 'a', answer({ remainingToday: 9 })), turn(2, 'b', null)])).toBe(9);
	});

	it('builds a login link back to a page', () => {
		expect(loginHref('/agents?q=bot')).toBe('/login?next=%2Fagents%3Fq%3Dbot');
	});
});
