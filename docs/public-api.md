# Public API

The package has one main entry point and a few explicit subpaths. Everything a consumer can import is listed in [reports/export-audit.md](../reports/export-audit.md), which `npm run audit:exports` regenerates from the TypeScript compiler's view of `src/index.ts`.

```ts
// src/index.ts
export * from './icons/index.js';
export * from './components/index.js';
export * from './animated/index.js';
export * from './motion/index.js';
```

## Entry points

| Import | Provides |
|---|---|
| `@domwokorach/enterprise-react-design-system` | Icons, components, animated components, motion utilities |
| `…/styles.css`, `…/tokens.css` | Component styles and tokens; tokens only |
| `…/tokens`, `…/tokens.json`, `…/motion.json`, `…/figma/*` | Typed tokens and exported token data |
| `…/aria` | Optional: ComboBox, DatePicker, Calendar (needs React Aria) |
| `…/effects`, `…/effects.css` | Optional, isolated decorative effects |

## Barrel rules

- **Layer barrels** (`icons`, `components`, `animated`, `motion`) are the only things the root re-exports. The root uses `export *` between layers; each layer controls its names.
- **`motion/index.ts`** and each component folder's `index.ts` use explicit named exports. `src/components/<category>/index.ts` re-exports one folder per component.
- **`icons/named.generated.ts`** is generated and lists every icon component explicitly.
- Anything not reachable from `src/index.ts` is private. `BrandLogo` is deliberately private: it depends on files the package does not ship.
- A test (`audit:exports`) fails on unresolved exports, duplicate names and exports sourced outside the four public layers. `audit:cycles` (dependency-cruiser) fails on circular imports.

## Verified from the compiled package

`npm run verify:package` packs the tarball, installs it in a clean React + TypeScript + Vite app and checks:

- the runtime exports of the root module equal the audited list (no missing or extra names);
- every file in `package.json` `exports` exists, and each JS entry point loads in Node ESM;
- a strict TypeScript consumer type-checks against the shipped declarations (and rejects an invalid prop);
- the consumer builds with Vite; a Button-only app and a `SearchIcon`-only app exclude everything else (tree shaking);
- optional entry points build and stay out of the core bundle;
- server rendering through `renderToString` works.

## Deprecations

No exports are currently deprecated. When one is, mark it with a `@deprecated` TSDoc tag naming the replacement and keep it for one minor version.
