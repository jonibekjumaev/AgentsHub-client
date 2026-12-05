import { describe, expect, it } from 'vitest';
import { rankMedals } from '@/theme/tokens';
import { medalColors } from './medal';

describe('medalColors', () => {
	it('colors #1–3 gold, silver, bronze (the /creators medals), then light grey', () => {
		expect(medalColors(1)).toEqual([rankMedals[1].bg, rankMedals[1].text]);
		expect(medalColors(3)).toEqual([rankMedals[3].bg, rankMedals[3].text]);
		expect(medalColors(6)).toEqual(['#EAECF0', '#344054']);
	});
});
