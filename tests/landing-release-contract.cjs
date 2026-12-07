const assert = require('node:assert/strict');
const fs = require('node:fs');

const src = fs.readFileSync('js/landing.js', 'utf8');
const harness = fs.readFileSync('tests/landing-points.cjs', 'utf8');
assert.doesNotMatch(src, /const LP_ON\s*=\s*true\s*;/, 'Landing Points must not be enabled on production URLs');
assert.match(src, /qa=landing/, 'Landing Points must require the explicit QA URL flag');
assert.match(harness, /index\.html\?qa=landing/, 'the Landing Points harness must opt into the QA tool explicitly');
console.log('PASS production URLs hide Landing Points and the QA harness opts in explicitly');

