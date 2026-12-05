import { expect, test } from '@playwright/test';
import { component, open } from '../fixtures/helpers';

test.beforeEach(async ({ page }) => open(page, '/components'));

test('Button: keyboard activation and loading state', async ({ page }) => {
  const c = component(page, 'button');
  const save = c.getByRole('button', { name: 'Save changes' });
  await save.focus();
  await page.keyboard.press('Enter');
  const busy = c.getByRole('button', { name: /Saving/ });
  await expect(busy).toHaveAttribute('aria-busy', 'true');
  await expect(c.getByRole('button', { name: 'Save changes' })).toBeVisible({ timeout: 5000 });
  await expect(c.getByRole('button', { name: 'Disabled' })).toBeDisabled();
});

test('TextField: live validation exposes error to assistive technology', async ({ page }) => {
  const field = component(page, 'textfield').getByLabel('Live validation');
  await field.fill('ab');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription('Error: Enter at least 3 characters.');
  await field.fill('abcd');
  await expect(field).not.toHaveAttribute('aria-invalid', 'true');
});

test('TextField: label, helper text and disabled state', async ({ page }) => {
  const c = component(page, 'textfield');
  await expect(c.getByLabel('With helper')).toHaveAccessibleDescription('Form field helper text');
  await expect(c.getByLabel('Disabled')).toBeDisabled();
});

test('Checkbox: select-all reflects indeterminate state', async ({ page }) => {
  const c = component(page, 'checkbox');
  const all = c.getByLabel('Select all');
  expect(await all.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(true);
  await c.getByLabel('SMS').check();
  await c.getByLabel('Push').check();
  await expect(all).toBeChecked();
  expect(await all.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(false);
  await all.uncheck();
  await expect(c.getByLabel('Email')).not.toBeChecked();
});

test('RadioGroup: arrow keys move the selection', async ({ page }) => {
  const group = component(page, 'radiobutton').getByRole('group', { name: 'Delivery speed' });
  await group.getByRole('radio', { name: /Standard/ }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(group.getByRole('radio', { name: /Express/ })).toBeChecked();
  await expect(group.getByRole('radio', { name: /Collect/ })).toBeDisabled();
});

test('Select: native select with placeholder', async ({ page }) => {
  const select = component(page, 'select').getByLabel('Country');
  await expect(select).toHaveValue('');
  await select.selectOption('ng');
  await expect(select).toHaveValue('ng');
});

test('Switch: Space toggles aria-checked', async ({ page }) => {
  const sw = component(page, 'switch').getByRole('switch', { name: 'Workspace updates' });
  await sw.focus();
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('Space');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await expect(component(page, 'switch').getByRole('switch', { name: 'Disabled switch' })).toBeDisabled();
});

test('Alert: negative alerts are role=alert and dismissible', async ({ page }) => {
  const c = component(page, 'alert');
  await expect(c.getByRole('alert')).toContainText('Payment failed');
  await c.getByRole('button', { name: 'Dismiss' }).click();
  await expect(c.getByText('Scheduled maintenance')).toBeHidden();
});

test('Avatar: has an accessible name and falls back when the image fails', async ({ page }) => {
  const c = component(page, 'avatar');
  await expect(c.getByRole('img', { name: 'Jamie Morgan' })).toBeVisible();
  await expect(c.getByRole('img', { name: 'Broken image' })).toContainText('BI');
});

test('Tooltip: shows on focus, dismisses with Escape, described by', async ({ page }) => {
  const c = component(page, 'tooltip');
  const btn = c.getByRole('button', { name: 'Copy link' });
  await btn.focus();
  const tip = c.getByRole('tooltip', { name: 'Copies the link to your clipboard' });
  await expect(tip).toBeVisible();
  await expect(btn).toHaveAccessibleDescription('Copies the link to your clipboard');
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
});

test('Tooltip: hoverable content stays visible', async ({ page }) => {
  const c = component(page, 'tooltip');
  await c.getByRole('button', { name: 'Right' }).hover();
  const tip = c.getByRole('tooltip', { name: /Hover, focus/ });
  await expect(tip).toBeVisible();
  await tip.hover();
  await expect(tip).toBeVisible();
});

test('ActionMenu: keyboard selection and disabled item', async ({ page }) => {
  const menu = component(page, 'actionmenu').getByRole('group', { name: 'Menu Heading' });
  await expect(menu.getByRole('button', { name: 'Edit' })).toBeDisabled();
  const move = menu.getByRole('button', { name: 'Move' });
  await move.focus();
  await page.keyboard.press('Enter');
  await expect(move).toHaveAttribute('aria-pressed', 'true');
});

test('Dropdown: menu button keyboard pattern', async ({ page }) => {
  const c = component(page, 'dropdown');
  const trigger = c.getByRole('button', { name: 'Actions' });
  await trigger.focus();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  const menu = c.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('menuitem', { name: 'Edit' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
  await page.keyboard.press('End');
  await expect(menu.getByRole('menuitem', { name: 'Delete' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Edit' })).toBeFocused();
  await page.keyboard.press('d');
  await expect(menu.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(menu.getByRole('menuitem', { name: 'Delete' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(c.getByRole('status')).toHaveText('Last selected: Delete');
  await expect(trigger).toBeFocused();
});

test('Dropdown: disabled item does nothing; outside click closes', async ({ page }) => {
  const c = component(page, 'dropdown');
  await c.getByRole('button', { name: 'Actions' }).click();
  await c.getByRole('menuitem', { name: 'Archive' }).click({ force: true });
  await expect(c.getByRole('menu')).toBeVisible();
  await expect(c.getByRole('menuitem', { name: 'Archive' })).toHaveAttribute('aria-disabled', 'true');
  await page.locator('h1').click();
  await expect(c.getByRole('menu')).toBeHidden();
});

test('Tabs: arrows, Home/End, disabled tabs are skipped', async ({ page }) => {
  const c = component(page, 'tabs');
  const overview = c.getByRole('tab', { name: 'Overview' });
  await overview.focus();
  await page.keyboard.press('ArrowRight');
  await expect(c.getByRole('tab', { name: 'Members' })).toHaveAttribute('aria-selected', 'true');
  await expect(c.getByRole('tabpanel')).toContainText('Four members');
  await page.keyboard.press('End');
  await expect(c.getByRole('tab', { name: 'Billing' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(overview).toBeFocused();
  await expect(c.getByRole('tab', { name: 'Legacy' })).toBeDisabled();
});

test('Table: sorting is announced with aria-sort', async ({ page }) => {
  const c = component(page, 'table');
  const rows = c.getByRole('row');
  await expect(c.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('aria-sort', 'ascending');
  await c.getByRole('button', { name: 'Seats' }).click();
  await expect(c.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute('aria-sort', 'ascending');
  await expect(rows.nth(1)).toContainText('Dev Patel');
  await c.getByRole('button', { name: 'Seats' }).click();
  await expect(c.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute('aria-sort', 'descending');
  await expect(rows.nth(1)).toContainText('Amara Okafor');
  await expect(c.getByRole('status')).toHaveText('Sorted by Seats, descending');
});

test('Pagination: current page, next/previous and collapsed ranges', async ({ page }) => {
  const c = component(page, 'pagination');
  const nav = c.getByRole('navigation', { name: 'Pagination' });
  await expect(nav.getByRole('button', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('button', { name: 'Next page' }).click();
  await expect(nav.getByRole('button', { name: 'Page 6' })).toHaveAttribute('aria-current', 'page');
  await expect(c.getByRole('status')).toHaveText('Page 6 of 20');
  await nav.getByRole('button', { name: 'Page 20' }).click();
  await expect(nav.getByRole('button', { name: 'Next page' })).toBeDisabled();
});

test('Spinner and Skeleton: status text and decorative skeleton', async ({ page }) => {
  await expect(component(page, 'spinner').getByRole('status').filter({ hasText: 'Loading medium' })).toHaveCount(1);
  await expect(component(page, 'skeleton').locator('.eds-skeleton').first()).toHaveAttribute('aria-hidden', 'true');
});

test('Component search filters by name, keyword and category', async ({ page }) => {
  const search = page.getByRole('searchbox', { name: 'Search components' });
  await search.fill('menu');
  await expect(page.locator('#component-dropdown')).toBeVisible();
  await expect(page.locator('#component-actionmenu')).toBeVisible();
  await expect(page.locator('#component-button')).toHaveCount(0);
  await expect(page.getByRole('status').first()).toContainText('components');
  await search.fill('zzzz');
  await expect(page.getByText('No components match')).toBeVisible();
  await search.fill('');
  await page.getByLabel('Category').selectOption('Overlays');
  await expect(page.locator('#component-modal')).toBeVisible();
  await expect(page.locator('#component-table')).toHaveCount(0);
});

test('all 36 components are listed', async ({ page }) => {
  await expect(page.locator('.component-card')).toHaveCount(36);
});
