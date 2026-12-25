import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

const KELP_STRANDS = [
  { x: 110, height: 420, width: 22, color: '#0f5c4d', phase: 0.0 },
  { x: 175, height: 320, width: 18, color: '#147a66', phase: 1.1 },
  { x: 250, height: 260, width: 16, color: '#0d4e42', phase: 2.0 },
  { x: 1680, height: 300, width: 18, color: '#0d4e42', phase: 0.6 },
  { x: 1755, height: 440, width: 24, color: '#147a66', phase: 1.8 },
  { x: 1835, height: 350, width: 20, color: '#0f5c4d', phase: 2.7 },
];

export const KelpForest: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {KELP_STRANDS.map((k, idx) => {
          const sway = Math.sin(frame * 0.04 + k.phase) * 34;
          const baseY = 1090;
          const topY = baseY - k.height;
          const midY = baseY - k.height * 0.5;
          const d = `M ${k.x} ${baseY} Q ${k.x - sway * 0.7} ${midY} ${k.x + sway} ${topY}`;
          return (
            <path
              key={idx}
              d={d}
              stroke={k.color}
              strokeWidth={k.width}
              strokeLinecap="round"
              fill="none"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
