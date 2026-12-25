import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { CharacterConfig } from '../config/episode';

export const Character: React.FC<{ character: CharacterConfig }> = ({ character }) => {
  const frame = useCurrentFrame();

  const bobY = Math.sin(frame * character.bobSpeed + character.bobPhase) * 16;
  const tilt = Math.sin(frame * character.bobSpeed * 0.8 + character.bobPhase) * 3.5;

  // Periodic blink every ~110 frames
  const blinkCycle = (frame + Math.floor(character.bobPhase * 20)) % 110;
  const eyeScaleY = blinkCycle > 103 ? 0.15 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: character.x,
        top: character.y + bobY,
        transform: `translate(-50%, -50%) scale(${character.scale}) rotate(${tilt}deg)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <svg width="160" height="160" viewBox="0 0 160 160">
        {/* Glow halo */}
        <circle cx="80" cy="82" r="62" fill={character.accentColor} opacity="0.16" />
        {/* Tail fin */}
        <path
          d="M28,82 L6,58 L14,82 L6,106 Z"
          fill={character.accentColor}
          opacity="0.92"
        />
        {/* Body */}
        <ellipse
          cx="82"
          cy="82"
          rx="52"
          ry="40"
          fill={character.primaryColor}
          stroke="#ffffff"
          strokeWidth="3"
          strokeOpacity="0.65"
        />
        {/* Side fin */}
        <ellipse
          cx="74"
          cy="94"
          rx="16"
          ry="9"
          transform={`rotate(${Math.sin(frame * 0.18 + character.bobPhase) * 18} 74 94)`}
          fill={character.accentColor}
          opacity="0.9"
        />
        {/* Eye */}
        <g transform={`translate(106, 72) scale(1, ${eyeScaleY})`}>
          <circle cx="0" cy="0" r="8.5" fill="#ffffff" />
          <circle cx="2.5" cy="0" r="4.5" fill="#0d1b2a" />
          <circle cx="4" cy="-2" r="1.6" fill="#ffffff" />
        </g>
        {/* Friendly smile */}
        <path
          d="M112,92 Q122,98 130,90"
          fill="none"
          stroke="#0d1b2a"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          marginTop: 6,
          padding: '4px 12px',
          borderRadius: 999,
          backgroundColor: 'rgba(2, 17, 32, 0.55)',
          color: '#e6f9ff',
          fontFamily: 'sans-serif',
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: '0.03em',
          border: '1px solid rgba(190, 245, 255, 0.25)',
        }}
      >
        {character.name}
      </div>
    </div>
  );
};
