import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Expose MEDIA_BASE_URL to client code without the default VITE_ prefix,
  // so the same variable name works locally and on Vercel.
  envPrefix: ['VITE_', 'MEDIA_'],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
