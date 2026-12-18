import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AppErrorBoundary, BareCrashScreen } from './AppErrorBoundary';

const report = vi.fn();
const reloadOnce = vi.fn(() => false);
vi.mock('@/shared/lib/clientErrors', async (importOriginal) => ({
	...(await importOriginal<typeof import('@/shared/lib/clientErrors')>()),
	reportClientError: (...args: unknown[]) => report(...args),
	reloadOnceForChunk: () => reloadOnce(),
}));

const Boom = ({ error }: { error: Error }) => {
	throw error;
};

// React in development re-throws a caught render error to window; keep it out of the test output
const quiet = (event: ErrorEvent) => event.preventDefault();

describe('AppErrorBoundary (D-72)', () => {
	beforeEach(() => {
		window.addEventListener('error', quiet);
		report.mockClear();
		reloadOnce.mockClear();
		vi.spyOn(console, 'error').mockImplementation(() => undefined); // React logs the caught error
	});
	afterEach(() => {
		window.removeEventListener('error', quiet);
		vi.restoreAllMocks();
	});

	it('shows the crash screen with reload and home instead of a blank page, and reports the error', () => {
		renderWithProviders(
			<AppErrorBoundary>
				<Boom error={new Error('boom')} />
			</AppErrorBoundary>,
		);

		expect(screen.getByRole('alert')).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Something went wrong on this page' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Reload the page' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
		expect(report).toHaveBeenCalledTimes(1);
		expect(report.mock.calls[0][0]).toMatchObject({ message: 'boom' });
		expect(report.mock.calls[0][1]).toBe('boundary');
	});

	it('renders the children while nothing crashes, and clears a crash when the route changes', () => {
		const view = renderWithProviders(
			<AppErrorBoundary resetKey="/a">
				<Boom error={new Error('boom')} />
			</AppErrorBoundary>,
		);
		expect(screen.getByRole('alert')).toBeInTheDocument();

		view.rerender(
			<AppErrorBoundary resetKey="/b">
				<p>next page</p>
			</AppErrorBoundary>,
		);
		expect(screen.getByText('next page')).toBeInTheDocument();
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
	});

	it('drops a widget quietly with fallback null', () => {
		renderWithProviders(
			<>
				<p>page</p>
				<AppErrorBoundary fallback={null}>
					<Boom error={new Error('widget')} />
				</AppErrorBoundary>
			</>,
		);
		expect(screen.getByText('page')).toBeInTheDocument();
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
	});

	it('reloads once for a chunk gone after a deploy instead of reporting it', () => {
		reloadOnce.mockReturnValueOnce(true);
		const chunk = new Error('Loading chunk 7 failed.');
		chunk.name = 'ChunkLoadError';
		renderWithProviders(
			<AppErrorBoundary>
				<Boom error={chunk} />
			</AppErrorBoundary>,
		);
		expect(reloadOnce).toHaveBeenCalledTimes(1);
		expect(report).not.toHaveBeenCalled();
	});

	it('shows the plain crash screen for a crash above the theme, still with reload and home', () => {
		renderWithProviders(
			<AppErrorBoundary fallback={<BareCrashScreen />}>
				<Boom error={new Error('provider broke')} />
			</AppErrorBoundary>,
		);
		expect(screen.getByRole('alert')).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Something went wrong on this page' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Reload the page' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
		expect(report).toHaveBeenCalledTimes(1);
	});
});
