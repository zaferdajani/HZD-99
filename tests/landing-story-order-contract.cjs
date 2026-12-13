const assert = require('node:assert/strict');
const fs = require('node:fs');

const landing = fs.readFileSync('js/landing.js', 'utf8');
const sheet = JSON.parse(fs.readFileSync('tests/story-sheet.json', 'utf8'));

const roadBody = landing.match(/const LP_ROAD = \[([\s\S]*?)\n\];/);
assert.ok(roadBody, 'LP_ROAD must remain readable by the QA chronology contract');
const road = [...roadBody[1].matchAll(/\['([^']+)'\s*,/g)].map(match => match[1]);
const roadAt = id => road.indexOf(id);

for (const id of ['forge', 'chime', 'first_sage', 'nullfang', 'alpha']) {
  assert.notEqual(roadAt(id), -1, `LP_ROAD must include ${id}`);
}
assert.ok(roadAt('forge') < roadAt('chime'), 'the forged blade must precede CHIME');
assert.ok(roadAt('chime') < roadAt('first_sage'), 'CHIME must precede TALLYMAN');
assert.ok(roadAt('first_sage') < roadAt('nullfang'), 'TALLYMAN must precede NULLFANG');
assert.ok(roadAt('nullfang') < roadAt('alpha'), 'optional Alpha must follow NULLFANG');

const forgeRow = landing.match(/\['forge',[\s\S]*?\],\n/);
assert.ok(forgeRow, 'forge landing row must exist');
assert.doesNotMatch(forgeRow[0], /alphaQuestOffer/, 'forging must not offer Alpha early');
const nullfangRow = landing.match(/\['nullfang',[\s\S]*?\n\s*}\],/);
assert.ok(nullfangRow, 'NULLFANG landing row must exist');
assert.match(nullfangRow[0], /lpPurify\('glitch'\)/, 'NULLFANG must be purified through the real grant path');
assert.match(nullfangRow[0], /alphaQuestOffer/, 'the optional Alpha lead is offered only after NULLFANG');

const podBody = landing.match(/const LP_PODS = \[([\s\S]*?)\n\];/);
assert.ok(podBody, 'LP_PODS must remain readable by the QA chronology contract');
assert.match(podBody[1], /\['A10R', 'nullfang'\]/, 'the Alpha road pod must belong to the post-NULLFANG state');
assert.match(podBody[1], /\['GA2', 'alpha'\]/, 'the post-Alpha agent pod must include the Alpha result');

const beats = sheet.beats.map(beat => beat.id);
assert.ok(beats.indexOf('chime') < beats.indexOf('first_sage'), 'story sheet must place CHIME before TALLYMAN');
assert.ok(beats.indexOf('first_sage') < beats.indexOf('nullfang'), 'story sheet must place TALLYMAN before NULLFANG');
assert.ok(beats.indexOf('nullfang') < beats.indexOf('alpha'), 'story sheet must place optional Alpha after NULLFANG');
const chime = sheet.beats.find(beat => beat.id === 'chime');
assert.ok(!chime.requires.includes('bossGlitch'), 'CHIME cannot require the later NULLFANG result');
const tallyman = sheet.beats.find(beat => beat.id === 'first_sage');
assert.match(tallyman.speaker, /TALLYMAN.*agent/i, 'the robed opponent is TALLYMAN, an agent, not the Sage');

console.log('PASS Landing Points and story sheet follow CHIME → TALLYMAN → NULLFANG → optional Alpha');
