import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { CreateOfferMutation, OfferAgentsQuery } from '../graphql/offers';
import { BRIEF_ID, creatorMe, makeOffer, ownerMe } from '../test/fixtures';
import { CreatorOfferCard } from './CreatorOfferCard';

const agentsMock = (): MockedResponse => ({
	request: { query: OfferAgentsQuery },
	result: {
		data: {
			getCreatorProducts: {
				__typename: 'Products',
				list: [{ __typename: 'Product', _id: '6ac7992dd87bde19b9216f01', productTitle: 'Order bot' }],
			},
		},
	},
});

const input = {
	briefId: BRIEF_ID,
	offerPrice: 300,
	offerCurrency: 'USD' as const,
	offerDeliveryDays: 7,
	offerMessage: 'I built three support bots like this one.',
};

const render = (
	props: Partial<Parameters<typeof CreatorOfferCard>[0]> = {},
	mocks: MockedResponse[] = [],
	me = creatorMe,
) =>
	renderWithProviders(
		<CreatorOfferCard
			briefId={BRIEF_ID}
			briefTitle="Bakery bot"
			briefStatus="OPEN"
			meOffer={null}
			meInvited={false}
			ready
			{...props}
		/>,
		{ mocks, auth: { status: 'member', me: me as Me } },
	);

describe('CreatorOfferCard (D-48)', () => {
	it('renders nothing for a user or a guest', () => {
		const { container } = render({}, [], ownerMe);
		expect(container).toBeEmptyDOMElement();
	});

	it('sends a first offer: the form validates, then createOffer with the trimmed message', async () => {
		const user = userEvent.setup();
		const created = vi.fn(() => ({ data: { createOffer: makeOffer() } }));
		render({}, [agentsMock(), { request: { query: CreateOfferMutation, variables: { input } }, result: created }]);

		await user.click(screen.getByRole('button', { name: 'Send an offer' }));
		const dialog = await screen.findByRole('dialog', { name: /Send an offer/ });
		await user.click(within(dialog).getByRole('button', { name: 'Send offer' }));
		expect(await within(dialog).findByText('Enter your price.')).toBeInTheDocument();
		expect(created).not.toHaveBeenCalled();

		await user.type(within(dialog).getByLabelText(/Your price/), '300');
		await user.type(within(dialog).getByLabelText(/Delivery time/), '7');
		await user.type(within(dialog).getByLabelText(/Message to the author/), `  ${input.offerMessage}  `);
		await user.click(within(dialog).getByRole('button', { name: 'Send offer' }));

		await waitFor(() => expect(created).toHaveBeenCalled());
		expect(await screen.findByText('Your offer was sent.')).toBeInTheDocument();
	});

	it('shows a server business error as one translated line, never backend text', async () => {
		const user = userEvent.setup();
		render({}, [
			agentsMock(),
			{
				request: { query: CreateOfferMutation, variables: { input } },
				result: {
					errors: [{ message: 'You can send at most 20 offers in 24 hours!', extensions: { code: 'BAD_REQUEST' } }],
				},
			},
		]);

		await user.click(screen.getByRole('button', { name: 'Send an offer' }));
		const dialog = await screen.findByRole('dialog');
		await user.type(within(dialog).getByLabelText(/Your price/), '300');
		await user.type(within(dialog).getByLabelText(/Delivery time/), '7');
		await user.type(within(dialog).getByLabelText(/Message to the author/), input.offerMessage);
		await user.click(within(dialog).getByRole('button', { name: 'Send offer' }));

		expect(await within(dialog).findByRole('alert')).toHaveTextContent('You can send at most 20 offers in 24 hours.');
	});

	it('a PENDING offer: its terms, the days left, Edit and Withdraw', () => {
		vi.useFakeTimers({ now: new Date('2026-11-13T10:00:00.000Z'), toFake: ['Date'] });
		render({ meOffer: makeOffer() });
		vi.useRealTimers();

		const card = screen.getByRole('region', { name: 'Your offer' });
		expect(within(card).getByText('Pending')).toBeInTheDocument();
		expect(within(card).getByText('$300')).toBeInTheDocument();
		expect(within(card).getByText('Delivery in 7 days')).toBeInTheDocument();
		expect(within(card).getByText('Expires in 11 days without an answer.')).toBeInTheDocument();
		expect(within(card).getByRole('button', { name: 'Edit' })).toBeInTheDocument();
		expect(within(card).getByRole('button', { name: 'Withdraw' })).toBeInTheDocument();
	});

	it.each([
		['WITHDRAWN', null, 'Withdrawn'],
		['EXPIRED', null, 'Expired'],
		['DECLINED', 'BRIEF_CLOSED', 'Brief closed'],
	] as const)('a %s offer on an open brief can be sent again', (offerStatus, offerCloseReason, pill) => {
		render({ meOffer: makeOffer({ offerStatus, offerCloseReason, expiresAt: null }) });
		expect(screen.getByText(pill)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Send again' })).toBeInTheDocument();
	});

	it('an ACCEPTED offer offers no action; the invite shows as a note', () => {
		render({ meOffer: makeOffer({ offerStatus: 'ACCEPTED', expiresAt: null }), meInvited: true });
		expect(screen.getByText('Accepted')).toBeInTheDocument();
		expect(screen.getByText('The author invited you to send an offer.')).toBeInTheDocument();
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('nothing to click until the viewer query has answered', () => {
		render({ ready: false });
		expect(screen.queryByRole('button', { name: 'Send an offer' })).not.toBeInTheDocument();
	});
});
