#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const human = fs.readFileSync(path.join(root, 'docs/STORY_SHEET.md'), 'utf8');
const machine = require('./story-sheet.json');
const manhwa = fs.readFileSync(path.join(root, 'js/text-manhwa.js'), 'utf8');

function fail(message) {
  console.error('FAIL story authority: ' + message);
  process.exit(1);
}

const core = ['gravehorn', 'chime', 'first_sage', 'nullfang', 'alpha'];
const machineCore = machine.beats.map(beat => beat.id).filter(id => core.includes(id));
if (machineCore.join('>') !== core.join('>')) fail('machine story order drifted: ' + machineCore.join(' > '));

const humanBeats = [...human.matchAll(/^\|\s*[0-9]+[a-z]?\s*\|\s*([a-z0-9_]+)\s*\|/gm)].map(match => match[1]);
const humanCore = humanBeats.filter(id => core.includes(id));
if (humanCore.join('>') !== core.join('>')) fail('human story order drifted: ' + humanCore.join(' > '));

const alphaRow = human.split('\n').find(line => /^\|\s*20b\s*\|\s*alpha\s*\|/.test(line));
if (!alphaRow || !alphaRow.includes('`bossGlitch`')) fail('human Alpha row is not post-NULLFANG');
if (!/purif/i.test(alphaRow)) fail('human Alpha row does not use purification terminology');
if (!/^\|\s*14b\s*\|\s*bell_line\s*\|/m.test(human)) fail('human sheet omits the post-CHIME Ratchet beat');
const breakRow = human.split('\n').find(line => /^\|\s*18\s*\|\s*break\s*\|/.test(line));
if (!breakRow || !breakRow.includes('`crystal`') || breakRow.includes('`sageTame_GA1D`')) fail('human NULLFANG break requirements drifted from runtime');

const values = [...manhwa.matchAll(/(?:pn_s_free|pc_blade|pc_oath):\s*'((?:\\.|[^'])*)'/g)].map(match => match[1]);
if (values.length !== 15) fail('expected 15 visible purification strings, found ' + values.length);

const localeChecks = [
  { name: 'English', required: /purif/i, forbidden: /\bfree\b|\bfrees\b|liberat/i },
  { name: 'Arabic', required: /طهّر|تطهّر/, forbidden: /حرًّا|يحرّر/ },
  { name: 'Turkish', required: /arınd/i, forbidden: /özgür/i },
  { name: 'Chinese', required: /净化/, forbidden: /自由|解放/ },
  { name: 'Russian', required: /очищ/i, forbidden: /свобод|освобожд/i }
];

for (let i = 0; i < localeChecks.length; i++) {
  const group = values.slice(i * 3, i * 3 + 3);
  const check = localeChecks[i];
  if (group.some(value => !check.required.test(value))) fail(check.name + ' does not say purify in all three replay strings');
  if (group.some(value => check.forbidden.test(value))) fail(check.name + ' still says free/liberate in a replay string');
}

console.log('PASS story authority: human core order matches runtime and all five manhwa locales say purify');
