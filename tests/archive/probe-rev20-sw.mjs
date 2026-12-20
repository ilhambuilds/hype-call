// Probe rev20: service worker update delivery.
// Old SW was cache-first for index.html with a cache name pinned to the game
// version string (9.3.0, never bumped across rev14-rev19) — so rev19 never
// reached a phone that already had the game cached; closing the tab did not
// help because the SW registration is origin-level and persists.
// New SW: cache name bumped to rev20 (hardcoded in sw.js), index.html is
// network-first with cache fallback offline, skipWaiting + clients.claim kept,
// card.html stays uncached.
// Run from v93-work root: node tests/probe-rev20-sw.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs';

const root = process.cwd();
const newSw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const oldSw = fs.readFileSync('/tmp/sw-old-rev19.js', 'utf8');
const newHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// Simulated rev18 index.html: rev19 markers removed, old pool in their place.
const oldHtml = newHtml
  .replace('REMATCH_CYCLE=[28,26,27]', 'REMATCH_CYCLE=[26,27,28,28]')
  .replace('BPM=[100,120,140][df]||120', 'BPM=120')
  .replace('<meta name="version" content="9.3.0">', '<meta name="version" content="9.3.0"><!-- SIMULATED REV18 -->');
const manifest = fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8');
const cardHtml = fs.readFileSync(path.join(root, 'card.html'), 'utf8');

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log('PASS', name, extra); }
  else { fail++; console.log('FAIL', name, extra); }
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- static checks ----------
check('DIAG: old SW was cache-first for index.html', oldSw.includes("return (await cache.match(key)) || fetch(event.request);"));
check('DIAG: old SW cache name pinned to ?v= game version', oldSw.includes("searchParams.get('v')") && oldSw.includes("version + '-offline-game'"));
check('SW: cache version bumped to rev20', newSw.includes("CACHE_VERSION = 'rev20'") && newSw.includes("CACHE_VERSION + '-offline-game'"));
check('SW: cache name no longer pinned to ?v= param', !newSw.includes("searchParams.get('v')"));
check('SW: network-first branch for index.html', newSw.includes("if (key === assetURLs[0]) {") && newSw.includes("fetch(event.request, { cache: 'no-cache' })") && newSw.includes("cache.put(key, fresh.clone())"));
check('SW: skipWaiting + clients.claim kept', newSw.includes('skipWaiting()') && newSw.includes('clients.claim()'));
check('SW: card.html still not cached (not in assets list)', newSw.includes("const assets = ['index.html', 'manifest.webmanifest'];"));
check('SW: old cache purge on activate kept', newSw.includes("name.startsWith(cachePrefix) && name !== cacheName"));

// ---------- staging server (file-backed, so files can be swapped mid-test) ----------
const stage = '/tmp/rev20-stage';
fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
fs.writeFileSync(path.join(stage, 'sw.js'), oldSw);
fs.writeFileSync(path.join(stage, 'index.html'), oldHtml);
fs.writeFileSync(path.join(stage, 'manifest.webmanifest'), manifest);
fs.writeFileSync(path.join(stage, 'card.html'), cardHtml);

const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
let requests = 0;
const requestPaths = [];
const server = http.createServer((req, res) => {
  requests++;
  const url = new URL(req.url, 'http://localhost');
  requestPaths.push(url.pathname);
  if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const file = path.join(stage, url.pathname === '/' ? 'index.html' : url.pathname);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    res.end(data);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const base = `http://127.0.0.1:${PORT}`;
// Re-listening on the same port after a close keeps the origin identical,
// so the SW registration stays valid across the offline phase.
const reopenServer = () => new Promise((resolve, reject) => {
  server.listen(PORT, '127.0.0.1', err => (err ? reject(err) : resolve()));
});
const closeServer = () => new Promise(r => {
  if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
  server.close(r);
});

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 960, height: 720 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

const swState = () => page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration();
  const names = await caches.keys();
  const entries = [];
  for (const n of names) {
    const c = await caches.open(n);
    entries.push(...(await c.keys()).map(r => r.url));
  }
  return {
    hasController: !!navigator.serviceWorker.controller,
    activeState: reg && reg.active ? reg.active.state : 'none',
    cacheNames: names,
    cachedUrls: entries,
  };
});
const servedIndex = () => page.evaluate(async () => (await fetch('index.html')).text());
const hasRev19 = t => t.includes('REMATCH_CYCLE=[28,26,27]') && t.includes('BPM=[100,120,140]');
const hasOld = t => t.includes('SIMULATED REV18') && !t.includes('REMATCH_CYCLE=[28,26,27]');

try {
  // ---------- PHASE 1: old SW installs, stale version sticks ----------
  await page.goto(base + '/?splash=0', { waitUntil: 'load', timeout: 60000 });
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
  let st = await swState();
  console.log('P1 old SW state:', JSON.stringify(st));
  check('P1: old SW active and controlling', st.hasController && st.activeState === 'activated', JSON.stringify(st));
  check('P1: old cache name pinned to 9.3.0', st.cacheNames.some(n => n.includes('9.3.0-offline-game')), JSON.stringify(st.cacheNames));
  let served = await servedIndex();
  check('P1: stale (simulated rev18) version served after reload', hasOld(served), served.slice(0, 120));
  check('P1: page itself is the stale version', await page.evaluate(() => document.documentElement.outerHTML.includes('SIMULATED REV18')));

  // ---------- PHASE 2: deploy new SW + rev19 index.html, reload twice ----------
  fs.writeFileSync(path.join(stage, 'sw.js'), newSw);
  fs.writeFileSync(path.join(stage, 'index.html'), newHtml);
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });
  // Poll for the new SW to finish activating (install creates the rev20 cache;
  // the old-cache purge runs in activate, so wait for state 'activated').
  let tookOver = false;
  for (let i = 0; i < 30; i++) {
    st = await swState();
    if (st.cacheNames.some(n => n.includes('rev20-offline-game')) && st.activeState === 'activated') { tookOver = true; break; }
    await sleep(1000);
  }
  console.log('P2 after 1st reload post-deploy:', JSON.stringify(st));
  check('P2: new SW installed (rev20 cache exists)', tookOver, JSON.stringify(st.cacheNames));
  check('P2: old 9.3.0 cache purged on activate', !st.cacheNames.some(n => n.includes('9.3.0-offline-game')), JSON.stringify(st.cacheNames));
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });
  served = await servedIndex();
  check('P2: fresh rev19 served after SW update + reload', hasRev19(served), served.slice(0, 120));
  check('P2: page itself is the fresh rev19', await page.evaluate(() => document.documentElement.outerHTML.includes('REMATCH_CYCLE=[28,26,27]')));

  // ---------- PHASE 3: network-first proof — change index.html, no SW change ----------
  const probeMarker = '<!-- REV20-NETWORK-FIRST-PROBE -->';
  fs.writeFileSync(path.join(stage, 'index.html'), newHtml.replace('<meta name="version" content="9.3.0">', '<meta name="version" content="9.3.0">' + probeMarker));
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });
  served = await servedIndex();
  check('P3: index.html change lands on plain reload (no SW change needed)', served.includes(probeMarker), served.slice(0, 140));
  // restore the real rev19 file for the offline phase
  fs.writeFileSync(path.join(stage, 'index.html'), newHtml);
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });

  // ---------- PHASE 4: offline still works (server really down — the SW's
  // network-first fetch must fail and fall back to the cache; CDP offline
  // emulation does not block SW fetches, so killing the server is the
  // honest offline test) ----------
  await closeServer();
  let offlineOk = false, offlineErr = '';
  try {
    await page.reload({ waitUntil: 'load', timeout: 20000 });
    await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs') && S === 'attract', null, { timeout: 20000 });
    offlineOk = true;
  } catch (e) { offlineErr = e.message; }
  const servedOffline = offlineOk ? await page.evaluate(async () => (await fetch('index.html')).text()) : '';
  check('P4: game loads with the server down (cache fallback)', offlineOk, offlineErr);
  check('P4: offline-served copy is the cached rev19', offlineOk && hasRev19(servedOffline), offlineOk ? servedOffline.slice(0, 80) : offlineErr);
  check('P4: offline game reaches attract', offlineOk && (await page.evaluate(() => typeof hill !== 'undefined' && S === 'attract')));
  await reopenServer();
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof hill !== 'undefined' && !document.querySelector('#hcs'), null, { timeout: 20000 });

  // ---------- PHASE 5: card.html stays uncached ----------
  st = await swState();
  check('P5: card.html not in any SW cache', !st.cachedUrls.some(u => u.includes('card.html')), JSON.stringify(st.cachedUrls));
  const beforeCard = requests;
  const cardText = await page.evaluate(async () => (await fetch('card.html')).text());
  check('P5: card.html still fetchable (from network)', cardText.length > 50000 && requests > beforeCard, `len=${cardText.length} reqs ${beforeCard}->${requests}`);

  // ---------- PHASE 6: rev19 game markers intact in the served file ----------
  served = await servedIndex();
  check('P6: served index.html still has rev19 BPM + rolling + guards', hasRev19(served) && served.includes("!foxSpeaking)go('attract')") && served.includes("while(tw===prevTwist||(tw==='silent'&&prevSilent))") && served.includes('if(!cpu||champ==0)celebrate()'));
} finally {
  await browser.close();
  server.close();
}

console.log('browser errors:', JSON.stringify(errors));
check('0 browser errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log(`\n==== RESULT: ${pass} PASS, ${fail} FAIL ====`);
process.exit(fail ? 1 : 0);
