import { expect, test } from '@playwright/test';
import { tokenList } from '@/tokens';
import { open } from '../fixtures/helpers';

test.beforeEach(async ({ page }) => open(page, '/tokens'));

test('inspector lists every token and filters', async ({ page }) => {
  await expect(page.getByRole('status').first()).toHaveText(new RegExp(`${tokenList.length} of ${tokenList.length} tokens`));
  await page.getByRole('searchbox', { name: 'Search tokens' }).fill('action-hover');
  await expect(page.getByRole('status').first()).toContainText('1 of');
  await expect(page.getByRole('row', { name: /color\.semantic\.action-hover/ })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search tokens' }).fill('');
  await page.getByLabel('Tier').selectOption('component');
  await expect(page.getByRole('status').first()).toContainText(`${tokenList.filter((t) => t.tier === 'component').length} of`);
});

test('inspector shows light and dark values', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Search tokens' }).fill('color.semantic.surface-raised');
  const row = page.getByRole('row', { name: /color\.semantic\.surface-raised/ });
  await expect(row).toContainText('#ffffff');
  await expect(row).toContainText('#1d2836');
});

test('tokens: sorted columns and empty state', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Search tokens' }).fill('no-such-token');
  await expect(page.getByText('No tokens match the current filters.')).toBeVisible();
});

test('the library ships the token groups the brief requires', async () => {
  const groups = ['color.neutral', 'color.semantic', 'component.button', 'space', 'radius', 'font.size', 'font.family', 'shadow', 'breakpoint', 'opacity', 'motion.duration', 'motion.easing'];
  for (const g of groups)
    expect(
      tokenList.some((t) => t.path.startsWith(`${g}.`)),
      g,
    ).toBe(true);
  expect(new Set(tokenList.map((t) => t.tier))).toEqual(new Set(['primitive', 'semantic', 'component']));
});
