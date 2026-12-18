import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import NextLink from 'next/link';
import { useApolloClient, useMutation, useQuery } from '@apollo/client';
import { Box, Button, IconButton, Link, OutlinedInput, Skeleton, Typography } from '@mui/material';
import { ArrowBack as ArrowBackIcon, Send as SendIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import type { ChatMessageFieldsFragment } from '@/gql/graphql';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { ErrorState } from '@/shared/ui/ErrorState';
import { pageCardSx } from '@/shared/ui/page';
import { radiusPx } from '@/theme/tokens';
import { useChatEvents } from '../ChatEventsProvider';
import { ConversationQuery, MarkConversationReadMutation, MessagesQuery, SendMessageMutation } from '../graphql/chat';
import { CHAT_PAGE_SIZE, CHAT_SEND_INTERVAL_MS, CHAT_TEXT_MAX, MESSAGES_PATH, mergeMessages, newClientMessageId, otherParty } from '../lib/chat';

type ThreadMessage = ChatMessageFieldsFragment & { failed?: boolean };

/** Backend messages the composer tells apart (matched, never shown). */
const SEND_ERRORS: Record<string, string> = {
	'You can send at most 1 message per second!': 'chat:errors.rate',
	'This conversation is read-only!': 'chat:errors.readOnly',
	'Message must be text of 1 to 3000 characters!': 'chat:errors.length',
};

const Bubble = ({ message, mine, onRetry }: { message: ThreadMessage; mine: boolean; onRetry: () => void }) => {
	const { t } = useTranslation('chat');
	const format = useFormat();
	const pending = message._id.startsWith('pending:');
	return (
		<Box component="li" sx={{ display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start' }}>
			<Box
				sx={{
					maxWidth: '80%',
					px: 3.5,
					py: 2.5,
					borderRadius: radiusPx.lg,
					bgcolor: mine ? 'primary.main' : 'ground',
					color: mine ? 'primary.contrastText' : 'ink',
					opacity: pending && !message.failed ? 0.7 : 1,
				}}
			>
				{/* Plain text from a member (CLAUDE.md rule 7). */}
				<Typography sx={{ fontSize: 14, whiteSpace: 'pre-line', overflowWrap: 'anywhere', color: 'inherit' }}>{message.messageText}</Typography>
			</Box>
			<Typography variant="meta" sx={{ mt: 0.5, fontSize: 11 }}>
				{message.failed ? (
					<>
						{t('chat:thread.failed')}{' '}
						<Link component="button" type="button" onClick={onRetry} sx={{ fontSize: 11, fontWeight: 700 }}>
							{t('chat:thread.retry')}
						</Link>
					</>
				) : pending ? (
					t('chat:thread.sending')
				) : (
					<time dateTime={message.createdAt} suppressHydrationWarning>
						{format.relative(message.createdAt)}
					</time>
				)}
			</Typography>
		</Box>
	);
};

/**
 * One conversation (§3.6b): the header (the other member, the brief, the offer), the history oldest first with
 * "Load earlier", and the composer. Sends are idempotent (clientMessageId), so a failed one can be retried as is.
 * Pushes from the socket are merged by _id; after a reconnect the thread asks for what it missed (after: last _id).
 */
export const ConversationThread = ({ conversationId, meId }: { conversationId: string; meId: string }) => {
	const { t } = useTranslation(['chat', 'offers', 'common', 'errors']);
	const client = useApolloClient();
	const [messages, setMessages] = useState<ThreadMessage[]>([]);
	const [hasOlder, setHasOlder] = useState(false);
	const [loadingOlder, setLoadingOlder] = useState(false);
	const [text, setText] = useState('');
	const [cooling, setCooling] = useState(false);
	const [sendError, setSendError] = useState<string | null>(null);
	const endRef = useRef<HTMLDivElement>(null);

	const conversationQuery = useQuery(ConversationQuery, { variables: { conversationId }, fetchPolicy: 'cache-and-network' });
	const history = useQuery(MessagesQuery, {
		variables: { input: { conversationId, limit: CHAT_PAGE_SIZE } },
		fetchPolicy: 'network-only',
	});
	const [send] = useMutation(SendMessageMutation);
	const [markRead] = useMutation(MarkConversationReadMutation, { refetchQueries: ['DashboardNavCounts'] });

	const conversation = conversationQuery.data?.getConversation;

	useEffect(() => {
		if (!history.data) return;
		setMessages(history.data.getMessages.list);
		setHasOlder(history.data.getMessages.hasMore);
	}, [history.data]);

	// Opening the thread reads it, and so does a new message while it is open.
	useEffect(() => {
		if (conversation && (conversation.meUnread ?? 0) > 0) void markRead({ variables: { conversationId } });
	}, [conversation, conversationId, markRead]);

	useEffect(() => {
		endRef.current?.scrollIntoView?.({ block: 'end' });
	}, [messages.length]);

	const catchUp = useCallback(async () => {
		const sent = messages.filter((m) => !m._id.startsWith('pending:'));
		let last = sent[sent.length - 1]?._id; // not Array.prototype.at: Safari before 15.4 has none (D-72)
		for (let round = 0; round < 10; round++) {
			const { data } = await client.query({
				query: MessagesQuery,
				variables: { input: { conversationId, limit: CHAT_PAGE_SIZE, ...(last && { after: last }) } },
				fetchPolicy: 'network-only',
			});
			const page = data.getMessages.list;
			setMessages((current) => mergeMessages(current, page));
			if (!data.getMessages.hasMore || !page.length) break;
			last = page[page.length - 1]._id;
		}
	}, [client, conversationId, messages]);

	useChatEvents((event) => {
		if (event.event === 'resync') {
			void catchUp();
			void conversationQuery.refetch();
			return;
		}
		if (event.conversationId !== conversationId) return;
		// The inbox refetch that follows a push brings meUnread > 0, and the effect above reads it.
		if (event.event === 'chat:message') setMessages((current) => mergeMessages(current, [event.message]));
	});

	const loadOlder = async () => {
		const first = messages.find((m) => !m._id.startsWith('pending:'));
		if (!first) return;
		setLoadingOlder(true);
		try {
			const { data } = await client.query({
				query: MessagesQuery,
				variables: { input: { conversationId, limit: CHAT_PAGE_SIZE, before: first._id } },
				fetchPolicy: 'network-only',
			});
			setMessages((current) => mergeMessages(data.getMessages.list, current));
			setHasOlder(data.getMessages.hasMore);
		} finally {
			setLoadingOlder(false);
		}
	};

	const deliver = async (pending: ThreadMessage) => {
		setSendError(null);
		setMessages((current) => current.map((m) => (m._id === pending._id ? { ...m, failed: false } : m)));
		try {
			const { data } = await send({
				variables: { input: { conversationId, messageText: pending.messageText, clientMessageId: pending.clientMessageId } },
			});
			if (data) setMessages((current) => mergeMessages(current, [data.sendMessage]));
		} catch (error) {
			const messages = getErrorMessages(error);
			const key = messages.map((message) => SEND_ERRORS[message]).find(Boolean);
			setSendError(t(key ?? toErrorKey(error)));
			if (key === 'chat:errors.readOnly') void conversationQuery.refetch();
			setMessages((current) => current.map((m) => (m._id === pending._id ? { ...m, failed: true } : m)));
		}
	};

	const onSend = () => {
		const messageText = text.trim();
		if (!messageText || cooling || !conversation?.canWrite) return;
		const clientMessageId = newClientMessageId();
		const pending: ThreadMessage = {
			_id: `pending:${clientMessageId}`,
			conversationId,
			senderId: meId,
			messageText,
			clientMessageId,
			createdAt: new Date().toISOString(),
		};
		setMessages((current) => mergeMessages(current, [pending]));
		setText('');
		setCooling(true);
		setTimeout(() => setCooling(false), CHAT_SEND_INTERVAL_MS);
		void deliver(pending);
	};

	const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
		if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
			event.preventDefault();
			onSend();
		}
	};

	if (conversationQuery.error && !conversation) {
		return <ErrorState error={conversationQuery.error} title={t('chat:thread.errorTitle')} onRetry={() => void conversationQuery.refetch()} />;
	}

	const other = conversation ? otherParty(conversation, meId) : null;
	const name = other ? other.memberFullName || other.memberNick : t('common:deletedMember');

	return (
		<Box component="section" aria-label={t('chat:thread.label', { name })} sx={{ ...pageCardSx, p: 0, gap: 0, minHeight: 520, overflow: 'hidden' }}>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 3, p: 4, borderBottom: 1, borderColor: 'border' }}>
				<IconButton component={NextLink} href={MESSAGES_PATH} aria-label={t('chat:thread.back')} sx={{ display: { md: 'none' } }}>
					<ArrowBackIcon />
				</IconButton>
				{conversation ? (
					<>
						<Avatar memberId={other?._id ?? 'deleted'} name={name} image={other?.memberImage} size={40} />
						<Box sx={{ minWidth: 0, flex: 1 }}>
							{other ? (
								<Link component={NextLink} href={`/members/${other._id}`} sx={{ color: 'ink', fontWeight: 800, overflowWrap: 'anywhere' }}>
									{name}
								</Link>
							) : (
								<Typography sx={{ fontWeight: 800, color: 'muted' }}>{name}</Typography>
							)}
							<Typography variant="meta" sx={{ overflowWrap: 'anywhere' }}>
								{conversation.briefData && (
									<Link component={NextLink} href={`/briefs/${conversation.briefData._id}`} sx={{ color: 'inherit' }}>
										{conversation.briefData.briefTitle}
									</Link>
								)}
								{conversation.offerData && <> · {t(`offers:status.${conversation.offerData.offerStatus}`)}</>}
							</Typography>
						</Box>
					</>
				) : (
					<Skeleton variant="text" width={200} aria-hidden="true" />
				)}
			</Box>

			<Box sx={{ flex: 1, overflowY: 'auto', maxHeight: 560, p: 4 }}>
				{hasOlder && (
					<Box sx={{ textAlign: 'center', mb: 3 }}>
						<Button variant="text" size="small" onClick={() => void loadOlder()} disabled={loadingOlder}>
							{t('chat:thread.loadOlder')}
						</Button>
					</Box>
				)}
				{history.loading && !messages.length ? (
					<Skeleton variant="rounded" height={120} aria-label={t('common:status.loading')} />
				) : messages.length === 0 ? (
					<Typography sx={{ color: 'bodySoft', textAlign: 'center', py: 8 }}>{t('chat:thread.empty')}</Typography>
				) : (
					<Box component="ol" aria-label={t('chat:thread.messagesLabel')} aria-live="polite" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 3 }}>
						{messages.map((message) => (
							<Bubble key={message._id} message={message} mine={message.senderId === meId} onRetry={() => void deliver(message)} />
						))}
					</Box>
				)}
				<div ref={endRef} />
			</Box>

			<Box sx={{ p: 4, borderTop: 1, borderColor: 'border' }}>
				{conversation && !conversation.canWrite ? (
					<Typography role="status" sx={{ fontSize: 14, color: 'bodySoft' }}>
						{t(`chat:readOnly.${conversation.readOnlyReason ?? 'OFFER_CLOSED'}`)}
					</Typography>
				) : (
					<>
						{sendError && (
							<Typography role="alert" sx={{ fontSize: 13, color: 'danger', fontWeight: 600, mb: 2 }}>
								{sendError}
							</Typography>
						)}
						<Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
							<OutlinedInput
								value={text}
								onChange={(event) => setText(event.target.value)}
								onKeyDown={onKeyDown}
								placeholder={t('chat:thread.placeholder')}
								multiline
								maxRows={6}
								fullWidth
								disabled={!conversation}
								inputProps={{ maxLength: CHAT_TEXT_MAX, 'aria-label': t('chat:thread.inputLabel') }}
							/>
							<IconButton
								onClick={onSend}
								disabled={!conversation || !text.trim() || cooling}
								aria-label={t('chat:thread.send')}
								sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.dark' }, '&.Mui-disabled': { bgcolor: 'neutralSoft' } }}
							>
								<SendIcon fontSize="small" />
							</IconButton>
						</Box>
					</>
				)}
			</Box>
		</Box>
	);
};
