#!/usr/bin/env node
'use strict';

// Landed art must not remain described as an open firing: that causes duplicate
// generation. This is deliberately small and tied to the December 1 intake.
const fs = require('fs');
const assert = require('assert');

const queue = fs.readFileSync('docs/ART_QUEUE.md', 'utf8');
for (const path of [
  'assets/fx/skill/purity.webp',
  'assets/fx/skill/wave.webp',
  'assets/fx/juice/metal_impact.webp',
  'assets/fx/juice/chitin_break.webp',
  'assets/characters/swamp/water/piranha_swim.webp',
  'assets/characters/swamp/water/piranha_leap.webp',
  'assets/characters/swamp/water/piranha_bite.webp'
]) assert.ok(fs.existsSync(path), `landed asset missing: ${path}`);

assert.match(queue, /THE SKILL EFFECTS ✔ LANDED AND WIRED 2026-12-01/);
assert.match(queue, /THE JUICE[^\n]*✔ LANDED AND WIRED 2026-12-01/);
assert.match(queue, /PARTIAL, DO NOT REGENERATE THE THREE LANDED STRIPS/);
assert.doesNotMatch(queue, /Everything below is a\s+CODE STAND-IN today/);
assert.doesNotMatch(queue, /Nothing is wired to\s+these names yet/);

console.log('PASS landed skill, juice and piranha art is closed against duplicate generation');

