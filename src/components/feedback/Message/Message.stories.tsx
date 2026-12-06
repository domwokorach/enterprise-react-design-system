import type { Meta, StoryObj } from '@storybook/react';
import { Message } from './index.js';
const meta = {
  title: 'Components/Message',
  component: Message,
  tags: ['autodocs'],
  args: { heading: 'Message Header', children: 'Oh snap! Change a few things up and try submitting again.' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'positive', 'negative', 'warning'] } },
} satisfies Meta<typeof Message>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Neutral: Story = {};
export const Info: Story = { args: { tone: 'info', heading: 'Info theme' } };
export const Positive: Story = { args: { tone: 'positive', heading: 'Positive theme' } };
export const Negative: Story = { args: { tone: 'negative', heading: 'Negative theme' } };
export const Warning: Story = { args: { tone: 'warning', heading: 'Warning theme' } };
export const Announced: Story = { args: { tone: 'negative', announce: true } };
