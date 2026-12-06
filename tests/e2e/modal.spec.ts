import { expect, test } from '@playwright/test';
import { open } from '../fixtures/helpers';

test.beforeEach(async ({ page }) => open(page, '/modals'));

test('modal: opens focused, contains Tab focus, closes on Escape and restores focus', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Open basic modal' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Basic modal' });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleDescription('This modal has a description and two actions.');
  await expect(dialog.getByRole('button', { name: 'Close dialog' })).toBeFocused();
  // Focus may leave to browser chrome (native dialog behaviour) but never lands on the inert page behind.
  const insideOrOutsidePage = () => dialog.evaluate((el) => el.contains(document.activeElement) || document.activeElement === document.body);
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    expect(await insideOrOutsidePage()).toBe(true);
  }
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Shift+Tab');
    expect(await insideOrOutsidePage()).toBe(true);
  }
  await dialog.getByRole('button', { name: 'Close dialog' }).focus();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('modal: page behind is inert and scroll is locked', async ({ page }) => {
  await page.getByRole('button', { name: 'Open basic modal' }).click();
  const behind = await page.getByRole('button', { name: 'Open long modal' }).evaluate((el: HTMLElement) => {
    el.focus();
    return document.activeElement === el;
  });
  expect(behind).toBe(false); // the page behind the modal is inert
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
});

test('modal: backdrop click and close button dismiss', async ({ page }) => {
  const dialog = page.getByRole('dialog', { name: 'Basic modal' });
  await page.getByRole('button', { name: 'Open basic modal' }).click();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: 'Open basic modal' }).click();
  await dialog.getByRole('button', { name: 'Close dialog' }).click();
  await expect(dialog).toBeHidden();
});

test('modal: pressing inside and releasing on the backdrop does not close', async ({ page }) => {
  await page.getByRole('button', { name: 'Open basic modal' }).click();
  const dialog = page.getByRole('dialog', { name: 'Basic modal' });
  const box = (await dialog.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(4, 4);
  await page.mouse.up();
  await expect(dialog).toBeVisible();
});

test('modal: confirming runs the action', async ({ page }) => {
  await page.getByRole('button', { name: 'Open basic modal' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Basic modal confirmed' })).toBeVisible();
});

test('modal with form: initial focus goes to the first field', async ({ page }) => {
  await page.getByRole('button', { name: 'Invite a teammate' }).click();
  await expect(page.getByRole('dialog', { name: 'Invite a teammate' }).getByLabel('Name')).toBeFocused();
});

test('modal: dropdown inside a dialog works with the keyboard', async ({ page }) => {
  await page.getByRole('button', { name: 'Invite a teammate' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'More options' }).click();
  await expect(dialog.getByRole('menu')).toBeVisible();
  await page.keyboard.press('Escape'); // closes the menu, not the dialog
  await expect(dialog.getByRole('menu')).toBeHidden();
  await expect(dialog).toBeVisible();
});

test('modal: long content scrolls inside the dialog', async ({ page }) => {
  await page.getByRole('button', { name: 'Open long modal' }).click();
  const dialog = page.getByRole('dialog', { name: 'Terms of use' });
  expect(await dialog.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  await expect(dialog.getByRole('button', { name: 'I understand' })).toBeVisible();
});

test('dialog: destructive confirmation is an alertdialog focused on Cancel', async ({ page }) => {
  await page.getByRole('button', { name: 'Delete account…' }).click();
  const dialog = page.getByRole('alertdialog', { name: 'Delete your account?' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await dialog.getByRole('button', { name: 'Delete account' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Account deleted' })).toBeVisible();
});

test('dialog: non-destructive confirmation focuses the confirm button', async ({ page }) => {
  await page.getByRole('button', { name: 'Publish…' }).click();
  await expect(page.getByRole('alertdialog').getByRole('button', { name: 'Publish' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('alertdialog')).toBeHidden();
});

test('gallery modal: toggles are applied only on Apply', async ({ page }) => {
  await page.goto('/#/gallery');
  await page.getByRole('button', { name: 'Open modal', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('switch', { name: 'Workspace updates' }).click();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('switch', { name: 'Workspace updates' })).toHaveAttribute('aria-checked', 'false');
  await page.getByRole('button', { name: 'Open modal', exact: true }).click();
  await page.getByRole('dialog').getByRole('switch', { name: 'Workspace updates' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByRole('switch', { name: 'Workspace updates' })).toHaveAttribute('aria-checked', 'true');
});
