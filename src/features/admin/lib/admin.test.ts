import { describe, expect, it } from 'vitest';
import type { AbaiSearch, AlpiSearch } from '@/gql/graphql';
import {
	adminNeedsConfirm,
	adminVariables,
	articleAdminActions,
	briefAdminActions,
	conversationAdminActions,
	conversationAdminVariables,
	memberAdminActions,
	productAdminActions,
} from './admin';

describe('admin lists (§3.12)', () => {
	it('builds variables with the status only when picked', () => {
		expect(adminVariables<AlpiSearch>({ status: 'all', text: '', page: 1 }, 'productStatus').input.search).toEqual({});
		expect(adminVariables<AlpiSearch>({ status: 'PAUSED', text: 'bot', page: 2 }, 'productStatus').input).toMatchObject({
			page: 2,
			search: { productStatus: 'PAUSED', text: 'bot' },
		});
		expect(adminVariables<AbaiSearch>({ status: 'DELETE', text: 'x', page: 1 }, 'articleStatus', false).input.search).toEqual({ articleStatus: 'DELETE' });
	});

	it('offers remove only for items already deleted (D-28)', () => {
		expect(productAdminActions('ACTIVE')).toEqual(['pause', 'delete']);
		expect(productAdminActions('DELETE')).toEqual(['remove']);
		expect(briefAdminActions('CLOSED')).toEqual(['reopen', 'delete']);
		expect(articleAdminActions('ACTIVE')).toEqual(['delete']);
	});

	it('never moderates admins and confirms the destructive actions', () => {
		expect(memberAdminActions('ACTIVE', 'ADMIN')).toEqual([]);
		expect(memberAdminActions('BLOCK', 'USER')).toEqual(['unblock', 'delete']);
		expect(adminNeedsConfirm('remove')).toBe(true);
		expect(adminNeedsConfirm('pause')).toBe(false);
	});

	it('conversations (D-49): lock or unlock, locking confirmed; the lock filter maps to lockedByAdmin', () => {
		expect(conversationAdminActions(false)).toEqual(['lock']);
		expect(conversationAdminActions(true)).toEqual(['unlock']);
		expect(adminNeedsConfirm('lock')).toBe(true);
		expect(adminNeedsConfirm('unlock')).toBe(false);
		expect(conversationAdminVariables({ status: 'all', text: '', page: 2 }).input).toEqual({ page: 2, limit: 20 });
		expect(conversationAdminVariables({ status: 'LOCKED', text: '', page: 1 }).input).toMatchObject({ lockedByAdmin: true });
		expect(conversationAdminVariables({ status: 'UNLOCKED', text: '', page: 1 }).input).toMatchObject({ lockedByAdmin: false });
	});
});
