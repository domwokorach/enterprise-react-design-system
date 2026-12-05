# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] — 2026-12-05

### Added
- 26 components: Button, IconButton, Icon, TextField, TextArea, Checkbox, RadioButton/RadioGroup, Select, Switch, Message, Alert, Avatar, Badge, Label, Surface, Card, Tooltip, ActionMenu, Dropdown, Modal, Dialog, Tabs, Table, Typography, Spinner, Skeleton, Pagination.
- Token architecture: primitive, semantic and component tiers; dark mode via `$extensions["eds.modes"]`; typography, shadow, opacity, breakpoint, motion, z-index and size tokens (206 tokens; the original 85 are retained and locked by `tokens/baseline.lock.json`).
- Generated outputs: `src/tokens.css`, `src/tokens.ts`, `figma/variables.{light,dark}.tokens.json`, `figma/variables.rest.json`, `figma/styles.json`, `docs/contrast-report.json`.
- Token validation: schema, alias types, hex/component agreement, baseline retention, and WCAG contrast of 41 semantic pairs in both themes.
- Showcase app (Vite): overview dashboard, reference gallery, component gallery with search, playground, typography, colour palettes, token inspector, forms, modals, theme switcher.
- Storybook with controls, docs, light/dark switching, viewports, pseudo-state stories, a11y panel, foundations and guidelines.
- Playwright suites: interaction, keyboard, forms, modals, responsive, theme, tokens, reduced motion, axe (WCAG 2.2 A/AA) and visual regression; axe over every Storybook story.
- npm package: ESM, declarations, `./tokens`, `./styles.css`, `./tokens.css`, `./tokens.json`, `./figma/*`; `verify:package` installs the tarball into a clean app.
- GitHub Actions: CI, release (guarded, approval-gated) and candidate visual baselines.

### Changed
- `Modal` now labels itself with `aria-labelledby`, supports `description`, `size`, `initialFocusRef`, backdrop dismissal and mounts content only while open.
- `Switch` renders a real `<label>` and supports `defaultChecked`; `Message` accepts `HTMLAttributes`.
- `Button` gained `danger`/`ghost` variants, sizes, icons and `loading`.
- Package version bumped from 0.1.0; build output is now per-file ESM for tree-shaking.

### Removed
- `components.tsx` single-file source (split into `src/components/*`).
- `figma/variables.tokens.json` (replaced by per-mode files).

## [0.1.0] — initial starter
- Screenshot-inspired component library and responsive gallery.
- Canonical tokens, CSS variables and Figma import mapping.
- Storybook, accessibility and visual test scaffold, CI and guarded release workflow.
