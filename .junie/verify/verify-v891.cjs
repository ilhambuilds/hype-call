#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const current = fs.readFileSync('index.html', 'utf8');
const original = execFileSync('git', ['show', 'bd9f77f71af8bcaf0ea59c51fe33668c45701c06:index.html'], { encoding: 'utf8' });
const section = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b));

function musicRun(source, low, track, beat, tempo) {
  const events = [];
  const context = vm.createContext({ LOW: low, events, mf: n => 440 * Math.pow(2, (n - 69) / 12),
    tone: (...a) => events.push(['tone', ...a]), kick: (...a) => events.push(['kick', ...a]),
    snare: (...a) => events.push(['snare', ...a]), hat: (...a) => events.push(['hat', ...a]) });
  vm.runInContext(section(source, 'const ROOT=', 'function menuStart()'), context);
  vm.runInContext(`${track}(1,${beat},${beat + 1},${tempo})`, context);
  const melody = vm.runInContext(`${track === 'music' ? 'MEL' : 'M' + track.slice(5)}[${beat}%16]`, context);
  return { events, melody };
}

function pressRun(source, low, delta, combo, advantage) {
  const events = [];
  const context = vm.createContext({ events, LOW: low });
  vm.runInContext(`
    let AC={currentTime:1,createGain:()=>({gain:{},connect(){}})}, MG={}, auSl=0, commentary=true;
    let chipGain=null,chipContext=null,document={hidden:false};
    let cw=${advantage ? 0 : -1}, notes=[[{t:0,r:0,gold:false}],[]], T0=1000, cpu=false, roundTiming=[0,0,0];
    let cb=[${combo},0],bc=[0,0],hit=[0,0],rh=[0,0],rp=[0,0],matchPerfect=[0,0],perfectCombo=[0,0],pops=[];
    const Y='yellow', now=()=>1, mu=()=>1, mf=n=>n;
    function tone(...a){events.push(['tone',...a.slice(0,7)])}
    function sfx(...a){events.push(['sfx',...a])}
    function bpop(...a){events.push(['bpop',...a])}
    function gainHype(...a){events.push(['hype',...a])}
    function pop(...a){events.push(['pop',...a])}
    function brk(p){events.push(['break',p])}
    ${section(source, 'function chip(k)', "document.addEventListener('visibilitychange'")}
    ${section(source, 'function press(p,t)', 'function endBeat()')}
    press(0,1000+${delta});
    globalThis.result={events, note:notes[0][0],cb,bc,hit,rh,rp,matchPerfect,perfectCombo};
  `, context);
  return JSON.parse(JSON.stringify(context.result));
}

for (let i = 1; i <= 10; i++) {
  const track = 'music' + (i === 1 ? '' : i);
  for (const tempo of [.5, .375]) for (let beat = 0; beat < 20; beat++) {
    const before = musicRun(original, 0, track, beat, tempo);
    const normal = musicRun(current, 0, track, beat, tempo);
    const low = musicRun(current, 1, track, beat, tempo);
    assert.deepEqual(normal.events, before.events, `${track} normal beat ${beat}`);
    assert.deepEqual(low.events.filter(e => e[0] !== 'tone'), before.events.filter(e => e[0] !== 'tone'), `${track} drums beat ${beat}`);
    const tones = before.events.filter(e => e[0] === 'tone');
    const lightTones = low.events.filter(e => e[0] === 'tone');
    assert.equal(lightTones.length, tones.length - (tones.length === 1 ? 0 : 1), `${track} LOW beat ${beat}`);
    const remaining = tones.map(e => JSON.stringify(e));
    for (const tone of lightTones) {
      const index = remaining.indexOf(JSON.stringify(tone));
      assert.notEqual(index, -1, `${track} changed tone beat ${beat}`);
      remaining.splice(index, 1);
    }
    if (before.melody) assert(lightTones.some(e => e[2] === 440 * Math.pow(2, (before.melody - 69) / 12)), `${track} melody beat ${beat}`);
  }
  console.log('PASS', track, '20 beats, both tempos');
}

for (const advantage of [false, true]) for (const delta of [0, 45, 46, 60, 61, 90, 91, 120, 121, 260, 261]) for (const combo of [0, 9]) {
  const before = pressRun(original, 0, delta, combo, advantage);
  const normal = pressRun(current, 0, delta, combo, advantage);
  const low = pressRun(current, 1, delta, combo, advantage);
  assert.deepEqual(normal, before, `normal hit ${delta}/${combo}/${advantage}`);
  const filtered = events => events.filter(e => !['tone','sfx','bpop'].includes(e[0]));
  assert.deepEqual({ ...low, events: filtered(low.events) }, { ...before, events: filtered(before.events) }, `gameplay ${delta}/${combo}/${advantage}`);
  if (delta <= (advantage ? 120 : 90)) {
    assert.equal(low.events.filter(e => e[0] === 'bpop').length, 1);
    assert.equal(low.events.filter(e => e[0] === 'sfx').length, 0);
    assert.equal(low.events.filter(e => e[0] === 'tone').length, 0);
  }
}
console.log('PASS hit timing, scoring and LOW combo');

const chipEvents = [];
const chipContext = vm.createContext({ chipEvents });
vm.runInContext(`
  let LOW=0, AC={currentTime:1,createGain:()=>({gain:{},connect(){}})}, MG={}, auSl=0, commentary=true;
  let chipGain=null,chipContext=null,document={hidden:false};
  const mf=n=>n;
  function tone(...a){chipEvents.push(a.slice(0,7))}
  ${section(current, 'function chip(k)', "document.addEventListener('visibilitychange'")}
  chip('combo'); LOW=1; chip('combo'); chip('round'); LOW=0; chip('combo');
`, chipContext);
assert.deepEqual(chipEvents.map(e => e[1]), [79,84,72,76,79,79,84]);
console.log('PASS LOW transitions and non-combo chips');