import { useState } from 'react';
import NextLink from 'next/link';
import { useMutation } from '@apollo/client';
import { Box, Button, Link, Stack, Typography } from '@mui/material';
import { MailOutline as MailOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { CreatorChatLink } from '@/features/chat';
import { useAuth } from '@/auth';
import { OfferCloseReason, OfferStatus, type Currency } from '@/gql/enums';
import type { OfferFieldsFragment } from '@/gql/graphql';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { useFormat } from '@/shared/lib/format';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { pageCardSx } from '@/shared/ui/page';
import { useToast } from '@/shared/ui/toast';
import { fonts, radiusPx } from '@/theme/tokens';
import { OFFER_REFETCH, WithdrawOfferMutation } from '../graphql/offers';
import { offerErrorKey } from '../lib/offerForm';
import { creatorOfferAction, daysLeft } from '../lib/offerState';
import { OfferFormDialog } from './OfferFormDialog';
import { OfferStatusPill } from './OfferStatusPill';

type CreatorOfferCardProps = {
	briefId: string;
	briefTitle: string;
	/** D-65: a new offer starts in the brief's currency. */
	briefCurrency?: Currency;
	briefStatus: string;
	/** From BriefViewerQuery (signed-in); undefined while it loads. */
	meOffer: OfferFieldsFragment | null | undefined;
	meInvited: boolean | null | undefined;
	/** The viewer query has answered: until then nothing is offered, so no button acts on a guess. */
	ready: boolean;
};

/** The terms of an offer: price, days, the attached agent, and the message. */
export const OfferTerms = ({ offer }: { offer: OfferFieldsFragment }) => {
	const { t } = useTranslation('offers');
	const format = useFormat();
	return (
		<Stack spacing={2}>
			<Box sx={{ display: 'flex', alignItems: 'baseline', gap: 3, flexWrap: 'wrap' }}>
				<Typography
					sx={{ fontFamily: fonts.display, fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: 'ink' }}
				>
					{format.price(offer.offerPrice, offer.offerCurrency)}
				</Typography>
				<Typography sx={{ fontSize: 14, fontWeight: 600, color: 'body' }}>
					{t('offers:terms.days', { count: offer.offerDeliveryDays })}
				</Typography>
			</Box>
			{offer.productData && (
				<Typography sx={{ fontSize: 14, color: 'body' }}>
					{t('offers:terms.agent')}{' '}
					<Link component={NextLink} href={`/agents/${offer.productData._id}`} sx={{ fontWeight: 700 }}>
						{offer.productData.productTitle}
					</Link>
				</Typography>
			)}
			{/* Plain text from the creator (CLAUDE.md rule 7). */}
			<Typography sx={{ fontSize: 14, color: 'bodySoft', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
				{offer.offerMessage}
			</Typography>
		</Stack>
	);
};

/**
 * The brief aside for a signed-in CREATOR (§3.6a): send an offer, or see and manage theirs. What it offers follows
 * creatorOfferAction (the D-48 state machine); the API stays the judge and its business errors come back translated.
 */
export const CreatorOfferCard = ({
	briefId,
	briefTitle,
	briefCurrency,
	briefStatus,
	meOffer,
	meInvited,
	ready,
}: CreatorOfferCardProps) => {
	const { t } = useTranslation(['offers', 'common', 'errors']);
	const { status, me } = useAuth();
	const toast = useToast();
	const [dialog, setDialog] = useState<'send' | 'resend' | 'edit' | null>(null);
	const [confirmWithdraw, setConfirmWithdraw] = useState(false);
	const [withdraw, withdrawing] = useMutation(WithdrawOfferMutation, { refetchQueries: OFFER_REFETCH });

	if (status !== 'member' || me?.memberType !== 'CREATOR' || me.memberStatus !== 'ACTIVE') return null;

	const action = ready ? creatorOfferAction(meOffer, briefStatus) : 'none';
	const left = meOffer?.offerStatus === OfferStatus.Pending ? daysLeft(meOffer.expiresAt) : null;

	const onWithdraw = async () => {
		if (!meOffer) return;
		try {
			await withdraw({ variables: { offerId: meOffer._id } });
			toast.success(t('offers:creator.withdrawn'));
		} catch (error) {
			toast.error(t(offerErrorKey(getErrorMessages(error)) ?? toErrorKey(error)));
		} finally {
			setConfirmWithdraw(false);
		}
	};

	return (
		<Box component="section" aria-labelledby="my-offer-title" sx={{ ...pageCardSx, gap: 4 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
				<Typography id="my-offer-title" component="h2" sx={{ fontSize: 13, color: 'muted' }}>
					{t('offers:creator.title')}
				</Typography>
				{meOffer && (
					<OfferStatusPill
						status={meOffer.offerStatus}
						briefClosed={meOffer.offerCloseReason === OfferCloseReason.BriefClosed}
					/>
				)}
			</Box>

			{meInvited && (
				<Box
					sx={{
						display: 'flex',
						alignItems: 'center',
						gap: 2,
						px: 3,
						py: 2,
						borderRadius: radiusPx.md,
						bgcolor: 'accentSoft',
						color: 'primary.main',
						fontSize: 13,
						fontWeight: 700,
					}}
				>
					<MailOutlineIcon aria-hidden="true" sx={{ fontSize: 18 }} />
					{t('offers:creator.invited')}
				</Box>
			)}

			{meOffer ? (
				<OfferTerms offer={meOffer} />
			) : (
				<Typography sx={{ fontSize: 14, color: 'bodySoft' }}>
					{t(action === 'send' ? 'offers:creator.sendText' : 'offers:creator.closedText')}
				</Typography>
			)}

			{left !== null && (
				<Typography sx={{ fontSize: 13, fontWeight: 600, color: 'body' }}>
					{t('offers:creator.expiresIn', { count: left })}
				</Typography>
			)}

			{action === 'send' && (
				<Button fullWidth onClick={() => setDialog('send')} sx={{ height: 46 }}>
					{t('offers:creator.send')}
				</Button>
			)}
			{action === 'manage' && (
				<Stack direction="row" spacing={2}>
					<Button variant="outlined" fullWidth onClick={() => setDialog('edit')}>
						{t('offers:creator.edit')}
					</Button>
					<Button variant="outlined" color="error" fullWidth onClick={() => setConfirmWithdraw(true)}>
						{t('offers:creator.withdraw')}
					</Button>
				</Stack>
			)}
			{meOffer && <CreatorChatLink offerId={meOffer._id} fullWidth />}
			{action === 'resend' && (
				<Button fullWidth onClick={() => setDialog('resend')} sx={{ height: 46 }}>
					{t('offers:creator.resend')}
				</Button>
			)}

			<OfferFormDialog
				open={dialog !== null}
				onClose={() => setDialog(null)}
				briefId={briefId}
				briefTitle={briefTitle}
				defaultCurrency={briefCurrency}
				mode={dialog ?? 'send'}
				offer={dialog === 'send' ? null : meOffer}
			/>
			<ConfirmDialog
				open={confirmWithdraw}
				title={t('offers:creator.withdrawConfirm.title')}
				text={t('offers:creator.withdrawConfirm.text')}
				confirmLabel={t('offers:creator.withdraw')}
				loading={withdrawing.loading}
				onConfirm={() => void onWithdraw()}
				onCancel={() => setConfirmWithdraw(false)}
			/>
		</Box>
	);
};
