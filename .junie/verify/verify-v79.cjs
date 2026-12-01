const {chromium}=require('/home/hatch/.npm/_npx/360550e4913b8759/node_modules/playwright');
const fs=require('fs');
const assert=require('assert');
const base='file://'+process.cwd()+'/hype-call-v7.9.html',dir=process.cwd()+'/verification-v79';
fs.mkdirSync(dir,{recursive:true});
const errors=[];
async function setup(browser,query=''){
 const context=await browser.newContext({viewport:{width:1280,height:720}}),page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push('External request: '+r.url())});
 await page.goto(base+query);return {context,page};
}
async function pointer(page,selector){await page.locator(selector).dispatchEvent('pointerdown')}
async function main(){
 const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
 try{
  const {context,page}=await setup(browser);
  await page.evaluate(()=>{localStorage.clear();th=0;sg=0;commentary=false});
  await page.waitForTimeout(2600);
  await pointer(page,'#m3');
  const names=[];
  for(let i=0;i<24;i++){
   names.push(await page.locator('#pz button').filter({hasText:'THEME:'}).textContent());
   await page.locator('#pz button').filter({hasText:'THEME:'}).dispatchEvent('pointerdown');
   if(i>=17&&i<=22){
    await page.locator('#pz button').filter({hasText:'CLOSE'}).dispatchEvent('pointerdown');
    await page.waitForTimeout(150);
    await page.screenshot({path:dir+'/'+(await page.evaluate(()=>TH[th].n.toLowerCase()))+'.png'});
    await pointer(page,'#m3');
   }
  }
  assert.equal(new Set(names).size,24);assert.equal(await page.evaluate(()=>th),0);
  const songs=[];for(let i=0;i<11;i++){songs.push(await page.locator('#pz button').filter({hasText:'SONG:'}).textContent());await page.locator('#pz button').filter({hasText:'SONG:'}).dispatchEvent('pointerdown')}
  assert.equal(new Set(songs).size,11);assert.equal(await page.evaluate(()=>sg),0);
  const themes=await page.evaluate(()=>TH.map(x=>[x.n,x.a,x.b,x.d]));assert.equal(new Set(themes.map(x=>x.slice(1).join('|'))).size,24);
  console.log('THEMES:',names.join(' | '));console.log('SONGS:',songs.join(' | '));
  await page.locator('#pz button').filter({hasText:'CLOSE'}).dispatchEvent('pointerdown');
  await page.evaluate(()=>{th=17});await page.waitForTimeout(250);await page.screenshot({path:dir+'/cloud9.png'});
  console.log('CLOUD9 layout:',await page.evaluate(()=>{const q=$('#quick').getBoundingClientRect().bottom,s=Math.max(.15*u,Math.min(u,(H-PH-98*sc-40*u-q)/50));return{hintBottom:q,logoTop:q+4*u,logoBottom:q+4*u+50*s,laneTop:LT}}));
  await page.evaluate(()=>{th=0});await pointer(page,'#m1');assert.equal(await page.evaluate(()=>S),'calib');
  await pointer(page,'#m1');assert.equal(await page.evaluate(()=>S),'name');await pointer(page,'#m1');assert.equal(await page.evaluate(()=>S),'call');
  await page.keyboard.press('KeyA');await page.waitForFunction(()=>S=='beat',null,{timeout:15000});
  const beatStart=await page.evaluate(()=>({round,BD,T0,notes:notes[0].length}));
  await page.waitForFunction(()=>S=='resolve',null,{timeout:15000});const resolution=await page.evaluate(()=>({round,wins:[...wins],particles:particles.filter(p=>p.life>0).length,accuracy:ra[1][0]}));
  await page.waitForFunction(()=>S=='call'&&round==2,null,{timeout:5000});console.log('LIFECYCLE: attract -> calib -> name -> call -> beat -> resolve -> round 2',beatStart,resolution);assert(resolution.particles>0);
  await context.close();
  const patterns=[],melodies=[],cpu=[{hit:0,total:0},{hit:0,total:0},{hit:0,total:0}];
  for(let start=1;start<=10;start++){
   const group=await Promise.all(Array.from({length:1},async(_,k)=>{
    const index=start+k,{context,page}=await setup(browser);
    await page.evaluate(i=>{localStorage.clear();commentary=false;sg=i;df=(i-1)%3;let seed=12345+i;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);window.toneLog=[];const original=tone;tone=function(...args){window.toneLog.push(args.slice(0,6));return original(...args)};aud();endName();startBeat()},index);
    const info=await page.evaluate(()=>({index:sg,name:SGL[sg],song:sn,chart:notes[0].map(x=>x.t),duration:BD,started:T0,difficulty:df}));
    await page.waitForFunction(()=>S=='resolve',null,{timeout:18000});
    const end=await page.evaluate(()=>({elapsed:AT()-T0,chart:notes[0].map(x=>x.r),hit:rh[1],total:rt[1],accuracy:ra[1][0],particles:particles.filter(p=>p.life>0).length,tones:window.toneLog.filter(x=>x[0]>=T0/1000&&x[0]<T0/1000+10)}));
    assert.equal(info.song,index-1);assert.equal(info.duration,10000);assert(end.elapsed>=10000);assert(end.chart.every(x=>x));assert(end.tones.length>=30);assert(end.particles>0);
    await context.close();return {info,end};
   }));
   for(const {info,end} of group){patterns.push(info.chart.join(','));melodies.push(end.tones.filter(t=>t[3]=='square'||t[3]=='sawtooth'||t[3]=='triangle').map(t=>[Math.round((t[0]-info.started/1000)*1000),Math.round(t[1]*100)/100,t[3]]));cpu[info.difficulty].hit+=end.hit;cpu[info.difficulty].total+=end.total;console.log('ROUND',info.index,info.name,'notes',info.chart.length,'audio tones',end.tones.length,'elapsed',Math.round(end.elapsed),'CPU',end.hit+'/'+end.total)}
  }
  assert.equal(new Set(patterns.slice(6)).size,4);assert.equal(new Set(melodies.slice(6).map(JSON.stringify)).size,4);
  console.log('NEW CHARTS:',patterns.slice(6));console.log('CPU samples:',cpu.map(x=>({...x,percent:Math.round(1000*x.hit/x.total)/10})));
  const board=await setup(browser,'?board=1');await board.page.evaluate(()=>{hill.enabled=true;hill.champion={name:'ACE',streak:3};hill.queue=[{name:'BBB'},{name:'CCC'}]});await board.page.waitForTimeout(300);await board.page.screenshot({path:dir+'/board.png'});await board.context.close();
  console.log('ERRORS:',JSON.stringify(errors));assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});