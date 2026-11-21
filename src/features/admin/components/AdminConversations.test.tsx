import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { AdminConversationsQuery, AdminLockConversationMutation } from '../graphql/admin';
import { AdminConversations } from './AdminPages';

const admin = { _id: '6ac7992dd87bde19b9216a01', memberType: 'ADMIN', memberStatus: 'ACTIVE', memberNick: 'mod' } as Me;
const CONVERSATION_ID = '6ac7992dd87bde19b9216f01';

const row = (patch: object = {}) => ({
	__typename: 'Conversation',
	_id: CONVERSATION_ID,
	lastMessageAt: '2026-11-12T10:00:00.000Z',
	lockedByAdmin: false,
	readOnlyReason: null,
	userData: { __typename: 'Member', _id: '6ac7992dd87bde19b9216d99', memberNick: 'dilnoza_bakes' },
	creatorData: null,
	briefData: { __typename: 'ConversationBrief', _id: '6ac7992dd87bde19b9216d01', briefTitle: 'Support bot', briefStatus: 'OPEN' },
	offerData: { __typename: 'ConversationOffer', _id: '6ac7992dd87bde19b9216e01', offerStatus: 'ACCEPTED' },
	...patch,
});
const listMock = (list: object[], input: object = { page: 1, limit: 20 }): MockedResponse => ({
	request: { query: AdminConversationsQuery, variables: { input } },
	result: {
		data: {
			getConversationsByAdmin: {
				__typename: 'Conversations',
				list,
				metaCounter: [{ __typename: 'TotalCounter', total: list.length }],
			},
		},
	},
});

describe('AdminConversations (D-49)', () => {
	it('shows who talks about which brief and offer, and whether they still can; never a message', async () => {
		renderWithProviders(<AdminConversations />, { mocks: [listMock([row()])], auth: { status: 'member', me: admin } });

		const table = await screen.findByRole('table', { name: 'Conversations' });
		const [, cells] = within(table).getAllByRole('row');
		expect(within(cells).getByRole('link', { name: 'Support bot' })).toHaveAttribute('href', '/briefs/6ac7992dd87bde19b9216d01');
		expect(within(cells).getByRole('link', { name: '@dilnoza_bakes' })).toBeInTheDocument();
		expect(cells).toHaveTextContent('Deleted member');
		expect(cells).toHaveTextContent('Accepted');
		expect(cells).toHaveTextContent('Open');
	});

	it('locking asks first, then locks and reloads the list', async () => {
		const lock = vi.fn(() => ({
			data: {
				lockConversationByAdmin: {
					__typename: 'Conversation',
					_id: CONVERSATION_ID,
					lockedByAdmin: true,
					readOnlyReason: 'LOCKED_BY_ADMIN',
				},
			},
		}));
		renderWithProviders(<AdminConversations />, {
			mocks: [
				listMock([row()]),
				{ request: { query: AdminLockConversationMutation, variables: { conversationId: CONVERSATION_ID, locked: true } }, result: lock },
				listMock([row({ lockedByAdmin: true, readOnlyReason: 'LOCKED_BY_ADMIN' })]),
			],
			auth: { status: 'member', me: admin },
		});

		await userEvent.click(await screen.findByRole('button', { name: 'Lock: Support bot' }));
		const dialog = await screen.findByRole('dialog', { name: 'Lock the conversation on “Support bot”?' });
		expect(lock).not.toHaveBeenCalled();
		await userEvent.click(within(dialog).getByRole('button', { name: 'Lock' }));

		await waitFor(() => expect(lock).toHaveBeenCalledTimes(1));
		expect(await screen.findByRole('button', { name: 'Unlock: Support bot' })).toBeInTheDocument();
		expect(screen.getByText('Locked by an admin')).toBeInTheDocument();
	});

	it('filters by lock', async () => {
		renderWithProviders(<AdminConversations />, {
			mocks: [listMock([row()]), listMock([], { page: 1, limit: 20, lockedByAdmin: true })],
			auth: { status: 'member', me: admin },
		});
		await screen.findByRole('table', { name: 'Conversations' });
		await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'LOCKED');
		expect(await screen.findByText('Nothing here')).toBeInTheDocument();
	});
});
