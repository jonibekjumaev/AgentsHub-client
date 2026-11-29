import {
	BARGE_IN_ACTIVITY,
	QUESTION_ACTIVITY,
	createVoiceActivity,
	pickRecorderType,
	rms,
	type VoiceActivityOptions,
} from './voice';

/** How often the microphone's loudness is read (timers keep running in a background tab, animation frames do not). */
const SAMPLE_MS = 50;

/** The microphone of a call, as the call logic sees it (a fake in tests). */
export type Mic = {
	/** One question: records until the visitor has talked and paused; null when nobody talked or it was aborted. */
	record: (signal: AbortSignal) => Promise<Blob | null>;
	/** Resolves true as soon as the visitor talks (to interrupt the assistant), false when aborted. */
	waitForSpeech: (signal: AbortSignal) => Promise<boolean>;
	/** The loudness now (0…~0.3), for the animation. */
	level: () => number;
	close: () => void;
};

/** The speaker of a call (a fake in tests). */
export type Speaker = {
	/** Plays to the end; resolves early when aborted or when the audio fails (the answer is on screen anyway). */
	play: (src: string, signal: AbortSignal) => Promise<void>;
	close: () => void;
};

export type VoiceDevices = {
	openMic: () => Promise<Mic>;
	/** Created inside the click that starts the call: browsers let audio started there play later too. */
	createSpeaker: () => Speaker;
};

const watch = (
	analyser: AnalyserNode,
	options: VoiceActivityOptions,
	signal: AbortSignal,
	onActivity: (activity: ReturnType<ReturnType<typeof createVoiceActivity>>) => boolean,
): (() => void) => {
	const samples = new Float32Array(analyser.fftSize);
	const activity = createVoiceActivity(performance.now(), options);
	const timer = window.setInterval(() => {
		analyser.getFloatTimeDomainData(samples);
		if (onActivity(activity(rms(samples), performance.now()))) window.clearInterval(timer);
	}, SAMPLE_MS);
	const stop = () => window.clearInterval(timer);
	signal.addEventListener('abort', stop, { once: true });
	return stop;
};

/**
 * The browser microphone: one stream for the whole call (asking for it once), echo cancellation on so the
 * assistant's voice is not heard as the visitor's, and an analyser for loudness.
 */
export const openBrowserMic = async (): Promise<Mic> => {
	const stream = await navigator.mediaDevices.getUserMedia({
		audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
	});
	const context = new AudioContext();
	const analyser = context.createAnalyser();
	analyser.fftSize = 1024;
	context.createMediaStreamSource(stream).connect(analyser);
	const levelSamples = new Float32Array(analyser.fftSize);
	const type = pickRecorderType((candidate) => MediaRecorder.isTypeSupported(candidate));

	const record = (signal: AbortSignal) =>
		new Promise<Blob | null>((resolve) => {
			if (signal.aborted) return resolve(null);
			const recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
			const chunks: Blob[] = [];
			let keep = false;
			recorder.ondataavailable = (event) => {
				if (event.data.size) chunks.push(event.data);
			};
			recorder.onstop = () =>
				resolve(keep && chunks.length ? new Blob(chunks, { type: recorder.mimeType || type || 'audio/webm' }) : null);
			const finish = (useIt: boolean) => {
				keep = useIt;
				if (recorder.state !== 'inactive') recorder.stop();
			};
			signal.addEventListener('abort', () => finish(false), { once: true });
			recorder.start(250);
			watch(analyser, QUESTION_ACTIVITY, signal, (activity) => {
				if (activity === 'done' || activity === 'nothing') {
					finish(activity === 'done');
					return true;
				}
				return false;
			});
		});

	const waitForSpeech = (signal: AbortSignal) =>
		new Promise<boolean>((resolve) => {
			if (signal.aborted) return resolve(false);
			signal.addEventListener('abort', () => resolve(false), { once: true });
			watch(analyser, BARGE_IN_ACTIVITY, signal, (activity) => {
				if (activity !== 'spoke') return false;
				resolve(true);
				return true;
			});
		});

	return {
		record,
		waitForSpeech,
		level: () => {
			analyser.getFloatTimeDomainData(levelSamples);
			return rms(levelSamples);
		},
		close: () => {
			stream.getTracks().forEach((track) => track.stop());
			void context.close();
		},
	};
};

/** One <audio> element for the whole call, so the permission to play from the starting click carries over. */
export const createBrowserSpeaker = (): Speaker => {
	const audio = new Audio();
	audio.preload = 'auto';
	return {
		play: (src, signal) =>
			new Promise<void>((resolve) => {
				if (signal.aborted) return resolve();
				const done = () => {
					audio.onended = null;
					audio.onerror = null;
					resolve();
				};
				audio.onended = done;
				audio.onerror = done;
				signal.addEventListener(
					'abort',
					() => {
						audio.pause();
						done();
					},
					{ once: true },
				);
				audio.src = src;
				// a refused autoplay (some phones) only loses the sound: the answer is on screen
				audio.play().catch(done);
			}),
		close: () => {
			audio.pause();
			audio.removeAttribute('src');
		},
	};
};

export const browserVoiceDevices: VoiceDevices = { openMic: openBrowserMic, createSpeaker: createBrowserSpeaker };
