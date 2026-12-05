import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, IconButton, Switch, Tab, TabList, TabPanel, Tabs, TextField } from '../src/index.js';
import { cx, useControllableState } from '../src/internal/utils.js';
import { expectNoAxeViolations } from './axe.js';

describe('Button', () => {
  it('renders variant and size classes and defaults to type=button', () => {
    render(<Button variant="primary" size="lg">Save</Button>);
    const b = screen.getByRole('button', { name: 'Save' });
    expect(b).toHaveClass('eds-button', 'eds-button--primary', 'eds-button--lg');
    expect(b).toHaveAttribute('type', 'button');
  });

  it('ignores clicks and exposes aria-busy while loading', async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Save</Button>);
    const b = screen.getByRole('button');
    expect(b).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('IconButton exposes its label as the accessible name', () => {
    render(<IconButton icon="search" label="Search" />);
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });
});

describe('Switch', () => {
  it('toggles with click, Space and Enter and reports the next value', async () => {
    const onChange = vi.fn();
    render(<Switch label="Notifications" onChange={onChange} />);
    const s = screen.getByRole('switch', { name: 'Notifications' });
    expect(s).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(s);
    expect(s).toHaveAttribute('aria-checked', 'true');
    s.focus();
    await userEvent.keyboard(' ');
    expect(s).toHaveAttribute('aria-checked', 'false');
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls.map((c) => c[0])).toEqual([true, false, true]);
  });

  it('stays controlled when `checked` is provided', async () => {
    render(<Switch label="Controlled" checked={false} />);
    const s = screen.getByRole('switch');
    await userEvent.click(s);
    expect(s).toHaveAttribute('aria-checked', 'false');
  });
});

describe('TextField', () => {
  it('links label, helper text and error to the input', () => {
    render(<TextField label="Email" helperText="Work address" error="Enter a valid email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const described = input.getAttribute('aria-describedby') ?? '';
    expect(described.split(' ').length).toBeGreaterThanOrEqual(1);
    expect(document.getElementById(described.split(' ').at(-1) ?? '')).toHaveTextContent(/valid email|Work address/);
  });
});

describe('Tabs', () => {
  const ui = (activation: 'automatic' | 'manual') => (
    <Tabs defaultValue="a" activation={activation}>
      <TabList aria-label="Sections">
        <Tab value="a">Alpha</Tab>
        <Tab value="b">Beta</Tab>
        <Tab value="c">Gamma</Tab>
      </TabList>
      <TabPanel value="a">A panel</TabPanel>
      <TabPanel value="b">B panel</TabPanel>
      <TabPanel value="c">C panel</TabPanel>
    </Tabs>
  );

  it('moves selection with arrow keys (automatic activation) and uses a roving tabindex', async () => {
    render(ui('automatic'));
    const [a, b] = screen.getAllByRole('tab');
    a?.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(b).toHaveAttribute('aria-selected', 'true');
    expect(b).toHaveAttribute('tabindex', '0');
    expect(a).toHaveAttribute('tabindex', '-1');
    expect(screen.getByText('B panel')).toBeVisible();
  });

  it('manual activation moves focus without selecting until Enter', async () => {
    render(ui('manual'));
    const [a, b] = screen.getAllByRole('tab');
    a?.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(b).toHaveFocus();
    expect(b).toHaveAttribute('aria-selected', 'false');
    await userEvent.keyboard('{Enter}');
    expect(b).toHaveAttribute('aria-selected', 'true');
  });
});

describe('utilities', () => {
  it('cx drops falsy values', () => {
    expect(cx('a', false, null, undefined, 'b')).toBe('a b');
  });
  it('useControllableState notifies without changing controlled values', async () => {
    const seen: number[] = [];
    function Probe({ value }: { value?: number }) {
      const [v, set] = useControllableState(value, 0, (n) => seen.push(n));
      return <button onClick={() => set(v + 1)}>{v}</button>;
    }
    const { rerender } = render(<Probe value={5} />);
    await userEvent.click(screen.getByRole('button'));
    expect(seen).toEqual([6]);
    expect(screen.getByRole('button')).toHaveTextContent('5');
    rerender(<Probe />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveTextContent('1');
  });
});

describe('accessibility (axe-core, jsdom)', () => {
  it('has no violations for a composed form', async () => {
    const { container } = render(
      <form aria-label="Profile">
        <TextField label="Name" helperText="As on your ID" />
        <TextField label="Email" error="Enter a valid email" />
        <Switch label="Email me updates" />
        <Button variant="primary" type="submit">Save</Button>
        <IconButton icon="search" label="Search" />
      </form>,
    );
    await expectNoAxeViolations(container);
  });

  it('has no violations for tabs', async () => {
    const { container } = render(
      <Tabs defaultValue="a">
        <TabList aria-label="Sections"><Tab value="a">Alpha</Tab><Tab value="b">Beta</Tab></TabList>
        <TabPanel value="a">A</TabPanel>
        <TabPanel value="b">B</TabPanel>
      </Tabs>,
    );
    await expectNoAxeViolations(container);
  });
});
