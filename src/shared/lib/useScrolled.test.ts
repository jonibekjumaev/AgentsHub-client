import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useScrolled } from './useScrolled';

const scrollTo = (y: number) => {
	Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
	act(() => {
		window.dispatchEvent(new Event('scroll'));
	});
};

describe('useScrolled', () => {
	afterEach(() => scrollTo(0));

	it('follows the scroll past the threshold, both ways', () => {
		const { result } = renderHook(() => useScrolled(4));
		expect(result.current).toBe(false);
		scrollTo(5);
		expect(result.current).toBe(true);
		scrollTo(0);
		expect(result.current).toBe(false);
	});

	it('knows a page that opens already scrolled (back navigation)', () => {
		Object.defineProperty(window, 'scrollY', { configurable: true, value: 300 });
		const { result } = renderHook(() => useScrolled());
		expect(result.current).toBe(true);
	});
});
