import { cloneElement, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { cx } from '../internal/utils.js';
import { motionTokens } from '../motion/tokens.js';

export interface TooltipProps {
  /** Short supplementary text. Never put essential information or interactive content here. */
  content: ReactNode;
  /** A single focusable element. It receives `aria-describedby`. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  /** Hover delay in milliseconds (focus shows immediately). Defaults to the `component.tooltip.delay` token. */
  delay?: number;
}

/**
 * Meets WCAG 1.4.13: dismissible with Escape, hoverable (the tooltip is inside the hover area) and persistent
 * until hover or focus leaves. The element is always mounted (display: none until open) so `aria-describedby` resolves on focus.
 */
export function Tooltip({ content, children, placement = 'top', delay = motionTokens.component.tooltip.delay * 1000 }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = (immediate: boolean) => {
    clearTimeout(timer.current);
    if (immediate || delay <= 0) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      hide();
    }
  };
  const existing = children.props['aria-describedby'];
  return (
    // The wrapper only listens to bubbling events from the focusable child; it is not itself interactive.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <span className="eds-tooltip-wrap" onMouseEnter={() => show(false)} onMouseLeave={hide} onFocus={() => show(true)} onBlur={hide} onKeyDown={onKeyDown}>
      {cloneElement(children, { 'aria-describedby': [existing, id].filter(Boolean).join(' ') })}
      <span role="tooltip" id={id} className={cx('eds-tooltip', `eds-tooltip--${placement}`)} data-open={open || undefined}>
        {content}
      </span>
    </span>
  );
}
