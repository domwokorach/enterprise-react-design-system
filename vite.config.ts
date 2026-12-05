import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The showcase app lives in demo/ and consumes the library from src/ exactly as a consumer would.
export default defineConfig({
  plugins: [react()],
  base: './',
  // Pre-bundle every Motion entry point together so they share one React instance in dev.
  optimizeDeps: { include: ['motion/react', 'motion/react-m'] },
  resolve: { dedupe: ['react', 'react-dom'] },
  build: { outDir: 'showcase-dist', emptyOutDir: true },
});
