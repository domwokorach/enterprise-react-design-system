import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './index.js';
const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  args: {
    children: 'Actions',
    items: [
      { id: 'edit', label: 'Edit', icon: 'edit' },
      { id: 'dup', label: 'Duplicate', icon: 'copy' },
      { id: 'arch', label: 'Archive', disabled: true },
      { id: 'del', label: 'Delete', icon: 'trash', tone: 'danger', separatorBefore: true },
    ],
  },
  decorators: [
    (S) => (
      <div style={{ minHeight: 240 }}>
        <S />
      </div>
    ),
  ],
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Primary: Story = { args: { variant: 'primary' } };
export const IconOnly: Story = { args: { children: undefined, triggerIcon: 'more', triggerLabel: 'More actions', variant: 'ghost' } };
export const Open: Story = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.click();
  },
};
