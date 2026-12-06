import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './index.js';
import { Button } from '@/index';
const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Heads up', children: 'Something needs your attention.' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'positive', 'negative', 'warning'] } },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Info: Story = { args: { tone: 'info' } };
export const Positive: Story = { args: { tone: 'positive', title: 'Saved' } };
export const Warning: Story = { args: { tone: 'warning' } };
export const Negative: Story = { args: { tone: 'negative', title: 'Payment failed' } };
export const Dismissible: Story = { args: { onDismiss: () => undefined } };
export const WithActions: Story = { args: { actions: <Button size="sm">View details</Button> } };
