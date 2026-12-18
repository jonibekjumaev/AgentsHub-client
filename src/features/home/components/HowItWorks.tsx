import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import { Box, Button, ButtonBase, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import { agentsHref, parseAgentFilters } from '@/features/agents';
import { POST_BRIEF_HREF } from '@/features/briefs';
import { colors, home } from '@/theme/tokens';
import { canPostBriefFrom, canSellFrom, sellHrefFor, useHomeAudience, type HomeAudience } from '../lib/audience';
import { Reveal, SectionTitle, displaySx, focusRingSx, frameSx, outlineButtonSx } from './kit';

export const HOW_SIDES = ['business', 'creator'] as const;
export type HowSide = typeof HOW_SIDES[number];
const STEPS = [1, 2, 3] as const;

/**
 * Where each side's two buttons go, for this visitor; null = not shown. Posting a brief is for guests and USERs,
 * listing an agent for guests and CREATORs (a creator goes straight to the new agent form).
 */
const actionsFor = (audience: HomeAudience): Record<HowSide, { primary: string | null; secondary: string | null }> => ({
	business: {
		primary: agentsHref(parseAgentFilters({})),
		secondary: canPostBriefFrom(audience) ? POST_BRIEF_HREF : null,
	},
	creator: { primary: canSellFrom(audience) ? sellHrefFor(audience) : null, secondary: '/briefs' },
});

/**
 * "How AgentsHub works for you": one light panel, pick a side, read its three steps in a row, act. (It used to
 * be a dark band with an example window; the page now keeps a single strong block, the closing CTA.)
 */
export const HowItWorks = () => {
	const { t } = useTranslation('home');
	const [side, setSide] = useState<HowSide>('business');
	const audience = useHomeAudience();
	const actions = actionsFor(audience)[side];
	// a creator opens on their own side, once the session says who they are
	useEffect(() => {
		if (audience === 'creator') setSide('creator');
	}, [audience]);

	return (
		<Box component="section" aria-labelledby="home-how" sx={{ ...frameSx, pb: { xs: 14, md: 18 } }}>
			<Reveal
				sx={{
					p: { xs: 5.5, md: 8 },
					bgcolor: 'surface',
					border: 1,
					borderColor: 'border',
					borderRadius: home.radius.panel,
				}}
			>
				<Box
					sx={{
						display: 'flex',
						flexWrap: 'wrap',
						alignItems: 'flex-end',
						justifyContent: 'space-between',
						gap: 5,
						mb: 7.5,
					}}
				>
					<SectionTitle id="home-how" sx={{ maxWidth: 620, fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
						{t('home:how.title')}
					</SectionTitle>
					<Box
						role="tablist"
						aria-label={t('home:how.sidesLabel')}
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
						{HOW_SIDES.map((item) => {
							const selected = item === side;
							return (
								<ButtonBase
									key={item}
									role="tab"
									id={`home-how-tab-${item}`}
									aria-selected={selected}
									aria-controls="home-how-panel"
									onClick={() => setSide(item)}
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
									{t(`home:how.${item}.title`)}
								</ButtonBase>
							);
						})}
					</Box>
				</Box>

				<Box role="tabpanel" id="home-how-panel" aria-labelledby={`home-how-tab-${side}`}>
					<Box
						component="ol"
						sx={{
							m: 0,
							p: 0,
							listStyle: 'none',
							display: 'grid',
							gap: 6,
							gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
							'@media (max-width: 900px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
						}}
					>
						{STEPS.map((item) => (
							// The steps follow the panel in, one after another.
							<Reveal
								component="li"
								key={item}
								delay={0.2 + item * 0.15}
								sx={{
									position: 'relative',
									pr: 2,
									// A dashed line from this step's number towards the next one (wide screens only).
									...(item < STEPS.length && {
										'&::after': {
											content: '""',
											position: 'absolute',
											top: 21,
											left: 56,
											right: -12,
											height: 2,
											backgroundImage: `repeating-linear-gradient(90deg, ${colors.accentBorder} 0 8px, transparent 8px 14px)`,
											'@media (max-width: 900px)': { display: 'none' },
										},
									}),
								}}
							>
								<Box
									component="span"
									aria-hidden="true"
									sx={{
										position: 'relative',
										zIndex: 1,
										width: 42,
										height: 42,
										display: 'grid',
										placeItems: 'center',
										borderRadius: '50%',
										bgcolor: 'accentSoft',
										color: 'primary.main',
										...displaySx,
										fontSize: 16,
										fontWeight: 800,
									}}
								>
									{item}
								</Box>
								<Typography component="h3" sx={{ mt: 4, mb: 1.5, fontSize: 18, fontWeight: 800, color: 'ink' }}>
									{t(`home:how.${side}.step${item}.title`)}
								</Typography>
								<Typography sx={{ fontSize: 14.5, lineHeight: 1.55, color: 'bodySoft' }}>
									{t(`home:how.${side}.step${item}.text`)}
								</Typography>
							</Reveal>
						))}
					</Box>

					<Box
						sx={{
							mt: 7,
							pt: 6,
							borderTop: 1,
							borderColor: 'borderSoft',
							display: 'flex',
							flexWrap: 'wrap',
							alignItems: 'center',
							gap: 3.5,
						}}
					>
						{actions.primary && (
							<Button component={NextLink} href={actions.primary} sx={{ minHeight: 44, px: 5, ...focusRingSx }}>
								{t(`home:how.${side}.cta.primary`)}
							</Button>
						)}
						{actions.secondary && (
							<Button
								component={NextLink}
								href={actions.secondary}
								variant="outlined"
								sx={{ ...outlineButtonSx, ...focusRingSx }}
							>
								{t(`home:how.${side}.cta.secondary`)}
							</Button>
						)}
						{/* "Signing up is free" / "Listing is free": news only to a guest */}
						{audience === 'guest' && (
							<Typography component="span" sx={{ fontSize: 14, color: 'muted' }}>
								{t(`home:how.${side}.cta.note`)}
							</Typography>
						)}
					</Box>
				</Box>
			</Reveal>
		</Box>
	);
};
