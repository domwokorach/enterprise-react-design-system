import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Dropdown, type DropdownItem } from './Dropdown.js';

const items = (spies: Record<string, () => void> = {}): DropdownItem[] => [
  { id: 'edit', label: 'Edit', onSelect: spies.edit },
  { id: 'copy', label: 'Copy', onSelect: spies.copy, separatorBefore: true },
  { id: 'lock', label: 'Locked', disabled: true, onSelect: spies.lock },
  { id: 'del', label: 'Delete', tone: 'danger', icon: 'close', onSelect: spies.del },
];

describe('Dropdown', () => {
  it('opens to the first item with Enter/click and has no axe violations', async () => {
    const user = userEvent.setup();
    render(<Dropdown items={items()}>Actions</Dropdown>);
    const trigger = screen.getByRole('button', { name: /Actions/ });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    await user.click(trigger);
    expect(screen.getByRole('menu', { name: /Actions/ })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await expectNoAxeViolations(document.body);
  });

  it('opens with ArrowDown on the first item and ArrowUp on the last', async () => {
    const user = userEvent.setup();
    render(<Dropdown items={items()}>Actions</Dropdown>);
    screen.getByRole('button', { name: /Actions/ }).focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await user.keyboard('{Escape}');
    await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    screen.getByRole('button', { name: /Actions/ }).focus();
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('moves with arrows, Home/End and type-ahead', async () => {
    const user = userEvent.setup();
    render(<Dropdown items={items()}>Actions</Dropdown>);
    await user.click(screen.getByRole('button', { name: /Actions/ }));
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Copy' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await user.keyboard('d');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('runs onSelect, closes and restores focus; disabled items do nothing', async () => {
    const user = userEvent.setup();
    const copy = vi.fn();
    const lock = vi.fn();
    render(<Dropdown items={items({ copy, lock })}>Actions</Dropdown>);
    await user.click(screen.getByRole('button', { name: /Actions/ }));
    await user.click(screen.getByRole('menuitem', { name: 'Locked' }));
    expect(lock).not.toHaveBeenCalled();
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.click(screen.getByRole('menuitem', { name: 'Copy' }));
    expect(copy).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: /Actions/ })).toHaveFocus();
    await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('closes on Tab, outside press, and trigger toggle', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Outside</button>
        <Dropdown items={items()}>Actions</Dropdown>
      </>,
    );
    const trigger = screen.getByRole('button', { name: /Actions/ });
    await user.click(trigger);
    await user.keyboard('{Tab}');
    await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    await user.click(trigger);
    await user.click(trigger);
    await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('supports an icon-only trigger with a label and a custom menu label', async () => {
    const user = userEvent.setup();
    render(<Dropdown items={items()} triggerIcon="menu" triggerLabel="More" menuLabel="Row actions" align="end" />);
    await user.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByRole('menu', { name: 'Row actions' })).toHaveClass('eds-dropdown-menu--end');
  });
});
