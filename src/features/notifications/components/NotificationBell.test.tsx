import type { MockedResponse } from '@apollo/client/testing';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { MyNotificationsQuery, NotificationUnreadCountQuery } from '../graphql/notifications';
import { NOTIFICATIONS_PREVIEW_SIZE } from '../lib/notifications';
import { creatorMe, makeNotification } from '../test/fixtures';
import { NotificationBell } from './NotificationBell';

const countMock = (count: number): MockedResponse => ({
	request: { query: NotificationUnreadCountQuery },
	result: { data: { getNotificationUnreadCount: count } },
});
const previewMock = (list: object[]): MockedResponse => ({
	request: { query: MyNotificationsQuery, variables: { input: { page: 1, limit: NOTIFICATIONS_PREVIEW_SIZE } } },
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

describe('NotificationBell (D-50)', () => {
	it('says how many are unread and opens the latest ones, with a link to all', async () => {
		renderWithProviders(<NotificationBell />, {
			mocks: [countMock(3), previewMock([makeNotification()])],
			auth: { status: 'member', me: creatorMe as Me },
		});

		const bell = await screen.findByRole('button', { name: 'Notifications, 3 unread' });
		await userEvent.click(bell);

		const dialog = await screen.findByRole('dialog', { name: 'Notifications' });
		expect(await within(dialog).findByRole('link', { name: /accepted your offer/ })).toBeInTheDocument();
		expect(within(dialog).getByRole('button', { name: 'Mark all as read' })).toBeInTheDocument();
		expect(within(dialog).getByRole('link', { name: 'See all notifications' })).toHaveAttribute(
			'href',
			'/dashboard/notifications',
		);
	});

	it('without unread ones: a plain label and no "Mark all as read"', async () => {
		renderWithProviders(<NotificationBell />, {
			mocks: [countMock(0), previewMock([])],
			auth: { status: 'member', me: creatorMe as Me },
		});
		await userEvent.click(await screen.findByRole('button', { name: 'Notifications' }));
		const dialog = await screen.findByRole('dialog', { name: 'Notifications' });
		expect(await within(dialog).findByText('No notifications yet')).toBeInTheDocument();
		expect(within(dialog).queryByRole('button', { name: 'Mark all as read' })).not.toBeInTheDocument();
	});
});
