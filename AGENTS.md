# Guidance for AI agents

Read [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) and [README.md](README.md) first. The commands you need are in the README's Develop table; `npm run verify` runs every mandatory check.

## Rules

- Use semantic tokens (`--eds-*`), never raw hex or pixel values for colour and spacing.
- Do not change `tokens/baseline.lock.json`, and do not edit generated files (`src/tokens.*`, `figma/*`, `apps/showcase/src/api.generated.ts`) by hand. Run the generator.
- Do not overwrite visual regression baselines (`tests/screenshots/**`) without a human reviewing candidate images first. Generate candidates, report them, stop.
- Do not weaken or skip CI checks, coverage thresholds or accessibility rules to get a change through.

## Brand assets

- Render the logo only through `BrandLogo` (`src/components/navigation/BrandLogo`). Do not add another `<img>` of the logo, a second copy of the artwork, or an inline SVG redraw.
- Do not stretch, crop, recolour or redraw the logo. The files in `apps/showcase/public/brand/` are the source of truth.
- Use the symbol only (`collapsed`, `brand-icon*.png`, favicons) for small or collapsed placements.
- Build asset URLs from `%BASE_URL%` (HTML) or `import.meta.env.BASE_URL` (code). Never root-absolute paths.
- After touching anything brand-related run `npm run verify:brand`, `npx playwright test tests/e2e/brand.spec.ts` and, if you changed Storybook config, `npm run build-storybook && npm run test:stories`.
