import { expect, test } from '@playwright/test';

// Runs against the static Storybook build (npm run build-storybook, then npm run test:stories).
test.describe('storybook branding', () => {
  test('manager shows the logo and title, and keeps search and navigation', async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (r) => {
      if (/\/brand\/|site\.webmanifest/.test(r.url()) && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    });
    await page.goto('/');
    const logo = page.locator('img[src*="brand/logo-"]').first();
    await expect(logo).toBeVisible();
    await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    const box = (await logo.boundingBox())!;
    expect(box.x).toBeLessThan(200);
    expect(box.y).toBeLessThan(120);
    expect(box.width / box.height).toBeCloseTo(800 / 256, 1);
    await expect(page.getByPlaceholder('Find components')).toBeVisible();
    await expect(page.locator('link[rel="shortcut icon"], link[rel="icon"]').first()).toHaveAttribute('href', /brand\/favicon/);
    await page.waitForLoadState('networkidle');
    expect(failed).toEqual([]);
  });

  test('brand files are served', async ({ request }) => {
    for (const file of ['brand/logo-light.png', 'brand/logo-dark.png', 'brand/favicon.ico', 'brand/favicon-32x32.png', 'brand/favicon-16x16.png', 'brand/apple-touch-icon.png', 'site.webmanifest']) {
      expect((await request.get(`/${file}`)).status(), file).toBe(200);
    }
  });

  for (const theme of ['light', 'dark']) {
    test(`BrandLogo story renders the ${theme} artwork`, async ({ page }) => {
      await page.goto(`/iframe.html?id=navigation-brandlogo--default&viewMode=story&globals=theme:${theme}`);
      const img = page.locator('[data-brand-logo] img:visible');
      await expect(img).toHaveAttribute('data-variant', theme);
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth > 0)).toBe(true);
    });
  }

  test('welcome page carries the logo', async ({ page }) => {
    await page.goto('/iframe.html?id=welcome--docs&viewMode=docs');
    await expect(page.getByRole('heading', { name: 'Enterprise Design System', level: 1 })).toBeVisible();
    await expect(page.locator('[data-brand-logo] img:visible')).toHaveCount(1);
  });
});
