import React from 'react';
import {color, font, radius, shadow, type} from '../brand/tokens';

export type CardKind = 'product' | 'article' | 'lead' | 'video' | 'stats' | 'trust';

/** Abstract content card: no screenshots, only geometry. */
export const ContentCard: React.FC<{
  kind: CardKind;
  width?: number;
  label?: string;
  style?: React.CSSProperties;
  inverted?: boolean;
}> = ({kind, width = 300, label: labelProp, style, inverted}) => {
  const label = labelProp ?? {product: 'Product', article: 'Article', lead: 'Lead', video: 'Video', stats: 'Enquiries', trust: 'Verified'}[kind];
  const fg = inverted ? color.white : color.ink;
  const bg = inverted ? color.ink : color.white;
  const bar = inverted ? 'rgba(255,255,255,0.45)' : 'rgba(67,67,67,0.38)';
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
      {kind === 'video' && (
        <div style={{height: 130 * s, borderRadius: 14 * s, background: inverted ? 'rgba(255,255,255,0.14)' : color.stone, display: 'grid', placeItems: 'center'}}>
          <div style={{width: 46 * s, height: 46 * s, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', display: 'grid', placeItems: 'center'}}>
            <div style={{width: 0, height: 0, borderTop: `${9 * s}px solid transparent`, borderBottom: `${9 * s}px solid transparent`, borderLeft: `${14 * s}px solid ${color.ink}`, marginLeft: 4 * s}} />
          </div>
        </div>
      )}
      {kind === 'stats' && (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8 * s}}>
          <div style={{fontFamily: font.serif, fontWeight: 300, fontSize: 46 * s, color: fg, lineHeight: 1}}>258</div>
          <svg width={264 * s} height={60 * s} viewBox="0 0 264 60"><path d="M0 50 C 40 48, 50 30, 90 34 S 150 10, 190 18 S 240 6, 264 4" fill="none" stroke={fg} strokeWidth="2.5" opacity="0.6" /><path d="M0 50 C 40 48, 50 30, 90 34 S 150 10, 190 18 S 240 6, 264 4 V60 H0Z" fill={fg} opacity="0.07" /></svg>
        </div>
      )}
      {kind === 'trust' && (
        <div style={{display: 'flex', alignItems: 'center', gap: 12 * s}}>
          <svg width={40 * s} height={44 * s} viewBox="0 0 40 44"><path d="M20 2l16 6v12c0 11-7 18-16 22C11 38 4 31 4 20V8z" fill={fg} opacity="0.9" /><path d="M13 22l5 5 9-10" stroke={bg} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{display: 'flex', gap: 5 * s}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} width={20 * s} height={20 * s} viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L1.4 7.8l6-.7z" fill={fg} opacity={0.75} /></svg>
            ))}
          </div>
        </div>
      )}
      {label && (
        <div style={{...type.micro, fontSize: 15 * s, color: fg, opacity: 0.85, fontFamily: font.sans}}>{label}</div>
      )}
      <Bar w="88%" h={12} />
      <Bar w="62%" o={0.7} />
    </div>
  );
};
