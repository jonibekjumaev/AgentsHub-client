import { useState } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Link, Stack, Tab, Tabs, Typography } from '@mui/material';
import { LocalOfferOutlined as LocalOfferOutlinedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { OfferCloseReason, OfferStatus } from '@/gql/enums';
import type { OfferStatus as OfferStatusType } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { PageSkeleton } from '@/shared/ui/Skeletons';
import { DashboardHeader, pageCardSx } from '@/shared/ui/page';
import { briefFeed, fonts } from '@/theme/tokens';
import { MyOffersQuery } from '../graphql/offers';
import { daysLeft } from '../lib/offerState';
import { BRIEFS_PATH, briefPath } from '../lib/paths';
import { OfferStatusPill } from './OfferStatusPill';

export const MY_OFFERS_PAGE_SIZE = 10;

type Filter = 'all' | OfferStatusType;
const FILTERS: Filter[] = [
	'all',
	OfferStatus.Pending,
	OfferStatus.Accepted,
	OfferStatus.Declined,
	OfferStatus.Withdrawn,
	OfferStatus.Expired,
];

/**
 * /dashboard/offers for a creator (§3.6a): every offer they sent, latest first, with the brief it answers. Managing
 * one (edit, withdraw, send again) happens on the brief page, where the brief is in view.
 */
export const MyOffers = () => {
	const { t } = useTranslation(['offers', 'common']);
	const format = useFormat();
	const [filter, setFilter] = useState<Filter>('all');
	const [page, setPage] = useState(1);
	const query = useQuery(MyOffersQuery, {
		variables: {
			input: { page, limit: MY_OFFERS_PAGE_SIZE, ...(filter !== 'all' && { search: { offerStatus: filter } }) },
		},
		fetchPolicy: 'cache-and-network',
	});
	const result = query.data?.getMyOffers ?? query.previousData?.getMyOffers;
	const offers = result?.list ?? [];
	const total = result?.metaCounter?.[0]?.total ?? 0;

	const body = () => {
		if (query.loading && !result) return <PageSkeleton variant="rows" count={3} />;
		if (query.error && !result) {
			return (
				<ErrorState error={query.error} title={t('offers:mine.errorTitle')} onRetry={() => void query.refetch()} />
			);
		}
		if (offers.length === 0) {
			return (
				<EmptyState
					icon={<LocalOfferOutlinedIcon />}
					title={t(filter === 'all' ? 'offers:mine.emptyTitle' : 'offers:mine.emptyFilteredTitle')}
					text={t('offers:mine.emptyText')}
					action={{ label: t('offers:mine.browse'), href: BRIEFS_PATH }}
				/>
			);
		}
		return (
			<>
				<Box
					component="ul"
					aria-label={t('offers:mine.title')}
					sx={{
						...pageCardSx,
						py: 0,
						gap: 0,
						listStyle: 'none',
						m: 0,
						'& > li + li': { borderTop: `1px solid ${briefFeed.rowDivider}` },
					}}
				>
					{offers.map((offer) => {
						const left = offer.offerStatus === OfferStatus.Pending ? daysLeft(offer.expiresAt) : null;
						return (
							<Box
								component="li"
								key={offer._id}
								sx={{ py: 5, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}
							>
								<Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
									<Link
										component={NextLink}
										href={briefPath(offer.briefId)}
										sx={{ color: 'ink', fontWeight: 800, fontSize: 16, overflowWrap: 'anywhere' }}
									>
										{offer.briefData?.briefTitle}
									</Link>
									<Typography variant="meta">
										{offer.briefData?.memberData
											? t('offers:mine.by', { nick: offer.briefData.memberData.memberNick })
											: t('common:deletedMember')}{' '}
										·{' '}
										<time dateTime={offer.sentAt} suppressHydrationWarning>
											{t('offers:owner.sent', { date: format.date(offer.sentAt) })}
										</time>
										{left !== null && <> · {t('offers:owner.expiresIn', { count: left })}</>}
									</Typography>
								</Box>
								<Box sx={{ textAlign: { sm: 'right' } }}>
									<Typography sx={{ fontFamily: fonts.display, fontSize: 20, fontWeight: 800, color: 'ink' }}>
										{format.price(offer.offerPrice, offer.offerCurrency)}
									</Typography>
									<Typography variant="meta">{t('offers:terms.days', { count: offer.offerDeliveryDays })}</Typography>
								</Box>
								<OfferStatusPill
									status={offer.offerStatus}
									briefClosed={offer.offerCloseReason === OfferCloseReason.BriefClosed}
								/>
							</Box>
						);
					})}
				</Box>
				<Pagination page={page} count={Math.ceil(total / MY_OFFERS_PAGE_SIZE)} onChange={setPage} />
			</>
		);
	};

	return (
		<Stack spacing={6}>
			<DashboardHeader title={t('offers:mine.title')} subtitle={t('offers:mine.subtitle')} />
			<Tabs
				value={filter}
				onChange={(_event, value: Filter) => {
					setFilter(value);
					setPage(1);
				}}
				aria-label={t('offers:owner.filterLabel')}
				variant="scrollable"
			>
				{FILTERS.map((value) => (
					<Tab key={value} value={value} label={t(value === 'all' ? 'offers:filters.all' : `offers:status.${value}`)} />
				))}
			</Tabs>
			{body()}
		</Stack>
	);
};
