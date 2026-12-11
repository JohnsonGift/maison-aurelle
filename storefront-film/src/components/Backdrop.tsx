import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {color} from '../brand/tokens';

/** Warm paper background, faint dot grid and a soft vignette. `tone="ink"` inverts. */
export const Backdrop: React.FC<{tone?: 'paper' | 'ink'; grid?: boolean; drift?: boolean}> = ({
  tone = 'paper',
  grid = false,
  drift = false,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const bg = tone === 'paper' ? color.paper : color.ink;
  const dot = tone === 'paper' ? 'rgba(67,67,67,0.10)' : 'rgba(255,255,255,0.08)';
  const offset = drift ? (frame * 0.15) % 32 : 0;
  return (
    <AbsoluteFill style={{background: bg}}>
      {grid && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${dot} 1.2px, transparent 1.4px)`,
            backgroundSize: '32px 32px',
            backgroundPosition: `${offset}px ${offset * 0.5}px`,
            maskImage: 'radial-gradient(ellipse 70% 65% at 50% 50%, black 10%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 65% at 50% 50%, black 10%, transparent 75%)',
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background:
            tone === 'paper'
              ? 'none'
              : 'radial-gradient(ellipse 90% 80% at 50% 45%, rgba(255,255,255,0.06), rgba(0,0,0,0) 70%)',
        }}
      />
    </AbsoluteFill>
  );
};
