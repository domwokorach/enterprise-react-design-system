import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from './index.js';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Form field', placeholder: 'Placeholder text' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: {
    docs: { description: { component: 'Label, helper and error text are linked with `aria-describedby`; errors set `aria-invalid` and are announced politely. Always provide a visible label.' } },
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithHelper: Story = { args: { helperText: 'Form field helper text' } };
export const Required: Story = { args: { required: true } };
export const Error: Story = { args: { label: 'Required form field', required: true, error: 'Form field helper text' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focus: true } } };
