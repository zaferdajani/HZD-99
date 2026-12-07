#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'game.js'), 'utf8');
const start = src.indexOf('// NO BODY-CENTRED LIGHT.');
const end = src.indexOf('// GROUNDED, NOT STICKERED.', start);
assert.ok(start >= 0 && end > start, 'NPC light ownership markers must remain present');
const npcLight = src.slice(start, end);
assert.doesNotMatch(npcLight, /createRadialGradient|\.arc\s*\(|lit rim|work-light halo/,
  'NPC renderer must not paint a body-centred disc, halo or rim');

console.log('PASS live NPCs use authored/room lighting without a body-centred halo or rim');

