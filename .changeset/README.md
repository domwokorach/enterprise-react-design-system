# Changesets

Describe each user-facing change with `npx changeset`. The release workflow versions the package from these files
(`npx changeset version`); publishing still requires a version tag and approval of the `npm-production` environment
(see `docs/release.md`). `CHANGELOG.md` is the human-readable history validated by `npm run release:check`.
