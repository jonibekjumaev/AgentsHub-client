import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import {
	LockOutlined as LockOutlinedIcon,
	PaidOutlined as PaidOutlinedIcon,
	TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { frameSx } from './kit';

const ITEMS: [string, ReactNode][] = [
	['contacts', <LockOutlinedIcon key="contacts" aria-hidden="true" sx={{ fontSize: 18 }} />],
	['pricing', <PaidOutlinedIcon key="pricing" aria-hidden="true" sx={{ fontSize: 18 }} />],
	['ranking', <TrendingUpIcon key="ranking" aria-hidden="true" sx={{ fontSize: 18 }} />],
];

/**
 * The white strip that closes the hero: three promises, each an icon, a bold title and one sentence.
 * Part of the hero section (it used to be a section of its own between the hero and the categories).
 */
export const TrustLine = () => {
	const { t } = useTranslation('home');
	return (
		<Box sx={{ bgcolor: 'surface', borderTop: 1, borderBottom: 1, borderColor: 'border' }}>
			<Box
				component="ul"
				aria-label={t('home:values.label')}
				sx={{
					...frameSx,
					my: 0,
					py: 4,
					listStyle: 'none',
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					columnGap: 9,
					rowGap: 2.5,
				}}
			>
				{ITEMS.map(([key, icon]) => (
					<Box
						component="li"
						key={key}
						sx={{ display: 'flex', alignItems: 'baseline', gap: 2, fontSize: 14, color: 'bodySoft' }}
					>
						<Box component="span" sx={{ display: 'flex', alignSelf: 'center', color: 'primary.main' }}>
							{icon}
						</Box>
						<span>
							<Box component="b" sx={{ color: 'ink', fontWeight: 700 }}>
								{t(`home:values.${key}.title`)}
							</Box>{' '}
							{t(`home:values.${key}.short`)}
						</span>
					</Box>
				))}
			</Box>
		</Box>
	);
};
