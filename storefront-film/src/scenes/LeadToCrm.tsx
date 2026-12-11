import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, ease, radius, type} from '../brand/tokens';
import {Backdrop} from '../components/Backdrop';
import {Caption} from '../components/Caption';
import {Chip} from '../components/Chip';
import {Connector} from '../components/Connector';
import {ContentCard} from '../components/ContentCard';
import {CrmPanel, CRM_ROW_H} from '../components/CrmPanel';
import {EnquiryForm} from '../components/EnquiryForm';
import {At} from '../lib/layout';
import {cubic, lerp, Pt, sCurve, tween} from '../lib/anim';
import {sample} from '../storyboard/sample';

const LISTING: Pt = {x: 470, y: 610};
const FORM: Pt = {x: 880, y: 610};
const CRM_LEFT = 1140;
const CRM_TOP = 360;
const CRM_W = 620;
const ROW_Y = CRM_TOP + 64 + 25 + CRM_ROW_H / 2;
const DOCK: Pt = {x: CRM_LEFT + 150, y: ROW_Y};

/** A buyer enquiry becomes a lead and travels into the CRM. 245f. */
export const LeadToCrm: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const c = sample.copy;

  const camIn = tween(frame, 0, 34, 0, 1, ease.out);
  const listing = tween(frame, 6, 26);
  const crm = tween(frame, 18, 30);
  const enquirePress = tween(frame, 28, 10, 0, 1, ease.inOut);
  const formIn = tween(frame, 36, 30);
  const fill = tween(frame, 56, 42, 0, 1, (t) => t);
  const press = tween(frame, 100, 10, 0, 1, ease.inOut);
  const collapse = tween(frame, 110, 14, 0, 1, ease.in);
  const chipIn = tween(frame, 114, 14);
  const draw = tween(frame, 116, 26, 0, 1, ease.inOut);
  const travel = tween(frame, 128, 36, 0, 1, ease.inOut);
  const chipOut = tween(frame, 160, 8, 0, 1, ease.in);
  const lineOut = tween(frame, 172, 20, 0, 1, ease.in);
  const incoming = tween(frame, 160, 20, 0, 1, ease.out);
  const highlight = 1 - tween(frame, 192, 26, 0, 0.8, ease.inOut);
  const done = spring({frame: frame - 180, fps, config: {damping: 14, stiffness: 170, mass: 0.6}});

  const curve = sCurve(FORM, DOCK, 0.6);
  const chipPos = cubic(...curve, travel);

  return (
    <AbsoluteFill style={{opacity: camIn, transform: `scale(${lerp(1.12, 1, camIn)})`}}>
      <Backdrop />

      <AbsoluteFill style={{alignItems: 'center', top: 140}}>
        <Caption text={c.leadLine1} start={12} exitAt={112} variant="caption" />
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', top: 140}}>
        <Caption text={c.leadLine2} start={128} variant="caption" />
      </AbsoluteFill>

      {/* Listing */}
      <At x={LISTING.x} y={LISTING.y + (1 - listing) * 40} style={{opacity: listing}}>
        <ContentCard kind="product" width={330} />
        <div style={{...type.label, position: 'absolute', left: 18, bottom: -70, padding: '12px 22px', borderRadius: radius.chip, border: `1.5px solid ${color.ink}`, background: enquirePress > 0.5 ? color.ink : color.white, color: enquirePress > 0.5 ? color.white : color.ink, transform: `scale(${1 - 0.06 * Math.sin(Math.PI * enquirePress)})`}}>
          Enquire
        </div>
      </At>

      {/* Connector + travelling lead */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - lineOut}}>
        <Connector from={FORM} to={DOCK} progress={draw} tension={0.6} dashed={false} />
      </svg>

      {/* CRM */}
      <div style={{position: 'absolute', left: CRM_LEFT, top: CRM_TOP + (1 - crm) * 40, opacity: crm}}>
        <CrmPanel width={CRM_W} title={c.crmTitle} incoming={incoming} highlight={highlight} rowLabel={c.leadChip} />
        <div style={{position: 'absolute', right: -24, top: -26, transform: `scale(${done})`, opacity: Math.min(1, done)}}>
          <Chip text={c.crmDone} icon="check" inverted />
        </div>
      </div>

      {/* Enquiry form: slides out from listing, fills, collapses */}
      <At
        x={lerp(LISTING.x, FORM.x, formIn)}
        y={FORM.y}
        style={{opacity: formIn * (1 - collapse), transform: `translate(-50%,-50%) scale(${lerp(0.9, 1, formIn) * lerp(1, 0.35, collapse)})`, zIndex: 2}}
      >
        <EnquiryForm fields={c.formFields} button={c.formButton} fill={fill} press={press} />
      </At>

      {/* Lead chip */}
      <At x={chipPos.x} y={chipPos.y} style={{opacity: chipIn * (1 - chipOut), transform: `translate(-50%,-50%) scale(${lerp(0.7, 1, chipIn) * lerp(1, 0.85, chipOut)})`, zIndex: 3}}>
        <Chip text={c.leadChip} inverted />
      </At>
    </AbsoluteFill>
  );
};
