import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes, type SxProps, type Theme } from '@mui/material/styles';
import { colors, fonts, home } from '@/theme/tokens';
import { useInView } from '../hooks/useInView';

/** Small shared pieces of the home sections (agentshub-home design). */

/** Content column of every section. */
export const frameSx = { maxWidth: 1240, mx: 'auto', px: { xs: 4, sm: 6 } } as const;

/** Freeze an animation for prefers-reduced-motion. Spread into the animated element's sx. */
export const noMotionSx = { '@media (prefers-reduced-motion: reduce)': { animation: 'none' } } as const;

/** Display type (Bricolage) for text that is not an h1–h3 (numbers, category names). */
export const displaySx = { fontFamily: fonts.display, fontWeight: 700, letterSpacing: '-0.02em' } as const;

/** White outlined button of the design (secondary actions such as "All briefs"). */
export const outlineButtonSx: SxProps<Theme> = {
	minHeight: 44,
	px: 4,
	border: 1,
	borderColor: 'inputBorder',
	borderRadius: home.radius.button,
	bgcolor: 'surface',
	color: 'ink',
	fontSize: 15,
	fontWeight: 700,
	'&:hover': { bgcolor: 'ground', borderColor: 'inputBorder' },
};

/** Visible focus ring for controls on the home page (3px, as in the design). */
export const focusRingSx = { '&:focus-visible': { outline: `3px solid ${home.focusRing}`, outlineOffset: '3px' } } as const;

type SectionTitleProps = {
	id?: string;
	children: ReactNode;
	size?: 'lg' | 'md';
	tone?: 'light' | 'dark';
	sx?: SxProps<Theme>;
};

/** A section's h2: large, tight Bricolage (the theme's h2 font), scaled with the viewport. */
export const SectionTitle = ({ id, children, size = 'md', tone = 'light', sx }: SectionTitleProps) => (
	<Typography
		id={id}
		variant="h2"
		sx={[
			{
				fontSize: size === 'lg' ? 'clamp(36px, 4.4vw, 60px)' : 'clamp(30px, 3.6vw, 48px)',
				lineHeight: 1.02,
				fontWeight: 700,
				letterSpacing: '-0.03em',
				color: tone === 'dark' ? colors.white : 'ink',
			},
			...(Array.isArray(sx) ? sx : [sx]),
		]}
	>
		{children}
	</Typography>
);

export { CategoryIcon, categoryTint } from '@/shared/ui/CategoryIcon';

const pop = keyframes`
	from { opacity: 0; transform: translateY(32px) scale(0.98); }
	to { opacity: 1; transform: none; }
`;

/** One entrance: slow and soft (a second, easing out). */
export const REVEAL_SECONDS = 1;
/** The step between cards of one grid. */
export const REVEAL_STEP = 0.2;

/** Hidden until `inView`, then it rises in after `delay` seconds. Reduced motion: shown at once, no movement. */
export const revealAtSx = (inView: boolean, delay: number) =>
	({
		...(inView
			? { animation: `${pop} ${REVEAL_SECONDS}s cubic-bezier(.22,.61,.36,1) ${delay}s both` }
			: { opacity: 0, transform: 'translateY(32px) scale(0.98)' }),
		'@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1, transform: 'none' },
	}) as const;

/** Entrance of the cards in a grid: hidden until the grid is in view, then each card rises in one step after the last. */
export const revealSx = (inView: boolean, index: number) => revealAtSx(inView, index * REVEAL_STEP);

type RevealProps = {
	children: ReactNode;
	/** Seconds after this element comes into view. */
	delay?: number;
	component?: ElementType;
	sx?: SxProps<Theme>;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

/**
 * Wraps one part of a section so it rises in when the visitor scrolls to it (each part watches itself, so a part
 * lower down waits until it is reached). Use `delay` to step the items of one row.
 */
export const Reveal = ({ children, delay = 0, component = 'div', sx, ...rest }: RevealProps) => {
	const { ref, inView } = useInView<HTMLElement>();
	return (
		<Box ref={ref} component={component} {...rest} sx={[revealAtSx(inView, delay), ...(Array.isArray(sx) ? sx : [sx])]}>
			{children}
		</Box>
	);
};

/** 3 columns → 2 under 1024px → 1 under 640px. */
export const grid3Sx = {
	m: 0,
	p: 0,
	listStyle: 'none',
	display: 'grid',
	gap: 5,
	gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
	'@media (max-width: 1024px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
	'@media (max-width: 640px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
	'& > *': { minWidth: 0 },
} as const;
