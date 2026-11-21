import { useState } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, Link, Stack, Typography } from '@mui/material';
import { LocalOfferOutlined as LocalOfferOutlinedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { BriefStatus } from '@/gql/enums';
import { useFormat } from '@/shared/lib/format';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { PageSkeleton } from '@/shared/ui/Skeletons';
import { DashboardHeader, pageCardSx } from '@/shared/ui/page';
import { briefFeed, fonts } from '@/theme/tokens';
import { OfferBriefsQuery } from '../graphql/offers';
import { NEW_BRIEF_PATH, briefOffersPath, briefPath } from '../lib/paths';

export const RECEIVED_OFFERS_PAGE_SIZE = 10;

/**
 * /dashboard/offers for a user: their briefs with how many offers each has, newest brief first. The offers themselves
 * are read and answered on the brief page (#offers), next to the brief they answer. The API has no "all offers on my
 * briefs" list (D-48 lists offers per brief), so this page counts and links.
 */
export const ReceivedOffers = () => {
	const { t } = useTranslation(['offers', 'briefs']);
	const format = useFormat();
	const [page, setPage] = useState(1);
	const query = useQuery(OfferBriefsQuery, {
		variables: { input: { page, limit: RECEIVED_OFFERS_PAGE_SIZE, search: {} } },
		fetchPolicy: 'cache-and-network',
	});
	const result = query.data?.getMyBriefs;
	const briefs = result?.list ?? [];
	const total = result?.metaCounter?.[0]?.total ?? 0;

	const body = () => {
		if (query.loading && !result) return <PageSkeleton variant="rows" count={3} />;
		if (query.error && !result) {
			return (
				<ErrorState error={query.error} title={t('offers:received.errorTitle')} onRetry={() => void query.refetch()} />
			);
		}
		if (briefs.length === 0) {
			return (
				<EmptyState
					icon={<LocalOfferOutlinedIcon />}
					title={t('offers:received.emptyTitle')}
					text={t('offers:received.emptyText')}
					action={{ label: t('offers:received.post'), href: NEW_BRIEF_PATH }}
				/>
			);
		}
		return (
			<>
				<Box
					component="ul"
					aria-label={t('offers:received.title')}
					sx={{
						...pageCardSx,
						py: 0,
						gap: 0,
						listStyle: 'none',
						m: 0,
						'& > li + li': { borderTop: `1px solid ${briefFeed.rowDivider}` },
					}}
				>
					{briefs.map((brief) => (
						<Box
							component="li"
							key={brief._id}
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
									<time dateTime={brief.createdAt} suppressHydrationWarning>
										{t('briefs:detail.posted', { date: format.date(brief.createdAt) })}
									</time>
									{brief.briefStatus === BriefStatus.Closed && <> · {t('briefs:list.tabs.closed')}</>}
								</Typography>
							</Box>
							<Typography
								sx={{
									fontFamily: fonts.display,
									fontSize: 18,
									fontWeight: 800,
									color: brief.briefOffers ? 'ink' : 'muted',
								}}
							>
								{t('offers:count', { count: brief.briefOffers })}
							</Typography>
							<Button component={NextLink} href={briefOffersPath(brief._id)} variant="outlined">
								{t('offers:received.view')}
							</Button>
						</Box>
					))}
				</Box>
				<Pagination page={page} count={Math.ceil(total / RECEIVED_OFFERS_PAGE_SIZE)} onChange={setPage} />
			</>
		);
	};

	return (
		<Stack spacing={6}>
			<DashboardHeader title={t('offers:received.title')} subtitle={t('offers:received.subtitle')} />
			{body()}
		</Stack>
	);
};
