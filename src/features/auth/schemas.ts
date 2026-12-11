// zod/mini: the functional API tree-shakes (zod classic ships every method on every schema, ~23 kB gz).
import * as z from 'zod/mini';
import { MemberType } from '@/gql/enums';

/**
 * Mirrors the backend DTOs (agentshub-api libs/dto/member/member.input.ts, libs/config.ts).
 * Messages are i18n keys in auth.json; the form translates them.
 */
export const NICK_MIN = 3;
export const NICK_MAX = 20; // backend D-70
export const PASSWORD_MIN = 8; // characters (D-26)
export const PASSWORD_MAX_BYTES = 72; // UTF-8 bytes: bcrypt ignores the rest (D-26)
/** E.164: "+", country code without a leading 0, 8–15 digits in total (D-25). */
export const E164_PHONE = /^\+[1-9]\d{7,14}$/;

const utf8Bytes = (value: string) => new TextEncoder().encode(value).length;

/** The API doesn't reformat (D-25): strip spaces, dashes, dots and brackets people type. */
export const normalizePhone = (value: string) => value.replace(/[\s\-().]/g, '');

/** @Length(3, 20) counts UTF-16 units, the same as String.length. */
const nick = z
	.string()
	.check(
		z.trim(),
		z.minLength(1, 'auth:validation.nickRequired'),
		z.minLength(NICK_MIN, 'auth:validation.nickLength'),
		z.maxLength(NICK_MAX, 'auth:validation.nickLength'),
	);

/** LoginInput: nick 3–20, password only non-empty — old 5–7 character passwords still log in (D-26). */
export const loginSchema = z.object({
	memberNick: nick,
	memberPassword: z.string().check(z.minLength(1, 'auth:validation.passwordRequired')),
});

/**
 * MemberInput: memberType USER or CREATOR only (D-14), new-password rule (D-26). The phone number or email is not
 * here (D-68): it was verified in the step before, and the signup sends that step's token.
 */
export const signupSchema = z.object({
	memberType: z.enum([MemberType.User, MemberType.Creator], { error: 'auth:validation.roleRequired' }),
	memberNick: nick,
	memberPassword: z
		.string()
		.check(
			z.minLength(PASSWORD_MIN, 'auth:validation.passwordMin'),
			z.refine((value) => utf8Bytes(value) <= PASSWORD_MAX_BYTES, 'auth:validation.passwordMaxBytes'),
		),
});

/** D-68 "Forgot password?", last step: the new password (D-26 rule, like signup) twice. */
export const resetPasswordSchema = z
	.object({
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
				if (value.confirmPassword !== value.newPassword) {
					ctx.addIssue({
						code: 'custom',
						path: ['confirmPassword'],
						message: 'auth:validation.confirmMismatch',
						input: value.confirmPassword,
					});
				}
			},
			// also while the new password itself is still invalid, like the change-password form
			{ when: () => true },
		),
	);
export type ResetPasswordValues = z.input<typeof resetPasswordSchema>;

/** D-68: where the code goes. TELEGRAM: a phone number on Telegram; EMAIL: an email. */
export type VerificationChannelValue = 'TELEGRAM' | 'EMAIL';

export const EMAIL_MAX = 254;
// a light check: the API decides (class-validator isEmail); this only catches obvious typos before a request
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const CODE_LENGTH = 6;
const CODE_SHAPE = new RegExp(`^\\d{${CODE_LENGTH}}$`);

/** The target as the API wants it, or the i18n key of what is wrong with it. */
export const parseTarget = (
	channel: VerificationChannelValue,
	raw: string,
): { ok: true; value: string } | { ok: false; key: string } => {
	if (channel === 'TELEGRAM') {
		const phone = normalizePhone(raw);
		if (!phone) return { ok: false, key: 'auth:validation.phoneRequired' };
		return E164_PHONE.test(phone) ? { ok: true, value: phone } : { ok: false, key: 'auth:validation.phoneFormat' };
	}
	const email = raw.trim().toLowerCase();
	if (!email) return { ok: false, key: 'auth:validation.emailRequired' };
	return email.length <= EMAIL_MAX && EMAIL_SHAPE.test(email)
		? { ok: true, value: email }
		: { ok: false, key: 'auth:validation.emailFormat' };
};

/** The 6-digit code, digits only (spaces people paste are dropped), or the i18n key of what is wrong. */
export const parseCode = (raw: string): { ok: true; value: string } | { ok: false; key: string } => {
	const code = raw.replace(/\s/g, '');
	return CODE_SHAPE.test(code) ? { ok: true, value: code } : { ok: false, key: 'auth:validation.codeFormat' };
};

/** The new-password rule alone, for the live hint under the field. */
export const meetsPasswordRule = (password: string) =>
	password.length >= PASSWORD_MIN && utf8Bytes(password) <= PASSWORD_MAX_BYTES;

export type LoginValues = z.input<typeof loginSchema>;
export type LoginData = z.output<typeof loginSchema>;
export type SignupValues = z.input<typeof signupSchema>;
export type SignupData = z.output<typeof signupSchema>;
