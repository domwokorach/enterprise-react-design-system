// Builds the showcase, checks bundle budgets, then measures animation frame times and long tasks in Chromium.
// Writes docs/motion-performance-report.json. Frame timings are machine- and load-dependent: they are recorded, not promised.
import { spawn, execFileSync } from 'node:child_process';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import os from 'node:os';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const budgets = JSON.parse(await readFile(new URL('tokens/motion-budgets.json', root), 'utf8'));
const failures = [];

execFileSync('npx', ['vite', 'build'], { cwd: root.pathname, stdio: 'ignore' });
const assets = new URL('showcase-dist/assets/', root);
const sizes = {};
for (const f of await readdir(assets)) {
  const buf = await readFile(new URL(f, assets));
  sizes[f] = { bytes: (await stat(new URL(f, assets))).size, gzipKB: Math.round((gzipSync(buf).length / 1024) * 100) / 100 };
}
const pick = (re) => Object.entries(sizes).find(([n]) => re.test(n));
const bundle = {
  initialJsGzipKB: pick(/^index-.*\.js$/)?.[1].gzipKB,
  motionFeaturesChunkGzipKB: pick(/^features-.*\.js$/)?.[1].gzipKB,
  lazyDragChunkGzipKB: pick(/^SortableDrag-.*\.js$/)?.[1].gzipKB,
  cssGzipKB: pick(/^index-.*\.css$/)?.[1].gzipKB,
};
for (const [k, limit] of Object.entries(budgets.bundle)) {
  if (bundle[k] === undefined) failures.push(`bundle ${k}: chunk not found (code splitting regressed?)`);
  else if (bundle[k] > limit) failures.push(`bundle ${k}: ${bundle[k]} KB > budget ${limit} KB`);
}

const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4180', '--strictPort'], { cwd: root.pathname, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4180/#/animated');
await page.waitForSelector('#page-title');
await page.evaluate(() => document.fonts.ready);

const measure = async (name, action) => {
  await page.evaluate(() => {
    window.__m = { frames: [], long: 0, peak: 0, active: true };
    const po = new PerformanceObserver((l) => {
      window.__m.long += l.getEntries().length;
    });
    try {
      po.observe({ entryTypes: ['longtask'] });
    } catch {
      /* unsupported */
    }
    window.__po = po;
    let last = 0;
    const tick = (t) => {
      if (last) window.__m.frames.push(t - last);
      last = t;
      window.__m.peak = Math.max(window.__m.peak, document.getAnimations().length);
      if (window.__m.active) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await action();
  await page.waitForTimeout(700);
  const r = await page.evaluate(() => {
    window.__m.active = false;
    window.__po.disconnect();
    return window.__m;
  });
  const f = [...r.frames].sort((a, b) => a - b);
  const q = (p) => Math.round((f[Math.min(f.length - 1, Math.floor(f.length * p))] ?? 0) * 10) / 10;
  const out = {
    scenario: name,
    frames: f.length,
    p50FrameMs: q(0.5),
    p95FrameMs: q(0.95),
    maxFrameMs: q(1),
    framesOver20ms: f.filter((x) => x > 20).length,
    longTasks: r.long,
    peakConcurrentAnimations: r.peak,
  };
  if (out.p95FrameMs > budgets.runtime.p95FrameMs) failures.push(`${name}: p95 frame ${out.p95FrameMs} ms > ${budgets.runtime.p95FrameMs} ms`);
  if (out.longTasks > budgets.runtime.maxLongTasks) failures.push(`${name}: ${out.longTasks} long tasks > ${budgets.runtime.maxLongTasks}`);
  if (out.peakConcurrentAnimations > budgets.runtime.maxConcurrentAnimations) failures.push(`${name}: ${out.peakConcurrentAnimations} concurrent CSS animations`);
  return out;
};

const click = (name, exact = true) => page.getByRole('button', { name, exact }).click();
const scenarios = [];
scenarios.push(
  await measure('modal open and close', async () => {
    await click('Open modal');
    await page.waitForTimeout(400);
    await page.keyboard.press('Escape');
  }),
);
scenarios.push(
  await measure('drawer open and close', async () => {
    await click('Open from end');
    await page.waitForTimeout(400);
    await page.keyboard.press('Escape');
  }),
);
scenarios.push(
  await measure('dropdown menu', async () => {
    await click('Actions');
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
  }),
);
scenarios.push(
  await measure('accordion toggles (3)', async () => {
    for (const n of ['Where do motion values come from?', 'What changes with reduced motion?', 'How is performance protected?']) {
      await click(n);
      await page.waitForTimeout(120);
    }
  }),
);
scenarios.push(
  await measure('toast burst (4)', async () => {
    for (let i = 0; i < 4; i++) {
      await click('Success');
      await page.waitForTimeout(80);
    }
    await click('Clear all');
  }),
);
scenarios.push(
  await measure('chart data update', async () => {
    await click('Randomise data');
  }),
);
scenarios.push(
  await measure('sidebar collapse', async () => {
    await page.getByRole('button', { name: 'Collapse sidebar' }).first().click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Expand sidebar' }).first().click();
  }),
);
scenarios.push(
  await measure('command palette', async () => {
    await page.keyboard.press('Control+k');
    await page.keyboard.type('set', { delay: 40 });
    await page.keyboard.press('Escape');
  }),
);

await browser.close();
server.kill();

const report = {
  generated: new Date().toISOString(),
  environment: {
    node: process.version,
    platform: `${os.platform()} ${os.release()}`,
    cpu: os.cpus()[0]?.model,
    cores: os.cpus().length,
    browser: 'Chromium (Playwright, headless)',
    note: 'Desktop headless Chromium only. No mobile hardware was measured. Frame intervals under headless rAF are throttled to display refresh and are indicative only.',
  },
  bundleBudgets: budgets.bundle,
  bundle,
  assets: sizes,
  runtimeBudgets: budgets.runtime,
  scenarios,
  failures,
};
await writeFile(new URL('docs/motion-performance-report.json', root), JSON.stringify(report, null, 2) + '\n');
console.table(scenarios);
console.log(bundle);
if (failures.length) {
  console.error(failures.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
console.log('Motion budgets met.');
