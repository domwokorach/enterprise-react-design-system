import { useDragControls } from 'motion/react';
import { Reorder } from 'motion/react-m';
import { motionTokens } from '@/motion/tokens';
import { SortableRow, type SortableItem } from './SortableRow.js';

export interface SortableDragProps {
  items: SortableItem[];
  label: string;
  onDrag: (next: SortableItem[]) => void;
  onMove: (from: number, to: number) => void;
}

function DragItem({ item, index, count, onMove }: { item: SortableItem; index: number; count: number; onMove: SortableDragProps['onMove'] }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      className="eds-sortable-item"
      whileDrag={{ scale: motionTokens.scale.hover, boxShadow: 'var(--eds-shadow-md)', zIndex: 1 }}
      transition={{ type: 'spring', ...motionTokens.spring.default }}
    >
      <SortableRow
        item={item}
        index={index}
        count={count}
        onMove={onMove}
        handleProps={{ onPointerDown: (e: React.PointerEvent) => controls.start(e), style: { touchAction: 'none', cursor: 'grab' } }}
      />
    </Reorder.Item>
  );
}

/** Loaded lazily: pointer dragging with Motion's Reorder. Keyboard and screen-reader users use the buttons in each row. */
export default function SortableDrag({ items, label, onDrag, onMove }: SortableDragProps) {
  return (
    <Reorder.Group as="ol" axis="y" values={items} onReorder={onDrag} aria-label={label} className="eds-sortable">
      {items.map((item, i) => (
        <DragItem key={item.id} item={item} index={i} count={items.length} onMove={onMove} />
      ))}
    </Reorder.Group>
  );
}
