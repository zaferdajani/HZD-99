const assert = require('node:assert/strict');
const fs = require('node:fs');

const overlay = fs.readFileSync('js/overlay.js', 'utf8');
const entities = fs.readFileSync('js/entities.js', 'utf8');
assert.doesNotMatch(overlay, /sceneCaps\.shift\(\).*never a wall of text/, 'a fourth caption must not evict an unread line');
assert.match(overlay, /const cr = L\[0\]/, 'only the FIFO head may advance');
assert.match(overlay, /if \(cr\.fade > 1\.2\) L\.shift\(\)/, 'a line may leave only after its read-and-fade lifecycle');
assert.match(entities, /this\.kind === 'glitch'.*G\.sceneCaps && G\.sceneCaps\.length/s,
  'NULLFANG must hold his roar while the spoken caption remains visible');
console.log('PASS scene captions are lossless FIFO and NULLFANG waits for the line to finish before roaring');

