import { useState } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import {
	ArrowForwardRounded as ArrowForwardRoundedIcon,
	ChatBubbleOutlineRounded as ChatBubbleOutlineRoundedIcon,
	PlayArrowRounded as PlayArrowRoundedIcon,
	UpdateRounded as UpdateRoundedIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import type { CatalogAgentFragment } from '@/gql/graphql';
import { mediaUrl } from '@/shared/lib/media';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { categoryTint } from '@/shared/ui/CategoryIcon';
import { enterSx, focusRingSx } from '@/shared/ui/catalog';
import { catalog, fonts, radiusPx } from '@/theme/tokens';
import { agentHref } from '../AgentCard';
import { CardLikeButton } from './CardLikeButton';

/** Re-exported for the catalog's callers; the animation lives with the shared catalog parts. */
export { enterSx };

/** The title link covers the whole row (one link per row); the like button sits above it. */
const stretchedLinkSx = {
	color: 'inherit',
	textDecoration: 'none',
	transition: 'color 150ms',
	'&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 'inherit' },
	'&:focus-visible': { outline: 'none' },
	'&:focus-visible::after': focusRingSx,
} as const;

/** "$49 / mo", "$1,000", "Custom" or "Free" (green), large. */
const Price = ({ agent }: { agent: CatalogAgentFragment }) => {
	const { t } = useTranslation('common');
	const format = useFormat();
	const { productPricing: pricing, productPrice: price, productCurrency: currency } = agent;
	const sx = {
		fontFamily: fonts.display,
		fontSize: 24,
		fontWeight: 800,
		letterSpacing: '-0.02em',
		lineHeight: 1.1,
		whiteSpace: 'nowrap',
	} as const;
	if (pricing === 'FREE') {
		return (
			<Box component="span" sx={{ ...sx, color: 'success.main' }}>
				{t('common:price.free')}
			</Box>
		);
	}
	if (pricing === 'CUSTOM' || price == null) {
		return (
			<Box component="span" sx={{ ...sx, color: 'ink' }}>
				{t('common:price.custom')}
			</Box>
		);
	}
	return (
		<Box component="span" sx={{ ...sx, color: 'ink' }}>
			{format.price(price, currency)}
			{pricing === 'SUBSCRIPTION' && (
				<Box
					component="span"
					sx={{ fontFamily: 'inherit', fontSize: 13, fontWeight: 500, letterSpacing: 0, color: 'muted' }}
				>
					{' '}
					{t('common:price.perMonth')}
				</Box>
			)}
		</Box>
	);
};

const metaSx = { display: 'inline-flex', alignItems: 'center', gap: 1.25, fontSize: 13, color: 'muted' } as const;

/** Creator, last update and (when there are any) comments. */
const Meta = ({ agent }: { agent: CatalogAgentFragment }) => {
	const { t } = useTranslation(['agents', 'common']);
	const format = useFormat();
	const creator = agent.memberData;
	return (
		<Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 4, rowGap: 1.5 }}>
			{creator ? (
				<Box component="span" sx={metaSx}>
					{/* The nick next to it names the creator. */}
					<Box aria-hidden="true" sx={{ display: 'flex' }}>
						<Avatar memberId={creator._id} name={creator.memberNick} image={creator.memberImage} size={22} />
					</Box>
					{t('common:agentCard.by', { nick: creator.memberNick })}
				</Box>
			) : (
				<Box component="span" sx={metaSx}>
					{t('common:deletedMember')}
				</Box>
			)}
			<Box component="span" sx={metaSx}>
				<UpdateRoundedIcon aria-hidden="true" sx={{ fontSize: 16 }} />
				{t('agents:catalog.row.updated', { when: format.relative(agent.updatedAt) })}
			</Box>
			{agent.productComments > 0 && (
				<Box component="span" sx={metaSx}>
					<ChatBubbleOutlineRoundedIcon aria-hidden="true" sx={{ fontSize: 15 }} />
					{t('agents:catalog.row.comments', { count: agent.productComments })}
				</Box>
			)}
		</Box>
	);
};

/** The category pill, inline (no cover) or as a dark overlay on a cover photo. */
const CategoryPill = ({ agent, overlay }: { agent: CatalogAgentFragment; overlay?: boolean }) => {
	const { t } = useTranslation('common');
	const [tint, ink] = categoryTint(agent.productCategory);
	return (
		<Box
			component="span"
			sx={{
				px: 2.5,
				py: 0.75,
				borderRadius: radiusPx.pill,
				fontSize: 12,
				fontWeight: 700,
				whiteSpace: 'nowrap',
				...(overlay ? { bgcolor: catalog.cardOverlay, color: 'white' } : { bgcolor: tint, color: ink }),
			}}
		>
			{t(`common:enums.AgentCategory.${agent.productCategory}`)}
		</Box>
	);
};

const DemoBadge = () => {
	const { t } = useTranslation('agents');
	return (
		<Box
			component="span"
			sx={{
				display: 'inline-flex',
				alignItems: 'center',
				gap: 0.5,
				pl: 1.25,
				pr: 2.25,
				py: 0.5,
				borderRadius: '8px',
				bgcolor: 'successSoft',
				color: 'success.main',
				fontSize: 12,
				fontWeight: 700,
			}}
		>
			<PlayArrowRoundedIcon aria-hidden="true" sx={{ fontSize: 16 }} />
			{t('agents:catalog.row.demo')}
		</Box>
	);
};

/**
 * The card's header: always the same reserved spot, same height, right above the title and description. The
 * creator's real cover photo (D-74, optional) fills it when there is one and it actually loads, with the
 * category as a dark overlay pill; otherwise it's plain white with the agent's own name — a stand-in cover,
 * not a painted placeholder. A stale or broken path (the file was removed, or never really uploaded) falls
 * back to that same name-as-cover look instead of an empty gray box, via `onError`.
 */
const CardCover = ({ agent, broken, onBroken }: { agent: CatalogAgentFragment; broken: boolean; onBroken: () => void }) => {
	const cover = broken ? null : mediaUrl(agent.productImages[0]);
	if (!cover) {
		return (
			<Box
				aria-hidden="true"
				sx={{
					flex: 'none',
					height: catalog.cardCoverHeight,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					textAlign: 'center',
					px: 5,
					bgcolor: 'surface',
					borderBottom: 1,
					borderColor: 'border',
				}}
			>
				<Box
					sx={{
						fontFamily: fonts.display,
						fontSize: 23,
						lineHeight: 1.3,
						fontWeight: 700,
						letterSpacing: '-0.015em',
						color: 'ink',
						display: '-webkit-box',
						WebkitLineClamp: 3,
						WebkitBoxOrient: 'vertical',
						overflow: 'hidden',
						overflowWrap: 'anywhere',
					}}
				>
					{agent.productTitle}
				</Box>
			</Box>
		);
	}
	return (
		<Box sx={{ position: 'relative', flex: 'none', height: catalog.cardCoverHeight }}>
			<Image
				src={cover}
				alt=""
				fill
				sizes="(min-width: 1200px) 33vw, (min-width: 900px) 50vw, 100vw"
				style={{ objectFit: 'cover' }}
				onError={onBroken}
			/>
			<Box sx={{ position: 'absolute', top: 14, left: 14 }}>
				<CategoryPill agent={agent} overlay />
			</Box>
		</Box>
	);
};

type CardProps = { agent: CatalogAgentFragment; index: number; likesReady: boolean };

/**
 * One agent per card (D-74 replaces the old one-per-row layout): a real cover photo on top when the creator
 * uploaded one (CardCover), title, category, "Live demo", two lines of description, every tag, then creator,
 * last update and comments. The footer: like, price with its model in words, and a "View details" cue (the
 * title link covers the whole card).
 */
export const CatalogCard = ({ agent, index, likesReady }: CardProps) => {
	const { t } = useTranslation(['agents', 'common']);
	const tags = agent.productTags ?? [];
	const [broken, setBroken] = useState(false);
	const hasCover = agent.productImages.length > 0 && !broken;

	return (
		<Box
			component="article"
			sx={{
				position: 'relative',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				overflow: 'hidden',
				borderRadius: '18px',
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				transition: 'border-color 200ms, transform 200ms, box-shadow 200ms',
				'&:hover': { borderColor: 'accentBorder', transform: 'translateY(-2px)' },
				'&:hover .agent-title': { color: 'primary.main' },
				animation: enterSx(index).animation,
				'@media (prefers-reduced-motion: reduce)': {
					animation: 'none',
					transition: 'none',
					'&:hover': { transform: 'none' },
				},
			}}
		>
			<CardCover agent={agent} broken={broken} onBroken={() => setBroken(true)} />

			<Box sx={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 2, px: 5, py: 4.5 }}>
				{!hasCover && (
					<Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
						<CategoryPill agent={agent} />
						{agent.productDemoUrl && <DemoBadge />}
					</Box>
				)}
				<Typography
					variant="h2"
					sx={{
						fontFamily: fonts.display,
						fontSize: 19,
						lineHeight: 1.25,
						fontWeight: 700,
						letterSpacing: '-0.015em',
						overflowWrap: 'anywhere',
					}}
				>
					<Box component={NextLink} href={agentHref(agent._id)} className="agent-title" sx={stretchedLinkSx}>
						{agent.productTitle}
					</Box>
				</Typography>
				{hasCover && agent.productDemoUrl && (
					<Box sx={{ display: 'flex' }}>
						<DemoBadge />
					</Box>
				)}
				<Typography
					sx={{
						fontSize: 14,
						lineHeight: 1.55,
						color: 'bodySoft',
						display: '-webkit-box',
						WebkitLineClamp: 2,
						WebkitBoxOrient: 'vertical',
						overflow: 'hidden',
						overflowWrap: 'anywhere',
					}}
				>
					{agent.productDesc}
				</Typography>
				{tags.length > 0 && (
					<Box
						component="ul"
						aria-label={t('common:agentCard.tags')}
						sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 1.5 }}
					>
						{tags.map((tag) => (
							<Box
								component="li"
								key={tag}
								sx={{
									px: 2.25,
									py: 0.5,
									borderRadius: '8px',
									bgcolor: 'neutralSoft',
									color: 'body',
									fontSize: 12,
									fontWeight: 600,
								}}
							>
								{tag}
							</Box>
						))}
					</Box>
				)}
				<Meta agent={agent} />

				<Box
					sx={{
						mt: 'auto',
						pt: 3.5,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						gap: 2.5,
						borderTop: 1,
						borderColor: 'borderSoft',
					}}
				>
					<CardLikeButton agent={agent} ready={likesReady} variant="outlined" />
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
						<Price agent={agent} />
						<Box component="span" sx={{ fontSize: 12.5, color: 'muted' }}>
							{t(`agents:catalog.row.pricing.${agent.productPricing}`)}
						</Box>
					</Box>
				</Box>
				<Box
					component="span"
					aria-hidden="true"
					sx={{
						display: 'inline-flex',
						alignItems: 'center',
						gap: 1,
						fontSize: 13,
						fontWeight: 700,
						color: 'primary.main',
					}}
				>
					{t('agents:catalog.row.details')}
					<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
				</Box>
			</Box>
		</Box>
	);
};
