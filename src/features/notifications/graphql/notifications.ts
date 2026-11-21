import { graphql } from '@/gql';

/** One notification (D-50). The client words it from notificationType; title and desc are plain text. */
export const NotificationFieldsFragment = graphql(`
	fragment NotificationFields on Notification {
		_id
		notificationType
		notificationStatus
		notificationGroup
		notificationTitle
		notificationDesc
		authorId
		receiverId
		productId
		briefId
		articleId
		createdAt
		authorData {
			_id
			memberNick
			memberFullName
			memberImage
		}
	}
`);

/** The bell's badge. Its own operation so a push refetches just this when no list is open. */
export const NotificationUnreadCountQuery = graphql(`
	query NotificationUnreadCount {
		getNotificationUnreadCount
	}
`);

/** The bell's popup (a short page) and /dashboard/notifications (paged) share the name, so a push refetches both. */
export const MyNotificationsQuery = graphql(`
	query MyNotifications($input: NotificationsInquiry!) {
		getMyNotifications(input: $input) {
			list {
				...NotificationFields
			}
			metaCounter {
				total
			}
		}
	}
`);

export const MarkNotificationReadMutation = graphql(`
	mutation MarkNotificationRead($notificationId: String!) {
		markNotificationRead(notificationId: $notificationId) {
			_id
			notificationStatus
		}
	}
`);

export const MarkAllNotificationsReadMutation = graphql(`
	mutation MarkAllNotificationsRead {
		markAllNotificationsRead
	}
`);

/** What a read makes stale (the item itself updates through the cache). */
export const NOTIFICATION_REFETCH = ['NotificationUnreadCount', 'MyNotifications'];
