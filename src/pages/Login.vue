<template>
	<div class="login-page">
		<div class="login-toolbar">
			<AppearanceSwitcher compact />
		</div>

		<!-- 左侧视觉区 -->
		<aside class="login-visual">
			<LoginBackground />
			<div class="visual-content">
				<div class="brand">
					<div class="brand-icon">
						<el-icon :size="28">
							<Grid />
						</el-icon>
					</div>
					<div>
						<h1>{{ APP_NAME }}</h1>
						<p>{{ APP_TAGLINE }}</p>
					</div>
				</div>

				<p class="visual-tagline">
					连接团队、数据与资源，让协作更高效
				</p>

				<div class="illustration-wrap">
					<img class="illustration" :src="loginIllustration" alt="" width="400" height="333" />
					<div class="float-card float-card--1">
						<el-icon>
							<UserFilled />
						</el-icon>
						<span>36 成员在线</span>
					</div>
					<div class="float-card float-card--2">
						<el-icon>
							<CircleCheck />
						</el-icon>
						<span>任务已完成</span>
					</div>
				</div>

				<ul class="trust-list">
					<li><el-icon>
							<Lock />
						</el-icon> 企业级安全</li>
					<li><el-icon>
							<Connection />
						</el-icon> 实时同步</li>
					<li><el-icon>
							<DataLine />
						</el-icon> 数据可洞察</li>
				</ul>
			</div>
		</aside>

		<!-- 右侧登录表单 -->
		<main class="login-main">
			<div class="login-main__bg"></div>
			<div class="login-card">
				<div class="card-glow" aria-hidden="true"></div>
				<header class="card-header">
					<h2>欢迎回来</h2>
					<p>登录 {{ APP_NAME }} 工作空间</p>
				</header>

				<el-form ref="loginFormRef" :model="loginForm" :rules="rules" class="login-form"
					@submit.prevent="handleLogin">
					<el-form-item prop="username">
						<label class="field-label" for="username">用户名</label>
						<el-input id="username" v-model="loginForm.username" placeholder="请输入用户名" size="large"
							:prefix-icon="User" />
					</el-form-item>

					<el-form-item prop="password">
						<label class="field-label" for="password">密码</label>
						<el-input id="password" v-model="loginForm.password" type="password" placeholder="请输入密码"
							size="large" show-password :prefix-icon="Lock" @keyup.enter="handleLogin" />
					</el-form-item>

					<div class="form-options">
						<el-checkbox v-model="rememberMe">记住我</el-checkbox>
						<a href="#" class="forgot-link" @click.prevent>忘记密码？</a>
					</div>

					<el-button type="primary" size="large" class="submit-btn" :loading="loading" @click="handleLogin">
						进入工作台
					</el-button>
				</el-form>

				<p class="login-footer">演示账号：任意用户名 + 6 位以上密码</p>
			</div>
		</main>
	</div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../stores/user'
import AppearanceSwitcher from '../components/AppearanceSwitcher.vue'
import LoginBackground from '../components/LoginBackground.vue'
import loginIllustration from '../assets/images/login-illustration.svg'
import { APP_NAME, APP_TAGLINE } from '../constants/navigation'
import { login } from '../api/auth'
import {
	User,
	Lock,
	Grid,
	UserFilled,
	DataLine,
	Connection,
	CircleCheck
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const rememberMe = ref(false)

const loginForm = reactive({
	username: '',
	password: ''
})

const rules = {
	username: [
		{ required: true, message: '请输入用户名', trigger: 'blur' },
		{ min: 3, max: 15, message: '长度在 3 到 15 个字符', trigger: 'blur' }
	],
	password: [
		{ required: true, message: '请输入密码', trigger: 'blur' },
		{ min: 6, message: '密码长度不能少于 6 位', trigger: 'blur' }
	]
}

const loginFormRef = ref(null)

const handleLogin = () => {
	if (!loginFormRef.value) return

	loginFormRef.value.validate((valid) => {
		if (!valid) {
			if (loginForm.username === '') {
				ElMessage.error('请输入用户名')
				return;
			}
			if (loginForm.password === '') {
				ElMessage.error('请输入密码')
				return;
			}
		}
		loading.value = true

		login(loginForm).then(res => {
			console.log(res)
		}).catch(err => {
			console.error(err)
		}).finally(() => {
			loading.value = false
		})


		// try {
		// 	loading.value = true

		// 	await new Promise((resolve, reject) => {

		// 	})

		// 	const response = await login(loginForm)

		// 	userStore.login({
		// 		userData: response.user || {
		// 			username: response.username || loginForm.username
		// 		},
		// 		token: response.token || '',
		// 		remember: rememberMe.value
		// 	})

		// 	router.push('/home/dashboard')
		// } catch (error) {
		// 	const message = error && typeof error === 'object' ? error.msg || error.message || error.response?.data?.message : ''
		// 	ElMessage.error(message)
		// } finally {
		// 	loading.value = false
		// }
	})
}
</script>

<style scoped>
.login-page {
	position: relative;
	display: grid;
	grid-template-columns: 1.05fr 0.95fr;
	height: 100vh;
	overflow: hidden;
}

.login-toolbar {
	position: absolute;
	top: 20px;
	right: 24px;
	z-index: 20;
}

/* 左侧 */
.login-visual {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 48px 40px;
	background: var(--hero-gradient);
	color: #fff;
	overflow: hidden;
}

.visual-content {
	position: relative;
	z-index: 1;
	width: min(100%, 460px);
}

.brand {
	display: flex;
	align-items: center;
	gap: 14px;
	margin-bottom: 16px;
}

.brand-icon {
	width: 52px;
	height: 52px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: rgba(255, 255, 255, 0.18);
	backdrop-filter: blur(12px);
	border: 1px solid rgba(255, 255, 255, 0.28);
	border-radius: 14px;
}

.brand h1 {
	margin: 0;
	font-size: 28px;
	font-weight: 800;
	letter-spacing: -0.02em;
}

.brand p {
	margin: 4px 0 0;
	font-size: 14px;
	opacity: 0.88;
}

.visual-tagline {
	margin: 0 0 28px;
	font-size: 16px;
	line-height: 1.65;
	opacity: 0.92;
	max-width: 360px;
}

.illustration-wrap {
	position: relative;
	margin-bottom: 28px;
}

.illustration {
	display: block;
	width: 100%;
	max-width: 400px;
	height: auto;
	filter: drop-shadow(0 24px 48px rgba(0, 0, 0, 0.2));
	animation: illustration-float 6s ease-in-out infinite;
}

.float-card {
	position: absolute;
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 10px 14px;
	background: rgba(255, 255, 255, 0.92);
	backdrop-filter: blur(12px);
	border-radius: 12px;
	font-size: 12px;
	font-weight: 600;
	color: #1e293b;
	box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.float-card .el-icon {
	color: var(--primary);
	font-size: 16px;
}

.float-card--1 {
	top: 8%;
	right: 0;
	animation: card-float 5s ease-in-out infinite;
}

.float-card--2 {
	bottom: 12%;
	left: 4%;
	animation: card-float 5s ease-in-out infinite 1.2s;
}

.trust-list {
	display: flex;
	flex-wrap: wrap;
	gap: 20px;
	list-style: none;
	margin: 0;
	padding: 0;
	font-size: 13px;
	opacity: 0.9;
}

.trust-list li {
	display: flex;
	align-items: center;
	gap: 6px;
}

/* 右侧 */
.login-main {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 32px 24px;
	background: var(--bg);
	overflow-y: auto;
}

.login-main__bg {
	position: absolute;
	inset: 0;
	background:
		radial-gradient(circle at 20% 30%, var(--primary-soft), transparent 45%),
		radial-gradient(circle at 80% 70%, var(--secondary-soft), transparent 40%);
	pointer-events: none;
}

.login-card {
	position: relative;
	width: min(100%, 420px);
	padding: 40px 36px;
	background: var(--surface-glass);
	backdrop-filter: blur(20px);
	border: 1px solid var(--border);
	border-radius: 24px;
	box-shadow: var(--shadow-lg);
}

.card-glow {
	position: absolute;
	top: -80px;
	right: -60px;
	width: 200px;
	height: 200px;
	background: var(--primary);
	opacity: 0.08;
	filter: blur(60px);
	border-radius: 50%;
	pointer-events: none;
}

.card-header {
	margin-bottom: 32px;
}

.card-header h2 {
	margin: 0 0 8px;
	font-size: 26px;
	font-weight: 700;
	color: var(--text);
}

.card-header p {
	margin: 0;
	font-size: 14px;
	color: var(--text-muted);
}

.login-form :deep(.el-form-item) {
	margin-bottom: 22px;
}

.login-form :deep(.el-form-item__content) {
	display: block;
}

.field-label {
	display: block;
	margin-bottom: 8px;
	font-size: 13px;
	font-weight: 600;
	color: var(--text);
}

.login-form :deep(.el-input__wrapper) {
	background: var(--input-bg);
	border-radius: var(--radius-sm);
	box-shadow: 0 0 0 1px var(--border) inset;
	transition: box-shadow var(--transition);
}

.login-form :deep(.el-input__wrapper.is-focus) {
	box-shadow: 0 0 0 2px var(--primary) inset;
}

.form-options {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 28px;
}

.forgot-link {
	font-size: 13px;
	color: var(--primary);
	text-decoration: none;
	cursor: pointer;
}

.submit-btn {
	width: 100%;
	height: 48px;
	border-radius: var(--radius-sm);
	font-weight: 600;
	font-size: 15px;
	cursor: pointer;
}

.login-footer {
	margin: 24px 0 0;
	text-align: center;
	font-size: 12px;
	color: var(--text-subtle);
}

@keyframes illustration-float {

	0%,
	100% {
		transform: translateY(0);
	}

	50% {
		transform: translateY(-10px);
	}
}

@keyframes card-float {

	0%,
	100% {
		transform: translateY(0);
	}

	50% {
		transform: translateY(-8px);
	}
}

@media (prefers-reduced-motion: reduce) {

	.illustration,
	.float-card {
		animation: none;
	}
}

@media (max-width: 960px) {
	.login-page {
		grid-template-columns: 1fr;
		height: auto;
		min-height: 100vh;
		overflow: auto;
	}

	.login-visual {
		min-height: 380px;
		padding: 40px 24px 32px;
	}

	.illustration-wrap {
		max-width: 320px;
		margin-left: auto;
		margin-right: auto;
	}

	.float-card {
		display: none;
	}

	.trust-list {
		justify-content: center;
	}

	.login-main {
		min-height: auto;
		padding: 24px 20px 40px;
	}
}

@media (max-width: 480px) {
	.login-card {
		padding: 28px 22px;
	}

	.login-toolbar {
		top: 12px;
		right: 12px;
	}
}
</style>
