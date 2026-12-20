/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n\tquery Me {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberEmail\n\t\t\tmemberTelegram\n\t\t}\n\t}\n": typeof types.MeDocument,
    "\n\tquery Account {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberAuthType\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n": typeof types.AccountDocument,
    "\n\tmutation UpdateAccount($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t}\n\t}\n": typeof types.UpdateAccountDocument,
    "\n\tmutation ChangePassword($input: ChangePasswordInput!) {\n\t\tchangePassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n": typeof types.ChangePasswordDocument,
    "\n\tmutation RequestChannelChangeCode($input: ChannelChangeRequest!) {\n\t\trequestChannelChangeCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": typeof types.RequestChannelChangeCodeDocument,
    "\n\tmutation ChangeVerifiedChannel($input: ChannelChangeCheck!) {\n\t\tchangeVerifiedChannel(input: $input) {\n\t\t\t_id\n\t\t\tmemberAuthType\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n": typeof types.ChangeVerifiedChannelDocument,
    "\n\tmutation UploadAvatar($file: Upload!) {\n\t\timageUploader(file: $file, target: \"member\")\n\t}\n": typeof types.UploadAvatarDocument,
    "\n\tmutation UpdateBrowsePrivately($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n": typeof types.UpdateBrowsePrivatelyDocument,
    "\n\tquery AdminMembers($input: MembersInquiry!) {\n\t\tgetAllMembersByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tmemberType\n\t\t\t\tmemberStatus\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberPhone\n\t\t\t\tmemberPhoneVerified\n\t\t\t\tmemberEmail\n\t\t\t\tmemberEmailVerified\n\t\t\t\tmemberProducts\n\t\t\t\tmemberBriefs\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AdminMembersDocument,
    "\n\tmutation AdminUpdateMember($input: MemberUpdateByAdmin!) {\n\t\tupdateMemberByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tmemberStatus\n\t\t}\n\t}\n": typeof types.AdminUpdateMemberDocument,
    "\n\tquery AdminProducts($input: AllProductsInquiry!) {\n\t\tgetAllProductsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductStatus\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t\tupdatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AdminProductsDocument,
    "\n\tmutation AdminUpdateProduct($input: ProductUpdate!) {\n\t\tupdateProductByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t}\n\t}\n": typeof types.AdminUpdateProductDocument,
    "\n\tmutation AdminRemoveProduct($productId: String!) {\n\t\tremoveProductByAdmin(productId: $productId) {\n\t\t\t_id\n\t\t}\n\t}\n": typeof types.AdminRemoveProductDocument,
    "\n\tquery AdminBriefs($input: AllBriefsInquiry!) {\n\t\tgetAllBriefsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefCategory\n\t\t\t\tbriefBudget\n\t\t\t\tbriefCurrency\n\t\t\t\tbriefDeadline\n\t\t\t\tbriefViews\n\t\t\t\tbriefComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AdminBriefsDocument,
    "\n\tmutation AdminUpdateBrief($input: BriefUpdate!) {\n\t\tupdateBriefByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t}\n\t}\n": typeof types.AdminUpdateBriefDocument,
    "\n\tmutation AdminRemoveBrief($briefId: String!) {\n\t\tremoveBriefByAdmin(briefId: $briefId) {\n\t\t\t_id\n\t\t}\n\t}\n": typeof types.AdminRemoveBriefDocument,
    "\n\tquery AdminArticles($input: AllBoardArticlesInquiry!) {\n\t\tgetAllBoardArticlesByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tarticleTitle\n\t\t\t\tarticleStatus\n\t\t\t\tarticleCategory\n\t\t\t\tarticleLikes\n\t\t\t\tarticleComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AdminArticlesDocument,
    "\n\tmutation AdminUpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticleByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t}\n\t}\n": typeof types.AdminUpdateArticleDocument,
    "\n\tmutation AdminRemoveArticle($articleId: String!) {\n\t\tremoveBoardArticleByAdmin(articleId: $articleId) {\n\t\t\t_id\n\t\t}\n\t}\n": typeof types.AdminRemoveArticleDocument,
    "\n\tquery AdminConversations($input: ConversationsAdminInquiry!) {\n\t\tgetConversationsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tlastMessageAt\n\t\t\t\tlockedByAdmin\n\t\t\t\treadOnlyReason\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t}\n\t\t\t\tofferData {\n\t\t\t\t\t_id\n\t\t\t\t\tofferStatus\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AdminConversationsDocument,
    "\n\tmutation AdminLockConversation($conversationId: String!, $locked: Boolean!) {\n\t\tlockConversationByAdmin(conversationId: $conversationId, locked: $locked) {\n\t\t\t_id\n\t\t\tlockedByAdmin\n\t\t\treadOnlyReason\n\t\t}\n\t}\n": typeof types.AdminLockConversationDocument,
    "\n\tquery AgentDetail($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductDesc\n\t\t\tproductStatus\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tproductComments\n\t\t\tupdatedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberProducts\n\t\t\t\tmemberFollowers\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AgentDetailDocument,
    "\n\tquery AgentViewer($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AgentViewerDocument,
    "\n\tmutation LikeAgent($productId: String!) {\n\t\tlikeTargetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductLikes\n\t\t}\n\t}\n": typeof types.LikeAgentDocument,
    "\n\tquery OwnerAgent($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.OwnerAgentDocument,
    "\n\tmutation CreateAgent($input: ProductInput!) {\n\t\tcreateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductStatus\n\t\t}\n\t}\n": typeof types.CreateAgentDocument,
    "\n\tmutation UpdateAgent($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.UpdateAgentDocument,
    "\n\tmutation UploadAgentImages($files: [Upload!]!) {\n\t\timagesUploader(files: $files, target: \"product\")\n\t}\n": typeof types.UploadAgentImagesDocument,
    "\n\tfragment AgentCard on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductDesc\n\t\tproductTags\n\t\tproductImages\n\t\tproductDemoUrl\n\t\tproductLikes\n\t\tproductViews\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberImage\n\t\t}\n\t}\n": typeof types.AgentCardFragmentDoc,
    "\n\tquery AgentsList($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AgentsListDocument,
    "\n\tfragment CatalogAgent on Product {\n\t\t...AgentCard\n\t\tproductComments\n\t\tupdatedAt\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n": typeof types.CatalogAgentFragmentDoc,
    "\n\tquery AgentsCatalog($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AgentsCatalogDocument,
    "\n\tquery ProductFacets($input: PIsearch!) {\n\t\tgetProductFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tpricing {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n": typeof types.ProductFacetsDocument,
    "\n\tfragment CreatorAgentRow on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductStatus\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductViews\n\t\tproductLikes\n\t\tproductComments\n\t\tupdatedAt\n\t}\n": typeof types.CreatorAgentRowFragmentDoc,
    "\n\tquery CreatorAgents($input: CreatorProductsInquiry!) {\n\t\tlist: getCreatorProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorAgentRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tactive: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: ACTIVE } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tpaused: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: PAUSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CreatorAgentsDocument,
    "\n\tmutation UpdateAgentStatus($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.UpdateAgentStatusDocument,
    "\n\tquery FavoriteAgents($input: OrdinaryInquiry!) {\n\t\tgetFavorities(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.FavoriteAgentsDocument,
    "\n\tquery VisitedAgents($input: OrdinaryInquiry!) {\n\t\tgetVisited(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.VisitedAgentsDocument,
    "\n\tquery AiWritingEnabled {\n\t\taiWritingEnabled\n\t}\n": typeof types.AiWritingEnabledDocument,
    "\n\tmutation DraftBriefWithAi($input: AiBriefDraftInput!) {\n\t\tdraftBriefWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tbriefTitle\n\t\t\t\tbriefCategory\n\t\t\t\tbriefContent\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DraftBriefWithAiDocument,
    "\n\tmutation DraftAgentWithAi($input: AiAgentDraftInput!) {\n\t\tdraftAgentWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductDesc\n\t\t\t\tproductTags\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DraftAgentWithAiDocument,
    "\n\tfragment AssistantAnswerFields on AssistantAnswer {\n\t\tstatus\n\t\tanswer\n\t\toutOfScope\n\t\tneedsDetails\n\t\tcontactSupport\n\t\tloginRequired\n\t\tremainingToday\n\t\tbrief {\n\t\t\ttitle\n\t\t\tcontent\n\t\t}\n\t\tpicks {\n\t\t\treason\n\t\t\tproduct {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductCategory\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AssistantAnswerFieldsFragmentDoc,
    "\n\tmutation AskAssistant($input: AssistantInput!) {\n\t\taskAssistant(input: $input) {\n\t\t\t...AssistantAnswerFields\n\t\t}\n\t}\n": typeof types.AskAssistantDocument,
    "\n\tquery AssistantVoiceEnabled {\n\t\tassistantVoiceEnabled\n\t}\n": typeof types.AssistantVoiceEnabledDocument,
    "\n\tmutation AskAssistantByVoice($audio: Upload!, $input: AssistantVoiceInput!) {\n\t\taskAssistantByVoice(audio: $audio, input: $input) {\n\t\t\tstatus\n\t\t\ttranscript\n\t\t\tloginRequired\n\t\t\tremainingVoiceToday\n\t\t\tspeechUrl\n\t\t\tanswer {\n\t\t\t\t...AssistantAnswerFields\n\t\t\t}\n\t\t}\n\t}\n": typeof types.AskAssistantByVoiceDocument,
    "\n\tmutation Login($input: LoginInput!) {\n\t\tlogin(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n": typeof types.LoginDocument,
    "\n\tmutation Signup($input: MemberInput!) {\n\t\tsignup(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n": typeof types.SignupDocument,
    "\n\tmutation RequestSignupCode($input: VerificationCodeRequest!) {\n\t\trequestSignupCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": typeof types.RequestSignupCodeDocument,
    "\n\tmutation VerifySignupCode($input: VerificationCodeCheck!) {\n\t\tverifySignupCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n": typeof types.VerifySignupCodeDocument,
    "\n\tmutation RequestPasswordReset($input: PasswordResetRequest!) {\n\t\trequestPasswordReset(input: $input) {\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": typeof types.RequestPasswordResetDocument,
    "\n\tmutation VerifyPasswordResetCode($input: PasswordResetCheck!) {\n\t\tverifyPasswordResetCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n": typeof types.VerifyPasswordResetCodeDocument,
    "\n\tmutation ResetPassword($input: ResetPasswordInput!) {\n\t\tresetPassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n": typeof types.ResetPasswordDocument,
    "\n\tfragment BriefCard on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefContent\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tbriefOffers\n\t\tcreatedAt\n\t\tclosedAt\n\t\tmeSaved\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t}\n\t}\n": typeof types.BriefCardFragmentDoc,
    "\n\tquery BriefsList($input: BriefsInquiry!) {\n\t\tgetBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.BriefsListDocument,
    "\n\tquery BriefDetail($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefContent\n\t\t\tbriefCategory\n\t\t\tbriefStatus\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tbriefViews\n\t\t\tbriefComments\n\t\t\tbriefOffers\n\t\t\tcreatedAt\n\t\t\tupdatedAt\n\t\t\tclosedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberBriefs\n\t\t\t}\n\t\t}\n\t}\n": typeof types.BriefDetailDocument,
    "\n\tquery BriefViewer($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefViews\n\t\t\tmeSaved\n\t\t\tmeInvited\n\t\t\tmeOffer {\n\t\t\t\t...OfferFields\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n": typeof types.BriefViewerDocument,
    "\n\tquery BriefFacets($input: BISearch!) {\n\t\tgetBriefFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tbudgetTypes {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tstatuses {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n": typeof types.BriefFacetsDocument,
    "\n\tquery OpenBriefStats {\n\t\tgetOpenBriefStats {\n\t\t\topenNow\n\t\t\tbudgetTotal\n\t\t}\n\t}\n": typeof types.OpenBriefStatsDocument,
    "\n\tfragment MyBriefRow on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tcreatedAt\n\t\tupdatedAt\n\t\tclosedAt\n\t}\n": typeof types.MyBriefRowFragmentDoc,
    "\n\tquery MyBriefs($input: MyBriefsInquiry!) {\n\t\tlist: getMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...MyBriefRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\topen: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: OPEN } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tclosed: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: CLOSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyBriefsDocument,
    "\n\tmutation UpdateBriefStatus($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t\tclosedAt\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.UpdateBriefStatusDocument,
    "\n\tquery OwnerBrief($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.OwnerBriefDocument,
    "\n\tmutation CreateBrief($input: BriefInput!) {\n\t\tcreateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t}\n": typeof types.CreateBriefDocument,
    "\n\tmutation UpdateBrief($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.UpdateBriefDocument,
    "\n\tmutation SaveBrief($briefId: String!) {\n\t\tsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n": typeof types.SaveBriefDocument,
    "\n\tmutation UnsaveBrief($briefId: String!) {\n\t\tunsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n": typeof types.UnsaveBriefDocument,
    "\n\tquery SavedBriefs($input: OrdinaryInquiry!) {\n\t\tgetSavedBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.SavedBriefsDocument,
    "\n\tfragment ChatMessageFields on ChatMessage {\n\t\t_id\n\t\tconversationId\n\t\tsenderId\n\t\tmessageText\n\t\tclientMessageId\n\t\tcreatedAt\n\t}\n": typeof types.ChatMessageFieldsFragmentDoc,
    "\n\tfragment ConversationFields on Conversation {\n\t\t_id\n\t\tofferId\n\t\tbriefId\n\t\tuserId\n\t\tcreatorId\n\t\tlastMessageAt\n\t\tlastMessagePreview\n\t\tlastSenderId\n\t\tmeUnread\n\t\tcanWrite\n\t\treadOnlyReason\n\t\tuserData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tcreatorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tbriefData {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t\tofferData {\n\t\t\t_id\n\t\t\tofferStatus\n\t\t\tofferPrice\n\t\t\tofferCurrency\n\t\t\tofferDeliveryDays\n\t\t}\n\t}\n": typeof types.ConversationFieldsFragmentDoc,
    "\n\tquery MyConversations($input: OrdinaryInquiry!) {\n\t\tgetMyConversations(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ConversationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyConversationsDocument,
    "\n\tquery Conversation($conversationId: String!) {\n\t\tgetConversation(conversationId: $conversationId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n": typeof types.ConversationDocument,
    "\n\tquery OfferConversation($offerId: String!) {\n\t\tgetOfferConversation(offerId: $offerId) {\n\t\t\t_id\n\t\t\tcanWrite\n\t\t}\n\t}\n": typeof types.OfferConversationDocument,
    "\n\tquery Messages($input: MessagesInquiry!) {\n\t\tgetMessages(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ChatMessageFields\n\t\t\t}\n\t\t\thasMore\n\t\t}\n\t}\n": typeof types.MessagesDocument,
    "\n\tmutation OpenConversation($offerId: String!) {\n\t\topenConversation(offerId: $offerId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n": typeof types.OpenConversationDocument,
    "\n\tmutation SendMessage($input: SendMessageInput!) {\n\t\tsendMessage(input: $input) {\n\t\t\t...ChatMessageFields\n\t\t}\n\t}\n": typeof types.SendMessageDocument,
    "\n\tmutation MarkConversationRead($conversationId: String!) {\n\t\tmarkConversationRead(conversationId: $conversationId) {\n\t\t\t_id\n\t\t\tmeUnread\n\t\t}\n\t}\n": typeof types.MarkConversationReadDocument,
    "\n\tfragment CommentItem on Comment {\n\t\t_id\n\t\tcommentContent\n\t\tcommentGroup\n\t\tcommentRefId\n\t\tmemberId\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": typeof types.CommentItemFragmentDoc,
    "\n\tquery Comments($input: CommentsInquiry!) {\n\t\tgetComments(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommentItem\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CommentsDocument,
    "\n\tmutation CreateComment($input: CommentInput!) {\n\t\tcreateComment(input: $input) {\n\t\t\t...CommentItem\n\t\t}\n\t}\n": typeof types.CreateCommentDocument,
    "\n\tmutation RemoveCommentByAdmin($commentId: String!) {\n\t\tremoveCommentByAdmin(commentId: $commentId) {\n\t\t\t_id\n\t\t}\n\t}\n": typeof types.RemoveCommentByAdminDocument,
    "\n\tmutation DeleteComment($input: CommentUpdate!) {\n\t\tupdateComment(input: $input) {\n\t\t\t_id\n\t\t\tcommentStatus\n\t\t}\n\t}\n": typeof types.DeleteCommentDocument,
    "\n\tfragment ArticleCard on BoardArticle {\n\t\t_id\n\t\tarticleCategory\n\t\tarticleStatus\n\t\tarticleTitle\n\t\tarticleContent\n\t\tarticleImage\n\t\tarticleLikes\n\t\tarticleViews\n\t\tarticleComments\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": typeof types.ArticleCardFragmentDoc,
    "\n\tquery ArticlesList($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ArticleCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.ArticlesListDocument,
    "\n\tfragment CommunityArticle on BoardArticle {\n\t\t...ArticleCard\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n": typeof types.CommunityArticleFragmentDoc,
    "\n\tquery CommunityArticles($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommunityArticle\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CommunityArticlesDocument,
    "\n\tquery ArticleFacets($input: BAISearch!) {\n\t\tgetArticleFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t}\n\t}\n": typeof types.ArticleFacetsDocument,
    "\n\tquery CommunityStats {\n\t\tgetCommunityStats {\n\t\t\tarticles\n\t\t\twriters\n\t\t\ttopWriters {\n\t\t\t\tarticles\n\t\t\t\tlikes\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberType\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CommunityStatsDocument,
    "\n\tquery ArticleDetail($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t...ArticleCard\n\t\t\tmemberId\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.ArticleDetailDocument,
    "\n\tquery ArticleViewer($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t}\n\t}\n": typeof types.ArticleViewerDocument,
    "\n\tmutation LikeArticle($articleId: String!) {\n\t\tlikeTargetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleLikes\n\t\t}\n\t}\n": typeof types.LikeArticleDocument,
    "\n\tquery OwnerArticle($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.OwnerArticleDocument,
    "\n\tmutation CreateArticle($input: BoardArticleInput!) {\n\t\tcreateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleTitle\n\t\t}\n\t}\n": typeof types.CreateArticleDocument,
    "\n\tmutation UpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n": typeof types.UpdateArticleDocument,
    "\n\tmutation UploadArticleImage($file: Upload!) {\n\t\timageUploader(file: $file, target: \"article\")\n\t}\n": typeof types.UploadArticleImageDocument,
    "\n\tfragment CreatorCard on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRank\n\t\tmemberProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t}\n": typeof types.CreatorCardFragmentDoc,
    "\n\tquery CreatorsList($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CreatorsListDocument,
    "\n\tfragment CatalogCreator on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRankPosition\n\t\tmemberActiveProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t\tmemberCategories\n\t\tmemberTopProducts {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t}\n\t\tmeFollowed {\n\t\t\tfollowerId\n\t\t\tfollowingId\n\t\t\tmyFollowing\n\t\t}\n\t}\n": typeof types.CatalogCreatorFragmentDoc,
    "\n\tquery CreatorsCatalog($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogCreator\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CreatorsCatalogDocument,
    "\n\tquery CreatorFacets($input: CRISearch!) {\n\t\tgetCreatorFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t\twithoutAgents\n\t\t\tfollowing\n\t\t}\n\t}\n": typeof types.CreatorFacetsDocument,
    "\n\tquery CreatorsHeroStats {\n\t\tgetCreatorStats {\n\t\t\tcreators\n\t\t\tagents\n\t\t\tfaces {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberCategories\n\t\t\t}\n\t\t}\n\t}\n": typeof types.CreatorsHeroStatsDocument,
    "\n\tquery MemberProfile($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberRank\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tmemberLikes\n\t\t\tmemberViews\n\t\t\tcreatedAt\n\t\t}\n\t}\n": typeof types.MemberProfileDocument,
    "\n\tquery MemberViewer($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberViews\n\t\t\tmemberTelegram\n\t\t\tmeFollowed {\n\t\t\t\tfollowingId\n\t\t\t\tfollowerId\n\t\t\t\tmyFollowing\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MemberViewerDocument,
    "\n\tquery CreatorStats {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberTelegram\n\t\t\tmemberProducts\n\t\t\tmemberArticles\n\t\t\tmemberViews\n\t\t\tmemberLikes\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tcreatedAt\n\t\t}\n\t}\n": typeof types.CreatorStatsDocument,
    "\n\tquery ProfileVisitors($input: OrdinaryInquiry!) {\n\t\tgetProfileVisitors(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tvisitedAt\n\t\t\t\tvisitor {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberType\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberFollowers\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t\tprivateCount\n\t\t}\n\t}\n": typeof types.ProfileVisitorsDocument,
    "\n\tfragment FollowMember on Member {\n\t\t_id\n\t\tmemberType\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberFollowers\n\t}\n": typeof types.FollowMemberFragmentDoc,
    "\n\tmutation Subscribe($memberId: String!) {\n\t\tsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n": typeof types.SubscribeDocument,
    "\n\tmutation Unsubscribe($memberId: String!) {\n\t\tunsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n": typeof types.UnsubscribeDocument,
    "\n\tquery MyFollowingIds($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyFollowingIdsDocument,
    "\n\tquery Followers($input: FollowInquiry!) {\n\t\tgetMemberFollowers(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowerId\n\t\t\t\tfollowerData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.FollowersDocument,
    "\n\tquery Followings($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t\tfollowingData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.FollowingsDocument,
    "\n\tfragment HomeAgent on Product {\n\t\t...AgentCard\n\t}\n": typeof types.HomeAgentFragmentDoc,
    "\n\tquery HomeAgents($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...HomeAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.HomeAgentsDocument,
    "\n\tfragment NotificationFields on Notification {\n\t\t_id\n\t\tnotificationType\n\t\tnotificationStatus\n\t\tnotificationGroup\n\t\tnotificationTitle\n\t\tnotificationDesc\n\t\tauthorId\n\t\treceiverId\n\t\tproductId\n\t\tbriefId\n\t\tarticleId\n\t\tcreatedAt\n\t\tauthorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": typeof types.NotificationFieldsFragmentDoc,
    "\n\tquery NotificationUnreadCount {\n\t\tgetNotificationUnreadCount\n\t}\n": typeof types.NotificationUnreadCountDocument,
    "\n\tquery MyNotifications($input: NotificationsInquiry!) {\n\t\tgetMyNotifications(input: $input) {\n\t\t\tlist {\n\t\t\t\t...NotificationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyNotificationsDocument,
    "\n\tmutation MarkNotificationRead($notificationId: String!) {\n\t\tmarkNotificationRead(notificationId: $notificationId) {\n\t\t\t_id\n\t\t\tnotificationStatus\n\t\t}\n\t}\n": typeof types.MarkNotificationReadDocument,
    "\n\tmutation MarkAllNotificationsRead {\n\t\tmarkAllNotificationsRead\n\t}\n": typeof types.MarkAllNotificationsReadDocument,
    "\n\tfragment OfferFields on Offer {\n\t\t_id\n\t\tbriefId\n\t\tcreatorId\n\t\tofferStatus\n\t\tofferCloseReason\n\t\tofferPrice\n\t\tofferCurrency\n\t\tofferDeliveryDays\n\t\tofferMessage\n\t\tsentAt\n\t\texpiresAt\n\t\tclosedAt\n\t\tproductData {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t}\n\t}\n": typeof types.OfferFieldsFragmentDoc,
    "\n\tmutation CreateOffer($input: OfferInput!) {\n\t\tcreateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": typeof types.CreateOfferDocument,
    "\n\tmutation UpdateOffer($input: OfferUpdate!) {\n\t\tupdateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": typeof types.UpdateOfferDocument,
    "\n\tmutation WithdrawOffer($offerId: String!) {\n\t\twithdrawOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": typeof types.WithdrawOfferDocument,
    "\n\tmutation AcceptOffer($offerId: String!) {\n\t\tacceptOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": typeof types.AcceptOfferDocument,
    "\n\tmutation DeclineOffer($offerId: String!) {\n\t\tdeclineOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": typeof types.DeclineOfferDocument,
    "\n\tquery BriefOffers($input: BriefOffersInquiry!) {\n\t\tgetBriefOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tinvited\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.BriefOffersDocument,
    "\n\tquery MyOffers($input: MyOffersInquiry!) {\n\t\tgetMyOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tmemberData {\n\t\t\t\t\t\t_id\n\t\t\t\t\t\tmemberNick\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyOffersDocument,
    "\n\tquery MyInvites($input: OrdinaryInquiry!) {\n\t\tgetMyInvites(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tcreatedAt\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tbriefBudget\n\t\t\t\t\tbriefCurrency\n\t\t\t\t\tbriefOffers\n\t\t\t\t}\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.MyInvitesDocument,
    "\n\tquery OfferBriefs($input: MyBriefsInquiry!) {\n\t\tgetMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefOffers\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.OfferBriefsDocument,
    "\n\tmutation InviteCreator($briefId: String!, $creatorId: String!) {\n\t\tinviteCreator(briefId: $briefId, creatorId: $creatorId) {\n\t\t\t_id\n\t\t\tbriefId\n\t\t\tcreatorId\n\t\t}\n\t}\n": typeof types.InviteCreatorDocument,
    "\n\tquery OfferAgents {\n\t\tgetCreatorProducts(input: { page: 1, limit: 50, search: { productStatus: ACTIVE } }) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t}\n\t\t}\n\t}\n": typeof types.OfferAgentsDocument,
    "\n\tquery DevApiProducts($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": typeof types.DevApiProductsDocument,
    "\n\tquery RecoveryStatus {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n": typeof types.RecoveryStatusDocument,
    "\n\tquery DashboardNavCounts {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t}\n\t\t# D-49: the Messages badge\n\t\tchatUnread: getChatUnreadCount\n\t}\n": typeof types.DashboardNavCountsDocument,
};
const documents: Documents = {
    "\n\tquery Me {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberEmail\n\t\t\tmemberTelegram\n\t\t}\n\t}\n": types.MeDocument,
    "\n\tquery Account {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberAuthType\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n": types.AccountDocument,
    "\n\tmutation UpdateAccount($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t}\n\t}\n": types.UpdateAccountDocument,
    "\n\tmutation ChangePassword($input: ChangePasswordInput!) {\n\t\tchangePassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n": types.ChangePasswordDocument,
    "\n\tmutation RequestChannelChangeCode($input: ChannelChangeRequest!) {\n\t\trequestChannelChangeCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": types.RequestChannelChangeCodeDocument,
    "\n\tmutation ChangeVerifiedChannel($input: ChannelChangeCheck!) {\n\t\tchangeVerifiedChannel(input: $input) {\n\t\t\t_id\n\t\t\tmemberAuthType\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n": types.ChangeVerifiedChannelDocument,
    "\n\tmutation UploadAvatar($file: Upload!) {\n\t\timageUploader(file: $file, target: \"member\")\n\t}\n": types.UploadAvatarDocument,
    "\n\tmutation UpdateBrowsePrivately($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n": types.UpdateBrowsePrivatelyDocument,
    "\n\tquery AdminMembers($input: MembersInquiry!) {\n\t\tgetAllMembersByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tmemberType\n\t\t\t\tmemberStatus\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberPhone\n\t\t\t\tmemberPhoneVerified\n\t\t\t\tmemberEmail\n\t\t\t\tmemberEmailVerified\n\t\t\t\tmemberProducts\n\t\t\t\tmemberBriefs\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AdminMembersDocument,
    "\n\tmutation AdminUpdateMember($input: MemberUpdateByAdmin!) {\n\t\tupdateMemberByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tmemberStatus\n\t\t}\n\t}\n": types.AdminUpdateMemberDocument,
    "\n\tquery AdminProducts($input: AllProductsInquiry!) {\n\t\tgetAllProductsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductStatus\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t\tupdatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AdminProductsDocument,
    "\n\tmutation AdminUpdateProduct($input: ProductUpdate!) {\n\t\tupdateProductByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t}\n\t}\n": types.AdminUpdateProductDocument,
    "\n\tmutation AdminRemoveProduct($productId: String!) {\n\t\tremoveProductByAdmin(productId: $productId) {\n\t\t\t_id\n\t\t}\n\t}\n": types.AdminRemoveProductDocument,
    "\n\tquery AdminBriefs($input: AllBriefsInquiry!) {\n\t\tgetAllBriefsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefCategory\n\t\t\t\tbriefBudget\n\t\t\t\tbriefCurrency\n\t\t\t\tbriefDeadline\n\t\t\t\tbriefViews\n\t\t\t\tbriefComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AdminBriefsDocument,
    "\n\tmutation AdminUpdateBrief($input: BriefUpdate!) {\n\t\tupdateBriefByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t}\n\t}\n": types.AdminUpdateBriefDocument,
    "\n\tmutation AdminRemoveBrief($briefId: String!) {\n\t\tremoveBriefByAdmin(briefId: $briefId) {\n\t\t\t_id\n\t\t}\n\t}\n": types.AdminRemoveBriefDocument,
    "\n\tquery AdminArticles($input: AllBoardArticlesInquiry!) {\n\t\tgetAllBoardArticlesByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tarticleTitle\n\t\t\t\tarticleStatus\n\t\t\t\tarticleCategory\n\t\t\t\tarticleLikes\n\t\t\t\tarticleComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AdminArticlesDocument,
    "\n\tmutation AdminUpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticleByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t}\n\t}\n": types.AdminUpdateArticleDocument,
    "\n\tmutation AdminRemoveArticle($articleId: String!) {\n\t\tremoveBoardArticleByAdmin(articleId: $articleId) {\n\t\t\t_id\n\t\t}\n\t}\n": types.AdminRemoveArticleDocument,
    "\n\tquery AdminConversations($input: ConversationsAdminInquiry!) {\n\t\tgetConversationsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tlastMessageAt\n\t\t\t\tlockedByAdmin\n\t\t\t\treadOnlyReason\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t}\n\t\t\t\tofferData {\n\t\t\t\t\t_id\n\t\t\t\t\tofferStatus\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AdminConversationsDocument,
    "\n\tmutation AdminLockConversation($conversationId: String!, $locked: Boolean!) {\n\t\tlockConversationByAdmin(conversationId: $conversationId, locked: $locked) {\n\t\t\t_id\n\t\t\tlockedByAdmin\n\t\t\treadOnlyReason\n\t\t}\n\t}\n": types.AdminLockConversationDocument,
    "\n\tquery AgentDetail($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductDesc\n\t\t\tproductStatus\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tproductComments\n\t\t\tupdatedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberProducts\n\t\t\t\tmemberFollowers\n\t\t\t}\n\t\t}\n\t}\n": types.AgentDetailDocument,
    "\n\tquery AgentViewer($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n": types.AgentViewerDocument,
    "\n\tmutation LikeAgent($productId: String!) {\n\t\tlikeTargetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductLikes\n\t\t}\n\t}\n": types.LikeAgentDocument,
    "\n\tquery OwnerAgent($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.OwnerAgentDocument,
    "\n\tmutation CreateAgent($input: ProductInput!) {\n\t\tcreateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductStatus\n\t\t}\n\t}\n": types.CreateAgentDocument,
    "\n\tmutation UpdateAgent($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.UpdateAgentDocument,
    "\n\tmutation UploadAgentImages($files: [Upload!]!) {\n\t\timagesUploader(files: $files, target: \"product\")\n\t}\n": types.UploadAgentImagesDocument,
    "\n\tfragment AgentCard on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductDesc\n\t\tproductTags\n\t\tproductImages\n\t\tproductDemoUrl\n\t\tproductLikes\n\t\tproductViews\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberImage\n\t\t}\n\t}\n": types.AgentCardFragmentDoc,
    "\n\tquery AgentsList($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AgentsListDocument,
    "\n\tfragment CatalogAgent on Product {\n\t\t...AgentCard\n\t\tproductComments\n\t\tupdatedAt\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n": types.CatalogAgentFragmentDoc,
    "\n\tquery AgentsCatalog($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.AgentsCatalogDocument,
    "\n\tquery ProductFacets($input: PIsearch!) {\n\t\tgetProductFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tpricing {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n": types.ProductFacetsDocument,
    "\n\tfragment CreatorAgentRow on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductStatus\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductViews\n\t\tproductLikes\n\t\tproductComments\n\t\tupdatedAt\n\t}\n": types.CreatorAgentRowFragmentDoc,
    "\n\tquery CreatorAgents($input: CreatorProductsInquiry!) {\n\t\tlist: getCreatorProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorAgentRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tactive: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: ACTIVE } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tpaused: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: PAUSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.CreatorAgentsDocument,
    "\n\tmutation UpdateAgentStatus($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.UpdateAgentStatusDocument,
    "\n\tquery FavoriteAgents($input: OrdinaryInquiry!) {\n\t\tgetFavorities(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.FavoriteAgentsDocument,
    "\n\tquery VisitedAgents($input: OrdinaryInquiry!) {\n\t\tgetVisited(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.VisitedAgentsDocument,
    "\n\tquery AiWritingEnabled {\n\t\taiWritingEnabled\n\t}\n": types.AiWritingEnabledDocument,
    "\n\tmutation DraftBriefWithAi($input: AiBriefDraftInput!) {\n\t\tdraftBriefWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tbriefTitle\n\t\t\t\tbriefCategory\n\t\t\t\tbriefContent\n\t\t\t}\n\t\t}\n\t}\n": types.DraftBriefWithAiDocument,
    "\n\tmutation DraftAgentWithAi($input: AiAgentDraftInput!) {\n\t\tdraftAgentWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductDesc\n\t\t\t\tproductTags\n\t\t\t}\n\t\t}\n\t}\n": types.DraftAgentWithAiDocument,
    "\n\tfragment AssistantAnswerFields on AssistantAnswer {\n\t\tstatus\n\t\tanswer\n\t\toutOfScope\n\t\tneedsDetails\n\t\tcontactSupport\n\t\tloginRequired\n\t\tremainingToday\n\t\tbrief {\n\t\t\ttitle\n\t\t\tcontent\n\t\t}\n\t\tpicks {\n\t\t\treason\n\t\t\tproduct {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductCategory\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.AssistantAnswerFieldsFragmentDoc,
    "\n\tmutation AskAssistant($input: AssistantInput!) {\n\t\taskAssistant(input: $input) {\n\t\t\t...AssistantAnswerFields\n\t\t}\n\t}\n": types.AskAssistantDocument,
    "\n\tquery AssistantVoiceEnabled {\n\t\tassistantVoiceEnabled\n\t}\n": types.AssistantVoiceEnabledDocument,
    "\n\tmutation AskAssistantByVoice($audio: Upload!, $input: AssistantVoiceInput!) {\n\t\taskAssistantByVoice(audio: $audio, input: $input) {\n\t\t\tstatus\n\t\t\ttranscript\n\t\t\tloginRequired\n\t\t\tremainingVoiceToday\n\t\t\tspeechUrl\n\t\t\tanswer {\n\t\t\t\t...AssistantAnswerFields\n\t\t\t}\n\t\t}\n\t}\n": types.AskAssistantByVoiceDocument,
    "\n\tmutation Login($input: LoginInput!) {\n\t\tlogin(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n": types.LoginDocument,
    "\n\tmutation Signup($input: MemberInput!) {\n\t\tsignup(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n": types.SignupDocument,
    "\n\tmutation RequestSignupCode($input: VerificationCodeRequest!) {\n\t\trequestSignupCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": types.RequestSignupCodeDocument,
    "\n\tmutation VerifySignupCode($input: VerificationCodeCheck!) {\n\t\tverifySignupCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n": types.VerifySignupCodeDocument,
    "\n\tmutation RequestPasswordReset($input: PasswordResetRequest!) {\n\t\trequestPasswordReset(input: $input) {\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n": types.RequestPasswordResetDocument,
    "\n\tmutation VerifyPasswordResetCode($input: PasswordResetCheck!) {\n\t\tverifyPasswordResetCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n": types.VerifyPasswordResetCodeDocument,
    "\n\tmutation ResetPassword($input: ResetPasswordInput!) {\n\t\tresetPassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n": types.ResetPasswordDocument,
    "\n\tfragment BriefCard on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefContent\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tbriefOffers\n\t\tcreatedAt\n\t\tclosedAt\n\t\tmeSaved\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t}\n\t}\n": types.BriefCardFragmentDoc,
    "\n\tquery BriefsList($input: BriefsInquiry!) {\n\t\tgetBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.BriefsListDocument,
    "\n\tquery BriefDetail($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefContent\n\t\t\tbriefCategory\n\t\t\tbriefStatus\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tbriefViews\n\t\t\tbriefComments\n\t\t\tbriefOffers\n\t\t\tcreatedAt\n\t\t\tupdatedAt\n\t\t\tclosedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberBriefs\n\t\t\t}\n\t\t}\n\t}\n": types.BriefDetailDocument,
    "\n\tquery BriefViewer($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefViews\n\t\t\tmeSaved\n\t\t\tmeInvited\n\t\t\tmeOffer {\n\t\t\t\t...OfferFields\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n": types.BriefViewerDocument,
    "\n\tquery BriefFacets($input: BISearch!) {\n\t\tgetBriefFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tbudgetTypes {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tstatuses {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n": types.BriefFacetsDocument,
    "\n\tquery OpenBriefStats {\n\t\tgetOpenBriefStats {\n\t\t\topenNow\n\t\t\tbudgetTotal\n\t\t}\n\t}\n": types.OpenBriefStatsDocument,
    "\n\tfragment MyBriefRow on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tcreatedAt\n\t\tupdatedAt\n\t\tclosedAt\n\t}\n": types.MyBriefRowFragmentDoc,
    "\n\tquery MyBriefs($input: MyBriefsInquiry!) {\n\t\tlist: getMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...MyBriefRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\topen: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: OPEN } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tclosed: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: CLOSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyBriefsDocument,
    "\n\tmutation UpdateBriefStatus($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t\tclosedAt\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.UpdateBriefStatusDocument,
    "\n\tquery OwnerBrief($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.OwnerBriefDocument,
    "\n\tmutation CreateBrief($input: BriefInput!) {\n\t\tcreateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t}\n": types.CreateBriefDocument,
    "\n\tmutation UpdateBrief($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.UpdateBriefDocument,
    "\n\tmutation SaveBrief($briefId: String!) {\n\t\tsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n": types.SaveBriefDocument,
    "\n\tmutation UnsaveBrief($briefId: String!) {\n\t\tunsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n": types.UnsaveBriefDocument,
    "\n\tquery SavedBriefs($input: OrdinaryInquiry!) {\n\t\tgetSavedBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.SavedBriefsDocument,
    "\n\tfragment ChatMessageFields on ChatMessage {\n\t\t_id\n\t\tconversationId\n\t\tsenderId\n\t\tmessageText\n\t\tclientMessageId\n\t\tcreatedAt\n\t}\n": types.ChatMessageFieldsFragmentDoc,
    "\n\tfragment ConversationFields on Conversation {\n\t\t_id\n\t\tofferId\n\t\tbriefId\n\t\tuserId\n\t\tcreatorId\n\t\tlastMessageAt\n\t\tlastMessagePreview\n\t\tlastSenderId\n\t\tmeUnread\n\t\tcanWrite\n\t\treadOnlyReason\n\t\tuserData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tcreatorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tbriefData {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t\tofferData {\n\t\t\t_id\n\t\t\tofferStatus\n\t\t\tofferPrice\n\t\t\tofferCurrency\n\t\t\tofferDeliveryDays\n\t\t}\n\t}\n": types.ConversationFieldsFragmentDoc,
    "\n\tquery MyConversations($input: OrdinaryInquiry!) {\n\t\tgetMyConversations(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ConversationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyConversationsDocument,
    "\n\tquery Conversation($conversationId: String!) {\n\t\tgetConversation(conversationId: $conversationId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n": types.ConversationDocument,
    "\n\tquery OfferConversation($offerId: String!) {\n\t\tgetOfferConversation(offerId: $offerId) {\n\t\t\t_id\n\t\t\tcanWrite\n\t\t}\n\t}\n": types.OfferConversationDocument,
    "\n\tquery Messages($input: MessagesInquiry!) {\n\t\tgetMessages(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ChatMessageFields\n\t\t\t}\n\t\t\thasMore\n\t\t}\n\t}\n": types.MessagesDocument,
    "\n\tmutation OpenConversation($offerId: String!) {\n\t\topenConversation(offerId: $offerId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n": types.OpenConversationDocument,
    "\n\tmutation SendMessage($input: SendMessageInput!) {\n\t\tsendMessage(input: $input) {\n\t\t\t...ChatMessageFields\n\t\t}\n\t}\n": types.SendMessageDocument,
    "\n\tmutation MarkConversationRead($conversationId: String!) {\n\t\tmarkConversationRead(conversationId: $conversationId) {\n\t\t\t_id\n\t\t\tmeUnread\n\t\t}\n\t}\n": types.MarkConversationReadDocument,
    "\n\tfragment CommentItem on Comment {\n\t\t_id\n\t\tcommentContent\n\t\tcommentGroup\n\t\tcommentRefId\n\t\tmemberId\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": types.CommentItemFragmentDoc,
    "\n\tquery Comments($input: CommentsInquiry!) {\n\t\tgetComments(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommentItem\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.CommentsDocument,
    "\n\tmutation CreateComment($input: CommentInput!) {\n\t\tcreateComment(input: $input) {\n\t\t\t...CommentItem\n\t\t}\n\t}\n": types.CreateCommentDocument,
    "\n\tmutation RemoveCommentByAdmin($commentId: String!) {\n\t\tremoveCommentByAdmin(commentId: $commentId) {\n\t\t\t_id\n\t\t}\n\t}\n": types.RemoveCommentByAdminDocument,
    "\n\tmutation DeleteComment($input: CommentUpdate!) {\n\t\tupdateComment(input: $input) {\n\t\t\t_id\n\t\t\tcommentStatus\n\t\t}\n\t}\n": types.DeleteCommentDocument,
    "\n\tfragment ArticleCard on BoardArticle {\n\t\t_id\n\t\tarticleCategory\n\t\tarticleStatus\n\t\tarticleTitle\n\t\tarticleContent\n\t\tarticleImage\n\t\tarticleLikes\n\t\tarticleViews\n\t\tarticleComments\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": types.ArticleCardFragmentDoc,
    "\n\tquery ArticlesList($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ArticleCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.ArticlesListDocument,
    "\n\tfragment CommunityArticle on BoardArticle {\n\t\t...ArticleCard\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n": types.CommunityArticleFragmentDoc,
    "\n\tquery CommunityArticles($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommunityArticle\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.CommunityArticlesDocument,
    "\n\tquery ArticleFacets($input: BAISearch!) {\n\t\tgetArticleFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t}\n\t}\n": types.ArticleFacetsDocument,
    "\n\tquery CommunityStats {\n\t\tgetCommunityStats {\n\t\t\tarticles\n\t\t\twriters\n\t\t\ttopWriters {\n\t\t\t\tarticles\n\t\t\t\tlikes\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberType\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n": types.CommunityStatsDocument,
    "\n\tquery ArticleDetail($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t...ArticleCard\n\t\t\tmemberId\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.ArticleDetailDocument,
    "\n\tquery ArticleViewer($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t}\n\t}\n": types.ArticleViewerDocument,
    "\n\tmutation LikeArticle($articleId: String!) {\n\t\tlikeTargetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleLikes\n\t\t}\n\t}\n": types.LikeArticleDocument,
    "\n\tquery OwnerArticle($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.OwnerArticleDocument,
    "\n\tmutation CreateArticle($input: BoardArticleInput!) {\n\t\tcreateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleTitle\n\t\t}\n\t}\n": types.CreateArticleDocument,
    "\n\tmutation UpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n": types.UpdateArticleDocument,
    "\n\tmutation UploadArticleImage($file: Upload!) {\n\t\timageUploader(file: $file, target: \"article\")\n\t}\n": types.UploadArticleImageDocument,
    "\n\tfragment CreatorCard on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRank\n\t\tmemberProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t}\n": types.CreatorCardFragmentDoc,
    "\n\tquery CreatorsList($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.CreatorsListDocument,
    "\n\tfragment CatalogCreator on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRankPosition\n\t\tmemberActiveProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t\tmemberCategories\n\t\tmemberTopProducts {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t}\n\t\tmeFollowed {\n\t\t\tfollowerId\n\t\t\tfollowingId\n\t\t\tmyFollowing\n\t\t}\n\t}\n": types.CatalogCreatorFragmentDoc,
    "\n\tquery CreatorsCatalog($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogCreator\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.CreatorsCatalogDocument,
    "\n\tquery CreatorFacets($input: CRISearch!) {\n\t\tgetCreatorFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t\twithoutAgents\n\t\t\tfollowing\n\t\t}\n\t}\n": types.CreatorFacetsDocument,
    "\n\tquery CreatorsHeroStats {\n\t\tgetCreatorStats {\n\t\t\tcreators\n\t\t\tagents\n\t\t\tfaces {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberCategories\n\t\t\t}\n\t\t}\n\t}\n": types.CreatorsHeroStatsDocument,
    "\n\tquery MemberProfile($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberRank\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tmemberLikes\n\t\t\tmemberViews\n\t\t\tcreatedAt\n\t\t}\n\t}\n": types.MemberProfileDocument,
    "\n\tquery MemberViewer($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberViews\n\t\t\tmemberTelegram\n\t\t\tmeFollowed {\n\t\t\t\tfollowingId\n\t\t\t\tfollowerId\n\t\t\t\tmyFollowing\n\t\t\t}\n\t\t}\n\t}\n": types.MemberViewerDocument,
    "\n\tquery CreatorStats {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberTelegram\n\t\t\tmemberProducts\n\t\t\tmemberArticles\n\t\t\tmemberViews\n\t\t\tmemberLikes\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tcreatedAt\n\t\t}\n\t}\n": types.CreatorStatsDocument,
    "\n\tquery ProfileVisitors($input: OrdinaryInquiry!) {\n\t\tgetProfileVisitors(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tvisitedAt\n\t\t\t\tvisitor {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberType\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberFollowers\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t\tprivateCount\n\t\t}\n\t}\n": types.ProfileVisitorsDocument,
    "\n\tfragment FollowMember on Member {\n\t\t_id\n\t\tmemberType\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberFollowers\n\t}\n": types.FollowMemberFragmentDoc,
    "\n\tmutation Subscribe($memberId: String!) {\n\t\tsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n": types.SubscribeDocument,
    "\n\tmutation Unsubscribe($memberId: String!) {\n\t\tunsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n": types.UnsubscribeDocument,
    "\n\tquery MyFollowingIds($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyFollowingIdsDocument,
    "\n\tquery Followers($input: FollowInquiry!) {\n\t\tgetMemberFollowers(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowerId\n\t\t\t\tfollowerData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.FollowersDocument,
    "\n\tquery Followings($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t\tfollowingData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.FollowingsDocument,
    "\n\tfragment HomeAgent on Product {\n\t\t...AgentCard\n\t}\n": types.HomeAgentFragmentDoc,
    "\n\tquery HomeAgents($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...HomeAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.HomeAgentsDocument,
    "\n\tfragment NotificationFields on Notification {\n\t\t_id\n\t\tnotificationType\n\t\tnotificationStatus\n\t\tnotificationGroup\n\t\tnotificationTitle\n\t\tnotificationDesc\n\t\tauthorId\n\t\treceiverId\n\t\tproductId\n\t\tbriefId\n\t\tarticleId\n\t\tcreatedAt\n\t\tauthorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n": types.NotificationFieldsFragmentDoc,
    "\n\tquery NotificationUnreadCount {\n\t\tgetNotificationUnreadCount\n\t}\n": types.NotificationUnreadCountDocument,
    "\n\tquery MyNotifications($input: NotificationsInquiry!) {\n\t\tgetMyNotifications(input: $input) {\n\t\t\tlist {\n\t\t\t\t...NotificationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyNotificationsDocument,
    "\n\tmutation MarkNotificationRead($notificationId: String!) {\n\t\tmarkNotificationRead(notificationId: $notificationId) {\n\t\t\t_id\n\t\t\tnotificationStatus\n\t\t}\n\t}\n": types.MarkNotificationReadDocument,
    "\n\tmutation MarkAllNotificationsRead {\n\t\tmarkAllNotificationsRead\n\t}\n": types.MarkAllNotificationsReadDocument,
    "\n\tfragment OfferFields on Offer {\n\t\t_id\n\t\tbriefId\n\t\tcreatorId\n\t\tofferStatus\n\t\tofferCloseReason\n\t\tofferPrice\n\t\tofferCurrency\n\t\tofferDeliveryDays\n\t\tofferMessage\n\t\tsentAt\n\t\texpiresAt\n\t\tclosedAt\n\t\tproductData {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t}\n\t}\n": types.OfferFieldsFragmentDoc,
    "\n\tmutation CreateOffer($input: OfferInput!) {\n\t\tcreateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": types.CreateOfferDocument,
    "\n\tmutation UpdateOffer($input: OfferUpdate!) {\n\t\tupdateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": types.UpdateOfferDocument,
    "\n\tmutation WithdrawOffer($offerId: String!) {\n\t\twithdrawOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": types.WithdrawOfferDocument,
    "\n\tmutation AcceptOffer($offerId: String!) {\n\t\tacceptOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": types.AcceptOfferDocument,
    "\n\tmutation DeclineOffer($offerId: String!) {\n\t\tdeclineOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n": types.DeclineOfferDocument,
    "\n\tquery BriefOffers($input: BriefOffersInquiry!) {\n\t\tgetBriefOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tinvited\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.BriefOffersDocument,
    "\n\tquery MyOffers($input: MyOffersInquiry!) {\n\t\tgetMyOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tmemberData {\n\t\t\t\t\t\t_id\n\t\t\t\t\t\tmemberNick\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyOffersDocument,
    "\n\tquery MyInvites($input: OrdinaryInquiry!) {\n\t\tgetMyInvites(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tcreatedAt\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tbriefBudget\n\t\t\t\t\tbriefCurrency\n\t\t\t\t\tbriefOffers\n\t\t\t\t}\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.MyInvitesDocument,
    "\n\tquery OfferBriefs($input: MyBriefsInquiry!) {\n\t\tgetMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefOffers\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.OfferBriefsDocument,
    "\n\tmutation InviteCreator($briefId: String!, $creatorId: String!) {\n\t\tinviteCreator(briefId: $briefId, creatorId: $creatorId) {\n\t\t\t_id\n\t\t\tbriefId\n\t\t\tcreatorId\n\t\t}\n\t}\n": types.InviteCreatorDocument,
    "\n\tquery OfferAgents {\n\t\tgetCreatorProducts(input: { page: 1, limit: 50, search: { productStatus: ACTIVE } }) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t}\n\t\t}\n\t}\n": types.OfferAgentsDocument,
    "\n\tquery DevApiProducts($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n": types.DevApiProductsDocument,
    "\n\tquery RecoveryStatus {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n": types.RecoveryStatusDocument,
    "\n\tquery DashboardNavCounts {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t}\n\t\t# D-49: the Messages badge\n\t\tchatUnread: getChatUnreadCount\n\t}\n": types.DashboardNavCountsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Me {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberEmail\n\t\t\tmemberTelegram\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Me {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberEmail\n\t\t\tmemberTelegram\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Account {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberAuthType\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Account {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberAuthType\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateAccount($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateAccount($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberTelegram\n\t\t\tmemberDesc\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation ChangePassword($input: ChangePasswordInput!) {\n\t\tchangePassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation ChangePassword($input: ChangePasswordInput!) {\n\t\tchangePassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation RequestChannelChangeCode($input: ChannelChangeRequest!) {\n\t\trequestChannelChangeCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation RequestChannelChangeCode($input: ChannelChangeRequest!) {\n\t\trequestChannelChangeCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation ChangeVerifiedChannel($input: ChannelChangeCheck!) {\n\t\tchangeVerifiedChannel(input: $input) {\n\t\t\t_id\n\t\t\tmemberAuthType\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation ChangeVerifiedChannel($input: ChannelChangeCheck!) {\n\t\tchangeVerifiedChannel(input: $input) {\n\t\t\t_id\n\t\t\tmemberAuthType\n\t\t\tmemberPhone\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmail\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UploadAvatar($file: Upload!) {\n\t\timageUploader(file: $file, target: \"member\")\n\t}\n"): (typeof documents)["\n\tmutation UploadAvatar($file: Upload!) {\n\t\timageUploader(file: $file, target: \"member\")\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateBrowsePrivately($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateBrowsePrivately($input: MemberUpdate!) {\n\t\tupdateMember(input: $input) {\n\t\t\t_id\n\t\t\tmemberBrowsePrivately\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AdminMembers($input: MembersInquiry!) {\n\t\tgetAllMembersByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tmemberType\n\t\t\t\tmemberStatus\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberPhone\n\t\t\t\tmemberPhoneVerified\n\t\t\t\tmemberEmail\n\t\t\t\tmemberEmailVerified\n\t\t\t\tmemberProducts\n\t\t\t\tmemberBriefs\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AdminMembers($input: MembersInquiry!) {\n\t\tgetAllMembersByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tmemberType\n\t\t\t\tmemberStatus\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberPhone\n\t\t\t\tmemberPhoneVerified\n\t\t\t\tmemberEmail\n\t\t\t\tmemberEmailVerified\n\t\t\t\tmemberProducts\n\t\t\t\tmemberBriefs\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminUpdateMember($input: MemberUpdateByAdmin!) {\n\t\tupdateMemberByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tmemberStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminUpdateMember($input: MemberUpdateByAdmin!) {\n\t\tupdateMemberByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tmemberStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AdminProducts($input: AllProductsInquiry!) {\n\t\tgetAllProductsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductStatus\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t\tupdatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AdminProducts($input: AllProductsInquiry!) {\n\t\tgetAllProductsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductStatus\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t\tupdatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminUpdateProduct($input: ProductUpdate!) {\n\t\tupdateProductByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminUpdateProduct($input: ProductUpdate!) {\n\t\tupdateProductByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminRemoveProduct($productId: String!) {\n\t\tremoveProductByAdmin(productId: $productId) {\n\t\t\t_id\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminRemoveProduct($productId: String!) {\n\t\tremoveProductByAdmin(productId: $productId) {\n\t\t\t_id\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AdminBriefs($input: AllBriefsInquiry!) {\n\t\tgetAllBriefsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefCategory\n\t\t\t\tbriefBudget\n\t\t\t\tbriefCurrency\n\t\t\t\tbriefDeadline\n\t\t\t\tbriefViews\n\t\t\t\tbriefComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AdminBriefs($input: AllBriefsInquiry!) {\n\t\tgetAllBriefsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefCategory\n\t\t\t\tbriefBudget\n\t\t\t\tbriefCurrency\n\t\t\t\tbriefDeadline\n\t\t\t\tbriefViews\n\t\t\t\tbriefComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminUpdateBrief($input: BriefUpdate!) {\n\t\tupdateBriefByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminUpdateBrief($input: BriefUpdate!) {\n\t\tupdateBriefByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminRemoveBrief($briefId: String!) {\n\t\tremoveBriefByAdmin(briefId: $briefId) {\n\t\t\t_id\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminRemoveBrief($briefId: String!) {\n\t\tremoveBriefByAdmin(briefId: $briefId) {\n\t\t\t_id\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AdminArticles($input: AllBoardArticlesInquiry!) {\n\t\tgetAllBoardArticlesByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tarticleTitle\n\t\t\t\tarticleStatus\n\t\t\t\tarticleCategory\n\t\t\t\tarticleLikes\n\t\t\t\tarticleComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AdminArticles($input: AllBoardArticlesInquiry!) {\n\t\tgetAllBoardArticlesByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tarticleTitle\n\t\t\t\tarticleStatus\n\t\t\t\tarticleCategory\n\t\t\t\tarticleLikes\n\t\t\t\tarticleComments\n\t\t\t\tcreatedAt\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminUpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticleByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminUpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticleByAdmin(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminRemoveArticle($articleId: String!) {\n\t\tremoveBoardArticleByAdmin(articleId: $articleId) {\n\t\t\t_id\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminRemoveArticle($articleId: String!) {\n\t\tremoveBoardArticleByAdmin(articleId: $articleId) {\n\t\t\t_id\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AdminConversations($input: ConversationsAdminInquiry!) {\n\t\tgetConversationsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tlastMessageAt\n\t\t\t\tlockedByAdmin\n\t\t\t\treadOnlyReason\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t}\n\t\t\t\tofferData {\n\t\t\t\t\t_id\n\t\t\t\t\tofferStatus\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AdminConversations($input: ConversationsAdminInquiry!) {\n\t\tgetConversationsByAdmin(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tlastMessageAt\n\t\t\t\tlockedByAdmin\n\t\t\t\treadOnlyReason\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t}\n\t\t\t\tofferData {\n\t\t\t\t\t_id\n\t\t\t\t\tofferStatus\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AdminLockConversation($conversationId: String!, $locked: Boolean!) {\n\t\tlockConversationByAdmin(conversationId: $conversationId, locked: $locked) {\n\t\t\t_id\n\t\t\tlockedByAdmin\n\t\t\treadOnlyReason\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AdminLockConversation($conversationId: String!, $locked: Boolean!) {\n\t\tlockConversationByAdmin(conversationId: $conversationId, locked: $locked) {\n\t\t\t_id\n\t\t\tlockedByAdmin\n\t\t\treadOnlyReason\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AgentDetail($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductDesc\n\t\t\tproductStatus\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tproductComments\n\t\t\tupdatedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberProducts\n\t\t\t\tmemberFollowers\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AgentDetail($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductDesc\n\t\t\tproductStatus\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tproductComments\n\t\t\tupdatedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberProducts\n\t\t\t\tmemberFollowers\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AgentViewer($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AgentViewer($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation LikeAgent($productId: String!) {\n\t\tlikeTargetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductLikes\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation LikeAgent($productId: String!) {\n\t\tlikeTargetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tproductLikes\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OwnerAgent($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OwnerAgent($productId: String!) {\n\t\tgetProduct(productId: $productId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tproductLikes\n\t\t\tproductViews\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateAgent($input: ProductInput!) {\n\t\tcreateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateAgent($input: ProductInput!) {\n\t\tcreateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateAgent($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateAgent($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t\tproductDemoUrl\n\t\t\tproductTags\n\t\t\tproductImages\n\t\t\tproductDesc\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UploadAgentImages($files: [Upload!]!) {\n\t\timagesUploader(files: $files, target: \"product\")\n\t}\n"): (typeof documents)["\n\tmutation UploadAgentImages($files: [Upload!]!) {\n\t\timagesUploader(files: $files, target: \"product\")\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment AgentCard on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductDesc\n\t\tproductTags\n\t\tproductImages\n\t\tproductDemoUrl\n\t\tproductLikes\n\t\tproductViews\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberImage\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment AgentCard on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductDesc\n\t\tproductTags\n\t\tproductImages\n\t\tproductDemoUrl\n\t\tproductLikes\n\t\tproductViews\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberImage\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AgentsList($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AgentsList($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CatalogAgent on Product {\n\t\t...AgentCard\n\t\tproductComments\n\t\tupdatedAt\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment CatalogAgent on Product {\n\t\t...AgentCard\n\t\tproductComments\n\t\tupdatedAt\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AgentsCatalog($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery AgentsCatalog($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ProductFacets($input: PIsearch!) {\n\t\tgetProductFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tpricing {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ProductFacets($input: PIsearch!) {\n\t\tgetProductFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tpricing {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CreatorAgentRow on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductStatus\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductViews\n\t\tproductLikes\n\t\tproductComments\n\t\tupdatedAt\n\t}\n"): (typeof documents)["\n\tfragment CreatorAgentRow on Product {\n\t\t_id\n\t\tproductTitle\n\t\tproductCategory\n\t\tproductStatus\n\t\tproductPricing\n\t\tproductPrice\n\t\tproductCurrency\n\t\tproductViews\n\t\tproductLikes\n\t\tproductComments\n\t\tupdatedAt\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorAgents($input: CreatorProductsInquiry!) {\n\t\tlist: getCreatorProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorAgentRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tactive: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: ACTIVE } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tpaused: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: PAUSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorAgents($input: CreatorProductsInquiry!) {\n\t\tlist: getCreatorProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorAgentRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tactive: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: ACTIVE } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tpaused: getCreatorProducts(input: { page: 1, limit: 1, search: { productStatus: PAUSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateAgentStatus($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateAgentStatus($input: ProductUpdate!) {\n\t\tupdateProduct(input: $input) {\n\t\t\t_id\n\t\t\tproductStatus\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery FavoriteAgents($input: OrdinaryInquiry!) {\n\t\tgetFavorities(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery FavoriteAgents($input: OrdinaryInquiry!) {\n\t\tgetFavorities(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery VisitedAgents($input: OrdinaryInquiry!) {\n\t\tgetVisited(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery VisitedAgents($input: OrdinaryInquiry!) {\n\t\tgetVisited(input: $input) {\n\t\t\tlist {\n\t\t\t\t...AgentCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AiWritingEnabled {\n\t\taiWritingEnabled\n\t}\n"): (typeof documents)["\n\tquery AiWritingEnabled {\n\t\taiWritingEnabled\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DraftBriefWithAi($input: AiBriefDraftInput!) {\n\t\tdraftBriefWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tbriefTitle\n\t\t\t\tbriefCategory\n\t\t\t\tbriefContent\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation DraftBriefWithAi($input: AiBriefDraftInput!) {\n\t\tdraftBriefWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tbriefTitle\n\t\t\t\tbriefCategory\n\t\t\t\tbriefContent\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DraftAgentWithAi($input: AiAgentDraftInput!) {\n\t\tdraftAgentWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductDesc\n\t\t\t\tproductTags\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation DraftAgentWithAi($input: AiAgentDraftInput!) {\n\t\tdraftAgentWithAi(input: $input) {\n\t\t\tstatus\n\t\t\tremainingToday\n\t\t\tdraft {\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductDesc\n\t\t\t\tproductTags\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment AssistantAnswerFields on AssistantAnswer {\n\t\tstatus\n\t\tanswer\n\t\toutOfScope\n\t\tneedsDetails\n\t\tcontactSupport\n\t\tloginRequired\n\t\tremainingToday\n\t\tbrief {\n\t\t\ttitle\n\t\t\tcontent\n\t\t}\n\t\tpicks {\n\t\t\treason\n\t\t\tproduct {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductCategory\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment AssistantAnswerFields on AssistantAnswer {\n\t\tstatus\n\t\tanswer\n\t\toutOfScope\n\t\tneedsDetails\n\t\tcontactSupport\n\t\tloginRequired\n\t\tremainingToday\n\t\tbrief {\n\t\t\ttitle\n\t\t\tcontent\n\t\t}\n\t\tpicks {\n\t\t\treason\n\t\t\tproduct {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductCurrency\n\t\t\t\tproductCategory\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AskAssistant($input: AssistantInput!) {\n\t\taskAssistant(input: $input) {\n\t\t\t...AssistantAnswerFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AskAssistant($input: AssistantInput!) {\n\t\taskAssistant(input: $input) {\n\t\t\t...AssistantAnswerFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery AssistantVoiceEnabled {\n\t\tassistantVoiceEnabled\n\t}\n"): (typeof documents)["\n\tquery AssistantVoiceEnabled {\n\t\tassistantVoiceEnabled\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AskAssistantByVoice($audio: Upload!, $input: AssistantVoiceInput!) {\n\t\taskAssistantByVoice(audio: $audio, input: $input) {\n\t\t\tstatus\n\t\t\ttranscript\n\t\t\tloginRequired\n\t\t\tremainingVoiceToday\n\t\t\tspeechUrl\n\t\t\tanswer {\n\t\t\t\t...AssistantAnswerFields\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AskAssistantByVoice($audio: Upload!, $input: AssistantVoiceInput!) {\n\t\taskAssistantByVoice(audio: $audio, input: $input) {\n\t\t\tstatus\n\t\t\ttranscript\n\t\t\tloginRequired\n\t\t\tremainingVoiceToday\n\t\t\tspeechUrl\n\t\t\tanswer {\n\t\t\t\t...AssistantAnswerFields\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation Login($input: LoginInput!) {\n\t\tlogin(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation Login($input: LoginInput!) {\n\t\tlogin(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation Signup($input: MemberInput!) {\n\t\tsignup(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation Signup($input: MemberInput!) {\n\t\tsignup(input: $input) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\taccessToken\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation RequestSignupCode($input: VerificationCodeRequest!) {\n\t\trequestSignupCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation RequestSignupCode($input: VerificationCodeRequest!) {\n\t\trequestSignupCode(input: $input) {\n\t\t\tchannel\n\t\t\tmaskedTarget\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation VerifySignupCode($input: VerificationCodeCheck!) {\n\t\tverifySignupCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation VerifySignupCode($input: VerificationCodeCheck!) {\n\t\tverifySignupCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation RequestPasswordReset($input: PasswordResetRequest!) {\n\t\trequestPasswordReset(input: $input) {\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation RequestPasswordReset($input: PasswordResetRequest!) {\n\t\trequestPasswordReset(input: $input) {\n\t\t\tresendAfterSec\n\t\t\texpiresInSec\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation VerifyPasswordResetCode($input: PasswordResetCheck!) {\n\t\tverifyPasswordResetCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation VerifyPasswordResetCode($input: PasswordResetCheck!) {\n\t\tverifyPasswordResetCode(input: $input) {\n\t\t\tverificationToken\n\t\t\texpiresInSec\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation ResetPassword($input: ResetPasswordInput!) {\n\t\tresetPassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation ResetPassword($input: ResetPasswordInput!) {\n\t\tresetPassword(input: $input) {\n\t\t\t_id\n\t\t\taccessToken\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment BriefCard on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefContent\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tbriefOffers\n\t\tcreatedAt\n\t\tclosedAt\n\t\tmeSaved\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment BriefCard on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefContent\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tbriefOffers\n\t\tcreatedAt\n\t\tclosedAt\n\t\tmeSaved\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery BriefsList($input: BriefsInquiry!) {\n\t\tgetBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery BriefsList($input: BriefsInquiry!) {\n\t\tgetBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery BriefDetail($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefContent\n\t\t\tbriefCategory\n\t\t\tbriefStatus\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tbriefViews\n\t\t\tbriefComments\n\t\t\tbriefOffers\n\t\t\tcreatedAt\n\t\t\tupdatedAt\n\t\t\tclosedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberBriefs\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery BriefDetail($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefContent\n\t\t\tbriefCategory\n\t\t\tbriefStatus\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tbriefViews\n\t\t\tbriefComments\n\t\t\tbriefOffers\n\t\t\tcreatedAt\n\t\t\tupdatedAt\n\t\t\tclosedAt\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberBriefs\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery BriefViewer($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefViews\n\t\t\tmeSaved\n\t\t\tmeInvited\n\t\t\tmeOffer {\n\t\t\t\t...OfferFields\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery BriefViewer($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tbriefViews\n\t\t\tmeSaved\n\t\t\tmeInvited\n\t\t\tmeOffer {\n\t\t\t\t...OfferFields\n\t\t\t}\n\t\t\tmemberData {\n\t\t\t\t_id\n\t\t\t\tmemberTelegram\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery BriefFacets($input: BISearch!) {\n\t\tgetBriefFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tbudgetTypes {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tstatuses {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery BriefFacets($input: BISearch!) {\n\t\tgetBriefFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tbudgetTypes {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tstatuses {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OpenBriefStats {\n\t\tgetOpenBriefStats {\n\t\t\topenNow\n\t\t\tbudgetTotal\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OpenBriefStats {\n\t\tgetOpenBriefStats {\n\t\t\topenNow\n\t\t\tbudgetTotal\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment MyBriefRow on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tcreatedAt\n\t\tupdatedAt\n\t\tclosedAt\n\t}\n"): (typeof documents)["\n\tfragment MyBriefRow on Brief {\n\t\t_id\n\t\tbriefTitle\n\t\tbriefCategory\n\t\tbriefStatus\n\t\tbriefBudget\n\t\tbriefCurrency\n\t\tbriefDeadline\n\t\tbriefViews\n\t\tbriefComments\n\t\tcreatedAt\n\t\tupdatedAt\n\t\tclosedAt\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyBriefs($input: MyBriefsInquiry!) {\n\t\tlist: getMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...MyBriefRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\topen: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: OPEN } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tclosed: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: CLOSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyBriefs($input: MyBriefsInquiry!) {\n\t\tlist: getMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...MyBriefRow\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\topen: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: OPEN } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t\tclosed: getMyBriefs(input: { page: 1, limit: 1, search: { briefStatus: CLOSED } }) {\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateBriefStatus($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t\tclosedAt\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateBriefStatus($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefDeadline\n\t\t\tclosedAt\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OwnerBrief($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OwnerBrief($briefId: String!) {\n\t\tgetBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateBrief($input: BriefInput!) {\n\t\tcreateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateBrief($input: BriefInput!) {\n\t\tcreateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateBrief($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateBrief($input: BriefUpdate!) {\n\t\tupdateBrief(input: $input) {\n\t\t\t_id\n\t\t\tbriefStatus\n\t\t\tbriefTitle\n\t\t\tbriefCategory\n\t\t\tbriefContent\n\t\t\tbriefBudget\n\t\t\tbriefCurrency\n\t\t\tbriefDeadline\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation SaveBrief($briefId: String!) {\n\t\tsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation SaveBrief($briefId: String!) {\n\t\tsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UnsaveBrief($briefId: String!) {\n\t\tunsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UnsaveBrief($briefId: String!) {\n\t\tunsaveBrief(briefId: $briefId) {\n\t\t\t_id\n\t\t\tmeSaved\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery SavedBriefs($input: OrdinaryInquiry!) {\n\t\tgetSavedBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery SavedBriefs($input: OrdinaryInquiry!) {\n\t\tgetSavedBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t...BriefCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment ChatMessageFields on ChatMessage {\n\t\t_id\n\t\tconversationId\n\t\tsenderId\n\t\tmessageText\n\t\tclientMessageId\n\t\tcreatedAt\n\t}\n"): (typeof documents)["\n\tfragment ChatMessageFields on ChatMessage {\n\t\t_id\n\t\tconversationId\n\t\tsenderId\n\t\tmessageText\n\t\tclientMessageId\n\t\tcreatedAt\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment ConversationFields on Conversation {\n\t\t_id\n\t\tofferId\n\t\tbriefId\n\t\tuserId\n\t\tcreatorId\n\t\tlastMessageAt\n\t\tlastMessagePreview\n\t\tlastSenderId\n\t\tmeUnread\n\t\tcanWrite\n\t\treadOnlyReason\n\t\tuserData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tcreatorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tbriefData {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t\tofferData {\n\t\t\t_id\n\t\t\tofferStatus\n\t\t\tofferPrice\n\t\t\tofferCurrency\n\t\t\tofferDeliveryDays\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment ConversationFields on Conversation {\n\t\t_id\n\t\tofferId\n\t\tbriefId\n\t\tuserId\n\t\tcreatorId\n\t\tlastMessageAt\n\t\tlastMessagePreview\n\t\tlastSenderId\n\t\tmeUnread\n\t\tcanWrite\n\t\treadOnlyReason\n\t\tuserData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tcreatorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t\tbriefData {\n\t\t\t_id\n\t\t\tbriefTitle\n\t\t\tbriefStatus\n\t\t}\n\t\tofferData {\n\t\t\t_id\n\t\t\tofferStatus\n\t\t\tofferPrice\n\t\t\tofferCurrency\n\t\t\tofferDeliveryDays\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyConversations($input: OrdinaryInquiry!) {\n\t\tgetMyConversations(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ConversationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyConversations($input: OrdinaryInquiry!) {\n\t\tgetMyConversations(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ConversationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Conversation($conversationId: String!) {\n\t\tgetConversation(conversationId: $conversationId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Conversation($conversationId: String!) {\n\t\tgetConversation(conversationId: $conversationId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OfferConversation($offerId: String!) {\n\t\tgetOfferConversation(offerId: $offerId) {\n\t\t\t_id\n\t\t\tcanWrite\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OfferConversation($offerId: String!) {\n\t\tgetOfferConversation(offerId: $offerId) {\n\t\t\t_id\n\t\t\tcanWrite\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Messages($input: MessagesInquiry!) {\n\t\tgetMessages(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ChatMessageFields\n\t\t\t}\n\t\t\thasMore\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Messages($input: MessagesInquiry!) {\n\t\tgetMessages(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ChatMessageFields\n\t\t\t}\n\t\t\thasMore\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation OpenConversation($offerId: String!) {\n\t\topenConversation(offerId: $offerId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation OpenConversation($offerId: String!) {\n\t\topenConversation(offerId: $offerId) {\n\t\t\t...ConversationFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation SendMessage($input: SendMessageInput!) {\n\t\tsendMessage(input: $input) {\n\t\t\t...ChatMessageFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation SendMessage($input: SendMessageInput!) {\n\t\tsendMessage(input: $input) {\n\t\t\t...ChatMessageFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation MarkConversationRead($conversationId: String!) {\n\t\tmarkConversationRead(conversationId: $conversationId) {\n\t\t\t_id\n\t\t\tmeUnread\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation MarkConversationRead($conversationId: String!) {\n\t\tmarkConversationRead(conversationId: $conversationId) {\n\t\t\t_id\n\t\t\tmeUnread\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CommentItem on Comment {\n\t\t_id\n\t\tcommentContent\n\t\tcommentGroup\n\t\tcommentRefId\n\t\tmemberId\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment CommentItem on Comment {\n\t\t_id\n\t\tcommentContent\n\t\tcommentGroup\n\t\tcommentRefId\n\t\tmemberId\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Comments($input: CommentsInquiry!) {\n\t\tgetComments(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommentItem\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Comments($input: CommentsInquiry!) {\n\t\tgetComments(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommentItem\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateComment($input: CommentInput!) {\n\t\tcreateComment(input: $input) {\n\t\t\t...CommentItem\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateComment($input: CommentInput!) {\n\t\tcreateComment(input: $input) {\n\t\t\t...CommentItem\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation RemoveCommentByAdmin($commentId: String!) {\n\t\tremoveCommentByAdmin(commentId: $commentId) {\n\t\t\t_id\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation RemoveCommentByAdmin($commentId: String!) {\n\t\tremoveCommentByAdmin(commentId: $commentId) {\n\t\t\t_id\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeleteComment($input: CommentUpdate!) {\n\t\tupdateComment(input: $input) {\n\t\t\t_id\n\t\t\tcommentStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation DeleteComment($input: CommentUpdate!) {\n\t\tupdateComment(input: $input) {\n\t\t\t_id\n\t\t\tcommentStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment ArticleCard on BoardArticle {\n\t\t_id\n\t\tarticleCategory\n\t\tarticleStatus\n\t\tarticleTitle\n\t\tarticleContent\n\t\tarticleImage\n\t\tarticleLikes\n\t\tarticleViews\n\t\tarticleComments\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment ArticleCard on BoardArticle {\n\t\t_id\n\t\tarticleCategory\n\t\tarticleStatus\n\t\tarticleTitle\n\t\tarticleContent\n\t\tarticleImage\n\t\tarticleLikes\n\t\tarticleViews\n\t\tarticleComments\n\t\tcreatedAt\n\t\tmemberData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ArticlesList($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ArticleCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ArticlesList($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...ArticleCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CommunityArticle on BoardArticle {\n\t\t...ArticleCard\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment CommunityArticle on BoardArticle {\n\t\t...ArticleCard\n\t\tmeLiked {\n\t\t\tmemberId\n\t\t\tlikeRefId\n\t\t\tmyFavorite\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CommunityArticles($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommunityArticle\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CommunityArticles($input: BoardArticlesInquiry!) {\n\t\tgetBoardArticles(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CommunityArticle\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ArticleFacets($input: BAISearch!) {\n\t\tgetArticleFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ArticleFacets($input: BAISearch!) {\n\t\tgetArticleFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CommunityStats {\n\t\tgetCommunityStats {\n\t\t\tarticles\n\t\t\twriters\n\t\t\ttopWriters {\n\t\t\t\tarticles\n\t\t\t\tlikes\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberType\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CommunityStats {\n\t\tgetCommunityStats {\n\t\t\tarticles\n\t\t\twriters\n\t\t\ttopWriters {\n\t\t\t\tarticles\n\t\t\t\tlikes\n\t\t\t\tmemberData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberType\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ArticleDetail($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t...ArticleCard\n\t\t\tmemberId\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ArticleDetail($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t...ArticleCard\n\t\t\tmemberId\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ArticleViewer($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ArticleViewer($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleViews\n\t\t\tmeLiked {\n\t\t\t\tmemberId\n\t\t\t\tlikeRefId\n\t\t\t\tmyFavorite\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation LikeArticle($articleId: String!) {\n\t\tlikeTargetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleLikes\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation LikeArticle($articleId: String!) {\n\t\tlikeTargetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tarticleLikes\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OwnerArticle($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OwnerArticle($articleId: String!) {\n\t\tgetBoardArticle(articleId: $articleId) {\n\t\t\t_id\n\t\t\tmemberId\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateArticle($input: BoardArticleInput!) {\n\t\tcreateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleTitle\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateArticle($input: BoardArticleInput!) {\n\t\tcreateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleTitle\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateArticle($input: BoardArticleUpdate!) {\n\t\tupdateBoardArticle(input: $input) {\n\t\t\t_id\n\t\t\tarticleStatus\n\t\t\tarticleCategory\n\t\t\tarticleTitle\n\t\t\tarticleContent\n\t\t\tarticleImage\n\t\t\tupdatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UploadArticleImage($file: Upload!) {\n\t\timageUploader(file: $file, target: \"article\")\n\t}\n"): (typeof documents)["\n\tmutation UploadArticleImage($file: Upload!) {\n\t\timageUploader(file: $file, target: \"article\")\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CreatorCard on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRank\n\t\tmemberProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t}\n"): (typeof documents)["\n\tfragment CreatorCard on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRank\n\t\tmemberProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorsList($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorsList($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CreatorCard\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment CatalogCreator on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRankPosition\n\t\tmemberActiveProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t\tmemberCategories\n\t\tmemberTopProducts {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t}\n\t\tmeFollowed {\n\t\t\tfollowerId\n\t\t\tfollowingId\n\t\t\tmyFollowing\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment CatalogCreator on Member {\n\t\t_id\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberDesc\n\t\tmemberRankPosition\n\t\tmemberActiveProducts\n\t\tmemberFollowers\n\t\tmemberLikes\n\t\tmemberCategories\n\t\tmemberTopProducts {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t\tproductCategory\n\t\t\tproductPricing\n\t\t\tproductPrice\n\t\t\tproductCurrency\n\t\t}\n\t\tmeFollowed {\n\t\t\tfollowerId\n\t\t\tfollowingId\n\t\t\tmyFollowing\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorsCatalog($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogCreator\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorsCatalog($input: CreatorsInquiry!) {\n\t\tgetCreators(input: $input) {\n\t\t\tlist {\n\t\t\t\t...CatalogCreator\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorFacets($input: CRISearch!) {\n\t\tgetCreatorFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t\twithoutAgents\n\t\t\tfollowing\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorFacets($input: CRISearch!) {\n\t\tgetCreatorFacets(input: $input) {\n\t\t\tcategories {\n\t\t\t\tvalue\n\t\t\t\tcount\n\t\t\t}\n\t\t\tall\n\t\t\twithoutAgents\n\t\t\tfollowing\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorsHeroStats {\n\t\tgetCreatorStats {\n\t\t\tcreators\n\t\t\tagents\n\t\t\tfaces {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberCategories\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorsHeroStats {\n\t\tgetCreatorStats {\n\t\t\tcreators\n\t\t\tagents\n\t\t\tfaces {\n\t\t\t\t_id\n\t\t\t\tmemberNick\n\t\t\t\tmemberFullName\n\t\t\t\tmemberImage\n\t\t\t\tmemberCategories\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MemberProfile($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberRank\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tmemberLikes\n\t\t\tmemberViews\n\t\t\tcreatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MemberProfile($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberType\n\t\t\tmemberStatus\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberRank\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tmemberLikes\n\t\t\tmemberViews\n\t\t\tcreatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MemberViewer($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberViews\n\t\t\tmemberTelegram\n\t\t\tmeFollowed {\n\t\t\t\tfollowingId\n\t\t\t\tfollowerId\n\t\t\t\tmyFollowing\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MemberViewer($memberId: String!) {\n\t\tgetMember(memberId: $memberId) {\n\t\t\t_id\n\t\t\tmemberViews\n\t\t\tmemberTelegram\n\t\t\tmeFollowed {\n\t\t\t\tfollowingId\n\t\t\t\tfollowerId\n\t\t\t\tmyFollowing\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery CreatorStats {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberTelegram\n\t\t\tmemberProducts\n\t\t\tmemberArticles\n\t\t\tmemberViews\n\t\t\tmemberLikes\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tcreatedAt\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery CreatorStats {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t\tmemberDesc\n\t\t\tmemberTelegram\n\t\t\tmemberProducts\n\t\t\tmemberArticles\n\t\t\tmemberViews\n\t\t\tmemberLikes\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t\tcreatedAt\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery ProfileVisitors($input: OrdinaryInquiry!) {\n\t\tgetProfileVisitors(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tvisitedAt\n\t\t\t\tvisitor {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberType\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberFollowers\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t\tprivateCount\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery ProfileVisitors($input: OrdinaryInquiry!) {\n\t\tgetProfileVisitors(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tvisitedAt\n\t\t\t\tvisitor {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberType\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t\tmemberFollowers\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t\tprivateCount\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment FollowMember on Member {\n\t\t_id\n\t\tmemberType\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberFollowers\n\t}\n"): (typeof documents)["\n\tfragment FollowMember on Member {\n\t\t_id\n\t\tmemberType\n\t\tmemberNick\n\t\tmemberFullName\n\t\tmemberImage\n\t\tmemberFollowers\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation Subscribe($memberId: String!) {\n\t\tsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation Subscribe($memberId: String!) {\n\t\tsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation Unsubscribe($memberId: String!) {\n\t\tunsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation Unsubscribe($memberId: String!) {\n\t\tunsubscribe(input: $memberId) {\n\t\t\t_id\n\t\t\tfollowingId\n\t\t\tfollowerId\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyFollowingIds($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyFollowingIds($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Followers($input: FollowInquiry!) {\n\t\tgetMemberFollowers(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowerId\n\t\t\t\tfollowerData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Followers($input: FollowInquiry!) {\n\t\tgetMemberFollowers(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowerId\n\t\t\t\tfollowerData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery Followings($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t\tfollowingData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery Followings($input: FollowInquiry!) {\n\t\tgetMemberFollowings(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tfollowingId\n\t\t\t\tfollowingData {\n\t\t\t\t\t...FollowMember\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment HomeAgent on Product {\n\t\t...AgentCard\n\t}\n"): (typeof documents)["\n\tfragment HomeAgent on Product {\n\t\t...AgentCard\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery HomeAgents($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...HomeAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery HomeAgents($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t...HomeAgent\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment NotificationFields on Notification {\n\t\t_id\n\t\tnotificationType\n\t\tnotificationStatus\n\t\tnotificationGroup\n\t\tnotificationTitle\n\t\tnotificationDesc\n\t\tauthorId\n\t\treceiverId\n\t\tproductId\n\t\tbriefId\n\t\tarticleId\n\t\tcreatedAt\n\t\tauthorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment NotificationFields on Notification {\n\t\t_id\n\t\tnotificationType\n\t\tnotificationStatus\n\t\tnotificationGroup\n\t\tnotificationTitle\n\t\tnotificationDesc\n\t\tauthorId\n\t\treceiverId\n\t\tproductId\n\t\tbriefId\n\t\tarticleId\n\t\tcreatedAt\n\t\tauthorData {\n\t\t\t_id\n\t\t\tmemberNick\n\t\t\tmemberFullName\n\t\t\tmemberImage\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery NotificationUnreadCount {\n\t\tgetNotificationUnreadCount\n\t}\n"): (typeof documents)["\n\tquery NotificationUnreadCount {\n\t\tgetNotificationUnreadCount\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyNotifications($input: NotificationsInquiry!) {\n\t\tgetMyNotifications(input: $input) {\n\t\t\tlist {\n\t\t\t\t...NotificationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyNotifications($input: NotificationsInquiry!) {\n\t\tgetMyNotifications(input: $input) {\n\t\t\tlist {\n\t\t\t\t...NotificationFields\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation MarkNotificationRead($notificationId: String!) {\n\t\tmarkNotificationRead(notificationId: $notificationId) {\n\t\t\t_id\n\t\t\tnotificationStatus\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation MarkNotificationRead($notificationId: String!) {\n\t\tmarkNotificationRead(notificationId: $notificationId) {\n\t\t\t_id\n\t\t\tnotificationStatus\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation MarkAllNotificationsRead {\n\t\tmarkAllNotificationsRead\n\t}\n"): (typeof documents)["\n\tmutation MarkAllNotificationsRead {\n\t\tmarkAllNotificationsRead\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment OfferFields on Offer {\n\t\t_id\n\t\tbriefId\n\t\tcreatorId\n\t\tofferStatus\n\t\tofferCloseReason\n\t\tofferPrice\n\t\tofferCurrency\n\t\tofferDeliveryDays\n\t\tofferMessage\n\t\tsentAt\n\t\texpiresAt\n\t\tclosedAt\n\t\tproductData {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t}\n\t}\n"): (typeof documents)["\n\tfragment OfferFields on Offer {\n\t\t_id\n\t\tbriefId\n\t\tcreatorId\n\t\tofferStatus\n\t\tofferCloseReason\n\t\tofferPrice\n\t\tofferCurrency\n\t\tofferDeliveryDays\n\t\tofferMessage\n\t\tsentAt\n\t\texpiresAt\n\t\tclosedAt\n\t\tproductData {\n\t\t\t_id\n\t\t\tproductTitle\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateOffer($input: OfferInput!) {\n\t\tcreateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateOffer($input: OfferInput!) {\n\t\tcreateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateOffer($input: OfferUpdate!) {\n\t\tupdateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateOffer($input: OfferUpdate!) {\n\t\tupdateOffer(input: $input) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation WithdrawOffer($offerId: String!) {\n\t\twithdrawOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation WithdrawOffer($offerId: String!) {\n\t\twithdrawOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation AcceptOffer($offerId: String!) {\n\t\tacceptOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation AcceptOffer($offerId: String!) {\n\t\tacceptOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeclineOffer($offerId: String!) {\n\t\tdeclineOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation DeclineOffer($offerId: String!) {\n\t\tdeclineOffer(offerId: $offerId) {\n\t\t\t...OfferFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery BriefOffers($input: BriefOffersInquiry!) {\n\t\tgetBriefOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tinvited\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery BriefOffers($input: BriefOffersInquiry!) {\n\t\tgetBriefOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tinvited\n\t\t\t\tcreatorData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t\tmemberFullName\n\t\t\t\t\tmemberImage\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyOffers($input: MyOffersInquiry!) {\n\t\tgetMyOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tmemberData {\n\t\t\t\t\t\t_id\n\t\t\t\t\t\tmemberNick\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyOffers($input: MyOffersInquiry!) {\n\t\tgetMyOffers(input: $input) {\n\t\t\tlist {\n\t\t\t\t...OfferFields\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tmemberData {\n\t\t\t\t\t\t_id\n\t\t\t\t\t\tmemberNick\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery MyInvites($input: OrdinaryInquiry!) {\n\t\tgetMyInvites(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tcreatedAt\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tbriefBudget\n\t\t\t\t\tbriefCurrency\n\t\t\t\t\tbriefOffers\n\t\t\t\t}\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery MyInvites($input: OrdinaryInquiry!) {\n\t\tgetMyInvites(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tcreatedAt\n\t\t\t\tbriefData {\n\t\t\t\t\t_id\n\t\t\t\t\tbriefTitle\n\t\t\t\t\tbriefStatus\n\t\t\t\t\tbriefBudget\n\t\t\t\t\tbriefCurrency\n\t\t\t\t\tbriefOffers\n\t\t\t\t}\n\t\t\t\tuserData {\n\t\t\t\t\t_id\n\t\t\t\t\tmemberNick\n\t\t\t\t}\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OfferBriefs($input: MyBriefsInquiry!) {\n\t\tgetMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefOffers\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OfferBriefs($input: MyBriefsInquiry!) {\n\t\tgetMyBriefs(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tbriefTitle\n\t\t\t\tbriefStatus\n\t\t\t\tbriefOffers\n\t\t\t\tcreatedAt\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation InviteCreator($briefId: String!, $creatorId: String!) {\n\t\tinviteCreator(briefId: $briefId, creatorId: $creatorId) {\n\t\t\t_id\n\t\t\tbriefId\n\t\t\tcreatorId\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation InviteCreator($briefId: String!, $creatorId: String!) {\n\t\tinviteCreator(briefId: $briefId, creatorId: $creatorId) {\n\t\t\t_id\n\t\t\tbriefId\n\t\t\tcreatorId\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery OfferAgents {\n\t\tgetCreatorProducts(input: { page: 1, limit: 50, search: { productStatus: ACTIVE } }) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery OfferAgents {\n\t\tgetCreatorProducts(input: { page: 1, limit: 50, search: { productStatus: ACTIVE } }) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DevApiProducts($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery DevApiProducts($input: ProductsInquiry!) {\n\t\tgetProducts(input: $input) {\n\t\t\tlist {\n\t\t\t\t_id\n\t\t\t\tproductTitle\n\t\t\t\tproductCategory\n\t\t\t\tproductPricing\n\t\t\t\tproductPrice\n\t\t\t\tproductLikes\n\t\t\t\tproductViews\n\t\t\t}\n\t\t\tmetaCounter {\n\t\t\t\ttotal\n\t\t\t}\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery RecoveryStatus {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery RecoveryStatus {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberPhoneVerified\n\t\t\tmemberEmailVerified\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery DashboardNavCounts {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t}\n\t\t# D-49: the Messages badge\n\t\tchatUnread: getChatUnreadCount\n\t}\n"): (typeof documents)["\n\tquery DashboardNavCounts {\n\t\tgetMe {\n\t\t\t_id\n\t\t\tmemberProducts\n\t\t\tmemberBriefs\n\t\t\tmemberArticles\n\t\t\tmemberFollowers\n\t\t\tmemberFollowings\n\t\t}\n\t\t# D-49: the Messages badge\n\t\tchatUnread: getChatUnreadCount\n\t}\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;