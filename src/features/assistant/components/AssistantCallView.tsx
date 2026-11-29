import { useEffect, useRef } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Box, Button, Stack, Typography } from '@mui/material';
import { CallEnd as CallEndIcon, KeyboardAlt as KeyboardAltIcon, PanTool as PanToolIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { radiusPx } from '@/theme/tokens';
import type { AssistantTurn } from '../lib/assistant';
import { loginHref } from '../lib/assistant';
import type { VoiceCallState } from '../hooks/useVoiceCall';
import { AssistantTurnView } from './AssistantTurnView';

type CallViewProps = {
	call: VoiceCallState;
	/** The last turn of the conversation: what was heard and answered, shown under the circle. */
	lastTurn: AssistantTurn | undefined;
	onNavigate: () => void;
};

/** The circle grows with the visitor's voice while listening; it breathes while thinking and talking. */
const Orb = ({ call }: { call: VoiceCallState }) => {
	const ref = useRef<HTMLDivElement>(null);
	const { phase } = call;

	useEffect(() => {
		if (phase !== 'listening') {
			if (ref.current) ref.current.style.transform = '';
			return;
		}
		let frame = 0;
		const tick = () => {
			if (ref.current) ref.current.style.transform = `scale(${1 + Math.min(call.level() * 4, 0.35)})`;
			frame = window.requestAnimationFrame(tick);
		};
		frame = window.requestAnimationFrame(tick);
		return () => window.cancelAnimationFrame(frame);
	}, [phase, call]);

	const breathing = phase === 'thinking' || phase === 'speaking' || phase === 'connecting';
	return (
		<Box
			aria-hidden="true"
			sx={{
				position: 'relative',
				width: 148,
				height: 148,
				display: 'grid',
				placeItems: 'center',
				'@keyframes assistantBreath': { '50%': { transform: 'scale(1.08)', opacity: 0.85 } },
				'@keyframes assistantRing': {
					from: { transform: 'scale(1)', opacity: 0.5 },
					to: { transform: 'scale(1.6)', opacity: 0 },
				},
			}}
		>
			{phase === 'speaking' && (
				<Box
					sx={{
						position: 'absolute',
						inset: 22,
						borderRadius: '50%',
						border: '2px solid',
						borderColor: 'primary.main',
						animation: 'assistantRing 1.6s ease-out infinite',
						'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
					}}
				/>
			)}
			<Box
				ref={ref}
				sx={{
					width: 104,
					height: 104,
					borderRadius: '50%',
					background: (theme) =>
						`radial-gradient(circle at 35% 30%, ${theme.palette.primary.light}, ${theme.palette.primary.main} 60%, ${theme.palette.primary.dark})`,
					boxShadow: (theme) => `0 18px 40px -12px ${theme.palette.primary.main}`,
					transition: 'transform 90ms linear',
					animation: breathing ? 'assistantBreath 1.8s ease-in-out infinite' : 'none',
					opacity: phase === 'ended' ? 0.4 : 1,
					'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
				}}
			/>
		</Box>
	);
};

/**
 * D-56: the assistant as a phone call, inside the open panel: the circle, what is happening, the last question and
 * answer, and the buttons (hang up; stop it talking). When the call ends by itself it says why and what is left.
 */
export const AssistantCallView = ({ call, lastTurn, onNavigate }: CallViewProps) => {
	const { t } = useTranslation('common');
	const { asPath } = useRouter();
	const { phase, endedBy } = call;
	const ended = phase === 'ended';
	const guestLimit = endedBy === 'questionsGuest' || endedBy === 'voiceGuest';

	return (
		<Stack sx={{ flex: 1, minHeight: 0, bgcolor: 'ground' }}>
			<Stack spacing={3} sx={{ alignItems: 'center', px: 4, pt: 6, pb: 4 }}>
				<Orb call={call} />
				<Typography role="status" aria-live="polite" sx={{ fontWeight: 700, color: 'ink', textAlign: 'center' }}>
					{ended && endedBy ? t(`common:assistant.call.ended.${endedBy}`) : t(`common:assistant.call.phase.${phase}`)}
				</Typography>
			</Stack>

			{lastTurn && (
				<Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 4, pb: 3 }}>
					<Box component="ol" sx={{ m: 0, p: 0 }}>
						<AssistantTurnView turn={lastTurn} pending={false} onRetry={() => undefined} onNavigate={onNavigate} />
					</Box>
				</Box>
			)}

			<Stack
				direction="row"
				spacing={2}
				sx={{ justifyContent: 'center', px: 4, py: 4, borderTop: 1, borderColor: 'border', mt: 'auto' }}
			>
				{ended ? (
					<>
						{guestLimit && (
							<Button component={NextLink} href={loginHref(asPath)} variant="contained" onClick={onNavigate}>
								{t('common:assistant.login')}
							</Button>
						)}
						<Button variant="outlined" startIcon={<KeyboardAltIcon />} onClick={call.stop}>
							{t('common:assistant.call.backToChat')}
						</Button>
					</>
				) : (
					<>
						{phase === 'speaking' && (
							<Button variant="outlined" startIcon={<PanToolIcon />} onClick={call.interrupt}>
								{t('common:assistant.call.interrupt')}
							</Button>
						)}
						<Button
							variant="contained"
							color="error"
							startIcon={<CallEndIcon />}
							onClick={call.stop}
							sx={{ borderRadius: radiusPx.pill, px: 5 }}
						>
							{t('common:assistant.call.hangUp')}
						</Button>
					</>
				)}
			</Stack>
		</Stack>
	);
};
