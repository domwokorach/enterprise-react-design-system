import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './index.js';
const meta = { title: 'Components/Skeleton', component: Skeleton, tags: ['autodocs'] } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Text: Story = { args: { lines: 3 } };
export const Circle: Story = { args: { variant: 'circle' } };
export const Rect: Story = { args: { variant: 'rect', height: 120 } };
