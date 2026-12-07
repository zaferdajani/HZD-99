#!/usr/bin/env node
'use strict';

// The owner reversed the suggestion that the Eye's agents die: they are
// purified. THE UNSUNG is the sole final-arc exception and is killed.
const fs = require('fs');
const assert = require('assert');

const canon = fs.readFileSync('docs/STORY_CANON.md', 'utf8');
const finale = fs.readFileSync('docs/FINAL_BOSS.md', 'utf8');
const cast = JSON.parse(fs.readFileSync('docs/logbook/cast.json', 'utf8'));
const joined = `${canon}\n${finale}`;

assert.match(finale, /Production status — concept and generation brief only/);
assert.match(canon, /agents remain purified under the explicit 2026-11-16 ruling/);
assert.match(finale, /agents were purified under the owner's 2026-11-16 ruling/);
assert.match(joined, /Unsung alone is killed, not purified/);
assert.doesNotMatch(joined, /agents were killed, not purified/i);
assert.doesNotMatch(joined, /Unsung is killed, not purified, like its agents/i);

const role = id => cast.find(entry => entry.char === id).facts.find(fact => fact[0] === 'Role')[1];
const agents = cast.filter(entry => entry.role === 'agent');
assert.ok(agents.length > 0);
for (const agent of agents) {
  assert.equal(role(agent.char), 'Agent of the Eye (purified)', `${agent.char} must remain purified`);
}
assert.equal(role('motherv'), 'Boss shell around Mother (destroyed)');
assert.equal(role('theeye'), "The Unsung's face and lens");
assert.equal(role('hush'), 'Weapon of the Unsung (broken)');
assert.equal(role('unsung'), 'Final boss (destroyed, not purified)');
assert.equal(role('stave'), 'Prison construct (shattered)');

console.log('PASS Eye agents remain purified; only the Unsung is killed in the final arc');

