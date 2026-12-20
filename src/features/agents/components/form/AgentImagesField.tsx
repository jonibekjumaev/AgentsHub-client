import { useRef, useState } from 'react';
import Image from 'next/image';
import { useMutation } from '@apollo/client';
import { Box, Button, CircularProgress, FormHelperText, FormLabel, IconButton } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { useTranslation } from 'next-i18next';
import { toErrorKey } from '@/shared/lib/errors';
import { mediaUrl } from '@/shared/lib/media';
import { catalog, radiusPx } from '@/theme/tokens';
import { UploadAgentImagesMutation } from '../../graphql/agentForm';
import { IMAGES_MAX } from '../../lib/agentForm';

/** Same limits as the member avatar and article image (png / jpeg, ≤ 15 MB). */
const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
const IMAGE_MAX_BYTES = 15_000_000;

type AgentImagesFieldProps = {
	id: string;
	value: string[];
	onChange: (images: string[]) => void;
	/** Translated schema error. */
	error?: string;
};

/**
 * AgentForm's optional cover photos (D-74): at most IMAGES_MAX, uploaded in one request with
 * imagesUploader(target: "product"). The first is the cover CatalogCard shows on its catalog card; removing
 * and re-adding reorders them, since the API keeps the order it's sent.
 */
export const AgentImagesField = ({ id, value, onChange, error }: AgentImagesFieldProps) => {
	const { t } = useTranslation('agents');
	const fileInput = useRef<HTMLInputElement>(null);
	const [pickError, setPickError] = useState<string | null>(null);
	const [upload, uploadState] = useMutation(UploadAgentImagesMutation);
	const full = value.length >= IMAGES_MAX;
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;
	const shownError = pickError ?? error;

	const onPick = async (files: FileList | null) => {
		if (!files || files.length === 0) return;
		setPickError(null);
		const picked = Array.from(files).slice(0, Math.max(0, IMAGES_MAX - value.length));
		const invalidType = picked.find((file) => !IMAGE_TYPES.includes(file.type));
		if (invalidType) return setPickError(t('agents:form.images.type'));
		const tooLarge = picked.find((file) => file.size > IMAGE_MAX_BYTES);
		if (tooLarge) return setPickError(t('agents:form.images.size'));
		try {
			const { data } = await upload({ variables: { files: picked } });
			if (data) onChange([...value, ...data.imagesUploader]);
		} catch (err) {
			setPickError(t(toErrorKey(err)));
		}
	};

	return (
		<Box>
			<FormLabel htmlFor={id}>{t('agents:form.images.label')}</FormLabel>
			<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mt: 2 }}>
				{value.map((path, index) => (
					<Box
						key={path}
						sx={{ position: 'relative', width: 96, height: 96, flex: 'none', borderRadius: radiusPx.md, overflow: 'hidden', border: 1, borderColor: 'border', bgcolor: 'ground' }}
					>
						<Image src={mediaUrl(path) ?? ''} alt="" fill sizes="96px" style={{ objectFit: 'cover' }} />
						{index === 0 && (
							<Box
								component="span"
								sx={{ position: 'absolute', insetInline: 0, bottom: 0, py: 0.5, textAlign: 'center', fontSize: 10.5, fontWeight: 700, color: 'white', bgcolor: catalog.cardOverlay }}
							>
								{t('agents:form.images.cover')}
							</Box>
						)}
						<IconButton
							size="small"
							aria-label={t('agents:form.images.remove', { position: index + 1 })}
							onClick={() => onChange(value.filter((item) => item !== path))}
							sx={{ position: 'absolute', top: 2, right: 2, bgcolor: 'rgba(255, 255, 255, 0.85)', p: 0.5, '&:hover': { bgcolor: 'white' } }}
						>
							<CloseIcon sx={{ fontSize: 14 }} />
						</IconButton>
					</Box>
				))}
				<Button
					variant="outlined"
					onClick={() => fileInput.current?.click()}
					disabled={uploadState.loading || full}
					startIcon={uploadState.loading ? <CircularProgress size={16} color="inherit" /> : undefined}
					sx={{ width: 96, height: 96, flex: 'none', flexDirection: 'column', fontSize: 12, lineHeight: 1.3 }}
				>
					{t(value.length > 0 ? 'agents:form.images.addMore' : 'agents:form.images.add')}
				</Button>
			</Box>
			<input
				ref={fileInput}
				id={id}
				type="file"
				accept="image/png,image/jpeg"
				multiple
				hidden
				aria-label={t('agents:form.images.add')}
				aria-describedby={shownError ? `${errorId} ${hintId}` : hintId}
				onChange={(event) => {
					void onPick(event.target.files);
					event.target.value = '';
				}}
			/>
			<FormHelperText id={hintId} sx={{ mt: 1.5 }}>
				{full ? t('agents:form.images.full', { max: IMAGES_MAX }) : t('agents:form.images.hint', { max: IMAGES_MAX })}
			</FormHelperText>
			{shownError && (
				<FormHelperText id={errorId} error role="alert" sx={{ mt: 0.5 }}>
					{shownError}
				</FormHelperText>
			)}
		</Box>
	);
};
