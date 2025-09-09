import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // шорткат до src
    }
  },
  server: {
    // 🔹 Проксі для бекенду
    proxy: {
      "/api": {
        target: "http://localhost:8000", // бекенд
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
