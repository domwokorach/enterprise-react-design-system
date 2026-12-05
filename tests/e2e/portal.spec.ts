import { expect, test } from '@playwright/test';
import { open } from '../fixtures/helpers';

const sections = [
  'Overview',
  'Foundations',
  'Design tokens',
  'Typography',
  'Colours',
  'Icons',
  'Components',
  'Animated components',
  'Motion playground',
  'Themes',
  'Patterns',
  'Templates',
  'Accessibility',
  'Component API',
  'Installation',
  'Testing and QA',
  'Changelog',
];

test('primary navigation lists every portal section in order and each link opens its page', async ({ page }) => {
  await open(page, '/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  // The brand logo is the first link and has no text of its own (its name comes from aria-label).
  const labels = (await nav.getByRole('link').allInnerTexts()).filter(Boolean);
  expect(labels.slice(0, sections.length)).toEqual(sections);
  for (const label of ['Icons', 'Installation', 'Testing and QA', 'Changelog', 'Foundations', 'Accessibility']) {
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(page.locator('#page-title')).toBeFocused();
    await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('aria-current', 'page');
  }
});

test.describe('icons gallery', () => {
  test('search, category filter, size and colour controls update the gallery', async ({ page }) => {
    await open(page, '/icons');
    const grid = page.getByRole('list', { name: 'Icons' });
    const status = page.getByRole('status').first();
    await expect(status).toContainText(/^\d+ of \d+ icons/);

    await page.getByLabel('Search icons').fill('cart');
    await expect(grid.getByRole('button', { name: /shopping-cart/ })).toBeVisible();
    await expect(status).toContainText(/^[1-9]\d* of/);
    await page.getByLabel('Search icons').fill('zzzz-not-an-icon');
    await expect(page.getByText(/No icons match/)).toBeVisible();
    await page.getByLabel('Search icons').fill('');

    await page.getByLabel('Category').selectOption('security');
    const shown = await grid.getByRole('button').count();
    expect(shown).toBeGreaterThan(3);
    await expect(grid.getByRole('button', { name: /shield-check/ })).toBeVisible();
    await expect(grid.getByRole('button', { name: /shopping-cart/ })).toHaveCount(0);

    await page.getByLabel('Size').selectOption('xl');
    await expect(grid.locator('svg').first()).toHaveAttribute('width', '32');
    await page.getByLabel('Colour').selectOption('positive');
    await expect(grid.locator('svg').first()).toHaveClass(/eds-icon--positive/);
  });

  test('selecting an icon shows copyable import examples', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await open(page, '/icons');
    await page.getByLabel('Search icons').fill('shield-check');
    await page.getByRole('button', { name: /^shield-check$/ }).click();
    const detail = page.getByRole('complementary', { name: 'shield-check details' });
    await expect(detail.getByText("import { ShieldCheckIcon } from '@domwokorach/enterprise-react-design-system';", { exact: false })).toBeVisible();
    await detail.getByRole('button', { name: 'Copy named import' }).click();
    await expect(detail.getByRole('button', { name: 'Copied' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<ShieldCheckIcon');
  });

  test('the grid is a single tab stop with arrow-key navigation', async ({ page }) => {
    await open(page, '/icons');
    const buttons = page.getByRole('list', { name: 'Icons' }).getByRole('button');
    const first = buttons.nth(0);
    await first.focus();
    await page.keyboard.press('ArrowRight');
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await expect(buttons.last()).toBeFocused();
    await page.keyboard.press('Home');
    await expect(first).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(first).not.toBeFocused();
    // Only the active tile is tabbable.
    expect(await buttons.evaluateAll((els) => els.filter((e) => (e as HTMLElement).tabIndex === 0).length)).toBe(1);
  });
});

test('component cards document import, variants, tokens and accessibility, and copy works', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, '/components');
  const card = page.locator('#component-button');
  await card.getByText(/^Documentation:/).click();
  await expect(card.getByRole('heading', { name: 'Supported variants and options' })).toBeVisible();
  await expect(card.getByRole('heading', { name: 'Design tokens' })).toBeVisible();
  await expect(card.getByText('--eds-component-button-height-md')).toBeVisible();
  await card.getByRole('button', { name: 'Copy import' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("from '@domwokorach/enterprise-react-design-system'");
});

test('installation, quality, accessibility and changelog pages render real content', async ({ page }) => {
  await open(page, '/installation');
  await expect(page.getByText('npm install @domwokorach/enterprise-react-design-system react react-dom')).toBeVisible();
  await open(page, '/quality');
  await expect(page.getByRole('rowheader', { name: 'npm run verify:package' })).toBeVisible();
  await open(page, '/accessibility');
  await expect(page.getByRole('table', { name: 'Accessibility surface by component' })).toBeVisible();
  await open(page, '/changelog');
  await expect(page.getByRole('heading', { name: /0\.3\.0/ })).toBeVisible();
});
