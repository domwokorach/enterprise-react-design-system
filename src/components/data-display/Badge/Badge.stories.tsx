import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './index.js';
const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Active' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'positive', 'negative', 'warning', 'purple'] }, variant: { control: 'inline-radio', options: ['soft', 'solid', 'outline'] } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Soft: Story = { args: { tone: 'positive' } };
export const Solid: Story = { args: { tone: 'info', variant: 'solid' } };
export const Outline: Story = { args: { tone: 'negative', variant: 'outline' } };
export const All: Story = {
  render: () => (
    <div className="sb-grid">
      {(['soft', 'solid', 'outline'] as const).map((v) => (
        <div key={v} className="sb-row">
          {(['neutral', 'info', 'positive', 'negative', 'warning', 'purple'] as const).map((t) => (
            <Badge key={t} tone={t} variant={v}>
              {t}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
