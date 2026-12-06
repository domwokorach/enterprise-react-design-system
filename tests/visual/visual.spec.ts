import { expect, test } from '@playwright/test';
import { open, routes, themes } from '../fixtures/helpers';

// Motion-driven content (charts) is rendered in its settled state: baselines must not depend on animation timing.
// Motion states themselves are captured deterministically in motion.spec.ts.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('eds-motion', 'reduced');
    } catch {
      /* ignore */
    }
  });
});

const name = (route: string) => (route === '/' ? 'overview' : route.slice(1));

for (const theme of themes) {
  for (const route of routes) {
    test(`${name(route)} desktop ${theme} @visual`, async ({ page }) => {
      await open(page, route, theme);
      // Charts measure their container after layout; let them settle before capture.
      if (route === '/data') await page.waitForTimeout(600);
      await expect(page).toHaveScreenshot(`${name(route)}-desktop-${theme}.png`, { fullPage: true, timeout: 30000 });
    });
  }

  test(`gallery mobile ${theme} @visual`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, '/gallery', theme);
    await expect(page).toHaveScreenshot(`gallery-mobile-${theme}.png`, { fullPage: true });
  });

  test(`overview tablet ${theme} @visual`, async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await open(page, '/', theme);
    await expect(page).toHaveScreenshot(`overview-tablet-${theme}.png`, { fullPage: true });
  });

  test(`open modal ${theme} @visual`, async ({ page }) => {
    await open(page, '/modals', theme);
    await page.getByRole('button', { name: 'Open basic modal' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page).toHaveScreenshot(`modal-${theme}.png`);
  });

  test(`open dropdown menu ${theme} @visual`, async ({ page }) => {
    await open(page, '/components', theme);
    const c = page.locator('#component-dropdown');
    await c.getByRole('button', { name: 'Actions' }).click();
    await expect(c.getByRole('menu')).toBeVisible();
    const box = (await c.boundingBox())!;
    await expect(page).toHaveScreenshot(`dropdown-open-${theme}.png`, { clip: { x: box.x, y: box.y, width: box.width, height: 380 } });
  });

  test(`form errors ${theme} @visual`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1500 }); // tall enough that the sticky header never overlaps the form
    await open(page, '/forms', theme);
    await page.getByRole('button', { name: 'Send request' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page).toHaveScreenshot(`form-errors-${theme}.png`);
  });
}
