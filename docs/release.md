# Release process

Versioning follows [SemVer](https://semver.org/): breaking API/token-name changes → major; new components/props/tokens → minor; fixes → patch. While `0.x`, minors may include breaking changes (call them out in the changelog).

1. Make sure `main` is green (all CI jobs, including visual regression with reviewed Linux baselines).
2. Update `CHANGELOG.md`: move items from `[Unreleased]` to a new `## [x.y.z] — date` section.
3. `npm version <patch|minor|major> --no-git-tag-version`, commit, open a PR, merge.
4. Locally: `npm run tokens:check && npm run typecheck && npm run lint && npm run build && npm test && npm run test:visual && npm run verify:package && npm run release:check -- --publish`.
5. Tag and push: `git tag vX.Y.Z && git push origin vX.Y.Z`. The *Release* workflow re-runs CI, then waits for approval of the `npm-production` environment, then publishes with provenance.
6. Create release notes from the changelog section.

**Publishing requires explicit approval and authenticated credentials, and has not been performed.** To publish by hand instead: `npm login`, then `npm publish --access public` (only after replacing the placeholder scope and licence). `npm run release:check -- --publish` refuses the placeholder scope.
