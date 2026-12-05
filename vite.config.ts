import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The showcase app lives in demo/ and consumes the library from src/ exactly as a consumer would.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'showcase-dist', emptyOutDir: true },
});
