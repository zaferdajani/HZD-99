const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
// CI normally supplies the locked ffmpeg-static binary. Some review runners
// deliberately block its post-install download while still providing the same
// decoder as a system tool; use that explicit fallback so pixel validation is
// not mistaken for an art failure when only the package payload is absent.
let ffmpeg;
try { ffmpeg = require('ffmpeg-static'); } catch (_) {}
if (!ffmpeg || !fs.existsSync(ffmpeg)) ffmpeg = ['/usr/bin/ffmpeg', '/usr/local/bin/ffmpeg'].find(file => fs.existsSync(file));
assert.ok(ffmpeg, 'an FFmpeg binary is required for pixel validation');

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
  // Count/range metadata can still put a glow on a wing or neck. Decode the
  // approved strip and require the configured point to touch the visible red
  // optic (within four source pixels) in every authored cell.
  const rgba = execFileSync(ffmpeg, ['-v', 'error', '-i', meta.file,
    '-f', 'rawvideo', '-pix_fmt', 'rgba', 'pipe:1'], { maxBuffer: 96 * 1024 * 1024 });
  const stripW = art.cw * meta.n;
  assert.equal(rgba.length, stripW * art.ch * 4, `${key} must decode at its declared cell geometry`);
  eyes[key].e.forEach((point, cell) => {
    const ax = Math.round(point[0] * art.cw), ay = Math.round(point[1] * art.ch);
    let optic = false;
    for (let dy = -4; dy <= 4 && !optic; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = ax + dx, y = ay + dy;
      if (x < 0 || x >= art.cw || y < 0 || y >= art.ch) continue;
      const off = (y * stripW + cell * art.cw + x) * 4;
      const r = rgba[off], g = rgba[off + 1], b = rgba[off + 2], a = rgba[off + 3];
      if (a > 80 && r > 120 && r > g * 1.25 && r > b * 1.25) { optic = true; break; }
    }
    assert.ok(optic, `${key}[${cell}] eye anchor must land within four source pixels of the visible red optic`);
  });
  frames += meta.n;
}
assert.equal(frames, 120, 'all 120 authored TALONHOST body cells must be covered');
assert.match(talonSrc, /infEyeClass\(b\) === 'purple'/, 'infected TALONHOST must use guardian purple');
assert.match(talonSrc, /infEyeArt\(c, key, cell,/, 'the renderer must report the current transformed eye cell');
assert.match(talonSrc, /function thInfected\(im\)/, 'source red infection must be remapped without regenerating art');
console.log('PASS TALONHOST has 120 pixel-validated eye anchors, guardian-purple remap and shared finite trail reporting');
