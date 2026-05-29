import axios from 'axios'
import Cookies from 'js-cookie'
import { ElMessage } from 'element-plus'
import { Config } from '../config'

const TOKEN_KEY = 'workhub-token'
const http = axios.create({
	timeout: 60000,
	withCredentials: true
})

const isAbsoluteURL = (url) => /^(?:[a-z]+:)?\/\//i.test(url) || /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(url)

http.interceptors.request.use(
	(config) => {
		const token = Cookies.get(TOKEN_KEY)
		if (token && config.headers) {
			config.headers.Authorization = `Bearer ${token}`
		}
		return config
	},
	(error) => Promise.reject(error)
)

http.interceptors.response.use(
	(response) => {
		const res = response.data
		if (res && typeof res === 'object' && typeof res.code !== 'undefined') {
			if (res.code === 200) {
				return res.data
			}

			ElMessage.error(res.msg || '请求失败，请稍后重试')
			return Promise.reject(res)
		}

		return res
	},
	(error) => {
		let message = '请求失败，请稍后重试'
		if (error.response) {
			const { status, data } = error.response
			if (data && typeof data === 'object' && data.message) {
				message = data.message
			} else if (status === 401) {
				message = '登录已过期，请重新登录'
			} else if (status === 403) {
				message = '没有权限访问该资源'
			} else if (status === 404) {
				message = '请求的资源不存在'
			} else if (status >= 500) {
				message = '服务器错误，请稍后重试'
			}
		} else if (error.request) {
			message = '请求未收到响应，请检查网络连接'
		}

		ElMessage.error(message)
		return Promise.reject(error)
	}
)

export function request(config) {
	const finalConfig = { ...config }
	let url = finalConfig.url || ''

	if (url.indexOf('http') > -1 || url.indexOf('https') > -1) {
		url = url;
	} else {
		if (!url.startsWith('/')) {
			url = Config.baseUrl + Config.api + url;
		} else {
			url = Config.baseUrl + url;
		}
	}
	finalConfig.url = url;
	return http(finalConfig)
}

export function get(url, params, config = {}) {
	return request({ method: 'get', url, params, ...config })
}

export function post(url, data, config = {}) {
	return request({ method: 'post', url, data, ...config })
}

export function put(url, data, config = {}) {
	return request({ method: 'put', url, data, ...config })
}

export function del(url, data, config = {}) {
	return request({ method: 'delete', url, data, ...config })
}

export function upload(url, file, data = {}, fileField = 'file', config = {}) {
	const formData = new FormData()

	if (file instanceof File || file instanceof Blob) {
		formData.append(fileField, file)
	} else if (Array.isArray(file)) {
		file.forEach((item) => {
			formData.append(fileField, item)
		})
	} else {
		throw new Error('upload 方法的 file 参数必须是 File、Blob 或 File 数组')
	}

	Object.entries(data).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			formData.append(key, value)
		}
	})

	return request({
		method: 'post',
		url,
		data: formData,
		headers: {
			'Content-Type': 'multipart/form-data',
			...config.headers
		},
		...config
	})
}

export default http
