// THE SCRIPT IS NOT ALLOWED TO DRIFT FROM THE ROUTE.
//
// docs/STORY_SCRIPT.md is what the STORY session draws chapter one from, page by
// page. The runtime now sends the player from the forge to CHIME, then through
// the quarry maintenance ring to TALLYMAN, and only then to NULLFANG.
//
// The route is already measured in the game (tests/story-opening.cjs and
// tests/first-sage-route.cjs). What was never measured is the PROSE, so this
// harness reads the script the way a reader does — in order — and fails if the
// bell stops coming before TALLYMAN, or TALLYMAN before the guardian.
//
// It deliberately checks the documents rather than the code: the code is covered,
// and the failure this exists to catch is somebody rewriting §2.12 back.
const assert = require('node:assert/strict'), fs = require('node:fs');

const script = fs.readFileSync('docs/STORY_SCRIPT.md', 'utf8');
const heads = script.split('\n').filter(l => l.startsWith('### 2.'));
const at = (re) => {
  const i = heads.findIndex(h => re.test(h));
  assert(i >= 0, `chapter one has no section matching ${re}`);
  return i;
};

const forge = at(/^### 2\.\d+ The forging/);
const sage = at(/maintenance door and TALLYMAN/);
const chime = at(/The Chime/);
const nullfang = at(/^### 2\.\d+ NULLFANG/);

assert(forge < chime, 'the blade is forged before CHIME — the construct is the first post-forge objective');
assert(chime < sage, 'CHIME is silenced before the quarry maintenance ring opens to TALLYMAN');
assert(sage < nullfang, 'TALLYMAN is purified before NULLFANG, as the enclosure ward requires');

// TALLYMAN confirms the command network after CHIME is already silent. It must
// never send the player backwards to a construct the route already cleared.
const sageBody = script.split('\n### ')[sage + 1] || '';
assert.match(sageBody, /bell wrote the command back/,
  'TALLYMAN must confirm what CHIME was doing');
assert.doesNotMatch(sageBody, /Take the climb above the meadow|Silence that bell/,
  'TALLYMAN must not send the player back to an already-silenced CHIME');
assert.match(sageBody, /maintenance door|quarry/i,
  'the sage is reached through the quarry maintenance door, not a grotto behind the lair');

// The old geography, in the words it used to be written in. If either comes back,
// the script has been reverted and the pages drawn from it will be wrong again.
assert(!/Behind the lair: a grotto with a bench/.test(script),
  'the sage is no longer reached from behind NULLFANG\'s lair');

// And the settled order is recorded where the comic sessions look for it.
for (const doc of ['docs/COMIC_PARITY_AUDIT.md', 'docs/MANHUA.md']) {
  assert.match(fs.readFileSync(doc, 'utf8'), /THE ROUTE RULING/,
    `${doc} must carry the route ruling the pages are drawn against`);
}

// The shipped rewards keep their own conditions; chronology is supplied by the
// route above, not by relabelling old draft pages.
const chapters = JSON.parse(fs.readFileSync('assets/manhua/chapters.json', 'utf8')).chapters;
const byId = Object.fromEntries(chapters.map(c => [c.id, c]));
assert.deepEqual(byId['chapter-one-sage'].unlock, ['first-sage'],
  'the sage episode is earned by the sage alone — it happens before the bell');
assert.deepEqual(byId['chapter-one-guardian'].unlock.slice().sort(),
  ['chime-silenced', 'first-sage', 'nullfang-freed'].sort(),
  'the guardian episode needs the whole route behind it');

console.log('PASS script-route: forge < CHIME < TALLYMAN < NULLFANG in the script, TALLYMAN does not send the player backwards, and reward unlocks match');
