import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { useApolloClient } from '@apollo/client';
import { getToken } from '@/auth/session';
import { useAuth } from '@/auth/AuthProvider';
import { env } from '@/config/env';
import { isNotificationPush, parseChatPush, type ChatPush } from './lib/chat';

/** What a listener hears: a pushed frame, or `resync` after the socket came back (fetch what was missed). */
export type ChatEvent = ChatPush | { event: 'resync' };
type Listener = (event: ChatEvent) => void;

const ChatEventsContext = createContext<(listener: Listener) => () => void>(() => () => undefined);

/** The lists and badges a push makes stale; only the active ones refetch. */
const STALE_QUERIES = ['DashboardNavCounts', 'MyConversations'];
/** D-50: the bell's count and any open notification list. */
const NOTIFICATION_QUERIES = ['NotificationUnreadCount', 'MyNotifications'];
const RECONNECT_LIMIT = 6;

/**
 * D-49: one WebSocket per signed-in ACTIVE USER or CREATOR, for the 1:1 chat pushes (§3.6b) and, since D-50, the
 * notification pushes (§3.6c), which only refetch the bell. It only hears; every
 * read and write is GraphQL. A push refetches the badge and the inbox, and is passed to the open thread. After a
 * reconnect listeners get `resync`, since pushes sent while it was down are gone.
 *
 * Mounted in _app with direct imports (no barrels), so it adds little to every page.
 */
export const ChatEventsProvider = ({ children }: { children: ReactNode }) => {
	const client = useApolloClient();
	const { status, me } = useAuth();
	const listeners = useRef(new Set<Listener>());
	const memberId = status === 'member' && me?.memberStatus === 'ACTIVE' && me.memberType !== 'ADMIN' ? me._id : null;

	const emit = useCallback((event: ChatEvent) => {
		listeners.current.forEach((listener) => listener(event));
	}, []);

	useEffect(() => {
		if (!memberId || typeof WebSocket === 'undefined') return;
		if (!getToken()) return;
		let attempts = 0;
		let wasOpen = false;
		let disposed = false;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let socket: WebSocket | null = null;

		const connect = () => {
			// read the token at every (re)connect: after a password change the server closes this socket (4001, D-68)
			// and only the new token is accepted
			const token = getToken();
			if (!token) return;
			socket = new WebSocket(`${env.wsUrl.replace(/\/+$/, '')}?${new URLSearchParams({ token })}`);
			socket.onopen = () => {
				attempts = 0;
				if (wasOpen) {
					emit({ event: 'resync' });
					void client.refetchQueries({ include: [...STALE_QUERIES, ...NOTIFICATION_QUERIES] });
				}
				wasOpen = true;
			};
			socket.onmessage = (frame) => {
				if (isNotificationPush(frame.data)) {
					void client.refetchQueries({ include: NOTIFICATION_QUERIES });
					return;
				}
				const push = parseChatPush(frame.data);
				if (!push) return;
				emit(push);
				void client.refetchQueries({ include: STALE_QUERIES });
			};
			socket.onclose = () => {
				if (disposed || attempts >= RECONNECT_LIMIT) return;
				attempts += 1;
				timer = setTimeout(connect, 1000 * 2 ** attempts);
			};
		};

		connect();
		return () => {
			disposed = true;
			clearTimeout(timer);
			socket?.close();
		};
	}, [memberId, client, emit]);

	const subscribe = useCallback((listener: Listener) => {
		listeners.current.add(listener);
		return () => {
			listeners.current.delete(listener);
		};
	}, []);

	return <ChatEventsContext.Provider value={subscribe}>{children}</ChatEventsContext.Provider>;
};

/** Listens to chat pushes while the component is mounted; always calls the latest `listener` (subscribes once). */
export const useChatEvents = (listener: Listener) => {
	const subscribe = useContext(ChatEventsContext);
	const latest = useRef(listener);
	latest.current = listener;
	const stable = useMemo<Listener>(() => (event) => latest.current(event), []);
	useEffect(() => subscribe(stable), [subscribe, stable]);
};
