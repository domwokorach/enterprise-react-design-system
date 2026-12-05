import { Table, type TableColumn } from '@/index';
import { CodeBlock, PageHeader, Section } from '../components';
import { publicComponents, publicExportCount } from '../inventory.generated';

interface Check {
  command: string;
  checks: string;
}
const checks: Check[] = [
  { command: 'npm run tokens:check', checks: 'Generated token files match the canonical token source and contrast pairs pass in both themes' },
  { command: 'npm run typecheck', checks: 'Strict TypeScript across library, portal, stories and tests' },
  { command: 'npm run lint', checks: 'ESLint including jsx-a11y rules' },
  { command: 'npm run test:unit:coverage', checks: 'Vitest, Testing Library and axe-core in jsdom, with enforced 90/90/90/85 coverage thresholds' },
  { command: 'npm run audit:exports:check', checks: 'Every public export resolves, and the portal inventory matches the real exports' },
  { command: 'npm run audit:cycles', checks: 'No circular imports in src' },
  { command: 'npm test', checks: 'Playwright interaction, keyboard, responsive, theme, token and axe tests against the portal' },
  { command: 'npm run test:visual', checks: 'Visual regression against reviewed baselines (baselines are never overwritten to make a check pass)' },
  { command: 'npm run build', checks: 'Library build to dist/ with declarations' },
  { command: 'npm run verify:package', checks: 'Packs the tarball and installs it in a clean consumer app: imports, CSS, SSR, tree shaking, optional entry points' },
  { command: 'npm run build:showcase', checks: 'Vite production build of this portal' },
  { command: 'npm run build-storybook && npm run test:stories', checks: 'Storybook production build, then axe over every story' },
  { command: 'npm run verify', checks: 'Runs all mandatory checks and exits non-zero if any fail' },
];
const columns: TableColumn<Check>[] = [
  { key: 'command', header: 'Command', rowHeader: true, cell: (c) => <code>{c.command}</code> },
  { key: 'checks', header: 'What it verifies' },
];

const withOwnTest = publicComponents.filter((c) => c.test === 'own').length;
const withOwnStory = publicComponents.filter((c) => c.story === 'own').length;

export function QualityPage() {
  return (
    <>
      <PageHeader title="Testing and quality assurance" description="What is checked before a change can ship. Run every check locally with one command." />
      <Section id="gates" title="Quality gates">
        <Table caption="Quality gates" captionHidden dense columns={columns} rows={checks} getRowKey={(c) => c.command} />
        <CodeBlock language="bash" label="verify command" code={`npm ci\nnpx playwright install chromium\nnpm run verify`} />
      </Section>
      <Section id="inventory" title="Public API coverage" description="Counted from the real exports by npm run audit:exports, so this page cannot drift from the code.">
        <ul className="reading">
          <li>{publicExportCount} public exports.</li>
          <li>
            {publicComponents.length} public component folders: {withOwnStory} with their own story, {withOwnTest} with their own unit test file. Every public component is referenced by at least one
            story and one test.
          </li>
        </ul>
      </Section>
      <Section id="limits" title="What is not verified">
        <p className="reading">
          Manual assistive-technology testing, a live Figma library, and Linux visual baselines are still outstanding. See the repository file <code>docs/known-limitations.md</code>.
        </p>
      </Section>
    </>
  );
}
