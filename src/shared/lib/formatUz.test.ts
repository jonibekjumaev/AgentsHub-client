import { describe, expect, it } from 'vitest';
import { uzCompact, uzDate, uzMonthYear, uzNumber, uzPrice, uzRelative } from './formatUz';

// The expected strings are what Node's full ICU (CLDR 48) gives for "uz"; the browser has no such data.
const plain = (text: string) => text.replace(/ /g, ' ');

describe('formatUz (same text on the server and in the browser)', () => {
	it('numbers: space groups, decimal comma', () => {
		expect(plain(uzNumber(12480.5))).toBe('12 480,5');
		expect(plain(uzNumber(-1234567.891))).toBe('-1 234 567,891');
		expect(uzNumber(950)).toBe('950');
	});

	it('prices in US$', () => {
		expect(plain(uzPrice(49, { min: 0, max: 2 }))).toBe('49 US$');
		expect(plain(uzPrice(1249.5, { min: 2, max: 2 }))).toBe('1 249,50 US$');
	});

	it.each([
		[950, '950'],
		[1000, '1 ming'],
		[1500, '1,5 ming'],
		[48200, '48,2 ming'],
		[999999, '1 mln'],
		[1200000, '1,2 mln'],
		[3400000000, '3,4 mlrd'],
		[1e12, '1 trln'],
	])('compact %d → %s', (value, expected) => {
		expect(plain(uzCompact(value))).toBe(expected);
	});

	it('dates', () => {
		expect(uzDate(new Date(2026, 9, 10, 12))).toBe('10-okt, 2026');
		expect(uzDate(new Date(2026, 0, 5, 12))).toBe('5-yan, 2026');
		expect(uzMonthYear(new Date(2026, 8, 5, 12))).toBe('sentabr, 2026');
	});

	it.each([
		[-2, 'hour', '2 soat oldin'],
		[-1, 'hour', '1 soat oldin'],
		[0, 'hour', 'shu soatda'],
		[2, 'hour', '2 soatdan keyin'],
		[-1, 'day', 'kecha'],
		[0, 'day', 'bugun'],
		[1, 'day', 'ertaga'],
		[3, 'day', '3 kundan keyin'],
		[-1, 'year', 'oʻtgan yil'],
		[1, 'month', 'keyingi oy'],
		[-3, 'week', '3 hafta oldin'],
		[0, 'second', 'hozir'],
		[-45, 'second', '45 soniya oldin'],
	] as const)('relative %d %s → %s', (value, unit, expected) => {
		expect(uzRelative(value, unit)).toBe(expected);
	});
});
