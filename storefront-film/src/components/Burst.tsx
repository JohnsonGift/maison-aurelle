import React from 'react';
import {color} from '../brand/tokens';
import {ease} from '../brand/tokens';
import {tween} from '../lib/anim';

/** Small geometric confetti burst used to punctuate an emphasised word. Frame relative to burst start. */
export const Burst: React.FC<{x: number; y: number; t: number; count?: number; radius?: number}> = ({x, y, t, count = 14, radius = 170}) => {
  if (t <= 0 || t >= 40) return null;
  const p = tween(t, 0, 34, 0, 1, ease.out);
  const fade = 1 - tween(t, 16, 24, 0, 1, ease.in);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: count}).map((_, i) => {
        const a = (i / count) * Math.PI * 2 + (i % 3) * 0.3;
        const r = radius * (0.55 + ((i * 37) % 10) / 22) * p;
        const cx = x + Math.cos(a) * r * 1.5;
        const cy = y + Math.sin(a) * r * 0.8;
        const kind = i % 3;
        const c = i % 4 === 0 ? color.ink : color.inkMute;
        if (kind === 0) return <circle key={i} cx={cx} cy={cy} r={5} fill="none" stroke={c} strokeWidth={1.8} opacity={fade} />;
        if (kind === 1) return <rect key={i} x={cx - 4} y={cy - 4} width={8} height={8} fill="none" stroke={c} strokeWidth={1.8} opacity={fade} transform={`rotate(${a * 57 + p * 90} ${cx} ${cy})`} />;
        const dx = Math.cos(a) * 14, dy = Math.sin(a) * 14;
        return <line key={i} x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={c} strokeWidth={2} strokeLinecap="round" opacity={fade} />;
      })}
    </svg>
  );
};
