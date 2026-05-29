/** 主题色预设：每种包含浅色 / 深色模式下的主色变量 */
export const COLOR_PRESETS = {
	indigo: {
		label: '靛蓝',
		swatch: '#4f46e5',
		light: {
			primary: '#4f46e5',
			primaryHover: '#4338ca',
			primarySoft: 'rgba(79, 70, 229, 0.1)',
			primaryGlow: 'rgba(79, 70, 229, 0.25)',
			secondary: '#06b6d4',
			secondarySoft: 'rgba(6, 182, 212, 0.12)',
			bgAccent: '#e8ecff',
			heroGradient: 'linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #6366f1 100%)'
		},
		dark: {
			primary: '#818cf8',
			primaryHover: '#a5b4fc',
			primarySoft: 'rgba(129, 140, 248, 0.15)',
			primaryGlow: 'rgba(129, 140, 248, 0.22)',
			secondary: '#22d3ee',
			secondarySoft: 'rgba(34, 211, 238, 0.12)',
			bgAccent: '#1e2440',
			heroGradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)'
		}
	},
	blue: {
		label: '蔚蓝',
		swatch: '#2563eb',
		light: {
			primary: '#2563eb',
			primaryHover: '#1d4ed8',
			primarySoft: 'rgba(37, 99, 235, 0.1)',
			primaryGlow: 'rgba(37, 99, 235, 0.25)',
			secondary: '#0ea5e9',
			secondarySoft: 'rgba(14, 165, 233, 0.12)',
			bgAccent: '#e0f2fe',
			heroGradient: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)'
		},
		dark: {
			primary: '#60a5fa',
			primaryHover: '#93c5fd',
			primarySoft: 'rgba(96, 165, 250, 0.15)',
			primaryGlow: 'rgba(96, 165, 250, 0.22)',
			secondary: '#38bdf8',
			secondarySoft: 'rgba(56, 189, 248, 0.12)',
			bgAccent: '#172554',
			heroGradient: 'linear-gradient(135deg, #0c1929 0%, #1e3a8a 50%, #1d4ed8 100%)'
		}
	},
	emerald: {
		label: '翠绿',
		swatch: '#059669',
		light: {
			primary: '#059669',
			primaryHover: '#047857',
			primarySoft: 'rgba(5, 150, 105, 0.1)',
			primaryGlow: 'rgba(5, 150, 105, 0.25)',
			secondary: '#14b8a6',
			secondarySoft: 'rgba(20, 184, 166, 0.12)',
			bgAccent: '#d1fae5',
			heroGradient: 'linear-gradient(135deg, #064e3b 0%, #059669 50%, #10b981 100%)'
		},
		dark: {
			primary: '#34d399',
			primaryHover: '#6ee7b7',
			primarySoft: 'rgba(52, 211, 153, 0.15)',
			primaryGlow: 'rgba(52, 211, 153, 0.22)',
			secondary: '#2dd4bf',
			secondarySoft: 'rgba(45, 212, 191, 0.12)',
			bgAccent: '#134e4a',
			heroGradient: 'linear-gradient(135deg, #022c22 0%, #065f46 50%, #047857 100%)'
		}
	},
	rose: {
		label: '玫红',
		swatch: '#e11d48',
		light: {
			primary: '#e11d48',
			primaryHover: '#be123c',
			primarySoft: 'rgba(225, 29, 72, 0.1)',
			primaryGlow: 'rgba(225, 29, 72, 0.25)',
			secondary: '#f43f5e',
			secondarySoft: 'rgba(244, 63, 94, 0.12)',
			bgAccent: '#ffe4e6',
			heroGradient: 'linear-gradient(135deg, #881337 0%, #e11d48 50%, #fb7185 100%)'
		},
		dark: {
			primary: '#fb7185',
			primaryHover: '#fda4af',
			primarySoft: 'rgba(251, 113, 133, 0.15)',
			primaryGlow: 'rgba(251, 113, 133, 0.22)',
			secondary: '#f472b6',
			secondarySoft: 'rgba(244, 114, 182, 0.12)',
			bgAccent: '#4c0519',
			heroGradient: 'linear-gradient(135deg, #2d0612 0%, #881337 50%, #be123c 100%)'
		}
	},
	amber: {
		label: '琥珀',
		swatch: '#d97706',
		light: {
			primary: '#d97706',
			primaryHover: '#b45309',
			primarySoft: 'rgba(217, 119, 6, 0.1)',
			primaryGlow: 'rgba(217, 119, 6, 0.25)',
			secondary: '#f59e0b',
			secondarySoft: 'rgba(245, 158, 11, 0.12)',
			bgAccent: '#fef3c7',
			heroGradient: 'linear-gradient(135deg, #78350f 0%, #d97706 50%, #f59e0b 100%)'
		},
		dark: {
			primary: '#fbbf24',
			primaryHover: '#fcd34d',
			primarySoft: 'rgba(251, 191, 36, 0.15)',
			primaryGlow: 'rgba(251, 191, 36, 0.22)',
			secondary: '#f59e0b',
			secondarySoft: 'rgba(245, 158, 11, 0.12)',
			bgAccent: '#451a03',
			heroGradient: 'linear-gradient(135deg, #2d1a05 0%, #78350f 50%, #b45309 100%)'
		}
	},
	violet: {
		label: '紫罗兰',
		swatch: '#7c3aed',
		light: {
			primary: '#7c3aed',
			primaryHover: '#6d28d9',
			primarySoft: 'rgba(124, 58, 237, 0.1)',
			primaryGlow: 'rgba(124, 58, 237, 0.25)',
			secondary: '#a855f7',
			secondarySoft: 'rgba(168, 85, 247, 0.12)',
			bgAccent: '#ede9fe',
			heroGradient: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #a78bfa 100%)'
		},
		dark: {
			primary: '#a78bfa',
			primaryHover: '#c4b5fd',
			primarySoft: 'rgba(167, 139, 250, 0.15)',
			primaryGlow: 'rgba(167, 139, 250, 0.22)',
			secondary: '#c084fc',
			secondarySoft: 'rgba(192, 132, 252, 0.12)',
			bgAccent: '#2e1065',
			heroGradient: 'linear-gradient(135deg, #1a0a2e 0%, #4c1d95 50%, #6d28d9 100%)'
		}
	}
}

export const DEFAULT_COLOR = 'indigo'

export const COLOR_KEYS = Object.keys(COLOR_PRESETS)
