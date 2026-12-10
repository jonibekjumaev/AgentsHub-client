import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useMutation } from '@apollo/client';
import { useAuth } from '@/auth';
import type { AuthErrorMode } from '@/apollo/errorLink';
import { getErrorMessages, toVerificationErrorKey, type ErrorKey } from '@/shared/lib/errors';
import {
	RequestPasswordResetMutation,
	ResetPasswordMutation,
	VerifyPasswordResetCodeMutation,
} from '../graphql/auth';
import { parseCode } from '../schemas';

const context: { authErrors: AuthErrorMode } = { authErrors: 'ignore' };

/** The D-26 password errors of resetPassword, as the field keys the signup form uses. */
const PASSWORD_ERRORS: Record<string, string> = {
	'Password must be at least 8 characters!': 'auth:validation.passwordMin',
};

export type ForgotPhase = 'nick' | 'code' | 'password';

/**
 * D-68 "Forgot password?": nick → code → new password. Step 1 always "succeeds" (the API answers the same for every
 * nick, D-27), so the page says a code was sent *if* the account has a confirmed phone number or email. The last step
 * logs the member in with the returned token.
 */
export const useForgotPassword = () => {
	const router = useRouter();
	const { startSession } = useAuth();
	const [phase, setPhase] = useState<ForgotPhase>('nick');
	const [nick, setNick] = useState('');
	const [code, setCode] = useState('');
	const [token, setToken] = useState('');
	const [nickError, setNickError] = useState<string | null>(null);
	const [codeError, setCodeError] = useState<string | null>(null);
	const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);
	const [resendAt, setResendAt] = useState(0);
	const [now, setNow] = useState(() => Date.now());

	const [requestReset, { loading: sending }] = useMutation(RequestPasswordResetMutation, { context });
	const [checkCode, { loading: checking }] = useMutation(VerifyPasswordResetCodeMutation, { context });
	const [resetPassword, { loading: saving }] = useMutation(ResetPasswordMutation, { context });

	useEffect(() => {
		if (resendAt <= now) return undefined;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [resendAt, now]);
	const resendInSec = Math.max(0, Math.ceil((resendAt - now) / 1000));

	const clearErrors = () => {
		setNickError(null);
		setCodeError(null);
		setErrorKey(null);
	};

	const send = async (): Promise<void> => {
		clearErrors();
		const memberNick = nick.trim();
		if (memberNick.length < 3 || memberNick.length > 12) {
			setNickError('auth:validation.nickLength');
			return;
		}
		try {
			const { data } = await requestReset({ variables: { input: { memberNick } } });
			if (!data) return;
			setResendAt(Date.now() + data.requestPasswordReset.resendAfterSec * 1000);
			setNow(Date.now());
			setCode('');
			setPhase('code');
		} catch (error) {
			setErrorKey(toVerificationErrorKey(error));
		}
	};

	const verify = async (): Promise<void> => {
		clearErrors();
		const parsed = parseCode(code);
		if (!parsed.ok) {
			setCodeError(parsed.key);
			return;
		}
		try {
			const { data } = await checkCode({
				variables: { input: { memberNick: nick.trim(), verificationCode: parsed.value } },
			});
			if (!data) return;
			setToken(data.verifyPasswordResetCode.verificationToken);
			setPhase('password');
		} catch (error) {
			setErrorKey(toVerificationErrorKey(error));
		}
	};

	/** Resolves to a field error key for the new password, or null (done, or a form-level error in `errorKey`). */
	const save = async (newPassword: string): Promise<string | null> => {
		clearErrors();
		try {
			const { data } = await resetPassword({ variables: { input: { verificationToken: token, newPassword } } });
			const accessToken = data?.resetPassword.accessToken;
			if (!accessToken) return null;
			await startSession(accessToken);
			await router.push('/');
			return null;
		} catch (error) {
			const fieldKey = getErrorMessages(error)
				.map((message) => PASSWORD_ERRORS[message])
				.find(Boolean);
			if (fieldKey) return fieldKey;
			const key = toVerificationErrorKey(error);
			if (key === 'errors:verify.expired') startOver();
			setErrorKey(key);
			return null;
		}
	};

	/** Back to the nick: a typo, or a token that expired. */
	const startOver = () => {
		setPhase('nick');
		setCode('');
		setToken('');
	};

	return {
		phase,
		nick,
		setNick,
		code,
		setCode,
		nickError,
		codeError,
		errorKey,
		resendInSec,
		busy: sending || checking || saving,
		submit: () => (phase === 'nick' ? send() : verify()),
		resend: send,
		save,
		startOver: () => {
			clearErrors();
			startOver();
		},
	};
};
