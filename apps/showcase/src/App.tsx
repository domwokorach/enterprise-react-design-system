import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, CommandPalette, Icon, IconButton, Select, useCommandShortcut, useToast, type Command } from '@/index';
import { BrandLogo } from '@/components/navigation/BrandLogo';
import { routeGroups, routes, useHashRoute } from './router';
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
import { AnimatedPage } from './pages/AnimatedPage';
import { MotionPage } from './pages/MotionPage';
import { DataPage } from './pages/DataPage';
import { NavigationPage } from './pages/NavigationPage';
import { ThemingPage } from './pages/ThemingPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { PatternsPage } from './pages/PatternsPage';
import { ApiPage } from './pages/ApiPage';
import { FoundationsPage } from './pages/FoundationsPage';
import { IconsPage } from './pages/IconsPage';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { InstallationPage } from './pages/InstallationPage';
import { QualityPage } from './pages/QualityPage';
import { ChangelogPage } from './pages/ChangelogPage';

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
  '/animated': AnimatedPage,
  '/motion': MotionPage,
  '/data': DataPage,
  '/navigation': NavigationPage,
  '/theming': ThemingPage,
  '/templates': TemplatesPage,
  '/patterns': PatternsPage,
  '/api': ApiPage,
  '/foundations': FoundationsPage,
  '/icons': IconsPage,
  '/accessibility': AccessibilityPage,
  '/installation': InstallationPage,
  '/quality': QualityPage,
  '/changelog': ChangelogPage,
};

const themeOptions = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function App() {
  const path = useHashRoute();
  const { preference, setPreference } = useTheme();
  const { toast } = useToast();
  const [palette, setPalette] = useState(false);
  useCommandShortcut(() => setPalette(true));
  const commands = useMemo<Command[]>(
    () => [
      ...routes.map((r) => ({
        id: `go-${r.path}`,
        label: r.label,
        group: 'Go to',
        icon: r.icon,
        keywords: [r.description],
        onSelect: () => {
          window.location.hash = r.path;
        },
      })),
      { id: 'theme-light', label: 'Use light theme', group: 'Theme', icon: 'sun' as const, onSelect: () => setPreference('light') },
      { id: 'theme-dark', label: 'Use dark theme', group: 'Theme', icon: 'moon' as const, onSelect: () => setPreference('dark') },
      { id: 'theme-system', label: 'Follow system theme', group: 'Theme', icon: 'settings' as const, onSelect: () => setPreference('system') },
      { id: 'toast', label: 'Show a sample notification', group: 'Demo', icon: 'bell' as const, onSelect: () => toast({ tone: 'info', title: 'Hello from the command palette' }) },
    ],
    [setPreference, toast],
  );
  const [navOpen, setNavOpen] = useState(false);
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try {
      return localStorage.getItem('eds-nav-collapsed') === '1';
    } catch {
      return false;
    }
  });
  const toggleNav = () =>
    setNavCollapsed((c) => {
      try {
        localStorage.setItem('eds-nav-collapsed', c ? '0' : '1');
      } catch {
        /* storage unavailable */
      }
      return !c;
    });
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
    <div className="app" data-nav-collapsed={navCollapsed || undefined}>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="app-header">
        <IconButton className="app-menu-button" icon="menu" label="Navigation" aria-expanded={navOpen} aria-controls="app-nav" onClick={() => setNavOpen((o) => !o)} />
        <BrandLogo className="app-header-brand" size="sm" />
        <div className="app-header-spacer" />
        <Button size="sm" variant="secondary" icon="search" onClick={() => setPalette(true)} aria-keyshortcuts="Control+K Meta+K" className="app-search">
          <span className="app-search-text">
            Search<span className="eds-sr-only"> commands</span>
          </span>
          <kbd className="eds-kbd" aria-hidden="true">
            ⌘K
          </kbd>
        </Button>
        <Select label="Theme" hideLabel size="sm" options={themeOptions} value={preference} onChange={(e) => setPreference(e.target.value as ThemePreference)} className="app-theme" />
      </header>
      <nav id="app-nav" aria-label="Primary" className="app-nav" data-open={navOpen || undefined} data-collapsed={navCollapsed || undefined}>
        <div className="app-nav-brand">
          <BrandLogo className="app-nav-logo" collapsed={navCollapsed} />
        </div>
        <div id="app-nav-list">
          {routeGroups.map((group) => (
            <div key={group} className="app-nav-section" role="group" aria-labelledby={`nav-group-${group.replace(/\s+/g, '-')}`}>
              <h2 id={`nav-group-${group.replace(/\s+/g, '-')}`} className="app-nav-group">
                {group}
              </h2>
              <ul>
                {routes
                  .filter((r) => r.group === group)
                  .map((r) => (
                    <li key={r.path}>
                      <a href={`#${r.path}`} aria-current={r.path === path ? 'page' : undefined} title={navCollapsed ? r.label : undefined}>
                        <Icon name={r.icon} />
                        <span className="app-nav-label">{r.label}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="app-nav-toggle"
          aria-expanded={!navCollapsed}
          aria-controls="app-nav-list"
          aria-label={navCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={toggleNav}
        >
          <Icon name={navCollapsed ? 'chevron-right' : 'chevron-left'} size={18} />
        </button>
      </nav>
      <main id="main" className="app-main" tabIndex={-1}>
        {Page ? (
          <Page />
        ) : (
          <>
            <h1 id="page-title" tabIndex={-1} className="page-title">
              Page not found
            </h1>
            <p>
              <a href="#/">Return to the overview</a>
            </p>
          </>
        )}
      </main>
      <CommandPalette open={palette} onClose={() => setPalette(false)} commands={commands} />
    </div>
  );
}
