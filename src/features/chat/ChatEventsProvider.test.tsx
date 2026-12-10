import { useApolloClient, type ApolloClient } from '@apollo/client';
import { act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Me } from '@/auth';
import { setToken } from '@/auth/session';
import { renderWithProviders } from '@/test/renderWithProviders';
import { ChatEventsProvider, useChatEvents, type ChatEvent } from './ChatEventsProvider';

/** A WebSocket the test drives: the last one created is `FakeSocket.last`. */
class FakeSocket {
	static last: FakeSocket | null = null;
	onopen: (() => void) | null = null;
	onmessage: ((frame: { data: unknown }) => void) | null = null;
	onclose: (() => void) | null = null;
	constructor(public url: string) {
		FakeSocket.last = this;
	}
	close() {}
	push(frame: object) {
		this.onmessage?.({ data: JSON.stringify(frame) });
	}
}

const member = { _id: '6ac7992dd87bde19b9216c99', memberType: 'CREATOR', memberStatus: 'ACTIVE', memberNick: 'nova' } as Me;

let client: ApolloClient<unknown> | null = null;
const heard: ChatEvent[] = [];
const Probe = () => {
	client = useApolloClient() as ApolloClient<unknown>;
	useChatEvents((event) => heard.push(event));
	return null;
};

describe('ChatEventsProvider (D-49, D-50)', () => {
	beforeEach(() => {
		vi.stubGlobal('WebSocket', FakeSocket);
		setToken('token-1');
		heard.length = 0;
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		FakeSocket.last = null;
	});

	const mount = (me: Me = member) => {
		renderWithProviders(
			<ChatEventsProvider>
				<Probe />
			</ChatEventsProvider>,
			{ auth: { status: 'member', me } },
		);
		const refetch = vi.spyOn(client!, 'refetchQueries').mockResolvedValue([] as never);
		return { socket: FakeSocket.last!, refetch };
	};

	it('a notification push refetches the bell and the lists, and is not passed to chat listeners', () => {
		const { socket, refetch } = mount();
		act(() => socket.push({ event: 'notification:new', data: { notificationId: 'n1' } }));

		expect(refetch).toHaveBeenCalledWith({ include: ['NotificationUnreadCount', 'MyNotifications'] });
		expect(heard).toEqual([]);
	});

	it('a chat push reaches the listeners and refetches the inbox and the badge', () => {
		const { socket, refetch } = mount();
		act(() => socket.push({ event: 'chat:read', data: { conversationId: 'c1' } }));

		expect(heard).toEqual([{ event: 'chat:read', conversationId: 'c1' }]);
		expect(refetch).toHaveBeenCalledWith({ include: ['DashboardNavCounts', 'MyConversations'] });
	});

	it('after a reconnect everything is refetched and listeners resync', () => {
		vi.useFakeTimers();
		try {
			const { socket, refetch } = mount();
			act(() => socket.onopen?.());
			act(() => socket.onclose?.());
			act(() => vi.advanceTimersByTime(2000));
			const again = FakeSocket.last!;
			expect(again).not.toBe(socket);
			act(() => again.onopen?.());

			expect(heard).toEqual([{ event: 'resync' }]);
			expect(refetch).toHaveBeenCalledWith({
				include: ['DashboardNavCounts', 'MyConversations', 'NotificationUnreadCount', 'MyNotifications'],
			});
		} finally {
			vi.useRealTimers();
		}
	});

	it('reconnects with the token held now: after a password change only the new one works (D-68)', () => {
		vi.useFakeTimers();
		try {
			const { socket } = mount();
			expect(socket.url).toContain('token=token-1');
			act(() => socket.onopen?.());
			setToken('token-2'); // changePassword stored the new token; the server closed the socket (4001)
			act(() => socket.onclose?.());
			act(() => vi.advanceTimersByTime(2000));

			expect(FakeSocket.last!.url).toContain('token=token-2');
		} finally {
			vi.useRealTimers();
		}
	});

	it('opens no socket for an admin', () => {
		mount({ ...member, memberType: 'ADMIN' } as Me);
		expect(FakeSocket.last).toBeNull();
	});
});
