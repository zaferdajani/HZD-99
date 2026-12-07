const assert = require('node:assert/strict');
const fs = require('node:fs');

const manifest = JSON.parse(fs.readFileSync('assets/roomassets.json', 'utf8'));
const media = fs.readFileSync('js/media.js', 'utf8');
const keys = [...media.matchAll(/^\s+([A-Za-z0-9_]+):\s*'assets\//gm)].map(m => m[1]);
const hoarfrost = fs.readFileSync('js/hoarfrost.js', 'utf8');
const hfDecl = hoarfrost.match(/const HF_MOVES = \[([^\]]+)\]/);
assert(hfDecl, 'HF_MOVES declaration is missing');
const hfKeys = [...hfDecl[1].matchAll(/'([^']+)'/g)].map(m => 'hf_' + m[1]);

for (const [room, prefix] of [['C3', 'fcStrip_'], ['D3', 'glcStrip_'], ['D7', 'hf_']]) {
  const expected = (room === 'D7' ? hfKeys : keys.filter(k => k.startsWith(prefix))).sort();
  const actual = (manifest.rooms[room] && manifest.rooms[room].keys || []).filter(k => k.startsWith(prefix)).sort();
  assert(expected.length, `${room} has no ${prefix} media keys`);
  assert.deepEqual(actual, expected, `${room} must preload every ${prefix} authored boss strip`);
  for (const key of expected) {
    assert(Number(manifest.bytes[key]) > 0, `${room} ${key} must carry a measured preload byte size`);
  }
}
const a4Expected = keys.filter(k => /^(?:beast(?:Studio|RearSwipe|Hurt|Fall|Gallop)|lair|nfLair|nfImpactDebris)/.test(k)).sort();
const a4Actual = (manifest.rooms.A4 && manifest.rooms.A4.keys || []).filter(k => a4Expected.includes(k)).sort();
assert.deepEqual(a4Actual, a4Expected, 'A4 must own its complete NULLFANG turn, motion and lair families on cold entry');
for (const key of a4Expected) assert(Number(manifest.bytes[key]) > 0, `A4 ${key} must carry a measured preload byte size`);

const tool = fs.readFileSync('tools/roomassets.cjs', 'utf8');
assert.match(tool, /forcedBossFamilies\s*=\s*\{[\s\S]*?C3:\s*\/\^fcStrip_\//,
  'the generator must preserve deterministic full boss-family closure');

console.log('PASS boss room manifests preload every Furnace, Glaciere and Hoarfrost strip');

