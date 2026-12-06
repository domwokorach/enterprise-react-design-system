import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { transitionTheme } from '@/index';

export type ThemePreference = 'light' | 'dark' | 'system';
export type Density = 'comfortable' | 'compact';
export const THEME_KEY = 'eds-theme';
const BRAND_KEY = 'eds-brand';
const DENSITY_KEY = 'eds-density';

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
};

export function readPreference(): ThemePreference {
  const v = read(THEME_KEY);
  return v === 'light' || v === 'dark' || v === 'system' ? v : 'system';
}

/** `system` removes the attribute so tokens.css follows `prefers-color-scheme`. */
export function applyPreference(preference: ThemePreference) {
  const root = document.documentElement;
  if (preference === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', preference);
}

const toggleAttr = (name: string, value: string | null) => {
  const root = document.documentElement;
  if (value) root.setAttribute(name, value);
  else root.removeAttribute(name);
};

/** Apply the saved brand and density before first paint. */
export function applySavedAppearance() {
  const brand = read(BRAND_KEY);
  toggleAttr('data-brand', brand && brand !== 'enterprise' ? brand : null);
  toggleAttr('data-density', read(DENSITY_KEY) === 'compact' ? 'compact' : null);
}

interface ThemeContext {
  preference: ThemePreference;
  resolved: 'light' | 'dark';
  setPreference: (p: ThemePreference) => void;
  brand: string;
  setBrand: (id: string) => void;
  density: Density;
  setDensity: (d: Density) => void;
}
const Ctx = createContext<ThemeContext | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState(readPreference);
  const [brand, setBrandState] = useState(() => read(BRAND_KEY) ?? 'enterprise');
  const [density, setDensityState] = useState<Density>(() => (read(DENSITY_KEY) === 'compact' ? 'compact' : 'comfortable'));
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => applyPreference(preference), [preference]);
  useEffect(() => toggleAttr('data-brand', brand === 'enterprise' ? null : brand), [brand]);
  useEffect(() => toggleAttr('data-density', density === 'compact' ? 'compact' : null), [density]);

  const value = useMemo<ThemeContext>(
    () => ({
      preference,
      resolved: preference === 'system' ? (systemDark ? 'dark' : 'light') : preference,
      // The theme change runs inside a View Transition (cross-fade) unless motion is reduced.
      setPreference: (p) => {
        write(THEME_KEY, p);
        void transitionTheme(() =>
          flushSync(() => {
            applyPreference(p);
            setPreferenceState(p);
          }),
        );
      },
      brand,
      setBrand: (id) => {
        write(BRAND_KEY, id);
        setBrandState(id);
      },
      density,
      setDensity: (d) => {
        write(DENSITY_KEY, d);
        setDensityState(d);
      },
    }),
    [preference, systemDark, brand, density],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useTheme must be used inside <ThemeProvider>');
  return c;
}
