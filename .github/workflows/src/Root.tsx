import React from 'react';
import { Composition } from 'remotion';
import { EPISODE_CONFIG } from './config/episode';
import { TidebellScene } from './scenes/TidebellScene';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={EPISODE_CONFIG.id}
      component={TidebellScene}
      durationInFrames={EPISODE_CONFIG.durationInFrames}
      fps={EPISODE_CONFIG.fps}
      width={EPISODE_CONFIG.width}
      height={EPISODE_CONFIG.height}
    />
  );
};
