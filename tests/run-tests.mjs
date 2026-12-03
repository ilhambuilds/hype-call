// v8.9.9 docs batch — runs tests/run-tests.html over local HTTP and reports.
// Serves v8910-work on 127.0.0.1:8941, launches headless Chromium (no proxy:
// localhost needs no egress), waits for window.__testResults, prints every
// case and exits 0 only when all pass. Live files are never touched.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/hatch/.npm/_npx/360550e4913b8759/node_modules/playwright-core/index.mjs';

const ROOT = '/home/hatch/workspace/cloud9-jetbrains/v8910-work';
const PORT = 8941;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.gif': 'image/gif', '.md': 'text/markdown', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/favicon.ico') { res.writeHead(204); res.end(); return; } // game ships no favicon
  let fp = path.normalize(path.join(ROOT, url));
  if (!fp.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  if (fp.endsWith('/')) fp += 'index.html';
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found: ' + url); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
    res.end(data);
  });
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
console.log('serving', ROOT, 'on http://127.0.0.1:' + PORT);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  headless: true,
  viewport: { width: 960, height: 540 },
  ignoreDefaultArgs: ['--enable-automation'],
  args: ['--autoplay-policy=no-user-gesture-required', '--no-sandbox', '--disable-dev-shm-usage', '--ignore-certificate-errors'],
  env: { ...process.env, DISPLAY: ':99' },
});
const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
const page = await ctx.newPage();
let errors = 0;
page.on('pageerror', (e) => { errors++; console.log('PAGEERROR:', e.message); });
page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE-ERROR:', m.text()); else if (m.text().startsWith('[driveToBeat]')) console.log(m.text()); });
await page.goto(`http://127.0.0.1:${PORT}/tests/run-tests.html`, { waitUntil: 'load', timeout: 60000 });

let res = null;
for (let i = 0; i < 120; i++) {
  res = await page.evaluate(() => window.__testResults || null).catch(() => null);
  if (res && res.done) break;
  await sleep(2000);
}
if (!res || !res.done) {
  console.log('TEST RUN TIMED OUT — no __testResults after 240s');
  await page.screenshot({ path: '/home/hatch/workspace/cloud9-jetbrains/v8910-work/v8910-tests-timeout.png' });
  await browser.close(); server.close();
  process.exit(2);
}
for (const t of res.tests) {
  console.log(`${t.pass ? 'PASS' : 'FAIL'} [${t.group}] ${t.name} — expected: ${t.expected} | actual: ${t.actual}`);
}
console.log(`\nTOTAL: ${res.passed}/${res.total} PASS, ${res.failed} FAIL, page errors: ${errors}`);
await page.screenshot({ path: '/home/hatch/workspace/cloud9-jetbrains/v8910-work/v8910-tests-final.png' });
await browser.close(); server.close();
process.exit(res.failed === 0 && errors === 0 ? 0 : 1);
