import React from 'react';
import {color, radius, shadow, type} from '../brand/tokens';

/** Abstract enquiry form. `fill` 0→1 types the three fields; `press` 0→1 presses the button. */
export const EnquiryForm: React.FC<{fields: string[]; button: string; fill: number; press: number; width?: number}> = ({fields, button, fill, press, width = 380}) => {
  const target = [0.62, 0.5, 0.86];
  return (
    <div style={{width, background: color.white, borderRadius: radius.card, boxShadow: shadow.lifted, padding: 26, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18}}>
      {fields.map((f, i) => {
        const local = Math.max(0, Math.min(1, fill * fields.length - i));
        const tall = i === fields.length - 1;
        return (
          <div key={f} style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <div style={{...type.micro, fontSize: 12, color: color.inkMute}}>{f}</div>
            <div style={{height: tall ? 74 : 44, borderRadius: radius.field, border: `1.5px solid ${local > 0 && local < 1 ? color.ink : color.paperDeep}`, padding: '0 14px', display: 'flex', flexDirection: 'column', justifyContent: tall ? 'flex-start' : 'center', paddingTop: tall ? 16 : 0, gap: 10, boxSizing: 'border-box'}}>
              <div style={{width: `${target[i] * local * 100}%`, height: 10, borderRadius: 99, background: 'rgba(67,67,67,0.25)'}} />
              {tall && <div style={{width: `${Math.max(0, local - 0.5) * 2 * 50}%`, height: 10, borderRadius: 99, background: 'rgba(67,67,67,0.25)'}} />}
            </div>
          </div>
        );
      })}
      <div style={{...type.label, marginTop: 6, height: 52, borderRadius: radius.chip, background: color.ink, color: color.white, display: 'grid', placeItems: 'center', transform: `scale(${1 - 0.05 * Math.sin(Math.PI * press)})`}}>{button}</div>
    </div>
  );
};
