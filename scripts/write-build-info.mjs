// Writes showcase-dist/version.json so deployment verification can prove which commit is being served.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const git = (cmd) => {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return undefined;
  }
};

const sha = process.env.GITHUB_SHA ?? process.env.VERCEL_GIT_COMMIT_SHA ?? git('git rev-parse HEAD') ?? 'unknown';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const info = { sha, version, ref: process.env.GITHUB_REF_NAME ?? process.env.VERCEL_GIT_COMMIT_REF ?? git('git branch --show-current') ?? 'unknown', builtAt: new Date().toISOString() };
writeFileSync('showcase-dist/version.json', `${JSON.stringify(info, null, 2)}\n`);
console.log(`Wrote showcase-dist/version.json (${info.sha.slice(0, 7)}, v${version})`);
