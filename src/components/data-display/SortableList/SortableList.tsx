import { lazy, Suspense, useState } from 'react';
import { SortableRow, type SortableItem } from './SortableRow.js';

export type { SortableItem } from './SortableRow.js';

const SortableDrag = lazy(() => import('./SortableDrag.js'));

export interface SortableListProps {
  items: SortableItem[];
  onReorder: (items: SortableItem[]) => void;
  /** Accessible name of the list. */
  label: string;
}

/**
 * Reorderable list. Every row has Move up / Move down buttons (a keyboard and touch alternative to dragging, WCAG 2.5.7)
 * and each move is announced. Pointer dragging uses Motion's Reorder, loaded on demand; until it loads the static list works.
 */
export function SortableList({ items, onReorder, label }: SortableListProps) {
  const [message, setMessage] = useState('');
  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    if (!item) return;
    next.splice(to, 0, item);
    onReorder(next);
    setMessage(`${item.text} moved to position ${to + 1} of ${items.length}`);
  };
  const drag = (next: SortableItem[]) => {
    onReorder(next);
    setMessage('');
  };
  return (
    <>
      <Suspense
        fallback={
          <ol aria-label={label} className="eds-sortable">
            {items.map((item, i) => (
              <li key={item.id} className="eds-sortable-item">
                <SortableRow item={item} index={i} count={items.length} onMove={move} />
              </li>
            ))}
          </ol>
        }
      >
        <SortableDrag items={items} label={label} onDrag={drag} onMove={move} />
      </Suspense>
      <div role="status" className="eds-sr-only">
        {message}
      </div>
    </>
  );
}
