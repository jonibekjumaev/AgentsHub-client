import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import {
	MarkAllNotificationsReadMutation,
	MarkNotificationReadMutation,
	MyNotificationsQuery,
	NotificationUnreadCountQuery,
} from '../graphql/notifications';
import { NOTIFICATIONS_PAGE_SIZE } from '../lib/notifications';
import { BRIEF_ID, creatorMe, makeNotification } from '../test/fixtures';
import { NotificationsPage } from './NotificationsPage';

const listMock = (list: object[], unreadOnly = false): MockedResponse => ({
	request: {
		query: MyNotificationsQuery,
		variables: { input: { page: 1, limit: NOTIFICATIONS_PAGE_SIZE, ...(unreadOnly && { unreadOnly: true }) } },
	},
	result: {
		data: {
			getMyNotifications: {
				__typename: 'Notifications',
				list,
				metaCounter: [{ __typename: 'TotalCounter', total: list.length }],
			},
		},
	},
});
const countMock = (count: number): MockedResponse => ({
	request: { query: NotificationUnreadCountQuery },
	result: { data: { getNotificationUnreadCount: count } },
});

const accepted = makeNotification();
const comment = makeNotification({
	_id: '6ac7992dd87bde19b9218002',
	notificationType: 'COMMENT',
	notificationStatus: 'READ',
	notificationDesc: 'Do you need Russian too?',
	authorData: null,
});

const render = (mocks: MockedResponse[]) =>
	renderWithProviders(<NotificationsPage />, { mocks, auth: { status: 'member', me: creatorMe as Me } });

describe('NotificationsPage (D-50)', () => {
	it('words each notification with its author first, quotes a comment and marks the unread ones', async () => {
		render([listMock([accepted, comment]), countMock(1)]);

		const list = await screen.findByRole('list', { name: 'Notifications' });
		const [first, second] = within(list).getAllByRole('link');
		expect(first).toHaveTextContent('Dilnoza Karimova accepted your offer on “Support bot for a bakery”');
		expect(first).toHaveTextContent('(unread)');
		expect(first).toHaveAttribute('href', `/briefs/${BRIEF_ID}`);
		expect(second).toHaveTextContent('Deleted member commented on “Support bot for a bakery”');
		expect(second).toHaveTextContent('“Do you need Russian too?”');
		expect(second).not.toHaveTextContent('(unread)');
	});

	it('opening an unread one marks it read; a read one sends nothing', async () => {
		const markRead = vi.fn(() => ({
			data: { markNotificationRead: { __typename: 'Notification', _id: accepted._id, notificationStatus: 'READ' } },
		}));
		const markReadAgain = vi.fn(() => ({
			data: { markNotificationRead: { __typename: 'Notification', _id: comment._id, notificationStatus: 'READ' } },
		}));
		render([
			listMock([accepted, comment]),
			countMock(1),
			{ request: { query: MarkNotificationReadMutation, variables: { notificationId: accepted._id } }, result: markRead },
			{ request: { query: MarkNotificationReadMutation, variables: { notificationId: comment._id } }, result: markReadAgain },
			countMock(0),
		]);

		const list = await screen.findByRole('list', { name: 'Notifications' });
		const [first, second] = within(list).getAllByRole('link');
		await userEvent.click(second);
		await userEvent.click(first);
		await waitFor(() => expect(markRead).toHaveBeenCalledTimes(1));
		expect(markReadAgain).not.toHaveBeenCalled();
	});

	it('"Mark all as read" shows only with unread ones and marks them', async () => {
		const markAll = vi.fn(() => ({ data: { markAllNotificationsRead: 1 } }));
		render([
			listMock([accepted]),
			countMock(1),
			{ request: { query: MarkAllNotificationsReadMutation }, result: markAll },
			listMock([{ ...accepted, notificationStatus: 'READ' }]),
			countMock(0),
		]);

		await userEvent.click(await screen.findByRole('button', { name: 'Mark all as read' }));
		await waitFor(() => expect(markAll).toHaveBeenCalledTimes(1));
		await waitFor(() => expect(screen.queryByRole('button', { name: 'Mark all as read' })).not.toBeInTheDocument());
	});

	it('the unread filter asks for unread ones only', async () => {
		render([listMock([accepted, comment]), countMock(1), listMock([], true)]);
		await screen.findByRole('list', { name: 'Notifications' });

		await userEvent.click(screen.getByRole('button', { name: 'Unread (1)' }));
		expect(await screen.findByText('No unread notifications')).toBeInTheDocument();
	});
});
