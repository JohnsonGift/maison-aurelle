import React, {useId} from 'react';

/**
 * Cheap directional motion blur for whips and fast travel: an SVG Gaussian blur
 * stretched along one axis. `amount` in px (0 = off).
 */
export const MotionBlur: React.FC<{amount: number; axis?: 'x' | 'y'; children: React.ReactNode; style?: React.CSSProperties}> = ({amount, axis = 'x', children, style}) => {
  const id = 'mb' + useId().replace(/:/g, '');
  const on = amount > 0.4;
  const dev = axis === 'x' ? `${amount} 0` : `0 ${amount}`;
  return (
    <div style={{position: 'absolute', inset: 0, filter: on ? `url(#${id})` : undefined, ...style}}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={dev} />
        </filter>
      </svg>
      {children}
    </div>
  );
};
