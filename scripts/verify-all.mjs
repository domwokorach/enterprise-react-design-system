// Runs every mandatory, locally reproducible quality check. Independent checks keep running after a failure;
// the exit code is non-zero if any mandatory check failed. `--only a,b` runs a subset; `--list` prints the checks.
import { spawnSync } from 'node:child_process';

const checks = [
  ['tokens', 'npm run tokens:check'],
  ['style-dictionary', 'npm run tokens:sd'],
  ['icons', 'npm run icons:check'],
  ['exports', 'npm run audit:exports:check'],
  ['cycles', 'npm run audit:cycles'],
  ['typecheck', 'npm run typecheck'],
  ['lint', 'npm run lint'],
  ['format', 'npm run format:check'],
  ['unit', 'npm run test:unit:coverage'],
  ['docs', 'npm run docs:api:check'],
  ['motion', 'npm run verify:motion'],
  ['build', 'npm run build'],
  ['release', 'npm run release:check'],
  ['package', 'npm run verify:package'],
  ['showcase', 'npm run build:showcase'],
  ['brand', 'npm run verify:brand'],
  ['storybook-build', 'npm run build-storybook'],
  ['storybook-a11y', 'npm run test:stories'],
  ['e2e', 'npm test'],
  ['visual', 'npm run test:visual'],
  ['audit', 'npm audit --omit=dev --audit-level=high'],
];

const args = process.argv.slice(2);
if (args.includes('--list')) {
  console.log(checks.map(([n]) => n).join('\n'));
  process.exit(0);
}
const only = args.includes('--only') ? new Set((args[args.indexOf('--only') + 1] ?? '').split(',')) : null;

const results = [];
for (const [name, cmd] of checks) {
  if (only && !only.has(name)) continue;
  console.log(`\n=== ${name}: ${cmd}`);
  const started = Date.now();
  const r = spawnSync(cmd, { shell: true, stdio: 'inherit', env: { ...process.env, CI: process.env.CI ?? '1' } });
  results.push({ name, ok: r.status === 0, seconds: Math.round((Date.now() - started) / 1000) });
}

console.log('\n=== verify summary');
for (const r of results) console.log(`${r.ok ? 'PASSED' : 'FAILED'}  ${r.name} (${r.seconds}s)`);
const failed = results.filter((r) => !r.ok);
console.log(failed.length ? `\n${failed.length} mandatory check(s) failed: ${failed.map((f) => f.name).join(', ')}` : '\nAll mandatory checks passed.');
process.exit(failed.length ? 1 : 0);
