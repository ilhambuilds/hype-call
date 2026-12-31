// Supplement audit rev201-baru: bagian gate yang tidak tercapai karena crash
// __hcEstafet undefined + probe chiptune sistem baru (pickSong/CHIP) + matrix2 shots.
// BUKAN pengganti gate; hasil dilaporkan terpisah.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..', '..'), FILE = 'index.html';
import os from 'node:os'; const SHOT = fs.mkdtempSync(path.join(os.tmpdir(), 'hype-call-evidence-'));
import { chromium } from 'playwright';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const server = http.createServer((req, res) => { fs.readFile(path.join(ROOT, decodeURIComponent(req.url.split('?')[0])), (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': 'text/html' }); res.end(d); }); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let pass = 0, fail = 0; const rows = [];
const check = (name, ok, detail = '') => { rows.push({ name, pass: !!ok, detail: String(detail).slice(0, 500) }); console.log((ok ? 'PASS' : 'FAIL') + ' [supp] ' + name + (detail ? ' — ' + detail : '')); ok ? pass++ : fail++; };
async function openPage(vp, q, dsf = 1) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: dsf });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/${FILE}${q}`); await sleep(3600);
  return { p, ctx, errs };
}
// chiptune sistem baru + rev201 fitur
{
  const { p, ctx, errs } = await openPage({ width: 844, height: 390 }, '?booth=1');
  const f = await p.evaluate(() => {
    const r = {};
    r.hooks = { estafet: typeof window.__hcEstafet, chipTema: typeof window.__hcChipTema, howLayout: typeof window.__hcHowLayout, hintLayout: typeof window.__hcHintLayout, revealWhy: typeof window.__hcRevealWhy, hudInfo: typeof window.__hcHudInfo };
    r.chipLen = CHIP.length; r.chipNames = CHIP.map((c, i) => i + ':' + c.n);
    r.pick = {};
    r.themes = TH.length; r.themeSongs = [...THEME_SONG];
    lastSong = -1; r.first = TH.map((_, t) => { round = 1; return pickSong(t); });
    lastSong = -1; r.match = TH.map((_, t) => [1, 2, 3, 4, 5].map(n => { round = n; return pickSong(t); }));
    lastSong = -1; r.walk = []; for (let i = 0; i < 400; i++) { round = i + 1; r.walk.push(pickSong(i * 7 % TH.length)); } round = 0;
    r.partyDefault = partyRules; r.callHype = CALL_HYPE;
    setPartyRules(true); r.partyOn = partyRules && localStorage.getItem('hc_rules') === 'party';
    setPartyRules(false); r.partyOff = !partyRules && localStorage.getItem('hc_rules') === 'simple';
    cpu = false; demo = false; pk = [0, -1]; go('call'); setL();
    r.secretClass = document.documentElement.classList.contains('secret-call');
    r.secretPicked = document.querySelectorAll('#pads .picked').length;
    r.secretDim = [0, 1, 2].map(i => document.querySelector('#b0' + i).classList.contains('call-dim'));
    nm = [{ j: 1, l: [0, 1, 2], i: 2, c: 3, d: 0 }, { j: 1, l: [0, 1, 2], i: 2, c: 3, d: 1 }];
    r.nameTaken = nameTaken(0); nm[1].l = [3, 4, 5]; r.nameFree = !nameTaken(0);
    demo = false; idleRounds = 0; roundFrom = now() + 100000; lastHuman = 0;
    r.abandon1 = abandonedMatch(); r.abandon2 = abandonedMatch();
    lastHuman = roundFrom + 1; r.abandonReset = abandonedMatch() === false && idleRounds === 0;
    r.demoMuteFn = typeof demoMute === 'function';
    r.emblemVisible = window.__hcEmblemVisible;
    return r;
  });
  console.log('HOOKS ' + JSON.stringify(f.hooks));
  console.log('CHIP ' + f.chipLen + ' ' + f.chipNames.join(' | '));
  const noRepeat = q => !q.some((x, i) => i && x === q[i - 1]);
  check('25 chiptune songs', f.chipLen === 25, 'len=' + f.chipLen);
  check('PERSONAL BEST opens round 1 in every theme', f.first.length === f.themes && f.first.every(x => x === 14), f.first.join(','));
  check('theme song list covers 24 songs', new Set([...f.themeSongs, 15]).size === 24 && !f.themeSongs.includes(24), f.themeSongs.join(','));
  check('five rounds play five different songs, opening with PERSONAL BEST', f.match.every(q => q[0] === 14 && new Set(q).size === 5), JSON.stringify(f.match.slice(0, 3)));
  check('every theme still has a valid own song in the list', f.themeSongs.length === f.themes && f.themeSongs.every(x => x >= 0 && x < f.chipLen));
  check('400 rounds never repeat a song back to back and use all 25', noRepeat(f.walk) && f.walk.every(x => x >= 0 && x < f.chipLen) && new Set(f.walk).size === 25, 'used=' + new Set(f.walk).size);
  check('party rules default mati', f.partyDefault === false);
  check('party rules on/off operator', f.partyOn && f.partyOff);
  check('call hype +200', f.callHype === 200, 'CALL_HYPE=' + f.callHype);
  check('secret call 2P class+dim rata+tidak bocor', f.secretClass && f.secretPicked === 0 && f.secretDim.every(Boolean), JSON.stringify(f.secretDim));
  check('nama kembar ditolak, beda lolos', f.nameTaken && f.nameFree);
  check('abandoned 2 ronde idle', f.abandon1 === false && f.abandon2 === true && f.abandonReset);
  check('demo mute gate ada', f.demoMuteFn);
  check('emblem tengah terhapus (visible=false)', f.emblemVisible === false, String(f.emblemVisible));
  check('fitur zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
  const pp = await openPage({ width: 844, height: 390 }, '?booth=1&rules=party');
  check('?rules=party menyalakan party rules', await pp.p.evaluate(() => partyRules) === true);
  await pp.ctx.close();
}
// matrix2 shots (gate crash sebelum ini)
for (const [label, vp, q] of [['portrait', { width: 360, height: 605 }, '?potato=1'], ['landscape', { width: 844, height: 390 }, '?booth=1'], ['booth', { width: 1280, height: 720 }, '?booth=1']]) {
  const { p, ctx, errs } = await openPage(vp, q, label === 'portrait' ? 2 : 1);
  const shot = n => p.screenshot({ path: path.join(SHOT, n + '.png') });
  await p.evaluate(() => go('how')); await sleep(600); await shot(label + '-how2');
  check(label + ' how tampil', await p.evaluate(() => S) === 'how');
  await p.evaluate(() => { round = 2; twist = 'storm'; wild = 'none'; chal = ''; introMs = 2800; go('wheel'); }); await sleep(700); await shot(label + '-wheel');
  check(label + ' wheel tampil', await p.evaluate(() => S) === 'wheel');
  await p.evaluate(() => { cpu = false; demo = false; card = ['Their jungler is out of position on the far side of the map.', 0]; pk = [0, -1]; go('call'); setL(); }); await sleep(600); await shot(label + '-call');
  check(label + ' call secret tampil', await p.evaluate(() => S === 'call' && document.documentElement.classList.contains('secret-call')));
  await p.evaluate(() => { pk = [0, 2]; cw = 0; why = 'RUSH smashes through FAKE before it can sell.'; go('reveal'); }); await sleep(600); await shot(label + '-reveal2');
  check(label + ' reveal tampil', await p.evaluate(() => S) === 'reveal');
  await p.evaluate(() => go('ready')); await sleep(600); await shot(label + '-ready');
  await p.evaluate(() => { wins = [3, 0]; quick = false; demo = false; endMatch(); claimPending = false; }); await sleep(800); await shot(label + '-gameover2');
  check(label + ' gameover tampil', await p.evaluate(() => S) === 'end');
  check(label + ' matriks zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
fs.writeFileSync(path.join(SHOT, 'supplement.json'), JSON.stringify({ total: pass + fail, passed: pass, failed: fail, rows }, null, 1));
console.log(`SUPPLEMENT TOTAL: ${pass}/${pass + fail} PASS, ${fail} FAIL`);
await browser.close(); server.close(); process.exit(fail ? 1 : 0);
