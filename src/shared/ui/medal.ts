import { home, rankMedals } from '@/theme/tokens';

/** Rank badge colors: the shared gold, silver and bronze of /creators (RankBadge) for #1–3, light grey for the rest. */
export const medalColors = (position: number): readonly [string, string] => {
	const medal = position >= 1 && position <= 3 ? rankMedals[position as 1 | 2 | 3] : null;
	return medal ? [medal.bg, medal.text] : home.medalOther;
};
