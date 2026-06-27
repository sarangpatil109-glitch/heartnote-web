import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/checkout.html': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/success.html': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/templates': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/favicon.ico': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/favicon.svg': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})

