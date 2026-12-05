import { defineConfig, devices } from '@playwright/test';

// Runs axe against every story in the static Storybook build (run `npm run build-storybook` first).
export default defineConfig({
  testDir: './tests',
  testMatch: ['**/storybook.a11y.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:6007', locale: 'en-GB' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npx vite preview --outDir storybook-static --host 127.0.0.1 --port 6007 --strictPort', url: 'http://127.0.0.1:6007/iframe.html', reuseExistingServer: !process.env.CI },
});
