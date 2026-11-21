import { useState } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, Link, Stack, Typography } from '@mui/material';
import { MailOutline as MailOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { BriefStatus } from '@/gql/enums';
import { useFormat } from '@/shared/lib/format';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { PageSkeleton } from '@/shared/ui/Skeletons';
import { DashboardHeader, pageCardSx } from '@/shared/ui/page';
import { briefFeed } from '@/theme/tokens';
import { MyInvitesQuery } from '../graphql/offers';
import { BRIEFS_PATH, briefPath } from '../lib/paths';

export const MY_INVITES_PAGE_SIZE = 10;

/**
 * /dashboard/invites for a creator (§3.6a): the briefs whose owners asked them for an offer, latest first. The offer
 * itself is sent on the brief page. A closed brief stays listed with its status; a deleted one drops out (D-30).
 */
export const MyInvites = () => {
	const { t } = useTranslation(['offers', 'common', 'briefs']);
	const format = useFormat();
	const [page, setPage] = useState(1);
	const query = useQuery(MyInvitesQuery, {
		variables: { input: { page, limit: MY_INVITES_PAGE_SIZE } },
		fetchPolicy: 'cache-and-network',
	});
	const result = query.data?.getMyInvites;
	const invites = result?.list ?? [];
	const total = result?.metaCounter?.[0]?.total ?? 0;

	const body = () => {
		if (query.loading && !result) return <PageSkeleton variant="rows" count={3} />;
		if (query.error && !result) {
			return (
				<ErrorState error={query.error} title={t('offers:invites.errorTitle')} onRetry={() => void query.refetch()} />
			);
		}
		if (invites.length === 0) {
			return (
				<EmptyState
					icon={<MailOutlineIcon />}
					title={t('offers:invites.emptyTitle')}
					text={t('offers:invites.emptyText')}
					action={{ label: t('offers:mine.browse'), href: BRIEFS_PATH }}
				/>
			);
		}
		return (
			<>
				<Box
					component="ul"
					aria-label={t('offers:invites.title')}
					sx={{
						...pageCardSx,
						py: 0,
						gap: 0,
						listStyle: 'none',
						m: 0,
						'& > li + li': { borderTop: `1px solid ${briefFeed.rowDivider}` },
					}}
				>
					{invites.map((invite) => {
						const brief = invite.briefData;
						if (!brief) return null;
						const open = brief.briefStatus === BriefStatus.Open;
						return (
							<Box
								component="li"
								key={invite._id}
								sx={{ py: 5, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}
							>
								<Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
									<Link
										component={NextLink}
										href={briefPath(brief._id)}
										sx={{ color: 'ink', fontWeight: 800, fontSize: 16, overflowWrap: 'anywhere' }}
									>
										{brief.briefTitle}
									</Link>
									<Typography variant="meta">
										{invite.userData
											? t('offers:mine.by', { nick: invite.userData.memberNick })
											: t('common:deletedMember')}{' '}
										·{' '}
										<time dateTime={invite.createdAt} suppressHydrationWarning>
											{t('offers:invites.on', { date: format.date(invite.createdAt) })}
										</time>{' '}
										· {t('offers:count', { count: brief.briefOffers })}
										{!open && <> · {t('briefs:list.tabs.closed')}</>}
									</Typography>
								</Box>
								{open && (
									<Button component={NextLink} href={briefPath(brief._id)} variant="outlined">
										{t('offers:invites.answer')}
									</Button>
								)}
							</Box>
						);
					})}
				</Box>
				<Pagination page={page} count={Math.ceil(total / MY_INVITES_PAGE_SIZE)} onChange={setPage} />
			</>
		);
	};

	return (
		<Stack spacing={6}>
			<DashboardHeader title={t('offers:invites.title')} subtitle={t('offers:invites.subtitle')} />
			{body()}
		</Stack>
	);
};
