import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Drawer } from '@/components/overlays/Drawer';
import { Modal } from './Modal.js';

// jsdom has no modal <dialog> support; model the open state the way the platform exposes it.
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
});
afterEach(() => vi.useRealTimers());

describe.each([
  ['Modal', (p: { open: boolean; onClose: () => void; [k: string]: unknown }) => <Modal title="Confirm" {...p} />],
  ['Drawer', (p: { open: boolean; onClose: () => void; [k: string]: unknown }) => <Drawer title="Confirm" {...p} />],
])('%s', (_name, ui) => {
  it('opens as a modal dialog named by its title and description', () => {
    render(ui({ open: true, onClose: () => {}, description: 'Are you sure?', footer: <button type="button">OK</button>, children: 'Body' }));
    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleDescription('Are you sure?');
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument();
  });

  it('closes through the close button, Escape (cancel) and a backdrop press', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(ui({ open: true, onClose }));
    await user.click(screen.getByRole('button', { name: /^Close/ }));
    expect(onClose).toHaveBeenCalledTimes(1);
    const dialog = screen.getByRole('dialog');
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(2);
    fireEvent.mouseDown(dialog);
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('ignores a press that started inside the dialog and ends on the backdrop, and honours closeOnBackdrop=false', () => {
    const onClose = vi.fn();
    const { rerender } = render(ui({ open: true, onClose, children: <span>inner</span> }));
    fireEvent.mouseDown(screen.getByText('inner'));
    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();
    rerender(ui({ open: true, onClose, closeOnBackdrop: false }));
    fireEvent.mouseDown(screen.getByRole('dialog'));
    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes the native dialog and unmounts content after the exit transition', () => {
    const { rerender } = render(ui({ open: true, onClose: () => {}, children: 'Body' }));
    const dialog = screen.getByRole('dialog');
    rerender(ui({ open: false, onClose: () => {}, children: 'Body' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(dialog).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Body')).toBeInTheDocument();
    fireEvent(dialog, Object.assign(new Event('transitionend', { bubbles: true }), { propertyName: 'opacity' }));
    expect(screen.queryByText('Body')).not.toBeInTheDocument();
  });

  it('falls back to a timer when no transition runs', () => {
    vi.useFakeTimers();
    const { rerender } = render(ui({ open: true, onClose: () => {}, children: 'Body' }));
    rerender(ui({ open: false, onClose: () => {}, children: 'Body' }));
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.queryByText('Body')).not.toBeInTheDocument();
  });

  it('focuses the requested element on open', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      ui({
        open: true,
        onClose: () => {},
        initialFocusRef: ref,
        children: (
          <button type="button" ref={ref}>
            First
          </button>
        ),
      }),
    );
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
  });
});

describe('Modal specifics', () => {
  it('supports alertdialog and size classes; Drawer supports side', () => {
    const { rerender } = render(<Modal open title="Danger" onClose={() => {}} role="alertdialog" size="sm" />);
    expect(screen.getByRole('alertdialog')).toHaveClass('eds-modal--sm');
    rerender(<Drawer open title="Side" onClose={() => {}} side="start" />);
    expect(screen.getByRole('dialog')).toHaveClass('eds-drawer--start');
  });
});
