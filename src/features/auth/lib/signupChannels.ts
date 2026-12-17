import type { VerificationChannelValue } from '../schemas';

/**
 * Where a signup code can go, in the order the toggle shows them; the first is preselected. With one channel the
 * toggle is hidden. Telegram is paused until the Telegram Gateway account is funded: put 'TELEGRAM' back first to
 * turn it on again (the backend still supports both, D-68).
 */
export const SIGNUP_CHANNELS: readonly VerificationChannelValue[] = ['EMAIL'];
