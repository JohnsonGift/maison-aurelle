import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, ease, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {Caption} from '../components/Caption';
import {Connector} from '../components/Connector';
import {CardKind, ContentCard} from '../components/ContentCard';
import {Node, NodeGlyph} from '../components/Node';
import {lerp, Pt, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

export type Direction = 'minimal' | 'energetic';

const HUB: Pt = {x: 960, y: 700};
const NODES: {g: NodeGlyph; key: keyof typeof sample.copy.nodes; p: Pt}[] = [
  {g: 'site', key: 'site', p: {x: 400, y: 590}},
  {g: 'flow', key: 'flow', p: {x: 400, y: 850}},
  {g: 'crm', key: 'crm', p: {x: 1520, y: 590}},
  {g: 'ai', key: 'ai', p: {x: 1520, y: 850}},
];
export const CRM_NODE = NODES[2].p;

/** Opening line → cards → title reveal → network → push into CRM. 225f. */
export const OpeningTitle: React.FC<{direction?: Direction}> = ({direction = 'minimal'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const E = direction === 'energetic';
  const c = sample.copy;

  // --- Phase 1: opening line + three content cards
  const kinds: CardKind[] = ['product', 'article', 'lead'];
  const row: Pt[] = [{x: 600, y: 650}, {x: 960, y: 650}, {x: 1320, y: 650}];
  const fan = [-7, 0, 7];

  // --- Phase 2: converge into hub
  const conv = tween(frame, 98, E ? 26 : 36, 0, 1, ease.inOut);

  // --- Phase 4: push-in camera toward the CRM node
  const push = tween(frame, 196, 29, 0, 1, ease.in);
  const camScale = lerp(1, 2.6, push);
  const camOpacity = 1 - tween(frame, 206, 19, 0, 1, ease.in);

  // Energetic: starts on ink, circular wipe to paper as cards converge
  const wipe = E ? tween(frame, 92, 22, 0, 1, ease.inOut) : 1;
  const inkPhase = E && wipe < 1;

  return (
    <AbsoluteFill style={{transformOrigin: `${CRM_NODE.x}px ${CRM_NODE.y}px`, transform: `scale(${camScale})`, opacity: camOpacity}}>
      {E ? (
        <>
          <Backdrop tone="ink" />
          <AbsoluteFill style={{clipPath: `circle(${wipe * 130}% at ${HUB.x}px ${HUB.y}px)`}}>
            <Backdrop />
          </AbsoluteFill>
        </>
      ) : (
        <Backdrop />
      )}

      {/* Opening line */}
      <AbsoluteFill style={{alignItems: 'center', top: 300}}>
        <Caption
          text={c.opening}
          start={6}
          exitAt={E ? 86 : 92}
          variant="headline"
          maxWidth={1700}
          stagger={E ? 2 : 4}
          rise={E ? 60 : 22}
          tone={inkPhase ? color.white : color.ink}
        />
      </AbsoluteFill>

      {/* Connectors (under cards) */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {NODES.map((n, i) => {
          const start = (E ? 136 : 142) + i * (E ? 3 : 5);
          const draw = tween(frame, start, E ? 18 : 28, 0, 1, ease.inOut);
          const side = n.p.x < HUB.x ? -1 : 1;
          const from = {x: HUB.x + side * 110, y: HUB.y};
          const to = {x: n.p.x - side * 62, y: n.p.y};
          const pulseT = interpolate(frame, [176 + i * 4, 200 + i * 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease.inOut});
          return <Connector key={n.key} from={from} to={to} progress={draw} pulse={pulseT} tension={0.55} width={E ? 2.5 : 2} />;
        })}
      </svg>

      {/* Nodes */}
      {NODES.map((n, i) => {
        const start = (E ? 146 : 156) + i * (E ? 3 : 5);
        const a = E
          ? spring({frame: frame - start, fps, config: {damping: 11, stiffness: 160, mass: 0.6}})
          : tween(frame, start, 26);
        const active = n.g === 'crm' ? tween(frame, 192, 10) : 0;
        return <Node key={n.key} glyph={n.g} label={c.nodes[n.key]} appear={a} active={active} style={{left: n.p.x, top: n.p.y}} />;
      })}

      {/* Cards: row → fanned stack (hub) */}
      {kinds.map((k, i) => {
        const enterStart = 40 + i * (E ? 4 : 7);
        const enter = E
          ? spring({frame: frame - enterStart, fps, config: {damping: 13, stiffness: 140, mass: 0.7}})
          : tween(frame, enterStart, 30);
        const x = lerp(row[i].x, HUB.x + (i - 1) * 26, conv);
        const y = lerp(row[i].y, HUB.y, conv) + (1 - enter) * (E ? 140 : 60);
        const s = lerp(1, 0.62, conv);
        const r = lerp(0, fan[i], conv);
        const labelOpacity = 1 - conv;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${r}deg)`, opacity: Math.min(1, enter), zIndex: i === 1 ? 3 : 2}}>
            <ContentCard kind={k} width={280} />
            <div style={{...type.label, color: inkPhase ? color.white : color.ink, textAlign: 'center', marginTop: 22, opacity: labelOpacity}}>{c.cards[i]}</div>
          </div>
        );
      })}

      {/* Title */}
      <AbsoluteFill style={{alignItems: 'center', top: 230}}>
        <Caption text={c.title} start={E ? 112 : 120} variant="display" stagger={E ? 3 : 6} rise={E ? 70 : 26} />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', top: 372}}>
        <Caption text={c.titleSub} start={E ? 140 : 150} variant="sub" stagger={E ? 1 : 2} tone={color.inkSoft} rise={12} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
