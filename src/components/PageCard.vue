<template>
	<section class="page-card" :class="{ 'page-card--flush': flush }">
		<header v-if="$slots.header || title" class="page-card__header">
			<slot name="header">
				<div>
					<h3 v-if="title">{{ title }}</h3>
					<p v-if="subtitle" class="page-card__subtitle">{{ subtitle }}</p>
				</div>
			</slot>
			<div v-if="$slots.extra" class="page-card__extra">
				<slot name="extra" />
			</div>
		</header>
		<div class="page-card__body">
			<slot />
		</div>
	</section>
</template>

<script setup>
defineProps({
	title: { type: String, default: '' },
	subtitle: { type: String, default: '' },
	flush: { type: Boolean, default: false }
})
</script>

<style scoped>
.page-card {
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-sm);
	overflow: hidden;
}

.page-card__header {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 16px;
	padding: 20px 24px;
	border-bottom: 1px solid var(--border);
}

.page-card__header h3 {
	margin: 0;
	font-family: var(--font-heading);
	font-size: 16px;
	font-weight: 600;
	color: var(--text);
}

.page-card__subtitle {
	margin: 4px 0 0;
	font-size: 13px;
	color: var(--text-subtle);
}

.page-card__body {
	padding: 24px;
}

.page-card--flush .page-card__body {
	padding: 0;
}

@media (max-width: 640px) {
	.page-card__header,
	.page-card__body {
		padding: 16px;
	}
}
</style>
