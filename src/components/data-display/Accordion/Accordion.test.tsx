import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Accordion, AccordionItem } from './index.js';

const items = (
  <>
    <AccordionItem value="a" title="First">
      Alpha
    </AccordionItem>
    <AccordionItem value="b" title="Second">
      Beta
    </AccordionItem>
    <AccordionItem value="c" title="Third" disabled>
      Gamma
    </AccordionItem>
  </>
);

describe('Accordion', () => {
  it('keeps one item open in single mode and reports the value', async () => {
    const onValueChange = vi.fn();
    render(<Accordion onValueChange={onValueChange}>{items}</Accordion>);
    const first = screen.getByRole('button', { name: 'First' });
    const second = screen.getByRole('button', { name: 'Second' });
    await userEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith(['b']);
  });

  it('allows several open items in multiple mode', async () => {
    render(<Accordion type="multiple">{items}</Accordion>);
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    await userEvent.click(screen.getByRole('button', { name: 'Second' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('toggles from the keyboard, ignores disabled items and has no axe violations', async () => {
    const { container } = render(<Accordion defaultValue={['a']}>{items}</Accordion>);
    expect(screen.getByRole('button', { name: 'Third' })).toBeDisabled();
    const second = screen.getByRole('button', { name: 'Second' });
    second.focus();
    await userEvent.keyboard('{Enter}');
    expect(second).toHaveAttribute('aria-expanded', 'true');
    await expectNoAxeViolations(container);
  });
});
