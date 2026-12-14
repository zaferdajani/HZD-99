// The suite. Every one of these harnesses started life as the answer to a
// specific "is this actually working?" — and every one of them has caught at
// least one thing that reading the code did not. They all drive the REAL build
// in a real browser; none of them tests a copy of the logic.
//
//   node tests/run.cjs            everything
//   node tests/run.cjs saw cues   just those
//
// A local server must be serving THIS checkout's root on :8220 —
//   npx http-server -p 8220 -s &
// and the runner proves it is this checkout before trusting it (see
// servedCheck below): a different build on the port refuses the run.
const { execFileSync, spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const identity = require('./served-identity.cjs');

// THE SERVER DIES. Not sometimes — regularly, mid-suite, and every time it
// does, a dozen harnesses report ERR_CONNECTION_REFUSED and the run reads as
// a code failure when it is an infrastructure one. So the runner OWNS the
// server now: before every harness it checks :8220 and revives it if it has
// gone, which turns "restart the server and rerun" from a human chore into a
// line of code.
// (TEST_PORT, as every harness reads it: a worktree serving itself on its own port is checked and
// revived THERE — the runner used to ask :8220 whatever the harnesses were pointed at)
const SUITE_PORT = +(process.env.TEST_PORT || 8220);
if (!process.env.SERVED_BASE && SUITE_PORT !== 8220) process.env.SERVED_BASE = 'http://127.0.0.1:' + SUITE_PORT + '/';
function ensureServer() {
  try {
    execFileSync('curl', ['--noproxy', '*', '-fs', '-o', require('os').devNull, '-m', '2', 'http://127.0.0.1:' + SUITE_PORT + '/index.html'], { stdio: 'ignore' });
    return;
  } catch (e) { /* dead or never started */ }
  const child = spawn(process.execPath, [path.join(__dirname, 'serve.cjs')],
    { cwd: path.join(__dirname, '..'), detached: true, windowsHide: true, stdio: 'ignore' });
  child.unref();
  for (let attempt = 0; attempt < 20; attempt++) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
    try {
      execFileSync('curl', ['--noproxy', '*', '-fs', '-o', require('os').devNull, '-m', '2', 'http://127.0.0.1:' + SUITE_PORT + '/index.html'], { stdio: 'ignore' });
      return;
    } catch (_) { /* wait for the local server */ }
  }
  throw new Error('Local test server failed to start on 127.0.0.1:' + SUITE_PORT);
}

// ...AND A LIVE SERVER IS NOT NECESSARILY OURS. ensureServer() only asks
// "does something answer"; several worktrees and sessions serve on :8220, so
// "something" can be another checkout's build, and every browser harness
// would then pass or fail about code that is not this code (audit QA-04).
// The first check pins the build: this checkout's pages and a few loose
// assets, hashed from disk, must be byte-identical to what is served. Every
// later check compares against that SAME snapshot, not against disk again —
// a rebuild of these very pages mid-run changes disk and server together and
// would otherwise look consistent while half the suite tested one build and
// half another. SERVED_IDENTITY_EXPECT=<snapshot.json> supplies the pin from
// outside (tools/studio/audit.py pins once for its whole multi-run audit).
let SNAP = null, SNAP_FILE = null;
function dropSnapshot() {
  if (SNAP_FILE && !process.env.SERVED_IDENTITY_EXPECT) { try { fs.rmSync(path.dirname(SNAP_FILE), { recursive: true }); } catch (e) {} }
}
function servedCheck(when) {
  if (!SNAP) {
    SNAP_FILE = process.env.SERVED_IDENTITY_EXPECT || null;
    if (SNAP_FILE) SNAP = JSON.parse(fs.readFileSync(SNAP_FILE, 'utf8'));
    else {
      SNAP = identity.diskSnapshot();
      SNAP_FILE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'served-identity-')), 'snapshot.json');
      fs.writeFileSync(SNAP_FILE, JSON.stringify(SNAP));
    }
  }
  // a child process because the check is async (http) and this loop is not;
  // it costs ~0.1 s against harnesses that take tens of seconds
  const r = spawnSync(process.execPath, [path.join(__dirname, 'served-identity.cjs'), '--expect', SNAP_FILE, '--json'],
    { encoding: 'utf8', timeout: 60000, maxBuffer: 10 * 1024 * 1024 });
  let res = null; try { res = JSON.parse(r.stdout); } catch (e) { /* reported below */ }
  if (r.status === 0 && res && res.ok) return true;
  if (!res) { console.error('SERVED BUILD UNVERIFIED ' + when + ': ' + (r.stderr || (r.error && r.error.message) || 'no result')); return false; }
  let cause = '';
  try {
    const now = identity.diskSnapshot(SNAP.root);
    const moved = Object.keys(SNAP.files).filter(p => !now.files[p] || now.files[p].sha256 !== SNAP.files[p].sha256);
    cause = moved.length ? '\n  this checkout\'s own files changed on disk since the build was pinned: ' + moved.join(', ')
      + ' (someone rebuilt it during the run)' : '';
  } catch (e) { /* the report above already says what differs */ }
  console.error(identity.report(res, when) + cause);
  return false;
}

const SUITE = [
  ['review-artifact-integrity-contract', 'review branches retain complete source and all four generated HTML variants before remote hash readback', {noBrowser:true}],
  ['studio-authority-contract', 'active studio and rebuild handoff preserve canonical first-kingdom order, eye trails and TALONHOST sword purification', {noBrowser:true}],
  ['quest-payment-contract', 'quest hand-ins persist rewards, items and unique rewards atomically', {noBrowser:true}],
  ['alpha-bow-persist-contract', 'Alpha covenant ceremony persists once per save', {noBrowser:true}],
  ['talon-eye-contract', 'TALONHOST maps every authored eye cell into guardian-purple finite trail authority', {noBrowser:true}],
  ['talon-reader-latency-contract', 'TALONHOST reader decisions use only the 250 ms delayed boss snapshot', {noBrowser:true}],
  ['alpha-order-contract', 'optional Alpha is offered only after NULLFANG and its physical den gate enforces the lead', {noBrowser:true}],
  ['landing-release-contract', 'production URLs hide the studio Landing Points tool; the QA harness opts in explicitly', {noBrowser:true}],
  ['landing-story-order-contract', 'Landing Points follows CHIME to TALLYMAN to NULLFANG, then offers optional Alpha', {noBrowser:true}],
  ['combat-impact-contract', 'armor, protected contacts, charged weight and bounded combat ledger', {noBrowser:true}],
  ['combat-impact-browser', 'rendered hit flash and finite hardware particles, charged weight, equipped stats and ledger export'],
  ['purification-controls', 'mobile hold/cancel, focus-loss safety and restored save'],
  ['purification', 'deliberate guardian rescue hold, cancellation, choreography and protected rewards'],
  ['combat-impact-input', 'real keyboard tap and held charge through the normal game loop in a staged arena'],
  ['wrist-release', 'supplied Ratchet reaction, real contact, skip, saved interruption and unchanged rewards'],
  ['repair-browser', 'Ratchet drag controls, page reload and interrupted boot in the assembled game'],
  ['repair-lifecycle', 'Ratchet puzzle, interrupted visits, saved placements and story reward handoff', {noBrowser:true}],
  ['lion-studio', 'Nullfang motion clocks, planted gait, attack cadence and creature cue ownership'],
  ['lion-motion', 'Nullfang in the real loop: the filmed turn, committed launches, one spot and one colour across takes, the shader effects layer'],
  ['boss-hitfeel', 'all thirteen bosses: a blow in any opening steps them back, never moves a wind-up, always rings, flashes and throws scrap; and each one\'s blow freezes, lights and throws her', { timeout: 900000 }],
  ['first-foe', 'her first fight can be won: the opening\'s first machine stands on level ground and keeps to it, stings at full health, and at two cores loses its sting but can still be hit and broken — desktop and phone size', { timeout: 300000 }],
  ['gear-how', 'the Inventory points at Gear and the Gear key goes there; Gear lists her blades (Enter equips one she owns), each suit a guardian left her (Enter wears it, again takes it off), and every part she has says the key that uses it in her own bindings'],
  ['alpha-run', 'the road to the Wolf King: the den\'s mouth opens onto the Run and the Run onto his floor, and back; at least six wolves posted along it; three hulks and a tooth-pit; she crosses on her feet and a plain jump; a wolf comes over a hulk after her; his arena is untouched'],
  ['pure-gift', 'a purified machine gives something back: the first gives a core she keeps; each one after says the count and how many to the next gift; the ladder pays again at 3 and 6; nothing pays twice; the word is purify in five languages'],
  ['ring-pads', 'rings stand on level ground and apart; no deck hangs over ground that rose under it (the first-jump step and the den table stay); the teeth close the picture and set her down where she last stood, never back in from the top; the Alpha climbs its own arena'],
  ['ring-wake', 'a ring a fight opens stands dark and refuses her; with the fight won it is woken once in front of her with her controls held and its field rising; the save remembers; a finished keeper\'s chamber is not offered again; the comic that replayed the purification is library-only'],
  ['shop-ask', 'the shop opens as a question; a mashed key on it buys nothing; the shelf marks Ratchet\'s pick with a reason; a first purse does not buy the shelf; a guardian that goes pays scrap'],
  ['turn-roar', 'GRAVEHORN turns through three-quarter and head-on plates, never edge-on, keeping his height and his feet; at the first meeting NULLFANG lands, roars and the roar holds her for about a second; on his ledge he dives at once when she stands under it or strikes him, with the full warning'],
  ['map-read', 'the map charts each room as its cavity, finer than a tile and soft-edged, with walls that wander; YOU ARE HERE covers a real patch of screen at any zoom; the errand\'s room wears a gold mark'],
  ['fired-art', 'each of the seven agents wears its own eight plates in its own chamber at one size in both drawings, no two alike, with nothing drawn round an infected one, and a chamber with no set keeps the shared one; a deck is an opaque object plate in the city, the caves and the Conduits and never in an interior or NOSTOS; a beaten cat plays its filmed fold to the last cell; the Oracle rests and speaks through his own plates'],
  ['agent-rig', 'an agent posed from one sheet of parts: every move a whole body at the plates\' size with its feet on the floor, no frame jumps between moves and settled within half a second, the wind-up said in light, purified by going blue; and THE MIX that ships: standing, walking and the way into every big pose are the rig, the pose once reached is its fired plate faded in over it, with a whole body in every frame'],
  ['pod-door', 'in every room of both builds a save pod is clear of every door its room can ever have and of every other thing she can interact with; on the Alpha road and in the Oracle corridor rest and enter are two places'],
  ['voice-heard', 'the Alpha howl is the loudest thing in the room and mostly above 400 Hz, every move he makes is as loud as her own hit, every guardian wind-up cue and roar clears the same floor without clipping, the score steps back under a roar and returns; a dead stream is rebuilt, a stream that keeps dying hands over, a suspended audio context is woken'],
  ['panel-continuity', 'every comic panel that plays before the blade is forged is declared empty-handed against the md5 of the picture that was looked at; the corridor meeting draws NULLFANG from his own gunmetal panel'],
  ['media-container', 'no shipped track or film is a fragmented MP4 and every one carries its index before its data, so a phone player starts it at once, seeks it and loops it; every track the game can ask for is on disk in that form'],
  ['sharp', 'a projectile that wears a sprite hurts along its whole drawn length: the eagle feather, the void lance and the ice shard are drawn, measured off the pixels and set against where they hurt, at the tip and the tail and not beside; a plain round shot is unchanged'],
  ['no-rim-baked', 'no keyed character plate carries a cyan rim on its outer edge that its inside does not have: the cheetah, the guard and the roster sheet stay clean, and what is cyan by design is still cyan'],
  ['no-body-light', 'no light round a body: every boss after the rhino, and the rhino, drawn at rest and in its strikes, adds no light round its body (a wind-up wears its chakra, by the owner\'s order of 2026-11-20), and a roar draws no ring round the one roaring'],
  ['boss-handoff', 'a hand-off never leaves her in reach and no fight opens free (the playtest, 2026-12-03): every woken guardian is a wall she cannot walk into and its body holds its blow for the first beat, its wake is framed on screen, GRAVEHORN\'s phase two throws her clear (>= 300 px) and waits, the Wolf King answers her first blow and comes for her when she stands off, NULLFANG has the HP his file says (612 on Normal, the number the ladder measured), and her blink never fades her into the leaves', { timeout: 600000 }],
  ['gh-read', 'GRAVEHORN\'s fight reads (the playtest, 2026-12-03): the charge and the horn missile each have their own tell (head down and scraping, rock dust, the flame along his back / head reared, the flame at the horn), the horn in flight is seen and cuts where it is drawn, he never stands in the ring\'s frame, she is never left inside him, and both of them are on the screen all fight', { timeout: 900000 }],
  ['no-comic-fx', 'a hit and a dash look like a game, not a comic panel: no white-out or action lines over the fight, the edges darken toward the blow, no speed lines across the screen, no ring round her when hit'],
  ['palm-ledges', 'the meadow\'s ledges are small palms: every run in A4, A1, A2, A8 drawn as palms (never the old slab), the crown\'s level top where her feet stand, spanning the run, every trunk down to the ground, no lawn along a crown'],
  ['insects', 'the small life of a place: butterflies in the meadow, dragonflies over the swamp, moths in caves, none indoors; small, flying in the open air, away from her, touching nothing; the art archived and credited'],
  ['grass', 'the grass is the painted CC0 card, archived and credited; it bends away under her and under a walker and springs back; a frame of it costs well under 2 ms and the low tier draws fewer columns'],
  ['ground-seamless', 'one ground body under one surface, measured on the finished frame at phone size in W2 and the meadow: the body\'s top follows the curve with no stair step or block, no backdrop shows under the surface, the grass thins into the soil instead of stopping on a line, and no grass in any room is rooted a tile under the surface'],
  ['kingdom-ground', 'every kingdom stands on shaped ground (owner, 2026-11-30): in every room of the robot game, measured on the baked ground, no straight run over 96 px and no square corner on the walkable surface, no floating deck that is not the way up and every deck that stays stands on a stem, a painted body with grain, its own fringe, and a swell', { timeout: 420000 }],
  ['palm-trunk','every palm trunk in every meadow room is one body: followed row by row from its foot to its crown, its two edges never jump the same way (no offset piece set on the piece under it), and a long trunk runs straight along its middle'],
  ['marble-glint', 'the raw marble shines from a screen away on a phone: a good part of the stone changes over three seconds (the glint, the breathing glow, the twinkle), and the frame with and without it differs only on the stone itself, with no light laid round it: no ring, halo or outline'],
  ['pod-strike', 'her blows fill the volt ring (every machine kind struck pays volts), and a save pod she strikes is a pod she uses: in every room of both builds one blow at it rests her, fills cores and volts, saves there and says so; not with a hostile beside it, and not when the blow lands on a machine'],
  ['qual-default', 'a new player starts on the LOW tier on a phone and a desktop and stays there; his own pick of a tier or of auto is remembered, and an older save the adaptor wrote auto into comes back on low'],
  ['glaciere-perch', 'GLACIERE ON THE ICE (owner, 2026-12-03: "