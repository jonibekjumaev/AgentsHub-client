import { expect, test } from '@playwright/test';
import { createAccount, signInAs } from './support/api';

/** The account types stay in their lanes (D-14): the wrong page says so, instead of a 404, and links back. */
test.describe('a client (USER)', () => {
	test('cannot open the creator pages and is told why', async ({ page, request, context }) => {
		await signInAs(context, await createAccount(request, 'USER'));

		await page.goto('/en/dashboard/agents');

		await expect(page.getByRole('heading', { name: 'This page is not for your account type' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Go to my dashboard' })).toBeVisible();
	});

	test('does not see "Become a creator" on the creators page', async ({ page, request, context }) => {
		await signInAs(context, await createAccount(request, 'USER'));

		await page.goto('/en/creators');

		await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
		await expect(page.getByRole('link', { name: 'Become a creator' })).toHaveCount(0);
	});

	test('can open the brief form', async ({ page, request, context }) => {
		await signInAs(context, await createAccount(request, 'USER'));

		await page.goto('/en/dashboard/briefs/new');

		await expect(page.getByRole('heading', { name: 'This page is not for your account type' })).toHaveCount(0);
		await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
	});
});

test.describe('a creator (CREATOR)', () => {
	test('cannot open the brief form and is told why', async ({ page, request, context }) => {
		await signInAs(context, await createAccount(request, 'CREATOR'));

		await page.goto('/en/dashboard/briefs/new');

		await expect(page.getByRole('heading', { name: 'This page is not for your account type' })).toBeVisible();
	});

	test('can open their own agents page', async ({ page, request, context }) => {
		await signInAs(context, await createAccount(request, 'CREATOR'));

		await page.goto('/en/dashboard/agents');

		await expect(page.getByRole('heading', { name: 'This page is not for your account type' })).toHaveCount(0);
		await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
	});
});

test('a guest sees "Become a creator" on the creators page', async ({ page }) => {
	await page.goto('/en/creators');

	await expect(page.getByRole('link', { name: 'Become a creator' })).toBeVisible();
});

test('a guest sent to a dashboard page is asked to log in', async ({ page }) => {
	await page.goto('/en/dashboard/agents');

	await expect(page).toHaveURL(/\/login/);
});
