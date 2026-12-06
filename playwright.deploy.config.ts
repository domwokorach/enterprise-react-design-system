import { defineConfig, devices } from '@playwright/test';

// Post-deployment verification against a live URL. Not part of `npm test`.
//   DEPLOY_URL        required, e.g. https://enterprise-design-system-iota.vercel.app
//   EXPECTED_SHA      optional, the commit the deployment must be serving (CI always sets it)
//   EXPECTED_HOST     optional, defaults to the host of DEPLOY_URL
export default defineConfig({
  testDir: './tests/deploy',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report-deploy' }]],
  use: { baseURL: process.env.DEPLOY_URL, locale: 'en-GB', timezoneId: 'UTC', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } }],
});
