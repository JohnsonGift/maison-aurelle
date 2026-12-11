import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color, ease, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {ContentCard, CardKind} from '../components/ContentCard';
import {Cursor} from '../components/Cursor';
import {MotionBlur} from '../components/MotionBlur';
import {lerp, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

const SWAPS = [16, 42, 66]; // frame each word arrives
const WHIP = 86;

type Float = {kind: CardKind | 'cursor'; x: number; y: number; from: [number, number]; at: number; r: number; s: number; name?: string};
const FLOATS: Float[] = [
  {kind: 'product', x: 390, y: 290, from: [-160, -80], at: 18, r: -8, s: 0.7},
  {kind: 'product', x: 1540, y: 760, from: [180, 120], at: 22, r: 6, s: 0.62},
  {kind: 'article', x: 1520, y: 270, from: [180, -100], at: 44, r: 7, s: 0.62},
  {kind: 'article', x: 420, y: 790, from: [-180, 120], at: 48, r: -5, s: 0.6},
  {kind: 'cursor', x: 720, y: 660, from: [-260, 260], at: 66, r: 0, s: 1, name: 'Buyer'},
  {kind: 'cursor', x: 1250, y: 360, from: [300, -220], at: 70, r: 0, s: 1, name: 'Buyer'},
  {kind: 'cursor', x: 1180, y: 690, from: [320, 240], at: 74, r: 0, s: 1, name: 'Buyer'},
];

/** Opening line with a cycling emphasised word, objects gathering around it, then a whip out. */
export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const c = sample.copy;
  const whip = tween(frame, WHIP, 18, 0, 1, ease.in);
  const leadWords = c.openingLead.split(' ');

  return (
    <AbsoluteFill>
      <Backdrop />
      <MotionBlur amount={whip * 60}>
        <AbsoluteFill style={{transform: `translateX(${-whip * 1500}px)`}}>
          {FLOATS.map((f, i) => {
            const t = tween(frame, f.at, 26);
            const drift = Math.sin((frame + i * 20) / 40) * 6;
            const x = f.x + f.from[0] * (1 - t);
            const y = f.y + f.from[1] * (1 - t) + drift;
            if (f.kind === 'cursor') return <Cursor key={i} x={x} y={y} name={f.name!} opacity={t} tone={i % 2 ? 'sand' : 'ink'} />;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${f.r * (0.6 + 0.4 * t)}deg) scale(${f.s})`, opacity: t, filter: `blur(${(1 - t) * 8}px)`}}>
                <ContentCard kind={f.kind} width={300} />
              </div>
            );
          })}

          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
            <div style={{...type.headline, fontSize: 76, color: color.ink, display: 'flex', alignItems: 'baseline', columnGap: '0.26em'}}>
              {leadWords.map((w, i) => {
                const t = tween(frame, 2 + i * 3, 22);
                return (
                  <span key={i} style={{opacity: t, transform: `translateY(${(1 - t) * 20}px)`, filter: `blur(${(1 - t) * 6}px)`, display: 'inline-block'}}>
                    {w}
                  </span>
                );
              })}
              <span style={{position: 'relative', display: 'inline-block', width: 330}}>
                <span style={{visibility: 'hidden', fontStyle: 'italic'}}>products.</span>
                {c.openingWords.map((w, i) => {
                  const inT = tween(frame, SWAPS[i], 14, 0, 1, ease.out);
                  const outT = i < SWAPS.length - 1 ? tween(frame, SWAPS[i + 1] - 4, 10, 0, 1, ease.in) : 0;
                  const y = lerp(40, 0, inT) - outT * 40;
                  return (
                    <span key={w} style={{position: 'absolute', left: 0, top: 0, fontStyle: 'italic', whiteSpace: 'nowrap', opacity: inT * (1 - outT), transform: `translateY(${y}px)`, filter: `blur(${(1 - inT) * 8 + outT * 8}px)`}}>
                      {w}
                    </span>
                  );
                })}
              </span>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </MotionBlur>
    </AbsoluteFill>
  );
};
