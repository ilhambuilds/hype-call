// Independent paired verification: v8.5 vs v8.4, same block, alternating order.
// Only the 4 decisive configs from the probe report. Local files only.
import { chromium } from '/home/hatch/.npm/_npx/360550e4913b8759/node_modules/playwright-core/index.mjs';
import os from 'node:os';

const V84 = 'file:///home/hatch/workspace/cloud9-jetbrains/junie-v84/hype-call-v8.4.html';
const V85 = 'file:///home/hatch/workspace/cloud9-jetbrains/junie-v85/hype-call-v8.5.html';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function stats(deltas) {
  if (!deltas.length) return null;
  const s = [...deltas].sort((a, b) => a - b);
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  const q = (p) => s[Math.min(s.length - 1, Math.floor(s.length * p))];
  return { n: s.length, avgMs: +avg.toFixed(2), fps: +(1000 / avg).toFixed(1), p95: +q(0.95).toFixed(1), over100ms: s.filter((d) => d > 100).length };
}
function summarize(rows) {
  const byPhase = {};
  for (const r of rows) (byPhase[r.s] = byPhase[r.s] || []).push(r.d);
  const out = { total: stats(rows.map((r) => r.d)), phases: {} };
  for (const [ph, ds] of Object.entries(byPhase)) out.phases[ph] = stats(ds);
  const lowOn = rows.filter((r) => r.low === 1).length;
  out.lowFraction = rows.length ? +(lowOn / rows.length).toFixed(2) : 0;
  return out;
}
async function startSampler(page) {
  await page.evaluate(() => {
    window.__probe = []; window.__probeOn = true;
    let last = performance.now();
    function tick(t) {
      if (!window.__probeOn) return;
      window.__probe.push({ d: t - last, s: (typeof S !== 'undefined' ? S : '?'), r: (typeof round !== 'undefined' ? round : -1), low: (typeof LOW !== 'undefined' ? LOW : -1) });
      last = t; requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
async function stopSampler(page) {
  return page.evaluate(() => { window.__probeOn = false; const rows = window.__probe; window.__probe = []; return rows; });
}
async function playMatch(page, capMs = 170000) {
  await page.keyboard.press('Space'); await sleep(400);
  await page.keyboard.press('Space'); await sleep(400);
  for (const k of ['KeyA', 'KeyF', 'KeyF', 'KeyF']) { await page.keyboard.press(k); await sleep(120); }
  await sleep(10500);
  const t0 = Date.now();
  while (Date.now() - t0 < capMs) {
    const cur = await page.evaluate(() => ({ S, round, wins: [...wins] }));
    if (cur.S === 'end') return { end: cur, ms: Date.now() - t0 };
    if (cur.S === 'call') { await page.keyboard.press('KeyA'); await sleep(150); }
    else if (cur.S === 'beat') {
      const next = await page.evaluate(() => {
        const n0 = notes[0].find((o) => !o.r);
        if (!n0) return null;
        return { t: n0.t, now: AT() - off, T0 };
      });
      if (next && next.now >= next.T0 + next.t - 25) { await page.keyboard.press('KeyF'); await sleep(30); }
      else await sleep(50);
    } else await sleep(200);
  }
  return { end: null, ms: Date.now() - t0, timeout: true };
}
async function runConfig(browser, cfg, url) {
  console.log(`\n===== ${cfg.ver} ${cfg.name} | ${cfg.w}x${cfg.h} dpr=${cfg.dpr} throttle=${cfg.rate}x | loadavg ${os.loadavg().map(v=>v.toFixed(2)).join('/')}`);
  const ctx = await browser.newContext({ viewport: { width: cfg.w, height: cfg.h }, deviceScaleFactor: cfg.dpr, isMobile: !!cfg.mobile, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('page: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const reqs = [];
  page.on('request', (r) => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) reqs.push(r.url()); });
  await page.addInitScript(() => { try { localStorage.setItem('hc_df', '1'); } catch (e) {} });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cfg.rate });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await sleep(2500);
  const boot = await page.evaluate(() => {
    const c = document.querySelector('#c');
    const f = document.querySelector('#fire');
    return { S, LOW, innerW: innerWidth, innerH: innerHeight, dpr: window.devicePixelRatio,
      canvas: c ? { w: c.width, h: c.height, mp: +((c.width * c.height) / 1e6).toFixed(2) } : null,
      fire: f ? { w: f.width, h: f.height, mp: +((f.width * f.height) / 1e6).toFixed(2) } : null };
  });
  console.log('  boot:', JSON.stringify(boot));
  await startSampler(page);
  const match = await playMatch(page);
  const rows = await stopSampler(page);
  const sum = summarize(rows);
  const endState = await page.evaluate(() => ({ S, LOW, wins: [...wins], round }));
  console.log('  MATCH end:', JSON.stringify(match.end), 'wallMs:', match.ms, 'timeout:', !!match.timeout);
  console.log('  beat:', JSON.stringify(sum.phases.beat), 'LOW frac:', sum.lowFraction, 'total:', JSON.stringify(sum.total));
  console.log('  end state:', JSON.stringify(endState), 'errors:', JSON.stringify(errors), 'extReq:', JSON.stringify(reqs));
  await ctx.close();
  return { ver: cfg.ver, cfg: cfg.name, boot, match, beat: sum.phases.beat, lowFraction: sum.lowFraction, endState, errors, extReq: reqs };
}

const CONFIGS = [
  { name: 'MOBILE-portrait 390x844', w: 390, h: 844, dpr: 2, mobile: true, rate: 4 },
  { name: 'DESKTOP-tall 980x2000', w: 980, h: 2000, dpr: 2, mobile: false, rate: 4 },
  { name: 'MOBILE-portrait 390x844', w: 390, h: 844, dpr: 2, mobile: true, rate: 6 },
  { name: 'DESKTOP-tall 980x2000', w: 980, h: 2000, dpr: 2, mobile: false, rate: 6 },
];

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--no-sandbox'],
});
const results = [];
for (const cfg of CONFIGS) {
  results.push(await runConfig(browser, { ...cfg, ver: 'v8.5' }, V85));
  results.push(await runConfig(browser, { ...cfg, ver: 'v8.4' }, V84));
}
await browser.close();
console.log('\n=== PAIRED RESULTS ===');
for (const r of results) console.log(r.ver, '|', r.cfg, '| beat fps:', r.beat ? r.beat.fps : null, '| p95:', r.beat ? r.beat.p95 : null, '| LOW frac:', r.lowFraction, '| end:', JSON.stringify(r.endState), '| errors:', r.errors.length, '| extReq:', r.extReq.length);
console.log('=== PAIRED PROBE DONE ===');
