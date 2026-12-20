// rev194: KOTH defending-champion FOXY dubbing, winner row always on
// the end leaderboard, FOXY visible on portrait/landscape end screens,
// and reduce-motion background is not rebuilt every frame on phones.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
let chromium; try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs')); }
const root = path.resolve(import.meta.dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'; const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
const browser = await chromium.launch({ args: ['--no-proxy-server', '--autoplay-policy=no-user-gesture-required'] });
let fail = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fail++; };

for (const [w, h, name] of [[390, 844, 'portrait'], [844, 390, 'landscape']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('hc_hill', JSON.stringify({ enabled: true, champion: { id: 'a', name: 'ILH', streak: 2 }, queue: [{ id: 'b', name: 'XYZ' }] }));
    localStorage.setItem('hc_lb', JSON.stringify([{n:'AAA',w:9,h:900,a:90},{n:'BBB',w:8,h:800,a:90},{n:'CCC',w:7,h:700,a:90},{n:'DDD',w:6,h:600,a:90},{n:'EEE',w:5,h:500,a:90},{n:'ILH',w:2,h:400,a:90}]));
  });
  await page.goto(`http://127.0.0.1:${port}/index.html?splash=0&booth=1`);
  await page.waitForTimeout(1800);
  // reduce-motion bg rebuild count over 3 s of attract (phone tier)
  const bg0 = await page.evaluate(() => window.__hcBgBuilds || 0);
  await page.waitForTimeout(3000);
  const bg1 = await page.evaluate(() => window.__hcBgBuilds || 0);
  const perf = await page.evaluate(() => window.__hcPerfMode());
  console.log(name, 'perf', JSON.stringify(perf), 'bgBuilds/3s', bg1 - bg0);
  if (perf.reduceMotion) ok(bg1 - bg0 <= 1, `${name}: reduce-motion bg rebuilt ${bg1 - bg0}x in 3s (<=1)`);
  // defending champion wins again -> FOXY must speak a champion line
  await page.evaluate(() => {
    aud(); interacted = 1; cpu = false; quick = false; WT = 3; wins = [3, 1];
    nm = [hillName({ name: 'ILH' }), hillName({ name: 'XYZ' })];
    hillMatch = { first: { id: 'a', name: 'ILH' }, challenger: { id: 'b', name: 'XYZ' }, newChampion: false };
    bh = [1200, 800]; bc = [5, 3]; matchPerfect = [10, 5]; hit = [20, 15]; tot = [25, 25];
    penTap = [0, 0]; hypeTot = [100, 80]; callCnt = [[1,1,1],[1,1,1]]; callWin = [[1,1,0],[0,0,1]];
    matchStarted = now() - 60000; endMatch();
  });
  // win sting then FOXY line; poll up to 6 s for a speaking champion line
  let seen = null;
  for (let i = 0; i < 30 && !seen; i++) {
    await page.waitForTimeout(200);
    const st = await page.evaluate(() => ({ speaking: foxSpeaking, line: foxLine, queued: foxQueued.length }));
    if (st.speaking && st.line) seen = st;
  }
  console.log(name, 'foxy line', JSON.stringify(seen));
  ok(!!seen && [7, 8, 12, 21, 22, 25].includes(seen.line), `${name}: defending champion gets FOXY dubbing line`);
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => {
    const fr = fxRects[fxRects.length - 1];
    const menuBtns = [...document.querySelectorAll('#menu button')].filter(b => b.offsetParent !== null || getComputedStyle(b).display !== 'none')
      .map(b => { const r = b.getBoundingClientRect(); return { id: b.id, x: r.x, y: r.y, w: r.width, h: r.height }; }).filter(b => b.w > 0);
    return { S, hill, rows: window.__hcTblRows, display: endDisplayList().map(e => ({ n: e.n, rank: e._rank || null })),
      foxy: fr ? { x: fr.x, y: fr.y, w: fr.w, h: fr.h, age: performance.now() - fr.t } : null, menuBtns, W, H };
  });
  console.log(name, JSON.stringify(info));
  ok(info.hill.champion && info.hill.champion.name === 'ILH' && info.hill.champion.streak === 3, `${name}: champion streak 3 kept`);
  ok(info.display.some(e => e.n === 'ILH' && e.rank === 6), `${name}: winner ILH visible on leaderboard with real rank 6`);
  ok(info.rows && info.rows.some(r => r && r.n === 'ILH'), `${name}: drawn leaderboard rows include ILH`);
  ok(info.foxy && info.foxy.age < 1000 && info.foxy.x >= -2 && info.foxy.y >= -2 && info.foxy.x + info.foxy.w <= info.W + 2 && info.foxy.y + info.foxy.h <= info.H + 2,
    `${name}: FOXY drawn whole on end screen`);
  const fo = info.foxy;
  const hitBtn = fo && info.menuBtns.find(b => Math.min(fo.x + fo.w, b.x + b.w) - Math.max(fo.x, b.x) > 2 && Math.min(fo.y + fo.h, b.y + b.h) - Math.max(fo.y, b.y) > 2);
  ok(!hitBtn, `${name}: FOXY clear of menu buttons${hitBtn ? ' (hits ' + hitBtn.id + ')' : ''}`);
  ok(!errs.length, `${name}: no page errors ${JSON.stringify(errs)}`);
  await page.screenshot({ path: path.join(root, 'docs/screenshots', `koth-end-rev194-${name}.png`) });
  await ctx.close();
}
await browser.close(); srv.close();
console.log(fail ? `FAIL ${fail}` : 'PASS koth-end rev194');
process.exit(fail ? 1 : 0);
