import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToastProvider, useToast, type ToastOptions } from './Toast.js';

function Harness({ options }: { options: ToastOptions }) {
  const { toast, dismiss } = useToast();
  return (
    <>
      <button type="button" onClick={() => toast(options)}>
        show
      </button>
      <button type="button" onClick={() => dismiss()}>
        clear
      </button>
    </>
  );
}
const cards = () => Array.from(document.querySelectorAll('.eds-toast'));
const setup = (options: ToastOptions) =>
  render(
    <ToastProvider>
      <Harness options={options} />
    </ToastProvider>,
  );

describe('Toast', () => {
  it('throws when used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Harness options={{ title: 'x' }} />)).toThrow(/ToastProvider/);
  });

  it('announces polite toasts in the polite live region and negative toasts in the assertive one', async () => {
    const user = userEvent.setup();
    const { unmount } = setup({ title: 'Saved', description: 'All changes stored' });
    await user.click(screen.getByText('show'));
    await vi.waitFor(() => expect(document.querySelector('[aria-live="polite"]')).toHaveTextContent('Saved. All changes stored'));
    unmount();

    setup({ title: 'Failed', tone: 'negative' });
    await user.click(screen.getByText('show'));
    await vi.waitFor(() => expect(document.querySelector('[aria-live="assertive"]')).toHaveTextContent('Failed'));
  });

  it('keeps only the latest four toasts', async () => {
    const user = userEvent.setup();
    setup({ title: 'Note', duration: 0 });
    for (let i = 0; i < 6; i++) await user.click(screen.getByText('show'));
    await vi.waitFor(() => expect(cards()).toHaveLength(4));
  });

  it('auto-dismisses after the duration', async () => {
    const user = userEvent.setup();
    setup({ title: 'Note', duration: 300 });
    await user.click(screen.getByText('show'));
    await vi.waitFor(() => expect(cards()).toHaveLength(1));
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });
  });

  it('keeps toasts with an action until dismissed, runs the action and dismisses', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    setup({ title: 'Deleted', action: { label: 'Undo', onSelect } });
    await user.click(screen.getByText('show'));
    await new Promise((r) => setTimeout(r, 400));
    expect(cards()).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onSelect).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });
  });

  it('pauses auto-dismiss while hovered and resumes afterwards', async () => {
    const user = userEvent.setup();
    setup({ title: 'Hover me', duration: 400 });
    await user.click(screen.getByText('show'));
    const item = cards()[0] as HTMLElement;
    await user.hover(item);
    await new Promise((r) => setTimeout(r, 700));
    expect(cards()).toHaveLength(1);
    await user.unhover(item);
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });
  });

  it('dismisses with the close button, with Escape, and with dismiss()', async () => {
    const user = userEvent.setup();
    setup({ title: 'Closable', duration: 0 });
    await user.click(screen.getByText('show'));
    await user.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });

    await user.click(screen.getByText('show'));
    screen.getByRole('button', { name: 'Dismiss notification' }).focus();
    await user.keyboard('{Escape}');
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });

    await user.click(screen.getByText('show'));
    await user.click(screen.getByText('clear'));
    await vi.waitFor(() => expect(cards()).toHaveLength(0), { timeout: 3000 });
  });
});
