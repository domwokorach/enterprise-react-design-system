import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Tab, TabList, TabPanel, Tabs } from './index.js';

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

describe('Tabs accessibility (axe-core, jsdom)', () => {
  it('has no violations for tabs', async () => {
    const { container } = render(
      <Tabs defaultValue="a">
        <TabList aria-label="Sections">
          <Tab value="a">Alpha</Tab>
          <Tab value="b">Beta</Tab>
        </TabList>
        <TabPanel value="a">A</TabPanel>
        <TabPanel value="b">B</TabPanel>
      </Tabs>,
    );
    await expectNoAxeViolations(container);
  });
});
