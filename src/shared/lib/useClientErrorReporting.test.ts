import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useClientErrorReporting } from './useClientErrorReporting';

const report = vi.fn();
const reloadOnce = vi.fn(() => false);
const clearMark = vi.fn();
vi.mock('./clientErrors', async (importOriginal) => ({
	...(await importOriginal<typeof import('./clientErrors')>()),
	reportClientError: (...args: unknown[]) => report(...args),
	reloadOnceForChunk: () => reloadOnce(),
	clearChunkReloadMark: () => clearMark(),
}));

describe('useClientErrorReporting (D-72)', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		report.mockClear();
		reloadOnce.mockClear();
		clearMark.mockClear();
	});
	afterEach(() => vi.useRealTimers());

	it('reports errors outside render and unhandled rejections, and stops when unmounted', () => {
		const { unmount } = renderHook(() => useClientErrorReporting());
		const error = new Error('in a click handler');
		window.dispatchEvent(new ErrorEvent('error', { error, message: error.message }));
		const rejection = new Event('unhandledrejection') as PromiseRejectionEvent;
		Object.defineProperty(rejection, 'reason', { value: new Error('nobody awaited') });
		window.dispatchEvent(rejection);

		expect(report).toHaveBeenNthCalledWith(1, error, 'window');
		expect(report.mock.calls[1][1]).toBe('rejection');

		unmount();
		window.dispatchEvent(new ErrorEvent('error', { error: new Error('after') }));
		expect(report).toHaveBeenCalledTimes(2);
	});

	it('reloads for a missing chunk instead of reporting, and clears the reload mark once the page has settled', () => {
		reloadOnce.mockReturnValueOnce(true);
		renderHook(() => useClientErrorReporting());
		const chunk = new Error('Loading chunk 3 failed.');
		chunk.name = 'ChunkLoadError';
		window.dispatchEvent(new ErrorEvent('error', { error: chunk }));
		expect(reloadOnce).toHaveBeenCalledTimes(1);
		expect(report).not.toHaveBeenCalled();

		vi.advanceTimersByTime(30_000);
		expect(clearMark).toHaveBeenCalledTimes(1);
	});
});
