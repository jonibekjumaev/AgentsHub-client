import { describe, expect, it } from 'vitest';
import { SUPPORT_EMAIL, supportMailto } from './contact';

describe('supportMailto (D-60)', () => {
	it('writes to support with the subject and the question encoded', () => {
		const href = supportMailto('AgentsHub support', 'Parolni unutdim & kira olmayapman?');
		expect(href.startsWith(`mailto:${SUPPORT_EMAIL}?`)).toBe(true);
		const params = new URLSearchParams(href.slice(href.indexOf('?') + 1));
		expect(params.get('subject')).toBe('AgentsHub support');
		expect(params.get('body')).toBe('Parolni unutdim & kira olmayapman?');
	});

	it('cuts a long question', () => {
		const href = supportMailto('s', 'a'.repeat(2000));
		const body = new URLSearchParams(href.slice(href.indexOf('?') + 1)).get('body');
		expect(body).toHaveLength(500);
	});
});
