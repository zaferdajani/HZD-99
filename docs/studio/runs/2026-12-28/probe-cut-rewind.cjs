'use strict';
// Read-only source fixture: an HTMLVideoElement-like object at a nonzero
// position ignores the game's rewind. No real decode or playback is claimed.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const file = process.argv[2] || 'js/game.js';
const src = fs.readFileSync(file,'utf8');
const m = src.match(/function updateCut\(dt\) \{[\s\S]*?\n\}(?=\r?\n)/);
if (!m) throw new Error('updateCut source not found');
for (const patient of [false,true]) {
  let attempts=0, plays=0, pos=1.25;
  const v = { readyState: 4, pause(){}, play(){ plays++; }, get currentTime(){return pos;},
    set currentTime(_v){attempts++;} };
  const cut={v, t: 0, hint: 0, held: 0, ph:'in', patient, kind: patient?'intro':'gift'};
  const G={cut, state:'CUT'};
  const ctx={G,inP:()=>false,inD:()=>true,purifyReady:()=>true,CUT_SKIP_HOLD:0.8};
  vm.createContext(ctx);
  vm.runInContext(m[0],ctx);
  for (let i=0;i<1980;i++) ctx.updateCut(1/60);
  const result={kind:cut.kind,patient,state:G.state,phase:cut.ph,held:cut.held.toFixed(2),attempts,plays,holdingSkip:true,skipProgress:cut.skipHold};
  console.log(JSON.stringify(result));
  assert.equal(result.phase,'hold','fixture no longer reproduces the observed trap');
  assert.equal(attempts,1); assert.equal(plays,0); assert.equal(cut.skipHold,0);
}
