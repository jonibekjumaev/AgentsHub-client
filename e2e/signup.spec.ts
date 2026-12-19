import { expect, test } from '@playwright/test';
import { lastCodeFor, resetSendLimits, uniqueNick } from './support/api';

/** The whole signup through the page: email, code, account type, nick and password, then signed in. */
test('a client signs up with an email code and is signed in', async ({ page, request }) => {
	const nick = uniqueNick();
	const email = `${nick}@e2e.test`;
	await resetSendLimits(request);

	await page.goto('/en/signup');
	await expect(page.getByText('First, confirm your email.')).toBeVisible();
	await expect(page.getByText(/phone number/i)).toHaveCount(0);

	await page.locator('#verify-target').fill(email);
	await page.getByRole('button', { name: 'Send code' }).click();

	await page.locator('#verify-code').fill(await lastCodeFor(request, email));
	await page.getByRole('button', { name: 'Confirm' }).click();

	await expect(page.getByText(`confirmed`)).toBeVisible();
	await page.getByRole('radio', { name: /client, ordering agents/ }).check();
	await page.locator('#signup-nick').fill(nick);
	await page.locator('#signup-password').fill('e2e-password-1');
	await page.getByRole('button', { name: 'Create account' }).click();

	// signed in: the page left /signup, and a client's dashboard (guests are sent to /login) opens on their briefs
	await expect(page).not.toHaveURL(/\/signup/);
	await page.goto('/en/dashboard');
	await expect(page.getByRole('heading', { name: 'My briefs', level: 1 })).toBeVisible();
});

test('a wrong code is refused and the page stays on the code step', async ({ page, request }) => {
	const nick = uniqueNick();
	const email = `${nick}@e2e.test`;
	await resetSendLimits(request);

	await page.goto('/en/signup');
	await page.locator('#verify-target').fill(email);
	await page.getByRole('button', { name: 'Send code' }).click();

	const right = await lastCodeFor(request, email);
	const wrong = String((Number(right) + 1) % 1_000_000).padStart(6, '0');
	await page.locator('#verify-code').fill(wrong);
	await page.getByRole('button', { name: 'Confirm' }).click();

	await expect(page.getByRole('alert').first()).toBeVisible();
	await expect(page.locator('#verify-code')).toBeVisible();
});

test('the "Sell your agent" link opens signup with the creator card chosen', async ({ page, request }) => {
	const nick = uniqueNick();
	const email = `${nick}@e2e.test`;
	await resetSendLimits(request);

	await page.goto('/en/signup?role=CREATOR');
	await page.locator('#verify-target').fill(email);
	await page.getByRole('button', { name: 'Send code' }).click();
	await page.locator('#verify-code').fill(await lastCodeFor(request, email));
	await page.getByRole('button', { name: 'Confirm' }).click();

	await expect(page.getByRole('radio', { name: /creator, building agents/ })).toBeChecked();
});
