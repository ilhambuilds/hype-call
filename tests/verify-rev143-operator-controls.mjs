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

// ---------- desktop booth: operator MODE / BEAT STYLE / THEME ----------
{
 const ctx=await browser.newContext({viewport:{width:1280,height:720}});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 page.on('dialog',d=>d.accept());
 await page.goto(gameUrl('?booth=1'));await page.waitForTimeout(2200);
 await page.evaluate(()=>{joinTimeout=120;opsOpen();document.activeElement.blur();document.querySelector('#ops').scrollTop=0;lastIn=performance.now()});
 await sleep(500);
 const initial=await page.evaluate(()=>({
   mode:document.querySelector('#opsMode').value,
   beat:document.querySelector('#opsBeat').value,
   theme:document.querySelector('#opsTheme').value,
   themeOptions:document.querySelector('#opsTheme').options.length,
   themeText:document.querySelector('#opsTheme').selectedOptions[0].textContent,
   disabled:['#opsMode','#opsBeat','#opsTheme'].map(id=>document.querySelector(id).disabled),
   labels:[...document.querySelectorAll('#ops label')].map(x=>x.textContent.trim().split(/\s+/).slice(0,2).join(' '))
 }));
 await page.screenshot({path:shots+'/rev143-desktop-operator-controls.png'});
 check('desktop operator MODE/BEAT/THEME tampil + 26 tema',initial.mode==='booth'&&initial.beat==='classic'&&initial.theme==='25'&&initial.themeOptions===26&&initial.themeText==='CLOUD9 ARENA'&&initial.disabled.every(x=>!x),initial);

 await page.selectOption('#opsBeat','arrow');await sleep(300);
 await page.selectOption('#opsTheme','1');await sleep(300);
 const changed=await page.evaluate(()=>({booth:BOOTH,arrowDance,th,startTheme,manualTheme,url:location.search,hcArrow:localStorage.getItem('hc_arrow'),hcTheme:localStorage.getItem('hc_theme'),beatValue:document.querySelector('#opsBeat').value,themeValue:document.querySelector('#opsTheme').value}));
 check('operator ganti BEAT=ARROW + THEME=SUNSET',changed.arrowDance&&changed.th===1&&changed.startTheme===1&&changed.manualTheme===1&&changed.url.includes('arrow=1')&&changed.hcArrow==='1'&&changed.hcTheme==='1'&&changed.beatValue==='arrow'&&changed.themeValue==='1',changed);
 await page.screenshot({path:shots+'/rev143-desktop-operator-controls-changed.png'});

 // Visitor settings stay locked and reflect operator choices.
 await page.evaluate(()=>{opsClose();lastIn=performance.now()});await sleep(300);
 await page.evaluate(()=>document.querySelector('#m3').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})));await sleep(500);
 const rows=await page.evaluate(()=>[...document.querySelectorAll('#pz button')].map(b=>({t:b.textContent,dis:b.disabled})));
 await page.screenshot({path:shots+'/rev143-desktop-settings-operator-only.png'});
 const locked=['MODE: BOOTH','BEAT STYLE: ARROW DANCE','THEME: SUNSET'].every(n=>{const r=rows.find(x=>x.t.startsWith(n));return r&&r.dis&&r.t.includes('OPERATOR ONLY')});
 for(const n of ['MODE:','BEAT STYLE:','THEME:']){
   const box=await page.evaluate((n)=>{const b=[...document.querySelectorAll('#pz button')].find(x=>x.textContent.startsWith(n));const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}},n);
   await page.mouse.click(box.x,box.y);await sleep(200);
 }
 const afterTap=await page.evaluate(()=>({booth:BOOTH,arrowDance,th,url:location.search}));
 check('settings pengunjung tetap terkunci OPERATOR ONLY',locked&&afterTap.booth&&afterTap.arrowDance&&afterTap.th===1&&afterTap.url.includes('booth=1'),{rows,afterTap});
 await page.evaluate(()=>pzX());await sleep(300);

 // Operator can switch booth -> standard -> booth; beat persists, booth re-entry resets theme to arena.
 await page.evaluate(()=>{opsOpen();document.activeElement.blur();lastIn=performance.now()});await sleep(400);
 await page.selectOption('#opsMode','standard');await sleep(400);
 const standard=await page.evaluate(()=>({booth:BOOTH,arrowDance,th,url:location.search,hcBooth:localStorage.getItem('hc_booth'),modeValue:document.querySelector('#opsMode').value,themeValue:document.querySelector('#opsTheme').value}));
 check('operator MODE=STANDARD',!standard.booth&&standard.arrowDance&&standard.th===1&&!standard.url.includes('booth=1')&&standard.hcBooth==='0'&&standard.modeValue==='standard'&&standard.themeValue==='1',standard);
 await page.selectOption('#opsMode','booth');await sleep(400);
 await page.selectOption('#opsBeat','classic');await sleep(300);
 const backBooth=await page.evaluate(()=>({booth:BOOTH,arrowDance,th,startTheme,manualTheme,url:location.search,hcBooth:localStorage.getItem('hc_booth'),hcArrow:localStorage.getItem('hc_arrow'),modeValue:document.querySelector('#opsMode').value,beatValue:document.querySelector('#opsBeat').value,themeValue:document.querySelector('#opsTheme').value}));
 check('operator balik MODE=BOOTH + BEAT=CLASSIC, tema arena',backBooth.booth&&!backBooth.arrowDance&&backBooth.th===25&&backBooth.startTheme===25&&backBooth.manualTheme===0&&backBooth.url.includes('booth=1')&&!backBooth.url.includes('arrow=1')&&backBooth.hcBooth==='1'&&backBooth.hcArrow==='0'&&backBooth.modeValue==='booth'&&backBooth.beatValue==='classic'&&backBooth.themeValue==='25',backBooth);

 // During a live match the three controls are disabled; force-end re-enables on next open.
 await page.evaluate(()=>{opsClose();lastIn=performance.now()});await sleep(300);
 await page.evaluate(()=>document.querySelector('#quickduel').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})));await sleep(900);
 await page.evaluate(()=>{opsOpen();document.activeElement.blur();document.querySelector('#ops').scrollTop=0;lastIn=performance.now()});await sleep(400);
 const matchLocked=await page.evaluate(()=>({state:S,disabled:['#opsMode','#opsBeat','#opsTheme'].map(id=>document.querySelector(id).disabled)}));
 await page.screenshot({path:shots+'/rev143-desktop-operator-match-locked.png'});
 check('tengah match MODE/BEAT/THEME disabled',matchLocked.disabled.every(Boolean),matchLocked);
 await page.click('#opsForceEnd');await sleep(700);
 await page.evaluate(()=>{opsOpen();document.activeElement.blur();lastIn=performance.now()});await sleep(400);
 const afterForce=await page.evaluate(()=>({state:S,disabled:['#opsMode','#opsBeat','#opsTheme'].map(id=>document.querySelector(id).disabled)}));
 check('sesudah force end kontrol operator aktif lagi',afterForce.state==='attract'&&afterForce.disabled.every(x=>!x),afterForce);
 check('desktop 0 JS error',errors.length===0,{errors});
 await ctx.close();
}

// ---------- phone booth ----------
{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
 await page.goto(gameUrl('?booth=1'));await page.waitForTimeout(2200);
 await page.evaluate(()=>{joinTimeout=120;opsOpen();document.activeElement.blur();document.querySelector('#ops').scrollTop=0;lastIn=performance.now()});
 await sleep(500);
 const phone=await page.evaluate(()=>{
   const ops=document.querySelector('#ops');
   const rects=['#opsMode','#opsBeat','#opsTheme'].map(id=>{const r=document.querySelector(id).getBoundingClientRect();return{id,x:r.x,right:r.right,width:r.width}});
   return{mode:document.querySelector('#opsMode').value,beat:document.querySelector('#opsBeat').value,theme:document.querySelector('#opsTheme').value,options:document.querySelector('#opsTheme').options.length,rects,opsClient:ops.clientWidth,opsScroll:ops.scrollWidth,innerWidth};
 });
 await page.screenshot({path:shots+'/rev143-phone-operator-controls.png'});
 check('phone operator controls muat tanpa overflow horizontal',phone.mode==='booth'&&phone.beat==='classic'&&phone.theme==='25'&&phone.options===26&&phone.rects.every(r=>r.x>=0&&r.right<=390)&&phone.opsScroll<=phone.opsClient+1,phone);
 await page.selectOption('#opsBeat','arrow');await sleep(300);
 await page.selectOption('#opsTheme','17');await sleep(300);
 const changed=await page.evaluate(()=>({arrowDance,th,themeText:document.querySelector('#opsTheme').selectedOptions[0].textContent,url:location.search}));
 check('phone operator BEAT=ARROW + THEME=CLOUD9',changed.arrowDance&&changed.th===17&&changed.themeText==='CLOUD9'&&changed.url.includes('arrow=1'),changed);
 await page.evaluate(()=>{opsClose();lastIn=performance.now()});await sleep(300);
 await page.evaluate(()=>document.querySelector('#m3').dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'touch',bubbles:true})));await sleep(500);
 const rows=await page.evaluate(()=>[...document.querySelectorAll('#pz button')].map(b=>({t:b.textContent,dis:b.disabled})));
 await page.screenshot({path:shots+'/rev143-phone-settings-operator-only.png'});
 check('phone settings pengunjung tetap terkunci', ['MODE: BOOTH','BEAT STYLE: ARROW DANCE','THEME: CLOUD9'].every(n=>{const r=rows.find(x=>x.t.startsWith(n));return r&&r.dis&&r.t.includes('OPERATOR ONLY')}),rows);
 check('phone 0 JS error',errors.length===0,{errors});
 await ctx.close();
}
await browser.close();
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
