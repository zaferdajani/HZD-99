'use strict';
// Exact-source isolated probes. Run from the game checkout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const copy = value => JSON.parse(JSON.stringify(value));
function get(path, name) {
  const src = fs.readFileSync(path, 'utf8');
  const start = src.indexOf('function '+name+'(');
  assert.ok(start >= 0, name);
  // Named functions here end with a column-zero closing brace, except invCount.
  const newline = src.indexOf('\n', start);
  const line = src.slice(start, newline);
  if (line.trimEnd().endsWith('}')) return line;
  const end = src.indexOf('\n}', start);
  assert.ok(end >= 0, name);
  return src.slice(start, end+2);
}

const q = {id:'probe', kind:'read', room:'CV2', term:5};
const rm = vm.createContext({G:{save:{flags:{}},toast:()=>{}},QUESTS:[q],qState:()=> 'active',persist:()=>{},t:k=>k});
vm.runInContext(['questRead','qReadDone'].map(n=>get('js/quests.js',n)).join('\n'), rm);
rm.questRead('GB1T',5);
console.log(JSON.stringify({fixture:'shared authored t5 IDs, synthetic room-scoped quest',read:'GB1T:5',wanted:'CV2:5',
  record:rm.G.save.flags.termRead,actual:rm.qReadDone(q),expected:false}));

let stored = null, phase = 'opening', failSpare = true;
const writes = [], pages = [];
const ctx = vm.createContext({
  G:{save:{items:{},flags:{'on_A0B|ratchet':1,ratchetRepaired:1,opPod:1,tut:1}}},
  player:null,t:k=>k,qState:()=> 'active',npcLive:()=>true,opTeaching:()=>false,
  opPackCard:()=>{},opCard:()=>{},opArt:()=>null,
  opSay:(_who,keys,_tag,end)=>{pages.push({phase,keys});if(end)end();},
  persist:()=>{
    const image = copy(ctx.G.save);
    const ok = !(failSpare && image.flags.ratchetSpareGiven);
    writes.push({ok,spare:!!image.flags.ratchetSpareGiven,batt:image.items.batt||0,opTold:!!image.flags.opTold});
    if(ok) stored=image;
    return ok;
  }
});
vm.runInContext(['opExplain','opRatchet'].map(n=>get('js/opening.js',n))
  .concat(['invAdd','invCount'].map(n=>get('js/game.js',n))).join('\n'),ctx);
ctx.opExplain({});
const liveBeforeReload=copy(ctx.G.save);
ctx.G.save=copy(stored);
failSpare=false; phase='first approach after reload';
ctx.opRatchet({});
console.log(JSON.stringify({fixture:'Pack write succeeds, spare write fails, then reload/approach',writes,liveBeforeReload,
  durableAfterReload:ctx.G.save,pages}));
