export const AgentCategory = {
  Automation: 'AUTOMATION',
  Content: 'CONTENT',
  CustomerSupport: 'CUSTOMER_SUPPORT',
  DataAnalysis: 'DATA_ANALYSIS',
  Education: 'EDUCATION',
  Marketing: 'MARKETING',
  Other: 'OTHER',
  Sales: 'SALES'
} as const;

export type AgentCategory = typeof AgentCategory[keyof typeof AgentCategory];
export const AiWritingStatus = {
  Drafted: 'DRAFTED',
  LimitReached: 'LIMIT_REACHED',
  Unavailable: 'UNAVAILABLE',
  Unclear: 'UNCLEAR'
} as const;

export type AiWritingStatus = typeof AiWritingStatus[keyof typeof AiWritingStatus];
export const AssistantLocale = {
  En: 'EN',
  Ko: 'KO',
  Uz: 'UZ'
} as const;

export type AssistantLocale = typeof AssistantLocale[keyof typeof AssistantLocale];
export const AssistantStatus = {
  Answered: 'ANSWERED',
  LimitReached: 'LIMIT_REACHED',
  SearchOnly: 'SEARCH_ONLY'
} as const;

export type AssistantStatus = typeof AssistantStatus[keyof typeof AssistantStatus];
export const BoardArticleCategory = {
  Free: 'FREE',
  Humor: 'HUMOR',
  News: 'NEWS',
  Recommend: 'RECOMMEND'
} as const;

export type BoardArticleCategory = typeof BoardArticleCategory[keyof typeof BoardArticleCategory];
export const BoardArticleStatus = {
  Active: 'ACTIVE',
  Delete: 'DELETE'
} as const;

export type BoardArticleStatus = typeof BoardArticleStatus[keyof typeof BoardArticleStatus];
export const BriefBudgetType = {
  Fixed: 'FIXED',
  OpenToOffers: 'OPEN_TO_OFFERS'
} as const;

export type BriefBudgetType = typeof BriefBudgetType[keyof typeof BriefBudgetType];
export const BriefStatus = {
  Closed: 'CLOSED',
  Delete: 'DELETE',
  Open: 'OPEN'
} as const;

export type BriefStatus = typeof BriefStatus[keyof typeof BriefStatus];
export const CommentGroup = {
  Article: 'ARTICLE',
  Brief: 'BRIEF',
  Member: 'MEMBER',
  Product: 'PRODUCT'
} as const;

export type CommentGroup = typeof CommentGroup[keyof typeof CommentGroup];
export const CommentStatus = {
  Active: 'ACTIVE',
  Delete: 'DELETE'
} as const;

export type CommentStatus = typeof CommentStatus[keyof typeof CommentStatus];
export const ConversationReadOnlyReason = {
  LockedByAdmin: 'LOCKED_BY_ADMIN',
  MemberUnavailable: 'MEMBER_UNAVAILABLE',
  OfferClosed: 'OFFER_CLOSED'
} as const;

export type ConversationReadOnlyReason = typeof ConversationReadOnlyReason[keyof typeof ConversationReadOnlyReason];
export const Currency = {
  Usd: 'USD',
  Uzs: 'UZS'
} as const;

export type Currency = typeof Currency[keyof typeof Currency];
export const Direction = {
  Asc: 'ASC',
  Desc: 'DESC'
} as const;

export type Direction = typeof Direction[keyof typeof Direction];
export const MemberAuthType = {
  Email: 'EMAIL',
  Phone: 'PHONE',
  Telegram: 'TELEGRAM'
} as const;

export type MemberAuthType = typeof MemberAuthType[keyof typeof MemberAuthType];
export const MemberStatus = {
  Active: 'ACTIVE',
  Block: 'BLOCK',
  Delete: 'DELETE'
} as const;

export type MemberStatus = typeof MemberStatus[keyof typeof MemberStatus];
export const MemberType = {
  Admin: 'ADMIN',
  Creator: 'CREATOR',
  User: 'USER'
} as const;

export type MemberType = typeof MemberType[keyof typeof MemberType];
export const NotificationGroup = {
  Article: 'ARTICLE',
  Brief: 'BRIEF',
  Member: 'MEMBER',
  Product: 'PRODUCT'
} as const;

export type NotificationGroup = typeof NotificationGroup[keyof typeof NotificationGroup];
export const NotificationStatus = {
  Read: 'READ',
  Wait: 'WAIT'
} as const;

export type NotificationStatus = typeof NotificationStatus[keyof typeof NotificationStatus];
export const NotificationType = {
  Comment: 'COMMENT',
  Follow: 'FOLLOW',
  Invite: 'INVITE',
  Like: 'LIKE',
  OfferAccepted: 'OFFER_ACCEPTED',
  OfferDeclined: 'OFFER_DECLINED',
  OfferReceived: 'OFFER_RECEIVED',
  OfferWithdrawn: 'OFFER_WITHDRAWN'
} as const;

export type NotificationType = typeof NotificationType[keyof typeof NotificationType];
export const OfferCloseReason = {
  BriefClosed: 'BRIEF_CLOSED'
} as const;

export type OfferCloseReason = typeof OfferCloseReason[keyof typeof OfferCloseReason];
export const OfferStatus = {
  Accepted: 'ACCEPTED',
  Declined: 'DECLINED',
  Expired: 'EXPIRED',
  Pending: 'PENDING',
  Withdrawn: 'WITHDRAWN'
} as const;

export type OfferStatus = typeof OfferStatus[keyof typeof OfferStatus];
export const ProductFlagStatus = {
  Cleared: 'CLEARED',
  Flagged: 'FLAGGED',
  None: 'NONE'
} as const;

export type ProductFlagStatus = typeof ProductFlagStatus[keyof typeof ProductFlagStatus];
export const ProductPricing = {
  Custom: 'CUSTOM',
  Free: 'FREE',
  OneTime: 'ONE_TIME',
  Subscription: 'SUBSCRIPTION'
} as const;

export type ProductPricing = typeof ProductPricing[keyof typeof ProductPricing];
export const ProductStatus = {
  Active: 'ACTIVE',
  Delete: 'DELETE',
  Paused: 'PAUSED'
} as const;

export type ProductStatus = typeof ProductStatus[keyof typeof ProductStatus];
export const VerificationChannel = {
  Email: 'EMAIL',
  Telegram: 'TELEGRAM'
} as const;

export type VerificationChannel = typeof VerificationChannel[keyof typeof VerificationChannel];
export const VoiceStatus = {
  Empty: 'EMPTY',
  Heard: 'HEARD',
  LimitReached: 'LIMIT_REACHED',
  Unavailable: 'UNAVAILABLE'
} as const;

export type VoiceStatus = typeof VoiceStatus[keyof typeof VoiceStatus];