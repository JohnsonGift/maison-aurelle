import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color, ease, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {CardKind, ContentCard} from '../components/ContentCard';
import {MotionBlur} from '../components/MotionBlur';
import {lerp, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

export type Direction = 'minimal' | 'energetic';

const RING: {kind: CardKind; inv?: boolean}[] = [
  {kind: 'product'}, {kind: 'article'}, {kind: 'lead', inv: true}, {kind: 'video'}, {kind: 'stats'}, {kind: 'trust'},
  {kind: 'product'}, {kind: 'video', inv: true}, {kind: 'article'}, {kind: 'lead'}, {kind: 'stats', inv: true}, {kind: 'trust'},
  {kind: 'article'}, {kind: 'product'}, {kind: 'stats'}, {kind: 'video'},
];
const LEAD = 2; // the card the camera flies into
const CX = 960, CY = 520, RX = 760, RY = 310;
const ZOOM_AT = 104;
const FOCUS_FRAME = 116;

/** Title reveal: a ring of content cards spins in around the title, then the camera flies into the lead card. */
export const TitleRing: React.FC<{direction?: Direction; whipIn?: boolean}> = ({direction = 'energetic', whipIn = true}) => {
  const frame = useCurrentFrame();
  const c = sample.copy;
  const E = direction === 'energetic';

  const spinDur = E ? 72 : 90;
  const spins = E ? 1.3 : 0.7;
  const rot = (f: number) => -spins * Math.PI * 2 * (1 - ease.out(Math.min(1, Math.max(0, f / spinDur)))) + 0.006 * f;
  const omega = Math.abs(rot(frame) - rot(frame - 1));
  const ringBlur = Math.min(24, omega * RX * 0.3);
  const phase = -rot(FOCUS_FRAME) + Math.PI / 2;

  const whip = whipIn ? 1 - tween(frame, 0, 18, 0, 1, ease.out) : 0;
  const zoom = tween(frame, ZOOM_AT, 30, 0, 1, ease.in);
  const focusX = CX, focusY = CY + RY;

  return (
    <AbsoluteFill style={{opacity: 1 - tween(frame, ZOOM_AT + 16, 14, 0, 1, ease.in)}}>
      <Backdrop />
      <MotionBlur amount={whip * 60}>
        <AbsoluteFill style={{transform: `translateX(${whip * 1500}px) scale(${lerp(1, 5.5, zoom)})`, transformOrigin: `${focusX}px ${focusY}px`}}>
          <MotionBlur amount={ringBlur}>
            {RING.map((card, i) => {
              const a = rot(frame) + phase + (i - LEAD) * ((Math.PI * 2) / RING.length);
              const d = Math.sin(a);
              const x = CX + RX * Math.cos(a);
              const y = CY + RY * d;
              const s = lerp(0.55, 1.08, (d + 1) / 2);
              const appear = tween(frame, 2 + (i % 6) * 2, 20);
              const dof = 0;
              return (
                <div key={i} style={{position: 'absolute', left: x, top: y, zIndex: Math.round(20 + d * 10), opacity: appear * lerp(0.85, 1, (d + 1) / 2), transform: `translate(-50%,-50%) perspective(1400px) rotateY(${-Math.cos(a) * 28}deg) scale(${s})`, filter: dof > 0.4 ? `blur(${dof}px)` : undefined}}>
                  <ContentCard kind={card.kind} inverted={card.inv} width={300} />
                </div>
              );
            })}
          </MotionBlur>

          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 6, zIndex: 25, marginTop: -40}}>
            {(() => {
              const k = tween(frame, 16, 22);
              const t = tween(frame, 22, 26);
              const sub = tween(frame, 40, 24);
              return (
                <>
                  <div style={{...type.headline, fontSize: 58, color: color.ink, opacity: k, transform: `translateY(${(1 - k) * 16}px)`, filter: k < 0.98 ? `blur(${(1 - k) * 3}px)` : undefined}}>{c.titleKicker}</div>
                  <div style={{...type.display, fontSize: 172, fontWeight: 500, color: color.ink, opacity: t, transform: `translateY(${(1 - t) * 30}px) scale(${lerp(0.96, 1, t)})`, filter: t < 0.98 ? `blur(${(1 - t) * 4}px)` : undefined}}>{c.title}</div>
                  <div style={{...type.sub, color: color.inkSoft, marginTop: 14, opacity: sub, transform: `translateY(${(1 - sub) * 12}px)`}}>{c.titleSub}</div>
                </>
              );
            })()}
          </AbsoluteFill>
        </AbsoluteFill>
      </MotionBlur>
    </AbsoluteFill>
  );
};
