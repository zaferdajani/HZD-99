'use strict';
// Check the actual source gate, independent of the staged harness drawing MAP.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const fn=(file,name)=>{
  const s=fs.readFileSync(file,'utf8'), i=s.indexOf('function '+name+'(');
  assert.ok(i>=0);
  return s.slice(i,s.indexOf('\n}',i)+2);
};
let wrote=0;
const toasts=[], G={save:{flags:{},visited:{CV1:1,CV1B:1}},toast:k=>toasts.push(k)};
const cx=vm.createContext({G, revisedStory:()=>true,t:x=>x,persistSoon:()=>wrote++});
vm.runInContext(fn('js/game.js','mapUnlocked')+'\n'+fn('js/progress.js','pgSurveyChart'),cx);
const before=cx.mapUnlocked();
assert.equal(cx.pgSurveyChart(),true);
const after=cx.mapUnlocked();
assert.equal(cx.pgSurveyChart(),false);
G.save.flags.sageTame_GA1D=1;
const afterAgent=cx.mapUnlocked();
const got={before,after,afterAgent,charted:Object.keys(G.save.charted),wrote,toasts};
assert.deepEqual(got,{before:false,after:false,afterAgent:true,charted:['CV1','CV1B','CV2','CV3'],wrote:1,toasts:['pg_survey']});
console.log(JSON.stringify(got));
