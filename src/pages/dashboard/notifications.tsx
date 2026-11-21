import type { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { NotificationsPage } from '@/features/notifications';
import { DashboardLayout, Seo, type NextPageWithLayout } from '@/shared/layout';

// Translations only: notifications are fetched in the browser after auth (CLAUDE.md rule 11).
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
	props: {
		...(await serverSideTranslations(locale ?? 'en', ['common', 'dashboard', 'errors'])),
	},
});

/** D-50: every notification of the member, the unread ones first to the eye. */
const Page: NextPageWithLayout = () => {
	const { t } = useTranslation('common');
	return (
		<>
			<Seo title={t('common:notifications.title')} noindex />
			<NotificationsPage />
		</>
	);
};

Page.getLayout = (page) => <DashboardLayout roles={['CREATOR', 'USER']}>{page}</DashboardLayout>;

export default Page;
