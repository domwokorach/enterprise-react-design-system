import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './index.js';
import { iconNames } from '@/index';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Action' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'subtle', 'danger', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: [undefined, ...iconNames] },
    iconEnd: { control: 'select', options: [undefined, ...iconNames] },
  },
  parameters: {
    docs: { description: { component: 'Triggers an action. Use one `primary` button per view; use `danger` only for destructive actions. Native `<button>`: Enter and Space activate.' } },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Secondary: Story = {};
export const Primary: Story = { args: { variant: 'primary' } };
export const Subtle: Story = { args: { variant: 'subtle' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Delete' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const WithIcon: Story = { args: { variant: 'primary', icon: 'plus', children: 'Add item' } };
export const Loading: Story = { args: { variant: 'primary', loading: true, children: 'Saving' } };
export const Disabled: Story = { args: { variant: 'primary', disabled: true } };
export const Hover: Story = { args: { variant: 'primary' }, parameters: { pseudo: { hover: true } } };
export const Focus: Story = { args: { variant: 'primary' }, parameters: { pseudo: { focusVisible: true } } };
export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
