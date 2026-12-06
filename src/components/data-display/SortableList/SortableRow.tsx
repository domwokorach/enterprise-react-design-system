import type { ReactNode } from 'react';
import { Icon } from '@/icons/Icon';
import { IconButton } from '@/components/actions/Button';

export interface SortableItem {
  id: string;
  label: ReactNode;
  /** Plain-text name used in button labels and announcements. */
  text: string;
}

export interface SortableRowProps {
  item: SortableItem;
  index: number;
  count: number;
  onMove: (from: number, to: number) => void;
  /** Props for the drag handle (pointer drag); omitted in the static fallback. */
  handleProps?: Record<string, unknown>;
}

/** Row content shared by the static fallback and the drag implementation. */
export function SortableRow({ item, index, count, onMove, handleProps }: SortableRowProps) {
  return (
    <>
      <span className="eds-sortable-handle" aria-hidden="true" {...handleProps}>
        <Icon name="move" size={16} />
      </span>
      <span className="eds-sortable-label">{item.label}</span>
      <span className="eds-sortable-actions">
        <IconButton icon="arrow-up" size="sm" label={`Move ${item.text} up`} disabled={index === 0} onClick={() => onMove(index, index - 1)} />
        <IconButton icon="arrow-down" size="sm" label={`Move ${item.text} down`} disabled={index === count - 1} onClick={() => onMove(index, index + 1)} />
      </span>
    </>
  );
}
