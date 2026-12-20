let chromium;try{({chromium}=await import('playwright'))}catch{({chromium}=await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs'))}
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.md':'text/markdown'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);r.end('nf');return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
// public-host simulation: use a non-local hostname via route? Chromium resolves example.test via host-resolver-rules
const b=await chromium.launch({args:['--host-resolver-rules=MAP public.test 127.0.0.1','--autoplay-policy=no-user-gesture-required','--no-proxy-server']});
const cases=[['standard','/index.html?splash=0'],['booth','/index.html?splash=0&booth=1'],['board','/index.html?splash=0&board=1'],['card','/card.html']];
let fail=0;
for(const [name,url] of cases){
 const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();const errs=[],failed=[];
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(e.message));
 p.on('requestfailed',r=>failed.push(r.url()+' '+(r.failure()?.errorText||'')));
 p.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url())});
 await p.goto(`http://public.test:${port}${url}`);await p.waitForTimeout(2500);
 await p.screenshot({path:path.join(root,'docs/screenshots',`console-clean-${name}.png`)});
 console.log(name,'consoleErrors',errs,'failed',failed);
 if(errs.length||failed.length)fail++;
 await c.close();
}
// local booth server probe preserved: 127.0.0.1 should attempt /api/info (404 here, caught) and button stays hidden
const c=await b.newContext();const p=await c.newPage();let probed=false;p.on('request',r=>{if(r.url().includes('/api/info'))probed=true});
await p.goto(`http://127.0.0.1:${port}/index.html?splash=0`);await p.waitForTimeout(1500);
console.log('localProbeAttempted',probed);if(!probed)fail++;
await b.close();srv.close();console.log(fail?'FAIL':'PASS 4/4 zero console errors public host, local probe preserved');process.exit(fail?1:0);
