import { apiDocs } from './api.generated';
import { publicComponents, publicExports } from './inventory.generated';
import { CodeBlock } from './components';

const pkg = '@domwokorach/enterprise-react-design-system';
const typeNames = new Set(publicExports.filter((e) => e.kind === 'type').map((e) => e.name));

/** Props whose type is a union of string literals: these are the supported variants, sizes and tones. */
function variantsOf(exportName: string): { prop: string; values: string[] }[] {
  const doc = apiDocs.find((d) => d.name === exportName);
  return (doc?.props ?? []).map((p) => ({ prop: p.name, values: [...p.type.matchAll(/'([^']+)'/g)].map((m) => m[1]!) })).filter((v) => v.values.length > 1);
}

const chips = (items: string[]) => (
  <ul className="doc-chips">
    {items.map((i) => (
      <li key={i}>
        <code>{i}</code>
      </li>
    ))}
  </ul>
);

/** Documentation for one registry entry, assembled from the generated inventory (CSS, source and API data), not hand-written claims. */
export function ComponentDocs({ exports: names }: { exports: string[] }) {
  const owners = publicComponents.filter((c) => c.exports.some((e) => names.includes(e)));
  if (owners.length === 0) return null;
  const primary = names.find((n) => owners.some((o) => o.exports.includes(n))) ?? names[0]!;
  const propsType = typeNames.has(`${primary}Props`) ? `${primary}Props` : null;
  const variants = names.flatMap((n) => variantsOf(n).map((v) => ({ ...v, owner: n })));
  const tokens = [...new Set(owners.flatMap((o) => o.tokens))];
  const motion = [...new Set(owners.flatMap((o) => o.motionTokens))];
  const aria = [...new Set(owners.flatMap((o) => o.aria))];
  const keyboard = owners.some((o) => o.keyboard);
  const story = owners.find((o) => o.storyId)?.storyId;
  const importCode = `import { ${names.join(', ')} } from '${pkg}';\nimport '${pkg}/styles.css';`;
  const tsCode = propsType
    ? `import { ${primary}, type ${propsType} } from '${pkg}';\n\n// Every prop is typed. Hover ${propsType} in your editor, or see the Component API page.\nexport function Wrapped(props: ${propsType}) {\n  return <${primary} {...props} />;\n}`
    : `import { ${primary} } from '${pkg}';\n\n// ${primary} has no exported props type; its signature is shown on the Component API page.\ntype ${primary}Args = Parameters<typeof ${primary}>[0];`;
  return (
    <details className="component-docs">
      <summary>Documentation: import, TypeScript, variants, tokens, accessibility</summary>
      <div className="component-docs-body">
        <h3>Import</h3>
        <CodeBlock code={importCode} label="import" />
        <h3>TypeScript usage</h3>
        <CodeBlock code={tsCode} label="TypeScript example" />
        <h3>Supported variants and options</h3>
        {variants.length ? (
          <dl className="doc-list">
            {variants.map((v) => (
              <div key={`${v.owner}-${v.prop}`}>
                <dt>
                  <code>{v.owner === primary ? v.prop : `${v.owner}.${v.prop}`}</code>
                </dt>
                <dd>{chips(v.values)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>
            No enumerated variants. See <a href="#/api">Component API</a> for the full props.
          </p>
        )}
        <h3>Design tokens</h3>
        {tokens.length ? chips(tokens) : <p>None read directly from CSS.</p>}
        <h3>Motion</h3>
        {motion.length ? (
          <>
            {chips(motion)}
            <p>Each token has a reduced-motion value, so the component stays fully usable with motion off.</p>
          </>
        ) : (
          <p>No motion. Nothing depends on animation.</p>
        )}
        <h3>Accessibility</h3>
        <p>
          {aria.length ? (
            <>
              ARIA set in source:{' '}
              {aria.map((a) => (
                <code key={a}>{a} </code>
              ))}
              .
            </>
          ) : (
            'Relies on native element semantics.'
          )}{' '}
          {keyboard ? 'Handles keyboard events itself.' : 'Keyboard behaviour comes from native elements.'} See <a href="#/accessibility">Accessibility</a>.
        </p>
        <h3>Storybook</h3>
        {story ? (
          <p>
            Run <code>npm run storybook</code>, then open <code>/?path=/docs/{story}--docs</code>. A hosted Storybook is not published.
          </p>
        ) : (
          <p>
            Covered in shared stories (Motion Design and Foundations). Run <code>npm run storybook</code>.
          </p>
        )}
      </div>
    </details>
  );
}
