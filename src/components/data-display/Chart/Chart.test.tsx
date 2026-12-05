import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BarChart, LineChart } from './index.js';

const data = [
  { label: 'Jan', value: 10 },
  { label: 'Feb', value: 30 },
];

describe('Charts', () => {
  it('BarChart is a named figure whose data table is revealed on demand', async () => {
    render(<BarChart title="Revenue" description="Per month" data={data} />);
    expect(screen.getByRole('figure', { name: 'Revenue' })).toBeInTheDocument();
    expect(screen.queryByRole('table')).toBeNull();
    const toggle = screen.getByRole('button', { name: 'View as table' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAccessibleName('Hide data table');
    const table = screen.getByRole('table', { name: 'Revenue' });
    expect(table).toHaveTextContent('Jan');
    expect(table).toHaveTextContent('30');
  });

  it('LineChart lists every series in the table and a legend', async () => {
    render(
      <LineChart
        title="Traffic"
        labels={['Mon', 'Tue']}
        series={[
          { name: 'Web', data: [1, 2] },
          { name: 'App', data: [3, 4] },
        ]}
      />,
    );
    expect(screen.getByRole('list', { name: 'Legend' })).toHaveTextContent('Web');
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    const table = screen.getByRole('table', { name: 'Traffic' });
    expect(table).toHaveTextContent('App');
    expect(table).toHaveTextContent('Tue');
  });

  it('applies a custom value formatter to the table', async () => {
    render(<BarChart title="Money" data={data} valueFormat={(n) => `$${n}`} />);
    await userEvent.click(screen.getByRole('button', { name: 'View as table' }));
    expect(screen.getByRole('table')).toHaveTextContent('$30');
  });
});
