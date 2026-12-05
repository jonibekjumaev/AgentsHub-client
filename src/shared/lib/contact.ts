/** Who runs AgentsHub and how to reach them (a name, so not translated). */
export const FOUNDER = {
	name: 'Jumaev Jonibek',
	telegram: 'JumaevJonibek',
	email: 'jonik1207blask@gmail.com',
} as const;

/**
 * Where the AI assistant sends a visitor that only a person can help (D-60). The founder's email for now; a
 * dedicated support address replaces it later, here only.
 */
export const SUPPORT_EMAIL: string = FOUNDER.email;

/** Long questions are cut so the link stays well under the length mail apps accept. */
const SUPPORT_BODY_MAX = 500;

/** A mailto link with a fixed subject and the visitor's question already in the body. */
export const supportMailto = (subject: string, body: string): string =>
	`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
		body.slice(0, SUPPORT_BODY_MAX),
	)}`;
