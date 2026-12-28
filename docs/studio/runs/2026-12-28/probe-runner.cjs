'use strict';
// Exact runner functions with the Dec27 sampled positions/HP and a fake clock.
// This proves the planner sends different legal input; it isn't browser gameplay.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const src = fs.readFileSync('tests/campaign-ch1.cjs','utf8');
function functionSource(name) {
  const start = src.indexOf('async function ' + name + '(');
  assert(start >= 0, name);
  const end = src.indexOf('\n}', start);
  assert(end > start, name);
  return src.slice(start,end+2);
}
let now=0;
const calls=[];
const env={R:{},PH:32,RATE:.49,Date:{now:()=>now},log:m=>calls.push(['log',m]),
  hold:async k=>calls.push(['hold', k.join('+')]),tap:async (k,t)=>calls.push(['tap',k,t]),
  sleep:async()=>{},pitAhead:()=>false,wallBehind:()=>false,threat:()=>false};
vm.createContext(env);
vm.runInContext(functionSource('fight')+'\n'+functionSource('maybeHeal'),env);
const s={room:'CV2',p:{x:1925,y:462,vx:0,face:1,on:true,cores:3,max:7,volts:99},en:[],
  canHeal:true,bag:[],flags:[],burstVolts:44,healCost:33};
const e={k:'crawler',x:1984,y:450,w:42,h:30,hp:25,dir:-1};
(async()=>{
  await env.fight(s,e);
  assert.deepEqual(calls.at(-1),['hold','ArrowRight']);
  now=2501;
  await env.fight(s,e);
  assert.deepEqual(calls.at(-1),['tap','KeyX',40]);
  now=5002;
  await env.fight(s,e);
  assert(calls.some(ev=>ev.join(':')==='hold:ArrowRight+Space'));
  now=7503;
  e.hp=4;
  await env.fight(s,e);
  assert.deepEqual(calls.at(-1),['hold','ArrowRight']);
  await env.maybeHeal(s);
  assert.deepEqual(calls.at(-1),['tap','KeyF',2245]);
  for(const row of calls) console.log(row.join(' '));
})().catch(e=>{console.error(e);process.exitCode=1;});
