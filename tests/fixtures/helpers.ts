import { expect, type Page } from '@playwright/test';

export const routes = [
  '/',
  '/gallery',
  '/components',
  '/playground',
  '/typography',
  '/colors',
  '/tokens',
  '/forms',
  '/modals',
  '/animated',
  '/motion',
  '/data',
  '/navigation',
  '/theming',
  '/templates',
  '/patterns',
  '/api',
  '/foundations',
  '/icons',
  '/accessibility',
  '/installation',
  '/quality',
  '/changelog',
] as const;
export type Theme = 'light' | 'dark';
export const themes: Theme[] = ['light', 'dark'];

/** Open a showcase route with a given saved theme preference. */
export async function open(page: Page, route: string, theme: Theme | 'system' = 'light') {
  await page.addInitScript((t) => {
    try {
      if (!sessionStorage.getItem('eds-test-init')) {
        localStorage.setItem('eds-theme', t);
        sessionStorage.setItem('eds-test-init', '1');
      }
    } catch {
      /* ignore */
    }
  }, theme);
  await page.goto(`/#${route}`);
  await expect(page.locator('#page-title')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

export const component = (page: Page, id: string) => page.locator(`#component-${id}`);
