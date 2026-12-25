import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Bubbles } from '../components/Bubbles';
import { Character } from '../components/Character';
import { KelpForest } from '../components/KelpForest';
import { OceanBackdrop } from '../components/OceanBackdrop';
import { TitleOverlay } from '../components/TitleOverlay';
import { CHARACTERS } from '../config/episode';

export const TidebellScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Gentle cinematic camera push-in and horizontal pan
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);
  const cameraPanX = interpolate(frame, [0, durationInFrames], [0, -24]);
  const cameraPanY = interpolate(frame, [0, durationInFrames], [0, -10]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#021120', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${cameraPanX}px, ${cameraPanY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <OceanBackdrop />
        <KelpForest />
        {CHARACTERS.map((character) => (
          <Character key={character.id} character={character} />
        ))}
        <Bubbles count={46} />
      </AbsoluteFill>
      <TitleOverlay />
    </AbsoluteFill>
  );
};
