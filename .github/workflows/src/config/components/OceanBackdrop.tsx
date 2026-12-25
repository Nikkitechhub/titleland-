import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const OceanBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const rayShift = Math.sin(frame * 0.025) * 40;

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #0b5d7a 0%, #073b56 42%, #041f35 80%, #021120 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Sunlight god rays from the surface */}
      {[0, 1, 2, 3, 4].map((index) => {
        const left = 120 + index * 390 + rayShift * (index % 2 === 0 ? 1 : -0.7);
        const opacity = 0.09 + 0.04 * Math.sin(frame * 0.04 + index * 1.4);
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: -120,
              left,
              width: 170 + (index % 2) * 50,
              height: 1180,
              background:
                'linear-gradient(180deg, rgba(160, 240, 255, 0.7) 0%, rgba(120, 220, 255, 0) 88%)',
              transform: 'rotate(-16deg)',
              transformOrigin: 'top center',
              opacity,
              filter: 'blur(8px)',
            }}
          />
        );
      })}

      {/* Sandy seabed contour */}
      <svg
        width="1920"
        height="340"
        viewBox="0 0 1920 340"
        style={{ position: 'absolute', bottom: 0, left: 0 }}
      >
        <path
          d="M0,180 C300,110 560,240 940,165 C1320,90 1600,220 1920,145 L1920,340 L0,340 Z"
          fill="#0d3545"
        />
        <path
          d="M0,220 C360,170 720,280 1120,210 C1480,150 1720,250 1920,205 L1920,340 L0,340 Z"
          fill="#12424f"
        />
      </svg>
    </AbsoluteFill>
  );
};
