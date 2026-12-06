// Builds the showcase under several base paths (local relative, GitHub Pages sub-path, Vercel root) and checks that every
// brand file referenced from the HTML, manifest and bundled code resolves inside the build. Also validates the brand file set.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const required = [
  'logo.webp',
  'logo.png',
  'logo-light.png',
  'logo-dark.png',
  'brand-icon.png',
  'brand-icon-dark.png',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'android-chrome-192x192.png',
  'android-chrome-512x512.png',
];
let failed = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${detail}`}`);
  if (!ok) failed += 1;
};

// PNG dimensions are readable from the IHDR chunk.
const pngSize = (file) => {
  const b = readFileSync(file);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), hasAlpha: [4, 6].includes(b[25]) };
};
const pub = path.join(root, 'apps/showcase/public');
for (const f of required) check(`brand/${f} exists`, existsSync(path.join(pub, 'brand', f)));
check('site.webmanifest exists', existsSync(path.join(pub, 'site.webmanifest')));
for (const [f, w, h] of [
  ['favicon-16x16.png', 16, 16],
  ['favicon-32x32.png', 32, 32],
  ['apple-touch-icon.png', 180, 180],
  ['android-chrome-192x192.png', 192, 192],
  ['android-chrome-512x512.png', 512, 512],
  ['brand-icon.png', 512, 512],
]) {
  const s = pngSize(path.join(pub, 'brand', f));
  check(`${f} is ${w}x${h}`, s.width === w && s.height === h, `${s.width}x${s.height}`);
}
for (const f of ['logo.png', 'logo-light.png', 'logo-dark.png']) {
  const s = pngSize(path.join(pub, 'brand', f));
  check(`${f} keeps the 800:256 ratio and has transparency`, s.width === 800 && s.height === 256 && s.hasAlpha, JSON.stringify(s));
}

const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(path.join(dir, n)).isDirectory() ? walk(path.join(dir, n)) : [path.join(dir, n)]));

for (const base of ['./', '/enterprise-react-design-system/', '/']) {
  const out = mkdtempSync(path.join(tmpdir(), 'brand-'));
  const r = spawnSync('npx', ['vite', 'build', '--base', base, '--outDir', out, '--emptyOutDir'], { cwd: root, encoding: 'utf8' });
  check(`vite build with base ${base}`, r.status === 0, r.stderr.slice(-400));
  if (r.status !== 0) continue;
  const html = readFileSync(path.join(out, 'index.html'), 'utf8');
  const hrefs = [...html.matchAll(/<link[^>]+rel="(?:icon|shortcut icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  check(`base ${base}: head has 5 icon/manifest links`, hrefs.length === 5, String(hrefs.length));
  const resolve = (href) => {
    const clean = href.replace(/^\.\//, '');
    const rel = base === './' ? clean : clean.startsWith(base) ? clean.slice(base.length) : null;
    return rel === null ? null : path.join(out, rel);
  };
  for (const href of hrefs) {
    const file = resolve(href);
    check(`base ${base}: ${href} resolves`, !!file && existsSync(file), String(file));
  }
  check(`base ${base}: no unreplaced %BASE_URL%`, !html.includes('%BASE_URL%'));
  // The component builds asset URLs from import.meta.env.BASE_URL, so the bundle must carry the same base.
  const js = walk(out)
    .filter((f) => f.endsWith('.js'))
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n');
  check(`base ${base}: bundle uses the configured base for brand images`, js.includes('brand/') && ['"', "'", '`'].some((q) => js.includes(`${q}${base}${q}`)));
  const manifest = JSON.parse(readFileSync(path.join(out, 'site.webmanifest'), 'utf8'));
  for (const icon of manifest.icons) check(`base ${base}: manifest icon ${icon.src} exists`, existsSync(path.join(out, icon.src)));
  rmSync(out, { recursive: true, force: true });
}
console.log(failed ? `\n${failed} brand check(s) failed` : '\nAll brand checks passed');
process.exit(failed ? 1 : 0);
