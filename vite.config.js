import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/auth': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/user': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/recipes': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/favorites': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/shopping': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})