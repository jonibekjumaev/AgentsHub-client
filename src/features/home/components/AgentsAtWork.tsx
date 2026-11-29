import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import NextLink from 'next/link';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import {
	ArrowForward as ArrowForwardIcon,
	ChatBubbleOutline as ChatIcon,
	EventAvailable as CalendarIcon,
	ReceiptLong as InvoiceIcon,
	TrackChanges as LeadsIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { agentsHref, parseAgentFilters } from '@/features/agents';
import { AgentCategory } from '@/gql/enums';
import { colors, home } from '@/theme/tokens';
import { useInView } from '../hooks/useInView';
import { SectionTitle, focusRingSx, frameSx, noMotionSx, revealSx } from './kit';

/** The lead score the demo bar fills to, and the invoices the demo counter reaches. */
export const DEMO_LEAD_SCORE = 92;
export const DEMO_INVOICES = 45;

const typing = keyframes`
	0%, 60%, 100% { transform: none; opacity: 0.45; }
	30% { transform: translateY(-4px); opacity: 1; }
`;
const fill = keyframes`
	from { width: 0; }
	to { width: ${DEMO_LEAD_SCORE}%; }
`;
const book = keyframes`
	0%, 40% { background-color: ${colors.border}; }
	50%, 100% { background-color: ${colors.accent}; }
`;

/** Counts from 0 to `to` once `start` turns true; at once under reduced motion. */
const useCountUp = (to: number, start: boolean): number => {
	const [value, setValue] = useState(0);
	useEffect(() => {
		if (!start) return undefined;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
			setValue(to);
			return undefined;
		}
		let frame = 0;
		const began = performance.now();
		const tick = (now: number) => {
			const progress = Math.min((now - began) / 1200, 1);
			setValue(Math.round(to * (1 - (1 - progress) ** 3)));
			if (progress < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [to, start]);
	return value;
};

/* ---------- the small live marks on the right (decorative, hidden from screen readers) ---------- */

const TypingDots = () => (
	<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: 'muted', fontSize: 12 }}>
		<Box sx={{ display: 'inline-flex', gap: '3px', px: 2.25, py: 1.75, borderRadius: '12px', bgcolor: 'accentSoft' }}>
			{[0, 1, 2].map((dot) => (
				<Box
					key={dot}
					component="span"
					sx={{
						width: 6,
						height: 6,
						borderRadius: '50%',
						bgcolor: 'primary.main',
						animation: `${typing} 1.2s ${dot * 0.15}s infinite`,
						...noMotionSx,
					}}
				/>
			))}
		</Box>
		02:14
	</Box>
);

const ScoreBar = ({ inView }: { inView: boolean }) => (
	<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: 128 }}>
		<Box sx={{ flex: 1, height: 6, borderRadius: '3px', bgcolor: 'border', overflow: 'hidden' }}>
			<Box
				sx={{
					height: '100%',
					borderRadius: '3px',
					bgcolor: home.scoreHot[0],
					width: inView ? `${DEMO_LEAD_SCORE}%` : 0,
					...(inView && { animation: `${fill} 1.4s cubic-bezier(.2,.7,.2,1) 0.3s both` }),
					'@media (prefers-reduced-motion: reduce)': { animation: 'none', width: `${DEMO_LEAD_SCORE}%` },
				}}
			/>
		</Box>
		<Typography component="span" sx={{ fontSize: 13, fontWeight: 800, color: home.scoreHot[0] }}>
			{DEMO_LEAD_SCORE}
		</Typography>
	</Box>
);

/** Which cells of the 5×2 mini calendar get booked, and when (seconds). */
const BOOKINGS: Record<number, number> = { 1: 0, 3: 0.6, 5: 1.2, 8: 0.3 };

const MiniCalendar = () => (
	<Box
		sx={{
			display: 'grid',
			gridTemplateColumns: 'repeat(5, 14px)',
			gap: '4px',
		}}
	>
		{Array.from({ length: 10 }, (_, cell) => (
			<Box
				key={cell}
				sx={{
					width: 14,
					height: 14,
					borderRadius: '3px',
					bgcolor: 'border',
					...(cell in BOOKINGS && { animation: `${book} 2.4s ${BOOKINGS[cell]}s infinite`, ...noMotionSx }),
				}}
			/>
		))}
	</Box>
);

const InvoiceCount = ({ inView }: { inView: boolean }) => {
	const { t } = useTranslation('home');
	const count = useCountUp(DEMO_INVOICES, inView);
	return (
		<Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
			<Typography
				component="span"
				sx={{ fontSize: 22, fontWeight: 800, color: home.invoiceNumber, fontVariantNumeric: 'tabular-nums' }}
			>
				{count}
			</Typography>
			<Typography component="span" sx={{ fontSize: 13, color: 'muted' }}>
				{t('home:work.invoices.thisMonth')}
			</Typography>
		</Box>
	);
};

/* ---------- the list ---------- */

type Job = {
	key: 'chat' | 'leads' | 'calendar' | 'invoices';
	icon: ReactNode;
	category: AgentCategory;
	demo: (inView: boolean) => ReactNode;
};

const JOBS: Job[] = [
	{ key: 'chat', icon: <ChatIcon />, category: AgentCategory.CustomerSupport, demo: () => <TypingDots /> },
	{ key: 'leads', icon: <LeadsIcon />, category: AgentCategory.Sales, demo: (inView) => <ScoreBar inView={inView} /> },
	{ key: 'calendar', icon: <CalendarIcon />, category: AgentCategory.Automation, demo: () => <MiniCalendar /> },
	{
		key: 'invoices',
		icon: <InvoiceIcon />,
		category: AgentCategory.Automation,
		demo: (inView) => <InvoiceCount inView={inView} />,
	},
];

const categoryHref = (category: AgentCategory) => agentsHref({ ...parseAgentFilters({}), categories: [category] });

/**
 * "What can agents do for you?": four jobs as one compact list. Each row rises in as the list scrolls into view
 * (0.12s apart), carries a small looping demo, and links to the agents of that category.
 */
export const AgentsAtWork = () => {
	const { t } = useTranslation('home');
	const { ref, inView } = useInView<HTMLOListElement>();

	return (
		<Box
			component="section"
			aria-labelledby="home-work"
			sx={{
				...frameSx,
				maxWidth: 960,
				pt: { xs: 12, md: 16 },
				pb: { xs: 12, md: 16 },
				display: 'flex',
				flexDirection: 'column',
				gap: 6,
			}}
		>
			<SectionTitle id="home-work" sx={{ fontSize: 'clamp(28px, 3.4vw, 42px)' }}>
				{t('home:work.title')}
			</SectionTitle>

			<Box component="ol" ref={ref} sx={{ listStyle: 'none', m: 0, p: 0, borderBottom: 1, borderColor: 'border' }}>
				{JOBS.map((job, index) => (
					<Box component="li" key={job.key} sx={{ borderTop: 1, borderColor: 'border', ...revealSx(inView, index) }}>
						<Box
							component={NextLink}
							href={categoryHref(job.category)}
							sx={{
								display: 'grid',
								gridTemplateColumns: { xs: '40px minmax(0, 1fr) 20px', sm: '36px 40px minmax(0, 1fr) 150px 20px' },
								alignItems: 'center',
								gap: { xs: 3, sm: 4 },
								px: { xs: 1, sm: 3 },
								py: 4,
								color: 'ink',
								textDecoration: 'none',
								borderRadius: '12px',
								transition: 'background-color 150ms ease',
								'& .work-arrow': {
									opacity: 0.35,
									transform: 'translateX(-4px)',
									transition: 'opacity 150ms ease, transform 150ms ease',
								},
								'&:hover, &:focus-visible': {
									bgcolor: 'surface',
									'& .work-arrow': { opacity: 1, transform: 'none', color: 'primary.main' },
								},
								...focusRingSx,
							}}
						>
							<Typography
								component="span"
								aria-hidden="true"
								sx={{
									display: { xs: 'none', sm: 'block' },
									fontFamily: 'fontFamilyMono',
									fontSize: 13,
									color: 'muted',
								}}
							>
								{String(index + 1).padStart(2, '0')}
							</Typography>
							<Box
								aria-hidden="true"
								sx={{
									width: 40,
									height: 40,
									display: 'grid',
									placeItems: 'center',
									borderRadius: '10px',
									bgcolor: 'accentSoft',
									color: 'primary.main',
									'& svg': { fontSize: 21 },
								}}
							>
								{job.icon}
							</Box>
							<Typography
								component="span"
								sx={{ fontSize: { xs: 16, sm: 18 }, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em' }}
							>
								{t(`home:work.${job.key}.title`)}
							</Typography>
							<Box aria-hidden="true" sx={{ display: { xs: 'none', sm: 'flex' }, justifyContent: 'flex-end' }}>
								{job.demo(inView)}
							</Box>
							<ArrowForwardIcon className="work-arrow" aria-hidden="true" sx={{ fontSize: 20, color: 'muted' }} />
						</Box>
					</Box>
				))}
			</Box>

			<Typography sx={{ fontSize: 15, color: 'bodySoft' }}>
				{t('home:work.cta.title')}{' '}
				<Box
					component={NextLink}
					href="/signup"
					sx={{
						color: 'primary.main',
						fontWeight: 700,
						textDecoration: 'none',
						'&:hover': { textDecoration: 'underline' },
						...focusRingSx,
					}}
				>
					{t('home:sellAgent')} →
				</Box>
			</Typography>
		</Box>
	);
};
