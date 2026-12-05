import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Box, Button, CircularProgress, Link, Stack, Typography } from '@mui/material';
import { ErrorOutline as ErrorOutlineIcon, MailOutline as MailOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import { SEARCH_TEXT_MAX, agentsHref, parseAgentFilters } from '@/features/agents';
import { canPostBrief, newBriefHref } from '@/features/briefs';
import { SUPPORT_EMAIL, supportMailto } from '@/shared/lib/contact';
import { toErrorKey } from '@/shared/lib/errors';
import { radiusPx } from '@/theme/tokens';
import { loginHref, type AssistantAnswer, type AssistantTurn } from '../lib/assistant';
import { AssistantPickRow } from './AssistantPickRow';

type TurnProps = {
	turn: AssistantTurn;
	pending: boolean;
	onRetry: (turnId: number) => void;
	/** A link inside the answer was followed: the widget closes (on a phone the panel covers the page). */
	onNavigate: () => void;
};

const Bubble = ({ children }: { children: string }) => (
	<Box
		sx={{
			alignSelf: 'flex-end',
			maxWidth: '85%',
			px: 3.5,
			py: 2.5,
			bgcolor: 'accentSoft',
			color: 'ink',
			borderRadius: radiusPx.lg,
			whiteSpace: 'pre-line',
			overflowWrap: 'anywhere',
		}}
	>
		<Typography variant="body2">{children}</Typography>
	</Box>
);

/** The text above the picks: the model's answer, or our own line for a search-only answer. */
const answerText = (answer: AssistantAnswer, t: (key: string) => string): string => {
	if (answer.status === 'SEARCH_ONLY') {
		return answer.picks.length ? t('common:assistant.searchOnly') : t('common:assistant.noPicks');
	}
	return answer.answer;
};

/**
 * D-60: only a person can help (a lost password, a dispute, a bug, a question the assistant has no facts for). The
 * address comes from the site, never from the model; the question is already in the email.
 */
const SupportCard = ({ question }: { question: string }) => {
	const { t } = useTranslation('common');
	const href = supportMailto(t('common:assistant.supportSubject'), t('common:assistant.supportBody', { question }));

	return (
		<Stack spacing={1.5} sx={{ alignItems: 'flex-start', p: 3, border: 1, borderColor: 'accentBorder', borderRadius: radiusPx.md }}>
			<Typography variant="body2">{t('common:assistant.supportIntro')}</Typography>
			<Link
				href={href}
				underline="hover"
				variant="body2"
				aria-label={`${t('common:assistant.supportLink')}: ${SUPPORT_EMAIL}`}
				sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontWeight: 700, overflowWrap: 'anywhere' }}
			>
				<MailOutlineIcon aria-hidden="true" sx={{ fontSize: 18 }} />
				{SUPPORT_EMAIL}
			</Link>
		</Stack>
	);
};

const Answer = ({ turn, answer, onNavigate }: { turn: AssistantTurn; answer: AssistantAnswer; onNavigate: () => void }) => {
	const { t } = useTranslation('common');
	const { asPath } = useRouter();
	const { status, me } = useAuth();

	if (answer.status === 'LIMIT_REACHED') {
		return (
			<Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
				<Typography variant="body2">
					{t(answer.loginRequired ? 'common:assistant.limitGuest' : 'common:assistant.limitMember')}
				</Typography>
				{answer.loginRequired && (
					<Button component={NextLink} href={loginHref(asPath)} onClick={onNavigate} variant="contained" size="small">
						{t('common:assistant.login')}
					</Button>
				)}
			</Stack>
		);
	}

	const brief = answer.brief;
	const showBrief = Boolean(brief) && canPostBrief(status, me?.memberType);
	const briefHref = brief ? newBriefHref(brief.title, brief.content) : '';

	return (
		<Stack spacing={3}>
			<Typography variant="body2" sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
				{answerText(answer, t)}
			</Typography>
			{answer.picks.length > 0 && (
				<Stack component="ul" spacing={2} sx={{ listStyle: 'none', m: 0, p: 0 }} aria-label={t('common:assistant.picksLabel')}>
					{answer.picks.map((pick) => (
						<AssistantPickRow key={pick.product._id} pick={pick} onNavigate={onNavigate} />
					))}
				</Stack>
			)}
			{answer.picks.length > 0 && !answer.outOfScope && !answer.needsDetails && (
				<Link
					component={NextLink}
					href={agentsHref(parseAgentFilters({ q: turn.question.slice(0, SEARCH_TEXT_MAX) }))}
					onClick={onNavigate}
					underline="hover"
					variant="body2"
					sx={{ fontWeight: 700, alignSelf: 'flex-start' }}
				>
					{t('common:assistant.seeAll')}
				</Link>
			)}
			{answer.contactSupport && <SupportCard question={turn.question} />}
			{showBrief && brief && (
				<Stack spacing={2} sx={{ alignItems: 'flex-start', p: 3, border: 1, borderColor: 'accentBorder', borderRadius: radiusPx.md }}>
					<Typography variant="body2">{t('common:assistant.briefIntro')}</Typography>
					<Button
						component={NextLink}
						href={status === 'member' ? briefHref : loginHref(briefHref)}
						onClick={onNavigate}
						variant="outlined"
						size="small"
					>
						{t('common:assistant.postBrief')}
					</Button>
				</Stack>
			)}
		</Stack>
	);
};

/** One question and its answer, a pending line, or an error with a retry. */
export const AssistantTurnView = ({ turn, pending, onRetry, onNavigate }: TurnProps) => {
	const { t } = useTranslation(['common', 'errors']);

	return (
		<Stack component="li" spacing={2.5} sx={{ listStyle: 'none' }}>
			<Bubble>{turn.question}</Bubble>
			{turn.answer ? (
				<Answer turn={turn} answer={turn.answer} onNavigate={onNavigate} />
			) : turn.error ? (
				<Stack
					role="alert"
					direction="row"
					spacing={2}
					sx={{ alignItems: 'flex-start', p: 3, bgcolor: 'dangerSoft', color: 'dangerInk', borderRadius: radiusPx.md }}
				>
					<ErrorOutlineIcon aria-hidden="true" sx={{ fontSize: 20, mt: 0.25 }} />
					<Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
						<Typography variant="body2" sx={{ color: 'inherit' }}>
							{t(toErrorKey(turn.error))}
						</Typography>
						<Button size="small" onClick={() => onRetry(turn.id)} disabled={pending} sx={{ color: 'inherit', px: 0 }}>
							{t('common:assistant.retry')}
						</Button>
					</Stack>
				</Stack>
			) : (
				<Stack role="status" direction="row" spacing={2} sx={{ alignItems: 'center', color: 'muted' }}>
					<CircularProgress size={16} aria-hidden="true" />
					<Typography variant="body2" sx={{ color: 'inherit' }}>
						{t('common:assistant.thinking')}
					</Typography>
				</Stack>
			)}
		</Stack>
	);
};
