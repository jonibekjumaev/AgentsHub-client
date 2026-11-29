import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Box, Chip, IconButton, Stack, TextField, Tooltip, Typography } from '@mui/material';
import {
	AutoAwesome as AutoAwesomeIcon,
	Call as CallIcon,
	Close as CloseIcon,
	RestartAlt as RestartAltIcon,
	Send as SendIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { radiusPx, shadows } from '@/theme/tokens';
import type { AssistantState } from '../hooks/useAssistant';
import type { VoiceCallState } from '../hooks/useVoiceCall';
import { ASSISTANT_QUESTION_MAX } from '../lib/assistant';
import { AssistantCallView } from './AssistantCallView';
import { AssistantTurnView } from './AssistantTurnView';

const EXAMPLES = ['example1', 'example2', 'example3'] as const;

type PanelProps = {
	id: string;
	assistant: AssistantState;
	/** D-56: the voice call; null when voice is off or the browser cannot record (no phone button then). */
	call: VoiceCallState | null;
	onClose: () => void;
};

/**
 * The open assistant (D-54): a panel at the bottom right on a wide screen, the whole screen on a phone. Not modal on
 * a wide screen (the page stays usable), so role="dialog" without aria-modal; Escape closes it. Answers are announced
 * through a polite live region; the field gets the focus when the panel opens.
 */
/** Room for the pill below the panel: its 24px offset, its height (about 52px) and a gap. */
const PANEL_BOTTOM = 88;

export const AssistantPanel = ({ id, assistant, call, onClose }: PanelProps) => {
	const { t } = useTranslation('common');
	const titleId = useId();
	const [question, setQuestion] = useState('');
	const inputRef = useRef<HTMLTextAreaElement>(null);
	const logRef = useRef<HTMLDivElement>(null);
	const { turns, pending, remaining, ask, retry, reset } = assistant;
	const inCall = call !== null && call.phase !== 'off';

	// the field gets the focus when the panel opens, and again after a call
	useEffect(() => {
		if (!inCall) inputRef.current?.focus();
	}, [inCall]);

	// the newest turn in view
	const lastTurn = turns[turns.length - 1];
	useEffect(() => {
		const log = logRef.current;
		if (log) log.scrollTop = log.scrollHeight;
	}, [turns.length, lastTurn?.answer, lastTurn?.error]);

	const send = (text: string) => {
		if (!text.trim() || pending) return;
		setQuestion('');
		void ask(text);
	};

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		send(question);
	};

	// Enter sends, Shift+Enter is a new line; not while an input method is composing (Korean)
	const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
			event.preventDefault();
			send(question);
		}
	};

	return (
		<Box
			id={id}
			role="dialog"
			aria-labelledby={titleId}
			onKeyDown={(event) => {
				if (event.key === 'Escape') {
					// Escape hangs up first; a second Escape closes
					if (inCall) call.stop();
					else onClose();
				}
			}}
			sx={{
				position: 'fixed',
				zIndex: (theme) => theme.zIndex.drawer,
				// a wide screen: above the pill at the bottom right, which stays visible and closes it again
				inset: { xs: 0, sm: `auto 24px ${PANEL_BOTTOM}px auto` },
				width: { xs: '100%', sm: 400 },
				height: { xs: '100%', sm: `min(640px, calc(100vh - ${PANEL_BOTTOM + 24}px))` },
				display: 'flex',
				flexDirection: 'column',
				bgcolor: 'surface',
				border: { xs: 0, sm: 1 },
				borderColor: { sm: 'border' },
				borderRadius: { xs: 0, sm: radiusPx.xl },
				boxShadow: shadows.raised,
				overflow: 'hidden',
			}}
		>
			<Stack
				direction="row"
				spacing={2}
				sx={{ alignItems: 'center', px: 4, py: 3, borderBottom: 1, borderColor: 'border' }}
			>
				<AutoAwesomeIcon aria-hidden="true" sx={{ color: 'primary.main' }} />
				<Box sx={{ flex: 1, minWidth: 0 }}>
					<Typography id={titleId} component="h2" sx={{ fontWeight: 800, color: 'ink' }}>
						{t('common:assistant.title')}
					</Typography>
					<Typography variant="caption" sx={{ color: 'muted' }}>
						{t('common:assistant.subtitle')}
					</Typography>
				</Box>
				{call && !inCall && (
					<Tooltip title={t('common:assistant.call.start')}>
						<IconButton
							onClick={call.start}
							aria-label={t('common:assistant.call.start')}
							disabled={pending}
							color="primary"
						>
							<CallIcon />
						</IconButton>
					</Tooltip>
				)}
				{turns.length > 0 && !inCall && (
					<Tooltip title={t('common:assistant.reset')}>
						<IconButton onClick={reset} aria-label={t('common:assistant.reset')} disabled={pending}>
							<RestartAltIcon />
						</IconButton>
					</Tooltip>
				)}
				<IconButton onClick={onClose} aria-label={t('common:assistant.close')}>
					<CloseIcon />
				</IconButton>
			</Stack>

			{inCall ? (
				<AssistantCallView call={call} lastTurn={lastTurn} onNavigate={onClose} />
			) : (
				<>
					<Box ref={logRef} sx={{ flex: 1, overflowY: 'auto', px: 4, py: 4, bgcolor: 'ground' }}>
						{turns.length === 0 ? (
							<Stack spacing={3}>
								<Typography variant="body2" sx={{ color: 'body' }}>
									{t('common:assistant.intro')}
								</Typography>
								<Typography variant="caption" sx={{ color: 'muted', fontWeight: 700 }}>
									{t('common:assistant.examplesLabel')}
								</Typography>
								<Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
									{EXAMPLES.map((key) => (
										<Chip
											key={key}
											label={t(`common:assistant.${key}`)}
											onClick={() => send(t(`common:assistant.${key}`))}
											variant="outlined"
											sx={{ height: 'auto', py: 1, '& .MuiChip-label': { whiteSpace: 'normal' } }}
										/>
									))}
								</Stack>
							</Stack>
						) : (
							<Stack component="ol" spacing={5} aria-live="polite" sx={{ m: 0, p: 0 }}>
								{turns.map((turn) => (
									<AssistantTurnView
										key={turn.id}
										turn={turn}
										pending={pending}
										onRetry={(turnId) => void retry(turnId)}
										onNavigate={onClose}
									/>
								))}
							</Stack>
						)}
					</Box>

					<Box component="form" onSubmit={onSubmit} sx={{ px: 4, pt: 3, pb: 3, borderTop: 1, borderColor: 'border' }}>
						<Stack direction="row" spacing={2} sx={{ alignItems: 'flex-end' }}>
							<TextField
								inputRef={inputRef}
								value={question}
								onChange={(event) => setQuestion(event.target.value)}
								onKeyDown={onKeyDown}
								placeholder={t('common:assistant.placeholder')}
								inputProps={{ maxLength: ASSISTANT_QUESTION_MAX, 'aria-label': t('common:assistant.inputLabel') }}
								multiline
								maxRows={4}
								fullWidth
								size="small"
							/>
							<IconButton
								type="submit"
								color="primary"
								aria-label={t('common:assistant.send')}
								disabled={pending || !question.trim()}
								sx={{ flex: 'none' }}
							>
								<SendIcon />
							</IconButton>
						</Stack>
						{remaining !== null && (
							<Typography variant="caption" sx={{ display: 'block', mt: 1.5, color: 'muted' }}>
								{t('common:assistant.remaining', { count: remaining })}
							</Typography>
						)}
					</Box>
				</>
			)}
		</Box>
	);
};
