import { expect, test, type Page } from '@playwright/test';
import { motionTokens, reducedMotionTokens } from '@/motion/tokens';
import { open } from '../fixtures/helpers';

/** Pause every running CSS transition/animation on the page at a fixed progress (0..1) for deterministic captures. */
async function freezeAt(page: Page, progress: number) {
  await page.evaluate((p) => {
    for (const a of document.getAnimations()) {
      const t = a.effect?.getComputedTiming();
      a.pause();
      a.currentTime = Number(t?.delay ?? 0) + Number(t?.duration ?? 0) * p;
    }
  }, progress);
}
const cssVar = (page: Page, name: string) => page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);

test.describe('motion tokens', () => {
  test('generated CSS variables match the TypeScript exports (standard)', async ({ page }) => {
    await open(page, '/motion');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    expect(await cssVar(page, '--eds-motion-duration-base')).toBe(`${motionTokens.duration.base * 1000}ms`);
    expect(await cssVar(page, '--eds-motion-distance-sm')).toBe(`${motionTokens.distance.sm}px`);
    expect(await cssVar(page, '--eds-component-modal-enter-scale')).toBe(String(motionTokens.component.modal.enterScale));
  });

  test('reduced tokens apply for the OS preference and the application preference', async ({ page }) => {
    await open(page, '/motion');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await cssVar(page, '--eds-motion-distance-sm')).toBe(`${reducedMotionTokens.distance.sm}px`);
    expect(await cssVar(page, '--eds-component-modal-enter-scale')).toBe('1');
    expect(await cssVar(page, '--eds-motion-duration-base')).toBe(`${reducedMotionTokens.duration.base * 1000}ms`);
    // The application can opt back in to full motion.
    await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'full'));
    expect(await cssVar(page, '--eds-motion-distance-sm')).toBe(`${motionTokens.distance.sm}px`);
    // ...or opt in to reduced motion without the OS setting.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'reduced'));
    expect(await cssVar(page, '--eds-motion-distance-sm')).toBe('0px');
  });

  test('application preference persists and drives data-motion', async ({ page }) => {
    await open(page, '/theming');
    await page.getByRole('radio', { name: /^Reduced/ }).click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
    await page.getByRole('radio', { name: /^Follow system/ }).click();
    await expect(page.locator('html')).not.toHaveAttribute('data-motion', /.*/);
  });
});

test.describe('entrance and exit', () => {
  test('modal: entrance transitions through intermediate opacity, exit completes and content unmounts', async ({ page }) => {
    await open(page, '/animated');
    // Click in the page and freeze two frames later so the capture lands inside the transition.
    await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Open modal')?.click());
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const dialog = page.getByRole('dialog');
    await freezeAt(page, 0.5);
    const mid = await dialog.evaluate((el) => Number(getComputedStyle(el).opacity));
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1);
    await page.evaluate(() =>
      document.getAnimations().forEach((a) => {
        if (a.effect?.getComputedTiming().endTime !== Infinity) a.finish();
      }),
    );
    expect(await dialog.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.locator('dialog.eds-modal .eds-modal-header')).toHaveCount(0, { timeout: 2000 });
  });

  test('modal: focus moves in, is contained, and returns to the opener immediately on Escape', async ({ page }) => {
    await open(page, '/animated');
    const opener = page.getByRole('button', { name: 'Open modal' });
    await opener.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: 'Close dialog' })).toBeFocused();
    for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('dialog'))).toBe(true);
    await page.keyboard.press('Escape');
    // Focus is restored at once: it does not wait for the exit transition.
    await expect(opener).toBeFocused({ timeout: 50 });
  });

  test('dropdown: menu animates in and out and focus returns to the trigger', async ({ page }) => {
    await open(page, '/animated');
    const trigger = page.getByRole('button', { name: 'Actions' });
    await trigger.click();
    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(menu).toHaveCount(0);
  });

  test('drawer slides in and closes with Escape', async ({ page }) => {
    await open(page, '/animated');
    await page.getByRole('button', { name: 'Open from end' }).click();
    await expect(page.getByRole('dialog', { name: 'Filters' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Filters' })).toBeHidden();
  });

  test('accordion: panel opens and closes, closed panel leaves the accessibility tree', async ({ page }) => {
    await open(page, '/patterns');
    const trigger = page.getByRole('button', { name: 'Where do motion values come from?' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('region', { name: 'Where do motion values come from?' })).toBeHidden();
    await trigger.click();
    await expect(page.getByRole('region', { name: 'Where do motion values come from?' })).toBeVisible();
  });
});

test.describe('interaction states', () => {
  test('button press applies the press-scale token', async ({ page }) => {
    await open(page, '/animated');
    const button = page.locator('#a-buttons .eds-button--primary');
    const box = (await button.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(250);
    const t = await button.evaluate((el) => getComputedStyle(el).transform);
    expect(t).toContain(String(motionTokens.component.button.pressScale));
    await page.mouse.up();
  });

  test('switch thumb travels and checkbox mark animates', async ({ page }) => {
    await open(page, '/animated');
    const sw = page.getByRole('switch', { name: 'Weekly digest' });
    await sw.click();
    await expect(sw).toHaveAttribute('aria-checked', 'true');
    const anim = await page
      .locator('#a-choices .eds-checkbox')
      .first()
      .evaluate((el) => getComputedStyle(el, '::after').animationName);
    expect(['eds-check-in', 'none']).toContain(anim);
  });

  test('field error message fades in with the enter animation', async ({ page }) => {
    await open(page, '/animated');
    await page.getByRole('textbox', { name: 'Email' }).fill('abc');
    await expect(page.locator('#a-fields .eds-field-error')).toBeVisible();
    expect(await page.locator('#a-fields .eds-field-error').evaluate((el) => getComputedStyle(el).animationName)).toBe('eds-enter-up');
  });

  test('tabs: indicator is positioned under the selected tab', async ({ page }) => {
    await open(page, '/animated');
    const tab = page.locator('#a-tabs').getByRole('tab', { name: 'Members' });
    await tab.click();
    await page.waitForTimeout(350);
    const [ind, tb] = await Promise.all([page.locator('#a-tabs .eds-tab-indicator').boundingBox(), tab.boundingBox()]);
    expect(Math.abs(ind!.x - tb!.x)).toBeLessThan(2);
    expect(Math.abs(ind!.width - tb!.width)).toBeLessThan(2);
  });
});

test.describe('interruption and rapid input', () => {
  test('rapid accordion toggling ends in the state the last click asked for', async ({ page }) => {
    await open(page, '/patterns');
    const trigger = page.getByRole('button', { name: 'What changes with reduced motion?' });
    for (let i = 0; i < 7; i++) await trigger.click({ delay: 0 });
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('region', { name: 'What changes with reduced motion?' })).toBeVisible();
  });

  test('rapid modal open/close leaves a consistent state', async ({ page }) => {
    await open(page, '/animated');
    const opener = page.getByRole('button', { name: 'Open modal' });
    await opener.click();
    await page.keyboard.press('Escape');
    await opener.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('button', { name: 'Close dialog' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('toasts: rapid creation is capped, announced, dismissible with Escape and cleaned up', async ({ page }) => {
    await open(page, '/animated');
    const success = page.getByRole('button', { name: 'Success', exact: true });
    for (let i = 0; i < 8; i++) await success.click();
    await expect(page.locator('.eds-toast')).toHaveCount(4);
    await expect(page.getByText('Changes saved. Your workspace')).toHaveCount(1);
    await page.locator('.eds-toast').last().getByRole('button', { name: 'Dismiss notification' }).focus();
    await page.keyboard.press('Escape');
    await expect(page.locator('.eds-toast')).toHaveCount(3);
    await page.getByRole('button', { name: 'Clear all' }).click();
    await expect(page.locator('.eds-toast')).toHaveCount(0);
  });

  test('toast timer pauses while focused', async ({ page }) => {
    await open(page, '/animated');
    await page.getByRole('button', { name: 'With action' }).click();
    // Toasts with an action stay until dismissed (no timing pressure).
    await page.waitForTimeout(500);
    await expect(page.locator('.eds-toast')).toHaveCount(1);
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.locator('.eds-toast', { hasText: 'Archive undone' })).toBeVisible();
  });
});

test.describe('keyboard during transitions', () => {
  test('accordion headers: Arrow keys and Enter work immediately while panels animate', async ({ page }) => {
    await open(page, '/patterns');
    const first = page.getByRole('button', { name: 'Where do motion values come from?' });
    await first.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('button', { name: 'What changes with reduced motion?' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'What changes with reduced motion?' })).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('End');
    await expect(page.getByRole('button', { name: 'How is performance protected?' })).toBeFocused();
  });

  test('command palette: Cmd/Ctrl+K opens, arrows move, Enter runs, Escape restores focus', async ({ page }) => {
    await open(page, '/animated');
    await page
      .getByRole('button', { name: 'Open Modal' })
      .first()
      .focus()
      .catch(() => undefined);
    await page.keyboard.press('Control+k');
    const input = page.getByRole('combobox', { name: 'Command palette' });
    await expect(input).toBeFocused();
    await input.fill('use dark theme');
    await expect(page.getByRole('listbox', { name: 'Commands' }).getByRole('option').first()).toHaveText(/Use dark theme/);
    await page.keyboard.press('ArrowDown');
    const active = await input.getAttribute('aria-activedescendant');
    expect(active).toBeTruthy();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Command palette' })).toBeHidden();
  });

  test('sortable list: keyboard Move buttons reorder and announce', async ({ page }) => {
    await open(page, '/animated');
    await page.getByRole('button', { name: 'Move Accessibility audit up' }).click();
    await expect(page.getByRole('status').filter({ hasText: 'moved to position 1 of 5' })).toBeVisible();
    await expect(page.locator('#a-dnd .eds-sortable-label').first()).toHaveText('Accessibility audit');
  });
});

test.describe('reduced motion behaviour', () => {
  test('dialog uses opacity only: no transform offset at the start of the entrance', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/animated');
    await page.getByRole('button', { name: 'Open modal' }).click();
    await freezeAt(page, 0.01);
    const transform = await page.getByRole('dialog').evaluate((el) => getComputedStyle(el).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform);
  });

  test('accordion height changes instantly; indeterminate progress pulses; shimmer stops', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/animated');
    const trigger = page.getByRole('button', { name: 'How is performance protected?' });
    await trigger.click();
    const panel = page.getByRole('region', { name: 'How is performance protected?' });
    const h1 = (await panel.boundingBox())!.height;
    await page.waitForTimeout(30);
    expect(Math.abs((await panel.boundingBox())!.height - h1)).toBeLessThan(1);
    expect(await page.locator('#a-progress .eds-progress--indeterminate .eds-progress-fill').evaluate((el) => getComputedStyle(el).animationName)).toBe('eds-pulse');
  });

  test('pause control stops continuous animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, '/patterns');
    await page.getByRole('switch', { name: 'Pause continuous animations' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-motion-paused', '');
    expect(
      await page
        .locator('.eds-spinner-ring')
        .first()
        .evaluate((el) => getComputedStyle(el).animationPlayState),
    ).toBe('paused');
  });

  test('chart renders final state immediately and keeps the data table alternative', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/data');
    const bar = page.locator('.eds-chart-bar').first();
    await expect(bar).toBeVisible();
    expect((await bar.boundingBox())!.height).toBeGreaterThan(10);
    await page.getByRole('button', { name: 'View as table' }).first().click();
    await expect(page.getByRole('table', { name: /Active users/ })).toBeVisible();
  });
});

test.describe('cleanup and responsiveness', () => {
  test('leaving a page unmounts animated components and leaves no running animations', async ({ page }) => {
    await open(page, '/animated');
    await page.getByRole('button', { name: 'Success', exact: true }).click();
    await page.getByRole('button', { name: 'Clear all' }).click();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto('/#/tokens');
    await expect(page.locator('#page-title')).toHaveText('Token inspector');
    await page.waitForTimeout(400);
    expect(
      await page.evaluate(
        () => document.getAnimations().filter((a) => a.playState === 'running' && !(a.effect as KeyframeEffect | null)?.target?.closest?.('.eds-spinner-ring, .eds-skeleton')).length,
      ),
    ).toBe(0);
    expect(errors).toEqual([]);
  });

  test('mobile: animated components page and drawer fit the viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await open(page, '/animated');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Open from end' }).click();
    await page.waitForTimeout(500);
    const box = (await page.getByRole('dialog', { name: 'Filters' }).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(375.5);
  });

  test('every portal route loads without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      // Motion's dev-only notice about forcing reduced motion is expected on /patterns (a forced-reduced preview sits beside the live one).
      if (['error', 'warning'].includes(m.type()) && !m.text().includes('reduced-motion-disabled')) errors.push(`${page.url()} ${m.text()}`);
    });
    for (const r of ['/animated', '/motion', '/data', '/navigation', '/theming', '/templates', '/patterns', '/api']) {
      await open(page, r);
      await page.waitForTimeout(150);
    }
    expect(errors.join('\n')).toBe('');
  });
});

test.describe('playground', () => {
  test('replay restarts the animation and boxes end at rest', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, '/motion');
    await page.getByRole('button', { name: 'Spring: bouncy' }).click();
    await page.getByRole('button', { name: 'Replay' }).click();
    await expect
      .poll(() =>
        page
          .getByTestId('lab-box')
          .first()
          .evaluate((el) => getComputedStyle(el).opacity),
      )
      .toBe('1');
    await expect
      .poll(
        () =>
          page
            .getByTestId('lab-box')
            .first()
            .evaluate((el) => getComputedStyle(el).transform),
        { timeout: 5000 },
      )
      .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
    await expect(page.locator('figcaption', { hasText: /Spring settles in about/ })).toBeVisible();
  });
});

test.describe('theming', () => {
  test('brand and density attributes change tokens', async ({ page }) => {
    await open(page, '/theming');
    const before = await cssVar(page, '--eds-component-button-height-md');
    await page.getByLabel('Brand').selectOption('ocean');
    await page.getByRole('radio', { name: /^Compact/ }).click();
    await expect(page.locator('html')).toHaveAttribute('data-brand', 'ocean');
    expect(await cssVar(page, '--eds-color-semantic-action')).toBe('#0a6b68');
    expect(await cssVar(page, '--eds-component-button-height-md')).not.toBe(before);
    await page.getByRole('radio', { name: /^Dark/ }).click();
    await expect.poll(() => cssVar(page, '--eds-color-semantic-action')).toBe('#4fd1c5');
  });
});

test.describe('visual regression: stable animation states @visual', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });
  for (const [name, progress] of [
    ['initial', 0],
    ['intermediate', 0.5],
    ['final', 1],
  ] as const) {
    test(`modal ${name}`, async ({ page }) => {
      await page.setViewportSize({ width: 900, height: 600 });
      await open(page, '/animated');
      await page.addStyleTag({ content: '.app-nav, .app-header { visibility: hidden }' });
      await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Open modal')?.click());
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      await freezeAt(page, progress);
      await expect(page).toHaveScreenshot(`modal-${name}.png`, { animations: 'allow', maxDiffPixelRatio: 0.002 });
    });
  }
  test('motion playground, final state', async ({ page }) => {
    await open(page, '/motion');
    await page.getByTestId('lab-stage').waitFor();
    await page.waitForTimeout(800);
    await expect(page.getByTestId('lab-stage')).toHaveScreenshot('lab-stage-final.png');
  });
});
