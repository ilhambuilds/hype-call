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
const tag=process.argv[2]||'sesudah';
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
let fail=0;const check=(n,c,i)=>{console.log(n,c?'PASS':'FAIL',JSON.stringify(i));if(!c)fail++};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function waitState(page,s,ms=15000){for(let t=0;t<ms;t+=200){if(await page.evaluate(()=>S)===s)return true;await sleep(200)}return false}
async function info(page){return page.evaluate(()=>{
 const vis=el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);return{id:el.id||el.className,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),txt:(el.innerText||'').replace(/\n/g,' '),opacity:cs.opacity,pointer:cs.pointerEvents,display:cs.display}};
 const btns=[...document.querySelectorAll('.pad button')].map(vis).filter(v=>v.w>0&&v.h>0&&v.display!=='none');
 const prev=[...document.querySelectorAll('.beatprev,.beatprev span')].map(vis).filter(v=>v.w>0&&v.h>0&&v.display!=='none');
 const pads=document.querySelector('#pads').getBoundingClientRect();
 return{meta:document.querySelector('meta[name=version]').content,state:S,df,arrow:arrowDance,body:document.body.className,pk:[...pk],fl:[...fl],pads:{y:Math.round(pads.y),h:Math.round(pads.height)},btns,prev};
})}
async function run(name,viewport,arrow){
 const ctx=await browser.newContext({viewport,hasTouch:viewport.width<600,isMobile:viewport.width<600});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl('?booth=1'+(arrow?'&arrow=1':'')));await page.waitForTimeout(1800);
 await page.evaluate(()=>{const b=document.querySelector('#quickduel');b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'touch',bubbles:true}))});
 check(name+' masuk call',await waitState(page,'call'),{});
 await page.evaluate(()=>{df=2}); // HARD untuk screenshot/verifikasi
 await page.waitForTimeout(700);
 const call=await info(page);console.log(name,'call',JSON.stringify(call));
 await page.screenshot({path:`${shots}/rev142-call-preview-${name}-call-hard-${tag}.png`});
 check(name+' call HARD 0 error',call.state==='call'&&call.df===2&&errors.length===0,{state:call.state,df:call.df,errors});
 if(arrow){
   const arrows=call.prev.filter(v=>/[←↑↓→]/.test(v.txt)&&v.w>=30&&v.h>=25);
   check(name+' 8 pad panah preview terlihat saat CALL',arrows.length>=8,arrows);
   check(name+' preview redup + pointer-events none',arrows.length>=8&&arrows.every(v=>v.pointer==='none'),arrows.map(v=>v.pointer));
 }else{
   const bb=call.btns.filter(v=>/^b[01]3$/.test(v.id)&&/BEAT/.test(v.txt));
   check(name+' classic BEAT preview terlihat saat CALL',bb.length===2,bb);
   check(name+' classic BEAT redup saat CALL',bb.length===2&&bb.every(v=>+v.opacity<0.75),bb.map(v=>v.opacity));
 }
 // input beat saat CALL tidak boleh aktif: tap area preview / tombol beat + input() k=3
 const inactive=await page.evaluate(()=>{const before={pk:[...pk],fl:[...fl]};
   const pv=document.querySelector('.beatprev');const bb=document.getElementById('b03');
   const el=pv||bb;if(el){const r=el.getBoundingClientRect();el.dispatchEvent(new PointerEvent('pointerdown',{pointerId:7,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2,bubbles:true}))}
   input(0,3);input(1,3);
   return{before,after:{pk:[...pk],fl:[...fl]}}});
 console.log(name,'inactive',JSON.stringify(inactive));
 check(name+' input beat belum aktif saat CALL',inactive.after.fl[0]===inactive.before.fl[0]&&inactive.after.fl[1]===inactive.before.fl[1]&&inactive.after.pk[0]<0&&inactive.after.pk[1]<0,inactive);
 // pilih CALL kedua pemain -> reveal -> ready -> beat
 await page.evaluate(()=>{input(0,0);input(1,2)});
 check(name+' masuk reveal',await waitState(page,'reveal',8000),{});
 await page.waitForTimeout(500);
 const reveal=await info(page);console.log(name,'reveal',JSON.stringify(reveal));
 await page.screenshot({path:`${shots}/rev142-call-preview-${name}-reveal-${tag}.png`});
 if(arrow){const arrows=reveal.prev.filter(v=>/[←↑↓→]/.test(v.txt)&&v.w>=30);const btnArrows=reveal.btns.filter(v=>/[←↑↓→]/.test(v.txt));
   check(name+' panah tetap terlihat saat reveal',arrows.length>=8||btnArrows.length>=8,{prev:arrows.length,btn:btnArrows.length});}
 check(name+' masuk beat',await waitState(page,'beat',10000),{});
 await page.waitForTimeout(1600);
 const beat=await info(page);console.log(name,'beat',JSON.stringify(beat));
 await page.screenshot({path:`${shots}/rev142-call-preview-${name}-beat-${tag}.png`});
 check(name+' beat 0 error',beat.state==='beat'&&errors.length===0,{state:beat.state,errors});
 const touch=await page.evaluate(()=>{const ids=arrowDance?['b00','b13']:['b03','b13'];const before=[...fl];
  ids.forEach((id,i)=>{const b=document.getElementById(id);const r=b.getBoundingClientRect();
   b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:10+i,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2,bubbles:true}))});
  return{ids,before,after:[...fl]}});
 console.log(name,'touch',JSON.stringify(touch));
 check(name+' multi-touch beat aktif',touch.after[0]>touch.before[0]&&touch.after[1]>touch.before[1],touch);
 await ctx.close();
}
await run('phone-arrow',{width:390,height:844},true);
await run('phone-classic',{width:390,height:844},false);
await run('desktop-arrow',{width:1280,height:720},true);
await browser.close();
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
