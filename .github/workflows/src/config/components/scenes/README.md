# TIDEBELL ISLAND — GitHub Video Starter (TypeScript + Remotion)

This is a **TypeScript / React** video project (no Python) built with [Remotion](https://www.remotion.dev/). It renders a finished **1080p MP4** underwater scene featuring animated sunlight rays, swaying kelp, rising bubbles, gentle camera movement, a title overlay, and **5 character rigs** — directly inside **GitHub Actions**.

## Quick Start on GitHub (No Local Setup Needed)

1. Create a new GitHub repository (for example, `tidebell-island-video`).
2. Upload/push the contents of this folder to the `main` branch.
3. Open the **Actions** tab in your GitHub repository.
4. Wait for **Render TIDEBELL ISLAND Video** to finish (or click **Run workflow** manually).
5. Download the **`tidebell-island-mp4`** artifact to get your finished `tidebell-island.mp4` video.

## Customizing Your Episode

- **Episode length, title, and 5 characters**: Edit `src/config/episode.ts`
  - Change each character's `name`, `primaryColor`, `accentColor`, position (`x`, `y`), and `bobSpeed`.
  - Increase `durationInFrames` (at `30` fps: `1800` frames = 1 minute, `27000` frames = 15 minutes).
- **Character artwork**: Edit `src/components/Character.tsx` to replace the starter SVG fish rig with custom SVGs, PNG sprites, or `<Img />` assets.
- **Scene & camera motion**: Edit `src/scenes/TidebellScene.tsx` to adjust camera zoom, pan, or add new `<Sequence>` scenes for each part of the episode.

## Running Locally (Optional)

Requires Node.js 18+:

```bash
npm install
npm start            # Opens interactive Remotion Studio preview
npm run build        # Renders out/tidebell-island.mp4
npm run render:preview  # Quick 5-second test render
