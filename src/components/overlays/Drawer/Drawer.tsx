import { useId, useRef, type ReactNode, type RefObject } from 'react';
import { cx } from '@/utils/cx';
import { useNativeDialog } from '@/hooks/useNativeDialog';
import { ModalFrame } from '@/components/overlays/Modal';

export interface DrawerProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
  side?: 'start' | 'end';
  closeOnBackdrop?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

/** Side panel on the native `<dialog>` (modal: focus contained, Escape closes). Slides from its edge with CSS; opacity only under reduced motion. */
export function Drawer({ open, title, description, children, footer, onClose, side = 'end', closeOnBackdrop = true, initialFocusRef, className }: DrawerProps) {
  const { ref, present, onTransitionEnd } = useNativeDialog(open, initialFocusRef);
  const titleId = useId();
  const descriptionId = useId();
  const downOnBackdrop = useRef(false);
  return (
    // Backdrop click is a pointer convenience; keyboard users close with Escape or the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cx('eds-drawer', `eds-drawer--${side}`, className)}
      onTransitionEnd={onTransitionEnd}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => {
        downOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (closeOnBackdrop && downOnBackdrop.current && e.target === e.currentTarget) onClose();
        downOnBackdrop.current = false;
      }}
    >
      {present && (
        <div className="eds-drawer-panel">
          <ModalFrame title={title} titleId={titleId} description={description} descriptionId={descriptionId} footer={footer} onClose={onClose} closeLabel="Close panel">
            {children}
          </ModalFrame>
        </div>
      )}
    </dialog>
  );
}
