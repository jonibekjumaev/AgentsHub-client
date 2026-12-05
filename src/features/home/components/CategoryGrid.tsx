import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { ArrowForwardRounded as ArrowForwardRoundedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { AgentsListQuery, agentsHref, parseAgentFilters } from '@/features/agents';
import type { AgentCategory } from '@/gql/enums';
import { CATEGORY_AGENT_NAMES, HOME_CATEGORIES, categoryAgentsVariables } from '../lib/home';
import { CategoryIcon, Reveal, SectionTitle, categoryTint, focusRingSx, frameSx } from './kit';

/** One category: icon, name, one line on what it does, and the names of its top agents (real ones). */
const CategoryTile = ({ category, index }: { category: AgentCategory; index: number }) => {
	const { t } = useTranslation(['home', 'common']);
	// Filled at build time (pages/index getStaticProps), so this reads the cache.
	const { data } = useQuery(AgentsListQuery, { variables: categoryAgentsVariables(category) });
	const names = (data?.getProducts.list ?? []).slice(0, CATEGORY_AGENT_NAMES).map((agent) => agent.productTitle);
	const [tint, ink] = categoryTint(category);

	return (
		// Tiles of one row rise in one after another, each row when it is reached.
		<Reveal component="li" delay={(index % 4) * 0.1} sx={{ display: 'flex', minWidth: 0 }}>
			<Box
				component={NextLink}
				href={agentsHref({ ...parseAgentFilters({}), categories: [category] })}
				sx={{
					position: 'relative',
					flex: 1,
					minWidth: 0,
					display: 'flex',
					flexDirection: 'column',
					gap: 2.5,
					p: 4.5,
					bgcolor: 'surface',
					border: 1,
					borderColor: 'border',
					borderRadius: '18px',
					color: 'ink',
					textDecoration: 'none',
					transition: 'transform 160ms ease, border-color 160ms ease, background-color 160ms ease',
					'&:hover, &:focus-visible': {
						borderColor: alpha(ink, 0.4),
						bgcolor: alpha(tint, 0.45),
						transform: 'translateY(-2px)',
					},
					'&:hover .category-go, &:focus-visible .category-go': { opacity: 1, transform: 'none' },
					'@media (prefers-reduced-motion: reduce)': {
						transition: 'none',
						'&:hover, &:focus-visible': { transform: 'none' },
					},
					...focusRingSx,
				}}
			>
				<Box
					aria-hidden="true"
					sx={{
						width: 44,
						height: 44,
						display: 'grid',
						placeItems: 'center',
						borderRadius: '12px',
						bgcolor: tint,
						color: ink,
					}}
				>
					<CategoryIcon category={category} size={22} />
				</Box>
				<ArrowForwardRoundedIcon
					className="category-go"
					aria-hidden="true"
					sx={{
						position: 'absolute',
						right: 16,
						top: 18,
						fontSize: 19,
						color: ink,
						opacity: 0,
						transform: 'translateX(-4px)',
						transition: 'opacity 150ms, transform 150ms',
					}}
				/>
				<Box component="span" sx={{ mt: 1, fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>
					{t(`common:enums.AgentCategory.${category}`)}
				</Box>
				<Typography component="span" sx={{ fontSize: 14, lineHeight: 1.5, color: 'bodySoft' }}>
					{t(`home:categories.items.${category}`)}
				</Typography>
				<Typography
					component="span"
					sx={{
						mt: 'auto',
						pt: 2,
						fontSize: 12.5,
						color: 'muted',
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
					}}
				>
					{names.length ? names.join(' · ') : t('home:categories.postBrief')}
				</Typography>
			</Box>
		</Reveal>
	);
};

/**
 * "Start with the job, not the tool": the eight categories at a glance, four per row on a wide screen. No
 * slider and no preview scenes (the hero's example row already shows what agents do).
 */
export const CategoryGrid = () => {
	const { t } = useTranslation('home');
	return (
		<Box
			component="section"
			aria-labelledby="home-categories"
			sx={{ ...frameSx, pb: { xs: 14, md: 18 }, display: 'flex', flexDirection: 'column', gap: 7 }}
		>
			<Reveal sx={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
				<SectionTitle id="home-categories" sx={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
					{t('home:categories.title')}
				</SectionTitle>
				<Typography sx={{ fontSize: 16, lineHeight: 1.55, color: 'bodySoft' }}>{t('home:categories.text')}</Typography>
			</Reveal>
			<Box
				component="ul"
				aria-label={t('home:categories.listLabel')}
				sx={{
					m: 0,
					p: 0,
					listStyle: 'none',
					display: 'grid',
					gap: 4,
					gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
					'@media (max-width: 1100px)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
					'@media (max-width: 820px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
					'@media (max-width: 520px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
				}}
			>
				{HOME_CATEGORIES.map((category, index) => (
					<CategoryTile key={category} category={category} index={index} />
				))}
			</Box>
		</Box>
	);
};
