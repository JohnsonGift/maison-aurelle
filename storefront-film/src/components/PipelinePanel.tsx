import React from 'react';
import {color, radius, shadow, type} from '../brand/tokens';

export const PIPE = {header: 66, colHead: 44, card: 64, gap: 10, pad: 20, colGap: 12};

/**
 * Abstract sales pipeline (CRM): stage columns with neutral cards.
 * `incoming` 0→1 inserts a highlighted card at the top of the first column.
 */
export const PipelinePanel: React.FC<{
  width: number;
  title: string;
  stages: string[];
  incoming: number;
  highlight: number;
  newLabel: string;
}> = ({width, title, stages, incoming, highlight, newLabel}) => {
  const colW = (width - PIPE.pad * 2 - PIPE.colGap * (stages.length - 1)) / stages.length;
  const counts = [2, 3, 2, 1];
  const onDark = highlight > 0.5;
  const card = (key: React.Key, w1: number, w2: number) => (
    <div key={key} style={{height: PIPE.card, marginBottom: PIPE.gap, borderRadius: 12, background: color.white, boxShadow: '0 0 0 1.5px #E3DFD8', padding: '0 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9, boxSizing: 'border-box'}}>
      <div style={{width: `${w1}%`, height: 10, borderRadius: 99, background: 'rgba(67,67,67,0.28)'}} />
      <div style={{width: `${w2}%`, height: 10, borderRadius: 99, background: 'rgba(67,67,67,0.15)'}} />
    </div>
  );
  return (
    <div style={{width, background: color.paperDeep, borderRadius: radius.card, boxShadow: shadow.lifted, overflow: 'hidden', paddingBottom: PIPE.pad, boxSizing: 'border-box'}}>
      <div style={{height: PIPE.header, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${PIPE.pad + 4}px`, background: color.white}}>
        <div style={{...type.label, fontSize: 24, color: color.ink}}>{title}</div>
        <div style={{display: 'flex', gap: 8}}>
          {[0, 1, 2].map((i) => <div key={i} style={{width: 8, height: 8, borderRadius: '50%', background: color.line}} />)}
        </div>
      </div>
      <div style={{display: 'flex', gap: PIPE.colGap, padding: `0 ${PIPE.pad}px`}}>
        {stages.map((s, ci) => (
          <div key={s} style={{width: colW}}>
            <div style={{height: PIPE.colHead, display: 'flex', alignItems: 'center', gap: 8, ...type.label, fontSize: 18, color: color.inkSoft}}>
              <span style={{width: 8, height: 8, borderRadius: '50%', background: ci === 0 ? color.ink : color.line}} />
              {s}
            </div>
            {ci === 0 && (
              <div style={{height: (PIPE.card + PIPE.gap) * incoming, overflow: 'hidden'}}>
                <div style={{height: PIPE.card, borderRadius: 12, background: onDark ? color.ink : color.white, boxShadow: `0 0 0 ${onDark ? 0 : 2}px ${color.ink}`, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, boxSizing: 'border-box', ...type.label, fontSize: 18, color: onDark ? color.white : color.ink, whiteSpace: 'nowrap'}}>
                  <span style={{width: 22, height: 22, borderRadius: '50%', background: onDark ? 'rgba(255,255,255,0.35)' : color.sand, flexShrink: 0}} />
                  {newLabel}
                </div>
              </div>
            )}
            {Array.from({length: counts[ci % counts.length]}).map((_, i) => card(i, 70 - ((i + ci) % 3) * 12, 45 - ((i * 2 + ci) % 3) * 8))}
          </div>
        ))}
      </div>
    </div>
  );
};
