import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color, ease, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {ContentCard, CardKind} from '../components/ContentCard';
import {MotionBlur} from '../components/MotionBlur';
import {Node, NodeGlyph} from '../components/Node';
import {lerp, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

const SWAPS = [14, 34, 54, 76]; // frame each phrase arrives
const WHIP = 112;

/** Renders "*word*" segments in italic. */
const Rich: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/(\*[^*]+\*)/).filter(Boolean).map((seg, i) =>
      seg.startsWith('*') ? <em key={i} style={{fontStyle: 'italic'}}>{seg.slice(1, -1)}</em> : <span key={i}>{seg}</span>,
    )}
  </>
);

const CARDS: {kind: CardKind; x: number; y: number; from: [number, number]; r: number; inv?: boolean}[] = [
  {kind: 'product', x: 330, y: 300, from: [-200, -80], r: -7},
  {kind: 'article', x: 1600, y: 290, from: [200, -90], r: 6},
  {kind: 'lead', x: 960, y: 870, from: [0, 200], r: -2, inv: true},
];
// one destination node per cycling phrase
const NODES: {g: NodeGlyph; x: number; y: number}[] = [
  {g: 'site', x: 380, y: 760},
  {g: 'crm', x: 1560, y: 760},
  {g: 'flow', x: 610, y: 200},
  {g: 'ai', x: 1320, y: 190},
];

/** Opening card: the client's line, with the destination cycling in italic, then a whip out. */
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
          {CARDS.map((f, i) => {
            const t = tween(frame, 4 + i * 5, 28);
            const drift = Math.sin((frame + i * 25) / 38) * 6;
            return (
              <div key={i} style={{position: 'absolute', left: f.x + f.from[0] * (1 - t), top: f.y + f.from[1] * (1 - t) + drift, transform: `translate(-50%,-50%) rotate(${f.r}deg) scale(0.7)`, opacity: t, filter: t < 0.98 ? `blur(${(1 - t) * 8}px)` : undefined}}>
                <ContentCard kind={f.kind} inverted={f.inv} width={300} />
              </div>
            );
          })}
          {NODES.map((n, i) => {
            const t = tween(frame, SWAPS[i] + 2, 22);
            return <Node key={i} glyph={n.g} size={84} appear={t} active={i === 1 ? t : 0} style={{left: n.x, top: n.y + Math.sin((frame + i * 30) / 34) * 5}} />;
          })}

          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', marginTop: -20}}>
            <div style={{...type.headline, fontSize: 88, color: color.ink, display: 'flex', columnGap: '0.26em'}}>
              {leadWords.map((w, i) => {
                const t = tween(frame, 2 + i * 3, 22);
                return (
                  <span key={i} style={{opacity: t, transform: `translateY(${(1 - t) * 20}px)`, filter: t < 0.98 ? `blur(${(1 - t) * 6}px)` : undefined, display: 'inline-block'}}>
                    {w}
                  </span>
                );
              })}
            </div>
            <div style={{...type.headline, fontSize: 88, color: color.ink, position: 'relative', width: 1400, height: 110}}>
              {c.openingWords.map((w, i) => {
                const inT = tween(frame, SWAPS[i], 14, 0, 1, ease.out);
                const outT = i < SWAPS.length - 1 ? tween(frame, SWAPS[i + 1] - 4, 10, 0, 1, ease.in) : 0;
                const y = lerp(44, 0, inT) - outT * 44;
                const b = (1 - inT) * 8 + outT * 8;
                return (
                  <div key={w} style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', whiteSpace: 'nowrap', opacity: inT * (1 - outT), transform: `translateY(${y}px)`, filter: b > 0.1 ? `blur(${b}px)` : undefined}}>
                    <Rich text={w} />
                  </div>
                );
              })}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </MotionBlur>
    </AbsoluteFill>
  );
};
