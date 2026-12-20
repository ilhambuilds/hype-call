// Gate listen test (fix-plan §1): render all 10 match songs via
// OfflineAudioContext with the game's own master chain, measure peak + RMS.
// PASS: every song non-silent, no hard clipping (peak < 1.05), RMS spread
// within 3x between quietest and loudest song.
// Run from v93-work root: node tests/gate-listen-rev27.mjs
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
const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
const errors = [];
page.on('pageerror', e => errors.push('page: ' + e.message));
page.on('console', m => { if (m.type() == 'error') errors.push('console: ' + m.text()); });
await page.goto(base + '/?low=0', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => !document.getElementById('hcs') && typeof hill !== 'undefined', null, { timeout: 20000 });
await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => { localStorage.clear(); aud(); });

const songs = await page.evaluate(async () => {
  const origAC = AC, origMG = MG, origNB = NB;
  const sr = 44100, beats = 20, bt = 0.5;
  const dur = beats * bt + 1.5;
  const out = [];
  for (let i = 0; i < MFN.length; i++) {
    const oc = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);
    AC = oc;
    const c = oc.createDynamicsCompressor();
    c.threshold.value = -12; c.knee.value = 20; c.ratio.value = 8; c.attack.value = .003; c.release.value = .25;
    MG = oc.createGain(); MG.gain.value = .8;
    MG.connect(c); c.connect(oc.destination);
    NB = oc.createBuffer(1, sr * 4, sr);
    const d = NB.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    const NF = Math.floor(sr * .005);
    for (let k = 0; k < NF; k++) { const w = k / NF; d[k] *= w; d[d.length - 1 - k] *= w; }
    MFN[i](0, 0, beats, bt);
    const buf = await oc.startRendering();
    const ch = buf.getChannelData(0);
    let sum = 0, peak = 0, over = 0;
    for (let k = 0; k < ch.length; k++) { sum += ch[k] * ch[k]; const a = Math.abs(ch[k]); if (a > peak) peak = a; if (a >= 0.999) over++; }
    out.push({ name: SGL[i + 1], rms: Math.sqrt(sum / ch.length), peak, clippedSamples: over });
  }
  AC = origAC; MG = origMG; NB = origNB;
  return out;
});
let pass = 0, fail = 0;
const rmsVals = songs.map(s => s.rms);
const spread = Math.max(...rmsVals) / Math.min(...rmsVals);
for (const s of songs) {
  const ok = s.rms > 0.01 && s.peak < 1.05;
  console.log((ok ? 'PASS' : 'FAIL'), s.name, `rms=${s.rms.toFixed(4)} peak=${s.peak.toFixed(3)} clippedSamples=${s.clippedSamples}`);
  ok ? pass++ : fail++;
}
console.log(`RMS spread (loudest/quietest): ${spread.toFixed(2)}x`);
console.log(fail === 0 && spread < 3 ? 'GATE-LISTEN: PASS' : 'GATE-LISTEN: FAIL');
console.log('browser errors:', JSON.stringify(errors));
await browser.close();
server.close();
process.exit(fail === 0 && spread < 3 && errors.length === 0 ? 0 : 1);
