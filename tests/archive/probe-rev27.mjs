// Probe rev27: 4 new chiptunes + theme-matched music + balanced trumpet lead
// + "Bee Swarm" removal (ilham 7 Dec, urgent).
// PART 1 — NEW PATTERNS: drive/groove/hero/night added as music functions with
//   collision-free arrays (RDV/MDV, RGR/MGR, RHR/MHR, RNT/MNT). MFN is now 10
//   entries [bee1..bee5,drive,groove,hero,night,music] (music1 still last, so
//   HARD/SD routing sn=MFN.length-1 still plays music1). SONG picker is AUTO +
//   5 bee + DRIVE/GROOVE/HERO/NIGHT + ORIGINAL (11 entries); stale sg clamped to 10.
// PART 2 — THEME MAPPING: THEME_SONG[th] maps each of the 25 themes to a vibe
//   group of MFN indices (BRIGHT [0,2,4], BOUNCY [1,4], ENERGY [3,5],
//   GROOVE [6,1], HEROIC [7,9], DARK [8,5]). EASY/NORMAL build the deck from
//   the CURRENT theme's group (reshuffled when the theme changes or the deck
//   is exhausted). SONG pick still wins; HARD/SD still play music1.
// PART 3 — TRUMPET (balanced, ilham correction): the lead keeps music1's own
//   sound character (square wave, same envelope, same lowpass 2400) — only the
//   gain is lifted modestly .07 -> .12 so the lead is clearly audible but still
//   balanced (not dominating bass/drums). All 10 music functions share the
//   same lead line. Verified by offline render: lead/rhythm RMS ratio rises
//   from ~0.145 (old) to ~0.239 (new), clearly audible, not dominant.
// PART 4 — "BEE SWARM" REMOVAL: no occurrence of the string "Bee Swarm" in
//   index.html or the docs (pattern names and bee1-bee5 function names stay).
// Run from v93-work root: node tests/probe-rev27.mjs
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

// ---------- static checks: Bee Swarm removal ----------
check('BEESWARM: no "Bee Swarm" string in index.html', !html.includes('Bee Swarm'));
{
  // The docs live one level up from the v93-work root.
  const docsDir = path.join(root, '..', 'rev25-docs');
  const docFiles = [
    path.join(docsDir, 'README.md'),
    path.join(docsDir, 'TESTING.md'),
    path.join(docsDir, 'RELEASE-NOTES-DRAFT.md'),
    path.join(root, '..', 'devpost-writeup-v930-rev1.md'),
  ];
  const bad = [];
  for (const f of docFiles) {
    const t = fs.readFileSync(f, 'utf8');
    if (t.includes('Bee Swarm')) bad.push(path.basename(f));
  }
  check('BEESWARM: no "Bee Swarm" string in README/TESTING/RELEASE-NOTES/write-up', bad.length === 0, bad.length ? `found in: ${bad.join(', ')}` : '4 files clean');
}
// ---------- static checks: new patterns ----------
check('NEW: drive function exists', html.includes('function drive('));
check('NEW: groove function exists', html.includes('function groove('));
check('NEW: hero function exists', html.includes('function hero('));
check('NEW: night function exists', html.includes('function night('));
check('NEW: Drive arrays exact', html.includes('const RDV=[40,36,43,38,40],MDV=[76,76,79,83,79,76,74,76,79,83,81,79,76,74,71,74];'));
check('NEW: Groove arrays exact', html.includes('const RGR=[43,39,46,41,43],MGR=[79,79,82,79,77,79,82,84,79,77,79,82,81,79,77,75];'));
check('NEW: Hero arrays exact', html.includes('const RHR=[38,43,45,47,38],MHR=[74,81,86,81,83,81,78,76,74,78,81,86,81,79,78,74];'));
check('NEW: Night arrays exact', html.includes('const RNT=[38,46,41,36,38],MNT=[69,72,70,69,65,67,69,70,72,70,69,67,65,64,65,67];'));
check('NEW: MFN is 10 entries incl. new patterns, music last', html.includes('const MFN=[bee1,bee2,bee3,bee4,bee5,drive,groove,hero,night,music];'));
check('NEW: SGL is AUTO + 5 renamed + DRIVE/GROOVE/HERO/NIGHT + Original', html.includes("SGL=['AUTO','PRACTICE ROOM','WARMUP RUSH','LOBBY LOOP','CLUTCH TIME','AFTER PARTY','DRIVE','GROOVE','HERO','NIGHT','ORIGINAL']"));
check('NEW: stale saved sg clamped to 10 on load', html.includes("sg=Math.min(+localStorage.getItem('hc_sg')||0,10)"));
check('NEW: no music2-20 tokens remain', !/\bmusic(?:[2-9]|1\d|20)\b/.test(html));
// ---------- static checks: theme mapping ----------
{
  const m = html.match(/const THEME_SONG=(\[\[.*?\]\]);/);
  check('THEME: THEME_SONG defined', !!m);
  if (m) {
    const arr = JSON.parse(m[1]);
    check('THEME: THEME_SONG has 25 entries (one per theme)', arr.length === 25, `len=${arr.length}`);
    check('THEME: every group non-empty, indices valid MFN 0-9', arr.every(g => Array.isArray(g) && g.length >= 1 && g.every(i => Number.isInteger(i) && i >= 0 && i <= 9)), JSON.stringify(arr));
    const expect = [[3, 5], [0, 2, 4], [7, 9], [0, 2, 4], [0, 2, 4], [8, 5], [3, 5], [0, 2, 4], [1, 4], [6, 1], [7, 9], [3, 5], [0, 2, 4], [8, 5], [0, 2, 4], [7, 9], [6, 1], [0, 2, 4], [3, 5], [8, 5], [0, 2, 4], [3, 5], [0, 2, 4], [7, 9], [1, 4]];
    check('THEME: mapping matches the documented vibe groups', JSON.stringify(arr) === JSON.stringify(expect), JSON.stringify(arr));
  }
}
check('THEME: 25 themes in TH array', (html.match(/\{n:'[^']+',a:'#[0-9a-f]{6}',b:'#[0-9a-f]{6}'/g) || []).length === 25);
check('THEME: deck uses THEME_SONG[th]', html.includes('THEME_SONG[th]'));
check('THEME: deck rebuilds when theme changes (prevTheme)', html.includes('prevTheme!==th') && html.includes('prevTheme=-1') && html.includes('prevTheme=th'));
check('THEME: HARD/SD routing to music1 (last MFN) intact', html.includes('else if(dc||df==2)sn=MFN.length-1;'));
check('THEME: manual SONG pick still wins over deck', html.includes('if(sg)sn=sg-1;else if(dc||df==2)'));
// ---------- static checks: trumpet (balanced) ----------
{
  const leadNew = (html.match(/,'square',\.12,2400\)/g) || []).length;
  check('TRUMPET: lead gain .12 in all 10 music functions', leadNew === 10, `count=${leadNew}`);
  check('TRUMPET: no old .07 lead left', (html.match(/,'square',\.07,2400\)/g) || []).length === 0);
  check('TRUMPET: lead still square wave (music1 character kept)', html.includes("tone(t,mf(MEL[b%16]),.4,'square',.12,2400)"));
  check('TRUMPET: lead lowpass 2400 kept', html.includes('.12,2400)'));
  check('TRUMPET: music1 ROOT/MEL byte-identical', html.includes('const ROOT=[33,33,29,31,33],MEL=[69,72,76,72,74,72,69,67,69,72,76,79,77,76,72,74];'));
  check('TRUMPET: bass unchanged (sawtooth .28, lp 500)', html.includes(".22,'sawtooth',.28,500)"));
}
// ---------- static checks: rev25/rev26 regressions ----------
check('REG: rev25 finalLine fix intact', html.includes('finalLine=wasHill||champ==0?12:FOX_RETIRED_LINE'));
check('REG: rev26 headline fix intact', html.includes('headLine=hillNext||champ==0?"You\'re the winner!":\'GAME OVER\''));
check('REG: menu track (MENU_TRACK data URI) intact', html.includes("MENU_TRACK='data:audio/mpeg;base64,SUQz"));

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

// ---------- e2e: MFN / SGL / THEME_SONG composition ----------
{
  const c = await page.evaluate(() => ({
    mfnLen: MFN.length,
    mfnIs: [MFN[0] === bee1, MFN[1] === bee2, MFN[2] === bee3, MFN[3] === bee4, MFN[4] === bee5, MFN[5] === drive, MFN[6] === groove, MFN[7] === hero, MFN[8] === night, MFN[9] === music],
    sgl: SGL.slice(),
    themeSongLen: THEME_SONG.length,
    themeSongValid: THEME_SONG.every(g => Array.isArray(g) && g.length >= 1 && g.every(i => i >= 0 && i <= 9)),
    themeNames: TH.map(t => t.n),
  }));
  console.log('COMPOSITION:', JSON.stringify(c));
  check('MFN: exactly 10 patterns', c.mfnLen === 10, `len=${c.mfnLen}`);
  check('MFN: [bee1..bee5,drive,groove,hero,night,music] by identity', c.mfnIs.every(Boolean), JSON.stringify(c.mfnIs));
  check('SGL: exactly 11 entries', c.sgl.length === 11, JSON.stringify(c.sgl));
  check('SGL: AUTO + 5 renamed + DRIVE/GROOVE/HERO/NIGHT + Original in order', JSON.stringify(c.sgl) === JSON.stringify(['AUTO', 'PRACTICE ROOM', 'WARMUP RUSH', 'LOBBY LOOP', 'CLUTCH TIME', 'AFTER PARTY', 'DRIVE', 'GROOVE', 'HERO', 'NIGHT', 'ORIGINAL']), JSON.stringify(c.sgl));
  check('THEME_SONG: 25 entries at runtime', c.themeSongLen === 25, `len=${c.themeSongLen}`);
  check('THEME_SONG: every group valid at runtime', c.themeSongValid);
  check('THEMES: 25 theme names', c.themeNames.length === 25, JSON.stringify(c.themeNames));
}

// ---------- e2e: theme-matched deck (round 1 uses the set theme; no randomization yet) ----------
async function themeRound(themeIdx, dfv = 0) {
  const r = await page.evaluate(({ themeIdx, dfv }) => {
    df = dfv; sg = 0; wins = [0, 0]; round = 0;
    songDeck = []; songDeckPos = 0; prevTheme = -1; cpu = false;
    hill.enabled = false; hill.champion = null; hill.queue = [];
    hillMatch = null; hillNext = false;
    th = themeIdx;
    startRound();
    return { th, sn, deck: songDeck.slice(), group: THEME_SONG[themeIdx].slice() };
  }, { themeIdx, dfv });
  await page.evaluate(() => { foxStop(); go('attract'); });
  await sleep(150);
  console.log(`THEME th=${themeIdx} (${r.group}): sn=${r.sn} deck=${JSON.stringify(r.deck)}`);
  return r;
}
{
  // One theme per vibe group (round 1, EASY, AUTO).
  const cases = [
    { th: 17, name: 'CLOUD9 BRIGHT', group: [0, 2, 4] },
    { th: 5, name: 'MIDNIGHT DARK', group: [8, 5] },
    { th: 16, name: 'DISCO GROOVE', group: [6, 1] },
    { th: 15, name: 'GALAXY HEROIC', group: [7, 9] },
    { th: 6, name: 'LAVA ENERGY', group: [3, 5] },
    { th: 8, name: 'CANDY BOUNCY', group: [1, 4] },
  ];
  for (const c of cases) {
    const r = await themeRound(c.th);
    check(`THEME: ${c.name} (th=${c.th}) plays a chiptune from its group ${JSON.stringify(c.group)}`, c.group.includes(r.sn), `sn=${r.sn}`);
    check(`THEME: ${c.name} deck is exactly its group (shuffled)`, JSON.stringify([...r.deck].sort()) === JSON.stringify([...c.group].sort()), `deck=${JSON.stringify(r.deck)}`);
  }
}
// ---------- e2e: theme follows the round (theme randomizes each round; sn always in that round's group) ----------
{
  const r = await page.evaluate(() => {
    df = 0; sg = 0; wins = [0, 0]; round = 0;
    songDeck = []; songDeckPos = 0; prevTheme = -1; cpu = false;
    hill.enabled = false; hill.champion = null; hill.queue = [];
    hillMatch = null; hillNext = false;
    th = 17;
    const rows = [];
    for (let k = 0; k < 6; k++) { startRound(); rows.push({ th, sn, group: THEME_SONG[th].slice() }); }
    return rows;
  });
  await page.evaluate(() => { foxStop(); go('attract'); });
  await sleep(150);
  console.log('THEME-FOLLOW:', JSON.stringify(r));
  check('THEME-FOLLOW: every round plays a chiptune from ITS OWN theme group', r.every(row => row.group.includes(row.sn)), JSON.stringify(r.map(x => [x.th, x.sn])));
  check('THEME-FOLLOW: theme actually changes across rounds', new Set(r.map(x => x.th)).size > 1, JSON.stringify(r.map(x => x.th)));
}

// ---------- e2e: routing (HARD/SD still music1; SONG pick wins) ----------
async function roll(dfv, sgv, winsv, n) {
  const r = await page.evaluate(({ dfv, sgv, winsv, n }) => {
    df = dfv; sg = sgv; wins = winsv.slice(); round = 0;
    songDeck = []; songDeckPos = 0; prevTheme = -1; cpu = false;
    hill.enabled = false; hill.champion = null; hill.queue = [];
    hillMatch = null; hillNext = false;
    const sns = [];
    for (let k = 0; k < n; k++) { startRound(); sns.push(sn); }
    return { sns };
  }, { dfv, sgv, winsv, n });
  await page.evaluate(() => { foxStop(); go('attract'); });
  await sleep(150);
  console.log(`ROLL df=${dfv} sg=${sgv} wins=${JSON.stringify(winsv)} x${n}:`, JSON.stringify(r));
  return r;
}
{
  const r = await roll(2, 0, [0, 0], 3);
  check('ROUTE: HARD plays music1 (sn=9) every round', r.sns.every(s => s === 9), JSON.stringify(r.sns));
}
{
  const r = await roll(0, 0, [2, 2], 2);
  check('ROUTE: sudden death plays music1 (sn=9)', r.sns.every(s => s === 9), JSON.stringify(r.sns));
}
{
  const r1 = await roll(2, 6, [0, 0], 1); // HARD + DRIVE (SGL idx 6) -> drive (sn=5)
  check('ROUTE: SONG pick DRIVE on HARD plays drive (sn=5)', r1.sns[0] === 5, JSON.stringify(r1.sns));
  const r1b = await roll(0, 7, [0, 0], 1); // EASY + GROOVE (SGL idx 7) -> groove (sn=6)
  check('ROUTE: SONG pick GROOVE on EASY plays groove (sn=6)', r1b.sns[0] === 6, JSON.stringify(r1b.sns));
  const r2 = await roll(0, 10, [0, 0], 1); // EASY + ORIGINAL -> music1 (sn=9)
  check('ROUTE: SONG pick ORIGINAL on EASY plays music1 (sn=9)', r2.sns[0] === 9, JSON.stringify(r2.sns));
  const r3 = await roll(2, 9, [0, 0], 1); // HARD + NIGHT -> night (sn=8)
  check('ROUTE: SONG pick NIGHT on HARD plays night (sn=8)', r3.sns[0] === 8, JSON.stringify(r3.sns));
  const r4 = await roll(1, 8, [0, 0], 1); // NORMAL + HERO -> hero (sn=7)
  check('ROUTE: SONG pick HERO on NORMAL plays hero (sn=7)', r4.sns[0] === 7, JSON.stringify(r4.sns));
}

// ---------- e2e: trumpet prominence (offline render) ----------
{
  const m = await page.evaluate(async () => {
    const origAC = AC, origMG = MG, origNB = NB;
    const sr = 44100, beats = 20, bt = 0.5;
    const dur = beats * bt + 1.5;
    const render = async (mode) => {
      const oc = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);
      AC = oc;
      const c = oc.createDynamicsCompressor();
      c.threshold.value = -12; c.knee.value = 20; c.ratio.value = 8; c.attack.value = .003; c.release.value = .25;
      MG = oc.createGain(); MG.gain.value = .8;
      MG.connect(c); c.connect(oc.destination);
      NB = oc.createBuffer(1, sr * 4, sr);
      const d = NB.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const NF = Math.floor(sr * .005);
      for (let i = 0; i < NF; i++) { const w = i / NF; d[i] *= w; d[d.length - 1 - i] *= w; }
      if (mode === 'full') music(0, 0, beats, bt);
      else if (mode === 'lead') { for (let b = 0; b < beats; b++) tone(b * bt, mf(MEL[b % 16]), .4, 'square', .12, 2400); }
      else if (mode === 'leadOld') { for (let b = 0; b < beats; b++) tone(b * bt, mf(MEL[b % 16]), .4, 'square', .07, 2400); }
      else if (mode === 'rhythm') {
        for (let b = 0; b < beats; b++) {
          const t = b * bt;
          kick(t); if (b % 2) snare(t); hat(t + bt / 2);
          if (b % 4 == 3) { hat(t + bt / 4); hat(t + bt * .75); }
          for (let h = 0; h < 2; h++) tone(t + h * bt / 2, mf(ROOT[b >> 2] + [0, 12, 0, 7][(b * 2 + h) % 4]), .22, 'sawtooth', .28, 500);
        }
      }
      const buf = await oc.startRendering();
      const ch = buf.getChannelData(0);
      let sum = 0, peak = 0;
      for (let i = 0; i < ch.length; i++) { sum += ch[i] * ch[i]; const a = Math.abs(ch[i]); if (a > peak) peak = a; }
      return { rms: Math.sqrt(sum / ch.length), peak };
    };
    const full = await render('full');
    const lead = await render('lead');
    const leadOld = await render('leadOld');
    const rhythm = await render('rhythm');
    AC = origAC; MG = origMG; NB = origNB;
    return { full, lead, leadOld, rhythm, ratio: lead.rms / rhythm.rms, lift: lead.rms / leadOld.rms };
  });
  console.log('TRUMPET:', JSON.stringify(m));
  check('TRUMPET: full mix renders, non-silent', m.full.rms > 0.01, `rms=${m.full.rms.toFixed(4)}`);
  check('TRUMPET: lead lift is real (.12 louder than .07 by >1.4x)', m.lift > 1.4, `lift=${m.lift.toFixed(2)}x`);
  check('TRUMPET: lead clearly audible (lead/rhythm >= 0.18, was 0.145 at .07)', m.ratio >= 0.18, `ratio=${m.ratio.toFixed(3)}`);
  check('TRUMPET: lead balanced, not dominating (lead/rhythm <= 0.45)', m.ratio <= 0.45, `ratio=${m.ratio.toFixed(3)}`);
  check('TRUMPET: lead peak audible but below full-mix peak', m.lead.peak > 0.05 && m.lead.peak < m.full.peak, `leadPeak=${m.lead.peak.toFixed(3)} fullPeak=${m.full.peak.toFixed(3)}`);
}

console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log(`\n==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
await browser.close();
server.close();
process.exit(fail ? 1 : 0);
