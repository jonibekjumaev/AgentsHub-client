import { env } from '@/config/env';

/**
 * D-72: what crashed in a visitor's browser goes to the API (POST /client-errors) and shows up in its log, so a
 * crash on someone's phone is no longer a guess. Production only; a page load sends at most MAX_REPORTS, each
 * message once. Nothing in a report names the member, and the path goes without its query (codes, tokens).
 */
export type ClientErrorSource = 'boundary' | 'window' | 'rejection';

// POST /client-errors: keep in step with the API's ClientErrorController
export const clientErrorsUrl = `${env.apiUrl}/client-errors`;
const MAX_REPORTS = 10;
const CHUNK_RELOAD_KEY = 'aihubs:chunk-reload';

const sent = new Set<string>();

const errorOf = (value: unknown): { name: string; message: string; stack: string } => {
	if (value instanceof Error) return { name: value.name, message: value.message, stack: value.stack ?? '' };
	if (typeof value === 'string') return { name: 'Error', message: value, stack: '' };
	return { name: 'Error', message: 'Non-error value thrown', stack: '' };
};

/** A JS file of the build that is gone: the page was loaded before a deploy (webpack's ChunkLoadError, CSS too). */
export const isChunkLoadError = (value: unknown): boolean => {
	const { name, message } = errorOf(value);
	return name === 'ChunkLoadError' || /Loading (CSS )?chunk [\w-]+ failed/i.test(message);
};

/** Chrome's translator and others mark <html> with translated-ltr / translated-rtl. */
export const isPageTranslated = (): boolean =>
	typeof document !== 'undefined' && /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className);

const storage = (): Storage | null => {
	try {
		return window.sessionStorage;
	} catch {
		return null; // blocked in some in-app browsers and private modes
	}
};

/** Whether this tab already reloaded once for a missing chunk (so a second miss is reported, not looped). */
export const alreadyReloadedForChunk = (): boolean => storage()?.getItem(CHUNK_RELOAD_KEY) === '1';

/**
 * After a deploy the old page's chunks are gone: load the page again, once per tab, so the visitor gets the new
 * build instead of an error. Returns false when it already did (or can't remember that it did), and then the
 * caller shows the error. Next.js already reloads by itself when a whole page fails to load on navigation.
 */
export const reloadOnceForChunk = (): boolean => {
	const store = storage();
	if (!store || store.getItem(CHUNK_RELOAD_KEY) === '1') return false;
	store.setItem(CHUNK_RELOAD_KEY, '1');
	window.location.reload();
	return true;
};

/** Clears the chunk-reload mark once the new build runs, so a later deploy can reload again. */
export const clearChunkReloadMark = (): void => {
	storage()?.removeItem(CHUNK_RELOAD_KEY);
};

type NextWindow = Window & { __NEXT_DATA__?: { buildId?: string } };

/** Sends one report; never throws and never waits on the answer. */
export const reportClientError = (value: unknown, source: ClientErrorSource): void => {
	if (!env.isProduction || typeof window === 'undefined') return;
	const error = errorOf(value);
	const key = `${error.name}:${error.message}`;
	if (sent.has(key) || sent.size >= MAX_REPORTS) return;
	sent.add(key);
	const body = JSON.stringify({
		source,
		...error,
		path: window.location.pathname,
		translated: isPageTranslated(),
		reloaded: alreadyReloadedForChunk(),
		buildId: (window as NextWindow).__NEXT_DATA__?.buildId ?? '',
	});
	try {
		void fetch(clientErrorsUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body,
		}).catch(() => undefined);
	} catch {
		// reporting must never become a second crash
	}
};

/** Test hook: forget what was sent. */
export const resetClientErrorReports = (): void => sent.clear();
