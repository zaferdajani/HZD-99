const assert = require('node:assert/strict');
const fs = require('node:fs');

const eyes = JSON.parse(fs.readFileSync('assets/eyes-talon.json', 'utf8'));
const artSrc = fs.readFileSync('js/talon-art.js', 'utf8');
const talonSrc = fs.readFileSync('js/talon.js', 'utf8');
const match = artSrc.match(/const TH_ART = (\{.*\});/s);
assert.ok(match, 'TALONHOST art metadata must be readable');
const art = JSON.parse(match[1]);

let frames = 0;
for (const [move, meta] of Object.entries(art.moves)) {
  const key = 'th_' + move;
  assert.ok(eyes[key], `${key} must have eye authority`);
  assert.equal(eyes[key].c, meta.n, `${key} eye cell count must match art`);
  assert.equal(eyes[key].e.length, meta.n, `${key} must map every authored cell`);
  for (const point of eyes[key].e) {
    assert.equal(point.length, 2, `${key} must have exactly one visible near-eye anchor per cell`);
    assert.ok(point.every(value => value >= 0 && value <= 1), `${key} anchors must be normalized`);
  }
  frames += meta.n;
}
assert.equal(frames, 120, 'all 120 authored TALONHOST body cells must be covered');
assert.match(talonSrc, /infEyeClass\(b\) === 'purple'/, 'infected TALONHOST must use guardian purple');
assert.match(talonSrc, /infEyeArt\(c, key, cell,/, 'the renderer must report the current transformed eye cell');
assert.match(talonSrc, /function thInfected\(im\)/, 'source red infection must be remapped without regenerating art');
console.log('PASS TALONHOST has 120 per-cell eye anchors, guardian-purple remap and shared finite trail reporting');
