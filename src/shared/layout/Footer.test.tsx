import { screen, within } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { FOUNDER, Footer } from './Footer';

describe('Footer', () => {
	it('links only to pages that exist, in three columns', () => {
		mockRouter.setCurrentUrl('/');
		renderWithProviders(<Footer />, { auth: { status: 'guest' } });

		const marketplace = screen.getByRole('navigation', { name: 'Marketplace' });
		expect(within(marketplace).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
			'/agents',
			'/briefs',
			'/creators',
			'/#home-categories',
		]);
		expect(within(screen.getByRole('navigation', { name: 'For creators' })).getByRole('link', { name: 'Sell your agent' })).toHaveAttribute('href', '/signup');
		expect(within(screen.getByRole('navigation', { name: 'Company' })).getAllByRole('link').map((link) => link.textContent)).toEqual(['About', 'FAQ']);
		expect(screen.getByText(/Prices in USD or Uzbek soʻm/)).toBeInTheDocument();
		// the current language: Uzbek, the default (the router mock has no locale)
		expect(screen.getByRole('button', { name: /Oʻzbekcha/ })).toBeInTheDocument();
	});

	it('names the founder under the tagline, with a Telegram and an email link', () => {
		mockRouter.setCurrentUrl('/');
		renderWithProviders(<Footer />, { auth: { status: 'guest' } });

		const address = screen.getByText('Jumaev Jonibek').closest('address') as HTMLElement;
		expect(within(address).getByText('Founder')).toBeInTheDocument();
		expect(within(address).getByText('Contact')).toBeInTheDocument();
		const telegram = within(address).getByRole('link', { name: 'Telegram: @JumaevJonibek' });
		expect(telegram).toHaveAttribute('href', `https://t.me/${FOUNDER.telegram}`);
		expect(telegram).toHaveAttribute('target', '_blank');
		expect(telegram).toHaveAttribute('rel', 'noopener noreferrer');
		expect(within(address).getByRole('link', { name: 'Email: jonik1207blask@gmail.com' })).toHaveAttribute('href', 'mailto:jonik1207blask@gmail.com');
	});
});
