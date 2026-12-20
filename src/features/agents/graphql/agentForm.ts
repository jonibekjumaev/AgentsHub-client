import { graphql } from '@/gql';

/**
 * The agent to edit, asked for with the token: the API also returns the owner's PAUSED agent (D-16).
 * It returns other creators' ACTIVE agents too, so the page compares memberId with the signed-in member.
 */
export const OwnerAgentQuery = graphql(`
	query OwnerAgent($productId: String!) {
		getProduct(productId: $productId) {
			_id
			memberId
			productStatus
			productTitle
			productCategory
			productPricing
			productPrice
			productCurrency
			productDemoUrl
			productTags
			productImages
			productDesc
			productLikes
			productViews
			updatedAt
		}
	}
`);

export const CreateAgentMutation = graphql(`
	mutation CreateAgent($input: ProductInput!) {
		createProduct(input: $input) {
			_id
			productTitle
			productStatus
		}
	}
`);

/** Returns the stored values (tags come back trimmed, lowercased, de-duplicated by the API). */
export const UpdateAgentMutation = graphql(`
	mutation UpdateAgent($input: ProductUpdate!) {
		updateProduct(input: $input) {
			_id
			productStatus
			productTitle
			productCategory
			productPricing
			productPrice
			productCurrency
			productDemoUrl
			productTags
			productImages
			productDesc
			updatedAt
		}
	}
`);

/** The create/edit form's image step (D-74): at most productImagesMaxCount (5) images, "product" target. */
export const UploadAgentImagesMutation = graphql(`
	mutation UploadAgentImages($files: [Upload!]!) {
		imagesUploader(files: $files, target: "product")
	}
`);
