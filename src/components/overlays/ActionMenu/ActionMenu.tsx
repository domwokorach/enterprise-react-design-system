import { useId, type HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import { Icon, type IconName } from '@/icons/Icon';

export interface ActionItem {
  label: string;
  icon?: IconName;
  disabled?: boolean;
  /** Marks the item as the current choice (`aria-pressed`). */
  selected?: boolean;
  onSelect: () => void;
  separatorBefore?: boolean;
}

export interface ActionMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  heading: string;
  items: ActionItem[];
}

/**
 * A visible, always-open list of actions (the reference "Menus" panel).
 * It is a labelled group of ordinary buttons, so Tab/Shift+Tab are native. For a popup, use Dropdown.
 */
export function ActionMenu({ heading, items, className, ...rest }: ActionMenuProps) {
  const id = useId();
  return (
    <div {...rest} className={cx('eds-menu', className)} role="group" aria-labelledby={id}>
      <div id={id} className="eds-menu-heading">
        {heading}
      </div>
      {items.map((item) => (
        <div key={item.label} className={item.separatorBefore ? 'eds-menu-separator' : undefined}>
          <button type="button" disabled={item.disabled} aria-pressed={item.selected} className="eds-menu-item" onClick={item.onSelect}>
            {item.icon && <Icon name={item.icon} />}
            <span>{item.label}</span>
          </button>
        </div>
      ))}
    </div>
  );
}
