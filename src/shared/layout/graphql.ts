import { graphql } from '@/gql';

/**
 * D-68: whether the member has a confirmed phone number or email that password reset codes can go to. Same Member:<id>
 * as Settings, so confirming one there hides the notice without a refetch.
 */
export const RecoveryStatusQuery = graphql(`
	query RecoveryStatus {
		getMe {
			_id
			memberPhoneVerified
			memberEmailVerified
		}
	}
`);

/**
 * The counters next to the dashboard sidebar items. Same Member:<id> as the overview and the
 * profile, so a refetch there updates the sidebar too.
 */
export const DashboardNavCountsQuery = graphql(`
	query DashboardNavCounts {
		getMe {
			_id
			memberProducts
			memberBriefs
			memberArticles
			memberFollowers
			memberFollowings
		}
		# D-49: the Messages badge
		chatUnread: getChatUnreadCount
	}
`);
