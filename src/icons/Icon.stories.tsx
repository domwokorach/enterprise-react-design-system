import type { Meta, StoryObj } from '@storybook/react';
import { Icon, iconCatalog, iconCategories, iconNames, type IconCategory } from './index.js';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'info', size: 24 },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 16, 20, 24, 32] },
    tone: { control: 'select', options: ['inherit', 'text', 'muted', 'subtle', 'action', 'info', 'positive', 'negative', 'warning'] },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Labelled: Story = { args: { label: 'Information' } };
export const Tones: Story = {
  render: () => (
    <div className="sb-row">
      {(['text', 'muted', 'action', 'info', 'positive', 'negative', 'warning'] as const).map((tone) => (
        <Icon key={tone} name="circle-check" size="lg" tone={tone} label={tone} />
      ))}
    </div>
  ),
};
export const ByCategory: Story = {
  render: () => (
    <div className="sb-grid">
      {(Object.keys(iconCategories) as IconCategory[]).map((c) => (
        <section key={c} aria-label={iconCategories[c]}>
          <h3>{iconCategories[c]}</h3>
          <div className="sb-row">
            {iconCatalog
              .filter((i) => i.category === c)
              .map((i) => (
                <span key={i.name} title={i.name}>
                  <Icon name={i.name as (typeof iconNames)[number]} size={24} label={i.name} />
                </span>
              ))}
          </div>
        </section>
      ))}
    </div>
  ),
};
