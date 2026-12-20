// rev195: decorative/UI particles removed everywhere; lamp objects,
// stage beams, crowd bodies, flags and held lightsticks remain.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
let chromium; try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs')); }
const root = path.resolve(import.meta.dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'; const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
const browser = await chromium.launch({ args: ['--no-proxy-server', '--autoplay-policy=no-user-gesture-required'] });
let fail = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fail++; };

// Splash: no generated/static UI particle nodes, FOXY + title still there.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${port}/index.html?booth=1`);
  await page.waitForTimeout(500);
  const splash = await page.evaluate(() => ({
    particles: document.querySelectorAll('#hcs .hs-sp,#hcs .hs-dd,#hcs .hs-gdd').length,
    foxy: !!document.querySelector('#hcs .hs-fox'),
    title: document.querySelector('#hcs .hs-word')?.textContent || '',
  }));
  console.log('splash', JSON.stringify(splash));
  ok(splash.particles === 0, 'splash UI particles removed');
  ok(splash.foxy && splash.title.includes('HYPE'), 'splash FOXY/title remain');
  await page.screenshot({ path: path.join(root, 'docs/screenshots', 'particles-removed-rev195-splash.png') });
  ok(!errs.length, `splash no page errors ${JSON.stringify(errs)}`);
  await ctx.close();
}

for (const [w, h, name] of [[1280, 720, 'pc'], [390, 844, 'portrait']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${port}/index.html?splash=0&booth=1`);
  await page.waitForTimeout(2200);
  const info = await page.evaluate(() => {
    // Force every old particle source; all must stay at zero even in FULL.
    try { setPerf(true); } catch (e) {}
    emit(W / 2, H / 2, 150, ['#fff'], 300, 5000, true);
    celebrate(); goldRain(); dFall(performance.now());
    dust(g, 'DISCO', W, H, 10); axRing(W / 2, H / 2, .5, '#fff', 300);
    drawParticles(performance.now());
    return {
      meta: document.querySelector('meta[name=version]')?.content,
      removed: window.__hcParticlesRemoved === true,
      noPart: window.__hcNoPartPhone(),
      count: window.__hcParticleCount(),
      flames: flames.filter(p => p.life > 0).length,
      lampObject: String(window.__hcSceneryObjects['NEON NIGHT']).includes('lamp'),
      beams: typeof axBeam === 'function' && typeof dBeams === 'function',
      disco: window.__hcDiscoOn(),
      crowd: typeof crowd === 'function' && typeof dCrowd === 'function',
      lightsticks: YT_STICKS === true,
      state: S,
    };
  });
  console.log(name, JSON.stringify(info));
  ok(info.meta === '9.4.15-rev198', `${name}: meta rev198`);
  ok(info.removed && info.noPart && info.count === 0 && info.flames === 0, `${name}: particle/flame sources stay zero in FULL`);
  ok(info.lampObject && info.beams, `${name}: lamp objects and stage beams remain`);
  ok(info.crowd && info.lightsticks, `${name}: crowd and held lightsticks remain`);
  await page.screenshot({ path: path.join(root, 'docs/screenshots', `particles-removed-rev195-${name}.png`) });
  ok(!errs.length, `${name}: no page errors ${JSON.stringify(errs)}`);
  await ctx.close();
}
await browser.close(); srv.close();
console.log(fail ? `FAIL ${fail}` : 'PASS particles-removed rev195');
process.exit(fail ? 1 : 0);
