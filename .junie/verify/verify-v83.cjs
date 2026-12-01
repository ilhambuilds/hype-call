#!/usr/bin/env node
'use strict';

// Usage: NODE_PATH=/path/to/node_modules node verify-v83.cjs file.html [file.html ...]
// Screenshots and results are written under screenshots-v83/ in this directory.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');

const files = process.argv.slice(2);
if (!files.length || files.includes('--help')) {
  console.log('Usage: NODE_PATH=/path/to/node_modules node verify-v83.cjs v8.2.html [v8.3.html ...]');
  process.exit(files.length ? 0 : 2);
}
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.error('Playwright not found. Set NODE_PATH to an existing installation; do not install it for this harness.'); process.exit(2); }
// Resolve the existing browser before redirecting XDG paths into the project.
const fullChromiumPath = chromium.executablePath();
const shellPath = fullChromiumPath.replace(/chromium-(\d+)([\\/])chrome-linux\2chrome$/, 'chromium_headless_shell-$1$2chrome-linux$2headless_shell');
const executablePath = process.env.CHROMIUM_PATH || (fs.existsSync(shellPath) ? shellPath : fullChromiumPath);
const output = path.join(__dirname, 'screenshots-v83');
fs.mkdirSync(output, { recursive: true });
const runOutput = path.join(output, `run-${Date.now()}-${process.pid}`);
fs.mkdirSync(runOutput);
const temp = fs.mkdtempSync(path.join(output, '.browser-'));
for (const key of ['TMPDIR', 'XDG_CACHE_HOME', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_RUNTIME_DIR']) process.env[key] = temp;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function staticChecks(file) {
  const html = fs.readFileSync(file, 'utf8');
  const counts = Object.fromEntries(['http', 'claude', 'speechSynthesis', 'voice', 'pickVoice'].map(term =>
    [term, (html.match(new RegExp(term, 'gi')) || []).length]));
  const tags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  const checks = tags.map((tag, i) => {
    if (/\bsrc\s*=/i.test(tag[1])) return { index: i, ok: false, error: 'external script tag' };
    const result = spawnSync(process.execPath, ['--check'], { input: tag[2], encoding: 'utf8' });
    return { index: i, ok: result.status === 0, error: result.error?.message || result.stderr || null };
  });
  return { counts, scripts: checks, ok: checks.length > 0 && checks.every(x => x.ok) && Object.values(counts).every(x => x === 0) };
}

async function state(page) {
  return page.evaluate(() => ({ S, round, wins: [...wins], hp: [...hp], hit: [...hit], tot: [...tot], cpu, champ, names: [nmS(0), nmS(1)], th, elapsed: now() - st, burst: now() < burstUntil }));
}
async function waitState(page, test, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let s;
  while (Date.now() < deadline) { s = await state(page); if (test(s)) return s; await sleep(50); }
  throw new Error('State timeout: ' + JSON.stringify(s));
}
async function enterMatch(page) {
  await page.keyboard.press('Enter'); await waitState(page, s => s.S === 'calib');
  await page.keyboard.press('Enter'); await waitState(page, s => s.S === 'name');
  for (const key of ['s', 'd', 's', 's', 's', 'Enter']) await page.keyboard.press(key);
  const s = await waitState(page, s => s.S === 'call');
  assert.equal(s.cpu, true); assert.deepEqual(s.names, ['BAA', 'CPU']);
  return s;
}

async function run(browser, file, index) {
  const label = `${index + 1}-${path.basename(file, path.extname(file)).replace(/[^a-z0-9._-]/gi, '_')}`;
  const dir = path.join(runOutput, label);
  fs.mkdirSync(dir, { recursive: true });
  const url = pathToFileURL(file).href;
  const hash = () => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  const result = { file, sha256: hash(), browser: browser.version(), viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, checks: {}, pageErrors: [], requests: [], failures: [], notes: [
    'Screenshots are evidence for manual visual inspection, not automated mascot, trophy, overlap, or animation assertions.',
    'CPU and staged feature captures use game internals; the match uses unmodified real-time gameplay and keyboard input.',
    'Draw timings measure synchronous JavaScript draw() duration, not GPU completion; RAF intervals include scheduling and may be refresh-rate capped.'
  ] };
  const snap = (page, name) => page.screenshot({ path: path.join(dir, name + '.png') });
  async function check(name, fn) {
    if (process.env.ONLY_CHECK && process.env.ONLY_CHECK !== name) return;
    try { result.checks[name] = await fn(); console.log(label, 'PASS', name, JSON.stringify(result.checks[name])); }
    catch (e) { result.failures.push({ name, error: e.stack || String(e) }); console.error(label, 'FAIL', name, e.message); }
  }
  async function makePage(query = '') {
    const context = await browser.newContext({ viewport: result.viewport, deviceScaleFactor: 1, serviceWorkers: 'block' });
    await context.route('**/*', route => {
      const requestUrl = route.request().url();
      if (requestUrl.startsWith('file:') || requestUrl.startsWith('data:') || requestUrl.startsWith('blob:')) return route.continue();
      result.requests.push({ url: requestUrl, method: route.request().method(), blocked: true });
      return route.abort();
    });
    const page = await context.newPage();
    page.on('pageerror', e => result.pageErrors.push(e.stack || String(e)));
    page.on('request', req => {
      if (req.url().startsWith('file:') && req.url().split('?')[0].split('#')[0] !== url) result.requests.push({ url: req.url(), method: req.method(), localAsset: true });
    });
    page.on('websocket', socket => result.requests.push({ url: socket.url(), websocket: true }));
    try { await page.goto(url + query, { waitUntil: 'load' }); } catch (e) { await context.close(); throw e; }
    return { context, page };
  }
  async function withPage(fn, query) {
    const { context, page } = await makePage(query);
    try { return await fn(page); } finally { await context.close(); }
  }
  await check('static', async () => { const r = staticChecks(file); assert.ok(r.ok, JSON.stringify(r)); return r; });
  await check('full_match', () => withPage(async page => {
    await sleep(2600); await snap(page, 'attract-desktop');
    await enterMatch(page);
    const started = Date.now(), seenCall = new Set(), seenResolve = new Set(), attempts = {};
    let end, burstCaptured = false;
    while (Date.now() - started < 150000) {
      const s = await state(page);
      if (s.S === 'call' && !seenCall.has(s.round)) { seenCall.add(s.round); await page.keyboard.press('a'); }
      if (s.S === 'beat' && (attempts[s.round] || 0) < 3) {
        const due = await page.evaluate(() => notes[0].some(n => !n.r && Math.abs(AT() - off - T0 - n.t) < 20));
        if (due) { await page.keyboard.press('f'); attempts[s.round] = (attempts[s.round] || 0) + 1; await sleep(40); }
      }
      if (s.burst && !burstCaptured) { await snap(page, 'burst-natural'); burstCaptured = true; }
      if (s.S === 'resolve' && !seenResolve.has(s.round) && s.elapsed > 500) { seenResolve.add(s.round); await snap(page, `round-win-${s.round}`); }
      if (s.S === 'end') { await sleep(500); await snap(page, 'end-natural'); end = await state(page); break; }
      await sleep(s.S === 'beat' ? 10 : 50);
    }
    assert.ok(end, 'real-time match did not finish in 150 seconds');
    assert.ok(seenCall.size >= 3 && seenResolve.size >= 3, 'missing rounds');
    assert.ok(end.hit[0] > 0, 'no successful human keyboard beat input');
    assert.equal(Math.max(...end.wins), 3);
    return { durationMs: Date.now() - started, rounds: seenCall.size, resolveScreenshots: [...seenResolve], beatAttempts: attempts, burstCaptured, end };
  }));
  await check('staged_screenshots', () => withPage(async page => {
    await page.evaluate(() => localStorage.setItem('hc_lb', JSON.stringify([{ n: 'ACE', w: 9, h: 5000, a: 98 }, { n: 'BOB', w: 7, h: 4000, a: 90 }, { n: 'CAT', w: 5, h: 3000, a: 80 }])));
    await enterMatch(page);
    await page.evaluate(() => startBeat()); await sleep(1400);
    await page.evaluate(async () => { if (AC) await AC.suspend(); PZ = 1; pt = now(); cw = 0; notes[0] = [{ t: AT()-T0+(HY-LT-16*u)*1300/(HY-LT), r: 0, gold: true }]; });
    await sleep(100); await snap(page, 'gold-note-advantage-staged');
    await page.evaluate(async () => { PZ = 0; if (AC) await AC.resume(); });
    await page.evaluate(() => { sharedHype = 99; gainHype(0, 100); });
    await sleep(350); await snap(page, 'burst-staged');
    const burst = await state(page); assert.equal(burst.S, 'beat'); assert.equal(burst.burst, true);
    await page.evaluate(() => { burstUntil = 0; wins = [3, 0]; endMatch(); });
    await sleep(400); await snap(page, 'end-player-win-staged');
    const playerWin = await state(page); assert.equal(playerWin.champ, 0);
    await page.evaluate(() => { wins = [0, 3]; endMatch(); });
    await sleep(400); await snap(page, 'end-cpu-win-staged');
    const cpuWin = await state(page); assert.equal(cpuWin.champ, 1);
    await page.setViewportSize({ width: 390, height: 844 }); await sleep(300); await snap(page, 'end-cpu-win-phone-staged');
    return { burst, playerWin, cpuWin, method: 'seed leaderboard, startBeat and trigger gainHype threshold, clear burst before setting wins and calling endMatch; not natural outcomes' };
  }));
  await check('board_and_phone_screenshots', () => withPage(async page => {
    await page.evaluate(() => {
      localStorage.setItem('hc_lb', JSON.stringify([{ n: 'ACE', w: 9, h: 5000, a: 98 }, { n: 'BOB', w: 7, h: 4000, a: 90 }, { n: 'CAT', w: 5, h: 3000, a: 80 }]));
      localStorage.setItem('hc_hill', JSON.stringify({ enabled: true, champion: { id: 'a', name: 'ACE', streak: 2 }, queue: [{ id: 'b', name: 'BOB' }] }));
    });
    await page.reload(); await sleep(2600); await snap(page, 'attract-champion');
    await page.goto(url + '?board=1'); await sleep(800); await snap(page, 'board-top10-champion');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(url); await sleep(2600); await snap(page, 'attract-phone');
    return { method: 'seed leaderboard and KOTH champion in isolated context, reload, then board and phone viewport' };
  }));
  await check('cpu_bands', () => withPage(async page => {
    await enterMatch(page);
    const data = await page.evaluate(() => {
      let seed = 0x12345678;
      Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      music = music2 = music3 = music4 = music5 = music6 = music7 = music8 = music9 = music10 = () => {};
      sfx = bpop = chip = () => {};
      const timeout = window.setTimeout; window.setTimeout = () => 0;
      const bands = [];
      for (df = 0; df < 3; df++) {
        let total = 0, planned = 0, hits = 0;
        for (let i = 0; i < 500; i++) {
          sn = i % 10; wins = [0, 0]; hit = [0, 0]; hp = [0, 0]; cb = [0, 0]; cw = -1; off = 0;
          startBeat(); total += notes[1].length; planned += plan.length;
          const offsets = plan.map(q => q.at - T0);
          for (const offset of offsets) { T0 = AT() - offset - 1; plan.forEach((q, j) => { q.at = T0 + offsets[j]; }); upd(); }
          hits += hit[1];
        }
        bands.push({ difficulty: ['EASY', 'NORMAL', 'HARD'][df], rounds: 500, notes: total, planned, hits, percent: 100 * hits / total });
      }
      window.setTimeout = timeout;
      df = 1; sn = 0; startBeat(); cw = -1; off = 0;
      const n = notes[1][0]; T0 = AT() + 1000 - n.t; plan = [{ at: T0 + n.t, d: 0 }]; upd();
      const future = { done: plan[0].d, result: n.r };
      T0 = AT() - n.t - 1; plan[0].at = T0 + n.t; upd();
      return { bands, future, due: { done: plan[0].d, result: n.r } };
    });
    for (const [i, bounds] of [[40, 60], [65, 75], [85, 95]].entries()) assert.ok(data.bands[i].percent >= bounds[0] && data.bands[i].percent <= bounds[1], JSON.stringify(data));
    assert.deepEqual(data.future, { done: 0, result: 0 }); assert.deepEqual(data.due, { done: 1, result: 'P' });
    return { ...data, method: 'seeded RNG; 500 generated rounds per difficulty across 10 songs; audio/timers suppressed; reposition timestamps and invoke real upd for planned hits; not played matches' };
  }));
  await check('frame_times', () => withPage(async page => {
    await page.evaluate(() => { visualSeed = 12345678; const original = draw; window.__drawTimes = []; draw = function() { const t = performance.now(); try { return original(); } finally { window.__drawTimes.push(performance.now() - t); } }; });
    async function sample(phase) {
      await sleep(1000);
      return page.evaluate(async phase => {
        window.__drawTimes.length = 0;
        const intervals = [];
        await new Promise(resolve => { let previous = 0, start = 0; function tick(t) { if (!start) start = t; if (previous) intervals.push(t - previous); previous = t; if (t - start >= 4000) resolve(); else requestAnimationFrame(tick); } requestAnimationFrame(tick); });
        const stats = a => { const sorted = [...a].sort((x, y) => x - y); return { count: a.length, meanMs: a.reduce((x, y) => x + y, 0) / a.length, p95Ms: sorted[Math.floor((sorted.length - 1) * .95)] }; };
        return { phase, state: S, low: LOW, rafIntervals: stats(intervals), drawCpu: stats(window.__drawTimes) };
      }, phase);
    }
    const attract = await sample('attract');
    await enterMatch(page); await page.evaluate(() => { sn = 0; wins = [0, 0]; visualSeed = 12345678; startBeat(); });
    const beat = await sample('beat');
    assert.equal(attract.state, 'attract'); assert.equal(beat.state, 'beat');
    return { attract, beat, method: 'same viewport, headless browser, 1s warmup and 4s sample per phase; draw() wrapped; beat forced to song 1; refresh cap and LOW auto mode are reported' };
  }));
  if (result.pageErrors.length || result.requests.length) result.failures.push({ name: 'zero_page_errors_and_unexpected_requests', pageErrors: result.pageErrors.length, requests: result.requests.length });
  result.sha256After = hash();
  if (result.sha256 !== result.sha256After) result.failures.push({ name: 'file_changed_during_run', before: result.sha256, after: result.sha256After });
  fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(label, 'FINAL', JSON.stringify({ failures: result.failures.length, pageErrors: result.pageErrors.length, requests: result.requests.length, output: dir }));
  return result;
}

(async () => {
  let browser;
  try {
    for (const file of files) if (!fs.statSync(path.resolve(file)).isFile()) throw new Error('Not a file: ' + file);
    browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--disable-breakpad', '--disable-crash-reporter'] });
    const results = [];
    for (let i = 0; i < files.length; i++) results.push(await run(browser, path.resolve(files[i]), i));
    if (results.length > 1) console.log('FRAME COMPARISON', JSON.stringify(results.map(r => ({ file: r.file, frames: r.checks.frame_times || null }))));
    if (results.some(r => r.failures.length)) process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    fs.rmSync(temp, { recursive: true, force: true });
  }
})().catch(e => { console.error(e.stack || e); process.exitCode = 1; });