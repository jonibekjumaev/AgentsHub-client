import { describe, expect, it } from 'vitest';
import { accountFormSchema, contactChannels, passwordFormSchema, toMemberUpdate, type AccountFormValues } from './accountForm';

const initial: AccountFormValues = {
	memberNick: 'nova_labs',
	memberFullName: 'Nova Labs',
	memberTelegram: '',
	memberDesc: '',
	memberImage: 'uploads/member/a.png',
};

const issues = (schema: { safeParse: (value: unknown) => { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } } }, value: unknown) => {
	const result = schema.safeParse(value);
	return result.success ? {} : Object.fromEntries((result.error?.issues ?? []).map((issue) => [issue.path[0], issue.message]));
};

describe('accountFormSchema', () => {
	it('normalizes the Telegram username people type (D-59)', () => {
		expect(accountFormSchema.parse({ ...initial, memberTelegram: ' https://t.me/JumaevJonibek ' })).toMatchObject({
			memberTelegram: 'JumaevJonibek',
		});
		expect(accountFormSchema.parse({ ...initial, memberTelegram: '@JumaevJonibek' }).memberTelegram).toBe('JumaevJonibek');
	});

	it('checks every field with its key', () => {
		expect(
			issues(accountFormSchema, { ...initial, memberNick: 'ab', memberFullName: 'Al', memberTelegram: '123' }),
		).toEqual({
			memberNick: 'auth:validation.nickLength',
			memberFullName: 'account:errors.fullNameLength',
			memberTelegram: 'account:errors.telegramFormat',
		});
	});
});

describe('toMemberUpdate', () => {
	it('sends only changes, null to clear optional text and "" to remove the picture', () => {
		const form = accountFormSchema.parse({ ...initial, memberFullName: '', memberImage: '' });
		expect(toMemberUpdate(initial, form)).toEqual({ memberFullName: null, memberImage: '' });
		expect(toMemberUpdate(initial, accountFormSchema.parse(initial))).toBeNull();
	});
});

describe('contactChannels (D-68)', () => {
	const base = { memberAuthType: 'TELEGRAM', memberPhone: null, memberPhoneVerified: false, memberEmail: null, memberEmailVerified: false } as const;

	it('marks where reset codes go: the signup channel first, verified values only (like the API)', () => {
		const both = { ...base, memberPhone: '+998901234567', memberPhoneVerified: true, memberEmail: 'a@b.uz', memberEmailVerified: true };
		expect(contactChannels(both).map((row) => row.resetsHere)).toEqual([true, false]);
		expect(contactChannels({ ...both, memberAuthType: 'EMAIL' }).map((row) => row.resetsHere)).toEqual([false, true]);
		// an email member whose email is gone but phone verified: the phone
		expect(contactChannels({ ...both, memberAuthType: 'EMAIL', memberEmailVerified: false }).map((row) => row.resetsHere)).toEqual([
			true,
			false,
		]);
	});

	it('an unverified phone from before D-68 is shown but never gets reset codes', () => {
		const [phone, email] = contactChannels({ ...base, memberAuthType: 'PHONE', memberPhone: '010-1234-5678' });
		expect(phone).toEqual({ channel: 'TELEGRAM', value: '010-1234-5678', verified: false, resetsHere: false });
		expect(email).toEqual({ channel: 'EMAIL', value: null, verified: false, resetsHere: false });
	});
});

describe('passwordFormSchema', () => {
	it('lets an old short current password through but checks the new one (D-26)', () => {
		expect(issues(passwordFormSchema, { currentPassword: 'abc12', newPassword: 'new-password', confirmPassword: 'new-password' })).toEqual({});
		expect(issues(passwordFormSchema, { currentPassword: 'same-password', newPassword: 'same-password', confirmPassword: 'other' })).toEqual({
			newPassword: 'account:errors.samePassword',
			confirmPassword: 'account:errors.confirmMismatch',
		});
		expect(issues(passwordFormSchema, { currentPassword: '', newPassword: 'short', confirmPassword: 'short' })).toEqual({
			currentPassword: 'account:errors.currentRequired',
			newPassword: 'auth:validation.passwordMin',
		});
	});
});
