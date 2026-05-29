import { defineStore } from 'pinia'
import Cookies from 'js-cookie'

const TOKEN_KEY = 'workhub-token'
const USER_KEY = 'workhub-user'

const getToken = () => Cookies.get(TOKEN_KEY) || ''
const getUserInfo = () => {
	const raw = Cookies.get(USER_KEY)
	if (!raw) return null
	try {
		return JSON.parse(raw)
	} catch {
		return null
	}
}

const cookieDefaults = { path: '/' }

export const useUserStore = defineStore('user', {
	state: () => ({
		userInfo: getUserInfo(),
		token: getToken(),
		isLoggedIn: Boolean(getToken())
	}),
	actions: {
		login({ userData, token, remember = false }) {
			this.userInfo = userData
			this.token = token || ''
			this.isLoggedIn = Boolean(token)

			const cookieOptions = remember ? { expires: 7, ...cookieDefaults } : cookieDefaults

			if (token) {
				Cookies.set(TOKEN_KEY, token, cookieOptions)
				Cookies.set(USER_KEY, JSON.stringify(userData), cookieOptions)
			}
		},
		logout() {
			this.userInfo = null
			this.token = ''
			this.isLoggedIn = false
			Cookies.remove(TOKEN_KEY, cookieDefaults)
			Cookies.remove(USER_KEY, cookieDefaults)
		}
	}
})