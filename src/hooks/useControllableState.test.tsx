import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useControllableState } from './useControllableState.js';

describe('useControllableState', () => {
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
