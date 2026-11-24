import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { Box, ButtonBase, Typography } from '@mui/material';
import { AutoAwesome as AutoAwesomeIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { radiusPx, shadows } from '@/theme/tokens';
import { useAssistant } from '../hooks/useAssistant';
import { HOME_REVEAL_SCROLL_Y, assistantShownOn } from '../lib/assistant';
import { AssistantPanel } from './AssistantPanel';

const PANEL_ID = 'agentshub-assistant';

/**
 * The AI assistant widget (D-54), mounted once in _app so the conversation survives page changes. On the home page the
 * "Ask anything" card slides in once the visitor has scrolled past the hero; on the other public pages it is there at
 * once; elsewhere (login, dashboard, admin) it is not shown. The panel opens only on a click, never by itself.
 */
export const AssistantWidget = () => {
	const { t } = useTranslation('common');
	const { pathname } = useRouter();
	const assistant = useAssistant();
	const [open, setOpen] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const launcherRef = useRef<HTMLButtonElement>(null);
	const isHome = pathname === '/';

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
		setOpen(false);
		// back to where the visitor was (the launcher is rendered again on the next frame)
		window.requestAnimationFrame(() => launcherRef.current?.focus());
	}, []);

	if (!assistantShownOn(pathname)) return null;
	if (open) return <AssistantPanel id={PANEL_ID} assistant={assistant} onClose={close} />;
	if (isHome && !revealed) return null;

	return (
		<ButtonBase
			ref={launcherRef}
			onClick={() => setOpen(true)}
			aria-expanded={false}
			aria-controls={PANEL_ID}
			aria-label={t('common:assistant.open')}
			sx={{
				position: 'fixed',
				zIndex: (theme) => theme.zIndex.speedDial,
				right: { xs: 16, sm: 24 },
				bottom: { xs: 16, sm: 24 },
				display: 'flex',
				alignItems: 'center',
				gap: 3,
				p: { xs: 0, sm: 3 },
				pr: { sm: 5 },
				width: { xs: 56, sm: 'auto' },
				height: { xs: 56, sm: 'auto' },
				justifyContent: 'center',
				textAlign: 'left',
				bgcolor: 'surface',
				border: 1,
				borderColor: 'accentBorder',
				borderRadius: { xs: radiusPx.pill, sm: radiusPx.xl },
				boxShadow: shadows.raised,
				'@keyframes assistantSlideIn': {
					from: { opacity: 0, transform: 'translateX(32px)' },
					to: { opacity: 1, transform: 'translateX(0)' },
				},
				animation: 'assistantSlideIn 320ms ease-out',
				'@media (prefers-reduced-motion: reduce)': { animation: 'none' },
				'&:hover': { borderColor: 'primary.main' },
				'&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: '3px' },
			}}
		>
			<Box
				aria-hidden="true"
				sx={{
					flex: 'none',
					width: 40,
					height: 40,
					display: 'grid',
					placeItems: 'center',
					borderRadius: radiusPx.pill,
					bgcolor: 'primary.main',
					color: 'common.white',
				}}
			>
				<AutoAwesomeIcon sx={{ fontSize: 22 }} />
			</Box>
			<Box sx={{ display: { xs: 'none', sm: 'block' } }} aria-hidden="true">
				<Typography sx={{ fontWeight: 800, color: 'ink', lineHeight: 1.3 }}>{t('common:assistant.launcherTitle')}</Typography>
				<Typography variant="caption" sx={{ color: 'muted' }}>
					{t('common:assistant.launcherSubtitle')}
				</Typography>
			</Box>
		</ButtonBase>
	);
};
