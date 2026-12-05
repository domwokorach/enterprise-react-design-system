import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { SortableList, type SortableItem } from './SortableList.js';

const items: SortableItem[] = [
  { id: 'a', label: 'Alpha', text: 'Alpha' },
  { id: 'b', label: 'Beta', text: 'Beta' },
  { id: 'c', label: 'Gamma', text: 'Gamma' },
];

describe('SortableList', () => {
  // Warm the lazily loaded drag implementation so the list does not swap implementations mid-test.
  beforeAll(() => import('./SortableDrag.js'));

  it('renders a labelled ordered list with move buttons disabled at the ends', async () => {
    render(<SortableList items={items} onReorder={() => {}} label="Priorities" />);
    expect(await screen.findByRole('list', { name: 'Priorities' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Move Alpha up' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move Gamma down' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move Beta up' })).toBeEnabled();
  });

  it('reorders with the buttons and announces the move', async () => {
    const user = userEvent.setup();
    const onReorder = vi.fn();
    render(<SortableList items={items} onReorder={onReorder} label="Priorities" />);
    await user.click(await screen.findByRole('button', { name: 'Move Alpha down' }));
    expect(onReorder).toHaveBeenCalledWith([items[1], items[0], items[2]]);
    expect(screen.getByRole('status')).toHaveTextContent('Alpha moved to position 2 of 3');
    await user.click(screen.getByRole('button', { name: 'Move Gamma up' }));
    expect(onReorder).toHaveBeenLastCalledWith([items[0], items[2], items[1]]);
  });
});
