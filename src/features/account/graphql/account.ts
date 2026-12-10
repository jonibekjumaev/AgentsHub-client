import { graphql } from '@/gql';

/** The signed-in member's editable profile (getMe returns the own contacts and private phone / email, D-33, D-68). */
export const AccountQuery = graphql(`
	query Account {
		getMe {
			_id
			memberType
			memberAuthType
			memberNick
			memberFullName
			memberImage
			memberPhone
			memberPhoneVerified
			memberEmail
			memberEmailVerified
			memberTelegram
			memberDesc
			memberBrowsePrivately
		}
	}
`);

/**
 * updateMember (§3.1): no password here (D-24). Returns the stored member; Apollo merges it into
 * Member:<id>, so the header (MeQuery) updates without a refetch.
 */
export const UpdateAccountMutation = graphql(`
	mutation UpdateAccount($input: MemberUpdate!) {
		updateMember(input: $input) {
			_id
			memberNick
			memberFullName
			memberImage
			memberTelegram
			memberDesc
		}
	}
`);

/** D-24: returns true, no new token; other sessions stay signed in. */
export const ChangePasswordMutation = graphql(`
	mutation ChangePassword($input: ChangePasswordInput!) {
		changePassword(input: $input) {
			_id
			accessToken
		}
	}
`);

/** D-68 step 5: the current password + a new phone number (Telegram) or email → a code to it. */
export const RequestChannelChangeCodeMutation = graphql(`
	mutation RequestChannelChangeCode($input: ChannelChangeRequest!) {
		requestChannelChangeCode(input: $input) {
			channel
			maskedTarget
			resendAfterSec
			expiresInSec
		}
	}
`);

/**
 * D-68 step 5: the code → the new phone number or email is the verified one (and where reset codes go). Returns the
 * contact fields, so Apollo updates Member:<id> and the settings page re-renders without a refetch.
 */
export const ChangeVerifiedChannelMutation = graphql(`
	mutation ChangeVerifiedChannel($input: ChannelChangeCheck!) {
		changeVerifiedChannel(input: $input) {
			_id
			memberAuthType
			memberPhone
			memberPhoneVerified
			memberEmail
			memberEmailVerified
		}
	}
`);

/** One profile picture: "uploads/member/<uuid>.png". */
export const UploadAvatarMutation = graphql(`
	mutation UploadAvatar($file: Upload!) {
		imageUploader(file: $file, target: "member")
	}
`);

/** D-42: browse privately — profile visits are still counted but the visitor is not named. */
export const UpdateBrowsePrivatelyMutation = graphql(`
	mutation UpdateBrowsePrivately($input: MemberUpdate!) {
		updateMember(input: $input) {
			_id
			memberBrowsePrivately
		}
	}
`);
