import { describe, expect, it } from 'vitest';
import { cx } from './cx.js';

describe('cx', () => {
  it('cx drops falsy values', () => {
    expect(cx('a', false, null, undefined, 'b')).toBe('a b');
  });
});
