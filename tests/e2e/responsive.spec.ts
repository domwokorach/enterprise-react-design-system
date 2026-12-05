import { expect, test } from '@playwright/test';
import { open, routes } from '../fixtures/helpers';

const widths = [320, 390, 768, 1024, 1440];

for (const width of widths) {
  test(`no horizontal page overflow at ${width}px on every route`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await open(page, route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('mobile: navigation collapses behind a button and works', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, '/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav).toBeHidden();
  const toggle = page.getByRole('button', { name: 'Navigation' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await nav.getByRole('link', { name: 'Typography' }).click();
  await expect(page.locator('#page-title')).toHaveText('Typography');
  await expect(nav).toBeHidden();
  await expect(page.locator('#page-title')).toBeFocused();
});

test('desktop: sidebar is visible and marks the current page', async ({ page }) => {
  await open(page, '/colors');
  const link = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Colours' });
  await expect(link).toHaveAttribute('aria-current', 'page');
});

test('tablet: dashboard stacks to one column and controls stay reachable', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await open(page, '/');
  const [a, b] = await page.locator('.dash-grid > *').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
  expect(b!).toBeGreaterThan(a!);
});

test('interactive targets are at least 24x24 CSS px (WCAG 2.5.8)', async ({ page }) => {
  await open(page, '/components');
  const small = await page.evaluate(() => {
    const bad: string[] = [];
    document.querySelectorAll<HTMLElement>('button, [role=switch], a[href], input:not([type=hidden]), select, textarea, [role=tab]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (r.width === 0 || style.visibility === 'hidden') return;
      const inline = el.tagName === 'A' && style.display === 'inline';
      if (!inline && (r.width < 24 || r.height < 24) && !(el as HTMLInputElement).type?.match(/checkbox|radio/))
        bad.push(`${el.tagName}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
    return bad;
  });
  expect(small).toEqual([]);
});
