import React from 'react';
import {color, radius, shadow, type} from '../brand/tokens';

export const Chip: React.FC<{text: string; inverted?: boolean; icon?: 'check' | 'dot' | 'none'; style?: React.CSSProperties}> = ({text, inverted, icon = 'dot', style}) => (
  <div
    style={{
      ...type.label,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 20px 12px 16px',
      borderRadius: radius.chip,
      background: inverted ? color.ink : color.white,
      color: inverted ? color.white : color.ink,
      boxShadow: shadow.card,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {icon === 'dot' && <span style={{width: 8, height: 8, borderRadius: '50%', background: inverted ? color.white : color.ink}} />}
    {icon === 'check' && (
      <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" fill={inverted ? color.white : color.ink} /><path d="M5 9.2l2.6 2.6L13 6.6" stroke={inverted ? color.ink : color.white} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    )}
    {text}
  </div>
);
