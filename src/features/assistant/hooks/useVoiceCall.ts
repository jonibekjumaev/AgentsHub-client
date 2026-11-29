import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useMutation } from '@apollo/client';
import { env } from '@/config/env';
import { AskAssistantByVoiceMutation } from '../graphql/assistant';
import { toAssistantLocale } from '../lib/assistant';
import { browserVoiceDevices, type Mic, type Speaker, type VoiceDevices } from '../lib/devices';
import { recordingExtension, speechSource } from '../lib/voice';
import type { AssistantState } from './useAssistant';

/** Where a call is: off, opening the microphone, the visitor's turn, the assistant thinking or talking, or over. */
export type CallPhase = 'off' | 'connecting' | 'listening' | 'thinking' | 'speaking' | 'ended';

/**
 * Why a call ended by itself (null: the visitor hung up). The panel says it and offers what is left: typing, or
 * logging in for a guest.
 */
export type CallEnd =
	| 'denied' // no microphone permission
	| 'unavailable' // voice off, the site's daily cap, a failed transcription
	| 'questionsGuest' // a guest's questions for today are used up
	| 'questionsMember'
	| 'voiceGuest' // a guest's recordings for today are used up (typing still works)
	| 'voiceMember'
	| 'error'; // a request failed

export type VoiceCallState = {
	phase: CallPhase;
	endedBy: CallEnd | null;
	/** Starts a call; call it from the click itself (the browser allows sound and the microphone from there). */
	start: () => void;
	/** Hangs up: the microphone and the sound stop at once. */
	stop: () => void;
	/** While the assistant talks: stop it and listen (the button for what barge-in does by voice). */
	interrupt: () => void;
	/** Loudness of the microphone now, for the animation (0 when not listening). */
	level: () => number;
};

/**
 * D-56: a voice call with the assistant, like a phone call: listen → the visitor talks and pauses → the recording is
 * asked (`askAssistantByVoice`) → the answer joins the conversation and is read aloud → listen again. Talking over
 * the assistant stops it and starts the next question. One microphone stream for the whole call; everything stops
 * when the call ends or the component unmounts.
 */
export const useVoiceCall = (
	assistant: AssistantState,
	devices: VoiceDevices = browserVoiceDevices,
): VoiceCallState => {
	const { locale } = useRouter();
	const [askByVoice] = useMutation(AskAssistantByVoiceMutation);
	const [phase, setPhase] = useState<CallPhase>('off');
	const [endedBy, setEndedBy] = useState<CallEnd | null>(null);
	const session = useRef<{
		abort: AbortController;
		mic: Mic | null;
		speaker: Speaker;
		skip: AbortController | null;
	} | null>(null);
	// the latest values inside the long-running loop
	const assistantRef = useRef(assistant);
	assistantRef.current = assistant;
	const localeRef = useRef(locale);
	localeRef.current = locale;

	const teardown = useCallback(() => {
		const current = session.current;
		session.current = null;
		if (!current) return;
		current.abort.abort();
		current.mic?.close();
		current.speaker.close();
	}, []);

	const end = useCallback(
		(reason: CallEnd | null) => {
			teardown();
			setEndedBy(reason);
			setPhase(reason ? 'ended' : 'off');
		},
		[teardown],
	);

	const run = useCallback(
		async (current: NonNullable<typeof session.current>) => {
			const { signal } = current.abort;
			let mic: Mic;
			try {
				mic = await devices.openMic();
			} catch {
				if (!signal.aborted) end('denied');
				return;
			}
			if (signal.aborted) return mic.close();
			current.mic = mic;

			while (!signal.aborted) {
				setPhase('listening');
				const recording = await mic.record(signal);
				if (signal.aborted) return;
				if (!recording) continue; // nobody talked: keep listening

				setPhase('thinking');
				const audio = new File([recording], `question.${recordingExtension(recording.type)}`, { type: recording.type });
				const previousQuestion = assistantRef.current.previousQuestion();
				let voice;
				try {
					const { data } = await askByVoice({
						variables: {
							audio,
							input: {
								locale: toAssistantLocale(localeRef.current),
								...(previousQuestion ? { previousQuestion } : {}),
							},
						},
					});
					voice = data?.askAssistantByVoice;
				} catch {
					voice = undefined;
				}
				if (signal.aborted) return;
				if (!voice) return end('error');
				if (voice.status === 'LIMIT_REACHED') return end(voice.loginRequired ? 'voiceGuest' : 'voiceMember');
				if (voice.status === 'UNAVAILABLE') return end('unavailable');
				if (voice.status === 'HEARD' && voice.answer) assistantRef.current.addTurn(voice.transcript, voice.answer);

				if (voice.speechUrl) {
					setPhase('speaking');
					const skip = new AbortController();
					current.skip = skip;
					const stopSpeaking = () => skip.abort();
					signal.addEventListener('abort', stopSpeaking, { once: true });
					// whichever comes first: the end of the answer, or the visitor talking over it
					await Promise.race([
						current.speaker.play(speechSource(env.apiUrl, voice.speechUrl), skip.signal),
						mic.waitForSpeech(skip.signal),
					]);
					skip.abort();
					current.skip = null;
					signal.removeEventListener('abort', stopSpeaking);
				}
				if (signal.aborted) return;
				if (voice.answer?.status === 'LIMIT_REACHED') {
					return end(voice.answer.loginRequired ? 'questionsGuest' : 'questionsMember');
				}
			}
		},
		[askByVoice, devices, end],
	);

	const start = useCallback(() => {
		if (session.current) return;
		const current = { abort: new AbortController(), mic: null, speaker: devices.createSpeaker(), skip: null };
		session.current = current;
		setEndedBy(null);
		setPhase('connecting');
		void run(current);
	}, [devices, run]);

	const stop = useCallback(() => end(null), [end]);

	const interrupt = useCallback(() => session.current?.skip?.abort(), []);

	const level = useCallback(() => session.current?.mic?.level() ?? 0, []);

	// leaving the page or closing the assistant hangs up
	useEffect(() => teardown, [teardown]);

	return { phase, endedBy, start, stop, interrupt, level };
};
