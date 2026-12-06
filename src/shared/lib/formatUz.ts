/**
 * Uzbek formatting without Intl's "uz" data. Node ships full ICU, but Chrome does not carry Uzbek: there
 * Intl falls back to the root locale ("$ 49", "2026 M10 10", "-2 h"). The server and the browser then render
 * different text and React reports a hydration error. These functions give the same Uzbek (CLDR) output on
 * both sides, built only on the "en" data every runtime has.
 */

const NBSP = ' ';

const MONTHS_SHORT = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
const MONTHS_LONG = [
	'yanvar',
	'fevral',
	'mart',
	'aprel',
	'may',
	'iyun',
	'iyul',
	'avgust',
	'sentabr',
	'oktabr',
	'noyabr',
	'dekabr',
];

/** en "1,234.5" → uz "1 234,5" (non-breaking space groups, decimal comma). */
const toUzDigits = (en: string): string => en.replace(/[,.]/g, (mark) => (mark === ',' ? NBSP : ','));

export const uzNumber = (value: number, options: Intl.NumberFormatOptions = {}): string =>
	toUzDigits(new Intl.NumberFormat('en', options).format(value));

/** 190 US$, 19,99 US$ (CLDR uz). */
export const uzPrice = (amount: number, fractionDigits: { min: number; max: number }): string =>
	`${uzNumber(amount, {
		minimumFractionDigits: fractionDigits.min,
		maximumFractionDigits: fractionDigits.max,
	})}${NBSP}US$`;

/** 590 000 soʻm: whole soʻm, no fraction in use (D-65). */
export const uzSom = (amount: number): string => `${uzNumber(Math.round(amount))}${NBSP}soʻm`;

const COMPACT_SUFFIX: Record<string, string> = { K: 'ming', M: 'mln', B: 'mlrd', T: 'trln' };

/** 48,2 ming · 1,2 mln · 3,4 mlrd: the en compact form ("48.2K") with Uzbek digits and words. */
export const uzCompact = (value: number): string => {
	const en = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
	const match = /^(-?[\d.,]+)([KMBT])$/.exec(en);
	return match ? `${toUzDigits(match[1])}${NBSP}${COMPACT_SUFFIX[match[2]]}` : toUzDigits(en);
};

/** 10-okt, 2026 (the viewer's time zone, as Intl does). */
export const uzDate = (date: Date): string =>
	`${date.getDate()}-${MONTHS_SHORT[date.getMonth()]}, ${date.getFullYear()}`;

/** oktabr, 2026 */
export const uzMonthYear = (date: Date): string => `${MONTHS_LONG[date.getMonth()]}, ${date.getFullYear()}`;

const UNIT_WORDS: Record<Intl.RelativeTimeFormatUnit, string> = {
	year: 'yil',
	years: 'yil',
	quarter: 'chorak',
	quarters: 'chorak',
	month: 'oy',
	months: 'oy',
	week: 'hafta',
	weeks: 'hafta',
	day: 'kun',
	days: 'kun',
	hour: 'soat',
	hours: 'soat',
	minute: 'daqiqa',
	minutes: 'daqiqa',
	second: 'soniya',
	seconds: 'soniya',
};

/** numeric: 'auto' words for -1 / 0 / 1, where Uzbek has them. */
const NAMED: Partial<Record<Intl.RelativeTimeFormatUnit, Record<string, string>>> = {
	year: { '-1': 'oʻtgan yil', '0': 'shu yil', '1': 'keyingi yil' },
	month: { '-1': 'oʻtgan oy', '0': 'shu oy', '1': 'keyingi oy' },
	week: { '-1': 'oʻtgan hafta', '0': 'shu hafta', '1': 'keyingi hafta' },
	day: { '-1': 'kecha', '0': 'bugun', '1': 'ertaga' },
	hour: { '0': 'shu soatda' },
	minute: { '0': 'shu daqiqada' },
	second: { '0': 'hozir' },
};

/** 2 soat oldin · kecha · 3 kundan keyin (Intl.RelativeTimeFormat 'uz', numeric: 'auto'). */
export const uzRelative = (value: number, unit: Intl.RelativeTimeFormatUnit): string => {
	const named = NAMED[unit]?.[String(value === 0 ? 0 : value)];
	if (named) return named;
	const word = UNIT_WORDS[unit];
	const amount = uzNumber(Math.abs(value));
	return value < 0 ? `${amount} ${word} oldin` : `${amount} ${word}dan keyin`;
};
