import { useTranslation } from 'next-i18next';
import { OfferStatus } from '@/gql/enums';
import type { OfferStatus as OfferStatusType } from '@/gql/graphql';
import { StatusPill } from '@/shared/ui/page';
import { briefFeed } from '@/theme/tokens';

const neutral = { bg: 'neutralSoft', text: 'body', dot: briefFeed.deadline.none.dot } as const;

const PILL_COLORS: Record<OfferStatusType, { bg: string; text: string; dot: string }> = {
	[OfferStatus.Pending]: { bg: 'accentSoft', text: 'primary.main', dot: 'primary.main' },
	[OfferStatus.Accepted]: briefFeed.openPill,
	[OfferStatus.Declined]: briefFeed.pastPill,
	[OfferStatus.Withdrawn]: neutral,
	[OfferStatus.Expired]: neutral,
};

/** "● Pending", "● Accepted"… An offer the brief closed reads "Brief closed", not "Declined" (D-48). */
export const OfferStatusPill = ({
	status,
	briefClosed = false,
}: {
	status: OfferStatusType;
	briefClosed?: boolean;
}) => {
	const { t } = useTranslation('offers');
	const label = briefClosed ? t('offers:status.BRIEF_CLOSED') : t(`offers:status.${status}`);
	return <StatusPill label={label} colors={briefClosed ? neutral : PILL_COLORS[status]} />;
};
