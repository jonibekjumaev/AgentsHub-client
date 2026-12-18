import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { ApolloProvider } from '@apollo/client';
import { CssBaseline, GlobalStyles } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { AppCacheProvider } from '@mui/material-nextjs/v14-pagesRouter';
import { useRouter } from 'next/router';
import { appWithTranslation } from 'next-i18next';
import { useApollo } from '@/apollo/client';
import { AuthProvider } from '@/auth/AuthProvider'; // direct: the barrel would pull RequireRole + StatusPage into _app
import { ChatEventsProvider } from '@/features/chat/ChatEventsProvider'; // direct: the barrel would pull the chat UI into _app
import type { GetLayout, NextPageWithLayout } from '@/shared/layout/types';
import { useClientErrorReporting } from '@/shared/lib/useClientErrorReporting';
import { AppErrorBoundary, BareCrashScreen } from '@/shared/ui/AppErrorBoundary'; // direct, like the toast below
import { ToastProvider } from '@/shared/ui/toast'; // direct: the barrel would pull the whole UI kit into _app
import { theme } from '@/theme/theme';
import { fontVars } from '@/theme/tokens';
import { bricolage, jetbrainsMono, manrope, notoSansKr } from '@/theme/fonts';

// Font CSS variables live on :root so portals (menus, dialogs) inherit them too.
const fontVariables = (
	<GlobalStyles
		styles={{
			':root': {
				[fontVars.sans]: manrope.style.fontFamily,
				[fontVars.mono]: jetbrainsMono.style.fontFamily,
				[fontVars.korean]: notoSansKr.style.fontFamily,
				[fontVars.display]: bricolage.style.fontFamily,
			},
		}}
	/>
);

// D-54: the AI assistant widget, on every public page; client-only and loaded after the page, so no page pays for it
// up front and the server render stays the same.
const AssistantWidget = dynamic(() => import('@/features/assistant').then((module) => module.AssistantWidget), {
	ssr: false,
});

type AppPropsWithLayout = AppProps & { Component: NextPageWithLayout };

const withoutLayout: GetLayout = (page) => page;

const App = (props: AppPropsWithLayout) => {
	const { Component, pageProps } = props;
	const apolloClient = useApollo(pageProps);
	const getLayout = Component.getLayout ?? withoutLayout;
	// D-72: a crash is reported and shown as a crash screen; moving to another page clears it
	const { asPath } = useRouter();
	useClientErrorReporting();

	return (
		// D-72, outermost: a crash in the providers (Apollo, auth, chat, theme) gets a plain crash screen, not a black one
		<AppErrorBoundary fallback={<BareCrashScreen />}>
			<AppCacheProvider {...props}>
				<ApolloProvider client={apolloClient}>
					<AuthProvider>
						<ChatEventsProvider>
						<ThemeProvider theme={theme}>
							<CssBaseline />
							{fontVariables}
							<ToastProvider>
								<AppErrorBoundary resetKey={asPath.split(/[?#]/)[0]}>
									{getLayout(<Component {...pageProps} />)}
								</AppErrorBoundary>
								{/* the widget on its own: if it crashes, it goes away and the page stays */}
								<AppErrorBoundary fallback={null}>
									<AssistantWidget />
								</AppErrorBoundary>
							</ToastProvider>
						</ThemeProvider>
						</ChatEventsProvider>
					</AuthProvider>
				</ApolloProvider>
			</AppCacheProvider>
		</AppErrorBoundary>
	);
};

export default appWithTranslation(App);
