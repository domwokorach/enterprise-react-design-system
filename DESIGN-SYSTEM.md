# Design system rules

Short rules for anyone, human or agent, changing this system. Token details are in [docs/tokens.md](docs/tokens.md) and accessibility in [docs/accessibility.md](docs/accessibility.md).

## Brand assets

The brand is the Enterprise Design System logo: a layered diamond symbol in blue gradients with the wordmark.

### Files

All files are in `apps/showcase/public/brand/`. Storybook serves the same folder (`staticDirs` in `.storybook/main.ts`), and `site.webmanifest` sits one level up.

| File | Use |
|---|---|
| `logo.png`, `logo-light.png` | Full logo for light surfaces (800 x 256, transparent) |
| `logo-dark.png` | Full logo for dark surfaces. The wordmark is near-white and the dark bottom layer of the symbol is lightened so it stays visible |
| `logo.webp` | Optimised copy of `logo.png` |
| `brand-icon.png`, `brand-icon-dark.png` | Symbol only, 512 x 512, for collapsed sidebars and small placements |
| `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png` | Browser tab icons (symbol only) |
| `apple-touch-icon.png` | 180 x 180 on an opaque white background, as iOS requires |
| `android-chrome-192x192.png`, `android-chrome-512x512.png` | Referenced by `site.webmanifest` |

The source art was cropped to the logo's bounds with a small margin. Nothing was redrawn, recoloured (apart from the dark-surface variants above) or stretched.

### Rules

1. **Render the logo with `BrandLogo`.** Do not write `<img src=".../logo.png">` anywhere else.
2. **Never distort it.** Set a height (the `size` prop) and let the width follow. Do not crop, recolour, add effects or redraw the symbol.
3. **Full logo when there is room, symbol when there is not.** A collapsed sidebar uses `collapsed`. Favicons and app icons use the symbol only.
4. **Keep it a link to the homepage** in navigation, with the accessible name `Enterprise Design System home`. The images are decorative (`alt=""`) because the link carries the name.
5. **Use `theme="auto"` by default.** It follows `data-theme`, falling back to `prefers-color-scheme`. Pin `light` or `dark` only on a surface that does not follow the theme.
6. **Reserve space.** The component sets `width` and `height` on the image, so layout does not shift while it loads. Keep that.
7. **Sizes come from spacing tokens** (`sm` = `--eds-space-6`, `md` = `--eds-space-8`, `lg` = `--eds-space-9`). Do not add pixel sizes.
8. **Build URLs from the base path.** Use `%BASE_URL%` in HTML and `import.meta.env.BASE_URL` in code. Never use root-absolute paths such as `/brand/logo.png`; they break under GitHub Pages sub-paths.
9. **`BrandLogo` is not part of the published package.** It depends on files the package does not ship, so it is excluded from `tsconfig.build.json` and not exported from the library barrel. Import it from `@/components/navigation/BrandLogo` in this repository.

### Changing the logo

1. Replace the artwork in `apps/showcase/public/brand/` keeping the same file names and sizes.
2. Run `npm run verify:brand`.
3. Capture candidates with `BRAND_CANDIDATES=1 npx playwright test tests/e2e/brand.candidates.spec.ts`. They are written to `reports/brand-candidates/`.
4. Have someone review the candidates. Only then update visual baselines (see the "Visual baselines" workflow). Never update baselines to make a failing check pass.

### Storybook

`.storybook/brand.ts` defines the light and dark manager themes (title, logo, link). `.storybook/manager.ts` picks one from the operating system setting. `.storybook/manager-head.html` sets the favicons and manifest. The `Welcome` page and **Navigation / BrandLogo** stories show the logo.
