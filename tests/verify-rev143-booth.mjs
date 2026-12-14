import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const testsDir=path.dirname(fileURLToPath(import.meta.url));
const repoRoot=path.resolve(testsDir,'..');
const base=repoRoot;
const shots=path.join(testsDir,'shots');
fs.mkdirSync(shots,{recursive:true});
const gameUrl=(query='')=>pathToFileURL(path.join(repoRoot,'index.html')).href+query;
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
let fail=0;const check=(n,c,i)=>{console.log(n,c?'PASS':'FAIL',JSON.stringify(i));if(!c)fail++};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const wlMock=()=>{Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{window.__wlCount=(window.__wlCount||0)+1;const s=new EventTarget();s.released=false;s.release=async()=>{s.released=true;s.dispatchEvent(new Event('release'))};window.__wlSentinel=s;return s}}})};

// ---------- desktop booth ----------
{
 const ctx=await browser.newContext({viewport:{width:1280,height:720}});
 await ctx.addInitScript(wlMock);
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl('?booth=1'));await page.waitForTimeout(2200);
 const boot=await page.evaluate(()=>({state:S,booth:BOOTH,meta:document.querySelector('meta[name=version]').content,vi}));
 check('desktop booth boot rev143',boot.state==='attract'&&boot.booth&&boot.meta==='9.4.3-rev143',boot);
 // wake lock acquire + release re-acquire
 await page.evaluate(()=>document.body.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})));await sleep(400);
 const wl1=await page.evaluate(()=>window.__wlCount||0);
 await page.evaluate(async()=>{await window.__wlSentinel.release()});await sleep(400);
 const wl2=await page.evaluate(()=>window.__wlCount||0);
 check('wakeLock re-acquire setelah release',wl1>=1&&wl2>wl1,{wl1,wl2});
 // release saat hidden: tidak request, lalu visibilitychange visible -> request lagi
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true})});
 await page.evaluate(async()=>{await window.__wlSentinel.release()});await sleep(300);
 const wlHidden=await page.evaluate(()=>window.__wlCount||0);
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});await sleep(400);
 const wlVis=await page.evaluate(()=>window.__wlCount||0);
 check('wakeLock re-acquire saat visibilitychange visible',wlHidden===wl2&&wlVis>wlHidden,{wl2,wlHidden,wlVis});
 // settings terkunci
 await page.evaluate(()=>{joinTimeout=15;lastIn=performance.now()});
 await page.evaluate(()=>document.querySelector('#m3').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})));await sleep(500);
 const rows=await page.evaluate(()=>[...document.querySelectorAll('#pz button')].map(b=>({t:b.textContent,dis:b.disabled,op:b.style.opacity})));
 await page.screenshot({path:shots+'/rev143-desktop-settings-locked.png'});
 const lockedNames=['MODE:','BEAT STYLE:','SOUND:','CPU:','THEME:','KING OF THE HILL:'];
 const lockedOk=lockedNames.every(n=>{const r=rows.find(x=>x.t.startsWith(n));return r&&r.dis&&r.t.includes('OPERATOR ONLY')});
 check('settings booth 6 baris terkunci OPERATOR ONLY',lockedOk,rows);
 const before=await page.evaluate(()=>({booth:BOOTH,vi,url:location.search,hcBooth:localStorage.getItem('hc_booth'),hcVi:localStorage.getItem('hc_vi')}));
 for(const n of ['MODE:','SOUND:']){
   const box=await page.evaluate((n)=>{const b=[...document.querySelectorAll('#pz button')].find(x=>x.textContent.startsWith(n));const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}},n);
   await page.mouse.click(box.x,box.y);await sleep(250);
 }
 const afterTap=await page.evaluate(()=>({booth:BOOTH,vi,url:location.search,hcBooth:localStorage.getItem('hc_booth'),hcVi:localStorage.getItem('hc_vi'),pz:PZ}));
 check('tap MODE/SOUND terkunci tidak mengubah apa pun',afterTap.booth===true&&afterTap.vi===before.vi&&afterTap.url.includes('booth=1')&&afterTap.hcBooth!=='0', {before,afterTap});
 // settings idle -> tutup sendiri ke attract + banner STILL THERE
 await page.evaluate(()=>{joinTimeout=5;lastIn=performance.now()-4000});await sleep(600);
 const warn=await page.evaluate(()=>{const w=document.querySelector('#pzWarn');return{display:w.style.display,text:w.textContent,pz:PZ}});
 await page.screenshot({path:shots+'/rev143-desktop-settings-stillthere.png'});
 check('banner STILL THERE tampil di settings',warn.display==='block'&&warn.text.includes('STILL THERE'),warn);
 await sleep(2200);
 const afterIdle=await page.evaluate(()=>({state:S,pz:PZ,pzDisplay:document.querySelector('#pz').style.display,warn:document.querySelector('#pzWarn').style.display}));
 check('settings idle balik attract sendiri',afterIdle.state==='attract'&&afterIdle.pz===0&&afterIdle.pzDisplay==='none',afterIdle);
 // reload tetap booth + sound nyala
 await page.reload();await page.waitForTimeout(2200);
 const rel=await page.evaluate(()=>({state:S,booth:BOOTH,vi,url:location.search}));
 check('reload tetap booth sound nyala',rel.booth===true&&rel.vi===0&&rel.url.includes('booth=1'),rel);
 // pause tengah match idle -> quit attract, antrean/leaderboard utuh
 await page.evaluate(()=>{document.querySelector('#quickduel').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true}))});
 await sleep(800);
 const mid=await page.evaluate(()=>({state:S}));
 await page.evaluate(()=>{hill={enabled:true,champion:{id:'a',name:'SKY',streak:2},queue:[{id:'b',name:'ACE'},{id:'c',name:'FOX'}]};saveHill();joinTimeout=5;pzO(1);lastIn=performance.now()-4000});
 await sleep(600);
 const pauseWarn=await page.evaluate(()=>({pz:PZ,state:S,warn:document.querySelector('#pzWarn').textContent,warnDisplay:document.querySelector('#pzWarn').style.display,lb:JSON.stringify(lb())}));
 await page.screenshot({path:shots+'/rev143-desktop-pause-stillthere.png'});
 check('pause tengah match + banner',pauseWarn.pz===1&&pauseWarn.warnDisplay==='block', {mid,pauseWarn});
 await sleep(2400);
 const afterPause=await page.evaluate(()=>({state:S,pz:PZ,champion:hill.champion?.name,queue:hill.queue.map(p=>p.name),lb:JSON.stringify(lb())}));
 await page.screenshot({path:shots+'/rev143-desktop-after-pause-idle-attract.png'});
 check('pause idle quit attract antrean/champion/leaderboard utuh',afterPause.state==='attract'&&afterPause.pz===0&&afterPause.champion==='SKY'&&afterPause.queue.join(',')==='ACE,FOX'&&afterPause.lb===pauseWarn.lb,afterPause);
 // operator idle -> tutup sendiri
 await page.evaluate(()=>{joinTimeout=5;opsOpen();lastIn=performance.now()-4000});await sleep(600);
 const opsWarn=await page.evaluate(()=>({ops:document.querySelector('#ops').style.display,warn:document.querySelector('#pzWarn').style.display}));
 await page.screenshot({path:shots+'/rev143-desktop-operator-stillthere.png'});
 await sleep(2400);
 const afterOps=await page.evaluate(()=>({state:S,pz:PZ,ops:document.querySelector('#ops').style.display,queue:hill.queue.map(p=>p.name)}));
 check('operator idle tutup sendiri balik attract',opsWarn.ops==='block'&&afterOps.ops==='none'&&afterOps.state==='attract'&&afterOps.queue.join(',')==='ACE,FOX',{opsWarn,afterOps});
 check('desktop 0 JS error',errors.length===0,{errors});
 await ctx.close();
}
// ---------- standard tidak berubah ----------
{
 const ctx=await browser.newContext({viewport:{width:1280,height:720}});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl());await page.waitForTimeout(2200);
 await page.evaluate(()=>document.querySelector('#m3').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})));await sleep(500);
 const rows=await page.evaluate(()=>[...document.querySelectorAll('#pz button')].map(b=>({t:b.textContent,dis:b.disabled})));
 await page.screenshot({path:shots+'/rev143-desktop-settings-standard.png'});
 const stdOk=['MODE:','SOUND:','CPU:','THEME:'].every(n=>{const r=rows.find(x=>x.t.startsWith(n));return r&&!r.dis&&!r.t.includes('OPERATOR ONLY')});
 const viBefore=await page.evaluate(()=>vi);
 const box=await page.evaluate(()=>{const b=[...document.querySelectorAll('#pz button')].find(x=>x.textContent.startsWith('SOUND:'));const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}});
 await page.mouse.click(box.x,box.y);await sleep(300);
 const viAfter=await page.evaluate(()=>vi);
 check('standard settings tidak terkunci, SOUND bisa diubah',stdOk&&viAfter!==viBefore,{rows,viBefore,viAfter});
 check('standard 0 JS error',errors.length===0,{errors});
 await ctx.close();
}
// ---------- phone booth: settings + match penuh sampai QR ----------
{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await ctx.addInitScript(wlMock);
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl('?booth=1'));await page.waitForTimeout(2200);
 await page.evaluate(()=>{joinTimeout=15;lastIn=performance.now()});
 await page.evaluate(()=>document.querySelector('#m3').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'touch',bubbles:true})));await sleep(500);
 const rows=await page.evaluate(()=>[...document.querySelectorAll('#pz button')].map(b=>({t:b.textContent,dis:b.disabled})));
 await page.screenshot({path:shots+'/rev143-phone-settings-locked.png'});
 check('phone settings booth terkunci',rows.some(r=>r.t.startsWith('MODE:')&&r.dis&&r.t.includes('OPERATOR ONLY')),rows);
 await page.evaluate(()=>pzX());await sleep(300);
 await page.evaluate(()=>{document.querySelector('#quickduel').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'touch',bubbles:true}))});
 await sleep(500);
 await page.evaluate(()=>{wins=[2,0];tot=[20,20];hit=[18,10];bh=[900,300];bc=[8,3];matchPerfect=[10,4];endMatch()});
 await sleep(900);
 await page.fill('#claimInitials','SKY');await page.click('#claimOk');await sleep(1000);
 const end=await page.evaluate(()=>({state:S,claimPending,claimName}));
 await page.screenshot({path:shots+'/rev143-phone-end-qr.png'});
 check('phone match penuh sampai end QR',end.state==='end'&&!end.claimPending&&end.claimName==='SKY',end);
 check('phone 0 JS error',errors.length===0,{errors});
 await ctx.close();
}
await browser.close();
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
