# Release and visual governance

1. Install dependencies on Node 22, commit `package-lock.json`, then use `npm ci` for reproducible installs. The archive does not include a generated lockfile because the npm registry was not reachable at creation time.
2. Replace `@your-org/enterprise-react-design-system` with a scope you own. The default access is `restricted`; for a public package change `publishConfig.access` to `public` deliberately. Choose a license and ensure you have rights to all assets.
3. Generate visual baseline candidates using the manual GitHub workflow (or the same Playwright container locally), review all images and commit them. Use the same Linux container/browser/fonts for comparison. A screenshot change is a design-review decision.
4. Run `npm run tokens:check`, `npm run typecheck`, `npm run build`, `npm run build-storybook`, `npm test`, and `npm run test:visual`. Review accessibility manually. `npm pack --dry-run` lists published files.
5. Update version and changelog; commit to main. Configure GitHub environment `npm-production` with required reviewers and an npm granular access token scoped to the package under secret `NPM_TOKEN`. Run the Publish workflow with the exact version. It requires a lockfile and reviewed baselines. Package publication is never automatic on push.

For local publishing after the checks, authenticate with `npm login`, then `npm publish`. This archive does not publish anything or provision a registry account.
