'use strict';
// Exact-source fault injection; does not test device media decoding.
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const source = fs.readFileSync(process.argv[2] || path.join(__dirname,'../js/game.js'),'utf8');
const names = ['forgeCrystal','startPurifyCut','endPurifyCut','cutRewindReady','cutBeginPlayback','updateCut','drawCut'];
const declarations = names.flatMap(name => {
  const start = source.indexOf('function ' + name + '(');
  return start < 0 ? [] : [source.slice(start, source.indexOf('\n}',start)+2)];
});
function harness() {
  const G = {state:'PLAY',save:{flags:{crystal:1}},roomId:'A4',flash:0};
  const purifyPre={}, PURIFY_VID={}, result={card:0,alpha:0,finished:0};
  const bindings = {
    G,purifyPre,PURIFY_VID,player:null, capRead:()=>false,
    CUT_XF:1.1, CUT_SKIP_HOLD:.8, purifyPreload:()=>{}, filmAhead:()=>{},filmSee:()=>{},
    purifyReady:k=>purifyPre[k]?.readyState>=4, inP:()=>false,inD:()=>false,
    cineEnd:()=>{G.state='DIFF';result.finished++;}, sfx:()=>{},t:k=>k,
    alphaQuestOffer:()=>result.alpha++,showItem:()=>{result.card++;return result.current={};},
    c:{fillRect(){},save(){},restore(){},drawImage(v){result.lastPaint=v;},createRadialGradient(){return {addColorStop(){}};}},
    clamp:(v,lo,hi)=>Math.min(hi,Math.max(lo,v)),
  };
  const ctx=vm.createContext(bindings);
  vm.runInContext(declarations.join('\n'),ctx);
  const install = (kind, v) => {purifyPre[kind]=v; PURIFY_VID[kind]=kind+'.webm';};
  const tick = (n=1) => { for(let i=0;i<n;i++) if(G.cut) ctx.updateCut(1/60); };
  return {G,ctx,install,tick,result};
}
function media(time=0,readyState=4,seek='no-op') {
  let at=time;
  return {readyState,seeking:false,videoWidth:960,attempt:0,positions:[],paused:false,
    get currentTime(){return at;},
    set currentTime(to){this.attempt++;if(seek==='throw')throw Error('seek failed'); if(seek==='async')this.seeking=true;},
    land(to=0){at=to;this.seeking=false;},
    pause(){this.paused=true;},
    play(){this.positions.push(at);this.paused=false;}
  };
}
const cases=[];
const check=(name, fn)=>{try { const detail=fn(); cases.push(true);console.log('PASS',name,JSON.stringify(detail)); } catch(e) {cases.push(false);console.error('FAIL',name,e.message);}};

for(const [label,patient,rd,seek,expected] of [
  ['gift non-rewinding',false,4,'no-op',306],
  ['opening non-rewinding',true,4,'no-op',906],
  ['metadata-only seek',false,1,'async',306],
  ['seek throws',false,4,'throw',100],
]) check(label,()=>{
  const h=harness(), v=media(1.25,rd,seek);
  const k=patient?'intro':'gift';h.install(k,v);h.ctx.startPurifyCut(k);h.G.cut.patient=patient;
  if(patient){ h.G.reel=[];h.G.reelEnd='CINE'; }
  let ends=0;h.G.cutEnd=()=>{ends++;};
  let steps=0;while(h.G.cut&&steps<986){h.tick();steps++;}
  const got={steps,phase:h.G.cut?.ph,state:h.G.state,plays:v.positions.length,seeks:v.attempt,ends};
  assert.ok(!h.G.cut && steps<=expected,JSON.stringify(got));
  assert.equal(v.attempt,1);
  assert.deepEqual(v.positions,[]);
  assert.equal(h.G.state,patient?'CINE':'PLAY');
  assert.equal(ends,patient?0:1);return got;
});
check('failed unstarted cut never paints the stale video frame',()=>{
  const h=harness(), v=media(1.25,4);
  v.videoHeight=540;
  h.G.cut={kind:'gift',v,ph:'out',t:0,failed:true,ran:false};
  h.ctx.drawCut();assert.equal(h.result.lastPaint,undefined);
  return {staleFramePainted:false};
});
check('seek can settle asynchronously at the first frame',()=>{
  const h=harness(), v=media(1.25,4,'async');h.install('gift',v);h.ctx.startPurifyCut('gift');
  h.tick(45);assert.deepEqual(v.positions,[]);
  v.land();v.seeking=true;h.tick();assert.deepEqual(v.positions,[]);
  v.seeking=false;h.tick();assert.deepEqual(v.positions,[0]);assert.equal(v.attempt,1);
  return {playedAt:v.positions};
});
check('patient shot resumes after a stall, without rewinding earned playback',()=>{
  const h=harness(),v=media(2.25,4,'async');h.install('intro',v);
  h.G.cut={kind:'intro',v,ph:'hold',held:0,t:0,hint:0,patient:true,ran:true};
  h.tick();assert.deepEqual(v.positions,[2.25]);assert.equal(v.attempt,0);
  return {resumedAt:v.positions};
});
check('parked ready reel successor waits for rewind and preserves outgoing shot/caption',()=>{
  const h=harness(), out=media(4), v=media(1.25,3,'async');h.install('next',v);
  const caption={tag:'carry'};h.G.cut={kind:'intro',v:out,ran:true,handover:true,cr:caption,cap:'old'};
  h.G.reel=['next'];h.G.reelCap=['new'];h.ctx.endPurifyCut();
  let c=h.G.cut;assert.equal(c.prevV,out);assert.equal(c.cr,caption);assert.equal(c.capNext,'new');
  assert.equal(c.ph,'hold');assert.equal(c.keep,true);assert.deepEqual(v.positions,[]);
  v.land();h.tick();assert.equal(c.ph,'play');assert.equal(c.diss,1.1);assert.deepEqual(v.positions,[0]);
  assert.equal(out.paused,false);return {playedAt:v.positions,dissolve:c.diss};
});
check('already-zero ready reel successor still starts immediately',()=>{
  const h=harness(),v=media(0,3);h.install('next',v);
  const out=media(4);h.G.cut={kind:'intro',v:out,ran:true,handover:true};h.G.reel=['next'];
  h.ctx.endPurifyCut();assert.deepEqual(v.positions,[0]);assert.equal(h.G.cut.ph,'play');assert.equal(h.G.cut.prevV,out);
  return {playedAt:v.positions};
});
check('a rejected play promise does not poison a newer cut',()=>{
  const h=harness(),v=media(0,4),out=media(4);h.install('next',v);
  let rejected;
  v.play=()=>({catch(fn){rejected=fn;}});
  h.G.cut={kind:'intro',v:out,ran:true,handover:true};h.G.reel=['next'];
  h.ctx.endPurifyCut();const successor={failed:false};h.G.cut=successor;
  assert.equal(typeof rejected,'function');rejected();assert.equal(successor.failed,false);
  return successor;
});
for(const mode of ['skip','error','natural']) check('forge '+mode+' uses the right one-shot confirmation',()=>{
  const h=harness(),v=media(0,4);h.install('gift',v);h.ctx.forgeCrystal();
  Object.assign(h.G.cut,{ran:true,failed:mode==='error',skipped:mode==='skip'});h.ctx.endPurifyCut();h.ctx.endPurifyCut();
  assert.equal(h.result.card,mode==='natural'?0:1);assert.equal(h.G.cutEnd,null);
  if(h.result.current) h.result.current.onEnd();
  assert.equal(h.result.alpha,1);assert.equal(h.G.save.flags.crystal,1);
  return {cards:h.result.card,continuations:h.result.alpha};
});
if(cases.includes(false))process.exitCode=1;
