import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'next-i18next';
import type { AgentCategory } from '@/gql/enums';
import { colors, radiusPx } from '@/theme/tokens';

/**
 * The little scene at the top of a home category card: what an agent of that category does, drawn with boxes and
 * text. Purely decorative (aria-hidden). Every colour is a CSS variable set by the card (`--cc-*`), so the scene
 * follows the card from light to its dark hover state without its own hover rules.
 */
const v = (name: string) => `var(--cc-${name})`;

const el = { bgcolor: v('el'), border: `1px solid ${v('el-line')}`, borderRadius: '10px' } as const;
const line = (width: string, height = 6) =>
	({ width, height, borderRadius: radiusPx.pill, bgcolor: v('bar') } as const);
const chip = { px: 1.5, py: 0.5, borderRadius: radiusPx.pill, fontSize: 10, fontWeight: 700, lineHeight: 1.4 } as const;
/** Every text in a scene sits on a white box with black text (the light card; the dark hover card swaps the variables). */
const textChip = { ...chip, bgcolor: v('el'), color: v('text'), border: `1px solid ${v('el-line')}` } as const;

const Support = () => {
	const { t } = useTranslation('home');
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1.5 }}>
			<Box sx={{ ...el, px: 2.5, py: 1.5, fontSize: 12, color: v('text') }}>{t('categories.preview.question')}</Box>
			<Box
				sx={{
					alignSelf: 'flex-end',
					display: 'flex',
					alignItems: 'center',
					gap: 1.5,
					px: 2.5,
					py: 1.5,
					...el,
					color: v('text'),
					fontSize: 12,
					fontWeight: 600,
				}}
			>
				<Box component="span" sx={{ ...textChip, px: 1, borderRadius: '4px' }}>
					AI
				</Box>
				{t('categories.preview.answer')}
			</Box>
			<Box sx={{ ...el, display: 'flex', gap: 0.75, px: 2, py: 1.25 }}>
				{[0, 1, 2].map((dot) => (
					<Box key={dot} sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: v('bar') }} />
				))}
			</Box>
		</Box>
	);
};

const LEADS = [
	{ initials: 'AK', fill: '82%', status: 'hot' },
	{ initials: 'JM', fill: '55%', status: 'warm' },
	{ initials: 'SL', fill: '28%', status: 'cold' },
] as const;

const Sales = () => {
	const { t } = useTranslation('home');
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
			{LEADS.map((lead) => (
				<Box key={lead.initials} sx={{ ...el, display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5 }}>
					<Box
						sx={{
							width: 22,
							height: 22,
							flexShrink: 0,
							display: 'grid',
							placeItems: 'center',
							borderRadius: '50%',
							bgcolor: v('avatar'),
							color: v('avatar-ink'),
							fontSize: 9,
							fontWeight: 700,
						}}
					>
						{lead.initials}
					</Box>
					<Box sx={{ ...line('100%'), flex: 1, overflow: 'hidden' }}>
						<Box sx={{ width: lead.fill, height: '100%', borderRadius: radiusPx.pill, bgcolor: v('fill') }} />
					</Box>
					<Box component="span" sx={textChip}>
						{t(`categories.preview.${lead.status}`)}
					</Box>
				</Box>
			))}
		</Box>
	);
};

const Marketing = () => {
	const { t } = useTranslation('home');
	return (
		<Box
			sx={{
				...el,
				width: '78%',
				mx: 'auto',
				p: 1.5,
				transform: 'rotate(-3deg)',
				boxShadow: '0 10px 24px -12px rgba(16,24,40,0.25)',
			}}
		>
			<Box
				sx={{
					px: 2,
					py: 2.5,
					borderRadius: '8px',
					bgcolor: v('el'),
					border: `1px solid ${v('el-line')}`,
					color: v('text'),
					fontSize: 12,
					fontWeight: 700,
				}}
			>
				{t('categories.preview.campaign')}
			</Box>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1.5 }}>
				<Box sx={line('90%', 5)} />
				<Box sx={line('65%', 5)} />
			</Box>
			<Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
				{['Instagram', 'Telegram'].map((channel) => (
					<Box key={channel} component="span" sx={{ ...textChip, fontWeight: 600 }}>
						{channel}
					</Box>
				))}
			</Box>
		</Box>
	);
};

const Content = () => {
	const { t } = useTranslation('home');
	return (
		<Box
			sx={{
				...el,
				width: '84%',
				mx: 'auto',
				mt: 'auto', // a page rising from the bottom edge of the scene
				px: 2.5,
				pt: 2.5,
				pb: 5,
				borderBottom: 0,
				borderBottomLeftRadius: 0,
				borderBottomRightRadius: 0,
			}}
		>
			<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
				<Box sx={{ width: '62%', height: 7, borderRadius: radiusPx.pill, bgcolor: v('text') }} />
				<Box component="span" sx={{ ...textChip, borderRadius: '4px', fontFamily: 'monospace' }}>
					{t('categories.preview.draft')}
				</Box>
			</Box>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
				<Box sx={line('100%', 5)} />
				<Box sx={line('92%', 5)} />
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
					<Box sx={line('48%', 5)} />
					<Box
						sx={{
							width: '1.5px',
							height: 12,
							bgcolor: colors.accent,
							animation: 'cc-caret 1s steps(1) infinite',
							'@keyframes cc-caret': { '50%': { opacity: 0 } },
							'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
						}}
					/>
				</Box>
			</Box>
		</Box>
	);
};

const BARS = [38, 52, 44, 66, 58, 84];

const Data = () => (
	<Box sx={{ ...el, px: 2.5, pt: 2, pb: 2 }}>
		<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
			<Box sx={line('40%', 6)} />
			<Box component="span" sx={textChip}>
				+18%
			</Box>
		</Box>
		<Box sx={{ height: 58, display: 'flex', alignItems: 'flex-end', gap: 1.5 }}>
			{BARS.map((height, index) => (
				<Box
					key={index}
					sx={{
						flex: 1,
						height: `${height}%`,
						borderRadius: '4px 4px 2px 2px',
						bgcolor: index === BARS.length - 1 ? v('fill') : v('bar'),
					}}
				/>
			))}
		</Box>
	</Box>
);

const Automation = () => {
	const { t } = useTranslation('home');
	const steps = ['trigger', 'action', 'done'] as const;
	return (
		<Box sx={{ display: 'flex', alignItems: 'center' }}>
			{steps.map((step, index) => (
				<Box key={step} sx={{ display: 'contents' }}>
					{index > 0 && <Box sx={{ flex: 1, minWidth: 8, height: 0, borderTop: `1.5px dashed ${v('bar')}` }} />}
					<Box
						sx={{
							...el,
							flexShrink: 0,
							px: 1.75,
							py: 1.5,
							fontSize: 11,
							fontWeight: 700,
							color: v('text'),
						}}
					>
						{t(`categories.preview.${step}`)}
					</Box>
				</Box>
			))}
		</Box>
	);
};

const Education = () => {
	const { t } = useTranslation('home');
	return (
		<Box sx={{ ...el, px: 2.5, py: 2 }}>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					fontSize: 11,
					fontWeight: 700,
					color: v('text'),
				}}
			>
				{t('categories.preview.lesson')}
				<Box component="span" sx={{ color: v('muted'), fontWeight: 600 }}>
					3/5
				</Box>
			</Box>
			<Box sx={{ ...line('100%', 5), mt: 1.25, mb: 2, overflow: 'hidden' }}>
				<Box sx={{ width: '60%', height: '100%', bgcolor: v('fill') }} />
			</Box>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
				{[false, true].map((right) => (
					<Box
						key={String(right)}
						sx={{
							display: 'flex',
							alignItems: 'center',
							gap: 1.5,
							px: 1.5,
							py: 1,
							borderRadius: '6px',
							border: `1px solid ${right ? colors.accent : v('el-line')}`,
						}}
					>
						<Box
							sx={{
								width: 10,
								height: 10,
								flexShrink: 0,
								borderRadius: '50%',
								border: `1.5px solid ${right ? colors.accent : v('bar')}`,
								bgcolor: right ? colors.accent : 'transparent',
							}}
						/>
						<Box sx={line(right ? '55%' : '70%', 5)} />
					</Box>
				))}
			</Box>
		</Box>
	);
};

const Other = () => (
	<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5, width: '72%', mx: 'auto' }}>
		{Array.from({ length: 6 }, (_, index) => (
			<Box
				key={index}
				sx={{
					...el,
					height: 34,
					display: 'grid',
					placeItems: 'center',
					...(index === 4 && { borderStyle: 'dashed', borderColor: v('bar'), bgcolor: 'transparent' }),
				}}
			>
				{index === 4 ? (
					<Box component="span" sx={{ fontSize: 16, fontWeight: 600, lineHeight: 1, color: v('muted') }}>
						+
					</Box>
				) : (
					<Box sx={{ width: 12, height: 12, borderRadius: '4px', bgcolor: index === 1 ? v('fill') : v('bar') }} />
				)}
			</Box>
		))}
	</Box>
);

const SCENES: Record<AgentCategory, () => ReactNode> = {
	CUSTOMER_SUPPORT: Support,
	SALES: Sales,
	MARKETING: Marketing,
	CONTENT: Content,
	DATA_ANALYSIS: Data,
	AUTOMATION: Automation,
	EDUCATION: Education,
	OTHER: Other,
};

export const CategoryPreview = ({ category }: { category: AgentCategory }) => {
	const Scene = SCENES[category];
	return (
		<Box
			aria-hidden="true"
			sx={{
				height: 132,
				px: 3,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				overflow: 'hidden',
				borderRadius: '14px',
				bgcolor: v('preview'),
				backgroundImage: `radial-gradient(${v('dot')} 1px, transparent 1px)`,
				backgroundSize: '12px 12px',
				transition: 'background-color 250ms ease',
				'& *': { transition: 'background-color 250ms ease, border-color 250ms ease, color 250ms ease' },
			}}
		>
			<Scene />
		</Box>
	);
};
