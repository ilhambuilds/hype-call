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
async function waitState(page,s,ms=15000){for(let t=0;t<ms;t+=200){if(await page.evaluate(()=>S)===s)return true;await sleep(200)}return false}
// cross: per pemain urutan [kiri,atas,bawah,kanan]; atas di atas tengah, bawah di bawah tengah (cx sama),
// kiri/kanan di samping tengah (cy sama, kiri cx < tengah < kanan cx)
function isCross(q){if(q.length!==4)return false;const[L,U,D,R]=q;const cx=v=>v.x+v.w/2,cy=v=>v.y+v.h/2;
 return Math.abs(cx(U)-cx(D))<=3 && U.y+D.h<=D.y+3 && Math.abs(cy(L)-cy(R))<=3
  && cx(L)<cx(U)-10 && cx(R)>cx(U)+10 && cy(U)<cy(L)-5 && cy(D)>cy(L)+5;}
async function pads(page){return page.evaluate(()=>{
 const vis=el=>{const r=el.getBoundingClientRect();return{id:el.id,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),txt:(el.innerText||'').replace(/\n/g,' ')}};
 const btns=[0,1].map(p=>[0,1,2,3].map(i=>vis(document.getElementById('b'+p+i))));
 const prev=[...document.querySelectorAll('.beatprev')].map(bp=>[...bp.querySelectorAll('span')].map(vis));
 return{meta:document.querySelector('meta[name=version]').content,state:S,btns,prev};})}
async function run(name,viewport,arrow){
 const ctx=await browser.newContext({viewport,hasTouch:viewport.width<600,isMobile:viewport.width<600});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl('?booth=1'+(arrow?'&arrow=1':'')));await page.waitForTimeout(1800);
 await page.evaluate(()=>{document.querySelector('#quickduel').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'touch',bubbles:true}))});
 check(name+' masuk call',await waitState(page,'call'),{});
 await page.evaluate(()=>{df=2});await page.waitForTimeout(700);
 const call=await pads(page);console.log(name,'call prev',JSON.stringify(call.prev));
 await page.screenshot({path:`${shots}/rev142-dpad-${name}-call.png`});
 check(name+' call 0 error',errors.length===0,{errors});
 if(arrow&&viewport.width<600){
   check(name+' preview CALL cross P1+P2',call.prev.length===2&&call.prev.every(isCross),call.prev);
   const inactive=await page.evaluate(()=>{const b=[...fl];input(0,3);input(1,0);return{before:b,after:[...fl]}});
   check(name+' input beat belum aktif saat CALL',inactive.after[0]===inactive.before[0]&&inactive.after[1]===inactive.before[1],inactive);
 }
 await page.evaluate(()=>{input(0,0);input(1,2)});
 check(name+' masuk beat',await waitState(page,'beat',15000),{});
 await page.waitForTimeout(1400);
 const beat=await pads(page);console.log(name,'beat btns',JSON.stringify(beat.btns));
 await page.screenshot({path:`${shots}/rev142-dpad-${name}-beat.png`});
 check(name+' beat 0 error',beat.state==='beat'&&errors.length===0,{state:beat.state,errors});
 if(arrow&&viewport.width<600){
   check(name+' pad BEAT cross P1+P2',beat.btns.every(isCross),beat.btns);
   check(name+' pad BEAT ukuran sentuh >=44px',beat.btns.flat().every(v=>v.w>=44&&v.h>=40),beat.btns.flat().map(v=>[v.w,v.h]));
   // preview reveal/ready = posisi BEAT: bandingkan geometri preview CALL (susunan) vs BEAT (urutan relatif)
   check(name+' susunan preview CALL = BEAT',call.prev.every(isCross)&&beat.btns.every(isCross),{});
 }
 if(arrow&&viewport.width>=600){
   const row=beat.btns[0];check(name+' desktop pad tetap sebaris',row.every(v=>Math.abs(v.y-row[0].y)<=3)&&row[3].x>row[0].x,row);
 }
 const touch=await page.evaluate(()=>{const ids=arrowDance?['b01','b12']:['b03','b13'];const before=[...fl];
  ids.forEach((id,i)=>{const b=document.getElementById(id);const r=b.getBoundingClientRect();
   b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:10+i,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2,bubbles:true}))});
  return{ids,before,after:[...fl]}});
 check(name+' multi-touch beat aktif',touch.after[0]>touch.before[0]&&touch.after[1]>touch.before[1],touch);
 await ctx.close();
}
await run('phone-arrow',{width:390,height:844},true);
await run('desktop-arrow',{width:1280,height:720},true);
await browser.close();
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
