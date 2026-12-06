// Packs the library and verifies the tarball in a separate, freshly installed React + TypeScript + Vite app.
//   node scripts/verify-package.mjs [path/to/package.tgz]
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const run = (cmd, args, cwd, opts = {}) => execFileSync(cmd, args, { cwd, stdio: opts.quiet ? 'pipe' : 'inherit', encoding: 'utf8' });
const checks = [];
const check = (name, ok, detail = '') => {
  checks.push({ name, ok });
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${detail ? ` (${detail})` : ''}`);
  if (!ok) process.exitCode = 1;
};

const work = mkdtempSync(join(tmpdir(), 'eds-verify-'));
let tarball = process.argv[2] && resolve(process.argv[2]);
if (!tarball) {
  console.log('Packing…');
  const out = run('npm', ['pack', '--json', '--pack-destination', work], root, { quiet: true });
  const info = JSON.parse(out.slice(out.indexOf('[')))[0];
  tarball = join(work, info.filename);
  const files = info.files.map((f) => f.path);
  check(
    'tarball contains only dist, README, CHANGELOG and the icon licence notice',
    files.every((f) => /^(dist\/|README\.md|CHANGELOG\.md|NOTICE-icons\.md|package\.json)/.test(f)) && files.includes('NOTICE-icons.md'),
    `${files.length} files, ${(info.size / 1024).toFixed(0)} kB`,
  );
  check('tarball has no source maps, tests or stories', !files.some((f) => /\.(map|spec\.ts)$|stories|tests\//.test(f)));
  check(
    'tarball ships declarations, CSS and tokens',
    ['dist/index.d.ts', 'dist/tokens.d.ts', 'dist/styles.css', 'dist/tokens.css', 'dist/tokens.json', 'dist/figma/variables.light.tokens.json'].every((f) => files.includes(f)),
  );
}
console.log(`Tarball: ${tarball}`);

const app = join(work, 'consumer');
mkdirSync(join(app, 'src'), { recursive: true });
const NAME = pkg.name;
writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'consumer', private: true, type: 'module', version: '0.0.0' }, null, 2));
console.log('Installing into a clean consumer app…');
run(
  'npm',
  [
    'install',
    '--no-audit',
    '--no-fund',
    '--loglevel=error',
    tarball,
    'react@18.3.1',
    'react-dom@18.3.1',
    '@types/react@18',
    '@types/react-dom@18',
    'typescript@5.7',
    'vite@5',
    '@vitejs/plugin-react@4',
    'react-aria-components@^1.23.0',
    '@internationalized/date@^3.12.0',
  ],
  app,
);

writeFileSync(
  join(app, 'tsconfig.json'),
  JSON.stringify(
    {
      compilerOptions: { target: 'ES2022', lib: ['ES2022', 'DOM'], module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx', strict: true, noEmit: true, skipLibCheck: false, types: [] },
      include: ['src'],
    },
    null,
    2,
  ),
);
writeFileSync(join(app, 'src/env.d.ts'), `declare module '*.css';\n`);
writeFileSync(
  join(app, 'src/main.tsx'),
  `
import { createRoot } from 'react-dom/client';
import { Button, TextField, Modal, Table, Pagination, type ButtonProps } from '${NAME}';
import { tokens, tokenList, cssVar } from '${NAME}/tokens';
import '${NAME}/styles.css';

const props: ButtonProps = { variant: 'primary', size: 'lg' };
// @ts-expect-error unknown variant must be rejected by the public types
const bad: ButtonProps = { variant: 'nope' };
void bad;
const accent: string = tokens.color.semantic.action;
const first = tokenList[0]?.path;
const v: string = cssVar('color.semantic.action');
createRoot(document.getElementById('root')!).render(
  <div>
    <Button {...props}>Hello {accent} {first} {v}</Button>
    <TextField label="Name" />
    <Modal open={false} title="t" onClose={() => undefined} />
    <Table caption="c" columns={[{ key: 'a', header: 'A' }]} rows={[{ a: 1 }]} getRowKey={(_, i) => String(i)} />
    <Pagination page={1} pageCount={3} onPageChange={() => undefined} />
  </div>,
);
`,
);
writeFileSync(
  join(app, 'src/button-only.tsx'),
  `
import { createRoot } from 'react-dom/client';
import { Button } from '${NAME}';
createRoot(document.getElementById('root')!).render(<Button>Only a button</Button>);
`,
);
writeFileSync(
  join(app, 'src/icon-only.tsx'),
  `
import { createRoot } from 'react-dom/client';
import { SearchIcon } from '${NAME}';
createRoot(document.getElementById('root')!).render(<SearchIcon label="Search" size="lg" tone="muted" />);
`,
);
writeFileSync(
  join(app, 'src/optional.tsx'),
  `
import { createRoot } from 'react-dom/client';
import { ComboBox, DatePicker } from '${NAME}/aria';
import { ShimmerButton, NumberTicker } from '${NAME}/effects';
import '${NAME}/styles.css';
import '${NAME}/effects.css';
createRoot(document.getElementById('root')!).render(
  <div>
    <ComboBox label="Country" options={[{ id: 'uk', label: 'United Kingdom' }]} />
    <DatePicker label="Start" defaultValue="2026-03-14" />
    <ShimmerButton>Go</ShimmerButton>
    <NumberTicker value={42} />
  </div>,
);
`,
);
for (const [file, entry] of [
  ['index.html', 'main'],
  ['button.html', 'button-only'],
  ['optional.html', 'optional'],
  ['icon.html', 'icon-only'],
])
  writeFileSync(
    join(app, file),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>t</title></head><body><div id="root"></div><script type="module" src="/src/${entry}.tsx"></script></body></html>`,
  );
writeFileSync(
  join(app, 'vite.config.mjs'),
  `import react from '@vitejs/plugin-react';
const pages = { button: ['dist-button', 'button.html'], optional: ['dist-optional', 'optional.html'], icon: ['dist-icon', 'icon.html'] };
export default ({ mode }) => ({ plugins: [react()], build: { outDir: (pages[mode] ?? ['dist-full'])[0], rollupOptions: { input: (pages[mode] ?? [, 'index.html'])[1] } } });`,
);

console.log('Type-checking the consumer…');
try {
  run('npx', ['tsc', '-p', '.'], app);
  check('consumer app type-checks against shipped declarations (strict, skipLibCheck off)', true);
} catch {
  check('consumer app type-checks against shipped declarations (strict, skipLibCheck off)', false);
}

console.log('Building the consumer…');
run('npx', ['vite', 'build', '--logLevel', 'error'], app);
run('npx', ['vite', 'build', '--mode', 'button', '--logLevel', 'error'], app);
run('npx', ['vite', 'build', '--mode', 'optional', '--logLevel', 'error'], app);
run('npx', ['vite', 'build', '--mode', 'icon', '--logLevel', 'error'], app);
const read = (dir, ext) =>
  readdirSync(join(app, dir, 'assets'))
    .filter((f) => f.endsWith(ext))
    .map((f) => readFileSync(join(app, dir, 'assets', f), 'utf8'))
    .join('\n');
const fullJs = read('dist-full', '.js');
const buttonJs = read('dist-button', '.js');
check('consumer production build succeeds', existsSync(join(app, 'dist-full/index.html')));
check('bundled CSS carries tokens and component styles', /--eds-color-semantic-action/.test(read('dist-full', '.css')) && /\.eds-pagination/.test(read('dist-full', '.css')));
check('full bundle includes the components it imports', fullJs.includes('eds-pagination') && fullJs.includes('eds-table'));
check(
  'tree-shaking: a Button-only app excludes Table, Pagination, Modal and the token list',
  !buttonJs.includes('eds-pagination') && !buttonJs.includes('eds-table') && !buttonJs.includes('eds-modal') && !buttonJs.includes('color.semantic.action'),
  `${(buttonJs.length / 1024).toFixed(0)} kB vs ${(fullJs.length / 1024).toFixed(0)} kB`,
);
const optJs = read('dist-optional', '.js');
const optCss = read('dist-optional', '.css');
check(
  'optional entry points (./aria, ./effects, effects.css) build from the tarball',
  existsSync(join(app, 'dist-optional/optional.html')) && optJs.includes('eds-combobox') && optJs.includes('eds-fx-shimmer-button') && /\.eds-fx-marquee/.test(optCss) && /\.eds-calendar/.test(optCss),
);
check('core bundle stays free of optional effects and React Aria', !fullJs.includes('eds-fx-') && !read('dist-full', '.css').includes('eds-fx-') && !buttonJs.includes('eds-combobox'));

// A named icon import must carry only its own path, not the other icons.
const installed = join(app, 'node_modules', NAME);
const glyphSource = readFileSync(join(installed, 'dist/icons/glyphs.generated.js'), 'utf8');
const glyphs = Object.fromEntries([...glyphSource.matchAll(/export const (\w+)Glyph = '([^']*)'/g)].map((m) => [m[1], m[2]]));
const iconJs = read('dist-icon', '.js');
check(
  'tree-shaking: importing SearchIcon keeps its glyph and drops the other icons',
  Object.keys(glyphs).length > 150 && iconJs.includes(glyphs.search) && !iconJs.includes(glyphs.trash) && !iconJs.includes(glyphs.shoppingCart) && !iconJs.includes(glyphs.shieldCheck),
  `${Object.keys(glyphs).length} glyphs, bundle ${(iconJs.length / 1024).toFixed(0)} kB`,
);

console.log('Verifying the public API of the compiled package…');
const inventory = readFileSync(join(root, 'apps/showcase/src/inventory.generated.ts'), 'utf8');
const expected = JSON.parse(/publicExports: [^=]*= (\[.*\]);/.exec(inventory)[1])
  .filter((e) => e.kind !== 'type')
  .map((e) => e.name)
  .sort();
writeFileSync(join(app, 'api.mjs'), `import * as api from '${NAME}'; console.log(JSON.stringify(Object.keys(api).sort()));`);
const actual = JSON.parse(run('node', ['api.mjs'], app, { quiet: true }));
const missing = expected.filter((n) => !actual.includes(n));
const extra = actual.filter((n) => !expected.includes(n));
check(
  'runtime exports of the root module match the audited public API',
  missing.length === 0 && extra.length === 0,
  `${actual.length} exports${missing.length ? `; missing: ${missing.slice(0, 5)}` : ''}${extra.length ? `; unexpected: ${extra.slice(0, 5)}` : ''}`,
);

const installedPkg = JSON.parse(readFileSync(join(installed, 'package.json'), 'utf8'));
const targets = [];
const collect = (v) => (typeof v === 'string' ? targets.push(v) : v && Object.values(v).forEach(collect));
collect(installedPkg.exports);
const unresolved = targets.filter((t) => !t.includes('*') && !existsSync(join(installed, t)));
check('every file named in package.json "exports" exists in the tarball', unresolved.length === 0, unresolved.length ? unresolved.join(', ') : `${targets.length} targets`);

writeFileSync(
  join(app, 'entries.mjs'),
  `for (const e of ['', '/tokens', '/aria', '/effects']) { const m = await import('${NAME}' + e); if (Object.keys(m).length === 0) { console.error('empty entry ' + e); process.exit(1); } }`,
);
try {
  run('node', ['entries.mjs'], app);
  check('each JavaScript entry point (., ./tokens, ./aria, ./effects) resolves and exports something in Node ESM', true);
} catch {
  check('each JavaScript entry point (., ./tokens, ./aria, ./effects) resolves and exports something in Node ESM', false);
}

console.log('Rendering on the server (Node ESM)…');
writeFileSync(
  join(app, 'ssr.mjs'),
  `
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Button, TextField, Tabs, TabList, Tab, TabPanel, Icon, SearchIcon } from '${NAME}';
const html = renderToString(createElement('div', null,
  createElement(Icon, { name: 'search', label: 'Find' }), createElement(SearchIcon, { tone: 'muted' }),
  createElement(Button, { variant: 'primary' }, 'Save'),
  createElement(TextField, { label: 'Email', error: 'Required' }),
  createElement(Tabs, { defaultValue: 'a' }, createElement(TabList, { 'aria-label': 'x' }, createElement(Tab, { value: 'a' }, 'A')), createElement(TabPanel, { value: 'a' }, 'p'))));
for (const s of ['eds-button--primary', 'aria-invalid="true"', 'role="tablist"', 'aria-label="Find"', 'eds-icon--muted']) if (!html.includes(s)) { console.error('missing ' + s); process.exit(1); }
`,
);
try {
  run('node', ['ssr.mjs'], app);
  check('server-side rendering works from the packaged ESM', true);
} catch {
  check('server-side rendering works from the packaged ESM', false);
}

const failed = checks.filter((c) => !c.ok).length;
console.log(`\n${failed ? `${failed} check(s) FAILED` : 'All package checks passed'}.${failed || process.env.KEEP_WORKDIR ? ` Work dir kept: ${work}` : ''}`);
if (!failed && !process.env.KEEP_WORKDIR) rmSync(work, { recursive: true, force: true });
