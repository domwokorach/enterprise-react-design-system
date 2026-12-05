import { Alert, Table, type TableColumn } from '@/index';
import { CodeBlock, PageHeader, Section } from '../components';

const pkg = '@domwokorach/enterprise-react-design-system';

interface EntryPoint {
  path: string;
  provides: string;
  notes: string;
}
const entries: EntryPoint[] = [
  { path: pkg, provides: 'Components, icons, animated components and motion utilities', notes: 'Pair with styles.css' },
  { path: `${pkg}/styles.css`, provides: 'Component styles and design tokens as CSS variables', notes: 'Import once at the app root' },
  { path: `${pkg}/tokens`, provides: 'Typed token values and cssVar()', notes: 'Use for JS access to tokens' },
  { path: `${pkg}/tokens.css`, provides: 'Token variables only', notes: 'For apps that style without the components' },
  { path: `${pkg}/aria`, provides: 'ComboBox, DatePicker, Calendar', notes: 'Optional. Needs react-aria-components and @internationalized/date' },
  { path: `${pkg}/effects`, provides: 'Decorative effects (ShimmerButton, Marquee, NumberTicker)', notes: 'Optional and isolated. Add effects.css' },
];
const columns: TableColumn<EntryPoint>[] = [
  { key: 'path', header: 'Import path', rowHeader: true, cell: (e) => <code>{e.path}</code> },
  { key: 'provides', header: 'Provides' },
  { key: 'notes', header: 'Notes' },
];

export function InstallationPage() {
  return (
    <>
      <PageHeader title="Installation" description="Install the package, import the styles once, and use components with full TypeScript types." />
      <Section id="install" title="1. Install">
        <p>Requires React 18.2 or 19 and Node 22 or later. The package is published to GitHub Packages, so point the scope at that registry first.</p>
        <CodeBlock language="ini" label=".npmrc" code={`# .npmrc\n@domwokorach:registry=https://npm.pkg.github.com`} />
        <CodeBlock language="bash" label="install command" code={`npm install ${pkg} react react-dom`} />
        <Alert tone="info" title="Authentication">
          GitHub Packages needs a token with <code>read:packages</code> even for installs. Add it to your user <code>.npmrc</code>, never to a committed file.
        </Alert>
      </Section>
      <Section id="styles" title="2. Import the styles once">
        <CodeBlock label="import" code={`// main.tsx\nimport '${pkg}/styles.css';`} />
      </Section>
      <Section id="use" title="3. Use components">
        <CodeBlock
          label="example"
          code={`import { Button, TextField, MotionProvider, ToastProvider } from '${pkg}';\n\nexport function App() {\n  return (\n    <MotionProvider>\n      <ToastProvider>\n        <TextField label="Email" />\n        <Button variant="primary">Save</Button>\n      </ToastProvider>\n    </MotionProvider>\n  );\n}`}
        />
        <p>
          Set <code>data-theme=&quot;light&quot;</code> or <code>&quot;dark&quot;</code> on <code>&lt;html&gt;</code>. Without it the theme follows <code>prefers-color-scheme</code>.
        </p>
      </Section>
      <Section id="entry-points" title="Entry points">
        <Table caption="Package entry points" captionHidden dense columns={columns} rows={entries} getRowKey={(e) => e.path} />
      </Section>
      <Section id="ssr" title="Server rendering and bundling">
        <ul className="reading">
          <li>
            The package is ESM only and ships TypeScript declarations. Components were verified with <code>renderToString</code> in Node. Hydration inside a specific framework has not been verified.
          </li>
          <li>
            Add <code>&apos;use client&apos;</code> boundaries yourself when using React Server Components. The library does not add the directive.
          </li>
          <li>
            The package marks only CSS as side-effectful, so unused components and icons are removed by tree shaking. Named icon imports such as <code>SearchIcon</code> keep just their own path.
          </li>
        </ul>
      </Section>
    </>
  );
}
