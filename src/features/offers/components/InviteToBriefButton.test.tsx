import type { MockedResponse } from '@apollo/client/testing';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { renderWithProviders } from '@/test/renderWithProviders';
import { InviteCreatorMutation, OfferBriefsQuery } from '../graphql/offers';
import { BRIEF_ID, CREATOR_ID, creatorMe, ownerMe } from '../test/fixtures';
import { InviteToBriefButton } from './InviteToBriefButton';

const briefsMock = (list: object[]): MockedResponse => ({
	request: { query: OfferBriefsQuery, variables: { input: { page: 1, limit: 50, search: { briefStatus: 'OPEN' } } } },
	result: {
		data: {
			getMyBriefs: { __typename: 'Briefs', list, metaCounter: [{ __typename: 'TotalCounter', total: list.length }] },
		},
	},
});
const brief = {
	__typename: 'Brief',
	_id: BRIEF_ID,
	briefTitle: 'Bakery bot',
	briefStatus: 'OPEN',
	briefOffers: 1,
	createdAt: '2026-11-01T10:00:00.000Z',
};

describe('InviteToBriefButton (D-48)', () => {
	it('renders for an ACTIVE USER only', () => {
		const { container } = renderWithProviders(<InviteToBriefButton creatorId={CREATOR_ID} nick="nova_labs" />, {
			auth: { status: 'member', me: creatorMe as Me },
		});
		expect(container).toBeEmptyDOMElement();
	});

	it('picks one of the open briefs and sends the invite', async () => {
		const user = userEvent.setup();
		const invited = vi.fn(() => ({
			data: {
				inviteCreator: {
					__typename: 'Invite',
					_id: '6ac7992dd87bde19b9216a01',
					briefId: BRIEF_ID,
					creatorId: CREATOR_ID,
				},
			},
		}));
		renderWithProviders(<InviteToBriefButton creatorId={CREATOR_ID} nick="nova_labs" />, {
			mocks: [
				briefsMock([brief]),
				{
					request: { query: InviteCreatorMutation, variables: { briefId: BRIEF_ID, creatorId: CREATOR_ID } },
					result: invited,
				},
			],
			auth: { status: 'member', me: ownerMe as Me },
		});

		await user.click(screen.getByRole('button', { name: 'Invite to a brief' }));
		const dialog = await screen.findByRole('dialog', { name: 'Invite @nova_labs to a brief' });
		expect(within(dialog).getByRole('button', { name: 'Send invite' })).toBeDisabled();
		await user.click(await within(dialog).findByRole('radio', { name: 'Bakery bot' }));
		await user.click(within(dialog).getByRole('button', { name: 'Send invite' }));

		await waitFor(() => expect(invited).toHaveBeenCalled());
		expect(await screen.findByText('@nova_labs was invited.')).toBeInTheDocument();
	});

	it('without open briefs: says so and links to posting one', async () => {
		const user = userEvent.setup();
		renderWithProviders(<InviteToBriefButton creatorId={CREATOR_ID} nick="nova_labs" />, {
			mocks: [briefsMock([])],
			auth: { status: 'member', me: ownerMe as Me },
		});
		await user.click(screen.getByRole('button', { name: 'Invite to a brief' }));
		expect(await screen.findByText(/You have no open briefs/)).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Post a brief' })).toHaveAttribute('href', '/dashboard/briefs/new');
	});
});
