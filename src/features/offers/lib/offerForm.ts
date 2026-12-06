import * as z from 'zod/mini';
import type { Currency } from '@/gql/enums';
import type { OfferFieldsFragment, OfferInput, OfferUpdate } from '@/gql/graphql';

/** The offer form rules (FRONTEND_MIGRATION §3.6a, D-48). Messages are i18n keys in offers.json (form.errors.*). */
export const OFFER_MESSAGE_MIN = 20;
export const OFFER_MESSAGE_MAX = 2000;
export const OFFER_DAYS_MIN = 1;
export const OFFER_DAYS_MAX = 365;

export type OfferFormValues = {
	offerPrice: string;
	/** D-65: the currency of the price, stored and shown as written. */
	offerCurrency: Currency;
	offerDeliveryDays: string;
	offerMessage: string;
	/** '' = no agent attached */
	productId: string;
};

export const EMPTY_OFFER_FORM: OfferFormValues = {
	offerPrice: '',
	offerCurrency: 'USD',
	offerDeliveryDays: '',
	offerMessage: '',
	productId: '',
};

const key = (name: string) => `offers:form.errors.${name}`;

/** "300", " 19.5 " → number; anything else → null. */
const parseNumber = (text: string): number | null => {
	if (text.trim() === '') return null;
	const value = Number(text);
	return Number.isFinite(value) ? value : null;
};

export const offerFormSchema = z
	.object({
		offerPrice: z.string(),
		offerCurrency: z.enum(['USD', 'UZS']),
		offerDeliveryDays: z.string(),
		offerMessage: z
			.string()
			.check(
				z.trim(),
				z.minLength(1, key('messageRequired')),
				z.minLength(OFFER_MESSAGE_MIN, key('messageLength')),
				z.maxLength(OFFER_MESSAGE_MAX, key('messageLength')),
			),
		productId: z.string(),
	})
	.check(
		z.superRefine(
			(value, ctx) => {
				const price = parseNumber(value.offerPrice);
				const priceError =
					value.offerPrice.trim() === ''
						? key('priceRequired')
						: price === null || price <= 0
						? key('pricePositive')
						: value.offerCurrency === 'UZS' && !Number.isInteger(price)
						? key('priceWhole') // D-65: no fraction of a soʻm
						: null;
				if (priceError)
					ctx.addIssue({ code: 'custom', path: ['offerPrice'], message: priceError, input: value.offerPrice });

				const days = parseNumber(value.offerDeliveryDays);
				const daysError =
					value.offerDeliveryDays.trim() === ''
						? key('daysRequired')
						: days === null || !Number.isInteger(days) || days < OFFER_DAYS_MIN || days > OFFER_DAYS_MAX
						? key('daysRange')
						: null;
				if (daysError) {
					ctx.addIssue({
						code: 'custom',
						path: ['offerDeliveryDays'],
						message: daysError,
						input: value.offerDeliveryDays,
					});
				}
			},
			{ when: () => true },
		),
	);

export type ValidOfferForm = z.output<typeof offerFormSchema>;

/** createOffer input: no agent → productId left out. */
export const toOfferInput = (briefId: string, form: ValidOfferForm): OfferInput => ({
	briefId,
	offerPrice: Number(form.offerPrice),
	offerCurrency: form.offerCurrency, // D-65
	offerDeliveryDays: Number(form.offerDeliveryDays),
	offerMessage: form.offerMessage,
	...(form.productId && { productId: form.productId }),
});

/** updateOffer input with only what changed; productId null detaches the agent. null when nothing changed. */
export const toOfferUpdate = (offerId: string, initial: OfferFormValues, form: ValidOfferForm): OfferUpdate | null => {
	const update: OfferUpdate = { _id: offerId };
	const currencyChanged = form.offerCurrency !== initial.offerCurrency;
	if (Number(form.offerPrice) !== Number(initial.offerPrice) || currencyChanged) update.offerPrice = Number(form.offerPrice);
	// D-65: the API checks the price in its final currency, so a new currency goes with the price
	if (currencyChanged) update.offerCurrency = form.offerCurrency;
	if (Number(form.offerDeliveryDays) !== Number(initial.offerDeliveryDays)) {
		update.offerDeliveryDays = Number(form.offerDeliveryDays);
	}
	if (form.offerMessage !== initial.offerMessage) update.offerMessage = form.offerMessage;
	if (form.productId !== initial.productId) update.productId = form.productId || null;
	return Object.keys(update).length > 1 ? update : null;
};

/** A stored offer as form values (edit, or "send again" prefilled with the last terms). */
export const fromOffer = (offer: OfferFieldsFragment): OfferFormValues => ({
	offerPrice: String(offer.offerPrice),
	offerCurrency: offer.offerCurrency,
	offerDeliveryDays: String(offer.offerDeliveryDays),
	offerMessage: offer.offerMessage,
	productId: offer.productData?._id ?? '',
});

/** The D-48 messages the UI tells apart (matched, never shown), and the key each one is shown as. */
export const OfferErrorMessage = {
	BriefNotOpen: 'This brief is not open for offers!',
	PricePositive: 'Price must be greater than 0!',
	InvalidProduct: 'The agent must be one of your active agents!',
	InvalidStatusChange: 'This offer can no longer be changed this way!',
	AlreadyPending: 'You already have a pending offer on this brief: edit it instead!',
	Expired: 'This offer has expired!',
	OfferDailyLimit: 'You can send at most 20 offers in 24 hours!',
	InviteDailyLimit: 'You can send at most 20 invites in 24 hours!',
	InvalidInviteTarget: 'Only an active creator can be invited!',
} as const;

const keyByMessage: Record<string, string> = {
	[OfferErrorMessage.BriefNotOpen]: 'offers:errors.briefNotOpen',
	[OfferErrorMessage.PricePositive]: 'offers:form.errors.pricePositive',
	[OfferErrorMessage.InvalidProduct]: 'offers:errors.invalidProduct',
	[OfferErrorMessage.InvalidStatusChange]: 'offers:errors.statusChanged',
	[OfferErrorMessage.AlreadyPending]: 'offers:errors.alreadyPending',
	[OfferErrorMessage.Expired]: 'offers:errors.expired',
	[OfferErrorMessage.OfferDailyLimit]: 'offers:errors.offerDailyLimit',
	[OfferErrorMessage.InviteDailyLimit]: 'offers:errors.inviteDailyLimit',
	[OfferErrorMessage.InvalidInviteTarget]: 'offers:errors.invalidInviteTarget',
};

/** The i18n key for a D-48 business error, or null when the messages hold none (then use toErrorKey). */
export const offerErrorKey = (messages: string[]): string | null => {
	for (const message of messages) {
		if (keyByMessage[message]) return keyByMessage[message];
	}
	return null;
};
