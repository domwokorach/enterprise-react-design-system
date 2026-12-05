import { useEffect, useState } from 'react';
import type { IconName } from '../src';

export interface RouteDef {
  path: string;
  label: string;
  icon: IconName;
  description: string;
}

export const routes: RouteDef[] = [
  { path: '/', label: 'Overview', icon: 'home', description: 'A dashboard of the design system: components, tokens and status.' },
  { path: '/gallery', label: 'Gallery', icon: 'clipboard', description: 'The reference screenshot rebuilt from live components.' },
  { path: '/components', label: 'Components', icon: 'folder', description: 'Every component with live, keyboard-operable examples. Search by name or keyword.' },
  { path: '/playground', label: 'Playground', icon: 'edit', description: 'Change props with controls and copy the resulting JSX.' },
  { path: '/typography', label: 'Typography', icon: 'document', description: 'Type styles generated from the typography tokens.' },
  { path: '/colors', label: 'Colors', icon: 'tag', description: 'Primitive palettes and semantic colours for the active theme.' },
  { path: '/tokens', label: 'Token inspector', icon: 'search', description: 'Search every design token with its CSS variable and light/dark values.' },
  { path: '/forms', label: 'Forms', icon: 'mail', description: 'A complete form with accessible validation and an error summary.' },
  { path: '/modals', label: 'Modals', icon: 'archive', description: 'Modal and confirmation dialog behaviour, focus management and keyboard use.' },
];

const parse = () => (window.location.hash.replace(/^#/, '').split('?')[0] || '/');

export function useHashRoute(): string {
  const [path, setPath] = useState(parse);
  useEffect(() => {
    const on = () => setPath(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return path;
}
