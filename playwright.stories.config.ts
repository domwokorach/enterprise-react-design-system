import { defineConfig, devices } from '@playwright/test';

// Runs axe against every story in the static Storybook build (run `npm run build-storybook` first).
export default defineConfig({
  testDir: './tests',
  testMatch: ['**/storybook.a11y.spec.ts', '**/storybook.brand.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:6007', locale: 'en-GB' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // vite.config.ts roots Vite at apps/showcase, so `vite preview --outDir storybook-static` looked in the wrong place.
  // scripts/serve-static.mjs resolves the directory from the repository root and fails fast on an incomplete build.
  webServer: {
    command: 'node scripts/serve-static.mjs storybook-static 6007',
    url: 'http://127.0.0.1:6007/iframe.html',
    timeout: 30_000,
    reuseExistingServer: !process.env.CI,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
