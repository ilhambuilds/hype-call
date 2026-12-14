import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const testsDir=path.dirname(fileURLToPath(import.meta.url));
const repoRoot=path.resolve(testsDir,'..');
const base=repoRoot;
const gameUrl=(query='')=>pathToFileURL(path.join(repoRoot,'index.html')).href+query;
const shots=path.join(testsDir,'shots','sim-booth-rev143');fs.mkdirSync(shots,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fail=0;const checks=[];
const check=(n,c,i)=>{checks.push({n,pass:!!c,i});console.log(n,c?'PASS':'FAIL',JSON.stringify(i));if(!c)fail++};
const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ctx=await browser.newContext({viewport:{width:1280,height:720}});
await ctx.addInitScript(()=>{try{localStorage.setItem('hc_join_timeout','5')}catch(e){}});
const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/favicon/i.test(m.text()))errors.push('console: '+m.text())});
const ev=(f,a)=>page.evaluate(f,a);
const tap=sel=>page.evaluate((sel)=>document.querySelector(sel).dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,pointerType:'mouse',bubbles:true})),sel);
const t0=Date.now();
await page.goto(gameUrl('?booth=1'));await page.waitForTimeout(2400);
const boot=await ev(()=>({S,BOOTH,meta:document.querySelector('meta[name=version]').content,joinTimeout,lb:lb().length}));
check('boot booth rev143 joinTimeout5',boot.S==='attract'&&boot.BOOTH&&boot.meta==='9.4.3-rev143'&&boot.joinTimeout===5,boot);
await page.screenshot({path:shots+'/01-attract.png'});

// --- pengunjung iseng utak-atik settings, lalu pergi (idle) ---
await tap('#m3');await sleep(500);
for(const n of ['MODE:','SOUND:','THEME:','KING OF THE HILL:']){
  const box=await ev((n)=>{const b=[...document.querySelectorAll('#pz button')].find(x=>x.textContent.startsWith(n));const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,dis:b.disabled}},n);
  await page.mouse.click(box.x,box.y);await sleep(200);
}
const tamper=await ev(()=>({BOOTH,vi,url:location.search,PZ}));
await page.screenshot({path:shots+'/02-settings-locked-tamper.png'});
check('settings terkunci: booth/sound utuh setelah tap iseng',tamper.BOOTH===true&&tamper.vi===0&&tamper.url.includes('booth=1'),tamper);
await sleep(6500); // idle nyata > joinTimeout 5dtk
const afterSetIdle=await ev(()=>({S,PZ,pz:document.querySelector('#pz').style.display}));
check('settings ditinggal idle -> tutup sendiri ke attract',afterSetIdle.S==='attract'&&afterSetIdle.PZ===0,afterSetIdle);

// --- 12 quick duel beruntun (24 pengunjung) ---
const names=['SKY','ACE','FOX','CLD','HYP','NIN','ZEN','RAY','KAI','LEO','MIA','UMA'];
let quickDone=0,claims=0,skips=0,abandonClaim=0,nextDuels=0;
async function finishQuick(i){
  await sleep(600);
  const mid=await ev(()=>({S,quick}));
  if(!(mid.quick&&mid.S!=='attract'&&mid.S!=='end'))throw new Error('match tidak mulai '+JSON.stringify(mid));
  if(i===0)await page.screenshot({path:shots+'/03-quick-match.png'});
  await ev((i)=>{wins=i%2?[0,2]:[2,0];tot=[20,20];hit=[18,11];bh=[900+i*37,320];bc=[8,3];matchPerfect=[10,4];endMatch()},i);
  await sleep(800);
  const claim=await ev(()=>({S,claimPending}));
  if(!(claim.S==='end'&&claim.claimPending))throw new Error('claim tidak tampil '+JSON.stringify(claim));
  quickDone++;
  if(i===6){ // pemenang skip claim
    await page.click('#claimSkip');await sleep(400);skips++;
    const st=await ev(()=>({claimPending,claimName,lb:lb().length}));
    check('quick #7 winner SKIP claim, tanpa entri baru',!st.claimPending&&st.claimName==='',st);
  }else if(i===8){ // pemenang pergi, claim ditinggal idle
    await page.screenshot({path:shots+'/04-claim-abandoned.png'});
    await sleep(7000);abandonClaim++;
    const st=await ev(()=>({S,claimPending}));
    check('quick #9 claim ditinggal idle -> attract sendiri',st.S==='attract'&&!st.claimPending,st);
    return 'attract';
  }else{
    await page.fill('#claimInitials',names[i]);await page.click('#claimOk');await sleep(600);claims++;
    const st=await ev(()=>({S,claimPending,claimName,lb:lb().map(e=>e.n)}));
    if(!(st.S==='end'&&!st.claimPending&&st.claimName===names[i]&&st.lb.includes(names[i])))throw new Error('claim gagal '+names[i]+' '+JSON.stringify(st));
    if(i===0)await page.screenshot({path:shots+'/05-end-qr-claim.png'});
    if(i===11)await page.screenshot({path:shots+'/06-end-qr-last-quick.png'});
  }
  await sleep(1400); // gate CONTINUE 1,5dtk dari end
  return 'end';
}
for(let i=0;i<12;i++){
  const cur=await ev(()=>S);
  if(cur==='attract')await tap('#quickduel');
  const where=await finishQuick(i);
  if(where==='attract')continue;
  if(i<2){ // NEXT DUEL beruntun
    await tap('#rematch');nextDuels++;await sleep(300);
  }else{
    if(i===2){
      const blocked=await ev(()=>({blocked:rematchBlocked(),rematchDisplay:document.querySelector('#rematch').style.display,quickRematches}));
      check('NEXT DUEL max2: match ke-3 wajib CONTINUE',blocked.blocked&&blocked.rematchDisplay==='none'&&blocked.quickRematches===2,blocked);
    }
    await tap('#continue');await sleep(600);
    const st=await ev(()=>({S}));
    if(st.S!=='attract')throw new Error('continue tidak ke attract '+JSON.stringify(st));
  }
}
const afterQuick=await ev(()=>({S,lb:lb().length,top:lb().slice(0,5).map(e=>e.n+':'+e.w)}));
check('12 quick duel selesai, 10 claim masuk leaderboard',quickDone===12&&claims===10&&afterQuick.lb>=10,{quickDone,claims,skips,abandonClaim,nextDuels,afterQuick});

// --- pause tengah match ditinggal pergi ---
await tap('#quickduel');await sleep(900);
await page.keyboard.press('Escape');await sleep(500);
const paused=await ev(()=>({S,PZ,warn:document.querySelector('#pzWarn').style.display}));
await page.screenshot({path:shots+'/07-pause-midmatch.png'});
check('pause tengah match terbuka',paused.PZ===1,paused);
await sleep(7000);
const afterPause=await ev(()=>({S,PZ,lb:lb().length}));
check('pause idle -> quit attract, leaderboard utuh',afterPause.S==='attract'&&afterPause.PZ===0&&afterPause.lb===afterQuick.lb,afterPause);

// --- KOTH: staf nyalakan, 8 pengunjung antre, ke-9 ditolak ---
await ev(()=>{opsOpen()});await sleep(400);
const kothWas=await ev(()=>hill.enabled);
if(!kothWas)await page.click('#opsKoth');
await sleep(300);
await ev(()=>{opsClose()});await sleep(500);
const kothOn=await ev(()=>({enabled:hill.enabled,queueDisplay:document.querySelector('#queue').style.display,S}));
check('KOTH dinyalakan operator, panel antrean tampil',kothOn.enabled&&kothOn.queueDisplay==='block',kothOn);
const qnames=['ANA','BEN','CYA','DIA','ELI','FAY','GIL','HAL'];
for(const n of qnames){await page.fill('#queueInitials',n);await page.click('#queueJoin');await sleep(250);}
const qFull=await ev(()=>({q:hill.queue.map(p=>p.name),joinDisabled:document.querySelector('#queueJoin').disabled,status:document.querySelector('#queueStatus').textContent}));
await page.screenshot({path:shots+'/08-koth-queue-full.png'});
check('antrean KOTH penuh 8/8, JOIN disabled',qFull.q.length===8&&qFull.joinDisabled,qFull);

// --- KOTH match 1: ANA vs BEN ---
async function kothMatch(label,winSide){
  const st0=await ev(()=>({S,champion:hill.champion,queue:hill.queue.map(p=>p.name)}));
  await page.keyboard.press('k');await sleep(1600); // challenger READY -> match
  const mid=await ev(()=>({S,hillMatch:!!hillMatch,queue:hill.queue.map(p=>p.name)}));
  if(!mid.hillMatch)throw new Error(label+' hillMatch tidak mulai '+JSON.stringify({st0,mid}));
  await ev((w)=>{wins=w?[0,3]:[3,0];tot=[30,30];hit=[25,14];bh=[1400,500];bc=[11,4];matchPerfect=[14,5];endMatch()},winSide);
  await sleep(900);
  const end=await ev(()=>({S,champion:hill.champion,queue:hill.queue.map(p=>p.name),hillNext,lb:lb().length}));
  console.log(label,JSON.stringify({st0,mid,end}));
  return end;
}
await tap('#namesbtn');await sleep(700);
const nameState=await ev(()=>({S,pending:hillPending&&[hillPending.first.name,hillPending.challenger.name]}));
check('KOTH match1 pairing ANA vs BEN',nameState.S==='name'&&nameState.pending.join(',')==='ANA,BEN',nameState);
const k1=await kothMatch('koth1',0);
await page.screenshot({path:shots+'/09-koth-end-qr.png'});
check('KOTH1 ANA champion x1, antrean sisa 6',k1.champion.name==='ANA'&&k1.champion.streak===1&&k1.queue.length===6,k1);
await sleep(1200);await tap('#continue');await sleep(3800); // kcount 3dtk -> pairing berikutnya
const name2=await ev(()=>({S,pending:hillPending&&[hillPending.first.name,hillPending.challenger.name]}));
check('KOTH match2 pairing champion ANA vs CYA',name2.S==='name'&&name2.pending.join(',')==='ANA,CYA',name2);
const k2=await kothMatch('koth2',1);
check('KOTH2 CYA rebut champion, antrean sisa 5',k2.champion.name==='CYA'&&k2.queue.length===5,k2);
await sleep(1200);await tap('#continue');await sleep(3800);
const name3=await ev(()=>({S,pending:hillPending&&[hillPending.first.name,hillPending.challenger.name],queue:hill.queue.map(p=>p.name)}));
check('KOTH match3 pairing CYA vs DIA',name3.S==='name'&&name3.pending.join(',')==='CYA,DIA',name3);
await page.keyboard.press('k');await sleep(1600);
const hint3=await ev(()=>({S,hillMatch:!!hillMatch}));
if(hint3.S==='hint')await page.mouse.click(640,300); // tap to skip hint seperti pengunjung
await sleep(700);
const mid3={...(await ev(()=>({S,hillMatch:!!hillMatch}))),hint:hint3.S};
await page.keyboard.press('Escape');await sleep(500);
const pz3=await ev(()=>({S,PZ}));console.log('koth3 pause',JSON.stringify({mid3,pz3}));
await page.screenshot({path:shots+'/10-koth-pause-abandon.png'});
await sleep(7000); // pause idle di tengah KOTH
const final=await ev(()=>({S,PZ,champion:hill.champion,queue:hill.queue.map(p=>p.name),lb:lb().length,top:lb().slice(0,8).map(e=>e.n+':'+e.w),heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:null}));
await page.screenshot({path:shots+'/11-final-attract-queue-leaderboard.png'});
check('KOTH match3 ditinggal pause-idle -> attract, champion/antrean utuh',final.S==='attract'&&final.champion.name==='CYA'&&final.queue.includes('DIA')&&final.queue.length===5,{mid3,final});
check('0 JS error sepanjang simulasi',errors.length===0,{errors});
const result={seconds:Math.round((Date.now()-t0)/1000),visitorsSimulated:24+8,quickMatches:quickDone,claims,skips,abandonClaim,nextDuels,kothQueue:8,kothMatchesCompleted:2,kothAbandoned:1,pauseAbandoned:1,leaderboardEntries:final.lb,top:final.top,champion:final.champion,queueFinal:final.queue,heapMB:final.heap,errors,checks};
fs.writeFileSync(path.join(shots,'sim-result.json'),JSON.stringify(result,null,2));
console.log('RESULT',JSON.stringify(result));
await browser.close();
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
