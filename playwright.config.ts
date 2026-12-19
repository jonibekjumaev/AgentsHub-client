import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests (yarn e2e). They run the real site against the real API: the API repo's `npm run e2e:server` (an
 * in-memory database, codes kept instead of emailed), and the site built into .next-e2e/ so a running `yarn dev` is
 * left alone. Both start by themselves; see docs/E2E.md.
 *
 * This file is outside src/, so it may read process.env (src/config/env.ts is for the app).
 */
const SITE_PORT = 3100;
const API_PORT = 3005;
const SITE_URL = `http://127.0.0.1:${SITE_PORT}`;
const API_URL = `http://127.0.0.1:${API_PORT}`;
const isCI = Boolean(process.env.CI);
// "chrome" runs the Chrome installed on this machine instead of Playwright's own Chromium (no download needed)
const channel = process.env.E2E_BROWSER_CHANNEL || undefined;

export default defineConfig({
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: isCI,
	retries: isCI ? 1 : 0,
	workers: isCI ? 2 : undefined,
	reporter: isCI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
	timeout: 45_000,
	expect: { timeout: 10_000 },
	use: {
		baseURL: SITE_URL,
		trace: 'retain-on-failure',
		screenshot: 'only-on-failure',
	},
	projects: [
		{ name: 'desktop-chrome', use: { ...devices['Desktop Chrome'], channel } },
		{ name: 'pixel-7', use: { ...devices['Pixel 7'], channel } },
		// WebKit is what Safari and Telegram's iPhone browser run on
		{ name: 'iphone-14', use: { ...devices['iPhone 14'] } },
	],
	webServer: [
		{
			// first, so the site's build (ISR pages ask the API) finds it
			command: 'npm run e2e:server',
			cwd: process.env.E2E_API_DIR ?? '../AgentsHub',
			url: `${API_URL}/__e2e/health`,
			env: { E2E_API_PORT: String(API_PORT) },
			// the first run downloads the in-memory MongoDB (about 650 MB on Windows)
			timeout: 300_000,
			reuseExistingServer: !isCI,
		},
		{
			command: `yarn build && yarn start -p ${SITE_PORT}`,
			url: SITE_URL,
			env: {
				NEXT_DIST_DIR: '.next-e2e',
				NEXT_PUBLIC_API_URL: API_URL,
				NEXT_PUBLIC_API_GRAPHQL_URL: `${API_URL}/graphql`,
				NEXT_PUBLIC_API_WS: `ws://127.0.0.1:${API_PORT}`,
				NEXT_PUBLIC_SITE_URL: SITE_URL,
			},
			timeout: 600_000,
			reuseExistingServer: !isCI,
		},
	],
});
