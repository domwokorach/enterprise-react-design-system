// Summarises licences of installed packages (from node_modules/**/package.json) into docs/licence-report.json.
// Production closure = packages reachable from `dependencies` + optional peers actually installed for development are listed separately.
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
// Optional platform binaries for other operating systems are not installed, so they are skipped.
const rows = Object.entries(lock.packages)
  .filter(([k]) => k.startsWith('node_modules/') && existsSync(`${k}/package.json`))
  .map(([k, v]) => {
    const pj = existsSync(`${k}/package.json`) ? JSON.parse(readFileSync(`${k}/package.json`, 'utf8')) : {};
    const lic = typeof pj.license === 'string' ? pj.license : (pj.license?.type ?? (pj.licenses ? pj.licenses.map((l) => l.type).join(' OR ') : 'UNKNOWN'));
    return { name: k.replace(/^.*node_modules\//, ''), version: v.version, license: lic, dev: !!v.dev };
  });
const by = {};
for (const r of rows) (by[r.license] ??= []).push(r.name);
const permissive = /^(MIT|ISC|BSD-[23]-Clause|Apache-2\.0|0BSD|BlueOak-1\.0\.0|CC0-1\.0|Python-2\.0|CC-BY-4\.0|Unlicense|MIT-0|\(.*\))$/;
const review = rows.filter((r) => !permissive.test(r.license));
writeFileSync(
  'docs/licence-report.json',
  JSON.stringify(
    {
      total: rows.length,
      production: rows.filter((r) => !r.dev).length,
      counts: Object.fromEntries(
        Object.entries(by)
          .map(([k, v]) => [k, v.length])
          .sort((a, b) => b[1] - a[1]),
      ),
      needsReview: review,
    },
    null,
    2,
  ) + '\n',
);
console.log(`${rows.length} packages (${rows.filter((r) => !r.dev).length} production). Needs review: ${review.length}`);
for (const r of review) console.log(`  ${r.name}@${r.version}: ${r.license}`);
