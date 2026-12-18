import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * D-72: Next.js 14 compiles syntax for Chrome 64+ and Safari 12+, but it polyfills only fetch, URL and Object.assign.
 * A newer built-in method throws "is not a function" in an older browser or in-app WebView (an iPhone on an old
 * iOS opening a link from Telegram). These are kept out of our code; when one is really needed, guard it
 * (`typeof crypto.randomUUID === 'function'`) and add the file to ALLOWED with the reason.
 */
const BANNED: Array<[RegExp, string]> = [
	[/\.at\(-?\d/, 'Array/String.prototype.at (Safari 15.4)'],
	[/\bstructuredClone\(/, 'structuredClone (Safari 15.4)'],
	[/\bObject\.hasOwn\(/, 'Object.hasOwn (Safari 15.4)'],
	[/\.replaceAll\(/, 'String.prototype.replaceAll (Safari 13.1, Chrome 85)'],
	[/\.findLast(Index)?\(/, 'Array.prototype.findLast (Safari 15.4, Chrome 97)'],
	[/\.(toSorted|toReversed|toSpliced)\(/, 'change-array-by-copy (Safari 16, Chrome 110)'],
	[/\bObject\.groupBy\(|\bMap\.groupBy\(/, 'groupBy (Safari 17.4, Chrome 117)'],
	[/\bAbortSignal\.(timeout|any)\(/, 'AbortSignal.timeout/any (Safari 16)'],
	[/\bPromise\.withResolvers\(/, 'Promise.withResolvers (Safari 17.4)'],
	[/\bArray\.fromAsync\(/, 'Array.fromAsync (Safari 16.4, Chrome 121)'],
];

// file → why its use is safe
const ALLOWED: Record<string, string> = {};

const files = (dir: string): string[] =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return name === 'gql' || name === 'test' ? [] : files(path);
		return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
	});

describe('no built-ins newer than the browsers we support (D-72)', () => {
	it('src uses none of them', () => {
		const root = join(__dirname, '..');
		const found = files(root).flatMap((path) => {
			const file = relative(root, path);
			if (ALLOWED[file]) return [];
			const source = readFileSync(path, 'utf8');
			return BANNED.filter(([pattern]) => pattern.test(source)).map(([, what]) => `${file}: ${what}`);
		});
		expect(found).toEqual([]);
	});
});
