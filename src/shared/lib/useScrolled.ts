import { useEffect, useState } from 'react';

/**
 * Whether the page is scrolled past `threshold` px. False on the server and on the first render, then follows
 * the scroll (a passive listener; React skips the re-render while the answer stays the same).
 */
export const useScrolled = (threshold = 4): boolean => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const update = () => setScrolled(window.scrollY > threshold);
		update();
		window.addEventListener('scroll', update, { passive: true });
		return () => window.removeEventListener('scroll', update);
	}, [threshold]);

	return scrolled;
};
