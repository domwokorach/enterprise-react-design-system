// Audits the public API (src/index.ts): resolves every export with the TypeScript checker, checks each component
// folder for a story, a test and a barrel entry, and writes reports/export-audit.md and the portal inventory.
// `--check` fails if the generated files are stale instead of writing them.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const rel = (p) => relative(root, p).split('\\').join('/');

const config = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const entry = join(root, 'src/index.ts');
const program = ts.createProgram([entry], parsed.options);
const checker = program.getTypeChecker();
const sf = program.getSourceFile(entry);
const mod = checker.getSymbolAtLocation(sf);

const kindOf = (sym) => {
  const s = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  if (s.declarations?.[0]?.getSourceFile().fileName.endsWith('named.generated.ts')) return 'icon';
  if (s.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) return 'type';
  if (s.flags & ts.SymbolFlags.Function) return /^use[A-Z]/.test(s.name) ? 'hook' : /^[A-Z]/.test(s.name) ? 'component' : 'function';
  if (s.flags & ts.SymbolFlags.Variable) return /^[A-Z]/.test(s.name) && !/^[A-Z0-9_]+$/.test(s.name) ? 'component' : 'value';
  if (s.flags & ts.SymbolFlags.Class) return 'class';
  return 'value';
};
const sourceOf = (sym) => {
  const s = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  return s.declarations?.[0] ? rel(s.declarations[0].getSourceFile().fileName) : '(unresolved)';
};

const problems = [];
const exportsList = checker.getExportsOfModule(mod).map((sym) => {
  const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  if (target.flags & ts.SymbolFlags.Unknown || !target.declarations?.length) problems.push(`Export "${sym.name}" does not resolve to a declaration.`);
  return { name: sym.name, kind: kindOf(sym), source: sourceOf(sym) };
});
exportsList.sort((a, b) => a.name.localeCompare(b.name));

// Duplicate names across barrels are reported by the compiler as TS2308; surface any diagnostics here too.
for (const d of ts.getPreEmitDiagnostics(program)) {
  if (d.file && d.file.fileName.includes('/src/') && /index\.ts$/.test(d.file.fileName)) problems.push(`${rel(d.file.fileName)}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
}

// Public exports whose source lives outside the intended public layers.
const allowedLayers = ['src/icons/', 'src/components/', 'src/animated/', 'src/motion/'];
for (const e of exportsList) {
  if (e.source !== '(unresolved)' && !allowedLayers.some((l) => e.source.startsWith(l))) problems.push(`Export "${e.name}" comes from ${e.source}, outside the public layers.`);
}

// Component folders: story, test, barrel.
const componentsDir = join(root, 'src/components');
const categories = readdirSync(componentsDir).filter((c) => statSync(join(componentsDir, c)).isDirectory());
const names = new Set(exportsList.map((e) => e.name));
const hasTokenStyles = (dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.tsx') && !/\.(test|stories)\./.test(f))
    .some((f) => /eds-/.test(readFileSync(join(dir, f), 'utf8')));
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? (d.name === 'node_modules' || d.name === 'screenshots' ? [] : walk(join(dir, d.name))) : [join(dir, d.name)]));
const read = (f) => readFileSync(f, 'utf8');
const storyFiles = [...walk(join(root, 'stories')), ...walk(join(root, 'src'))].filter((f) => /\.stories\.tsx$/.test(f)).map((f) => read(f));
const testFiles = [...walk(join(root, 'src')), ...walk(join(root, 'tests'))].filter((f) => /\.(test|spec)\.tsx?$/.test(f)).map((f) => read(f));
const mentions = (corpus, ids) => ids.some((id) => corpus.some((t) => new RegExp(`\\b${id}\\b`).test(t)));
// Design tokens per component: every var() used by a CSS rule whose selector mentions a class the component renders.
const cssDir = join(root, 'src/styles');
const cssRules = readdirSync(cssDir)
  .filter((f) => f.endsWith('.css') && f !== 'effects.css' && f !== 'aria.css')
  .flatMap((f) =>
    [
      ...read(join(cssDir, f))
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .matchAll(/([^{}]+)\{([^{}]*)\}/g),
    ].map((m) => ({ selector: m[1], body: m[2] })),
  );
const sourceOf2 = (dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.tsx') && !/\.(test|stories)\./.test(f))
    .map((f) => read(join(dir, f)))
    .join('\n');
/** Storybook id of a component's own story: "Components/Button" becomes "components-button". */
function storyId(dir) {
  const file = readdirSync(dir).find((f) => f.endsWith('.stories.tsx'));
  const title = file && /title:\s*'([^']+)'/.exec(read(join(dir, file)))?.[1];
  return title ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-') : null;
}
function details(dir) {
  const src = sourceOf2(dir);
  const classes = [...new Set([...src.matchAll(/\beds-[a-z0-9-]+/g)].map((m) => m[0]))];
  const vars = new Set();
  for (const r of cssRules) {
    if (!classes.some((c) => new RegExp(`\\.${c}(?![a-z0-9-])`).test(r.selector))) continue;
    for (const m of r.body.matchAll(/var\((--eds-[a-z0-9-]+)/g)) vars.add(m[1]);
  }
  const all = [...vars].sort();
  const motion = all.filter((v) => /motion|duration|easing/.test(v));
  const aria = [...new Set([...src.matchAll(/\b(role|aria-[a-z]+)=/g)].map((m) => m[1]))].sort();
  const keyboard = /onKeyDown|keydown/.test(src);
  return { tokens: all.filter((v) => !motion.includes(v)), motionTokens: motion, aria, keyboard };
}
const components = [];
for (const category of categories) {
  for (const name of readdirSync(join(componentsDir, category)).filter((n) => statSync(join(componentsDir, category, n)).isDirectory())) {
    const dir = join(componentsDir, category, name);
    const files = readdirSync(dir);
    const barrel = readFileSync(join(componentsDir, category, 'index.ts'), 'utf8').includes(`./${name}/index.js`);
    const publicNames = exportsList.filter((e) => e.source.startsWith(`src/components/${category}/${name}/`) && e.kind === 'component').map((e) => e.name);
    components.push({
      name,
      category,
      exported: barrel && publicNames.length > 0,
      exports: publicNames,
      story: files.some((f) => f.endsWith('.stories.tsx')) ? 'own' : mentions(storyFiles, publicNames) ? 'shared' : false,
      test: files.some((f) => /\.test\.tsx?$/.test(f)) ? 'own' : mentions(testFiles, publicNames) ? 'shared' : false,
      tokens: hasTokenStyles(dir),
      ...details(dir),
      storyId: storyId(dir),
    });
  }
}
const notPublic = components.filter((c) => !c.exported).map((c) => c.name);
void names;

const iconCount = (read(join(root, 'src/icons/catalog.generated.ts')).match(/^\s+\{ name:/gm) ?? []).length;

const date = process.env.AUDIT_DATE ?? new Date().toISOString().slice(0, 10);
const byKind = (k) => exportsList.filter((e) => e.kind === k).length;
const md = [];
md.push('# Export audit', '');
md.push(`Generated by \`npm run audit:exports\` (${date}). Resolved with the TypeScript compiler API from \`src/index.ts\`.`, '');
md.push('## Summary', '');
md.push('| Measure | Value |', '|---|---|');
md.push(`| Public exports | ${exportsList.length} |`);
for (const k of ['component', 'icon', 'hook', 'function', 'value', 'type']) md.push(`| ${k}s | ${byKind(k)} |`);
md.push(`| Component folders | ${components.length} |`);
md.push(`| Icons | ${iconCount} |`);
md.push(`| Import cycles | see \`npm run audit:cycles\` (dependency-cruiser) |`);
md.push(`| Unresolved or out-of-layer exports | ${problems.length} |`, '');
md.push('## Component folders', '');
md.push('| Category | Folder | Public | Story | Unit test | Uses `eds-` tokens |', '|---|---|---|---|---|---|');
for (const c of components)
  md.push(
    `| ${c.category} | ${c.name} | ${c.exported ? 'yes' : '**no**'} | ${c.story === 'own' ? 'yes' : c.story ? 'yes (shared story)' : '**no**'} | ${c.test === 'own' ? 'yes' : c.test ? 'shared (e2e or composite test)' : '**no**'} | ${c.tokens ? 'yes' : '**no**'} |`,
  );
md.push('', '## Findings', '');
if (notPublic.length) md.push(`- Not exported from the package, by design: ${notPublic.join(', ')}. They must not be listed as production components in the portal.`);
const noTest = components.filter((c) => c.exported && !c.test).map((c) => c.name);
md.push(noTest.length ? `- Public components with no test referencing them: ${noTest.join(', ')}.` : '- Every public component is referenced by at least one test.');
const sharedTest = components.filter((c) => c.exported && c.test === 'shared').map((c) => c.name);
if (sharedTest.length) md.push(`- No dedicated unit test file (covered by shared e2e, axe or composite tests only): ${sharedTest.join(', ')}.`);
const noStory = components.filter((c) => c.exported && !c.story).map((c) => c.name);
md.push(noStory.length ? `- Public components without a story: ${noStory.join(', ')}.` : '- Every public component folder has a story.');
for (const p of problems) md.push(`- ${p}`);
if (!problems.length) md.push('- No unresolved exports, duplicate export names or out-of-layer exports.');
md.push('', '## Public exports', '');
md.push('| Name | Kind | Source |', '|---|---|---|');
for (const e of exportsList) md.push(`| \`${e.name}\` | ${e.kind} | \`${e.source}\` |`);
md.push('');

const inventory = `// Generated by scripts/audit-exports.mjs. Do not edit by hand; run \`npm run audit:exports\`.
export interface InventoryComponent {
  name: string;
  category: string;
  exports: string[];
  story: 'own' | 'shared' | false;
  test: 'own' | 'shared' | false;
  /** Semantic and component tokens read from the CSS rules of the classes this component renders. */
  tokens: string[];
  motionTokens: string[];
  /** role and aria-* attributes set in the component source. */
  aria: string[];
  keyboard: boolean;
  /** Storybook id prefix, for example components-button; null when the story is shared. */
  storyId: string | null;
}
export const publicComponents: InventoryComponent[] = ${JSON.stringify(
  components
    .filter((c) => c.exported)
    .map(({ name, category, exports, story, test, tokens, motionTokens, aria, keyboard, storyId }) => ({ name, category, exports, story, test, storyId, tokens, motionTokens, aria, keyboard })),
  null,
  2,
)};
export const publicExportCount = ${exportsList.length};
export const publicExports: { name: string; kind: string }[] = ${JSON.stringify(exportsList.map(({ name, kind }) => ({ name, kind })))};
`;

const labelOf = {
  'data-display': 'Data display',
  actions: 'Actions',
  forms: 'Forms',
  feedback: 'Feedback',
  navigation: 'Navigation',
  overlays: 'Overlays',
  layout: 'Layout',
  typography: 'Typography',
};
const doc = [];
doc.push('# Component exports', '');
doc.push(`Generated by \`npm run audit:exports\` from the real exports of \`src/components/index.ts\`. Do not edit by hand.`, '');
doc.push(
  'Each category folder has an `index.ts` that re-exports one folder per component; `src/components/index.ts` re-exports the categories. Only components that reach `src/index.ts` are public.',
  '',
);
doc.push(
  'Not covered by categories in the brief: **Date and time** (DatePicker and Calendar live in the optional `./aria` entry because they need React Aria) and **Data visualisation** is the Chart folder (BarChart and LineChart).',
  '',
);
for (const category of categories) {
  doc.push(`## ${labelOf[category] ?? category}`, '');
  doc.push('| Component folder | Exports | Story | Unit test | Tokens | Motion tokens | ARIA set in source |', '|---|---|---|---|---|---|---|');
  for (const c of components.filter((x) => x.category === category)) {
    doc.push(
      `| ${c.name}${c.exported ? '' : ' (**not public**)'} | ${c.exports.map((e) => `\`${e}\``).join(', ') || '-'} | ${c.story ? (c.story === 'own' ? 'own' : 'shared') : '**none**'} | ${c.test ? (c.test === 'own' ? 'own' : 'shared') : '**none**'} | ${c.tokens.length} | ${c.motionTokens.length} | ${c.aria.join(', ') || 'native only'} |`,
    );
  }
  doc.push('');
}
doc.push(
  '"own" means the folder has its own story or test file. "shared" means a story or test elsewhere references the component. Tokens are the `--eds-*` variables used by CSS rules for the classes the component renders.',
  '',
);
const outputs = [
  [join(root, 'docs/component-exports.md'), doc.join('\n')],
  [join(root, 'reports/export-audit.md'), md.join('\n')],
  [join(root, 'apps/showcase/src/inventory.generated.ts'), inventory],
];
let stale = false;
for (const [file, content] of outputs) {
  const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (check) {
    // The report carries a date; compare everything else.
    const strip = (s) => s.replace(/\(\d{4}-\d{2}-\d{2}\)/, '');
    if (strip(current) !== strip(content)) {
      stale = true;
      console.error(`${rel(file)} is out of date. Run npm run audit:exports.`);
    }
  } else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}
console.log(`${exportsList.length} public exports, ${components.length} component folders, ${problems.length} problem(s).`);
if (problems.length) {
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}
if (stale) process.exit(1);
