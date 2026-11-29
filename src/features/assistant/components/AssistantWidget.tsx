import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client';
import { Box, ButtonBase, Divider, IconButton, Tooltip, Typography } from '@mui/material';
import { AutoAwesome as AutoAwesomeIcon, Call as CallIcon, Close as CloseIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { env } from '@/config/env';
import { radiusPx, shadows } from '@/theme/tokens';
import { AssistantVoiceEnabledQuery } from '../graphql/assistant';
import { useAssistant } from '../hooks/useAssistant';
import { useVoiceCall } from '../hooks/useVoiceCall';
import { assistantShownOn } from '../lib/assistant';
import { canRecord } from '../lib/voice';
import { AssistantPanel } from './AssistantPanel';

const PANEL_ID = 'agentshub-assistant';

/**
 * The AI assistant widget (D-54), mounted once in _app so the conversation survives page changes: a pill at the
 * bottom right of every public page, there from the first paint (login, dashboard and admin leave it out). The pill
 * always stays: a click opens the panel above it, another click closes it. The panel opens only on a click.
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
	const launcherRef = useRef<HTMLButtonElement>(null);
	// the widget renders in the browser only (dynamic, ssr: false), so window is there
	const [recordable] = useState(() => canRecord(window));
	const { data: voiceData } = useQuery(AssistantVoiceEnabledQuery, { skip: !recordable });
	// development can force the button on to look at the call screens without a speech key (env.assistantVoicePreview)
	const voiceReady = recordable && (voiceData?.assistantVoiceEnabled === true || env.assistantVoicePreview);

	const close = useCallback(() => {
		call.stop();
		setOpen(false);
		// back to the pill, which stays on screen (from the panel's own close button or Escape)
		window.requestAnimationFrame(() => launcherRef.current?.focus());
	}, [call]);

	// a page without the assistant (login, dashboard) hangs up
	const shown = assistantShownOn(pathname);
	const { stop } = call;
	useEffect(() => {
		if (!shown) stop();
	}, [shown, stop]);

	if (!shown) return null;

	return (
		<>
			{open && <AssistantPanel id={PANEL_ID} assistant={assistant} call={voiceReady ? call : null} onClose={close} />}
			<Box
				sx={{
					position: 'fixed',
					zIndex: (theme) => theme.zIndex.speedDial,
					right: { xs: 16, sm: 24 },
					bottom: { xs: 16, sm: 24 },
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
						from: { opacity: 0, transform: 'translateY(24px)' },
						to: { opacity: 1, transform: 'none' },
					},
					animation: 'assistantSlideUp 320ms ease-out',
					'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
				}}
			>
				<ButtonBase
					ref={launcherRef}
					onClick={() => (open ? close() : setOpen(true))}
					aria-expanded={open}
					aria-controls={open ? PANEL_ID : undefined}
					aria-label={t(open ? 'common:assistant.close' : 'common:assistant.open')}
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
						{open ? <CloseIcon sx={{ fontSize: 20 }} /> : <AutoAwesomeIcon sx={{ fontSize: 20 }} />}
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
								disabled={call.phase !== 'off'}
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
		</>
	);
};
