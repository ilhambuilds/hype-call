// Gate: CPU-vs-CPU balance simulation — HYPE CALL rev27, fix-plan §2.4 [VERIFIKASI]
// MEASURE ONLY. Never modifies index.html or any game code.
//
// Question: which factor — the CALL (RPS) decision or the rhythm-tap accuracy —
// determines the match winner?
//
// Method: drive the REAL game code in headless Chromium with the update loop
// frozen (PZ=1) and step the state machine by hand, using only the game's own
// functions:
//   startRound -> enterCall -> botCall(card[1]) x2 -> endCall -> startBeat ->
//   execute the CPU tap plans (plan / planD) + auto-misses in chronological
//   order (replicating the upd() beat loop) -> endBeat -> endMatch.
// Both sides are the game's own CPU (attract-demo mode: demo=true, cpu=true).
// No balance numbers are read as assumptions: the sim re-uses the live code,
// and the static checks below pin the formulas it relies on.
// A small real-time validation (live demo rounds, PZ=0) checks the
// fast-forward path reproduces real play.
// Run from v93-work root: node tests/gate-balance-rev27.mjs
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

// ---------- static checks: scoring formulas (from /tmp/main.js extraction) ----------
console.log('--- STATIC: scoring formulas ---');
check('RULE: first to WT=3 rounds (WT=BOOTH?2:3)', html.includes('WT=BOOTH?2:3'));
check('RULE: BPM table EASY 100 / NORMAL 120 / HARD 140', html.includes('BPM=[100,120,140][df]||120'));
check('RULE: sudden death at 2-2, 160 BPM (BT=.375)', html.includes('const dc=wins[0]==WT-1&&wins[1]==WT-1') && html.includes('BT=dc?.375'));
check('RULE: SD has no twist', html.includes("if(dc)twist='none'"));
check('RULE: SD has no call edge (edgeOn=cw>=0&&!dc)', html.includes('edgeOn=cw>=0&&!dc'));
check('CALL: adv = call winner (cw==p)', html.includes('const adv=cw==p,pw=adv?60:45,gw=adv?120:90;'));
check('CALL: winner +200 hype', html.includes('if(cw>=0)gainHype(cw,200)'));
check('CALL: RPS triangle RUSH>FAKE, FAKE>HOLD, HOLD>RUSH', html.includes('beats=(a,b)=>(a==0&&b==2)||(a==2&&b==1)||(a==1&&b==0)'));
check('CALL: winner +2 gold notes (own lane)', html.includes('while(edgeGoldAdded<2&&guard++<60)'));
check('CALL: loser +25% denser pattern (filler x notes)', html.includes('edgeExtra=Math.round(ts.length*.25)'));
check('CALL: filler notes are 0-hype (x flag, never combo)', html.includes("if(best.x){pop(p,'OK','#8fa3ff')}"));
check('RHYTHM: PERFECT +100, GOOD +50 (x gold 2, x combo mu)', html.includes("gainHype(p,(pf?100:50)*mu(p)*(best.gold?2:1))"));
check('RHYTHM: combo multiplier mu: cb>=5 x2, cb>=12 x3', html.includes('mu=p=>cb[p]>=12?3:cb[p]>=5?2:1'));
check('RHYTHM: MISS after combo>=2 costs 40 hype', html.includes('hp[p]=Math.max(0,hp[p]-40)'));
check('RHYTHM: hype multipliers storm x1.5 / wild-double x2 / jackpot x2', html.includes("if(twist=='storm')n*=1.5;if(wild=='storm')n*=1.5;if(wild=='double')n*=2;if(jackpot)n*=2;"));
check('CPU: tap attempt prob [.5,.73,.9][df] (EASY/NORMAL/HARD)', (html.match(/\[\.5,\.73,\.9\]\[df\]/g) || []).length === 2);
check('CPU: tap error triangular x(45|95), clamped +-70, + timingBias()', html.includes("Math.max(-70,Math.min(70,(Math.random()+Math.random()-1)*(Math.random()<.5?45:95)+timingBias()))"));
check('CPU: botCall follows card suggestion 40%, counter 30%, random 30% (adapt=0)', html.includes("return r<.4?s:r<.7?[1,2,0][s]:Math.random()*3|0"));
check('CPU: demo never learns (no learnCall/learnTiming in demo)', html.includes('if(cpu&&!demo&&a>=0)learnCall(a)') && html.includes('if(cpu&&!demo)learnTiming()'));
check('CPU: both demo sides call botCall(card[1])', html.includes('pk[1]=botCall(card[1])') && html.includes('pk[0]=botCall(card[1])'));
check('ROUND: winner = higher hype, tie -> more PERFECTs, tie -> draw', html.includes('winR=hp[0]!=hp[1]?(hp[0]>hp[1]?0:1):rp[0]!=rp[1]?(rp[0]>rp[1]?0:1):0') && html.includes('if(hp[0]==hp[1]&&rp[0]==rp[1])'));
check('CHAL: round-2 challenge bonus perfect5 +100 / clean10 +50 / calls2 +100', html.includes('CHAL_BONUS={perfect5:100,clean10:50,calls2:100}'));
console.log(`STATIC: ${pass} pass, ${fail} fail`);

// ---------- in-page fast-forward simulation (runs inside page.evaluate) ----------
// NOTE: this function is serialized to the page; it may only reference page
// globals (the game's own top-level lets/functions) and its own argument.
function simMatches(arg) {
  const dfv = arg.df, N = arg.n;
  const out = { df: dfv, matches: [], unresolved: 0, unmatchedPlan: 0, errors: [] };
  PZ = 1; // freeze the real-time update loop; we step the machine by hand
  for (let m = 0; m < N; m++) {
    try {
      // ---- match init: verbatim startDemo() state (demo CPU-vs-CPU) ----
      demo = true; cpu = true; df = dfv; sg = 0;
      adapt = { calls: [0, 0, 0], timing: [0, 0, 0] }; // demo never loads/saves adapt
      nm = [{ j: 0, l: [0, 0, 0], i: 0, d: 0 }, { j: 0, l: [0, 0, 0], i: 0, d: 0 }];
      wins = [0, 0]; sdSaid = false; round = 0; prevCw = -1;
      tot = [0, 0]; hit = [0, 0]; bh = [0, 0]; bc = [0, 0]; ra = [[], []]; matchPerfect = [0, 0];
      used = []; jackpotIdx = Math.floor(Math.random() * 3); jackpotUsed = false; jackpot = false;
      do wild = WILD_CARDS[Math.floor(Math.random() * WILD_CARDS.length)]; while (wild === 'silent' && prevSilent);
      do { mysteryIdx = Math.floor(Math.random() * 3); } while (mysteryIdx === jackpotIdx);
      chal = 'none'; chalDone = false; chalIssued = false; chalBubbleShown = false;
      chalClean = [0, 0]; chalCallStreak = [0, 0]; chalBubbleUntil = 0;
      opVotes = [0, 0]; crowdHype = [0, 0]; crowdT = 0;
      pops = [];
      const rec = { df: dfv, winner: -1, rounds: [], callWins: [0, 0], hype: [0, 0], draws: 0 };
      let guard = 0;
      while (wins[0] < WT && wins[1] < WT && guard++ < 20) {
        startRound();
        const sd = wins[0] === WT - 1 && wins[1] === WT - 1;
        const tw = twist, jp = jackpot, wl = wild;
        enterCall();
        pk[0] = botCall(card[1]);
        pk[1] = botCall(card[1]);
        endCall(); // real RPS +200 hype + call-edge setup
        const cwRound = cw;
        if (cwRound >= 0) rec.callWins[cwRound]++;
        startBeat(); // real note gen, gold, call edge, CPU plans
        const t0 = T0;
        // ---- execute the beat: taps + auto-misses in chronological order ----
        // (replicates the upd() 'beat' branch: plan taps fire at q.at via
        // press(); an un-attempted scoring note is marked MISS once the clock
        // passes T0+t+gw; filler x-notes are marked X, never a MISS.)
        for (let p = 0; p < 2; p++) {
          const pl = p === 0 ? planD : plan;
          const gw = cw === p ? 120 : 90;
          const evs = [];
          const usedQ = new Set();
          for (let i = 0; i < notes[p].length; i++) {
            const nt = notes[p][i];
            let qi = -1;
            for (let j = 0; j < pl.length; j++) {
              if (usedQ.has(j)) continue;
              if (Math.abs(pl[j].at - (t0 + nt.t)) <= 71) { qi = j; break; }
            }
            if (qi >= 0) { usedQ.add(qi); evs.push({ t: pl[qi].at, kind: 'tap' }); }
            else evs.push({ t: t0 + nt.t + gw + 1, kind: 'miss', note: nt });
          }
          if (usedQ.size !== pl.length) out.unmatchedPlan += (pl.length - usedQ.size);
          evs.sort((a, b) => a.t - b.t);
          for (const e of evs) {
            if (e.kind === 'tap') press(p, e.t);
            else {
              const o = e.note;
              if (o.x) { o.r = 'X'; o.at = e.t; }
              else { o.r = 'M'; o.at = e.t; brk(p); pop(p, 'MISS', '#ff5566'); }
            }
          }
        }
        for (let p = 0; p < 2; p++) for (const o of notes[p]) if (!o.r) out.unresolved++;
        const hpEnd = hp.slice(), rpEnd = rp.slice(), rhEnd = rh.slice(), rtEnd = rt.slice();
        rec.hype[0] += hpEnd[0]; rec.hype[1] += hpEnd[1];
        endBeat(); // real round winner: hype, then PERFECT count, else draw
        const rw = drawR ? -1 : winR;
        if (drawR) rec.draws++;
        rec.rounds.push({ r: round, sd, twist: tw, jackpot: jp, wild: wl, cw: cwRound, hp: hpEnd, rp: rpEnd, rh: rhEnd, rt: rtEnd, win: rw });
        pops = [];
      }
      if (guard >= 20) { out.errors.push('round-cap hit, match ' + m); continue; }
      endMatch();
      rec.winner = champ;
      rec.perfect = matchPerfect.slice();
      rec.hit = hit.slice();
      rec.tot = tot.slice();
      rec.roundsPlayed = rec.rounds.length;
      out.matches.push(rec);
    } catch (e) { out.errors.push('match ' + m + ': ' + (e && e.message)); }
  }
  return out;
}

// ---------- server + browser (pattern from tests/probe-rev27.mjs) ----------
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
const rt = await page.evaluate(() => ({ WT, df, demo: !!demo, S }));
console.log('RUNTIME:', JSON.stringify(rt));

// ---------- fast-forward simulation: 400 matches per difficulty ----------
const DIFFS = [{ df: 0, name: 'EASY' }, { df: 1, name: 'NORMAL' }, { df: 2, name: 'HARD' }];
const CHUNK = 100, CHUNKS = 4;
const allMatches = [];
let integrity = { unresolved: 0, unmatchedPlan: 0, simErrors: [] };
for (const d of DIFFS) {
  const t0 = Date.now();
  for (let c = 0; c < CHUNKS; c++) {
    const out = await page.evaluate(simMatches, { df: d.df, n: CHUNK });
    integrity.unresolved += out.unresolved;
    integrity.unmatchedPlan += out.unmatchedPlan;
    integrity.simErrors.push(...out.errors);
    allMatches.push(...out.matches);
    console.log(`SIM ${d.name}: chunk ${c + 1}/${CHUNKS} -> ${out.matches.length} matches (${Date.now() - t0}ms)`);
  }
}
console.log(`SIM total: ${allMatches.length} matches`);
console.log('INTEGRITY: unresolved notes =', integrity.unresolved, '| unmatched plan taps =', integrity.unmatchedPlan, '| sim errors =', JSON.stringify(integrity.simErrors.slice(0, 5)));

// ---------- real-time validation: live demo rounds (PZ=0), 3 per difficulty ----------
// The attract demo plays exactly ONE round per demo, then returns to attract,
// so each live round is started explicitly via startDemo() and snapshotted at resolve.
const liveRounds = [];
for (const d of DIFFS) {
  for (let i = 0; i < 3; i++) {
    await page.evaluate((dfv) => { PZ = 0; stopDemo(); go('attract'); df = dfv; }, d.df);
    await sleep(300);
    await page.evaluate(() => { startDemo(); });
    try {
      await page.waitForFunction(() => S === 'resolve', null, { timeout: 30000, polling: 150 });
      const snap = await page.evaluate(() => ({ df, S, round, hp: hp.slice(), rp: rp.slice(), rh: rh.slice(), rt: rt.slice(), cw, twist, jackpot, win: drawR ? -1 : winR }));
      liveRounds.push(snap);
      console.log(`LIVE ${d.name} round ${i + 1}: hp=${JSON.stringify(snap.hp)} rp=${JSON.stringify(snap.rp)} rh=${JSON.stringify(snap.rh)} rt=${JSON.stringify(snap.rt)} cw=${snap.cw} twist=${snap.twist} win=${snap.win}`);
      await page.waitForFunction(() => S === 'attract', null, { timeout: 15000, polling: 150 });
    } catch (e) { console.log(`LIVE ${d.name} round ${i + 1}: TIMEOUT/ERROR ${e.message.split('\n')[0]}`); }
  }
}
await page.evaluate(() => { PZ = 0; });
console.log('PAGE ERRORS:', JSON.stringify(errors.slice(0, 10)));

// ---------- statistics (Node side) ----------
function pearson(xs, ys) {
  const n = xs.length; if (n < 3) return NaN;
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { const dx = xs[i] - mx, dy = ys[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
  return (sxx > 0 && syy > 0) ? sxy / Math.sqrt(sxx * syy) : NaN;
}
const pct = (x, d = 1) => (100 * x).toFixed(d) + '%';
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN;

function analyze(matches, label) {
  const n = matches.length;
  const y = matches.map(m => m.winner === 0 ? 1 : -1);
  const xCall = matches.map(m => m.callWins[0] - m.callWins[1]);
  const xAcc = matches.map(m => m.hit[0] / m.tot[0] - m.hit[1] / m.tot[1]);
  const xPerf = matches.map(m => m.perfect[0] / m.tot[0] - m.perfect[1] / m.tot[1]);
  const xHype = matches.map(m => m.hype[0] - m.hype[1]);
  const wga = (xs) => { let dec = 0, win = 0; for (let i = 0; i < n; i++) if (xs[i] !== 0) { dec++; if (Math.sign(xs[i]) === y[i]) win++; } return { dec, win, rate: dec ? win / dec : NaN }; };
  const gCall = wga(xCall), gAcc = wga(xAcc), gPerf = wga(xPerf), gHype = wga(xHype);
  let dis = 0, disAccWin = 0, disCallWin = 0;
  for (let i = 0; i < n; i++) {
    if (xCall[i] !== 0 && xAcc[i] !== 0 && Math.sign(xCall[i]) !== Math.sign(xAcc[i])) {
      dis++;
      if (Math.sign(xAcc[i]) === y[i]) disAccWin++;
      if (Math.sign(xCall[i]) === y[i]) disCallWin++;
    }
  }
  // round level
  let rTot = 0, rDraw = 0, rSD = 0, rCallDec = 0, rCallWin = 0, rAccDec = 0, rAccWin = 0, rTieCall = 0;
  let perfAdvAtt = 0, perfAdvN = 0, perfNonAdvAtt = 0, perfNonAdvN = 0;
  let sumHp = [0, 0], sumAccR = [0, 0];
  for (const m of matches) for (const r of m.rounds) {
    rTot++;
    if (r.sd) rSD++;
    if (r.cw === -1) rTieCall++;
    if (r.win === -1) { rDraw++; continue; }
    if (r.cw >= 0) { rCallDec++; if (r.win === r.cw) rCallWin++; }
    const a0 = r.rh[0] / r.rt[0], a1 = r.rh[1] / r.rt[1];
    if (a0 !== a1) { rAccDec++; if ((a0 > a1 ? 0 : 1) === r.win) rAccWin++; }
    // PERFECT rate split by call advantage (attempted notes only: rh = attempts)
    for (let p = 0; p < 2; p++) {
      if (r.rh[p] > 0) {
        if (r.cw === p) { perfAdvAtt += r.rp[p] / r.rh[p]; perfAdvN++; }
        else { perfNonAdvAtt += r.rp[p] / r.rh[p]; perfNonAdvN++; }
      }
    }
    sumHp[0] += r.hp[0]; sumHp[1] += r.hp[1];
    sumAccR[0] += a0; sumAccR[1] += a1;
  }
  const rDec = rTot - rDraw;
  console.log(`\n=== ${label}: n=${n} matches, ${rTot} rounds (${rDraw} draws, ${rSD} sudden-death) ===`);
  console.log(`match win P0=${matches.filter(m => m.winner === 0).length} P1=${matches.filter(m => m.winner === 1).length} | mean rounds/match=${mean(matches.map(m => m.roundsPlayed)).toFixed(2)} | mean callWins P0=${mean(matches.map(m => m.callWins[0])).toFixed(2)} P1=${mean(matches.map(m => m.callWins[1])).toFixed(2)}`);
  console.log(`accuracy (hit/tot) P0=${pct(mean(matches.map(m => m.hit[0] / m.tot[0])))} P1=${pct(mean(matches.map(m => m.hit[1] / m.tot[1])))} | PERFECT rate (perf/tot) P0=${pct(mean(matches.map(m => m.perfect[0] / m.tot[0])))} P1=${pct(mean(matches.map(m => m.perfect[1] / m.tot[1])))} | mean round hype P0=${(sumHp[0] / rTot).toFixed(0)} P1=${(sumHp[1] / rTot).toFixed(0)}`);
  console.log(`PERFECT|attempted: call-winner ${pct(perfAdvAtt / perfAdvN)} (n=${perfAdvN} lane-rounds, theory ~93.2%) vs non-winner ${pct(perfNonAdvAtt / perfNonAdvN)} (n=${perfNonAdvN}, theory ~86.2%)`);
  console.log(`CALL ties (cw=-1): ${pct(rTieCall / rTot)} of rounds (theory ~42%)`);
  console.log(`(a) Pearson r(callWinsAdv, matchWin) = ${pearson(xCall, y).toFixed(3)} | r(accuracyAdv, matchWin) = ${pearson(xAcc, y).toFixed(3)} | r(perfectRateAdv, matchWin) = ${pearson(xPerf, y).toFixed(3)} | r(hypeAdv, matchWin) = ${pearson(xHype, y).toFixed(3)} (sanity: hype decides rounds)`);
  console.log(`(b) P(match winner = side with MORE call wins) = ${pct(gCall.rate)} (${gCall.win}/${gCall.dec} decisive) | P(winner = side with HIGHER accuracy) = ${pct(gAcc.rate)} (${gAcc.win}/${gAcc.dec}) | P(winner = side with MORE perfects) = ${pct(gPerf.rate)} (${gPerf.win}/${gPerf.dec})`);
  console.log(`(c) DISAGREEMENT set (call-adv side != rhythm-adv side): n=${dis} (${pct(dis / n)} of matches) -> rhythm side wins ${pct(dis ? disAccWin / dis : NaN)} (${disAccWin}/${dis}) | call side wins ${pct(dis ? disCallWin / dis : NaN)} (${disCallWin}/${dis})`);
  console.log(`ROUND level: P(round winner = call winner) = ${pct(rCallDec ? rCallWin / rCallDec : NaN)} (${rCallWin}/${rCallDec} decisive) | P(round winner = higher-accuracy side) = ${pct(rAccDec ? rAccWin / rAccDec : NaN)} (${rAccWin}/${rAccDec} decisive)`);
  return { n, rCall: pearson(xCall, y), rAcc: pearson(xAcc, y), gCall: gCall.rate, gAcc: gAcc.rate, dis, disAccRate: dis ? disAccWin / dis : NaN, disCallRate: dis ? disCallWin / dis : NaN, rCallWinRate: rCallDec ? rCallWin / rCallDec : NaN, rAccWinRate: rAccDec ? rAccWin / rAccDec : NaN };
}

console.log('\n--- RESULTS ---');
const perDiff = DIFFS.map(d => analyze(allMatches.filter(m => m.df === d.df), d.name));
const pooled = analyze(allMatches, 'POOLED (all difficulties)');

// live validation comparison (means only: 9 rounds, small-n sanity)
if (liveRounds.length) {
  const lAcc = [mean(liveRounds.map(r => r.rh[0] / r.rt[0])), mean(liveRounds.map(r => r.rh[1] / r.rt[1]))];
  const lHp = [mean(liveRounds.map(r => r.hp[0])), mean(liveRounds.map(r => r.hp[1]))];
  const sAcc = [mean(allMatches.flatMap(m => m.rounds).map(r => r.rh[0] / r.rt[0])), mean(allMatches.flatMap(m => m.rounds).map(r => r.rh[1] / r.rt[1]))];
  const sHp = [mean(allMatches.flatMap(m => m.rounds).map(r => r.hp[0])), mean(allMatches.flatMap(m => m.rounds).map(r => r.hp[1]))];
  console.log(`\nLIVE VALIDATION: ${liveRounds.length} real-time demo rounds — mean accuracy P0=${pct(lAcc[0])} P1=${pct(lAcc[1])} (sim ${pct(sAcc[0])}/${pct(sAcc[1])}) | mean round hype P0=${lHp[0].toFixed(0)} P1=${lHp[1].toFixed(0)} (sim ${sHp[0].toFixed(0)}/${sHp[1].toFixed(0)})`);
}

// ---------- verdict (pre-registered rule) ----------
// A factor "determines" match outcomes iff the side holding its advantage wins
// >80% of decisive matches. The disagreement set breaks ties between factors.
console.log('\n--- VERDICT ---');
const dom = (rate) => rate > 0.80;
console.log(`CALL determines >80%? ${dom(pooled.gCall) ? 'YES' : 'NO'} (${pct(pooled.gCall)}) | RHYTHM determines >80%? ${dom(pooled.gAcc) ? 'YES' : 'NO'} (${pct(pooled.gAcc)})`);
console.log(`Disagreement set: rhythm side wins ${pct(pooled.disAccRate)} vs call side wins ${pct(pooled.disCallRate)} (n=${pooled.dis})`);
let verdict;
if (dom(pooled.gAcc) && !dom(pooled.gCall)) verdict = 'RHYTHM DOMINATES: the side with better tap accuracy wins >80% of decisive matches, the CALL does not.';
else if (dom(pooled.gCall) && !dom(pooled.gAcc)) verdict = 'CALL DOMINATES: the side with more call wins wins >80% of decisive matches, rhythm accuracy does not.';
else if (dom(pooled.gAcc) && dom(pooled.gCall)) verdict = 'BOTH STRONG: each factor alone predicts >80%; disagreement set decides which is stronger.';
else verdict = 'BALANCED / NEITHER DOMINATES: neither factor alone decides >80% of matches — outcomes are decided by the combination (and by miss-luck inside rounds).';
console.log('VERDICT:', verdict);

await browser.close();
server.close();
const bad = fail > 0 || integrity.unresolved > 0 || integrity.unmatchedPlan > 0 || integrity.simErrors.length > 0 || errors.length > 0;
console.log(`\nDONE. static ${pass} pass / ${fail} fail | integrity unresolved=${integrity.unresolved} unmatchedPlan=${integrity.unmatchedPlan} simErrors=${integrity.simErrors.length} pageErrors=${errors.length}`);
process.exit(bad ? 1 : 0);
