// Probe §2.7: sw.js caches card.html (ignoreSearch) + end-screen honest note.
// Run from v93-work root: node tests/probe-2-7.mjs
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
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { if (cond) { pass++; console.log('PASS', name, extra); } else { fail++; console.log('FAIL', name, extra); } };

check('SW: cache version rev28', sw.includes("CACHE_VERSION = 'rev28'"));
check('SW: card.html in assets list', sw.includes("const assets = ['index.html', 'card.html', 'manifest.webmanifest'];"));
check('SW: ignoreSearch used for card/manifest', sw.includes("cache.match(key, { ignoreSearch: true })"));
check('SW: honest-limit comment present', sw.includes('HONEST LIMIT'));
check('END: honest note text in both layouts', (html.match(/NEEDS INTERNET ON YOUR PHONE/g) || []).length === 2);

const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname == '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(root, url.pathname == '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end('not found'); } res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 360, height: 640 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const swState = () => page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration();
  const names = await caches.keys();
  const entries = [];
  for (const n of names) { const c = await caches.open(n); entries.push(...(await c.keys()).map(r => r.url)); }
  return { hasController: !!navigator.serviceWorker.controller, activeState: reg && reg.active ? reg.active.state : 'none', cacheNames: names, cachedUrls: entries };
});

await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });
await page.evaluate(async () => {
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('controller timeout')), 15000);
    navigator.serviceWorker.addEventListener('controllerchange', () => { clearTimeout(t); resolve(); }, { once: true });
  });
});
await page.reload({ waitUntil: 'load' });
await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });
await sleep(500);
const st = await swState();
console.log('SW state:', JSON.stringify(st));
check('SW: active and controlling', st.hasController && st.activeState === 'activated', JSON.stringify(st));
check('SW: rev28 cache present', st.cacheNames.some(n => n.includes('rev28-offline-game')), JSON.stringify(st.cacheNames));
check('SW: card.html cached', st.cachedUrls.some(u => u.endsWith('/card.html')), JSON.stringify(st.cachedUrls));
// Online fetch with query params
const online = await page.evaluate(async () => { const r = await fetch('card.html?n=ABC&w=3&h=100&a=90'); return { status: r.status, len: (await r.text()).length }; });
check('SW: card.html?n=... fetchable online', online.status === 200 && online.len > 50000, JSON.stringify(online));
// Offline: same query + a DIFFERENT query must both hit the cache (ignoreSearch)
await context.setOffline(true);
const off1 = await page.evaluate(async () => { try { const r = await fetch('card.html?n=ABC&w=3&h=100&a=90'); return { status: r.status, len: (await r.text()).length }; } catch (e) { return { status: 'ERR', len: 0, err: String(e) }; } });
check('SW: card.html?n=... served OFFLINE from cache', off1.status === 200 && off1.len > 50000, JSON.stringify(off1));
const off2 = await page.evaluate(async () => { try { const r = await fetch('card.html?n=ZZZ&w=0&h=0&a=0'); return { status: r.status, len: (await r.text()).length }; } catch (e) { return { status: 'ERR', len: 0 }; } });
check('SW: card.html with DIFFERENT query served OFFLINE (ignoreSearch)', off2.status === 200 && off2.len > 50000, JSON.stringify(off2));
await context.setOffline(false);
// End screen with QR + honest note (portrait 360x640 = tall layout)
await page.evaluate(() => { localStorage.clear(); aud(); });
await sleep(300);
await page.evaluate(() => {
  nm[0] = { j: 1, l: [0, 0, 0], i: 0, d: 1 }; nm[1] = { j: 0, l: [0, 0, 0], i: 0, d: 0 };
  // Human P0 wins 3-0 so the QR branch (nm[champ].j) shows for the joined player.
  cpu = true; wins = [3, 0]; champ = 0; hit = [10, 0]; tot = [10, 0]; bh = [500, 0]; bc = [3, 0];
  endMatch();
});
await sleep(800);
await page.screenshot({ path: '/tmp/shot-end-27.png' });
const endS = await page.evaluate(() => S);
check('END: end screen shown', endS === 'end', 'S=' + endS);
console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0);
console.log(`==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
await browser.close();
server.close();
process.exit(fail === 0 ? 0 : 1);
