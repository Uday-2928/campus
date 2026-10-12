import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api/nvidia': {
        target: 'https://integrate.api.nvidia.com/v1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/nvidia/, ''),
        headers: {
          'Authorization': `Bearer ${process.env.VITE_NVIDIA_API_KEY || ''}`
        }
      },
      '/api/jsearch': {
        target: 'https://jsearch.p.rapidapi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/jsearch/, ''),
        headers: {
          'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
        }
      }
    }
  }
})

