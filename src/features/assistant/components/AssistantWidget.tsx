import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client';
import { Box, ButtonBase, Divider, IconButton, Tooltip, Typography } from '@mui/material';
import { AutoAwesome as AutoAwesomeIcon, Call as CallIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { env } from '@/config/env';
import { radiusPx, shadows } from '@/theme/tokens';
import { AssistantVoiceEnabledQuery } from '../graphql/assistant';
import { useAssistant } from '../hooks/useAssistant';
import { useVoiceCall } from '../hooks/useVoiceCall';
import { HOME_REVEAL_SCROLL_Y, assistantShownOn } from '../lib/assistant';
import { canRecord } from '../lib/voice';
import { AssistantPanel } from './AssistantPanel';

const PANEL_ID = 'agentshub-assistant';

/**
 * The AI assistant widget (D-54), mounted once in _app so the conversation survives page changes: an "Ask AI" pill at
 * the bottom centre. On the home page it slides up once the visitor has scrolled past the hero; on the other public
 * pages it is there at once; elsewhere (login, dashboard, admin) it is not shown. The panel opens only on a click.
 *
 * D-56: when the API takes voice and the browser can record, the pill and the panel carry a phone button: a voice call
 * with the assistant, in the same conversation as typing.
 */
export const AssistantWidget = () => {
	const { t } = useTranslation('common');
	const { pathname } = useRouter();
	const assistant = useAssistant();
	const call = useVoiceCall(assistant);
	const [open, setOpen] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const launcherRef = useRef<HTMLButtonElement>(null);
	const isHome = pathname === '/';
	// the widget renders in the browser only (dynamic, ssr: false), so window is there
	const [recordable] = useState(() => canRecord(window));
	const { data: voiceData } = useQuery(AssistantVoiceEnabledQuery, { skip: !recordable });
	// development can force the button on to look at the call screens without a speech key (env.assistantVoicePreview)
	const voiceReady = recordable && (voiceData?.assistantVoiceEnabled === true || env.assistantVoicePreview);

	useEffect(() => {
		if (!isHome || revealed) return;
		const onScroll = () => {
			if (window.scrollY > HOME_REVEAL_SCROLL_Y) setRevealed(true);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, [isHome, revealed]);

	const close = useCallback(() => {
		call.stop();
		setOpen(false);
		// back to where the visitor was (the launcher is rendered again on the next frame)
		window.requestAnimationFrame(() => launcherRef.current?.focus());
	}, [call]);

	// a page without the assistant (login, dashboard) hangs up
	const shown = assistantShownOn(pathname);
	const { stop } = call;
	useEffect(() => {
		if (!shown) stop();
	}, [shown, stop]);

	if (!shown) return null;
	if (open)
		return <AssistantPanel id={PANEL_ID} assistant={assistant} call={voiceReady ? call : null} onClose={close} />;
	if (isHome && !revealed) return null;

	return (
		<Box
			sx={{
				position: 'fixed',
				zIndex: (theme) => theme.zIndex.speedDial,
				left: '50%',
				bottom: { xs: 16, sm: 24 },
				transform: 'translateX(-50%)',
				display: 'flex',
				alignItems: 'center',
				gap: 1,
				p: 1,
				bgcolor: 'surface',
				border: 1,
				borderColor: 'accentBorder',
				borderRadius: radiusPx.pill,
				boxShadow: shadows.raised,
				whiteSpace: 'nowrap',
				'@keyframes assistantSlideUp': {
					from: { opacity: 0, transform: 'translate(-50%, 24px)' },
					to: { opacity: 1, transform: 'translate(-50%, 0)' },
				},
				animation: 'assistantSlideUp 320ms ease-out',
				'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
			}}
		>
			<ButtonBase
				ref={launcherRef}
				onClick={() => setOpen(true)}
				aria-expanded={false}
				aria-controls={PANEL_ID}
				aria-label={t('common:assistant.open')}
				sx={{
					display: 'flex',
					alignItems: 'center',
					gap: 2.5,
					py: 1,
					pl: 1,
					pr: 4,
					borderRadius: radiusPx.pill,
					'&:hover .assistant-pill-text': { color: 'primary.main' },
					'&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: '2px' },
				}}
			>
				<Box
					aria-hidden="true"
					sx={{
						flex: 'none',
						width: 36,
						height: 36,
						display: 'grid',
						placeItems: 'center',
						borderRadius: radiusPx.pill,
						bgcolor: 'primary.main',
						color: 'common.white',
					}}
				>
					<AutoAwesomeIcon sx={{ fontSize: 20 }} />
				</Box>
				<Typography
					aria-hidden="true"
					className="assistant-pill-text"
					sx={{ fontWeight: 700, color: 'ink', transition: 'color 150ms ease' }}
				>
					{t(voiceReady ? 'common:assistant.pillVoice' : 'common:assistant.pill')}
				</Typography>
			</ButtonBase>
			{voiceReady && (
				<>
					<Divider orientation="vertical" flexItem sx={{ my: 1.5 }} />
					<Tooltip title={t('common:assistant.call.start')}>
						<IconButton
							color="primary"
							aria-label={t('common:assistant.call.start')}
							onClick={() => {
								// the click itself starts the call: the browser allows the microphone and sound from here
								setOpen(true);
								call.start();
							}}
							sx={{ mr: 0.5 }}
						>
							<CallIcon />
						</IconButton>
					</Tooltip>
				</>
			)}
		</Box>
	);
};
