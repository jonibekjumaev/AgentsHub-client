import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { makeCatalogAgent } from '../../test/fixtures';
import { CatalogCard } from './CatalogCards';

/**
 * D-74: the catalog card's header — always the same reserved spot, same height, right above title and
 * description. No-image is also covered by every other CatalogCard use in AgentsCatalog.test.tsx (the default
 * fixture has no productImages); this file is the header's own branches.
 */
describe('CatalogCard', () => {
	it('shows the real cover photo, with its category as an overlay pill, when the creator uploaded one', () => {
		const agent = makeCatalogAgent({ productImages: ['uploads/product/a.webp'] });
		renderWithProviders(<CatalogCard agent={agent} index={0} likesReady />);

		const article = screen.getByRole('article');
		const cover = article.firstElementChild as HTMLElement;
		expect(cover).toHaveStyle({ height: '196px' });
		expect(cover.querySelector('img')).toHaveAttribute('alt', '');
		// The overlay pill names the category and stays readable to assistive tech (only the photo itself is decorative).
		expect(cover).not.toHaveAttribute('aria-hidden', 'true');
		expect(cover).toHaveTextContent('Customer support');
		expect(screen.getAllByText('Customer support')).toHaveLength(1);
		// The title still appears once, as the card's real (clickable) heading below the photo.
		expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(agent.productTitle);
	});

	it('shows the agent\'s own name as a stand-in cover, on plain white, when it has no photo', () => {
		const agent = makeCatalogAgent({ productImages: [] });
		renderWithProviders(<CatalogCard agent={agent} index={0} likesReady />);

		const article = screen.getByRole('article');
		const cover = article.firstElementChild as HTMLElement;
		expect(cover).toHaveStyle({ height: '196px' });
		expect(cover).toHaveAttribute('aria-hidden', 'true'); // decorative: the real title heading below says the same thing
		expect(cover.querySelector('img')).not.toBeInTheDocument();
		expect(cover).toHaveTextContent(agent.productTitle);
		// The real heading still carries the title too (this is a visual stand-in, not a replacement of it).
		expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(agent.productTitle);
	});

	it('falls back to the name-as-cover look when the stored image path fails to load (a stale or missing file)', () => {
		const agent = makeCatalogAgent({ productImages: ['uploads/product/missing.webp'] });
		renderWithProviders(<CatalogCard agent={agent} index={0} likesReady />);

		const article = screen.getByRole('article');
		const img = article.querySelector('img') as HTMLImageElement;
		fireEvent.error(img);

		const cover = article.firstElementChild as HTMLElement;
		expect(cover.querySelector('img')).not.toBeInTheDocument();
		expect(cover).toHaveTextContent(agent.productTitle);
		// The category pill now shows inline in the body above the title, same as an agent with no photo at all.
		expect(screen.getByText('Customer support')).toBeInTheDocument();
	});
});
