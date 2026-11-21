import type { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { MyInvites } from '@/features/offers';
import { DashboardLayout, Seo, type NextPageWithLayout } from '@/shared/layout';

// Translations only: the member's own data is fetched in the browser after auth (CLAUDE.md rule 11).
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
	props: {
		...(await serverSideTranslations(locale ?? 'en', ['common', 'dashboard', 'errors', 'offers', 'briefs'])),
	},
});

const Page: NextPageWithLayout = () => {
	const { t } = useTranslation('offers');

	return (
		<>
			<Seo title={t('offers:invites.title')} noindex />
			<MyInvites />
		</>
	);
};

// D-48: invites go to creators only
Page.getLayout = (page) => <DashboardLayout roles={['CREATOR']}>{page}</DashboardLayout>;

export default Page;
