import { useEffect, useId, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	InputAdornment,
	NativeSelect,
	Stack,
	Typography,
} from '@mui/material';
import { Controller, useForm, useWatch, type Resolver } from 'react-hook-form';
import { useTranslation } from 'next-i18next';
import type { Currency } from '@/gql/enums';
import type { OfferFieldsFragment } from '@/gql/graphql';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { FormField } from '@/shared/ui/FormField';
import { CurrencyField, currencySign } from '@/shared/ui/CurrencyField';
import { RHFTextField } from '@/shared/ui/RHFTextField';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { useToast } from '@/shared/ui/toast';
import { home } from '@/theme/tokens';
import { CreateOfferMutation, OFFER_REFETCH, OfferAgentsQuery, UpdateOfferMutation } from '../graphql/offers';
import {
	EMPTY_OFFER_FORM,
	OFFER_MESSAGE_MAX,
	OfferErrorMessage,
	fromOffer,
	offerErrorKey,
	offerFormSchema,
	toOfferInput,
	toOfferUpdate,
	type OfferFormValues,
	type ValidOfferForm,
} from '../lib/offerForm';

type OfferFormDialogProps = {
	open: boolean;
	onClose: () => void;
	briefId: string;
	briefTitle: string;
	/**
	 * send: a first offer. resend: createOffer again, prefilled with the last terms (the same offer comes back, D-48).
	 * edit: updateOffer of a PENDING offer (restarts its 14 days).
	 */
	mode: 'send' | 'resend' | 'edit';
	offer?: OfferFieldsFragment | null;
	/** D-65: a new offer starts in the brief's currency; the creator can change it. */
	defaultCurrency?: Currency;
};

/**
 * The offer form (§3.6a): price (USD or UZS, D-65), delivery days, a message and optionally one of the creator's ACTIVE agents.
 * Validation mirrors the API; its business errors are shown as one translated line, never as backend text.
 */
export const OfferFormDialog = ({ open, onClose, briefId, briefTitle, mode, offer, defaultCurrency = 'USD' }: OfferFormDialogProps) => {
	const { t } = useTranslation(['offers', 'common', 'errors']);
	const toast = useToast();
	const id = useId();
	const titleId = `${id}-title`;
	const [formError, setFormError] = useState<string | null>(null);
	const empty: OfferFormValues = { ...EMPTY_OFFER_FORM, offerCurrency: defaultCurrency };
	const initial = offer ? fromOffer(offer) : empty;

	const agents = useQuery(OfferAgentsQuery, { skip: !open });
	const [create, creating] = useMutation(CreateOfferMutation, { refetchQueries: OFFER_REFETCH });
	const [update, updating] = useMutation(UpdateOfferMutation, { refetchQueries: OFFER_REFETCH });
	const loading = creating.loading || updating.loading;

	const { control, handleSubmit, reset, setError } = useForm<OfferFormValues, unknown, ValidOfferForm>({
		defaultValues: initial,
		resolver: zodResolver(offerFormSchema) as unknown as Resolver<OfferFormValues, unknown, ValidOfferForm>,
		mode: 'onTouched',
	});
	const currency = useWatch({ control, name: 'offerCurrency' });

	useEffect(() => {
		if (open) {
			reset(offer ? fromOffer(offer) : { ...EMPTY_OFFER_FORM, offerCurrency: defaultCurrency });
			setFormError(null);
		}
	}, [open, offer, reset, defaultCurrency]);

	const onSubmit = async (form: ValidOfferForm) => {
		setFormError(null);
		try {
			if (mode === 'edit' && offer) {
				const input = toOfferUpdate(offer._id, initial, form);
				if (input) await update({ variables: { input } });
			} else {
				await create({ variables: { input: toOfferInput(briefId, form) } });
			}
			toast.success(t(`offers:form.done.${mode}`));
			onClose();
		} catch (error) {
			const messages = getErrorMessages(error);
			if (messages.includes(OfferErrorMessage.PricePositive)) {
				setError('offerPrice', { message: 'offers:form.errors.pricePositive' });
				return;
			}
			setFormError(t(offerErrorKey(messages) ?? toErrorKey(error)));
		}
	};

	const agentList = agents.data?.getCreatorProducts.list ?? [];

	return (
		<Dialog
			open={open}
			onClose={loading ? undefined : onClose}
			aria-labelledby={titleId}
			fullWidth
			maxWidth="sm"
			PaperProps={{ sx: { borderRadius: home.radius.card } }}
		>
			<form noValidate onSubmit={(event) => void handleSubmit(onSubmit)(event)}>
				<DialogTitle id={titleId} variant="h3" component="h2" sx={{ pt: 6, px: 6 }}>
					{t(`offers:form.title.${mode}`)}
					<Typography
						component="span"
						sx={{ display: 'block', mt: 1, fontSize: 14, color: 'muted', fontWeight: 500, overflowWrap: 'anywhere' }}
					>
						{briefTitle}
					</Typography>
				</DialogTitle>
				<DialogContent sx={{ px: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
					{formError && (
						<Typography role="alert" sx={{ fontSize: 14, color: 'danger', fontWeight: 600 }}>
							{formError}
						</Typography>
					)}
					<Stack direction="row" spacing={3} sx={{ alignItems: 'flex-start' }}>
						<Box sx={{ flex: '0 0 130px' }}>
							<CurrencyField control={control} name="offerCurrency" id={`${id}-currency`} />
						</Box>
						<Box sx={{ flex: 1, minWidth: 0 }}>
							<RHFTextField
								name="offerPrice"
								control={control}
								id={`${id}-price`}
								label={t('offers:form.price')}
								required
								inputMode={currency === 'UZS' ? 'numeric' : 'decimal'}
								startAdornment={<InputAdornment position="start">{currencySign(currency)}</InputAdornment>}
							/>
						</Box>
					</Stack>
					<RHFTextField
						name="offerDeliveryDays"
						control={control}
						id={`${id}-days`}
						label={t('offers:form.days')}
						hint={t('offers:form.daysHint')}
						required
						inputMode="numeric"
					/>
					<RHFTextField
						name="offerMessage"
						control={control}
						id={`${id}-message`}
						label={t('offers:form.message')}
						hint={t('offers:form.messageHint')}
						required
						multiline
						minRows={5}
						maxLength={OFFER_MESSAGE_MAX}
					/>
					{agentList.length > 0 && (
						<Controller
							name="productId"
							control={control}
							render={({ field: { ref, ...field } }) => (
								<FormField id={`${id}-agent`} label={t('offers:form.agent')} hint={t('offers:form.agentHint')}>
									{(fieldControl) => (
										<NativeSelect
											{...field}
											inputRef={ref}
											id={fieldControl.id}
											inputProps={{ 'aria-describedby': fieldControl['aria-describedby'] }}
											fullWidth
										>
											<option value="">{t('offers:form.noAgent')}</option>
											{agentList.map((agent) => (
												<option key={agent._id} value={agent._id}>
													{agent.productTitle}
												</option>
											))}
										</NativeSelect>
									)}
								</FormField>
							)}
						/>
					)}
				</DialogContent>
				<DialogActions sx={{ px: 6, pb: 6, gap: 2 }}>
					<Button variant="outlined" onClick={onClose} disabled={loading}>
						{t('common:actions.cancel')}
					</Button>
					<SubmitButton loading={loading}>{t(`offers:form.submit.${mode}`)}</SubmitButton>
				</DialogActions>
			</form>
		</Dialog>
	);
};
