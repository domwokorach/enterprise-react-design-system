import type { Meta, StoryObj } from '@storybook/react';
import { tokenList } from '@/tokens';

const meta = { title: 'Foundations/Tokens', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const swatches = (prefix: string) => (
  <div className="sb-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))' }}>
    {tokenList
      .filter((t) => t.path.startsWith(prefix))
      .map((t) => (
        <div key={t.path} style={{ fontSize: 12 }}>
          <div style={{ height: 44, background: `var(${t.cssVar})`, border: '1px solid var(--eds-color-semantic-outline)', borderRadius: 4 }} />
          <strong>{t.path.split('.').at(-1)}</strong>
          <div style={{ color: 'var(--eds-color-semantic-muted)' }}>{t.light}</div>
        </div>
      ))}
  </div>
);

export const Palettes: Story = {
  render: () => (
    <>
      {['neutral', 'blue', 'green', 'red', 'yellow', 'purple'].map((p) => (
        <section key={p}>
          <h3>{p}</h3>
          {swatches(`color.${p}.`)}
        </section>
      ))}
    </>
  ),
};
export const SemanticColors: Story = { render: () => swatches('color.semantic.') };
export const Spacing: Story = {
  render: () => (
    <div>
      {tokenList
        .filter((t) => t.path.startsWith('space.'))
        .map((t) => (
          <div key={t.path} className="sb-row" style={{ marginBottom: 6 }}>
            <code style={{ width: 90 }}>{t.path}</code>
            <div style={{ width: `var(${t.cssVar})`, height: 16, background: 'var(--eds-color-semantic-action)' }} />
            <span>{t.light}</span>
          </div>
        ))}
    </div>
  ),
};
export const Radius: Story = {
  render: () => (
    <div className="sb-row">
      {tokenList
        .filter((t) => t.path.startsWith('radius.'))
        .map((t) => (
          <div
            key={t.path}
            style={{ width: 80, height: 80, border: '2px solid var(--eds-color-semantic-action)', borderRadius: `var(${t.cssVar})`, display: 'grid', placeItems: 'center', fontSize: 12 }}
          >
            {t.path.slice(7)}
          </div>
        ))}
    </div>
  ),
};
export const Shadows: Story = {
  render: () => (
    <div className="sb-row" style={{ padding: 24 }}>
      {tokenList
        .filter((t) => t.path.startsWith('shadow.'))
        .map((t) => (
          <div
            key={t.path}
            style={{ width: 110, height: 70, background: 'var(--eds-color-semantic-surface-raised)', boxShadow: `var(${t.cssVar})`, display: 'grid', placeItems: 'center', fontSize: 12 }}
          >
            {t.path}
          </div>
        ))}
    </div>
  ),
};
export const Breakpoints: Story = {
  render: () => (
    <ul>
      {tokenList
        .filter((t) => t.path.startsWith('breakpoint.'))
        .map((t) => (
          <li key={t.path}>
            <code>{t.path}</code> {t.light}
          </li>
        ))}
    </ul>
  ),
};
