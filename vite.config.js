import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),  // Enables Vue SFC support and HMR
    legacy({
      targets: ['defaults', 'not IE 11']  // Polyfill for older browsers if needed
    })
  ],
  base: '/',  // Change to '/repo-name/' for GitHub Pages deployment
  resolve: {
    alias: {
      '@': '/src'  // Shorthand for importing from src folder
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {  // Proxy API calls to backend (e.g., electric detection server on localhost:5000)
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,  // For debugging production builds
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor libs for better caching (e.g., chart.js, socket.io)
          vendor: ['chart.js', 'socket.io-client', 'axios']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['chart.js']  // Pre-bundle heavy deps for faster cold starts
  }
})