import type { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { AuthSwitchLink, ForgotPasswordForm } from '@/features/auth';
import { AuthLayout, Seo, type NextPageWithLayout } from '@/shared/layout';

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
	props: {
		...(await serverSideTranslations(locale ?? 'en', ['common', 'auth', 'errors'])),
	},
});

/** D-68: "Forgot password?" — reset with a code to the confirmed phone number (Telegram) or email. */
const ForgotPasswordPage: NextPageWithLayout = () => {
	const { t } = useTranslation('auth');

	return (
		<>
			<Seo title={t('auth:forgot.metaTitle')} noindex />
			<ForgotPasswordForm />
		</>
	);
};

ForgotPasswordPage.getLayout = (page) => (
	<AuthLayout headerAction={<AuthSwitchLink to="login" promptKey="auth:forgot.remembered" linkKey="auth:forgot.loginLink" />}>
		{page}
	</AuthLayout>
);

export default ForgotPasswordPage;
