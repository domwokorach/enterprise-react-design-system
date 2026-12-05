import { useId, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { useControllableState } from '@/hooks/useControllableState';
import { Icon, type IconName } from '@/icons/Icon';

export interface SidebarItem {
  id: string;
  label: string;
  icon: IconName;
  href?: string;
  /** Marks the current page (`aria-current="page"`). */
  current?: boolean;
  onSelect?: () => void;
  /** Small count or status shown after the label when expanded. */
  badge?: ReactNode;
}

export interface SidebarProps {
  /** Accessible name of the navigation landmark. */
  label: string;
  items: SidebarItem[];
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/**
 * Collapsible navigation. Collapsing animates the width with a CSS transition (an intentional layout exception, since the
 * page must reflow) and cross-fades labels. Labels stay in the accessibility tree when collapsed.
 */
export function Sidebar({ label, items, collapsed, defaultCollapsed = false, onCollapsedChange, header, footer, className }: SidebarProps) {
  const [isCollapsed, setCollapsed] = useControllableState(collapsed, defaultCollapsed, onCollapsedChange);
  const listId = useId();
  return (
    <aside className={cx('eds-sidebar', isCollapsed && 'eds-sidebar--collapsed', className)} data-collapsed={isCollapsed || undefined}>
      <div className="eds-sidebar-top">
        {header && <div className="eds-sidebar-header">{header}</div>}
        <button
          type="button"
          className="eds-sidebar-toggle"
          aria-expanded={!isCollapsed}
          aria-controls={listId}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed(!isCollapsed)}
        >
          <Icon name={isCollapsed ? 'chevron-right' : 'chevron-left'} size={18} />
        </button>
      </div>
      <nav aria-label={label}>
        <ul id={listId} className="eds-sidebar-list">
          {items.map((item) => {
            const content = (
              <>
                <Icon name={item.icon} size={20} />
                <span className="eds-sidebar-label">{item.label}</span>
                {item.badge && <span className="eds-sidebar-badge">{item.badge}</span>}
              </>
            );
            return (
              <li key={item.id}>
                {item.href ? (
                  <a href={item.href} className="eds-sidebar-link" aria-current={item.current ? 'page' : undefined} title={isCollapsed ? item.label : undefined} onClick={item.onSelect}>
                    {content}
                  </a>
                ) : (
                  <button type="button" className="eds-sidebar-link" aria-current={item.current ? 'page' : undefined} title={isCollapsed ? item.label : undefined} onClick={item.onSelect}>
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      {footer && <div className="eds-sidebar-footer">{footer}</div>}
    </aside>
  );
}
