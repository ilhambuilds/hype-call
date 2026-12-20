// rev196: FOXY must never sound double at hype burst. The burst line
// used to play on a separate Audio element, overlapping whatever main
// FOXY line was speaking. Now there is ONE voice channel: burst
// interrupts the current line on foxAudio, a burst already speaking is
// skipped (no restart/duplicate), and queued burst lines are dropped.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
let chromium; try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs')); }
const root = path.resolve(import.meta.dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'; const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
const browser = await chromium.launch({ args: ['--no-proxy-server', '--autoplay-policy=no-user-gesture-required'] });
let fail = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fail++; };

// static guard: no second FOXY Audio channel can come back unnoticed
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
ok(!src.includes('crowdFoxAudio.add'), 'index.html: burst never adds a separate FOXY Audio');

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.stack||e.message));
await page.goto(`http://127.0.0.1:${port}/index.html?splash=0&booth=1`);
await page.waitForTimeout(1500);

// 1) main line speaking, beat starts, crowd burst fires -> burst takes
//    over the SAME channel, old line gone, no separate audio
let st = await page.evaluate(() => {
  aud(); interacted = 1; demo = false; S = 'end'; foxStop(); foxSay(7);
  const before = { speaking: foxSpeaking, line: foxLine };
  S = 'beat'; crowdBurst(0);
  const out = { before, speaking: foxSpeaking, line: foxLine, crowd: crowdFoxAudio.size, token: foxToken }; S = 'attract'; return out;
});
console.log('burst over main line', JSON.stringify(st));
ok(st.before.speaking && st.before.line === 7, 'setup: main FOXY line 7 speaking');
ok(st.speaking && [10, 23, 24].includes(st.line), 'burst line speaking on main channel during beat');
ok(st.crowd === 0, 'no separate burst Audio playing alongside');

// 2) second burst (other side) while burst line speaks -> skipped,
//    same line + same token, not restarted or doubled
st = await page.evaluate(() => {
  const line = foxLine, token = foxToken;
  crowdBurst(1); crowdFoxSay();
  return { line, token, line2: foxLine, token2: foxToken, speaking: foxSpeaking, crowd: crowdFoxAudio.size };
});
console.log('double burst', JSON.stringify(st));
ok(st.speaking && st.line2 === st.line && st.token2 === st.token, 'repeat burst skipped, burst line not restarted');
ok(st.crowd === 0, 'repeat burst adds no second voice');

// 3) queued burst duplicates are dropped, other queued lines survive
st = await page.evaluate(() => {
  foxStop(); S = 'end'; foxSay(7);
  foxQueued.push({ moment: 'burst', lines: [10, 23, 24] }, 10, 23, 13);
  crowdFoxSay();
  return { speaking: foxSpeaking, line: foxLine, queued: foxQueued.map(q => typeof q === 'number' ? q : q.moment), crowd: crowdFoxAudio.size };
});
console.log('queued burst purge', JSON.stringify(st));
ok(st.speaking && [10, 23, 24].includes(st.line), 'burst interrupts queued-up main line');
ok(JSON.stringify(st.queued) === JSON.stringify([13]), 'queued burst duplicates dropped, normal line kept');
ok(st.crowd === 0, 'still one voice channel only');

// 4) burst from silence during beat still speaks (feature not muted)
st = await page.evaluate(() => {
  foxStop(); S = 'beat'; crowdBurst(0);
  const out = { speaking: foxSpeaking, line: foxLine, crowd: crowdFoxAudio.size }; S = 'attract'; foxStop(); return out;
});
console.log('burst from silence', JSON.stringify(st));
ok(st.speaking && [10, 23, 24].includes(st.line) && st.crowd === 0, 'burst from silence speaks once on main channel');

ok(!errs.length, `no page errors ${JSON.stringify(errs)}`);
await ctx.close(); await browser.close(); srv.close();
console.log(fail ? `FAIL ${fail}` : 'PASS fox-burst-single-voice rev196');
process.exit(fail ? 1 : 0);
