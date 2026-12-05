import { useEffect, useRef, useState } from 'react';
import { Icon, IconButton, Select } from '../src';
import { routes, useHashRoute } from './router';
import { useTheme, type ThemePreference } from './theme';
import { Dashboard } from './pages/Dashboard';
import { Gallery } from './pages/Gallery';
import { ComponentsPage } from './pages/Components';
import { Playground } from './pages/Playground';
import { TypographyPage } from './pages/TypographyPage';
import { ColorsPage } from './pages/Colors';
import { TokensPage } from './pages/Tokens';
import { FormsPage } from './pages/Forms';
import { ModalsPage } from './pages/Modals';

const pages: Record<string, () => JSX.Element> = {
  '/': Dashboard,
  '/gallery': Gallery,
  '/components': ComponentsPage,
  '/playground': Playground,
  '/typography': TypographyPage,
  '/colors': ColorsPage,
  '/tokens': TokensPage,
  '/forms': FormsPage,
  '/modals': ModalsPage,
};

const themeOptions = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function App() {
  const path = useHashRoute();
  const { preference, setPreference } = useTheme();
  const [navOpen, setNavOpen] = useState(false);
  const prev = useRef<string | null>(null);
  const route = routes.find((r) => r.path === path);
  const Page = pages[path];

  // SPA route changes: update the title, close the mobile nav and move focus to the new page heading.
  useEffect(() => {
    document.title = `${route?.label ?? 'Not found'} · Enterprise Design System`;
    setNavOpen(false);
    const changed = prev.current !== null && prev.current !== path;
    prev.current = path;
    if (changed) document.getElementById('page-title')?.focus();
  }, [path, route?.label]);

  return (
    <div className="app">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to main content</a>
      <header className="app-header">
        <IconButton className="app-menu-button" icon="menu" label="Navigation" aria-expanded={navOpen} aria-controls="app-nav" onClick={() => setNavOpen((o) => !o)} />
        <a className="app-brand" href="#/">
          <span className="app-brand-mark" aria-hidden="true"><Icon name="sun" size={14} /></span>
          Enterprise DS
        </a>
        <div className="app-header-spacer" />
        <Select label="Theme" hideLabel size="sm" options={themeOptions} value={preference} onChange={(e) => setPreference(e.target.value as ThemePreference)} className="app-theme" />
      </header>
      <nav id="app-nav" aria-label="Primary" className="app-nav" data-open={navOpen || undefined}>
        <ul>
          {routes.map((r) => (
            <li key={r.path}>
              <a href={`#${r.path}`} aria-current={r.path === path ? 'page' : undefined}>
                <Icon name={r.icon} />
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <main id="main" className="app-main" tabIndex={-1}>
        {Page ? <Page /> : (
          <>
            <h1 id="page-title" tabIndex={-1} className="page-title">Page not found</h1>
            <p><a href="#/">Return to the overview</a></p>
          </>
        )}
      </main>
    </div>
  );
}
