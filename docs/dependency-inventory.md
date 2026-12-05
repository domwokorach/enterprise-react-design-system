# Dependency inventory and integration decisions

Verified against the registry and installed on 2026-12-05 (Node 24, npm 11; `engines` requires Node >= 22).

## Added in this iteration

| Package | Kind | Purpose |
|---|---|---|
| `react-aria-components` ^1.23 | devDependency + **optional peer** | Accessible foundation for the optional `./aria` entry point (ComboBox, DatePicker, Calendar). Selected as the single primary foundation; Radix is not installed. |
| `@internationalized/date` ^3.12 | devDependency + optional peer | Date model used by React Aria's calendar and date field. |
| `vitest` ^5, `@vitest/coverage-v8` ^5 | dev | Unit/component tests, coverage (Vitest 5 after the Vite 8 upgrade). |
| `jsdom` ^26, `@testing-library/{react,dom,user-event}`, `@testing-library/jest-dom` ^6, `axe-core` | dev | Component rendering, interaction, keyboard and axe tests (jest-dom 6 because 8 requires Vitest 5). |
| `style-dictionary` ^5 | dev | Second token pipeline from the same DTCG source; `npm run tokens:sd` proves parity with the repo generator. |
| `@changesets/cli` ^3 | dev | Release notes/versioning (`.changeset/`). Publishing remains tag-gated and approval-gated. |

Already present and kept: `motion` (runtime dependency), `@axe-core/playwright`, ESLint. Upgraded on 2026-12-05: Storybook 8.6 -> 11 (`addon-essentials` replaced by `addon-docs`; MDX imports moved to `@storybook/addon-docs/blocks`), Vite 5 -> 8 (with `@vitejs/plugin-react` 6), Vitest 3 -> 5, Playwright 1.51 -> 1.65.2, TypeScript 5.7 -> 5.9 (required by Storybook 11). The lockfile was regenerated because npm could not reconcile the old Storybook 8 tree in place.

## Not installed, with reasons

| Item | Decision |
|---|---|
| `@animate-ui/react` 2.4.6 / `@animate-ui/cli` | **Blocked**: peer dependencies require React ^19 and motion ^14 (this repo: React 18.3, motion 15) and the licence is a custom `LICENSE.md` that needs legal review. Not force-installed. The animated patterns it covers (sliding tabs, animated switch/checkbox, accordion, modal/drawer/command palette transitions) already exist on enterprise motion tokens. |
| shadcn/ui, Tailwind CSS, `@tailwindcss/vite`, Motion Primitives | **Evaluated in the isolated `sandbox/registry-lab/` only, not in the core package** (Tailwind v4 without preflight, shadcn variables aliased to `--eds-*`; button, switch, animated-number, text-effect added with the official CLIs). Findings there: shadcn's source imports `radix-ui` (a second foundation), the CLI pulled in a stray `cn` package (removed), and the Motion Primitives components ignore reduced motion. See `sandbox/registry-lab/README.md`. |
| Magic UI CLI, Aceternity | **Not installed.** These are source-copy registries that need Tailwind. The brief requires CSS variables as the canonical styling interface, forbids competing global styles, and forbids duplicate component implementations. The existing 36 components already cover the shadcn component list. If registry source is wanted for specific components, add Tailwind in an isolated, non-published workspace and port the result onto tokens. Aceternity's paid/Pro assets must not be reproduced. |
| `@fluentui/react-components` | Not installed; the visual language is Fluent-inspired via tokens (it would duplicate the theme). |
| CSS Modules | Not adopted for core: the library ships one prefixed (`eds-`) stylesheet built from token CSS variables, which is tree-shake-safe and SSR-safe. Vite supports `.module.css` should a future package need it. |

## Effects module

`./effects` + `effects.css` contain original implementations of common showcase patterns (no third-party source or assets). They are separate from `styles.css`; `npm run verify:package` asserts the core bundle contains none of them and does not need React Aria.

## Reports

- Licences: `npm run licences` -> `docs/licence-report.json`. Production closure is 9 packages. Review items: `axe-core` and `@axe-core/playwright` (MPL-2.0, dev only, not shipped), `browser-assert` (no licence field; Storybook transitive, dev only).
- Security: `npm audit --omit=dev` reports **0** vulnerabilities. `npm audit` reports **20** dev-tooling advisories (was 13 before this iteration: the Vitest/Vite/esbuild chain adds some). They affect development servers and test tooling only; resolving them needs Storybook/Vite/Playwright major upgrades (see known-limitations).
