import React from 'react';
import {color, font, radius, shadow, type} from '../brand/tokens';

export type CardKind = 'product' | 'article' | 'lead';

/** Abstract content card: no screenshots, only geometry. */
export const ContentCard: React.FC<{
  kind: CardKind;
  width?: number;
  label?: string;
  style?: React.CSSProperties;
  inverted?: boolean;
}> = ({kind, width = 300, label, style, inverted}) => {
  const fg = inverted ? color.white : color.ink;
  const bg = inverted ? color.ink : color.white;
  const bar = inverted ? 'rgba(255,255,255,0.28)' : 'rgba(67,67,67,0.14)';
  const s = width / 300;
  const Bar = ({w, h = 10, o = 1}: {w: string; h?: number; o?: number}) => (
    <div style={{width: w, height: h * s, borderRadius: 99, background: bar, opacity: o}} />
  );
  return (
    <div
      style={{
        width,
        background: bg,
        borderRadius: radius.card * s,
        boxShadow: shadow.card,
        padding: 18 * s,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 12 * s,
        ...style,
      }}
    >
      {kind === 'product' && (
        <div style={{height: 150 * s, borderRadius: 14 * s, background: color.sand, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', width: 90 * s, height: 90 * s, borderRadius: '50%', background: color.stone, left: '50%', top: '55%', transform: 'translate(-50%,-50%)'}} />
          <div style={{position: 'absolute', width: 150 * s, height: 30 * s, borderRadius: 8 * s, background: 'rgba(255,255,255,0.5)', left: '50%', bottom: 18 * s, transform: 'translateX(-50%)'}} />
        </div>
      )}
      {kind === 'article' && (
        <div style={{height: 96 * s, borderRadius: 14 * s, background: color.paperDeep, display: 'flex', alignItems: 'flex-end', padding: 14 * s, boxSizing: 'border-box'}}>
          <div style={{fontFamily: font.serif, fontSize: 40 * s, color: color.inkMute, lineHeight: 1}}>Aa</div>
        </div>
      )}
      {kind === 'lead' && (
        <div style={{display: 'flex', alignItems: 'center', gap: 12 * s}}>
          <div style={{width: 46 * s, height: 46 * s, borderRadius: '50%', background: inverted ? 'rgba(255,255,255,0.2)' : color.sand, display: 'grid', placeItems: 'center'}}>
            <div style={{width: 18 * s, height: 18 * s, borderRadius: '50%', background: inverted ? color.white : color.ink, opacity: 0.55}} />
          </div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 8 * s}}>
            <Bar w="70%" />
            <Bar w="45%" o={0.7} />
          </div>
        </div>
      )}
      {label && (
        <div style={{...type.micro, fontSize: 13 * s, color: fg, opacity: 0.6, fontFamily: font.sans}}>{label}</div>
      )}
      <Bar w="88%" h={12} />
      <Bar w="62%" o={0.7} />
    </div>
  );
};
