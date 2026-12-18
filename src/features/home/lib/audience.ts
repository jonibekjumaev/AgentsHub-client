import { useAuth, type AuthStatus } from '@/auth';
import { NEW_AGENT_PATH } from '@/features/agents';

/**
 * Who the home page's calls to action are for. A guest (or anyone while the session is still loading, which is
 * what the static page renders) sees both paths; a member sees only the one their account type can take: a USER
 * posts briefs, a CREATOR lists agents (D-14: the type can't change). An admin gets neither.
 */
export type HomeAudience = 'guest' | 'buyer' | 'creator' | 'none';

export const homeAudience = (status: AuthStatus, memberType: string | null | undefined): HomeAudience => {
	if (status !== 'member') return 'guest';
	if (memberType === 'USER') return 'buyer';
	if (memberType === 'CREATOR') return 'creator';
	return 'none';
};

export const canPostBriefFrom = (audience: HomeAudience): boolean => audience === 'guest' || audience === 'buyer';
export const canSellFrom = (audience: HomeAudience): boolean => audience === 'guest' || audience === 'creator';

/** Signup with "Agent creator" already picked; the visitor can still pick the other card. */
export const SIGNUP_AS_CREATOR_HREF = '/signup?role=CREATOR';

/** A creator goes straight to the new agent form; a guest signs up as a creator first. */
export const sellHrefFor = (audience: HomeAudience): string =>
	audience === 'creator' ? NEW_AGENT_PATH : SIGNUP_AS_CREATOR_HREF;

export const useHomeAudience = (): HomeAudience => {
	const { status, me } = useAuth();
	return homeAudience(status, me?.memberType);
};
