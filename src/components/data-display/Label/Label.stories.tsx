import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './index.js';
const meta = { title: 'Components/Label', component: Label, tags: ['autodocs'], args: { children: 'Label', count: 616 } } satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;
export const BlueSolid: Story = {};
export const GreenSoft: Story = { args: { tone: 'green', appearance: 'soft' } };
export const PurpleHollowDot: Story = { args: { tone: 'purple', dot: 'hollow' } };
