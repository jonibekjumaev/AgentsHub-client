import type { APIRequestContext, BrowserContext } from '@playwright/test';

/** The API of `npm run e2e:server` (API repo). */
export const API_URL = 'http://127.0.0.1:3005';
/** src/auth/session.ts TOKEN_KEY: where the site keeps the member's token. */
const TOKEN_KEY = 'agentshub.accessToken';

export type MemberType = 'USER' | 'CREATOR';
export type Account = { nick: string; email: string; password: string; type: MemberType; token: string };

type GqlBody<T> = { data?: T; errors?: { message: string }[] };

const gql = async <T>(request: APIRequestContext, query: string, variables: Record<string, unknown>): Promise<T> => {
	const response = await request.post(`${API_URL}/graphql`, { data: { query, variables } });
	const body = (await response.json()) as GqlBody<T>;
	if (body.errors?.length || !body.data)
		throw new Error(`GraphQL failed: ${body.errors?.[0]?.message ?? response.status()}`);
	return body.data;
};

/** Nick 3-20 characters; unique per call, so tests running side by side never meet. */
export const uniqueNick = (): string =>
	`e2e${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;

/** Every test runs from 127.0.0.1, so the sending limits (per address) are forgotten before a code is asked for. */
export const resetSendLimits = async (request: APIRequestContext): Promise<void> => {
	await request.post(`${API_URL}/__e2e/reset`);
};

/**
 * The last code the API "sent" to this email (kept instead of emailed). The page's request may still be on its way,
 * so it asks again for up to 5 s before giving up.
 */
export const lastCodeFor = async (request: APIRequestContext, email: string): Promise<string> => {
	const deadline = Date.now() + 5_000;
	for (;;) {
		const response = await request.get(`${API_URL}/__e2e/code`, { params: { target: email } });
		if (response.ok()) return ((await response.json()) as { code: string }).code;
		if (Date.now() > deadline) throw new Error(`no code was sent to ${email}`);
		await new Promise((resolve) => setTimeout(resolve, 150));
	}
};

/** A new member made through the API (the fast way to get a signed-in member; the signup page has its own test). */
export const createAccount = async (request: APIRequestContext, type: MemberType): Promise<Account> => {
	const nick = uniqueNick();
	const email = `${nick}@e2e.test`;
	const password = 'e2e-password-1';
	await resetSendLimits(request);
	await gql(request, `mutation ($i: VerificationCodeRequest!) { requestSignupCode(input: $i) { maskedTarget } }`, {
		i: { channel: 'EMAIL', target: email },
	});
	const code = await lastCodeFor(request, email);
	const verified = await gql<{ verifySignupCode: { verificationToken: string } }>(
		request,
		`mutation ($i: VerificationCodeCheck!) { verifySignupCode(input: $i) { verificationToken } }`,
		{ i: { channel: 'EMAIL', target: email, verificationCode: code } },
	);
	const signedUp = await gql<{ signup: { accessToken: string } }>(
		request,
		`mutation ($i: MemberInput!) { signup(input: $i) { accessToken } }`,
		{
			i: {
				memberNick: nick,
				memberPassword: password,
				memberType: type,
				verificationToken: verified.verifySignupCode.verificationToken,
			},
		},
	);
	return { nick, email, password, type, token: signedUp.signup.accessToken };
};

/** Signs the browser in before any page loads, as the site itself does after a login. */
export const signInAs = async (context: BrowserContext, account: Account): Promise<void> => {
	await context.addInitScript(([key, token]) => window.localStorage.setItem(key, token), [
		TOKEN_KEY,
		account.token,
	] as const);
};
