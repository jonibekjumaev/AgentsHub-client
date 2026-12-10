import { graphql } from '@/gql';

// Only the token is kept; AuthProvider loads the member (with contacts) through getMe afterwards.
export const LoginMutation = graphql(`
	mutation Login($input: LoginInput!) {
		login(input: $input) {
			_id
			memberType
			accessToken
		}
	}
`);

export const SignupMutation = graphql(`
	mutation Signup($input: MemberInput!) {
		signup(input: $input) {
			_id
			memberType
			accessToken
		}
	}
`);

// D-68: signup starts by proving a phone number (code in Telegram) or an email
export const RequestSignupCodeMutation = graphql(`
	mutation RequestSignupCode($input: VerificationCodeRequest!) {
		requestSignupCode(input: $input) {
			channel
			maskedTarget
			resendAfterSec
			expiresInSec
		}
	}
`);

export const VerifySignupCodeMutation = graphql(`
	mutation VerifySignupCode($input: VerificationCodeCheck!) {
		verifySignupCode(input: $input) {
			verificationToken
			expiresInSec
		}
	}
`);

// D-68 "Forgot password?": nick → code → new password
export const RequestPasswordResetMutation = graphql(`
	mutation RequestPasswordReset($input: PasswordResetRequest!) {
		requestPasswordReset(input: $input) {
			resendAfterSec
			expiresInSec
		}
	}
`);

export const VerifyPasswordResetCodeMutation = graphql(`
	mutation VerifyPasswordResetCode($input: PasswordResetCheck!) {
		verifyPasswordResetCode(input: $input) {
			verificationToken
			expiresInSec
		}
	}
`);

export const ResetPasswordMutation = graphql(`
	mutation ResetPassword($input: ResetPasswordInput!) {
		resetPassword(input: $input) {
			_id
			accessToken
		}
	}
`);
