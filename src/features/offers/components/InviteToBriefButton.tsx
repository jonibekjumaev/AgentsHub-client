import { useId, useState } from 'react';
import NextLink from 'next/link';
import { useMutation, useQuery } from '@apollo/client';
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControlLabel,
	Link,
	Radio,
	RadioGroup,
	Skeleton,
	Typography,
} from '@mui/material';
import { MailOutline as MailOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { useAuth } from '@/auth';
import { BriefStatus } from '@/gql/enums';
import { getErrorMessages, toErrorKey } from '@/shared/lib/errors';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { useToast } from '@/shared/ui/toast';
import { home } from '@/theme/tokens';
import { InviteCreatorMutation, OfferBriefsQuery } from '../graphql/offers';
import { offerErrorKey } from '../lib/offerForm';
import { NEW_BRIEF_PATH } from '../lib/paths';

/** How many of the user's open briefs the picker lists (a user rarely has more open at once). */
const PICKER_LIMIT = 50;

/**
 * "Invite to a brief" on a creator's profile (§3.6a), for a signed-in ACTIVE USER only: pick one of your OPEN briefs,
 * and the creator sees the invite in their dashboard and on the brief. Inviting twice is not an error (D-48).
 */
export const InviteToBriefButton = ({ creatorId, nick }: { creatorId: string; nick: string }) => {
	const { t } = useTranslation(['offers', 'common', 'errors']);
	const { status, me } = useAuth();
	const toast = useToast();
	const id = useId();
	const [open, setOpen] = useState(false);
	const [briefId, setBriefId] = useState('');
	const isUser = status === 'member' && me?.memberType === 'USER' && me.memberStatus === 'ACTIVE';

	const briefs = useQuery(OfferBriefsQuery, {
		variables: { input: { page: 1, limit: PICKER_LIMIT, search: { briefStatus: BriefStatus.Open } } },
		skip: !open,
		fetchPolicy: 'cache-and-network',
	});
	const [invite, inviting] = useMutation(InviteCreatorMutation);

	if (!isUser) return null;

	const list = briefs.data?.getMyBriefs.list ?? [];
	const close = () => {
		setOpen(false);
		setBriefId('');
	};

	const onSubmit = async () => {
		if (!briefId) return;
		try {
			await invite({ variables: { briefId, creatorId } });
			toast.success(t('offers:invite.done', { nick }));
			close();
		} catch (error) {
			toast.error(t(offerErrorKey(getErrorMessages(error)) ?? toErrorKey(error)));
		}
	};

	return (
		<>
			<Button variant="outlined" fullWidth startIcon={<MailOutlineIcon />} onClick={() => setOpen(true)}>
				{t('offers:invite.button')}
			</Button>
			<Dialog
				open={open}
				onClose={inviting.loading ? undefined : close}
				aria-labelledby={`${id}-title`}
				fullWidth
				maxWidth="xs"
				PaperProps={{ sx: { borderRadius: home.radius.card } }}
			>
				<DialogTitle id={`${id}-title`} variant="h3" component="h2" sx={{ pt: 6, px: 6 }}>
					{t('offers:invite.title', { nick })}
				</DialogTitle>
				<DialogContent sx={{ px: 6 }}>
					{briefs.loading && !briefs.data ? (
						<Skeleton variant="rounded" height={96} aria-label={t('common:status.loading')} />
					) : list.length === 0 ? (
						<Typography sx={{ color: 'bodySoft', fontSize: 14 }}>
							{t('offers:invite.noBriefs')}{' '}
							<Link component={NextLink} href={NEW_BRIEF_PATH} sx={{ fontWeight: 700 }}>
								{t('offers:received.post')}
							</Link>
						</Typography>
					) : (
						<RadioGroup
							aria-label={t('offers:invite.pick')}
							value={briefId}
							onChange={(event) => setBriefId(event.target.value)}
						>
							{list.map((brief) => (
								<FormControlLabel
									key={brief._id}
									value={brief._id}
									control={<Radio />}
									label={brief.briefTitle}
									sx={{
										alignItems: 'flex-start',
										py: 1,
										'& .MuiFormControlLabel-label': { pt: 1.25, overflowWrap: 'anywhere' },
									}}
								/>
							))}
						</RadioGroup>
					)}
				</DialogContent>
				<DialogActions sx={{ px: 6, pb: 6, gap: 2 }}>
					<Button variant="outlined" onClick={close} disabled={inviting.loading}>
						{t('common:actions.cancel')}
					</Button>
					<SubmitButton loading={inviting.loading} disabled={!briefId} onClick={() => void onSubmit()}>
						{t('offers:invite.send')}
					</SubmitButton>
				</DialogActions>
			</Dialog>
		</>
	);
};
