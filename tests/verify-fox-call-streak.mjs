import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const testsDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(testsDir, '..');
const shots = path.join(testsDir, 'shots');
fs.mkdirSync(shots, { recursive: true });
const gameUrl = (query = '') => pathToFileURL(path.join(repoRoot, 'index.html')).href + query;

let fail = 0;
const check = (name, condition, info) => {
  console.log(name, condition ? 'PASS' : 'FAIL', JSON.stringify(info));
  if (!condition) fail++;
};

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.stack || e.message));
page.on('console', m => {
  if (m.type() === 'error' && !/favicon/i.test(m.text())) errors.push('console: ' + m.text());
});

await page.goto(gameUrl());
await page.waitForTimeout(2200);

const boot = await page.evaluate(() => ({
  meta: document.querySelector('meta[name=version]').content,
  state: S,
  board: BOARD,
}));
check('boot rev143', boot.meta === '9.4.3-rev143' && boot.board === false, boot);

// Isolate the real endCall()/foxSmartRound() paths in a solo CPU match.
// CALL indices: 0=RUSH, 1=HOLD, 2=FAKE. RUSH loses to HOLD and beats FAKE.
await page.evaluate(() => {
  demo = false;
  cpu = true;
  quick = false;
  WT = 3;
  wins = [0, 0];
  foxCallW = 0;
  foxCallL = 0;
  foxComboSaid = true;
  chal = 'none';
  chalDone = false;
  chalCallStreak = [0, 0];
  chalBubbleUntil = 0;
  callCnt = [[0, 0, 0], [0, 0, 0]];
  callWin = [[0, 0, 0], [0, 0, 0]];
  hp = [0, 0];
  hypeTot = [0, 0];
  crowdHype = [0, 0];
  sharedHype = 0;
  foxStop();
  foxSmartLog.length = 0;
  window.__hcFox = foxSmartLog;
  card = CARDS[0];
  pk = [-1, -1];
  cpuAt = Number.MAX_SAFE_INTEGER;
  ce = 60000;
  go('call');
});

const callOutcome = (a, b) => page.evaluate(([a, b]) => {
  pk = [a, b];
  endCall();
  return { cw, foxCallW, foxCallL, state: S, why };
}, [a, b]);

const loss1 = await callOutcome(0, 1); // RUSH vs HOLD
check('solo CPU kalah CALL pertama: foxCallL=1, foxCallW=0',
  loss1.cw === 1 && loss1.foxCallL === 1 && loss1.foxCallW === 0, loss1);

const loss2 = await callOutcome(0, 1); // RUSH vs HOLD again
check('solo CPU kalah CALL kedua beruntun: foxCallL=2, foxCallW=0',
  loss2.cw === 1 && loss2.foxCallL === 2 && loss2.foxCallW === 0, loss2);

const line = await page.evaluate(() => {
  wins = [0, 0];
  round = 2;
  winR = 1;
  drawR = false;
  hp = [0, 800];
  rt = [10, 10];
  rh = [10, 0];
  bc = [0, 0];
  pk = [0, 1];
  foxSpeaking = false;
  foxQueued = [];
  chalBubbleUntil = 0;
  go('resolve');
  foxSmartRound();
  const bubble = fxB;
  const text = fxS;
  const r = bubble.getBoundingClientRect();
  return {
    foxCallW,
    foxCallL,
    state: S,
    bubbleDisplay: bubble.style.display,
    bubbleText: text.textContent,
    bubbleRect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
    log: foxSmartLog.map(x => x.text),
  };
});
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(shots, 'fox-call-streak.png') });
check('line FOXY dua kekalahan CALL terpicu dan bubble terlihat',
  line.foxCallL === 2 &&
  line.bubbleText.startsWith('Two calls lost in a row') &&
  line.bubbleDisplay !== 'none' &&
  line.bubbleRect.w > 0 && line.bubbleRect.h > 0 &&
  line.log.some(t => t.startsWith('Two calls lost in a row')),
  line);

const win = await callOutcome(0, 2); // RUSH vs FAKE
check('menang CALL mereset foxCallL dan menaikkan foxCallW',
  win.cw === 0 && win.foxCallL === 0 && win.foxCallW === 1, win);

await page.evaluate(() => { foxCallW = 2; foxCallL = 2; });
const draw = await callOutcome(2, 2); // FAKE vs FAKE
check('draw CALL mereset foxCallW dan foxCallL',
  draw.cw === -1 && draw.foxCallW === 0 && draw.foxCallL === 0, draw);

const twoPlayer = await page.evaluate(() => {
  cpu = false;
  foxCallW = 2;
  foxCallL = 3;
  const logBefore = foxSmartLog.length;
  pk = [0, 1];
  endCall();
  wins = [0, 0];
  rt = [10, 10];
  rh = [10, 0];
  bc = [0, 0];
  foxSmartRound();
  return { cpu, cw, foxCallW, foxCallL, logBefore, logAfter: foxSmartLog.length };
});
check('mode 2 pemain tidak mengubah streak FOXY',
  twoPlayer.cpu === false && twoPlayer.cw === 1 &&
  twoPlayer.foxCallW === 2 && twoPlayer.foxCallL === 3 &&
  twoPlayer.logAfter === twoPlayer.logBefore,
  twoPlayer);

check('0 JS/page error', errors.length === 0, { errors });
await ctx.close();
await browser.close();
console.log(fail ? 'FAILURES ' + fail : 'ALL PASS');
process.exit(fail ? 1 : 0);
