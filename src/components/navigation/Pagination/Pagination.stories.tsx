import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './index.js';
const meta = { title: 'Components/Pagination', component: Pagination, tags: ['autodocs'], args: { page: 1, pageCount: 10, onPageChange: () => undefined } } satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;
const Interactive_ = (args: React.ComponentProps<typeof Pagination>) => {
  const [page, setPage] = useState(5);
  return <Pagination {...args} pageCount={20} page={page} onPageChange={setPage} />;
};
export const Interactive: Story = { render: (args) => <Interactive_ {...args} /> };
export const FewPages: Story = { args: { pageCount: 4, page: 2 } };
