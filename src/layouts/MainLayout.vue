<template>
	<div class="main-layout">
		<div v-if="sidebarOpen" class="sidebar-overlay" @click="sidebarOpen = false"></div>

		<aside class="sidebar" :class="{ 'sidebar--open': sidebarOpen }">
			<div class="sidebar__logo">
				<div class="brand-mark">
					<el-icon :size="20"><Grid /></el-icon>
				</div>
				<div class="brand-text">
					<h3>{{ APP_NAME }}</h3>
					<p>{{ APP_TAGLINE }}</p>
				</div>
				<button type="button" class="sidebar-close" aria-label="关闭菜单" @click="sidebarOpen = false">
					<el-icon><Close /></el-icon>
				</button>
			</div>

			<nav class="sidebar__nav">
				<template v-for="group in NAV_GROUPS" :key="group.id">
					<span class="nav-label">{{ group.label }}</span>
					<el-menu
						:default-active="activeMenu"
						class="menu"
						@select="onMenuSelect"
						background-color="transparent"
						:text-color="menuTextColor"
						:active-text-color="menuActiveColor"
					>
						<el-menu-item v-for="item in group.items" :key="item.key" :index="item.key">
							<el-icon><component :is="resolveNavIcon(item.icon)" /></el-icon>
							<span>{{ item.title }}</span>
						</el-menu-item>
					</el-menu>
				</template>
			</nav>
		</aside>

		<div class="main-panel">
			<header class="header">
				<div class="header-left">
					<button type="button" class="menu-toggle" aria-label="打开菜单" @click="sidebarOpen = true">
						<el-icon :size="20"><Menu /></el-icon>
					</button>
					<div class="header-titles">
						<el-breadcrumb separator="/">
							<el-breadcrumb-item :to="{ path: '/home/dashboard' }">首页</el-breadcrumb-item>
							<el-breadcrumb-item v-if="breadcrumbGroup">{{ breadcrumbGroup }}</el-breadcrumb-item>
							<el-breadcrumb-item>{{ pageTitle }}</el-breadcrumb-item>
						</el-breadcrumb>
						<h2>{{ pageTitle }}</h2>
					</div>
				</div>
				<div class="header-right">
					<AppearanceSwitcher compact />
					<el-button class="header-icon-btn" circle :icon="Bell" />
					<div class="user-card">
						<div class="user-avatar">{{ avatarLetter }}</div>
						<div class="user-info">
							<span class="user-name">{{ userStore.userInfo?.username || '用户' }}</span>
							<button type="button" class="user-logout" @click="logout">
								退出
								<el-icon><SwitchButton /></el-icon>
							</button>
						</div>
					</div>
				</div>
			</header>

			<main class="main-scroll">
				<router-view />
			</main>
		</div>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useThemeStore } from '../stores/theme'
import { APP_NAME, APP_TAGLINE, NAV_GROUPS } from '../constants/navigation'
import { resolveNavIcon } from '../constants/icons'
import AppearanceSwitcher from '../components/AppearanceSwitcher.vue'
import { Bell, SwitchButton, Menu, Close, Grid } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const themeStore = useThemeStore()

const sidebarOpen = ref(false)

const menuTextColor = computed(() => (themeStore.isDark ? '#94a3b8' : '#64748b'))
const menuActiveColor = computed(() => 'var(--primary)')

const activeMenu = computed(() => route.path.replace('/home/', ''))

const avatarLetter = computed(() => {
	const name = userStore.userInfo?.username || 'U'
	return name.charAt(0).toUpperCase()
})

const pageTitle = computed(() => route.meta?.title || '工作台')

const breadcrumbGroup = computed(() => {
	const group = route.meta?.group
	return group === 'files' ? '文件中心' : ''
})

const onMenuSelect = (key) => {
	router.push(`/home/${key}`)
	sidebarOpen.value = false
}

const logout = () => {
	userStore.logout()
	router.push('/login')
}
</script>

<style scoped>
.main-layout {
	display: flex;
	height: 100vh;
	overflow: hidden;
	background: var(--bg);
}

.sidebar-overlay {
	display: none;
}

.sidebar {
	flex-shrink: 0;
	width: 248px;
	height: 100vh;
	display: flex;
	flex-direction: column;
	background: var(--sidebar-bg);
	border-right: 1px solid var(--border);
	overflow: hidden;
}

.sidebar__logo {
	flex-shrink: 0;
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 20px 16px 16px;
}

.brand-mark {
	width: 40px;
	height: 40px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: var(--radius-sm);
	background: linear-gradient(135deg, var(--primary), var(--secondary));
	color: #fff;
}

.brand-text h3 {
	margin: 0;
	font-size: 16px;
	font-weight: 700;
	color: var(--text);
}

.brand-text p {
	margin: 2px 0 0;
	font-size: 11px;
	color: var(--text-subtle);
}

.sidebar-close {
	display: none;
	margin-left: auto;
	padding: 6px;
	border: none;
	background: transparent;
	color: var(--text-muted);
	cursor: pointer;
}

.sidebar__nav {
	flex: 1;
	overflow-y: auto;
	overflow-x: hidden;
	padding: 0 12px 20px;
}

.nav-label {
	display: block;
	padding: 14px 10px 6px;
	font-size: 11px;
	font-weight: 600;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: var(--text-subtle);
}

.menu {
	border: none;
	margin-bottom: 4px;
}

.menu :deep(.el-menu-item) {
	height: 42px;
	line-height: 42px;
	margin-bottom: 2px;
	border-radius: var(--radius-sm);
	font-size: 14px;
	cursor: pointer;
}

.menu :deep(.el-menu-item:hover) {
	background: var(--primary-soft);
}

.menu :deep(.el-menu-item.is-active) {
	background: var(--primary-soft);
	font-weight: 600;
}

.menu :deep(.el-icon) {
	margin-right: 8px;
}

.main-panel {
	flex: 1;
	display: flex;
	flex-direction: column;
	min-width: 0;
	height: 100vh;
	overflow: hidden;
}

.header {
	flex-shrink: 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 14px 24px;
	background: var(--header-bg);
	backdrop-filter: blur(12px);
	border-bottom: 1px solid var(--border);
	z-index: 10;
}

.header-left {
	display: flex;
	align-items: center;
	gap: 12px;
	min-width: 0;
}

.menu-toggle {
	display: none;
	padding: 8px;
	border: 1px solid var(--border);
	border-radius: var(--radius-sm);
	background: var(--surface);
	color: var(--text);
	cursor: pointer;
}

.header-titles {
	min-width: 0;
}

.header-titles :deep(.el-breadcrumb__inner) {
	font-size: 12px;
	color: var(--text-subtle);
}

.header-titles h2 {
	margin: 4px 0 0;
	font-size: 20px;
	font-weight: 700;
	color: var(--text);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.header-right {
	display: flex;
	align-items: center;
	gap: 12px;
	flex-shrink: 0;
}

.header-icon-btn {
	border: 1px solid var(--border);
	background: var(--surface);
	cursor: pointer;
}

.user-card {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 6px 12px 6px 6px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-md);
}

.user-avatar {
	width: 34px;
	height: 34px;
	border-radius: 50%;
	background: linear-gradient(135deg, var(--primary), #8b5cf6);
	color: #fff;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 14px;
	font-weight: 700;
}

.user-info {
	display: none;
}

.user-name {
	font-size: 13px;
	font-weight: 600;
	color: var(--text);
}

.user-logout {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	padding: 0;
	border: none;
	background: none;
	font-size: 12px;
	color: var(--text-subtle);
	cursor: pointer;
}

.user-logout:hover {
	color: var(--primary);
}

.main-scroll {
	flex: 1;
	overflow-y: auto;
	overflow-x: hidden;
	padding: 24px;
	-webkit-overflow-scrolling: touch;
}

@media (min-width: 768px) {
	.user-info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
}

@media (max-width: 900px) {
	.sidebar-overlay {
		display: block;
		position: fixed;
		inset: 0;
		z-index: 998;
		background: var(--overlay);
	}

	.sidebar {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 999;
		transform: translateX(-100%);
		transition: transform 0.25s ease;
		box-shadow: var(--shadow-lg);
	}

	.sidebar--open {
		transform: translateX(0);
	}

	.sidebar-close {
		display: flex;
	}

	.menu-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.main-scroll {
		padding: 16px;
	}

	.header {
		padding: 12px 16px;
	}
}

@media (max-width: 480px) {
	.header-right .header-icon-btn {
		display: none;
	}
}
</style>
