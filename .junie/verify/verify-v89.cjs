#!/usr/bin/env node
'use strict';

// Adapted from verify-v83.cjs. Usage: NODE_PATH=... node .junie/verify/verify-v89.cjs index.html
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const file = path.resolve(process.argv[2] || 'index.html');
const output = path.join(__dirname, 'screenshots-v89');
fs.mkdirSync(output, { recursive: true });
const dir = fs.mkdtempSync(path.join(output, 'run-'));
const temp = fs.mkdtempSync(path.join(output, '.browser-'));
const browserPath = chromium.executablePath();
const shellPath = browserPath.replace(/chromium-(\d+)([\\/])chrome-linux\2chrome$/, 'chromium_headless_shell-$1$2chrome-linux$2headless_shell');
const executablePath = process.env.CHROMIUM_PATH || (fs.existsSync(shellPath) ? shellPath : browserPath);
for (const key of ['TMPDIR', 'XDG_CACHE_HOME', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_RUNTIME_DIR']) process.env[key] = temp;
const desktop = { width: 1280, height: 900 }, portrait = { width: 390, height: 844 };
const url = pathToFileURL(file).href;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const hash = () => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const result = { file, sha256: hash(), command: process.argv.join(' '), checks: {}, failures: [], pageErrors: [], externalRequests: [], localRequests: [], screenshots: {}, notes: [
  'Match uses actual time, game state and keyboard input; no game state or clock is advanced or fabricated. Note timing is read to schedule real keyboard presses.',
  'Cloud9 theme is temporarily selected only while capturing a screenshot; restored immediately afterwards. Portrait captures resize the same real page.',
  'Logo/title and row checks use measured canvas geometry. Logo occlusion samples unchanged Cloud9-blue pixels before/after canvas painting, not contrast, OCR or DOM overlays; inspect screenshots manually.',
  'Leaderboard record() is separately exercised directly in an isolated browser context; storage fixtures and KOTH queue are isolated from the real match.'
] };

async function check(name, fn) {
  try { result.checks[name] = await fn(); console.log('PASS', name, JSON.stringify(result.checks[name])); }
  catch (e) { result.failures.push({ name, error: e.stack || String(e) }); console.error('FAIL', name, e.message); }
}
async function state(page) {
  return page.evaluate(() => ({ S, round, wins: [...wins], hit: [...hit], tot: [...tot], cpu, champ, names: [nmS(0), nmS(1)], th, elapsed: now()-st, off, calD: [...calD], WT }));
}
async function waitState(page, test, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let s;
  while (Date.now() < deadline) { s = await state(page); if (test(s)) return s; await sleep(30); }
  throw new Error('State timeout: ' + JSON.stringify(s));
}

// Observe one real animation frame without calling draw() or changing game state.
async function geometry(page) {
  return page.evaluate(() => new Promise((resolve, reject) => {
    let timer;
    const oldDraw = draw, oldBoard = board, oldLogo = sceneLogo, oldT = T, oldTbl = tbl, oldHero = dHero;
    const observed = { logo: null, logoPixels: null, texts: [], heroLetters: [], tables: [], viewport: { W, H, u }, quick: null };
    let logoSample = null;
    const rect = (m, x, y, w, h) => {
      const d = cv.width / W, points = [[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,b]) => ({ x: (m.a*a+m.c*b+m.e)/d, y: (m.b*a+m.d*b+m.f)/d }));
      const xs = points.map(p => p.x), ys = points.map(p => p.y);
      return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs)-Math.min(...xs), h: Math.max(...ys)-Math.min(...ys) };
    };
    const cleanup = () => { draw = oldDraw; board = oldBoard; sceneLogo = oldLogo; T = oldT; tbl = oldTbl; dHero = oldHero; clearTimeout(timer); };
    sceneLogo = function(...args) {
      const fill = g.fill;
      g.fill = function(p, ...rest) {
        if (p === C9MARK) observed.logo = rect(g.getTransform(), 0, 0, 172, 42);
        const value = fill.call(this, p, ...rest);
        if (p === C9MARK) {
          const d = cv.width/W, b = observed.logo;
          const x = Math.max(0, Math.floor(b.x*d)), y = Math.max(0, Math.floor(b.y*d));
          const w = Math.min(cv.width-x, Math.ceil((b.x+b.w)*d)-x), h = Math.min(cv.height-y, Math.ceil((b.y+b.h)*d)-y);
          if (w>0 && h>0) {
            const pixels = g.getImageData(x,y,w,h).data, mask = [];
            for (let i=0; i<pixels.length; i+=4) if (pixels[i]<=3 && Math.abs(pixels[i+1]-174)<=3 && Math.abs(pixels[i+2]-239)<=3) mask.push(i);
            logoSample = { x,y,w,h,mask };
          }
        }
        return value;
      };
      try { return oldLogo.apply(this, args); } finally { g.fill = fill; }
    };
    T = function(s, x, y, z, c, a, gl, f) {
      if (s !== '') {
        g.save(); g.font = '900 '+z*u+'px '+(f||FONT); g.textAlign = a||'center'; g.textBaseline = 'middle';
        const m = g.measureText(String(s));
        observed.texts.push({ text: String(s), box: rect(g.getTransform(), x-m.actualBoundingBoxLeft, y-m.actualBoundingBoxAscent, m.actualBoundingBoxLeft+m.actualBoundingBoxRight, m.actualBoundingBoxAscent+m.actualBoundingBoxDescent) });
        g.restore();
      }
      return oldT.apply(this, arguments);
    };
    dHero = function(...args) {
      const fillText = g.fillText;
      g.fillText = function(s, x, y, ...rest) {
        if (String(s).length === 1 && y === 0) {
          const m = g.measureText(s);
          observed.heroLetters.push({ text:s, box:rect(g.getTransform(), x-m.actualBoundingBoxLeft, y-m.actualBoundingBoxAscent, m.actualBoundingBoxLeft+m.actualBoundingBoxRight, m.actualBoundingBoxAscent+m.actualBoundingBoxDescent) });
        }
        return fillText.call(this, s, x, y, ...rest);
      };
      try { return oldHero.apply(this, args); } finally { g.fillText = fillText; }
    };
    tbl = function(list, cx, y, mw, rh, n, z) {
      observed.tables.push({ n, entries: list.length, x: cx-mw/2, y, width: mw, rowHeight: rh, lastRowBottom: y+rh*n+rh/2-2, tickerTop: H-64*u });
      return oldTbl.apply(this, arguments);
    };
    const wrapper = original => function(...args) {
      try {
        const value = original.apply(this, args);
        if (logoSample) {
          const {x,y,w,h,mask} = logoSample, pixels = g.getImageData(x,y,w,h).data;
          const remaining = mask.filter(i => pixels[i]<=3 && Math.abs(pixels[i+1]-174)<=3 && Math.abs(pixels[i+2]-239)<=3).length;
          observed.logoPixels = { before:mask.length, remaining, fraction:mask.length ? remaining/mask.length : null };
        }
        const q = document.querySelector('#quick').getBoundingClientRect();
        if (getComputedStyle(document.querySelector('#quick')).display !== 'none') observed.quick = { x:q.x, y:q.y, w:q.width, h:q.height };
        observed.state = S; observed.isBoard = BOARD;
        cleanup(); resolve(observed); return value;
      } catch (e) { cleanup(); reject(e); throw e; }
    };
    draw = wrapper(oldDraw); board = wrapper(oldBoard);
    timer = setTimeout(() => { cleanup(); reject(new Error('No animation frame observed')); }, 5000);
  }));
}
const overlap = (a,b) => a && b && a.x < b.x+b.w && b.x < a.x+a.w && a.y < b.y+b.h && b.y < a.y+a.h;
async function capture(page, name, expectedState, title) {
  const before = await state(page);
  assert.equal(before.S, expectedState);
  // Only the theme is forced, and only for this capture and its geometry frame.
  await page.evaluate(() => { window.__captureTheme = th; th = 17; });
  try {
    const g = await geometry(page);
    assert.equal(g.state, expectedState);
    const titles = title ? g.texts.filter(t => typeof title === 'string' ? t.text === title : title.test(t.text)) : [];
    const problems = [];
    if (!g.logo) problems.push('Cloud9 mark not observed in frame');
    if (!g.logoPixels || !g.logoPixels.before) problems.push('no Cloud9-blue logo pixels measured');
    else if (g.logoPixels.fraction < .5) problems.push('logo canvas pixels mostly obscured: '+JSON.stringify(g.logoPixels));
    if (title && !titles.length) problems.push('expected title not observed: '+title);
    for (const t of titles) if (overlap(g.logo, t.box)) problems.push('logo intersects title: '+t.text);
    if (expectedState === 'attract' && !g.isBoard) {
      if (!g.heroLetters.length) problems.push('animated attract title not observed');
      if (g.heroLetters.some(t => overlap(g.logo, t.box))) problems.push('logo intersects attract title');
    }
    if (g.quick && overlap(g.logo, g.quick)) problems.push('logo intersects quick panel');
    if (g.logo && (g.logo.x < 0 || g.logo.y < 0 || g.logo.x+g.logo.w > g.viewport.W || g.logo.y+g.logo.h > g.viewport.H)) problems.push('logo bounds outside viewport');
    const after = await state(page);
    assert.equal(after.S, expectedState, 'state changed before screenshot');
    await page.screenshot({ path: path.join(dir, name+'.png'), animations: 'allow' });
    const screenshotState = await state(page);
    if (screenshotState.S !== expectedState) problems.push('state changed during screenshot: '+screenshotState.S);
    result.screenshots[name] = { before, screenshotState, logo: g.logo, logoPixels:g.logoPixels, titles, heroLetters:g.heroLetters, quick: g.quick, tables: g.tables, problems };
    if (problems.length) result.failures.push({ name: 'layout_'+name, error: problems.join('; ') });
    return g;
  } finally { await page.evaluate(() => { th = window.__captureTheme; delete window.__captureTheme; }); }
}
async function resizeCapture(page, name, expectedState, title) {
  await page.setViewportSize(portrait); await sleep(120);
  try { return await capture(page, name, expectedState, title); }
  finally { await page.setViewportSize(desktop); await sleep(100); }
}
async function makePage(browser, query = '', viewport = desktop) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, serviceWorkers: 'block' });
  await context.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:')) return route.continue();
    result.externalRequests.push({ url: u, method: route.request().method(), blocked: true }); return route.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', e => result.pageErrors.push(e.stack || String(e)));
  page.on('request', req => { if (req.url().startsWith('file:') && req.url().split('?')[0].split('#')[0] !== url) result.localRequests.push(req.url()); });
  page.on('websocket', socket => result.externalRequests.push({ url: socket.url(), websocket: true }));
  await page.goto(url+query, { waitUntil: 'load' });
  return { context, page };
}
async function withPage(browser, fn, query = '') {
  const { context, page } = await makePage(browser, query);
  try { return await fn(page); } finally { await context.close(); }
}
async function openCalibration(page) {
  await page.locator('#m3').click({ force:true });
  await page.getByRole('button', { name: 'CALIBRATE', exact: true }).click();
  await waitState(page, s => s.S === 'calib');
}

(async () => {
  await check('node_check_extracted_scripts', async () => {
    const tags = [...fs.readFileSync(file, 'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
    assert.ok(tags.length);
    const scripts = tags.map((tag, index) => {
      assert.ok(!/\bsrc\s*=/i.test(tag[1]), 'external script tag');
      const r = spawnSync(process.execPath, ['--check'], { input: tag[2], encoding: 'utf8' });
      return { index, status: r.status, error: r.error?.message || r.stderr || null };
    });
    assert.ok(scripts.every(s => s.status === 0), JSON.stringify(scripts)); return scripts;
  });
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] });
  result.browser = browser.version(); result.executablePath = executablePath;
  await check('attract_how_first_play', () => withPage(browser, async page => {
    await sleep(2600);
    await capture(page, 'attract-desktop', 'attract');
    await resizeCapture(page, 'attract-portrait', 'attract');
    await page.keyboard.press('h'); await waitState(page, s => s.S === 'how'); await sleep(100);
    const g = await capture(page, 'how-desktop', 'how', 'HOW TO PLAY');
    const required = ['PICK A CALL', 'TAP ON THE YELLOW LINE', 'FIRST TO 3 ROUNDS', 'P1: A S D + F', 'P2: J K L + H', 'TOUCH: ON-SCREEN BUTTONS', 'ANY KEY RETURNS'];
    for (const s of required) assert.equal(g.texts.filter(t => t.text === s).length, 1, s);
    await resizeCapture(page, 'how-portrait', 'how', 'HOW TO PLAY');
    await page.keyboard.press('h'); await waitState(page, s => s.S === 'attract');
    await page.keyboard.press('Enter'); const first = await waitState(page, s => s.S === 'name');
    assert.equal(first.off, 0); await capture(page, 'name-desktop', 'name', 'ENTER YOUR INITIALS');
    await resizeCapture(page, 'name-portrait', 'name', 'ENTER YOUR INITIALS');
    return { first, labels: required };
  }));
  await check('calibration_default_skip', () => withPage(browser, async page => {
    await sleep(2600); await openCalibration(page);
    await capture(page, 'calib-desktop', 'calib', 'CALIBRATION');
    await page.locator('#m1').click(); const s = await waitState(page, x => x.S === 'name');
    assert.equal(s.off, 0); assert.equal(await page.evaluate(() => localStorage.getItem('hc_off')), null); return s;
  }));
  await check('calibration_saved_skip', () => withPage(browser, async page => {
    await page.evaluate(() => localStorage.setItem('hc_off', '73')); await page.reload(); await sleep(2600);
    assert.equal((await state(page)).off, 73);
    await page.keyboard.press('Enter'); assert.equal((await waitState(page, x => x.S === 'name')).off, 73);
    await page.reload(); await sleep(2600); await openCalibration(page);
    await page.locator('#m1').click(); const s = await waitState(page, x => x.S === 'name');
    assert.equal(s.off, 73); assert.equal(await page.evaluate(() => localStorage.getItem('hc_off')), '73'); return s;
  }));
  await check('calibration_four_real_taps', () => withPage(browser, async page => {
    await sleep(2600); await openCalibration(page); await sleep(650);
    for (let i=0; i<4; i++) { await page.keyboard.press('f'); if (i<3) await sleep(500); }
    const s = await waitState(page, x => x.S === 'name');
    const stored = await page.evaluate(() => localStorage.getItem('hc_off'));
    const average = Math.max(-150, Math.min(150, s.calD.reduce((a,b) => a+b)/4));
    assert.equal(s.calD.length, 4); assert.ok(stored !== null); assert.ok(Math.abs(+stored-average)<1e-8); assert.equal(s.off, +stored);
    return { tapsMs: s.calD, off: s.off, stored };
  }));
  await check('leaderboard_storage_and_record', () => withPage(browser, async page => {
    const seeded = await page.evaluate(() => ({ before: localStorage.getItem('hc_lb'), list: lb(), after: localStorage.getItem('hc_lb') }));
    assert.equal(seeded.before, null); assert.equal(seeded.list.length, 8); assert.equal(new Set(seeded.list.map(e => e.n)).size, 8);
    assert.ok(seeded.list.every(e => /^[A-Z]{3}$/.test(e.n) && e.h>=2000 && e.h<=5600 && e.a>=78 && e.a<=99));
    assert.equal(new Set(seeded.list.map(e => e.w)).size, 8); assert.deepEqual(JSON.parse(seeded.after), seeded.list);
    const fixtures = ['[]', JSON.stringify([{ n:'YOU', w:13, h:6000, a:100 }, { n:'ABC', w:1, h:2200, a:80 }])];
    for (const raw of fixtures) {
      await page.evaluate(v => localStorage.setItem('hc_lb', v), raw); await page.reload();
      const kept = await page.evaluate(() => ({ list: lb(), raw: localStorage.getItem('hc_lb') }));
      assert.equal(kept.raw, raw); assert.deepEqual(kept.list, JSON.parse(raw));
    }
    const recorded = await page.evaluate(() => { record('YOU', true, 6200, 98); record('NEW', true, 2500, 82); return lb(); });
    assert.deepEqual(recorded.find(e => e.n === 'YOU'), { n:'YOU', w:14, h:6200, a:100 });
    assert.deepEqual(recorded.find(e => e.n === 'NEW'), { n:'NEW', w:1, h:2500, a:82 });
    assert.deepEqual(recorded.find(e => e.n === 'ABC'), { n:'ABC', w:1, h:2200, a:80 });
    return { seeded: seeded.list, preserved: fixtures, recorded };
  }));
  await check('board_and_career', () => withPage(browser, async page => {
    await sleep(300); const seed = await page.evaluate(() => ({ list: bl, career: getComputedStyle(careerEl).display }));
    assert.equal(seed.career, 'none'); assert.equal(seed.list.length, 8);
    const g = await capture(page, 'board-desktop', 'attract', 'TOP 10 COACHES');
    assert.equal(g.tables.length, 1); assert.equal(g.tables[0].n, 10);
    assert.ok(g.tables[0].lastRowBottom < g.tables[0].tickerTop, JSON.stringify(g.tables[0]));
    assert.ok(g.tables[0].lastRowBottom < g.viewport.H);
    const ranks = g.texts.filter(t => /^(?:[1-9]|10)$/.test(t.text) && t.box.y > g.tables[0].y && t.box.x < g.tables[0].x+g.tables[0].width*.10);
    assert.deepEqual(ranks.map(r => r.text), ['1','2','3','4','5','6','7','8','9','10']);
    await resizeCapture(page, 'board-portrait', 'attract', 'TOP 10 COACHES');
    const ten = Array.from({length:10}, (_,i) => ({n:'A'+String.fromCharCode(65+i)+'Z', w:10-i, h:5600-i*300, a:99-i}));
    await page.evaluate(v => localStorage.setItem('hc_lb', JSON.stringify(v)), ten); await sleep(650);
    const full = await capture(page, 'board-ten-entries-desktop', 'attract', 'TOP 10 COACHES');
    for (const e of ten) assert.ok(full.texts.some(t => t.text === e.n), e.n);
    return { seed, table: g.tables[0], ranks: ranks.map(r => r.text), tenNames: ten.map(e => e.n) };
  }, '?board=1'));
  await check('career_normal_and_booth', async () => {
    const displays = [];
    for (const q of ['', '?booth=1']) displays.push(await withPage(browser, async page => ({ query:q, display:await page.evaluate(() => getComputedStyle(careerEl).display), text:await page.locator('#career').innerText() }), q));
    for (const d of displays) { assert.notEqual(d.display, 'none'); assert.ok(d.text.includes('CAREER')); }
    return displays;
  });
  await check('koth_queue', () => withPage(browser, async page => {
    await sleep(2600); await page.locator('#m3').click({ force:true });
    await page.getByRole('button', {name:'KING OF THE HILL: OFF'}).click();
    await page.getByRole('button', {name:'CLOSE', exact:true}).click();
    assert.ok(await page.locator('#queue').isVisible());
    await page.keyboard.press('Enter'); assert.equal((await state(page)).S, 'attract');
    for (const name of ['ACE','BOB']) { await page.locator('#queueInitials').fill(name); await page.locator('#queueJoin').click(); }
    const queued = await page.evaluate(() => JSON.parse(localStorage.getItem('hc_hill')));
    assert.deepEqual(queued.queue.map(x => x.name), ['ACE','BOB']);
    await page.locator('#queueInitials').blur();
    await page.keyboard.press('Enter'); await waitState(page, s => s.S === 'name');
    assert.deepEqual(await page.evaluate(() => [hillPending.first.name, hillPending.challenger.name]), ['ACE','BOB']);
    await page.keyboard.press('j'); const s = await waitState(page, x => x.S === 'call');
    const consumed = await page.evaluate(() => JSON.parse(localStorage.getItem('hc_hill')));
    assert.equal(s.cpu, false); assert.deepEqual(s.names, ['ACE','BOB']); assert.equal(consumed.queue.length, 0);
    return { queued, consumed, match: s };
  }));
  await check('full_match_realtime_keyboard', () => withPage(browser, async page => {
    await page.keyboard.press('Enter'); await waitState(page, s => s.S === 'name');
    for (const key of ['s','d','s','s','s','Enter']) await page.keyboard.press(key);
    const first = await waitState(page, s => s.S === 'call');
    assert.equal(first.cpu, true); assert.deepEqual(first.names, ['BAA','CPU']);
    const started = Date.now(), seen = new Set(), calls = new Set(), resolves = new Set(), attempts = {}, captured = new Set();
    let end;
    while (Date.now()-started < 160000) {
      const s = await state(page); seen.add(s.S);
      if (s.S === 'call' && !calls.has(s.round)) { calls.add(s.round); await page.keyboard.press('a'); }
      if (s.round === 1 && ['call','reveal','ready','beat','resolve'].includes(s.S) && !captured.has(s.S) && s.elapsed > (s.S === 'beat' ? 350 : 450)) {
        const titles = { call:'CALL', reveal:'REVEAL', ready:'READY?', beat:'BEAT', resolve:/^ROUND 1 COMPLETE$/ };
        await capture(page, s.S+'-desktop', s.S, titles[s.S]); captured.add(s.S);
        if (s.S === 'call') await resizeCapture(page, 'call-portrait', 'call', 'CALL');
      }
      if (s.S === 'beat') {
        const due = await page.evaluate(() => notes[0].some(n => !n.r && Math.abs(AT()-off-T0-n.t) < 22));
        if (due) { await page.keyboard.press('f'); attempts[s.round]=(attempts[s.round]||0)+1; await sleep(35); }
      }
      if (s.S === 'resolve') resolves.add(s.round);
      if (s.S === 'end') { await sleep(350); await capture(page, 'end-desktop', 'end', 'GAME OVER'); await resizeCapture(page, 'end-portrait', 'end', 'GAME OVER'); end = await state(page); break; }
      await sleep(s.S === 'beat' ? 10 : 30);
    }
    assert.ok(end, 'match did not reach end in 160 seconds');
    assert.ok(calls.size >= 3 && resolves.size >= 3); assert.ok(end.hit[0] > 0, 'no successful keyboard beat input');
    assert.equal(Math.max(...end.wins), 3); assert.deepEqual([...captured].sort(), ['beat','call','ready','resolve','reveal']);
    const stored = await page.evaluate(() => ({ leaderboard: JSON.parse(localStorage.getItem('hc_lb')), career: JSON.parse(localStorage.getItem('hc_career')) }));
    assert.ok(stored.leaderboard.some(e => e.n === 'BAA')); assert.equal(stored.career.matches, 1);
    return { durationMs: Date.now()-started, calls:[...calls], resolves:[...resolves], seen:[...seen], attempts, end, stored };
  }));
  await browser.close();
  if (result.pageErrors.length || result.externalRequests.length || result.localRequests.length) result.failures.push({ name:'page_errors_or_requests', pageErrors:result.pageErrors, externalRequests:result.externalRequests, localRequests:result.localRequests });
  result.sha256After = hash();
  if (result.sha256 !== result.sha256After) result.failures.push({ name:'file_changed_during_run', before:result.sha256, after:result.sha256After });
  fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify(result, null, 2)+'\n');
  console.log('FINAL', JSON.stringify({ failures:result.failures.length, pageErrors:result.pageErrors.length, externalRequests:result.externalRequests.length, localRequests:result.localRequests.length, output:dir, sha256:result.sha256, sha256After:result.sha256After }));
  fs.rmSync(temp, { recursive:true, force:true });
  process.exitCode = result.failures.length ? 1 : 0;
})().catch(e => { console.error(e); fs.rmSync(temp, { recursive:true, force:true }); process.exitCode = 1; });