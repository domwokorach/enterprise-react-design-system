import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Axe over every story in the static Storybook build, in both themes.
interface Entry {
  id: string;
  type: string;
  title: string;
  name: string;
}

test.describe('storybook stories', () => {
  let entries: Entry[] = [];
  test.beforeAll(async ({ request }) => {
    const res = await request.get('/index.json');
    const index = (await res.json()) as { entries: Record<string, Entry> };
    entries = Object.values(index.entries).filter((e) => e.type === 'story');
  });

  test('index is not empty', () => expect(entries.length).toBeGreaterThan(60));

  for (const theme of ['light', 'dark']) {
    test(`all stories pass axe (${theme})`, async ({ page, request }) => {
      test.setTimeout(600_000);
      const res = await request.get('/index.json');
      const index = (await res.json()) as { entries: Record<string, Entry> };
      const stories = Object.values(index.entries).filter((e) => e.type === 'story');
      const failures: string[] = [];
      for (const s of stories) {
        await page.goto(`/iframe.html?id=${s.id}&viewMode=story&globals=theme:${theme}`);
        await page.locator('#storybook-root > *, #storybook-root').first().waitFor({ state: 'attached' });
        await page.waitForTimeout(150);
        // Storybook's a11y addon runs its own axe pass inside the iframe; wait for it instead of racing it.
        let violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations'] = [];
        for (let attempt = 0; ; attempt++) {
          try {
            ({ violations } = await new AxeBuilder({ page }).include('#storybook-root').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze());
            break;
          } catch (e) {
            if (attempt >= 8 || !String(e).includes('already running')) throw e;
            await page.waitForTimeout(400);
          }
        }
        if (violations.length) failures.push(`${s.id}: ${violations.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`);
      }
      expect(failures).toEqual([]);
    });
  }
});
