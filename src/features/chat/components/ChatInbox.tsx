import { useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client';
import { Box, Stack, Typography } from '@mui/material';
import { ChatBubbleOutline as ChatBubbleOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { PageSkeleton } from '@/shared/ui/Skeletons';
import { DashboardHeader, pageCardSx } from '@/shared/ui/page';
import { MyConversationsQuery } from '../graphql/chat';
import { ConversationList } from './ConversationList';
import { ConversationThread } from './ConversationThread';

export const CONVERSATIONS_PAGE_SIZE = 20;

/** ?c= when it is a plausible ObjectId; anything else opens nothing. */
const selectedOf = (value: unknown): string | null =>
	typeof value === 'string' && /^[a-f\d]{24}$/i.test(value) ? value : null;

/**
 * /dashboard/messages (D-49): the inbox and the open conversation side by side (md+); on phones one at a time.
 * The list refreshes itself on every push (ChatEventsProvider refetches MyConversations).
 */
export const ChatInbox = () => {
	const { t } = useTranslation(['chat', 'common']);
	const { me } = useAuth();
	const { query: routerQuery } = useRouter();
	const selectedId = selectedOf(routerQuery.c);
	const [page, setPage] = useState(1);
	const query = useQuery(MyConversationsQuery, {
		variables: { input: { page, limit: CONVERSATIONS_PAGE_SIZE } },
		fetchPolicy: 'cache-and-network',
		skip: !me,
	});
	if (!me) return null;

	const result = query.data?.getMyConversations;
	const conversations = result?.list ?? [];
	const total = result?.metaCounter?.[0]?.total ?? 0;

	const list = () => {
		if (query.loading && !result) return <PageSkeleton variant="rows" count={3} />;
		if (query.error && !result) {
			return <ErrorState error={query.error} title={t('chat:inbox.errorTitle')} onRetry={() => void query.refetch()} />;
		}
		if (conversations.length === 0) {
			return (
				<EmptyState
					icon={<ChatBubbleOutlineIcon />}
					title={t('chat:inbox.emptyTitle')}
					text={t(me.memberType === 'CREATOR' ? 'chat:inbox.emptyTextCreator' : 'chat:inbox.emptyTextUser')}
				/>
			);
		}
		return (
			<Box sx={{ ...pageCardSx, p: 2, gap: 2 }}>
				<ConversationList conversations={conversations} meId={me._id} selectedId={selectedId} />
				<Pagination page={page} count={Math.ceil(total / CONVERSATIONS_PAGE_SIZE)} onChange={setPage} />
			</Box>
		);
	};

	return (
		<Stack spacing={6}>
			<DashboardHeader title={t('chat:inbox.title')} subtitle={t('chat:inbox.subtitle')} />
			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', md: 'minmax(260px, 340px) minmax(0, 1fr)' },
					gap: 4,
					alignItems: 'start',
				}}
			>
				<Box sx={{ display: { xs: selectedId ? 'none' : 'block', md: 'block' }, minWidth: 0 }}>{list()}</Box>
				<Box sx={{ display: { xs: selectedId ? 'block' : 'none', md: 'block' }, minWidth: 0 }}>
					{selectedId ? (
						<ConversationThread key={selectedId} conversationId={selectedId} meId={me._id} />
					) : (
						conversations.length > 0 && (
							<Box sx={{ ...pageCardSx, minHeight: 320, display: 'grid', placeItems: 'center' }}>
								<Typography sx={{ color: 'bodySoft' }}>{t('chat:inbox.pick')}</Typography>
							</Box>
						)
					)}
				</Box>
			</Box>
		</Stack>
	);
};
