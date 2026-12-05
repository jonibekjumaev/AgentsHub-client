import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { PlayArrowRounded as PlayArrowRoundedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import type { AgentCardFragment } from '@/gql/graphql';
import { Avatar } from '@/shared/ui/Avatar';
import { CategoryIcon, categoryTint } from '@/shared/ui/CategoryIcon';
import { PriceTag } from '@/shared/ui/PriceTag';
import { medalColors } from '@/shared/ui/medal';
import { visuallyHidden } from '@/shared/ui/visuallyHidden';
import { fonts, home } from '@/theme/tokens';

export const agentHref = (agentId: string) => `/agents/${agentId}`;

/** Tags shown on a card, one fewer next to "Demo" (one row of chips at four columns); the rest become "+n". */
export const CARD_TAGS_SHOWN = 2;

/** 4 columns → 3 under 1200px → 2 under 900px → 1 under 560px. For a ul/ol of AgentCards. */
export const agentGridSx = {
	m: 0,
	p: 0,
	listStyle: 'none',
	display: 'grid',
	gap: 5,
	gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
	'@media (max-width: 1200px)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
	'@media (max-width: 900px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
	'@media (max-width: 560px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
	'& > li': { minWidth: 0, display: 'flex' },
} as const;

type AgentCardProps = {
	agent: AgentCardFragment;
	/** Heading level of the title, to fit the page outline. */
	headingLevel?: 'h2' | 'h3';
	/** Position in a ranked list (home "Top"): a medal badge in the top right corner. */
	rank?: number;
};

const RankBadge = ({ position }: { position: number }) => {
	const { t } = useTranslation('common');
	const [bg, fg] = medalColors(position);
	return (
		<Box
			component="span"
			sx={{
				flex: 'none',
				px: 2.25,
				py: 0.75,
				borderRadius: '9px',
				bgcolor: bg,
				color: fg,
				fontFamily: fonts.display,
				fontSize: 13,
				fontWeight: 800,
				lineHeight: 1.2,
			}}
		>
			<span aria-hidden="true">#{position}</span>
			<Box component="span" sx={visuallyHidden}>
				{t('common:agentCard.position', { position })}
			</Box>
		</Box>
	);
};

/** The first `shown` tags, then "+n". Nothing when the agent has no tags. */
const Tags = ({ tags, shown }: { tags: readonly string[]; shown: number }) => {
	const { t } = useTranslation('common');
	if (tags.length === 0) return null;
	const rest = tags.length - shown;
	const chipSx = {
		px: 2.25,
		py: 0.5,
		borderRadius: '8px',
		bgcolor: 'neutralSoft',
		color: 'body',
		fontSize: 12,
		fontWeight: 600,
		lineHeight: 1.5,
	} as const;
	return (
		<Box
			component="ul"
			aria-label={t('common:agentCard.tags')}
			sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 1.5 }}
		>
			{tags.slice(0, shown).map((tag) => (
				<Box
					component="li"
					key={tag}
					sx={{ ...chipSx, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
				>
					{tag}
				</Box>
			))}
			{rest > 0 && (
				<Box component="li" sx={chipSx}>
					<span aria-hidden="true">+{rest}</span>
					<Box component="span" sx={visuallyHidden}>
						{t('common:agentCard.moreTags', { count: rest })}
					</Box>
				</Box>
			)}
		</Box>
	);
};

/**
 * Text-first agent card for the home showcase, saved agents and creator profiles (/agents lists the richer
 * CatalogRow). No cover: creators rarely upload one, and a picture says less about an agent than what it
 * does. Top: category tile and name, and the rank on a ranked list. Then title, two lines of description, "Demo" (when there is a demo link) and tags.
 * Bottom: creator and price. The title link stretches over the whole card, so the card is one tab stop and
 * one click target.
 */
export const AgentCard = ({ agent, headingLevel = 'h2', rank }: AgentCardProps) => {
	const { t } = useTranslation('common');
	const [tint, ink] = categoryTint(agent.productCategory);
	const creator = agent.memberData;

	return (
		<Box
			component="article"
			sx={{
				position: 'relative',
				width: '100%',
				height: '100%',
				boxSizing: 'border-box',
				display: 'flex',
				flexDirection: 'column',
				gap: 3,
				p: 5,
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				borderRadius: home.radius.card,
				boxShadow: home.cardShadow,
				transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
				'&:hover': { transform: 'translateY(-3px)', borderColor: 'accentBorder', boxShadow: home.topShadow },
				'&:hover .agent-title': { color: 'primary.main' },
				'&:has(a:focus-visible)': { outline: `3px solid ${home.focusRing}`, outlineOffset: '3px' },
				'@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
			}}
		>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, minHeight: 40 }}>
				<Box
					aria-hidden="true"
					sx={{
						flex: 'none',
						width: 40,
						height: 40,
						display: 'grid',
						placeItems: 'center',
						borderRadius: '11px',
						bgcolor: tint,
						color: ink,
					}}
				>
					<CategoryIcon category={agent.productCategory} size={21} />
				</Box>
				<Typography
					component="span"
					sx={{
						flex: 1,
						minWidth: 0,
						fontSize: 13,
						fontWeight: 700,
						color: ink,
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						whiteSpace: 'nowrap',
					}}
				>
					{t(`common:enums.AgentCategory.${agent.productCategory}`)}
				</Typography>
				{rank !== undefined && <RankBadge position={rank} />}
			</Box>

			<Typography
				variant="h3"
				component={headingLevel}
				sx={{ fontSize: 19, lineHeight: 1.25, fontWeight: 700, letterSpacing: '-0.015em', overflowWrap: 'anywhere' }}
			>
				<Box
					component={NextLink}
					href={agentHref(agent._id)}
					className="agent-title"
					sx={{
						color: 'ink',
						textDecoration: 'none',
						transition: 'color 150ms',
						'&::after': { content: '""', position: 'absolute', inset: 0, zIndex: 1, borderRadius: 'inherit' },
						'&:focus-visible': { outline: 'none' },
					}}
				>
					{agent.productTitle}
				</Box>
			</Typography>

			<Typography
				sx={{
					minHeight: '3em',
					fontSize: 14,
					lineHeight: 1.5,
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

			{(agent.productDemoUrl || (agent.productTags?.length ?? 0) > 0) && (
				<Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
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
								lineHeight: 1.5,
							}}
						>
							<PlayArrowRoundedIcon aria-hidden="true" sx={{ fontSize: 16 }} />
							{t('common:agentCard.demo')}
						</Box>
					)}
					<Tags tags={agent.productTags ?? []} shown={agent.productDemoUrl ? CARD_TAGS_SHOWN - 1 : CARD_TAGS_SHOWN} />
				</Box>
			)}

			<Box
				sx={{
					mt: 'auto',
					pt: 3.5,
					display: 'flex',
					alignItems: 'center',
					gap: 2,
					borderTop: 1,
					borderColor: 'borderSoft',
				}}
			>
				{creator ? (
					<>
						{/* The nick next to it names the creator. */}
						<Box aria-hidden="true" sx={{ display: 'flex', flex: 'none' }}>
							<Avatar memberId={creator._id} name={creator.memberNick} image={creator.memberImage} size={24} />
						</Box>
						<Typography
							component="span"
							sx={{
								flex: 1,
								minWidth: 0,
								fontSize: 13,
								color: 'muted',
								overflow: 'hidden',
								textOverflow: 'ellipsis',
								whiteSpace: 'nowrap',
							}}
						>
							{t('common:agentCard.by', { nick: creator.memberNick })}
						</Typography>
					</>
				) : (
					<Typography component="span" sx={{ flex: 1, minWidth: 0, fontSize: 13, color: 'muted' }}>
						{t('common:deletedMember')}
					</Typography>
				)}
				<Box sx={{ flex: 'none' }}>
					<PriceTag pricing={agent.productPricing} price={agent.productPrice} />
				</Box>
			</Box>
		</Box>
	);
};
