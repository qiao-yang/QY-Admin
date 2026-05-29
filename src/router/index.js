import { createRouter, createWebHistory } from 'vue-router'
import Cookies from 'js-cookie'
import { NAV_ITEMS, PAGE_LOADERS, ROUTE_NAMES } from '../constants/navigation'

const TOKEN_KEY = 'workhub-token'
const isAuthenticated = () => Boolean(Cookies.get(TOKEN_KEY))

const homeChildren = NAV_ITEMS.map((item) => ({
	path: item.key,
	name: ROUTE_NAMES[item.key],
	component: PAGE_LOADERS[item.key],
	meta: {
		title: item.title,
		...(item.group ? { group: item.group } : {})
	}
}))

const routes = [
	{ path: '/', redirect: '/login' },
	{
		path: '/login',
		name: 'Login',
		component: () => import('../pages/Login.vue'),
		meta: { title: '登录' }
	},
	{
		path: '/home',
		name: 'Home',
		component: () => import('../layouts/MainLayout.vue'),
		redirect: '/home/dashboard',
		meta: { requiresAuth: true },
		children: homeChildren
	}
]

const router = createRouter({
	history: createWebHistory(),

	routes
})

router.beforeEach((to, from) => {
	const authRequired = to.matched.some((record) => record.meta.requiresAuth)
	const loggedIn = isAuthenticated()

	if (to.path === '/login' && loggedIn) {
		return { path: '/home/dashboard' }
	}

	if (authRequired && !loggedIn) {
		return { path: '/login' }
	}

	return true;
})

export default router
