// rev193 anonymous playtest log: 3 simulated finished matches -> 3 CSV
// rows, no names, CSV escaping, stats math, 1000-row cap, booth reset
// (reload to attract) does not clear the log, operator panel shows stats.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
let chromium;try{({chromium}=await import('playwright'))}catch{({chromium}=await import('/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright/index.mjs'))}
const root=path.resolve(import.meta.dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);r.end('nf');return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
let fail=0;const check=(n,c,i)=>{console.log(n,c?'PASS':'FAIL',JSON.stringify(i??''));if(!c)fail++};
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://127.0.0.1:${port}/index.html?splash=0&booth=1`);await p.waitForTimeout(2200);
// 3 simulated matches through the real ptLog path
const sim=await p.evaluate(()=>{
  localStorage.removeItem('hc_playtest');
  const out=[];
  for(const [w,rounds,sd] of [[[2,0],2,false],[[1,2],3,true],[[2,1],3,false]]){
    wins=w;round=rounds;champ=w[0]>w[1]?0:1;sdSaid=sd;cpu=false;quick=true;
    matchStarted=now()-90000;matchActiveMs=90000;matchLastTick=performance.now();ptAttractTap=now()-95000;ptFirstCall=now()-92000;
    __hcPlaytest.log();out.push(__hcPlaytest.rows().length);
  }
  __hcPlaytest.mark('rematch');
  const rows=__hcPlaytest.rows(),csv=__hcPlaytest.csv(),st=__hcPlaytest.stats();
  return{out,rows,csvHead:csv.split('\r\n')[0],csvLines:csv.trim().split('\r\n').length,st,
    hasNameCol:/name|initial/i.test(csv.split('\r\n')[0])};
});
check('3 matches -> 3 rows',sim.out.join()==='1,2,3'&&sim.rows.length===3,sim.out);
check('csv header+3 rows, no name/initials column',sim.csvLines===4&&!sim.hasNameCol,sim.csvHead);
check('row fields sane',sim.rows[1].sudden_death===1&&sim.rows[1].winner_side===1&&sim.rows[0].duration_s>=89&&sim.rows[0].tap_to_call_s===3&&sim.rows[2].rematch===1,sim.rows[1]);
check('stats math',sim.st.count===3&&sim.st.rematchRate===33&&sim.st.maxDuration>=89,sim.st);
// CSV escaping with hostile values
const esc=await p.evaluate(()=>{const csv=__hcPlaytest.csv([{timestamp:'x,"y"\nz',mode:'2P'}]);return csv});
check('csv escaping quotes/commas/newlines',esc.includes('"x,""y""\nz"'),esc.split('\r\n')[1]);
// cap 1000
const cap=await p.evaluate(()=>{__hcPlaytest.save(Array.from({length:1005},(_,i)=>({timestamp:i})));const r=__hcPlaytest.rows();return{n:r.length,first:r[0].timestamp}});
check('cap keeps last 1000',cap.n===1000&&cap.first===5,cap);
// restore 3 rows, reload (booth reset) -> log survives, operator stats visible
await p.evaluate(()=>{__hcPlaytest.save([{timestamp:'t',duration_s:90,rematch:1,tap_to_call_s:3},{timestamp:'t',duration_s:60,rematch:0,tap_to_call_s:5},{timestamp:'t',duration_s:120,rematch:0,tap_to_call_s:4}])});
await p.reload();await p.waitForTimeout(2200);
const after=await p.evaluate(()=>{opsOpen();const el=document.querySelector('#opsPlaytestStats');return{rows:__hcPlaytest.rows().length,statsText:el?el.textContent:'',panel:!!document.querySelector('#opsPlaytestExport')}});
check('log survives reload/reset',after.rows===3,after);
check('operator panel playtest stats',after.panel&&/3 matches/.test(after.statsText)&&/rematch 33%/.test(after.statsText),after.statsText);
await p.evaluate(()=>document.querySelector('.ops-playtest').scrollIntoView());await p.waitForTimeout(400);await p.screenshot({path:path.join(root,'docs/screenshots','playtest-log-operator.png')});
check('zero page errors',errs.length===0,errs);
await b.close();srv.close();
console.log(fail?'FAIL':'PASS playtest log');
process.exit(fail?1:0);
