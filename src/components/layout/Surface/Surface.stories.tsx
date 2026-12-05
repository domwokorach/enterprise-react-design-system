import type { Meta, StoryObj } from '@storybook/react';
import { Surface } from './index.js';
const meta = { title: 'Components/Surface', component: Surface, tags: ['autodocs'], args: { children: 'Surface content' } } satisfies Meta<typeof Surface>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Subtle: Story = { args: { subtle: true } };
export const Raised: Story = { args: { elevation: 'raised' } };
export const Overlay: Story = { args: { elevation: 'overlay', padding: 'lg' } };
