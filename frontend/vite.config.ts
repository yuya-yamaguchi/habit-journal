import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // コンテナの外（Mac のブラウザ）から届くように全インターフェースで待ち受ける
    host: true,
    port: 5173,
    proxy: {
      // /api への通信を backend に中継する。ブラウザからは同じオリジンに見えるので CORS の設定が要らない
      '/api': process.env.API_PROXY_TARGET ?? 'http://localhost:3000',
    },
  },
})
