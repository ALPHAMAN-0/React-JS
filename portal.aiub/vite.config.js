import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // index.html in this folder is a separate static login page,
  // so the React app has its own index.html in src/.
  root: 'src',
  publicDir: '../public',
  envDir: '..',
  server: { port: 3000, open: true },
  build: { outDir: '../build', emptyOutDir: true },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './setupTests.js',
  },
})
