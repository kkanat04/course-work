import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      'framer-motion': fileURLToPath(new URL('./src/vendor/framer-motion.tsx', import.meta.url)),
      'lucide-react': fileURLToPath(new URL('./src/vendor/lucide-react.tsx', import.meta.url)),
    },
  },
})
