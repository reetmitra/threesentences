// Records the pinned "363, not 365" scene of the live site on a 1080x1920 phone viewport, frame by frame.
// Reduced-motion is emulated so every frame is exact (no easing lag). Usage: node capture-year-frames.mjs <framesDir> [frames] [url]
import { Browser, sleep } from '/Users/reetmitra/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { join } from 'node:path';
const dir = process.argv[2];
const N = Number(process.argv[3] || 120);
const url = process.argv[4] || 'https://three63.com/';
const browser = await Browser.launch({ width: 360, height: 640 });
const page = await browser.newPage({ width: 360, height: 640, dsf: 3, mobile: true, reducedMotion: true });
await page.goto(url, { settleMs: 6500 });
await page.eval(`(() => { const s = document.createElement('style'); s.textContent = '.nav{display:none !important}'; document.head.appendChild(s); })()`);
const { top, span } = await page.eval(`(() => { const r = document.getElementById('year').getBoundingClientRect(); return { top: r.top + scrollY, span: r.height - innerHeight }; })()`);
for (let i = 0; i < N; i++) {
  const p = i / (N - 1);
  await page.eval(`window.scrollTo({top: ${top + p * span}, behavior: 'instant'})`);
  await sleep(160);
  await page.screenshot({ path: join(dir, `f_${String(i).padStart(4, '0')}.jpg`), format: 'jpeg', quality: 90 });
  if (i % 20 === 0) console.log('frame', i, 'of', N);
}
await browser.close();
