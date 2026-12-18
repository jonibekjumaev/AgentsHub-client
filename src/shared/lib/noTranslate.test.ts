import { describe, expect, it } from 'vitest';
import { NO_TRANSLATE_HTML, NO_TRANSLATE_META } from './noTranslate';

describe('page translation is off (the translated DOM crashes React)', () => {
	it('marks <html> with translate="no" and the notranslate class', () => {
		expect(NO_TRANSLATE_HTML).toEqual({ translate: 'no', className: 'notranslate' });
	});

	it('adds the google notranslate meta for older Chromium browsers', () => {
		expect(NO_TRANSLATE_META).toEqual({ name: 'google', content: 'notranslate' });
	});
});
