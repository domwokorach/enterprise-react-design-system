import type { Decorator, Preview } from '@storybook/react';
import { MotionProvider, ToastProvider, type MotionPreference } from '../src';
import '../src/styles.css';
import './preview.css';

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme as 'light' | 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  return <Story />;
};

/** Motion preference comes from the toolbar so every story can be checked with reduced motion. */
const withMotion: Decorator = (Story, context) => (
  <MotionProvider persist={false} defaultPreference={context.globals.motion as MotionPreference} key={context.globals.motion as string}>
    <ToastProvider>
      <Story />
    </ToastProvider>
  </MotionProvider>
);

const preview: Preview = {
  decorators: [withTheme, withMotion],
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: 'Motion preference',
      toolbar: {
        title: 'Motion',
        icon: 'transfer',
        items: [
          { value: 'system', title: 'Follow system' },
          { value: 'full', title: 'Full motion' },
          { value: 'reduced', title: 'Reduced motion' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', motion: 'system' },
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i }, expanded: true },
    a11y: { config: { rules: [] } },
    viewport: {
      viewports: {
        mobile: { name: 'Mobile (390)', styles: { width: '390px', height: '844px' } },
        tablet: { name: 'Tablet (768)', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'Desktop (1280)', styles: { width: '1280px', height: '800px' } },
      },
    },
    options: { storySort: { order: ['Welcome', 'Guidelines', 'Foundations', 'Components', 'Motion Design', 'Gallery'] } },
  },
};
export default preview;
