// Builds tokens with Style Dictionary and checks it agrees with the repo's generator (src/tokens.css, light mode).
//   node scripts/verify-style-dictionary.mjs          build to tokens/generated/style-dictionary and compare
import { readFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';
import config from '../tokens/config/style-dictionary.config.mjs';

const sd = new StyleDictionary(config);
await sd.buildAllPlatforms();

const decls = (css) => new Map([...css.matchAll(/(--eds-[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase().replace(/\s+/g, ' ')]));
const ours = await readFile(new URL('../src/tokens.css', import.meta.url), 'utf8');
const rootBlock = ours.match(/:root,[^{]*\{([\s\S]*?)\n\}/)[1]; // the light-mode rule
const mine = decls(rootBlock);
const theirs = decls(await readFile(new URL('../tokens/generated/style-dictionary/tokens.css', import.meta.url), 'utf8'));

// Typography composites are expanded differently (ours: one longhand custom property per field; SD: one shorthand): reported, not compared.
const isType = (k) => k.startsWith('--eds-type-');
// The repo keeps var() aliases for runtime theming; Style Dictionary resolves them. Resolve ours before comparing.
const resolveVars = (v, depth = 0) => (depth > 10 ? v : v.replace(/var\((--eds-[a-z0-9-]+)\)/g, (_, n) => (mine.has(n) ? resolveVars(mine.get(n), depth + 1) : _)));
const mineScalar = new Map([...mine].filter(([k]) => !isType(k)).map(([k, v]) => [k, resolveVars(v)]));
const theirScalar = new Map([...theirs].filter(([k]) => !isType(k)));

// Semantic normalisation: durations to ms, percentage rgb() to 0-255 channels.
const norm = (v) =>
  v
    .replace(/(-?[\d.]+)s\b(?!\w)/g, (m, n) => (/ms$/.test(m) ? m : `${+(parseFloat(n) * 1000).toFixed(3)}ms`))
    .replace(/rgba?\(([^)]+)\)/g, (_, a) => {
      const parts = a.includes('/') ? a.split('/').map((x) => x.trim()) : [a.split(',').slice(0, 3).join(' '), a.split(',')[3]?.trim()];
      const [chan, alpha] = parts;
      const c = chan.split(/[\s,]+/).map((x) => (x.endsWith('%') ? Math.round((parseFloat(x) / 100) * 255) : Math.round(parseFloat(x))));
      return `rgb(${c.join(' ')}${alpha ? ` / ${+alpha}` : ''})`;
    })
    .replace(/\b0(ms|px)\b/g, '0$1')
    .replace(/'/g, '"')
    .replace(/,\s*(?=[\d.]+\))/g, ' ');

const missing = [...mineScalar.keys()].filter((k) => !theirScalar.has(k));
const extra = [...theirScalar.keys()].filter((k) => !mineScalar.has(k));
const differing = [...mineScalar].filter(([k, v]) => theirScalar.has(k) && norm(v) !== norm(theirScalar.get(k)));
console.log(`Style Dictionary: ${theirs.size} custom properties; repo generator (light): ${mine.size}`);
console.log(`  compared ${mineScalar.size} non-typography properties: missing ${missing.length}, extra ${extra.length}, value differences ${differing.length}`);
console.log(`  typography: ${[...mine.keys()].filter(isType).length} longhand (repo) vs ${[...theirs.keys()].filter(isType).length} composite (Style Dictionary) properties, not compared`);
for (const [k, v] of differing.slice(0, 10)) console.log(`  ${k}: ours=${v} sd=${theirs.get(k)}`);
for (const k of missing.slice(0, 10)) console.log(`  missing ${k}`);
for (const k of extra.slice(0, 10)) console.log(`  extra ${k}`);
process.exitCode = missing.length || extra.length || differing.length ? 1 : 0;
