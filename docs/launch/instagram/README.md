# Instagram launch kit

Ready to post: `out/c01.png` to `out/c08.png` (carousel, 4:5), `out/s01.png` to `out/s04.png` (stories, 9:16) and `out/launch-reel.mp4`. Captions, alt text, stickers and a posting order are in `captions.md`.

## How it was made
- **Slides:** HTML and CSS in `src/` (same palette, type and paper-slip shapes as the website), rendered to PNG by headless Chrome (`scripts/render.mjs`). Edit `src/kit.html`, then run `node scripts/render.mjs`.
- **3D scene stills:** hand-placed camera shots of the real three.js scene from the website (`scripts/capture-scene.mjs`). They need a temporary local-only patch (a `window.__shot` pose hook in `components/scene/yearScene.ts`) that is not part of the product. The cover stills go through `scripts/clean-captures.sh` to hide a faint glow edge.
- **App screens:** captured from the live site (`scripts/capture.mjs`), at 3x.
- **Reel:** the live site's pinned "363" scene scrolled on a phone-sized viewport and recorded frame by frame (`scripts/capture-year-frames.mjs`), joined to the cover and call-to-action cards with ffmpeg crossfades.
- **Tools:** headless Chrome, ffmpeg, Node 22. No paid services.

## Higgsfield and Claude Design
- **Higgsfield** is connected, but the account has 0 credits and no free generations, so nothing was generated. It is not needed for this kit: real captures of the product are more on-brand than AI imagery. If you top up, good uses are a moonlit-water loop as a story background and a subtle paper-grain texture (about 1 credit per image at the default model).
- **Claude Design:** the slides are plain HTML, so they can be opened as a design artifact later if you want to edit them visually.

## Picture credits
- Full moon photograph: NASA, CC0, via rawpixel (`assets/moon.jpg`).
- "Woman Reading by Lamplight", etching by Félix-Hilaire Buhot, CC0, via Wikimedia Commons (`assets/lamp.jpg`).
