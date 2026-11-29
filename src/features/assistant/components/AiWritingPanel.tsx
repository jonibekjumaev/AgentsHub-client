import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Button, CircularProgress, IconButton, Stack, Typography } from '@mui/material';
import { AutoAwesome as AutoAwesomeIcon, Close as CloseIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { AiWritingStatus } from '@/gql/enums';
import { FormTextField } from '@/shared/ui/FormField';
import { useToast } from '@/shared/ui/toast';
import { visuallyHidden } from '@/shared/ui/visuallyHidden';
import { home, radiusPx } from '@/theme/tokens';
import { AI_NOTES_MAX, canDraft, writingStatusKey, type AiWritingKind } from '../lib/aiWriting';

export type AiWritingResult<D> = { status: AiWritingStatus; draft: D | null; remainingToday: number };

type AiWritingPanelProps<D> = {
	kind: AiWritingKind;
	/** Asks the API for a draft from the notes; throws on a network or GraphQL error. */
	generate: (notes: string) => Promise<AiWritingResult<D>>;
	/** The draft as the owner will see it in the form. */
	renderDraft: (draft: D) => ReactNode;
	/** Puts the draft into the form's fields (never submits). */
	onUse: (draft: D) => void;
};

type Outcome<D> =
	| { kind: 'idle' }
	| { kind: 'loading' }
	| { kind: 'draft'; draft: D }
	| { kind: 'message'; key: string }
	| { kind: 'error' };

/**
 * D-58 "Write with AI", at the top of the brief and agent forms. Collapsed it is one line with a button;
 * open, the owner writes a few rough sentences, gets a draft, reads it, and either puts it into the form
 * or asks again. What the form already holds is sent along (by `generate`), so "Try again" improves it.
 * Buttons are type="button": the panel sits inside the form and must never submit it.
 */
export const AiWritingPanel = <D,>({ kind, generate, renderDraft, onUse }: AiWritingPanelProps<D>) => {
	const { t } = useTranslation('common');
	const toast = useToast();
	const ids = { panel: useId(), title: useId(), notes: useId() };
	const toggleRef = useRef<HTMLButtonElement>(null);
	const notesRef = useRef<HTMLTextAreaElement>(null);
	const [open, setOpen] = useState(false);
	const [notes, setNotes] = useState('');
	const [outcome, setOutcome] = useState<Outcome<D>>({ kind: 'idle' });
	const [remaining, setRemaining] = useState<number | null>(null);
	const loading = outcome.kind === 'loading';

	useEffect(() => {
		if (open) notesRef.current?.focus();
	}, [open]);

	const close = () => {
		setOpen(false);
		setOutcome({ kind: 'idle' });
		// The toggle comes back in place of the panel; keep the keyboard where it was.
		requestAnimationFrame(() => toggleRef.current?.focus());
	};

	const write = async () => {
		if (!canDraft(notes) || loading) return;
		setOutcome({ kind: 'loading' });
		try {
			const result = await generate(notes);
			setRemaining(result.remainingToday);
			if (result.status === AiWritingStatus.Drafted && result.draft) {
				setOutcome({ kind: 'draft', draft: result.draft });
				return;
			}
			setOutcome({
				kind: 'message',
				key: writingStatusKey(result.status) ?? 'common:assistant.writing.status.unclear',
			});
		} catch {
			setOutcome({ kind: 'error' });
		}
	};

	const use = (draft: D) => {
		onUse(draft);
		toast.success(t('common:assistant.writing.used'));
		close();
	};

	if (!open) {
		return (
			<Box
				sx={{
					display: 'flex',
					flexWrap: 'wrap',
					alignItems: 'center',
					gap: 3,
					px: 4,
					py: 3.5,
					bgcolor: 'accentSoft',
					border: 1,
					borderColor: 'accentBorder',
					borderRadius: home.radius.card,
				}}
			>
				<AutoAwesomeIcon aria-hidden="true" sx={{ color: 'primary.main', fontSize: 22 }} />
				<Box sx={{ flex: '1 1 220px', minWidth: 0 }}>
					<Typography sx={{ fontWeight: 700, color: 'ink', fontSize: 15 }}>
						{t('common:assistant.writing.title')}
					</Typography>
					<Typography variant="body2" sx={{ color: 'bodySoft' }}>
						{t(`common:assistant.writing.${kind}.teaser`)}
					</Typography>
				</Box>
				<Button
					ref={toggleRef}
					type="button"
					variant="contained"
					startIcon={<AutoAwesomeIcon />}
					aria-expanded={false}
					aria-controls={ids.panel}
					onClick={() => setOpen(true)}
				>
					{t('common:assistant.writing.open')}
				</Button>
			</Box>
		);
	}

	return (
		<Box
			id={ids.panel}
			role="region"
			aria-labelledby={ids.title}
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: 4,
				p: 5,
				bgcolor: 'accentSoft',
				border: 1,
				borderColor: 'accentBorder',
				borderRadius: home.radius.card,
			}}
		>
			<Stack direction="row" alignItems="center" spacing={2}>
				<AutoAwesomeIcon aria-hidden="true" sx={{ color: 'primary.main', fontSize: 22 }} />
				<Typography id={ids.title} component="h2" sx={{ flex: 1, fontWeight: 700, color: 'ink', fontSize: 16 }}>
					{t('common:assistant.writing.title')}
				</Typography>
				<IconButton type="button" size="small" aria-label={t('common:assistant.writing.close')} onClick={close}>
					<CloseIcon fontSize="small" />
				</IconButton>
			</Stack>

			<Box sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'surface' } }}>
				<FormTextField
					id={ids.notes}
					label={t(`common:assistant.writing.${kind}.notesLabel`)}
					hint={t(`common:assistant.writing.${kind}.notesHint`)}
					value={notes}
					onChange={(event) => setNotes(event.target.value)}
					maxLength={AI_NOTES_MAX}
					placeholder={t(`common:assistant.writing.${kind}.placeholder`)}
					inputRef={notesRef}
					disabled={loading}
					multiline
					minRows={3}
				/>
			</Box>

			<Stack direction="row" alignItems="center" spacing={3} useFlexGap flexWrap="wrap">
				<Button
					type="button"
					// With a draft on screen, "Use this draft" is the main action.
					variant={outcome.kind === 'draft' ? 'outlined' : 'contained'}
					onClick={write}
					disabled={!canDraft(notes) || loading}
					aria-busy={loading || undefined}
				>
					{t(outcome.kind === 'draft' ? 'common:assistant.writing.again' : 'common:assistant.writing.write')}
				</Button>
				{remaining !== null && (
					<Typography variant="caption" sx={{ color: 'muted' }}>
						{t('common:assistant.writing.remaining', { count: remaining })}
					</Typography>
				)}
			</Stack>

			{/* Progress, messages and the new draft are announced; the draft itself is read in place. */}
			<Box role="status" aria-live="polite">
				{loading && (
					<Stack direction="row" alignItems="center" spacing={2} sx={{ color: 'bodySoft' }}>
						<CircularProgress size={18} aria-hidden="true" />
						<Typography variant="body2">{t('common:assistant.writing.loading')}</Typography>
					</Stack>
				)}
				{outcome.kind === 'message' && (
					<Typography variant="body2" sx={{ color: 'ink' }}>
						{t(outcome.key)}
					</Typography>
				)}
				{outcome.kind === 'error' && (
					<Typography variant="body2" sx={{ color: 'error.main' }}>
						{t('common:assistant.writing.status.failed')}
					</Typography>
				)}
				{outcome.kind === 'draft' && (
					<Box component="span" sx={visuallyHidden}>
						{t('common:assistant.writing.ready')}
					</Box>
				)}
			</Box>

			{outcome.kind === 'draft' && (
				<Box sx={{ p: 4, bgcolor: 'surface', border: 1, borderColor: 'border', borderRadius: radiusPx.md }}>
					<Typography variant="overline" component="h3" sx={{ display: 'block', mb: 2 }}>
						{t('common:assistant.writing.draftLabel')}
					</Typography>
					{renderDraft(outcome.draft)}
					<Stack direction="row" spacing={3} useFlexGap flexWrap="wrap" sx={{ mt: 4 }}>
						<Button type="button" variant="contained" onClick={() => use(outcome.draft)}>
							{t('common:assistant.writing.use')}
						</Button>
					</Stack>
					<Typography variant="caption" component="p" sx={{ mt: 2 }}>
						{t('common:assistant.writing.useNote')}
					</Typography>
				</Box>
			)}
		</Box>
	);
};
