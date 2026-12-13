const assert = require('node:assert/strict');
const fs = require('node:fs');

const wolves = fs.readFileSync('js/wolves.js', 'utf8');
const game = fs.readFileSync('js/game.js', 'utf8');
const quests = fs.readFileSync('js/quests.js', 'utf8');
const sheet = JSON.parse(fs.readFileSync('tests/story-sheet.json', 'utf8'));
const offer = wolves.match(/function alphaQuestOffer\(\) \{([\s\S]*?)\n\}/);
assert.ok(offer, 'Alpha offer function must exist');
assert.match(offer[1], /!G\.save\.flags\.bossGlitch/, 'new Alpha offer must wait for purified NULLFANG');
assert.match(game, /G\.save\.flags\.crystal && G\.save\.flags\.bossGlitch && !G\.save\.flags\.alphaLead/,
  'Ratchet talk must not activate Alpha before NULLFANG');
const gate = game.match(/function gateEnter\(\) \{([\s\S]*?)\n\}/);
assert.ok(gate, 'gate entry function must exist');
assert.match(gate[1], /G\.roomId === 'A2' && G2\.to === 'A10R'/,
  'the Meadow entrance must be identified as the forward Alpha route');
assert.match(gate[1], /G\.roomId === 'A10R' && G2\.to === 'A10'/,
  'the Run-to-arena entrance must be identified as the forward Alpha route');
assert.match(gate[1], /alphaForward && !isHero\(\) && !G\.save\.flags\.alphaLead && !G\.save\.flags\.alpha/,
  'both forward den gates must remain closed until Ratchet gives the post-NULLFANG lead');
assert.match(gate[1], /G\.toast\(t\('alpha_den_locked'\)\)/,
  'an early den attempt must explain why the route is not active');
assert.match(quests, /id:'alpha_pack'[\s\S]*?after:'bossGlitch'/, 'quest authority must record the post-NULLFANG order');
assert.ok(sheet.beats.find(beat => beat.id === 'alpha').requires.includes('bossGlitch'),
  'campaign story sheet must place Alpha after NULLFANG');
console.log('PASS Alpha side quest cannot be offered before NULLFANG is purified');
