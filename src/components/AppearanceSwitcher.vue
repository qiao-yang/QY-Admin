<template>
	<div class="appearance-switcher" :class="{ 'appearance-switcher--compact': compact }">
		<ColorThemePicker :compact="compact" :show-label="!compact" />
		<div class="appearance-divider" aria-hidden="true"></div>
		<ThemeToggle :compact="compact" plain />
	</div>
</template>

<script setup>
import ColorThemePicker from './ColorThemePicker.vue'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
	compact: { type: Boolean, default: false }
})
</script>

<style scoped>
.appearance-switcher {
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 10px 14px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-md);
}

.appearance-switcher--compact {
	gap: 10px;
	padding: 6px 10px;
	border-radius: 999px;
}

.appearance-divider {
	width: 1px;
	height: 24px;
	background: var(--border);
	flex-shrink: 0;
}

.appearance-switcher--compact .appearance-divider {
	height: 20px;
}

@media (max-width: 480px) {
	.appearance-switcher:not(.appearance-switcher--compact) {
		flex-direction: column;
		align-items: stretch;
	}

	.appearance-divider {
		width: 100%;
		height: 1px;
	}
}
</style>
