import { useCallback } from 'react';
import { useMutation } from '@apollo/client';
import type { NotificationFieldsFragment } from '@/gql/graphql';
import { MarkAllNotificationsReadMutation, MarkNotificationReadMutation, NOTIFICATION_REFETCH } from '../graphql/notifications';
import { isUnread } from './notifications';

/**
 * Reading (§3.6c): opening one marks it read (the cache updates it by _id; the badge refetches), "Mark all as read"
 * marks the rest. Failures are quiet: the badge stays as it is and the next open tries again.
 */
export const useMarkRead = () => {
	const [markOne] = useMutation(MarkNotificationReadMutation, { refetchQueries: ['NotificationUnreadCount'] });
	const [markAll, { loading: markingAll }] = useMutation(MarkAllNotificationsReadMutation, {
		refetchQueries: NOTIFICATION_REFETCH,
	});

	const open = useCallback(
		(notification: NotificationFieldsFragment) => {
			if (!isUnread(notification)) return;
			markOne({ variables: { notificationId: notification._id } }).catch(() => undefined);
		},
		[markOne],
	);
	const readAll = useCallback(() => {
		markAll().catch(() => undefined);
	}, [markAll]);

	return { open, readAll, markingAll };
};
