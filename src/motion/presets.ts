import { motionTokens, reducedMotionTokens, type MotionTokens } from './tokens.js';

type Bezier = readonly [number, number, number, number];
type Tokens = MotionTokens | typeof reducedMotionTokens;

/** Motion for React wants a mutable 4-tuple. */
export const bezier = (b: readonly number[]): [number, number, number, number] => [b[0] ?? 0, b[1] ?? 0, b[2] ?? 1, b[3] ?? 1];

export interface MotionPresets {
  /** Hover, press and selection feedback. */
  state: { duration: number; ease: [number, number, number, number] };
  enter: { duration: number; ease: [number, number, number, number] };
  exit: { duration: number; ease: [number, number, number, number] };
  spring: { type: 'spring'; stiffness: number; damping: number; mass: number };
  /** Overlay entrance values (menus, popovers, dialogs). */
  overlay: { offset: number; scale: number; exitScale: number };
}

/** Build Motion transition objects from tokens. Pass reduced tokens to get the reduced-motion variants. */
export function createPresets(t: Tokens): MotionPresets {
  const s = t.semantic;
  return {
    state: { duration: s.stateDuration, ease: bezier(s.stateEasing as Bezier) },
    enter: { duration: s.enterDuration, ease: bezier(s.enterEasing as Bezier) },
    exit: { duration: s.exitDuration, ease: bezier(s.exitEasing as Bezier) },
    spring: { type: 'spring', stiffness: s.springStiffness, damping: s.springDamping, mass: s.springMass },
    overlay: { offset: s.overlayOffset, scale: s.overlayScale, exitScale: t.scale.exit },
  };
}

export const standardPresets = createPresets(motionTokens);
export const reducedPresets = createPresets(reducedMotionTokens);
