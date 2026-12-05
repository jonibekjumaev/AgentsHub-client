/**
 * Telegram contact (D-59): the API stores a username without '@' (5–32 Latin letters, digits or '_', starting
 * with a letter). Members may paste it as "@name", "t.me/name" or a full link; the form keeps only the name.
 */
export const TELEGRAM_USERNAME = /^[A-Za-z][A-Za-z0-9_]{4,31}$/;

/** "@name", "t.me/name", "https://telegram.me/name/" → "name". Anything else comes back trimmed, for validation. */
export const normalizeTelegram = (input: string): string =>
	input
		.trim()
		.replace(/^(?:https?:\/\/)?(?:www\.)?(?:t|telegram)\.me\//i, '')
		.replace(/^@/, '')
		.replace(/\/+$/, '');

/** Opens the chat in Telegram (app or web). */
export const telegramHref = (username: string): string => `https://t.me/${username}`;

/** How a username is shown: "@name". */
export const telegramHandle = (username: string): string => `@${username}`;
