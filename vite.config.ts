import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The showcase app (apps/showcase) consumes the library from src/ through the public barrels, as a consumer would.
export default defineConfig({
  root: path.resolve(import.meta.dirname, 'apps/showcase'),
  plugins: [react()],
  base: './',
  // Pre-bundle every Motion entry point together so they share one React instance in dev.
  optimizeDeps: { include: ['motion/react', 'motion/react-m'] },
  resolve: { dedupe: ['react', 'react-dom'], alias: { '@stories': path.resolve(import.meta.dirname, 'stories'), '@': path.resolve(import.meta.dirname, 'src') } },
  build: { outDir: path.resolve(import.meta.dirname, 'showcase-dist'), emptyOutDir: true },
  server: { fs: { allow: [import.meta.dirname] } },
});
