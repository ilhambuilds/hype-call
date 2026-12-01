#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const browserPath = chromium.executablePath();
const shellPath = browserPath.replace(/chromium-(\d+)([\\/])chrome-linux\2chrome$/, 'chromium_headless_shell-$1$2chrome-linux$2headless_shell');
const temp = fs.mkdtempSync(path.join(__dirname, 'browser-v891-'));
for (const key of ['TMPDIR', 'XDG_CACHE_HOME', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_RUNTIME_DIR']) process.env[key] = temp;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  let browser;
  try {
    browser = await chromium.launch({ headless: true, executablePath: fs.existsSync(shellPath) ? shellPath : browserPath });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve('index.html')).href);
    assert.equal(await page.evaluate(() => S), 'attract');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => S), 'name');
    for (const key of ['s','d','s','s','s','Enter']) await page.keyboard.press(key);
    assert.equal(await page.evaluate(() => S), 'call');
    assert.equal(await page.evaluate(() => cpu), true);
    const started = Date.now(), seen = new Set(['attract','name']), calls = new Set(), resolves = new Set();
    let end;
    while (Date.now() - started < 160000) {
      const state = await page.evaluate(() => ({ S, round, wins: [...wins], hit: [...hit] }));
      seen.add(state.S);
      if (state.S === 'call' && !calls.has(state.round)) { calls.add(state.round); await page.keyboard.press('a'); }
      if (state.S === 'beat') {
        const due = await page.evaluate(() => notes[0].some(n => !n.r && Math.abs(AT()-off-T0-n.t) < 22));
        if (due) { await page.keyboard.press('f'); await sleep(35); }
      }
      if (state.S === 'resolve') resolves.add(state.round);
      if (state.S === 'end') { end = state; break; }
      await sleep(state.S === 'beat' ? 10 : 30);
    }
    assert.ok(end, 'match did not reach end');
    for (const state of ['attract','name','call','reveal','ready','beat','resolve','end']) assert(seen.has(state), state);
    assert.ok(calls.size >= 3 && resolves.size >= 3);
    assert.ok(end.hit[0] > 0, 'no successful player hits');
    assert.equal(Math.max(...end.wins), 3);
    assert.deepEqual(errors, []);
    console.log('PASS real-time CPU match', JSON.stringify({ states: [...seen], ...end, errors }));
  } finally {
    if (browser) await browser.close();
    fs.rmSync(temp, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });