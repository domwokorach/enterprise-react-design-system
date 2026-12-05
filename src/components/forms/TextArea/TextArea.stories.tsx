import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from './index.js';
const meta = { title: 'Components/TextArea', component: TextArea, tags: ['autodocs'], args: { label: 'Comments', placeholder: 'Share your feedback' } } satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithHelper: Story = { args: { helperText: 'Plain text only.' } };
export const Error: Story = { args: { required: true, error: 'A description is required.' } };
export const Disabled: Story = { args: { disabled: true } };
