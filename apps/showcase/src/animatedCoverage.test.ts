import { describe, expect, it } from 'vitest';
import * as core from '@/index';
import * as effects from '@/effects';
import { animatedCoverage } from './animatedCoverage';

describe('animated component coverage map', () => {
  it('lists each requested component once', () => {
    const names = animatedCoverage.map((c) => c.requested);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toHaveLength(17);
  });

  it.each(animatedCoverage)('$requested points at real exports', ({ status, exports }) => {
    if (status === 'not-provided') return expect(exports).toEqual([]);
    expect(exports.length).toBeGreaterThan(0);
    const source = status === 'effects' ? effects : core;
    for (const name of exports) expect(source, `${name} is not exported`).toHaveProperty(name);
  });

  it('keeps optional effects out of the core entry point', () => {
    for (const c of animatedCoverage.filter((x) => x.status === 'effects')) for (const name of c.exports) expect(core).not.toHaveProperty(name);
  });
});
