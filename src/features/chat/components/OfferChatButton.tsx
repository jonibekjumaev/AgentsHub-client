import { useRouter } from 'next/router';
import NextLink from 'next/link';
import { useMutation, useQuery } from '@apollo/client';
import { Button } from '@mui/material';
import { ChatBubbleOutline as ChatBubbleOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { OfferStatus } from '@/gql/enums';
import type { OfferStatus as OfferStatusType } from '@/gql/graphql';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { useToast } from '@/shared/ui/toast';
import { OfferConversationQuery, OpenConversationMutation } from '../graphql/chat';
import { conversationHref } from '../lib/chat';

/** D-49: a conversation can be opened while the offer is PENDING or ACCEPTED. */
const openable = (status: OfferStatusType) => status === OfferStatus.Pending || status === OfferStatus.Accepted;

type OfferChatButtonProps = { offerId: string; offerStatus: OfferStatusType; fullWidth?: boolean };

/**
 * The brief owner's "Message" on an offer: opens the conversation (idempotent upsert) and goes to it.
 * Closed offers show nothing here; their conversation, if any, stays in the inbox (read-only).
 */
export const OwnerChatButton = ({ offerId, offerStatus, fullWidth }: OfferChatButtonProps) => {
	const { t } = useTranslation(['chat', 'errors']);
	const router = useRouter();
	const toast = useToast();
	const [open, { loading }] = useMutation(OpenConversationMutation);
	if (!openable(offerStatus)) return null;

	const onClick = async () => {
		try {
			const { data } = await open({ variables: { offerId } });
			if (data) await router.push(conversationHref(data.openConversation._id));
		} catch (error) {
			const notAllowed = getErrorMessages(error).includes('A conversation can only be opened on a pending or accepted offer!');
			toast.error(t(notAllowed ? 'chat:errors.notAllowed' : toErrorKey(error)));
		}
	};

	return (
		<Button
			variant="outlined"
			fullWidth={fullWidth}
			startIcon={<ChatBubbleOutlineIcon />}
			onClick={() => void onClick()}
			disabled={loading}
		>
			{t('chat:offer.message')}
		</Button>
	);
};

/** The creator's side: a link to the conversation once the brief owner has opened it (only the owner opens one). */
export const CreatorChatLink = ({ offerId, fullWidth }: { offerId: string; fullWidth?: boolean }) => {
	const { t } = useTranslation('chat');
	const { data } = useQuery(OfferConversationQuery, { variables: { offerId }, fetchPolicy: 'cache-and-network' });
	const conversation = data?.getOfferConversation;
	if (!conversation) return null;
	return (
		<Button
			component={NextLink}
			href={conversationHref(conversation._id)}
			variant="outlined"
			fullWidth={fullWidth}
			startIcon={<ChatBubbleOutlineIcon />}
		>
			{t('chat:offer.open')}
		</Button>
	);
};
