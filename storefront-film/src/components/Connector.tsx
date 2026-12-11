import React from 'react';
import {color} from '../brand/tokens';
import {cubic, pathD, Pt, sCurve} from '../lib/anim';

/**
 * A hairline connector drawn as an S-curve. `progress` 0→1 draws it on.
 * `pulse` (0→1, optional) renders a small travelling dot: data in motion.
 * Coordinates are absolute in the parent SVG/frame space.
 */
export const Connector: React.FC<{
  from: Pt;
  to: Pt;
  progress: number;
  pulse?: number;
  tension?: number;
  stroke?: string;
  width?: number;
  dashed?: boolean;
}> = ({from, to, progress, pulse, tension = 0.5, stroke = color.line, width = 2, dashed}) => {
  const pts = sCurve(from, to, tension);
  const d = pathD(pts);
  const p = pulse !== undefined && pulse > 0 && pulse < 1 ? cubic(...pts, pulse) : null;
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={dashed ? '0.008 0.012' : '1 1'}
        strokeDashoffset={dashed ? 0 : 1 - progress}
        style={dashed ? {opacity: progress} : undefined}
      />
      {p && (
        <>
          <circle cx={p.x} cy={p.y} r={14} fill={color.ink} opacity={0.08} />
          <circle cx={p.x} cy={p.y} r={5} fill={color.ink} />
        </>
      )}
    </g>
  );
};
