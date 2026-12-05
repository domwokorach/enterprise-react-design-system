import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { cx } from '@/utils/cx';
import { useNativeDialog } from '@/hooks/useNativeDialog';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { Icon, type IconName } from '@/icons/Icon';

export interface Command {
  id: string;
  label: string;
  /** Category shown after the label (decorative; included in search). */
  group?: string;
  icon?: IconName;
  /** Display-only shortcut hint, for example `G then D`. */
  shortcut?: string;
  keywords?: string[];
  disabled?: boolean;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  label?: string;
  placeholder?: string;
  emptyMessage?: ReactNode;
}

const norm = (s: string) => s.toLowerCase();

/** Rank: label starts with the query, then label contains it, then keywords/group. Returns -1 for no match. */
function score(c: Command, terms: string[]) {
  if (terms.length === 0) return 0;
  const label = norm(c.label);
  const hay = norm([c.label, c.group, ...(c.keywords ?? [])].filter(Boolean).join(' '));
  if (!terms.every((t) => hay.includes(t))) return -1;
  return label.startsWith(terms[0] ?? '') ? 0 : label.includes(terms[0] ?? '') ? 1 : 2;
}

/**
 * Searchable list of commands in a native modal `<dialog>` using the combobox/listbox pattern: focus stays in the input,
 * ArrowUp/ArrowDown/Home/End move the active option (`aria-activedescendant`), Enter runs it, Escape closes.
 * Results animate with Motion layout; the result count is announced.
 */
export function CommandPalette({ open, onClose, commands, label = 'Command palette', placeholder = 'Type a command or search…', emptyMessage = 'No matching commands.' }: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { ref, present, onTransitionEnd } = useNativeDialog(open, inputRef);
  const { presets, tokens, reduced } = useMotion();
  const listId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [entering, setEntering] = useState(true);
  const downOnBackdrop = useRef(false);

  const results = useMemo(() => {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    return commands
      .map((c, i) => ({ c, s: score(c, terms), i }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .map((r) => r.c);
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    setEntering(true);
    const t = setTimeout(() => setEntering(false), 400);
    return () => clearTimeout(t);
  }, [open]);
  useEffect(() => setActiveIndex(0), [query]);

  const active = results[Math.min(activeIndex, results.length - 1)];
  const optionId = (c: Command) => `${listId}-${c.id}`;
  useEffect(() => {
    if (active) document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.id]);

  const run = (c: Command | undefined) => {
    if (!c || c.disabled) return;
    onClose();
    c.onSelect();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const n = results.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (n ? (i + 1) % n : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (n ? (i - 1 + n) % n : 0));
    } else if (e.key === 'Home' && e.ctrlKey) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End' && e.ctrlKey) {
      e.preventDefault();
      setActiveIndex(Math.max(n - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(active);
    }
  };

  const stagger = tokens.component.commandPalette.itemStagger;
  const offset = presets.overlay.offset / 2;
  return (
    <MotionScope>
      {/* Backdrop click is a pointer convenience; Escape closes for keyboard users. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={ref}
        aria-label={label}
        className="eds-command"
        onTransitionEnd={onTransitionEnd}
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
        onMouseDown={(e) => {
          downOnBackdrop.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (downOnBackdrop.current && e.target === e.currentTarget) onClose();
          downOnBackdrop.current = false;
        }}
      >
        {present && (
          <div className="eds-command-panel">
            <div className="eds-command-search">
              <Icon name="search" size={18} />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={active ? optionId(active) : undefined}
                aria-label={label}
                placeholder={placeholder}
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                className="eds-command-input"
              />
              <kbd className="eds-kbd" aria-hidden="true">
                Esc
              </kbd>
            </div>
            <ul id={listId} role="listbox" aria-label="Commands" className="eds-command-list">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((c, i) => (
                  <m.li
                    key={c.id}
                    id={optionId(c)}
                    role="option"
                    aria-selected={c === active}
                    aria-disabled={c.disabled || undefined}
                    layout={reduced ? false : 'position'}
                    initial={{ opacity: 0, y: offset }}
                    animate={{ opacity: 1, y: 0, transition: { ...presets.enter, delay: entering ? Math.min(i, 8) * stagger : 0 } }}
                    exit={{ opacity: 0, transition: presets.exit }}
                    className={cx('eds-command-item', c === active && 'eds-command-item--active')}
                    onPointerMove={() => setActiveIndex(i)}
                    onClick={() => run(c)}
                  >
                    {c.icon && <Icon name={c.icon} size={18} />}
                    <span className="eds-command-label">{c.label}</span>
                    {c.group && (
                      <span className="eds-command-group" aria-hidden="true">
                        {c.group}
                      </span>
                    )}
                    {c.shortcut && (
                      <kbd className="eds-kbd" aria-hidden="true">
                        {c.shortcut}
                      </kbd>
                    )}
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            {results.length === 0 && <p className="eds-command-empty">{emptyMessage}</p>}
            <div role="status" className="eds-sr-only">
              {results.length === 0 ? 'No results' : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
            </div>
          </div>
        )}
      </dialog>
    </MotionScope>
  );
}

/** Calls `onTrigger` for Cmd/Ctrl + the given key (default K). Pass `enabled: false` to suspend. */
export function useCommandShortcut(onTrigger: () => void, key = 'k', enabled = true) {
  const cb = useRef(onTrigger);
  cb.current = onTrigger;
  useEffect(() => {
    if (!enabled) return;
    const on = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === key) {
        e.preventDefault();
        cb.current();
      }
    };
    document.addEventListener('keydown', on);
    return () => document.removeEventListener('keydown', on);
  }, [key, enabled]);
}
