import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, Divider, Popover, Skeleton, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import { MyNotificationsQuery } from '../graphql/notifications';
import { NOTIFICATIONS_PATH, NOTIFICATIONS_PREVIEW_SIZE } from '../lib/notifications';
import { useMarkRead } from '../lib/useMarkRead';
import { NotificationItem } from './NotificationItem';

type NotificationsPopupProps = {
	id: string;
	anchorEl: HTMLElement | null;
	onClose: () => void;
	hasUnread: boolean;
};

/** The bell's popup (D-50): the latest few, "Mark all as read", and a link to the page. Loaded on the first open. */
export const NotificationsPopup = ({ id, anchorEl, onClose, hasUnread }: NotificationsPopupProps) => {
	const { t } = useTranslation('common');
	const open = Boolean(anchorEl);
	const query = useQuery(MyNotificationsQuery, {
		variables: { input: { page: 1, limit: NOTIFICATIONS_PREVIEW_SIZE } },
		fetchPolicy: 'cache-and-network',
		skip: !open,
	});
	const { open: openOne, readAll, markingAll } = useMarkRead();
	const list = query.data?.getMyNotifications.list ?? [];
	const headingId = `${id}-title`;

	return (
		<Popover
			id={id}
			open={open}
			anchorEl={anchorEl}
			onClose={onClose}
			anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			transformOrigin={{ vertical: 'top', horizontal: 'right' }}
			slotProps={{
				paper: {
					role: 'dialog',
					'aria-labelledby': headingId,
					sx: { width: { xs: 'calc(100vw - 32px)', sm: 380 }, maxHeight: 520, mt: 2, display: 'flex', flexDirection: 'column' },
				},
			}}
		>
			<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 4, py: 3 }}>
				<Typography id={headingId} component="h2" sx={{ fontWeight: 800, fontSize: 16 }}>
					{t('common:notifications.title')}
				</Typography>
				{hasUnread && (
					<Button variant="text" size="small" onClick={readAll} disabled={markingAll}>
						{t('common:notifications.markAll')}
					</Button>
				)}
			</Box>
			<Divider />
			<Box sx={{ overflowY: 'auto', p: 2, flex: 1 }}>
				{query.loading && !query.data ? (
					<Skeleton variant="rounded" height={160} aria-label={t('common:status.loading')} />
				) : query.error && !query.data ? (
					<Typography role="alert" sx={{ p: 4, fontSize: 14, color: 'bodySoft' }}>
						{t('common:notifications.error')}
					</Typography>
				) : list.length === 0 ? (
					<Typography sx={{ p: 6, textAlign: 'center', fontSize: 14, color: 'bodySoft' }}>
						{t('common:notifications.empty')}
					</Typography>
				) : (
					<Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1 }}>
						{list.map((notification) => (
							<NotificationItem
								key={notification._id}
								notification={notification}
								onOpen={(item) => {
									openOne(item);
									onClose();
								}}
							/>
						))}
					</Box>
				)}
			</Box>
			<Divider />
			<Box sx={{ p: 2, textAlign: 'center' }}>
				<Button component={NextLink} href={NOTIFICATIONS_PATH} variant="text" onClick={onClose}>
					{t('common:notifications.seeAll')}
				</Button>
			</Box>
		</Popover>
	);
};
