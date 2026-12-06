/**
 * Maps each animated component named in the design brief to what the library actually ships. Animation is built into the core
 * components (so there is one implementation of each, not a plain and an "Animated" copy). Optional effects stay in the isolated
 * `./effects` entry. `animatedCoverage.test.ts` checks that every identifier here is a real export.
 */
export type CoverageStatus = 'core' | 'effects' | 'not-provided';

export interface AnimatedCoverage {
  requested: string;
  status: CoverageStatus;
  /** Real export names. Empty when `not-provided`. */
  exports: string[];
  /** Where to see it in this portal. */
  demo?: string;
  note: string;
}

export const animatedCoverage: AnimatedCoverage[] = [
  { requested: 'AnimatedIcon', status: 'core', exports: ['AnimatedIcon'], demo: '#/animated', note: 'Dedicated component in src/animated. Rotates or cross-fades between two glyphs.' },
  { requested: 'AnimatedButton', status: 'core', exports: ['Button', 'IconButton'], demo: '#/animated', note: 'Press scale and loading state are built into Button.' },
  {
    requested: 'AnimatedNumber',
    status: 'effects',
    exports: ['NumberTicker'],
    demo: '#/components',
    note: 'Optional, from the isolated ./effects entry. Shows the final value immediately under reduced motion.',
  },
  { requested: 'AnimatedCounter', status: 'effects', exports: ['NumberTicker'], note: 'Same implementation as AnimatedNumber. No second component.' },
  { requested: 'AnimatedTabs', status: 'core', exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'], demo: '#/animated', note: 'The selection indicator slides between tabs.' },
  { requested: 'AnimatedList', status: 'core', exports: ['SortableList'], demo: '#/animated', note: 'Animated reordering by drag or keyboard with announcements.' },
  { requested: 'AnimatedText', status: 'effects', exports: ['AnimatedGradientText'], note: 'Decorative only, from ./effects. No core animated text component is provided.' },
  { requested: 'AnimatedCard', status: 'core', exports: ['Card'], demo: '#/animated', note: 'Card interactive lifts on hover and focus.' },
  {
    requested: 'AnimatedAccordion',
    status: 'core',
    exports: ['Accordion', 'AccordionItem'],
    demo: '#/animated',
    note: 'Height and opacity transition. Height changes instantly under reduced motion.',
  },
  { requested: 'AnimatedTooltip', status: 'core', exports: ['Tooltip'], demo: '#/animated', note: 'Delayed fade that comes from motion tokens.' },
  { requested: 'AnimatedPopover', status: 'core', exports: ['Popover'], demo: '#/animated', note: 'Anchored, non-modal, with managed focus.' },
  { requested: 'AnimatedDialog', status: 'core', exports: ['Modal', 'Dialog'], demo: '#/modals', note: 'CSS transitions on the native dialog in the top layer.' },
  { requested: 'AnimatedDrawer', status: 'core', exports: ['Drawer'], demo: '#/animated', note: 'Slides from the edge. Opacity only under reduced motion.' },
  { requested: 'AnimatedProgress', status: 'core', exports: ['Progress', 'CircularProgress'], demo: '#/animated', note: 'Transform-based fill, ring and indeterminate bar.' },
  { requested: 'AnimatedNotification', status: 'core', exports: ['ToastProvider', 'useToast'], demo: '#/animated', note: 'The stack reflows with layout animation. Hover or focus pauses the timer.' },
  { requested: 'AnimatedSkeleton', status: 'core', exports: ['Skeleton', 'Spinner'], demo: '#/animated', note: 'Shimmer is paused or static under reduced motion.' },
  { requested: 'AnimatedChart', status: 'core', exports: ['BarChart', 'LineChart'], demo: '#/data', note: 'Draw and stagger animation, with a data-table alternative.' },
];
