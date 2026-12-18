import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/config/env', () => ({ env: { apiUrl: 'https://api.test', isProduction: true } }));

const load = () => import('./clientErrors');

describe('client error reports (D-72)', () => {
	const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 204 })));

	beforeEach(async () => {
		vi.stubGlobal('fetch', fetchMock);
		fetchMock.mockClear();
		window.sessionStorage.clear();
		document.documentElement.className = '';
		(await load()).resetClientErrorReports();
	});
	afterEach(() => vi.unstubAllGlobals());

	it('posts the error, the page path without its query, and whether the page was translated', async () => {
		const { reportClientError, clientErrorsUrl } = await load();
		window.history.replaceState(null, '', '/uz/agents?code=123456#x');
		document.documentElement.className = 'notranslate translated-ltr';
		const error = new Error("Failed to execute 'removeChild' on 'Node'");
		error.name = 'NotFoundError';

		reportClientError(error, 'boundary');

		expect(clientErrorsUrl).toBe('https://api.test/client-errors');
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
		expect(url).toBe('https://api.test/client-errors');
		expect(JSON.parse(init.body as string)).toMatchObject({
			source: 'boundary',
			name: 'NotFoundError',
			message: "Failed to execute 'removeChild' on 'Node'",
			path: '/uz/agents',
			translated: true,
			reloaded: false,
		});
		expect(init.body as string).not.toContain('123456');
	});

	it('sends each message once and at most ten per page load, and never throws when the network fails', async () => {
		const { reportClientError } = await load();
		reportClientError(new Error('same'), 'window');
		reportClientError(new Error('same'), 'window');
		for (let i = 0; i < 20; i++) reportClientError(new Error(`e${i}`), 'window');
		expect(fetchMock).toHaveBeenCalledTimes(10);

		fetchMock.mockImplementationOnce(() => Promise.reject(new Error('offline')));
		const { resetClientErrorReports } = await load();
		resetClientErrorReports();
		expect(() => reportClientError('plain string', 'rejection')).not.toThrow();
	});

	it('knows a chunk gone after a deploy', async () => {
		const { isChunkLoadError } = await load();
		const chunk = new Error('Loading chunk 123 failed.');
		chunk.name = 'ChunkLoadError';
		expect(isChunkLoadError(chunk)).toBe(true);
		expect(isChunkLoadError(new Error('Loading CSS chunk 9 failed.'))).toBe(true);
		expect(isChunkLoadError(new Error('Cannot read properties of undefined'))).toBe(false);
	});

	it('reloads once per tab for a missing chunk, then lets the error through', async () => {
		const { reloadOnceForChunk, alreadyReloadedForChunk, clearChunkReloadMark } = await load();
		const reload = vi.fn();
		vi.stubGlobal('location', { ...window.location, reload });

		expect(reloadOnceForChunk()).toBe(true);
		expect(reload).toHaveBeenCalledTimes(1);
		expect(alreadyReloadedForChunk()).toBe(true);
		expect(reloadOnceForChunk()).toBe(false);
		expect(reload).toHaveBeenCalledTimes(1);

		clearChunkReloadMark();
		expect(alreadyReloadedForChunk()).toBe(false);
	});
});
