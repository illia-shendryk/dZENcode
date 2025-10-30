import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'node:url'

// Fix for Windows ESM paths
const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
      ],
    },
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    server: {
      deps: {
        inline: ['react', 'react-dom'],
      },
    },
    resolve: {
      conditions: ['browser', 'module', 'import', 'default'],
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/styles/base/mixins" as *;
          @use "@/styles/base/animations" as *;
        `,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  ssr: {
    optimizeDeps: {
      include: ['react-router-dom', 'react-router']
    },
    resolve: {
      conditions: ['react-server', 'node'],
      externalConditions: ['node', 'import'],
    },
    external: ['node:async_hooks', 'node:buffer', 'node:util']
  },
  optimizeDeps: {
    exclude: ['*.svg'],
    include: ['react-router-dom', 'react-router']
  },
  build: {
    emptyOutDir: false, // Don't empty the output directory to avoid database locking issues
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
})
