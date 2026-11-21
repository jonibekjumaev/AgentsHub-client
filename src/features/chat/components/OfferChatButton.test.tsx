import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import mockRouter from 'next-router-mock';
import { describe, expect, it } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { OfferConversationQuery, OpenConversationMutation } from '../graphql/chat';
import { CONVERSATION_ID, OFFER_ID, creatorMe, makeConversation, ownerMe } from '../test/fixtures';
import { CreatorChatLink, OwnerChatButton } from './OfferChatButton';

describe('OwnerChatButton (D-49)', () => {
	it('opens the conversation and goes to it', async () => {
		mockRouter.setCurrentUrl('/briefs/x');
		const mocks: MockedResponse[] = [
			{
				request: { query: OpenConversationMutation, variables: { offerId: OFFER_ID } },
				result: { data: { openConversation: makeConversation() } },
			},
		];
		renderWithProviders(<OwnerChatButton offerId={OFFER_ID} offerStatus="PENDING" />, {
			mocks,
			auth: { status: 'member', me: ownerMe as Me },
		});
		await userEvent.click(screen.getByRole('button', { name: 'Message' }));
		await waitFor(() => expect(mockRouter.asPath).toBe(`/dashboard/messages?c=${CONVERSATION_ID}`));
	});

	it.each(['DECLINED', 'WITHDRAWN', 'EXPIRED'] as const)('shows nothing on a %s offer', (offerStatus) => {
		renderWithProviders(<OwnerChatButton offerId={OFFER_ID} offerStatus={offerStatus} />, {
			auth: { status: 'member', me: ownerMe as Me },
		});
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});
});

describe('CreatorChatLink (D-49)', () => {
	const mock = (conversation: object | null): MockedResponse => ({
		request: { query: OfferConversationQuery, variables: { offerId: OFFER_ID } },
		result: { data: { getOfferConversation: conversation } },
	});

	it('links to the conversation once the owner opened it', async () => {
		renderWithProviders(<CreatorChatLink offerId={OFFER_ID} />, {
			mocks: [mock({ __typename: 'Conversation', _id: CONVERSATION_ID, canWrite: true })],
			auth: { status: 'member', me: creatorMe as Me },
		});
		expect(await screen.findByRole('link', { name: 'Open conversation' })).toHaveAttribute(
			'href',
			`/dashboard/messages?c=${CONVERSATION_ID}`,
		);
	});

	it('shows nothing while there is none', async () => {
		renderWithProviders(<CreatorChatLink offerId={OFFER_ID} />, {
			mocks: [mock(null)],
			auth: { status: 'member', me: creatorMe as Me },
		});
		await waitFor(() => expect(screen.queryByRole('link')).not.toBeInTheDocument());
	});
});
