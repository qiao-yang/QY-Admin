<template>
	<button
		type="button"
		class="theme-toggle"
		:class="{ 'theme-toggle--compact': compact, 'theme-toggle--plain': plain }"
		:aria-label="themeStore.isDark ? '切换到浅色模式' : '切换到深色模式'"
		:title="themeStore.isDark ? '浅色模式' : '深色模式'"
		@click="themeStore.toggle()"
	>
		<el-icon class="theme-icon theme-icon--sun" :class="{ active: !themeStore.isDark }">
			<Sunny />
		</el-icon>
		<span v-if="!compact" class="theme-label">{{ themeStore.isDark ? '浅色' : '深色' }}</span>
		<el-icon class="theme-icon theme-icon--moon" :class="{ active: themeStore.isDark }">
			<Moon />
		</el-icon>
	</button>
</template>

<script setup>
import { Sunny, Moon } from '@element-plus/icons-vue'
import { useThemeStore } from '../stores/theme'

defineProps({
	compact: { type: Boolean, default: false },
	plain: { type: Boolean, default: false }
})

const themeStore = useThemeStore()
</script>

<style scoped>
.theme-toggle {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 8px 12px;
	border: 1px solid var(--border);
	border-radius: 999px;
	background: var(--surface);
	color: var(--text-muted);
	cursor: pointer;
	transition: background var(--transition), border-color var(--transition), color var(--transition);
}

.theme-toggle:hover {
	background: var(--surface-hover);
	border-color: var(--border-strong);
	color: var(--text);
}

.theme-toggle--compact {
	padding: 8px;
	gap: 4px;
}

.theme-toggle--plain {
	padding: 4px 6px;
	border: none;
	background: transparent;
}

.theme-toggle--plain:hover {
	background: var(--surface-hover);
}

.theme-icon {
	font-size: 16px;
	opacity: 0.4;
	transition: opacity var(--transition), color var(--transition);
}

.theme-icon.active {
	opacity: 1;
	color: var(--primary);
}

.theme-label {
	font-size: 12px;
	font-weight: 500;
	min-width: 24px;
	text-align: center;
}

@media (max-width: 480px) {
	.theme-label {
		display: none;
	}
}
</style>
