import { useMutation, useQuery } from '@apollo/client';
import { Box, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import type { DraftAgentWithAiMutation as AgentResult, DraftBriefWithAiMutation as BriefResult } from '@/gql/graphql';
import { CategoryChip } from '@/shared/ui/CategoryChip';
import { radiusPx } from '@/theme/tokens';
import { AiWritingEnabledQuery, DraftAgentWithAiMutation, DraftBriefWithAiMutation } from '../graphql/aiWriting';
import { toAssistantLocale } from '../lib/assistant';
import { toAgentDraftInput, toBriefDraftInput, type AgentCurrent, type BriefCurrent } from '../lib/aiWriting';
import { AiWritingPanel } from './AiWritingPanel';

export type BriefDraft = NonNullable<BriefResult['draftBriefWithAi']['draft']>;
export type AgentDraft = NonNullable<AgentResult['draftAgentWithAi']['draft']>;

/** D-58: shown only when the API can write drafts. A failed check hides it; the form works without it. */
const useAiWritingEnabled = (): boolean => {
	const { data } = useQuery(AiWritingEnabledQuery, { fetchPolicy: 'cache-first' });
	return data?.aiWritingEnabled === true;
};

const DraftText = ({ title, body }: { title: string; body: string }) => (
	<>
		<Typography sx={{ fontWeight: 700, color: 'ink', fontSize: 17 }}>{title}</Typography>
		<Typography variant="body2" sx={{ mt: 2, color: 'body', whiteSpace: 'pre-line' }}>
			{body}
		</Typography>
	</>
);

type BriefAiWritingProps = {
	/** Read when a draft is asked for, so the helper improves what is already written. */
	getCurrent: () => BriefCurrent;
	onUse: (draft: BriefDraft) => void;
};

/** "Write with AI" for the brief form (USER). */
export const BriefAiWriting = ({ getCurrent, onUse }: BriefAiWritingProps) => {
	const { locale } = useRouter();
	const enabled = useAiWritingEnabled();
	const [draftBrief] = useMutation(DraftBriefWithAiMutation);
	if (!enabled) return null;

	return (
		<AiWritingPanel<BriefDraft>
			kind="brief"
			generate={async (notes) => {
				const { data } = await draftBrief({
					variables: { input: toBriefDraftInput(notes, getCurrent(), toAssistantLocale(locale)) },
				});
				if (!data) throw new Error('No draft result');
				return data.draftBriefWithAi;
			}}
			renderDraft={(draft) => (
				<>
					<Box sx={{ mb: 2 }}>
						<CategoryChip category={draft.briefCategory} />
					</Box>
					<DraftText title={draft.briefTitle} body={draft.briefContent} />
				</>
			)}
			onUse={onUse}
		/>
	);
};

type AgentAiWritingProps = {
	getCurrent: () => AgentCurrent;
	onUse: (draft: AgentDraft) => void;
};

/** "Write with AI" for the agent form (CREATOR). Images, pricing and the demo link stay the creator's. */
export const AgentAiWriting = ({ getCurrent, onUse }: AgentAiWritingProps) => {
	const { t } = useTranslation('common');
	const { locale } = useRouter();
	const enabled = useAiWritingEnabled();
	const [draftAgent] = useMutation(DraftAgentWithAiMutation);
	if (!enabled) return null;

	return (
		<AiWritingPanel<AgentDraft>
			kind="agent"
			generate={async (notes) => {
				const { data } = await draftAgent({
					variables: { input: toAgentDraftInput(notes, getCurrent(), toAssistantLocale(locale)) },
				});
				if (!data) throw new Error('No draft result');
				return data.draftAgentWithAi;
			}}
			renderDraft={(draft) => (
				<>
					<Box sx={{ mb: 2 }}>
						<CategoryChip category={draft.productCategory} />
					</Box>
					<DraftText title={draft.productTitle} body={draft.productDesc} />
					{draft.productTags.length > 0 && (
						<Stack
							direction="row"
							spacing={1.5}
							useFlexGap
							flexWrap="wrap"
							sx={{ mt: 3 }}
							aria-label={t('common:assistant.writing.tags')}
						>
							{draft.productTags.map((tag) => (
								<Typography
									key={tag}
									component="span"
									sx={{
										px: 2,
										py: 0.5,
										fontSize: 12,
										fontWeight: 600,
										color: 'bodySoft',
										bgcolor: 'ground',
										borderRadius: radiusPx.pill,
									}}
								>
									#{tag}
								</Typography>
							))}
						</Stack>
					)}
				</>
			)}
			onUse={onUse}
		/>
	);
};
