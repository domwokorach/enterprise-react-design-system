// Validates tokens/design.tokens.json and generates every derived artifact.
//   node scripts/build-tokens.mjs           write outputs
//   node scripts/build-tokens.mjs --check   validate and fail if outputs are stale
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const CHECK = process.argv.includes('--check');
const source = JSON.parse(await readFile(new URL('tokens/design.tokens.json', root), 'utf8'));
const baseline = JSON.parse(await readFile(new URL('tokens/baseline.lock.json', root), 'utf8'));

const MODE_KEY = 'eds.modes';
const PREFIX = '--eds-';
const TYPES = new Set(['color', 'dimension', 'number', 'fontFamily', 'shadow', 'duration', 'cubicBezier', 'typography']);
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const errors = [];
const fail = (msg) => errors.push(msg);

// ---------- walk ----------
const flat = new Map();
(function walk(node, path) {
  if ('$value' in node) {
    flat.set(path.join('.'), node);
    return;
  }
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (!KEBAB.test(key)) fail(`Token name segment "${key}" in "${[...path, key].join('.')}" must be kebab-case`);
    walk(value, [...path, key]);
  }
})(source, []);

const tierOf = (path) => (path.startsWith('component.') ? 'component' : path.startsWith('color.semantic.') || path.startsWith('shadow.') || path.startsWith('type.') ? 'semantic' : 'primitive');
const isAlias = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const aliasTarget = (v) => v.slice(1, -1);
const cssName = (path) => PREFIX + path.replaceAll('.', '-');
const darkOf = (token) => token.$extensions?.[MODE_KEY]?.dark;
const hasDark = (token) => darkOf(token) !== undefined;
const reducedOf = (token) => token.$extensions?.[MODE_KEY]?.reduced;
const hasReduced = (token) => reducedOf(token) !== undefined;
/** Raw (possibly aliased) value of a token for a mode: light, dark or reduced (reduced-motion). */
const compactOf = (token) => token.$extensions?.[MODE_KEY]?.compact;
const hasCompact = (token) => compactOf(token) !== undefined;
const rawFor = (token, mode) =>
  mode === 'dark' && hasDark(token) ? darkOf(token) : mode === 'reduced' && hasReduced(token) ? reducedOf(token) : mode === 'compact' && hasCompact(token) ? compactOf(token) : token.$value;

// ---------- formatting ----------
const channel = (n) => Math.round(n * 255);
const hexOf = (c) => '#' + c.components.map((n) => channel(n).toString(16).padStart(2, '0')).join('');
const fmtColor = (c) => (c.alpha === 1 ? hexOf(c) : `rgb(${c.components.map(channel).join(' ')} / ${c.alpha})`);
const fmtFamily = (v) => (Array.isArray(v) ? v : [v]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ');
const px = (d) => `${d.value}${d.unit}`;

/** Resolve a (possibly aliased) value to a plain JSON value for the given mode. */
function resolveValue(path, mode, seen = new Set()) {
  if (seen.has(path)) throw new Error(`Circular alias: ${[...seen, path].join(' -> ')}`);
  const token = flat.get(path);
  if (!token) throw new Error(`Unknown token: ${path}`);
  const raw = rawFor(token, mode);
  const next = new Set([...seen, path]);
  if (isAlias(raw)) return resolveValue(aliasTarget(raw), mode, next);
  if (token.$type === 'typography') {
    return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, isAlias(v) ? resolveValue(aliasTarget(v), mode, next) : v]));
  }
  return raw;
}

function literal(type, value) {
  switch (type) {
    case 'color':
      return fmtColor(value);
    case 'dimension':
    case 'duration':
      return px(value);
    case 'number':
      return String(value);
    case 'fontFamily':
      return fmtFamily(value);
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`;
    case 'shadow':
      return (Array.isArray(value) ? value : [value]).map((s) => `${px(s.offsetX)} ${px(s.offsetY)} ${px(s.blur)} ${px(s.spread)} ${fmtColor(s.color)}`).join(', ');
    case 'typography':
      return `${value.fontWeight} ${value.fontSize.value}${value.fontSize.unit}/${value.lineHeight} ${fmtFamily(value.fontFamily)}`;
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
}
const literalOf = (path, mode) => literal(flat.get(path).$type, resolveValue(path, mode));

// ---------- validation ----------
const typeOfAliasTarget = (v) => flat.get(aliasTarget(v))?.$type;
for (const [path, token] of flat) {
  if (!TYPES.has(token.$type)) fail(`${path}: unsupported $type "${token.$type}"`);
  const values = [
    ['light', token.$value],
    ...(hasDark(token) ? [['dark', darkOf(token)]] : []),
    ...(hasReduced(token) ? [['reduced', reducedOf(token)]] : []),
    ...(hasCompact(token) ? [['compact', compactOf(token)]] : []),
  ];
  for (const [mode, v] of values) {
    if (isAlias(v)) {
      if (!flat.has(aliasTarget(v))) fail(`${path} (${mode}): alias to unknown token ${v}`);
      else if (typeOfAliasTarget(v) !== token.$type) fail(`${path} (${mode}): alias type mismatch (${token.$type} -> ${typeOfAliasTarget(v)})`);
    } else if (token.$type === 'color') {
      const hex = hexOf(v);
      if (hex.toLowerCase() !== v.hex.toLowerCase()) fail(`${path} (${mode}): hex ${v.hex} does not match components (${hex})`);
      if (v.colorSpace !== 'srgb') fail(`${path} (${mode}): only srgb colours are supported`);
    } else if (token.$type === 'typography') {
      for (const [k, part] of Object.entries(v)) if (!isAlias(part)) fail(`${path}.${k}: typography parts must alias primitive tokens`);
    }
  }
}
if (errors.length === 0) {
  for (const path of flat.keys()) {
    try {
      resolveValue(path, 'light');
      resolveValue(path, 'dark');
      resolveValue(path, 'reduced');
      resolveValue(path, 'compact');
    } catch (e) {
      fail(e.message);
    }
  }
}

// retained original tokens
for (const [path, expected] of Object.entries(baseline.tokens)) {
  const token = flat.get(path);
  if (!token) {
    fail(`Baseline token removed: ${path}`);
    continue;
  }
  if (token.$type !== expected.type) fail(`Baseline token retyped: ${path}`);
  else if (errors.length === 0) {
    const r = resolveValue(path, 'light');
    const actual = token.$type === 'color' ? r.hex : token.$type === 'dimension' ? `${r.value}${r.unit}` : r;
    if (actual !== expected.value) fail(`Baseline token changed value: ${path} (${expected.value} -> ${actual})`);
  }
}

// WCAG contrast of semantic pairs in both modes
const lum = ({ components: c }) => {
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const S = 'color.semantic.';
const tones = ['info', 'positive', 'negative', 'warning'];
const pairs = [
  ...['surface', 'subtle', 'surface-raised', 'surface-muted', 'surface-strong', 'hover', 'selected-bg'].map((bg) => [`${S}text`, S + bg, 4.5, 'text']),
  ...['surface', 'subtle', 'surface-raised', 'surface-muted'].map((bg) => [`${S}muted`, S + bg, 4.5, 'muted text']),
  ...['action', 'action-hover', 'action-pressed'].map((bg) => [`${S}on-action`, S + bg, 4.5, 'on-action']),
  ...['surface', 'surface-raised', 'subtle'].map((bg) => [`${S}action`, S + bg, 4.5, 'link/action text']),
  ...['surface', 'surface-raised', 'subtle'].map((bg) => [`${S}focus`, S + bg, 3, 'focus ring']),
  ...['surface', 'surface-raised', 'subtle'].map((bg) => [`${S}border`, S + bg, 3, 'control border']),
  ...tones.map((t) => [`${S}${t}-text`, `${S}${t}-bg`, 4.5, `${t} text`]),
  [`${S}negative-text`, `${S}surface`, 4.5, 'error text'],
  [`${S}negative-solid`, `${S}surface`, 3, 'error border'],
  [`${S}on-negative`, `${S}negative-solid`, 4.5, 'on-negative'],
  [`${S}on-negative`, `${S}negative-solid-hover`, 4.5, 'on-negative hover'],
  [`${S}on-solid`, `${S}green-solid`, 4.5, 'solid green label'],
  [`${S}on-solid`, `${S}purple-solid`, 4.5, 'solid purple label'],
  [`${S}purple-text`, `${S}purple-bg`, 4.5, 'purple label'],
  [`${S}blue-soft-text`, `${S}blue-soft-bg`, 4.5, 'soft blue label'],
  [`${S}green-soft-text`, `${S}green-soft-bg`, 4.5, 'soft green label'],
  [`${S}tooltip-text`, `${S}tooltip-bg`, 4.5, 'tooltip'],
  [`${S}control-off`, `${S}surface`, 3, 'switch track (off)'],
  [`${S}green-solid`, `${S}surface`, 3, 'switch track (on)'],
  [`${S}control-thumb`, `${S}green-solid`, 3, 'switch thumb (on)'],
  [`${S}control-thumb`, `${S}control-off`, 3, 'switch thumb (off)'],
];
const contrastReport = [];
if (errors.length === 0) {
  for (const mode of ['light', 'dark']) {
    for (const [fg, bg, min, label] of pairs) {
      const r = ratio(resolveValue(fg, mode), resolveValue(bg, mode));
      contrastReport.push({ mode, fg, bg, min, label, ratio: Math.round(r * 100) / 100 });
      if (r < min) fail(`Contrast ${mode}: ${label} ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((e) => `  ✗ ${e}`).join('\n'));
  console.error(`\nToken validation failed (${errors.length} problem${errors.length === 1 ? '' : 's'}).`);
  process.exit(1);
}

// ---------- CSS ----------
const cssEntries = (path, mode) => {
  const token = flat.get(path);
  const raw = rawFor(token, mode);
  const ref = (v) => (isAlias(v) ? `var(${cssName(aliasTarget(v))})` : null);
  if (token.$type === 'typography') {
    const kebab = { fontFamily: 'font-family', fontSize: 'font-size', fontWeight: 'font-weight', lineHeight: 'line-height' };
    return Object.entries(raw).map(([k, v]) => [`${cssName(path)}-${kebab[k]}`, ref(v)]);
  }
  return [[cssName(path), ref(raw) ?? literalOf(path, mode)]];
};
const paths = [...flat.keys()].filter((p) => flat.get(p).$type !== undefined);
const decl = (entries) => entries.map(([k, v]) => `  ${k}: ${v};`).join('\n');
const lightEntries = paths.flatMap((p) => cssEntries(p, 'light'));
// Re-declare every token whose value differs in dark so nested [data-theme] scopes resolve correctly.
const darkEntries = paths.filter((p) => JSON.stringify(resolveValue(p, 'dark')) !== JSON.stringify(resolveValue(p, 'light'))).flatMap((p) => cssEntries(p, 'dark'));
// Reduced-motion overrides: applied for the OS preference (unless the app opts back in with data-motion="full")
// and for the application-level preference data-motion="reduced".
// Dependants (aliases) are re-declared too so nested [data-motion] scopes resolve correctly.
const reducedPaths = paths.filter((p) => JSON.stringify(resolveValue(p, 'reduced')) !== JSON.stringify(resolveValue(p, 'light')));
const reducedEntries = reducedPaths.flatMap((p) => cssEntries(p, 'reduced'));
// Density: component size tokens that differ in compact are re-declared (with dependants) under [data-density='compact'].
const compactPaths = paths.filter((p) => JSON.stringify(resolveValue(p, 'compact')) !== JSON.stringify(resolveValue(p, 'light')));
const compactEntries = compactPaths.flatMap((p) => cssEntries(p, 'compact'));

// Brands: overrides of semantic accent tokens, validated for WCAG contrast in both themes.
const brandsSrc = JSON.parse(await readFile(new URL('tokens/brands.json', root), 'utf8')).brands;
const hexToColor = (hex) => ({ components: [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255) });
const brandPairs = (mode, v) => {
  const get = (name) => (v[name] ? hexToColor(v[name]) : resolveValue(S + name, mode));
  const surfaces = ['surface', 'surface-raised', 'subtle'].map((n) => resolveValue(S + n, mode));
  const text = resolveValue(S + 'text', mode);
  return [
    ...['action', 'action-hover', 'action-pressed'].map((n) => [get('on-action'), get(n), 4.5, `on-action on ${n}`]),
    ...surfaces.map((bg, i) => [get('action'), bg, 4.5, `action text on ${['surface', 'surface-raised', 'subtle'][i]}`]),
    ...surfaces.map((bg, i) => [get('focus'), bg, 3, `focus on ${['surface', 'surface-raised', 'subtle'][i]}`]),
    [text, get('selected-bg'), 4.5, 'text on selected-bg'],
    [get('action'), get('selected-bg'), 4.5, 'action on selected-bg'],
  ];
};
const brandRows = [];
const brandCss = [];
const hexRgb = (hex) => hex;
for (const [id, brand] of Object.entries(brandsSrc)) {
  if (!brand.light) continue;
  for (const mode of ['light', 'dark']) {
    for (const [fg, bg, min, label] of brandPairs(mode, brand[mode])) {
      const r = ratio(fg, bg);
      brandRows.push({ brand: id, mode, label, min, ratio: Math.round(r * 100) / 100 });
      if (r < min) fail(`Brand ${id} (${mode}): ${label} is ${r.toFixed(2)}:1, needs ${min}:1`);
    }
  }
  const decls = (v) =>
    Object.entries(v)
      .map(([k, hex]) => `  ${PREFIX}color-semantic-${k}: ${hexRgb(hex)};`)
      .join('\n');
  brandCss.push(
    `[data-brand='${id}'] {\n${decls(brand.light)}\n}\n[data-brand='${id}'][data-theme='dark'] {\n${decls(brand.dark)}\n}\n@media (prefers-color-scheme: dark) {\n  [data-brand='${id}']:not([data-theme]) {\n${decls(brand.dark).replace(/^/gm, '  ')}\n  }\n}`,
  );
}
if (errors.length) {
  console.error(errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
const brandList = Object.entries(brandsSrc).map(([id, b]) => ({ id, label: b.label }));

const css = `/* Generated from tokens/design.tokens.json; do not edit. */
:root,
[data-theme='light'] {
  color-scheme: light;
${decl(lightEntries)}
}

[data-theme='dark'] {
  color-scheme: dark;
${decl(darkEntries)}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
${decl(darkEntries).replace(/^/gm, '  ')}
  }
}

/* Reduced motion: spatial tokens collapse to zero, durations are capped. */
@media (prefers-reduced-motion: reduce) {
  :root:not([data-motion='full']) {
${decl(reducedEntries).replace(/^/gm, '  ')}
  }
}

[data-motion='reduced'] {
${decl(reducedEntries)}
}

/* Density: [data-density='compact'] on the root or any container. */
[data-density='compact'] {
${decl(compactEntries)}
}

/* Brands: set data-brand on the root element. Colour tokens only; contrast is validated for light and dark. */
${brandCss.join('\n')}
`;

// ---------- TypeScript ----------
const nest = (mode) => {
  const out = {};
  for (const p of paths) {
    const parts = p.split('.');
    let node = out;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)] = literalOf(p, mode);
  }
  return out;
};
const records = paths.map((path) => {
  const token = flat.get(path);
  const raw = token.$value;
  return {
    path,
    tier: tierOf(path),
    type: token.$type,
    cssVar: cssName(path),
    light: literalOf(path, 'light'),
    dark: literalOf(path, 'dark'),
    ...(isAlias(raw) ? { alias: aliasTarget(raw) } : {}),
    ...(token.$description ? { description: token.$description } : {}),
  };
});
const ts = `// Generated from tokens/design.tokens.json; do not edit.
export type TokenTier = 'primitive' | 'semantic' | 'component';

export interface TokenRecord {
  /** Dot path in tokens/design.tokens.json. */
  readonly path: string;
  readonly tier: TokenTier;
  readonly type: string;
  /** CSS custom property that exposes the token. */
  readonly cssVar: string;
  /** Resolved CSS value in the light theme. */
  readonly light: string;
  /** Resolved CSS value in the dark theme. */
  readonly dark: string;
  /** Path of the token this one aliases, if any. */
  readonly alias?: string;
  readonly description?: string;
}

/** Every token with resolved light/dark values. */
export const tokenList: readonly TokenRecord[] = ${JSON.stringify(records, null, 2)};

/** Light theme values grouped by path. */
export const tokens = ${JSON.stringify(nest('light'), null, 2)} as const;

/** Dark theme values grouped by path. */
export const darkTokens = ${JSON.stringify(nest('dark'), null, 2)} as const;

export const brandList: readonly { readonly id: string; readonly label: string }[] = ${JSON.stringify(brandList, null, 2)};

export type TokenPath = ${records.map((r) => JSON.stringify(r.path)).join(' | ')};

/** Look up the CSS custom property for a token path, e.g. \`var(\${cssVar('color.semantic.action')})\`. */
export const cssVar = (path: TokenPath): string => '${PREFIX}' + path.replaceAll('.', '-');
`;

// ---------- Figma ----------
const FIGMA_TYPES = new Set(['color', 'dimension', 'number', 'duration', 'fontFamily', 'cubicBezier']);
const figmaToken = (path, mode) => {
  const token = flat.get(path);
  const raw = mode === 'dark' && hasDark(token) ? darkOf(token) : token.$value;
  const desc = token.$description ? { $description: token.$description } : {};
  if (isAlias(raw))
    return {
      $type: token.$type === 'dimension' || token.$type === 'duration' ? 'number' : token.$type === 'fontFamily' || token.$type === 'cubicBezier' ? 'string' : token.$type,
      $value: raw,
      ...desc,
    };
  switch (token.$type) {
    case 'color':
      return { $type: 'color', $value: raw, ...desc };
    case 'dimension':
    case 'duration':
      return { $type: 'number', $value: raw.value, ...desc };
    case 'number':
      return { $type: 'number', $value: raw, ...desc };
    case 'fontFamily':
      return { $type: 'string', $value: fmtFamily(raw), ...desc };
    case 'cubicBezier':
      return { $type: 'string', $value: literal('cubicBezier', raw), ...desc };
  }
};
const figmaTree = (mode) => {
  const out = {};
  for (const p of paths) {
    if (!FIGMA_TYPES.has(flat.get(p).$type)) continue;
    const parts = p.split('.');
    let node = out;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)] = figmaToken(p, mode);
  }
  return out;
};

// Figma Variables REST API payload (POST /v1/files/:file_key/variables).
const collections = [
  { id: 'primitives', name: 'Primitives', modes: ['Value'], tier: 'primitive' },
  { id: 'semantic', name: 'Semantic', modes: ['Light', 'Dark'], tier: 'semantic' },
  { id: 'component', name: 'Component', modes: ['Value', 'Compact'], tier: 'component' },
  { id: 'motion', name: 'Motion', modes: ['Standard', 'Reduced'], tier: 'motion' },
];
// Motion tokens live in their own collection so that Standard/Reduced are real Figma modes.
const figmaTier = (p) => (p.startsWith('motion.') ? 'motion' : tierOf(p));
const variablePaths = paths.filter((p) => FIGMA_TYPES.has(flat.get(p).$type));
const resolvedType = (t) => (t === 'color' ? 'COLOR' : t === 'fontFamily' || t === 'cubicBezier' ? 'STRING' : 'FLOAT');
const scopesOf = (p) => {
  const t = flat.get(p).$type;
  if (t === 'color') return p.includes('.semantic.') ? ['ALL_SCOPES'] : ['ALL_FILLS', 'STROKE_COLOR'];
  if (p.startsWith('space.') || p.startsWith('component.')) return ['GAP', 'WIDTH_HEIGHT'];
  if (p.startsWith('radius.')) return ['CORNER_RADIUS'];
  if (p.startsWith('font.size')) return ['FONT_SIZE'];
  if (p.startsWith('font.weight')) return ['FONT_WEIGHT'];
  if (p.startsWith('font.line-height')) return ['LINE_HEIGHT'];
  if (p.startsWith('font.family')) return ['FONT_FAMILY'];
  if (p.startsWith('opacity.')) return ['OPACITY'];
  return ['ALL_SCOPES'];
};
const restValue = (path, mode) => {
  const token = flat.get(path);
  const raw = rawFor(token, mode);
  if (isAlias(raw)) return { type: 'VARIABLE_ALIAS', id: `var:${aliasTarget(raw)}` };
  switch (token.$type) {
    case 'color':
      return { r: raw.components[0], g: raw.components[1], b: raw.components[2], a: raw.alpha };
    case 'dimension':
    case 'duration':
      return raw.value;
    case 'number':
      return raw;
    case 'fontFamily':
      return fmtFamily(raw);
    case 'cubicBezier':
      return literal('cubicBezier', raw);
  }
};
const rest = {
  $comment: 'Generated. Payload for the Figma Variables REST API (POST /v1/files/:file_key/variables; Enterprise plan + file_variables:write scope). Not applied to any live file.',
  variableCollections: collections.map((c) => ({ action: 'CREATE', id: c.id, name: c.name, initialModeId: `${c.id}:${c.modes[0]}` })),
  variableModes: collections.flatMap((c) => c.modes.map((m, i) => ({ action: i === 0 ? 'UPDATE' : 'CREATE', id: `${c.id}:${m}`, name: m, variableCollectionId: c.id }))),
  variables: variablePaths.map((p) => ({
    action: 'CREATE',
    id: `var:${p}`,
    name: p.replaceAll('.', '/'),
    variableCollectionId: collections.find((c) => c.tier === figmaTier(p)).id,
    resolvedType: resolvedType(flat.get(p).$type),
    scopes: scopesOf(p),
    hiddenFromPublishing: figmaTier(p) === 'primitive',
    ...(flat.get(p).$description ? { description: flat.get(p).$description } : {}),
    codeSyntax: { WEB: `var(${cssName(p)})` },
  })),
  variableModeValues: variablePaths.flatMap((p) => {
    const c = collections.find((x) => x.tier === figmaTier(p));
    return c.modes.map((m) => ({ variableId: `var:${p}`, modeId: `${c.id}:${m}`, value: restValue(p, m === 'Dark' ? 'dark' : m === 'Reduced' ? 'reduced' : m === 'Compact' ? 'compact' : 'light') }));
  }),
};

// Text and effect styles (Figma styles cannot be variables).
const num = (path) => resolveValue(path, 'light');
const textStyles = [...flat.keys()]
  .filter((p) => p.startsWith('type.'))
  .map((p) => {
    const v = resolveValue(p, 'light');
    return {
      name: `Typography/${flat.get(p).$description}`,
      token: p,
      fontFamily: fmtFamily(v.fontFamily),
      fontSize: v.fontSize.value,
      fontWeight: v.fontWeight,
      lineHeightMultiplier: v.lineHeight,
      lineHeightPx: Math.round(v.fontSize.value * v.lineHeight * 100) / 100,
    };
  });
const effectStyles = [...flat.keys()]
  .filter((p) => p.startsWith('shadow.'))
  .map((p) => {
    const mk = (mode) => {
      const s = resolveValue(p, mode);
      return {
        type: 'DROP_SHADOW',
        offset: { x: s.offsetX.value, y: s.offsetY.value },
        radius: s.blur.value,
        spread: s.spread.value,
        color: { r: s.color.components[0], g: s.color.components[1], b: s.color.components[2], a: s.color.alpha },
      };
    };
    return { name: `Elevation/${p.split('.')[1]}`, token: p, light: mk('light'), dark: mk('dark') };
  });
void num;

const stylesJson = { $comment: 'Generated from tokens/design.tokens.json. Create these as Figma text and effect styles.', textStyles, effectStyles };
const json = (v) => JSON.stringify(v, null, 2) + '\n';

// ---------- Motion ----------
// Motion tokens are everything under motion.* plus component tokens that describe motion.
const MOTION_LEAF = /(duration|easing|offset|scale|stagger|delay|rotation|lift|auto-dismiss)$/;
const isMotionPath = (p) => p.startsWith('motion.') || (p.startsWith('component.') && MOTION_LEAF.test(p));
const motionPaths = paths.filter(isMotionPath);
const camel = (k) => k.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
/** Plain JS value for Motion for React: durations in seconds, dimensions as numbers, curves as arrays. */
const jsValue = (path, mode) => {
  const t = flat.get(path).$type;
  const v = resolveValue(path, mode);
  if (t === 'duration') return Math.round(v.value) / 1000;
  if (t === 'dimension') return v.value;
  return v;
};
const motionTree = (mode) => {
  const out = {};
  for (const p of motionPaths) {
    const parts = p.split('.').map(camel);
    if (parts[0] === 'motion') parts.shift();
    else parts.shift(); // "component"
    const root = p.startsWith('motion.') ? out : (out.component ??= {});
    let node = root;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)] = jsValue(p, mode);
  }
  return out;
};
const compact = (j) => j.replace(/\[\s*(-?[\d.]+(?:,\s*-?[\d.]+)*)\s*\]/g, (_, inner) => `[${inner.replace(/\s+/g, ' ')}]`);
const motionTs = `// Generated from tokens/design.tokens.json; do not edit.
// Units: durations, delays and staggers in SECONDS (Motion for React convention); distances in px; rotation in deg;
// easing as cubic-bezier control points; springs as { stiffness, damping, mass }.

/** Standard motion values. */
export const motionTokens = ${compact(JSON.stringify(motionTree('light'), null, 2))} as const;

/** Values for reduced motion: spatial tokens are zero/identity, durations are capped. */
export const reducedMotionTokens = ${compact(JSON.stringify(motionTree('reduced'), null, 2))} as const;

export type MotionTokens = typeof motionTokens;
`;
const motionCssNames = motionPaths.map((p) => ({
  path: p,
  cssVar: cssName(p),
  standard: literalOf(p, 'light'),
  reduced: literalOf(p, 'reduced'),
  type: flat.get(p).$type,
  ...(isAlias(flat.get(p).$value) ? { alias: aliasTarget(flat.get(p).$value) } : {}),
  ...(flat.get(p).$description ? { description: flat.get(p).$description } : {}),
}));
const motionJson = {
  $description: 'Generated motion tokens (W3C DTCG subset). `tokens` mirror the canonical source; `resolved` lists CSS values per mode.',
  tokens: Object.fromEntries(motionPaths.map((p) => [p, flat.get(p)])),
  resolved: motionCssNames,
};

// ---------- Motion patterns ----------
const patternsSrc = JSON.parse(await readFile(new URL('tokens/motion-patterns.json', root), 'utf8'));
const hasToken = (ref) => flat.has(ref) || [...flat.keys()].some((k) => k.startsWith(ref + '.'));
const patternErrors = [];
const seenIds = new Set();
for (const pat of patternsSrc.patterns) {
  if (seenIds.has(pat.id)) patternErrors.push(`Duplicate motion pattern id: ${pat.id}`);
  seenIds.add(pat.id);
  if (!['productive', 'expressive'].includes(pat.tier)) patternErrors.push(`${pat.id}: tier must be productive or expressive`);
  for (const f of ['name', 'components', 'trigger', 'communicates', 'properties', 'tokens', 'figma', 'reduced', 'implementation']) if (!(f in pat)) patternErrors.push(`${pat.id}: missing ${f}`);
  for (const [role, ref] of Object.entries(pat.tokens)) if (!hasToken(ref)) patternErrors.push(`${pat.id}: ${role} references unknown token ${ref}`);
  // Productive motion must stay at or under 300 ms.
  if (pat.tier === 'productive' && pat.tokens.duration && flat.has(pat.tokens.duration)) {
    const ms = resolveValue(pat.tokens.duration, 'light').value;
    if (ms > 300) patternErrors.push(`${pat.id}: productive duration is ${ms} ms (max 300)`);
  }
}
if (patternErrors.length) {
  console.error(patternErrors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}

const describeRef = (ref) => {
  if (flat.has(ref)) {
    const t = flat.get(ref);
    return { ref, standard: literalOf(ref, 'light'), reduced: literalOf(ref, 'reduced'), type: t.$type };
  }
  const leaves = [...flat.keys()].filter((k) => k.startsWith(ref + '.'));
  return { ref, standard: Object.fromEntries(leaves.map((k) => [k.slice(ref.length + 1), literalOf(k, 'light')])), reduced: 'JS: handled by MotionConfig reducedMotion', type: 'group' };
};
const FIGMA_EASING = (ref) => (ref && flat.has(ref) && flat.get(ref).$type === 'cubicBezier' ? resolveValue(ref, 'light') : null);
const specs = patternsSrc.patterns.map((pat) => {
  const dur = pat.tokens.duration ? describeRef(pat.tokens.duration) : null;
  const ease = pat.tokens.easing ? FIGMA_EASING(pat.tokens.easing) : null;
  return {
    id: pat.id,
    name: pat.name,
    tier: pat.tier,
    components: pat.components,
    trigger: pat.trigger,
    tokens: Object.fromEntries(Object.entries(pat.tokens).map(([k, ref]) => [k, describeRef(ref)])),
    figmaPrototype: {
      transition: pat.figma.transition,
      trigger: pat.figma.trigger,
      durationMs: dur && typeof dur.standard === 'string' ? Number.parseFloat(dur.standard) : null,
      easing: ease ? { type: 'CUSTOM_CUBIC_BEZIER', points: ease } : pat.tokens.spring ? { type: 'CUSTOM_SPRING', token: pat.tokens.spring } : null,
      notes: pat.figma.notes,
    },
    reducedAlternative: pat.reduced,
    react: pat.implementation,
  };
});
const figmaMotion = {
  $comment:
    'Generated from tokens/design.tokens.json and tokens/motion-patterns.json. Prototype transition settings for Figma; the Motion variable collection (Standard / Reduced modes) is in variables.rest.json. Figma variables cannot hold cubic-bezier or spring objects, so easing and spring values are documented here and stored as STRING variables.',
  figmaLimits: [
    'Variables: duration, distance, scale, rotation and opacity map to FLOAT variables; cubic-bezier is stored as a STRING (CSS syntax).',
    'Prototype transitions cannot bind to variables: copy durationMs and easing points from this file.',
    'Springs: Figma supports spring easing presets (Gentle, Quick, Bouncy, Slow) with different parameters; use the closest preset and note the React spring token.',
    'Stagger and delay are approximated with After-delay triggers or chained frames.',
  ],
  specs,
};

const flatNames = [...flat.keys()];
const fmtRow = (cols) => `| ${cols.join(' | ')} |`;
const mdTable = (head, rows) => [fmtRow(head), fmtRow(head.map(() => '---')), ...rows.map(fmtRow)].join('\n');
const groupOf = (p) => (p.startsWith('component.') ? 'component' : p.split('.')[1] === 'semantic' ? 'semantic' : p.split('.')[1]);
const motionDoc = `# Motion tokens

> Generated from \`tokens/design.tokens.json\` by \`npm run tokens\`. Do not edit.

${motionCssNames.length} motion tokens. **Standard** is the default; **Reduced** applies under \`prefers-reduced-motion: reduce\` (unless \`data-motion="full"\`) or \`data-motion="reduced"\`.

${[...new Set(motionCssNames.map((t) => groupOf(t.path)))]
  .map(
    (g) =>
      `## ${g}\n\n${mdTable(
        ['Token', 'CSS variable', 'Standard', 'Reduced', 'Notes'],
        motionCssNames
          .filter((t) => groupOf(t.path) === g)
          .map((t) => [`\`${t.path}\``, `\`${t.cssVar}\``, `\`${t.standard}\``, t.standard === t.reduced ? 'same' : `\`${t.reduced}\``, t.alias ? `alias of \`${t.alias}\`` : (t.description ?? '')]),
      )}`,
  )
  .join('\n\n')}

## Patterns

${mdTable(
  ['Pattern', 'Tier', 'Components', 'Reduced alternative'],
  patternsSrc.patterns.map((x) => [x.name, x.tier, x.components.join(', '), x.reduced]),
)}

## Discouraged

${mdTable(
  ['Pattern', 'Why', 'Instead'],
  patternsSrc.discouraged.map((x) => [x.pattern, x.why, x.instead]),
)}
`;
void flatNames;
const storyData = `// Generated from tokens/design.tokens.json and tokens/motion-patterns.json; do not edit.
export interface MotionTokenRow { path: string; cssVar: string; type: string; standard: string; reduced: string; alias?: string; description?: string }
export const motionTokenRows: MotionTokenRow[] = ${JSON.stringify(
  motionCssNames.map(({ path, cssVar, type, standard, reduced, alias, description }) => ({
    path,
    cssVar,
    type,
    standard,
    reduced,
    ...(alias ? { alias } : {}),
    ...(description ? { description } : {}),
  })),
  null,
  2,
)};
export interface MotionPatternRow { id: string; name: string; tier: 'productive' | 'expressive'; components: string[]; trigger: string; communicates: string; properties: string[]; tokens: Record<string, string>; reduced: string; implementation: string; figma: { transition: string; trigger: string; notes: string } }
export const motionPatterns: MotionPatternRow[] = ${JSON.stringify(patternsSrc.patterns, null, 2)};
export const discouragedPatterns: { pattern: string; why: string; instead: string }[] = ${JSON.stringify(patternsSrc.discouraged, null, 2)};
`;

const artifacts = {
  'src/tokens.css': css,
  'src/tokens.ts': ts,
  'figma/variables.light.tokens.json': json(figmaTree('light')),
  'figma/variables.dark.tokens.json': json(figmaTree('dark')),
  'figma/variables.rest.json': json(rest),
  'figma/styles.json': json(stylesJson),
  'src/motion/tokens.ts': motionTs,
  'src/motion/motion.tokens.json': json(motionJson),
  'figma/motion-specs.json': json(figmaMotion),
  'docs/motion-tokens.md': motionDoc,
  'stories/motion/motion-data.generated.ts': storyData,
  'docs/contrast-report.json': json({
    $comment: 'Generated by npm run tokens: WCAG contrast of semantic token pairs, and of every brand in light and dark.',
    pairs: contrastReport,
    brands: brandRows,
  }),
};

let stale = 0;
for (const [file, content] of Object.entries(artifacts)) {
  const url = new URL(file, root);
  if (CHECK) {
    let current = null;
    try {
      current = await readFile(url, 'utf8');
    } catch {
      /* missing */
    }
    if (current !== content) {
      console.error(`  ✗ Stale generated file: ${file}`);
      stale++;
    }
  } else {
    await mkdir(new URL('./', url), { recursive: true });
    await writeFile(url, content);
  }
}
if (stale) {
  console.error('\nRun `npm run tokens` and commit the result.');
  process.exit(1);
}
const min = Math.min(...contrastReport.map((r) => r.ratio - r.min));
console.log(
  `Validated ${flat.size} tokens (${Object.keys(baseline.tokens).length} baseline retained); ${contrastReport.length} contrast checks passed; ${Object.keys(artifacts).length} outputs ${CHECK ? 'up to date' : 'generated'}.${min < 0.3 ? ' (some pairs pass narrowly)' : ''}`,
);
