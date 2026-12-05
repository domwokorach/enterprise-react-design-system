import { cx } from '@/utils/cx';
import type { BrandLogoProps } from './BrandLogo.types';
import styles from './BrandLogo.module.css';

/** Intrinsic pixel sizes of the shipped artwork. They reserve space before the image loads, so nothing shifts. */
const FULL = { width: 800, height: 256 } as const;
const ICON = { width: 512, height: 512 } as const;

/** Works under any `base` (local, GitHub Pages sub-path, Vercel, Storybook) because it is built from Vite's BASE_URL. */
function defaultAssetBase(): string {
  const base = import.meta.env?.BASE_URL ?? '/';
  return `${base.endsWith('/') ? base : `${base}/`}brand/`;
}

/**
 * The official Enterprise Design System logo as a link to the homepage. This is the only place the brand artwork is
 * rendered; navigation, headers and Storybook all use it. The images are decorative: the link carries the accessible name.
 */
export function BrandLogo({ theme = 'auto', size = 'md', collapsed = false, className, href = '#/', onNavigate, label = 'Enterprise Design System home', assetBase }: BrandLogoProps) {
  const base = assetBase ? (assetBase.endsWith('/') ? assetBase : `${assetBase}/`) : defaultAssetBase();
  const dims = collapsed ? ICON : FULL;
  const file = (variant: 'light' | 'dark') => `${base}${collapsed ? (variant === 'dark' ? 'brand-icon-dark' : 'brand-icon') : `logo-${variant}`}.png`;
  const image = (variant: 'light' | 'dark') => (
    <img
      key={variant}
      className={cx(styles.image, collapsed && styles.icon, theme === 'auto' && (variant === 'dark' ? styles.autoDark : styles.autoLight))}
      src={file(variant)}
      width={dims.width}
      height={dims.height}
      alt=""
      decoding="async"
      draggable={false}
      data-variant={variant}
    />
  );
  return (
    <a
      className={cx(styles.root, styles[size], collapsed && styles.collapsed, className)}
      href={href}
      aria-label={label}
      data-brand-logo=""
      data-size={size}
      data-collapsed={collapsed || undefined}
      onClick={onNavigate}
    >
      {theme === 'auto' ? [image('light'), image('dark')] : image(theme)}
    </a>
  );
}
