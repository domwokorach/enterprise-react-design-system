// Assembles the non-TypeScript parts of dist/: a self-contained styles.css, tokens, and Figma exports.
import { copyFile, mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await mkdir(new URL('figma/', dist), { recursive: true });

/** Inline `@import './x.css';` so the published stylesheet has no relative imports. */
async function inline(file) {
  const url = new URL(file, root);
  const css = await readFile(url, 'utf8');
  const parts = [];
  for (const piece of css.split(/(@import\s+['"][^'"]+['"];)/)) {
    const m = piece.match(/@import\s+['"]([^'"]+)['"];/);
    parts.push(m ? await inline(`${dirname(file)}/${m[1]}`.replace(/^\.\//, '')) : piece);
  }
  return parts.join('');
}

await writeFile(new URL('styles.css', dist), (await inline('src/styles.css')).replace(/\n{3,}/g, '\n\n'));
await copyFile(new URL('src/styles/effects.css', root), new URL('effects.css', dist)); // optional effects are not part of styles.css
await copyFile(new URL('src/tokens.css', root), new URL('tokens.css', dist));
await copyFile(new URL('tokens/design.tokens.json', root), new URL('tokens.json', dist));
await copyFile(new URL('src/motion/motion.tokens.json', root), new URL('motion.json', dist));
for (const f of await readdir(new URL('figma/', root))) {
  if (f.endsWith('.json')) await copyFile(new URL(`figma/${f}`, root), new URL(`figma/${f}`, dist));
}
console.log('Assembled dist/styles.css, tokens.css, tokens.json, motion.json and figma/*.json');
