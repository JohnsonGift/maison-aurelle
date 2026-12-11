import {interpolate} from 'remotion';
import {ease} from '../brand/tokens';

type EaseFn = (t: number) => number;

/** Clamp-interpolate a frame window to an output range with an easing curve. */
export const tween = (
  frame: number,
  start: number,
  duration: number,
  from = 0,
  to = 1,
  easing: EaseFn = ease.out,
) =>
  interpolate(frame, [start, start + duration], [from, to], {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type Pt = {x: number; y: number};

/** Point on a cubic bezier. */
export const cubic = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};

/** Horizontal S-curve control points between two points (the house connector shape). */
export const sCurve = (a: Pt, b: Pt, tension = 0.5): [Pt, Pt, Pt, Pt] => {
  const dx = (b.x - a.x) * tension;
  return [a, {x: a.x + dx, y: a.y}, {x: b.x - dx, y: b.y}, b];
};

export const pathD = ([a, c1, c2, b]: [Pt, Pt, Pt, Pt]) =>
  `M ${a.x} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`;
