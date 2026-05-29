/** 应用品牌信息 */
export const APP_NAME = 'QY-ADMIN'
export const APP_TAGLINE = '协作工作台'

/**
 * 侧栏导航分组（路由 key 与 pages 目录下页面一一对应）
 * icon 为 @element-plus/icons-vue 组件名
 */
export const NAV_GROUPS = [
	{
		id: 'overview',
		label: '概览',
		items: [{ key: 'dashboard', title: '工作台', icon: 'House' }]
	},
	{
		id: 'collab',
		label: '协作',
		items: [
			{ key: 'team', title: '团队协作', icon: 'User' },
			{ key: 'analytics', title: '数据洞察', icon: 'TrendCharts' }
		]
	},
	{
		id: 'files',
		label: '文件中心',
		items: [
			{ key: 'upload', title: '文件上传', icon: 'UploadFilled', group: 'files' },
			{ key: 'files', title: '文件管理', icon: 'Document', group: 'files' }
		]
	},
	{
		id: 'system',
		label: '系统',
		items: [{ key: 'settings', title: '系统设置', icon: 'Setting' }]
	}
]

/** 扁平导航项 */
export const NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items)

/** 工作台快捷入口（排除当前页 dashboard） */
export const QUICK_LINKS = NAV_ITEMS.filter((item) => item.key !== 'dashboard')

/** 根据路由 key 获取页面标题与分组 */
export function getNavMeta(key) {
	const item = NAV_ITEMS.find((i) => i.key === key)
	if (!item) return { title: '工作台', group: '' }
	return { title: item.title, group: item.group || '' }
}

/** 路由 name 映射（PascalCase） */
export const ROUTE_NAMES = {
	dashboard: 'Dashboard',
	upload: 'Upload',
	files: 'Files',
	team: 'Team',
	analytics: 'Analytics',
	settings: 'Settings'
}

/** 页面懒加载映射 */
export const PAGE_LOADERS = {
	dashboard: () => import('../pages/Dashboard.vue'),
	upload: () => import('../pages/Upload.vue'),
	files: () => import('../pages/Files.vue'),
	team: () => import('../pages/Team.vue'),
	analytics: () => import('../pages/Analytics.vue'),
	settings: () => import('../pages/Settings.vue')
}
