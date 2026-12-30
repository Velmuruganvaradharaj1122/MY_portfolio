import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import blogPages from './blog/pages.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogPages()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
})
