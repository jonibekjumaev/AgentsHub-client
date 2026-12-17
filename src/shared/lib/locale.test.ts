import { describe, expect, it } from 'vitest';
import i18nConfig from '../../../next-i18next.config.js';
import { DEFAULT_LOCALE, LOCALES, localePath } from './locale';

describe('LOCALES', () => {
	it('matches next-i18next.config.js', () => {
		expect([...LOCALES]).toEqual(i18nConfig.i18n.locales);
		expect(DEFAULT_LOCALE).toBe(i18nConfig.i18n.defaultLocale);
	});

	it('opens in Uzbek and falls back to English for a missing key', () => {
		expect(DEFAULT_LOCALE).toBe('uz');
		expect(i18nConfig.fallbackLng).toBe('en');
	});
});

describe('localePath', () => {
	it.each([
		['/agents?page=2', 'uz', '/agents?page=2'],
		['/agents?page=2', 'ko', '/ko/agents?page=2'],
		['/agents/abc#comments', 'en', '/en/agents/abc#comments'],
		['/', 'uz', '/'],
		['/', 'ko', '/ko'],
		['/?q=bot', 'en', '/en?q=bot'],
	])('%s in %s → %s', (path, locale, expected) => {
		expect(localePath(path, locale)).toBe(expected);
	});
});
