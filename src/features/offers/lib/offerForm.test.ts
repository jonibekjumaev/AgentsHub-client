import { describe, expect, it } from 'vitest';
import { makeOffer } from '../test/fixtures';
import { OfferErrorMessage, fromOffer, offerErrorKey, offerFormSchema, toOfferInput, toOfferUpdate } from './offerForm';

const valid = {
	offerPrice: '300',
	offerCurrency: 'USD' as const,
	offerDeliveryDays: '7',
	offerMessage: 'I built three support bots like this one.',
	productId: '',
};

const errorsOf = (values: typeof valid) => {
	const result = offerFormSchema.safeParse(values);
	return result.success
		? {}
		: Object.fromEntries(result.error.issues.map((issue) => [issue.path.join('.'), issue.message]));
};

describe('offerFormSchema (§3.6a)', () => {
	it('accepts a valid offer and trims the message', () => {
		const result = offerFormSchema.parse({ ...valid, offerMessage: `  ${valid.offerMessage}  ` });
		expect(result.offerMessage).toBe(valid.offerMessage);
	});

	it.each([
		['', 'offers:form.errors.priceRequired'],
		['0', 'offers:form.errors.pricePositive'],
		['-3', 'offers:form.errors.pricePositive'],
		['abc', 'offers:form.errors.pricePositive'],
	])('price %p → %s', (offerPrice, message) => {
		expect(errorsOf({ ...valid, offerPrice })).toEqual({ offerPrice: message });
	});

	it.each([
		['', 'offers:form.errors.daysRequired'],
		['0', 'offers:form.errors.daysRange'],
		['366', 'offers:form.errors.daysRange'],
		['2.5', 'offers:form.errors.daysRange'],
	])('days %p → %s', (offerDeliveryDays, message) => {
		expect(errorsOf({ ...valid, offerDeliveryDays })).toEqual({ offerDeliveryDays: message });
	});

	it('counts the message after trimming (20–2000)', () => {
		expect(errorsOf({ ...valid, offerMessage: `   ${'a'.repeat(19)}   ` })).toEqual({
			offerMessage: 'offers:form.errors.messageLength',
		});
		expect(errorsOf({ ...valid, offerMessage: 'a'.repeat(2001) })).toEqual({
			offerMessage: 'offers:form.errors.messageLength',
		});
		expect(errorsOf({ ...valid, offerMessage: 'a'.repeat(20) })).toEqual({});
	});
});

describe('inputs', () => {
	it('toOfferInput leaves out an empty agent', () => {
		expect(toOfferInput('b1', offerFormSchema.parse(valid))).toEqual({
			briefId: 'b1',
			offerPrice: 300,
			offerCurrency: 'USD' as const,
			offerDeliveryDays: 7,
			offerMessage: valid.offerMessage,
		});
		expect(toOfferInput('b1', offerFormSchema.parse({ ...valid, productId: 'p1' }))).toMatchObject({ productId: 'p1' });
	});

	it('toOfferUpdate sends only what changed; a removed agent is null; nothing changed → null', () => {
		const initial = fromOffer(makeOffer({ productData: { _id: 'p1', productTitle: 'Bot' } }));
		expect(toOfferUpdate('o1', initial, offerFormSchema.parse(initial))).toBeNull();
		expect(
			toOfferUpdate('o1', initial, offerFormSchema.parse({ ...initial, offerPrice: '250.00', productId: '' })),
		).toEqual({
			_id: 'o1',
			offerPrice: 250,
			productId: null,
		});
	});
});

describe('offerErrorKey', () => {
	it('maps the D-48 messages to keys, anything else to null', () => {
		expect(offerErrorKey([OfferErrorMessage.Expired])).toBe('offers:errors.expired');
		expect(offerErrorKey([OfferErrorMessage.AlreadyPending])).toBe('offers:errors.alreadyPending');
		expect(offerErrorKey(['Something went wrong!'])).toBeNull();
	});
});
