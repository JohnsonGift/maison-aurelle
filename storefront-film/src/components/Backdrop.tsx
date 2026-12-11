import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {color} from '../brand/tokens';

/** Warm paper background, faint dot grid and a soft vignette. `tone="ink"` inverts. */
export const Backdrop: React.FC<{tone?: 'paper' | 'ink'; grid?: boolean; drift?: boolean}> = ({
  tone = 'paper',
  grid = true,
  drift = true,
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
              ? 'radial-gradient(ellipse 90% 80% at 50% 45%, rgba(255,255,255,0.65), rgba(237,234,228,0) 70%)'
              : 'radial-gradient(ellipse 90% 80% at 50% 45%, rgba(255,255,255,0.06), rgba(0,0,0,0) 70%)',
        }}
      />
      <svg width={width} height={height} style={{position: 'absolute', opacity: tone === 'paper' ? 0.05 : 0.08, mixBlendMode: 'multiply'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(frame / 2) % 6} stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
