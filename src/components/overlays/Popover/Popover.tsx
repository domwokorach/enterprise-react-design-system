import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { cx } from '@/utils/cx';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { Button, type ButtonSize, type ButtonVariant } from '@/components/actions/Button';
import type { IconName } from '@/icons/Icon';

export interface PopoverProps {
  /** Trigger label. */
  trigger: ReactNode;
  triggerIcon?: IconName;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Accessible name of the popover dialog. */
  title: string;
  children: ReactNode;
  align?: 'start' | 'end';
  placement?: 'bottom' | 'top';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const focusable = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/**
 * Non-modal popover for rich content anchored to its trigger. Focus moves in on open; Escape closes and restores focus;
 * clicking outside or tabbing out closes. Positioned with CSS (no portal, no collision detection).
 */
export function Popover({
  trigger,
  triggerIcon,
  variant = 'secondary',
  size = 'md',
  title,
  children,
  align = 'start',
  placement = 'bottom',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
}: PopoverProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInner(next);
    onOpenChange?.(next);
  };
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const trig = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { presets, reduced } = useMotion();
  const dir = placement === 'bottom' ? 1 : -1;

  useEffect(() => {
    if (!open) return;
    const target = panel.current?.querySelector<HTMLElement>(focusable) ?? panel.current;
    target?.focus({ preventScroll: true });
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      setOpen(false);
      trig.current?.focus();
    }
  };
  const { offset } = presets.overlay;
  return (
    <MotionScope>
      {/* Wrapper only observes bubbling keys and focus leaving the popover. */}
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div
        ref={wrap}
        className={cx('eds-popover', className)}
        onKeyDown={onKeyDown}
        onBlur={(e) => {
          if (open && !wrap.current?.contains(e.relatedTarget as Node | null) && e.relatedTarget) setOpen(false);
        }}
      >
        <Button
          ref={trig}
          variant={variant}
          size={size}
          icon={triggerIcon}
          iconEnd="chevron-down"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen(!open)}
        >
          {trigger}
        </Button>
        <AnimatePresence>
          {open && (
            <m.div
              key="panel"
              ref={panel}
              id={id}
              role="dialog"
              aria-label={title}
              tabIndex={-1}
              className={cx('eds-popover-panel', `eds-popover-panel--${placement}`, `eds-popover-panel--${align}`)}
              initial={{ opacity: 0, y: dir * offset }}
              animate={{ opacity: 1, y: 0, transition: presets.enter }}
              exit={{ opacity: 0, y: reduced ? 0 : dir * offset, pointerEvents: 'none', transition: presets.exit }}
            >
              {children}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </MotionScope>
  );
}
