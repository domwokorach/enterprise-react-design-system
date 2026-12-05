import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { Icon } from '@/icons/Icon';
import { IconButton } from '@/components/actions/Button';
import { toneIcons, type Tone } from '@/components/feedback/Message';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: Tone;
  title?: ReactNode;
  children: ReactNode;
  /** Shows a dismiss button and calls this when pressed. */
  onDismiss?: () => void;
  dismissLabel?: string;
  /** Actions such as a Button, rendered below the text. */
  actions?: ReactNode;
}

/**
 * Prominent, announced feedback. Negative alerts use `role="alert"` (assertive);
 * other tones use `role="status"` (polite). Render it when the event occurs, or keep an empty live region mounted.
 */
export function Alert({ tone = 'info', title, children, onDismiss, dismissLabel = 'Dismiss', actions, className, ...rest }: AlertProps) {
  return (
    <div {...rest} role={tone === 'negative' ? 'alert' : 'status'} className={cx('eds-alert', `eds-alert--${tone}`, className)}>
      <Icon name={toneIcons[tone]} size={18} />
      <div className="eds-alert-content">
        {title && <strong className="eds-alert-title">{title}</strong>}
        <div className="eds-alert-body">{children}</div>
        {actions && <div className="eds-alert-actions">{actions}</div>}
      </div>
      {onDismiss && <IconButton icon="close" label={dismissLabel} size="sm" onClick={onDismiss} />}
    </div>
  );
}
