import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GraphQLError } from 'graphql';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { ConversationQuery, MarkConversationReadMutation, MessagesQuery, SendMessageMutation } from '../graphql/chat';
import { CHAT_PAGE_SIZE } from '../lib/chat';
import { CONVERSATION_ID, CREATOR_ID, makeConversation, makeMessage, ownerMe } from '../test/fixtures';
import { ConversationThread } from './ConversationThread';

const UUID = '11111111-2222-4333-8444-555555555555';

const conversationMock = (patch: Parameters<typeof makeConversation>[0] = {}): MockedResponse => ({
	request: { query: ConversationQuery, variables: { conversationId: CONVERSATION_ID } },
	result: { data: { getConversation: makeConversation(patch) } },
});
const historyMock = (list: object[], hasMore = false): MockedResponse => ({
	request: { query: MessagesQuery, variables: { input: { conversationId: CONVERSATION_ID, limit: CHAT_PAGE_SIZE } } },
	result: { data: { getMessages: { __typename: 'ChatMessages', list, hasMore } } },
});
const sendRequest = (messageText: string) => ({
	query: SendMessageMutation,
	variables: { input: { conversationId: CONVERSATION_ID, messageText, clientMessageId: UUID } },
});

const mine = makeMessage();
const theirs = makeMessage({
	_id: '6ac7992dd87bde19b9217002',
	senderId: CREATOR_ID,
	messageText: 'Yes, Monday works.',
	clientMessageId: 'b',
});

const render = (mocks: MockedResponse[]) =>
	renderWithProviders(<ConversationThread conversationId={CONVERSATION_ID} meId={ownerMe._id} />, {
		mocks,
		auth: { status: 'member', me: ownerMe as Me },
	});

afterEach(() => {
	vi.restoreAllMocks();
});

describe('ConversationThread (D-49)', () => {
	it('shows the other member, the brief, the offer status and the history oldest first', async () => {
		render([conversationMock(), historyMock([mine, theirs])]);

		expect(await screen.findByRole('link', { name: 'Nova Labs' })).toHaveAttribute('href', `/members/${CREATOR_ID}`);
		expect(screen.getByRole('link', { name: 'Support bot for a bakery' })).toBeInTheDocument();
		expect(screen.getByText(/Accepted/)).toBeInTheDocument();
		const list = await screen.findByRole('list', { name: 'Messages' });
		const items = within(list).getAllByRole('listitem');
		expect(items.map((item) => item.textContent)).toEqual([
			expect.stringContaining('Can you start Monday?'),
			expect.stringContaining('Yes, Monday works.'),
		]);
	});

	it('replaces the composer with the reason when the conversation is read-only', async () => {
		render([conversationMock({ canWrite: false, readOnlyReason: 'OFFER_CLOSED' }), historyMock([mine])]);
		expect(await screen.findByText('This offer is closed, so the conversation is read-only.')).toBeInTheDocument();
		expect(screen.queryByRole('textbox', { name: 'Message' })).not.toBeInTheDocument();
	});

	it('sends with Enter and shows the stored message', async () => {
		vi.spyOn(crypto, 'randomUUID').mockReturnValue(UUID);
		const sent = makeMessage({ _id: '6ac7992dd87bde19b9217003', messageText: 'See you then', clientMessageId: UUID });
		render([
			conversationMock(),
			historyMock([]),
			{ request: sendRequest('See you then'), result: { data: { sendMessage: sent } } },
		]);

		const input = await screen.findByRole('textbox', { name: 'Message' });
		await waitFor(() => expect(input).toBeEnabled());
		await userEvent.type(input, '  See you then  {Enter}');

		const list = await screen.findByRole('list', { name: 'Messages' });
		expect(within(list).getByText('See you then')).toBeInTheDocument();
		await waitFor(() => expect(within(list).queryByText('Sending…')).not.toBeInTheDocument());
		expect(input).toHaveValue('');
	});

	it('marks a failed send and retries it with the same clientMessageId', async () => {
		// a fresh id after the first one: only a retry that reuses UUID matches the second mock
		vi.spyOn(crypto, 'randomUUID').mockReturnValueOnce(UUID).mockReturnValue('99999999-2222-4333-8444-555555555555');
		const sent = makeMessage({ _id: '6ac7992dd87bde19b9217003', messageText: 'Hello', clientMessageId: UUID });
		render([
			conversationMock(),
			historyMock([]),
			{ request: sendRequest('Hello'), result: { errors: [new GraphQLError('You can send at most 1 message per second!')] } },
			{ request: sendRequest('Hello'), result: { data: { sendMessage: sent } } },
		]);

		const input = await screen.findByRole('textbox', { name: 'Message' });
		await waitFor(() => expect(input).toBeEnabled());
		await userEvent.type(input, 'Hello{Enter}');

		expect(await screen.findByRole('alert')).toHaveTextContent("You're sending too fast.");
		await userEvent.click(await screen.findByRole('button', { name: 'Retry' }));
		await waitFor(() => expect(screen.queryByText('Not sent.')).not.toBeInTheDocument());
		expect(screen.queryByRole('alert')).not.toBeInTheDocument();
		expect(screen.getByText('Hello')).toBeInTheDocument();
	});

	it('reads the conversation on open when it has unread messages', async () => {
		const markRead = vi.fn(() => ({
			data: { markConversationRead: { __typename: 'Conversation', _id: CONVERSATION_ID, meUnread: 0 } },
		}));
		render([
			conversationMock({ meUnread: 2 }),
			historyMock([theirs]),
			{ request: { query: MarkConversationReadMutation, variables: { conversationId: CONVERSATION_ID } }, result: markRead },
		]);
		await waitFor(() => expect(markRead).toHaveBeenCalledTimes(1));
	});
});
