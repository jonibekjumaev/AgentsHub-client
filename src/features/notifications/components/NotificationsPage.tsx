import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { Box, Button, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { NotificationsNone as NotificationsNoneIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { PageSkeleton } from '@/shared/ui/Skeletons';
import { DashboardHeader, pageCardSx } from '@/shared/ui/page';
import { MyNotificationsQuery, NotificationUnreadCountQuery } from '../graphql/notifications';
import { NOTIFICATIONS_PAGE_SIZE } from '../lib/notifications';
import { useMarkRead } from '../lib/useMarkRead';
import { NotificationItem } from './NotificationItem';

type Filter = 'all' | 'unread';

/** /dashboard/notifications (D-50): every notification, latest first, or the unread ones; "Mark all as read". */
export const NotificationsPage = () => {
	const { t } = useTranslation('common');
	const [filter, setFilter] = useState<Filter>('all');
	const [page, setPage] = useState(1);
	const query = useQuery(MyNotificationsQuery, {
		variables: { input: { page, limit: NOTIFICATIONS_PAGE_SIZE, ...(filter === 'unread' && { unreadOnly: true }) } },
		fetchPolicy: 'cache-and-network',
	});
	const { data: countData } = useQuery(NotificationUnreadCountQuery, { fetchPolicy: 'cache-first' });
	const { open, readAll, markingAll } = useMarkRead();
	const unread = countData?.getNotificationUnreadCount ?? 0;

	const result = query.data?.getMyNotifications;
	const list = result?.list ?? [];
	const total = result?.metaCounter?.[0]?.total ?? 0;

	const content = () => {
		if (query.loading && !result) return <PageSkeleton variant="rows" count={4} />;
		if (query.error && !result) {
			return <ErrorState error={query.error} title={t('common:notifications.error')} onRetry={() => void query.refetch()} />;
		}
		if (list.length === 0) {
			return (
				<EmptyState
					icon={<NotificationsNoneIcon />}
					title={t(filter === 'unread' ? 'common:notifications.emptyUnread' : 'common:notifications.empty')}
					text={t('common:notifications.emptyText')}
				/>
			);
		}
		return (
			<Box sx={{ ...pageCardSx, p: 2, gap: 2 }}>
				<Box component="ul" aria-label={t('common:notifications.title')} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1 }}>
					{list.map((notification) => (
						<NotificationItem key={notification._id} notification={notification} onOpen={open} />
					))}
				</Box>
				<Pagination page={page} count={Math.ceil(total / NOTIFICATIONS_PAGE_SIZE)} onChange={setPage} />
			</Box>
		);
	};

	return (
		<Stack spacing={6}>
			<DashboardHeader
				title={t('common:notifications.title')}
				subtitle={t('common:notifications.subtitle')}
				action={
					unread > 0 && (
						<Button variant="outlined" onClick={readAll} disabled={markingAll}>
							{t('common:notifications.markAll')}
						</Button>
					)
				}
			/>
			<ToggleButtonGroup
				exclusive
				size="small"
				value={filter}
				onChange={(_, value: Filter | null) => {
					if (!value) return;
					setFilter(value);
					setPage(1);
				}}
				aria-label={t('common:notifications.filter')}
				sx={{ alignSelf: 'flex-start', bgcolor: 'surface' }}
			>
				<ToggleButton value="all">{t('common:notifications.all')}</ToggleButton>
				<ToggleButton value="unread">{t('common:notifications.unread', { count: unread })}</ToggleButton>
			</ToggleButtonGroup>
			{content()}
		</Stack>
	);
};
