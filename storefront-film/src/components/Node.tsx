import React from 'react';
import {color, shadow, type} from '../brand/tokens';

export type NodeGlyph = 'site' | 'crm' | 'flow' | 'ai' | 'dot';

/** Neutral geometric glyphs: never product logos. */
const Glyph: React.FC<{g: NodeGlyph; c: string}> = ({g, c}) => {
  const s = {stroke: c, strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (g) {
    case 'site':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34"><rect x="4" y="7" width="26" height="20" rx="4" {...s} /><path d="M4 13h26" {...s} /><circle cx="8.5" cy="10" r="0.8" fill={c} /></svg>
      );
    case 'crm':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34"><rect x="5" y="6" width="24" height="22" rx="4" {...s} /><path d="M5 13.5h24M5 20.5h24M13 6v22" {...s} /></svg>
      );
    case 'flow':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34"><circle cx="8" cy="9" r="3.5" {...s} /><circle cx="26" cy="17" r="3.5" {...s} /><circle cx="8" cy="25" r="3.5" {...s} /><path d="M11.5 9h4a4 4 0 0 1 4 4v0a4 4 0 0 0 3 4M11.5 25h4a4 4 0 0 0 4-4v0a4 4 0 0 1 3-4" {...s} /></svg>
      );
    case 'ai':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34"><path d="M17 5l2.6 7.4L27 15l-7.4 2.6L17 25l-2.6-7.4L7 15l7.4-2.6z" {...s} /><path d="M26 23l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" {...s} strokeWidth={1.6} /></svg>
      );
    default:
      return <div style={{width: 12, height: 12, borderRadius: '50%', background: c}} />;
  }
};

export const Node: React.FC<{
  glyph: NodeGlyph;
  label?: string;
  size?: number;
  appear?: number; // 0→1
  active?: number; // 0→1 highlight
  style?: React.CSSProperties;
}> = ({glyph, label, size = 96, appear = 1, active = 0, style}) => {
  const fg = active > 0.5 ? color.white : color.ink;
  return (
    <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `translate(-50%, -${size / 2}px) scale(${0.6 + 0.4 * appear})`, opacity: appear, ...style}}>
      <div style={{position: 'relative', width: size, height: size}}>
        <div style={{position: 'absolute', inset: -10 - active * 8, borderRadius: '50%', border: `1.5px solid ${color.line}`, opacity: 0.8 * appear}} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: active > 0.5 ? color.ink : color.white,
            boxShadow: shadow.card,
            display: 'grid',
            placeItems: 'center',
            transition: 'none',
          }}
        >
          <Glyph g={glyph} c={fg} />
        </div>
      </div>
      {label && <div style={{...type.label, color: color.ink, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};
