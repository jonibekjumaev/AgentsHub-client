import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { makeAgent } from '../test/fixtures';
import { AgentCard } from './AgentCard';

const renderCard = (patch: Parameters<typeof makeAgent>[0] = {}, props: { rank?: number } = {}) =>
	renderWithProviders(<AgentCard agent={makeAgent(patch)} {...props} />, { auth: {} });

describe('AgentCard', () => {
	it('shows category, title link, description, tags, creator, demo and price', () => {
		renderCard();

		const link = screen.getByRole('link', { name: 'SupportPilot 0' });
		expect(link).toHaveAttribute('href', '/agents/6ac7992dd87bde19b9216c00');
		expect(screen.getByRole('heading', { level: 2, name: 'SupportPilot 0' })).toBeInTheDocument();
		expect(screen.getByText('Customer support')).toBeInTheDocument();
		expect(screen.getByText(/^Answers customer questions/)).toBeInTheDocument();
		expect(screen.getByText('by @nova_labs')).toBeInTheDocument();
		expect(screen.getByText('Demo')).toBeInTheDocument();
		expect(screen.getByText('$49')).toBeInTheDocument();
		expect(screen.getByText('per month')).toBeInTheDocument();
	});

	it('has no cover image and no like or view counts', () => {
		const { container } = renderCard();
		expect(container.querySelector('img')).toBeNull();
		expect(screen.queryByText(/likes?$/)).not.toBeInTheDocument();
		expect(screen.queryByText(/views?$/)).not.toBeInTheDocument();
	});

	it('shows two tags, then "+n" that reads as the number of the rest', () => {
		renderCard({ productTags: ['support', 'tickets', 'zendesk', 'slack'], productDemoUrl: null });
		const tags = screen.getByRole('list', { name: 'Tags' });
		const items = within(tags).getAllByRole('listitem');
		expect(items.map((item) => item.textContent)).toEqual(['support', 'tickets', '+22 more tags']);
	});

	it('shows one tag fewer next to "Demo", so the chips stay on one row', () => {
		renderCard({ productTags: ['support', 'tickets', 'zendesk'] });
		const items = within(screen.getByRole('list', { name: 'Tags' })).getAllByRole('listitem');
		expect(items.map((item) => item.textContent)).toEqual(['support', '+22 more tags']);
	});

	it('shows no tag list and no demo when the agent has neither', () => {
		renderCard({ productTags: null, productDemoUrl: null });
		expect(screen.queryByRole('list', { name: 'Tags' })).not.toBeInTheDocument();
		expect(screen.queryByText('Demo')).not.toBeInTheDocument();
	});

	it('is a single link (one tab stop for the whole card)', () => {
		renderCard();
		expect(screen.getAllByRole('link')).toHaveLength(1);
	});

	it('shows a rank badge only on a ranked list', () => {
		const { unmount } = renderCard({}, { rank: 1 });
		expect(screen.getByText('Number 1 in this list')).toBeInTheDocument();
		unmount();

		renderCard();
		expect(screen.queryByText('Number 1 in this list')).not.toBeInTheDocument();
	});

	it.each([
		['FREE', null, 'Free'],
		['CUSTOM', null, 'Custom'],
		['ONE_TIME', 190, '$190'],
	] as const)('renders %s pricing as %s', (productPricing, productPrice, text) => {
		renderCard({ productPricing, productPrice });
		expect(screen.getByText(text)).toBeInTheDocument();
		expect(screen.queryByText('per month')).not.toBeInTheDocument();
	});

	it('says the creator was deleted without memberData', () => {
		renderCard({ memberData: null });
		expect(screen.queryByText(/^by @/)).not.toBeInTheDocument();
		expect(screen.getByText('Deleted member')).toBeInTheDocument();
	});
});
