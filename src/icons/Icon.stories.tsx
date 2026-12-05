import type { Meta, StoryObj } from '@storybook/react';
import { Icon, iconNames } from './index.js';
const meta = { title: 'Components/Icon', component: Icon, tags: ['autodocs'], args: { name: 'info', size: 24 }, argTypes: { name: { control: 'select', options: iconNames } } } satisfies Meta<
  typeof Icon
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Labelled: Story = { args: { label: 'Information' } };
export const AllIcons: Story = {
  render: () => (
    <div className="sb-row">
      {iconNames.map((n) => (
        <span key={n} title={n}>
          <Icon name={n} size={24} label={n} />
        </span>
      ))}
    </div>
  ),
};
