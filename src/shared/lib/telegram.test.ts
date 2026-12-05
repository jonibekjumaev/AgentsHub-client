import { describe, expect, it } from 'vitest';
import { TELEGRAM_USERNAME, normalizeTelegram, telegramHandle, telegramHref } from './telegram';

describe('normalizeTelegram', () => {
	it.each([
		['JumaevJonibek', 'JumaevJonibek'],
		['  @JumaevJonibek ', 'JumaevJonibek'],
		['t.me/JumaevJonibek', 'JumaevJonibek'],
		['https://t.me/JumaevJonibek/', 'JumaevJonibek'],
		['http://www.telegram.me/JumaevJonibek', 'JumaevJonibek'],
		['', ''],
	])('%p → %p', (input, expected) => {
		expect(normalizeTelegram(input)).toBe(expected);
	});
});

describe('TELEGRAM_USERNAME', () => {
	it('takes 5–32 letters, digits or _ starting with a letter (the API rule)', () => {
		expect(['seed_nova', 'abcde', `a${'b'.repeat(31)}`].every((name) => TELEGRAM_USERNAME.test(name))).toBe(true);
		expect(
			['abcd', `a${'b'.repeat(32)}`, '1abcde', '_abcde', 'a.bcde', '+998901234567'].some((name) =>
				TELEGRAM_USERNAME.test(name),
			),
		).toBe(false);
	});
});

it('links to t.me and shows the name with @', () => {
	expect(telegramHref('JumaevJonibek')).toBe('https://t.me/JumaevJonibek');
	expect(telegramHandle('JumaevJonibek')).toBe('@JumaevJonibek');
});
