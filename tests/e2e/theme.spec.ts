import { expect, test, type Page } from '@playwright/test';
import { darkTokens, tokens } from '@/tokens';
import { open } from '../fixtures/helpers';

const bg = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test('theme switcher applies, persists and changes colours', async ({ page }) => {
  await open(page, '/', 'light');
  const light = await bg(page);
  await page.getByLabel('Theme').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await bg(page)).not.toBe(light);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByLabel('Theme')).toHaveValue('dark');
});

test('system theme follows prefers-color-scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page, '/', 'system');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.*/);
  const dark = await bg(page);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(() => bg(page)).not.toBe(dark);
});

for (const [theme, source] of [
  ['light', tokens],
  ['dark', darkTokens],
] as const) {
  test(`CSS variables match generated token values (${theme})`, async ({ page }) => {
    await open(page, '/', theme);
    const names = ['action', 'text', 'surface', 'border', 'focus', 'negative-text', 'info-bg', 'overlay'] as const;
    const result = await page.evaluate((list) => {
      const probe = document.createElement('div');
      document.body.append(probe);
      const out: Record<string, string> = {};
      for (const n of list) {
        probe.style.color = `var(--eds-color-semantic-${n})`;
        out[n] = getComputedStyle(probe).color;
      }
      probe.remove();
      return out;
    }, names);
    const toRgb = (hex: string) => {
      const m = /^#(..)(..)(..)$/.exec(hex);
      if (m)
        return `rgb(${m
          .slice(1)
          .map((h) => parseInt(h, 16))
          .join(', ')})`;
      const a = /^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/.exec(hex)!;
      return `rgba(${a[1]}, ${a[2]}, ${a[3]}, ${a[4]})`;
    };
    for (const n of names) expect(result[n], n).toBe(toRgb(source.color.semantic[n]));
  });
}

test('reduced motion: spinner pulses instead of rotating, skeleton stops shimmering', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, '/components');
  const anim = (sel: string) =>
    page
      .locator(sel)
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
  expect(await anim('#component-spinner .eds-spinner-ring')).toBe('eds-spin');
  expect(await anim('#component-skeleton .eds-skeleton')).toBe('eds-shimmer');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await anim('#component-spinner .eds-spinner-ring')).toBe('eds-pulse');
  expect(await anim('#component-skeleton .eds-skeleton')).toBe('none');
  // Spatial motion tokens collapse; see tests/motion.spec.ts for the full reduced-motion matrix.
  const v = (name: string) => page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);
  expect(await v('--eds-motion-distance-sm')).toBe('0px');
  expect(await v('--eds-motion-scale-press')).toBe('1');
});
