<template>
	<div class="settings-page">
		<el-tabs v-model="activeTab" class="settings-tabs">
			<el-tab-pane label="个人信息" name="profile">
				<PageCard title="个人信息">
					<el-form :model="profileForm" label-width="90px" class="settings-form">
						<el-form-item label="用户名">
							<el-input v-model="profileForm.username" disabled />
						</el-form-item>
						<el-form-item label="昵称">
							<el-input v-model="profileForm.nickname" />
						</el-form-item>
						<el-form-item label="邮箱">
							<el-input v-model="profileForm.email" />
						</el-form-item>
						<el-form-item label="手机号">
							<el-input v-model="profileForm.phone" />
						</el-form-item>
						<el-form-item label="简介">
							<el-input v-model="profileForm.bio" type="textarea" :rows="3" />
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="saveProfile">保存</el-button>
							<el-button @click="resetProfile">重置</el-button>
						</el-form-item>
					</el-form>
				</PageCard>
			</el-tab-pane>

			<el-tab-pane label="外观" name="appearance">
				<PageCard title="明暗模式" subtitle="选择界面亮/暗风格">
					<div class="mode-picker">
						<button
							type="button"
							class="mode-option"
							:class="{ active: themeStore.mode === 'light' }"
							@click="themeStore.setMode('light')"
						>
							<span class="mode-preview mode-preview--light"></span>
							<span>浅色</span>
						</button>
						<button
							type="button"
							class="mode-option"
							:class="{ active: themeStore.mode === 'dark' }"
							@click="themeStore.setMode('dark')"
						>
							<span class="mode-preview mode-preview--dark"></span>
							<span>深色</span>
						</button>
					</div>
				</PageCard>

				<PageCard title="主题色" subtitle="切换平台强调色，按钮、菜单、图表等将同步更新" class="appearance-card">
					<ColorThemePicker />
					<p class="theme-hint">
						当前：{{ themeStore.colorPreset.label }} ·
						也可在顶栏快捷切换
					</p>
				</PageCard>
			</el-tab-pane>

			<el-tab-pane label="安全" name="security">
				<PageCard title="安全设置">
					<el-form :model="securityForm" label-width="100px" class="settings-form">
						<el-form-item label="当前密码">
							<el-input v-model="securityForm.currentPassword" type="password" show-password />
						</el-form-item>
						<el-form-item label="新密码">
							<el-input v-model="securityForm.newPassword" type="password" show-password />
						</el-form-item>
						<el-form-item label="确认密码">
							<el-input v-model="securityForm.confirmNewPassword" type="password" show-password />
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="changePassword">修改密码</el-button>
						</el-form-item>
					</el-form>
				</PageCard>
			</el-tab-pane>

			<el-tab-pane label="通知" name="notify">
				<PageCard title="通知偏好">
					<el-form label-width="120px" class="settings-form">
						<el-form-item label="邮件通知">
							<el-switch v-model="notifySettings.email" />
						</el-form-item>
						<el-form-item label="站内推送">
							<el-switch v-model="notifySettings.push" />
						</el-form-item>
						<el-form-item label="任务提醒">
							<el-switch v-model="notifySettings.task" />
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="saveNotify">保存</el-button>
						</el-form-item>
					</el-form>
				</PageCard>
			</el-tab-pane>

			<el-tab-pane label="上传" name="upload">
				<PageCard title="上传设置" subtitle="文件中心专属配置">
					<el-form label-width="120px" class="settings-form">
						<el-form-item label="分片大小 (MB)">
							<el-slider v-model="uploadSettings.chunkSize" :min="1" :max="100" show-input />
						</el-form-item>
						<el-form-item label="并发数">
							<el-slider v-model="uploadSettings.concurrent" :min="1" :max="10" show-input />
						</el-form-item>
						<el-form-item label="断点续传">
							<el-switch v-model="uploadSettings.resumeUpload" />
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="saveUploadSettings">保存</el-button>
						</el-form-item>
					</el-form>
				</PageCard>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import PageCard from '../components/PageCard.vue'
import ColorThemePicker from '../components/ColorThemePicker.vue'
import { useThemeStore } from '../stores/theme'

const themeStore = useThemeStore()
const activeTab = ref('profile')

const profileForm = reactive({
	username: 'admin',
	nickname: '管理员',
	email: 'admin@workhub.demo',
	phone: '13800138000',
	bio: 'WorkHub 协作平台用户'
})

const securityForm = reactive({
	currentPassword: '',
	newPassword: '',
	confirmNewPassword: ''
})

const notifySettings = reactive({
	email: true,
	push: true,
	task: true
})

const uploadSettings = reactive({
	chunkSize: 10,
	concurrent: 3,
	resumeUpload: true
})

const saveProfile = () => ElMessage.success('个人信息已保存')
const resetProfile = () => ElMessage.info('已重置')

const changePassword = () => {
	if (!securityForm.currentPassword || !securityForm.newPassword) {
		ElMessage.error('请填写完整')
		return
	}
	if (securityForm.newPassword !== securityForm.confirmNewPassword) {
		ElMessage.error('两次密码不一致')
		return
	}
	ElMessage.success('密码已修改')
	securityForm.currentPassword = ''
	securityForm.newPassword = ''
	securityForm.confirmNewPassword = ''
}

const saveNotify = () => ElMessage.success('通知设置已保存')
const saveUploadSettings = () => ElMessage.success('上传设置已保存')
</script>

<style scoped>
.settings-page {
	max-width: 800px;
}

.settings-tabs {
	background: transparent;
}

.settings-tabs :deep(.el-tabs__header) {
	margin-bottom: 16px;
}

.settings-tabs :deep(.el-tabs__nav-wrap::after) {
	background: var(--border);
}

.settings-tabs :deep(.el-tabs__item) {
	color: var(--text-muted);
}

.settings-tabs :deep(.el-tabs__item.is-active) {
	color: var(--primary);
}

.settings-form {
	max-width: 480px;
}

.appearance-card {
	margin-top: 16px;
}

.mode-picker {
	display: flex;
	gap: 16px;
	flex-wrap: wrap;
}

.mode-option {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
	padding: 16px 28px;
	border: 2px solid var(--border);
	border-radius: var(--radius-md);
	background: var(--surface);
	cursor: pointer;
	transition: border-color var(--transition), box-shadow var(--transition);
	color: var(--text);
	font-size: 14px;
}

.mode-option:hover {
	border-color: var(--primary);
}

.mode-option.active {
	border-color: var(--primary);
	box-shadow: 0 0 0 3px var(--primary-soft);
}

.mode-preview {
	width: 64px;
	height: 44px;
	border-radius: 8px;
	border: 1px solid var(--border);
}

.mode-preview--light {
	background: linear-gradient(135deg, var(--bg), var(--surface));
}

.mode-preview--dark {
	background: linear-gradient(135deg, #0c0f1a, #1a1f2e);
}

.theme-hint {
	margin: 14px 0 0;
	font-size: 13px;
	color: var(--text-subtle);
}
</style>
