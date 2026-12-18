import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTranslation } from 'next-i18next';
import {
	BriefBudget,
	BriefDeadline,
	BriefsListQuery,
	LiveBadge,
	OpenBriefStatsQuery,
	POST_BRIEF_HREF,
	briefHref,
} from '@/features/briefs';
import type { BriefCardFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { colors, home } from '@/theme/tokens';
import { canPostBriefFrom, useHomeAudience } from '../lib/audience';
import { latestBriefsVariables } from '../lib/home';
import { Reveal, SectionTitle, categoryTint, focusRingSx, frameSx, outlineButtonSx } from './kit';

/** One open brief: status, category, title, one line of the text, who and when; budget and deadline on the right. */
const BriefItem = ({ brief, index }: { brief: BriefCardFragment; index: number }) => {
	const { t } = useTranslation(['home', 'briefs', 'common']);
	const format = useFormat();
	const [tint, ink] = categoryTint(brief.briefCategory);

	return (
		<Reveal component="li" delay={index * 0.1}>
			<Box
				component={NextLink}
				href={briefHref(brief._id)}
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'minmax(0, 1fr) auto' },
					alignItems: 'center',
					gap: { xs: 3, sm: '8px 28px' },
					px: { xs: 5, sm: 5.5 },
					py: 4.5,
					borderRadius: '18px',
					bgcolor: 'surface',
					border: 1,
					borderColor: 'border',
					color: 'ink',
					textDecoration: 'none',
					transition: 'border-color 160ms, box-shadow 160ms',
					'&:hover': { borderColor: 'accentBorder', boxShadow: '0 10px 26px rgba(55, 48, 163, 0.08)' },
					...focusRingSx,
				}}
			>
				<Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, minWidth: 0 }}>
					<Box component="span" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
						<Box
							component="span"
							sx={{
								display: 'flex',
								alignItems: 'center',
								gap: 1.5,
								fontSize: 12.5,
								fontWeight: 700,
								color: 'success.main',
							}}
						>
							<Box
								component="span"
								aria-hidden="true"
								sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'success.main' }}
							/>
							{t('home:briefs.open')}
						</Box>
						<Box
							component="span"
							sx={{
								px: 2.25,
								py: 0.75,
								borderRadius: '999px',
								bgcolor: tint,
								fontSize: 12,
								fontWeight: 700,
								color: ink,
							}}
						>
							{t(`common:enums.AgentCategory.${brief.briefCategory}`)}
						</Box>
					</Box>
					<Box
						component="span"
						sx={{ mt: 0.5, fontSize: 18, fontWeight: 800, letterSpacing: '-0.01em', overflowWrap: 'anywhere' }}
					>
						{brief.briefTitle}
					</Box>
					<Box
						component="span"
						sx={{ fontSize: 14, color: 'bodySoft', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
					>
						{brief.briefContent}
					</Box>
					<Box
						component="span"
						sx={{ mt: 0.5, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1, fontSize: 12.5, color: 'muted' }}
					>
						{brief.memberData && <span>@{brief.memberData.memberNick}</span>}
						<time dateTime={brief.createdAt} suppressHydrationWarning>
							{format.relative(brief.createdAt)}
						</time>
						<span>
							{brief.briefComments
								? t('briefs:card.comments', {
										count: brief.briefComments,
										formatted: format.number(brief.briefComments),
								  })
								: t('home:briefs.noComments')}
						</span>
					</Box>
				</Box>
				<Box
					component="span"
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: { xs: 'flex-start', sm: 'flex-end' },
						gap: 1,
						textAlign: { sm: 'right' },
					}}
				>
					<BriefBudget budget={brief.briefBudget} currency={brief.briefCurrency} size={22} />
					<BriefDeadline brief={brief} />
				</Box>
			</Box>
		</Reveal>
	);
};

/**
 * "Businesses are asking for": the newest briefs a creator can still answer (open, not past the deadline), as a
 * plain list. It ends with an invitation to post one, which is all that shows when no brief is open.
 */
export const BriefsList = () => {
	const { t } = useTranslation('home');
	// the "post yours" row is for guests and USERs: a creator can't post a brief
	const posts = canPostBriefFrom(useHomeAudience());
	const { data } = useQuery(BriefsListQuery, { variables: latestBriefsVariables() });
	const stats = useQuery(OpenBriefStatsQuery);
	const briefs = data?.getBriefs.list ?? [];

	return (
		<Box
			component="section"
			aria-labelledby="home-briefs"
			sx={{ ...frameSx, pb: { xs: 14, md: 18 }, display: 'flex', flexDirection: 'column', gap: 6.5 }}
		>
			<Reveal
				sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3.5 }}
			>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
					<SectionTitle id="home-briefs" sx={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
						{t('home:briefs.title')}
					</SectionTitle>
					<LiveBadge stats={stats.data?.getOpenBriefStats} tone="light" />
				</Box>
				<Button component={NextLink} href="/briefs" variant="outlined" sx={{ ...outlineButtonSx, ...focusRingSx }}>
					{t('home:briefs.all')}
				</Button>
			</Reveal>
			<Box
				component="ul"
				aria-label={t('home:briefs.listLabel')}
				sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 3 }}
			>
				{briefs.map((brief, index) => (
					<BriefItem key={brief._id} brief={brief} index={index} />
				))}
				{posts && (
					<Reveal
						component="li"
						delay={briefs.length * 0.1}
						sx={{
							display: 'flex',
							flexWrap: 'wrap',
							alignItems: 'center',
							justifyContent: 'space-between',
							gap: '14px 24px',
							px: { xs: 5, sm: 5.5 },
							py: 4.5,
							border: `1.5px dashed ${home.dashedBorder}`,
							borderRadius: '18px',
							bgcolor: alpha(colors.accentSoft, 0.55),
						}}
					>
						<Box>
							<Typography component="h3" sx={{ fontSize: 16, fontWeight: 800, color: 'ink' }}>
								{t('home:briefs.invite.title')}
							</Typography>
							<Typography sx={{ fontSize: 14, color: 'bodySoft' }}>{t('home:briefs.invite.text')}</Typography>
						</Box>
						<Button component={NextLink} href={POST_BRIEF_HREF} sx={{ minHeight: 42, px: 5, ...focusRingSx }}>
							{t('home:hero.postBrief')}
						</Button>
					</Reveal>
				)}
			</Box>
		</Box>
	);
};
