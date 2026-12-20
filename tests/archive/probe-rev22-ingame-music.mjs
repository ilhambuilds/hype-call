// Probe rev22: in-game match music per difficulty (replaces synthesized music).
// EASY 100 BPM -> Chiptune Gameboy Loop (CC0, 0:38)
// NORMAL 120 BPM -> Long Chiptune Game Loop (CC0, 1:04)
// HARD 140 BPM -> Level Select, SheetSound (1:05)
// SUDDEN DEATH 160 BPM -> Boss Room, SheetSound (0:58)
// Menu music (rev21, Chip Tune Beat on attract) must keep working; FOXY dubbing
// untouched; synthesized match music (music1..music10 via MFN in startBeat) gone.
// Run from v93-work root: node tests/probe-rev22-ingame-music.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs';

const root = process.cwd();
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log('PASS', name, extra); }
  else { fail++; console.log('FAIL', name, extra); }
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- static checks ----------
check('TRACK: MATCH_EASY data URI present', html.includes("const MATCH_EASY='data:audio/mpeg;base64,"));
check('TRACK: MATCH_NORMAL data URI present', html.includes("const MATCH_NORMAL='data:audio/mpeg;base64,"));
check('TRACK: MATCH_HARD data URI present', html.includes("const MATCH_HARD='data:audio/mpeg;base64,"));
check('TRACK: MATCH_SD data URI present', html.includes("const MATCH_SD='data:audio/mpeg;base64,"));
check('TRACK: matchTrack element loop+preload', html.includes("const matchTrack=new Audio();matchTrack.loop=true;matchTrack.preload='auto';"));
check('TRACK: matchTrackStart defined', html.includes('function matchTrackStart()'));
check('TRACK: matchTrackStop defined', html.includes('function matchTrackStop()'));
check('TRACK: matchTrackVol defined', html.includes('function matchTrackVol()'));
check('TRACK: startRound hooks matchTrackStart', html.includes('matchTrackStart()'));
check('TRACK: endMatch stops match track', html.includes('matchTrackStop()'));
check('TRACK: setVol covers matchTrack', html.includes('matchTrack.volume=matchTrackVol()'));
check('TRACK: no synthesized music scheduled in startBeat', !html.includes('MFN=[music,music2'));
check('TRACK: SONG button removed from pause menu', !html.includes("pzB('SONG: '+SGL[sg]"));
check('REV21 intact: MENU_TRACK + menuAudio + menuStart', html.includes("const MENU_TRACK='data:audio/mpeg;base64,") && html.includes('const menuAudio=new Audio()') && html.includes('function menuStart()'));
check('REV19 intact: BPM array + REMATCH_CYCLE + 9s guard', html.includes('BPM=[100,120,140][df]||120') && html.includes('REMATCH_CYCLE=[28,26,27]') && html.includes("else if(!BOOTH&&el>9000&&!winWait&&!foxSpeaking)go('attract')"));
check('FOXY intact: 28 lines, foxSay/foxStop present', html.includes('function foxSayMoment') && html.includes('function foxStop()'));

// ---------- browser e2e ----------
fs.mkdirSync(path.join(root, '.headless-tmp'), { recursive: true });
process.env.TMPDIR = path.join(root, '.headless-tmp');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const requestPaths = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  requestPaths.push(url.pathname);
  if (url.pathname == '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(root, url.pathname == '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end('not found'); } res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const errors = [];
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });
const waitFor = (expr, timeout = 60000) => page.waitForFunction(expr, null, { timeout, polling: 200 });

await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await waitFor(() => !document.getElementById('hcs') && typeof hill !== 'undefined', 20000);
await sleep(400);
await page.evaluate(() => { localStorage.clear(); hill = { enabled: false, champion: null, queue: [] }; saveHill(); });
await sleep(200);
// unlock audio + mark interacted (probe simulates the first tap)
await page.evaluate(() => { interacted = 1; aud(); });
await sleep(300);

const mtState = () => page.evaluate(() => ({
  S, track: matchTrack.dataset.track || null, mtCur: (typeof mtCur !== 'undefined' ? mtCur : null),
  paused: matchTrack.paused, cur: Math.round(matchTrack.currentTime * 1000),
  loop: matchTrack.loop, mtOn: (typeof mtOn !== 'undefined' ? mtOn : null),
  dur: Math.round(matchTrack.duration * 1000),
  twist, wild, prevSilent, round, dc: wins[0] == WT - 1 && wins[1] == WT - 1,
}));
const menuState = () => page.evaluate(() => ({ S, mmOn, paused: menuAudio.paused, cur: Math.round(menuAudio.currentTime * 1000) }));
const startMatch = (dfv) => page.evaluate((d) => {
  df = d; cpu = true;
  nm = [{ j: 1, l: [0, 1, 2], i: 2, d: 1 }, { j: 0, l: [0, 0, 0], i: 0, d: 0 }];
  endName();
}, dfv);
// Round 1 can randomly draw a silent twist/wild card, which correctly pauses
// the track. Force a non-silent round so the track-selection check is deterministic.
const forceNonSilent = () => page.evaluate(() => { twist = 'none'; wild = 'double'; prevSilent = false; matchTrackStart(); });
const resetToAttract = () => page.evaluate(() => { matchTrackStop(); foxStop(); winAudio.pause(); loseAudio.pause(); go('attract'); });

// ---------- EASY ----------
await startMatch(0);
await forceNonSilent();
await sleep(700);
let s = await mtState();
console.log('EASY state:', JSON.stringify(s));
check('EASY: track is easy', s.track === 'easy' && s.mtCur === 'easy', JSON.stringify(s));
check('EASY: playing (not paused, time advancing)', !s.paused && s.cur > 100, `cur=${s.cur}`);
check('EASY: loop on, duration ~38.4s', s.loop === true && s.dur >= 37000 && s.dur <= 39500, `dur=${s.dur}`);
let s2 = await mtState();
check('EASY: currentTime advances', s2.cur > s.cur, `cur ${s.cur} -> ${s2.cur}`);
// loop wrap: seek near the end, it must wrap to ~0 and keep playing
await page.evaluate(() => { matchTrack.currentTime = Math.max(0, matchTrack.duration - 1); });
await sleep(1800);
s = await mtState();
console.log('EASY loop-wrap state:', JSON.stringify(s));
check('EASY: loops (wraps near end, keeps playing)', !s.paused && s.cur < 5000, `cur=${s.cur} dur=${s.dur}`);

// ---------- NORMAL ----------
await resetToAttract();
await sleep(300);
await startMatch(1);
await forceNonSilent();
await sleep(700);
s = await mtState();
console.log('NORMAL state:', JSON.stringify(s));
check('NORMAL: track is normal', s.track === 'normal' && s.mtCur === 'normal', JSON.stringify(s));
check('NORMAL: playing, duration ~64s', !s.paused && s.cur > 100 && s.dur >= 62000 && s.dur <= 66000, `cur=${s.cur} dur=${s.dur}`);

// ---------- HARD ----------
await resetToAttract();
await sleep(300);
await startMatch(2);
await forceNonSilent();
await sleep(700);
s = await mtState();
console.log('HARD state:', JSON.stringify(s));
check('HARD: track is hard', s.track === 'hard' && s.mtCur === 'hard', JSON.stringify(s));
check('HARD: playing, duration ~64.6s', !s.paused && s.cur > 100 && s.dur >= 63000 && s.dur <= 66500, `cur=${s.cur} dur=${s.dur}`);

// ---------- SUDDEN DEATH (SD rounds are never silent: dc forces twist none) ----------
await page.evaluate(() => { wins = [2, 2]; startRound(); });
await sleep(700);
s = await mtState();
console.log('SD state:', JSON.stringify(s));
check('SD: track switches to Boss Room', s.track === 'sd' && s.mtCur === 'sd', JSON.stringify(s));
check('SD: playing, duration ~57s', !s.paused && s.cur > 100 && s.dur >= 55000 && s.dur <= 59000, `cur=${s.cur} dur=${s.dur}`);

// ---------- SILENT round: track must NOT play (non-SD round) ----------
await page.evaluate(() => { wins = [0, 0]; twist = 'silent'; prevSilent = true; matchTrackStart(); });
await sleep(500);
s = await mtState();
console.log('SILENT state:', JSON.stringify(s));
check('SILENT: track paused on silent round', s.paused === true && s.mtOn === 0, JSON.stringify(s));
await page.evaluate(() => { twist = 'none'; prevSilent = false; matchTrackStart(); });
await sleep(500);
s = await mtState();
console.log('SILENT->resume state:', JSON.stringify(s));
check('SILENT: track resumes next non-silent round', !s.paused && s.track === 'hard' && s.mtOn === 1, JSON.stringify(s));

// ---------- match end: track stops ----------
// (wins are [0,0] now after the silent test reset; force a human win)
await page.evaluate(() => { cpu = true; wins = [3, 0]; endMatch(); });
await sleep(800);
s = await mtState();
console.log('END state:', JSON.stringify(s));
check('END: match track stopped', s.paused === true && s.S === 'end', JSON.stringify(s));

// ---------- FOXY dubbing still works (on the end screen, line 28 is valid) ----------
await page.evaluate(() => { foxStop(); foxSay(28); });
await sleep(600);
const fox = await page.evaluate(() => ({ speaking: foxSpeaking, line: foxLine, cur: Math.round(foxAudio.currentTime * 1000), paused: foxAudio.paused }));
console.log('FOXY state:', JSON.stringify(fox));
check('FOXY: line 28 plays on end screen', fox.speaking === true && fox.line === 28 && !fox.paused && fox.cur > 50, JSON.stringify(fox));
await page.evaluate(() => { foxStop(); });

// ---------- menu resumes on attract ----------
await page.evaluate(() => { go('attract'); });
await sleep(1200);
let m = await menuState();
console.log('ATTRACT state:', JSON.stringify(m));
check('ATTRACT: menu music resumes', m.S === 'attract' && !m.paused && m.mmOn === 1, JSON.stringify(m));
s = await mtState();
check('ATTRACT: match track stays stopped', s.paused === true, JSON.stringify(s));

// ---------- errors + network (offline: no external audio fetches) ----------
await sleep(500);
console.log('errors:', JSON.stringify(errors));
check('E2E: zero page/console errors', errors.length === 0, errors.join(' | ').slice(0, 500));
const allowed = new Set(['/', '/index.html', '/favicon.ico', '/sw.js', '/manifest.webmanifest']);
const audioFetch = requestPaths.filter(p => !allowed.has(p));
console.log('requests:', JSON.stringify(requestPaths));
check('OFFLINE: no audio/external fetches (tracks embedded)', audioFetch.length === 0, `extra: ${audioFetch.join(',')}`);

await browser.close();
server.close();
console.log(`\nrev22 probe: ${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
