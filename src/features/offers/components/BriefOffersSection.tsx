import { useState } from 'react';
import NextLink from 'next/link';
import { useMutation, useQuery } from '@apollo/client';
import { Box, Button, Link, Skeleton, Stack, Tab, Tabs, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import { OwnerChatButton } from '@/features/chat';
import { OfferCloseReason, OfferStatus } from '@/gql/enums';
import type { BriefOffersQuery as BriefOffersData, OfferStatus as OfferStatusType } from '@/gql/graphql';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Pagination } from '@/shared/ui/Pagination';
import { pageCardSx } from '@/shared/ui/page';
import { useToast } from '@/shared/ui/toast';
import { briefFeed, fonts, radiusPx } from '@/theme/tokens';
import { AcceptOfferMutation, BriefOffersQuery, DeclineOfferMutation, OFFER_REFETCH } from '../graphql/offers';
import { offerErrorKey } from '../lib/offerForm';
import { daysLeft } from '../lib/offerState';
import { OfferTerms } from './CreatorOfferCard';
import { OfferStatusPill } from './OfferStatusPill';

export const BRIEF_OFFERS_PAGE_SIZE = 10;
/** The anchor the dashboard links to (/briefs/[id]#offers). */
export const BRIEF_OFFERS_ANCHOR = 'offers';

type Offer = BriefOffersData['getBriefOffers']['list'][number];
type Filter = 'all' | OfferStatusType;
const FILTERS: Filter[] = ['all', OfferStatus.Pending, OfferStatus.Accepted, OfferStatus.Declined];

const OfferItem = ({ offer, onAccept, onDecline }: { offer: Offer; onAccept: () => void; onDecline: () => void }) => {
	const { t } = useTranslation(['offers', 'common']);
	const format = useFormat();
	const creator = offer.creatorData;
	const name = creator ? creator.memberFullName || creator.memberNick : t('common:deletedMember');
	const pending = offer.offerStatus === OfferStatus.Pending;
	const left = pending ? daysLeft(offer.expiresAt) : null;

	return (
		<Box
			component="article"
			aria-label={t('offers:owner.itemLabel', { name })}
			sx={{ py: 5, display: 'flex', flexDirection: 'column', gap: 3 }}
		>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
				<Avatar memberId={creator?._id ?? 'deleted'} name={name} image={creator?.memberImage} size={40} />
				<Box sx={{ minWidth: 0, flex: '1 1 160px' }}>
					{creator ? (
						<Link
							component={NextLink}
							href={`/members/${creator._id}`}
							sx={{ color: 'ink', fontWeight: 800, overflowWrap: 'anywhere' }}
						>
							@{creator.memberNick}
						</Link>
					) : (
						<Typography sx={{ color: 'muted', fontWeight: 800 }}>{name}</Typography>
					)}
					<Typography variant="meta">
						<time dateTime={offer.sentAt} suppressHydrationWarning>
							{t('offers:owner.sent', { date: format.date(offer.sentAt) })}
						</time>
						{left !== null && <> · {t('offers:owner.expiresIn', { count: left })}</>}
					</Typography>
				</Box>
				{offer.invited && (
					<Box
						component="span"
						sx={{
							px: 2.5,
							py: 0.75,
							borderRadius: radiusPx.pill,
							bgcolor: 'accentSoft',
							color: 'primary.main',
							fontSize: 12,
							fontWeight: 700,
						}}
					>
						{t('offers:owner.invited')}
					</Box>
				)}
				<OfferStatusPill
					status={offer.offerStatus}
					briefClosed={offer.offerCloseReason === OfferCloseReason.BriefClosed}
				/>
			</Box>
			<OfferTerms offer={offer} />
			{creator && (
				<Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
					{pending && <Button onClick={onAccept}>{t('offers:owner.accept')}</Button>}
					{pending && (
						<Button variant="outlined" color="error" onClick={onDecline}>
							{t('offers:owner.decline')}
						</Button>
					)}
					<OwnerChatButton offerId={offer._id} offerStatus={offer.offerStatus} />
				</Stack>
			)}
		</Box>
	);
};

/**
 * The brief owner's view of the offers on their brief (§3.6a): filter by status, accept or decline the PENDING ones.
 * Several offers may be accepted (D-48); accepting doesn't close the brief.
 */
export const BriefOffersSection = ({ briefId }: { briefId: string }) => {
	const { t } = useTranslation(['offers', 'common', 'errors']);
	const toast = useToast();
	const [filter, setFilter] = useState<Filter>('all');
	const [page, setPage] = useState(1);
	const [confirm, setConfirm] = useState<{ offer: Offer; action: 'accept' | 'decline' } | null>(null);

	const variables = {
		input: {
			page,
			limit: BRIEF_OFFERS_PAGE_SIZE,
			search: { briefId, ...(filter !== 'all' && { offerStatus: filter }) },
		},
	};
	const { data, previousData, loading, error, refetch } = useQuery(BriefOffersQuery, { variables });
	const [accept, accepting] = useMutation(AcceptOfferMutation, { refetchQueries: OFFER_REFETCH });
	const [decline, declining] = useMutation(DeclineOfferMutation, { refetchQueries: OFFER_REFETCH });

	const shown = data ?? previousData;
	const offers = shown?.getBriefOffers.list ?? [];
	const total = shown?.getBriefOffers.metaCounter?.[0]?.total ?? 0;

	const onConfirm = async () => {
		if (!confirm) return;
		const run = confirm.action === 'accept' ? accept : decline;
		try {
			await run({ variables: { offerId: confirm.offer._id } });
			toast.success(t(`offers:owner.done.${confirm.action}`));
		} catch (err) {
			toast.error(t(offerErrorKey(getErrorMessages(err)) ?? toErrorKey(err)));
		} finally {
			setConfirm(null);
		}
	};

	const name = confirm?.offer.creatorData?.memberNick ?? '';

	return (
		<Box
			component="section"
			id={BRIEF_OFFERS_ANCHOR}
			aria-labelledby="brief-offers-title"
			sx={{ ...pageCardSx, gap: 2, scrollMarginTop: 96 }}
		>
			<Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 3, flexWrap: 'wrap' }}>
				<Typography
					id="brief-offers-title"
					variant="h2"
					sx={{ fontFamily: fonts.display, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}
				>
					{t('offers:owner.title')}
				</Typography>
				<Typography sx={{ fontSize: 13, color: 'muted' }}>{t('offers:owner.hint')}</Typography>
			</Box>
			<Tabs
				value={filter}
				onChange={(_event, value: Filter) => {
					setFilter(value);
					setPage(1);
				}}
				aria-label={t('offers:owner.filterLabel')}
				variant="scrollable"
				sx={{ borderBottom: `1px solid ${briefFeed.rowDivider}` }}
			>
				{FILTERS.map((value) => (
					<Tab key={value} value={value} label={t(value === 'all' ? 'offers:filters.all' : `offers:status.${value}`)} />
				))}
			</Tabs>

			{loading && !shown ? (
				<Box role="status" aria-busy="true" aria-label={t('common:status.loading')}>
					<Skeleton variant="rounded" height={120} sx={{ mt: 4 }} aria-hidden="true" />
				</Box>
			) : error && !shown ? (
				<ErrorState error={error} title={t('offers:owner.errorTitle')} onRetry={() => void refetch()} />
			) : offers.length === 0 ? (
				<Typography sx={{ py: 6, color: 'bodySoft', textAlign: 'center' }}>
					{t(filter === 'all' ? 'offers:owner.empty' : 'offers:owner.emptyFiltered')}
				</Typography>
			) : (
				<Box sx={{ '& > article + article': { borderTop: `1px solid ${briefFeed.rowDivider}` } }}>
					{offers.map((offer) => (
						<OfferItem
							key={offer._id}
							offer={offer}
							onAccept={() => setConfirm({ offer, action: 'accept' })}
							onDecline={() => setConfirm({ offer, action: 'decline' })}
						/>
					))}
				</Box>
			)}
			{total > BRIEF_OFFERS_PAGE_SIZE && (
				<Pagination page={page} count={Math.ceil(total / BRIEF_OFFERS_PAGE_SIZE)} onChange={setPage} />
			)}

			<ConfirmDialog
				open={confirm !== null}
				title={t(`offers:owner.confirm.${confirm?.action ?? 'accept'}.title`, { nick: name })}
				text={t(`offers:owner.confirm.${confirm?.action ?? 'accept'}.text`)}
				confirmLabel={t(`offers:owner.${confirm?.action ?? 'accept'}`)}
				destructive={confirm?.action === 'decline'}
				loading={accepting.loading || declining.loading}
				onConfirm={() => void onConfirm()}
				onCancel={() => setConfirm(null)}
			/>
		</Box>
	);
};
