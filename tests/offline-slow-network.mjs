// Booth offline claim, both cases:
// 1) After one online visit, booth mode reopens with no internet.
// 2) Wi-Fi connected but stalled: the saved copy opens in a few seconds
//    (service worker races the network against a 2.5 s timeout) instead of
//    waiting for the stalled server.
// Boundary: the first visit needs internet. A visitor phone scanning the
// coach-card QR still needs internet for its own first load.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.md': 'text/markdown' };
let stallMs = 0;
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  let p = decodeURIComponent(u.pathname);
  if (p === '/') p = '/index.html';
  const file = path.join(root, p);
  const send = () => {
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); res.end('not found'); return;
    }
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(fs.readFileSync(file));
  };
  // Stall only the HTML documents, like a booth Wi-Fi that connects but
  // never delivers. Everything else answers normally.
  if (stallMs > 0 && p.endsWith('.html')) setTimeout(send, stallMs);
  else send();
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const pageErrors = [];
  const boothReady = () => page.waitForFunction(() => document.body.innerText.includes('QUICK DUEL'), null, { timeout: 15000 }).then(() => true).catch(() => false);
  page.on('pageerror', e => pageErrors.push(String(e)));

  // First visit online: install the service worker and cache the game.
  await page.goto(base + '/?booth=1', { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload({ waitUntil: 'load', timeout: 60000 });
  const sw = await page.evaluate(async () => ({
    controller: !!navigator.serviceWorker.controller,
    caches: await caches.keys(),
  }));
  check('service worker controls the booth page after one visit', sw.controller, JSON.stringify(sw.caches));
  check('cache is rev201-sw2', sw.caches.some(k => k.includes('rev201-sw2-offline-game')), sw.caches.join(','));
  check('booth attract shows QUICK DUEL online', await boothReady());

  // Case 1: no internet at all. Booth and coach card reopen from cache.
  await ctx.setOffline(true);
  let t = Date.now();
  await page.reload({ waitUntil: 'load', timeout: 30000 });
  const offlineMs = Date.now() - t;
  check('offline reload reopens booth attract', await boothReady(), `load ${offlineMs} ms`);
  t = Date.now();
  await page.goto(base + '/card.html?demo=1&tier=legend', { waitUntil: 'load', timeout: 30000 });
  check('offline coach card reopens', (await page.evaluate(() => document.body.innerText)).includes('LEGEND'), `${Date.now() - t} ms`);
  await ctx.setOffline(false);

  // Case 2: connected but stalled. Server holds HTML for 12 s; the saved
  // copy must win the race in a few seconds, not after 12 s.
  await page.goto(base + '/?booth=1', { waitUntil: 'load', timeout: 60000 });
  stallMs = 12000;
  t = Date.now();
  await page.reload({ waitUntil: 'load', timeout: 30000 });
  const stalledMs = Date.now() - t;
  stallMs = 0;
  check('stalled-network reload opens the saved copy in a few seconds',
    (await boothReady()) && stalledMs < 6000,
    `${stalledMs} ms against a 12000 ms server stall`);

  check('zero page errors across offline and stalled reloads', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
} finally {
  await browser.close();
  server.close();
}
console.log(failures ? `\noffline-slow-network: ${failures} FAILED` : '\noffline-slow-network: all checks passed');
process.exit(failures ? 1 : 0);
