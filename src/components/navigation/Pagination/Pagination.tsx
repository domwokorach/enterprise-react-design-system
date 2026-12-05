import type { HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { Icon } from '@/icons/Icon';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page, 1-based. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown either side of the current page. */
  siblingCount?: number;
  /** Accessible name of the navigation landmark. Make it unique when several are on a page. */
  label?: string;
}

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/** Returns page numbers with `'gap'` markers where ranges are collapsed. */
export function pageItems(page: number, pageCount: number, siblingCount = 1): (number | 'gap')[] {
  const total = siblingCount * 2 + 5;
  if (pageCount <= total) return range(1, pageCount);
  const left = Math.max(page - siblingCount, 2);
  const right = Math.min(page + siblingCount, pageCount - 1);
  const items: (number | 'gap')[] = [1];
  if (left > 2) items.push(left === 3 ? 2 : 'gap');
  items.push(...range(left, right));
  if (right < pageCount - 1) items.push(right === pageCount - 2 ? pageCount - 1 : 'gap');
  items.push(pageCount);
  return items;
}

export function Pagination({ page, pageCount, onPageChange, siblingCount = 1, label = 'Pagination', className, ...rest }: PaginationProps) {
  const go = (p: number) => onPageChange(Math.min(Math.max(p, 1), pageCount));
  return (
    <nav {...rest} aria-label={label} className={cx('eds-pagination', className)}>
      <ul>
        <li>
          <button type="button" className="eds-page" aria-label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)}>
            <Icon name="chevron-left" />
          </button>
        </li>
        {pageItems(page, pageCount, siblingCount).map((item, i) => (
          <li key={item === 'gap' ? `gap-${i}` : item}>
            {item === 'gap' ? (
              <span className="eds-page-gap" aria-hidden="true">
                …
              </span>
            ) : (
              <button type="button" className="eds-page" aria-label={`Page ${item}`} aria-current={item === page ? 'page' : undefined} onClick={() => go(item)}>
                {item}
              </button>
            )}
          </li>
        ))}
        <li>
          <button type="button" className="eds-page" aria-label="Next page" disabled={page >= pageCount} onClick={() => go(page + 1)}>
            <Icon name="chevron-right" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
