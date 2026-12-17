import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, Typography } from '@mui/material';
import { ArrowForwardRounded as ArrowForwardRoundedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { agentGridSx } from '@/features/agents';
import { CreatorsCatalogQuery, memberHref } from '@/features/creators';
import { FollowButton } from '@/features/follows';
import type { CatalogCreatorFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { RankBadge } from '@/shared/ui/RankBadge';
import { home } from '@/theme/tokens';
import { useInView } from '../hooks/useInView';
import { topCreatorsVariables } from '../lib/home';
import { Reveal, SectionTitle, displaySx, focusRingSx, frameSx, outlineButtonSx, revealSx } from './kit';

const Stat = ({ value, label }: { value: string; label: string }) => (
	<span>
		<Box component="b" sx={{ color: 'ink', fontWeight: 700 }}>
			{value}
		</Box>{' '}
		{label}
	</span>
);

type CardProps = { creator: CatalogCreatorFragment; index: number; inView: boolean };

/** One creator: avatar, name and nick, the nightly rank, two lines of bio, agents and followers, Follow. */
const TopCreatorCard = ({ creator, index, inView }: CardProps) => {
	const { t } = useTranslation('home');
	const format = useFormat();
	const name = creator.memberFullName || creator.memberNick;
	const agents = creator.memberActiveProducts ?? 0;

	return (
		<Box
			component="li"
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: 3.5,
				p: 5,
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				borderRadius: home.radius.card,
				...revealSx(inView, index),
			}}
		>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
				<Avatar memberId={creator._id} name={name} image={creator.memberImage} size={48} radius={14} />
				<Box sx={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
					<Typography
						variant="h3"
						sx={{ fontSize: 18, lineHeight: 1.2, ...displaySx, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
					>
						<Box
							component={NextLink}
							href={memberHref(creator._id)}
							sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' }, ...focusRingSx }}
						>
							{name}
						</Box>
					</Typography>
					<Typography
						component="span"
						sx={{ fontSize: 13, color: 'muted', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
					>
						@{creator.memberNick}
					</Typography>
				</Box>
				{creator.memberRankPosition ? (
					<Box component="span" aria-label={t('home:creators.position', { position: creator.memberRankPosition })} sx={{ flex: 'none' }}>
						<RankBadge rank={creator.memberRankPosition} />
					</Box>
				) : null}
			</Box>
			{creator.memberDesc && (
				<Typography
					sx={{
						fontSize: 14,
						lineHeight: 1.5,
						color: 'bodySoft',
						whiteSpace: 'pre-line',
						display: '-webkit-box',
						WebkitLineClamp: 2,
						WebkitBoxOrient: 'vertical',
						overflow: 'hidden',
					}}
				>
					{creator.memberDesc}
				</Typography>
			)}
			<Box
				sx={{
					mt: 'auto',
					pt: 3,
					borderTop: 1,
					borderColor: 'borderSoft',
					display: 'flex',
					flexWrap: 'wrap',
					alignItems: 'center',
					justifyContent: 'space-between',
					gap: 2.5,
				}}
			>
				<Box component="span" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1, fontSize: 13, color: 'bodySoft' }}>
					<Stat value={format.compact(agents)} label={t('home:creators.agents', { count: agents })} />
					<Stat
						value={format.compact(creator.memberFollowers)}
						label={t('home:creators.followers', { count: creator.memberFollowers })}
					/>
				</Box>
				<FollowButton memberId={creator._id} nick={creator.memberNick} size="small" />
			</Box>
		</Box>
	);
};

/**
 * "Top Creators", after "How it works": the eight best-ranked creators, two rows of four (the agents' grid).
 * The list is in the build-time cache (pages/index getStaticProps). Nothing to show, or the list failed → the
 * block is left out: the rest of the page does not depend on it.
 */
export const TopCreators = () => {
	const { t } = useTranslation('home');
	const { data } = useQuery(CreatorsCatalogQuery, { variables: topCreatorsVariables() });
	const { ref, inView } = useInView<HTMLOListElement>();
	const creators = data?.getCreators.list ?? [];
	if (creators.length === 0) return null;

	return (
		<Box
			component="section"
			aria-labelledby="home-creators"
			sx={{ ...frameSx, pb: { xs: 14, md: 18 }, display: 'flex', flexDirection: 'column', gap: 7 }}
		>
			<Reveal sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 5 }}>
				<SectionTitle id="home-creators" sx={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
					{t('home:creators.title')}
				</SectionTitle>
				<Button
					component={NextLink}
					href="/creators"
					variant="outlined"
					endIcon={<ArrowForwardRoundedIcon aria-hidden="true" />}
					sx={{ ...outlineButtonSx, ...focusRingSx }}
				>
					{t('home:creators.all')}
				</Button>
			</Reveal>
			<Box ref={ref} component="ol" aria-labelledby="home-creators" sx={agentGridSx}>
				{creators.map((creator, index) => (
					<TopCreatorCard key={creator._id} creator={creator} index={index} inView={inView} />
				))}
			</Box>
		</Box>
	);
};
