import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const base = process.env.DEPLOY_URL;
if (!base) throw new Error('DEPLOY_URL is required');
const expectedHost = process.env.EXPECTED_HOST ?? new URL(base).host;
const expectedSha = process.env.EXPECTED_SHA;

const sections = ['Overview', 'Foundations', 'Design tokens', 'Typography', 'Colours', 'Icons', 'Components', 'Animated components', 'Motion playground', 'Themes'];

const watchConsole = (page: Page) => {
  const problems: string[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  return problems;
};

test.describe.configure({ mode: 'parallel' });

test('serves HTTP 200 from the expected production domain', async ({ request }) => {
  const res = await request.get('/');
  expect(res.status()).toBe(200);
  expect(new URL(res.url()).host).toBe(expectedHost);
  expect(res.headers()['content-type']).toContain('text/html');
  expect(await res.text()).toContain('<div id="root">');
});

test('serves the expected commit (not a cached older deployment)', async ({ request }) => {
  // The alias can lag the deploy command by a short while: poll until it flips, then fail loudly.
  await expect
    .poll(
      async () => {
        const res = await request.get(`/version.json?cb=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
        return res.ok() ? (await res.json()).sha : `HTTP ${res.status()}`;
      },
      { timeout: 180_000, intervals: [2_000, 5_000, 10_000], message: `version.json sha should equal ${expectedSha ?? '(any)'}` },
    )
    .toEqual(expectedSha ? expectedSha : expect.stringMatching(/^[0-9a-f]{40}$/));
});

test('sends security headers', async ({ request }) => {
  const h = (await request.get('/')).headers();
  expect(h['strict-transport-security']).toMatch(/max-age=\d{7,}/);
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['permissions-policy']).toContain('camera=()');
});

test('renders the portal with no console errors, and every static asset resolves', async ({ page }) => {
  const problems = watchConsole(page);
  const bad: string[] = [];
  const kinds = new Set<string>();
  page.on('response', (r) => {
    kinds.add(r.request().resourceType());
    if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('#page-title')).toBeVisible();
  await expect(page).toHaveTitle(/Enterprise Design System/);
  const nav = page.getByRole('navigation', { name: 'Primary' });
  expect((await nav.getByRole('link').allInnerTexts()).filter(Boolean).slice(0, sections.length)).toEqual(sections);
  for (const k of ['stylesheet', 'script', 'image']) expect(kinds.has(k), `${k} requested`).toBe(true);
  // Fonts are optional (system stack is acceptable) but any that are requested must load.
  const fontsReady = await page.evaluate(async () => (await document.fonts.ready).status);
  expect(fontsReady).toBe('loaded');
  for (const path of ['/brand/favicon-32x32.png', '/site.webmanifest', '/version.json']) {
    const res = await page.request.get(path);
    expect(res.status(), path).toBe(200);
  }
  expect(bad).toEqual([]);
  expect(problems).toEqual([]);
});

test('navigation and routing work, including deep links and reload', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/#/icons');
  await expect(page.locator('#page-title')).toBeVisible();
  await page.reload();
  await expect(page.locator('#page-title')).toContainText(/icons/i);
  const nav = page.getByRole('navigation', { name: 'Primary' });
  for (const label of ['Components', 'Foundations', 'Overview']) {
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('aria-current', 'page');
  }
  expect(problems).toEqual([]);
});

test('light and dark themes both apply and persist', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('eds-theme', 'light'));
  await page.reload();
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = await bg();
  await page.getByLabel('Theme').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await bg()).not.toBe(light);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

for (const [name, width, height] of [
  ['mobile', 375, 800],
  ['tablet', 768, 1024],
  ['desktop', 1440, 1000],
] as const) {
  test(`${name} layout has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const route of ['/', '/components', '/icons']) {
      await page.goto(`/#${route}`);
      await expect(page.locator('#page-title')).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, route).toBeLessThanOrEqual(1);
    }
  });
}

test('critical interaction: icon search and selection', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/#/icons');
  await page.getByLabel('Search icons').fill('shield-check');
  await page.getByRole('button', { name: /^shield-check$/ }).click();
  await expect(page.getByRole('complementary', { name: 'shield-check details' })).toBeVisible();
  expect(problems).toEqual([]);
});

for (const scheme of ['light', 'dark'] as const) {
  test(`accessibility smoke (${scheme}): no serious or critical axe violations`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('eds-theme', t), scheme);
    for (const route of ['/', '/components']) {
      await page.goto(`/#${route}`);
      await expect(page.locator('#page-title')).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
      const blocking = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(blocking.map((v) => `${route} ${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
    }
  });
}

test('performance budget: fast first response, bounded transfer size', async ({ page }) => {
  const start = Date.now();
  let transferred = 0;
  page.on('response', async (r) => {
    const len = Number((await r.allHeaders())['content-length'] ?? 0);
    transferred += len;
  });
  const res = await page.goto('/', { waitUntil: 'load' });
  expect(res?.status()).toBe(200);
  expect(Date.now() - start, 'load event under 8s').toBeLessThan(8_000);
  const nav = await page.evaluate(() => {
    const e = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    return { ttfb: e.responseStart - e.startTime, dcl: e.domContentLoadedEventEnd - e.startTime };
  });
  expect(nav.ttfb, 'TTFB under 1.5s').toBeLessThan(1_500);
  expect(nav.dcl, 'DOMContentLoaded under 4s').toBeLessThan(4_000);
  expect(transferred, 'compressed transfer under 3MB').toBeLessThan(3 * 1024 * 1024);
});
