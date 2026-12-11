import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {OpeningTitle, Direction} from '../scenes/OpeningTitle';
import {LeadToCrm} from '../scenes/LeadToCrm';
import {sample} from '../storyboard/sample';

export const StyleSample: React.FC<{direction?: Direction; music?: boolean}> = ({direction = 'minimal', music = true}) => {
  const s = sample.scenes;
  return (
    <AbsoluteFill>
      <Sequence from={s.lead.from} durationInFrames={s.lead.duration}>
        <LeadToCrm />
      </Sequence>
      <Sequence from={s.opening.from} durationInFrames={s.opening.duration}>
        <OpeningTitle direction={direction} />
      </Sequence>
      {music && <Audio src={staticFile('audio/sample-bed.wav')} />}
    </AbsoluteFill>
  );
};

/** 5-second visual direction: the title reveal moment only. */
export const DirectionClip: React.FC<{direction: Direction}> = ({direction}) => (
  <AbsoluteFill>
    <Sequence from={-70}>
      <OpeningTitle direction={direction} />
    </Sequence>
  </AbsoluteFill>
);
