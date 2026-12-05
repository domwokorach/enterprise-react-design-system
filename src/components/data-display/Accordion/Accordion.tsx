import { createContext, useContext, useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { m } from 'motion/react';
import { cx } from '@/utils/cx';
import { rovingKey } from '@/utils/keyboard';
import { useControllableState } from '@/hooks/useControllableState';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { AnimatedIcon } from '@/animated/AnimatedIcon';

interface AccordionContext {
  base: string;
  open: string[];
  toggle: (value: string) => void;
  headingLevel: 2 | 3 | 4 | 5 | 6;
}
const Ctx = createContext<AccordionContext | null>(null);
const useAccordion = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('AccordionItem must be rendered inside <Accordion>');
  return c;
};
const slug = (v: string) => v.replace(/[^a-zA-Z0-9_-]+/g, '-');

export interface AccordionProps {
  /** `single` keeps at most one item open. */
  type?: 'single' | 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Heading level of the item titles, chosen from document structure. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
  className?: string;
}

/**
 * Disclosure group (WAI-ARIA APG accordion). Panels animate `height: auto` and opacity with Motion; under reduced
 * motion the height changes instantly. Tab moves between triggers; ArrowUp/ArrowDown/Home/End are shortcuts.
 */
export function Accordion({ type = 'single', value, defaultValue = [], onValueChange, headingLevel = 3, children, className }: AccordionProps) {
  const base = useId();
  const [open, setOpen] = useControllableState<string[]>(value, defaultValue, onValueChange);
  const toggle = (v: string) => setOpen(open.includes(v) ? open.filter((x) => x !== v) : type === 'single' ? [v] : [...open, v]);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target.hasAttribute('data-accordion-trigger')) return;
    const triggers = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[data-accordion-trigger]:not(:disabled)'));
    rovingKey(e, triggers, triggers.indexOf(target));
  };
  return (
    <MotionScope>
      <Ctx.Provider value={{ base, open, toggle, headingLevel }}>
        {/* The group only listens to bubbling keys from its trigger buttons. */}
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div className={cx('eds-accordion', className)} onKeyDown={onKeyDown}>
          {children}
        </div>
      </Ctx.Provider>
    </MotionScope>
  );
}

export interface AccordionItemProps {
  value: string;
  title: ReactNode;
  children: ReactNode;
  disabled?: boolean;
}

export function AccordionItem({ value, title, children, disabled }: AccordionItemProps) {
  const { base, open: openValues, toggle, headingLevel } = useAccordion();
  const { reduced, presets, tokens } = useMotion();
  const open = openValues.includes(value);
  const triggerId = `${base}-trigger-${slug(value)}`;
  const panelId = `${base}-panel-${slug(value)}`;
  const Heading = `h${headingLevel}` as const;
  // `hidden` removes closed panels from the accessibility tree and tab order once the close animation has finished.
  const [hidden, setHidden] = useState(!open);
  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);
  const ease = presets.state.ease;
  const transition = reduced
    ? { height: { duration: 0 }, opacity: { duration: tokens.duration.fast, ease } }
    : { height: { duration: tokens.component.accordion.duration, ease }, opacity: { duration: tokens.duration.fast, ease } };
  return (
    <div className={cx('eds-accordion-item', open && 'eds-accordion-item--open')}>
      <Heading className="eds-accordion-heading">
        <button type="button" id={triggerId} data-accordion-trigger="" aria-expanded={open} aria-controls={panelId} disabled={disabled} className="eds-accordion-trigger" onClick={() => toggle(value)}>
          <span>{title}</span>
          <AnimatedIcon name="chevron-down" active={open} size={18} className="eds-accordion-icon" />
        </button>
      </Heading>
      <m.div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={hidden}
        className="eds-accordion-panel"
        initial={false}
        animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={transition}
        onAnimationComplete={() => {
          if (!open) setHidden(true);
        }}
      >
        <div className="eds-accordion-content">{children}</div>
      </m.div>
    </div>
  );
}
