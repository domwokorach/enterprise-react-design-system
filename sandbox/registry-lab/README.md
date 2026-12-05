# registry-lab

Isolated evaluation of **shadcn/ui** and **Motion Primitives** registry source with **Tailwind v4**. It is private, is not published, and the core package never imports from it (the root `eslint.config.js` and `files` allow-list exclude it).

## What was done

- Tailwind is imported as `theme` + `utilities` layers only: **no preflight**, so there is no global reset (`src/index.css`).
- shadcn semantic variables (`--primary`, `--border`, ...) are aliases of the enterprise `--eds-*` tokens. No second theme was generated; shadcn's default oklch theme was never written.
- Added with the official CLI: `button`, `switch` (shadcn), `animated-number`, `text-effect` (Motion Primitives, MIT, via `https://motion-primitives.com/c/<name>.json`).
- `npm run build` type-checks and builds.

## Review findings (why nothing here is in the core package)

1. **Second accessible foundation.** shadcn's current `new-york` Switch/Button source imports `radix-ui`. The core package standardises on React Aria, so adopting this source would add a second foundation. Port the visuals onto React Aria Components instead.
2. **Registry quirk.** The generated source imported `cn` from a bare `"cn"` specifier and the CLI installed an unrelated npm package named `cn`. Imports were repointed to `@/lib/utils` and the package removed. Review CLI output before accepting dependencies.
3. **Reduced motion.** `animated-number` and `text-effect` do not reference `prefers-reduced-motion`. Wrap usage in `<MotionConfig reducedMotion="user">` (or the library's `MotionProvider`) and add a static fallback before using them anywhere.
4. Animate UI was not added: its peers need React 19 and motion 14 (see `docs/dependency-inventory.md`).
