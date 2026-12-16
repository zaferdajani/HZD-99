const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const handoff = read('docs/handoff/REBUILD_PROMPT.md');
const pipeline = read('docs/studio/PIPELINE.md');
const roles = JSON.parse(read('docs/studio/roles.json'));
const mission = read('docs/studio/roles/mission-director.md');
const game = read('js/game.js');
const talon = read('js/talon.js');
const squash = text => text.replace(/\s+/g, ' ');

const order = 'GRAVEHORN → raw marble → forge → CHIME → TALLYMAN → NULLFANG';
assert(handoff.includes('GRAVEHORN → CHIME → TALLYMAN → NULLFANG'), 'rebuild handoff must preserve the established encounter spine');
assert(handoff.includes('optional post-NULLFANG side quest: **THE ALPHA**'), 'walkthrough must put Alpha after NULLFANG');
assert(!handoff.includes('**CHIME** → (THE ALPHA, optional) →'), 'obsolete pre-agent Alpha walkthrough returned');
assert(!handoff.includes('Wolf Grounds (A10: THE ALPHA) → the bell'), 'obsolete pre-CHIME Alpha room order returned');

const missionRole = roles.find(role => role.id === 'mission-director');
assert(missionRole, 'mission-director role missing');
for (const [name, text] of [['pipeline', pipeline], ['roles', missionRole.mandate], ['mission role', mission]]) {
  assert(squash(text).includes(order), `${name} must preserve the canonical first-kingdom order`);
  assert(/post-NULLFANG optional Alpha|optional post-NULLFANG Alpha/.test(squash(text)), `${name} must make Alpha a post-NULLFANG side quest`);
}

assert(handoff.includes('1.125–1.875 seconds'), 'finite infection-eye lifetime missing from rebuild handoff');
assert(handoff.includes('Reduced-motion keeps the eye glow but emits no smoke'), 'reduced-motion eye behavior missing');
assert(/Do \*\*not\*\* use\s+`purify_brood\.mp4`/.test(handoff), 'legacy TALONHOST film warning missing');
assert(!/brood:\s*'assets\/video\/purify_brood\.mp4'/.test(game), 'retired TALONHOST film must not be registered');
assert(!/FILM_GALLERY\s*=\s*\[[^\]]*'brood'/.test(game), 'retired TALONHOST film must not appear in gallery');
assert(!talon.includes('lays her paw on it'), 'paw-touch purification comment is noncanonical');

console.log('PASS studio authority: canon order, post-NULLFANG Alpha, finite infection eyes and sword-only TALONHOST purification');
