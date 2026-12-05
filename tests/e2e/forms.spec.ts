import { expect, test } from '@playwright/test';
import { open } from '../fixtures/helpers';

test.beforeEach(async ({ page }) => open(page, '/forms'));

test('submitting an empty form shows a focused error summary linked to fields', async ({ page }) => {
  await page.getByRole('button', { name: 'Send request' }).click();
  const summary = page.getByRole('alert');
  await expect(summary).toContainText('There are 5 problems with your submission');
  await expect(summary).toBeFocused();
  await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Full name')).toHaveAccessibleDescription('Error: Enter your full name.');
  await summary.getByRole('link', { name: /Email address/ }).click();
  await expect(page.getByLabel('Email address')).toBeFocused();
});

test('invalid email format has a specific message', async ({ page }) => {
  await page.getByLabel('Email address').fill('nope');
  await page.getByLabel('Email address').blur();
  await expect(page.getByLabel('Email address')).toHaveAccessibleDescription(/Error: Enter an email address in the correct format/);
});

test('radio group and checkbox errors clear when corrected', async ({ page }) => {
  await page.getByRole('button', { name: 'Send request' }).click();
  const plan = page.getByRole('group', { name: /Plan/ });
  await expect(plan).toHaveAccessibleDescription('Error: Choose a plan.');
  await plan.getByRole('radio', { name: /Team/ }).check();
  await expect(plan).not.toHaveAccessibleDescription(/Error/);
  await page.getByLabel('I accept the terms').check();
  await expect(page.getByText('Accept the terms to continue.')).toBeHidden();
});

test('message length is validated', async ({ page }) => {
  await page.getByLabel('Message').fill('x'.repeat(205));
  await page.getByLabel('Message').blur();
  await expect(page.getByLabel('Message')).toHaveAccessibleDescription(/5 too many/);
});

test('a valid form submits and shows a success alert', async ({ page }) => {
  await page.getByLabel('Full name').fill('Amara Okafor');
  await page.getByLabel('Email address').fill('amara@example.com');
  await page.getByLabel('Role').selectOption('engineer');
  await page.getByRole('radio', { name: /Team/ }).check();
  await page.getByLabel('I accept the terms').check();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Request sent' })).toContainText('amara@example.com');
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('the form is operable by keyboard alone', async ({ page }) => {
  await page.getByLabel('Full name').focus();
  await page.keyboard.type('Amara');
  await page.keyboard.press('Tab');
  await page.keyboard.type('amara@example.com');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Role')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('radio', { name: /Free/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: /Team/ })).toBeChecked();
});
