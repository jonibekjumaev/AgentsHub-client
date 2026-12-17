import { Box, Button, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { Email as EmailIcon, Telegram as TelegramIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { FormTextField } from '@/shared/ui/FormField';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import type { SignupVerification } from '../hooks/useSignupVerification';
import { SIGNUP_CHANNELS } from '../lib/signupChannels';
import { CODE_LENGTH, type VerificationChannelValue } from '../schemas';
import { FormAlert } from './FormAlert';

/**
 * D-68, the first signup step's fields, inside the signup AuthCard (its form submits `step.submit`): the channel toggle
 * (only when SIGNUP_CHANNELS has more than one), the phone number or email,
 * then the 6-digit code with "send again" after the countdown.
 */
export const VerifyStep = ({ step }: { step: SignupVerification }) => {
	const { t } = useTranslation(['auth', 'errors']);
	const isTelegram = step.channel === 'TELEGRAM';

	return (
		<>
			{step.errorKey && <FormAlert severity="error">{t(step.errorKey)}</FormAlert>}

			{step.phase === 'target' ? (
				<>
					{SIGNUP_CHANNELS.length > 1 && (
						<Box>
							<Typography id="verify-channel-label" sx={{ fontSize: 14, fontWeight: 700, mb: 2 }}>
								{t('auth:verify.channelLegend')}
							</Typography>
							<ToggleButtonGroup
								exclusive
								fullWidth
								value={step.channel}
								onChange={(_, value: VerificationChannelValue | null) => value && step.setChannel(value)}
								aria-labelledby="verify-channel-label"
							>
								{SIGNUP_CHANNELS.map((channel) => (
									<ToggleButton key={channel} value={channel} sx={{ gap: 2 }}>
										{channel === 'TELEGRAM' ? (
											<TelegramIcon fontSize="small" aria-hidden="true" />
										) : (
											<EmailIcon fontSize="small" aria-hidden="true" />
										)}
										{t(channel === 'TELEGRAM' ? 'auth:verify.telegram' : 'auth:verify.email')}
									</ToggleButton>
								))}
							</ToggleButtonGroup>
						</Box>
					)}
					<FormTextField
						key={step.channel}
						id="verify-target"
						label={t(isTelegram ? 'auth:fields.phone' : 'auth:fields.email')}
						hint={t(isTelegram ? 'auth:verify.phoneHint' : 'auth:verify.emailHint')}
						error={step.targetError ? t(step.targetError) : undefined}
						value={step.target}
						onChange={(event) => step.setTarget(event.target.value)}
						type={isTelegram ? 'tel' : 'email'}
						autoComplete={isTelegram ? 'tel' : 'email'}
						inputProps={{ inputMode: isTelegram ? 'tel' : 'email', autoCapitalize: 'none', spellCheck: false }}
					/>
					<SubmitButton size="large" loading={step.busy}>
						{t('auth:verify.send')}
					</SubmitButton>
				</>
			) : (
				<>
					<FormAlert severity="info">
						{t(isTelegram ? 'auth:verify.sentTelegram' : 'auth:verify.sentEmail', { target: step.maskedTarget })}
					</FormAlert>
					<FormTextField
						id="verify-code"
						label={t('auth:fields.code')}
						hint={t('auth:verify.codeHint', { count: CODE_LENGTH })}
						error={step.codeError ? t(step.codeError) : undefined}
						value={step.code}
						onChange={(event) => step.setCode(event.target.value)}
						autoComplete="one-time-code"
						inputProps={{ inputMode: 'numeric', maxLength: CODE_LENGTH + 2 }}
					/>
					<SubmitButton size="large" loading={step.busy}>
						{t('auth:verify.confirm')}
					</SubmitButton>
					<Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
						<Button variant="text" size="small" onClick={step.changeTarget} disabled={step.busy}>
							{t(isTelegram ? 'auth:verify.changePhone' : 'auth:verify.changeEmail')}
						</Button>
						<Button
							variant="text"
							size="small"
							onClick={() => void step.resend()}
							disabled={step.busy || step.resendInSec > 0}
						>
							{step.resendInSec > 0
								? t('auth:verify.resendIn', { seconds: step.resendInSec })
								: t('auth:verify.resend')}
						</Button>
					</Box>
				</>
			)}
		</>
	);
};
