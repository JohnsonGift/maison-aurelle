import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Opening} from '../scenes/Opening';
import {Direction, TitleRing} from '../scenes/TitleRing';
import {LeadToCrm} from '../scenes/LeadToCrm';
import {sample} from '../storyboard/sample';

export const StyleSample: React.FC<{direction?: Direction; music?: boolean}> = ({direction = 'energetic', music = true}) => {
  const s = sample.scenes;
  return (
    <AbsoluteFill>
      <Sequence from={s.lead.from} durationInFrames={s.lead.duration}>
        <LeadToCrm />
      </Sequence>
      <Sequence from={s.title.from} durationInFrames={s.title.duration}>
        <TitleRing direction={direction} />
      </Sequence>
      <Sequence from={s.opening.from} durationInFrames={s.opening.duration}>
        <Opening />
      </Sequence>
      {music && <Audio src={staticFile('audio/sample-bed.wav')} />}
    </AbsoluteFill>
  );
};

/** 5-second visual direction: the title reveal moment. */
export const DirectionClip: React.FC<{direction: Direction}> = ({direction}) => (
  <AbsoluteFill>
    <TitleRing direction={direction} whipIn={false} />
  </AbsoluteFill>
);
