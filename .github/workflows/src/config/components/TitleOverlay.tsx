import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { EPISODE_CONFIG } from '../config/episode';

export const TitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20, 95, 130], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 25], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0.01) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 110,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          color: '#eefcff',
          fontFamily: 'sans-serif',
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: '0.1em',
          textShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
        }}
      >
        {EPISODE_CONFIG.title}
      </div>
      <div
        style={{
          marginTop: 12,
          color: '#9ee9ff',
          fontFamily: 'sans-serif',
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          textShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
        }}
      >
        {EPISODE_CONFIG.subtitle}
      </div>
    </AbsoluteFill>
  );
};
