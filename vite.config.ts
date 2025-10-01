import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel handles API routes automatically in production.
  // This proxy is for local development (`npm run dev`) to ensure 
  // frontend requests to `/api/proxy` are correctly forwarded 
  // to the serverless function.
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001', // Standard port for Vercel dev server
        changeOrigin: true,
      },
    },
  },
});
