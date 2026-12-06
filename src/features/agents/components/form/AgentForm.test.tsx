import { ApolloError } from '@apollo/client';
import type { MockedResponse } from '@apollo/client/testing';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AiWritingEnabledQuery, DraftAgentWithAiMutation } from '@/features/assistant/graphql/aiWriting';
import { CreateAgentMutation } from '../../graphql/agentForm';
import { NewAgent } from './AgentFormPages';

const creator = { _id: '6ac7992dd87bde19b9216c99', memberType: 'CREATOR', memberStatus: 'ACTIVE', memberNick: 'nova_labs' } as Me;

const DESC = 'Answers customer questions in Telegram and hands hard cases to your team.';

const setup = (mocks: MockedResponse[]) => {
	const user = userEvent.setup({ applyAccept: false });
	renderWithProviders(<NewAgent />, { auth: { status: 'member', me: creator }, mocks });
	return user;
};

const fillBasics = async (user: ReturnType<typeof userEvent.setup>) => {
	await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'SupportPilot');
	await user.selectOptions(screen.getByRole('combobox', { name: /^Category/ }), 'Customer support');
	await user.click(screen.getByRole('radio', { name: /Subscription/ }));
	await user.type(screen.getByRole('spinbutton', { name: /Price per month/ }), '49');
	// Pasted: typing 70+ characters one by one only slows the test down.
	await user.click(screen.getByRole('textbox', { name: /^Description/ }));
	await user.paste(DESC);
};

describe('AgentForm (create)', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard/agents/new');
	});

	it('publishes with exactly the API input and goes back to My agents', async () => {
		const user = setup([
			{
				request: {
					query: CreateAgentMutation,
					variables: {
						input: {
							productTitle: 'SupportPilot',
							productCategory: 'CUSTOMER_SUPPORT',
							productPricing: 'SUBSCRIPTION',
							productPrice: 49,
							productCurrency: 'USD' as const,
							productDesc: DESC,
						},
					},
				},
				result: { data: { createProduct: { __typename: 'Product', _id: '6ac7992dd87bde19b9216d01', productTitle: 'SupportPilot', productStatus: 'ACTIVE' } } },
			},
		]);

		await fillBasics(user);
		await user.click(screen.getByRole('button', { name: 'Publish agent' }));

		await waitFor(() => expect(mockRouter.asPath).toBe('/dashboard/agents/6ac7992dd87bde19b9216d01'));
		expect(screen.getByText('“SupportPilot” is published.')).toBeInTheDocument();
	});

	it('shows every field error on submit and sends nothing', async () => {
		const user = setup([]);
		await user.click(screen.getByRole('button', { name: 'Publish agent' }));

		expect(await screen.findByText('Enter a title.')).toBeInTheDocument();
		expect(screen.getByText('Choose a category.')).toBeInTheDocument();
		expect(screen.getByText('Choose how the agent is priced.')).toBeInTheDocument();
		expect(screen.getByText('Enter a description.')).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: /^Title/ })).toHaveFocus();
	});

	it('D-65: a price in soʻm is sent with its currency', async () => {
		const user = setup([
			{
				request: {
					query: CreateAgentMutation,
					variables: {
						input: {
							productTitle: 'SupportPilot',
							productCategory: 'CUSTOMER_SUPPORT',
							productPricing: 'SUBSCRIPTION',
							productPrice: 590000,
							productCurrency: 'UZS',
							productDesc: DESC,
						},
					},
				},
				result: { data: { createProduct: { __typename: 'Product', _id: '6ac7992dd87bde19b9216d01', productTitle: 'SupportPilot', productStatus: 'ACTIVE' } } },
			},
		]);

		await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'SupportPilot');
		await user.selectOptions(screen.getByRole('combobox', { name: /^Category/ }), 'Customer support');
		await user.click(screen.getByRole('radio', { name: /Subscription/ }));
		await user.selectOptions(screen.getByRole('combobox', { name: 'Currency' }), 'UZS (soʻm)');
		await user.type(screen.getByRole('spinbutton', { name: /Price per month/ }), '590000');
		await user.click(screen.getByRole('textbox', { name: /^Description/ }));
		await user.paste(DESC);
		await user.click(screen.getByRole('button', { name: 'Publish agent' }));

		await waitFor(() => expect(mockRouter.asPath).toBe('/dashboard/agents/6ac7992dd87bde19b9216d01'));
	});

	it('D-03: asks for a price only for one-time and subscription', async () => {
		const user = setup([]);
		expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument();

		await user.click(screen.getByRole('radio', { name: /Free/ }));
		expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument();

		await user.click(screen.getByRole('radio', { name: /One-time/ }));
		expect(screen.getByRole('spinbutton', { name: /^Price/ })).toBeInTheDocument();

		await user.click(screen.getByRole('radio', { name: /Subscription/ }));
		const price = screen.getByRole('spinbutton', { name: /Price per month/ });
		await user.type(price, '0');
		await user.click(screen.getByRole('button', { name: 'Publish agent' }));
		expect(await screen.findByText('The price must be a number greater than 0.')).toBeInTheDocument();
	});

	it('puts a duplicate title (CONFLICT) under the title field', async () => {
		const user = setup([
			{
				request: {
					query: CreateAgentMutation,
					variables: {
						input: {
							productTitle: 'SupportPilot',
							productCategory: 'CUSTOMER_SUPPORT',
							productPricing: 'SUBSCRIPTION',
							productPrice: 49,
							productCurrency: 'USD' as const,
							productDesc: DESC,
						},
					},
				},
				error: new ApolloError({
					graphQLErrors: [{ message: 'A product with this title already exists for this creator!', extensions: { code: 'CONFLICT' } }],
				}),
			},
		]);

		await fillBasics(user);
		await user.click(screen.getByRole('button', { name: 'Publish agent' }));

		expect(await screen.findByText('You already have an agent with this title. Choose another one.')).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: /^Title/ })).toHaveFocus();
		expect(mockRouter.asPath).toBe('/dashboard/agents/new');
	});

	it('asks before leaving with unsaved changes', async () => {
		const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
		const user = setup([]);

		await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'Draft');
		// next/link needs Next's RouterContext, which tests don't have; navigate through the router instead.
		await act(async () => {
			await mockRouter.push('/dashboard/agents').catch(() => undefined);
		});

		expect(confirm).toHaveBeenCalledWith('You have unsaved changes. Leave this page and lose them?');
		expect(mockRouter.asPath).toBe('/dashboard/agents/new');
	});

	it('mirrors the form in a live preview card', async () => {
		const user = setup([]);
		const preview = screen.getByRole('complementary', { name: 'Preview' });
		expect(within(preview).getByText('Your agent title')).toBeInTheDocument();

		await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'LeadCatcher');
		await user.click(screen.getByRole('radio', { name: /One-time/ }));
		await user.type(screen.getByRole('spinbutton'), '29');

		expect(within(preview).getByText('LeadCatcher')).toBeInTheDocument();
		expect(within(preview).getByText('$29')).toBeInTheDocument();
		expect(within(preview).getByText('by @nova_labs')).toBeInTheDocument();
	});
});

describe('AgentForm: Write with AI (D-58)', () => {
	beforeEach(() => {
		mockRouter.setCurrentUrl('/dashboard/agents/new');
	});

	it('fills title, category, description and tags, and sends what the form already holds', async () => {
		const notes = 'telegram bot for shop questions';
		const user = setup([
			{ request: { query: AiWritingEnabledQuery }, result: { data: { aiWritingEnabled: true } } },
			{
				request: { query: DraftAgentWithAiMutation, variables: { input: { notes, locale: 'EN', currentTitle: 'Shop bot' } } },
				result: {
					data: {
						draftAgentWithAi: {
							__typename: 'AiAgentDraftResult',
							status: 'DRAFTED',
							remainingToday: 19,
							draft: {
								__typename: 'AiAgentDraft',
								productTitle: 'ShopPilot',
								productCategory: 'CUSTOMER_SUPPORT',
								productDesc: DESC,
								productTags: ['telegram', 'support'],
							},
						},
					},
				},
			},
		]);

		await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'Shop bot');
		await user.click(await screen.findByRole('button', { name: 'Write with AI' }));
		await user.type(screen.getByRole('textbox', { name: /in your own words/ }), notes);
		await user.click(screen.getByRole('button', { name: 'Write a draft' }));
		await user.click(await screen.findByRole('button', { name: 'Use this draft' }));

		expect(screen.getByRole('textbox', { name: /^Title/ })).toHaveValue('ShopPilot');
		expect(screen.getByRole('combobox', { name: /^Category/ })).toHaveValue('CUSTOMER_SUPPORT');
		expect(screen.getByRole('textbox', { name: /^Description/ })).toHaveValue(DESC);
		expect(screen.getByRole('button', { name: 'Remove tag telegram' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Remove tag support' })).toBeInTheDocument();
	});
});
