import React from 'react';
import {color, type} from '../brand/tokens';

/** A named pointer: people are shown as cursors, never as characters. `press` 0→1 shows a click ring. */
export const Cursor: React.FC<{x: number; y: number; name: string; tone?: 'ink' | 'sand' | 'stone'; press?: number; opacity?: number; scale?: number}> = ({x, y, name, tone = 'ink', press = 0, opacity = 1, scale = 1}) => {
  const bg = tone === 'ink' ? color.ink : tone === 'sand' ? '#B9AE9F' : '#8E8A84';
  const ring = press > 0 && press < 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity, transform: `scale(${scale})`, transformOrigin: '0 0', zIndex: 20, pointerEvents: 'none'}}>
      {ring && (
        <div style={{position: 'absolute', left: -22 * (0.5 + press), top: -22 * (0.5 + press), width: 44 * (0.5 + press), height: 44 * (0.5 + press), borderRadius: '50%', border: `2px solid ${bg}`, opacity: 1 - press}} />
      )}
      <svg width="34" height="34" viewBox="0 0 26 26" style={{position: 'absolute', left: -4, top: -4, transform: `scale(${1 - 0.15 * Math.sin(Math.PI * press)})`}}>
        <path d="M3 2.5l18 8.6-7.6 2.3-3.4 7.4z" fill={bg} stroke={color.white} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <div style={{...type.label, fontSize: 20, position: 'absolute', left: 26, top: 30, padding: '5px 12px', borderRadius: 999, background: bg, color: color.white, whiteSpace: 'nowrap', boxShadow: '0 6px 16px -8px rgba(67,67,67,0.5)'}}>{name}</div>
    </div>
  );
};
