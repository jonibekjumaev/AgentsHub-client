import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Divider, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import { FormTextField } from '@/shared/ui/FormField';
import { RHFPasswordField } from '@/shared/ui/RHFTextField';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { useGuestOnly } from '../hooks/useGuestOnly';
import { CODE_LENGTH, meetsPasswordRule, resetPasswordSchema, type ResetPasswordValues } from '../schemas';
import { AuthCard, AuthCardSkeleton } from './AuthCard';
import { AuthSwitchLink } from './AuthSwitchLink';
import { FormAlert } from './FormAlert';

/**
 * D-68 "Forgot password?": nick → the code sent to the confirmed phone number (Telegram) or email → a new password.
 * The member ends up logged in; every other device is signed out.
 */
export const ForgotPasswordForm = () => {
	const { t } = useTranslation(['auth', 'errors']);
	const showForm = useGuestOnly();
	const flow = useForgotPassword();
	const {
		control,
		handleSubmit,
		setError,
		watch,
		formState: { isSubmitting },
	} = useForm<ResetPasswordValues>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: { newPassword: '', confirmPassword: '' },
		mode: 'onTouched',
	});

	if (!showForm) return <Box sx={{ width: '100%', maxWidth: 440 }}><AuthCardSkeleton /></Box>;

	const back = (
		<>
			<Divider />
			<Typography variant="body2" sx={{ color: 'muted', textAlign: 'center' }}>
				<AuthSwitchLink to="login" promptKey="auth:forgot.remembered" linkKey="auth:forgot.loginLink" />
			</Typography>
		</>
	);

	if (flow.phase === 'password') {
		return (
			<Box sx={{ width: '100%', maxWidth: 440 }}>
				<AuthCard
					title={t('auth:forgot.newTitle')}
					subtitle={t('auth:forgot.newSubtitle')}
					onSubmit={handleSubmit(async ({ newPassword }) => {
						const fieldKey = await flow.save(newPassword);
						if (fieldKey) setError('newPassword', { message: fieldKey }, { shouldFocus: true });
					})}
				>
					{flow.errorKey && <FormAlert severity="error">{t(flow.errorKey)}</FormAlert>}
					<RHFPasswordField
						control={control}
						name="newPassword"
						id="reset-new-password"
						label={t('auth:forgot.newPassword')}
						hint={t('auth:signup.passwordRule')}
						hintState={meetsPasswordRule(watch('newPassword')) ? 'valid' : undefined}
						autoComplete="new-password"
					/>
					<RHFPasswordField
						control={control}
						name="confirmPassword"
						id="reset-confirm-password"
						label={t('auth:forgot.confirmPassword')}
						autoComplete="new-password"
					/>
					<SubmitButton size="large" loading={isSubmitting || flow.busy}>
						{t('auth:forgot.save')}
					</SubmitButton>
				</AuthCard>
			</Box>
		);
	}

	return (
		<Box sx={{ width: '100%', maxWidth: 440 }}>
			<AuthCard
				title={t('auth:forgot.title')}
				subtitle={t('auth:forgot.subtitle')}
				onSubmit={(event) => {
					event.preventDefault();
					void flow.submit();
				}}
			>
				{flow.errorKey && <FormAlert severity="error">{t(flow.errorKey)}</FormAlert>}

				{flow.phase === 'nick' ? (
					<>
						<FormTextField
							id="forgot-nick"
							label={t('auth:fields.nick')}
							error={flow.nickError ? t(flow.nickError) : undefined}
							value={flow.nick}
							onChange={(event) => flow.setNick(event.target.value)}
							autoComplete="username"
							inputProps={{ autoCapitalize: 'none', spellCheck: false }}
						/>
						<SubmitButton size="large" loading={flow.busy}>
							{t('auth:forgot.send')}
						</SubmitButton>
					</>
				) : (
					<>
						<FormAlert severity="info">{t('auth:forgot.sent', { nick: flow.nick.trim() })}</FormAlert>
						<FormTextField
							id="forgot-code"
							label={t('auth:fields.code')}
							hint={t('auth:verify.codeHint', { count: CODE_LENGTH })}
							error={flow.codeError ? t(flow.codeError) : undefined}
							value={flow.code}
							onChange={(event) => flow.setCode(event.target.value)}
							autoComplete="one-time-code"
							inputProps={{ inputMode: 'numeric', maxLength: CODE_LENGTH + 2 }}
						/>
						<SubmitButton size="large" loading={flow.busy}>
							{t('auth:verify.confirm')}
						</SubmitButton>
						<Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
							<Button variant="text" size="small" onClick={flow.startOver} disabled={flow.busy}>
								{t('auth:forgot.changeNick')}
							</Button>
							<Button
								variant="text"
								size="small"
								onClick={() => void flow.resend()}
								disabled={flow.busy || flow.resendInSec > 0}
							>
								{flow.resendInSec > 0
									? t('auth:verify.resendIn', { seconds: flow.resendInSec })
									: t('auth:verify.resend')}
							</Button>
						</Box>
						<Typography variant="caption" component="p" sx={{ lineHeight: 1.6 }}>
							{t('auth:forgot.noCode')}
						</Typography>
					</>
				)}
				{back}
			</AuthCard>
		</Box>
	);
};
