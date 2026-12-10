import { useEffect, useState } from 'react';
import { useMutation } from '@apollo/client';
import { parseCode, parseTarget, type VerificationChannelValue } from '@/features/auth';
import { ErrorMessage, getErrorMessages, toVerificationErrorKey } from '@/shared/lib/errors';
import { ChangeVerifiedChannelMutation, RequestChannelChangeCodeMutation } from '../graphql/account';
import { AccountErrorMessage } from '../lib/accountForm';

type Phase = 'target' | 'code';

/**
 * D-68 step 5: change or add the verified phone number (Telegram) or email. One channel is edited at a time:
 * 1) the new value + the current password → a code to it, 2) the code → saved. `submit` does what the phase needs, so
 * Enter works in every field. Errors are i18n keys. "Send again" reuses the password typed in step 1.
 */
export const useChannelChange = (onChanged: (channel: VerificationChannelValue) => void) => {
	const [editing, setEditing] = useState<VerificationChannelValue | null>(null);
	const [phase, setPhase] = useState<Phase>('target');
	const [target, setTarget] = useState('');
	const [password, setPassword] = useState('');
	const [code, setCode] = useState('');
	const [maskedTarget, setMaskedTarget] = useState('');
	const [targetError, setTargetError] = useState<string | null>(null);
	const [passwordError, setPasswordError] = useState<string | null>(null);
	const [codeError, setCodeError] = useState<string | null>(null);
	const [errorKey, setErrorKey] = useState<string | null>(null);
	const [resendAt, setResendAt] = useState(0);
	const [now, setNow] = useState(() => Date.now());

	const [requestCode, { loading: sending }] = useMutation(RequestChannelChangeCodeMutation);
	const [changeChannel, { loading: saving }] = useMutation(ChangeVerifiedChannelMutation);

	// tick once a second only while the "send again" countdown runs
	useEffect(() => {
		if (resendAt <= now) return undefined;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [resendAt, now]);
	const resendInSec = Math.max(0, Math.ceil((resendAt - now) / 1000));

	const clearErrors = () => {
		setTargetError(null);
		setPasswordError(null);
		setCodeError(null);
		setErrorKey(null);
	};

	/** Opens the editor of one channel. `current`: an unverified value to start from (members from before D-68). */
	const open = (channel: VerificationChannelValue, current = '') => {
		clearErrors();
		setEditing(channel);
		setPhase('target');
		setTarget(current);
		setPassword('');
		setCode('');
	};

	const close = () => {
		clearErrors();
		setEditing(null);
		setPassword('');
		setCode('');
	};

	/** Back from the code to the address: a typo. */
	const changeTarget = () => {
		clearErrors();
		setPhase('target');
		setCode('');
	};

	const send = async (): Promise<void> => {
		if (!editing) return;
		clearErrors();
		const parsed = parseTarget(editing, target);
		if (!parsed.ok) setTargetError(parsed.key);
		if (!password) setPasswordError('account:errors.currentRequired');
		if (!parsed.ok || !password) return;
		try {
			const { data } = await requestCode({
				variables: { input: { channel: editing, target: parsed.value, currentPassword: password } },
			});
			const sent = data?.requestChannelChangeCode;
			if (!sent) return;
			setMaskedTarget(sent.maskedTarget);
			setResendAt(Date.now() + sent.resendAfterSec * 1000);
			setNow(Date.now());
			setCode('');
			setPhase('code');
		} catch (error) {
			const messages = getErrorMessages(error);
			if (messages.includes(AccountErrorMessage.WrongPassword)) {
				setPhase('target');
				setPasswordError('account:errors.wrongPassword');
			} else if (messages.includes(AccountErrorMessage.ChannelUnchanged)) {
				setPhase('target');
				setTargetError('account:errors.channelUnchanged');
			} else setErrorKey(toVerificationErrorKey(error));
		}
	};

	const verify = async (): Promise<void> => {
		if (!editing) return;
		clearErrors();
		const parsedCode = parseCode(code);
		const parsedTarget = parseTarget(editing, target);
		if (!parsedCode.ok) {
			setCodeError(parsedCode.key);
			return;
		}
		if (!parsedTarget.ok) return changeTarget();
		try {
			await changeChannel({
				variables: { input: { channel: editing, target: parsedTarget.value, verificationCode: parsedCode.value } },
			});
			const changed = editing;
			close();
			onChanged(changed);
		} catch (error) {
			// taken by another member: said only now, after the code proved the address is the member's own
			if (getErrorMessages(error).includes(ErrorMessage.TargetAlreadyRegistered)) setErrorKey('account:errors.contactTaken');
			else setErrorKey(toVerificationErrorKey(error));
		}
	};

	return {
		editing,
		phase,
		target,
		setTarget,
		password,
		setPassword,
		code,
		setCode,
		maskedTarget,
		targetError,
		passwordError,
		codeError,
		errorKey,
		resendInSec,
		busy: sending || saving,
		open,
		close,
		changeTarget,
		submit: () => (phase === 'target' ? send() : verify()),
		resend: send,
	};
};

export type ChannelChange = ReturnType<typeof useChannelChange>;
