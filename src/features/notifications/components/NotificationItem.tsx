import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import type { NotificationFieldsFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { visuallyHidden } from '@/shared/ui/visuallyHidden';
import { radiusPx } from '@/theme/tokens';
import { isUnread, notificationHref, notificationTextKey } from '../lib/notifications';

type NotificationItemProps = {
	notification: NotificationFieldsFragment;
	/** Called when it is opened (clicked), before the navigation: marks it read. */
	onOpen: (notification: NotificationFieldsFragment) => void;
};

/**
 * One line of the bell's popup and of the page (§3.6c): who, what, the quoted comment, when. The author's name comes
 * first in every language; the rest is translated from notificationType. Title and description are plain text.
 */
export const NotificationItem = ({ notification, onOpen }: NotificationItemProps) => {
	const { t } = useTranslation('common');
	const format = useFormat();
	const author = notification.authorData;
	const name = author ? author.memberFullName || author.memberNick : t('common:deletedMember');
	const href = notificationHref(notification);
	const unread = isUnread(notification);

	const body = (
		<>
			<Avatar memberId={author?._id ?? 'deleted'} name={name} image={author?.memberImage} size={36} />
			<Box sx={{ minWidth: 0, flex: 1 }}>
				<Typography sx={{ fontSize: 14, color: 'ink', overflowWrap: 'anywhere' }}>
					<Box component="strong" sx={{ fontWeight: 700 }}>
						{name}
					</Box>{' '}
					{t(notificationTextKey(notification), { title: notification.notificationTitle })}
				</Typography>
				{notification.notificationDesc && (
					<Typography sx={{ fontSize: 13, color: 'bodySoft', mt: 0.5, overflowWrap: 'anywhere' }}>
						“{notification.notificationDesc}”
					</Typography>
				)}
				<Typography variant="meta" sx={{ mt: 0.5, fontSize: 12 }}>
					<time dateTime={notification.createdAt} suppressHydrationWarning>
						{format.relative(notification.createdAt)}
					</time>
				</Typography>
			</Box>
			{unread && (
				<>
					<Box component="span" sx={visuallyHidden}>
						{t('common:notifications.unreadMark')}
					</Box>
					<Box
						component="span"
						aria-hidden="true"
						sx={{ flex: 'none', width: 8, height: 8, mt: 1.5, borderRadius: '50%', bgcolor: 'primary.main' }}
					/>
				</>
			)}
		</>
	);

	const sx = {
		display: 'flex',
		gap: 3,
		alignItems: 'flex-start',
		p: 3,
		borderRadius: radiusPx.md,
		bgcolor: unread ? 'accentSoft' : 'transparent',
		color: 'ink',
		textDecoration: 'none',
	} as const;

	return (
		<li>
			{href ? (
				<Box
					component={NextLink}
					href={href}
					onClick={() => onOpen(notification)}
					sx={{ ...sx, '&:hover': { bgcolor: 'ground' } }}
				>
					{body}
				</Box>
			) : (
				<Box sx={sx}>{body}</Box>
			)}
		</li>
	);
};
