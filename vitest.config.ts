import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Unit and component tests run in jsdom. Browser behaviour (layout, native <dialog>, visual regression)
// is covered by Playwright in tests/.
export default defineConfig({
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom'] },
  test: {
    environment: 'jsdom',
    include: ['unit/**/*.test.{ts,tsx}'],
    setupFiles: ['unit/setup.ts'],
    css: false,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/tokens.ts', 'src/**/*.d.ts'],
      reporter: ['text-summary', 'html', 'json-summary'],
      reportsDirectory: 'coverage',
    },
  },
});
