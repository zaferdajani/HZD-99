'use strict';
// Run the actual selector with staged asset readiness; no renderer/hardware claim.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const file = fs.readFileSync('js/beast.js', 'utf8');
const initial = file.split('\n').filter(l => /^const BEAST_TURN(?:_FRONT|_BACK)? = /.test(l));
const start = file.indexOf('function beastTurnState(');
const end = file.indexOf('\n}', start) + 2;
assert.equal(initial.length, 3);
assert.ok(start >= 0 && end > start);
const key = ['beastStudioTurn', 'beastStudioTurnFront', 'beastStudioTurnBack'];
const rows = [];
for (const ready of [[key[1], key[2]], [key[0]], key]) for (const facing of ['toward', 'away']) {
  const requests = [], ctx = {
    MEDIA_RAW: Object.fromEntries(ready.map(k => [k, { naturalWidth: 100 }])),
    mediaFetch: k => requests.push(k), clamp: (x, lo, hi) => Math.min(hi, Math.max(lo, x)),
    player: { x: facing === 'toward' ? 100 : 80, w: 4 }, G: {},
  };
  const fn = vm.runInNewContext([...initial, file.slice(start, end), 'beastTurnState'].join('\n'), ctx);
  const pose = fn({ face: 1, faceVis: 0, st: 'idle', cx: () => 90 });
  rows.push({ ready, facing, requests, pose: pose && { key: pose.S.key, cell: pose.cell, cells: pose.cells } });
}
rows.forEach(x => console.log(JSON.stringify(x)));
assert.deepEqual(rows.slice(0, 2).map(x => x.pose), [null, null]); // diagnostic reproduction of old prerequisite
assert.deepEqual(rows.slice(4).map(x => x.pose.key), key.slice(1));
