import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/nattakit-resume/',
  build: {
    // Ant Design + React รวมกันเป็น vendor chunk เดียวสำหรับ static landing page
    chunkSizeWarningLimit: 1200,
  },
})
