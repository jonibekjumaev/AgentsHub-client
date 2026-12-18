import { useEffect } from 'react';
import { clearChunkReloadMark, isChunkLoadError, reloadOnceForChunk, reportClientError } from './clientErrors';

/**
 * D-72, mounted once in _app: errors outside React's render (event handlers, timers, promises nobody awaited) go to
 * the same report as the boundary's; a missing chunk reloads the page once. A run that gets this far on the new
 * build clears the reload mark after a while, so the next deploy can reload again.
 */
export const useClientErrorReporting = (): void => {
	useEffect(() => {
		const handle = (value: unknown, source: 'window' | 'rejection') => {
			if (isChunkLoadError(value) && reloadOnceForChunk()) return;
			reportClientError(value, source);
		};
		const onError = (event: ErrorEvent) => handle(event.error ?? event.message, 'window');
		const onRejection = (event: PromiseRejectionEvent) => handle(event.reason, 'rejection');
		window.addEventListener('error', onError);
		window.addEventListener('unhandledrejection', onRejection);
		const settled = window.setTimeout(clearChunkReloadMark, 30_000);
		return () => {
			window.removeEventListener('error', onError);
			window.removeEventListener('unhandledrejection', onRejection);
			window.clearTimeout(settled);
		};
	}, []);
};
