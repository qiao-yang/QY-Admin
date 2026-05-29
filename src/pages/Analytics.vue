<template>
	<div class="analytics-page">
		<div class="metric-row">
			<div v-for="m in metrics" :key="m.label" class="metric-card">
				<span class="metric-card__label">{{ m.label }}</span>
				<span class="metric-card__value">{{ m.value }}</span>
				<span class="metric-card__change" :class="m.up ? 'up' : 'down'">
					<el-icon :size="12"><Top v-if="m.up" /><Bottom v-else /></el-icon>
					{{ m.change }}
				</span>
			</div>
		</div>

		<div class="analytics-grid">
			<PageCard title="业务趋势" subtitle="近 7 日关键指标">
				<div class="line-chart">
					<div v-for="(v, i) in trendData" :key="i" class="line-col">
						<div class="line-bar" :style="{ height: v + '%' }"></div>
						<span>{{ weekLabels[i] }}</span>
					</div>
				</div>
			</PageCard>

			<PageCard title="模块使用占比" subtitle="各功能访问分布">
				<ul class="usage-list">
					<li v-for="u in usageStats" :key="u.name">
						<div class="usage-head">
							<span>{{ u.name }}</span>
							<span>{{ u.percent }}%</span>
						</div>
						<div class="usage-bar">
							<div class="usage-bar__fill" :style="{ width: u.percent + '%', background: u.color }"></div>
						</div>
					</li>
				</ul>
			</PageCard>
		</div>

		<PageCard title="数据报表" subtitle="可导出与订阅的定期报告">
			<el-table :data="reports" stripe style="width: 100%">
				<el-table-column prop="name" label="报表名称" min-width="200" />
				<el-table-column prop="cycle" label="周期" width="100" />
				<el-table-column prop="updated" label="最近更新" width="160" />
				<el-table-column label="操作" width="140">
					<template #default>
						<el-button type="primary" link>查看</el-button>
						<el-button link>导出</el-button>
					</template>
				</el-table-column>
			</el-table>
		</PageCard>
	</div>
</template>

<script setup>
import PageCard from '../components/PageCard.vue'
import { Top, Bottom } from '@element-plus/icons-vue'

const metrics = [
	{ label: '日活跃用户', value: '1,248', change: '+12.3%', up: true },
	{ label: '任务完成率', value: '87%', change: '+3.1%', up: true },
	{ label: '平均响应时长', value: '1.2s', change: '-8%', up: false },
	{ label: '协作消息量', value: '3.6k', change: '+24%', up: true }
]

const weekLabels = ['一', '二', '三', '四', '五', '六', '日']
const trendData = [55, 72, 48, 85, 62, 90, 78]

const usageStats = [
	{ name: '工作台', percent: 32, color: 'var(--primary)' },
	{ name: '团队协作', percent: 26, color: 'var(--secondary)' },
	{ name: '文件中心', percent: 22, color: 'var(--success)' },
	{ name: '数据洞察', percent: 12, color: 'var(--warning)' },
	{ name: '系统设置', percent: 8, color: 'var(--text-subtle)' }
]

const reports = [
	{ name: '周活跃与留存', cycle: '每周', updated: '2026-05-25' },
	{ name: '文件存储用量', cycle: '每日', updated: '2026-05-26' },
	{ name: '项目进度汇总', cycle: '每月', updated: '2026-05-01' }
]
</script>

<style scoped>
.analytics-page {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.metric-row {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 16px;
}

.metric-card {
	padding: 20px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-md);
}

.metric-card__label {
	display: block;
	font-size: 13px;
	color: var(--text-muted);
	margin-bottom: 6px;
}

.metric-card__value {
	display: block;
	font-family: var(--font-heading);
	font-size: 24px;
	font-weight: 700;
	color: var(--text);
}

.metric-card__change {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	margin-top: 8px;
	font-size: 12px;
	font-weight: 500;
}

.metric-card__change.up {
	color: var(--success);
}

.metric-card__change.down {
	color: var(--danger);
}

.analytics-grid {
	display: grid;
	grid-template-columns: 1.5fr 1fr;
	gap: 20px;
}

.line-chart {
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	gap: 8px;
	height: 180px;
}

.line-col {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8px;
	height: 100%;
}

.line-bar {
	width: 100%;
	max-width: 32px;
	margin-top: auto;
	background: linear-gradient(180deg, var(--secondary), var(--primary));
	border-radius: 6px 6px 2px 2px;
	min-height: 12px;
}

.line-col span {
	font-size: 11px;
	color: var(--text-subtle);
}

.usage-list {
	list-style: none;
	margin: 0;
	padding: 0;
	display: flex;
	flex-direction: column;
	gap: 16px;
}

.usage-head {
	display: flex;
	justify-content: space-between;
	font-size: 13px;
	color: var(--text);
	margin-bottom: 6px;
}

.usage-bar {
	height: 8px;
	background: var(--bg-muted);
	border-radius: 999px;
	overflow: hidden;
}

.usage-bar__fill {
	height: 100%;
	border-radius: 999px;
}

@media (max-width: 1000px) {
	.metric-row {
		grid-template-columns: repeat(2, 1fr);
	}

	.analytics-grid {
		grid-template-columns: 1fr;
	}
}

@media (max-width: 480px) {
	.metric-row {
		grid-template-columns: 1fr;
	}
}
</style>
