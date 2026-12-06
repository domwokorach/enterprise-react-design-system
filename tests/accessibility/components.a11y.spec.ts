import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { component, open, themes } from '../fixtures/helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page, include?: string) => {
  const builder = new AxeBuilder({ page }).withTags(TAGS);
  if (include) builder.include(include);
  const { violations } = await builder.analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
};

for (const theme of themes) {
  test.describe(`components (${theme})`, () => {
    test(`axe: every component section on /components, one scan each @a11y`, async ({ page }) => {
      test.setTimeout(180_000);
      await open(page, '/components', theme);
      const ids = await page.locator('section.component-card').evaluateAll((els) => els.map((e) => e.id));
      expect(ids.length).toBeGreaterThan(25);
      const failures: string[] = [];
      for (const id of ids) {
        for (const v of await scan(page, `#${id}`)) failures.push(`${id} → ${v}`);
      }
      expect(failures).toEqual([]);
    });

    test(`axe: drawer open from each edge @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      for (const name of ['Open from end', 'Open from start']) {
        await component(page, 'drawer').getByRole('button', { name }).click();
        const dialog = page.getByRole('dialog', { name: 'Filters' });
        await expect(dialog).toBeVisible();
        expect(await scan(page)).toEqual([]);
        await page.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
        await expect(component(page, 'drawer').getByRole('button', { name })).toBeFocused();
      }
    });

    test(`axe: popovers open @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      const trigger = component(page, 'popover').getByRole('button', { name: /Share/ });
      await trigger.click();
      await expect(page.getByRole('dialog', { name: 'Share this report' })).toBeVisible();
      expect(await scan(page)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog', { name: 'Share this report' })).toBeHidden();
      await component(page, 'popover')
        .getByRole('button', { name: /More info/ })
        .click();
      expect(await scan(page)).toEqual([]);
    });

    test(`axe: command palette open, filtered and with an active option @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      await component(page, 'commandpalette').getByRole('button', { name: 'Open command palette' }).click();
      const input = page.getByRole('combobox', { name: 'Command palette' });
      await expect(input).toBeFocused();
      expect(await scan(page)).toEqual([]);
      await page.keyboard.press('ArrowDown');
      await expect(input).toHaveAttribute('aria-activedescendant', /.+/);
      expect(await scan(page)).toEqual([]);
      await input.fill('zzzz-no-match');
      expect(await scan(page)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(input).toBeHidden();
    });

    test(`axe: toasts of every tone, with action @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      const section = component(page, 'toast');
      for (const name of ['Success', 'Error', 'With action']) await section.getByRole('button', { name, exact: true }).click();
      await expect(page.getByText('Changes saved')).toBeVisible();
      await expect(page.getByText('Upload failed')).toBeVisible();
      expect(await scan(page)).toEqual([]);
    });

    test(`axe: accordion expanded, tabs, pagination and sidebar states @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      const accordion = component(page, 'accordion');
      const header = accordion.getByRole('button').nth(-1); // last header starts collapsed; a stable locator survives the click
      await header.click();
      await expect(header).toHaveAttribute('aria-expanded', 'true');
      expect(await scan(page, '#component-accordion')).toEqual([]);

      const tabs = component(page, 'tabs').getByRole('tab');
      await tabs.first().focus();
      await page.keyboard.press('ArrowRight');
      await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
      expect(await scan(page, '#component-tabs')).toEqual([]);

      await component(page, 'pagination').getByRole('button', { name: 'Next page' }).click();
      expect(await scan(page, '#component-pagination')).toEqual([]);

      const sidebar = component(page, 'sidebar');
      const toggle = sidebar.getByRole('button', { name: /collapse|expand/i }).first();
      if (await toggle.count()) {
        await toggle.click();
        expect(await scan(page, '#component-sidebar')).toEqual([]);
      }
    });

    test(`axe: sortable list after keyboard reorder @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      const section = component(page, 'sortable');
      await section
        .getByRole('button', { name: /^Move .* down/ })
        .first()
        .click();
      expect(await scan(page, '#component-sortable')).toEqual([]);
    });

    test(`axe: dropdown, action menu and tooltip open by keyboard @a11y`, async ({ page }) => {
      await open(page, '/components', theme);
      const menuButton = component(page, 'dropdown').getByRole('button', { name: 'Actions' });
      await menuButton.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('menu')).toBeVisible();
      expect(await scan(page)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(menuButton).toBeFocused();
      const tipTrigger = component(page, 'tooltip').getByRole('button', { name: 'Copy link' });
      await tipTrigger.focus();
      await expect(page.getByRole('tooltip')).toBeVisible();
      expect(await scan(page)).toEqual([]);
    });

    test(`axe: forced error states on every form control @a11y`, async ({ page }) => {
      await open(page, '/forms', theme);
      await page.getByRole('button', { name: 'Send request' }).click();
      await expect(page.getByRole('alert')).toBeVisible();
      const invalid = page.locator('[aria-invalid="true"]');
      expect(await invalid.count()).toBeGreaterThan(0);
      for (const el of await invalid.all()) await expect(el).toHaveAccessibleDescription(/.+/);
      expect(await scan(page)).toEqual([]);
    });
  });
}

test.describe('user preferences and reflow', () => {
  for (const theme of themes) {
    test(`axe: forced-colors active (${theme}) @a11y`, async ({ page }) => {
      await page.emulateMedia({ forcedColors: 'active' });
      await open(page, '/components', theme);
      // Colour-contrast is not meaningful under forced colours; the browser owns the palette.
      const { violations } = await new AxeBuilder({ page }).withTags(TAGS).disableRules(['color-contrast']).analyze();
      expect(violations.map((v) => v.id)).toEqual([]);
    });

    test(`axe: reduced motion (${theme}) @a11y`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, '/components', theme);
      expect(await scan(page)).toEqual([]);
    });

    test(`reflow at 320 CSS px: no horizontal page scroll, axe clean (${theme}) @a11y`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      for (const route of ['/', '/components', '/forms', '/modals']) {
        await open(page, route, theme);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${route} horizontal overflow`).toBeLessThanOrEqual(0);
        expect(await scan(page), route).toEqual([]);
      }
    });
  }

  test('text spacing override (WCAG 1.4.12) does not clip text in buttons and fields @a11y', async ({ page }) => {
    await open(page, '/components');
    await page.addStyleTag({
      content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }',
    });
    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('button, label, h2, h3')]
        .filter((el) => el.offsetParent && el.offsetWidth > 1 && getComputedStyle(el).overflow !== 'visible' && el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.textContent?.trim().slice(0, 40)),
    );
    expect(clipped).toEqual([]);
  });
});
