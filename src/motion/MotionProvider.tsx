import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import { motionTokens, reducedMotionTokens } from './tokens.js';
import { createPresets, reducedPresets, standardPresets, type MotionPresets } from './presets.js';

/** `system` follows `prefers-reduced-motion`; `reduced` and `full` override it for the whole application. */
export type MotionPreference = 'system' | 'reduced' | 'full';

const loadFeatures = () => import('./features.js').then((m) => m.default);

interface MotionContextValue {
  preference: MotionPreference;
  setPreference: (next: MotionPreference) => void;
  /** Effective result of the preference and the operating-system setting. */
  reduced: boolean;
  /** Continuous animations (spinner, skeleton shimmer, indeterminate progress) are paused. */
  paused: boolean;
  setPaused: (paused: boolean) => void;
  presets: MotionPresets;
  tokens: typeof motionTokens | typeof reducedMotionTokens;
}

const Ctx = createContext<MotionContextValue | null>(null);
const STORAGE_KEY = 'eds-motion';

const systemReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function readStored(): MotionPreference | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'system' || v === 'reduced' || v === 'full' ? v : null;
  } catch {
    return null;
  }
}

/** Tracks the operating-system preference. */
function useSystemReduced() {
  const [reduced, setReduced] = useState(systemReduced);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export interface MotionProviderProps {
  children: ReactNode;
  /** Initial preference when none is stored. Defaults to `system`. */
  defaultPreference?: MotionPreference;
  /** Persist the preference in localStorage (default true). */
  persist?: boolean;
  /** Set `data-motion` / `data-motion-paused` on the document element so CSS follows the preference (default true). */
  syncDocument?: boolean;
}

/**
 * Application-level motion settings. Wrap the app once: it configures Motion for React (lazy-loaded features and
 * reduced-motion handling), exposes the preference and a pause control, and mirrors both onto the document
 * (`data-motion="reduced" | "full"`, `data-motion-paused`) so the CSS reduced-motion tokens apply to CSS-driven components.
 */
export function MotionProvider({ children, defaultPreference = 'system', persist = true, syncDocument = true }: MotionProviderProps) {
  const [preference, setPreferenceState] = useState<MotionPreference>(() => (persist ? readStored() : null) ?? defaultPreference);
  const [paused, setPaused] = useState(false);
  const os = useSystemReduced();
  const reduced = preference === 'reduced' || (preference === 'system' && os);

  const setPreference = useCallback(
    (next: MotionPreference) => {
      setPreferenceState(next);
      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          /* storage unavailable */
        }
      }
    },
    [persist],
  );

  useEffect(() => {
    if (!syncDocument) return;
    const root = document.documentElement;
    if (preference === 'system') root.removeAttribute('data-motion');
    else root.setAttribute('data-motion', preference);
    return () => root.removeAttribute('data-motion');
  }, [preference, syncDocument]);

  useEffect(() => {
    if (!syncDocument) return;
    const root = document.documentElement;
    if (paused) root.setAttribute('data-motion-paused', '');
    else root.removeAttribute('data-motion-paused');
    return () => root.removeAttribute('data-motion-paused');
  }, [paused, syncDocument]);

  const value = useMemo<MotionContextValue>(
    () => ({ preference, setPreference, reduced, paused, setPaused, presets: reduced ? reducedPresets : standardPresets, tokens: reduced ? reducedMotionTokens : motionTokens }),
    [preference, setPreference, reduced, paused],
  );

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion={preference === 'system' ? 'user' : preference === 'reduced' ? 'always' : 'never'}>
        <LazyMotion features={loadFeatures} strict>
          {children}
        </LazyMotion>
      </MotionConfig>
    </Ctx.Provider>
  );
}

const fallback = (reduced: boolean): MotionContextValue => ({
  preference: 'system',
  setPreference: () => undefined,
  reduced,
  paused: false,
  setPaused: () => undefined,
  presets: reduced ? reducedPresets : standardPresets,
  tokens: reduced ? reducedMotionTokens : motionTokens,
});

/** Motion settings. Outside a MotionProvider it follows the operating-system preference and cannot be changed. */
export function useMotion(): MotionContextValue {
  const ctx = useContext(Ctx);
  const os = useSystemReduced();
  return ctx ?? fallback(os || (typeof document !== 'undefined' && document.documentElement.getAttribute('data-motion') === 'reduced'));
}

export const useHasMotionProvider = () => useContext(Ctx) !== null;

/**
 * Components that use Motion for React render inside a MotionScope. Under a MotionProvider it does nothing;
 * standalone it supplies lazy-loaded features and `reducedMotion="user"` so components work without setup.
 */
export function MotionScope({ children }: { children: ReactNode }) {
  const has = useHasMotionProvider();
  if (has) return <>{children}</>;
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures}>{children}</LazyMotion>
    </MotionConfig>
  );
}

export { createPresets };
