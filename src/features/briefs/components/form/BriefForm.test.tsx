import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AiWritingEnabledQuery, DraftBriefWithAiMutation } from '@/features/assistant/graphql/aiWriting';
import { CreateBriefMutation } from '../../graphql/myBriefs';
import { NewBrief } from './BriefFormPages';

const user = { _id: '6ac7992dd87bde19b9216d99', memberType: 'USER', memberStatus: 'ACTIVE', memberNick: 'dilnoza_bakes' } as Me;
const NEW_ID = '6ac7992dd87bde19b9216d55';
const CONTENT = 'Customers order by Telegram. Confirm the order and add a row to our sheet.';

const createMock = (input: Record<string, unknown>): MockedResponse => ({
	request: { query: CreateBriefMutation, variables: { input } },
	result: { data: { createBrief: { __typename: 'Brief', _id: NEW_ID, briefTitle: input.briefTitle, briefStatus: 'OPEN' } } },
});

describe('NewBrief (S5)', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard/briefs/new');
	});

	it('shows every rule on an empty submit', async () => {
		const ui = userEvent.setup();
		renderWithProviders(<NewBrief />, { auth: { status: 'member', me: user } });

		await ui.click(screen.getByRole('button', { name: 'Publish brief' }));
		expect(await screen.findByText('Enter a title.')).toBeInTheDocument();
		expect(screen.getByText('Choose a category.')).toBeInTheDocument();
		expect(screen.getByText('Describe what you need.')).toBeInTheDocument();
		expect(screen.getByText('Enter a budget, or tick “Open to offers”.')).toBeInTheDocument();
	});

	it('publishes an "open to offers" brief without a budget or deadline and opens its page', async () => {
		const ui = userEvent.setup();
		renderWithProviders(<NewBrief />, {
			auth: { status: 'member', me: user },
			mocks: [createMock({ briefTitle: 'Telegram orders', briefCategory: 'SALES', briefContent: CONTENT })],
		});

		await ui.type(screen.getByRole('textbox', { name: /Title/ }), '  Telegram orders ');
		await ui.selectOptions(screen.getByRole('combobox', { name: /Category/ }), 'SALES');
		await ui.type(screen.getByRole('textbox', { name: /What do you need/ }), CONTENT);
		await ui.click(screen.getByRole('checkbox', { name: 'Open to offers (no fixed budget)' }));
		expect(screen.getByRole('spinbutton', { name: /Budget in USD/ })).toBeDisabled();
		await ui.click(screen.getByRole('button', { name: 'Publish brief' }));

		await waitFor(() => expect(mockRouter.asPath).toBe(`/briefs/${NEW_ID}`));
		expect(screen.getByText('“Telegram orders” is published.')).toBeInTheDocument();
	});

	it('starts the title from ?title= (an /agents search with no results)', () => {
		mockRouter.setCurrentUrl('/dashboard/briefs/new?title=invoice%20router');
		renderWithProviders(<NewBrief />, { auth: { status: 'member', me: user } });
		expect(screen.getByRole('textbox', { name: /Title/ })).toHaveValue('invoice router');
	});
});

describe('NewBrief: Write with AI (D-58)', () => {
	const NOTES = 'We lose cake orders on Telegram';
	const enabledMock: MockedResponse = {
		request: { query: AiWritingEnabledQuery },
		result: { data: { aiWritingEnabled: true } },
	};
	const draftMock = (result: Record<string, unknown>): MockedResponse => ({
		request: { query: DraftBriefWithAiMutation, variables: { input: { notes: NOTES, locale: 'EN' } } },
		result: { data: { draftBriefWithAi: { __typename: 'AiBriefDraftResult', ...result } } },
	});

	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard/briefs/new');
	});

	it('is hidden when the API cannot write drafts', async () => {
		renderWithProviders(<NewBrief />, {
			auth: { status: 'member', me: user },
			mocks: [{ request: { query: AiWritingEnabledQuery }, result: { data: { aiWritingEnabled: false } } }],
		});
		await screen.findByRole('button', { name: 'Publish brief' });
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(screen.queryByRole('button', { name: 'Write with AI' })).not.toBeInTheDocument();
	});

	it('fills title, category and text from the draft, without publishing', async () => {
		const ui = userEvent.setup();
		renderWithProviders(<NewBrief />, {
			auth: { status: 'member', me: user },
			mocks: [
				enabledMock,
				draftMock({
					status: 'DRAFTED',
					remainingToday: 19,
					draft: { __typename: 'AiBriefDraft', briefTitle: 'Telegram order bot', briefCategory: 'SALES', briefContent: CONTENT },
				}),
			],
		});

		await ui.click(await screen.findByRole('button', { name: 'Write with AI' }));
		const notes = screen.getByRole('textbox', { name: /in your own words/ });
		expect(notes).toHaveFocus();
		await ui.type(notes, NOTES);
		await ui.click(screen.getByRole('button', { name: 'Write a draft' }));

		expect(await screen.findByText('Telegram order bot')).toBeInTheDocument();
		expect(screen.getByText('19 drafts left today')).toBeInTheDocument();
		await ui.click(screen.getByRole('button', { name: 'Use this draft' }));

		expect(screen.getByRole('textbox', { name: /Title/ })).toHaveValue('Telegram order bot');
		expect(screen.getByRole('combobox', { name: /Category/ })).toHaveValue('SALES');
		expect(screen.getByRole('textbox', { name: /What do you need/ })).toHaveValue(CONTENT);
		expect(mockRouter.asPath).toBe('/dashboard/briefs/new');
		expect(screen.getByRole('button', { name: 'Write with AI' })).toHaveFocus();
	});

	it('asks for more when the notes are too vague', async () => {
		const ui = userEvent.setup();
		renderWithProviders(<NewBrief />, {
			auth: { status: 'member', me: user },
			mocks: [enabledMock, draftMock({ status: 'UNCLEAR', remainingToday: 18, draft: null })],
		});

		await ui.click(await screen.findByRole('button', { name: 'Write with AI' }));
		const write = screen.getByRole('button', { name: 'Write a draft' });
		await ui.type(screen.getByRole('textbox', { name: /in your own words/ }), 'help');
		expect(write).toBeDisabled();
		await ui.type(screen.getByRole('textbox', { name: /in your own words/ }), '{Control>}a{/Control}' + NOTES);
		await ui.click(write);
		expect(await screen.findByText(/couldn't make a draft from these notes/)).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: /Title/ })).toHaveValue('');
	});
});
