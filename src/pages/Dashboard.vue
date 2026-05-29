<template>
	<div class="dashboard">
		<!-- 欢迎 + 快捷入口（仅真实路由） -->
		<section class="hero-card">
			<div class="hero-card__main">
				<p class="hero-greeting">你好，{{ username }}</p>
				<h1>工作台</h1>
				<p class="hero-desc">
					你有 <strong>{{ pendingCount }}</strong> 项待办待处理
				</p>
			</div>
			<nav class="quick-nav" aria-label="快捷入口">
				<button
					v-for="link in QUICK_LINKS"
					:key="link.key"
					type="button"
					class="quick-link"
					@click="router.push(`/home/${link.key}`)"
				>
					<span class="quick-link__icon">
						<el-icon :size="18"><component :is="resolveNavIcon(link.icon)" /></el-icon>
					</span>
					<span class="quick-link__text">{{ link.title }}</span>
				</button>
			</nav>
		</section>

		<!-- 数据概览 -->
		<section class="stats-row" aria-label="数据概览">
			<div v-for="item in stats" :key="item.key" class="stat-item">
				<div class="stat-item__icon" :class="`stat-item__icon--${item.tone}`">
					<el-icon :size="20"><component :is="item.icon" /></el-icon>
				</div>
				<div>
					<span class="stat-item__label">{{ item.label }}</span>
					<span class="stat-item__value">{{ item.value }}</span>
				</div>
			</div>
		</section>

		<!-- 待办 + 动态 -->
		<div class="content-grid">
			<section class="panel">
				<div class="panel__head">
					<h2>我的待办</h2>
					<el-button text type="primary" @click="router.push('/home/team')">
						全部
						<el-icon class="el-icon--right"><ArrowRight /></el-icon>
					</el-button>
				</div>
				<ul class="todo-list">
					<li v-for="task in todos" :key="task.id" class="todo-row">
						<el-checkbox v-model="task.done" />
						<div class="todo-row__body">
							<span class="todo-title" :class="{ done: task.done }">{{ task.title }}</span>
							<span class="todo-meta">{{ task.project }} · {{ task.due }}</span>
						</div>
						<el-tag size="small" :type="task.tagType" effect="plain">{{ task.priority }}</el-tag>
					</li>
				</ul>
			</section>

			<section class="panel">
				<div class="panel__head">
					<h2>最新动态</h2>
				</div>
				<ul class="feed-list">
					<li v-for="item in feed" :key="item.id" class="feed-row">
						<span class="feed-dot" :class="`feed-dot--${item.type}`"></span>
						<div>
							<p>{{ item.text }}</p>
							<time>{{ item.time }}</time>
						</div>
					</li>
				</ul>
			</section>
		</div>

		<!-- 文件中心 -->
		<section class="panel panel--files">
			<div class="panel__head">
				<div>
					<h2>最近文件</h2>
					<p class="panel__sub">文件中心</p>
				</div>
				<div class="panel__actions">
					<el-button type="primary" :icon="UploadFilled" @click="router.push('/home/upload')">
						上传
					</el-button>
					<el-button :icon="FolderOpened" @click="router.push('/home/files')">
						管理
					</el-button>
				</div>
			</div>
			<ul class="file-list">
				<li
					v-for="file in recentFiles"
					:key="file.id"
					class="file-row"
					@click="router.push('/home/files')"
				>
					<span class="file-row__icon"><el-icon><Document /></el-icon></span>
					<span class="file-row__name">{{ file.name }}</span>
					<span class="file-row__meta">{{ file.size }}</span>
					<span class="file-row__time">{{ file.time }}</span>
				</li>
			</ul>
		</section>
	</div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { QUICK_LINKS } from '../constants/navigation'
import { resolveNavIcon } from '../constants/icons'
import {
	ArrowRight,
	UploadFilled,
	FolderOpened,
	Document,
	User,
	TrendCharts,
	Folder,
	Calendar
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const username = computed(() => userStore.userInfo?.username || '用户')

const stats = [
	{ key: 'projects', label: '进行中项目', value: '12', icon: Folder, tone: 'primary' },
	{ key: 'tasks', label: '待办任务', value: '5', icon: Calendar, tone: 'secondary' },
	{ key: 'team', label: '团队成员', value: '36', icon: User, tone: 'success' },
	{ key: 'storage', label: '已用存储', value: '1.2 TB', icon: TrendCharts, tone: 'warning' }
]

const todos = reactive([
	{ id: 1, title: '完成 Q2 产品评审材料', project: '产品部', due: '今天 18:00', priority: '高', tagType: 'danger', done: false },
	{ id: 2, title: '同步设计稿至共享盘', project: '设计组', due: '明天', priority: '中', tagType: 'warning', done: false },
	{ id: 3, title: '审批新成员权限申请', project: '运维', due: '周三', priority: '中', tagType: 'warning', done: true }
])

const pendingCount = computed(() => todos.filter((t) => !t.done).length)

const feed = [
	{ id: 1, type: 'team', text: '张三完成了「产品迭代」任务', time: '10 分钟前' },
	{ id: 2, type: 'file', text: '设计稿.zip 已上传', time: '1 小时前' },
	{ id: 3, type: 'system', text: '系统维护通知：周六 02:00', time: '3 小时前' }
]

const recentFiles = [
	{ id: 1, name: '产品需求 v2.pdf', size: '4.2 MB', time: '今天 09:20' },
	{ id: 2, name: '宣传视频素材.mp4', size: '1.8 GB', time: '昨天' },
	{ id: 3, name: '团队合影.jpg', size: '2.1 MB', time: '昨天' }
]
</script>

<style scoped>
.dashboard {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

/* 欢迎区 */
.hero-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;
	flex-wrap: wrap;
	padding: 24px 28px;
	background: linear-gradient(135deg, var(--surface) 0%, var(--bg-accent) 100%);
	border: 1px solid var(--border);
	border-radius: var(--radius-lg);
}

.hero-greeting {
	margin: 0 0 4px;
	font-size: 14px;
	color: var(--text-muted);
}

.hero-card h1 {
	margin: 0 0 8px;
	font-size: 24px;
	font-weight: 700;
	color: var(--text);
}

.hero-desc {
	margin: 0;
	font-size: 14px;
	color: var(--text-subtle);
}

.hero-desc strong {
	color: var(--primary);
	font-weight: 600;
}

.quick-nav {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.quick-link {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 10px 16px;
	border: 1px solid var(--border);
	border-radius: var(--radius-sm);
	background: var(--surface);
	color: var(--text);
	font-size: 13px;
	font-weight: 500;
	cursor: pointer;
	transition: border-color var(--transition), background var(--transition), color var(--transition);
}

.quick-link:hover {
	border-color: var(--primary);
	background: var(--primary-soft);
	color: var(--primary);
}

.quick-link__icon {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	border-radius: 8px;
	background: var(--primary-soft);
	color: var(--primary);
}

/* 统计 */
.stats-row {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 14px;
}

.stat-item {
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 16px 18px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-md);
}

.stat-item__icon {
	width: 40px;
	height: 40px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: var(--radius-sm);
}

.stat-item__icon--primary { background: var(--primary-soft); color: var(--primary); }
.stat-item__icon--secondary { background: var(--secondary-soft); color: var(--secondary); }
.stat-item__icon--success { background: var(--success-soft); color: var(--success); }
.stat-item__icon--warning { background: var(--warning-soft); color: var(--warning); }

.stat-item__label {
	display: block;
	font-size: 12px;
	color: var(--text-muted);
}

.stat-item__value {
	display: block;
	font-size: 20px;
	font-weight: 700;
	color: var(--text);
	margin-top: 2px;
}

/* 双栏 */
.content-grid {
	display: grid;
	grid-template-columns: 1.2fr 1fr;
	gap: 20px;
}

.panel {
	padding: 20px 22px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-lg);
}

.panel__head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 16px;
}

.panel__head h2 {
	margin: 0;
	font-size: 16px;
	font-weight: 600;
	color: var(--text);
}

.panel__sub {
	margin: 4px 0 0;
	font-size: 12px;
	color: var(--text-subtle);
}

.panel__actions {
	display: flex;
	gap: 8px;
}

.panel__actions .el-button {
	cursor: pointer;
}

.todo-list,
.feed-list,
.file-list {
	list-style: none;
	margin: 0;
	padding: 0;
}

.todo-row,
.feed-row {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 12px 0;
	border-bottom: 1px solid var(--border);
}

.todo-row:last-child,
.feed-row:last-child {
	border-bottom: none;
	padding-bottom: 0;
}

.todo-row__body {
	flex: 1;
	min-width: 0;
}

.todo-title {
	display: block;
	font-size: 14px;
	font-weight: 500;
	color: var(--text);
}

.todo-title.done {
	text-decoration: line-through;
	color: var(--text-subtle);
}

.todo-meta {
	font-size: 12px;
	color: var(--text-subtle);
}

.feed-dot {
	flex-shrink: 0;
	width: 8px;
	height: 8px;
	margin-top: 4px;
	border-radius: 50%;
	align-self: flex-start;
}

.feed-dot--team { background: var(--primary); }
.feed-dot--file { background: var(--success); }
.feed-dot--system { background: var(--warning); }

.feed-row p {
	margin: 0 0 4px;
	font-size: 13px;
	color: var(--text);
	line-height: 1.45;
}

.feed-row time {
	font-size: 12px;
	color: var(--text-subtle);
}

/* 文件列表 */
.file-row {
	display: grid;
	grid-template-columns: auto 1fr auto auto;
	align-items: center;
	gap: 12px;
	padding: 12px 10px;
	border-radius: var(--radius-sm);
	cursor: pointer;
	transition: background var(--transition);
}

.file-row:hover {
	background: var(--bg-muted);
}

.file-row__icon {
	width: 36px;
	height: 36px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: var(--primary-soft);
	color: var(--primary);
	border-radius: var(--radius-sm);
}

.file-row__name {
	font-size: 14px;
	font-weight: 500;
	color: var(--text);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.file-row__meta,
.file-row__time {
	font-size: 12px;
	color: var(--text-subtle);
	white-space: nowrap;
}

@media (max-width: 1100px) {
	.stats-row {
		grid-template-columns: repeat(2, 1fr);
	}

	.content-grid {
		grid-template-columns: 1fr;
	}
}

@media (max-width: 640px) {
	.stats-row {
		grid-template-columns: 1fr;
	}

	.hero-card {
		padding: 20px;
	}

	.quick-nav {
		width: 100%;
	}

	.quick-link {
		flex: 1 1 calc(50% - 6px);
		justify-content: center;
	}

	.file-row {
		grid-template-columns: auto 1fr;
		grid-template-rows: auto auto;
	}

	.file-row__meta,
	.file-row__time {
		grid-column: 2;
	}
}
</style>
