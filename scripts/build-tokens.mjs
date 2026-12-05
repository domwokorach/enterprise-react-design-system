import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const source = JSON.parse(await readFile(new URL('tokens/design.tokens.json', root), 'utf8'));
const flat = new Map();
function walk(node, path = []) {
  if ('$value' in node) { flat.set(path.join('.'), node); return; }
  for (const [key, value] of Object.entries(node)) if (!key.startsWith('$')) walk(value, [...path, key]);
}
walk(source);
const cssName = path => '--eds-' + path.replaceAll('.', '-');
function resolve(path, seen = new Set()) {
  if (seen.has(path)) throw new Error(`Circular alias: ${path}`);
  const token = flat.get(path); if (!token) throw new Error(`Unknown token: ${path}`);
  const value = token.$value;
  if (typeof value === 'string' && /^\{.+\}$/.test(value)) {
    const target = value.slice(1, -1); resolve(target, new Set([...seen, path]));
    if (flat.get(target).$type !== token.$type) throw new Error(`Alias type mismatch: ${path}`);
    return `var(${cssName(target)})`;
  }
  if (token.$type === 'color') return value.alpha === 1 ? value.hex : `rgb(${value.components.map(n=>Math.round(n*255)).join(' ')} / ${value.alpha})`;
  if (token.$type === 'dimension') return `${value.value}${value.unit}`;
  if (token.$type === 'number') return String(value);
  throw new Error(`Unsupported type: ${token.$type}`);
}
const output = '/* Generated from tokens/design.tokens.json; do not edit. */\n:root {\n' + [...flat.keys()].map(k => `  ${cssName(k)}: ${resolve(k)};`).join('\n') + '\n}\n';
// Figma import uses supported variable types. Convert px dimensions to numbers.
function figma(node) {
  if ('$value' in node) return node.$type === 'dimension' ? {$type:'number',$value:node.$value.value} : node;
  return Object.fromEntries(Object.entries(node).map(([k,v])=>[k,figma(v)]));
}
const artifacts = {'src/tokens.css':output,'figma/variables.tokens.json':JSON.stringify(figma(source),null,2)+'\n'};
for (const [file, content] of Object.entries(artifacts)) {
  const url = new URL(file,root);
  if (process.argv.includes('--check')) { if (await readFile(url,'utf8') !== content) throw new Error(`Stale generated file: ${file}`); }
  else await writeFile(url,content);
}
console.log(`Validated ${flat.size} tokens; ${Object.keys(artifacts).length} generated outputs.`);
