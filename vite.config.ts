import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://localhost:7055', // Updated to match your running HTTPS backend
        changeOrigin: true,
        secure: false // Required for self-signed certificates (ASP.NET default)
      }
    }
  }
})