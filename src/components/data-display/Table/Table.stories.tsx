import type { Meta, StoryObj } from '@storybook/react';
import { Table, type TableColumn } from './index.js';
import { Badge } from '@/index';
interface Row {
  id: string;
  name: string;
  role: string;
  seats: number;
  status: string;
}
const rows: Row[] = [
  { id: '1', name: 'Amara Okafor', role: 'Design lead', seats: 12, status: 'Active' },
  { id: '2', name: 'Bruno Silva', role: 'Engineer', seats: 4, status: 'Pending' },
  { id: '3', name: 'Chloe Martin', role: 'Product manager', seats: 9, status: 'Active' },
];
const columns: TableColumn<Row>[] = [
  { key: 'name', header: 'Name', sortable: true, rowHeader: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'status', header: 'Status', cell: (r) => <Badge tone={r.status === 'Active' ? 'positive' : 'warning'}>{r.status}</Badge> },
  { key: 'seats', header: 'Seats', align: 'end', sortable: true },
];
const meta = { title: 'Components/Table', component: Table<Row>, tags: ['autodocs'], args: { caption: 'Team members', columns, rows, getRowKey: (r: Row) => r.id } } satisfies Meta<typeof Table<Row>>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dense: Story = { args: { dense: true, striped: true } };
export const Sorted: Story = { args: { defaultSort: { key: 'seats', direction: 'descending' } } };
export const Empty: Story = { args: { rows: [] } };
