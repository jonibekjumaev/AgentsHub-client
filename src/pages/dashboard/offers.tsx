import type { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useAuth } from '@/auth';
import { MyOffers, ReceivedOffers } from '@/features/offers';
import { DashboardLayout, Seo, type NextPageWithLayout } from '@/shared/layout';

// Translations only: the member's own data is fetched in the browser after auth (CLAUDE.md rule 11).
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
	props: {
		...(await serverSideTranslations(locale ?? 'en', ['common', 'dashboard', 'errors', 'offers', 'briefs'])),
	},
});

/** D-48: a creator's own offers, or a user's briefs with the offers they received. */
const Page: NextPageWithLayout = () => {
	const { t } = useTranslation('offers');
	const { me } = useAuth();
	const isCreator = me?.memberType === 'CREATOR';

	return (
		<>
			<Seo title={t(isCreator ? 'offers:mine.title' : 'offers:received.title')} noindex />
			{isCreator ? <MyOffers /> : <ReceivedOffers />}
		</>
	);
};

Page.getLayout = (page) => <DashboardLayout roles={['CREATOR', 'USER']}>{page}</DashboardLayout>;

export default Page;
