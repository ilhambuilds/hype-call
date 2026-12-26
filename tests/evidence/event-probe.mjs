// Event default probe: booth kosong/spasi -> Cloud9xJetbrains Event,
// custom lama dihormati, standard tetap HYPE CALL.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..', '..'), FILE = 'index.html';
import os from 'node:os'; const SHOT = fs.mkdtempSync(path.join(os.tmpdir(), 'hype-call-evidence-'));
import { chromium } from 'playwright';
const server = http.createServer((req, res) => { fs.readFile(path.join(ROOT, decodeURIComponent(req.url.split('?')[0])), (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': 'text/html' }); res.end(d); }); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' [event] ' + name + (detail ? ' — ' + detail : '')); ok ? pass++ : fail++; };
const DEF = 'Cloud9xJetbrains Event';
async function open(q, preset) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, timezoneId: 'Asia/Jakarta', acceptDownloads: true });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  if (preset !== undefined) await p.addInitScript(v => { try { if (v === null) localStorage.removeItem('hc_event'); else localStorage.setItem('hc_event', v); } catch (e) {} }, preset);
  await p.goto(`http://127.0.0.1:${PORT}/${FILE}${q}`);
  await new Promise(r => setTimeout(r, 3600));
  return { p, ctx, errs };
}
// 1 booth kosong
{
  const { p, ctx, errs } = await open('?booth=1', null);
  const dlP = p.waitForEvent('download', { timeout: 8000 }).catch(() => null);
  const out = await p.evaluate(() => {
    opsOpen();
    const inputVal = document.querySelector('#opsEvent').value;
    const placeholder = document.querySelector('#opsEvent').placeholder;
    const csvHead = csvExportText().split('\r\n')[0];
    const snap = boardSnapshot().event;
    exportCSV();
    return { eff: effectiveEventName(), csv: csvEvent(), inputVal, placeholder, csvHead, snap, stored: localStorage.getItem('hc_event'), boothLim: boothLim(), roar: FOX_LINES.join(' ').toLowerCase().includes('hear that roar') };
  });
  const dl = await dlP;
  check('booth kosong effective default', out.eff === DEF && out.csv === DEF, out.eff);
  check('booth kosong input operator tampil default', out.inputVal === DEF && out.placeholder === DEF, out.inputVal);
  check('booth kosong csv header default', out.csvHead === `"event","${DEF}"`, out.csvHead);
  check('booth kosong board snapshot default', out.snap === DEF, out.snap);
  check('booth kosong filename slug default', !!dl && dl.suggestedFilename() === 'hypecall-booth-cloud9xjetbrains-event.csv', dl && dl.suggestedFilename());
  check('booth kosong storage tidak ditimpa', out.stored === null, String(out.stored));
  check('idle timer booth tetap finite', Number.isFinite(out.boothLim), String(out.boothLim));
  check('hear that roar tetap hilang', out.roar === false);
  await p.screenshot({ path: path.join(SHOT, 'operator-event-default.png') });
  // kosongkan input -> kembali default
  const refill = await p.evaluate(() => {
    const el = document.querySelector('#opsEvent');
    el.value = '   '; el.dispatchEvent(new Event('input', { bubbles: true }));
    const afterSpaces = el.value;
    el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true }));
    return { afterSpaces, afterEmpty: el.value, eff: effectiveEventName() };
  });
  check('input spasi/kosong kembali default', refill.afterSpaces === DEF && refill.afterEmpty === DEF && refill.eff === DEF, JSON.stringify(refill));
  check('booth kosong zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
// 2 booth spasi tersimpan
{
  const { p, ctx, errs } = await open('?booth=1', '   ');
  const out = await p.evaluate(() => { opsOpen(); return { eff: effectiveEventName(), input: document.querySelector('#opsEvent').value, stored: localStorage.getItem('hc_event') }; });
  check('booth spasi tersimpan effective+input default, storage utuh', out.eff === DEF && out.input === DEF && out.stored === '   ', JSON.stringify(out));
  check('booth spasi zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
// 3 custom lama dihormati
{
  const { p, ctx, errs } = await open('?booth=1', 'Cloud9 event');
  const out = await p.evaluate(() => { opsOpen(); return { eff: effectiveEventName(), input: document.querySelector('#opsEvent').value, csvHead: csvExportText().split('\r\n')[0], snap: boardSnapshot().event, stored: localStorage.getItem('hc_event') }; });
  check('custom Cloud9 event dihormati semua jalur', out.eff === 'Cloud9 event' && out.input === 'Cloud9 event' && out.csvHead === '"event","Cloud9 event"' && out.snap === 'Cloud9 event' && out.stored === 'Cloud9 event', JSON.stringify(out));
  await p.screenshot({ path: path.join(SHOT, 'operator-event-custom.png') });
  check('custom zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
// 4 standard kosong tetap HYPE CALL + tanpa timer
{
  const { p, ctx, errs } = await open('', null);
  const out = await p.evaluate(() => ({ eff: effectiveEventName(), csvHead: csvExportText().split('\r\n')[0], boothLim: boothLim() }));
  check('standard kosong tetap HYPE CALL', out.eff === 'HYPE CALL' && out.csvHead === '"event","HYPE CALL"', JSON.stringify(out));
  check('standard tetap tanpa idle timer', out.boothLim === Infinity, String(out.boothLim));
  check('standard zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
// 5 board kosong/spasi -> default
{
  const { p, ctx, errs } = await open('?board=1', '   ');
  const out = await p.evaluate(() => ({ boardEvent }));
  check('board spasi tampil default', out.boardEvent === DEF, out.boardEvent);
  await p.screenshot({ path: path.join(SHOT, 'board-event-default.png') });
  check('board zero page errors', errs.length === 0, errs.join(';'));
  await ctx.close();
}
// 6 QR payload memakai effective di 3 jalur
{
  const src = fs.readFileSync(path.join(ROOT, FILE), 'utf8');
  const n = (src.match(/&e='\+encodeURIComponent\(effectiveEventName\(\)\)/g) || []).length;
  check('qr payload e=effectiveEventName 3 jalur', n === 3, 'count=' + n);
}
console.log(`EVENT TOTAL: ${pass}/${pass + fail} PASS`);
await browser.close(); server.close(); process.exit(fail ? 1 : 0);
