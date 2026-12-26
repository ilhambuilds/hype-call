// HYPE CALL layout overlap audit (Task 2, rev192 Booth Clean).
// For each booth viewport: collect bounding boxes of visible DOM
// text/buttons plus known canvas regions (title ribbon, CLOUD9 /
// JetBrains flags, FOXY rect, speech bubble) and fail if any two
// important elements overlap by more than 2 px, or text is clipped.
// Also forces the pre-round twist-wheel intro (wild card SLOW MO +
// GOLDEN twist, landed) and checks the wheel labels / wild-card /
// crowd-pick rows, and forces the longest FOXY attract bubble
// ("Think you can read your rival?") against the JetBrains flag.
//
// Usage:
//   node tests/audit-overlap.mjs [--shots=before|after|none]
//                                [--clean=default|on|off]
// Screenshots land in docs/screenshots/booth-clean-<shots>-<vp>.png
// plus booth-clean-<shots>-wheel-1280x720.png.
// Exit 1 on any failure. Needs Playwright Chromium (see tests/README.md).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

import { chromium } from 'playwright';

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const m = a.match(/^--([^=]+)=(.*)$/); return m ? [m[1], m[2]] : [a, '1'];
}));
const shots = args.shots || 'none';
const clean = args.clean || 'default';
const root = path.resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  if (p === '/favicon.ico') { r.writeHead(204); r.end(); return; }
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end('nf'); return; }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  r.end(fs.readFileSync(f));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

const VIEWPORTS = [[1280, 720], [1366, 768], [1920, 1080], [390, 844], [844, 390]];
let failures = 0, checks = 0;
const fail = msg => { failures++; console.log('  FAIL ' + msg); };
const ok = msg => { checks++; console.log('  ok   ' + msg); };

// overlap area dims; >2px on both axes counts (plan threshold)
function overlap(a, b) {
  const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return (ox > 2 && oy > 2) ? { ox: Math.round(ox), oy: Math.round(oy) } : null;
}
function checkPairs(label, boxes, skipPairs) {
  const names = Object.keys(boxes).filter(n => boxes[n]);
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
    const a = names[i], b = names[j];
    if (skipPairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) continue;
    const o = overlap(boxes[a], boxes[b]);
    if (o) fail(`${label}: ${a} overlaps ${b} by ${o.ox}x${o.oy}px`);
    else checks++;
  }
}
function checkInside(label, boxes, W, H) {
  for (const [n, b] of Object.entries(boxes)) {
    if (!b) continue;
    if (b.x < -2 || b.y < -2 || b.x + b.w > W + 2 || b.y + b.h > H + 2)
      fail(`${label}: ${n} clipped by viewport (${JSON.stringify(b)} vs ${W}x${H})`);
    else checks++;
  }
}

// Runs in the page: DOM boxes + known canvas regions.
function collectAttract() {
  const box = el => {
    if (!el) return null;
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    if (r.width < 1 || r.height < 1 || s.display === 'none' || s.visibility === 'hidden') return null;
    return { x: r.x, y: r.y, w: r.width, h: r.height, fs: parseFloat(s.fontSize), txt: (el.innerText || '').replace(/\s+/g, ' ').slice(0, 70) };
  };
  const $ = s => document.querySelector(s);
  // FOXY speech bubble: fixed div whose text is an attract line
  const lines = ['STEP UP!', "WHO'S NEXT?", 'Two coaches. One beat. Go!', 'Think you can read your rival?', 'RUSH beats FAKE!'];
  let bubble = null;
  for (const el of document.body.children) {
    if (el.tagName === 'DIV' && lines.includes((el.innerText || '').trim())) bubble = box(el);
  }
  // canvas regions, mirroring bg()/flags()/dHero() geometry
  const P = Math.max(2, Math.round(Math.max(W, H) / 420)), w = Math.ceil(W / P), h = Math.ceil(H / P), hy = (h * .5) | 0;
  const arena = TH[th].n === 'CLOUD9 ARENA';
  let flagL, flagR;
  if (arena) {
    const sy = ((hy * .215) | 0) * P, sw = 58 * P, sh = 25 * P;
    flagL = { x: 8 * P, y: sy, w: sw, h: sh };
    flagR = { x: (w - 59) * P, y: sy, w: sw, h: sh };
  } else {
    const fw = Math.min(104, Math.floor(W * .27)), y = W < 560 ? 92 : ((hy * .3) | 0) * P;
    flagL = { x: 8, y, w: fw, h: 24 };
    flagR = { x: W - fw - 8, y, w: fw, h: 24 };
  }
  const ribbonY = (LS ? 90 : 108) * u;
  const ribbon = { x: W * .22, y: ribbonY - 14 * u, w: W * .56, h: 28 * u };
  const fr = (typeof fxRects !== 'undefined' && fxRects.length) ? fxRects[fxRects.length - 1] : null;
  const foxyBox = fr && performance.now() - fr.t < 1000 ? { x: fr.x, y: fr.y, w: fr.w, h: fr.h } : null;
  return {
    S, W, H, u, LS, BOOTH,
    clean: typeof boothClean !== 'undefined' ? boothClean : null,
    bodyClass: document.body.className,
    overflow: ['#quickduel','#namesbtn','#drawerToggle','#bcChamp','#bcCarousel .bc-title','#bcCarousel .bc-body']
      .map(sel => { const el = document.querySelector(sel); return el && getComputedStyle(el).display !== 'none'
        ? { sel, sw: el.scrollWidth, cw: el.clientWidth } : null; }).filter(Boolean),
    boxes: {
      quickSteps: box($('#quick')), menu: box($('#menu')),
      quickDuel: box($('#quickduel')), namesBtn: box($('#namesbtn')),
      drawerToggle: box($('#drawerToggle')), credit: box($('#credit')),
      evBox: box($('#ev')), queue: box($('#queue')),
      bcChamp: box($('#bcChamp')), bcCarousel: box($('#bcCarousel')),
      bubble, flagL, flagR, ribbon, foxy: foxyBox,
    },
  };
}

async function attractPage(vp, extraSeed) {
  const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  if (extraSeed) await page.addInitScript(extraSeed);
  const q = clean === 'default' ? '' : `&clean=${clean === 'on' ? 1 : 0}`;
  await page.goto(`http://127.0.0.1:${port}/index.html?splash=0&booth=1${q}`);
  // attract idle, before the 9s CPU demo starts; bubble text cycles 3.5s
  await page.waitForTimeout(2400);
  // Measure with the real embedded pixel font, not a fallback: CI runners
  // can otherwise report a few px of phantom text overflow.
  await page.evaluate(async () => { try { await document.fonts.load('12px "Press Start 2P"'); await document.fonts.ready; } catch (e) {} });
  await page.waitForTimeout(300);
  return { ctx, page, errs };
}

for (const vp of VIEWPORTS) {
  const label = `${vp[0]}x${vp[1]} booth attract`;
  console.log(`\n== ${label}`);
  const { ctx, page, errs } = await attractPage(vp);
  const info = await page.evaluate(collectAttract);
  console.log(`  state=${info.S} clean=${info.clean} body="${info.bodyClass}" u=${info.u}`);
  if (info.S !== 'attract') fail(`${label}: not on attract (S=${info.S})`);
  if (errs.length) fail(`${label}: page errors ${JSON.stringify(errs)}`); else checks++;
  // parent/child + FOXY-standing-on-flag are intentional, not overlaps
  const skip = [
    ['menu', 'quickDuel'], ['menu', 'namesBtn'], ['menu', 'drawerToggle'],
    ['foxy', 'flagR'], ['foxy', 'flagL'], ['foxy', 'ribbon'],
    ['quickSteps', 'ribbon'], // steps sit below ribbon; x-range approx only
  ];
  checkPairs(label, info.boxes, skip);
  checkInside(label, info.boxes, vp[0], vp[1]);
  for (const o of info.overflow || []) {
    if (o.sw > o.cw + 2) fail(`${label}: text overflow in ${o.sel} (${o.sw}px > ${o.cw}px)`);
    else checks++;
  }
  const b = info.boxes;
  if (b.quickDuel) console.log(`  QUICK DUEL ${Math.round(b.quickDuel.w)}x${Math.round(b.quickDuel.h)} font ${b.quickDuel.fs}px`);
  if (vp[1] === 1080) {
    if (b.quickDuel && b.quickDuel.h >= 64) ok('1080p QUICK DUEL button >=64px tall');
    else fail(`1080p QUICK DUEL button height ${b.quickDuel && Math.round(b.quickDuel.h)} < 64`);
    const car = await page.evaluate(() => {
      const el = document.querySelector('#bcCarousel .bc-body');
      return el ? parseFloat(getComputedStyle(el).fontSize) : null;
    });
    if (car && car >= 26) ok(`1080p carousel body text ${car}px >= 26px`);
    else fail(`1080p carousel body text ${car}px < 26px (or no carousel)`);
  }
  if (shots !== 'none') {
    fs.mkdirSync(path.join(root, 'docs/screenshots'), { recursive: true });
    await page.screenshot({ path: path.join(root, 'docs/screenshots', `booth-clean-${shots}-${vp[0]}x${vp[1]}.png`) });
  }
  await ctx.close();
}

// KOTH live state at 1280x720: champion + queue form must not collide
{
  const label = '1280x720 booth attract KOTH live';
  console.log(`\n== ${label}`);
  const seed = () => {
    localStorage.setItem('hc_hill', JSON.stringify({
      enabled: true, champion: { id: 'a', name: 'ABC', streak: 3 },
      queue: [{ id: 'b', name: 'XYZ' }, { id: 'c', name: 'PQR' }],
    }));
  };
  const { ctx, page, errs } = await attractPage([1280, 720], seed);
  const info = await page.evaluate(collectAttract);
  console.log(`  champ="${info.boxes.bcChamp?.txt}" queue="${info.boxes.queue?.txt}"`);
  if (errs.length) fail(`${label}: page errors ${JSON.stringify(errs)}`); else checks++;
  checkPairs(label, info.boxes, [
    ['menu', 'quickDuel'], ['menu', 'namesBtn'], ['menu', 'drawerToggle'],
    ['foxy', 'flagR'], ['foxy', 'flagL'], ['foxy', 'ribbon'], ['quickSteps', 'ribbon'],
  ]);
  checkInside(label, info.boxes, 1280, 720);
  if (shots !== 'none') await page.screenshot({ path: path.join(root, 'docs/screenshots', `booth-clean-${shots}-koth-1280x720.png`) });
  await ctx.close();
}

// rev194 KOTH-live on phones: champion + empty queue (the exact state
// Ilham screenshotted) in portrait + landscape; bubble must clear the
// KOTH CHAMPION banner, queue status must not ellipsis, queue/menu gap.
for (const vp of [[390, 844], [360, 800], [844, 390], [915, 412]]) {
  const label = `${vp[0]}x${vp[1]} booth attract KOTH live phone`;
  console.log(`\n== ${label}`);
  const seed = () => {
    localStorage.setItem('hc_hill', JSON.stringify({
      enabled: true, champion: { id: 'a', name: 'ILH', streak: 2 }, queue: [],
    }));
  };
  const { ctx, page, errs } = await attractPage(vp, seed);
  if (errs.length) fail(`${label}: page errors ${JSON.stringify(errs)}`); else checks++;
  const skip = [
    ['menu', 'quickDuel'], ['menu', 'namesBtn'], ['menu', 'drawerToggle'],
    ['foxy', 'flagR'], ['foxy', 'flagL'], ['foxy', 'ribbon'], ['quickSteps', 'ribbon'],
  ];
  // pin each attract bubble line in turn (portrait only; LS hides bubble)
  const lines = vp[0] <= 560
    ? ['STEP UP!', "WHO'S NEXT?", 'Two coaches. One beat. Go!', 'Think you can read your rival?', 'RUSH beats FAKE!']
    : [null];
  for (const line of lines) {
    if (line) {
      await page.evaluate((l) => { ATTRACT_TEXT.length = 0; ATTRACT_TEXT.push(l); attractTextIndex = -1; }, line);
      await page.waitForTimeout(500);
    }
    const info = await page.evaluate(collectAttract);
    const tag = line ? `${label} bubble "${line}"` : label;
    if (line && info.boxes.bubble) fail(`${tag}: bubble must stay hidden in KOTH-live portrait`); else if (line) checks++;
    checkPairs(tag, info.boxes, skip);
    checkInside(tag, info.boxes, vp[0], vp[1]);
    const qs = await page.evaluate(() => {
      const el = document.querySelector('#queueStatus');
      return el ? { sw: el.scrollWidth, cw: el.clientWidth, txt: el.innerText } : null;
    });
    if (qs && qs.sw > qs.cw + 2) fail(`${tag}: queue status clipped (${qs.sw}px > ${qs.cw}px) "${qs.txt}"`);
    else checks++;
    console.log(`  champ="${info.boxes.bcChamp?.txt}" queue="${info.boxes.queue?.txt}" bubble=${JSON.stringify(info.boxes.bubble)}`);
  }
  if (shots !== 'none') await page.screenshot({ path: path.join(root, 'docs/screenshots', `booth-clean-${shots}-koth-${vp[0]}x${vp[1]}.png`) });
  await ctx.close();
}

// Longest FOXY bubble vs JetBrains flag (1280x720 + 1920x1080)
for (const vp of [[1280, 720], [1920, 1080]]) {
  const label = `${vp[0]}x${vp[1]} FOXY bubble`;
  console.log(`\n== ${label}`);
  const { ctx, page } = await attractPage(vp);
  // pin the longest attract line, then let attractBubbleBox place it
  await page.evaluate(() => {
    ATTRACT_TEXT.length = 0; ATTRACT_TEXT.push('Think you can read your rival?');
    attractTextIndex = -1;
  });
  await page.waitForTimeout(700);
  const info = await page.evaluate(collectAttract);
  console.log(`  bubble=${JSON.stringify(info.boxes.bubble)} flagR=${JSON.stringify(info.boxes.flagR)}`);
  if (!info.boxes.bubble) fail(`${label}: bubble not visible`);
  else {
    const o = overlap(info.boxes.bubble, info.boxes.flagR);
    if (o) fail(`${label}: speech bubble covers JetBrains flag by ${o.ox}x${o.oy}px`);
    else ok(`${label}: bubble clear of JetBrains flag`);
    checkInside(label, { bubble: info.boxes.bubble }, vp[0], vp[1]);
  }
  await ctx.close();
}

// Twist-wheel intro: wild SLOW MO + GOLDEN twist, landed (all viewports)
for (const vp of VIEWPORTS) {
  const label = `${vp[0]}x${vp[1]} twist wheel intro`;
  console.log(`\n== ${label}`);
  const { ctx, page, errs } = await attractPage(vp);
  await page.evaluate(() => {
    demo = false; round = 1; wild = 'slow'; twist = 'gold'; mystery = false;
    chalIssued = false; chalDone = false; introPick = [57, 43]; introComeback = false;
    jackpot = false; wins = [0, 0];
    nm = [{ j: 1, l: [0, 1, 2], i: 0, c: 0, d: 0 }, { j: 1, l: [23, 24, 25], i: 0, c: 0, d: 0 }];
    introMs = 999999;
    go('wheel'); st = now() - 2600; // landed (>=2200ms), intro not over
  });
  await page.waitForTimeout(600);
  const lay = await page.evaluate(() => {
    if (window.__hcIntroLayout) return { hook: true, ...window.__hcIntroLayout };
    // rev191 fallback: mirror dIntro() geometry exactly as shipped
    const pw = Math.min(W * .92, 680 * u), px = W / 2 - pw / 2, py0 = 142 * u;
    const py1 = Math.max(py0 + 260 * u, H - PH - 8 * u), cx = W / 2;
    const zt = py0 + 46 * u, bannerRows = true;
    const zb = py1 - (bannerRows ? 156 : 108) * u;
    const avail = Math.max(60 * u, zb - zt);
    const R = Math.max(28 * u, Math.min(W * .19, avail / 2)), cy = zt + avail / 2;
    const by = py1 - 24 * u;
    const meas = (txt, size) => { g.font = '900 ' + size * u + 'px ' + FONT; return g.measureText(txt).width; };
    const fit = (txt, size, width) => size * Math.min(1, width / meas(txt, size));
    const row = (txt, size, y) => {
      const wdt = meas(txt, size);
      return { x: cx - wdt / 2, y: y - size * u * .625, w: wdt, h: size * u * 1.25, txt }; // glyph+shadow height
    };
    const idx = TWISTS.indexOf(twist);
    const fin = Math.PI * 6 + (((-Math.PI / 2 - idx * Math.PI / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const labels = TWISTS.map((tw, i) => {
      const am = fin + i * Math.PI / 2, size = Math.max(9, R / u * .17);
      const txt = mystery ? '?' : TWIST_SHORT[tw], wdt = meas(txt, size);
      const lx = cx + Math.cos(am) * R * .62, ly = cy + Math.sin(am) * R * .62;
      return { txt, x: lx - wdt / 2, y: ly - size * u / 2, w: wdt, h: size * u };
    });
    return {
      hook: false, panel: { x: px, y: py0, w: pw, h: py1 - py0 },
      wheel: { cx, cy, R }, labels,
      twistName: row(TWIST_NAME[twist], 26, cy + R + 20 * u),
      twistDesc: row(TWIST_DESC[twist], 13, cy + R + 44 * u),
      wildName: row('✦ WILD CARD: ' + WILD_NAME[wild] + ' ✦', fit('✦ WILD CARD: ' + WILD_NAME[wild] + ' ✦', 17, W * .92), by - 48 * u),
      wildDesc: row(WILD_DESC[wild], fit(WILD_DESC[wild], 12, W * .92), by - 29 * u),
      crowdPick: row('CROWD PICK: ' + nmS(0) + ' ' + introPick[0] + '% / ' + nmS(1) + ' ' + introPick[1] + '%', 16, by - 14 * u),
      ev: (() => { const e = document.querySelector('#ev'); if (!e) return null; const r = e.getBoundingClientRect(); return getComputedStyle(e).display === 'none' ? null : { x: r.x, y: r.y, w: r.width, h: r.height }; })(),
      beatPad: (() => { const e = document.querySelector('.bb'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.x, y: r.y, w: r.width, h: r.height, txt: e.innerText.replace(/\s+/g, ' ') } : null; })(),
    };
  });
  console.log(`  layout hook=${lay.hook} wheel R=${Math.round(lay.wheel.R)} labels=${lay.labels.map(l => l.txt).join('/')}`);
  if (errs.length) fail(`${label}: page errors ${JSON.stringify(errs)}`); else checks++;
  const uu = lay.panel.y / 142;
  const roundTitle = { x: lay.wheel.cx - 90 * uu, y: lay.panel.y + 22 * uu - 28 * uu * .625, w: 180 * uu, h: 28 * uu * 1.25 };
  const pointer = { x: lay.wheel.cx - 12 * uu, y: lay.wheel.cy - lay.wheel.R - 14 * uu, w: 24 * uu, h: 24 * uu };
  const rows = { roundTitle, pointer, twistName: lay.twistName, twistDesc: lay.twistDesc, wildName: lay.wildName, wildDesc: lay.wildDesc, crowdPick: lay.crowdPick };
  checkPairs(label, rows, []);
  for (const [n, b] of Object.entries(rows).filter(([n]) => !['roundTitle','pointer'].includes(n))) {
    if (b.x < lay.panel.x + 2 || b.x + b.w > lay.panel.x + lay.panel.w - 2)
      fail(`${label}: ${n} "${b.txt}" clipped by intro panel`);
    else checks++;
  }
  // wheel segment labels must stay inside the wheel circle
  for (const l of lay.labels) {
    const corners = [[l.x, l.y], [l.x + l.w, l.y], [l.x, l.y + l.h], [l.x + l.w, l.y + l.h]];
    const far = Math.max(...corners.map(([x, y]) => Math.hypot(x - lay.wheel.cx, y - lay.wheel.cy)));
    if (far > lay.wheel.R + 2) fail(`${label}: wheel label "${l.txt}" clipped (corner ${Math.round(far)}px > R ${Math.round(lay.wheel.R)}px)`);
    else checks++;
  }
  if (lay.ev && lay.beatPad) {
    const o = overlap(lay.ev, lay.beatPad);
    if (o) fail(`${label}: CLOUD9 x JETBRAINS box covers BEAT pad by ${o.ox}x${o.oy}px`);
    else ok(`${label}: event box clear of BEAT pad`);
  } else ok(`${label}: event box hidden during wheel (BEAT pad clear)`);
  if (shots !== 'none' && vp[0] === 1280)
    await page.screenshot({ path: path.join(root, 'docs/screenshots', `booth-clean-${shots}-wheel-1280x720.png`) });
  await ctx.close();
}

await browser.close();
srv.close();
console.log(`\n${failures ? 'FAIL' : 'PASS'} audit-overlap: ${checks} checks passed, ${failures} failures`);
process.exit(failures ? 1 : 0);
