// One-command suite (Cerry task 3): current checks only.
// Historical rev142/rev143 + archive probes are NOT run here (they assert
// old build metas); they stay in tests/ + tests/archive/ as record.
import {spawn} from 'node:child_process';
const quick=process.argv.includes('--quick');
const suite=[
  ['console-clean (rev191, zero console errors)',['tests/console-clean.mjs']],
  ['playtest-log (rev193, anonymous log + CSV + stats)',['tests/playtest-log.mjs']],
  ['koth-end (rev194, champion dubbing + leaderboard + FOXY + bg cache)',['tests/koth-end-rev194.mjs']],
  ['particles-removed (rev195, UI particles off, lamps/crowd remain)',['tests/particles-removed-rev195.mjs']],
  ['fox-burst-single-voice (rev196, no double FOXY at hype burst)',['tests/fox-burst-single-voice-rev196.mjs']],
  ...(quick?[]:[['audit-overlap (rev192 Booth Clean + rev194 KOTH phones)',['tests/audit-overlap.mjs','--shots=none']]]),
];
const t0=Date.now();let passed=0,failed=0;
for(const [name,args] of suite){
  console.log('\n=== '+name+' ===');
  const code=await new Promise(res=>{const p=spawn(process.execPath,args,{stdio:'inherit',env:{...process.env,HTTP_PROXY:'',HTTPS_PROXY:'',http_proxy:'',https_proxy:'',ALL_PROXY:'',all_proxy:'',NO_PROXY:'*',no_proxy:'*'}}) /* local-only tests: never route public.test through a proxy */;p.on('close',res);p.on('error',()=>res(1))});
  if(code===0)passed++;else{failed++;console.log('FAILED: '+name+' (exit '+code+')')}
}
console.log(`\n${passed} passed, ${failed} failed, ${Math.round((Date.now()-t0)/1000)} s`);
process.exit(failed?1:0);
