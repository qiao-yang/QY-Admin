import { post } from './http'

export function login(payload) {
	return post('users/login', payload)
}
