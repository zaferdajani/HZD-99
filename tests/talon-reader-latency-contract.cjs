const assert = require('node:assert/strict');

const reader = require('./gauntlet/bots/brood_skilled.cjs');
assert.equal(reader.boss, 'brood', 'the contract must inspect TALONHOST\'s reader bot');
assert.match(reader.bot, /const s = ctx\.seen; if \(!s\) return;/,
  'TALONHOST decisions must wait for the 250 ms delayed observation');
assert.doesNotMatch(reader.bot, /\bbo\s*\./,
  'TALONHOST decisions must never read live boss position, state or health');
assert.match(reader.bot, /s\.cx/, 'position decisions must use the delayed observation');
assert.match(reader.bot, /s\.st/, 'state decisions must use the delayed observation');
console.log('PASS TALONHOST reader decisions use only the 250 ms delayed boss snapshot');
