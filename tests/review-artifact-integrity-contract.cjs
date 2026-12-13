const assert = require('node:assert/strict');
const fs = require('node:fs');

const source = fs.readFileSync('js/game.js');
assert(source.length > 1_000_000,
  `js/game.js is suspiciously short (${source.length} bytes); refuse a truncated review branch`);
assert(source.includes(Buffer.from('function filmsLayout()')),
  'js/game.js must retain its Film Gallery implementation');
assert(source.includes(Buffer.from('function mainLoop(tms)')),
  'js/game.js must retain its late game-loop implementation, not only its head');

for (const file of ['index.html', 'odyssey.html', 'forge.html', 'forge-odyssey.html']) {
  const body = fs.readFileSync(file);
  assert(body.length > 3_500_000,
    `${file} is suspiciously short (${body.length} bytes); rebuild before publication`);
  assert(body.includes(Buffer.from('function filmsLayout()')),
    `${file} must contain the complete assembled Film Gallery source`);
  assert(body.includes(Buffer.from('function mainLoop(tms)')),
    `${file} must contain the complete late game loop`);
}

const pipeline = fs.readFileSync('docs/studio/PIPELINE.md', 'utf8');
assert.match(pipeline, /compare byte counts and SHA-256/,
  'publication instructions must require remote size/hash comparison');
assert.match(pipeline, /remote blob is shorter or hashes differently is corrupt/,
  'publication instructions must fail closed on API upload truncation');

console.log('PASS review artifact integrity: full game source, four complete builds and mandatory remote hash readback');
