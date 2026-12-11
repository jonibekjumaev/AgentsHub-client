import type { ReactNode } from 'react';
import { MockedProvider, type MockedResponse } from '@apollo/client/testing';
import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AskAssistantByVoiceMutation } from '../graphql/assistant';
import type { AssistantAnswer } from '../lib/assistant';
import type { Mic, Speaker, VoiceDevices } from '../lib/devices';
import type { AssistantState } from './useAssistant';
import { useVoiceCall } from './useVoiceCall';

const answer = (overrides: Partial<AssistantAnswer> = {}): AssistantAnswer =>
	({
		__typename: 'AssistantAnswer',
		status: 'ANSWERED',
		answer: 'InstaReply bot fits.',
		outOfScope: false,
		needsDetails: false,
		contactSupport: false,
		loginRequired: false,
		remainingToday: 12,
		brief: null,
		picks: [],
		...overrides,
	} as AssistantAnswer);

type Voice = {
	status: 'HEARD' | 'EMPTY' | 'LIMIT_REACHED' | 'UNAVAILABLE';
	transcript?: string;
	loginRequired?: boolean;
	speechUrl?: string | null;
	answer?: AssistantAnswer | null;
};

/** One askAssistantByVoice answer, for any recording (a File cannot be matched by value). */
const voiceMock = (voice: Voice, seen?: (variables: Record<string, unknown>) => void): MockedResponse => ({
	request: { query: AskAssistantByVoiceMutation },
	variableMatcher: (variables: Record<string, unknown>) => {
		seen?.(variables);
		return true;
	},
	result: {
		data: {
			askAssistantByVoice: {
				__typename: 'AssistantVoiceAnswer',
				status: voice.status,
				transcript: voice.transcript ?? '',
				loginRequired: voice.loginRequired ?? false,
				remainingVoiceToday: 4,
				speechUrl: voice.speechUrl ?? null,
				answer: voice.answer ?? null,
			},
		},
	},
});

/** Waits until `signal` aborts, then resolves with `value` (a device that runs until the call moves on). */
const untilAborted = <T,>(signal: AbortSignal, value: T) =>
	new Promise<T>((resolve) => {
		if (signal.aborted) resolve(value);
		signal.addEventListener('abort', () => resolve(value), { once: true });
	});

/**
 * A fake microphone and speaker. `recordings` are what the visitor "says" in order (null: nobody talked); after them
 * the microphone listens until the call moves on. The speaker plays to the end unless `holdSpeech`.
 */
const fakeDevices = (
	options: { recordings?: (Blob | null)[]; holdSpeech?: boolean; bargeIn?: boolean; denied?: boolean } = {},
) => {
	const recordings = [...(options.recordings ?? [new Blob(['voice'], { type: 'audio/webm;codecs=opus' })])];
	const mic = {
		record: vi.fn<Mic['record']>((signal) =>
			recordings.length ? Promise.resolve(recordings.shift()!) : untilAborted(signal, null),
		),
		waitForSpeech: vi.fn<Mic['waitForSpeech']>((signal) =>
			options.bargeIn ? Promise.resolve(true) : untilAborted(signal, false),
		),
		level: () => 0.1,
		close: vi.fn<Mic['close']>(),
	};
	const played: { src: string; signal: AbortSignal }[] = [];
	const speaker = {
		play: vi.fn<Speaker['play']>((src, signal) => {
			played.push({ src, signal });
			return options.holdSpeech || options.bargeIn ? untilAborted(signal, undefined) : Promise.resolve();
		}),
		close: vi.fn<Speaker['close']>(),
	};
	const devices: VoiceDevices = {
		openMic: vi.fn(() => (options.denied ? Promise.reject(new Error('NotAllowedError')) : Promise.resolve(mic))),
		createSpeaker: () => speaker,
	};
	return { devices, mic, speaker, played };
};

const fakeAssistant = () =>
	({
		addTurn: vi.fn(),
		history: vi.fn(() => [{ question: 'support bot', answer: 'Which channel?' }]),
	} as unknown as AssistantState & { addTurn: ReturnType<typeof vi.fn> });

const renderCall = (mocks: MockedResponse[], devices: VoiceDevices, assistant = fakeAssistant()) => {
	const wrapper = ({ children }: { children: ReactNode }) => <MockedProvider mocks={mocks}>{children}</MockedProvider>;
	const hook = renderHook(() => useVoiceCall(assistant, devices), { wrapper });
	return { ...hook, assistant };
};

describe('useVoiceCall (D-56)', () => {
	it('listens, asks the recording, adds the turn, reads the answer aloud, then listens again', async () => {
		const sent: Record<string, unknown>[] = [];
		const { devices, mic, speaker, played } = fakeDevices();
		const { result, assistant } = renderCall(
			[
				voiceMock(
					{ status: 'HEARD', transcript: 'telegram bot kerak', speechUrl: '/assistant/speech?t=a.b', answer: answer() },
					(variables) => sent.push(variables),
				),
			],
			devices,
		);

		act(() => result.current.start());
		expect(result.current.phase).toBe('connecting');

		await waitFor(() => expect(assistant.addTurn).toHaveBeenCalledWith('telegram bot kerak', answer()));
		expect(played[0].src).toBe('http://localhost:3005/assistant/speech?t=a.b');
		// after the answer: the visitor's turn again
		await waitFor(() => expect(mic.record).toHaveBeenCalledTimes(2));
		expect(result.current.phase).toBe('listening');

		const variables = sent[0] as { audio: File; input: unknown };
		expect(variables.audio).toBeInstanceOf(File);
		expect(variables.audio.name).toBe('question.webm');
		expect(variables.input).toEqual({ locale: 'EN', history: [{ question: 'support bot', answer: 'Which channel?' }] });

		act(() => result.current.stop());
		expect(result.current.phase).toBe('off');
		expect(mic.close).toHaveBeenCalled();
		expect(speaker.close).toHaveBeenCalled();
	});

	it('keeps listening when nobody talked, without asking anything', async () => {
		const { devices, mic } = fakeDevices({ recordings: [null, null] });
		const { result } = renderCall([], devices);
		act(() => result.current.start());
		await waitFor(() => expect(mic.record).toHaveBeenCalledTimes(3));
		expect(result.current.phase).toBe('listening');
		act(() => result.current.stop());
	});

	it('stops talking when the visitor talks over it, and listens', async () => {
		const { devices, mic, played } = fakeDevices({ bargeIn: true });
		const { result } = renderCall(
			[voiceMock({ status: 'HEARD', transcript: 'hi', speechUrl: '/assistant/speech?t=x', answer: answer() })],
			devices,
		);
		act(() => result.current.start());
		await waitFor(() => expect(mic.record).toHaveBeenCalledTimes(2));
		expect(played[0].signal.aborted).toBe(true);
		act(() => result.current.stop());
	});

	it('"let me talk" cuts the answer short', async () => {
		const { devices, mic, played } = fakeDevices({ holdSpeech: true });
		const { result } = renderCall(
			[voiceMock({ status: 'HEARD', transcript: 'hi', speechUrl: '/assistant/speech?t=x', answer: answer() })],
			devices,
		);
		act(() => result.current.start());
		await waitFor(() => expect(result.current.phase).toBe('speaking'));
		act(() => result.current.interrupt());
		await waitFor(() => expect(mic.record).toHaveBeenCalledTimes(2));
		expect(played[0].signal.aborted).toBe(true);
		act(() => result.current.stop());
	});

	it('ends the call with the reason: recordings used up (guest), voice off, questions used up', async () => {
		const voiceLimit = renderCall([voiceMock({ status: 'LIMIT_REACHED', loginRequired: true })], fakeDevices().devices);
		act(() => voiceLimit.result.current.start());
		await waitFor(() => expect(voiceLimit.result.current.phase).toBe('ended'));
		expect(voiceLimit.result.current.endedBy).toBe('voiceGuest');

		const off = renderCall([voiceMock({ status: 'UNAVAILABLE' })], fakeDevices().devices);
		act(() => off.result.current.start());
		await waitFor(() => expect(off.result.current.endedBy).toBe('unavailable'));

		const questions = renderCall(
			[
				voiceMock({
					status: 'HEARD',
					transcript: 'one more',
					speechUrl: '/assistant/speech?t=limit',
					answer: answer({ status: 'LIMIT_REACHED', answer: '', loginRequired: false }),
				}),
			],
			fakeDevices().devices,
		);
		act(() => questions.result.current.start());
		await waitFor(() => expect(questions.result.current.endedBy).toBe('questionsMember'));
		// the "used up" line was said before hanging up
		expect(questions.assistant.addTurn).toHaveBeenCalled();
	});

	it('ends with "denied" when the microphone is blocked, and with "error" when the request fails', async () => {
		const denied = renderCall([], fakeDevices({ denied: true }).devices);
		act(() => denied.result.current.start());
		await waitFor(() => expect(denied.result.current.endedBy).toBe('denied'));

		const failing = renderCall(
			[{ request: { query: AskAssistantByVoiceMutation }, variableMatcher: () => true, error: new Error('offline') }],
			fakeDevices().devices,
		);
		act(() => failing.result.current.start());
		await waitFor(() => expect(failing.result.current.endedBy).toBe('error'));
	});

	it('says "didn\'t catch that" and listens again without adding a turn', async () => {
		const { devices, mic, played } = fakeDevices();
		const { result, assistant } = renderCall(
			[voiceMock({ status: 'EMPTY', speechUrl: '/assistant/speech?t=again' })],
			devices,
		);
		act(() => result.current.start());
		await waitFor(() => expect(mic.record).toHaveBeenCalledTimes(2));
		expect(played).toHaveLength(1);
		expect(assistant.addTurn).not.toHaveBeenCalled();
		act(() => result.current.stop());
	});

	it('hangs up when the component goes away', async () => {
		const { devices, mic } = fakeDevices({ recordings: [] });
		const { result, unmount } = renderCall([], devices);
		act(() => result.current.start());
		await waitFor(() => expect(mic.record).toHaveBeenCalled());
		unmount();
		expect(mic.close).toHaveBeenCalled();
	});
});
