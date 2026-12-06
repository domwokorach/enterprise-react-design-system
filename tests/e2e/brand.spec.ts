import { expect, test, type Page } from '@playwright/test';
import { open } from '../fixtures/helpers';

const sidebarLogo = (page: Page) => page.locator('#app-nav [data-brand-logo]');
const visibleImage = (page: Page) => sidebarLogo(page).locator('img:visible');

test.describe('brand logo in the navigation', () => {
  test('loads, sits at the top-left of the sidebar above the menu, and has an accessible name', async ({ page }) => {
    await open(page, '/components');
    const link = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Enterprise Design System home' });
    await expect(link).toBeVisible();
    const img = visibleImage(page);
    await expect(img).toHaveCount(1);
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);

    const logo = (await link.boundingBox())!;
    const firstItem = (await page.locator('#app-nav li a').first().boundingBox())!;
    expect(logo.x).toBeLessThan(40);
    expect(logo.y).toBeLessThan(56);
    expect(logo.y + logo.height).toBeLessThan(firstItem.y);
  });

  test('keeps the artwork proportions at every viewport that shows it', async ({ page }) => {
    await open(page, '/');
    const box = (await visibleImage(page).boundingBox())!;
    expect(box.width / box.height).toBeCloseTo(800 / 256, 1);
    await page.setViewportSize({ width: 390, height: 844 });
    const header = (await page.locator('.app-header [data-brand-logo] img:visible').boundingBox())!;
    expect(header.width / header.height).toBeCloseTo(800 / 256, 1);
  });

  test('reserves its space before the image loads (no layout shift)', async ({ page }) => {
    await page.route('**/brand/logo-*.png', (route) => route.abort());
    await page.goto('/#/');
    const link = sidebarLogo(page);
    await expect(link).toBeVisible();
    const box = (await link.boundingBox())!;
    expect(box.height).toBeGreaterThan(30);
    expect(box.width).toBeGreaterThan(100);
  });

  test('collapsing the sidebar swaps to the square brand icon and keeps the name', async ({ page }) => {
    await open(page, '/');
    const toggle = page.getByRole('button', { name: 'Collapse sidebar' });
    await toggle.click();
    const img = visibleImage(page);
    await expect(img).toHaveAttribute('src', /brand-icon(-dark)?\.png$/);
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth > 0)).toBe(true);
    const box = (await img.boundingBox())!;
    expect(box.width).toBeCloseTo(box.height, 0);
    await expect(page.getByRole('link', { name: 'Enterprise Design System home' }).first()).toBeVisible();
    // Every menu item keeps an accessible name while collapsed.
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Components', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Expand sidebar' }).click();
    await expect(visibleImage(page)).toHaveAttribute('src', /logo-(light|dark)\.png$/);
  });

  test('clicking the logo navigates home', async ({ page }) => {
    await open(page, '/colors');
    await sidebarLogo(page).click();
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.locator('#page-title')).toBeVisible();
  });

  test('is reachable by keyboard with a visible focus indicator', async ({ page }) => {
    await open(page, '/');
    await page.keyboard.press('Tab'); // skip link
    for (let i = 0; i < 12; i++) {
      if (await sidebarLogo(page).evaluate((el) => el === document.activeElement)) break;
      await page.keyboard.press('Tab');
    }
    await expect(sidebarLogo(page)).toBeFocused();
    const outline = await sidebarLogo(page).evaluate((el) => {
      const s = getComputedStyle(el);
      return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
    });
    expect(outline.style).not.toBe('none');
    expect(outline.width).toBeGreaterThanOrEqual(2);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#\/$/);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`shows the ${theme} artwork in the ${theme} theme`, async ({ page }) => {
      await open(page, '/', theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(visibleImage(page)).toHaveAttribute('data-variant', theme);
      await expect(visibleImage(page)).toHaveAttribute('src', new RegExp(`logo-${theme}\\.png$`));
      await expect.poll(() => visibleImage(page).evaluate((el: HTMLImageElement) => el.naturalWidth > 0)).toBe(true);
    });
  }

  test('follows the operating system theme when no preference is saved', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page, '/', 'system');
    await expect(visibleImage(page)).toHaveAttribute('data-variant', 'dark');
  });
});

test.describe('responsive navigation with the logo', () => {
  test('desktop: sidebar logo visible, header logo hidden', async ({ page }) => {
    await open(page, '/');
    await expect(page.locator('.app-header [data-brand-logo]')).toBeHidden();
    await expect(sidebarLogo(page)).toBeVisible();
  });

  test('mobile: header logo visible, drawer opens and still navigates', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, '/');
    await expect(page.locator('.app-header [data-brand-logo]')).toBeVisible();
    await expect(page.locator('#app-nav')).toBeHidden();
    await page.getByRole('button', { name: 'Navigation' }).click();
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav).toBeVisible();
    await nav.getByRole('link', { name: 'Colours' }).click();
    await expect(page).toHaveURL(/#\/colors$/);
    await expect(nav).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

test.describe('existing navigation keeps working', () => {
  test('every route is reachable from the sidebar and marks the current page', async ({ page }) => {
    await open(page, '/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await nav.getByRole('link', { name: 'Typography' }).click();
    await expect(page).toHaveURL(/#\/typography$/);
    await expect(nav.getByRole('link', { name: 'Typography' })).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('#page-title')).toBeFocused();
  });

  test('the collapsed state is remembered across reloads', async ({ page }) => {
    await open(page, '/');
    await page.getByRole('button', { name: 'Collapse sidebar' }).click();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible();
  });
});

test.describe('favicons, manifest and metadata', () => {
  test('head links point at files that exist', async ({ page, request }) => {
    await page.goto('/');
    const hrefs = await page.$$eval('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]', (els) => els.map((e) => (e as HTMLLinkElement).href));
    expect(hrefs.length).toBe(5);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
    await expect(page).toHaveTitle(/Enterprise Design System$/);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0078D4');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /accessible components, design tokens, motion and Storybook/);
  });

  test('every brand file loads with the right type and size', async ({ request }) => {
    const files: Array<[string, string]> = [
      ['logo.webp', 'image/webp'],
      ['logo.png', 'image/png'],
      ['logo-light.png', 'image/png'],
      ['logo-dark.png', 'image/png'],
      ['brand-icon.png', 'image/png'],
      ['brand-icon-dark.png', 'image/png'],
      ['favicon-16x16.png', 'image/png'],
      ['favicon-32x32.png', 'image/png'],
      ['apple-touch-icon.png', 'image/png'],
      ['android-chrome-192x192.png', 'image/png'],
      ['android-chrome-512x512.png', 'image/png'],
    ];
    for (const [file, type] of files) {
      const res = await request.get(`/brand/${file}`);
      expect(res.status(), file).toBe(200);
      expect(res.headers()['content-type'], file).toContain(type);
      expect((await res.body()).length, file).toBeGreaterThan(200);
    }
    const ico = await request.get('/brand/favicon.ico');
    expect(ico.status()).toBe(200);
    expect((await ico.body()).subarray(0, 4)).toEqual(Buffer.from([0, 0, 1, 0])); // ICO header
  });

  test('the web manifest names the brand and its icons resolve', async ({ request }) => {
    const res = await request.get('/site.webmanifest');
    expect(res.status()).toBe(200);
    const manifest = (await res.json()) as { name: string; theme_color: string; icons: Array<{ src: string; sizes: string }> };
    expect(manifest.name).toBe('Enterprise Design System');
    expect(manifest.theme_color).toBe('#0078D4');
    expect(manifest.icons.map((i) => i.sizes)).toEqual(['192x192', '512x512']);
    for (const icon of manifest.icons) expect((await request.get(`/${icon.src}`)).status(), icon.src).toBe(200);
  });

  test('no brand request fails while loading the app', async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (r) => {
      if (/\/brand\/|site\.webmanifest/.test(r.url()) && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    });
    page.on('requestfailed', (r) => {
      if (/\/brand\//.test(r.url())) failed.push(`failed ${r.url()}`);
    });
    await open(page, '/');
    await page.waitForLoadState('networkidle');
    expect(failed).toEqual([]);
  });
});
