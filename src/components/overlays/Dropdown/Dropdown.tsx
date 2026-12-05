import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { cx } from '@/utils/cx';
import { rovingKey } from '@/utils/keyboard';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { Button, type ButtonSize, type ButtonVariant } from '@/components/actions/Button';
import { Icon, type IconName } from '@/icons/Icon';

export interface DropdownItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Stays focusable (so it can be discovered) but does nothing. */
  disabled?: boolean;
  tone?: 'default' | 'danger';
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface DropdownProps {
  /** Trigger content. For an icon-only trigger pass `triggerLabel` too. */
  children?: ReactNode;
  items: DropdownItem[];
  /** Accessible name for the menu. Defaults to the trigger. */
  menuLabel?: string;
  /** Accessible name for the trigger, required when `children` is empty. */
  triggerLabel?: string;
  triggerIcon?: IconName;
  variant?: ButtonVariant;
  size?: ButtonSize;
  align?: 'start' | 'end';
  disabled?: boolean;
  className?: string;
}

/**
 * Menu button (WAI-ARIA APG pattern). Enter/Space/ArrowDown open to the first item, ArrowUp to the last.
 * Arrow keys, Home/End and type-ahead move; Escape closes and restores focus; Tab closes.
 * The menu is positioned with CSS (no portal): keep it out of `overflow: hidden` ancestors.
 * The menu fades and moves in with Motion (opacity and transform only) and fades out on close; focus returns to the trigger immediately.
 */
export function Dropdown({ children, items, menuLabel, triggerLabel, triggerIcon, variant = 'secondary', size = 'md', align = 'start', disabled, className }: DropdownProps) {
  const menuId = useId();
  const triggerId = useId();
  const [open, setOpen] = useState(false);
  const [focusAt, setFocusAt] = useState<number | 'last'>(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { presets, tokens } = useMotion();
  const typed = useRef({ text: '', timer: undefined as ReturnType<typeof setTimeout> | undefined });

  const menuItems = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    if (!open) return;
    const els = menuItems();
    els[focusAt === 'last' ? els.length - 1 : focusAt]?.focus();
  }, [open, focusAt]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const close = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };
  const openAt = (at: number | 'last') => {
    setFocusAt(at);
    setOpen(true);
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openAt(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      openAt('last');
    }
  };

  const onMenuKeyDown = (e: KeyboardEvent) => {
    const els = menuItems();
    const current = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close(true);
      return;
    }
    if (e.key === 'Tab') {
      close(true);
      return;
    }
    if (rovingKey(e, els, current)) return;
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = typed.current;
      clearTimeout(t.timer);
      t.text += e.key.toLowerCase();
      t.timer = setTimeout(() => {
        t.text = '';
      }, 500);
      const order = [...els.slice(current + 1), ...els.slice(0, current + 1)];
      order.find((el) => el.textContent?.trim().toLowerCase().startsWith(t.text))?.focus();
    }
  };

  const select = (item: DropdownItem) => {
    if (item.disabled) return;
    item.onSelect?.();
    close(true);
  };

  const iconOnly = !children;
  return (
    <MotionScope>
      <div ref={wrapRef} className={cx('eds-dropdown', className)}>
        <Button
          ref={triggerRef}
          id={triggerId}
          variant={variant}
          size={size}
          disabled={disabled}
          icon={triggerIcon}
          iconEnd={iconOnly ? undefined : 'chevron-down'}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          aria-label={triggerLabel}
          onClick={() => (open ? close(false) : openAt(0))}
          onKeyDown={onTriggerKeyDown}
        >
          {children}
        </Button>
        <AnimatePresence>
          {open && (
            // Items own focus (roving tabindex); the menu container only handles bubbling key events.
            <m.div
              key="menu"
              ref={menuRef}
              id={menuId}
              role="menu"
              aria-label={menuLabel}
              aria-labelledby={menuLabel ? undefined : triggerId}
              className={cx('eds-menu', 'eds-dropdown-menu', `eds-dropdown-menu--${align}`)}
              onKeyDown={onMenuKeyDown}
              style={{ transformOrigin: align === 'end' ? 'top right' : 'top left' }}
              initial={{ opacity: 0, y: -tokens.component.menu.enterOffset, scale: presets.overlay.scale }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { ...presets.enter, duration: tokens.component.menu.enterDuration } }}
              exit={{ opacity: 0, pointerEvents: 'none', transition: { ...presets.exit, duration: tokens.component.menu.exitDuration } }}
            >
              {items.map((item) => (
                <div key={item.id} role="none" className={item.separatorBefore ? 'eds-menu-separator' : undefined}>
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    aria-disabled={item.disabled || undefined}
                    className={cx('eds-menu-item', item.tone === 'danger' && 'eds-menu-item--danger')}
                    onClick={() => select(item)}
                  >
                    {item.icon && <Icon name={item.icon} />}
                    <span>{item.label}</span>
                  </button>
                </div>
              ))}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </MotionScope>
  );
}
