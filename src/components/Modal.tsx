import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react';
import { cx } from '../internal/utils.js';
import { IconButton } from './Button.js';

export interface ModalFrameProps {
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  descriptionId?: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
}

/** Header / body / footer layout shared by Modal, Dialog and static previews. */
export function ModalFrame({ title, titleId, description, descriptionId, children, footer, onClose, closeLabel = 'Close dialog' }: ModalFrameProps) {
  return (
    <>
      <header className="eds-modal-header">
        <h2 id={titleId}>{title}</h2>
        {onClose && <IconButton icon="close" label={closeLabel} onClick={onClose} />}
      </header>
      <div className="eds-modal-body">
        {description && <p id={descriptionId} className="eds-modal-description">{description}</p>}
        {children}
      </div>
      {footer && <footer className="eds-modal-footer">{footer}</footer>}
    </>
  );
}

export interface ModalProps {
  open: boolean;
  title: string;
  /** Short description announced after the title. */
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** Called on Escape, the close button, or a backdrop click. Set `open` to false in response. */
  onClose: () => void;
  size?: 'sm' | 'md' | 'lg';
  closeOnBackdrop?: boolean;
  /** Element to focus on open. Defaults to the first focusable element. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  role?: 'dialog' | 'alertdialog';
  className?: string;
}

/**
 * Modal built on the native `<dialog>` element and `showModal()`: the rest of the page becomes inert,
 * focus is contained, Escape closes, and focus returns to the opener. Content is mounted only while open.
 */
export function Modal({ open, title, description, children, footer, onClose, size = 'md', closeOnBackdrop = true, initialFocusRef, role = 'dialog', className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const downOnBackdrop = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      initialFocusRef?.current?.focus();
    } else if (!open && el.open) el.close();
  }, [open, initialFocusRef]);

  return (
    // Backdrop click is a pointer convenience; keyboard users close with Escape or the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      role={role}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cx('eds-modal', `eds-modal--${size}`, className)}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => { downOnBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => {
        if (closeOnBackdrop && downOnBackdrop.current && e.target === e.currentTarget) onClose();
        downOnBackdrop.current = false;
      }}
    >
      {open && (
        <ModalFrame title={title} titleId={titleId} description={description} descriptionId={descriptionId} footer={footer} onClose={onClose}>
          {children}
        </ModalFrame>
      )}
    </dialog>
  );
}
