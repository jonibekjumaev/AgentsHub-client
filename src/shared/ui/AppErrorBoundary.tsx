import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { ErrorOutline as ErrorOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { isChunkLoadError, reloadOnceForChunk, reportClientError } from '@/shared/lib/clientErrors';
import { colors, fonts, radiusPx } from '@/theme/tokens';

/** D-72: what a visitor sees instead of a black "Application error" screen. */
export const CrashScreen = () => {
	const { t } = useTranslation('common');
	return (
		<Box
			role="alert"
			sx={{ minHeight: '70vh', display: 'grid', placeItems: 'center', px: 5, py: 12, bgcolor: 'ground' }}
		>
			<Box sx={{ maxWidth: 460, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
				<Box
					aria-hidden="true"
					sx={{
						width: 56,
						height: 56,
						display: 'grid',
						placeItems: 'center',
						borderRadius: radiusPx.lg,
						bgcolor: 'accentSoft',
						color: 'primary.main',
					}}
				>
					<ErrorOutlineIcon />
				</Box>
				<Typography component="h1" sx={{ fontSize: 24, fontWeight: 800, color: 'ink' }}>
					{t('common:crash.title')}
				</Typography>
				<Typography sx={{ fontSize: 15, lineHeight: 1.6, color: 'bodySoft' }}>{t('common:crash.text')}</Typography>
				<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
					<Button variant="contained" onClick={() => window.location.reload()}>
						{t('common:crash.reload')}
					</Button>
					{/* a full load, not client routing: the app state that crashed is thrown away */}
					<Button variant="outlined" href="/">
						{t('common:errorPages.home')}
					</Button>
				</Box>
			</Box>
		</Box>
	);
};

/**
 * D-72: the crash screen for a crash above the theme (Apollo, auth, chat providers in _app). Plain elements with
 * inline styles: MUI's theme, Emotion's cache or the fonts may be what broke, so nothing here depends on them.
 */
export const BareCrashScreen = () => {
	const { t } = useTranslation('common');
	const button = {
		display: 'inline-block',
		padding: '10px 18px',
		borderRadius: radiusPx.md,
		fontSize: 15,
		fontWeight: 700,
		fontFamily: 'inherit',
		textDecoration: 'none',
		cursor: 'pointer',
	} as const;
	return (
		<main
			role="alert"
			style={{
				minHeight: '100vh',
				display: 'grid',
				placeItems: 'center',
				padding: 24,
				background: colors.ground,
				color: colors.ink,
				fontFamily: fonts.sans,
				textAlign: 'center',
			}}
		>
			<div style={{ maxWidth: 460 }}>
				<h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 12px' }}>{t('common:crash.title')}</h1>
				<p style={{ fontSize: 15, lineHeight: 1.6, color: colors.bodySoft, margin: '0 0 24px' }}>
					{t('common:crash.text')}
				</p>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
					<button
						type="button"
						onClick={() => window.location.reload()}
						style={{ ...button, border: 0, background: colors.accent, color: colors.white }}
					>
						{t('common:crash.reload')}
					</button>
					{/* a full load on purpose: the app that crashed can't route */}
					{/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
					<a href="/" style={{ ...button, border: `1px solid ${colors.border}`, background: colors.surface, color: colors.ink }}>
						{t('common:errorPages.home')}
					</a>
				</div>
			</div>
		</main>
	);
};

type Props = {
	children: ReactNode;
	/** Shown when the children crash; the crash screen by default, null to just drop a widget. */
	fallback?: ReactNode;
	/** A change (the route) clears a caught crash, so moving to another page renders it again. */
	resetKey?: string;
};

type State = { failed: boolean; resetKey?: string };

/**
 * D-72: catches a render crash below it. A chunk gone after a deploy reloads the page once; anything else is
 * reported to the API and replaced by the fallback, instead of Next.js's bare "Application error" screen.
 */
export class AppErrorBoundary extends Component<Props, State> {
	public state: State = { failed: false, resetKey: this.props.resetKey };

	public static getDerivedStateFromError(): Partial<State> {
		return { failed: true };
	}

	public static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
		return props.resetKey !== state.resetKey ? { failed: false, resetKey: props.resetKey } : null;
	}

	public componentDidCatch(error: Error, info: ErrorInfo): void {
		if (isChunkLoadError(error) && reloadOnceForChunk()) return;
		const withComponents = new Error(error.message);
		withComponents.name = error.name;
		withComponents.stack = `${error.stack ?? ''}\n--- components:${info.componentStack ?? ''}`;
		reportClientError(withComponents, 'boundary');
	}

	public render(): ReactNode {
		if (this.state.failed) return this.props.fallback === undefined ? <CrashScreen /> : this.props.fallback;
		return this.props.children;
	}
}
