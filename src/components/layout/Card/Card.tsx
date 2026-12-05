import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { Typography } from '@/components/typography/Typography';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'li';
  elevation?: 'flat' | 'raised';
  /** The whole card is a click or link target (for example through a stretched link): it lifts on hover and focus. */
  interactive?: boolean;
}

/** Grouped content. Compose with CardHeader, CardBody and CardFooter. */
export function Card({ as: Tag = 'div', elevation = 'flat', interactive = false, className, ...rest }: CardProps) {
  return <Tag {...rest} className={cx('eds-card', elevation === 'raised' && 'eds-card--raised', interactive && 'eds-card--interactive', className)} />;
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Heading level for the title, chosen from document structure. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Trailing controls such as an IconButton or Dropdown. */
  actions?: ReactNode;
}

export function CardHeader({ title, subtitle, headingLevel = 3, actions, className, ...rest }: CardHeaderProps) {
  return (
    <div {...rest} className={cx('eds-card-header', className)}>
      <div className="eds-card-heading">
        <Typography variant="heading-xl" as={`h${headingLevel}`}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body-sm" tone="muted">
            {subtitle}
          </Typography>
        )}
      </div>
      {actions && <div className="eds-card-actions">{actions}</div>}
    </div>
  );
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx('eds-card-body', className)} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx('eds-card-footer', className)} />;
}
