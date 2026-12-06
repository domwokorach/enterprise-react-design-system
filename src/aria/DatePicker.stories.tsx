import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, DatePicker } from './index.js';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { label: 'Start date', helperText: 'Type a date or open the calendar.' },
  decorators: [
    (S) => (
      <div style={{ minHeight: 380, maxWidth: 320 }}>
        <S />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Segmented date field plus calendar popover (React Aria Components, optional `./aria` entry point). Values are ISO `YYYY-MM-DD` strings. Arrow keys, Page Up/Down and Home/End move through the calendar.',
      },
    },
  },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: '2026-03-14' } };
export const Range: Story = { args: { defaultValue: '2026-03-14', min: '2026-03-10', max: '2026-03-20' } };
export const Error: Story = { args: { error: 'Enter a date in the future' } };
export const InlineCalendar: Story = { render: () => <Calendar label="Booking date" defaultValue="2026-03-14" />, parameters: { docs: { disable: true } } };
