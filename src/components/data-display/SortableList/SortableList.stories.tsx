import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SortableList, type SortableItem, type SortableListProps } from './index.js';

const meta = {
  title: 'Components/SortableList',
  component: SortableList,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Reorder by pointer drag or keyboard. Every move is announced to assistive technology.' } } },
} satisfies Meta<typeof SortableList>;
export default meta;
type Story = StoryObj<typeof meta>;

const initial: SortableItem[] = ['Design review', 'Accessibility audit', 'Token migration', 'Release notes'].map((t) => ({ id: t, text: t, label: t }));

function Demo(args: SortableListProps) {
  const [items, setItems] = useState(args.items);
  return <SortableList {...args} items={items} onReorder={setItems} />;
}

export const Default: Story = {
  args: { label: 'Release checklist order', items: initial, onReorder: () => {} },
  render: (args) => <Demo {...args} />,
};
