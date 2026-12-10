import * as z from 'zod/mini';
import { NICK_MAX, NICK_MIN, PASSWORD_MAX_BYTES, PASSWORD_MIN, type VerificationChannelValue } from '@/features/auth';
import type { AccountQuery, MemberUpdate } from '@/gql/graphql';
import { TELEGRAM_USERNAME, normalizeTelegram } from '@/shared/lib/telegram';

/** §3.1 limits. memberDesc has no documented limit; 500 keeps the profile header readable (UNVERIFIED.md). */
export const FULL_NAME_MIN = 3;
export const FULL_NAME_MAX = 100;
export const DESC_MAX = 500;

/** Business messages the forms tell apart (matched, never shown). */
export const AccountErrorMessage = {
	Taken: 'Already used member nick, phone number or email',
	WrongPassword: 'Wrong password, try again!',
	SamePassword: 'New password must be different from the current password!',
	ChannelUnchanged: 'This phone number or email is already confirmed on your account!',
} as const;

/** The start of the format message ("Telegram username must be …"). */
export const TELEGRAM_FORMAT_PREFIX = 'Telegram username must be';

export type AccountFormValues = {
	memberNick: string;
	memberFullName: string;
	memberTelegram: string;
	memberDesc: string;
	/** Stored path, '' = no picture (D-15). */
	memberImage: string;
};

const key = (name: string) => `account:errors.${name}`;

export const accountFormSchema = z.object({
	memberNick: z
		.string()
		.check(
			z.trim(),
			z.minLength(1, 'auth:validation.nickRequired'),
			z.minLength(NICK_MIN, 'auth:validation.nickLength'),
			z.maxLength(NICK_MAX, 'auth:validation.nickLength'),
		),
	memberFullName: z
		.string()
		.check(z.trim(), z.refine((value) => value === '' || (value.length >= FULL_NAME_MIN && value.length <= FULL_NAME_MAX), key('fullNameLength'))),
	// "@name" or a t.me link is kept as the bare username (D-59).
	memberTelegram: z.pipe(
		z.pipe(z.string(), z.transform(normalizeTelegram)),
		z.string().check(z.refine((value) => value === '' || TELEGRAM_USERNAME.test(value), key('telegramFormat'))),
	),
	memberDesc: z.string().check(z.trim(), z.maxLength(DESC_MAX, key('descLength'))),
	memberImage: z.string(),
});

export type ValidAccountForm = z.output<typeof accountFormSchema>;

/** D-68: one row of "Phone and email" in Settings. */
export type ContactChannel = {
	channel: VerificationChannelValue;
	/** The stored phone number or email; null = none yet */
	value: string | null;
	/** Proven with a code. Members from before D-68 may have an unverified phone number */
	verified: boolean;
	/** Password reset codes go here (the API's resetTarget: memberAuthType's channel first, verified values only) */
	resetsHere: boolean;
};

type ContactFields = Pick<
	AccountQuery['getMe'],
	'memberAuthType' | 'memberPhone' | 'memberPhoneVerified' | 'memberEmail' | 'memberEmailVerified'
>;

/** Telegram, then email: what each holds, whether it is verified and which one reset codes go to. */
export const contactChannels = (member: ContactFields): [ContactChannel, ContactChannel] => {
	const phoneVerified = !!member.memberPhone && !!member.memberPhoneVerified;
	const emailVerified = !!member.memberEmail && !!member.memberEmailVerified;
	const resetChannel: VerificationChannelValue | null =
		member.memberAuthType === 'EMAIL'
			? emailVerified ? 'EMAIL' : phoneVerified ? 'TELEGRAM' : null
			: phoneVerified ? 'TELEGRAM' : emailVerified ? 'EMAIL' : null;
	return [
		{ channel: 'TELEGRAM', value: member.memberPhone ?? null, verified: phoneVerified, resetsHere: resetChannel === 'TELEGRAM' },
		{ channel: 'EMAIL', value: member.memberEmail ?? null, verified: emailVerified, resetsHere: resetChannel === 'EMAIL' },
	];
};

export const fromAccount = (member: AccountQuery['getMe']): AccountFormValues => ({
	memberNick: member.memberNick,
	memberFullName: member.memberFullName ?? '',
	memberTelegram: member.memberTelegram ?? '',
	memberDesc: member.memberDesc ?? '',
	memberImage: member.memberImage ?? '',
});

/**
 * Only what changed (§1.4). Optional text cleared → null; the picture removed → '' (D-15, null is
 * rejected for memberImage). Returns null when nothing changed.
 */
export const toMemberUpdate = (initial: AccountFormValues, form: ValidAccountForm): MemberUpdate | null => {
	// No _id: updateMember changes the signed-in member.
	const update: MemberUpdate = {};
	const optional = (value: string) => (value === '' ? null : value);
	if (form.memberNick !== initial.memberNick) update.memberNick = form.memberNick;
	if (form.memberFullName !== initial.memberFullName) update.memberFullName = optional(form.memberFullName);
	if (form.memberTelegram !== initial.memberTelegram) update.memberTelegram = optional(form.memberTelegram);
	if (form.memberDesc !== initial.memberDesc) update.memberDesc = optional(form.memberDesc);
	if (form.memberImage !== initial.memberImage) update.memberImage = form.memberImage;
	return Object.keys(update).length > 0 ? update : null;
};

const utf8Bytes = (value: string) => new TextEncoder().encode(value).length;

/** Change password (D-24, D-26): current only non-empty; new ≥ 8 chars, ≤ 72 bytes, not the current; confirm matches. */
export const passwordFormSchema = z
	.object({
		currentPassword: z.string().check(z.minLength(1, key('currentRequired'))),
		newPassword: z
			.string()
			.check(
				z.minLength(PASSWORD_MIN, 'auth:validation.passwordMin'),
				z.refine((value) => utf8Bytes(value) <= PASSWORD_MAX_BYTES, 'auth:validation.passwordMaxBytes'),
			),
		confirmPassword: z.string(),
	})
	.check(
		z.superRefine(
			(value, ctx) => {
				if (value.newPassword && value.newPassword === value.currentPassword) {
					ctx.addIssue({ code: 'custom', path: ['newPassword'], message: key('samePassword'), input: value.newPassword });
				}
				if (value.confirmPassword !== value.newPassword) {
					ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: key('confirmMismatch'), input: value.confirmPassword });
				}
			},
			{ when: () => true },
		),
	);

export type PasswordFormValues = z.input<typeof passwordFormSchema>;
export const EMPTY_PASSWORD_FORM: PasswordFormValues = { currentPassword: '', newPassword: '', confirmPassword: '' };
