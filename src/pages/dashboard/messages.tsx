import type { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ChatInbox } from '@/features/chat';
import { DashboardLayout, Seo, type NextPageWithLayout } from '@/shared/layout';

// Translations only: conversations are fetched in the browser after auth (CLAUDE.md rule 11).
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
	props: {
		...(await serverSideTranslations(locale ?? 'en', ['common', 'dashboard', 'errors', 'chat', 'offers'])),
	},
});

/** D-49: offer conversations, the inbox and the open thread (?c=). */
const Page: NextPageWithLayout = () => {
	const { t } = useTranslation('chat');
	return (
		<>
			<Seo title={t('chat:inbox.title')} noindex />
			<ChatInbox />
		</>
	);
};

Page.getLayout = (page) => <DashboardLayout roles={['CREATOR', 'USER']}>{page}</DashboardLayout>;

export default Page;
