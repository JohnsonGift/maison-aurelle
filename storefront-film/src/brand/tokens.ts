/**
 * Brand system — the single source of truth for every film.
 * Change values here, never inline in scenes.
 */
import {Easing} from 'remotion';

export const color = {
  ink: '#434343', // brand "black": never use #000
  inkSoft: '#5A5A5A',
  inkMute: '#85827D',
  paper: '#F8F7F4', // warm off-white background
  paperDeep: '#EDEAE4',
  white: '#FFFFFF',
  sand: '#D9D2C7', // soft neutral for image placeholders
  stone: '#C6BFB4',
  line: '#B9B4AC', // hairlines & connectors
  signal: '#434343', // emphasis = ink; the palette stays monochrome
};

export const font = {
  serif: '"Source Serif 4", Georgia, serif',
  sans: 'Inter, "Helvetica Neue", Arial, sans-serif',
};

/** Type scale in px at 1920×1080. Scale with `layout.scale` for other formats. */
export const type = {
  display: {fontFamily: font.serif, fontWeight: 400, fontSize: 120, letterSpacing: -2.5, lineHeight: 1.02},
  headline: {fontFamily: font.serif, fontWeight: 400, fontSize: 80, letterSpacing: -1.4, lineHeight: 1.1},
  caption: {fontFamily: font.serif, fontWeight: 500, fontSize: 64, letterSpacing: -0.8, lineHeight: 1.18},
  sub: {fontFamily: font.sans, fontWeight: 500, fontSize: 30, letterSpacing: -0.1, lineHeight: 1.35},
  label: {fontFamily: font.sans, fontWeight: 600, fontSize: 22, letterSpacing: 0.2, lineHeight: 1.2},
  micro: {fontFamily: font.sans, fontWeight: 600, fontSize: 16, letterSpacing: 1.4, lineHeight: 1.2, textTransform: 'uppercase' as const},
};

export const radius = {card: 22, chip: 999, field: 10};

export const shadow = {
  card: '0 0 0 1.5px #E3DFD8, 0 14px 30px -16px rgba(67,67,67,0.28)',
  lifted: '0 0 0 1.5px #E3DFD8, 0 26px 50px -22px rgba(67,67,67,0.38)',
};

/** Motion language. Two curves do almost all the work. */
export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // entrances: fast start, long settle
  inOut: Easing.bezier(0.65, 0, 0.35, 1), // travel & camera moves
  in: Easing.bezier(0.7, 0, 0.84, 0), // exits
};

export const fps = 30;

/** Durations in frames @30fps. */
export const dur = {
  enter: 24, // element entrance
  exit: 14,
  wordStagger: 3, // caption words
  itemStagger: 6, // cards / nodes
  travel: 36, // object moving between places
  draw: 30, // connector draw-on
  holdMin: 45, // min readable hold for one caption line
};
