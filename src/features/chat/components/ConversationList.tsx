import NextLink from 'next/link';
import { Box, Link, Typography } from '@mui/material';
import { useTranslation } from 'next-i18next';
import type { ConversationFieldsFragment } from '@/gql/graphql';
import { useFormat } from '@/shared/lib/format';
import { Avatar } from '@/shared/ui/Avatar';
import { visuallyHidden } from '@/shared/ui/visuallyHidden';
import { radiusPx } from '@/theme/tokens';
import { conversationHref, otherParty } from '../lib/chat';

type ConversationListProps = {
	conversations: ConversationFieldsFragment[];
	meId: string;
	selectedId: string | null;
};

/** The inbox (§3.6b): the other member, the brief, the last message and the unread count; latest first. */
export const ConversationList = ({ conversations, meId, selectedId }: ConversationListProps) => {
	const { t } = useTranslation(['chat', 'common']);
	const format = useFormat();

	return (
		<Box component="ul" aria-label={t('chat:inbox.listLabel')} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1 }}>
			{conversations.map((conversation) => {
				const other = otherParty(conversation, meId);
				const name = other ? other.memberFullName || other.memberNick : t('common:deletedMember');
				const unread = conversation.meUnread ?? 0;
				const current = conversation._id === selectedId;
				const mine = conversation.lastSenderId === meId;
				return (
					<li key={conversation._id}>
						<Link
							component={NextLink}
							href={conversationHref(conversation._id)}
							underline="none"
							aria-current={current ? 'page' : undefined}
							sx={{
								display: 'flex',
								gap: 3,
								alignItems: 'flex-start',
								p: 3,
								borderRadius: radiusPx.md,
								bgcolor: current ? 'accentSoft' : 'transparent',
								color: 'ink',
								'&:hover': { bgcolor: current ? 'accentSoft' : 'ground' },
							}}
						>
							<Avatar memberId={other?._id ?? 'deleted'} name={name} image={other?.memberImage} size={40} />
							<Box sx={{ minWidth: 0, flex: 1 }}>
								<Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
									<Typography sx={{ fontWeight: unread ? 800 : 700, fontSize: 14, overflowWrap: 'anywhere' }}>{name}</Typography>
									{conversation.lastMessageAt && (
										<Typography component="span" variant="meta" sx={{ flex: 'none' }}>
											<time dateTime={conversation.lastMessageAt} suppressHydrationWarning>
												{format.relative(conversation.lastMessageAt)}
											</time>
										</Typography>
									)}
								</Box>
								<Typography variant="meta" sx={{ overflowWrap: 'anywhere' }}>
									{conversation.briefData?.briefTitle}
								</Typography>
								<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
									<Typography
										sx={{
											flex: 1,
											minWidth: 0,
											fontSize: 13,
											color: unread ? 'ink' : 'bodySoft',
											fontWeight: unread ? 600 : 400,
											whiteSpace: 'nowrap',
											overflow: 'hidden',
											textOverflow: 'ellipsis',
										}}
									>
										{conversation.lastMessagePreview
											? `${mine ? `${t('chat:inbox.you')} ` : ''}${conversation.lastMessagePreview}`
											: t('chat:inbox.noMessages')}
									</Typography>
									{unread > 0 && (
										<Box component="span" sx={visuallyHidden}>
											{t('chat:inbox.unread', { count: unread })}
										</Box>
									)}
									{unread > 0 && (
										<Box
											component="span"
											aria-hidden="true"
											sx={{ display: 'grid', placeItems: 'center', minWidth: 20, height: 20, px: 1.5, borderRadius: radiusPx.pill, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: 12, fontWeight: 700 }}
										>
											{unread}
										</Box>
									)}
								</Box>
							</Box>
						</Link>
					</li>
				);
			})}
		</Box>
	);
};
