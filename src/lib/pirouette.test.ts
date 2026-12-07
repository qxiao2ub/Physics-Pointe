import { describe, expect, it } from 'vitest';
import { angularVelocity, decayMomentum, momentOfInertia, pushMomentum } from './pirouette';

describe('pirouette physics', () => {
  it('closing the arms raises spin speed while L stays the same', () => {
    const L = pushMomentum(20);
    expect(L).toBeCloseTo(6);
    expect(angularVelocity(L, 0.25)).toBeGreaterThan(angularVelocity(L, 0.75) * 2);
  });
  it('inertia follows I = I_body + 2·m·r²', () => {
    expect(momentOfInertia(0.5)).toBeCloseTo(0.9 + 2 * 3.5 * 0.25);
  });
  it('friction drains momentum', () => {
    expect(decayMomentum(6, 0.5, 2)).toBeCloseTo(6 * Math.exp(-1));
    expect(decayMomentum(6, 0, 2)).toBe(6);
  });
});
