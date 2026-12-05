import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './index.js';
import { Button } from '@/index';
const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { content: 'Copies the link', children: <Button>Copy link</Button> },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] } },
  decorators: [
    (S) => (
      <div style={{ padding: 60 }}>
        <S />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Bottom: Story = { args: { placement: 'bottom' } };
export const Focused: Story = {
  parameters: { pseudo: { focusVisible: true } },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};
