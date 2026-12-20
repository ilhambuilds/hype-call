// MEASURE ONLY — photosensitivity flash-rate gate, HYPE CALL rev27 (fix-plan §2.1 [VERIFIKASI]).
// Does NOT modify index.html or any game code. Reads pixels + counts effect calls only.
// Run from v93-work root: node tests/gate-flash-rev27.mjs
//
// Method:
//  * In-page rAF sampler: each animation frame the main canvas (#c) and the fire
//    overlay canvas (#fire) are composited into a 96x54 offscreen canvas and the
//    mean luminance + near-white pixel fraction are recorded with a timestamp and
//    the current game state S. (DOM overlays are static UI text; all flash-causing
//    effects — fire, bursts, beams, background — are canvas-drawn.)
//  * The auto-press driver runs INSIDE the same rAF callback (no setInterval:
//    headless timers were observed running at ~16Hz, too slow for a +-25ms
//    press window). Window is +-40ms around each note time (PERFECT window is
//    45/60ms), rAF runs ~39fps, so every note is seen ~3x inside the window.
//  * Flash event: mean luminance rises >=25% (and, separately, >=40%) above the
//    trailing-1s median, grouped with <250ms gaps into one event. Also counted:
//    near-white fraction >=10% of pixels (lum>220).
//  * Instrumentation (corroboration only): calls to hypeBurst / crowdBurst /
//    goldRain / celebrate / emitFire / shakePerfect are counted with timestamps;
//    per-scene deltas are reported via snapshots taken at scene boundaries.
//  * Scenes: (a) attract idle 0-9s + attract demo 9-30s, (b) full 2-player match
//    with P0 hitting every note PERFECT, P1 idle, (c) win screen (S=='end') 12s.
//  * Target: <=3 bright flashes per second (max count in any rolling 1s window).
//  * The script records index.html md5+size at start and end; if the file changes
//    mid-run (concurrent edit), the run is flagged.
import http from 'node:http';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
// Playwright: prefer a local install (`npm i -D playwright` in the repo root,
// then `npx playwright install chromium`); fall back to the dev VM path.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs')); }

const root = process.cwd();
const md5Of = () => { const b = fs.readFileSync(path.join(root, 'index.html')); return { md5: crypto.createHash('md5').update(b).digest('hex'), bytes: b.length }; };
const startHash = md5Of();
console.log('index.html at start:', JSON.stringify(startHash));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// ---------- static inventory of flash-relevant effects ----------
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]);
blocks.sort((a, b) => b.length - a.length);
const main = blocks[0] || '';
console.log('STATIC: white full-screen burst overlay (alpha .45, 250ms fade):',
  /rgba\(255,255,255,.*left-1750\)\/250\*\.45/.test(main));
console.log('STATIC: hypeBurst sets burstUntil=now()+2000:', /burstUntil=now\(\)\+2000/.test(main));
console.log('STATIC: no literal "flash"/"strobe"/"firework" functions:',
  !/function (flash|strobe|firework)/i.test(main), '| "flash" occurrences:', (main.match(/flash/gi) || []).length);

// ---------- server + browser ----------
fs.mkdirSync(path.join(root, '.headless-tmp'), { recursive: true });
process.env.TMPDIR = path.join(root, '.headless-tmp');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname == '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(root, url.pathname == '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end('not found'); } res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });

await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => !document.getElementById('hcs') && typeof hill !== 'undefined', null, { timeout: 20000 });
await sleep(400);
await page.evaluate(() => { localStorage.clear(); hill = { enabled: false, champion: null, queue: [] }; saveHill(); });
await sleep(200);
await page.evaluate(() => { aud(); });

// ---------- install sampler + instrumentation + rAF driver ----------
await page.evaluate(() => {
  window.__flash = { samples: [], fx: {}, transitions: [], marks: {}, snaps: {}, driverOn: false, diag: { frames: 0, presses: 0, lastErr: null, beatFrames: 0 } };
  const fxNames = ['hypeBurst', 'crowdBurst', 'goldRain', 'celebrate', 'emitFire', 'shakePerfect', 'spark'];
  for (const name of fxNames) {
    window.__flash.fx[name] = [];
    const orig = window[name];
    if (typeof orig === 'function') {
      window[name] = function (...a) { window.__flash.fx[name].push(performance.now()); return orig.apply(this, a); };
    }
  }
  window.__flash.marks.attractStart = performance.now();
  window.__flash.snapFx = (label) => {
    window.__flash.snaps[label] = Object.fromEntries(Object.entries(window.__flash.fx).map(([k, v]) => [k, v.length]));
  };
  const cv = document.getElementById('c');
  const fire = document.getElementById('fire');
  const offc = document.createElement('canvas'); offc.width = 96; offc.height = 54;
  const oc = offc.getContext('2d', { willReadFrequently: true });
  let lastS = null, lastPhase = null;
  const loop = () => {
    requestAnimationFrame(loop);
    const t = performance.now();
    // NOTE: S is a top-level `let` in the game script, NOT a window property —
    // `window.S` is undefined. Read the bare global binding.
    const ph = (typeof window.attractPhase !== 'undefined') ? attractPhase : '';
    const F = window.__flash;
    F.diag.frames++;
    if (S !== lastS || ph !== lastPhase) { F.transitions.push({ t, S, ph }); lastS = S; lastPhase = ph; }
    if (F.marks.matchStart && S === 'end' && !F.marks.winStart) { F.marks.winStart = t; F.snapFx('winStart'); }
    // driver: P0 hits every note PERFECT (+-40ms window, PERFECT window is 45/60ms)
    if (F.driverOn) {
      try {
        if (S === 'beat' && typeof notes !== 'undefined' && notes && notes[0]) {
          F.diag.beatFrames++;
          const now = AT() - off;
          for (const nt of notes[0]) {
            if (!nt.r && Math.abs(now - T0 - nt.t) <= 40) { press(0, AT() - off); F.diag.presses++; }
          }
        }
      } catch (e) { F.diag.lastErr = String(e && e.message || e); }
    }
    try {
      oc.clearRect(0, 0, 96, 54);
      oc.drawImage(cv, 0, 0, 96, 54);
      if (fire && fire.style.display !== 'none' && fire.width) {
        const r = fire.getBoundingClientRect(), cr = cv.getBoundingClientRect();
        oc.drawImage(fire, (r.left - cr.left) / cr.width * 96, (r.top - cr.top) / cr.height * 54, r.width / cr.width * 96, r.height / cr.height * 54);
      }
      const d = oc.getImageData(0, 0, 96, 54).data;
      let sum = 0, white = 0;
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        sum += lum; if (lum > 220) white++;
      }
      const n = d.length / 4;
      F.samples.push({ t, mean: sum / n, white: white / n, S, ph });
    } catch (e) { /* ignore */ }
  };
  requestAnimationFrame(loop);
});
console.log('sampler + instrumentation + rAF driver installed');

// ---------- scene A: attract (idle 0-9s, then auto demo) ----------
await sleep(30000);
const attract = await page.evaluate(() => {
  const f = window.__flash;
  return { samples: f.samples, fx: f.fx, transitions: f.transitions, marks: f.marks, S, attractPhase, demo, LOW };
});
console.log('ATTRACT: samples=', attract.samples.length, 'S=', attract.S, 'phase=', attract.attractPhase, 'demo=', attract.demo, 'LOW=', attract.LOW);

// ---------- scene B: full 2-player match, P0 PERFECT streaks ----------
await page.evaluate(() => {
  if (demo) stopDemo();
  go('attract');
  df = 0; sg = 0; // EASY 100 BPM, AUTO song
  th = 17; startTheme = 17;
  // skip the first-run hint screen (static panel, no flash risk) so the match starts immediately
  try { localStorage.setItem('hc_hint_seen', '1'); } catch (e) {}
  if (typeof hintSeen !== 'undefined') hintSeen = true;
  nm = [{ j: 1, l: [0, 0, 0], i: 2, d: 1 }, { j: 1, l: [0, 0, 0], i: 2, d: 1 }]; // both joined, 'AAA'
  window.__flash.marks.matchStart = performance.now();
  window.__flash.snapFx('matchStart');
  endName(); // -> startRound()
  window.__flash.driverOn = true;
});
console.log('MATCH: started, waiting for S==end (P0 perfect, P1 idle) ...');
let matchEnd = false, driverDead = false;
for (let i = 0; i < 150; i++) {
  await sleep(1000);
  const st = await page.evaluate(() => ({ S, wins: wins.slice(), round, cb: cb.slice(), perfectCombo: perfectCombo.slice(), sharedHype, diag: window.__flash.diag }));
  if (i % 10 === 0) console.log('  match t+' + (i + 1) + 's', JSON.stringify(st));
  if (st.S === 'end') { matchEnd = true; console.log('MATCH: end reached at t+' + (i + 1) + 's', JSON.stringify(st)); break; }
  if (i > 45 && st.diag.presses === 0 && st.diag.beatFrames > 500) { driverDead = true; console.log('MATCH: DRIVER DEAD — beat ran but 0 presses, aborting'); break; }
}
const match = await page.evaluate(() => {
  window.__flash.driverOn = false;
  const f = window.__flash;
  return { samples: f.samples, fx: f.fx, transitions: f.transitions, marks: f.marks, snaps: f.snaps, diag: f.diag };
});
console.log('MATCH: driver presses=', match.diag.presses, 'beatFrames=', match.diag.beatFrames, 'lastErr=', match.diag.lastErr);

// ---------- scene C: win screen 12s (only if S==end was actually reached) ----------
let win = null;
if (matchEnd) {
  await sleep(12000);
  win = await page.evaluate(() => {
    const f = window.__flash;
    return { samples: f.samples, fx: f.fx, transitions: f.transitions, marks: f.marks, snaps: f.snaps, S, LOW };
  });
  console.log('WIN: S=', win.S, 'LOW=', win.LOW);
} else {
  console.log('WIN: NOT MEASURED — match never reached S==end (driverDead=' + driverDead + ')');
}

// ---------- analysis ----------
function median(a) { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }
function eventsFor(samples, thresh, useWhite = false) {
  const evs = [];
  let run = null;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const win = samples.filter(x => x.t >= s.t - 1000 && x.t < s.t).map(x => x.mean);
    const med = win.length ? median(win) : s.mean;
    const val = useWhite ? s.white : (med > 1 ? (s.mean - med) / med : 0);
    const above = val >= thresh;
    if (above) {
      if (!run) run = { t0: s.t, t1: s.t, peak: val, peakT: s.t };
      else { run.t1 = s.t; if (val > run.peak) { run.peak = val; run.peakT = s.t; } }
    } else if (run) {
      if (s.t - run.t1 >= 250) { evs.push(run); run = null; }
      else run.t1 = s.t;
    }
  }
  if (run) evs.push(run);
  return evs;
}
function maxInWindow(evs, w = 1000) {
  let best = 0;
  for (const e of evs) {
    const c = evs.filter(x => x.t0 >= e.t0 && x.t0 < e.t0 + w).length;
    if (c > best) best = c;
  }
  return best;
}
function fxDelta(snaps, from, to) {
  const a = snaps[from] || {}, b = snaps[to] || {};
  const out = {};
  for (const k of Object.keys(b)) out[k] = (b[k] || 0) - (a[k] || 0);
  return out;
}
function report(label, samples, fxDeltaObj, transitions) {
  if (!samples.length) { console.log(label + ': NO SAMPLES'); return null; }
  const dur = (samples[samples.length - 1].t - samples[0].t) / 1000;
  const fps = samples.length / dur;
  const means = samples.map(s => s.mean);
  const whites = samples.map(s => s.white);
  const e25 = eventsFor(samples, 0.25), e40 = eventsFor(samples, 0.40), ew = eventsFor(samples, 0.10, true);
  const transTimes = transitions.map(t => t.t);
  const nearTrans = (e) => transTimes.some(tt => Math.abs(e.t0 - tt) < 600);
  console.log(`\n--- ${label} ---`);
  console.log(`window: ${dur.toFixed(1)}s, samples: ${samples.length}, eff. fps: ${fps.toFixed(1)}`);
  console.log(`mean luminance: min ${Math.min(...means).toFixed(1)} max ${Math.max(...means).toFixed(1)} median ${median(means).toFixed(1)} (0-255)`);
  console.log(`near-white fraction: max ${(Math.max(...whites) * 100).toFixed(1)}% of pixels`);
  console.log(`flash events (rel. jump >=25% over trailing-1s median): ${e25.length}  -> rate ${(e25.length / dur).toFixed(2)}/s, max in any 1s window: ${maxInWindow(e25)}`);
  console.log(`flash events (rel. jump >=40%): ${e40.length}  -> rate ${(e40.length / dur).toFixed(2)}/s, max in any 1s window: ${maxInWindow(e40)}`);
  console.log(`bright events (near-white >=10% pixels): ${ew.length}  -> rate ${(ew.length / dur).toFixed(2)}/s, max in any 1s window: ${maxInWindow(ew)}`);
  console.log(`events >=25% near a state transition (<600ms): ${e25.filter(nearTrans).length} of ${e25.length}`);
  if (e25.length) console.log('  >=25% events (t rel s, peak jump %):', e25.slice(0, 20).map(e => `${((e.t0 - samples[0].t) / 1000).toFixed(1)}s +${(e.peak * 100).toFixed(0)}%`).join(', '));
  if (ew.length) console.log('  white>=10% events (t rel s, peak %):', ew.slice(0, 20).map(e => `${((e.t0 - samples[0].t) / 1000).toFixed(1)}s ${(e.peak * 100).toFixed(0)}%`).join(', '));
  console.log('effect calls in this scene (delta):', JSON.stringify(fxDeltaObj));
  return { dur, e25: e25.length, e40: e40.length, ew: ew.length, max1s25: maxInWindow(e25), max1s40: maxInWindow(e40), max1sW: maxInWindow(ew) };
}

function sliceBy(samples, tStart, tEnd) { return samples.filter(s => s.t >= tStart && s.t < tEnd); }
const aStart = attract.marks.attractStart;
const aIdle = sliceBy(attract.samples, aStart, aStart + 9000);
const aDemo = sliceBy(attract.samples, aStart + 9000, attract.marks.matchStart ?? aStart + 30000);
const mStart = match.marks.matchStart, wStart = match.marks.winStart;
const mSamples = (mStart && wStart) ? sliceBy(match.samples, mStart, wStart) : (mStart ? match.samples.filter(s => s.t >= mStart) : []);
const wSamples = (win && wStart) ? sliceBy(win.samples, wStart, wStart + 12000) : [];
// fx deltas: attract = from 0 to matchStart snap; match = matchStart -> winStart snap; win = winStart -> end
const attractFx = match.snaps.matchStart || {};
const matchFx = fxDelta(match.snaps, 'matchStart', 'winStart');
const winFx = win ? fxDelta(win.snaps, 'winStart', 'winStart') : null; // placeholder, computed below from totals
if (win) {
  const endCounts = Object.fromEntries(Object.entries(win.fx).map(([k, v]) => [k, v.length]));
  const ws = win.snaps.winStart || {};
  for (const k of Object.keys(endCounts)) winFx[k] = endCounts[k] - (ws[k] || 0);
}

console.log('\n======== FLASH-RATE RESULTS (rev27) ========');
console.log('file at start:', JSON.stringify(startHash));
const rIdle = report('A1 attract IDLE (0-9s, before auto-demo)', aIdle, attractFx, attract.transitions);
const rDemo = report('A2 attract DEMO (9-30s, auto demo match)', aDemo, attractFx, attract.transitions);
const rMatch = report('B active match, P0 PERFECT streaks (match start -> win)', mSamples, matchFx, match.transitions);
const rWin = win ? report('C win screen S==end (12s)', wSamples, winFx, win.transitions) : (console.log('\n--- C win screen: NOT MEASURED (match never reached end) ---'), null);

console.log('\nDRIVER: presses=', match.diag.presses, 'beatFrames=', match.diag.beatFrames, 'frames=', match.diag.frames, 'lastErr=', match.diag.lastErr);
const endHash = md5Of();
console.log('file at end:', JSON.stringify(endHash), 'CHANGED MID-RUN:', endHash.md5 !== startHash.md5);
console.log('browser errors:', JSON.stringify(errors));
console.log('0 browser errors:', errors.length === 0);

console.log('\nVERDICT vs target <=3 flashes/sec (max in any 1s window, >=25% rel. jump):');
for (const [name, r] of [['A1 attract idle', rIdle], ['A2 attract demo', rDemo], ['B match', rMatch], ['C win', rWin]]) {
  if (r) console.log(`  ${name}: max1s=${r.max1s25} -> ${r.max1s25 <= 3 ? 'PASS' : 'FAIL'}`);
  else console.log(`  ${name}: NOT MEASURED`);
}
await browser.close();
server.close();
process.exit(0);
