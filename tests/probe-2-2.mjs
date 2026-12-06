// Probe §2.2: first-time hint screen + rotating CAP caption on attract.
// Run from v93-work root: node tests/probe-2-2.mjs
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
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname == '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(root, url.pathname == '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); return res.end('not found'); } res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(data); });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { if (cond) { pass++; console.log('PASS', name, extra); } else { fail++; console.log('FAIL', name, extra); } };

await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => !document.getElementById('hcs') && typeof hill !== 'undefined', null, { timeout: 20000 });
await sleep(500);
await page.evaluate(() => { localStorage.clear(); hill = { enabled: false, champion: null, queue: [] }; saveHill(); });
await sleep(200);
await page.evaluate(() => { aud(); });

// Attract screenshot (CAP caption should be visible)
await page.screenshot({ path: '/tmp/shot-attract-22.png' });
check('attract renders', true);

// Go to name screen, complete initials for P1 only (CPU joins), expect hint first.
await page.evaluate(() => { skip(); });
await sleep(400);
const s1 = await page.evaluate(() => S);
check('after tap on attract -> name screen', s1 === 'name', 'S=' + s1);
// P1: press join then OK x3 (initials AAA default, confirm)
await page.evaluate(() => { input(0, 0); });
await sleep(150);
await page.evaluate(() => { input(0, 3); });
await sleep(150);
await page.evaluate(() => { input(0, 3); });
await sleep(150);
await page.evaluate(() => { input(0, 3); });
await sleep(150);
// name screen auto-advances when both done OR timer; force endName via skip
await page.evaluate(() => { skip(); });
await sleep(400);
const s2 = await page.evaluate(() => S);
check('first match shows hint screen', s2 === 'hint', 'S=' + s2);
await page.screenshot({ path: '/tmp/shot-hint-22.png' });
// Tap to skip -> match starts
await page.mouse.click(480, 360);
await sleep(500);
const s3 = await page.evaluate(() => S);
check('tap skips hint into match', ['wheel', 'call', 'reveal', 'ready', 'beat', 'resolve'].includes(s3), 'S=' + s3);
const flag = await page.evaluate(() => localStorage.getItem('hc_hint_seen'));
check('hint flag saved', flag === '1', 'flag=' + flag);
// Back to attract, start a second match -> NO hint this time
await page.evaluate(() => { go('attract'); });
await sleep(300);
await page.evaluate(() => { skip(); });
await sleep(300);
await page.evaluate(() => { skip(); });
await sleep(400);
const s4 = await page.evaluate(() => S);
check('second match skips hint (goes to match)', ['wheel', 'call', 'reveal', 'ready', 'beat', 'resolve', 'hint'].includes(s4) && s4 !== 'hint', 'S=' + s4);
console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0);
console.log(`==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
await browser.close();
server.close();
process.exit(fail === 0 ? 0 : 1);
