import type { Meta, StoryObj } from '@storybook/react';
import { ComboBox } from './index.js';

const options = [
  { id: 'uk', label: 'United Kingdom' },
  { id: 'us', label: 'United States' },
  { id: 'fr', label: 'France' },
  { id: 'de', label: 'Germany' },
  { id: 'es', label: 'Spain', disabled: true },
];
const meta = {
  title: 'Components/ComboBox',
  component: ComboBox,
  tags: ['autodocs'],
  args: { label: 'Country', options, placeholder: 'Search countries', helperText: 'Type to filter, Arrow keys to move, Enter to choose.' },
  decorators: [
    (S) => (
      <div style={{ minHeight: 280, maxWidth: 360 }}>
        <S />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible combobox built on React Aria Components (optional `./aria` entry point). Filtering, listbox semantics, virtual focus and popup positioning are provided by React Aria; visuals come from enterprise tokens.',
      },
    },
  },
} satisfies Meta<typeof ComboBox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithSelection: Story = { args: { defaultValue: 'fr' } };
export const Error: Story = { args: { error: 'Choose a country' } };
export const Disabled: Story = { args: { disabled: true } };
