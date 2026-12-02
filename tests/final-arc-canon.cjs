#!/usr/bin/env node
'use strict';

// The owner reversed the suggestion that the Eye's agents die: they are
// purified. THE UNSUNG is the sole final-arc exception and is killed.
const fs = require('fs');
const assert = require('assert');

const canon = fs.readFileSync('docs/STORY_CANON.md', 'utf8');
const finale = fs.readFileSync('docs/FINAL_BOSS.md', 'utf8');
const joined = `${canon}\n${finale}`;

assert.match(finale, /Production status — concept and generation brief only/);
assert.match(canon, /agents remain purified under the explicit 2026-11-16 ruling/);
assert.match(finale, /agents were purified under the owner's 2026-11-16 ruling/);
assert.match(joined, /Unsung alone is killed, not purified/);
assert.doesNotMatch(joined, /agents were killed, not purified/i);
assert.doesNotMatch(joined, /Unsung is killed, not purified, like its agents/i);

console.log('PASS Eye agents remain purified; only the Unsung is killed in the final arc');
