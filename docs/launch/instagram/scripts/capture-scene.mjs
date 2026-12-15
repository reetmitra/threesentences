// Marketing stills of the 3D scene at hand-placed camera poses. Needs the local site built with the
// temporary window.__shot hook in components/scene/yearScene.ts (NOT part of the product). Usage: node capture-scene.mjs [url]
import { Browser, sleep } from '/Users/reetmitra/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'assets', 'captures');
const url = process.argv[2] || 'http://localhost:3100/';
const R = 7.2;
const inside = (a, fov, lit) => ({ cam: [0, 0.1, 0], look: [Math.sin(a) * R, 0, Math.cos(a) * R], fov, vx: 0, vy: 0, yaw: 0, lit, moon: [0, 0.2, 0], moonS: 0.4, dim: 1, calm: 0, calmX: 0.5 });
const poses = {
  feed: {
    cover: { cam: [0, 5, 32], look: [0, 0, 0], fov: 34, vx: 0, vy: 0.14, yaw: -0.4, lit: 60, moon: [-5.5, 4.5, -6], moonS: 2.1, dim: 1, calm: 0, calmX: 0.5 },
    // one of the two grace slips (night 263) faces the camera, so the paper-white slip sits in the middle of a fully lit wall
    'year-out': { cam: [0, 3.2, 21], look: [0, 0, 0], fov: 34, vx: 0, vy: 0.1, yaw: 1.803, lit: 363, moon: [0, -80, -60], moonS: 1, dim: 1, calm: 0, calmX: 0.5 },
    inside: inside(1.2, 78, 230),
  },
  story: {
    cover: { cam: [0, 6, 46], look: [0, 0, 0], fov: 34, vx: 0, vy: 0.1, yaw: -0.4, lit: 60, moon: [-5, 8.5, -6], moonS: 2.6, dim: 1, calm: 0, calmX: 0.5 },
    'year-out': { cam: [0, 3.2, 27], look: [0, 0, 0], fov: 34, vx: 0, vy: 0.08, yaw: 1.803, lit: 363, moon: [0, -80, -60], moonS: 1, dim: 1, calm: 0, calmX: 0.5 },
    inside: inside(1.2, 100, 230),
  },
};
const HIDE = `(() => { const s = document.createElement('style'); s.textContent = '.page,.skip,.night-tip{opacity:0 !important;pointer-events:none}'; document.head.appendChild(s); })()`;
const browser = await Browser.launch({ width: 1440, height: 900 });
for (const [tag, [W, H]] of [['feed', [1080, 1350]], ['story', [1080, 1920]]]) {
  const page = await browser.newPage({ width: W, height: H, dsf: 1, reducedMotion: true });
  await page.goto(url, { settleMs: 5000 });
  await page.eval(HIDE);
  for (const [name, pose] of Object.entries(poses[tag])) {
    await page.eval(`window.__shot = ${JSON.stringify(pose)}`);
    await sleep(1800);
    await page.screenshot({ path: join(out, `shot-${name}-${tag}.png`), format: 'png' });
    console.log('shot', name, tag);
  }
  await page.close();
}
await browser.close();
