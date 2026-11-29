import { describe, expect, it } from 'vitest';
import {
	BARGE_IN_ACTIVITY,
	QUESTION_ACTIVITY,
	canRecord,
	createVoiceActivity,
	pickRecorderType,
	recordingExtension,
	rms,
	speechSource,
} from './voice';

/** Feeds a detector a sample every 50 ms from t=0: each entry is [loudness, how many ms of it]. */
const run = (stretches: [number, number][], options = QUESTION_ACTIVITY) => {
	const activity = createVoiceActivity(0, options);
	const seen: string[] = [];
	let now = 0;
	for (const [level, ms] of stretches) {
		for (let t = 0; t < ms; t += 50) {
			const result = activity(level, now);
			if (result !== 'continue') seen.push(`${result}@${now}`);
			if (result === 'done' || result === 'nothing') return seen;
			now += 50;
		}
	}
	return seen;
};

describe('voice activity (D-56)', () => {
	it('notices talking after a short stretch of voice, and the end after a pause', () => {
		expect(
			run([
				[0, 500],
				[0.05, 2000],
				[0, 2000],
			]),
		).toEqual(['spoke@650', 'done@3700']);
	});

	it('ignores a click or a cough shorter than the speech minimum', () => {
		expect(
			run([
				[0.2, 100],
				[0, 11_000],
			]),
		).toEqual(['nothing@10000']);
	});

	it('keeps listening through short pauses between words', () => {
		expect(
			run([
				[0.05, 1000],
				[0, 800],
				[0.05, 1000],
				[0, 1500],
			]),
		).toEqual(['spoke@150', 'done@4000']);
	});

	it('ends a long question at the maximum, and an empty one as nothing', () => {
		expect(run([[0.05, 40_000]])).toEqual(['spoke@150', `done@${QUESTION_ACTIVITY.maxMs}`]);
		expect(run([[0.01, 40_000]])).toEqual(['nothing@10000']);
	});

	it('needs a louder, longer voice to talk over the assistant, and never ends by itself', () => {
		expect(run([[0.05, 5000]], BARGE_IN_ACTIVITY)).toEqual([]);
		expect(run([[0.1, 1000]], BARGE_IN_ACTIVITY)).toEqual(['spoke@350']);
	});
});

describe('recording helpers (D-56)', () => {
	it('picks the first supported recording type: Chrome webm, Safari mp4, none', () => {
		expect(pickRecorderType((type) => type.startsWith('audio/webm'))).toBe('audio/webm;codecs=opus');
		expect(pickRecorderType((type) => type === 'audio/mp4')).toBe('audio/mp4');
		expect(pickRecorderType(() => false)).toBeUndefined();
		expect(pickRecorderType(undefined)).toBeUndefined();
	});

	it('names the file by its type', () => {
		expect(recordingExtension('audio/webm;codecs=opus')).toBe('webm');
		expect(recordingExtension('audio/mp4')).toBe('m4a');
		expect(recordingExtension('audio/ogg;codecs=opus')).toBe('ogg');
	});

	it('can record only with a microphone API, a recorder and a secure page', () => {
		const media = { mediaDevices: { getUserMedia: () => undefined } };
		expect(canRecord({ navigator: media, MediaRecorder: class {}, isSecureContext: true })).toBe(true);
		expect(canRecord({ navigator: media, MediaRecorder: class {}, isSecureContext: false })).toBe(false);
		expect(canRecord({ navigator: media, isSecureContext: true })).toBe(false);
		expect(canRecord({ navigator: {}, MediaRecorder: class {}, isSecureContext: true })).toBe(false);
	});

	it("plays a spoken answer from the API's origin", () => {
		expect(speechSource('http://localhost:3005/', '/assistant/speech?t=a.b')).toBe(
			'http://localhost:3005/assistant/speech?t=a.b',
		);
	});

	it('measures loudness as root mean square', () => {
		expect(rms([])).toBe(0);
		expect(rms([0.5, -0.5, 0.5, -0.5])).toBeCloseTo(0.5);
	});
});
