export interface CharacterConfig {
  id: string;
  name: string;
  x: number; // horizontal position in px (0..1920)
  y: number; // vertical anchor in px (0..1080)
  scale: number;
  primaryColor: string;
  accentColor: string;
  bobSpeed: number;
  bobPhase: number;
}

export const EPISODE_CONFIG = {
  id: 'TidebellEpisode',
  title: 'TIDEBELL ISLAND',
  subtitle: 'Starter Episode — Underwater Scene',
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 450, // 15 seconds starter clip (increase to 27000 for 15 minutes)
};

// Five customizable character slots. Rename or swap colors/SVG artwork as needed.
export const CHARACTERS: CharacterConfig[] = [
  {
    id: 'char-1',
    name: 'Character 1',
    x: 420,
    y: 660,
    scale: 1.0,
    primaryColor: '#ff8a5b',
    accentColor: '#ffd166',
    bobSpeed: 0.06,
    bobPhase: 0.0,
  },
  {
    id: 'char-2',
    name: 'Character 2',
    x: 690,
    y: 590,
    scale: 0.92,
    primaryColor: '#4cc9f0',
    accentColor: '#b5f8ff',
    bobSpeed: 0.055,
    bobPhase: 1.2,
  },
  {
    id: 'char-3',
    name: 'Character 3',
    x: 960,
    y: 640,
    scale: 1.08,
    primaryColor: '#80ed99',
    accentColor: '#c7f9cc',
    bobSpeed: 0.05,
    bobPhase: 2.5,
  },
  {
    id: 'char-4',
    name: 'Character 4',
    x: 1230,
    y: 600,
    scale: 0.95,
    primaryColor: '#c77dff',
    accentColor: '#f3d5ff',
    bobSpeed: 0.065,
    bobPhase: 3.7,
  },
  {
    id: 'char-5',
    name: 'Character 5',
    x: 1500,
    y: 665,
    scale: 0.98,
    primaryColor: '#ffbe0b',
    accentColor: '#fff3b0',
    bobSpeed: 0.058,
    bobPhase: 4.9,
  },
];
