import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { open, routes, themes } from '../fixtures/helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations;
const summary = (v: Awaited<ReturnType<typeof scan>>) => v.map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(' ')).join(' | ')}`);

for (const theme of themes) {
  for (const route of routes) {
    test(`axe: ${route} (${theme}) has no WCAG 2.2 A/AA violations @a11y`, async ({ page }) => {
      await open(page, route, theme);
      expect(summary(await scan(page))).toEqual([]);
    });
  }

  test(`axe: open modal, dialog and menu states (${theme}) @a11y`, async ({ page }) => {
    await open(page, '/modals', theme);
    await page.getByRole('button', { name: 'Open basic modal' }).click();
    expect(summary(await scan(page))).toEqual([]);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Delete account…' }).click();
    expect(summary(await scan(page))).toEqual([]);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Invite a teammate' }).click();
    await page.getByRole('button', { name: 'More options' }).click();
    expect(summary(await scan(page))).toEqual([]);
  });

  test(`axe: form with validation errors (${theme}) @a11y`, async ({ page }) => {
    await open(page, '/forms', theme);
    await page.getByRole('button', { name: 'Send request' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    expect(summary(await scan(page))).toEqual([]);
  });

  test(`axe: interactive component states (${theme}) @a11y`, async ({ page }) => {
    await open(page, '/components', theme);
    await page.locator('#component-dropdown').getByRole('button', { name: 'Actions' }).click();
    await page.locator('#component-tooltip').getByRole('button', { name: 'Copy link' }).focus();
    await page.locator('#component-textfield').getByLabel('Live validation').fill('a');
    expect(summary(await scan(page))).toEqual([]);
  });
}

test('focus indicators are visible on keyboard focus @a11y', async ({ page }) => {
  await open(page, '/components');
  await page.keyboard.press('Tab'); // skip link
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  const button = page.locator('#component-button').getByRole('button', { name: 'Primary' });
  await button.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  const outline = await button.evaluate((el) => {
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
  });
  expect(outline.style).toBe('solid');
  expect(outline.width).toBeGreaterThanOrEqual(2);
});

test('skip link moves focus to main content @a11y', async ({ page }) => {
  await open(page, '/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('page language, landmarks and a single h1 @a11y', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('banner')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
});
