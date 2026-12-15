// Renders every .slide in src/kit.html to a PNG in out/. Usage: node render.mjs   (Chrome + the taste-skill CDP helper, Node 22+)
import { Browser, sleep } from '/Users/reetmitra/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'out');
const browser = await Browser.launch({ width: 1080, height: 1920 });
const page = await browser.newPage({ width: 1080, height: 1920, dsf: 1 });
await page.goto(pathToFileURL(join(here, '..', 'src', 'kit.html')).href, { settleMs: 2500 });
await page.eval('document.fonts.ready.then(() => true)');
await sleep(1500);
const slides = await page.eval(`[...document.querySelectorAll('.slide')].map(el => { const r = el.getBoundingClientRect(); return { id: el.id, x: r.left, y: r.top + scrollY, width: r.width, height: r.height }; })`);
for (const s of slides) {
  await page.eval(`window.scrollTo({top: ${s.y}, behavior: 'instant'})`);
  await sleep(250);
  await page.screenshot({ path: join(out, `${s.id}.png`), format: 'png', fullPage: false, clip: { x: s.x, y: s.y, width: s.width, height: s.height } });
  console.log('rendered', s.id, s.width + 'x' + s.height);
}
await browser.close();
