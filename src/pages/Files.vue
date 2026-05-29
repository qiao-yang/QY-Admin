<template>
	<div class="files-page">
		<PageCard title="文件管理" subtitle="文件中心 · 浏览、筛选与管理已上传资源">
			<template #extra>
				<el-button type="primary" :loading="loading" @click="loadFiles">刷新</el-button>
			</template>

			<div class="toolbar">
				<el-input
					v-model="searchQuery"
					placeholder="搜索文件名..."
					clearable
					class="toolbar-input"
					:prefix-icon="Search"
				/>
				<el-select v-model="filterType" placeholder="文件类型" clearable class="toolbar-select">
					<el-option label="文档" value="文档" />
					<el-option label="图片" value="图片" />
					<el-option label="视频" value="视频" />
					<el-option label="音频" value="音频" />
					<el-option label="压缩包" value="压缩包" />
					<el-option label="其他" value="其他" />
				</el-select>
				<el-button type="primary" @click="searchFiles">搜索</el-button>
			</div>

			<div class="table-wrap">
				<el-table :data="filteredFiles" v-loading="loading" stripe>
					<el-table-column type="selection" width="48" />
					<el-table-column prop="name" label="文件名" min-width="220">
						<template #default="scope">
							<div class="file-cell">
								<el-icon><Document /></el-icon>
								<span>{{ scope.row.name }}</span>
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="size" label="大小" width="110" sortable>
						<template #default="scope">{{ formatFileSize(scope.row.size) }}</template>
					</el-table-column>
					<el-table-column prop="type" label="类型" width="100">
						<template #default="scope">
							<el-tag size="small" :type="getTypeTagType(scope.row.type)" effect="plain">
								{{ scope.row.type }}
							</el-tag>
						</template>
					</el-table-column>
					<el-table-column prop="uploadTime" label="上传时间" width="170" sortable>
						<template #default="scope">{{ formatDate(scope.row.uploadTime) }}</template>
					</el-table-column>
					<el-table-column prop="uploader" label="上传者" width="100" />
					<el-table-column label="操作" width="200" fixed="right">
						<template #default="scope">
							<el-button size="small" link type="primary" @click="handlePreview(scope.row)">预览</el-button>
							<el-button size="small" link type="success" @click="handleDownload(scope.row)">下载</el-button>
							<el-button size="small" link type="danger" @click="handleDelete(scope.row)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>
			</div>

			<div class="pagination">
				<el-pagination
					v-model:current-page="currentPage"
					v-model:page-size="pageSize"
					:page-sizes="[10, 20, 50]"
					layout="total, sizes, prev, pager, next"
					:total="totalCount"
					@size-change="handleSizeChange"
					@current-change="handleCurrentChange"
				/>
			</div>
		</PageCard>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, Search } from '@element-plus/icons-vue'
import PageCard from '../components/PageCard.vue'

const files = ref([
	{ id: 1, name: '项目视频.mp4', size: 2400000000, type: '视频', uploadTime: '2023-05-22 10:30:22', uploader: '张三' },
	{ id: 2, name: '设计稿.zip', size: 156000000, type: '压缩包', uploadTime: '2023-05-22 09:45:10', uploader: '李四' },
	{ id: 3, name: '项目需求.pdf', size: 12800000, type: '文档', uploadTime: '2023-05-21 16:20:05', uploader: '王五' },
	{ id: 4, name: '产品图片集.rar', size: 890000000, type: '压缩包', uploadTime: '2023-05-21 14:12:33', uploader: '赵六' },
	{ id: 5, name: '源代码.tar.gz', size: 245000000, type: '压缩包', uploadTime: '2023-05-21 11:05:47', uploader: '钱七' },
	{ id: 6, name: '市场调研.xlsx', size: 5200000, type: '文档', uploadTime: '2023-05-20 15:30:12', uploader: '孙八' },
	{ id: 7, name: '会议纪要.docx', size: 1500000, type: '文档', uploadTime: '2023-05-20 10:15:25', uploader: '周九' },
	{ id: 8, name: '团队合照.jpg', size: 2500000, type: '图片', uploadTime: '2023-05-19 16:45:30', uploader: '吴十' }
])

const searchQuery = ref('')
const filterType = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const loading = ref(false)

const filteredSource = computed(() => {
	let result = files.value
	if (searchQuery.value) {
		result = result.filter((f) =>
			f.name.toLowerCase().includes(searchQuery.value.toLowerCase())
		)
	}
	if (filterType.value) {
		result = result.filter((f) => f.type === filterType.value)
	}
	return result
})

const totalCount = computed(() => filteredSource.value.length)

const filteredFiles = computed(() => {
	const start = (currentPage.value - 1) * pageSize.value
	return filteredSource.value.slice(start, start + pageSize.value)
})

const searchFiles = () => {
	currentPage.value = 1
}

const loadFiles = () => {
	loading.value = true
	setTimeout(() => {
		loading.value = false
		ElMessage.success('文件列表已刷新')
	}, 600)
}

const handleSizeChange = () => {
	currentPage.value = 1
}

const handleCurrentChange = () => {}

const handlePreview = (row) => ElMessage.info(`预览: ${row.name}`)
const handleDownload = (row) => ElMessage.success(`开始下载: ${row.name}`)

const handleDelete = (row) => {
	ElMessageBox.confirm(`确定删除「${row.name}」？`, '提示', { type: 'warning' })
		.then(() => {
			files.value = files.value.filter((f) => f.id !== row.id)
			ElMessage.success('已删除')
		})
		.catch(() => {})
}

const formatFileSize = (bytes) => {
	if (bytes === 0) return '0 B'
	const k = 1024
	const sizes = ['B', 'KB', 'MB', 'GB']
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

const formatDate = (s) => new Date(s).toLocaleString('zh-CN')

const getTypeTagType = (type) => {
	const map = { 文档: 'info', 图片: 'success', 视频: 'warning', 音频: 'danger', 压缩包: 'primary' }
	return map[type] || 'info'
}
</script>

<style scoped>
.files-page {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.toolbar {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin-bottom: 20px;
	padding: 16px;
	background: var(--bg-muted);
	border-radius: var(--radius-sm);
}

.toolbar-input {
	width: min(100%, 280px);
}

.toolbar-select {
	width: 140px;
}

.file-cell {
	display: flex;
	align-items: center;
	gap: 8px;
	color: var(--text);
}

.table-wrap {
	overflow-x: auto;
	border-radius: var(--radius-sm);
}

.pagination {
	margin-top: 20px;
	display: flex;
	justify-content: flex-end;
}

@media (max-width: 640px) {
	.toolbar-input,
	.toolbar-select {
		width: 100%;
	}
}
</style>
