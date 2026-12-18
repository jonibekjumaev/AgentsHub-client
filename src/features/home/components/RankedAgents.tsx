import { useState } from 'react';
import NextLink from 'next/link';
import { useQuery } from '@apollo/client';
import { Box, Button, ButtonBase, Skeleton, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { ArrowForwardRounded as ArrowForwardRoundedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { AgentCard, agentGridSx, agentsHref, parseAgentFilters } from '@/features/agents';
import type { HomeAgentFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { ErrorState } from '@/shared/ui/ErrorState';
import { colors, home } from '@/theme/tokens';
import { HomeAgentsQuery } from '../graphql/home';
import { useInView } from '../hooks/useInView';
import { canSellFrom, sellHrefFor, useHomeAudience } from '../lib/audience';
import { HOME_AGENT_TABS, homeAgentsVariables, type HomeAgentTab } from '../lib/home';
import { Reveal, SectionTitle, focusRingSx, frameSx, outlineButtonSx, revealSx } from './kit';

/** Columns of the grid on a wide screen: a short list gets one invitation card to fill its last row. */
const GRID_COLUMNS = 4;

type ItemProps = { agent: HomeAgentFragment; index: number; showPosition: boolean; inView: boolean };

/** One list item: the shared AgentCard, with its position on the ranked list, revealed in order. */
const RankedAgentItem = ({ agent, index, showPosition, inView }: ItemProps) => (
	<Box component="li" sx={{ display: 'flex', minWidth: 0, ...revealSx(inView, index) }}>
		<AgentCard agent={agent} headingLevel="h3" rank={showPosition ? index + 1 : undefined} />
	</Box>
);

/** A short list ends with this card: an invitation to list an agent, in the empty grid spot. */
const SlotCard = ({ tab, href }: { tab: HomeAgentTab; href: string }) => {
	const { t } = useTranslation('home');
	return (
		<Box
			component="li"
			sx={{
				minHeight: 250,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 2,
				p: 7,
				textAlign: 'center',
				border: `1.5px dashed ${home.dashedBorder}`,
				borderRadius: home.radius.card,
				bgcolor: alpha(colors.accentSoft, 0.55),
			}}
		>
			<Typography variant="h3" sx={{ fontSize: 20, fontWeight: 700 }}>
				{t(tab === 'free' ? 'home:agents.slot.free' : 'home:agents.slot.any')}
			</Typography>
			<Typography sx={{ maxWidth: 260, fontSize: 14, color: 'bodySoft' }}>{t('home:agents.slot.text')}</Typography>
			<Button component={NextLink} href={href} sx={{ mt: 2, minHeight: 42, px: 5, ...focusRingSx }}>
				{t('home:sellAgent')}
			</Button>
		</Box>
	);
};

/**
 * "Top Agents", right under the hero: the real agents come before any explanation. Three lists (top, newest,
 * free), eight cards each (two rows of four); positions only on the ranked list.
 */
export const RankedAgents = () => {
	const { t } = useTranslation('home');
	const format = useFormat();
	const [tab, setTab] = useState<HomeAgentTab>('top');
	// the "list your agent" invitations are for guests and creators only
	const audience = useHomeAudience();
	const sells = canSellFrom(audience);
	// All three lists are in the build-time cache; switching only reads it.
	const { data, loading, error, refetch } = useQuery(HomeAgentsQuery, { variables: homeAgentsVariables(tab) });
	// The unfiltered list's total names the "all agents" button on every tab.
	const all = useQuery(HomeAgentsQuery, { variables: homeAgentsVariables('top') });
	const total = all.data?.getProducts.metaCounter?.[0]?.total ?? 0;
	const { ref, inView } = useInView<HTMLDivElement>();
	const agents = data?.getProducts.list ?? [];

	const body = () => {
		if (loading && !data) {
			return (
				<Box role="status" aria-busy="true" aria-label={t('home:agents.loading')} sx={agentGridSx}>
					{[0, 1, 2, 3].map((index) => (
						<Skeleton key={index} variant="rounded" height={250} aria-hidden="true" sx={{ borderRadius: home.radius.card }} />
					))}
				</Box>
			);
		}
		if (error && !data)
			return <ErrorState error={error} title={t('home:agents.errorTitle')} onRetry={() => void refetch()} />;
		if (agents.length === 0) {
			return (
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 3,
						px: 6,
						py: 16,
						textAlign: 'center',
						bgcolor: 'surface',
						border: `1.5px dashed ${home.dashedBorder}`,
						borderRadius: home.radius.panel,
					}}
				>
					<Typography variant="h3" sx={{ fontSize: 28, fontWeight: 700 }}>
						{t('home:agents.emptyTitle')}
					</Typography>
					{sells && (
						<>
							<Typography sx={{ maxWidth: 440, fontSize: 16, color: 'bodySoft' }}>{t('home:agents.emptyText')}</Typography>
							<Button component={NextLink} href={sellHrefFor(audience)} sx={{ mt: 2, minHeight: 46, px: 5.5, ...focusRingSx }}>
								{t('home:sellAgent')}
							</Button>
						</>
					)}
				</Box>
			);
		}
		// A new key per tab replays the entrance for the new list.
		return (
			<Box key={tab} component="ol" aria-label={t(`home:agents.tabs.${tab}`)} sx={agentGridSx}>
				{agents.map((agent, index) => (
					<RankedAgentItem key={agent._id} agent={agent} index={index} showPosition={tab === 'top'} inView={inView} />
				))}
				{sells && agents.length % GRID_COLUMNS !== 0 && <SlotCard tab={tab} href={sellHrefFor(audience)} />}
			</Box>
		);
	};

	return (
		<Box
			component="section"
			aria-labelledby="home-agents"
			sx={{
				...frameSx,
				pt: { xs: 14, md: 18 },
				pb: { xs: 14, md: 18 },
				display: 'flex',
				flexDirection: 'column',
				gap: 7,
			}}
		>
			<Reveal
				sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 5 }}
			>
				<Box sx={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
					<SectionTitle id="home-agents" sx={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}>
						{t('home:agents.title')}
					</SectionTitle>
					<Typography sx={{ fontSize: 16, lineHeight: 1.55, color: 'bodySoft' }}>{t('home:agents.text')}</Typography>
				</Box>
				<Box
					role="tablist"
					aria-label={t('home:agents.tabsLabel')}
					sx={{
						display: 'flex',
						gap: 1,
						p: 1,
						bgcolor: 'surface',
						border: 1,
						borderColor: 'border',
						borderRadius: '13px',
					}}
				>
					{HOME_AGENT_TABS.map((item) => {
						const selected = item === tab;
						return (
							<ButtonBase
								key={item}
								role="tab"
								id={`home-agents-tab-${item}`}
								aria-selected={selected}
								aria-controls="home-agents-panel"
								onClick={() => setTab(item)}
								sx={{
									minHeight: 38,
									px: 3.5,
									borderRadius: '9px',
									bgcolor: selected ? home.footer : 'transparent',
									color: selected ? colors.white : 'bodySoft',
									fontSize: 14,
									fontWeight: 700,
									transition: 'background-color 200ms, color 200ms',
									...focusRingSx,
								}}
							>
								{t(`home:agents.tabs.${item}`)}
							</ButtonBase>
						);
					})}
				</Box>
			</Reveal>
			<Box ref={ref} role="tabpanel" id="home-agents-panel" aria-labelledby={`home-agents-tab-${tab}`}>
				{body()}
			</Box>
			<Reveal sx={{ display: 'flex', justifyContent: 'center' }}>
				<Button
					component={NextLink}
					href={agentsHref({ ...parseAgentFilters({}), sort: 'rank' })}
					variant="outlined"
					endIcon={<ArrowForwardRoundedIcon aria-hidden="true" />}
					sx={{ ...outlineButtonSx, minHeight: 46, px: 5.5, fontSize: 15, ...focusRingSx }}
				>
					{total > 0
						? t('home:agents.allCount', { count: total, formatted: format.number(total) })
						: t('home:agents.all')}
				</Button>
			</Reveal>
		</Box>
	);
};
