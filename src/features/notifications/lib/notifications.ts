import { NotificationGroup, NotificationType } from '@/gql/enums';
import type { NotificationFieldsFragment } from '@/gql/graphql';
import { NOTIFICATIONS_PATH } from '@/shared/layout/navigation';

export { NOTIFICATIONS_PATH };
/** The bell's popup shows this many; the page pages by NOTIFICATIONS_PAGE_SIZE. */
export const NOTIFICATIONS_PREVIEW_SIZE = 8;
export const NOTIFICATIONS_PAGE_SIZE = 20;

const KNOWN_TYPES = new Set<string>(Object.values(NotificationType));

/**
 * The i18n key of the sentence after the author's name (§3.6c). A type this client doesn't know yet (added to the API
 * later) gets a generic line; LIKE is never sent but is worded anyway.
 */
export const notificationTextKey = (
	notification: Pick<NotificationFieldsFragment, 'notificationType' | 'notificationGroup'>,
): string => {
	const { notificationType: type, notificationGroup: group } = notification;
	if (!KNOWN_TYPES.has(type)) return 'common:notifications.type.unknown';
	// a comment on the receiver's own profile: its title is their own nick, so it is not quoted
	if (type === NotificationType.Comment && group === NotificationGroup.Member) return 'common:notifications.type.COMMENT_PROFILE';
	return `common:notifications.type.${type}`;
};

/** Where opening a notification goes; null when there is nothing to open (an unknown type, a missing id). */
export const notificationHref = (notification: NotificationFieldsFragment): string | null => {
	const { notificationType: type, notificationGroup: group, briefId, productId, articleId } = notification;
	switch (type) {
		case NotificationType.OfferReceived:
		case NotificationType.OfferWithdrawn:
			// the owner's offers list on the brief page
			return briefId ? `/briefs/${briefId}#offers` : null;
		case NotificationType.OfferAccepted:
		case NotificationType.OfferDeclined:
		case NotificationType.Invite:
			return briefId ? `/briefs/${briefId}` : null;
		case NotificationType.Follow:
			return `/members/${notification.authorId}`;
		case NotificationType.Comment:
		case NotificationType.Like:
			if (group === NotificationGroup.Product) return productId ? `/agents/${productId}` : null;
			if (group === NotificationGroup.Brief) return briefId ? `/briefs/${briefId}` : null;
			if (group === NotificationGroup.Article) return articleId ? `/community/${articleId}` : null;
			if (group === NotificationGroup.Member) return `/members/${notification.receiverId}`;
			return null;
		default:
			return null;
	}
};

export const isUnread = (notification: Pick<NotificationFieldsFragment, 'notificationStatus'>) =>
	notification.notificationStatus === 'WAIT';
