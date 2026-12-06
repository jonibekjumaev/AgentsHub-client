import { useMemo } from 'react';
import { useRouter } from 'next/router';
import type { Currency } from '@/gql/enums';
import { uzCompact, uzDate, uzMonthYear, uzNumber, uzPrice, uzRelative, uzSom } from './formatUz';

/**
 * Locale-aware formatting through Intl (DESIGN §6). Pure functions take the locale explicitly;
 * components use useFormat(), which binds the active Next locale.
 * Money is shown in the currency it was written in, USD or UZS (D-65), never converted.
 *
 * Uzbek goes through formatUz: browsers (Chrome) have no Intl data for "uz", so Intl would render one thing on
 * the server and another in the browser (a hydration error) — and the browser's version is not Uzbek.
 */

export const DEFAULT_LOCALE = 'en';

type DateInput = Date | string | number;

const toDate = (value: DateInput): Date => (value instanceof Date ? value : new Date(value));

const isUz = (locale: string) => locale === 'uz';

/**
 * $190, $19.99 (cents only when the amount has them); UZS as whole soʻm: "UZS 590,000" in en/ko, "590 000 soʻm" in uz.
 * `currency` is the one the amount was written in (D-65); USD when not given.
 */
export const formatPrice = (amount: number, locale: string = DEFAULT_LOCALE, currency: Currency = 'USD'): string => {
	if (currency === 'UZS') {
		if (isUz(locale)) return uzSom(amount);
		return new Intl.NumberFormat(locale, { style: 'currency', currency: 'UZS', maximumFractionDigits: 0 }).format(amount);
	}
	const minimumFractionDigits = Number.isInteger(amount) ? 0 : 2;
	if (isUz(locale)) return uzPrice(amount, { min: minimumFractionDigits, max: 2 });
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits,
		maximumFractionDigits: 2,
	}).format(amount);
};

/** 12,480 — or compact (48.2K) for stat tiles and counters. */
export const formatNumber = (
	value: number,
	locale: string = DEFAULT_LOCALE,
	{ compact = false }: { compact?: boolean } = {},
): string => {
	if (isUz(locale)) return compact ? uzCompact(value) : uzNumber(value);
	return new Intl.NumberFormat(locale, compact ? { notation: 'compact', maximumFractionDigits: 1 } : {}).format(value);
};

/** Oct 10, 2026 in en; each locale's own medium date style otherwise. Shown in the viewer's time zone. */
export const formatDate = (value: DateInput, locale: string = DEFAULT_LOCALE): string =>
	isUz(locale) ? uzDate(toDate(value)) : new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(toDate(value));

/** October 2026, 2026년 10월, oktabr, 2026 ("member since"). */
export const formatMonthYear = (value: DateInput, locale: string = DEFAULT_LOCALE): string =>
	isUz(locale)
		? uzMonthYear(toDate(value))
		: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(toDate(value));

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
	['year', 365 * 24 * 60 * 60],
	['month', 30 * 24 * 60 * 60],
	['week', 7 * 24 * 60 * 60],
	['day', 24 * 60 * 60],
	['hour', 60 * 60],
	['minute', 60],
	['second', 1],
];

/** "2 hours ago", "in 3 days", "yesterday". `now` is injectable for tests. */
export const formatRelative = (value: DateInput, locale: string = DEFAULT_LOCALE, now: DateInput = Date.now()): string => {
	const seconds = Math.round((toDate(value).getTime() - toDate(now).getTime()) / 1000);
	const [unit, size] = RELATIVE_UNITS.find(([, unitSeconds]) => Math.abs(seconds) >= unitSeconds) ?? ['second', 1];
	const amount = Math.round(seconds / size);
	if (isUz(locale)) return uzRelative(amount, unit);
	return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(amount, unit);
};

/** The formatters above, bound to the active locale. */
export const useFormat = () => {
	const locale = useRouter().locale ?? DEFAULT_LOCALE;
	return useMemo(
		() => ({
			locale,
			price: (amount: number, currency?: Currency) => formatPrice(amount, locale, currency),
			number: (value: number) => formatNumber(value, locale),
			compact: (value: number) => formatNumber(value, locale, { compact: true }),
			date: (value: DateInput) => formatDate(value, locale),
			monthYear: (value: DateInput) => formatMonthYear(value, locale),
			relative: (value: DateInput) => formatRelative(value, locale),
		}),
		[locale],
	);
};
