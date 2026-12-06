import { Box, FormLabel, NativeSelect, OutlinedInput } from '@mui/material';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { useTranslation } from 'next-i18next';
import type { Currency } from '@/gql/enums';

/** D-65: the currencies an amount can be written in, in the order they are offered. */
export const CURRENCIES: readonly Currency[] = ['USD', 'UZS'];

/** "$" / "soʻm": the short sign next to an amount input. */
export const currencySign = (currency: Currency): string => (currency === 'UZS' ? 'soʻm' : '$');

type CurrencyFieldProps<T extends FieldValues> = {
	control: Control<T>;
	name: FieldPath<T>;
	/** Defaults to the field name. */
	id?: string;
};

/**
 * D-65: the currency an amount (agent price, brief budget, offer price) is written in, next to its amount input.
 * The amount is stored and shown in it, never converted.
 */
export const CurrencyField = <T extends FieldValues>({ control, name, id }: CurrencyFieldProps<T>) => {
	const { t } = useTranslation('common');
	const fieldId = id ?? name;

	return (
		<Controller
			control={control}
			name={name}
			render={({ field }) => (
				<Box>
					<FormLabel htmlFor={fieldId}>{t('common:currency.label')}</FormLabel>
					<NativeSelect {...field} inputRef={field.ref} id={fieldId} fullWidth input={<OutlinedInput />}>
						{CURRENCIES.map((currency) => (
							<option key={currency} value={currency}>
								{t(`common:currency.${currency}`)}
							</option>
						))}
					</NativeSelect>
				</Box>
			)}
		/>
	);
};
