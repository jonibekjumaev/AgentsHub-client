import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import {
	ArrowForwardRounded as ArrowForwardRoundedIcon,
	ChatBubbleOutlineRounded as ChatBubbleOutlineRoundedIcon,
	PlayArrowRounded as PlayArrowRoundedIcon,
	UpdateRounded as UpdateRoundedIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import type { CatalogAgentFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { CategoryIcon, categoryTint } from '@/shared/ui/CategoryIcon';
import { enterSx, focusRingSx } from '@/shared/ui/catalog';
import { fonts, radiusPx } from '@/theme/tokens';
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

type RowProps = { agent: CatalogAgentFragment; index: number; likesReady: boolean };

/**
 * One agent per row: an agent is read before it is bought, so the row carries what a card cannot. Left: the
 * category tile. Middle: title, category, "Live demo", up to three lines of description, every tag, then
 * creator, last update and comments. Right: like, price with its model in words, and a "View details" cue
 * (the title link covers the whole row). Under 720px the right column moves below the text.
 */
export const CatalogRow = ({ agent, index, likesReady }: RowProps) => {
	const { t } = useTranslation(['agents', 'common']);
	const [tint, ink] = categoryTint(agent.productCategory);
	const tags = agent.productTags ?? [];

	return (
		<Box
			component="article"
			sx={{
				position: 'relative',
				display: 'grid',
				gridTemplateColumns: '52px minmax(0, 1fr) 200px',
				columnGap: 5,
				rowGap: 4,
				px: { xs: 4.5, sm: 6 },
				py: { xs: 4.5, sm: 5.5 },
				borderRadius: '18px',
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				transition: 'border-color 200ms, transform 200ms, box-shadow 200ms',
				'&:hover': { borderColor: 'accentBorder', transform: 'translateY(-2px)' },
				'&:hover .agent-title': { color: 'primary.main' },
				'@media (max-width: 720px)': { gridTemplateColumns: '44px minmax(0, 1fr)' },
				animation: enterSx(index).animation,
				'@media (prefers-reduced-motion: reduce)': {
					animation: 'none',
					transition: 'none',
					'&:hover': { transform: 'none' },
				},
			}}
		>
			<Box
				aria-hidden="true"
				sx={{
					width: { xs: 44, sm: 52 },
					height: { xs: 44, sm: 52 },
					display: 'grid',
					placeItems: 'center',
					borderRadius: '15px',
					bgcolor: tint,
					color: ink,
				}}
			>
				<CategoryIcon category={agent.productCategory} size={24} />
			</Box>

			<Box sx={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
				<Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 2.5, rowGap: 1.5 }}>
					<Typography
						variant="h2"
						sx={{
							fontFamily: fonts.display,
							fontSize: 21,
							lineHeight: 1.2,
							fontWeight: 700,
							letterSpacing: '-0.015em',
							overflowWrap: 'anywhere',
						}}
					>
						<Box component={NextLink} href={agentHref(agent._id)} className="agent-title" sx={stretchedLinkSx}>
							{agent.productTitle}
						</Box>
					</Typography>
					<Box
						component="span"
						sx={{
							px: 2.5,
							py: 0.75,
							borderRadius: radiusPx.pill,
							bgcolor: tint,
							color: ink,
							fontSize: 12,
							fontWeight: 700,
							whiteSpace: 'nowrap',
						}}
					>
						{t(`common:enums.AgentCategory.${agent.productCategory}`)}
					</Box>
					{agent.productDemoUrl && (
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
					)}
				</Box>
				<Typography
					sx={{
						fontSize: 15,
						lineHeight: 1.6,
						color: 'bodySoft',
						display: '-webkit-box',
						WebkitLineClamp: 3,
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
						sx={{ m: 0, mt: 1, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 1.5 }}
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
				<Box sx={{ mt: 1.5 }}>
					<Meta agent={agent} />
				</Box>
			</Box>

			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'flex-end',
					justifyContent: 'space-between',
					gap: 3,
					pl: 5,
					borderLeft: 1,
					borderColor: 'borderSoft',
					'@media (max-width: 720px)': {
						gridColumn: '1 / -1',
						flexDirection: 'row',
						alignItems: 'center',
						pl: 0,
						pt: 4,
						borderLeft: 0,
						borderTop: 1,
						borderColor: 'borderSoft',
					},
				}}
			>
				<CardLikeButton agent={agent} ready={likesReady} variant="outlined" />
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-end',
						gap: 0.5,
						'@media (max-width: 720px)': { mr: 'auto', order: -1, alignItems: 'flex-start' },
					}}
				>
					<Price agent={agent} />
					<Box component="span" sx={{ fontSize: 12.5, color: 'muted' }}>
						{t(`agents:catalog.row.pricing.${agent.productPricing}`)}
					</Box>
				</Box>
				<Box
					component="span"
					aria-hidden="true"
					sx={{
						display: 'inline-flex',
						alignItems: 'center',
						gap: 1,
						fontSize: 14,
						fontWeight: 700,
						color: 'primary.main',
						'@media (max-width: 720px)': { display: 'none' },
					}}
				>
					{t('agents:catalog.row.details')}
					<ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
				</Box>
			</Box>
		</Box>
	);
};
