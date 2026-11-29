import { useRef } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, IconButton, Typography } from '@mui/material';
import {
	ChevronLeftRounded as ChevronLeftRoundedIcon,
	ChevronRightRounded as ChevronRightRoundedIcon,
	NorthEastRounded as NorthEastRoundedIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { AgentsListQuery, agentsHref, parseAgentFilters } from '@/features/agents';
import type { AgentCategory } from '@/gql/enums';
import { colors, hero, home, radiusPx } from '@/theme/tokens';
import { CATEGORY_AGENT_NAMES, HOME_CATEGORIES, categoryAgentsVariables } from '../lib/home';
import { CategoryPreview } from './CategoryPreview';
import { CategoryIcon, SectionTitle, categoryTint, displaySx, focusRingSx, frameSx } from './kit';

/** Card width + gap: one click of the arrows moves one card. */
export const CATEGORY_CARD_WIDTH = 290;
export const CATEGORY_SCROLL_STEP = CATEGORY_CARD_WIDTH + 16;

/** The dark hover state of a card (the design's highlighted card). */
const CARD_DARK = '#1E1B4B';

/**
 * Colours of a card and its preview scene as CSS variables: the hover state swaps the set, and every part
 * (scene included) reads the variables, so one rule moves the whole card from light to dark.
 */
const lightVars = {
	'--cc-bg': colors.white,
	'--cc-text': colors.ink,
	'--cc-body': colors.bodySoft,
	'--cc-line': colors.borderSoft,
	'--cc-preview': '#F6F6FD',
	'--cc-dot': 'rgba(67, 56, 202, 0.12)',
	'--cc-el': colors.white,
	'--cc-el-line': 'rgba(16, 24, 40, 0.08)',
	'--cc-bar': '#E4E7EC',
	'--cc-fill': colors.accent,
	'--cc-avatar': colors.accentSoft,
	'--cc-avatar-ink': colors.accent,
	'--cc-muted': colors.bodySoft,
	'--cc-pill': '#F2F4F7',
} as const;

const darkVars = {
	'--cc-bg': CARD_DARK,
	'--cc-text': colors.white,
	'--cc-body': 'rgba(255, 255, 255, 0.72)',
	'--cc-line': 'rgba(255, 255, 255, 0.12)',
	'--cc-preview': 'rgba(255, 255, 255, 0.06)',
	'--cc-dot': 'rgba(255, 255, 255, 0.07)',
	'--cc-el': 'rgba(255, 255, 255, 0.07)',
	'--cc-el-line': 'rgba(255, 255, 255, 0.12)',
	'--cc-bar': 'rgba(255, 255, 255, 0.18)',
	'--cc-fill': '#818CF8',
	'--cc-avatar': 'rgba(255, 255, 255, 0.14)',
	'--cc-avatar-ink': colors.white,
	'--cc-muted': 'rgba(255, 255, 255, 0.6)',
	'--cc-pill': 'rgba(255, 255, 255, 0.1)',
} as const;

const CategoryCard = ({ category }: { category: AgentCategory }) => {
	const { t } = useTranslation(['home', 'common']);
	// Filled at build time (pages/index getStaticProps), so this reads the cache.
	const { data } = useQuery(AgentsListQuery, { variables: categoryAgentsVariables(category) });
	const list = data?.getProducts.list ?? [];
	const names = list.slice(0, CATEGORY_AGENT_NAMES).map((agent) => agent.productTitle);
	const total = data?.getProducts.metaCounter?.[0]?.total ?? list.length;
	const [tint, ink] = categoryTint(category);

	return (
		<Box component="li" sx={{ flex: `0 0 ${CATEGORY_CARD_WIDTH}px`, scrollSnapAlign: 'start', display: 'flex' }}>
			<Box
				component={NextLink}
				href={agentsHref({ ...parseAgentFilters({}), categories: [category] })}
				sx={{
					...lightVars,
					flex: 1,
					boxSizing: 'border-box',
					display: 'flex',
					flexDirection: 'column',
					p: 2,
					border: '1px solid var(--cc-line)',
					borderRadius: '20px',
					bgcolor: 'var(--cc-bg)',
					color: 'var(--cc-text)',
					textDecoration: 'none',
					boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)',
					transition:
						'transform 250ms ease, box-shadow 250ms ease, background-color 250ms ease, border-color 250ms ease',
					'&:hover, &:focus-visible': {
						...darkVars,
						transform: 'translateY(-6px)',
						boxShadow: '0 24px 48px -16px rgba(67, 56, 202, 0.45)',
					},
					'&:hover .category-go, &:focus-visible .category-go': { transform: 'translate(2px, -2px)' },
					'@media (prefers-reduced-motion: reduce)': { '&:hover, &:focus-visible': { transform: 'none' } },
					...focusRingSx,
				}}
			>
				<CategoryPreview category={category} />
				<Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', px: 2.5, pt: 4, pb: 2 }}>
					<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
						<Box
							aria-hidden="true"
							sx={{
								width: 32,
								height: 32,
								display: 'grid',
								placeItems: 'center',
								borderRadius: '9px',
								bgcolor: tint,
								color: ink,
							}}
						>
							<CategoryIcon category={category} size={18} />
						</Box>
						<Box
							component="span"
							sx={{
								display: 'inline-flex',
								alignItems: 'center',
								gap: 1.25,
								px: 2,
								py: 0.75,
								borderRadius: radiusPx.pill,
								bgcolor: 'var(--cc-pill)',
								color: 'var(--cc-text)',
								fontSize: 12,
								fontWeight: 600,
								transition: 'background-color 250ms ease, color 250ms ease',
							}}
						>
							<Box
								component="span"
								sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: total ? hero.liveDot : 'var(--cc-bar)' }}
							/>
							{total ? t('home:categories.agentCount', { count: total }) : t('home:categories.noAgents')}
						</Box>
					</Box>
					<Box component="span" sx={{ ...displaySx, mt: 3.5, fontSize: 21, lineHeight: 1.15 }}>
						{t(`common:enums.AgentCategory.${category}`)}
					</Box>
					<Typography
						component="span"
						sx={{ mt: 1.5, fontSize: 14, lineHeight: 1.5, color: 'var(--cc-body)', transition: 'color 250ms ease' }}
					>
						{t(`home:categories.items.${category}`)}
					</Typography>
					<Box
						sx={{
							mt: 'auto',
							pt: 3.5,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							gap: 3,
							borderTop: '1px solid var(--cc-line)',
							transition: 'border-color 250ms ease',
						}}
					>
						<Typography
							component="span"
							sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.45, color: 'var(--cc-text)', minWidth: 0 }}
						>
							{names.length ? names.join(' · ') : t('home:categories.postBrief')}
						</Typography>
						<Box
							aria-hidden="true"
							sx={{
								width: 38,
								height: 38,
								flexShrink: 0,
								display: 'grid',
								placeItems: 'center',
								borderRadius: '10px',
								border: '1px solid var(--cc-line)',
								bgcolor: colors.white,
								color: colors.accent,
							}}
						>
							<NorthEastRoundedIcon className="category-go" sx={{ fontSize: 17, transition: 'transform 200ms ease' }} />
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

const arrowSx = { width: 48, height: 48, border: 1, ...focusRingSx } as const;

/**
 * "Start with the job, not the tool": a swipeable row of the eight categories. Native horizontal
 * scrolling with scroll-snap (touch and trackpad work as is); the arrows scroll one card.
 */
export const CategorySlider = () => {
	const { t } = useTranslation('home');
	const track = useRef<HTMLUListElement>(null);
	const scroll = (direction: 1 | -1) =>
		track.current?.scrollBy({ left: direction * CATEGORY_SCROLL_STEP, behavior: 'smooth' });

	return (
		<Box
			component="section"
			aria-labelledby="home-categories"
			sx={{ bgcolor: 'surface', borderTop: 1, borderBottom: 1, borderColor: 'borderSoft', overflow: 'hidden' }}
		>
			<Box sx={{ ...frameSx, py: { xs: 14, md: 22 }, display: 'flex', flexDirection: 'column', gap: 8 }}>
				<Box
					sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 5 }}
				>
					<Box sx={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 3 }}>
						<SectionTitle id="home-categories">{t('home:categories.title')}</SectionTitle>
						<Typography sx={{ fontSize: 17, lineHeight: 1.55, color: 'bodySoft' }}>
							{t('home:categories.text')}
						</Typography>
					</Box>
					<Box sx={{ display: 'flex', gap: 2.5 }}>
						<IconButton
							aria-label={t('home:categories.previous')}
							onClick={() => scroll(-1)}
							sx={{
								...arrowSx,
								borderColor: 'inputBorder',
								bgcolor: 'surface',
								color: 'ink',
								'&:hover': { bgcolor: 'ground' },
							}}
						>
							<ChevronLeftRoundedIcon />
						</IconButton>
						<IconButton
							aria-label={t('home:categories.next')}
							onClick={() => scroll(1)}
							sx={{
								...arrowSx,
								borderColor: home.footer,
								bgcolor: home.footer,
								color: colors.white,
								'&:hover': { bgcolor: 'ink' },
							}}
						>
							<ChevronRightRoundedIcon />
						</IconButton>
					</Box>
				</Box>
				<Box
					ref={track}
					component="ul"
					aria-label={t('home:categories.listLabel')}
					sx={{
						// room for the hovered card: it lifts 6px and casts a shadow, and the scrolling track clips overflow
						m: '-8px -2px -24px',
						p: '12px 2px 36px',
						listStyle: 'none',
						display: 'flex',
						gap: 4,
						overflowX: 'auto',
						scrollSnapType: 'x mandatory',
						scrollBehavior: 'smooth',
						scrollbarWidth: 'none',
						'&::-webkit-scrollbar': { display: 'none' },
						'@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
					}}
				>
					{HOME_CATEGORIES.map((category) => (
						<CategoryCard key={category} category={category} />
					))}
				</Box>
			</Box>
		</Box>
	);
};
