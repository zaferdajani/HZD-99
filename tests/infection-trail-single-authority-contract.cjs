#!/usr/bin/env node
'use strict';

const fs = require('fs');
const assert = require('assert');

const entities = fs.readFileSync('js/entities.js', 'utf8');

assert(!/this\.tr\s*=\s*\[\]/.test(entities),
  'generic enemies must not own the retired body-centre infection trail');
assert(!/rgba\(255,79,109/.test(entities),
  'generic enemy draw must not paint the retired red torso ribbon');
assert(!/light trail — infected machines smear/.test(entities),
  'retired body-centre trail update must stay removed');
assert(entities.includes('infection-eyes.js'),
  'source must name the shared eye-anchored infection authority');

console.log('infection trail single-authority contract: PASS');

