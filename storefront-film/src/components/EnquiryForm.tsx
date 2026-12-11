import React from 'react';
import {color, radius, shadow, type} from '../brand/tokens';

/**
 * Abstract enquiry form.
 * autofill 0→1 reveals name + company; `typed` is the message typed so far; press 0→1 presses the button.
 */
export const EnquiryForm: React.FC<{
  labels: [string, string, string];
  values: [string, string];
  typed: string;
  caret: boolean;
  autofill: number;
  press: number;
  button: string;
  width?: number;
}> = ({labels, values, typed, caret, autofill, press, button, width = 420}) => {
  const field = (active: boolean, children: React.ReactNode, tall = false) => (
    <div style={{minHeight: tall ? 96 : 50, borderRadius: radius.field, border: `1.5px solid ${active ? color.ink : color.paperDeep}`, padding: tall ? '14px 16px' : '0 16px', display: 'flex', alignItems: tall ? 'flex-start' : 'center', boxSizing: 'border-box', ...type.sub, fontSize: 23, color: color.ink}}>
      {children}
    </div>
  );
  return (
    <div style={{width, background: color.white, borderRadius: radius.card, boxShadow: shadow.lifted, padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16}}>
      {[0, 1].map((i) => (
        <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          <div style={{...type.micro, fontSize: 14, color: color.inkMute}}>{labels[i]}</div>
          {field(false, <span style={{opacity: Math.max(0, Math.min(1, autofill * 2 - i))}}>{values[i]}</span>)}
        </div>
      ))}
      <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <div style={{...type.micro, fontSize: 14, color: color.inkMute}}>{labels[2]}</div>
        {field(
          caret,
          <span>
            {typed}
            {caret && <span style={{display: 'inline-block', width: 2, height: 24, background: color.ink, verticalAlign: 'text-bottom', marginLeft: 1}} />}
          </span>,
          true,
        )}
      </div>
      <div style={{...type.label, marginTop: 6, height: 54, borderRadius: radius.chip, background: color.ink, color: color.white, display: 'grid', placeItems: 'center', transform: `scale(${1 - 0.05 * Math.sin(Math.PI * press)})`}}>{button}</div>
    </div>
  );
};
