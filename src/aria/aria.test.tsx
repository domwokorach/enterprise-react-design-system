import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Calendar, ComboBox, DatePicker } from './index.js';
import { expectNoAxeViolations } from '@tests/fixtures/axe';

const options = [
  { id: 'uk', label: 'United Kingdom' },
  { id: 'us', label: 'United States' },
  { id: 'fr', label: 'France' },
  { id: 'de', label: 'Germany', disabled: true },
];

describe('ComboBox', () => {
  it('filters as you type and selects with the keyboard', async () => {
    const onChange = vi.fn();
    render(<ComboBox label="Country" options={options} onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Country' });
    await userEvent.click(input);
    await userEvent.keyboard('unit');
    const list = await screen.findByRole('listbox');
    expect(
      within(list)
        .getAllByRole('option')
        .map((o) => o.textContent),
    ).toEqual(['United Kingdom', 'United States']);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('us');
    expect(input).toHaveValue('United States');
  });

  it('closes on Escape and shows the empty state when nothing matches', async () => {
    render(<ComboBox label="Country" options={options} emptyLabel="Nothing found" />);
    const input = screen.getByRole('combobox');
    await userEvent.click(input);
    await userEvent.keyboard('zzz');
    expect(await screen.findByText('Nothing found')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('reports errors through the accessible description', async () => {
    render(<ComboBox label="Country" options={options} helperText="Where you live" error="Pick a country" />);
    const input = screen.getByRole('combobox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(/Pick a country/);
  });

  it('has no axe violations', async () => {
    const { container } = render(<ComboBox label="Country" options={options} helperText="Where you live" />);
    await expectNoAxeViolations(container);
  });
});

describe('DatePicker and Calendar', () => {
  it('shows the value as editable, labelled segments', () => {
    render(<DatePicker label="Start date" defaultValue="2026-03-14" />);
    const group = screen.getByRole('group', { name: /Start date/ });
    expect(within(group).getAllByRole('spinbutton').length).toBe(3);
  });

  it('opens a calendar, navigates with the keyboard and selects a day', async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Start date" defaultValue="2026-03-14" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: /Open Start date calendar/ }));
    const grid = await screen.findByRole('grid');
    expect(grid).toBeInTheDocument();
    const selected = within(grid).getByRole('button', { name: /14 March 2026|March 14, 2026/ });
    expect(selected).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('2026-03-15');
  });

  it('disables dates outside min and max', () => {
    render(<Calendar label="Booking" defaultValue="2026-03-14" min="2026-03-10" max="2026-03-20" />);
    const grid = screen.getByRole('grid');
    const cells = within(grid).getAllByRole('button');
    expect(cells.some((c) => c.getAttribute('aria-disabled') === 'true')).toBe(true);
  });

  it('has no axe violations (calendar and field)', async () => {
    const { container } = render(
      <>
        <Calendar label="Booking" defaultValue="2026-03-14" />
        <DatePicker label="Start date" />
      </>,
    );
    await expectNoAxeViolations(container);
  });
});
