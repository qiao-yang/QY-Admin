<template>
	<div class="color-picker" :class="{ 'color-picker--compact': compact }">
		<span v-if="showLabel && !compact" class="color-picker__label">主题色</span>
		<div class="color-picker__swatches" role="listbox" :aria-label="'选择主题色'">
			<button
				v-for="opt in themeStore.colorOptions"
				:key="opt.key"
				type="button"
				class="color-swatch"
				:class="{ active: themeStore.color === opt.key }"
				:style="{ '--swatch': opt.swatch }"
				:title="opt.label"
				:aria-label="opt.label"
				:aria-selected="themeStore.color === opt.key"
				role="option"
				@click="themeStore.setColor(opt.key)"
			>
				<el-icon v-if="themeStore.color === opt.key" class="check-icon"><Check /></el-icon>
			</button>
		</div>
	</div>
</template>

<script setup>
import { Check } from '@element-plus/icons-vue'
import { useThemeStore } from '../stores/theme'

defineProps({
	compact: { type: Boolean, default: false },
	showLabel: { type: Boolean, default: true }
})

const themeStore = useThemeStore()
</script>

<style scoped>
.color-picker {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.color-picker--compact .color-picker__swatches {
	gap: 6px;
}

.color-picker__label {
	font-size: 13px;
	font-weight: 600;
	color: var(--text);
}

.color-picker__swatches {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.color-swatch {
	position: relative;
	width: 32px;
	height: 32px;
	padding: 0;
	border: 2px solid transparent;
	border-radius: 50%;
	background: var(--swatch);
	cursor: pointer;
	transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.color-picker--compact .color-swatch {
	width: 26px;
	height: 26px;
}

.color-swatch:hover {
	transform: scale(1.08);
}

.color-swatch.active {
	border-color: var(--text);
	box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--swatch);
}

.check-icon {
	position: absolute;
	inset: 0;
	margin: auto;
	font-size: 14px;
	color: #fff;
	filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4));
}

.color-picker--compact .check-icon {
	font-size: 12px;
}
</style>
