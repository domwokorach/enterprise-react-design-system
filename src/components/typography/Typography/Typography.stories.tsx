import type { Meta, StoryObj } from '@storybook/react';
import { Typography, type TypographyVariant } from './index.js';
const meta = {
  title: 'Components/Typography',
  component: Typography,
  tags: ['autodocs'],
  args: { children: 'The quick brown fox' },
  argTypes: { variant: { control: 'select', options: ['display', 'heading-4xl', 'heading-3xl', 'heading-2xl', 'heading-xl', 'body-lg', 'body-md', 'body-sm', 'caption'] } },
} satisfies Meta<typeof Typography>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Scale: Story = {
  render: () => (
    <div>
      {(['display', 'heading-4xl', 'heading-3xl', 'heading-2xl', 'heading-xl', 'body-lg', 'body-md', 'body-sm', 'caption'] as TypographyVariant[]).map((v) => (
        <Typography key={v} as="div" variant={v}>
          {v}
        </Typography>
      ))}
    </div>
  ),
};
export const Tones: Story = {
  render: () => (
    <div>
      {(['default', 'muted', 'info', 'positive', 'negative', 'warning'] as const).map((t) => (
        <Typography key={t} tone={t}>
          {t} tone
        </Typography>
      ))}
    </div>
  ),
};
