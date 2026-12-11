import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/igg-tr-game-awards-2026/' : '/',
  server: {
    host: true,
    port: 5173,
  },
}))
