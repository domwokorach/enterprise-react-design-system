import { useEffect, useState } from 'react';
import type { IconName } from '@/index';

export type RouteGroup = 'Guide' | 'Library' | 'Reference' | 'More examples';

export interface RouteDef {
  path: string;
  label: string;
  icon: IconName;
  description: string;
  group: RouteGroup;
}

export const routes: RouteDef[] = [
  { path: '/', label: 'Overview', icon: 'home', group: 'Guide', description: 'A dashboard of the design system: components, tokens and status.' },
  { path: '/foundations', label: 'Foundations', icon: 'layers', group: 'Guide', description: 'The principles and building blocks every component is made from.' },
  { path: '/tokens', label: 'Design tokens', icon: 'search', group: 'Guide', description: 'Search every design token with its CSS variable and light/dark values.' },
  { path: '/typography', label: 'Typography', icon: 'document', group: 'Guide', description: 'Type styles generated from the typography tokens.' },
  { path: '/colors', label: 'Colours', icon: 'palette', group: 'Guide', description: 'Primitive palettes and semantic colours for the active theme.' },
  { path: '/icons', label: 'Icons', icon: 'sparkles', group: 'Guide', description: 'Search, filter, resize and recolour every icon, then copy its import.' },
  {
    path: '/components',
    label: 'Components',
    icon: 'folder',
    group: 'Library',
    description: 'Every component with live, keyboard-operable examples, imports and accessibility details. Search by name or keyword.',
  },
  {
    path: '/animated',
    label: 'Animated components',
    icon: 'move',
    group: 'Library',
    description: 'Every animated component with live examples that follow the motion tokens and your reduced-motion setting.',
  },
  { path: '/motion', label: 'Motion playground', icon: 'play', group: 'Library', description: 'Tune duration, easing, springs, distance, scale, opacity, rotation and stagger; replay and copy code.' },
  { path: '/theming', label: 'Themes', icon: 'sun', group: 'Library', description: 'Theme, brand, density and motion preferences.' },
  { path: '/patterns', label: 'Patterns', icon: 'help', group: 'Library', description: 'Approved and discouraged motion patterns and accessibility demonstrations.' },
  { path: '/templates', label: 'Templates', icon: 'layout-dashboard', group: 'Library', description: 'Dashboard and settings templates built from library components.' },
  {
    path: '/accessibility',
    label: 'Accessibility',
    icon: 'person-standing',
    group: 'Reference',
    description: 'What is built in for accessibility, and which components manage ARIA and keys themselves.',
  },
  { path: '/api', label: 'Component API', icon: 'file', group: 'Reference', description: 'Generated props documentation for every component.' },
  { path: '/installation', label: 'Installation', icon: 'download', group: 'Reference', description: 'Install the package, import the styles and use components.' },
  { path: '/quality', label: 'Testing and QA', icon: 'shield-check', group: 'Reference', description: 'The quality gates every change passes, and how to run them.' },
  { path: '/changelog', label: 'Changelog', icon: 'clock', group: 'Reference', description: 'Notable changes, newest first.' },
  { path: '/gallery', label: 'Gallery', icon: 'clipboard', group: 'More examples', description: 'The reference screenshot rebuilt from live components.' },
  { path: '/playground', label: 'Playground', icon: 'edit', group: 'More examples', description: 'Change props with controls and copy the resulting JSX.' },
  { path: '/forms', label: 'Forms', icon: 'mail', group: 'More examples', description: 'A complete form with accessible validation and an error summary.' },
  { path: '/data', label: 'Data visualisation', icon: 'chart-bar', group: 'More examples', description: 'Animated charts with data-table alternatives and in-cell progress.' },
  { path: '/navigation', label: 'Navigation', icon: 'menu', group: 'More examples', description: 'Sidebar, tabs, menus, pagination and the command palette.' },
  { path: '/modals', label: 'Modals', icon: 'archive', group: 'More examples', description: 'Modal and confirmation dialog behaviour, focus management and keyboard use.' },
];

export const routeGroups: RouteGroup[] = ['Guide', 'Library', 'Reference', 'More examples'];

const parse = () => window.location.hash.replace(/^#/, '').split('?')[0] || '/';

export function useHashRoute(): string {
  const [path, setPath] = useState(parse);
  useEffect(() => {
    const on = () => setPath(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return path;
}
