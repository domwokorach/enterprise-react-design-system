import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './index.js';
const options = [
  { value: 'uk', label: 'United Kingdom' },
  { value: 'us', label: 'United States' },
  { value: 'br', label: 'Brazil', disabled: true },
];
const meta = { title: 'Components/Select', component: Select, tags: ['autodocs'], args: { label: 'Country', options, placeholder: 'Choose a country' } } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithHelper: Story = { args: { helperText: 'Where you live.' } };
export const Error: Story = { args: { required: true, error: 'Select a country.' } };
export const Disabled: Story = { args: { disabled: true } };
