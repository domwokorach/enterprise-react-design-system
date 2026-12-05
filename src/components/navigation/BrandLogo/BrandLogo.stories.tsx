import type { Meta, StoryObj } from '@storybook/react';
import { BrandLogo } from './BrandLogo';

const meta = {
  title: 'Navigation/BrandLogo',
  component: BrandLogo,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'The official logo as a homepage link. Use it everywhere the brand appears; do not render the artwork any other way.' } } },
  args: { onNavigate: (e) => e.preventDefault() },
  argTypes: {
    theme: { control: 'inline-radio', options: ['auto', 'light', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof BrandLogo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Collapsed: Story = { args: { collapsed: true } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };

const surface = (background: string): React.CSSProperties => ({ background, padding: 24, borderRadius: 8, display: 'inline-block' });

/** Pinned variants, on the surface each is made for. */
export const PinnedThemes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <div style={surface('#ffffff')}>
        <BrandLogo {...args} theme="light" />
      </div>
      <div style={surface('#0b1220')}>
        <BrandLogo {...args} theme="dark" />
      </div>
    </div>
  ),
};

/** Expanded and collapsed, as used at the top of a sidebar. */
export const InSidebar: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <div style={{ width: 240, padding: 16, border: '1px solid var(--eds-color-semantic-divider)', background: 'var(--eds-color-semantic-surface)' }}>
        <BrandLogo {...args} />
      </div>
      <div style={{ width: 72, padding: 16, border: '1px solid var(--eds-color-semantic-divider)', background: 'var(--eds-color-semantic-surface)' }}>
        <BrandLogo {...args} collapsed />
      </div>
    </div>
  ),
};
