import React from 'react';
import {color, radius, shadow, type} from '../brand/tokens';

export const CRM_ROW_H = 74;

/** Abstract CRM table: rows of neutral bars. `incoming` 0→1 inserts a highlighted top row. */
export const CrmPanel: React.FC<{
  width?: number;
  title: string;
  incoming: number; // row insertion progress
  highlight: number; // 1 = ink row, 0 = settled
  rowLabel?: string;
}> = ({width = 620, title, incoming, highlight, rowLabel}) => {
  const bar = (w: number, o = 1, bg = 'rgba(67,67,67,0.13)') => (
    <div style={{width: w, height: 11, borderRadius: 99, background: bg, opacity: o}} />
  );
  const Row: React.FC<{o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
    <div style={{height: CRM_ROW_H, display: 'flex', alignItems: 'center', gap: 28, padding: '0 26px', borderTop: `1px solid ${color.paperDeep}`, boxSizing: 'border-box', ...style}}>{children}</div>
  );
  const avatar = (bg: string) => <div style={{width: 30, height: 30, borderRadius: '50%', background: bg, flexShrink: 0}} />;
  const hiBg = `rgba(67,67,67,${0.92 * highlight + 0.05 * (1 - highlight)})`;
  const onDark = highlight > 0.5;
  return (
    <div style={{width, background: color.white, borderRadius: radius.card, boxShadow: shadow.lifted, overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 26px 20px'}}>
        <div style={{...type.label, fontSize: 20, color: color.ink}}>{title}</div>
        <div style={{display: 'flex', gap: 8}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 8, height: 8, borderRadius: '50%', background: color.line}} />
          ))}
        </div>
      </div>
      <div style={{display: 'flex', gap: 28, padding: '0 26px 14px 84px'}}>
        {bar(120, 0.6, color.line)}
        {bar(90, 0.6, color.line)}
        {bar(70, 0.6, color.line)}
      </div>
      <div style={{height: CRM_ROW_H * incoming, overflow: 'hidden'}}>
        <Row style={{background: hiBg, borderTop: 'none'}}>
          {avatar(onDark ? 'rgba(255,255,255,0.35)' : color.sand)}
          <div style={{...type.label, color: onDark ? color.white : color.ink, width: 150, whiteSpace: 'nowrap', opacity: incoming}}>{rowLabel}</div>
          {bar(90, 1, onDark ? 'rgba(255,255,255,0.4)' : 'rgba(67,67,67,0.2)')}
          {bar(70, 1, onDark ? 'rgba(255,255,255,0.4)' : 'rgba(67,67,67,0.2)')}
        </Row>
      </div>
      {[150, 120, 135, 110].map((w, i) => (
        <Row key={i}>
          {avatar(color.paperDeep)}
          {bar(w)}
          {bar(90, 0.7)}
          {bar(70, 0.5)}
        </Row>
      ))}
    </div>
  );
};
