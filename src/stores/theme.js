import { defineStore } from 'pinia'
import { COLOR_PRESETS, DEFAULT_COLOR, COLOR_KEYS } from '../constants/themeColors'

const STORAGE_KEY = 'workhub-theme-prefs'
const LEGACY_KEY = 'workhub-theme'

const COLOR_VAR_KEYS = [
	'primary',
	'primaryHover',
	'primarySoft',
	'primaryGlow',
	'secondary',
	'secondarySoft',
	'bgAccent',
	'heroGradient'
]

export const useThemeStore = defineStore('theme', {
	state: () => ({
		mode: 'light',
		color: DEFAULT_COLOR
	}),
	getters: {
		isDark: (state) => state.mode === 'dark',
		colorPreset: (state) => COLOR_PRESETS[state.color] || COLOR_PRESETS[DEFAULT_COLOR],
		colorOptions: () =>
			COLOR_KEYS.map((key) => ({
				key,
				label: COLOR_PRESETS[key].label,
				swatch: COLOR_PRESETS[key].swatch
			}))
	},
	actions: {
		init() {
			const legacy = localStorage.getItem(LEGACY_KEY)
			const raw = localStorage.getItem(STORAGE_KEY)

			if (raw) {
				try {
					const prefs = JSON.parse(raw)
					if (prefs.mode === 'light' || prefs.mode === 'dark') this.mode = prefs.mode
					if (COLOR_KEYS.includes(prefs.color)) this.color = prefs.color
				} catch {
					// 忽略损坏数据
				}
			} else if (legacy === 'light' || legacy === 'dark') {
				this.mode = legacy
			} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
				this.mode = 'dark'
			}

			this.apply()
		},
		persist() {
			localStorage.setItem(
				STORAGE_KEY,
				JSON.stringify({ mode: this.mode, color: this.color })
			)
		},
		setMode(mode) {
			if (mode !== 'light' && mode !== 'dark') return
			this.mode = mode
			this.persist()
			this.apply()
		},
		setColor(color) {
			if (!COLOR_KEYS.includes(color)) return
			this.color = color
			this.persist()
			this.apply()
		},
		toggle() {
			this.setMode(this.mode === 'light' ? 'dark' : 'light')
		},
		applyColorVars() {
			const root = document.documentElement
			const preset = COLOR_PRESETS[this.color] || COLOR_PRESETS[DEFAULT_COLOR]
			const tokens = preset[this.mode] || preset.light

			COLOR_VAR_KEYS.forEach((key) => {
				const cssKey = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
				root.style.setProperty(`--${cssKey}`, tokens[key])
			})

			// Element Plus 主色联动
			root.style.setProperty('--el-color-primary', tokens.primary)
			root.style.setProperty('--el-color-primary-light-3', tokens.primaryHover)
			root.style.setProperty('--el-color-primary-dark-2', tokens.primaryHover)
		},
		apply() {
			const root = document.documentElement
			root.setAttribute('data-theme', this.mode)
			root.setAttribute('data-color', this.color)
			root.classList.toggle('dark', this.mode === 'dark')
			this.applyColorVars()
		}
	}
})
