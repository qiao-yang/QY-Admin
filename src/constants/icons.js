import {
	House,
	User,
	TrendCharts,
	UploadFilled,
	Document,
	Setting,
	Grid
} from '@element-plus/icons-vue'

/** 导航图标映射 */
export const NAV_ICON_MAP = {
	House,
	User,
	TrendCharts,
	UploadFilled,
	Document,
	Setting,
	Grid
}

export function resolveNavIcon(name) {
	return NAV_ICON_MAP[name] || House
}
