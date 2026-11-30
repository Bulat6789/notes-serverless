import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.TARGET || 'http://localhost:4566'
  return {
    plugins: [react()],
    server: {
      host: true,
      port: 5173,
      proxy: {
        '/cognito-idp': { target, changeOrigin: true },
        '/v1/apis': { target, changeOrigin: true },
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          callback: resolve(__dirname, 'callback.html'), // <--- Добавили это
        },
      },
    },
  }
})
