// Probe csvfix2: event konsisten per export + PL1 masuk leaderboard, CPU tidak.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..', '..'), FILE = 'index.html';
import { chromium } from 'playwright';
const server = http.createServer((req, res) => { fs.readFile(path.join(ROOT, decodeURIComponent(req.url.split('?')[0])), (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': 'text/html' }); res.end(d); }); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' [csvfix2] ' + name + (detail ? ' — ' + detail : '')); ok ? pass++ : fail++; };
async function run(q, expectEv) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, timezoneId: 'Asia/Jakarta' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/${FILE}${q}`);
  await new Promise(r => setTimeout(r, 3600));
  const out = await p.evaluate(() => {
    localStorage.removeItem('hc_event'); eventName = '';
    // data lama campur persis csv ilham: 2 HYPE CALL + 4 BOOTH, lb cuma AAA
    const mk = (ev, w, ts) => ({ timestamp: ts, timezone: 'Asia/Jakarta', event: ev, winner: w, p1: w, p2: 'CPU', rounds: '3-0', scoreP1: 3, scoreP2: 0, winTarget: 3, quick: 0, status: 'completed', duration: 69, mode: 'CPU' });
    localStorage.setItem('hc_matches', JSON.stringify([mk('HYPE CALL', 'AAA', '2026-12-25T20:31:01+07:00'), mk('HYPE CALL', 'PL1', '2026-12-25T20:33:08+07:00'), mk('BOOTH', 'PL1', '2026-12-25T20:35:18+07:00')]));
    localStorage.setItem('hc_lb', JSON.stringify([{ n: 'AAA', w: 1, h: 1000, a: 97, combo: 20, perfect: 47, date: '2026-12-25T20:31:01+07:00' }]));
    // PL1 menang 5x tanpa inisial lewat record + kalah manusia 0 win + CPU ditolak
    for (let i = 0; i < 5; i++) record('PL1', true, 900, 90, 12, 30);
    record('ZZZ', false, 100, 50, 2, 1);
    record('CPU', true, 9999, 99, 99, 99);
    const csv = csvExportText();
    return { csv, lb: lb().map(e => e.n + ':' + e.w) };
  });
  const evs = out.csv.split('\r\n').filter(l => /^"(Cloud9xJetbrains Event|HYPE CALL)","(AAA|PL1|ZZZ|2026)/.test(l)).map(l => l.split('","')[0].slice(1));
  const headerEv = out.csv.split('\r\n')[0];
  check(`export ${q || 'non-booth'} header event=${expectEv}`, headerEv === `"event","${expectEv}"`, headerEv);
  check(`export ${q || 'non-booth'} semua row event=${expectEv} tidak campur`, evs.length >= 3 && evs.every(e => e === expectEv), evs.join(','));
  check(`export ${q || 'non-booth'} PL1 5 win masuk leaderboard`, out.lb.includes('PL1:5') && out.csv.includes(`"${expectEv}","PL1","5"`), out.lb.join(','));
  check(`export ${q || 'non-booth'} AAA tetap, kalah ZZZ 0 win, CPU tidak masuk`, out.lb.includes('AAA:1') && out.lb.includes('ZZZ:0') && !out.lb.some(x => x.startsWith('CPU')), out.lb.join(','));
  check(`export ${q || 'non-booth'} zero page errors`, errs.length === 0, errs.join(';'));
  fs.writeFileSync(path.join((await import('node:os')).tmpdir(), `csv-sample-${expectEv === 'HYPE CALL' ? 'nonbooth' : 'booth'}.txt`), out.csv);
  await ctx.close();
}
await run('?booth=1', 'Cloud9xJetbrains Event');
await run('', 'HYPE CALL');
console.log(`CSVFIX2 TOTAL: ${pass}/${pass + fail} PASS`);
await browser.close(); server.close(); process.exit(fail ? 1 : 0);
