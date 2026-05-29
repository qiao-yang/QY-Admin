import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { fileURLToPath, URL } from 'node:url'
import nodeCrypto from 'crypto'

if (typeof globalThis.crypto?.getRandomValues !== 'function') {
	const crypto = nodeCrypto.webcrypto ?? nodeCrypto
	globalThis.crypto = {
		...globalThis.crypto,
		getRandomValues: crypto.getRandomValues.bind(crypto)
	}
}

export default defineConfig(({ mode }) => {
	const { VITE_APP_BASE_API, VITE_BASE_URL, VITE_NODE_ENV } = loadEnv(mode, process.cwd());
	return {
		define: {
			__APP_BASE_API__: JSON.stringify(VITE_APP_BASE_API),
			__APP_NODE_ENV__: JSON.stringify(VITE_NODE_ENV)
		},
		plugins: [
			vue(),
			AutoImport({
				imports: ['vue'],
				resolvers: [ElementPlusResolver({ importStyle: 'css' })],
				dts: 'src/auto-imports.d.ts'
			}),
			Components({
				resolvers: [ElementPlusResolver({ importStyle: 'css' })],
				dts: 'src/components.d.ts'
			})
		],
		root: 'src',
		envDir: fileURLToPath(new URL('./', import.meta.url)),
		publicDir: '../public',
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url))
			}
		},
		server: {
			open: true,
			host: 'localhost',
			port: 9988,
			proxy: {
				[VITE_APP_BASE_API]: {
					target: VITE_BASE_URL,
					changeOrigin: true,
					rewrite: (path) => path.replace(new RegExp(`^${VITE_APP_BASE_API}`), '')
				}
			},
		},
		build: {
			outDir: '../release',
			emptyOutDir: true,
			rollupOptions: {
				output: {
					entryFileNames: 'js/[name].[hash].js',
					chunkFileNames: 'js/[name].[hash].js',
					assetFileNames: (assetInfo) => {
						if (assetInfo.name?.match(/\.(png|jpe?g|svg|gif|webp)$/i)) {
							return 'images/[name].[hash][extname]'
						} else if (assetInfo.name?.match(/\.(woff|woff2|ttf|eot)$/i)) {
							return 'fonts/[name].[hash][extname]'
						} else if (assetInfo.name?.match(/\.(css|scss|less)$/i)) {
							return 'css/[name].[hash][extname]'
						}
						return 'assets/[name].[hash][extname]'
					}
				}
			}
		}
	}
})
