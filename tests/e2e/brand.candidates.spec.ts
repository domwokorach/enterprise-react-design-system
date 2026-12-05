import { test } from '@playwright/test';
import { open } from '../fixtures/helpers';

// Candidate screenshots for human review. They are written to reports/brand-candidates/ and never touch the approved
// baselines in tests/screenshots. Opt in with BRAND_CANDIDATES=1 (see docs in DESIGN-SYSTEM.md).
test.skip(!process.env.BRAND_CANDIDATES, 'set BRAND_CANDIDATES=1 to capture candidates');

const out = (name: string) => `reports/brand-candidates/${name}.png`;

for (const theme of ['light', 'dark'] as const) {
  test(`candidates ${theme}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('eds-motion', 'reduced'));
    await open(page, '/', theme);
    await page.screenshot({ path: out(`overview-desktop-${theme}`), fullPage: true });
    await page.locator('#app-nav').screenshot({ path: out(`sidebar-expanded-${theme}`) });
    await page.getByRole('button', { name: 'Collapse sidebar' }).click();
    await page.locator('#app-nav').screenshot({ path: out(`sidebar-collapsed-${theme}`) });
    await page.getByRole('button', { name: 'Expand sidebar' }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: out(`overview-mobile-${theme}`) });
    await page.getByRole('button', { name: 'Navigation' }).click();
    await page.screenshot({ path: out(`mobile-drawer-${theme}`) });
  });
}
