import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    proxy: {
      // Todo lo que empiece con /api lo atiende el servidor de reservas (server/index.ts)
      '/api': 'http://localhost:3001',
    },
  },
})