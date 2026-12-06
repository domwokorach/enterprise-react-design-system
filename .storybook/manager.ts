import { addons } from 'storybook/manager-api';
import { darkTheme, lightTheme } from './brand';

// The manager follows the operating system. Stories have their own Theme toolbar (see preview.tsx).
const dark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

addons.setConfig({
  theme: dark ? darkTheme : lightTheme,
  sidebar: { showRoots: true },
});
