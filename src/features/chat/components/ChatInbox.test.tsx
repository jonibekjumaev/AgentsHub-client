import type { MockedResponse } from '@apollo/client/testing';
import { screen, within } from '@testing-library/react';
import mockRouter from 'next-router-mock';
import { describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { MyConversationsQuery } from '../graphql/chat';
import { CONVERSATION_ID, creatorMe, makeConversation, ownerMe } from '../test/fixtures';
import { CONVERSATIONS_PAGE_SIZE, ChatInbox } from './ChatInbox';

const listMock = (list: object[]): MockedResponse => ({
	request: { query: MyConversationsQuery, variables: { input: { page: 1, limit: CONVERSATIONS_PAGE_SIZE } } },
	result: {
		data: {
			getMyConversations: {
				__typename: 'Conversations',
				list,
				metaCounter: [{ __typename: 'TotalCounter', total: list.length }],
			},
		},
	},
});

describe('ChatInbox (D-49)', () => {
	it('lists conversations with the other member, the brief, the last message and the unread count', async () => {
		mockRouter.setCurrentUrl('/dashboard/messages');
		renderWithProviders(<ChatInbox />, {
			mocks: [listMock([makeConversation({ meUnread: 3, lastSenderId: ownerMe._id })])],
			auth: { status: 'member', me: creatorMe as Me },
		});

		const list = await screen.findByRole('list', { name: 'Conversations' });
		const link = within(list).getByRole('link', { name: /Dilnoza Karimova/ });
		expect(link).toHaveAttribute('href', `/dashboard/messages?c=${CONVERSATION_ID}`);
		expect(link).toHaveTextContent('Support bot for a bakery');
		expect(link).toHaveTextContent('Can you start Monday?');
		expect(link).toHaveAccessibleName(expect.stringContaining('3 unread messages'));
		expect(screen.getByText('Pick a conversation to read it.')).toBeInTheDocument();
	});

	it('marks my own last message with "You:" and the open conversation as current', async () => {
		mockRouter.setCurrentUrl(`/dashboard/messages?c=${CONVERSATION_ID}`);
		renderWithProviders(<ChatInbox />, {
			mocks: [listMock([makeConversation()])],
			auth: { status: 'member', me: ownerMe as Me },
		});
		const list = await screen.findByRole('list', { name: 'Conversations' });
		const link = within(list).getByRole('link', { name: /Nova Labs/ });
		expect(link).toHaveAttribute('aria-current', 'page');
		expect(link).toHaveTextContent('You: Can you start Monday?');
	});

	it('explains where conversations come from when there are none', async () => {
		mockRouter.setCurrentUrl('/dashboard/messages');
		renderWithProviders(<ChatInbox />, { mocks: [listMock([])], auth: { status: 'member', me: ownerMe as Me } });
		expect(await screen.findByText('No conversations yet')).toBeInTheDocument();
		expect(screen.getByText('Open a conversation from an offer on one of your briefs.')).toBeInTheDocument();
	});
});
