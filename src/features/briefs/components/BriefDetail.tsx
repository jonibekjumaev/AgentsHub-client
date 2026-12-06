import { type ReactNode, useState } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Link, Skeleton, Stack, Typography } from '@mui/material';
import { ChatBubbleOutline as ChatBubbleOutlineIcon, Schedule as ScheduleIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import { CommentsSection, briefCommentTarget } from '@/features/comments';
import { BriefOffersSection, CreatorOfferCard } from '@/features/offers';
import { BriefStatus } from '@/gql/enums';
import type { BriefDetailQuery as BriefDetailData } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { ErrorState } from '@/shared/ui/ErrorState';
import { NightBand, NightBreadcrumbs, pageCardSx } from '@/shared/ui/page';
import { briefFeed, fonts, radiusPx } from '@/theme/tokens';
import { BriefDetailQuery } from '../graphql/briefs';
import { useBriefViewer } from '../hooks/useBriefViewer';
import { deadlineState } from '../lib/deadline';
import { isDeadlinePassed } from '../lib/detail';
import { DEFAULT_BRIEF_FILTERS, briefsHref } from '../lib/listQuery';
import { BriefContacts } from './BriefContacts';
import { BriefStatusPill, CategoryPill, DeadlineText, Fact, factIconSx } from './feed/briefParts';
import { SaveBriefButton } from './SaveBriefButton';

type Brief = BriefDetailData['getBrief'];
type Author = NonNullable<Brief['memberData']>;

const cardSx = pageCardSx;

const memberHref = (memberId: string) => `/members/${memberId}`;

/**
 * The top of the page, on the night ground of the /briefs band (agentshub-briefs design): breadcrumb, the status
 * and category pills, the title, and when it was posted, how often viewed, when closed.
 */
const DetailBand = ({ brief, past }: { brief: Brief; past: boolean }) => {
	const { t } = useTranslation(['briefs', 'common', 'offers']);
	const format = useFormat();
	const closed = brief.briefStatus === BriefStatus.Closed;

	return (
		<NightBand
			titleId="brief-title"
			title={brief.briefTitle}
			top={
				<NightBreadcrumbs
					label={t('briefs:detail.breadcrumb')}
					items={[
						{
							label: t('common:nav.briefs'),
							href: briefsHref({ ...DEFAULT_BRIEF_FILTERS, tab: closed ? 'closed' : 'open' }),
						},
						{ label: brief.briefTitle },
					]}
				/>
			}
			pills={
				<>
					<BriefStatusPill closed={closed} past={past} />
					<CategoryPill category={brief.briefCategory} />
				</>
			}
			meta={
				<>
					{/* Server and browser may sit in different time zones: the browser's date wins. */}
					<time dateTime={brief.createdAt} suppressHydrationWarning>
						{t('briefs:detail.posted', { date: format.date(brief.createdAt) })}
					</time>{' '}
					· {t('briefs:card.views', { count: brief.briefViews, formatted: format.compact(brief.briefViews) })} ·{' '}
					{t('offers:count', { count: brief.briefOffers })}
					{closed && brief.closedAt && (
						<>
							{' '}
							·{' '}
							<time dateTime={brief.closedAt} suppressHydrationWarning>
								{t('briefs:closedOn', { date: format.date(brief.closedAt) })}
							</time>
						</>
					)}
				</>
			}
		/>
	);
};

/**
 * The aside's first card, the decision a creator makes first: the budget (USD, D-06; "Open to offers" without one,
 * D-04), a passed deadline (D-05), and Save (D-47). meSaved comes from the signed-in viewer query (the server render
 * has no token), the same request that brings the contacts; until it arrives the button is inactive.
 */
const BudgetCard = ({ brief, past }: { brief: Brief; past: boolean }) => {
	const { t } = useTranslation('briefs');
	const format = useFormat();
	const { data } = useBriefViewer(brief._id);
	const fixed = brief.briefBudget !== null && brief.briefBudget !== undefined;

	return (
		<Box sx={{ ...cardSx, gap: 3 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
				<Typography component="h2" sx={{ fontSize: 13, color: 'muted' }}>
					{t('briefs:detail.budget')}
				</Typography>
				<Box component="span" sx={{ px: 2, py: 0.5, borderRadius: radiusPx.pill, bgcolor: 'neutralSoft', fontFamily: fonts.mono, fontSize: 12, color: 'body' }}>
					USD
				</Box>
			</Box>
			<Typography
				sx={{
					fontFamily: fonts.display,
					fontSize: fixed ? 38 : 28,
					lineHeight: 1,
					fontWeight: 800,
					letterSpacing: '-0.03em',
					color: fixed ? 'ink' : 'primary.main',
				}}
			>
				{fixed ? format.price(brief.briefBudget as number, brief.briefCurrency) : t('briefs:budget.open')}
			</Typography>
			<Typography sx={{ fontSize: 14, fontWeight: 600, color: 'body' }}>
				{t(`briefs:feed.budgetType.${fixed ? 'FIXED' : 'OPEN_TO_OFFERS'}`)}
			</Typography>
			{past && (
				<Typography sx={{ fontSize: 13, fontWeight: 700, color: briefFeed.deadline.passed.text }}>
					{t('briefs:detail.deadlinePassed')}
				</Typography>
			)}
			<Box sx={{ mt: 1 }}>
				<SaveBriefButton
					variant="labeled"
					fullWidth
					brief={{ _id: brief._id, briefTitle: brief.briefTitle, memberData: brief.memberData, meSaved: data?.getBrief.meSaved }}
				/>
			</Box>
		</Box>
	);
};

/** The brief itself: the author's text, then the facts row of the feed (deadline, questions). */
const BriefBody = ({ brief, now }: { brief: Brief; now: Date }) => {
	const { t } = useTranslation('briefs');
	const format = useFormat();
	const closed = brief.briefStatus === BriefStatus.Closed;
	const deadline = deadlineState(brief.briefDeadline, now);

	return (
		<Box component="article" aria-labelledby="brief-title" sx={{ ...cardSx, gap: 5 }}>
			{/* Plain text from the author (CLAUDE.md rule 7). */}
			<Typography sx={{ fontSize: 16, lineHeight: 1.7, color: 'body', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
				{brief.briefContent}
			</Typography>
			<Box
				component="dl"
				sx={{ m: 0, pt: 4, borderTop: `1px solid ${briefFeed.rowDivider}`, display: 'flex', flexWrap: 'wrap', columnGap: 5.5, rowGap: 2, fontSize: 14 }}
			>
				<Fact
					icon={<ScheduleIcon sx={factIconSx} />}
					term={t('briefs:feed.facts.deadline')}
					color={closed ? 'body' : briefFeed.deadline[deadline.kind].text}
				>
					<DeadlineText state={deadline} />
				</Fact>
				<Fact icon={<ChatBubbleOutlineIcon sx={factIconSx} />} term={t('briefs:feed.facts.questions')}>
					{brief.briefComments === 0
						? t('briefs:feed.questions.none')
						: t('briefs:feed.questions.count', { count: brief.briefComments, formatted: format.number(brief.briefComments) })}
				</Fact>
			</Box>
		</Box>
	);
};

const PostedBy = ({ brief, author }: { brief: Brief; author: Author }) => {
	const { t } = useTranslation('briefs');
	const name = author.memberFullName || author.memberNick;

	return (
		<Box sx={cardSx}>
			<Typography variant="overline" component="h2">
				{t('briefs:detail.postedBy')}
			</Typography>
			<Stack direction="row" spacing={3} alignItems="center" sx={{ minWidth: 0 }}>
				<Avatar memberId={author._id} name={name} image={author.memberImage} size={48} />
				<Box sx={{ minWidth: 0 }}>
					<Link
						component={NextLink}
						href={memberHref(author._id)}
						aria-label={t('briefs:detail.profile', { nick: author.memberNick })}
						sx={{ color: 'ink', fontWeight: 800, overflowWrap: 'anywhere' }}
					>
						@{author.memberNick}
					</Link>
					<Typography variant="meta">{t('briefs:detail.authorBriefs', { count: author.memberBriefs })}</Typography>
				</Box>
			</Stack>
			<BriefContacts briefId={brief._id} authorId={author._id} />
		</Box>
	);
};

/** The author was deleted (D-38): the API sends memberData null. No profile link, follow or contacts. */
const DeletedAuthorBox = () => {
	const { t } = useTranslation(['briefs', 'common']);
	return (
		<Box sx={cardSx}>
			<Typography variant="overline" component="h2">
				{t('briefs:detail.postedBy')}
			</Typography>
			<Stack direction="row" spacing={3} alignItems="center">
				<Avatar memberId="deleted" name={t('common:deletedMember')} size={48} />
				<Typography sx={{ color: 'muted', fontWeight: 800 }}>{t('common:deletedMember')}</Typography>
			</Stack>
		</Box>
	);
};

/**
 * D-48: a creator's offer card, from the signed-in viewer query (meOffer, meInvited). It renders nothing for anyone
 * but an ACTIVE creator.
 */
const CreatorOffer = ({ brief }: { brief: Brief }) => {
	const viewer = useBriefViewer(brief._id);
	const data = viewer.data?.getBrief;
	return (
		<CreatorOfferCard
			briefId={brief._id}
			briefTitle={brief.briefTitle}
			briefCurrency={brief.briefCurrency}
			briefStatus={brief.briefStatus}
			meOffer={data?.meOffer}
			meInvited={data?.meInvited}
			ready={viewer.viewer === 'member'}
		/>
	);
};

/** D-48: the owner sees the offers on their brief; nobody else does. */
const OwnerOffers = ({ brief }: { brief: Brief }) => {
	const { status, me } = useAuth();
	const isOwner = status === 'member' && Boolean(me && brief.memberData && me._id === brief.memberData._id);
	return isOwner ? <BriefOffersSection briefId={brief._id} /> : null;
};

const DetailSkeleton = () => {
	const { t } = useTranslation('common');
	return (
		<Box role="status" aria-busy="true" aria-label={t('common:status.loading')} sx={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
			<Box sx={{ flex: '999 1 560px', minWidth: 0 }}>
				<Skeleton variant="text" width="70%" sx={{ fontSize: 36 }} aria-hidden="true" />
				<Skeleton variant="rounded" height={84} sx={{ mt: 4 }} aria-hidden="true" />
				<Skeleton variant="rounded" height={180} sx={{ mt: 4 }} aria-hidden="true" />
			</Box>
			<Box sx={{ flex: '1 1 320px', minWidth: 0 }}>
				<Skeleton variant="rounded" height={200} aria-hidden="true" />
			</Box>
		</Box>
	);
};

/**
 * /briefs/[id], in the language of the /briefs feed (agentshub-briefs design): the night band with the pills and
 * the title, the brief and its facts, and an aside with the budget + Save (D-47), the author + contacts and, for a
 * creator, their offer (D-48). The owner sees the offers on the brief above the questions. Public data comes from the SSR cache; contacts, meSaved and the view load
 * after auth; comments load in the browser. A CLOSED brief keeps its page and comments, without the
 * comment box (D-30, §3.8).
 */
export const BriefDetail = ({ briefId }: { briefId: string }) => {
	const { t } = useTranslation(['briefs', 'common']);
	const { data, loading, error, refetch } = useQuery(BriefDetailQuery, { variables: { briefId } });
	const brief = data?.getBrief;

	// One clock for the page: the deadline label and the "passed" state agree.
	const [now] = useState(() => new Date());

	const container = (children: ReactNode) => (
		<Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 4, sm: 6 }, pt: 6, pb: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
			{children}
		</Box>
	);

	if (loading && !brief) return container(<DetailSkeleton />);
	if (!brief) return container(<ErrorState error={error} title={t('briefs:detail.errorTitle')} onRetry={() => void refetch()} />);

	const author = brief.memberData;
	const closed = brief.briefStatus === BriefStatus.Closed;
	// An OPEN brief stays open after its deadline (D-05): shown as "Past deadline", never closed for it.
	const past = !closed && isDeadlinePassed(brief.briefDeadline);

	return (
		<>
			<DetailBand brief={brief} past={past} />
			{container(
				// DOM order = the mobile order: brief, budget + save, author + contacts, questions. From md the aside moves right.
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 340px' },
						gridTemplateRows: { md: 'auto 1fr' },
						columnGap: 8,
						rowGap: 6,
						alignItems: 'start',
					}}
				>
					<BriefBody brief={brief} now={now} />
					<Box
						component="aside"
						sx={{ gridColumn: { md: 2 }, gridRow: { md: '1 / -1' }, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}
					>
						<BudgetCard brief={brief} past={past} />
						{author ? <PostedBy brief={brief} author={author} /> : <DeletedAuthorBox />}
						<CreatorOffer brief={brief} />
					</Box>
					<OwnerOffers brief={brief} />
					<CommentsSection
						target={briefCommentTarget(brief._id)}
						authorId={author?._id}
						canPost={!closed}
						lockedNote={t('briefs:detail.closedComments')}
						placeholder={t('briefs:detail.commentPlaceholder')}
					/>
				</Box>,
			)}
		</>
	);
};
