// Captures the 3D scene (without any page text) and the four app screens from the live site.
// Usage: node capture.mjs [url] [apps-only]   Requires Chrome and the CDP helper from the taste-skill (Node 22+).
import { Browser, sleep } from '/Users/reetmitra/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'assets', 'captures');
const url = process.argv[2] || 'https://three63.com/';
const browser = await Browser.launch({ width: 1440, height: 900 });
const appsOnly = process.argv[3] === 'apps-only';

// 1) The scene alone: hide every piece of page text, keep the canvas.
const HIDE = `(() => { const s = document.createElement('style'); s.textContent = '.page,.skip,.night-tip{opacity:0 !important;pointer-events:none}'; document.head.appendChild(s); })()`;
for (const [W, H, tag] of appsOnly ? [] : [[1080, 1350, 'feed'], [1080, 1920, 'story']]) {
  const page = await browser.newPage({ width: W, height: H, dsf: 1 });
  await page.goto(url, { settleMs: 6500 });
  await page.eval(HIDE);
  for (const [name, expr] of [
    ['hero', 'window.scrollTo({top:0,behavior:"instant"})'],
    ['year-inside', `(() => { const r = document.getElementById('year').getBoundingClientRect(); window.scrollTo({top: r.top + scrollY + 0.45 * (r.height - innerHeight), behavior:'instant'}); })()`],
    ['year-out', `(() => { const r = document.getElementById('year').getBoundingClientRect(); window.scrollTo({top: r.top + scrollY + 0.995 * (r.height - innerHeight), behavior:'instant'}); })()`],
  ]) {
    await page.eval(expr);
    await sleep(4500);
    await page.screenshot({ path: join(out, `scene-${name}-${tag}.png`), format: 'png' });
    console.log('scene', name, tag);
  }
  await page.close();
}

// 2) The app screens, drawn by the site: phone layout shows each one in its own step.
{
  const page = await browser.newPage({ width: 390, height: 844, dsf: 3, mobile: true });
  await page.goto(url, { settleMs: 4000 });
  // the site's fixed bar would otherwise overlap the top of the tallest screen
  await page.eval(`(() => { const s = document.createElement('style'); s.textContent = '.nav{display:none !important}'; document.head.appendChild(s); })()`);
  const names = ['today', 'checkin', 'patterns', 'circle'];
  for (let i = 0; i < names.length; i++) {
    const rect = await page.eval(`(() => { const el = document.querySelectorAll('#inside .step .app-screen')[${i}]; el.scrollIntoView({block:'center', behavior:'instant'}); return null; })()`);
    await sleep(1200);
    const r = await page.eval(`(() => { const el = document.querySelectorAll('#inside .step .app-screen')[${i}]; const b = el.getBoundingClientRect(); return {x: b.left, y: b.top + scrollY, width: b.width, height: b.height}; })()`);
    await page.screenshot({ path: join(out, `app-${names[i]}.png`), format: 'png', clip: { x: r.x, y: r.y, width: r.width, height: r.height } });
    console.log('app', names[i], Math.round(r.width) + 'x' + Math.round(r.height));
  }
  await page.close();
}
await browser.close();
