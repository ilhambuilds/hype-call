// Probe rev19: verify the FIXED code.
// (A) Leaderboard transition waits for FOXY: loss branch no longer bypasses the
//     foxSpeaking guard; rematch/win lines play to completion before attract.
// (B) Per-difficulty BPM: EASY 100, NORMAL 120, HARD 140 (base); fast/speed = base+10;
//     sudden death 160. Music (kick schedule) and notes follow BT in sync.
// (C) Rematch rolling cycle: deterministic [28,26,27] starting at 28 (replaces rev18
//     random weighted pool [26,27,28,28]); first loss after fix MUST play 28.
// (D) Win flow still celebrates (regression).
// Run from v93-work root: node tests/probe-rev19.mjs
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

// ---------- static checks ----------
check('A: 9s guard requires !foxSpeaking (loss bypass removed)', html.includes("else if(!BOOTH&&el>9000&&!winWait&&!foxSpeaking)go('attract')"));
check('A: old loss bypass gone', !html.includes("(cpu&&champ==1||!winWait&&!foxSpeaking)"));
check('A: KOTH 3s guard still requires !foxSpeaking', html.includes("hillNext&&el>=3000&&!winWait&&!foxSpeaking"));
check('B: BPM array [100,120,140][df]', html.includes("BPM=[100,120,140][df]||120"));
check('B: fast/speed relative +10', html.includes("twist=='fast'||wild=='speed'?60/(BPM+10):60/BPM"));
check('B: no hardcoded 60/130 beat left', !html.includes("twist=='fast'||wild=='speed'?60/130"));
check('B: sudden death still 160 BPM (BT .375)', html.includes("BT=dc?.375:"));
check('C: REMATCH_CYCLE [28,26,27] declared', html.includes("REMATCH_CYCLE=[28,26,27]"));
check('C: foxPickMoment rematch special-case', html.includes("if(moment==='rematch'){const line=REMATCH_CYCLE[rematchCycle%3];rematchCycle++;return line}"));
check('C: rematch pools are [26,27,28] x3', (html.match(/foxSayMoment\('rematch',\[26,27,28\]\)/g) || []).length === 3);
check('C: no weighted pool [26,27,28,28] left', !html.includes("foxSayMoment('rematch',[26,27,28,28])"));
check('rev17 celebrate guard intact', html.includes('if(!cpu||champ==0)celebrate()'));
check('rev18 silent guard intact', html.includes("while(tw===prevTwist||(tw==='silent'&&prevSilent))"));

// ---------- browser e2e ----------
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
// FOX_DURATIONS (ms) for completion checks (poll granularity ~100ms, so 300-400ms tolerance)
const DUR = [2952, 3840, 0, 3120, 2712, 3408, 2880, 3168, 2448, 3024, 1992, 1728, 2908, 2984, 2565, 2603, 2679, 2565, 2833, 2833, 2679, 2185, 2908, 2375, 2641, 2448, 2451, 3060];
const lineComplete = (speaking, line) => {
  if (!speaking.length || !line) return false;
  const dur = DUR[line - 1];
  const windowMs = speaking[speaking.length - 1].dt - speaking[0].dt;
  const lastCur = speaking[speaking.length - 1].cur;
  return windowMs >= dur - 400 && lastCur >= dur - 300;
};
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });
const waitFor = (expr, timeout = 60000) => page.waitForFunction(expr, null, { timeout, polling: 200 });

await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await waitFor(() => !document.getElementById('hcs') && typeof hill !== 'undefined', 20000);
await sleep(400);
await page.evaluate(() => { localStorage.clear(); hill = { enabled: false, champion: null, queue: [] }; saveHill(); });
await sleep(200);
await page.evaluate(() => { aud(); });
await page.evaluate(() => {
  window.__hcLog = [];
  const origSay = window.foxSay;
  window.foxSay = function (line) {
    window.__hcLog.push({ t: 'say', line, at: Math.round(performance.now()), S });
    return origSay.call(this, line);
  };
  window.__hcPoll = [];
});

// poll helper: records S/fox state every 100ms until S leaves 'end' (max ~18s)
async function pollEnd(maxMs = 18000) {
  const t0 = Date.now();
  const rows = [];
  while (Date.now() - t0 < maxMs) {
    const s = await page.evaluate(() => ({
      S, el: Math.round(now() - st), speaking: foxSpeaking, line: foxLine,
      cur: Math.round(foxAudio.currentTime * 1000), paused: foxAudio.paused,
      winWait: !!winWait, loseWait: !!loseWait, hillNext,
    }));
    s.dt = Date.now() - t0;
    rows.push(s);
    if (s.S !== 'end') break;
    await sleep(100);
  }
  return rows;
}

// ---------- PART A1: loss, normal — rematch line completes before attract ----------
await page.evaluate(() => { window.__hcLog.length = 0; foxStop(); winAudio.pause(); loseAudio.pause(); cpu = true; wins = [0, 3]; endMatch(); });
const lossRows = await pollEnd();
const lossSays = await page.evaluate(() => window.__hcLog);
const lossLine = lossSays.find(e => e.t === 'say' && [26, 27, 28].includes(e.line));
const lossSpeaking = lossRows.filter(p => p.speaking);
const lossLeft = lossRows.find(p => p.S !== 'end');
console.log('A1 loss says:', JSON.stringify(lossSays), '| left end at dt=', lossLeft ? lossLeft.dt : 'never', '->', lossLeft ? lossLeft.S : '');
console.log('A1 loss speaking window:', lossSpeaking.length ? `first dt=${lossSpeaking[0].dt} line=${lossSpeaking[0].line} cur=${lossSpeaking[0].cur}, last dt=${lossSpeaking[lossSpeaking.length - 1].dt} cur=${lossSpeaking[lossSpeaking.length - 1].cur}` : 'none');
check('A1: loss rematch line played', !!lossLine, JSON.stringify(lossSays));
check('A1: loss line audio played to completion before attract', lineComplete(lossSpeaking, lossLine && lossLine.line), `line=${lossLine && lossLine.line} dur=${lossLine ? DUR[lossLine.line - 1] : 'n/a'} window=${lossSpeaking.length ? lossSpeaking[lossSpeaking.length - 1].dt - lossSpeaking[0].dt : 'n/a'} lastCur=${lossSpeaking.length ? lossSpeaking[lossSpeaking.length - 1].cur : 'n/a'}`);
check('A1: end screen left only after line done (dt>6000)', !!lossLeft && lossLeft.dt > 6000 && !lossLeft.speaking, `left dt=${lossLeft ? lossLeft.dt : 'never'}`);

// ---------- PART A2: loss, guard proof — force a long line at ~8s, transition must wait past 9s ----------
await page.evaluate(() => { window.__hcLog.length = 0; foxStop(); winAudio.pause(); loseAudio.pause(); cpu = true; wins = [0, 3]; endMatch(); });
let forced = false;
{
  const t0 = Date.now();
  let rows = [];
  while (Date.now() - t0 < 18000) {
    const s = await page.evaluate(() => ({
      S, el: Math.round(now() - st), speaking: foxSpeaking, line: foxLine,
      cur: Math.round(foxAudio.currentTime * 1000), paused: foxAudio.paused,
    }));
    s.dt = Date.now() - t0;
    rows.push(s);
    if (!forced && s.dt >= 8000 && !s.speaking && s.S === 'end') {
      forced = true;
      await page.evaluate(() => { foxSay(2); });
      console.log(`A2: forced foxSay(2) (3840ms) at dt=${s.dt}ms`);
    }
    if (s.S !== 'end') break;
    await sleep(100);
  }
  const left = rows.find(p => p.S !== 'end');
  const speaking = rows.filter(p => p.speaking);
  console.log('A2: left end at dt=', left ? left.dt : 'never', '->', left ? left.S : '', '| speaking rows:', speaking.length, '| last speaking dt=', speaking.length ? speaking[speaking.length - 1].dt : 'n/a');
  check('A2: forced line was playing at the 9s mark (guard had something to protect)', speaking.some(p => p.dt >= 9000 && p.dt <= 10000), `speaking at 9-10s: ${speaking.filter(p => p.dt >= 9000 && p.dt <= 10000).length} rows`);
  check('A2: transition waited past 9s (left at dt>10000)', !!left && left.dt > 10000, `left dt=${left ? left.dt : 'never'}`);
  check('A2: transition happened only after line finished (not speaking when leaving)', !!left && !left.speaking, `speaking on leave=${left ? left.speaking : 'n/a'}`);
}

// ---------- PART A3: win — win line completes before attract ----------
await page.evaluate(() => { window.__hcLog.length = 0; foxStop(); winAudio.pause(); loseAudio.pause(); cpu = true; wins = [3, 0]; endMatch(); });
const winRows = await pollEnd();
const winSays = await page.evaluate(() => window.__hcLog);
const winLine = winSays.find(e => e.t === 'say' && [12, 25].includes(e.line));
const winSpeaking = winRows.filter(p => p.speaking);
const winLeft = winRows.find(p => p.S !== 'end');
console.log('A3 win says:', JSON.stringify(winSays), '| left end at dt=', winLeft ? winLeft.dt : 'never');
check('A3: win line played', !!winLine, JSON.stringify(winSays));
check('A3: win line audio played to completion before attract', lineComplete(winSpeaking, winLine && winLine.line), `line=${winLine && winLine.line} dur=${winLine ? DUR[winLine.line - 1] : 'n/a'} window=${winSpeaking.length ? winSpeaking[winSpeaking.length - 1].dt - winSpeaking[0].dt : 'n/a'} lastCur=${winSpeaking.length ? winSpeaking[winSpeaking.length - 1].cur : 'n/a'}`);
check('A3: end screen left only after line done', !!winLeft && !winLeft.speaking, `left dt=${winLeft ? winLeft.dt : 'never'}`);

// ---------- PART A4: KOTH win newChamp — champion line completes before kcount ----------
await page.evaluate(() => {
  window.__hcLog.length = 0; foxStop(); winAudio.pause(); loseAudio.pause();
  hill.enabled = true; hill.champion = null; hill.queue = [{ id: 'q1', name: 'CHL' }];
  hillMatch = { first: { id: 'p1', name: 'AAA' }, challenger: { id: 'p2', name: 'BBB' }, newChampion: false };
  cpu = false;
  nm = [{ j: 1, l: [0, 0, 0], i: 0, d: 1 }, { j: 1, l: [0, 0, 0], i: 0, d: 1 }];
  wins = [3, 0]; endMatch();
});
const kothRows = await pollEnd();
const kothSays = await page.evaluate(() => window.__hcLog);
const kothSpeaking = kothRows.filter(p => p.speaking);
const kothLeft = kothRows.find(p => p.S !== 'end');
console.log('A4 KOTH says:', JSON.stringify(kothSays), '| left end at dt=', kothLeft ? kothLeft.dt : 'never', '->', kothLeft ? kothLeft.S : '');
const kothLine = kothSays.find(e => [7, 8, 21, 22].includes(e.line));
check('A4: KOTH champion line played', !!kothLine, JSON.stringify(kothSays));
check('A4: KOTH line completed before kcount', lineComplete(kothSpeaking, kothLine && kothLine.line) && !!kothLeft && kothLeft.S === 'kcount' && !kothLeft.speaking, `line=${kothLine && kothLine.line} lastCur=${kothSpeaking.length ? kothSpeaking[kothSpeaking.length - 1].cur : 'n/a'}, left=${kothLeft ? kothLeft.S + '@' + kothLeft.dt : 'never'}`);

// ---------- PART B: BPM per difficulty ----------
// Measure: BD (exact), __hcRounds bt, kick intervals (tone f=150,d=.25,sine,f2=40), note grid.
async function measureBPM(label, setup) {
  const res = await page.evaluate((setupSrc) => {
    window.__hcRounds = [];
    window.__hcKicks = [];
    const origTone = window.tone;
    window.tone = function (t, f, d, ty, pk, lp, f2, dst) {
      if (f === 150 && d === 0.25 && ty === 'sine' && f2 === 40) window.__hcKicks.push(t);
      return origTone(t, f, d, ty, pk, lp, f2, dst);
    };
    eval(setupSrc);
    startBeat();
    window.tone = origTone;
    const kicks = window.__hcKicks;
    const ivs = [];
    for (let i = 1; i < kicks.length; i++) ivs.push(+(kicks[i] - kicks[i - 1]).toFixed(4));
    const bt = window.__hcRounds.length ? window.__hcRounds[window.__hcRounds.length - 1].bt : null;
    const noteT = (typeof notes !== 'undefined' && notes[0]) ? notes[0].map(o => o.t) : [];
    return { BD, bt, kicks: kicks.length, ivs: [...new Set(ivs)], noteCount: noteT.length, noteT: noteT.slice(0, 8) };
  }, setup);
  const bpmBD = res.BD ? +(1200000 / res.BD).toFixed(1) : null;
  const bpmKick = res.ivs.length ? +(60 / res.ivs[0]).toFixed(1) : null;
  console.log(`B ${label}: BD=${res.BD} -> BPM=${bpmBD} | bt=${res.bt} | kick intervals=${JSON.stringify(res.ivs)} -> BPM=${bpmKick} | notes=${res.noteCount}`);
  return { ...res, bpmBD, bpmKick };
}
const bEasy = await measureBPM('EASY df=0', `df=0;twist='none';wild='none';round=1;wins=[0,0];sn=0;demo=false;`);
const bNorm = await measureBPM('NORMAL df=1', `df=1;twist='none';wild='none';round=1;wins=[0,0];sn=0;demo=false;`);
const bHard = await measureBPM('HARD df=2', `df=2;twist='none';wild='none';round=1;wins=[0,0];sn=0;demo=false;`);
check('B: EASY base 100 BPM (BT 0.6)', bEasy.bpmBD === 100 && bEasy.bt === 0.6, `BD-BPM=${bEasy.bpmBD} bt=${bEasy.bt}`);
check('B: NORMAL base 120 BPM (BT 0.5)', bNorm.bpmBD === 120 && bNorm.bt === 0.5, `BD-BPM=${bNorm.bpmBD} bt=${bNorm.bt}`);
check('B: HARD base 140 BPM (BT ~0.4286)', bHard.bpmBD === 140 && Math.abs(bHard.bt - 0.4286) < 0.001, `BD-BPM=${bHard.bpmBD} bt=${bHard.bt}`);
check('B: kick intervals match BT (music follows tempo)', bEasy.bpmKick === 100 && bNorm.bpmKick === 120 && bHard.bpmKick === 140, `kick BPMs=${bEasy.bpmKick}/${bNorm.bpmKick}/${bHard.bpmKick}`);
check('B: all three difficulties clearly different', bEasy.bpmBD !== bNorm.bpmBD && bNorm.bpmBD !== bHard.bpmBD && bHard.bpmBD - bEasy.bpmBD === 40, `${bEasy.bpmBD}/${bNorm.bpmBD}/${bHard.bpmBD}`);
const bFast = await measureBPM('NORMAL + fast twist', `df=1;twist='fast';wild='none';round=1;wins=[0,0];sn=0;demo=false;`);
const bSpeedHard = await measureBPM('HARD + speed wild', `df=2;twist='none';wild='speed';round=1;wins=[0,0];sn=0;demo=false;`);
const bSpeedEasy = await measureBPM('EASY + speed wild', `df=0;twist='none';wild='speed';round=1;wins=[0,0];sn=0;demo=false;`);
check('B: fast twist NORMAL = 130 BPM (base+10)', bFast.bpmBD === 130, `BPM=${bFast.bpmBD}`);
check('B: speed wild HARD = 150 BPM (faster than HARD base 140)', bSpeedHard.bpmBD === 150, `BPM=${bSpeedHard.bpmBD}`);
check('B: speed wild EASY = 110 BPM (base+10)', bSpeedEasy.bpmBD === 110, `BPM=${bSpeedEasy.bpmBD}`);
const bSD = await measureBPM('sudden death df=2', `df=2;twist='none';wild='none';round=1;wins=[2,2];sn=0;demo=false;`);
check('B: sudden death still 160 BPM (BT .375)', bSD.bpmBD === 160 && bSD.bt === 0.375, `BPM=${bSD.bpmBD} bt=${bSD.bt}`);
// note grid sync: all note times must sit on the BT grid (multiples of BT*500ms)
const grid = await page.evaluate(() => {
  df = 1; twist = 'none'; wild = 'none'; round = 1; wins = [0, 0]; sn = 0; demo = false;
  startBeat();
  const bt = window.__hcRounds[window.__hcRounds.length - 1].bt;
  const bad = notes[0].filter(o => Math.abs(o.t / (bt * 500) - Math.round(o.t / (bt * 500))) > 0.01);
  return { bt, n: notes[0].length, bad: bad.length, maxT: Math.max(...notes[0].map(o => o.t)), expectMax: 20 * bt * 1000 };
});
console.log('B note grid:', JSON.stringify(grid));
check('B: notes sit on the BT grid (music+notes in sync)', grid.bad === 0 && grid.maxT < grid.expectMax, JSON.stringify(grid));

// ---------- PART C: rematch rolling cycle ----------
// Reset the cycle, then 9 patient losses: expect exactly 28,26,27,28,26,27,28,26,27.
await page.evaluate(() => { rematchCycle = 0; });
await page.evaluate(() => { foxStop(); });
await sleep(500);
const seq = [];
for (let i = 0; i < 9; i++) {
  await page.evaluate(() => {
    window.__hcLog.length = 0;
    winAudio.pause(); loseAudio.pause();
    cpu = true; wins = [0, 3];
    endMatch();
  });
  await sleep(6500);
  const res = await page.evaluate(() => {
    const played = window.__hcLog.filter(e => e.t === 'say' && [26, 27, 28].includes(e.line)).map(e => e.line);
    return { played };
  });
  const line = res.played.length ? res.played[res.played.length - 1] : null;
  seq.push(line);
  await page.evaluate(() => { foxStop(); });
}
console.log('C rematch sequence over 9 losses:', JSON.stringify(seq));
check('C: sequence is exactly 28,26,27 x3 starting at 28', JSON.stringify(seq) === JSON.stringify([28, 26, 27, 28, 26, 27, 28, 26, 27]), JSON.stringify(seq));
check('C: line 28 appears 3/9 (once per cycle)', seq.filter(x => x === 28).length === 3, `28s=${seq.filter(x => x === 28).length}`);
check('C: no line repeats twice in a row', seq.every((x, i) => i === 0 || x !== seq[i - 1]), JSON.stringify(seq));
check('C: no loss had zero rematch line', seq.every(x => x !== null), JSON.stringify(seq));
// forced line 28 audio really plays
const audio28 = await page.evaluate(async () => {
  window.__hcLog.length = 0;
  foxStop();
  foxSay(28);
  await new Promise(r => setTimeout(r, 800));
  return { line: foxLine, speaking: foxSpeaking, t: Math.round(foxAudio.currentTime * 100) / 100, paused: foxAudio.paused, text: fxS.textContent };
});
console.log('C forced foxSay(28):', JSON.stringify(audio28));
check('C: forced line 28 audio plays (not silent)', audio28.line === 28 && audio28.t > 0.3 && !audio28.paused, JSON.stringify(audio28));

// ---------- PART D: win still celebrates ----------
const win2 = await page.evaluate(() => {
  winAudio.pause(); loseAudio.pause();
  cpu = true; wins = [3, 0];
  endMatch();
  const live = particles.filter(p => p.life > 0).length;
  return { live, S, champ };
});
console.log('D forced human win:', JSON.stringify(win2));
check('D: win still celebrates (150 particles)', win2.live === 150, `live=${win2.live}`);
check('D: win reaches end screen, champ is human', win2.S === 'end' && win2.champ === 0);

console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log(`\n==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
await browser.close();
server.close();
process.exit(fail ? 1 : 0);
