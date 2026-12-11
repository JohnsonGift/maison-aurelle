import React from 'react';
import {useCurrentFrame} from 'remotion';
import {color, dur, ease, type} from '../brand/tokens';
import {tween} from '../lib/anim';

type Variant = 'caption' | 'headline' | 'display' | 'sub';

/**
 * Word-by-word caption. Wrap words in *asterisks* for the italic emphasis style.
 * Frames are relative to the parent <Sequence>.
 */
export const Caption: React.FC<{
  text: string;
  start?: number;
  exitAt?: number; // frame to begin exit; omit to hold
  variant?: Variant;
  align?: 'left' | 'center';
  maxWidth?: number;
  stagger?: number;
  rise?: number;
  tone?: string;
  style?: React.CSSProperties;
  pause?: {after: number; frames: number};
}> = ({pause, text, start = 0, exitAt, variant = 'caption', align = 'center', maxWidth = 1300, stagger = dur.wordStagger, rise = 22, tone = color.ink, style}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const exit = exitAt === undefined ? 0 : tween(frame, exitAt, dur.exit, 0, 1, ease.in);
  return (
    <div
      style={{
        ...type[variant],
        color: tone,
        maxWidth,
        textAlign: align,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: '0.26em',
        opacity: 1 - exit,
        transform: `translateY(${-exit * 12}px)`,
        ...style,
      }}
    >
      {words.map((raw, i) => {
        const italic = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        const t = tween(frame, start + i * stagger + (pause && i >= pause.after ? pause.frames : 0), dur.enter);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: t,
              transform: `translateY(${(1 - t) * rise}px)`,
              filter: t < 0.98 ? `blur(${(1 - t) * 3}px)` : undefined,
              fontStyle: italic ? 'italic' : 'normal',
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
