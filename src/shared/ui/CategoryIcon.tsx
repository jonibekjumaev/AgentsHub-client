import {
	AppsOutlined as AppsOutlinedIcon,
	AutoModeOutlined as AutoModeOutlinedIcon,
	BarChartOutlined as BarChartOutlinedIcon,
	CampaignOutlined as CampaignOutlinedIcon,
	ChatBubbleOutline as ChatBubbleOutlineIcon,
	EditNoteOutlined as EditNoteOutlinedIcon,
	SchoolOutlined as SchoolOutlinedIcon,
	TrackChangesOutlined as TrackChangesOutlinedIcon,
} from '@mui/icons-material';
import { Box } from '@mui/material';
import type { AgentCategory } from '@/gql/enums';
import { home } from '@/theme/tokens';

/** Category icon: the same picture for a category everywhere (home, agents catalog). Decorative. */
export const CategoryIcon = ({ category, size = 24 }: { category: AgentCategory; size?: number }) => {
	const sx = { fontSize: size } as const;
	switch (category) {
		case 'CUSTOMER_SUPPORT':
			return <ChatBubbleOutlineIcon aria-hidden="true" sx={sx} />;
		case 'SALES':
			return <TrackChangesOutlinedIcon aria-hidden="true" sx={sx} />;
		case 'MARKETING':
			return <CampaignOutlinedIcon aria-hidden="true" sx={sx} />;
		case 'CONTENT':
			return <EditNoteOutlinedIcon aria-hidden="true" sx={sx} />;
		case 'DATA_ANALYSIS':
			return <BarChartOutlinedIcon aria-hidden="true" sx={sx} />;
		case 'AUTOMATION':
			return <AutoModeOutlinedIcon aria-hidden="true" sx={sx} />;
		case 'EDUCATION':
			return <SchoolOutlinedIcon aria-hidden="true" sx={sx} />;
		default:
			return <AppsOutlinedIcon aria-hidden="true" sx={sx} />;
	}
};

/** [tint, icon color] of a category. */
export const categoryTint = (category: AgentCategory) => home.categories[category];

type CategoryBadgeProps = { category: AgentCategory; size?: number; iconSize?: number; radius?: string };

/**
 * The category icon on its tint in a square: an agent's picture everywhere it is shown (cards, rows, thumbnails),
 * since agents have no images (D-61). Decorative: the agent's title is always next to it.
 */
export const CategoryBadge = ({ category, size = 40, iconSize = 21, radius = '11px' }: CategoryBadgeProps) => {
	const [tint, ink] = categoryTint(category);
	return (
		<Box
			aria-hidden="true"
			sx={{ flex: 'none', width: size, height: size, display: 'grid', placeItems: 'center', borderRadius: radius, bgcolor: tint, color: ink }}
		>
			<CategoryIcon category={category} size={iconSize} />
		</Box>
	);
};

