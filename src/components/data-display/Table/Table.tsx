import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useControllableState } from '@/hooks/useControllableState';
import { Icon } from '@/icons/Icon';

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  /** Custom cell renderer. Defaults to `String(row[key])`. */
  cell?: (row: T) => ReactNode;
  /** Makes the header a sort button. */
  sortable?: boolean;
  /** Value used for sorting. Defaults to `row[key]`. */
  sortValue?: (row: T) => string | number;
  align?: 'start' | 'center' | 'end';
  /** Render the cell as a row header (`<th scope="row">`). Use for the column that identifies the row. */
  rowHeader?: boolean;
}

export interface SortState {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface TableProps<T> {
  /** Required accessible description of the table. */
  caption: string;
  /** Visually hide the caption (still announced). */
  captionHidden?: boolean;
  columns: TableColumn<T>[];
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  dense?: boolean;
  striped?: boolean;
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  emptyMessage?: ReactNode;
  className?: string;
}

const compare = (a: string | number, b: string | number) =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });

/** Data table with semantic markup, optional sorting (announced), and a keyboard-scrollable region when it overflows. */
export function Table<T>({ caption, captionHidden, columns, rows, getRowKey, dense, striped, sort, defaultSort = null, onSortChange, emptyMessage = 'No data to display.', className }: TableProps<T>) {
  const captionId = useId();
  const [state, setState] = useControllableState<SortState | null>(sort, defaultSort, onSortChange);
  const [status, setStatus] = useState('');
  const scroller = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const check = () => setScrolls(el.scrollWidth > el.clientWidth);
    check();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(check);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [rows, columns]);

  const sorted = (() => {
    if (!state) return rows;
    const col = columns.find((c) => c.key === state.key);
    if (!col) return rows;
    const value = col.sortValue ?? ((row: T) => (row as Record<string, string | number>)[col.key] as string | number);
    const dir = state.direction === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => dir * compare(value(a), value(b)));
  })();

  const toggle = (col: TableColumn<T>) => {
    const direction = state?.key === col.key && state.direction === 'ascending' ? 'descending' : 'ascending';
    setState({ key: col.key, direction });
    setStatus(`Sorted by ${typeof col.header === 'string' ? col.header : col.key}, ${direction}`);
  };

  return (
    <div className={cx('eds-table-wrap', className)}>
      <div ref={scroller} className="eds-table-scroll" {...(scrolls ? { role: 'region', tabIndex: 0, 'aria-labelledby': captionId } : {})}>
        <table className={cx('eds-table', dense && 'eds-table--dense', striped && 'eds-table--striped')}>
          <caption id={captionId} className={cx('eds-table-caption', captionHidden && 'eds-sr-only')}>
            {caption}
          </caption>
          <thead>
            <tr>
              {columns.map((col) => {
                const active = state?.key === col.key ? state.direction : undefined;
                return (
                  <th key={col.key} scope="col" aria-sort={col.sortable ? (active ?? 'none') : undefined} className={cx(col.align && `eds-align-${col.align}`)}>
                    {col.sortable ? (
                      <button type="button" className="eds-table-sort" onClick={() => toggle(col)}>
                        {col.header}
                        <Icon name={active === 'descending' ? 'arrow-down' : 'arrow-up'} size={14} className={cx('eds-table-sort-icon', !active && 'eds-table-sort-icon--idle')} />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="eds-table-empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sorted.map((row, i) => (
                <tr key={getRowKey(row, i)}>
                  {columns.map((col) => {
                    const content = col.cell ? col.cell(row) : String((row as Record<string, unknown>)[col.key] ?? '');
                    const cls = col.align ? `eds-align-${col.align}` : undefined;
                    return col.rowHeader ? (
                      <th key={col.key} scope="row" className={cls}>
                        {content}
                      </th>
                    ) : (
                      <td key={col.key} className={cls}>
                        {content}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="eds-sr-only" role="status" aria-live="polite">
        {status}
      </div>
    </div>
  );
}
