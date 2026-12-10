import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client';
import { Box, Link, Typography } from '@mui/material';
import { ShieldOutlined as ShieldOutlinedIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { radiusPx } from '@/theme/tokens';
import { RecoveryStatusQuery } from './graphql';

const SETTINGS = '/dashboard/settings';

/**
 * D-68: a member with no confirmed phone number or email (accounts from before codes) can't reset a forgotten
 * password. Above every dashboard page until they confirm one in Settings ("Phone and email"), where the change
 * updates Member:<id> and this disappears. Not on Settings itself: the section is right there. Shows nothing while
 * loading or on an error: a reminder must never get in the way.
 */
export const RecoveryNotice = () => {
	const { t } = useTranslation('common');
	const { pathname } = useRouter();
	const onSettings = pathname === SETTINGS;
	const { data } = useQuery(RecoveryStatusQuery, { skip: onSettings });
	const me = data?.getMe;
	if (onSettings || !me || me.memberPhoneVerified || me.memberEmailVerified) return null;

	return (
		<Box
			role="status"
			sx={{
				display: 'flex',
				gap: 3,
				alignItems: 'flex-start',
				mb: 6,
				p: 4,
				borderRadius: radiusPx.md,
				border: 1,
				borderColor: 'warning.main',
				bgcolor: 'warningSoft',
			}}
		>
			<ShieldOutlinedIcon aria-hidden="true" sx={{ color: 'warning.main', mt: 0.25 }} />
			<Box>
				<Typography component="p" sx={{ fontWeight: 700, color: 'ink' }}>
					{t('common:recoveryNotice.title')}
				</Typography>
				<Typography variant="body2" sx={{ mt: 1, color: 'body' }}>
					{t('common:recoveryNotice.text')}{' '}
					<Link component={NextLink} href={`${SETTINGS}#contact-settings`} sx={{ fontWeight: 700 }}>
						{t('common:recoveryNotice.link')}
					</Link>
				</Typography>
			</Box>
		</Box>
	);
};
