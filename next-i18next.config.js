module.exports = {
	i18n: {
		// Uzbek is the site's main language: aihubs.uz opens in it, without a URL prefix; /en and /ko for the others.
		defaultLocale: 'uz',
		locales: ['en', 'ko', 'uz'],
		localeDetection: false,
	},
	// A key missing in uz or ko shows the English text. Without this next-i18next falls back to defaultLocale (uz),
	// and a key missing in uz would show the raw key.
	fallbackLng: 'en',
};
