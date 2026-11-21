import { useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/router';
import {
	BRIEFS_PATH,
	DEFAULT_BRIEF_FILTERS,
	briefSortForText,
	briefsHref,
	parseBriefFilters,
	toBriefsUrlQuery,
	type BriefFilters,
} from '../lib/listQuery';

/** Every filter except the page, which is reset to 1 whenever a filter changes. */
export type BriefFilterPatch = Partial<Omit<BriefFilters, 'page'>>;

/**
 * The /briefs filters, read from and written to the URL (the same model as useAgentFilters):
 * shallow pushes keep the scroll position, the list query refetches in the browser, and the back
 * button walks through earlier filters.
 */
export const useBriefFilters = () => {
	const router = useRouter();
	const filters = useMemo(() => parseBriefFilters(router.query), [router.query]);

	// The debounced search box may hold an `update` from an earlier render.
	const latest = useRef(filters);
	latest.current = filters;

	const push = useCallback(
		(next: BriefFilters) =>
			router.push({ pathname: BRIEFS_PATH, query: toBriefsUrlQuery(next) }, undefined, { shallow: true, scroll: false }),
		[router],
	);

	const update = useCallback(
		(patch: BriefFilterPatch) => {
			const current = latest.current;
			// A new search text moves a default sort with it ("Newest" ⇄ "Best match"); a picked sort stays.
			const sort = patch.sort ?? (patch.text === undefined ? current.sort : briefSortForText(current, patch.text));
			return push({ ...current, ...patch, sort, page: 1 });
		},
		[push],
	);

	/** Drops categories, budget types and search; the tab, sort and past-deadline switch stay. */
	const clear = useCallback(
		() =>
			push({
				...latest.current,
				categories: DEFAULT_BRIEF_FILTERS.categories,
				budgetTypes: DEFAULT_BRIEF_FILTERS.budgetTypes,
				text: '',
				sort: briefSortForText(latest.current, ''),
				page: 1,
			}),
		[push],
	);

	const pageHref = useCallback((page: number) => briefsHref({ ...filters, page }), [filters]);

	return { filters, update, clear, pageHref };
};
