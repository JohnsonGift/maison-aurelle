import React from 'react';
import {Composition} from 'remotion';
import {loadBrandFonts} from './brand/fonts';
import {DirectionClip, StyleSample} from './compositions/StyleSample';
import {SAMPLE_DURATION} from './storyboard/sample';

loadBrandFonts();

export const Root: React.FC = () => (
  <>
    <Composition id="StyleSample" component={StyleSample} durationInFrames={SAMPLE_DURATION} fps={30} width={1920} height={1080} defaultProps={{direction: 'minimal' as const, music: true}} />
    <Composition id="StyleSampleEnergetic" component={StyleSample} durationInFrames={SAMPLE_DURATION} fps={30} width={1920} height={1080} defaultProps={{direction: 'energetic' as const, music: true}} />
    <Composition id="DirectionMinimal" component={DirectionClip} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{direction: 'minimal' as const}} />
    <Composition id="DirectionEnergetic" component={DirectionClip} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{direction: 'energetic' as const}} />
  </>
);
