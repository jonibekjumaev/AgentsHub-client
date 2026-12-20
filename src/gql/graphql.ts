/* eslint-disable */
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type AbaiSearch = {
  articleCategory?: BoardArticleCategory | null | undefined;
  articleStatus?: BoardArticleStatus | null | undefined;
};

export type AlbiSearch = {
  briefStatus?: BriefStatus | null | undefined;
  budgetTypeList?: Array<BriefBudgetType> | null | undefined;
  categoryList?: Array<AgentCategory> | null | undefined;
  memberId?: string | null | undefined;
  text?: string | null | undefined;
};

export type AlpiSearch = {
  categoryList?: Array<AgentCategory> | null | undefined;
  memberId?: string | null | undefined;
  periodsRange?: PeriodsRange | null | undefined;
  pricesRange?: PricesRange | null | undefined;
  pricingList?: Array<ProductPricing> | null | undefined;
  productFlagStatus?: ProductFlagStatus | null | undefined;
  productStatus?: ProductStatus | null | undefined;
  tagList?: Array<string> | null | undefined;
  text?: string | null | undefined;
};

export type AgentCategory =
  | 'AUTOMATION'
  | 'CONTENT'
  | 'CUSTOMER_SUPPORT'
  | 'DATA_ANALYSIS'
  | 'EDUCATION'
  | 'MARKETING'
  | 'OTHER'
  | 'SALES';

export type AiAgentDraftInput = {
  currentDesc?: string | null | undefined;
  currentTags?: Array<string> | null | undefined;
  currentTitle?: string | null | undefined;
  locale?: AssistantLocale | null | undefined;
  notes: string;
};

export type AiBriefDraftInput = {
  currentContent?: string | null | undefined;
  currentTitle?: string | null | undefined;
  locale?: AssistantLocale | null | undefined;
  notes: string;
};

export type AiWritingStatus =
  | 'DRAFTED'
  | 'LIMIT_REACHED'
  | 'UNAVAILABLE'
  | 'UNCLEAR';

export type AllBoardArticlesInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: AbaiSearch;
  sort?: string | null | undefined;
};

export type AllBriefsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: AlbiSearch;
  sort?: string | null | undefined;
};

export type AllProductsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: AlpiSearch;
  sort?: string | null | undefined;
};

export type AssistantHistoryTurn = {
  answer: string;
  question: string;
};

export type AssistantInput = {
  history?: Array<AssistantHistoryTurn> | null | undefined;
  locale?: AssistantLocale | null | undefined;
  previousQuestion?: string | null | undefined;
  question: string;
};

export type AssistantLocale =
  | 'EN'
  | 'KO'
  | 'UZ';

export type AssistantStatus =
  | 'ANSWERED'
  | 'LIMIT_REACHED'
  | 'SEARCH_ONLY';

export type AssistantVoiceInput = {
  history?: Array<AssistantHistoryTurn> | null | undefined;
  locale?: AssistantLocale | null | undefined;
  previousQuestion?: string | null | undefined;
};

export type BaiSearch = {
  articleCategory?: BoardArticleCategory | null | undefined;
  memberId?: string | null | undefined;
  text?: string | null | undefined;
};

export type BiSearch = {
  briefStatus?: BriefStatus | null | undefined;
  budgetTypeList?: Array<BriefBudgetType> | null | undefined;
  categoryList?: Array<AgentCategory> | null | undefined;
  hidePastDeadline?: boolean | null | undefined;
  memberId?: string | null | undefined;
  text?: string | null | undefined;
};

export type BoiSearch = {
  briefId: string;
  offerStatus?: OfferStatus | null | undefined;
};

export type BoardArticleCategory =
  | 'FREE'
  | 'HUMOR'
  | 'NEWS'
  | 'RECOMMEND';

export type BoardArticleInput = {
  articleCategory: BoardArticleCategory;
  articleContent: string;
  articleImage?: string | null | undefined;
  articleTitle: string;
};

export type BoardArticleStatus =
  | 'ACTIVE'
  | 'DELETE';

export type BoardArticleUpdate = {
  _id: string;
  articleContent?: string | null | undefined;
  articleImage?: string | null | undefined;
  articleStatus?: BoardArticleStatus | null | undefined;
  articleTitle?: string | null | undefined;
};

export type BoardArticlesInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: BaiSearch;
  sort?: string | null | undefined;
};

export type BriefBudgetType =
  | 'FIXED'
  | 'OPEN_TO_OFFERS';

export type BriefInput = {
  briefBudget?: number | null | undefined;
  briefCategory: AgentCategory;
  briefContent: string;
  briefCurrency?: Currency | null | undefined;
  briefDeadline?: string | null | undefined;
  briefTitle: string;
};

export type BriefOffersInquiry = {
  limit: number;
  page: number;
  search: BoiSearch;
};

export type BriefStatus =
  | 'CLOSED'
  | 'DELETE'
  | 'OPEN';

export type BriefUpdate = {
  _id: string;
  briefBudget?: number | null | undefined;
  briefCategory?: AgentCategory | null | undefined;
  briefContent?: string | null | undefined;
  briefCurrency?: Currency | null | undefined;
  briefDeadline?: string | null | undefined;
  briefStatus?: BriefStatus | null | undefined;
  briefTitle?: string | null | undefined;
};

export type BriefsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: BiSearch;
  sort?: string | null | undefined;
};

export type CiSearch = {
  commentGroup: CommentGroup;
  commentRefId: string;
};

export type CpiSearch = {
  categoryList?: Array<AgentCategory> | null | undefined;
  pricesRange?: PricesRange | null | undefined;
  pricingList?: Array<ProductPricing> | null | undefined;
  productStatus?: ProductStatus | null | undefined;
  tagList?: Array<string> | null | undefined;
  text?: string | null | undefined;
};

export type CriSearch = {
  categoryList?: Array<AgentCategory> | null | undefined;
  followingOnly?: boolean | null | undefined;
  text?: string | null | undefined;
  withAgentsOnly?: boolean | null | undefined;
};

export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
};

export type ChannelChangeCheck = {
  channel: VerificationChannel;
  target: string;
  verificationCode: string;
};

export type ChannelChangeRequest = {
  channel: VerificationChannel;
  currentPassword: string;
  target: string;
};

export type CommentGroup =
  | 'ARTICLE'
  | 'BRIEF'
  | 'MEMBER'
  | 'PRODUCT';

export type CommentInput = {
  commentContent: string;
  commentGroup: CommentGroup;
  commentRefId: string;
};

export type CommentStatus =
  | 'ACTIVE'
  | 'DELETE';

export type CommentUpdate = {
  _id: string;
  commentContent?: string | null | undefined;
  commentStatus?: CommentStatus | null | undefined;
};

export type CommentsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: CiSearch;
  sort?: string | null | undefined;
};

export type ConversationReadOnlyReason =
  | 'LOCKED_BY_ADMIN'
  | 'MEMBER_UNAVAILABLE'
  | 'OFFER_CLOSED';

export type ConversationsAdminInquiry = {
  limit: number;
  lockedByAdmin?: boolean | null | undefined;
  page: number;
};

export type CreatorProductsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: CpiSearch;
  sort?: string | null | undefined;
};

export type CreatorsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: CriSearch;
  sort?: string | null | undefined;
};

export type Currency =
  | 'USD'
  | 'UZS';

export type Direction =
  | 'ASC'
  | 'DESC';

export type FollowInquiry = {
  limit: number;
  page: number;
  search: FollowSearch;
};

export type FollowSearch = {
  followerId?: string | null | undefined;
  followingId?: string | null | undefined;
};

export type LoginInput = {
  memberNick: string;
  memberPassword: string;
};

export type MbiSearch = {
  briefStatus?: BriefStatus | null | undefined;
  budgetTypeList?: Array<BriefBudgetType> | null | undefined;
  categoryList?: Array<AgentCategory> | null | undefined;
  text?: string | null | undefined;
};

export type MiSearch = {
  memberStatus?: MemberStatus | null | undefined;
  memberType?: MemberType | null | undefined;
  text?: string | null | undefined;
};

export type MoiSearch = {
  offerStatus?: OfferStatus | null | undefined;
};

export type MemberAuthType =
  | 'EMAIL'
  | 'PHONE'
  | 'TELEGRAM';

export type MemberInput = {
  memberNick: string;
  memberPassword: string;
  memberType: MemberType;
  verificationToken: string;
};

export type MemberStatus =
  | 'ACTIVE'
  | 'BLOCK'
  | 'DELETE';

export type MemberType =
  | 'ADMIN'
  | 'CREATOR'
  | 'USER';

export type MemberUpdate = {
  memberBrowsePrivately?: boolean | null | undefined;
  memberDesc?: string | null | undefined;
  memberFullName?: string | null | undefined;
  memberImage?: string | null | undefined;
  memberNick?: string | null | undefined;
  memberTelegram?: string | null | undefined;
};

export type MemberUpdateByAdmin = {
  _id: string;
  memberDesc?: string | null | undefined;
  memberFullName?: string | null | undefined;
  memberImage?: string | null | undefined;
  memberNick?: string | null | undefined;
  memberStatus?: MemberStatus | null | undefined;
  memberTelegram?: string | null | undefined;
};

export type MembersInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: MiSearch;
  sort?: string | null | undefined;
};

export type MessagesInquiry = {
  after?: string | null | undefined;
  before?: string | null | undefined;
  conversationId: string;
  limit: number;
};

export type MyBriefsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: MbiSearch;
  sort?: string | null | undefined;
};

export type MyOffersInquiry = {
  limit: number;
  page: number;
  search?: MoiSearch | null | undefined;
};

export type NotificationGroup =
  | 'ARTICLE'
  | 'BRIEF'
  | 'MEMBER'
  | 'PRODUCT';

export type NotificationStatus =
  | 'READ'
  | 'WAIT';

export type NotificationType =
  | 'COMMENT'
  | 'FOLLOW'
  | 'INVITE'
  | 'LIKE'
  | 'OFFER_ACCEPTED'
  | 'OFFER_DECLINED'
  | 'OFFER_RECEIVED'
  | 'OFFER_WITHDRAWN';

export type NotificationsInquiry = {
  limit: number;
  page: number;
  unreadOnly?: boolean | null | undefined;
};

export type OfferCloseReason =
  | 'BRIEF_CLOSED';

export type OfferInput = {
  briefId: string;
  offerCurrency?: Currency | null | undefined;
  offerDeliveryDays: number;
  offerMessage: string;
  offerPrice: number;
  productId?: string | null | undefined;
};

export type OfferStatus =
  | 'ACCEPTED'
  | 'DECLINED'
  | 'EXPIRED'
  | 'PENDING'
  | 'WITHDRAWN';

export type OfferUpdate = {
  _id: string;
  offerCurrency?: Currency | null | undefined;
  offerDeliveryDays?: number | null | undefined;
  offerMessage?: string | null | undefined;
  offerPrice?: number | null | undefined;
  productId?: string | null | undefined;
};

export type OrdinaryInquiry = {
  limit: number;
  page: number;
};

export type PIsearch = {
  categoryList?: Array<AgentCategory> | null | undefined;
  memberId?: string | null | undefined;
  periodsRange?: PeriodsRange | null | undefined;
  pricesRange?: PricesRange | null | undefined;
  pricingList?: Array<ProductPricing> | null | undefined;
  tagList?: Array<string> | null | undefined;
  text?: string | null | undefined;
};

export type PasswordResetCheck = {
  memberNick: string;
  verificationCode: string;
};

export type PasswordResetRequest = {
  memberNick: string;
};

export type PeriodsRange = {
  end: string;
  start: string;
};

export type PricesRange = {
  end: number;
  start: number;
};

export type ProductFlagStatus =
  | 'CLEARED'
  | 'FLAGGED'
  | 'NONE';

export type ProductInput = {
  productCategory: AgentCategory;
  productCurrency?: Currency | null | undefined;
  productDemoUrl?: string | null | undefined;
  productDesc: string;
  productImages?: Array<string> | null | undefined;
  productPrice?: number | null | undefined;
  productPricing: ProductPricing;
  productTags?: Array<string> | null | undefined;
  productTitle: string;
};

export type ProductPricing =
  | 'CUSTOM'
  | 'FREE'
  | 'ONE_TIME'
  | 'SUBSCRIPTION';

export type ProductStatus =
  | 'ACTIVE'
  | 'DELETE'
  | 'PAUSED';

export type ProductUpdate = {
  _id: string;
  productCategory?: AgentCategory | null | undefined;
  productCurrency?: Currency | null | undefined;
  productDemoUrl?: string | null | undefined;
  productDesc?: string | null | undefined;
  productImages?: Array<string> | null | undefined;
  productPrice?: number | null | undefined;
  productPricing?: ProductPricing | null | undefined;
  productStatus?: ProductStatus | null | undefined;
  productTags?: Array<string> | null | undefined;
  productTitle?: string | null | undefined;
};

export type ProductsInquiry = {
  direction?: Direction | null | undefined;
  limit: number;
  page: number;
  search: PIsearch;
  sort?: string | null | undefined;
};

export type ResetPasswordInput = {
  newPassword: string;
  verificationToken: string;
};

export type SendMessageInput = {
  clientMessageId: string;
  conversationId: string;
  messageText: string;
};

export type VerificationChannel =
  | 'EMAIL'
  | 'TELEGRAM';

export type VerificationCodeCheck = {
  channel: VerificationChannel;
  target: string;
  verificationCode: string;
};

export type VerificationCodeRequest = {
  channel: VerificationChannel;
  target: string;
};

export type VoiceStatus =
  | 'EMPTY'
  | 'HEARD'
  | 'LIMIT_REACHED'
  | 'UNAVAILABLE';

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { getMe: { _id: string, memberType: MemberType, memberStatus: MemberStatus, memberNick: string, memberFullName: string | null, memberImage: string, memberPhone: string | null, memberEmail: string | null, memberTelegram: string | null } };

export type AccountQueryVariables = Exact<{ [key: string]: never; }>;


export type AccountQuery = { getMe: { _id: string, memberType: MemberType, memberAuthType: MemberAuthType, memberNick: string, memberFullName: string | null, memberImage: string, memberPhone: string | null, memberPhoneVerified: boolean | null, memberEmail: string | null, memberEmailVerified: boolean | null, memberTelegram: string | null, memberDesc: string | null, memberBrowsePrivately: boolean | null } };

export type UpdateAccountMutationVariables = Exact<{
  input: MemberUpdate;
}>;


export type UpdateAccountMutation = { updateMember: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberTelegram: string | null, memberDesc: string | null } };

export type ChangePasswordMutationVariables = Exact<{
  input: ChangePasswordInput;
}>;


export type ChangePasswordMutation = { changePassword: { _id: string, accessToken: string | null } };

export type RequestChannelChangeCodeMutationVariables = Exact<{
  input: ChannelChangeRequest;
}>;


export type RequestChannelChangeCodeMutation = { requestChannelChangeCode: { channel: VerificationChannel, maskedTarget: string, resendAfterSec: number, expiresInSec: number } };

export type ChangeVerifiedChannelMutationVariables = Exact<{
  input: ChannelChangeCheck;
}>;


export type ChangeVerifiedChannelMutation = { changeVerifiedChannel: { _id: string, memberAuthType: MemberAuthType, memberPhone: string | null, memberPhoneVerified: boolean | null, memberEmail: string | null, memberEmailVerified: boolean | null } };

export type UploadAvatarMutationVariables = Exact<{
  file: File;
}>;


export type UploadAvatarMutation = { imageUploader: string };

export type UpdateBrowsePrivatelyMutationVariables = Exact<{
  input: MemberUpdate;
}>;


export type UpdateBrowsePrivatelyMutation = { updateMember: { _id: string, memberBrowsePrivately: boolean | null } };

export type AdminMembersQueryVariables = Exact<{
  input: MembersInquiry;
}>;


export type AdminMembersQuery = { getAllMembersByAdmin: { list: Array<{ _id: string, memberType: MemberType, memberStatus: MemberStatus, memberNick: string, memberFullName: string | null, memberImage: string, memberPhone: string | null, memberPhoneVerified: boolean | null, memberEmail: string | null, memberEmailVerified: boolean | null, memberProducts: number, memberBriefs: number, createdAt: string }>, metaCounter: Array<{ total: number | null }> | null } };

export type AdminUpdateMemberMutationVariables = Exact<{
  input: MemberUpdateByAdmin;
}>;


export type AdminUpdateMemberMutation = { updateMemberByAdmin: { _id: string, memberStatus: MemberStatus } };

export type AdminProductsQueryVariables = Exact<{
  input: AllProductsInquiry;
}>;


export type AdminProductsQuery = { getAllProductsByAdmin: { list: Array<{ _id: string, productTitle: string, productStatus: ProductStatus, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productLikes: number, productViews: number, updatedAt: string, memberData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type AdminUpdateProductMutationVariables = Exact<{
  input: ProductUpdate;
}>;


export type AdminUpdateProductMutation = { updateProductByAdmin: { _id: string, productStatus: ProductStatus } };

export type AdminRemoveProductMutationVariables = Exact<{
  productId: string;
}>;


export type AdminRemoveProductMutation = { removeProductByAdmin: { _id: string } };

export type AdminBriefsQueryVariables = Exact<{
  input: AllBriefsInquiry;
}>;


export type AdminBriefsQuery = { getAllBriefsByAdmin: { list: Array<{ _id: string, briefTitle: string, briefStatus: BriefStatus, briefCategory: AgentCategory, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, createdAt: string, memberData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type AdminUpdateBriefMutationVariables = Exact<{
  input: BriefUpdate;
}>;


export type AdminUpdateBriefMutation = { updateBriefByAdmin: { _id: string, briefStatus: BriefStatus, briefDeadline: string | null } };

export type AdminRemoveBriefMutationVariables = Exact<{
  briefId: string;
}>;


export type AdminRemoveBriefMutation = { removeBriefByAdmin: { _id: string } };

export type AdminArticlesQueryVariables = Exact<{
  input: AllBoardArticlesInquiry;
}>;


export type AdminArticlesQuery = { getAllBoardArticlesByAdmin: { list: Array<{ _id: string, articleTitle: string, articleStatus: BoardArticleStatus, articleCategory: BoardArticleCategory, articleLikes: number, articleComments: number, createdAt: string, memberData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type AdminUpdateArticleMutationVariables = Exact<{
  input: BoardArticleUpdate;
}>;


export type AdminUpdateArticleMutation = { updateBoardArticleByAdmin: { _id: string, articleStatus: BoardArticleStatus } };

export type AdminRemoveArticleMutationVariables = Exact<{
  articleId: string;
}>;


export type AdminRemoveArticleMutation = { removeBoardArticleByAdmin: { _id: string } };

export type AdminConversationsQueryVariables = Exact<{
  input: ConversationsAdminInquiry;
}>;


export type AdminConversationsQuery = { getConversationsByAdmin: { list: Array<{ _id: string, lastMessageAt: string | null, lockedByAdmin: boolean, readOnlyReason: ConversationReadOnlyReason | null, userData: { _id: string, memberNick: string } | null, creatorData: { _id: string, memberNick: string } | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus } | null, offerData: { _id: string, offerStatus: OfferStatus } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type AdminLockConversationMutationVariables = Exact<{
  conversationId: string;
  locked: boolean;
}>;


export type AdminLockConversationMutation = { lockConversationByAdmin: { _id: string, lockedByAdmin: boolean, readOnlyReason: ConversationReadOnlyReason | null } };

export type AgentDetailQueryVariables = Exact<{
  productId: string;
}>;


export type AgentDetailQuery = { getProduct: { _id: string, productTitle: string, productDesc: string, productStatus: ProductStatus, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDemoUrl: string | null, productTags: Array<string> | null, productImages: Array<string>, productLikes: number, productViews: number, productComments: number, updatedAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberProducts: number, memberFollowers: number } | null } };

export type AgentViewerQueryVariables = Exact<{
  productId: string;
}>;


export type AgentViewerQuery = { getProduct: { _id: string, productViews: number, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null, memberData: { _id: string, memberTelegram: string | null } | null } };

export type LikeAgentMutationVariables = Exact<{
  productId: string;
}>;


export type LikeAgentMutation = { likeTargetProduct: { _id: string, productLikes: number } };

export type OwnerAgentQueryVariables = Exact<{
  productId: string;
}>;


export type OwnerAgentQuery = { getProduct: { _id: string, memberId: string, productStatus: ProductStatus, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDemoUrl: string | null, productTags: Array<string> | null, productImages: Array<string>, productDesc: string, productLikes: number, productViews: number, updatedAt: string } };

export type CreateAgentMutationVariables = Exact<{
  input: ProductInput;
}>;


export type CreateAgentMutation = { createProduct: { _id: string, productTitle: string, productStatus: ProductStatus } };

export type UpdateAgentMutationVariables = Exact<{
  input: ProductUpdate;
}>;


export type UpdateAgentMutation = { updateProduct: { _id: string, productStatus: ProductStatus, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDemoUrl: string | null, productTags: Array<string> | null, productImages: Array<string>, productDesc: string, updatedAt: string } };

export type UploadAgentImagesMutationVariables = Exact<{
  files: Array<File> | File;
}>;


export type UploadAgentImagesMutation = { imagesUploader: Array<string> };

export type AgentCardFragment = { _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null };

export type AgentsListQueryVariables = Exact<{
  input: ProductsInquiry;
}>;


export type AgentsListQuery = { getProducts: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type CatalogAgentFragment = { productComments: number, updatedAt: string, _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null, memberData: { _id: string, memberNick: string, memberImage: string } | null };

export type AgentsCatalogQueryVariables = Exact<{
  input: ProductsInquiry;
}>;


export type AgentsCatalogQuery = { getProducts: { list: Array<{ productComments: number, updatedAt: string, _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null, memberData: { _id: string, memberNick: string, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type ProductFacetsQueryVariables = Exact<{
  input: PIsearch;
}>;


export type ProductFacetsQuery = { getProductFacets: { categories: Array<{ value: AgentCategory, count: number }>, pricing: Array<{ value: ProductPricing, count: number }> } };

export type CreatorAgentRowFragment = { _id: string, productTitle: string, productCategory: AgentCategory, productStatus: ProductStatus, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productViews: number, productLikes: number, productComments: number, updatedAt: string };

export type CreatorAgentsQueryVariables = Exact<{
  input: CreatorProductsInquiry;
}>;


export type CreatorAgentsQuery = { list: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productStatus: ProductStatus, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productViews: number, productLikes: number, productComments: number, updatedAt: string }>, metaCounter: Array<{ total: number | null }> | null }, active: { metaCounter: Array<{ total: number | null }> | null }, paused: { metaCounter: Array<{ total: number | null }> | null } };

export type UpdateAgentStatusMutationVariables = Exact<{
  input: ProductUpdate;
}>;


export type UpdateAgentStatusMutation = { updateProduct: { _id: string, productStatus: ProductStatus, updatedAt: string } };

export type FavoriteAgentsQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type FavoriteAgentsQuery = { getFavorities: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type VisitedAgentsQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type VisitedAgentsQuery = { getVisited: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type AiWritingEnabledQueryVariables = Exact<{ [key: string]: never; }>;


export type AiWritingEnabledQuery = { aiWritingEnabled: boolean };

export type DraftBriefWithAiMutationVariables = Exact<{
  input: AiBriefDraftInput;
}>;


export type DraftBriefWithAiMutation = { draftBriefWithAi: { status: AiWritingStatus, remainingToday: number, draft: { briefTitle: string, briefCategory: AgentCategory, briefContent: string } | null } };

export type DraftAgentWithAiMutationVariables = Exact<{
  input: AiAgentDraftInput;
}>;


export type DraftAgentWithAiMutation = { draftAgentWithAi: { status: AiWritingStatus, remainingToday: number, draft: { productTitle: string, productCategory: AgentCategory, productDesc: string, productTags: Array<string> } | null } };

export type AssistantAnswerFieldsFragment = { status: AssistantStatus, answer: string, outOfScope: boolean, needsDetails: boolean, contactSupport: boolean, loginRequired: boolean, remainingToday: number, brief: { title: string, content: string } | null, picks: Array<{ reason: string, product: { _id: string, productTitle: string, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productCategory: AgentCategory, memberData: { _id: string, memberNick: string } | null } }> };

export type AskAssistantMutationVariables = Exact<{
  input: AssistantInput;
}>;


export type AskAssistantMutation = { askAssistant: { status: AssistantStatus, answer: string, outOfScope: boolean, needsDetails: boolean, contactSupport: boolean, loginRequired: boolean, remainingToday: number, brief: { title: string, content: string } | null, picks: Array<{ reason: string, product: { _id: string, productTitle: string, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productCategory: AgentCategory, memberData: { _id: string, memberNick: string } | null } }> } };

export type AssistantVoiceEnabledQueryVariables = Exact<{ [key: string]: never; }>;


export type AssistantVoiceEnabledQuery = { assistantVoiceEnabled: boolean };

export type AskAssistantByVoiceMutationVariables = Exact<{
  audio: File;
  input: AssistantVoiceInput;
}>;


export type AskAssistantByVoiceMutation = { askAssistantByVoice: { status: VoiceStatus, transcript: string, loginRequired: boolean, remainingVoiceToday: number, speechUrl: string | null, answer: { status: AssistantStatus, answer: string, outOfScope: boolean, needsDetails: boolean, contactSupport: boolean, loginRequired: boolean, remainingToday: number, brief: { title: string, content: string } | null, picks: Array<{ reason: string, product: { _id: string, productTitle: string, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productCategory: AgentCategory, memberData: { _id: string, memberNick: string } | null } }> } | null } };

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { login: { _id: string, memberType: MemberType, accessToken: string | null } };

export type SignupMutationVariables = Exact<{
  input: MemberInput;
}>;


export type SignupMutation = { signup: { _id: string, memberType: MemberType, accessToken: string | null } };

export type RequestSignupCodeMutationVariables = Exact<{
  input: VerificationCodeRequest;
}>;


export type RequestSignupCodeMutation = { requestSignupCode: { channel: VerificationChannel, maskedTarget: string, resendAfterSec: number, expiresInSec: number } };

export type VerifySignupCodeMutationVariables = Exact<{
  input: VerificationCodeCheck;
}>;


export type VerifySignupCodeMutation = { verifySignupCode: { verificationToken: string, expiresInSec: number } };

export type RequestPasswordResetMutationVariables = Exact<{
  input: PasswordResetRequest;
}>;


export type RequestPasswordResetMutation = { requestPasswordReset: { resendAfterSec: number, expiresInSec: number } };

export type VerifyPasswordResetCodeMutationVariables = Exact<{
  input: PasswordResetCheck;
}>;


export type VerifyPasswordResetCodeMutation = { verifyPasswordResetCode: { verificationToken: string, expiresInSec: number } };

export type ResetPasswordMutationVariables = Exact<{
  input: ResetPasswordInput;
}>;


export type ResetPasswordMutation = { resetPassword: { _id: string, accessToken: string | null } };

export type BriefCardFragment = { _id: string, briefTitle: string, briefContent: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, briefOffers: number, createdAt: string, closedAt: string | null, meSaved: boolean | null, memberData: { _id: string, memberNick: string } | null };

export type BriefsListQueryVariables = Exact<{
  input: BriefsInquiry;
}>;


export type BriefsListQuery = { getBriefs: { list: Array<{ _id: string, briefTitle: string, briefContent: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, briefOffers: number, createdAt: string, closedAt: string | null, meSaved: boolean | null, memberData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type BriefDetailQueryVariables = Exact<{
  briefId: string;
}>;


export type BriefDetailQuery = { getBrief: { _id: string, briefTitle: string, briefContent: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, briefOffers: number, createdAt: string, updatedAt: string, closedAt: string | null, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberBriefs: number } | null } };

export type BriefViewerQueryVariables = Exact<{
  briefId: string;
}>;


export type BriefViewerQuery = { getBrief: { _id: string, briefViews: number, meSaved: boolean | null, meInvited: boolean | null, meOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } | null, memberData: { _id: string, memberTelegram: string | null } | null } };

export type BriefFacetsQueryVariables = Exact<{
  input: BiSearch;
}>;


export type BriefFacetsQuery = { getBriefFacets: { categories: Array<{ value: AgentCategory, count: number }>, budgetTypes: Array<{ value: BriefBudgetType, count: number }>, statuses: Array<{ value: BriefStatus, count: number }> } };

export type OpenBriefStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type OpenBriefStatsQuery = { getOpenBriefStats: { openNow: number, budgetTotal: number } };

export type MyBriefRowFragment = { _id: string, briefTitle: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, createdAt: string, updatedAt: string, closedAt: string | null };

export type MyBriefsQueryVariables = Exact<{
  input: MyBriefsInquiry;
}>;


export type MyBriefsQuery = { list: { list: Array<{ _id: string, briefTitle: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, createdAt: string, updatedAt: string, closedAt: string | null }>, metaCounter: Array<{ total: number | null }> | null }, open: { metaCounter: Array<{ total: number | null }> | null }, closed: { metaCounter: Array<{ total: number | null }> | null } };

export type UpdateBriefStatusMutationVariables = Exact<{
  input: BriefUpdate;
}>;


export type UpdateBriefStatusMutation = { updateBrief: { _id: string, briefStatus: BriefStatus, briefDeadline: string | null, closedAt: string | null, updatedAt: string } };

export type OwnerBriefQueryVariables = Exact<{
  briefId: string;
}>;


export type OwnerBriefQuery = { getBrief: { _id: string, memberId: string, briefStatus: BriefStatus, briefTitle: string, briefCategory: AgentCategory, briefContent: string, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, updatedAt: string } };

export type CreateBriefMutationVariables = Exact<{
  input: BriefInput;
}>;


export type CreateBriefMutation = { createBrief: { _id: string, briefTitle: string, briefStatus: BriefStatus } };

export type UpdateBriefMutationVariables = Exact<{
  input: BriefUpdate;
}>;


export type UpdateBriefMutation = { updateBrief: { _id: string, briefStatus: BriefStatus, briefTitle: string, briefCategory: AgentCategory, briefContent: string, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, updatedAt: string } };

export type SaveBriefMutationVariables = Exact<{
  briefId: string;
}>;


export type SaveBriefMutation = { saveBrief: { _id: string, meSaved: boolean | null } };

export type UnsaveBriefMutationVariables = Exact<{
  briefId: string;
}>;


export type UnsaveBriefMutation = { unsaveBrief: { _id: string, meSaved: boolean | null } };

export type SavedBriefsQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type SavedBriefsQuery = { getSavedBriefs: { list: Array<{ _id: string, briefTitle: string, briefContent: string, briefCategory: AgentCategory, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefDeadline: string | null, briefViews: number, briefComments: number, briefOffers: number, createdAt: string, closedAt: string | null, meSaved: boolean | null, memberData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type ChatMessageFieldsFragment = { _id: string, conversationId: string, senderId: string, messageText: string, clientMessageId: string, createdAt: string };

export type ConversationFieldsFragment = { _id: string, offerId: string, briefId: string, userId: string, creatorId: string, lastMessageAt: string | null, lastMessagePreview: string | null, lastSenderId: string | null, meUnread: number | null, canWrite: boolean, readOnlyReason: ConversationReadOnlyReason | null, userData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, creatorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus } | null, offerData: { _id: string, offerStatus: OfferStatus, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number } | null };

export type MyConversationsQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type MyConversationsQuery = { getMyConversations: { list: Array<{ _id: string, offerId: string, briefId: string, userId: string, creatorId: string, lastMessageAt: string | null, lastMessagePreview: string | null, lastSenderId: string | null, meUnread: number | null, canWrite: boolean, readOnlyReason: ConversationReadOnlyReason | null, userData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, creatorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus } | null, offerData: { _id: string, offerStatus: OfferStatus, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type ConversationQueryVariables = Exact<{
  conversationId: string;
}>;


export type ConversationQuery = { getConversation: { _id: string, offerId: string, briefId: string, userId: string, creatorId: string, lastMessageAt: string | null, lastMessagePreview: string | null, lastSenderId: string | null, meUnread: number | null, canWrite: boolean, readOnlyReason: ConversationReadOnlyReason | null, userData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, creatorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus } | null, offerData: { _id: string, offerStatus: OfferStatus, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number } | null } };

export type OfferConversationQueryVariables = Exact<{
  offerId: string;
}>;


export type OfferConversationQuery = { getOfferConversation: { _id: string, canWrite: boolean } | null };

export type MessagesQueryVariables = Exact<{
  input: MessagesInquiry;
}>;


export type MessagesQuery = { getMessages: { hasMore: boolean, list: Array<{ _id: string, conversationId: string, senderId: string, messageText: string, clientMessageId: string, createdAt: string }> } };

export type OpenConversationMutationVariables = Exact<{
  offerId: string;
}>;


export type OpenConversationMutation = { openConversation: { _id: string, offerId: string, briefId: string, userId: string, creatorId: string, lastMessageAt: string | null, lastMessagePreview: string | null, lastSenderId: string | null, meUnread: number | null, canWrite: boolean, readOnlyReason: ConversationReadOnlyReason | null, userData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, creatorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus } | null, offerData: { _id: string, offerStatus: OfferStatus, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number } | null } };

export type SendMessageMutationVariables = Exact<{
  input: SendMessageInput;
}>;


export type SendMessageMutation = { sendMessage: { _id: string, conversationId: string, senderId: string, messageText: string, clientMessageId: string, createdAt: string } };

export type MarkConversationReadMutationVariables = Exact<{
  conversationId: string;
}>;


export type MarkConversationReadMutation = { markConversationRead: { _id: string, meUnread: number | null } };

export type CommentItemFragment = { _id: string, commentContent: string, commentGroup: CommentGroup, commentRefId: string, memberId: string, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null };

export type CommentsQueryVariables = Exact<{
  input: CommentsInquiry;
}>;


export type CommentsQuery = { getComments: { list: Array<{ _id: string, commentContent: string, commentGroup: CommentGroup, commentRefId: string, memberId: string, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type CreateCommentMutationVariables = Exact<{
  input: CommentInput;
}>;


export type CreateCommentMutation = { createComment: { _id: string, commentContent: string, commentGroup: CommentGroup, commentRefId: string, memberId: string, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null } };

export type RemoveCommentByAdminMutationVariables = Exact<{
  commentId: string;
}>;


export type RemoveCommentByAdminMutation = { removeCommentByAdmin: { _id: string } };

export type DeleteCommentMutationVariables = Exact<{
  input: CommentUpdate;
}>;


export type DeleteCommentMutation = { updateComment: { _id: string, commentStatus: CommentStatus } };

export type ArticleCardFragment = { _id: string, articleCategory: BoardArticleCategory, articleStatus: BoardArticleStatus, articleTitle: string, articleContent: string, articleImage: string | null, articleLikes: number, articleViews: number, articleComments: number, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null };

export type ArticlesListQueryVariables = Exact<{
  input: BoardArticlesInquiry;
}>;


export type ArticlesListQuery = { getBoardArticles: { list: Array<{ _id: string, articleCategory: BoardArticleCategory, articleStatus: BoardArticleStatus, articleTitle: string, articleContent: string, articleImage: string | null, articleLikes: number, articleViews: number, articleComments: number, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type CommunityArticleFragment = { _id: string, articleCategory: BoardArticleCategory, articleStatus: BoardArticleStatus, articleTitle: string, articleContent: string, articleImage: string | null, articleLikes: number, articleViews: number, articleComments: number, createdAt: string, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null };

export type CommunityArticlesQueryVariables = Exact<{
  input: BoardArticlesInquiry;
}>;


export type CommunityArticlesQuery = { getBoardArticles: { list: Array<{ _id: string, articleCategory: BoardArticleCategory, articleStatus: BoardArticleStatus, articleTitle: string, articleContent: string, articleImage: string | null, articleLikes: number, articleViews: number, articleComments: number, createdAt: string, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type ArticleFacetsQueryVariables = Exact<{
  input: BaiSearch;
}>;


export type ArticleFacetsQuery = { getArticleFacets: { all: number, categories: Array<{ value: BoardArticleCategory, count: number }> } };

export type CommunityStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type CommunityStatsQuery = { getCommunityStats: { articles: number, writers: number, topWriters: Array<{ articles: number, likes: number, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberType: MemberType } }> } };

export type ArticleDetailQueryVariables = Exact<{
  articleId: string;
}>;


export type ArticleDetailQuery = { getBoardArticle: { memberId: string, updatedAt: string, _id: string, articleCategory: BoardArticleCategory, articleStatus: BoardArticleStatus, articleTitle: string, articleContent: string, articleImage: string | null, articleLikes: number, articleViews: number, articleComments: number, createdAt: string, memberData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null } };

export type ArticleViewerQueryVariables = Exact<{
  articleId: string;
}>;


export type ArticleViewerQuery = { getBoardArticle: { _id: string, articleViews: number, meLiked: Array<{ memberId: string, likeRefId: string, myFavorite: boolean }> | null } };

export type LikeArticleMutationVariables = Exact<{
  articleId: string;
}>;


export type LikeArticleMutation = { likeTargetBoardArticle: { _id: string, articleLikes: number } };

export type OwnerArticleQueryVariables = Exact<{
  articleId: string;
}>;


export type OwnerArticleQuery = { getBoardArticle: { _id: string, memberId: string, articleStatus: BoardArticleStatus, articleCategory: BoardArticleCategory, articleTitle: string, articleContent: string, articleImage: string | null, updatedAt: string } };

export type CreateArticleMutationVariables = Exact<{
  input: BoardArticleInput;
}>;


export type CreateArticleMutation = { createBoardArticle: { _id: string, articleTitle: string } };

export type UpdateArticleMutationVariables = Exact<{
  input: BoardArticleUpdate;
}>;


export type UpdateArticleMutation = { updateBoardArticle: { _id: string, articleStatus: BoardArticleStatus, articleCategory: BoardArticleCategory, articleTitle: string, articleContent: string, articleImage: string | null, updatedAt: string } };

export type UploadArticleImageMutationVariables = Exact<{
  file: File;
}>;


export type UploadArticleImageMutation = { imageUploader: string };

export type CreatorCardFragment = { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberRank: number, memberProducts: number, memberFollowers: number, memberLikes: number };

export type CreatorsListQueryVariables = Exact<{
  input: CreatorsInquiry;
}>;


export type CreatorsListQuery = { getCreators: { list: Array<{ _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberRank: number, memberProducts: number, memberFollowers: number, memberLikes: number }>, metaCounter: Array<{ total: number | null }> | null } };

export type CatalogCreatorFragment = { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberRankPosition: number | null, memberActiveProducts: number | null, memberFollowers: number, memberLikes: number, memberCategories: Array<AgentCategory> | null, memberTopProducts: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency }> | null, meFollowed: Array<{ followerId: string, followingId: string, myFollowing: boolean }> | null };

export type CreatorsCatalogQueryVariables = Exact<{
  input: CreatorsInquiry;
}>;


export type CreatorsCatalogQuery = { getCreators: { list: Array<{ _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberRankPosition: number | null, memberActiveProducts: number | null, memberFollowers: number, memberLikes: number, memberCategories: Array<AgentCategory> | null, memberTopProducts: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency }> | null, meFollowed: Array<{ followerId: string, followingId: string, myFollowing: boolean }> | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type CreatorFacetsQueryVariables = Exact<{
  input: CriSearch;
}>;


export type CreatorFacetsQuery = { getCreatorFacets: { all: number, withoutAgents: number, following: number, categories: Array<{ value: AgentCategory, count: number }> } };

export type CreatorsHeroStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type CreatorsHeroStatsQuery = { getCreatorStats: { creators: number, agents: number, faces: Array<{ _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberCategories: Array<AgentCategory> | null }> } };

export type MemberProfileQueryVariables = Exact<{
  memberId: string;
}>;


export type MemberProfileQuery = { getMember: { _id: string, memberType: MemberType, memberStatus: MemberStatus, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberRank: number, memberProducts: number, memberBriefs: number, memberArticles: number, memberFollowers: number, memberFollowings: number, memberLikes: number, memberViews: number, createdAt: string } };

export type MemberViewerQueryVariables = Exact<{
  memberId: string;
}>;


export type MemberViewerQuery = { getMember: { _id: string, memberViews: number, memberTelegram: string | null, meFollowed: Array<{ followingId: string, followerId: string, myFollowing: boolean }> | null } };

export type CreatorStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type CreatorStatsQuery = { getMe: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string, memberDesc: string | null, memberTelegram: string | null, memberProducts: number, memberArticles: number, memberViews: number, memberLikes: number, memberFollowers: number, memberFollowings: number, createdAt: string } };

export type ProfileVisitorsQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type ProfileVisitorsQuery = { getProfileVisitors: { privateCount: number, list: Array<{ _id: string, visitedAt: string, visitor: { _id: string, memberType: MemberType, memberNick: string, memberFullName: string | null, memberImage: string, memberFollowers: number } }>, metaCounter: Array<{ total: number | null }> | null } };

export type FollowMemberFragment = { _id: string, memberType: MemberType, memberNick: string, memberFullName: string | null, memberImage: string, memberFollowers: number };

export type SubscribeMutationVariables = Exact<{
  memberId: string;
}>;


export type SubscribeMutation = { subscribe: { _id: string, followingId: string, followerId: string } };

export type UnsubscribeMutationVariables = Exact<{
  memberId: string;
}>;


export type UnsubscribeMutation = { unsubscribe: { _id: string, followingId: string, followerId: string } };

export type MyFollowingIdsQueryVariables = Exact<{
  input: FollowInquiry;
}>;


export type MyFollowingIdsQuery = { getMemberFollowings: { list: Array<{ _id: string, followingId: string }>, metaCounter: Array<{ total: number | null }> | null } };

export type FollowersQueryVariables = Exact<{
  input: FollowInquiry;
}>;


export type FollowersQuery = { getMemberFollowers: { list: Array<{ _id: string, followerId: string, followerData: { _id: string, memberType: MemberType, memberNick: string, memberFullName: string | null, memberImage: string, memberFollowers: number } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type FollowingsQueryVariables = Exact<{
  input: FollowInquiry;
}>;


export type FollowingsQuery = { getMemberFollowings: { list: Array<{ _id: string, followingId: string, followingData: { _id: string, memberType: MemberType, memberNick: string, memberFullName: string | null, memberImage: string, memberFollowers: number } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type HomeAgentFragment = { _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null };

export type HomeAgentsQueryVariables = Exact<{
  input: ProductsInquiry;
}>;


export type HomeAgentsQuery = { getProducts: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productCurrency: Currency, productDesc: string, productTags: Array<string> | null, productImages: Array<string>, productDemoUrl: string | null, productLikes: number, productViews: number, memberData: { _id: string, memberNick: string, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type NotificationFieldsFragment = { _id: string, notificationType: NotificationType, notificationStatus: NotificationStatus, notificationGroup: NotificationGroup, notificationTitle: string, notificationDesc: string | null, authorId: string, receiverId: string, productId: string | null, briefId: string | null, articleId: string | null, createdAt: string, authorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null };

export type NotificationUnreadCountQueryVariables = Exact<{ [key: string]: never; }>;


export type NotificationUnreadCountQuery = { getNotificationUnreadCount: number };

export type MyNotificationsQueryVariables = Exact<{
  input: NotificationsInquiry;
}>;


export type MyNotificationsQuery = { getMyNotifications: { list: Array<{ _id: string, notificationType: NotificationType, notificationStatus: NotificationStatus, notificationGroup: NotificationGroup, notificationTitle: string, notificationDesc: string | null, authorId: string, receiverId: string, productId: string | null, briefId: string | null, articleId: string | null, createdAt: string, authorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type MarkNotificationReadMutationVariables = Exact<{
  notificationId: string;
}>;


export type MarkNotificationReadMutation = { markNotificationRead: { _id: string, notificationStatus: NotificationStatus } };

export type MarkAllNotificationsReadMutationVariables = Exact<{ [key: string]: never; }>;


export type MarkAllNotificationsReadMutation = { markAllNotificationsRead: number };

export type OfferFieldsFragment = { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null };

export type CreateOfferMutationVariables = Exact<{
  input: OfferInput;
}>;


export type CreateOfferMutation = { createOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } };

export type UpdateOfferMutationVariables = Exact<{
  input: OfferUpdate;
}>;


export type UpdateOfferMutation = { updateOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } };

export type WithdrawOfferMutationVariables = Exact<{
  offerId: string;
}>;


export type WithdrawOfferMutation = { withdrawOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } };

export type AcceptOfferMutationVariables = Exact<{
  offerId: string;
}>;


export type AcceptOfferMutation = { acceptOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } };

export type DeclineOfferMutationVariables = Exact<{
  offerId: string;
}>;


export type DeclineOfferMutation = { declineOffer: { _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, productData: { _id: string, productTitle: string } | null } };

export type BriefOffersQueryVariables = Exact<{
  input: BriefOffersInquiry;
}>;


export type BriefOffersQuery = { getBriefOffers: { list: Array<{ invited: boolean | null, _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, creatorData: { _id: string, memberNick: string, memberFullName: string | null, memberImage: string } | null, productData: { _id: string, productTitle: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type MyOffersQueryVariables = Exact<{
  input: MyOffersInquiry;
}>;


export type MyOffersQuery = { getMyOffers: { list: Array<{ _id: string, briefId: string, creatorId: string, offerStatus: OfferStatus, offerCloseReason: OfferCloseReason | null, offerPrice: number, offerCurrency: Currency, offerDeliveryDays: number, offerMessage: string, sentAt: string, expiresAt: string | null, closedAt: string | null, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus, memberData: { _id: string, memberNick: string } | null } | null, productData: { _id: string, productTitle: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type MyInvitesQueryVariables = Exact<{
  input: OrdinaryInquiry;
}>;


export type MyInvitesQuery = { getMyInvites: { list: Array<{ _id: string, createdAt: string, briefData: { _id: string, briefTitle: string, briefStatus: BriefStatus, briefBudget: number | null, briefCurrency: Currency, briefOffers: number } | null, userData: { _id: string, memberNick: string } | null }>, metaCounter: Array<{ total: number | null }> | null } };

export type OfferBriefsQueryVariables = Exact<{
  input: MyBriefsInquiry;
}>;


export type OfferBriefsQuery = { getMyBriefs: { list: Array<{ _id: string, briefTitle: string, briefStatus: BriefStatus, briefOffers: number, createdAt: string }>, metaCounter: Array<{ total: number | null }> | null } };

export type InviteCreatorMutationVariables = Exact<{
  briefId: string;
  creatorId: string;
}>;


export type InviteCreatorMutation = { inviteCreator: { _id: string, briefId: string, creatorId: string } };

export type OfferAgentsQueryVariables = Exact<{ [key: string]: never; }>;


export type OfferAgentsQuery = { getCreatorProducts: { list: Array<{ _id: string, productTitle: string }> } };

export type DevApiProductsQueryVariables = Exact<{
  input: ProductsInquiry;
}>;


export type DevApiProductsQuery = { getProducts: { list: Array<{ _id: string, productTitle: string, productCategory: AgentCategory, productPricing: ProductPricing, productPrice: number | null, productLikes: number, productViews: number }>, metaCounter: Array<{ total: number | null }> | null } };

export type RecoveryStatusQueryVariables = Exact<{ [key: string]: never; }>;


export type RecoveryStatusQuery = { getMe: { _id: string, memberPhoneVerified: boolean | null, memberEmailVerified: boolean | null } };

export type DashboardNavCountsQueryVariables = Exact<{ [key: string]: never; }>;


export type DashboardNavCountsQuery = { chatUnread: number, getMe: { _id: string, memberProducts: number, memberBriefs: number, memberArticles: number, memberFollowers: number, memberFollowings: number } };

export const AgentCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<AgentCardFragment, unknown>;
export const CatalogAgentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CatalogAgent"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}},{"kind":"Field","name":{"kind":"Name","value":"productComments"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<CatalogAgentFragment, unknown>;
export const CreatorAgentRowFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CreatorAgentRow"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productComments"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<CreatorAgentRowFragment, unknown>;
export const AssistantAnswerFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AssistantAnswerFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssistantAnswer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"outOfScope"}},{"kind":"Field","name":{"kind":"Name","value":"needsDetails"}},{"kind":"Field","name":{"kind":"Name","value":"contactSupport"}},{"kind":"Field","name":{"kind":"Name","value":"loginRequired"}},{"kind":"Field","name":{"kind":"Name","value":"remainingToday"}},{"kind":"Field","name":{"kind":"Name","value":"brief"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}}]}},{"kind":"Field","name":{"kind":"Name","value":"picks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"product"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AssistantAnswerFieldsFragment, unknown>;
export const BriefCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BriefCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Brief"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]} as unknown as DocumentNode<BriefCardFragment, unknown>;
export const MyBriefRowFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MyBriefRow"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Brief"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}}]}}]} as unknown as DocumentNode<MyBriefRowFragment, unknown>;
export const ChatMessageFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"messageText"}},{"kind":"Field","name":{"kind":"Name","value":"clientMessageId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<ChatMessageFieldsFragment, unknown>;
export const ConversationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Conversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessagePreview"}},{"kind":"Field","name":{"kind":"Name","value":"lastSenderId"}},{"kind":"Field","name":{"kind":"Name","value":"meUnread"}},{"kind":"Field","name":{"kind":"Name","value":"canWrite"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"offerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}}]}}]}}]} as unknown as DocumentNode<ConversationFieldsFragment, unknown>;
export const CommentItemFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Comment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"commentContent"}},{"kind":"Field","name":{"kind":"Name","value":"commentGroup"}},{"kind":"Field","name":{"kind":"Name","value":"commentRefId"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<CommentItemFragment, unknown>;
export const ArticleCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ArticleCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<ArticleCardFragment, unknown>;
export const CommunityArticleFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommunityArticle"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ArticleCard"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ArticleCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<CommunityArticleFragment, unknown>;
export const CreatorCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CreatorCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberRank"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}}]}}]} as unknown as DocumentNode<CreatorCardFragment, unknown>;
export const CatalogCreatorFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CatalogCreator"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberRankPosition"}},{"kind":"Field","name":{"kind":"Name","value":"memberActiveProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}},{"kind":"Field","name":{"kind":"Name","value":"memberCategories"}},{"kind":"Field","name":{"kind":"Name","value":"memberTopProducts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}}]}},{"kind":"Field","name":{"kind":"Name","value":"meFollowed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"followerId"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"myFollowing"}}]}}]}}]} as unknown as DocumentNode<CatalogCreatorFragment, unknown>;
export const FollowMemberFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FollowMember"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}}]}}]} as unknown as DocumentNode<FollowMemberFragment, unknown>;
export const HomeAgentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"HomeAgent"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<HomeAgentFragment, unknown>;
export const NotificationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NotificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Notification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"notificationType"}},{"kind":"Field","name":{"kind":"Name","value":"notificationStatus"}},{"kind":"Field","name":{"kind":"Name","value":"notificationGroup"}},{"kind":"Field","name":{"kind":"Name","value":"notificationTitle"}},{"kind":"Field","name":{"kind":"Name","value":"notificationDesc"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"receiverId"}},{"kind":"Field","name":{"kind":"Name","value":"productId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"articleId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"authorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<NotificationFieldsFragment, unknown>;
export const OfferFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<OfferFieldsFragment, unknown>;
export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberStatus"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhone"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmail"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;
export const AccountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Account"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberAuthType"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhone"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhoneVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmail"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberBrowsePrivately"}}]}}]}}]} as unknown as DocumentNode<AccountQuery, AccountQueryVariables>;
export const UpdateAccountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAccount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}}]}}]}}]} as unknown as DocumentNode<UpdateAccountMutation, UpdateAccountMutationVariables>;
export const ChangePasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChangePassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChangePasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changePassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}}]}}]}}]} as unknown as DocumentNode<ChangePasswordMutation, ChangePasswordMutationVariables>;
export const RequestChannelChangeCodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestChannelChangeCode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChannelChangeRequest"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestChannelChangeCode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"channel"}},{"kind":"Field","name":{"kind":"Name","value":"maskedTarget"}},{"kind":"Field","name":{"kind":"Name","value":"resendAfterSec"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSec"}}]}}]}}]} as unknown as DocumentNode<RequestChannelChangeCodeMutation, RequestChannelChangeCodeMutationVariables>;
export const ChangeVerifiedChannelDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChangeVerifiedChannel"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChannelChangeCheck"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeVerifiedChannel"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberAuthType"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhone"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhoneVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmail"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmailVerified"}}]}}]}}]} as unknown as DocumentNode<ChangeVerifiedChannelMutation, ChangeVerifiedChannelMutationVariables>;
export const UploadAvatarDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UploadAvatar"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"file"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imageUploader"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"file"},"value":{"kind":"Variable","name":{"kind":"Name","value":"file"}}},{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"StringValue","value":"member","block":false}}]}]}}]} as unknown as DocumentNode<UploadAvatarMutation, UploadAvatarMutationVariables>;
export const UpdateBrowsePrivatelyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBrowsePrivately"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberBrowsePrivately"}}]}}]}}]} as unknown as DocumentNode<UpdateBrowsePrivatelyMutation, UpdateBrowsePrivatelyMutationVariables>;
export const AdminMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminMembers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MembersInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllMembersByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberStatus"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhone"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhoneVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmail"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberBriefs"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<AdminMembersQuery, AdminMembersQueryVariables>;
export const AdminUpdateMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminUpdateMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberUpdateByAdmin"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMemberByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberStatus"}}]}}]}}]} as unknown as DocumentNode<AdminUpdateMemberMutation, AdminUpdateMemberMutationVariables>;
export const AdminProductsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminProducts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AllProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllProductsByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<AdminProductsQuery, AdminProductsQueryVariables>;
export const AdminUpdateProductDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminUpdateProduct"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProductByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}}]}}]}}]} as unknown as DocumentNode<AdminUpdateProductMutation, AdminUpdateProductMutationVariables>;
export const AdminRemoveProductDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminRemoveProduct"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeProductByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<AdminRemoveProductMutation, AdminRemoveProductMutationVariables>;
export const AdminBriefsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminBriefs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AllBriefsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllBriefsByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<AdminBriefsQuery, AdminBriefsQueryVariables>;
export const AdminUpdateBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminUpdateBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBriefByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}}]}}]}}]} as unknown as DocumentNode<AdminUpdateBriefMutation, AdminUpdateBriefMutationVariables>;
export const AdminRemoveBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminRemoveBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeBriefByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<AdminRemoveBriefMutation, AdminRemoveBriefMutationVariables>;
export const AdminArticlesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminArticles"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AllBoardArticlesInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllBoardArticlesByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<AdminArticlesQuery, AdminArticlesQueryVariables>;
export const AdminUpdateArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminUpdateArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticleUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBoardArticleByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}}]}}]}}]} as unknown as DocumentNode<AdminUpdateArticleMutation, AdminUpdateArticleMutationVariables>;
export const AdminRemoveArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminRemoveArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeBoardArticleByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"articleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<AdminRemoveArticleMutation, AdminRemoveArticleMutationVariables>;
export const AdminConversationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminConversations"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ConversationsAdminInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getConversationsByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"lockedByAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"offerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<AdminConversationsQuery, AdminConversationsQueryVariables>;
export const AdminLockConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminLockConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"locked"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lockConversationByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"locked"},"value":{"kind":"Variable","name":{"kind":"Name","value":"locked"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"lockedByAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}}]}}]}}]} as unknown as DocumentNode<AdminLockConversationMutation, AdminLockConversationMutationVariables>;
export const AgentDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AgentDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"productComments"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}}]}}]}}]}}]} as unknown as DocumentNode<AgentDetailQuery, AgentDetailQueryVariables>;
export const AgentViewerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AgentViewer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}}]}}]}}]}}]} as unknown as DocumentNode<AgentViewerQuery, AgentViewerQueryVariables>;
export const LikeAgentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LikeAgent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"likeTargetProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}}]}}]}}]} as unknown as DocumentNode<LikeAgentMutation, LikeAgentMutationVariables>;
export const OwnerAgentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OwnerAgent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<OwnerAgentQuery, OwnerAgentQueryVariables>;
export const CreateAgentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAgent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}}]}}]}}]} as unknown as DocumentNode<CreateAgentMutation, CreateAgentMutationVariables>;
export const UpdateAgentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAgent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateAgentMutation, UpdateAgentMutationVariables>;
export const UploadAgentImagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UploadAgentImages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"files"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imagesUploader"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"files"},"value":{"kind":"Variable","name":{"kind":"Name","value":"files"}}},{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"StringValue","value":"product","block":false}}]}]}}]} as unknown as DocumentNode<UploadAgentImagesMutation, UploadAgentImagesMutationVariables>;
export const AgentsListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AgentsList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<AgentsListQuery, AgentsListQueryVariables>;
export const AgentsCatalogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AgentsCatalog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CatalogAgent"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CatalogAgent"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}},{"kind":"Field","name":{"kind":"Name","value":"productComments"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}}]}}]} as unknown as DocumentNode<AgentsCatalogQuery, AgentsCatalogQueryVariables>;
export const ProductFacetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ProductFacets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PIsearch"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProductFacets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pricing"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}}]}}]}}]} as unknown as DocumentNode<ProductFacetsQuery, ProductFacetsQueryVariables>;
export const CreatorAgentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorAgents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatorProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"list"},"name":{"kind":"Name","value":"getCreatorProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CreatorAgentRow"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}},{"kind":"Field","alias":{"kind":"Name","value":"active"},"name":{"kind":"Name","value":"getCreatorProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"search"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"productStatus"},"value":{"kind":"EnumValue","value":"ACTIVE"}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}},{"kind":"Field","alias":{"kind":"Name","value":"paused"},"name":{"kind":"Name","value":"getCreatorProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"search"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"productStatus"},"value":{"kind":"EnumValue","value":"PAUSED"}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CreatorAgentRow"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productComments"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<CreatorAgentsQuery, CreatorAgentsQueryVariables>;
export const UpdateAgentStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAgentStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProduct"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateAgentStatusMutation, UpdateAgentStatusMutationVariables>;
export const FavoriteAgentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FavoriteAgents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getFavorities"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<FavoriteAgentsQuery, FavoriteAgentsQueryVariables>;
export const VisitedAgentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"VisitedAgents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getVisited"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<VisitedAgentsQuery, VisitedAgentsQueryVariables>;
export const AiWritingEnabledDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AiWritingEnabled"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"aiWritingEnabled"}}]}}]} as unknown as DocumentNode<AiWritingEnabledQuery, AiWritingEnabledQueryVariables>;
export const DraftBriefWithAiDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DraftBriefWithAi"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AiBriefDraftInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"draftBriefWithAi"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"remainingToday"}},{"kind":"Field","name":{"kind":"Name","value":"draft"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}}]}}]}}]}}]} as unknown as DocumentNode<DraftBriefWithAiMutation, DraftBriefWithAiMutationVariables>;
export const DraftAgentWithAiDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DraftAgentWithAi"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AiAgentDraftInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"draftAgentWithAi"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"remainingToday"}},{"kind":"Field","name":{"kind":"Name","value":"draft"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}}]}}]}}]}}]} as unknown as DocumentNode<DraftAgentWithAiMutation, DraftAgentWithAiMutationVariables>;
export const AskAssistantDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AskAssistant"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AssistantInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"askAssistant"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AssistantAnswerFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AssistantAnswerFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssistantAnswer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"outOfScope"}},{"kind":"Field","name":{"kind":"Name","value":"needsDetails"}},{"kind":"Field","name":{"kind":"Name","value":"contactSupport"}},{"kind":"Field","name":{"kind":"Name","value":"loginRequired"}},{"kind":"Field","name":{"kind":"Name","value":"remainingToday"}},{"kind":"Field","name":{"kind":"Name","value":"brief"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}}]}},{"kind":"Field","name":{"kind":"Name","value":"picks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"product"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AskAssistantMutation, AskAssistantMutationVariables>;
export const AssistantVoiceEnabledDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AssistantVoiceEnabled"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"assistantVoiceEnabled"}}]}}]} as unknown as DocumentNode<AssistantVoiceEnabledQuery, AssistantVoiceEnabledQueryVariables>;
export const AskAssistantByVoiceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AskAssistantByVoice"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"audio"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AssistantVoiceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"askAssistantByVoice"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"audio"},"value":{"kind":"Variable","name":{"kind":"Name","value":"audio"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"transcript"}},{"kind":"Field","name":{"kind":"Name","value":"loginRequired"}},{"kind":"Field","name":{"kind":"Name","value":"remainingVoiceToday"}},{"kind":"Field","name":{"kind":"Name","value":"speechUrl"}},{"kind":"Field","name":{"kind":"Name","value":"answer"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AssistantAnswerFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AssistantAnswerFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssistantAnswer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"outOfScope"}},{"kind":"Field","name":{"kind":"Name","value":"needsDetails"}},{"kind":"Field","name":{"kind":"Name","value":"contactSupport"}},{"kind":"Field","name":{"kind":"Name","value":"loginRequired"}},{"kind":"Field","name":{"kind":"Name","value":"remainingToday"}},{"kind":"Field","name":{"kind":"Name","value":"brief"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}}]}},{"kind":"Field","name":{"kind":"Name","value":"picks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"product"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AskAssistantByVoiceMutation, AskAssistantByVoiceMutationVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LoginInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const SignupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Signup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"signup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}}]}}]}}]} as unknown as DocumentNode<SignupMutation, SignupMutationVariables>;
export const RequestSignupCodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestSignupCode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"VerificationCodeRequest"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestSignupCode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"channel"}},{"kind":"Field","name":{"kind":"Name","value":"maskedTarget"}},{"kind":"Field","name":{"kind":"Name","value":"resendAfterSec"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSec"}}]}}]}}]} as unknown as DocumentNode<RequestSignupCodeMutation, RequestSignupCodeMutationVariables>;
export const VerifySignupCodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifySignupCode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"VerificationCodeCheck"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verifySignupCode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSec"}}]}}]}}]} as unknown as DocumentNode<VerifySignupCodeMutation, VerifySignupCodeMutationVariables>;
export const RequestPasswordResetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestPasswordReset"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PasswordResetRequest"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestPasswordReset"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resendAfterSec"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSec"}}]}}]}}]} as unknown as DocumentNode<RequestPasswordResetMutation, RequestPasswordResetMutationVariables>;
export const VerifyPasswordResetCodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifyPasswordResetCode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PasswordResetCheck"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verifyPasswordResetCode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSec"}}]}}]}}]} as unknown as DocumentNode<VerifyPasswordResetCodeMutation, VerifyPasswordResetCodeMutationVariables>;
export const ResetPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ResetPasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resetPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}}]}}]}}]} as unknown as DocumentNode<ResetPasswordMutation, ResetPasswordMutationVariables>;
export const BriefsListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BriefsList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BriefCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BriefCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Brief"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]} as unknown as DocumentNode<BriefsListQuery, BriefsListQueryVariables>;
export const BriefDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BriefDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberBriefs"}}]}}]}}]}}]} as unknown as DocumentNode<BriefDetailQuery, BriefDetailQueryVariables>;
export const BriefViewerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BriefViewer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}},{"kind":"Field","name":{"kind":"Name","value":"meInvited"}},{"kind":"Field","name":{"kind":"Name","value":"meOffer"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<BriefViewerQuery, BriefViewerQueryVariables>;
export const BriefFacetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BriefFacets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BISearch"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBriefFacets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"budgetTypes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"statuses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}}]}}]}}]} as unknown as DocumentNode<BriefFacetsQuery, BriefFacetsQueryVariables>;
export const OpenBriefStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OpenBriefStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getOpenBriefStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"openNow"}},{"kind":"Field","name":{"kind":"Name","value":"budgetTotal"}}]}}]}}]} as unknown as DocumentNode<OpenBriefStatsQuery, OpenBriefStatsQueryVariables>;
export const MyBriefsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyBriefs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MyBriefsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"list"},"name":{"kind":"Name","value":"getMyBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MyBriefRow"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}},{"kind":"Field","alias":{"kind":"Name","value":"open"},"name":{"kind":"Name","value":"getMyBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"search"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"briefStatus"},"value":{"kind":"EnumValue","value":"OPEN"}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}},{"kind":"Field","alias":{"kind":"Name","value":"closed"},"name":{"kind":"Name","value":"getMyBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"search"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"briefStatus"},"value":{"kind":"EnumValue","value":"CLOSED"}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MyBriefRow"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Brief"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}}]}}]} as unknown as DocumentNode<MyBriefsQuery, MyBriefsQueryVariables>;
export const UpdateBriefStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBriefStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateBriefStatusMutation, UpdateBriefStatusMutationVariables>;
export const OwnerBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OwnerBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<OwnerBriefQuery, OwnerBriefQueryVariables>;
export const CreateBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}}]}}]} as unknown as DocumentNode<CreateBriefMutation, CreateBriefMutationVariables>;
export const UpdateBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateBriefMutation, UpdateBriefMutationVariables>;
export const SaveBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SaveBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"saveBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}}]}}]}}]} as unknown as DocumentNode<SaveBriefMutation, SaveBriefMutationVariables>;
export const UnsaveBriefDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UnsaveBrief"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unsaveBrief"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}}]}}]}}]} as unknown as DocumentNode<UnsaveBriefMutation, UnsaveBriefMutationVariables>;
export const SavedBriefsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SavedBriefs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getSavedBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BriefCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BriefCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Brief"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefContent"}},{"kind":"Field","name":{"kind":"Name","value":"briefCategory"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefDeadline"}},{"kind":"Field","name":{"kind":"Name","value":"briefViews"}},{"kind":"Field","name":{"kind":"Name","value":"briefComments"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"meSaved"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]} as unknown as DocumentNode<SavedBriefsQuery, SavedBriefsQueryVariables>;
export const MyConversationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyConversations"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMyConversations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ConversationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Conversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessagePreview"}},{"kind":"Field","name":{"kind":"Name","value":"lastSenderId"}},{"kind":"Field","name":{"kind":"Name","value":"meUnread"}},{"kind":"Field","name":{"kind":"Name","value":"canWrite"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"offerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}}]}}]}}]} as unknown as DocumentNode<MyConversationsQuery, MyConversationsQueryVariables>;
export const ConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Conversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ConversationFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Conversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessagePreview"}},{"kind":"Field","name":{"kind":"Name","value":"lastSenderId"}},{"kind":"Field","name":{"kind":"Name","value":"meUnread"}},{"kind":"Field","name":{"kind":"Name","value":"canWrite"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"offerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}}]}}]}}]} as unknown as DocumentNode<ConversationQuery, ConversationQueryVariables>;
export const OfferConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OfferConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getOfferConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"canWrite"}}]}}]}}]} as unknown as DocumentNode<OfferConversationQuery, OfferConversationQueryVariables>;
export const MessagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Messages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MessagesInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMessages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatMessageFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"hasMore"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"messageText"}},{"kind":"Field","name":{"kind":"Name","value":"clientMessageId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<MessagesQuery, MessagesQueryVariables>;
export const OpenConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"OpenConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"openConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ConversationFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Conversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessagePreview"}},{"kind":"Field","name":{"kind":"Name","value":"lastSenderId"}},{"kind":"Field","name":{"kind":"Name","value":"meUnread"}},{"kind":"Field","name":{"kind":"Name","value":"canWrite"}},{"kind":"Field","name":{"kind":"Name","value":"readOnlyReason"}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"offerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}}]}}]}}]} as unknown as DocumentNode<OpenConversationMutation, OpenConversationMutationVariables>;
export const SendMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SendMessageInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"messageText"}},{"kind":"Field","name":{"kind":"Name","value":"clientMessageId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<SendMessageMutation, SendMessageMutationVariables>;
export const MarkConversationReadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MarkConversationRead"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"markConversationRead"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"meUnread"}}]}}]}}]} as unknown as DocumentNode<MarkConversationReadMutation, MarkConversationReadMutationVariables>;
export const CommentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Comments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CommentsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getComments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentItem"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Comment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"commentContent"}},{"kind":"Field","name":{"kind":"Name","value":"commentGroup"}},{"kind":"Field","name":{"kind":"Name","value":"commentRefId"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<CommentsQuery, CommentsQueryVariables>;
export const CreateCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CommentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentItem"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Comment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"commentContent"}},{"kind":"Field","name":{"kind":"Name","value":"commentGroup"}},{"kind":"Field","name":{"kind":"Name","value":"commentRefId"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<CreateCommentMutation, CreateCommentMutationVariables>;
export const RemoveCommentByAdminDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveCommentByAdmin"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"commentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeCommentByAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"commentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"commentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<RemoveCommentByAdminMutation, RemoveCommentByAdminMutationVariables>;
export const DeleteCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CommentUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"commentStatus"}}]}}]}}]} as unknown as DocumentNode<DeleteCommentMutation, DeleteCommentMutationVariables>;
export const ArticlesListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ArticlesList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticlesInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoardArticles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ArticleCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ArticleCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<ArticlesListQuery, ArticlesListQueryVariables>;
export const CommunityArticlesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CommunityArticles"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticlesInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoardArticles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommunityArticle"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ArticleCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommunityArticle"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ArticleCard"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}}]}}]} as unknown as DocumentNode<CommunityArticlesQuery, CommunityArticlesQueryVariables>;
export const ArticleFacetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ArticleFacets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BAISearch"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getArticleFacets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"all"}}]}}]}}]} as unknown as DocumentNode<ArticleFacetsQuery, ArticleFacetsQueryVariables>;
export const CommunityStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CommunityStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCommunityStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"articles"}},{"kind":"Field","name":{"kind":"Name","value":"writers"}},{"kind":"Field","name":{"kind":"Name","value":"topWriters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"articles"}},{"kind":"Field","name":{"kind":"Name","value":"likes"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}}]}}]}}]}}]}}]} as unknown as DocumentNode<CommunityStatsQuery, CommunityStatsQueryVariables>;
export const ArticleDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ArticleDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"articleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ArticleCard"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ArticleCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"articleComments"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<ArticleDetailQuery, ArticleDetailQueryVariables>;
export const ArticleViewerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ArticleViewer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"articleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleViews"}},{"kind":"Field","name":{"kind":"Name","value":"meLiked"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"likeRefId"}},{"kind":"Field","name":{"kind":"Name","value":"myFavorite"}}]}}]}}]}}]} as unknown as DocumentNode<ArticleViewerQuery, ArticleViewerQueryVariables>;
export const LikeArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LikeArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"likeTargetBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"articleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleLikes"}}]}}]}}]} as unknown as DocumentNode<LikeArticleMutation, LikeArticleMutationVariables>;
export const OwnerArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OwnerArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"articleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"articleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<OwnerArticleQuery, OwnerArticleQueryVariables>;
export const CreateArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticleInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}}]}}]}}]} as unknown as DocumentNode<CreateArticleMutation, CreateArticleMutationVariables>;
export const UpdateArticleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateArticle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BoardArticleUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBoardArticle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"articleStatus"}},{"kind":"Field","name":{"kind":"Name","value":"articleCategory"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleContent"}},{"kind":"Field","name":{"kind":"Name","value":"articleImage"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateArticleMutation, UpdateArticleMutationVariables>;
export const UploadArticleImageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UploadArticleImage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"file"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imageUploader"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"file"},"value":{"kind":"Variable","name":{"kind":"Name","value":"file"}}},{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"StringValue","value":"article","block":false}}]}]}}]} as unknown as DocumentNode<UploadArticleImageMutation, UploadArticleImageMutationVariables>;
export const CreatorsListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorsList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatorsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreators"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CreatorCard"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CreatorCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberRank"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}}]}}]} as unknown as DocumentNode<CreatorsListQuery, CreatorsListQueryVariables>;
export const CreatorsCatalogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorsCatalog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatorsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreators"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CatalogCreator"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CatalogCreator"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberRankPosition"}},{"kind":"Field","name":{"kind":"Name","value":"memberActiveProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}},{"kind":"Field","name":{"kind":"Name","value":"memberCategories"}},{"kind":"Field","name":{"kind":"Name","value":"memberTopProducts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}}]}},{"kind":"Field","name":{"kind":"Name","value":"meFollowed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"followerId"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"myFollowing"}}]}}]}}]} as unknown as DocumentNode<CreatorsCatalogQuery, CreatorsCatalogQueryVariables>;
export const CreatorFacetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorFacets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CRISearch"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreatorFacets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"all"}},{"kind":"Field","name":{"kind":"Name","value":"withoutAgents"}},{"kind":"Field","name":{"kind":"Name","value":"following"}}]}}]}}]} as unknown as DocumentNode<CreatorFacetsQuery, CreatorFacetsQueryVariables>;
export const CreatorsHeroStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorsHeroStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreatorStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"creators"}},{"kind":"Field","name":{"kind":"Name","value":"agents"}},{"kind":"Field","name":{"kind":"Name","value":"faces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberCategories"}}]}}]}}]}}]} as unknown as DocumentNode<CreatorsHeroStatsQuery, CreatorsHeroStatsQueryVariables>;
export const MemberProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MemberProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"memberId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberStatus"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberRank"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberBriefs"}},{"kind":"Field","name":{"kind":"Name","value":"memberArticles"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowings"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}},{"kind":"Field","name":{"kind":"Name","value":"memberViews"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<MemberProfileQuery, MemberProfileQueryVariables>;
export const MemberViewerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MemberViewer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"memberId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}},{"kind":"Field","name":{"kind":"Name","value":"meFollowed"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"followerId"}},{"kind":"Field","name":{"kind":"Name","value":"myFollowing"}}]}}]}}]}}]} as unknown as DocumentNode<MemberViewerQuery, MemberViewerQueryVariables>;
export const CreatorStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CreatorStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberDesc"}},{"kind":"Field","name":{"kind":"Name","value":"memberTelegram"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberArticles"}},{"kind":"Field","name":{"kind":"Name","value":"memberViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberLikes"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowings"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<CreatorStatsQuery, CreatorStatsQueryVariables>;
export const ProfileVisitorsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ProfileVisitors"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProfileVisitors"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"visitedAt"}},{"kind":"Field","name":{"kind":"Name","value":"visitor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}},{"kind":"Field","name":{"kind":"Name","value":"privateCount"}}]}}]}}]} as unknown as DocumentNode<ProfileVisitorsQuery, ProfileVisitorsQueryVariables>;
export const SubscribeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Subscribe"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subscribe"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"followerId"}}]}}]}}]} as unknown as DocumentNode<SubscribeMutation, SubscribeMutationVariables>;
export const UnsubscribeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Unsubscribe"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unsubscribe"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"followerId"}}]}}]}}]} as unknown as DocumentNode<UnsubscribeMutation, UnsubscribeMutationVariables>;
export const MyFollowingIdsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyFollowingIds"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FollowInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMemberFollowings"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<MyFollowingIdsQuery, MyFollowingIdsQueryVariables>;
export const FollowersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Followers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FollowInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMemberFollowers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"followerId"}},{"kind":"Field","name":{"kind":"Name","value":"followerData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FollowMember"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FollowMember"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}}]}}]} as unknown as DocumentNode<FollowersQuery, FollowersQueryVariables>;
export const FollowingsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Followings"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FollowInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMemberFollowings"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"followingId"}},{"kind":"Field","name":{"kind":"Name","value":"followingData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FollowMember"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FollowMember"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberType"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}}]}}]} as unknown as DocumentNode<FollowingsQuery, FollowingsQueryVariables>;
export const HomeAgentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"HomeAgents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"HomeAgent"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AgentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"productDesc"}},{"kind":"Field","name":{"kind":"Name","value":"productTags"}},{"kind":"Field","name":{"kind":"Name","value":"productImages"}},{"kind":"Field","name":{"kind":"Name","value":"productDemoUrl"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"HomeAgent"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AgentCard"}}]}}]} as unknown as DocumentNode<HomeAgentsQuery, HomeAgentsQueryVariables>;
export const NotificationUnreadCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"NotificationUnreadCount"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getNotificationUnreadCount"}}]}}]} as unknown as DocumentNode<NotificationUnreadCountQuery, NotificationUnreadCountQueryVariables>;
export const MyNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NotificationsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMyNotifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NotificationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NotificationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Notification"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"notificationType"}},{"kind":"Field","name":{"kind":"Name","value":"notificationStatus"}},{"kind":"Field","name":{"kind":"Name","value":"notificationGroup"}},{"kind":"Field","name":{"kind":"Name","value":"notificationTitle"}},{"kind":"Field","name":{"kind":"Name","value":"notificationDesc"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"receiverId"}},{"kind":"Field","name":{"kind":"Name","value":"productId"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"articleId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"authorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}}]} as unknown as DocumentNode<MyNotificationsQuery, MyNotificationsQueryVariables>;
export const MarkNotificationReadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MarkNotificationRead"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"notificationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"markNotificationRead"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"notificationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"notificationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"notificationStatus"}}]}}]}}]} as unknown as DocumentNode<MarkNotificationReadMutation, MarkNotificationReadMutationVariables>;
export const MarkAllNotificationsReadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MarkAllNotificationsRead"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"markAllNotificationsRead"}}]}}]} as unknown as DocumentNode<MarkAllNotificationsReadMutation, MarkAllNotificationsReadMutationVariables>;
export const CreateOfferDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateOffer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OfferInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createOffer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<CreateOfferMutation, CreateOfferMutationVariables>;
export const UpdateOfferDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateOffer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OfferUpdate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateOffer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<UpdateOfferMutation, UpdateOfferMutationVariables>;
export const WithdrawOfferDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"WithdrawOffer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"withdrawOffer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<WithdrawOfferMutation, WithdrawOfferMutationVariables>;
export const AcceptOfferDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AcceptOffer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"acceptOffer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<AcceptOfferMutation, AcceptOfferMutationVariables>;
export const DeclineOfferDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeclineOffer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"declineOffer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offerId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<DeclineOfferMutation, DeclineOfferMutationVariables>;
export const BriefOffersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BriefOffers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BriefOffersInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBriefOffers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}},{"kind":"Field","name":{"kind":"Name","value":"invited"}},{"kind":"Field","name":{"kind":"Name","value":"creatorData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}},{"kind":"Field","name":{"kind":"Name","value":"memberFullName"}},{"kind":"Field","name":{"kind":"Name","value":"memberImage"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<BriefOffersQuery, BriefOffersQueryVariables>;
export const MyOffersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyOffers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MyOffersInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMyOffers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OfferFields"}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"memberData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OfferFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Offer"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}},{"kind":"Field","name":{"kind":"Name","value":"offerStatus"}},{"kind":"Field","name":{"kind":"Name","value":"offerCloseReason"}},{"kind":"Field","name":{"kind":"Name","value":"offerPrice"}},{"kind":"Field","name":{"kind":"Name","value":"offerCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"offerDeliveryDays"}},{"kind":"Field","name":{"kind":"Name","value":"offerMessage"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"closedAt"}},{"kind":"Field","name":{"kind":"Name","value":"productData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]} as unknown as DocumentNode<MyOffersQuery, MyOffersQueryVariables>;
export const MyInvitesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyInvites"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"OrdinaryInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMyInvites"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"briefData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefBudget"}},{"kind":"Field","name":{"kind":"Name","value":"briefCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}}]}},{"kind":"Field","name":{"kind":"Name","value":"userData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNick"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<MyInvitesQuery, MyInvitesQueryVariables>;
export const OfferBriefsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OfferBriefs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MyBriefsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMyBriefs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefTitle"}},{"kind":"Field","name":{"kind":"Name","value":"briefStatus"}},{"kind":"Field","name":{"kind":"Name","value":"briefOffers"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<OfferBriefsQuery, OfferBriefsQueryVariables>;
export const InviteCreatorDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InviteCreator"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"creatorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"inviteCreator"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"briefId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"briefId"}}},{"kind":"Argument","name":{"kind":"Name","value":"creatorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"creatorId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"briefId"}},{"kind":"Field","name":{"kind":"Name","value":"creatorId"}}]}}]}}]} as unknown as DocumentNode<InviteCreatorMutation, InviteCreatorMutationVariables>;
export const OfferAgentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OfferAgents"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreatorProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"1"}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"50"}},{"kind":"ObjectField","name":{"kind":"Name","value":"search"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"productStatus"},"value":{"kind":"EnumValue","value":"ACTIVE"}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}}]}}]}}]}}]} as unknown as DocumentNode<OfferAgentsQuery, OfferAgentsQueryVariables>;
export const DevApiProductsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DevApiProducts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProductsInquiry"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProducts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"list"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"productTitle"}},{"kind":"Field","name":{"kind":"Name","value":"productCategory"}},{"kind":"Field","name":{"kind":"Name","value":"productPricing"}},{"kind":"Field","name":{"kind":"Name","value":"productPrice"}},{"kind":"Field","name":{"kind":"Name","value":"productLikes"}},{"kind":"Field","name":{"kind":"Name","value":"productViews"}}]}},{"kind":"Field","name":{"kind":"Name","value":"metaCounter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]}}]} as unknown as DocumentNode<DevApiProductsQuery, DevApiProductsQueryVariables>;
export const RecoveryStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RecoveryStatus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberPhoneVerified"}},{"kind":"Field","name":{"kind":"Name","value":"memberEmailVerified"}}]}}]}}]} as unknown as DocumentNode<RecoveryStatusQuery, RecoveryStatusQueryVariables>;
export const DashboardNavCountsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DashboardNavCounts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"memberProducts"}},{"kind":"Field","name":{"kind":"Name","value":"memberBriefs"}},{"kind":"Field","name":{"kind":"Name","value":"memberArticles"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowers"}},{"kind":"Field","name":{"kind":"Name","value":"memberFollowings"}}]}},{"kind":"Field","alias":{"kind":"Name","value":"chatUnread"},"name":{"kind":"Name","value":"getChatUnreadCount"}}]}}]} as unknown as DocumentNode<DashboardNavCountsQuery, DashboardNavCountsQueryVariables>;