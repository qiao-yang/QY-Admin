<template>
	<div class="team-page">
		<div class="team-stats">
			<div v-for="s in teamStats" :key="s.label" class="team-stat">
				<span class="team-stat__value">{{ s.value }}</span>
				<span class="team-stat__label">{{ s.label }}</span>
			</div>
		</div>

		<div class="team-grid">
			<PageCard title="项目列表" subtitle="当前团队参与的项目">
				<ul class="project-list">
					<li v-for="p in projects" :key="p.id" class="project-item">
						<div class="project-item__head">
							<span class="project-name">{{ p.name }}</span>
							<el-tag size="small" :type="p.statusType">{{ p.status }}</el-tag>
						</div>
						<div class="project-progress">
							<div class="project-progress__bar" :style="{ width: p.progress + '%' }"></div>
						</div>
						<div class="project-meta">
							<span>{{ p.members }} 名成员</span>
							<span>进度 {{ p.progress }}%</span>
						</div>
					</li>
				</ul>
			</PageCard>

			<PageCard title="团队成员" subtitle="在线状态与角色">
				<ul class="member-list">
					<li v-for="m in members" :key="m.id" class="member-item">
						<div class="member-avatar">{{ m.name.charAt(0) }}</div>
						<div class="member-info">
							<span class="member-name">{{ m.name }}</span>
							<span class="member-role">{{ m.role }}</span>
						</div>
						<span class="member-status" :class="{ online: m.online }">
							{{ m.online ? '在线' : '离线' }}
						</span>
					</li>
				</ul>
			</PageCard>
		</div>
	</div>
</template>

<script setup>
import PageCard from '../components/PageCard.vue'

const teamStats = [
	{ label: '活跃项目', value: '8' },
	{ label: '团队成员', value: '24' },
	{ label: '本周完成任务', value: '47' }
]

const projects = [
	{ id: 1, name: '产品迭代 v3.0', status: '进行中', statusType: 'primary', progress: 68, members: 6 },
	{ id: 2, name: '市场春季活动', status: '进行中', statusType: 'primary', progress: 42, members: 4 },
	{ id: 3, name: '技术债务清理', status: '规划中', statusType: 'info', progress: 15, members: 3 },
	{ id: 4, name: '客户成功专项', status: '已交付', statusType: 'success', progress: 100, members: 5 }
]

const members = [
	{ id: 1, name: '张三', role: '产品经理', online: true },
	{ id: 2, name: '李四', role: '前端开发', online: true },
	{ id: 3, name: '王五', role: '后端开发', online: false },
	{ id: 4, name: '赵六', role: '设计师', online: true },
	{ id: 5, name: '钱七', role: '测试工程师', online: false }
]
</script>

<style scoped>
.team-page {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.team-stats {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 16px;
}

.team-stat {
	padding: 20px;
	text-align: center;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-md);
}

.team-stat__value {
	display: block;
	font-family: var(--font-heading);
	font-size: 28px;
	font-weight: 700;
	color: var(--primary);
}

.team-stat__label {
	font-size: 13px;
	color: var(--text-muted);
}

.team-grid {
	display: grid;
	grid-template-columns: 1.2fr 1fr;
	gap: 20px;
}

.project-list,
.member-list {
	list-style: none;
	margin: 0;
	padding: 0;
}

.project-item {
	padding: 16px 0;
	border-bottom: 1px solid var(--border);
}

.project-item:last-child {
	border-bottom: none;
	padding-bottom: 0;
}

.project-item__head {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
}

.project-name {
	font-weight: 600;
	color: var(--text);
}

.project-progress {
	height: 6px;
	background: var(--bg-muted);
	border-radius: 999px;
	overflow: hidden;
	margin-bottom: 8px;
}

.project-progress__bar {
	height: 100%;
	background: linear-gradient(90deg, var(--primary), var(--secondary));
	border-radius: 999px;
}

.project-meta {
	display: flex;
	justify-content: space-between;
	font-size: 12px;
	color: var(--text-subtle);
}

.member-item {
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 12px 0;
	border-bottom: 1px solid var(--border);
}

.member-item:last-child {
	border-bottom: none;
}

.member-avatar {
	width: 36px;
	height: 36px;
	border-radius: 50%;
	background: var(--primary-soft);
	color: var(--primary);
	display: flex;
	align-items: center;
	justify-content: center;
	font-weight: 600;
	font-size: 14px;
}

.member-info {
	flex: 1;
}

.member-name {
	display: block;
	font-size: 14px;
	font-weight: 500;
	color: var(--text);
}

.member-role {
	font-size: 12px;
	color: var(--text-subtle);
}

.member-status {
	font-size: 12px;
	color: var(--text-subtle);
}

.member-status.online {
	color: var(--success);
}

@media (max-width: 900px) {
	.team-grid {
		grid-template-columns: 1fr;
	}

	.team-stats {
		grid-template-columns: 1fr;
	}
}
</style>
