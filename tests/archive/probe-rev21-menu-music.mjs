// Probe rev21: Chip Tune Beat (CC0) menu/attract music.
// - Menu track (MENU_TRACK data URI, mono 64kbps, 1:55, 117 BPM) plays ONLY on
//   attract/how after audio unlock (first tap, rev14 rule — no autoplay on load).
// - Loops (loop=true; fast-forward wrap test near the end of the track).
// - Stops when a match starts (tap to play -> name -> match); match music
//   (synthesized, BPM-following) untouched.
// - Resumes when returning to attract after a match.
// - Coexists with FOXY dubbing in attract (no cutting each other).
// - Game still works offline (SW cache serves index.html incl. the track).
// Run from v93-work root: node tests/probe-rev21-menu-music.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
// Playwright: prefer a local install (`npm i -D playwright` in the repo root,
// then `npx playwright install chromium`); fall back to the dev VM path.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs')); }

const root = process.cwd();
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log('PASS', name, extra); }
  else { fail++; console.log('FAIL', name, extra); }
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- static checks ----------
check('MENU_TRACK const present (data URI)', html.includes("const MENU_TRACK='data:audio/mpeg;base64,"));
check('MENU_TRACK decodes to ~459KB mp3 (mono 32k, fix-plan 2.6)', (() => {
  const m = html.match(/const MENU_TRACK='data:audio\/mpeg;base64,([A-Za-z0-9+/=]+)';/);
  if (!m) return false;
  const n = Math.floor(m[1].length * 3 / 4);
  return n > 400000 && n < 520000;
})());
check('menuAudio declared loop+preload', html.includes("const menuAudio=new Audio();menuAudio.loop=true;menuAudio.preload='auto';"));
check('menuTrackVol defined', html.includes("function menuTrackVol(){return (LOW?.45:.55)*VOL[vi]*(PZ||document.hidden||auSl?0:1)}"));
check('menuStart plays MENU_TRACK (no synth interval)', html.includes("if(!menuAudio.src)menuAudio.src=MENU_TRACK;menuAudio.volume=menuTrackVol();mmOn=1;"));
check('menuStart guard: attract/how only', html.includes("if(!AC||mmOn||!interacted||!['attract','how'].includes(S))return;"));
check('menuStop pauses menuAudio', html.includes("function menuStop(){mmOn=0;try{menuAudio.pause()}catch(e){}}"));
check('old synth menu interval gone', !html.includes("mmInt=setInterval"));
check('setVol updates menuAudio', html.includes("menuAudio.volume=menuTrackVol()"));
check('BPM still [100,120,140]', html.includes("BPM=[100,120,140][df]||120"));
check('REMATCH_CYCLE still [28,26,27]', html.includes("REMATCH_CYCLE=[28,26,27]"));
check('foxSay intact', html.includes("function foxSay(line)"));
check('startBeat intact', html.includes("function startBeat()"));
check('match music functions intact', ['function bee1(', 'function bee5(', 'function drive(', 'function groove(', 'function hero(', 'function night(', 'function music('].every(s => html.includes(s)));
check('go() still toggles menuStart/menuStop', html.includes("menuStart();else menuStop()"));

// ---------- browser e2e ----------
fs.mkdirSync(path.join(root, '.headless-tmp'), { recursive: true });
process.env.TMPDIR = path.join(root, '.headless-tmp');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(root, url.pathname === '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end('not found'); } res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const base = `http://127.0.0.1:${PORT}`;
const closeServer = () => new Promise(r => { if (typeof server.closeAllConnections === 'function') server.closeAllConnections(); server.close(r); });
const reopenServer = () => new Promise((resolve, reject) => { server.listen(PORT, '127.0.0.1', err => (err ? reject(err) : resolve())); });

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const errors = [];
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
const waitFor = (expr, timeout = 60000) => page.waitForFunction(expr, null, { timeout, polling: 200 });
const menuState = () => page.evaluate(() => ({ S, mmOn, interacted, ac: AC ? AC.state : 'null', paused: menuAudio.paused, cur: Math.round(menuAudio.currentTime * 1000) / 1000, loop: menuAudio.loop, src: (menuAudio.src || '').slice(0, 30), vol: menuAudio.volume, foxSpeaking, foxLine }));

try {
  // ---------- Phase 2: boot, no autoplay ----------
  await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
  await waitFor(() => !document.getElementById('hcs') && typeof hill !== 'undefined', 20000);
  await sleep(500);
  await page.evaluate(() => { localStorage.clear(); hill = { enabled: false, champion: null, queue: [] }; saveHill(); });
  await sleep(200);
  let st = await menuState();
  console.log('P2 boot state:', JSON.stringify(st));
  check('P2: S is attract on boot', st.S === 'attract', st.S);
  check('P2: no autoplay before gesture (mmOn=0, paused, interacted=0)', st.mmOn === 0 && st.paused === true && st.interacted === 0, JSON.stringify(st));
  check('P2: menuAudio has no src yet (lazy)', !st.src, JSON.stringify(st.src));

  // ---------- Phase 3: first tap unlock -> menu music plays + loops ----------
  // Synthetic pointerdown on window (not the canvas) so the game stays on
  // attract: this is the rev14 first-tap unlock path (interacted=1, aud(),
  // menuStart()) without triggering skip() -> name.
  await page.evaluate(() => { window.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
  // poll up to 5s for the track to actually start (data-URI decode + play)
  let playing = false;
  for (let i = 0; i < 25; i++) {
    await sleep(200);
    st = await menuState();
    if (st.mmOn === 1 && st.paused === false && st.cur > 0) { playing = true; break; }
  }
  console.log('P3 after first tap:', JSON.stringify(st));
  check('P3: first tap sets interacted=1 + AC running', st.interacted === 1 && st.ac === 'running', JSON.stringify(st));
  check('P3: menu music playing (mmOn=1, not paused, cur>0)', playing, JSON.stringify(st));
  check('P3: menuAudio is a data URI + loop=true', st.loop === true && st.src.startsWith('data:audio/mpeg;base64,'), st.src);
  // currentTime advances (playing, not stuck)
  const c1 = (await menuState()).cur;
  await sleep(2000);
  const c2 = (await menuState()).cur;
  // Headless audio clock runs ~0.7x wall-clock, so >1.0s advance in 2s proves playback (not stuck); on real devices it tracks ~1:1.
  check('P3: currentTime advances (playing, not stuck)', c2 - c1 > 1.0 && c2 - c1 < 2.6, `c1=${c1} c2=${c2}`);
  // loop wrap: jump near the end (track is 114.63s), it must wrap and keep playing
  await page.evaluate(() => { menuAudio.currentTime = 113.5; });
  let wrapped = false;
  for (let i = 0; i < 20; i++) {
    await sleep(250);
    const s = await menuState();
    if (s.cur < 5 && s.paused === false) { wrapped = true; break; }
  }
  st = await menuState();
  console.log('P3 after loop wrap test:', JSON.stringify(st));
  check('P3: track loops (wrapped past end, still playing)', wrapped && st.paused === false && st.mmOn === 1, JSON.stringify(st));

  // ---------- Phase 4: FOXY dubbing coexists with menu music in attract ----------
  await page.evaluate(() => { attractVoiceAt = -Infinity; foxStop(); foxSay(2); });
  await sleep(600);
  st = await menuState();
  console.log('P4 FOXY + menu:', JSON.stringify(st));
  check('P4: FOXY line 2 speaks in attract', st.foxSpeaking === true && st.foxLine === 2, JSON.stringify(st));
  check('P4: menu music KEEPS playing under FOXY (no cut)', st.mmOn === 1 && st.paused === false, JSON.stringify(st));
  // wait for the line to finish (line 2 = 3840ms; headless audio clock runs ~0.7x, so allow 6000ms)
  await sleep(6000);
  st = await menuState();
  check('P4: FOXY line finished, menu music still playing', st.foxSpeaking === false && st.mmOn === 1 && st.paused === false, JSON.stringify(st));

  // ---------- Phase 5: tap to play -> name (menu stops) -> match (match music, menu stays off) ----------
  await page.mouse.click(480, 360);
  await sleep(500);
  st = await menuState();
  console.log('P5 after tap-to-play:', JSON.stringify(st));
  check('P5: tap to play goes to name screen', st.S === 'name', st.S);
  check('P5: menu music stopped on name screen (mmOn=0, paused)', st.mmOn === 0 && st.paused === true, JSON.stringify(st));
  // start an EASY CPU match
  await page.evaluate(() => { df = 0; nm = [{ j: 1, l: [0, 0, 0], i: 0, d: 1 }, { j: 0, l: [0, 0, 0], i: 0, d: 0 }]; cpu = true; endName(); });
  await waitFor(() => S === 'beat', 30000);
  await sleep(500);
  const beat = await page.evaluate(() => ({ S, BD, df, mmOn, paused: menuAudio.paused, ac: AC.state, T0 }));
  console.log('P5 beat state:', JSON.stringify(beat));
  check('P5: match reaches beat on EASY', beat.S === 'beat' && beat.df === 0, JSON.stringify(beat));
  // EASY base 100 BPM -> BD 12000ms; SPEED UP twist / speed wild card -> 110 BPM -> BD 10909ms. Both are correct.
  check('P5: EASY beat is 100 BPM (BD=12000, or 10909 with SPEED UP)', beat.BD === 12000 || beat.BD === 10909, `BD=${beat.BD}`);
  check('P5: menu music stays OFF during match', beat.mmOn === 0 && beat.paused === true, JSON.stringify(beat));
  check('P5: AudioContext running (match music audible)', beat.ac === 'running' && beat.T0 > 0, JSON.stringify(beat));

  // ---------- Phase 6: end match -> back to attract -> menu music resumes ----------
  await page.evaluate(() => { wins = [0, 3]; endMatch(); });
  await sleep(500);
  await page.evaluate(() => { go('attract'); });
  await sleep(800);
  st = await menuState();
  console.log('P6 back to attract:', JSON.stringify(st));
  check('P6: back on attract after match', st.S === 'attract', st.S);
  check('P6: menu music RESUMES on attract', st.mmOn === 1 && st.paused === false && st.cur > 0, JSON.stringify(st));

  // ---------- Phase 7: offline — server down, game loads from SW cache, menu music still plays ----------
  // make sure the SW is controlling before killing the server
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('controller timeout')), 15000);
      navigator.serviceWorker.addEventListener('controllerchange', () => { clearTimeout(t); resolve(); }, { once: true });
    });
  });
  await closeServer();
  let offlineOk = false, offlineErr = '';
  try {
    await page.reload({ waitUntil: 'load', timeout: 20000 });
    await waitFor(() => typeof hill !== 'undefined' && !document.getElementById('hcs') && S === 'attract', 20000);
    offlineOk = true;
  } catch (e) { offlineErr = e.message; }
  check('P7: game loads with server down (SW cache fallback)', offlineOk, offlineErr);
  if (offlineOk) {
    // unlock again (fresh page load resets interacted); track comes from cache
    await page.evaluate(() => { window.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
    let offPlaying = false;
    for (let i = 0; i < 25; i++) {
      await sleep(200);
      st = await menuState();
      if (st.mmOn === 1 && st.paused === false && st.cur > 0) { offPlaying = true; break; }
    }
    console.log('P7 offline menu state:', JSON.stringify(st));
    check('P7: menu music plays OFFLINE (from cached index.html)', offPlaying, JSON.stringify(st));
    check('P7: offline copy is rev21 (has MENU_TRACK)', await page.evaluate(() => document.documentElement.outerHTML.includes('MENU_TRACK')), '');
    await reopenServer();
    await page.reload({ waitUntil: 'load' });
    await waitFor(() => typeof hill !== 'undefined' && !document.getElementById('hcs'), 20000);
  }
} finally {
  await browser.close();
  try { server.close(); } catch (e) {}
}

console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log(`\n==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
process.exit(fail ? 1 : 0);
