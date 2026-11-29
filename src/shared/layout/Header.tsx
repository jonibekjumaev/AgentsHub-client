import { useId, useState } from 'react';
import NextLink from 'next/link';
import dynamic from 'next/dynamic';
import { Box, Button, IconButton, Stack } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import type { Me } from '@/auth';
import { useScrolled } from '@/shared/lib/useScrolled';
import { Avatar } from '@/shared/ui/Avatar';
import { headerFrost, layout } from '@/theme/tokens';
// direct, not the feature's barrel: the page and its list stay out of every page's bundle
import { NotificationBell } from '@/features/notifications/components/NotificationBell';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { SkipLink } from './SkipLink';
import { dashboardHref, memberDisplayName } from './navigation';

// Click-only popups: loaded on the first open, then kept mounted so their close transition still plays.
const AccountMenuPopup = dynamic(() => import('./HeaderMenus').then((mod) => mod.AccountMenuPopup), { ssr: false });
const MobileDrawer = dynamic(() => import('./HeaderMenus').then((mod) => mod.MobileDrawer), { ssr: false });

const AccountMenu = ({ me }: { me: Me }) => {
	const { t } = useTranslation('common');
	const [anchor, setAnchor] = useState<HTMLElement | null>(null);
	const [loaded, setLoaded] = useState(false);
	const menuId = useId();
	const open = Boolean(anchor);

	return (
		<>
			<IconButton
				aria-label={t('common:header.accountMenu', { nick: me.memberNick })}
				aria-haspopup="menu"
				aria-expanded={open}
				aria-controls={open ? menuId : undefined}
				onClick={(event) => {
					setAnchor(event.currentTarget);
					setLoaded(true);
				}}
				sx={{ p: 0 }}
			>
				<Avatar memberId={me._id} name={memberDisplayName(me)} image={me.memberImage} />
			</IconButton>
			{loaded && <AccountMenuPopup me={me} id={menuId} anchorEl={anchor} onClose={() => setAnchor(null)} />}
		</>
	);
};

/** D-50: notifications are for USER and CREATOR; an admin has none. */
const hasNotifications = (me: Me | null | undefined): boolean => !!me && me.memberType !== 'ADMIN';

/** Right side of the desktop header, by auth status. */
const AuthActions = () => {
	const { t } = useTranslation('common');
	const { status, me } = useAuth();

	// Session unknown (SSR, first render, getMe in flight): reserve the space, show neither state.
	if (status === 'loading') return <Box aria-hidden="true" sx={{ width: 180, height: 40 }} />;

	if (status === 'member' && me) {
		return (
			<Stack direction="row" spacing={3} alignItems="center">
				{hasNotifications(me) && <NotificationBell />}
				<Button component={NextLink} href={dashboardHref(me.memberType)} variant="outlined" sx={{ height: 40 }}>
					{t('common:header.dashboard')}
				</Button>
				<AccountMenu me={me} />
			</Stack>
		);
	}

	return (
		<Stack direction="row" spacing={2} alignItems="center">
			<Button component={NextLink} href="/login" variant="outlined" sx={{ height: 40 }}>
				{t('common:header.login')}
			</Button>
			<Button component={NextLink} href="/signup" sx={{ height: 40 }}>
				{t('common:header.signup')}
			</Button>
		</Stack>
	);
};

/** < md: the menu button; the drawer itself is loaded on the first open. */
const MobileMenu = () => {
	const { t } = useTranslation('common');
	const { status, me } = useAuth();
	const [open, setOpen] = useState(false);
	const [loaded, setLoaded] = useState(false);
	const drawerId = useId();

	return (
		<Box sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto', alignItems: 'center', gap: 1 }}>
			{status === 'member' && hasNotifications(me) && <NotificationBell />}
			<IconButton
				aria-label={t('common:nav.openMenu')}
				aria-expanded={open}
				aria-controls={open ? drawerId : undefined}
				onClick={() => {
					setOpen(true);
					setLoaded(true);
				}}
				sx={{ color: 'ink' }}
			>
				<MenuIcon />
			</IconButton>
			{loaded && <MobileDrawer id={drawerId} open={open} onClose={() => setOpen(false)} />}
		</Box>
	);
};

/**
 * DESIGN §3 Navigation: logo, main nav, language + auth actions; a drawer below md. It stays at the top of every page
 * (sticky): solid at the top, frosted (translucent + blur) once the page scrolls, so the content shows softly behind.
 * Sticky bars below it (catalog filters, dashboard and profile navs) start at layout.headerHeight.
 */
export const Header = () => {
	const scrolled = useScrolled();

	return (
		<Box
			component="header"
			data-scrolled={scrolled || undefined}
			sx={{
				position: 'sticky',
				top: 0,
				zIndex: (theme) => theme.zIndex.appBar,
				bgcolor: 'surface',
				borderBottom: 1,
				borderColor: 'border',
				transition: 'background-color 200ms ease, box-shadow 200ms ease',
				...(scrolled && {
					bgcolor: headerFrost.bg,
					backdropFilter: headerFrost.blur,
					WebkitBackdropFilter: headerFrost.blur,
					boxShadow: headerFrost.shadow,
					// no backdrop-filter (old browsers): stay solid, never see-through text behind the links
					'@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': { bgcolor: 'surface' },
				}),
				'@media (prefers-reduced-motion: reduce)': { transition: 'none' },
			}}
		>
			<SkipLink />
			<Box
				sx={{
					maxWidth: 1200,
					mx: 'auto',
					px: { xs: 4, sm: 6 },
					minHeight: layout.headerHeight,
					display: 'flex',
					alignItems: 'center',
					gap: 8,
				}}
			>
				<Logo />
				<Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 8, flex: 1 }}>
					<NavLinks />
					<Stack direction="row" spacing={3} alignItems="center" sx={{ ml: 'auto' }}>
						<LanguageSwitcher />
						<AuthActions />
					</Stack>
				</Box>
				<MobileMenu />
			</Box>
		</Box>
	);
};
