import type { MockedResponse } from '@apollo/client/testing';
import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { env } from '@/config/env';
import { SUPPORT_EMAIL } from '@/shared/lib/contact';
import { AskAssistantMutation, AssistantVoiceEnabledQuery } from '../graphql/assistant';
import type { AssistantAnswer } from '../lib/assistant';
import { AssistantWidget } from './AssistantWidget';

const PRODUCT_ID = '6ac7992dd87bde19b9218101';

const product = {
	__typename: 'Product',
	_id: PRODUCT_ID,
	productTitle: 'InstaReply bot',
	productPricing: 'SUBSCRIPTION',
	productPrice: 29,
	productCurrency: 'USD' as const,
	productCategory: 'CUSTOMER_SUPPORT',
	memberData: { __typename: 'Member', _id: '6ac7992dd87bde19b9218102', memberNick: 'aziz' },
};

const answer = (overrides: Partial<AssistantAnswer> = {}): AssistantAnswer =>
	({
		__typename: 'AssistantAnswer',
		status: 'ANSWERED',
		answer: 'InstaReply bot answers Instagram orders for cafes.',
		outOfScope: false,
		needsDetails: false,
		contactSupport: false,
		loginRequired: false,
		remainingToday: 14,
		brief: null,
		picks: [{ __typename: 'AssistantPick', reason: 'It replies to Instagram DMs around the clock.', product }],
		...overrides,
	} as AssistantAnswer);

const askMock = (
	question: string,
	result: AssistantAnswer,
	history?: { question: string; answer: string }[],
): MockedResponse => ({
	request: {
		query: AskAssistantMutation,
		variables: { input: { question, locale: 'EN', ...(history ? { history } : {}) } },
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

describe('AssistantWidget (D-54)', () => {
	beforeEach(() => mockRouter.setCurrentUrl('/agents'));

	it('is not shown on the dashboard, login or admin pages', () => {
		mockRouter.setCurrentUrl('/dashboard');
		renderWithProviders(<AssistantWidget />);
		expect(screen.queryByRole('button', { name: 'Open the AI assistant' })).not.toBeInTheDocument();
	});

	it('is on the home page from the start, with its name', () => {
		mockRouter.setCurrentUrl('/');
		renderWithProviders(<AssistantWidget />);
		expect(screen.getByRole('button', { name: 'Open the AI assistant' })).toBeInTheDocument();
		expect(screen.getByText('AI assistant')).toBeInTheDocument();
	});

	it('keeps the pill while the panel is open: a second click closes it', async () => {
		renderWithProviders(<AssistantWidget />);
		await openPanel();

		const pill = screen.getByRole('button', { name: 'Close the assistant', expanded: true });
		await userEvent.click(pill);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Open the AI assistant', expanded: false })).toHaveFocus();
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
		expect(within(picks).getByRole('link', { name: 'InstaReply bot' })).toHaveAttribute(
			'href',
			`/agents/${PRODUCT_ID}`,
		);
		expect(within(picks).getByText('It replies to Instagram DMs around the clock.')).toBeInTheDocument();
		expect(within(picks).getByText('by @aziz')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'See all results' })).toHaveAttribute(
			'href',
			'/agents?q=cafe+instagram+orders',
		);
		expect(screen.getByText('14 questions left today')).toBeInTheDocument();
	});

	it('sends the answered turns with a follow-up: the question, the answer and the agents shown (D-71)', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [
				askMock('instagram bot', answer()),
				askMock('a cheaper one?', answer({ answer: 'This one is free.', remainingToday: 13 }), [
					{
						question: 'instagram bot',
						answer: `InstaReply bot answers Instagram orders for cafes.\nAgents shown: ${product.productTitle}`,
					},
				]),
			],
		});
		await openPanel();
		await ask('instagram bot');
		await screen.findByText('14 questions left today');
		await ask('a cheaper one?');

		expect(await screen.findByText('This one is free.')).toBeInTheDocument();
		expect(screen.getByText('13 questions left today')).toBeInTheDocument();
	});

	it('shows the support email from the site when only a person can help, with the question in it (D-60)', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('I forgot my password', answer({ answer: 'There is no password reset on the site yet.', picks: [], contactSupport: true }))],
		});
		await openPanel();
		await ask('I forgot my password');

		expect(await screen.findByText('A person can help with this. Write to AiHubs support:')).toBeInTheDocument();
		const href = screen.getByRole('link', { name: `Email support: ${SUPPORT_EMAIL}` }).getAttribute('href') ?? '';
		expect(href.startsWith(`mailto:${SUPPORT_EMAIL}?`)).toBe(true);
		expect(new URLSearchParams(href.slice(href.indexOf('?') + 1)).get('body')).toBe('My question to the AI assistant: I forgot my password');
	});

	it('shows no support email and no "see all" for a question back (D-60)', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('I need a bot', answer({ answer: 'What should the bot do, and on which channel?', needsDetails: true, picks: [] }))],
		});
		await openPanel();
		await ask('I need a bot');

		expect(await screen.findByText('What should the bot do, and on which channel?')).toBeInTheDocument();
		expect(screen.queryByText(SUPPORT_EMAIL)).not.toBeInTheDocument();
		expect(screen.queryByRole('link', { name: 'See all results' })).not.toBeInTheDocument();
	});

	it('words a search-only answer itself', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [askMock('bot', answer({ status: 'SEARCH_ONLY', answer: '' }))],
		});
		await openPanel();
		await ask('bot');
		expect(await screen.findByText('Here are the closest matches.')).toBeInTheDocument();
	});

	it('asks a guest at the daily limit to log in and come back', async () => {
		renderWithProviders(<AssistantWidget />, {
			mocks: [
				askMock(
					'bot',
					answer({ status: 'LIMIT_REACHED', answer: '', picks: [], loginRequired: true, remainingToday: 0 }),
				),
			],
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
			brief: {
				__typename: 'AssistantBriefDraft',
				title: 'Clinic booking bot',
				content: 'We need bookings over Telegram.',
			} as AssistantAnswer['brief'],
		});
		const formHref = '/dashboard/briefs/new?title=Clinic+booking+bot&content=We+need+bookings+over+Telegram.';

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

describe('AssistantWidget voice calls (D-56)', () => {
	const voiceEnabled = (enabled: boolean): MockedResponse => ({
		request: { query: AssistantVoiceEnabledQuery },
		result: { data: { assistantVoiceEnabled: enabled } },
	});

	/** A browser that can record: a secure page, a microphone API (blocked by default) and a recorder. */
	const canRecordHere = (
		getUserMedia = vi.fn<() => Promise<MediaStream>>(() =>
			Promise.reject(new DOMException('blocked', 'NotAllowedError')),
		),
	) => {
		vi.stubGlobal('isSecureContext', true);
		vi.stubGlobal('MediaRecorder', class {});
		Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia } });
		vi.stubGlobal(
			'Audio',
			class {
				pause() {}
				removeAttribute() {}
			},
		);
		return getUserMedia;
	};

	beforeEach(() => mockRouter.setCurrentUrl('/agents'));
	afterEach(() => {
		vi.unstubAllGlobals();
		Reflect.deleteProperty(navigator, 'mediaDevices');
	});

	it('shows no phone button when the browser cannot record, without asking the API', () => {
		renderWithProviders(<AssistantWidget />, { mocks: [voiceEnabled(true)] });
		expect(screen.getByRole('button', { name: 'Open the AI assistant' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Talk to the AI assistant' })).not.toBeInTheDocument();
	});

	it('shows no phone button when the API has voice off', async () => {
		canRecordHere();
		renderWithProviders(<AssistantWidget />, { mocks: [voiceEnabled(false)] });
		await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
		expect(screen.queryByRole('button', { name: 'Talk to the AI assistant' })).not.toBeInTheDocument();
	});

	it('shows the phone button in development preview even when the API has voice off', async () => {
		canRecordHere();
		const preview = env as { assistantVoicePreview: boolean };
		preview.assistantVoicePreview = true;
		try {
			renderWithProviders(<AssistantWidget />, { mocks: [voiceEnabled(false)] });
			expect(screen.getByRole('button', { name: 'Talk to the AI assistant' })).toBeInTheDocument();
		} finally {
			preview.assistantVoicePreview = false;
		}
	});

	it('starts a call from the pill; a blocked microphone says so and goes back to typing', async () => {
		const getUserMedia = canRecordHere();
		renderWithProviders(<AssistantWidget />, { mocks: [voiceEnabled(true)] });

		await userEvent.click(await screen.findByRole('button', { name: 'Talk to the AI assistant' }));
		const dialog = screen.getByRole('dialog', { name: 'AI assistant' });
		expect(getUserMedia).toHaveBeenCalledWith({
			audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
		});
		expect(
			await within(dialog).findByText('The microphone is blocked. Allow it in your browser, or type your question.'),
		).toBeInTheDocument();

		await userEvent.click(within(dialog).getByRole('button', { name: 'Back to chat' }));
		expect(within(dialog).getByRole('textbox', { name: 'Your question for the AI assistant' })).toBeInTheDocument();
		// the panel's own phone button starts a call again
		expect(within(dialog).getByRole('button', { name: 'Talk to the AI assistant' })).toBeInTheDocument();
	});

	it('Escape hangs up first, then closes', async () => {
		canRecordHere(vi.fn<() => Promise<MediaStream>>(() => new Promise(() => undefined)));
		renderWithProviders(<AssistantWidget />, { mocks: [voiceEnabled(true)] });
		await userEvent.click(await screen.findByRole('button', { name: 'Talk to the AI assistant' }));
		const dialog = screen.getByRole('dialog', { name: 'AI assistant' });
		expect(within(dialog).getByRole('status')).toHaveTextContent('Connecting…');

		fireEvent.keyDown(dialog, { key: 'Escape' });
		expect(within(dialog).getByRole('textbox', { name: 'Your question for the AI assistant' })).toBeInTheDocument();
		fireEvent.keyDown(dialog, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});
});
