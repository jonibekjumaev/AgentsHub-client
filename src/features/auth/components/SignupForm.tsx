import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Typography } from '@mui/material';
import { CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { MemberType } from '@/gql/enums';
import { RHFPasswordField, RHFTextField } from '@/shared/ui/RHFTextField';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { useGuestOnly } from '../hooks/useGuestOnly';
import { useSignup } from '../hooks/useSignup';
import { useSignupVerification, type VerifiedSignup } from '../hooks/useSignupVerification';
import { SIGNUP_CHANNELS } from '../lib/signupChannels';
import { meetsPasswordRule, signupSchema, type SignupData, type SignupValues } from '../schemas';
import { AuthCard, AuthCardSkeleton } from './AuthCard';
import { FormAlert } from './FormAlert';
import { RoleCards } from './RoleCards';
import { VerifyStep } from './VerifyStep';
import { WhyAgentsHub } from './WhyAgentsHub';

// Telegram is paused (SIGNUP_CHANNELS): the page then speaks of the email alone, not "a phone number or an email".
const EMAIL_ONLY = !SIGNUP_CHANNELS.includes('TELEGRAM');

/**
 * Signup.html in two steps (D-68): first a phone number (code in Telegram) or an email is proven, then role cards
 * (D-14), nick and password (D-26) with the step's token. "Why AiHubs" panel beside.
 */
export const SignupForm = () => {
	const { t } = useTranslation(['auth', 'errors']);
	const showForm = useGuestOnly();
	const { signup, errorKey, reset } = useSignup();
	const [verified, setVerified] = useState<VerifiedSignup | null>(null);
	const step = useSignupVerification(setVerified);

	// a token too old for signup: back to the code step, which says why
	const { reportExpired } = step;
	useEffect(() => {
		if (errorKey !== 'errors:verify.expired') return;
		setVerified(null);
		reset();
		reportExpired();
	}, [errorKey, reset, reportExpired]);

	const {
		control,
		handleSubmit,
		setValue,
		formState: { isSubmitting },
	} = useForm<SignupValues, unknown, SignupData>({
		resolver: zodResolver(signupSchema),
		// memberType starts unselected: the choice must be explicit (FRONTEND_MIGRATION §1.1) ...
		defaultValues: { memberNick: '', memberPassword: '' },
	});
	// ... unless the visitor came from a "Sell your agent" link (/signup?role=CREATOR): that click was the choice.
	// The other card stays one tap away. The query is there only once the router is ready (static page).
	const { isReady, query } = useRouter();
	useEffect(() => {
		if (!isReady) return;
		if (query.role === MemberType.Creator || query.role === MemberType.User) setValue('memberType', query.role);
	}, [isReady, query.role, setValue]);
	const password = useWatch({ control, name: 'memberPassword' }) ?? '';

	return (
		<Box sx={{ width: '100%', maxWidth: 1100, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start' }}>
			<Box sx={{ flex: '999 1 460px', minWidth: 0 }}>
				{showForm && !verified ? (
					<AuthCard
						title={t('auth:signup.title')}
						subtitle={t(EMAIL_ONLY ? 'auth:verify.subtitleEmail' : 'auth:verify.subtitle')}
						onSubmit={(event) => {
							event.preventDefault();
							void step.submit();
						}}
					>
						<VerifyStep step={step} />
						<Typography variant="caption" component="p" sx={{ lineHeight: 1.6 }}>
							{t(EMAIL_ONLY ? 'auth:signup.privacyEmail' : 'auth:signup.privacy')}
						</Typography>
					</AuthCard>
				) : showForm && verified ? (
					<AuthCard
						title={t('auth:signup.title')}
						subtitle={t('auth:signup.subtitle')}
						onSubmit={handleSubmit(async (data) => {
							await signup({ ...data, verificationToken: verified.verificationToken });
						})}
					>
						{errorKey && errorKey !== 'errors:verify.expired' && (
							<FormAlert severity="error">{t(errorKey)}</FormAlert>
						)}

						<Box
							role="status"
							sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', color: 'success.main' }}
						>
							<CheckCircleIcon fontSize="small" aria-hidden="true" />
							<Typography sx={{ fontWeight: 600, color: 'text.primary' }}>
								{t(verified.channel === 'TELEGRAM' ? 'auth:verify.verifiedPhone' : 'auth:verify.verifiedEmail', {
									target: verified.maskedTarget,
								})}
							</Typography>
							<Button variant="text" size="small" onClick={() => setVerified(null)} sx={{ ml: 'auto' }}>
								{t('auth:verify.change')}
							</Button>
						</Box>
						<RoleCards control={control} />
						<RHFTextField
							control={control}
							name="memberNick"
							id="signup-nick"
							label={t('auth:fields.nick')}
							hint={t('auth:signup.nickHint')}
							autoComplete="username"
							inputProps={{ autoCapitalize: 'none', spellCheck: false }}
						/>
						<RHFPasswordField
							control={control}
							name="memberPassword"
							id="signup-password"
							label={t('auth:fields.password')}
							hint={t('auth:signup.passwordRule')}
							hintState={meetsPasswordRule(password) ? 'valid' : undefined}
							autoComplete="new-password"
						/>
						<SubmitButton size="large" loading={isSubmitting}>
							{t('auth:signup.submit')}
						</SubmitButton>
						<Typography variant="caption" component="p" sx={{ lineHeight: 1.6 }}>
							{t(EMAIL_ONLY ? 'auth:signup.privacyEmail' : 'auth:signup.privacy')}
						</Typography>
					</AuthCard>
				) : (
					<AuthCardSkeleton fields={4} />
				)}
			</Box>
			<WhyAgentsHub />
		</Box>
	);
};
