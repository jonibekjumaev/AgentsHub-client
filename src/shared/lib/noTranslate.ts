/**
 * Browser page translation (Chrome's Google Translate, translating in-app browsers) swaps the text nodes React
 * rendered for its own `<font>` tags; React then removes or inserts next to nodes that are gone and the page
 * crashes ("NotFoundError: Failed to execute 'removeChild' on 'Node'", facebook/react#11538). A user who opened
 * aihubs.uz from Telegram got that crash with the page translated to Russian, so translation is turned off for the
 * whole site: the site has its own languages (uz, en, ko). `translate="no"` is the HTML standard; the `notranslate`
 * class and the `google` meta tag cover older Chromium browsers.
 */
export const NO_TRANSLATE_HTML = { translate: 'no', className: 'notranslate' } as const;
export const NO_TRANSLATE_META = { name: 'google', content: 'notranslate' } as const;
