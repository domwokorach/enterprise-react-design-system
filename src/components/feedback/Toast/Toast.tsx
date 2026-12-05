import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'motion/react';
import { cx } from '@/utils/cx';
import { MotionScope, useMotion } from '@/motion/MotionProvider';
import { motionTokens } from '@/motion/tokens';
import { Icon } from '@/icons/Icon';
import { IconButton } from '@/components/actions/Button';
import { toneIcons, type Tone } from '@/components/feedback/Message';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: Tone;
  /** Milliseconds before dismissal; `0` keeps the toast until dismissed. Defaults to 6 s, or `0` when there is an action. */
  duration?: number;
  /** An action the user can take; toasts with an action stay until dismissed unless `duration` is set. */
  action?: { label: string; onSelect: () => void };
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastContext {
  toast: (options: ToastOptions) => number;
  dismiss: (id?: number) => void;
}
const Ctx = createContext<ToastContext | null>(null);

export function useToast(): ToastContext {
  const c = useContext(Ctx);
  if (!c) throw new Error('useToast must be used inside <ToastProvider>');
  return c;
}

const DEFAULT_DURATION = 6000;
const MAX_VISIBLE = 4;

export interface ToastProviderProps {
  children: ReactNode;
  /** Accessible name of the notifications region. */
  label?: string;
}

/**
 * Transient notifications. Messages are announced through always-mounted live regions (polite, or assertive for
 * `negative`), so the animated toasts themselves are not live regions. Auto-dismiss pauses while the pointer or
 * keyboard focus is inside a toast; Escape dismisses the focused toast.
 */
export function ToastProvider({ children, label = 'Notifications' }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [polite, setPolite] = useState('');
  const [assertive, setAssertive] = useState('');
  const next = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const toast = useCallback((options: ToastOptions) => {
    const id = next.current++;
    setItems((cur) => [...cur, { ...options, id }].slice(-MAX_VISIBLE));
    const text = [options.title, options.description].filter(Boolean).join('. ');
    // Clear first so repeated identical messages are announced again.
    setPolite('');
    setAssertive('');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (options.tone === 'negative' ? setAssertive(text) : setPolite(text)), 50);
    return id;
  }, []);
  const dismiss = useCallback((id?: number) => setItems((cur) => (id === undefined ? [] : cur.filter((t) => t.id !== id))), []);
  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <MotionScope>
            {/* Plain live regions (no role) so they do not add extra status/alert landmarks to the page. */}
            <div className="eds-sr-only" aria-live="polite" aria-atomic="true">
              {polite}
            </div>
            <div className="eds-sr-only" aria-live="assertive" aria-atomic="true">
              {assertive}
            </div>
            <section aria-label={label} className="eds-toast-region">
              <ol className="eds-toast-list">
                <AnimatePresence mode="popLayout" initial={false}>
                  {items.map((item) => (
                    <ToastCard key={item.id} item={item} onDismiss={() => dismiss(item.id)} />
                  ))}
                </AnimatePresence>
              </ol>
            </section>
          </MotionScope>,
          document.body,
        )}
    </Ctx.Provider>
  );
}

function ToastCard({ item, onDismiss }: { item: ToastItem; onDismiss: () => void }) {
  const { presets, reduced } = useMotion();
  const tone = item.tone ?? 'neutral';
  const duration = item.duration ?? (item.action ? 0 : DEFAULT_DURATION);
  const remaining = useRef(duration);
  const startedAt = useRef(0);
  const holds = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;

  const run = useCallback(() => {
    if (duration <= 0) return;
    startedAt.current = Date.now();
    timer.current = setTimeout(() => dismissRef.current(), remaining.current);
  }, [duration]);
  const hold = () => {
    if (duration <= 0 || holds.current++ > 0) return;
    clearTimeout(timer.current);
    remaining.current -= Date.now() - startedAt.current;
  };
  const release = () => {
    if (duration <= 0) return;
    holds.current = Math.max(0, holds.current - 1);
    if (holds.current === 0) run();
  };
  useEffect(() => {
    run();
    return () => clearTimeout(timer.current);
  }, [run]);

  const offset = motionTokens.component.toast.enterOffset;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onDismiss();
  };
  return (
    <m.li
      layout="position"
      className={cx('eds-toast', `eds-toast--${tone}`)}
      initial={{ opacity: 0, y: reduced ? 0 : offset }}
      animate={{ opacity: 1, y: 0, transition: reduced ? presets.enter : presets.spring }}
      exit={{ opacity: 0, y: 0, scale: reduced ? 1 : presets.overlay.exitScale, transition: presets.exit }}
      onPointerEnter={hold}
      onPointerLeave={release}
      onFocus={hold}
      onBlur={release}
      onKeyDown={onKeyDown}
    >
      <Icon name={toneIcons[tone]} size={18} />
      <div className="eds-toast-body">
        <strong className="eds-toast-title">{item.title}</strong>
        {item.description && <span className="eds-toast-description">{item.description}</span>}
      </div>
      {item.action && (
        <button
          type="button"
          className="eds-toast-action"
          onClick={() => {
            item.action?.onSelect();
            onDismiss();
          }}
        >
          {item.action.label}
        </button>
      )}
      <IconButton icon="close" label="Dismiss notification" size="sm" onClick={onDismiss} />
    </m.li>
  );
}
