const {chromium}=require('playwright');
const {pathToFileURL}=require('url');
const assert=require('assert');
const url=pathToFileURL(process.cwd()+'/hype-call-v7.8.html').href;
(async()=>{
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:390,height:844}});
 const errors=[],requests=[];
 context.on('page',p=>p.on('pageerror',e=>errors.push(String(e))));
 context.on('request',r=>{if(!r.url().startsWith('file:'))requests.push(r.url())});
 try{
  const p=await context.newPage();await p.goto(url);await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>S),'attract');
  await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>S),'calib');
  await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>S),'name');
  await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>S),'call');
  await p.waitForFunction(()=>S=='beat',null,{timeout:13000});
  await p.waitForFunction(()=>S=='call'&&round==2,null,{timeout:16000});
  console.log('lifecycle: attract -> calib -> name -> call -> beat -> round 2');
  const sim=await p.evaluate(()=>{
   let seed=12345;const old=Math.random;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   music=music2=music3=music4=music5=music6=()=>{};sfx=bpop=say=()=>{};
   const result=[];for(df=0;df<3;df++){let hits=0,total=0;for(let i=0;i<200;i++){wins=[0,0];sn=i%6;cpu=true;cw=-1;off=i%2?150:-150;hit=[0,0];tot=[0,0];cb=[0,0];rp=[0,0];rh=[0,0];perfectCombo=[0,0];startBeat();for(const q of plan)press(1,q.at);hits+=hit[1];total+=tot[1]}result.push(Math.round(hits/total*1000)/10)}Math.random=old;return result;
  });
  assert(sim[0]>=40&&sim[0]<=55&&sim[1]>=70&&sim[1]<=80&&sim[2]>=85&&sim[2]<=95,sim);console.log('seeded CPU accuracy bands:',sim);
  const gate=await p.evaluate(()=>{go('beat');off=150;T0=AT()-1000;BD=10000;notes=[[],[{t:1000,r:0,at:0}]];plan=[{at:AT()-50,d:0}];upd();const early=plan[0].d;off=-150;upd();return [early,plan[0].d]});
  assert.deepEqual(gate,[0,1]);console.log('CPU adjusted-clock gate:',gate);
  await p.evaluate(()=>{go('attract');hill={enabled:true,champion:null,queue:[]};saveHill();calDone=true});
  for(const name of ['AAA','BBB','CCC']){await p.locator('#queueInitials').fill(name);await p.locator('#queueJoin').click()}
  assert.equal(await p.evaluate(()=>hill.queue.length),3);
  await p.locator('#m1').dispatchEvent('pointerdown');
  assert.equal(await p.evaluate(()=>S),'name');await p.locator('#b10').dispatchEvent('pointerdown');
  assert.equal(await p.evaluate(()=>S),'call');
  let state=await p.evaluate(()=>{wins=[WT,0];endMatch();return {champ:hill.champion,queue:hill.queue.map(x=>x.name),next:hillNext}});
  assert.equal(state.champ.name,'AAA');assert.equal(state.champ.streak,1);assert.deepEqual(state.queue,['CCC']);assert(state.next);
  await p.evaluate(()=>{st=now()-3100;upd();st=now()-3100;upd()});
  assert.equal(await p.evaluate(()=>S),'name');assert.equal(await p.evaluate(()=>hillPending.challenger.name),'CCC');
  await p.locator('#b10').dispatchEvent('pointerdown');state=await p.evaluate(()=>{wins=[WT,0];endMatch();st=now()-3100;upd();return {champ:hill.champion,queue:hill.queue,state:S,shown:$('#queueStatus').textContent}});
  assert.equal(state.champ.name,'AAA');assert.equal(state.champ.streak,2);assert.equal(state.queue.length,0);assert.equal(state.state,'attract');assert(state.shown.includes('WAITING FOR CHALLENGER'));
  console.log('KOTH: AAA wins twice, streak 2, BBB/CCC rotate, empty queue waits');
  await p.reload();assert.equal(await p.evaluate(()=>hill.champion.streak),2);console.log('KOTH champion and streak persist on reload');
  await p.evaluate(()=>{hill.queue.push({id:'fallback',name:'DDD'});saveHill();calDone=true;hillPrepare();st=now()-10001;upd()});
  assert.deepEqual(await p.evaluate(()=>({S,cpu,hillMatch,queue:hill.queue.length})),{S:'call',cpu:true,hillMatch:null,queue:1});console.log('KOTH P2 timeout: normal CPU match, challenger retained');
  const burst=await p.evaluate(()=>{go('beat');sharedHype=99;clearParticles();const before={T0,BD,cw};gainHype(0,100);const after={T0,BD,cw};draw();return {before,after,sharedHype,active:burstUntil>now(),count:particles.filter(p=>p.life>0).length}});
  assert.equal(burst.sharedHype,100);assert(burst.active&&burst.count>0&&burst.count<=150);assert.deepEqual(burst.before,burst.after);console.log('burst: 100%, particles:',burst.count,'timing unchanged');
  const final=await p.evaluate(()=>{clearParticles();sharedHype=99;burstUntil=0;cpu=false;cw=-1;T0=AT();BD=10000;notes=[[{t:BD,r:0,at:0}],[]];wins=[0,0];hp=[0,0];rp=[0,0];rh=[0,0];rt=[1,1];cb=[0,0];go('beat');press(0,T0+BD);endBeat();draw();return {S,active:burstUntil>now(),hit:notes[0][0].r,T0,BD}});
  assert.equal(final.S,'resolve');assert(final.active);assert.equal(final.hit,'P');assert.equal(final.BD,10000);console.log('final beat: perfect reaches MAX, burst renders on resolve');
  const logo=await p.evaluate(()=>{th=16;cyc();let found=false;const fill=g.fill;g.fill=function(path){if(path===C9MARK)found=true;return fill.apply(this,arguments)};draw();g.fill=fill;return {theme:TH[th].n,found}});assert.deepEqual(logo,{theme:'CLOUD9',found:true});console.log('theme: 17 -> 18 CLOUD9, official logo path rendered');
  const board=await context.newPage();await board.goto(url+'?board=1');await board.waitForTimeout(600);assert.equal(await board.evaluate(()=>hill.champion.name),'AAA');assert.equal(await board.evaluate(()=>hill.queue[0].name),'DDD');console.log('board: persisted champion and queue visible to board state');
  const booth=await context.newPage();await booth.goto(url+'?booth=1');await booth.waitForTimeout(500);assert.deepEqual(await booth.evaluate(()=>({S,WT})),{S:'attract',WT:2});console.log('booth: attract and first-to-2');
  const switched=await p.evaluate(()=>{go('attract');hillPrepare();hillConfirm();wins=[0,WT];endMatch();return hill.champion});assert.equal(switched.name,'DDD');assert.equal(switched.streak,1);console.log('KOTH: challenger wins and replaces champion with streak 1');
  await p.evaluate(()=>{go('attract');hill.queue=[];saveHill()});for(let i=0;i<9;i++)await p.evaluate(i=>{$('#queueInitials').value='ABC';$('#queue').dispatchEvent(new Event('submit',{cancelable:true}))},i);
  assert.equal(await p.evaluate(()=>hill.queue.length),8);console.log('queue: capped at 8 entries');
  assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);console.log('external requests: 0; uncaught page errors: 0');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});