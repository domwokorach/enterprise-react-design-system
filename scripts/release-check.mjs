// Release validation: semver version, changelog entry, tag match and (with --publish) a real package scope.
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const publish = process.argv.includes('--publish');
const tag = process.env.RELEASE_TAG ?? '';
const problems = [];

if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(pkg.version)) problems.push(`version "${pkg.version}" is not semver`);
if (!new RegExp(`^## \\[${pkg.version.replaceAll('.', '\\.')}\\]`, 'm').test(changelog)) problems.push(`CHANGELOG.md has no "## [${pkg.version}]" heading`);
if (tag && tag !== `v${pkg.version}`) problems.push(`tag ${tag} does not match package.json version v${pkg.version}`);
if (!pkg.exports?.['.']?.types || !pkg.exports?.['.']?.import) problems.push('exports["."] needs types and import conditions');
if (!Array.isArray(pkg.peerDependencies ? Object.keys(pkg.peerDependencies) : null) || !pkg.peerDependencies?.react) problems.push('react must be a peer dependency');
if (publish && pkg.name.startsWith('@your-org/')) problems.push('package name still uses the placeholder scope @your-org; rename it before publishing');
if (publish && pkg.license === 'UNLICENSED') problems.push('license is UNLICENSED; choose a licence before publishing publicly (ignore if the package is intentionally private)');

if (problems.length) {
  console.error(problems.map((p) => `  ✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log(`Release check passed for ${pkg.name}@${pkg.version}${publish ? ' (publish mode)' : ''}.`);
