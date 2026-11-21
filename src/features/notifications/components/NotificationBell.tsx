import { useId, useState } from 'react';
import dynamic from 'next/dynamic';
import { useQuery } from '@apollo/client';
import { Badge, IconButton } from '@mui/material';
import { NotificationsNone as NotificationsNoneIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { NotificationUnreadCountQuery } from '../graphql/notifications';

// Loaded on the first open, then kept mounted so its close transition still plays (like the account menu).
const NotificationsPopup = dynamic(() => import('./NotificationsPopup').then((mod) => mod.NotificationsPopup), {
	ssr: false,
});

/**
 * D-50: the header bell for a USER or CREATOR, with the unread count. The count refetches on a socket push
 * (ChatEventsProvider) and after a read; the popup is a separate chunk.
 */
export const NotificationBell = () => {
	const { t } = useTranslation('common');
	const [anchor, setAnchor] = useState<HTMLElement | null>(null);
	const [loaded, setLoaded] = useState(false);
	const popupId = useId();
	const { data } = useQuery(NotificationUnreadCountQuery, { fetchPolicy: 'cache-and-network' });
	const unread = data?.getNotificationUnreadCount ?? 0;
	const open = Boolean(anchor);

	return (
		<>
			<IconButton
				aria-label={
					unread > 0 ? t('common:notifications.bellUnread', { count: unread }) : t('common:notifications.bell')
				}
				aria-haspopup="dialog"
				aria-expanded={open}
				aria-controls={open ? popupId : undefined}
				onClick={(event) => {
					setAnchor(event.currentTarget);
					setLoaded(true);
				}}
				sx={{ color: 'ink' }}
			>
				<Badge badgeContent={unread} max={99} color="primary" overlap="circular">
					<NotificationsNoneIcon />
				</Badge>
			</IconButton>
			{loaded && (
				<NotificationsPopup id={popupId} anchorEl={anchor} onClose={() => setAnchor(null)} hasUnread={unread > 0} />
			)}
		</>
	);
};
