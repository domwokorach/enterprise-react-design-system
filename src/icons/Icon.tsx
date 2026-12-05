import type { SVGAttributes } from 'react';
import { cx } from '@/utils/cx';

const paths = {
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-10v.1',
  'alert-circle': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 7v6m0 3v.1',
  warning: 'M10.3 4.2 2.5 18a1.5 1.5 0 0 0 1.3 2.2h16.4a1.5 1.5 0 0 0 1.3-2.2L13.7 4.2a2 2 0 0 0-3.4 0ZM12 9v4m0 3v.1',
  check: 'm5 12 4 4L19 6',
  message: 'M4 4h16v12h-7l-5 4v-4H4zM8 8h8m-8 4h6',
  close: 'm6 6 12 12M18 6 6 18',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2z',
  file: 'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  bell: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4',
  home: 'm3 10 9-7 9 7v11h-6v-7H9v7H3z',
  folder: 'M3 6h7l2 2h9v12H3z',
  copy: 'M8 8h13v13H8zM3 16V3h13',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  edit: 'm4 16-1 5 5-1L20 8l-4-4zM14 6l4 4',
  logout: 'M11 4H4v16h7m3-12 5 4-5 4m-5-4h10',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
  tag: 'M3 3h9l9 9-9 9-9-9zM8 8h.1',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
  clipboard: 'M8 5H5v16h14V5h-3M8 3h8v5H8z',
  people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3zm15-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2',
  archive: 'M3 4h18v5H3zM5 9v11h14V9m-10 4h6',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9 9a3 3 0 1 1 4 3c-1 1-1 1-1 2m0 3v.1',
  document: 'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
  thumb: 'M7 11v10H3V11zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2l-1.5 7a2 2 0 0 1-2 1.5H7',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-up': 'm6 15 6-6 6 6',
  'chevron-left': 'm15 6-6 6 6 6',
  'chevron-right': 'm9 6 6 6-6 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  'arrow-up': 'M12 19V5m-6 6 6-6 6 6',
  'arrow-down': 'M12 5v14m-6-6 6 6 6-6',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  name: IconName;
  /** Pixel size (width and height). */
  size?: number;
  /** Accessible name. Omit for decorative icons, which are hidden from assistive technology. */
  label?: string;
}

/** 24px line icon that inherits `currentColor`. Decorative unless `label` is set. */
export function Icon({ name, size = 16, label, className, ...rest }: IconProps) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const, focusable: false as const };
  return (
    <svg
      {...rest}
      {...a11y}
      className={cx('eds-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
