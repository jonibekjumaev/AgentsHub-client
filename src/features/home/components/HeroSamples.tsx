import type { ReactNode } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import {
	BarChartOutlined as BarChartOutlinedIcon,
	CampaignOutlined as CampaignOutlinedIcon,
	ChatBubbleOutline as ChatBubbleOutlineIcon,
	DescriptionOutlined as DescriptionOutlinedIcon,
	EventAvailableOutlined as EventAvailableOutlinedIcon,
	MailOutline as MailOutlineIcon,
	PauseRounded as PauseRoundedIcon,
	PeopleOutline as PeopleOutlineIcon,
	PlayArrowRounded as PlayArrowRoundedIcon,
	SendOutlined as SendOutlinedIcon,
	ShoppingCartOutlined as ShoppingCartOutlinedIcon,
	TrackChangesOutlined as TrackChangesOutlinedIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { hero, radiusPx } from '@/theme/tokens';
import { HERO_AGENTS, type HeroAgent, type HeroAgentIcon } from '../lib/heroAgents';

const iconSx = { fontSize: 19 } as const;

const ICONS: Record<HeroAgentIcon, ReactNode> = {
	chat: <ChatBubbleOutlineIcon sx={iconSx} />,
	megaphone: <CampaignOutlinedIcon sx={iconSx} />,
	invoice: <DescriptionOutlinedIcon sx={iconSx} />,
	target: <TrackChangesOutlinedIcon sx={iconSx} />,
	mail: <MailOutlineIcon sx={iconSx} />,
	cart: <ShoppingCartOutlinedIcon sx={iconSx} />,
	calendar: <EventAvailableOutlinedIcon sx={iconSx} />,
	people: <PeopleOutlineIcon sx={iconSx} />,
	send: <SendOutlinedIcon sx={iconSx} />,
	chart: <BarChartOutlinedIcon sx={iconSx} />,
};

/** Seconds per example, so the speed stays the same with more or fewer of them. */
export const SECONDS_PER_SAMPLE = 5;

/** The track holds the examples twice; moving it by half its width loops without a jump. */
const slide = keyframes`
	from { transform: translateX(0); }
	to { transform: translateX(-50%); }
`;

/** One example: icon, name with a "Running" dot, what it did, and its metric. */
const Sample = ({ agent }: { agent: HeroAgent }) => {
	const { t } = useTranslation('home');
	const [tintBg, tintInk] = hero.tints[agent.tint];
	const text = (field: string) => t(`home:hero.cards.${agent.key}.${field}`);

	return (
		<Box
			component="li"
			sx={{
				flex: 'none',
				display: 'flex',
				alignItems: 'center',
				gap: 3,
				py: 2.5,
				pl: 2.5,
				pr: 4,
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				borderRadius: '16px',
				boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)',
				textAlign: 'left',
			}}
		>
			<Box
				aria-hidden="true"
				sx={{
					display: 'grid',
					placeItems: 'center',
					width: 38,
					height: 38,
					flex: 'none',
					borderRadius: '11px',
					bgcolor: tintBg,
					color: tintInk,
				}}
			>
				{ICONS[agent.icon]}
			</Box>
			<Box sx={{ minWidth: 0 }}>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap' }}>
					<Box component="span" sx={{ fontSize: 13.5, fontWeight: 700, color: 'ink' }}>
						{text('name')}
					</Box>
					<Box
						component="span"
						sx={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 1.25,
							fontSize: 11.5,
							fontWeight: 700,
							color: 'success.main',
						}}
					>
						<Box
							component="span"
							aria-hidden="true"
							sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: hero.liveDot }}
						/>
						{t('home:hero.running')}
					</Box>
				</Box>
				<Box sx={{ fontSize: 13, color: 'bodySoft', whiteSpace: 'nowrap' }}>{text('output')}</Box>
			</Box>
			<Box sx={{ ml: 1, pl: 3.5, borderLeft: 1, borderColor: 'borderSoft', whiteSpace: 'nowrap' }}>
				<Box sx={{ fontSize: 11.5, color: 'muted' }}>{text('metricLabel')}</Box>
				<Box sx={{ fontSize: 14, fontWeight: 800, color: 'primary.main' }}>{text('metricValue')}</Box>
			</Box>
		</Box>
	);
};

type HeroSamplesProps = {
	paused: boolean;
	onTogglePaused: () => void;
	/** prefers-reduced-motion: the row stands still (scrolls by hand) and the Pause button is left out. */
	reducedMotion: boolean;
};

/**
 * Hero "Example" strip: the example agents drift slowly from right to left in one compact row. They are
 * illustrative tasks, not real data, so the row is labelled "Example". Hovering or focusing the row holds it;
 * the Pause button stops it for good (WCAG 2.2.2). Screen readers get each example once: the second copy
 * that makes the loop seamless is hidden.
 */
export const HeroSamples = ({ paused, onTogglePaused, reducedMotion }: HeroSamplesProps) => {
	const { t } = useTranslation('home');
	const duration = HERO_AGENTS.length * SECONDS_PER_SAMPLE;
	const listSx = { m: 0, p: 0, listStyle: 'none', display: 'flex', gap: 3.5, pr: 3.5 } as const;

	return (
		<Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 2.5, px: 4 }}>
				<Box
					component="span"
					sx={{
						display: 'inline-flex',
						alignItems: 'center',
						gap: 1.5,
						px: 2.5,
						py: 0.75,
						borderRadius: radiusPx.pill,
						bgcolor: 'surface',
						border: 1,
						borderColor: 'border',
						fontSize: 12.5,
						fontWeight: 700,
						color: 'bodySoft',
					}}
				>
					<Box
						component="span"
						aria-hidden="true"
						sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: hero.liveDot }}
					/>
					{t('home:hero.example')}
				</Box>
				<Typography component="span" sx={{ fontSize: 13, color: 'muted' }}>
					{t('home:hero.caption')}
				</Typography>
				{!reducedMotion && (
					<IconButton
						size="small"
						aria-label={t('home:hero.pause')}
						aria-pressed={paused}
						onClick={onTogglePaused}
						sx={{
							width: 28,
							height: 28,
							border: 1,
							borderColor: 'border',
							bgcolor: 'surface',
							'&:hover': { bgcolor: 'ground' },
						}}
					>
						{paused ? <PlayArrowRoundedIcon sx={{ fontSize: 16 }} /> : <PauseRoundedIcon sx={{ fontSize: 16 }} />}
					</IconButton>
				)}
			</Box>
			<Box
				role="region"
				aria-label={t('home:hero.samplesLabel')}
				sx={{
					overflow: 'hidden',
					py: 1,
					WebkitMaskImage: hero.edgeMask,
					maskImage: hero.edgeMask,
					'&:hover [data-track], &:focus-within [data-track]': { animationPlayState: 'paused' },
					'@media (prefers-reduced-motion: reduce)': { overflowX: 'auto', WebkitMaskImage: 'none', maskImage: 'none' },
				}}
			>
				<Box
					data-track=""
					sx={{
						display: 'flex',
						width: 'max-content',
						animation: `${slide} ${duration}s linear infinite`,
						animationPlayState: paused ? 'paused' : 'running',
						'@media (prefers-reduced-motion: reduce)': {
							animation: 'none',
							px: 4,
							'& > [aria-hidden="true"]': { display: 'none' },
						},
					}}
				>
					<Box component="ul" sx={listSx}>
						{HERO_AGENTS.map((agent) => (
							<Sample key={agent.key} agent={agent} />
						))}
					</Box>
					<Box component="ul" aria-hidden="true" sx={listSx}>
						{HERO_AGENTS.map((agent) => (
							<Sample key={agent.key} agent={agent} />
						))}
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
