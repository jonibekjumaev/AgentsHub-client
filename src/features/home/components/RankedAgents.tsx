import { useState } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { useQuery } from '@apollo/client';
import { Box, Button, ButtonBase, Skeleton, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
	ArrowForwardRounded as ArrowForwardRoundedIcon,
	AutoAwesomeOutlined as AutoAwesomeOutlinedIcon,
	FavoriteBorder as FavoriteBorderIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { agentHref, agentsHref, parseAgentFilters } from '@/features/agents';
import type { HomeAgentFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { mediaUrl } from '@/shared/lib/media';
import { ErrorState } from '@/shared/ui/ErrorState';
import { PriceTag } from '@/shared/ui/PriceTag';
import { colors, home, rankMedals } from '@/theme/tokens';
import { HomeAgentsQuery } from '../graphql/home';
import { useInView } from '../hooks/useInView';
import { HOME_AGENT_TABS, homeAgentsVariables, showsAgentStats, type HomeAgentTab } from '../lib/home';
import {
	CategoryIcon,
	SectionTitle,
	categoryTint,
	displaySx,
	focusRingSx,
	frameSx,
	grid3Sx,
	outlineButtonSx,
	revealSx,
} from './kit';

/** Columns of the grid on a wide screen: a short list gets one invitation card to fill its last row. */
const GRID_COLUMNS = 3;

/** Rank badge colors: the shared gold, silver and bronze of /creators (RankBadge) for #1–3, light grey for the rest. */
export const medalColors = (position: number): readonly [string, string] => {
	const medal = position >= 1 && position <= 3 ? rankMedals[position as 1 | 2 | 3] : null;
	return medal ? [medal.bg, medal.text] : home.medalOther;
};

/**
 * The top of a card. With an image: the image. Without one: the category's tint with a faint dot grid, a big
 * watermark icon and the icon on a white tile, so the card never shows an empty white block.
 */
const Cover = ({ agent, position }: { agent: HomeAgentFragment; position: number | null }) => {
	const { t } = useTranslation(['home', 'common']);
	const [tint, ink] = categoryTint(agent.productCategory);
	const src = mediaUrl(agent.productImages[0]);
	const [medalBg, medalFg] = medalColors(position ?? 0);

	return (
		<Box
			sx={{
				position: 'relative',
				height: 128,
				overflow: 'hidden',
				bgcolor: tint,
				...(!src && {
					'&::before': {
						content: '""',
						position: 'absolute',
						inset: 0,
						backgroundImage: `radial-gradient(${alpha(ink, 0.22)} 1px, transparent 1.5px)`,
						backgroundSize: '16px 16px',
					},
				}),
			}}
		>
			{src ? (
				<Image
					src={src}
					alt=""
					fill
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
					style={{ objectFit: 'cover' }}
				/>
			) : (
				<>
					<Box
						aria-hidden="true"
						sx={{ position: 'absolute', right: -18, bottom: -34, color: ink, opacity: 0.09, lineHeight: 0 }}
					>
						<CategoryIcon category={agent.productCategory} size={150} />
					</Box>
					<Box
						aria-hidden="true"
						sx={{
							position: 'absolute',
							left: 20,
							bottom: 18,
							width: 58,
							height: 58,
							display: 'grid',
							placeItems: 'center',
							borderRadius: '16px',
							bgcolor: 'surface',
							color: ink,
							boxShadow: '0 6px 16px rgba(15, 23, 42, 0.08)',
						}}
					>
						<CategoryIcon category={agent.productCategory} size={27} />
					</Box>
				</>
			)}
			<Box
				component="span"
				sx={{
					position: 'absolute',
					left: 16,
					top: 14,
					px: 2.5,
					py: 1,
					borderRadius: '999px',
					bgcolor: home.rankChip,
					fontSize: 12,
					fontWeight: 700,
					color: ink,
				}}
			>
				{t(`common:enums.AgentCategory.${agent.productCategory}`)}
			</Box>
			{position !== null && (
				// The position in this list, not the nightly score.
				<Box
					component="span"
					aria-label={t('home:agents.position', { position })}
					sx={{
						position: 'absolute',
						right: 14,
						top: 12,
						px: 2.25,
						py: 1,
						borderRadius: '10px',
						bgcolor: medalBg,
						color: medalFg,
						...displaySx,
						fontSize: 13,
						fontWeight: 800,
						lineHeight: 1.2,
					}}
				>
					#{position}
				</Box>
			)}
		</Box>
	);
};

type CardProps = { agent: HomeAgentFragment; index: number; showPosition: boolean; inView: boolean };

/**
 * One agent card. The whole card opens the agent (the title link stretches over it); the arrow is only a picture
 * of that. Under the threshold the card says "New" instead of showing small like and view counts.
 */
const RankedAgentCard = ({ agent, index, showPosition, inView }: CardProps) => {
	const { t } = useTranslation(['home', 'common']);
	const format = useFormat();

	return (
		<Box component="li" sx={{ display: 'flex', ...revealSx(inView, index) }}>
			<Box
				component="article"
				sx={{
					position: 'relative',
					flex: 1,
					display: 'flex',
					flexDirection: 'column',
					overflow: 'hidden',
					bgcolor: 'surface',
					border: 1,
					borderColor: 'border',
					borderRadius: home.radius.card,
					boxShadow: home.cardShadow,
					transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
					'&:hover': { transform: 'translateY(-3px)', borderColor: 'accentBorder', boxShadow: home.topShadow },
					'&:hover .agent-go': { bgcolor: 'primary.main', borderColor: 'primary.main', color: colors.white },
					'&:has(a:focus-visible)': { outline: `3px solid ${home.focusRing}`, outlineOffset: '3px' },
					'@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
				}}
			>
				<Cover agent={agent} position={showPosition ? index + 1 : null} />
				<Box sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', px: 5, pt: 4.5, pb: 4.5 }}>
					<Typography
						variant="h3"
						sx={{ fontSize: 21, lineHeight: 1.15, fontWeight: 700, letterSpacing: '-0.02em', overflowWrap: 'anywhere' }}
					>
						<Box
							component={NextLink}
							href={agentHref(agent._id)}
							sx={{
								color: 'inherit',
								textDecoration: 'none',
								'&::after': { content: '""', position: 'absolute', inset: 0, zIndex: 1 },
								'&:focus-visible': { outline: 'none' },
							}}
						>
							{agent.productTitle}
						</Box>
					</Typography>
					{agent.memberData && (
						<Typography component="span" sx={{ mt: 0.5, fontSize: 13, color: 'muted' }}>
							{t('home:agents.by', { nick: agent.memberData.memberNick })}
						</Typography>
					)}
					<Typography
						sx={{
							mt: 2.5,
							minHeight: '3em',
							fontSize: 14,
							lineHeight: 1.5,
							color: 'body',
							display: '-webkit-box',
							WebkitLineClamp: 2,
							WebkitBoxOrient: 'vertical',
							overflow: 'hidden',
							overflowWrap: 'anywhere',
						}}
					>
						{agent.productDesc}
					</Typography>
					<Box sx={{ mt: 'auto', pt: 4 }}>
						<Box
							sx={{ pt: 3.5, display: 'flex', alignItems: 'center', gap: 2.5, borderTop: 1, borderColor: 'borderSoft' }}
						>
							<Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, flexWrap: 'wrap', minWidth: 0 }}>
								<PriceTag pricing={agent.productPricing} price={agent.productPrice} />
								{showsAgentStats(agent) ? (
									<Box
										component="span"
										sx={{ display: 'flex', alignItems: 'center', gap: 1.5, fontSize: 12.5, color: 'muted' }}
									>
										<FavoriteBorderIcon aria-hidden="true" sx={{ fontSize: 14, color: home.heart }} />
										{t('home:agents.likes', {
											count: agent.productLikes,
											formatted: format.compact(agent.productLikes),
										})}{' '}
										·{' '}
										{t('home:agents.views', {
											count: agent.productViews,
											formatted: format.compact(agent.productViews),
										})}
									</Box>
								) : (
									<Box
										component="span"
										sx={{
											display: 'inline-flex',
											alignItems: 'center',
											gap: 1.25,
											px: 2.5,
											py: 0.75,
											borderRadius: '999px',
											bgcolor: 'successSoft',
											color: 'success.main',
											fontSize: 12,
											fontWeight: 700,
										}}
									>
										<AutoAwesomeOutlinedIcon aria-hidden="true" sx={{ fontSize: 13 }} />
										{t('home:agents.new')}
									</Box>
								)}
							</Box>
							<Box
								className="agent-go"
								aria-hidden="true"
								sx={{
									ml: 'auto',
									flex: 'none',
									width: 36,
									height: 36,
									display: 'grid',
									placeItems: 'center',
									borderRadius: '10px',
									border: 1,
									borderColor: 'accentBorder',
									color: 'primary.main',
									transition: 'background-color 150ms, color 150ms, border-color 150ms',
								}}
							>
								<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

/** A short list ends with this card: an invitation to list an agent, in the empty grid spot. */
const SlotCard = ({ tab }: { tab: HomeAgentTab }) => {
	const { t } = useTranslation('home');
	return (
		<Box
			component="li"
			sx={{
				minHeight: 300,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 2,
				p: 7,
				textAlign: 'center',
				border: `1.5px dashed ${home.dashedBorder}`,
				borderRadius: home.radius.card,
				bgcolor: alpha(colors.accentSoft, 0.55),
			}}
		>
			<Typography variant="h3" sx={{ fontSize: 20, fontWeight: 700 }}>
				{t(tab === 'free' ? 'home:agents.slot.free' : 'home:agents.slot.any')}
			</Typography>
			<Typography sx={{ maxWidth: 260, fontSize: 14, color: 'bodySoft' }}>{t('home:agents.slot.text')}</Typography>
			<Button component={NextLink} href="/signup" sx={{ mt: 2, minHeight: 42, px: 5, ...focusRingSx }}>
				{t('home:sellAgent')}
			</Button>
		</Box>
	);
};

/**
 * "Top Agents", right under the hero: the real agents come before any explanation. Three lists (top, newest,
 * free), six cards each; positions only on the ranked list.
 */
export const RankedAgents = () => {
	const { t } = useTranslation('home');
	const format = useFormat();
	const [tab, setTab] = useState<HomeAgentTab>('top');
	// All three lists are in the build-time cache; switching only reads it.
	const { data, loading, error, refetch } = useQuery(HomeAgentsQuery, { variables: homeAgentsVariables(tab) });
	// The unfiltered list's total names the "all agents" button on every tab.
	const all = useQuery(HomeAgentsQuery, { variables: homeAgentsVariables('top') });
	const total = all.data?.getProducts.metaCounter?.[0]?.total ?? 0;
	const { ref, inView } = useInView<HTMLDivElement>();
	const agents = data?.getProducts.list ?? [];

	const body = () => {
		if (loading && !data) {
			return (
				<Box role="status" aria-busy="true" aria-label={t('home:agents.loading')} sx={grid3Sx}>
					{[0, 1, 2].map((index) => (
						<Skeleton key={index} variant="rounded" height={330} aria-hidden="true" />
					))}
				</Box>
			);
		}
		if (error && !data)
			return <ErrorState error={error} title={t('home:agents.errorTitle')} onRetry={() => void refetch()} />;
		if (agents.length === 0) {
			return (
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 3,
						px: 6,
						py: 16,
						textAlign: 'center',
						bgcolor: 'surface',
						border: `1.5px dashed ${home.dashedBorder}`,
						borderRadius: home.radius.panel,
					}}
				>
					<Typography variant="h3" sx={{ fontSize: 28, fontWeight: 700 }}>
						{t('home:agents.emptyTitle')}
					</Typography>
					<Typography sx={{ maxWidth: 440, fontSize: 16, color: 'bodySoft' }}>{t('home:agents.emptyText')}</Typography>
					<Button component={NextLink} href="/signup" sx={{ mt: 2, minHeight: 46, px: 5.5, ...focusRingSx }}>
						{t('home:sellAgent')}
					</Button>
				</Box>
			);
		}
		// A new key per tab replays the entrance for the new list.
		return (
			<Box key={tab} component="ol" aria-label={t(`home:agents.tabs.${tab}`)} sx={grid3Sx}>
				{agents.map((agent, index) => (
					<RankedAgentCard key={agent._id} agent={agent} index={index} showPosition={tab === 'top'} inView={inView} />
				))}
				{agents.length % GRID_COLUMNS !== 0 && <SlotCard tab={tab} />}
			</Box>
		);
	};

	return (
		<Box
			component="section"
			aria-labelledby="home-agents"
			sx={{
				...frameSx,
				pt: { xs: 14, md: 18 },
				pb: { xs: 14, md: 18 },
				display: 'flex',
				flexDirection: 'column',
				gap: 7,
			}}
		>
			<Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 5 }}>
				<Box sx={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
					<SectionTitle id="home-agents" sx={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
						{t('home:agents.title')}
					</SectionTitle>
					<Typography sx={{ fontSize: 16, lineHeight: 1.55, color: 'bodySoft' }}>{t('home:agents.text')}</Typography>
				</Box>
				<Box
					role="tablist"
					aria-label={t('home:agents.tabsLabel')}
					sx={{
						display: 'flex',
						gap: 1,
						p: 1,
						bgcolor: 'surface',
						border: 1,
						borderColor: 'border',
						borderRadius: '13px',
					}}
				>
					{HOME_AGENT_TABS.map((item) => {
						const selected = item === tab;
						return (
							<ButtonBase
								key={item}
								role="tab"
								id={`home-agents-tab-${item}`}
								aria-selected={selected}
								aria-controls="home-agents-panel"
								onClick={() => setTab(item)}
								sx={{
									minHeight: 38,
									px: 3.5,
									borderRadius: '9px',
									bgcolor: selected ? home.footer : 'transparent',
									color: selected ? colors.white : 'bodySoft',
									fontSize: 14,
									fontWeight: 700,
									transition: 'background-color 200ms, color 200ms',
									...focusRingSx,
								}}
							>
								{t(`home:agents.tabs.${item}`)}
							</ButtonBase>
						);
					})}
				</Box>
			</Box>
			<Box ref={ref} role="tabpanel" id="home-agents-panel" aria-labelledby={`home-agents-tab-${tab}`}>
				{body()}
			</Box>
			<Box sx={{ display: 'flex', justifyContent: 'center' }}>
				<Button
					component={NextLink}
					href={agentsHref({ ...parseAgentFilters({}), sort: 'rank' })}
					variant="outlined"
					endIcon={<ArrowForwardRoundedIcon aria-hidden="true" />}
					sx={{ ...outlineButtonSx, minHeight: 46, px: 5.5, fontSize: 15, ...focusRingSx }}
				>
					{total > 0
						? t('home:agents.allCount', { count: total, formatted: format.number(total) })
						: t('home:agents.all')}
				</Button>
			</Box>
		</Box>
	);
};
