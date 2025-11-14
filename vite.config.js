import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    strictPort: true
  },
  build: {
    rollupOptions: {
      input: 'index.html'  // Vérifie que c'est bien défini
    }
  }
})
