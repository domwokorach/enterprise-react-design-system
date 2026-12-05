import type { Meta, StoryObj } from '@storybook/react';
import { ActionMenu } from './index.js';
const noop = () => undefined;
const meta = {
  title: 'Components/ActionMenu',
  component: ActionMenu,
  tags: ['autodocs'],
  args: {
    heading: 'Menu Heading',
    items: [
      { label: 'Logout', icon: 'logout', onSelect: noop },
      { label: 'Support', icon: 'settings', onSelect: noop },
      { label: 'Edit', icon: 'edit', disabled: true, separatorBefore: true, onSelect: noop },
      { label: 'Move', icon: 'move', onSelect: noop },
      { label: 'Sign', icon: 'edit', selected: true, onSelect: noop },
      { label: 'Delete', icon: 'trash', onSelect: noop },
    ],
  },
} satisfies Meta<typeof ActionMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
