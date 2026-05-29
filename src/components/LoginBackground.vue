<template>
	<div class="login-bg" aria-hidden="true">
		<div class="mesh mesh-1"></div>
		<div class="mesh mesh-2"></div>
		<div class="mesh mesh-3"></div>
		<div class="grid-pattern"></div>
		<div class="particles">
			<span v-for="n in 12" :key="n" class="particle" :style="particleStyle(n)"></span>
		</div>
	</div>
</template>

<script setup>
const particleStyle = (n) => {
	const left = ((n * 17 + 11) % 90) + 5
	const top = ((n * 23 + 7) % 85) + 5
	const size = 4 + (n % 4)
	const delay = (n * 0.35).toFixed(2)
	const duration = (4 + (n % 5)).toFixed(1)
	return {
		left: `${left}%`,
		top: `${top}%`,
		width: `${size}px`,
		height: `${size}px`,
		animationDelay: `${delay}s`,
		animationDuration: `${duration}s`
	}
}
</script>

<style scoped>
.login-bg {
	position: absolute;
	inset: 0;
	overflow: hidden;
	pointer-events: none;
}

.mesh {
	position: absolute;
	border-radius: 50%;
	filter: blur(80px);
	opacity: 0.55;
}

.mesh-1 {
	width: 55%;
	height: 55%;
	top: -15%;
	left: -10%;
	background: rgba(255, 255, 255, 0.35);
	animation: drift 18s ease-in-out infinite;
}

.mesh-2 {
	width: 45%;
	height: 45%;
	bottom: -10%;
	right: -5%;
	background: rgba(167, 139, 250, 0.45);
	animation: drift 22s ease-in-out infinite reverse;
}

.mesh-3 {
	width: 35%;
	height: 35%;
	top: 40%;
	left: 30%;
	background: rgba(34, 211, 238, 0.3);
	animation: drift 15s ease-in-out infinite 2s;
}

.grid-pattern {
	position: absolute;
	inset: 0;
	background-image:
		linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
		linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
	background-size: 48px 48px;
	mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 75%);
}

.particles {
	position: absolute;
	inset: 0;
}

.particle {
	position: absolute;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.5);
	animation: float-particle ease-in-out infinite;
}

@keyframes drift {
	0%, 100% { transform: translate(0, 0) scale(1); }
	50% { transform: translate(24px, -18px) scale(1.08); }
}

@keyframes float-particle {
	0%, 100% { transform: translateY(0); opacity: 0.35; }
	50% { transform: translateY(-16px); opacity: 0.85; }
}

@media (prefers-reduced-motion: reduce) {
	.mesh,
	.particle {
		animation: none;
	}
}
</style>
