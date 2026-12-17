import { useEffect, useState } from 'react';
import { useMutation } from '@apollo/client';
import type { AuthErrorMode } from '@/apollo/errorLink';
import { toVerificationErrorKey, type ErrorKey } from '@/shared/lib/errors';
import { RequestSignupCodeMutation, VerifySignupCodeMutation } from '../graphql/auth';
import { SIGNUP_CHANNELS } from '../lib/signupChannels';
import { parseCode, parseTarget, type VerificationChannelValue } from '../schemas';

const context: { authErrors: AuthErrorMode } = { authErrors: 'ignore' };

/** What the account step needs once the phone number or email is proven. */
export type VerifiedSignup = {
	verificationToken: string;
	channel: VerificationChannelValue;
	maskedTarget: string;
};

type Phase = 'target' | 'code';

/**
 * D-68, the first signup step: pick a channel (SIGNUP_CHANNELS: email only for now), get a code, type it back. `submit` does whatever the current
 * phase needs (send the code, or check it), so Enter in either field works. Field errors are i18n keys.
 */
export const useSignupVerification = (onVerified: (verified: VerifiedSignup) => void) => {
	const [channel, setChannelState] = useState<VerificationChannelValue>(SIGNUP_CHANNELS[0]);
	const [target, setTarget] = useState('');
	const [code, setCode] = useState('');
	const [phase, setPhase] = useState<Phase>('target');
	const [maskedTarget, setMaskedTarget] = useState('');
	const [targetError, setTargetError] = useState<string | null>(null);
	const [codeError, setCodeError] = useState<string | null>(null);
	const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);
	const [resendAt, setResendAt] = useState(0);
	const [now, setNow] = useState(() => Date.now());

	const [requestCode, { loading: sending }] = useMutation(RequestSignupCodeMutation, { context });
	const [checkCode, { loading: checking }] = useMutation(VerifySignupCodeMutation, { context });

	// tick once a second only while the "send again" countdown runs
	useEffect(() => {
		if (resendAt <= now) return undefined;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [resendAt, now]);
	const resendInSec = Math.max(0, Math.ceil((resendAt - now) / 1000));

	const clearErrors = () => {
		setTargetError(null);
		setCodeError(null);
		setErrorKey(null);
	};

	const setChannel = (next: VerificationChannelValue) => {
		setChannelState(next);
		setTarget('');
		setPhase('target');
		clearErrors();
	};

	/** Back from the code to the address: to fix a typo or switch channels. */
	const changeTarget = () => {
		setPhase('target');
		setCode('');
		clearErrors();
	};

	const send = async (): Promise<void> => {
		clearErrors();
		const parsed = parseTarget(channel, target);
		if (!parsed.ok) {
			setTargetError(parsed.key);
			return;
		}
		try {
			const { data } = await requestCode({ variables: { input: { channel, target: parsed.value } } });
			const sent = data?.requestSignupCode;
			if (!sent) return;
			setMaskedTarget(sent.maskedTarget);
			setResendAt(Date.now() + sent.resendAfterSec * 1000);
			setNow(Date.now());
			setCode('');
			setPhase('code');
		} catch (error) {
			setErrorKey(toVerificationErrorKey(error));
		}
	};

	const verify = async (): Promise<void> => {
		clearErrors();
		const parsedCode = parseCode(code);
		const parsedTarget = parseTarget(channel, target);
		if (!parsedCode.ok) {
			setCodeError(parsedCode.key);
			return;
		}
		if (!parsedTarget.ok) return changeTarget();
		try {
			const { data } = await checkCode({
				variables: { input: { channel, target: parsedTarget.value, verificationCode: parsedCode.value } },
			});
			const passed = data?.verifySignupCode;
			if (passed) onVerified({ verificationToken: passed.verificationToken, channel, maskedTarget });
		} catch (error) {
			setErrorKey(toVerificationErrorKey(error));
		}
	};

	const submit = () => (phase === 'target' ? send() : verify());

	/** The account step's token was refused (too old): start over from the address, saying why. */
	const reportExpired = () => {
		changeTarget();
		setErrorKey('errors:verify.expired');
	};

	return {
		channel,
		setChannel,
		target,
		setTarget,
		code,
		setCode,
		phase,
		maskedTarget,
		targetError,
		codeError,
		errorKey,
		resendInSec,
		busy: sending || checking,
		submit,
		resend: send,
		changeTarget,
		reportExpired,
	};
};

export type SignupVerification = ReturnType<typeof useSignupVerification>;
