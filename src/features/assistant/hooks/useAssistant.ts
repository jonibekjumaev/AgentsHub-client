import { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useMutation } from '@apollo/client';
import { AskAssistantMutation } from '../graphql/assistant';
import {
	ASSISTANT_QUESTION_MAX,
	ASSISTANT_TURNS_KEPT,
	previousQuestionOf,
	remainingOf,
	toAssistantLocale,
	type AssistantAnswer,
	type AssistantTurn,
} from '../lib/assistant';

export type AssistantState = {
	turns: AssistantTurn[];
	pending: boolean;
	/** Questions left today; null until the first answer. */
	remaining: number | null;
	ask: (question: string) => Promise<void>;
	/** Asks the turn's question again (after a request error), in its place. */
	retry: (turnId: number) => Promise<void>;
	/** A new conversation: no turns, no previous question. */
	reset: () => void;
	/** D-56: a spoken question and its answer join the conversation as one turn (no request: the call made it). */
	addTurn: (question: string, answer: AssistantAnswer) => void;
	/** The question a follow-up is read against, now (the call reads it before each recording). */
	previousQuestion: () => string | undefined;
};

/**
 * The conversation with the AI assistant (D-54). One request at a time; each sends the site language and the last
 * answered question, so a follow-up is understood. Errors stay on their turn (the panel shows them with a retry).
 */
export const useAssistant = (): AssistantState => {
	const { locale } = useRouter();
	const [askAssistant, { loading }] = useMutation(AskAssistantMutation);
	const [turns, setTurns] = useState<AssistantTurn[]>([]);
	const nextId = useRef(1);
	const turnsRef = useRef(turns);
	turnsRef.current = turns;

	const run = useCallback(
		async (turnId: number, question: string, previousQuestion: string | undefined) => {
			const update = (patch: Partial<AssistantTurn>) =>
				setTurns((current) => current.map((turn) => (turn.id === turnId ? { ...turn, ...patch } : turn)));
			try {
				const { data } = await askAssistant({
					variables: {
						input: { question, locale: toAssistantLocale(locale), ...(previousQuestion ? { previousQuestion } : {}) },
					},
				});
				update({ answer: data?.askAssistant ?? null, error: data ? null : new Error('empty answer') });
			} catch (error) {
				update({ error });
			}
		},
		[askAssistant, locale],
	);

	const ask = useCallback(
		async (raw: string) => {
			const question = raw.trim().slice(0, ASSISTANT_QUESTION_MAX);
			if (!question || loading) return;
			const previousQuestion = previousQuestionOf(turnsRef.current);
			const id = nextId.current++;
			setTurns((current) => [...current, { id, question, answer: null, error: null }].slice(-ASSISTANT_TURNS_KEPT));
			await run(id, question, previousQuestion);
		},
		[loading, run],
	);

	const retry = useCallback(
		async (turnId: number) => {
			const index = turnsRef.current.findIndex((turn) => turn.id === turnId);
			if (index < 0 || loading) return;
			const turn = turnsRef.current[index];
			setTurns((current) => current.map((item) => (item.id === turnId ? { ...item, error: null } : item)));
			await run(turnId, turn.question, previousQuestionOf(turnsRef.current.slice(0, index)));
		},
		[loading, run],
	);

	const reset = useCallback(() => setTurns([]), []);

	const addTurn = useCallback((question: string, answer: AssistantAnswer) => {
		const id = nextId.current++;
		const turn: AssistantTurn = { id, question, answer, error: null };
		// the ref too: the call reads the previous question right after, before React renders
		turnsRef.current = [...turnsRef.current, turn].slice(-ASSISTANT_TURNS_KEPT);
		setTurns(turnsRef.current);
	}, []);

	const previousQuestion = useCallback(() => previousQuestionOf(turnsRef.current), []);

	return { turns, pending: loading, remaining: remainingOf(turns), ask, retry, reset, addTurn, previousQuestion };
};
