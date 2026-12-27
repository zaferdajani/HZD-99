// Exact-source selection probe; no image decoding, render, or save mutation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '../../../..');
const js = fs.readFileSync(path.join(root, 'js/beast.js'), 'utf8');
const keys = ['beastStudioTurn', 'beastStudioTurnFront', 'beastStudioTurnBack'];
const ctx = vm.createContext({
  player: { x: -50, w: 10 }, G: {}, clamp: (n,a,b) => Math.max(a, Math.min(b,n)),
  MEDIA_RAW: Object.fromEntries(keys.map(k => [k, { naturalWidth: 1 }])),
  maps: JSON.parse(fs.readFileSync(path.join(root, 'assets/eyes.json'), 'utf8')),
});
const decl = js.match(/^const BEAST_TURN(?:_FRONT|_BACK)? = .*;$/gm);
assert.equal(decl.length, 3);
const start = js.indexOf('function beastTurnState(');
const select = js.slice(start, js.indexOf('\n}', start) + 2);
const result = JSON.parse(vm.runInContext(`${decl.join('\n')}\n${select}\nJSON.stringify((()=>{
  const frame = (face, faceVis) => {
    const d = beastTurnState({ face, faceVis, st: 'idle', cx: () => 0 });
    return d ? { key:d.S.key, cell:d.cell, cells:d.cells, mapped:!!maps[d.S.key] } : null;
  };
  return { rosterLeft:frame(-1,-1), rosterForcedRight:frame(-1,1), settledRight:frame(1,1),
    away:frame(1,-1), originalMapped:!!maps.beastStudioTurn };
})())`,ctx));
console.log(JSON.stringify(result));
assert.equal(result.rosterLeft, null);
assert.equal(result.settledRight, null);
assert.deepEqual(result.rosterForcedRight,{key:'beastStudioTurnFront',cell:0,cells:16,mapped:false});
assert.deepEqual(result.away,{key:'beastStudioTurnBack',cell:0,cells:16,mapped:false});
assert.equal(result.originalMapped,true);
