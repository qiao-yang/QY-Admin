<template>
	<div class="upload-page">
		<PageCard title="文件上传" subtitle="文件中心 · 支持大文件分片与断点续传（演示）">
			<el-upload class="upload-area" drag action="/api/upload" :on-change="handleChange"
				:before-upload="beforeUpload" :on-success="handleSuccess" :on-error="handleError" :auto-upload="false"
				:file-list="fileList" multiple>
				<el-icon class="upload-icon">
					<Upload />
				</el-icon>
				<div class="upload-text">
					拖拽文件到此处，或 <em>点击选择</em>
				</div>
				<template #tip>
					<div class="upload-tip">支持批量上传，单文件最大 10GB（演示环境为模拟上传）</div>
				</template>
			</el-upload>

			<div class="upload-controls">
				<el-button type="primary" :disabled="fileList.length === 0" :loading="uploading" @click="submitUpload">
					开始上传
				</el-button>
				<el-button @click="clearFiles">清空列表</el-button>
			</div>
		</PageCard>

		<PageCard v-if="uploadProgress.length > 0" title="上传进度" class="progress-section">
			<div class="progress-list">
				<div v-for="item in uploadProgress" :key="item.id" class="progress-item">
					<div class="progress-info">
						<span class="file-name">{{ item.fileName }}</span>
						<span class="status-chip" :class="item.status === '完成' ? 'success' : 'active'">
							{{ item.status }}
						</span>
					</div>
					<el-progress :percentage="item.percentage" :status="item.status === '完成' ? 'success' : undefined"
						:stroke-width="10" />
					<div class="progress-details">
						<span>大小: {{ formatFileSize(item.fileSize) }}</span>
					</div>
				</div>
			</div>
		</PageCard>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Upload } from '@element-plus/icons-vue'
import PageCard from '../components/PageCard.vue'

const fileList = ref([])
const uploadProgress = ref([])
const uploading = ref(false)

const handleChange = (file, list) => {
	fileList.value = list
}

const beforeUpload = (file) => {
	const maxSize = 10 * 1024 * 1024 * 1024
	if (file.size > maxSize) {
		ElMessage.error(`文件 ${file.name} 超过 10GB 限制`)
		return false
	}
	return true
}

const submitUpload = () => {
	if (fileList.value.length === 0) {
		ElMessage.warning('请选择要上传的文件')
		return
	}
	uploading.value = true
	fileList.value.forEach((file, index) => simulateUpload(file.raw, index))
}

const simulateUpload = (file, index) => {
	const progressItem = {
		id: Date.now() + index,
		fileName: file.name,
		fileSize: file.size,
		percentage: 0,
		status: '上传中'
	}
	uploadProgress.value.push(progressItem)

	const interval = setInterval(() => {
		progressItem.percentage += Math.random() * 12
		if (progressItem.percentage >= 100) {
			progressItem.percentage = 100
			progressItem.status = '完成'
			clearInterval(interval)
			if (uploadProgress.value.every((i) => i.status === '完成')) {
				uploading.value = false
				ElMessage.success('所有文件上传完成')
			}
		}
	}, 400)
}

const handleSuccess = () => { }
const handleError = (_, file) => ElMessage.error(`文件 ${file.name} 上传失败`)

const clearFiles = () => {
	fileList.value = []
	uploadProgress.value = []
}

const formatFileSize = (bytes) => {
	if (bytes === 0) return '0 B'
	const k = 1024
	const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}
</script>

<style scoped>
.upload-page {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.upload-area {
	width: 100%;
}

.upload-area :deep(.el-upload-dragger) {
	background: var(--bg-muted);
	border: 2px dashed var(--border-strong);
	border-radius: var(--radius-md);
	padding: 48px 20px;
	transition: border-color var(--transition), background var(--transition);
}

.upload-area :deep(.el-upload-dragger:hover) {
	border-color: var(--primary);
	background: var(--primary-soft);
}

.upload-icon {
	font-size: 56px;
	color: var(--primary);
}

.upload-text {
	margin-top: 12px;
	font-size: 16px;
	color: var(--text);
}

.upload-text em {
	color: var(--primary);
	font-style: normal;
	font-weight: 600;
}

.upload-tip {
	margin-top: 12px;
	font-size: 13px;
	color: var(--text-subtle);
}

.upload-controls {
	display: flex;
	gap: 12px;
	margin-top: 20px;
	flex-wrap: wrap;
}

.upload-controls .el-button {
	cursor: pointer;
	border-radius: var(--radius-sm);
}

.progress-list {
	display: flex;
	flex-direction: column;
	gap: 16px;
}

.progress-item {
	padding: 16px;
	background: var(--bg-muted);
	border-radius: var(--radius-sm);
	border: 1px solid var(--border);
}

.progress-info {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
	gap: 12px;
}

.file-name {
	font-weight: 600;
	color: var(--text);
	font-size: 14px;
}

.status-chip {
	padding: 4px 10px;
	border-radius: 999px;
	font-size: 12px;
	font-weight: 500;
}

.status-chip.active {
	background: var(--primary-soft);
	color: var(--primary);
}

.status-chip.success {
	background: var(--success-soft);
	color: var(--success);
}

.progress-details {
	margin-top: 8px;
	font-size: 12px;
	color: var(--text-subtle);
}
</style>