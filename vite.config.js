import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/motabar-site-v2/', // GitHub Pages base path
  server: {
    host: true,
    port: 5173
  }
})
