import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './index.js';
const meta = { title: 'Components/Avatar', component: Avatar, tags: ['autodocs'], args: { name: 'Jamie Morgan' } } satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Initials: Story = { args: { tone: 'blue' } };
export const Icon: Story = { args: { name: 'Account', icon: 'user', tone: 'pale' } };
export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <Avatar name="Small One" size="sm" />
      <Avatar name="Medium One" />
      <Avatar name="Large One" size="lg" />
    </div>
  ),
};
export const ImageFallback: Story = { args: { src: '/missing.png', tone: 'pale' } };
