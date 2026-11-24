import type { ReactNode } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client';
import { Box, Skeleton, Stack, Typography } from '@mui/material';
import { LockOutlined as LockOutlinedIcon, SearchOff as SearchOffIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import { BriefStatus } from '@/gql/enums';
import { Seo } from '@/shared/layout/Seo';
import { ErrorCode, getErrorCode } from '@/shared/lib/errors';
import { ErrorState } from '@/shared/ui/ErrorState';
import { StatusPage } from '@/shared/ui/StatusPage';
import { radiusPx } from '@/theme/tokens';
import { OwnerBriefQuery } from '../../graphql/myBriefs';
import { EMPTY_BRIEF_FORM, fromBrief, prefillContent, prefillTitle } from '../../lib/briefForm';
import { isObjectId } from '../../lib/detail';
import { MY_BRIEFS_PATH } from '../../lib/myBriefs';
import { BriefForm } from './BriefForm';
import { DashboardHeader } from '@/shared/ui/page';

const PageHeader = ({ current, title, subtitle }: { current: string; title: string; subtitle: string }) => {
	const { t } = useTranslation('briefs');
	return (
		<Box sx={{ mb: 6 }}>
			<DashboardHeader
				crumbs={{ label: t('briefs:detail.breadcrumb'), items: [{ label: t('briefs:mine.title'), href: MY_BRIEFS_PATH }, { label: current }] }}
				title={title}
				subtitle={subtitle}
			/>
		</Box>
	);
};

/** Missing, deleted, malformed id or not yours: the same 404 as a wrong role gets. */
export const BriefNotFound = () => {
	const { t } = useTranslation(['common', 'briefs']);
	return (
		<>
			<Seo title={t('common:errorPages.notFound.title')} noindex />
			<StatusPage
				code="404"
				icon={<SearchOffIcon />}
				title={t('common:errorPages.notFound.title')}
				text={t('common:errorPages.notFound.text')}
				action={{ label: t('briefs:form.backToList'), href: MY_BRIEFS_PATH }}
			/>
		</>
	);
};

const Frame = ({ children }: { children: ReactNode }) => <Box sx={{ maxWidth: 1100 }}>{children}</Box>;

/**
 * /dashboard/briefs/new. `?title=` pre-fills the title (the agents catalog's "Post a brief for …"); `?content=` the
 * description (the AI assistant's draft, D-54).
 */
export const NewBrief = () => {
	const { t } = useTranslation('briefs');
	const { query } = useRouter();
	const title = prefillTitle(query.title);
	const content = prefillContent(query.content);
	return (
		<Frame>
			<Seo title={t('briefs:form.newTitle')} noindex />
			<PageHeader current={t('briefs:form.newCrumb')} title={t('briefs:form.newTitle')} subtitle={t('briefs:form.newSubtitle')} />
			{/* The query arrives after hydration on a static page: a new key starts the form with it. */}
			<BriefForm
				key={`${title}\n${content}`}
				mode="create"
				initialValues={{ ...EMPTY_BRIEF_FORM, briefTitle: title, briefContent: content }}
			/>
		</Frame>
	);
};

/**
 * /dashboard/briefs/[id]/edit. getBrief returns OPEN and CLOSED briefs to everyone, so ownership is
 * checked on memberId: not yours → 404. A CLOSED brief can be edited (§3.7).
 */
export const EditBrief = ({ briefId }: { briefId: string }) => {
	const { t } = useTranslation('briefs');
	const { me } = useAuth();
	const validId = isObjectId(briefId);
	const { data, loading, error, refetch } = useQuery(OwnerBriefQuery, {
		variables: { briefId },
		skip: !validId,
		// Always the stored values: an edit must not start from a stale cache.
		fetchPolicy: 'network-only',
	});

	if (!validId) return <BriefNotFound />;
	if (loading && !data) {
		return (
			<Frame>
				<Stack spacing={4} role="status" aria-busy="true" aria-label={t('briefs:form.loading')}>
					<Skeleton variant="text" width="40%" sx={{ fontSize: 32 }} aria-hidden="true" />
					<Skeleton variant="rounded" height={420} aria-hidden="true" />
				</Stack>
			</Frame>
		);
	}
	if (error && !data) {
		const code = getErrorCode(error);
		if (code === ErrorCode.NotFound || code === ErrorCode.BadRequest) return <BriefNotFound />;
		return <ErrorState error={error} title={t('briefs:form.errors.loadFailed')} onRetry={() => void refetch()} />;
	}

	const brief = data?.getBrief;
	if (!brief || !me || brief.memberId !== me._id || brief.briefStatus === BriefStatus.Delete) return <BriefNotFound />;

	return (
		<Frame>
			<Seo title={t('briefs:form.editTitle', { title: brief.briefTitle })} noindex />
			<PageHeader
				current={brief.briefTitle}
				title={t('briefs:form.editTitle', { title: brief.briefTitle })}
				subtitle={t('briefs:form.editSubtitle')}
			/>
			{brief.briefStatus === BriefStatus.Closed && (
				<Stack
					direction="row"
					spacing={3}
					sx={{ mb: 6, p: 4, borderRadius: radiusPx.md, bgcolor: 'neutralSoft', color: 'bodySoft', alignItems: 'flex-start' }}
				>
					<LockOutlinedIcon aria-hidden="true" fontSize="small" sx={{ mt: 0.25 }} />
					<Typography variant="body2" sx={{ color: 'inherit' }}>
						{t('briefs:form.closedNote')}
					</Typography>
				</Stack>
			)}
			{/* key: a different brief (or a fresh load) starts a fresh form. */}
			<BriefForm key={`${brief._id}-${brief.updatedAt}`} mode="edit" briefId={brief._id} initialValues={fromBrief(brief)} />
		</Frame>
	);
};
