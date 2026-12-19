import { expect, test } from '@playwright/test';

/** The pages a visitor lands on open in every language, with no script error: the cheapest guard against a white screen. */
const PAGES = ['/', '/agents', '/briefs', '/creators', '/community', '/login', '/signup', '/about', '/faq'];

for (const locale of ['uz', 'en', 'ko']) {
	test.describe(`smoke, ${locale}`, () => {
		for (const path of PAGES) {
			test(`${path} opens without errors`, async ({ page }) => {
				const problems: string[] = [];
				page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
				page.on('console', (message) => {
					if (message.type() === 'error') problems.push(`console: ${message.text()}`);
				});

				const response = await page.goto(`/${locale}${path === '/' ? '' : path}`);

				expect(response?.status()).toBe(200);
				await expect(page.locator('html')).toHaveAttribute('lang', locale);
				await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
				expect(problems).toEqual([]);
			});
		}
	});
}

test('an unknown address shows the not-found page, not a crash', async ({ page }) => {
	const response = await page.goto('/en/no-such-page');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
