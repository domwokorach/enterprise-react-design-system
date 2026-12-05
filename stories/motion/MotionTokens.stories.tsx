import type { Meta, StoryObj } from '@storybook/react';
import { motionTokenRows, motionPatterns, discouragedPatterns } from './motion-data.generated';

const meta: Meta = {
  title: 'Motion Design/Tokens and patterns',
  parameters: { layout: 'padded', docs: { description: { component: 'Generated from tokens/design.tokens.json and tokens/motion-patterns.json. Edit those files and run `npm run tokens`.' } } },
};
export default meta;

const cell: React.CSSProperties = { padding: '6px 10px', borderBottom: '1px solid var(--eds-color-semantic-divider)', textAlign: 'start', verticalAlign: 'top' };
const table: React.CSSProperties = { width: '100%', borderCollapse: 'collapse', fontSize: 14 };

export const Tokens: StoryObj = {
  render: () => (
    <table style={table}>
      <caption style={{ textAlign: 'start', fontWeight: 600, padding: 8 }}>{motionTokenRows.length} motion tokens</caption>
      <thead>
        <tr>
          {['Token', 'Standard', 'Reduced', 'CSS variable'].map((h) => (
            <th key={h} scope="col" style={cell}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {motionTokenRows.map((r) => (
          <tr key={r.path}>
            <th scope="row" style={cell}>
              <code>{r.path}</code>
            </th>
            <td style={cell}>
              <code>{r.standard}</code>
            </td>
            <td style={cell}>{r.standard === r.reduced ? 'same' : <code>{r.reduced}</code>}</td>
            <td style={cell}>
              <code>{r.cssVar}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Patterns: StoryObj = {
  name: 'Recommended patterns',
  render: () => (
    <table style={table}>
      <thead>
        <tr>
          {['Pattern', 'Tier', 'Components', 'Communicates', 'Tokens', 'Reduced motion', 'Figma prototype'].map((h) => (
            <th key={h} scope="col" style={cell}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {motionPatterns.map((p) => (
          <tr key={p.id}>
            <th scope="row" style={cell}>
              {p.name}
            </th>
            <td style={cell}>{p.tier}</td>
            <td style={cell}>{p.components.join(', ')}</td>
            <td style={cell}>{p.communicates}</td>
            <td style={cell}>
              {Object.entries(p.tokens).map(([k, v]) => (
                <div key={k}>
                  <small>{k}:</small> <code>{v}</code>
                </div>
              ))}
            </td>
            <td style={cell}>{p.reduced}</td>
            <td style={cell}>
              {p.figma.transition}: {p.figma.notes}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Discouraged: StoryObj = {
  render: () => (
    <ul style={{ display: 'grid', gap: 8, paddingInlineStart: 20 }}>
      {discouragedPatterns.map((d) => (
        <li key={d.pattern}>
          <strong>{d.pattern}.</strong> {d.why} <em>Instead:</em> {d.instead}
        </li>
      ))}
    </ul>
  ),
};
