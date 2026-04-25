import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // Development server config
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },

  // Build optimization for production
  build: {
    // Target modern browsers
    target: 'es2020',
    
    // Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true
      }
    },

    // Code splitting
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendors
          'vendor-react': ['react', 'react-dom', 'react-router-dom']
        }
      }
    },

    // Source maps for debugging (can disable in production)
    sourcemap: process.env.NODE_ENV === 'production' ? false : true,

    // CSS code splitting
    cssCodeSplit: true,

    // Chunk size warnings
    chunkSizeWarningLimit: 500
  },

  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom'
    ]
  },

  // Environment variables
  define: {
    'import.meta.env.APP_VERSION': JSON.stringify(process.env.npm_package_version),
    'import.meta.env.BUILD_TIME': JSON.stringify(new Date().toISOString())
  }
})
