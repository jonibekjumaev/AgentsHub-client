import type { MockedResponse } from '@apollo/client/testing';
import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AskAssistantMutation } from '../graphql/assistant';
import { HOME_REVEAL_SCROLL_Y, type AssistantAnswer } from '../lib/assistant';
import { AssistantWidget } from './AssistantWidget';

const PRODUCT_ID = '6ac7992dd87bde19b9218101';

const product = {
	__typename: 'Product',
	_id: PRODUCT_ID,
	productTitle: 'InstaReply bot',
	productPricing: 'SUBSCRIPTION',
	productPrice: 29,
	productImages: [],
	memberData: { __typename: 'Member', _id: '6ac7992dd87bde19b9218102', memberNick: 'aziz' },
};

const answer = (overrides: Partial<AssistantAnswer> = {}): AssistantAnswer =>
	({
		__typename: 'AssistantAnswer',
		status: 'ANSWERED',
		answer: 'InstaReply bot answers Instagram orders for cafes.',
		outOfScope: false,
		loginRequired: false,
		remainingToday: 14,
		brief: null,
		picks: [{ __typename: 'AssistantPick', reason: 'It replies to Instagram DMs around the clock.', product }],
		...overrides,
	}) as AssistantAnswer;

const askMock = (question: string, result: AssistantAnswer, previousQuestion?: string): MockedResponse => ({
	request: {
		query: AskAssistantMutation,
		variables: { input: { question, locale: 'EN', ...(previousQuestion ? { previousQuestion } : {}) } },
	},
	result: { data: { askAssistant: result } },
});

const openPanel = async () => {
	await userEvent.click(screen.getByRole('button', { name: 'Open the AI assistant' }));
	return screen.getByRole('dialog', { name: 'AI assistant' });
};

const ask = async (text: string) => {
	const input = screen.getByRole('textbox', { name: 'Your question for the AI assistant' });
	await userEvent.type(input, `${text}{Enter}`);
};

const setScroll = (y: number) => {
	Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
	act(() => {
		window.dispatchEvent(new Event('scroll'));
	});
};

describe('AssistantWidget (D-54)', () => {
	beforeEach(() => mockRouter.setCurrentUrl('/agents'));
	afterEach(() => setScroll(0));

	it('is not shown on the dashboard, login or admin pages', () => {
		mockRouter.setCurrentUrl('/dashboard');
		renderWithProviders(<AssistantWidget />);
		expect(screen.queryByRole('button', { name: 'Open the AI assistant' })).not.toBeInTheDocument();
	});

	it('waits on the home page until the visitor scrolls past the hero', () => {
		mockRouter.setCurrentUrl('/');
		renderWithProviders(<AssistantWidget />);
		expect(screen.queryByRole('button', { name: 'Open the AI assistant' })).not.toBeInTheDocument();

		setScroll(HOME_REVEAL_SCROLL_Y + 1);
		expect(screen.getByRole('button', { name: 'Open the AI assistant' })).toBeInTheDocument();
		// it stays once shown
		setScroll(0);
		expect(screen.getByRole('button', { name: 'Open the AI assistant' })).toBeInTheDocument();
	});

	it('opens only on a click, focuses the field, and closes with Escape', async () => {
		renderWithProviders(<AssistantWidget />);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

		const dialog = await openPanel();
		expect(within(dialog).getByRole('textbox', { name: 'Your question for the AI assistant' })).toHaveFocus();

		fireEvent.keyDown(dialog, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Open the AI assistant' })).toBeInTheDocument();
	});

	it('answers with the text, the agents as links with their reasons, and the questions left', async () => {
		renderWithProviders(<AssistantWidget />, { mocks: [askMock('cafe instagram orders', answer())] });
		await openPanel();
		await ask('cafe instagram orders');

		expect(await screen.findByText('InstaReply bot answers Instagram orders for cafes.')).toBeInTheDocument();
		const picks = screen.getByRole('list', { name: 'Recommended agents' });
		expect(within(picks).getByRole('link', { name: 'InstaReply bot' })).toHaveAttribute('href', `/agents/${PRODUCT_ID}`);
		expect(within(picks).getByText('It replies to Instagram DMs around the clock.')).toBeInTheDocument();
		expect(within(picks).getByText('by @aziz')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'See all results' })).toHaveAttribute('href', '/agents?q=cafe+instagram+orders');
		expect(screen.getByText('14 questions left today')).toBeInTheDocument();
	});

	it('sends the last answered question with a follow-up (review issue 3)', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [
				askMock('instagram bot', answer()),
				askMock('a cheaper one?', answer({ answer: 'This one is free.', remainingToday: 13 }), 'instagram bot'),
			],
		});
		await openPanel();
		await ask('instagram bot');
		await screen.findByText('14 questions left today');
		await ask('a cheaper one?');

		expect(await screen.findByText('This one is free.')).toBeInTheDocument();
		expect(screen.getByText('13 questions left today')).toBeInTheDocument();
	});

	it('words a search-only answer itself', async () => {
		renderWithProviders(<AssistantWidget />, { mocks: [askMock('bot', answer({ status: 'SEARCH_ONLY', answer: '' }))] });
		await openPanel();
		await ask('bot');
		expect(await screen.findByText('Here are the closest matches.')).toBeInTheDocument();
	});

	it('asks a guest at the daily limit to log in and come back', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('bot', answer({ status: 'LIMIT_REACHED', answer: '', picks: [], loginRequired: true, remainingToday: 0 }))],
		});
		await openPanel();
		await ask('bot');

		expect(await screen.findByText("You've used today's free questions. Log in to continue.")).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login?next=%2Fagents');
	});

	it('offers the brief draft to a guest (through login) and to a USER, never to a creator', async () => {
		const draft = answer({
			answer: 'No agent fits yet.',
			picks: [],
			brief: { __typename: 'AssistantBriefDraft', title: 'Clinic booking bot', content: 'We need bookings over WhatsApp.' } as AssistantAnswer['brief'],
		});
		const formHref = '/dashboard/briefs/new?title=Clinic+booking+bot&content=We+need+bookings+over+WhatsApp.';

		const guest = renderWithProviders(<AssistantWidget />, { mocks: [askMock('clinic', draft)] });
		await openPanel();
		await ask('clinic');
		expect(await screen.findByRole('link', { name: 'Post this as a brief' })).toHaveAttribute(
			'href',
			`/login?${new URLSearchParams({ next: formHref })}`,
		);
		guest.unmount();

		const user = renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('clinic', draft)],
			auth: { status: 'member', me: { _id: 'u1', memberType: 'USER', memberStatus: 'ACTIVE' } as Me },
		});
		await openPanel();
		await ask('clinic');
		expect(await screen.findByRole('link', { name: 'Post this as a brief' })).toHaveAttribute('href', formHref);
		user.unmount();

		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('clinic', draft)],
			auth: { status: 'member', me: { _id: 'c1', memberType: 'CREATOR', memberStatus: 'ACTIVE' } as Me },
		});
		await openPanel();
		await ask('clinic');
		await screen.findByText('No agent fits yet.');
		expect(screen.queryByRole('link', { name: 'Post this as a brief' })).not.toBeInTheDocument();
	});

	it('shows a request error on its turn with a retry', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [
				{ request: askMock('bot', answer()).request, error: new Error('offline') },
				askMock('bot', answer({ answer: 'Back again.' })),
			],
		});
		await openPanel();
		await ask('bot');

		const alert = await screen.findByRole('alert');
		await userEvent.click(within(alert).getByRole('button', { name: 'Try again' }));
		expect(await screen.findByText('Back again.')).toBeInTheDocument();
	});

	it('asks an example question with one click, and starts over', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('An agent that books appointments for my clinic', answer({ answer: 'Here is one.' }))],
		});
		await openPanel();
		await userEvent.click(screen.getByRole('button', { name: 'An agent that books appointments for my clinic' }));
		expect(await screen.findByText('Here is one.')).toBeInTheDocument();

		await userEvent.click(screen.getByRole('button', { name: 'New conversation' }));
		expect(screen.queryByText('Here is one.')).not.toBeInTheDocument();
		expect(screen.getByText('Try asking')).toBeInTheDocument();
	});
});
