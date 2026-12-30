'use strict';
// Decodes already approved strips. This measures footprints, not final
// runtime composites or eye visibility. No input images are changed.
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
for (const [name, pairs] of [['front', [[8, 9], [9, 10]]], ['back', [[5, 6]]]]) {
  const file = 'assets/characters/beast/studio-turn-' + name + '.webp';
  const w = 7168, h = 256, cw = w / 16;
  const pixels = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { maxBuffer: 12e6 });
  assert.equal(pixels.length, w * h * 4);
  for (const [a, b] of pairs) {
    let opaque = 0, disappears = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < cw; x++) {
      if (pixels[4 * (w * y + cw * a + x) + 3] <= 224) continue;
      opaque++;
      if (pixels[4 * (w * y + cw * b + x) + 3] < 16) disappears++;
    }
    console.log(JSON.stringify({ file, sha256: createHash('sha256').update(readFileSync(file)).digest('hex'),
      a, b, opaque, disappears, percentOfOutgoingOpaque: +(disappears * 100 / opaque).toFixed(2) }));
  }
}
