import { describe, expect, it } from 'vitest';
import { AiWritingStatus, AssistantLocale } from '@/gql/enums';
import { canDraft, toAgentDraftInput, toBriefDraftInput, writingStatusKey } from './aiWriting';

describe('aiWriting (D-58)', () => {
	it('needs at least 10 characters of notes, spaces aside', () => {
		expect(canDraft('  short   ')).toBe(false);
		expect(canDraft('cake orders')).toBe(true);
	});

	it('sends only what the brief form already holds, trimmed', () => {
		expect(toBriefDraftInput('  lost orders on WhatsApp ', { title: '  ', content: '' }, AssistantLocale.Uz)).toEqual({
			notes: 'lost orders on WhatsApp',
			locale: 'UZ',
		});
		expect(
			toBriefDraftInput(
				'lost orders on WhatsApp',
				{ title: ' Order bot ', content: 'We bake cakes.' },
				AssistantLocale.En,
			),
		).toEqual({
			notes: 'lost orders on WhatsApp',
			locale: 'EN',
			currentTitle: 'Order bot',
			currentContent: 'We bake cakes.',
		});
	});

	it('sends the current tags (at most 10) only when there are some', () => {
		const tags = Array.from({ length: 12 }, (_, i) => `tag${i}`);
		expect(toAgentDraftInput('a telegram support bot', { title: '', desc: '', tags: [] }, AssistantLocale.En)).toEqual({
			notes: 'a telegram support bot',
			locale: 'EN',
		});
		expect(
			toAgentDraftInput('a telegram support bot', { title: 'Pilot', desc: 'Answers.', tags }, AssistantLocale.Ko)
				.currentTags,
		).toHaveLength(10);
	});

	it('has a message for every result without a draft', () => {
		expect(writingStatusKey(AiWritingStatus.Drafted)).toBeNull();
		expect(writingStatusKey(AiWritingStatus.Unclear)).toBe('common:assistant.writing.status.unclear');
		expect(writingStatusKey(AiWritingStatus.LimitReached)).toBe('common:assistant.writing.status.limit');
		expect(writingStatusKey(AiWritingStatus.Unavailable)).toBe('common:assistant.writing.status.unavailable');
	});
});
