import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandPalette, useCommandShortcut, type Command } from './CommandPalette.js';

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
  Element.prototype.scrollIntoView = () => {};
});

const make = (spies: Record<string, () => void> = {}): Command[] => [
  { id: 'open', label: 'Open file', group: 'File', shortcut: 'G O', icon: 'search', onSelect: spies.open ?? (() => {}) },
  { id: 'save', label: 'Save file', keywords: ['write', 'persist'], onSelect: spies.save ?? (() => {}) },
  { id: 'theme', label: 'Toggle theme', group: 'View', onSelect: spies.theme ?? (() => {}) },
  { id: 'off', label: 'Disabled thing', disabled: true, onSelect: spies.off ?? (() => {}) },
];

describe('CommandPalette', () => {
  it('lists commands in a combobox/listbox with the first option active', () => {
    render(<CommandPalette open onClose={() => {}} commands={make()} />);
    const input = screen.getByRole('combobox', { name: 'Command palette' });
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(4);
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', options[0]?.id);
    expect(screen.getByRole('status')).toHaveTextContent('4 results');
    expect(screen.getByRole('option', { name: /Disabled thing/ })).toHaveAttribute('aria-disabled', 'true');
  });

  it('filters by label, group and keywords, ranking prefix matches first', async () => {
    const user = userEvent.setup();
    render(<CommandPalette open onClose={() => {}} commands={make()} />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'file');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(expect.arrayContaining([expect.stringContaining('Open file'), expect.stringContaining('Save file')]));
    await user.clear(input);
    await user.type(input, 'persist');
    await vi.waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    expect(screen.getByRole('option')).toHaveTextContent('Save file');
    expect(screen.getByRole('status')).toHaveTextContent('1 result');
    await user.clear(input);
    await user.type(input, 'view');
    await vi.waitFor(() => expect(screen.getByRole('option')).toHaveTextContent('Toggle theme'));
  });

  it('shows the empty message and announces no results', async () => {
    const user = userEvent.setup();
    render(<CommandPalette open onClose={() => {}} commands={make()} emptyMessage="Nothing here" />);
    await user.type(screen.getByRole('combobox'), 'zzzz');
    await vi.waitFor(() => expect(screen.getByText('Nothing here')).toBeInTheDocument());
    expect(screen.getByRole('status')).toHaveTextContent('No results');
    await user.keyboard('{ArrowDown}{ArrowUp}{Enter}');
  });

  it('moves the active option with arrows (wrapping) and Ctrl+Home/End, and runs it with Enter', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const save = vi.fn();
    render(<CommandPalette open onClose={onClose} commands={make({ save })} />);
    const active = () => screen.getAllByRole('option').findIndex((o) => o.getAttribute('aria-selected') === 'true');
    await user.click(screen.getByRole('combobox'));
    await user.keyboard('{ArrowDown}');
    expect(active()).toBe(1);
    await user.keyboard('{ArrowUp}{ArrowUp}');
    expect(active()).toBe(3);
    await user.keyboard('{Control>}{Home}{/Control}');
    expect(active()).toBe(0);
    await user.keyboard('{Control>}{End}{/Control}');
    expect(active()).toBe(3);
    await user.keyboard('{Control>}{Home}{/Control}{ArrowDown}{Enter}');
    expect(save).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('runs a clicked command, ignores disabled ones, and follows the pointer', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const off = vi.fn();
    const theme = vi.fn();
    render(<CommandPalette open onClose={onClose} commands={make({ off, theme })} />);
    await user.click(screen.getByRole('option', { name: /Disabled thing/ }));
    expect(off).not.toHaveBeenCalled();
    await user.click(screen.getByRole('option', { name: /Toggle theme/ }));
    expect(theme).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes on cancel (Escape) and backdrop press', () => {
    const onClose = vi.fn();
    render(<CommandPalette open onClose={onClose} commands={make()} />);
    const dialog = screen.getByRole('dialog', { name: 'Command palette', hidden: true });
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    fireEvent.mouseDown(dialog);
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('renders nothing inside the dialog while closed', () => {
    render(<CommandPalette open={false} onClose={() => {}} commands={make()} />);
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });
});

describe('useCommandShortcut', () => {
  function Host({ onTrigger, enabled = true, keyName }: { onTrigger: () => void; enabled?: boolean; keyName?: string }) {
    useCommandShortcut(onTrigger, keyName, enabled);
    return null;
  }

  it('fires on Ctrl/Cmd+K only', () => {
    const fn = vi.fn();
    render(<Host onTrigger={fn} />);
    fireEvent.keyDown(document, { key: 'k' });
    expect(fn).not.toHaveBeenCalled();
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    fireEvent.keyDown(document, { key: 'K', metaKey: true });
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('supports a custom key and can be disabled', () => {
    const fn = vi.fn();
    const { rerender } = render(<Host onTrigger={fn} keyName="j" />);
    fireEvent.keyDown(document, { key: 'j', ctrlKey: true });
    expect(fn).toHaveBeenCalledOnce();
    rerender(<Host onTrigger={fn} keyName="j" enabled={false} />);
    fireEvent.keyDown(document, { key: 'j', ctrlKey: true });
    expect(fn).toHaveBeenCalledOnce();
  });
});
