import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, ease, radius, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {Burst} from '../components/Burst';
import {Caption} from '../components/Caption';
import {Chip} from '../components/Chip';
import {Connector} from '../components/Connector';
import {ContentCard} from '../components/ContentCard';
import {PipelinePanel, PIPE} from '../components/PipelinePanel';
import {Cursor} from '../components/Cursor';
import {EnquiryForm} from '../components/EnquiryForm';
import {MotionBlur} from '../components/MotionBlur';
import {At} from '../lib/layout';
import {cubic, lerp, Pt, sCurve, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

const LISTING: Pt = {x: 420, y: 600};
const BUTTON: Pt = {x: 420, y: 815};
const FORM: Pt = {x: 820, y: 600};
const MSG: Pt = {x: 780, y: 660};
const SEND: Pt = {x: 820, y: 795};
const CRM_LEFT = 1035, CRM_TOP = 360, CRM_W = 700;
const COL_W = (CRM_W - PIPE.pad * 2 - PIPE.colGap * 3) / 4;
const ROW_Y = CRM_TOP + PIPE.header + PIPE.colHead + PIPE.card / 2;
const DOCK: Pt = {x: CRM_LEFT + PIPE.pad + COL_W / 2, y: ROW_Y};

/** Keyframed cursor path: [frame, x, y][] with eased segments. */
const path = (frame: number, keys: [number, number, number][]): Pt => {
  const fs = keys.map((k) => k[0]);
  const opts = {easing: ease.inOut, extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
  let i = 0;
  while (i < keys.length - 2 && frame > keys[i + 1][0]) i++;
  const [f0, x0, y0] = keys[i];
  const [f1, x1, y1] = keys[i + 1];
  void fs;
  return {x: interpolate(frame, [f0, f1], [x0, x1], opts), y: interpolate(frame, [f0, f1], [y0, y1], opts)};
};

/** A buyer requests a quote; the enquiry becomes a lead and flies into the CRM. 245f. */
export const LeadToCrm: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const c = sample.copy;

  const camIn = tween(frame, 0, 22, 0, 1, ease.out);
  const btnPress = tween(frame, 28, 8, 0, 1, ease.inOut);
  const formIn = tween(frame, 32, 22);
  const autofill = tween(frame, 46, 8, 0, 1, (t) => t);
  const typedN = Math.max(0, Math.min(c.formMessage.length, Math.floor(frame - 56)));
  const typing = frame >= 54 && frame < 94;
  const press = tween(frame, 92, 8, 0, 1, ease.inOut);
  const collapse = tween(frame, 98, 10, 0, 1, ease.in);
  const chipIn = tween(frame, 100, 8);
  const draw = tween(frame, 100, 18, 0, 1, ease.inOut);
  const travelStart = 106, travelDur = 32;
  const travel = tween(frame, travelStart, travelDur, 0, 1, ease.inOut);
  const travelPrev = tween(frame - 1, travelStart, travelDur, 0, 1, ease.inOut);
  const chipOut = tween(frame, 134, 8, 0, 1, ease.in);
  const lineOut = tween(frame, 142, 16, 0, 1, ease.in);
  const incoming = tween(frame, 132, 16, 0, 1, ease.out);
  const highlight = 1 - tween(frame, 170, 26, 0, 0.8, ease.inOut);
  const done = spring({frame: frame - 150, fps, config: {damping: 14, stiffness: 170, mass: 0.6}});
  const tilt = lerp(-12, -4, tween(frame, 0, 100, 0, 1, ease.out)) + tween(frame, 100, 100, 0, 4, ease.inOut);

  const curve = sCurve(FORM, DOCK, 0.55);
  const chipPos = cubic(...curve, travel);
  const prevPos = cubic(...curve, travelPrev);
  const speed = Math.hypot(chipPos.x - prevPos.x, chipPos.y - prevPos.y);

  const buyer = path(frame, [
    [4, 140, 1080],
    [26, BUTTON.x + 30, BUTTON.y + 6],
    [40, BUTTON.x + 40, BUTTON.y + 10],
    [54, MSG.x + 120, MSG.y + 20],
    [82, MSG.x + 130, MSG.y + 30],
    [90, SEND.x + 40, SEND.y + 6],
    [120, SEND.x + 20, SEND.y + 60],
  ]);
  const buyerPress = frame >= 28 && frame < 40 ? (frame - 28) / 12 : frame >= 92 && frame < 104 ? (frame - 92) / 12 : 0;
  const buyerOpacity = tween(frame, 4, 10) * (1 - tween(frame, 110, 14));

  const team = path(frame, [
    [140, 1980, 980],
    [168, DOCK.x + 50, ROW_Y + 16],
    [210, DOCK.x + 56, ROW_Y + 20],
  ]);
  const teamOpacity = tween(frame, 140, 10);

  return (
    <AbsoluteFill style={{opacity: camIn, transform: `scale(${lerp(1.18, 1, camIn)})`, filter: camIn < 0.95 ? `blur(${(1 - camIn) * 8}px)` : undefined}}>
      <Backdrop />

      <AbsoluteFill style={{alignItems: 'center', top: 130}}>
        <Caption text={c.leadCaption} start={10} variant="caption" maxWidth={1500} pause={{after: c.leadCaptionBreak, frames: 88}} />
      </AbsoluteFill>
      <Burst x={1385} y={178} t={frame - 116} />

      <AbsoluteFill style={{transform: 'scale(1.12)', transformOrigin: '930px 660px'}}>
      {/* Listing */}
      <At x={LISTING.x} y={LISTING.y}>
        <ContentCard kind="product" width={330} />
      </At>
      <At x={BUTTON.x} y={BUTTON.y}>
        <div style={{...type.label, padding: '14px 26px', borderRadius: radius.chip, border: `1.5px solid ${color.ink}`, background: btnPress > 0.5 ? color.ink : color.white, color: btnPress > 0.5 ? color.white : color.ink, transform: `scale(${1 - 0.06 * Math.sin(Math.PI * btnPress)})`, whiteSpace: 'nowrap'}}>
          {c.listingButton}
        </div>
      </At>

      {/* Connector */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - lineOut}}>
        <Connector from={FORM} to={DOCK} progress={draw} tension={0.55} />
      </svg>

      {/* CRM with a gentle perspective tilt */}
      <div style={{position: 'absolute', left: CRM_LEFT, top: CRM_TOP, perspective: 1600}}>
        <div style={{transform: `rotateY(${tilt}deg)`, transformOrigin: '0% 50%'}}>
          <PipelinePanel width={CRM_W} title={c.crmTitle} stages={c.stages} incoming={incoming} highlight={highlight} newLabel={c.crmRow} />
        </div>
        <div style={{position: 'absolute', right: -20, top: -26, transform: `scale(${done})`, opacity: Math.min(1, done)}}>
          <Chip text={c.crmDone} icon="check" inverted />
        </div>
      </div>

      {/* Enquiry form */}
      <At
        x={lerp(LISTING.x, FORM.x, formIn)}
        y={FORM.y}
        style={{opacity: formIn * (1 - collapse), transform: `translate(-50%,-50%) scale(${lerp(0.88, 1, formIn) * lerp(1, 0.3, collapse)})`, zIndex: 5}}
      >
        <EnquiryForm labels={c.formLabels} values={c.formValues} typed={c.formMessage.slice(0, typedN)} caret={typing && Math.floor(frame / 8) % 2 === 0} autofill={autofill} press={press} button={c.formButton} />
      </At>

      {/* Travelling lead with motion blur */}
      <MotionBlur amount={Math.min(30, speed * 0.9)} style={{zIndex: 6}}>
        <At x={chipPos.x} y={chipPos.y} style={{opacity: chipIn * (1 - chipOut), transform: `translate(-50%,-50%) scale(${lerp(0.7, 1, chipIn) * lerp(1, 0.85, chipOut)})`}}>
          <Chip text={c.leadChip} inverted />
        </At>
      </MotionBlur>

      <Cursor x={buyer.x} y={buyer.y} name={c.buyerCursor} press={buyerPress} opacity={buyerOpacity} tone="sand" />
      <Cursor x={team.x} y={team.y} name={c.teamCursor} opacity={teamOpacity} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
