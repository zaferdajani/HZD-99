const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('js/story-opening.js', 'utf8');
const game = fs.readFileSync('js/game.js', 'utf8');
const aerie = fs.readFileSync('js/aerie.js', 'utf8');
assert.match(game, /const STORY_VERSION = 4;/, 'the shipped save version must execute the B4 migration once');
assert.match(aerie, /wall:\s*\{\s*c0:\s*42,\s*c1:\s*43,\s*r0:\s*11,\s*r1:\s*12\s*\}/,
  'the migration contract must follow the current authored Aerie wall');
const ctx = vm.createContext({ console, STORY_VERSION: 4 });
vm.runInContext(source, ctx);

function migrate(save) {
  return vm.runInContext('migrateStory(save)', vm.createContext({
    console,
    STORY_VERSION: 4,
    save,
    migrateStory: vm.runInContext('migrateStory', ctx),
  }));
}

// A fully opened legacy wall remains fully open at the Aerie's new wall.
{
  const broken = {};
  for (let y = 11; y <= 14; y++) for (let x = 28; x <= 29; x++) broken[`B4:${x},${y}`] = 1;
  const save = migrate({ storyVersion: 3, flags: {}, items: {}, quests: {}, broken });
  for (let y = 11; y <= 12; y++) for (let x = 42; x <= 43; x++) {
    assert.equal(save.broken[`B4:${x},${y}`], 1, `current B4 wall ${x},${y} remains cut`);
  }
  assert.equal(save.storyVersion, 4);

  // A disk round-trip and repeated migration cannot reseal or duplicate work.
  const reloaded = JSON.parse(JSON.stringify(save));
  const once = JSON.stringify(reloaded);
  migrate(reloaded);
  assert.equal(JSON.stringify(reloaded), once);
}

// Partial progress maps only the corresponding tile and keeps the legacy key.
{
  const save = migrate({ storyVersion: 3, flags: {}, items: {}, quests: {}, broken: { 'B4:29,12': 1 } });
  assert.equal(save.broken['B4:43,12'], 1);
  assert.equal(save.broken['B4:29,12'], 1);
  assert.equal(save.broken['B4:42,12'], undefined);
  assert.equal(save.broken['B4:43,11'], undefined);
}

// New saves and unrelated rooms are untouched.
{
  const save = migrate({ storyVersion: 3, flags: {}, items: {}, quests: {}, broken: { 'A2:12,15': 1 } });
  assert.deepEqual(Object.keys(save.broken), ['A2:12,15']);
}

console.log('PASS B4 legacy wall openings migrate to the widened Aerie and survive reload');
