import type { Meta, StoryObj } from '@storybook/react';
import { BarChart, LineChart } from './index.js';

const meta = {
  title: 'Components/Chart',
  component: BarChart,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Token-coloured charts with a data-table alternative behind a "View as table" toggle.' } } },
} satisfies Meta<typeof BarChart>;
export default meta;
type Story = StoryObj<typeof meta>;

const data = [
  { label: 'Jan', value: 12 },
  { label: 'Feb', value: 19 },
  { label: 'Mar', value: 8 },
  { label: 'Apr', value: 24 },
];

export const Bar: Story = { args: { title: 'Signups per month', description: 'New accounts, January to April.', data } };
export const Line: Story = {
  args: { title: 'Traffic by channel', data },
  render: () => (
    <LineChart
      title="Traffic by channel"
      labels={['Mon', 'Tue', 'Wed', 'Thu']}
      series={[
        { name: 'Web', data: [12, 18, 14, 22] },
        { name: 'App', data: [8, 11, 15, 13] },
      ]}
    />
  ),
};
