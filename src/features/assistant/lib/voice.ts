/**
 * D-56: the pure parts of talking to the assistant: which recording format the browser has, when the visitor has
 * started and stopped talking, and where a spoken answer plays from. No browser objects here, so all of it is tested.
 */

/** The formats MediaRecorder can write, best first (all accepted by the API): Chrome/Edge, Firefox, Safari. */
const RECORDER_TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];

/** The first recording format the browser supports; undefined lets MediaRecorder choose. */
export const pickRecorderType = (isTypeSupported: ((type: string) => boolean) | undefined): string | undefined =>
	RECORDER_TYPES.find((type) => isTypeSupported?.(type));

/** The file extension the API sees for a recording type (audio/webm;codecs=opus → webm). */
export const recordingExtension = (type: string): string => {
	const base = type.split(';')[0].trim();
	if (base === 'audio/mp4') return 'm4a';
	if (base === 'audio/ogg') return 'ogg';
	return 'webm';
};

/** Whether this browser can hold a call: a microphone API and a recorder (not in old browsers or insecure pages). */
export const canRecord = (scope: {
	navigator?: { mediaDevices?: { getUserMedia?: unknown } };
	MediaRecorder?: unknown;
	isSecureContext?: boolean;
}): boolean => Boolean(scope.isSecureContext && scope.navigator?.mediaDevices?.getUserMedia && scope.MediaRecorder);

/** A spoken answer's address: the API returns a path, played from the API's origin. */
export const speechSource = (apiUrl: string, speechUrl: string): string => `${apiUrl.replace(/\/+$/, '')}${speechUrl}`;

/** Loudness of a block of samples (-1…1) as root mean square: 0 is silence, ~0.02+ is a voice near the mic. */
export const rms = (samples: ArrayLike<number>): number => {
	if (!samples.length) return 0;
	let sum = 0;
	for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
	return Math.sqrt(sum / samples.length);
};

export type VoiceActivityOptions = {
	/** Loudness that counts as a voice. */
	threshold: number;
	/** How long it must stay loud to count as talking (a cough or a click is shorter). */
	speechMs: number;
	/** How long the visitor is quiet after talking before the question is taken as finished. */
	silenceMs: number;
	/** Nobody talked for this long: give up on this recording (the call keeps listening). */
	noSpeechMs: number;
	/** The longest question (the API takes about 30 seconds). */
	maxMs: number;
};

/** Listening for a question: a natural pause of ~1.2 s ends it. */
export const QUESTION_ACTIVITY: VoiceActivityOptions = {
	threshold: 0.02,
	speechMs: 150,
	silenceMs: 1200,
	noSpeechMs: 10_000,
	maxMs: 29_000,
};

/**
 * Talking over the assistant while it speaks (barge-in): louder and longer than a question's start, so the
 * assistant's own voice leaking into the microphone (echo cancellation is not perfect) does not stop it.
 */
export const BARGE_IN_ACTIVITY: VoiceActivityOptions = {
	threshold: 0.06,
	speechMs: 350,
	silenceMs: Number.POSITIVE_INFINITY,
	noSpeechMs: Number.POSITIVE_INFINITY,
	maxMs: Number.POSITIVE_INFINITY,
};

/** continue: keep going; spoke: talking has started; done: they talked and stopped; nothing: no one talked. */
export type VoiceActivity = 'continue' | 'spoke' | 'done' | 'nothing';

/**
 * A voice activity detector fed with (loudness, time) samples. It reports `spoke` once when talking starts, `done`
 * after talking and then a pause, and `nothing` when no one talked in time; `continue` otherwise.
 */
export const createVoiceActivity = (start: number, options: VoiceActivityOptions = QUESTION_ACTIVITY) => {
	let loudSince: number | null = null;
	let quietSince: number | null = null;
	let spoke = false;

	return (level: number, now: number): VoiceActivity => {
		if (now - start >= options.maxMs) return spoke ? 'done' : 'nothing';
		if (level >= options.threshold) {
			quietSince = null;
			loudSince ??= now;
			if (!spoke && now - loudSince >= options.speechMs) {
				spoke = true;
				return 'spoke';
			}
			return 'continue';
		}
		loudSince = null;
		if (spoke) {
			quietSince ??= now;
			return now - quietSince >= options.silenceMs ? 'done' : 'continue';
		}
		return now - start >= options.noSpeechMs ? 'nothing' : 'continue';
	};
};
