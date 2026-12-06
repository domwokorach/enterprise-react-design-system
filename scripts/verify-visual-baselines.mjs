// Baseline completeness guard. `tests/visual/baseline-manifest.json` lists every screenshot the @visual tests take.
//   node scripts/verify-visual-baselines.mjs [--platform linux]   fail if any manifest entry has no baseline, or an orphan exists
//   node scripts/verify-visual-baselines.mjs --write              rewrite the manifest from the darwin baselines (review the diff)
// The manifest length is also checked against `playwright test --grep @visual --list`, so a new @visual test cannot be
// added without a manifest entry (and therefore a reviewed baseline on every platform).
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const manifestPath = 'tests/visual/baseline-manifest.json';
const root = 'tests/screenshots/chromium';
const dirs = ['visual/visual.spec.ts', 'e2e/motion.spec.ts'];
const args = process.argv.slice(2);
const platform = args.includes('--platform') ? args[args.indexOf('--platform') + 1] : 'linux';

const listBaselines = (suffix) =>
  dirs.flatMap((d) =>
    existsSync(`${root}/${d}`)
      ? readdirSync(`${root}/${d}`)
          .filter((f) => f.endsWith(`-${suffix}.png`))
          .map((f) => `${d}/${f.slice(0, -`-${suffix}.png`.length)}.png`)
      : [],
  );

if (args.includes('--write')) {
  const names = listBaselines('darwin').sort();
  writeFileSync(manifestPath, `${JSON.stringify(names, null, 2)}\n`);
  console.log(`Wrote ${names.length} entries to ${manifestPath}`);
  process.exit(0);
}

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const errors = [];

const list = spawnSync('npx playwright test --grep @visual --list', { shell: true, encoding: 'utf8' });
const total = /Total: (\d+) test/.exec(list.stdout ?? '')?.[1];
if (list.status !== 0 || !total) errors.push(`Could not list @visual tests:\n${list.stdout}${list.stderr}`);
else if (Number(total) !== manifest.length) errors.push(`${total} @visual tests but ${manifest.length} manifest entries. Update the manifest (--write) and generate reviewed baselines.`);

const present = new Set(listBaselines(platform));
const missing = manifest.filter((n) => !present.has(n));
const orphans = [...present].filter((n) => !manifest.includes(n));
if (missing.length) errors.push(`Missing ${platform} baselines (${missing.length}/${manifest.length}):\n  ${missing.join('\n  ')}`);
if (orphans.length) errors.push(`${platform} baselines not in the manifest:\n  ${orphans.join('\n  ')}`);

if (errors.length) {
  console.error(`::error::Visual baseline check failed\n${errors.join('\n')}`);
  console.error("Run the 'Visual baselines' workflow, review every image in the artifact, then commit the approved files.");
  process.exit(1);
}
console.log(`${platform}: all ${manifest.length} baselines present and listed in the manifest.`);
