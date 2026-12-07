const assert = require('node:assert/strict');
const fs = require('node:fs');

const src = fs.readFileSync('js/entities.js', 'utf8');
assert.match(src, /const agentMoving = Math\.abs\(e\.vx \|\| 0\) > 12/,
  'agent fallback must determine whether the purified body is actually moving');
assert.match(src, /const kneel = e\.locked \|\| \(e\.tame && !agentMoving\)/,
  'a moving purified agent must not be forced into its kneeling plate');
assert.match(src, /\(sagePlate === 'sageStand' \|\| e\.tame\) && agentMoving/,
  'a moving purified agent must retain the authored fallback walk strip');
console.log('PASS moving purified TALLYMAN walks even when the rig is cold or unavailable');

