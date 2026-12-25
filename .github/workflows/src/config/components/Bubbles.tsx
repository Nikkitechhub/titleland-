import React, { useMemo } from 'react';
import { AbsoluteFill, random, useCurrentFrame } from 'remotion';

interface BubbleSpec {
  id: number;
  baseX: number;
  startOffset: number;
  radius: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  opacity: number;
}

export const Bubbles: React.FC<{ count?: number }> = ({ count = 42 }) => {
  const frame = useCurrentFrame();

  const bubbles = useMemo<BubbleSpec[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      baseX: random(`bubble-x-${i}`) * 1920,
      startOffset: random(`bubble-y-${i}`) * 1240,
      radius: 5 + random(`bubble-r-${i}`) * 18,
      speed: 1.6 + random(`bubble-s-${i}`) * 2.8,
      swayAmp: 10 + random(`bubble-a-${i}`) * 24,
      swayFreq: 0.03 + random(`bubble-f-${i}`) * 0.04,
      opacity: 0.25 + random(`bubble-o-${i}`) * 0.45,
    }));
  }, [count]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {bubbles.map((b) => {
          const travel = (frame * b.speed + b.startOffset) % 1240;
          const cy = 1160 - travel;
          const cx = b.baseX + Math.sin(frame * b.swayFreq + b.id) * b.swayAmp;
          return (
            <g key={b.id} opacity={b.opacity}>
              <circle
                cx={cx}
                cy={cy}
                r={b.radius}
                fill="rgba(190, 245, 255, 0.14)"
                stroke="rgba(220, 252, 255, 0.85)"
                strokeWidth="2"
              />
              <circle
                cx={cx - b.radius * 0.32}
                cy={cy - b.radius * 0.32}
                r={Math.max(1.5, b.radius * 0.22)}
                fill="rgba(255, 255, 255, 0.9)"
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
