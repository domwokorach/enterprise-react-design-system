import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { rovingKey } from '@/utils/keyboard';
import { useControllableState } from '@/hooks/useControllableState';

interface TabsContext {
  base: string;
  value: string;
  select: (value: string) => void;
  activation: 'automatic' | 'manual';
}
const Ctx = createContext<TabsContext | null>(null);
/** `useLayoutEffect` warns during server rendering; the indicator is measured on the client only. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const useTabs = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('Tab components must be rendered inside <Tabs>');
  return c;
};
const slug = (v: string) => v.replace(/[^a-zA-Z0-9_-]+/g, '-');

type TabsBase = {
  onValueChange?: (value: string) => void;
  /** `automatic` activates a tab on focus; `manual` waits for Enter/Space. */
  activation?: 'automatic' | 'manual';
  children: ReactNode;
  className?: string;
};
export type TabsProps = TabsBase & ({ value: string; defaultValue?: never } | { defaultValue: string; value?: never });

/** Tabs root. Compose with TabList, Tab and TabPanel. */
export function Tabs({ value, defaultValue, onValueChange, activation = 'automatic', children, className }: TabsProps) {
  const base = useId();
  const [current, setCurrent] = useControllableState<string>(value, defaultValue ?? '', onValueChange);
  return (
    <Ctx.Provider value={{ base, value: current, select: setCurrent, activation }}>
      <div className={cx('eds-tabs', className)}>{children}</div>
    </Ctx.Provider>
  );
}

export interface TabListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** Accessible name for the group of tabs (required). */
  'aria-label': string;
}

export function TabList({ className, onKeyDown, children, ...rest }: TabListProps) {
  const { value } = useTabs();
  const ref = useRef<HTMLDivElement>(null);
  // Measure the selected tab so the indicator can be positioned with transforms only.
  const measure = () => {
    const list = ref.current;
    const tab = list?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (!list || !tab) return;
    list.style.setProperty('--eds-tab-x', `${tab.offsetLeft}px`);
    list.style.setProperty('--eds-tab-w', String(tab.offsetWidth));
  };
  useIsoLayoutEffect(measure, [value]);
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    list.querySelectorAll('[role="tab"]').forEach((t) => ro.observe(t));
    // Enable the slide only after the first measurement so the indicator does not travel in from the origin.
    const frame = requestAnimationFrame(() => list.setAttribute('data-ready', ''));
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)'));
    rovingKey(e, tabs, tabs.indexOf(document.activeElement as HTMLElement), 'horizontal');
  };
  return (
    // Tabs own focus (roving tabindex); the list only handles bubbling key events.
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div {...rest} ref={ref} role="tablist" aria-orientation="horizontal" className={cx('eds-tablist', className)} onKeyDown={onKey}>
      {children}
      <span className="eds-tab-indicator" aria-hidden="true" />
    </div>
  );
}

export interface TabProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'role' | 'onSelect'> {
  value: string;
  disabled?: boolean;
}

export function Tab({ value, disabled, className, onFocus, onClick, ...rest }: TabProps) {
  const { base, value: current, select, activation } = useTabs();
  const selected = current === value;
  return (
    <button
      {...rest}
      type="button"
      role="tab"
      id={`${base}-tab-${slug(value)}`}
      aria-selected={selected}
      aria-controls={`${base}-panel-${slug(value)}`}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      className={cx('eds-tab', className)}
      onFocus={(e) => {
        onFocus?.(e);
        if (activation === 'automatic' && !selected) select(value);
      }}
      onClick={(e) => {
        onClick?.(e);
        select(value);
      }}
    />
  );
}

export interface TabPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  value: string;
}

export function TabPanel({ value, className, ...rest }: TabPanelProps) {
  const { base, value: current } = useTabs();
  const selected = current === value;
  return <div {...rest} role="tabpanel" id={`${base}-panel-${slug(value)}`} aria-labelledby={`${base}-tab-${slug(value)}`} hidden={!selected} tabIndex={0} className={cx('eds-tabpanel', className)} />;
}
