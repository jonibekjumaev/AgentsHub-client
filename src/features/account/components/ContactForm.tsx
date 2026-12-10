import { useState } from 'react';
import { Box, Button, Chip, IconButton, InputAdornment, Stack, Typography } from '@mui/material';
import {
	Email as EmailIcon,
	Telegram as TelegramIcon,
	Visibility as VisibilityIcon,
	VisibilityOff as VisibilityOffIcon,
} from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { CODE_LENGTH, FormAlert } from '@/features/auth';
import { FormTextField } from '@/shared/ui/FormField';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { useToast } from '@/shared/ui/toast';
import { home } from '@/theme/tokens';
import { useChannelChange, type ChannelChange } from '../hooks/useChannelChange';
import type { ContactChannel } from '../lib/accountForm';

type ContactFormProps = { channels: readonly ContactChannel[] };

/**
 * D-68 step 5, "Phone and email": the verified phone number (Telegram) and email, which one password reset codes go
 * to, and changing or adding either with the current password and a code to the new one. Private: only the member
 * (and admins) see them. Apollo writes the change into Member:<id>, so the rows update without a refetch.
 */
export const ContactForm = ({ channels }: ContactFormProps) => {
	const { t } = useTranslation(['account', 'auth', 'errors']);
	const toast = useToast();
	const flow = useChannelChange((channel) =>
		toast.success(t(channel === 'TELEGRAM' ? 'account:contact.phoneChanged' : 'account:contact.emailChanged')),
	);

	return (
		<Box
			component="section"
			aria-labelledby="contact-settings"
			sx={{ display: 'flex', flexDirection: 'column', gap: 5, p: 6, bgcolor: 'surface', border: 1, borderColor: 'border', borderRadius: home.radius.card }}
		>
			<Box>
				<Typography id="contact-settings" variant="h2" sx={{ fontSize: 20 }}>
					{t('account:contact.title')}
				</Typography>
				<Typography variant="body2" sx={{ mt: 1, color: 'muted' }}>
					{t('account:contact.text')}
				</Typography>
			</Box>
			{channels.map((row) => (
				<ContactRow key={row.channel} row={row} flow={flow} />
			))}
		</Box>
	);
};

const ContactRow = ({ row, flow }: { row: ContactChannel; flow: ChannelChange }) => {
	const { t } = useTranslation(['account', 'auth', 'errors']);
	const isTelegram = row.channel === 'TELEGRAM';
	const Icon = isTelegram ? TelegramIcon : EmailIcon;
	const open = flow.editing === row.channel;
	const labelId = `contact-${row.channel.toLowerCase()}`;
	const action = row.value && row.verified ? 'change' : row.value ? 'confirm' : 'add';

	return (
		<Box sx={{ borderTop: 1, borderColor: 'border', pt: 5 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
				<Icon aria-hidden="true" sx={{ color: 'muted' }} />
				<Box sx={{ flex: '1 1 220px', minWidth: 0 }}>
					<Typography id={labelId} component="p" sx={{ fontSize: 14, fontWeight: 700 }}>
						{t(isTelegram ? 'account:contact.phone' : 'account:contact.email')}
					</Typography>
					<Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere', color: row.value ? 'text.primary' : 'muted' }}>
						{row.value ?? t('account:contact.none')}
					</Typography>
					<Stack direction="row" spacing={1.5} sx={{ mt: 1.5, flexWrap: 'wrap', rowGap: 1.5 }}>
						{row.value && (
							<Chip
								component="span"
								size="small"
								label={t(row.verified ? 'account:contact.verified' : 'account:contact.unverified')}
								sx={{
									fontSize: 11,
									fontWeight: 700,
									...(row.verified
										? { bgcolor: 'successSoft', color: 'success.main' }
										: { bgcolor: 'warningSoft', color: 'warning.main' }),
								}}
							/>
						)}
						{row.resetsHere && (
							<Chip
								component="span"
								size="small"
								label={t('account:contact.resetsHere')}
								sx={{ fontSize: 11, fontWeight: 700, bgcolor: 'accentSoft', color: 'primary.main' }}
							/>
						)}
					</Stack>
				</Box>
				{!open && (
					<Button
						variant="outlined"
						size="small"
						aria-describedby={labelId}
						onClick={() => flow.open(row.channel, row.verified ? '' : (row.value ?? ''))}
					>
						{t(`account:contact.${action}`)}
					</Button>
				)}
			</Box>
			{open && <ChangeEditor row={row} flow={flow} />}
		</Box>
	);
};

const ChangeEditor = ({ row, flow }: { row: ContactChannel; flow: ChannelChange }) => {
	const { t } = useTranslation(['account', 'auth', 'common', 'errors']);
	const [showPassword, setShowPassword] = useState(false);
	const isTelegram = row.channel === 'TELEGRAM';
	const id = row.channel.toLowerCase();

	return (
		<Box
			component="form"
			noValidate
			aria-label={t(isTelegram ? 'account:contact.phoneFormLabel' : 'account:contact.emailFormLabel')}
			onSubmit={(event) => {
				event.preventDefault();
				void flow.submit();
			}}
			sx={{ display: 'grid', gap: 4, maxWidth: 420, mt: 4 }}
		>
			{flow.errorKey && <FormAlert severity="error">{t(flow.errorKey)}</FormAlert>}
			{flow.phase === 'target' ? (
				<>
					<FormTextField
						id={`contact-${id}-target`}
						label={t(isTelegram ? 'account:contact.newPhone' : 'account:contact.newEmail')}
						hint={t(isTelegram ? 'auth:verify.phoneHint' : 'auth:verify.emailHint')}
						error={flow.targetError ? t(flow.targetError) : undefined}
						value={flow.target}
						onChange={(event) => flow.setTarget(event.target.value)}
						type={isTelegram ? 'tel' : 'email'}
						autoComplete={isTelegram ? 'tel' : 'email'}
						inputProps={{ inputMode: isTelegram ? 'tel' : 'email', autoCapitalize: 'none', spellCheck: false }}
					/>
					<FormTextField
						id={`contact-${id}-password`}
						label={t('account:password.current')}
						hint={t('account:contact.passwordHint')}
						error={flow.passwordError ? t(flow.passwordError) : undefined}
						value={flow.password}
						onChange={(event) => flow.setPassword(event.target.value)}
						type={showPassword ? 'text' : 'password'}
						autoComplete="current-password"
						endAdornment={
							<InputAdornment position="end">
								<IconButton
									edge="end"
									size="small"
									aria-label={t(showPassword ? 'common:field.hidePassword' : 'common:field.showPassword')}
									onClick={() => setShowPassword((value) => !value)}
									sx={{ color: 'muted', mr: 0.5 }}
								>
									{showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
								</IconButton>
							</InputAdornment>
						}
					/>
					<Stack direction="row" spacing={3}>
						<SubmitButton loading={flow.busy} sx={{ height: 44, px: 5 }}>
							{t('auth:verify.send')}
						</SubmitButton>
						<Button variant="text" onClick={flow.close} disabled={flow.busy}>
							{t('account:contact.cancel')}
						</Button>
					</Stack>
				</>
			) : (
				<>
					<FormAlert severity="info">
						{t(isTelegram ? 'auth:verify.sentTelegram' : 'auth:verify.sentEmail', { target: flow.maskedTarget })}
					</FormAlert>
					<FormTextField
						id={`contact-${id}-code`}
						label={t('auth:fields.code')}
						hint={t('auth:verify.codeHint', { count: CODE_LENGTH })}
						error={flow.codeError ? t(flow.codeError) : undefined}
						value={flow.code}
						onChange={(event) => flow.setCode(event.target.value)}
						autoComplete="one-time-code"
						inputProps={{ inputMode: 'numeric', maxLength: CODE_LENGTH + 2 }}
					/>
					<Stack direction="row" spacing={3}>
						<SubmitButton loading={flow.busy} sx={{ height: 44, px: 5 }}>
							{t('auth:verify.confirm')}
						</SubmitButton>
						<Button variant="text" onClick={flow.close} disabled={flow.busy}>
							{t('account:contact.cancel')}
						</Button>
					</Stack>
					<Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
						<Button variant="text" size="small" onClick={flow.changeTarget} disabled={flow.busy}>
							{t(isTelegram ? 'auth:verify.changePhone' : 'auth:verify.changeEmail')}
						</Button>
						<Button variant="text" size="small" onClick={() => void flow.resend()} disabled={flow.busy || flow.resendInSec > 0}>
							{flow.resendInSec > 0 ? t('auth:verify.resendIn', { seconds: flow.resendInSec }) : t('auth:verify.resend')}
						</Button>
					</Box>
				</>
			)}
		</Box>
	);
};
