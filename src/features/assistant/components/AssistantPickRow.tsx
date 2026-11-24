import Image from 'next/image';
import NextLink from 'next/link';
import { Box, Link, Stack, Typography } from '@mui/material';
import { SmartToyOutlined as SmartToyOutlinedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { agentHref } from '@/features/agents';
import { mediaUrl } from '@/shared/lib/media';
import { PriceTag } from '@/shared/ui/PriceTag';
import { radiusPx } from '@/theme/tokens';
import type { AssistantAnswer } from '../lib/assistant';

type Pick = AssistantAnswer['picks'][number];

/**
 * One recommended agent, compact for the panel: thumbnail, title (link), creator, price, and the assistant's reason.
 * The data comes from the catalog (D-54: the server checks every pick), the reason from the model.
 */
export const AssistantPickRow = ({ pick, onNavigate }: { pick: Pick; onNavigate: () => void }) => {
	const { t } = useTranslation('common');
	const { product, reason } = pick;
	const src = mediaUrl(product.productImages[0]);
	const nick = product.memberData?.memberNick;

	return (
		<Box
			component="li"
			sx={{
				display: 'flex',
				gap: 3,
				p: 3,
				bgcolor: 'surface',
				border: 1,
				borderColor: 'border',
				borderRadius: radiusPx.md,
			}}
		>
			<Box
				sx={{
					position: 'relative',
					flex: 'none',
					width: 48,
					height: 48,
					borderRadius: radiusPx.sm,
					overflow: 'hidden',
					bgcolor: 'accentSoft',
					color: 'primary.main',
					display: 'grid',
					placeItems: 'center',
				}}
			>
				{src ? (
					// Decorative: the title next to it names the agent.
					<Image src={src} alt="" fill sizes="48px" style={{ objectFit: 'cover' }} />
				) : (
					<SmartToyOutlinedIcon aria-hidden="true" sx={{ fontSize: 24 }} />
				)}
			</Box>
			<Stack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
				<Link
					component={NextLink}
					href={agentHref(product._id)}
					onClick={onNavigate}
					underline="hover"
					sx={{ fontWeight: 800, color: 'ink', overflowWrap: 'anywhere' }}
				>
					{product.productTitle}
				</Link>
				<Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
					<PriceTag pricing={product.productPricing} price={product.productPrice ?? null} />
					{nick && (
						<Typography variant="caption" sx={{ color: 'muted' }}>
							{t('common:assistant.byCreator', { nick })}
						</Typography>
					)}
				</Stack>
				{reason && (
					<Typography variant="body2" sx={{ color: 'body', whiteSpace: 'pre-line' }}>
						{reason}
					</Typography>
				)}
			</Stack>
		</Box>
	);
};
