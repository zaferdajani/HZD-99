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
  ['language-root-contract', 'language changes keep the document language, direction and canvas name synchronized', {noBrowser:true}],
  ['review-artifact-integrity-contract', 'review branches retain complete source and all four generated HTML variants before remote hash readback', {noBrowser:true}],
  ['studio-authority-contract', 'active studio and rebuild handoff preserve canonical first-kingdom order, eye trails and TALONHOST sword purification', {noBrowser:true}],
  ['story-authority-contract', 'human story order matches runtime and all five manhwa locales use purification terminology', {noBrowser:true}],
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
  ['glaciere-perch', 'GLACIERE ON THE ICE (owner, 2026-12-03: "flying like a floating leaflet"): D3 is wider with five perches and framed zoomed out; a real player climbs every perch with plain jumps; the jets and the claw reach her; in a long fight her hooves are on the ice whenever she is not mid-jump, every jump crouches first and lands after, nothing but her weight moves her in the air, she casts from perches, nothing three times running, every tell plays its frames; the snowstorm slows only inside its band and leaves a lane; the thunderbolt lands once in its marked column; her body hurts only in the charge'],
  ['glaciere-thunder', 'phase-two thunderbolt: fixed readable footprint, actual dodge/hit, recovery and recorded cues without score interruption'],
  ['boss-vfx', 'the bosses\' attacks are generated effects: every strip on disk with its master clip and credited, every one asked for by an attack, every one loads, and the agent\'s bolt, pillar, staff cut and ground wave draw their strips'],
  ['boss-ladder', 'the rhino is the floor and the kingdom climbs: five player bots fight every chapter-one boss at a human reaction time; nothing after the rhino falls to the masher, to bouncing on its back or to healing between trades, each costs a skilled player more than the rhino did and is open less, rhino -> NULLFANG -> the Wolf King -> the agent never gets easier, and NULLFANG is open the least; the Hum\'s three lose to no blind bot, fall to the reader, are open less than the rhino, and VENOMSPIRE is the hardest of them', { timeout: 3600000 }],
  // the owner's iPad pass of 2026-11-27
  ['arena-ground', 'every boss arena, framed 15% in from fitting it whole, has its own ground carried down to the frame\'s foot: no backdrop under the floor, and what is there is rock with grain, not a flat fill', { timeout: 420000 }],
  ['roar-hold', 'NULLFANG\'s roar holds her still where she stands — the meeting, caught in the air, on a palm\'s crown in his fight, the break\'s big roar, the wake — not a pixel of travel, the frame neither shaken nor bent, and then she is hers again', { timeout: 300000 }],
  ['howl-pace', 'the road\'s howl comes once a room and then every 20-40 s, never within 14 s of another; in the fight the pack\'s call and the fury play the recorded howl, the loudest thing in the room on a phone', { timeout: 420000 }],
  ['alpha-reach', 'the Wolf King begins no move that cannot reach her: the roar\'s shockwave, the claw and the bite, the leap and the fury\'s pounces, the rend, each only from inside its reach; he still uses them all and walks to her when she stands off', { timeout: 300000 }],
  ['juice',     'every enemy and boss of every kingdom answers a blow in its own material (a flash in its own tint, a stagger, hit-stop on a heavy blow, debris of its stuff, its OWN recorded hit, 2+ takes, heard over the score) and falls in it (its own recorded death, break or binding, its own debris, never a white flash), its wind-up is a recording; her step, landing and dash on every dry surface are that ground recorded and kick it up. Prints the table of gaps first', { timeout: 900000 }],
  ['fight-foley', 'the Alpha\'s fight and a pack fight are recorded wolves, steel, cloth and feet: no oscillator or synth noise in any sound they make, her jump, landing and blade and his howl and leap all heard, no take missing', { timeout: 420000 }],
  ['ground-fx', 'what runs along the floor runs on it: the agent\'s fire waves and ember ring, the Wolf King\'s rends and NULLFANG\'s shocks ride the surface over a rolling meadow, and every generated floor strip is drawn lying along the curve', { timeout: 300000 }],
  ['foe-bar', 'every boss and every agent fight draws the health bar with its foe\'s name, its lit length its share, and a blow shortens it', { timeout: 420000 }],
  ['hit-count', 'a chapter-one guardian falls to fewer blows (the owner asked for a stronger sword, 2026-11-27) and never to a handful: the rhino, CHIME, the agent, the Wolf King and NULLFANG each within its band, measured with the ladder\'s skilled bots', { timeout: 1800000 }],
  ['slow-line', 'on a slow line the room she is in comes first: a phone that does not report its connection fetches only what is near, the preloader never puts more than three sheets on the wire, and the waking scene holds its black until its pictures are in'],
  ['touch-wake', 'on a phone, both builds: a page opened without focus, or that lost it to the address bar, still answers the first tap; a hidden page stays suspended'],
  ['rotate', 'on a phone, both builds: opened upright it asks to be turned, turned it brings the game up and a tap reaches it, upright and round again it follows every time, and opened in landscape it never asks'],
  ['archive-clean', 'only the art he agreed on and the game uses is kept: nothing refused, superseded, trial, draft, before or review under assets/, and no comic page the game never shows', {noBrowser:true}],
  ['site-size', 'the published site (what _config.yml leaves for Pages\' Jekyll build) is under its budget and far under GitHub\'s 1 GB, the archive and the studio folders are not in it, every published asset is named by what the site runs, and both publishers ship the same tree', {noBrowser:true}],
  ['weapon-canon','every image of her weapon is made from the crystal sword plates: each weapon-tier art key is registered as canon (with its crystal reference and job) or in a queue that only shrinks', {noBrowser:true}],
  ['ledger', 'the rules file opens with what the owner has had to repeat, each row with a count, his words and a harness or skill that exists, worst first; the correction procedure is there; the file stays under 160 lines and every section that was moved out is where the index says'],
  ['gravehorn-ground', 'GRAVEHORN\'s floor runs to the back wall and the stone stands at the end of it; standing at the stone (or anywhere) is no place to sit the fight out; the stone does not break while he lives; a real win is recorded; the save where the marble was taken mid-fight is put right, and the saves where it was not are left alone', { timeout: 420000 }],
  ['cheetah-hunt', 'the cheetahs hunt like cheetahs: watched, it holds; unwatched, it creeps in at a walk; its patience runs out; inside sprinting distance it runs at more than twice its patrol; overshooting, it skids; no warning is shortened and the winded window stands; ON GUARD — it backs up facing her and never walks with its back to her, its stride running backwards; the leaping cat keeps the same guard; the wolves are untouched', { timeout: 300000 }],
  ['seam-backdrop', 'the frame she crosses a shaft\'s line is a frame like any other: the picture above the seam changes no more than on the frames round it (and several times as much with the neighbour\'s backdrop switched off), no canvas is read back for 0.6 s after the line, and the room she leaves had its neighbour-fringe grown before she left', { timeout: 300000 }],
  ['sword-edge', 'a blade out-reaches a paw and its charged cut is its own: the single blade\'s far edge is a quarter past the claws\' on the jab and the finisher, the joined blade past that, the drawn cut scaled out with it; held and let go the single blade throws the crescent — more than twice the burst\'s radius, each thing in its line once, nothing behind her, stopped by a wall — and the claws\' charge is still the burst', { timeout: 300000 }],
  ['marble-seat', 'the raw marble stands on the quarry floor under it (it hung 18-23 px over a hollow), she stands beside it at its base, the charged claw takes it from there, and the stump is on the same ground', { timeout: 300000 }],
  ['boss-skill', 'a guardian is a test of skill, measured by three bots on the real build: one that only presses ATTACK and one that bounces on its back both LOSE to the Wolf King, the one that reads its wind-ups WINS in a real fight with cores to spare — and winning it means having been shown the howl, the rend, the leap, the roar, claw and bite, the spring and the fury\'s chained pounces; and GRAVEHORN beats the same two — his toss is not turned by a mash, and struck from above he bucks', { timeout: 900000 }],
  ['ring-gate', 'every door is a machine ring, and the errand points at its own: each walk-in passage of the chapter stands its fired ring in the cast\'s plane and the ring owns the picture there; each plate\'s hole re-measured matches the table and the live field shows through it and nowhere else; the Wolf King\'s door is the fanged ring; a buried ring is dead until the rubble breaks; no outline pass exists; from the meadow the route\'s next step, followed room by room, arrives at the keeper, pointed at, through the gold ring; nothing is pointed at mid-conversation', { timeout: 300000 }],
  ['bound-cue', 'a machine she can free says so: with the blade every bound body wears a marker (none without it, none once freed), the prompt is offered at the edge of the body that is drawn and names her own control, and the press frees it from there — the pack in the meadow and the cave', { timeout: 300000 }],
  ['decode-ahead', 'art is decoded before it is drawn: a sheet arrives with its pixels made off the main thread (first draw a fraction of a cold one, same picture), far-room art is decoded when she comes within a door, the memory ceiling holds and a closed sheet still draws, the packaged app\'s rooms are ready moments after entry, and the brightness probe reads the canvas back a sixth as often', { timeout: 300000 }],
  ['plunge', 'the way down: a down-strike thrown at any point of a jump reaches the floor, the meadow\'s hatch opens in one strike (or DOWN + ATTACK standing on it) and drops her into the room below, the room points at it while the marble is the errand, the buried mouth leads on to the cave — and the dive is drawn as a dive in every weapon form: its own strip, a blue meteor on the way down, blue back up where it lands, never the slash\'s rake', { timeout: 300000 }],
  ['boss-fx', 'the five sages after NULLFANG and the micro-bosses: every wind-up gathers light for as long as it runs, every strike that follows fires an effect at the body, a walker\'s hard landing goes through the ground, and nothing is drawn wider than the body', { timeout: 900000 }],
  ['alpha-kit', 'the Wolf King\'s own moves: the rend runs the ground and is jumped, the fury follows the midpoint and throws without hurting, a fury leap\'s quake is painted where it lands, and every old move wears an effect and a sound', { timeout: 420000 }],
  ['wolf-mind', 'the wild pack has a mind: out of sight it rests together (sits, sniffs, prowls a little); she comes into sight and the first wolf looks, barks, and the pack looks too; the snarl, a stand at bay and a feint that stops short before any bite; spread round her; one tell at a time; still lands its bites; a blow sends it back facing her, badly hurt it pants; the last one bays; every state its own strip; her small wolf looks, dances and feints before it bites, and bites a little', { timeout: 300000 }],
  ['wolf-hunt', 'a pack wolf hunts: threat display, charge, stalk, a bite from the distance its lunge covers, the bite held and thrashed, at bay at a ledge, the roll under her finisher — tell and opening unchanged', { timeout: 420000 }],
  ['solid-enemies', 'she cannot walk through a hostile body: it stops her at its drawn edge, she can jump it, bound machines do not block, and a pounce still lands', { timeout: 420000 }],
  ['solid-bodies', 'a machine keeps its pigment under the room\'s light, its cut-out has no window through it, and ground effects follow the terrain'],
  ['ios-ready', 'the Xcode project, icon and privacy manifest meet the App Store\'s checks; every Ogg has an AAC copy and an iPhone is handed it'],
  ['story-opening', 'survivor histories and earned Sage/CHIME route', {noBrowser:true}],
  ['story-order', 'the story sheet walked through the real build: beat order, gates, named things, migration'],
  ['hum-world', 'the Hum (kingdom 6): every room loads, named in five languages, on shaped ground; the ring in wakes only after GLACIERE and NOSTOS has none; her own body walks F1 to F5; the widow\'s far side waits for SMOKER; the door to SMOKER needs both hive seals; the hollow wall holds while the sage fights; the Nest waits for the Hum, with no circle'],
  ['caves-ch1', 'every chapter-one cave pays something of its own; early finds remembered; a rescue never looks like a kill'],
  ['survey-a7', "Ratchet's shaft errand is finished by reading the A7 survey, not by entering the room; early reads remembered; old saves keep what they earned"],
  ['den-gate', "the lion's den and the bell, every entrance, dash/jump bypass and save/load, before and after their milestones"],
  ['comic-rewards', 'saved milestone slideshows, updates, accessibility and failure recovery'],
  ['story-battery', 'unique workshop battery and legacy save compatibility'],
  ['story-rescue', 'recoverable machines and persistent cleansing'],
  ['story-meeting', 'the first meeting takes nothing from her, and gives her controls back as he turns to go'],
  ['first-sage-route', 'pre-guardian route through quarry maintenance passage'],
  ['script-route', 'the story script draws the route the game plays', {noBrowser:true}],
  ['guardian-break', "comic page 29: NULLFANG's break is heard from the lair and the bell writes the order back — once, inside its window, no body shown, no core, no input taken"],
  ['sage-quiet', "comic page 26: the sage's promise closes its end of the network"],
  ['mobile-platform', 'the shipped touch recognizer and the two-state pause, in both built pages'],
  ['gesture-input', 'the picture answers taps and swipes, and nothing the controller owns changes'],
  ['input-contract', 'one struct the game reads: the devices unchanged, and a struct alone can play'],
  ['winch-integration', 'modular yard machine and persistent cleansing'],
  ['winch-purpose', 'the jammed winch arm blocks the road, every strike knocks scrap she collects, the burst lifts the arm; reloads and NOSTOS unaffected'],
  ['manhwa-reader', 'revised illustrated edition and complete written opening'],
  ['panels', 'approved manhwa crops at story moments: once, safe, readable, skippable, replayable'],
  ['entrance-integration', 'painted entrances share world anchors without duplicate mouth overlays'],
  ['hero-cache-regression', 'third-hit cached sheet geometry and supplied idle in every mood'],
  ['scratch-visual', 'pixel-measured cyan scratch reach, mirroring and fading recovery'],
  ['scratch-reach', 'scratch contact boundary, facing and non-damaging recovery wake', { noBrowser: true }],
  ['hero-move-coverage', 'actual renderer coverage for movement, aerial attacks, reactions and departure'],
  ['hero-feedback', 'haptic device routing and duplicate pulse suppression', { noBrowser: true }],
  ['hero-delivery', 'source provenance, frame gutters, scale and floor registration', { noBrowser: true }],
  ['hero-frame-alpha', 'discrete sprites never blend into doubled silhouettes', { noBrowser: true }],
  ['hero-alpha', 'original transparent artwork retains its dark visor', { noBrowser: true }],
  ['tutorial-controller', 'complete production tutorial, contextual locks and transition recovery', { noBrowser: true }],
  ['offline-release', 'scoped version cache, media seeking and storage-denied fallback', { noBrowser: true }],
  ['release-polish', 'cold artwork, actual screen scale, camera, input edges, workshop and movies'],
  ['chapter-one', 'one earned rescue, quarry, forge and sage save chain'],
  ['sage-specials', 'charged attacks obey purification and protected-target rules', { noBrowser: true }],
  ['tutorial-clarity', 'one contextual action, one marker and saved lesson continuity', { noBrowser: true }],
  ['story-progression', 'battery, earned forge and sage/weapon story ordering', { noBrowser: true }],
  ['input-focus', 'focus loss clears input and cancelled touches cannot fire', { noBrowser: true }],
  ['voice-handoff', 'foreground voice ownership across actions and charge', { noBrowser: true }],
  ['desktop-protocol', 'desktop local origin, media streaming and path confinement', { noBrowser: true }],
  ['cave-passage', 'real cave traversal and reciprocal gate walks'],
  ['cave-ground', 'overhead pockets never become cave floor', { noBrowser: true }],
  ['seam-route', 'Seam onward route, quest order and anchored doors', { noBrowser: true }],
  ['b4-wall-migration-contract', 'an old save that broke TALONHOST\'s former B4 wall keeps the corresponding Aerie route open after widening, reload and repeated migration', { noBrowser: true }],
  ['shadow-ground', 'contact shadows follow real terrain and platforms', { noBrowser: true }],
  ['visual-depth', 'alpha-safe scenery tint, fixed architecture and low-tier light'],
  ['dialogue-audio', 'story voice priority, text-matched NPC lines and asynchronous cancellation', { noBrowser: true }],
  ['weapons', 'sword ownership, migration, permanent dual mode and real charged input', { noBrowser: true }],
  ['gear', 'physical equipment progression, saved loadout and input geometry', { noBrowser: true }],
  ['motion-sampling', 'static clips rejected and full action windows retained', { noBrowser: true }],
  ['combo-routing', 'real player inputs select jab, cross, uppercut and the charged burst', { noBrowser: true }],
  ['regress',   'boots both builds, walks every room in ROOMS, watches for page errors'],
  ['wake',      'the opening: film, waking floor, move -> jump -> gates -> straight into Ratchet\'s booth'],
  ['wake-room', 'the wake, played: a new game opens black in the Sleep Storage with her in the Cradle; the bulb breaks, the surge runs into the chair, its gauge fills green (recordings, generated pictures), her eyes open and the black lifts; STAND and UNPLUG are one word each beside the picture of her own key or button and answer on keyboard, PlayStation and Xbox pads and the phone; she stands on the ground; either edge takes her out of the door in the road\'s background; the five wake panels are gone'],
  ['lesson',    'every power teaches itself and completes on real use: its card, its lesson in the room she is in, learned (and saved) the moment she does it, gone after its tick, never taught twice — not after a dash through the door before the tick ends, not after a reload'],
  ['nodes',     'all eight Mind Nodes open a puzzle and pay out'],
  ['memnode-retry', 'copying the lights never answers, and a miss at a Mind Node asks again instead of ejecting her'],
  ['denfloor', 'the den stands on one floor — her, the tinker and the table — and a door is a two-second run'],
  ['cadence', 'chapter one never goes flat: every room on the critical path gives her something she has not met, and a breath has to be earned'],
  ['glimpse', 'NULLFANG is seen before he is met: a head at the edge of the frame past the gates, one roar, gone east — once, and it takes nothing from her'],
  ['pet-motion', 'a freed guardian moves like itself: no answer tips, squashes or lifts its picture, the lion roars his own take, and no bloom, ring or halo rings a purified body'],
  ['fight-seal', 'no running from a fight: every boss room\'s rings sleep while the boss fights and wake when it is purified; the howl\'s shove is a braced skid, never a walk she did not ask for'],
  ['pack-call', 'the pack answers her: the Alpha\'s yield puts THE PACK on her wheel; cast, one wolf comes in on its feet, hunts and bites what hunts her for ten seconds, never touches her, and lopes off'],
  ['alpha-bow', 'the yielded Alpha backs off with its face to her and bows (its filmed yield); three of the pack come in behind it, face her and go down together; once per save'],
  ['wolf-mount', 'THE WOLF MOUNT: she rides the Alpha she calls, the size she calls him, drawn from whole-rider filmed strips only; the Tinker\'s harness (the called Alpha downs three machines) then the ride on his shelf; on his back she runs faster and leaps higher, claws with the drawn reach, lunges, howls a short stagger (recorded); blows drain him, and spent he sets her on her feet and lopes off'],
  ['alpha-call', 'CALL THE ALPHA: from that rung the call brings the Alpha himself, at the boss\'s own size, fighting with his filmed claw (and his howl once bought); he never hurts her, she keeps her own attacks and charge, he stays and leaves, the call waits'],
  ['pack-follow', 'her called wolf comes with her: off a side edge, down a shaft, up a shaft, through a ring gate, and the called Alpha too, it arrives beside her on ground with the seconds it had left and no second howl; a respawn brings none, a wolf loping off is not brought', { timeout: 300000 }],
  ['pack-bite', 'her wolf\'s bite hurts: real cave cats in their rooms go down in 4-6 bites at the first rung and 3-4 upgraded, the same against a blob; every bite flashes the body, knocks it back and takes a sixth or more off; a guardian takes the flat bite; called at a room\'s edge it comes in inside the room; a stay bites a few times, never a flurry', { timeout: 600000 }],
  ['arm-lesson', 'a new arm teaches itself: after its card, a chip names the one control that wears it and the one that uses it in her own scheme (G/V, L1/R2, the wheel seats), waits for each, ticks and is done; the horn-star and every guardian\'s suit do the same; every arm is worn and fired from a pad and from the phone\'s wheel; the HUD shows both controls beside the worn arm; the card names her controls; owed through a reload', { timeout: 300000 }],
  ['pack-tree', 'the Pack on the Neural Tree: its last branch, forking at its end into the howl and the ride; opened from the System row, its own key and a phone button (upright first) on the pack\'s next rung; every node on screen in every language, nothing overlapping, each says where it is got; nothing buys on it'],
  ['neural-tree', 'the Neural Tree says what it is for (one line, branches named, five languages), is one tree with the rider\'s fork, folds Calculus into Long Rake, shows every move as filmed in the game (tools/skillreel.cjs), says how each node is got, learns on a second tap only, overlaps nothing, fades as one; Quantum Claw\'s wave wears her claw-light'],
  ['gear-look', 'her Gear portrait wears what she has on (owner 2026-11-29, "hero should change look according to gear"): her bare turnaround with the crystal blade(s) she holds on her back — never the old steel-sword turnaround — the venom on them, the Hide Shell and the Dash Jets; each changes her, taking it off brings back the bare portrait exactly'],
  ['gear-worn', 'the owner\'s movement kit ON her in every move, behind a switch that stays off (js/gearworn.js, tools/gearfit.cjs): idle/walk/run fitted, every unfitted cell logged and drawn plain, planted boot soles on the ground, the far boot behind her, no pack when she faces us, the shirt only on her torso plate; OFF pixel-identical to no gear code, ON changes no box or hitbox; exhaust only with its input'],
  ['char-menu','her character menu (owner 2026-11-28, "something like [Silksong\'s] for the game"): Options opens it on her equipment, the bumpers and Q / E turn every page in order and round, every page draws under its medallions with its art, a tap turns a page and selects a socket, the crest holds the blade she holds and her figure only what is hers, Options closes it from every page, its words in five languages'],
  ['one-scope', 'one name in the one concatenated script (2026-11-28: a second function of the same name silently replaced the Hum bosses\' update): every top-level const, let, class and function across js/ is declared once'],
  ['venom', 'the venom on her blade (owner 2026-11-28, "Venom effect on enemies ... for a certain period of time", from the scorpion): a sword blow poisons for its time and stops, blows stack and refresh it, claws and the Gear switch lay none, a guardian takes less and never below its floor, agents never, a machine it finishes goes down, it is seen while it bites; Wick\'s wax cell, the three nectars, the forge that needs the stinger, the Gear row; SMOKER\'s note charts the hidden rooms; five languages'],
  ['pack-prices', 'the pack ladder priced against what each kingdom pays (tools/shardincome.cjs, a clean sweep counted from the rooms): a stronger wolf in Kingdom 1, the Alpha in Kingdom 2, the howl and the ride in Kingdom 3; the shelves charge them'],
  ['tallyman', 'TALLYMAN is a fight: half as much again to break, a quicker mind, three lunges below half health, and a blow stops him where he stands instead of sliding him'],
  ['hero-still', 'standing still she is one drawing: the frames off a lip and a fidget whose take is not here both stay on her filmed idle, never the old pose-sheet still'],
  ['ch2-road', 'chapter two is played in order: the CARRIER, then the gallery ring it wakes down to UNDERTOW, then TALONHOST\'s hall; the arrow leads each step; a loading ring draws no stand-in'],
  ['city-gate', 'the city gate is the painted gate and stands out: with the re-fired plate up, nothing flat is drawn over its doors (the door area reads as the painting\'s warm metal, not navy panels) and it has visible texture'],
  ['nf-break', 'NULLFANG\'s second showing (the break, after the sword) is solid and his own size: free of the order he stands in full colour, not the 15% ghost of a guardian rising from defeat, and the beat is framed no closer than 1.3'],
  ['nf-dash', 'NULLFANG\'s dash is his signature: the fight opens with it; phase one a single dash and a short opening, phase two a chain of two and of three below a quarter health, every link a readable red crouch, only the end of a chain the long opening'],
  // (every boss arena in the game, five poses each, four full frames read back per pose: 257 s measured
  // alone on 2026-12-06 — the default 300 s cut it off under any load; twice that, as the other long sweeps)
  ['boss-cam', 'every boss fight is its arena 15% in from whole, read off the finished canvas: most of it on screen, sliding sideways between her and the guardian, never up or down, both bodies drawn where the camera puts them, a zoom below 1 drawn wider than 960 px of world', { timeout: 600000 }],
  ['nf-ambush', 'NULLFANG\'s ambush from the leaves: his fight is the whole arena, held still (eased, never cut); metal banana clumps stand on the arena\'s ground at full strength, more behind the level; he goes into one and is then not drawn, not a target, not a body, for a bounded time; the clump nearest her shakes at least 0.40 s before he bursts out of it, with the body that is drawn; standing still is punished, a read-and-run is not; his landing is an opening'],
  ['nf-phase2','NULLFANG has two phases you see and hear: half his health breaks him into a recorded lion\'s double roar, from which every light on him burns red; his roar is a real lion, never the same take twice; phase two dashes faster, its leap goes on into scratch and dash, and it rears on its hind legs to swat and slam (never in phase one); he blinks every few seconds, never in a wind-up'],
  ['mire-ferry', 'the swamp is entered through a culvert; Bilge asks before anything is paid; a high fare or a hard errand (two runs only a jump with the dash crosses); the raft carries her; the water is water'],
  ['water',     'every liquid is drawn from the generated plates (the swamp\'s water, the Outfall, the wallow, the Foundry\'s melt): texture in its body, no long line in it or on its surface, a surface that moves; stepping in, wading, leaping out, a fish and a blade each ripple, splash and are heard; every take is a recording on disk at its measured level, heard over the score on a phone, never twice running'],
  ['piranha',   'the drowned canal is on the road to MIREJAW (and only it): the school follows her shadow, a low jump draws a fin then a leap she can strike, a high jump is safe, falling in is bites over time and a jump out (the water gives her back), the fish never leave their water, and they are heard as recordings'],
  ['mirejaw',   'the swamp crocodile: the hide turns, jaws and belly do not, the death roll costs two, a masher loses and a reader wins'],
  ['hoarfrost', 'HOARFROST, the ice griffin of the Peaks (D7): reachable up the Stacks\' shaft; every sentence of its deck plays and lands with its own name; a reader wins, the masher, the back-bouncer and the heal-trader lose; no safe spot; never one move twice running; every hit mask is its drawn frame; its feet on the ground; the four effects used and the feather turning end over end; purified with the blade, paying the Quill and no life; phase two; its arena framed 15% in; every cue a recording'],
  ['spider-cave', 'the spider cave before WIDOWLOOM (js/hum-spiders.js, js/spider-cave.js): F4 -> FS1 -> FS2 -> FS3 -> F5 edge to edge on shaped ground; every kind of spider met one at a time then together (jumper, trapdoor, orb-weaver, huntsman, with the dangler and the spiderlings), each with a tell of 0.4 s or more, a bite and a whole opening, and none sees her through rock; the orb-weaver\'s wheel is a wall until its moorings are cut; the pod one door before the widow; colder, darker light, the faded spiders of the backdrop drawn and moving, the silk drawn without an error; her own body walks it'],
  ['kingdom-beasts', 'the Foundry\'s salamander and the Archives\' Fenrir pup hunt in their own drawings (owner, 2026-12-03: "push it to the game"): every strip on disk, every state its own picture, every grounded cell on the floor line, the hurt box the drawn body, each heard as its animal'],
  ['prompt-paste', 'every prompt handed over to be pasted into Higgsfield is exact (owner, 2026-12-02: "not very precise and accurate"): each reference a real link to a picture in the repo, each prompt plain ASCII and short enough to paste whole'],
  ['grade',     'the spider cave keeps its painting\'s colour (owner, 2026-11-30: "color saturation and contrast is horrible !!!!"): FS1-FS3 and the widow\'s hall measured off the finished frame against floors for saturation and luminance spread, a ceiling for the black and the cold teal hue; the mouth F4 is not a half-way grey; one room of every zone measured and printed', { timeout: 420000 }],
  ['spiderparts', 'a spider\'s parts sheet (cephalothorax, abdomen, femur, tibia, tarsus, fang on a flat or clear field) cut by tools/spiderparts.cjs into the plates and rig.json the game reads: six pieces in order at their drawn size, the field keyed with no spill, each leg piece\'s joints at its thick and thin ends; a short sheet refused'],
  ['webs',      'the webs (js/webs.js): a thread is a wall until one blow parts it, a web on the floor holds her two seconds, struggling frees her, jumping it is the way'],
  ['venomspire-motion', 'VENOMSPIRE moves as a scorpion (owner 2026-11-29, "The motions are bad"): an alternating tetrapod walk rippling hind to front, a sting that whips over in an arc fastest at the end and REACHES her past its head on the point it locked, a dig that rakes sand behind it with a small shake and sinks front first, an emergence that throws sand all round, claws on their own beats'],
  ['venomspire-art', 'VENOMSPIRE drawn from the owner\'s articulated parts (2026-11-29): 43 plates placed from 12, the drawn stinger point is the strike point, its feet on the floor, the tells amber inside the acting part, the jaws on their hinges, the weak point bared, purified clean, the stand-in until the plates land'],
  ['hum-bosses', 'the Hum\'s three (WAXWARD, WIDOWLOOM, VENOMSPIRE): signature and weak point, phases said, the seals, the sage purified with a life and the stinger, recorded voices, feet on the floor, tells as shape and amber inside, the arena camera'],
  ['gate-step', 'a raised door is climbed or hopped into from behind: the ring\'s sill climbed, the culvert hopped, her weapon tier\'s own strip, Ratchet\'s door still a run, under 2.4 s'],
  ['sewer',     'UNDERTOW\'s caves are a sewer in the robot world: a floor hatch she hauls open in her own art (creak, clang) and drops through, a lift down the shaft, Rivet asks for MIREJAW\'s shed skin and forges the hide shell (slower, turns blows from behind, worn on her back, on and off in Gear); the channels are water'],
  ['species-moveset', 'a new species has art for every move it makes: every function of the template its own strip, from a recorded Higgsfield job, on disk and drawn by the fight (docs/SPECIES_MOVESET.md)'],
  ['stand-ground', 'long bodies stand on the ground under their own feet: MIREJAW on every island, NULLFANG across his arena, pitched with the slope, no paw in the ground or floating over it'],
  ['purify-stage', 'the purify scene from its worst case: he turns to her before the hold, the frame stays in the room, no ring of light and no neon seal, no blade drawn over her (the cross) but her own sword charge, a blade\'s length from his drawn head, and the words say purify in every language'],
  ['hit-voices', 'the Alpha and its pack play recorded wolves (the howls real, public domain); every body and guardian has its own bank of recorded impacts, never the same take twice running'],
  ['prize', 'the first room shows a prize she cannot reach: every real jump misses it, the double jump lands on it, and it is in the frame'],
  ['bossbench', 'a save point near every boss — one door away or a short walk through one more — and nowhere else: every pod is near a boss, the den\'s, in a Sage\'s cave or at the bottom of a one-way drop, no two a short walk apart, and each standing clear on something'],
  ['grounded', 'every cannon is bolted to something and every trap has ground under it, room by room'],
  ['dighub', 'the hub hatch: nothing shown before the lion (no light, no crack, no prompt), and after him the lit floor breaks into the first cave'],
  ['camjump', 'a jump does not move the frame; landing, falling and the top edge do'],
  ['padfeel', 'on a controller: the stick runs, the Mind Nodes do not slip, prompts show the shapes, and yalla waits for real idleness'],
  ['impatient', 'arms crossed and a tapping foot over "yalla": wired, paced, turned with her — and inert until its sheet is approved'],
  ['text-budget', 'chapter one says less and shows more: short lines in five languages, no sentence on the chip, a ring for a held key, Ratchet over pictures'],
  ['route-arrow', 'the way arrow leads on through the rooms to each goal\'s real place, never back to the door she came in by'],
  ['lives', 'a life is a sage\'s: the ladder, the chests and the spoils pay none; Ratchet\'s one spare is dear and waits for a sage'],
  ['toolbox', 'his battery is in the toolbox on the den floor: the words, the comic panel, the fired plate, its light — and never the work table'],
  ['film',      'the intro reel plays all eight shots without falling back'],
  ['filmflow',  'the opening plays as one film: no black, no caption freeze, between shots'],
  ['cutskip',   'a tap does not spend the story, and a film starts at its start'],
  ['frames',    'every verb is a move, not one pose held for a quarter second'],
  ['whatplays', 'every music cue resolves to the intended track'],
  ['overlap',   'never two music streams audible outside a cross-fade'],
  ['cuepitch',  'every written note is the strongest pitch in its own window'],
  ['cues',      'level, onset and length of each melodic cue'],
  ['herofoley', 'her authored move sounds decode with real signal in them'],
  ['feel',      'input latency, hit-stop and camera lead, as frames'],
  ['attacks',   'one claw stat, a row per move: damage unchanged, knockback per attack, multi-hits on a clock that freeze once'],
  ['credits',   'every shipped sound traces to a line in assets/CREDITS.md'],
  ['brand',     'every release surface carries the studio name'],
  ['slashsnd',  'the claw: onset, separate passes, heavy third hit'],
  ['voxmeas',   'the NPC voice chain: no clipping, band limit, speech intact'],
  ['speed2',    'movement speed is identical from 12 to 144 fps'],
  ['saw',       'the chainsaw rig: sparks, impacts, contact damage'],
  ['boss-counters', 'committed targets and visible decoy projectile origins in both phases'],
  ['combat',    'every enemy telegraphs, does something different, and scales by zone'],
  ['pace',      'the game-speed dial slows the simulation and nothing else'],
  ['ceiling',   'every kingdom has a roof that sheds its own weather, at every quality tier'],
  ['ceillock',  'the roof plate is nailed to the room grid: it never slides against the rock it hangs from'],
  ['tutor',     'the opening chain: booth, letter, battery, repair, pod, Volt Pack, heal, winch, monument, road'],
  ['tells',     'every boss wind-up carries BOTH channels — no silently one-channel telegraphs'],
  ['boss-motion', 'simulation-owned boss motion, solid hit reactions, real landing and distinct tells'],
  ['bosswindow', 'how long every guardian warns, move by move, against its floor'],
  ['threat',    'threat concentration per screen, and the forbidden compositions'],
  ['errands',   'every errand has a goal that exists and can be reached'],
  ['deadend',   'no broken exits, no one-way doors, no unreachable rooms, every leaf pays'],
  ['benchloop', 'every one-way route (a drop she cannot climb back, a door with none behind it) still reaches a bench'],
  ['padlife',   'a yanked controller releases the game; a live one keeps it'],
  ['climbout',  'every floor she can land on she can leave, and every gate names its power'],
  ['cover',     'the platform she is standing on stops a shot, from either side'],
  ['tap',       'tap where a thing is drawn and that thing happens'],
  ['menu-close', 'the phone\'s ✕ closes every menu screen — the System page too'],
  // the three players' pass of 2026-12-03 — phone, menus and on-screen text
  ['phone-hold', 'upright, the rotate screen takes every touch (a tap on it changes nothing on the title) and the game holds — clock, machines, a playing film — until the phone is turned back'],
  ['touch-gutter', 'every touch control in the margins on six phones and a tablet: the action cluster\'s two columns fit the gutter without overlapping, the stick a thumb raises on the picture is drawn in the gutter, a tap goes to the nearer button'],
  ['touch-menus', 'on a phone: ▐▌ opens the System page (a keyboard\'s Options keeps the last page), the title shows no ✕ that does nothing, the MAP button closes the map it opened'],
  ['keys-glyphs', 'the arrows alone walk her and W/A/S/D each do a job (W the character menu, A guard, S change suit, D the claw); every action has a key and no key two; every prompt that names a control — chip, lesson, interact, door, character menu, map, dialogue, controls page, arm HUD, the phone\'s buttons — draws the CC0 picture of it on a keyboard, a PlayStation and an Xbox pad and a phone, never a letter in a code-drawn box; five languages say {ACTION}, not a letter'],
  ['prompt-read', 'the map\'s foot, the film\'s skip line, notices and the room\'s words are readable, drawn in front of the scenery and clear of the chip and the arrow, and name the control in her hands — five languages'],
  ['puzzle-read', 'the memory lights are each lit at least half a second, a dark beat apart, and lit is a different thing from dark; the repair\'s arrow keys move the highlight the way they point'],
  ['textreveal','words typed at a reading pace, paged, read before they turn, one overlay at a time'],
  ['text-rules', 'cards pause combat; one tap/press never reveals and dismisses; numbers stay immediate; five languages at phone width'],
  ['servo-presence', 'Old Servo stood beside, not inside: prompt before contact, talk stand-off, grounded, whole arc on desktop and phone'],
  ['bosspace',  'no guardian spends the fight standing still, measured against a moving player'],
  ['daze',      'a group of hits breaks NULLFANG open, pays out, closes, and cannot be held'],
  ['openings',  'every boss move opens for at least one hit, and only the bait pays out three'],
  ['guardians', 'every guardian opens after every move, breaks on a group of hits, and draws its moves by range'],
  ['arc',       'the world notices, she changes on the victory, a death is a beat'],
  ['meet',      'he comes as she enters A2, roars, the comic plays, and he turns and leaps away facing where he goes — once'],
  ['secrets',   'two hollow walls, a cellar hatch, and a pit only the dash crosses'],
  ['secrettell','one tell for every secret: knock before it gives, the floor taught from above, the dig, the fracture'],
  ['tails',     'every authored sound decays to silence instead of stopping'],
  ['kingdom',   'the kingdom protocol driven live: art, enemies, guardian, places, bench, every door walked, sound, music'],
  ['artbible',  'ART_BIBLE.md, measured: silhouettes differ, tells wear the amber, feet on the floor'],
  // grammar was the ACCEPTANCE TEST for task #76 (terrain depth): it landed
  // before the work it measures and read red on every sampled room, so it ran
  // without failing the build while the work caught up. It is green as of the
  // floating-deck fix (the ground curve no longer treats a mid-air platform as
  // the ground under it), the fringe moving onto the drawn silhouette, and the
  // depth plate mirroring alternate stamps. The flag is off; it guards like
  // everything else, and a room that goes flat again fails the build.
  ['grammar',   'ART_BIBLE §9/§10 measured on the ASSEMBLED FRAME: value bands, straight runs, corners, skirts, tiling'],
  ['battery',   'one cell, one machine, and the shop waits for the lion'],
  ['minis',     "the Eye's five: they wake, telegraph, alternate, die and pay"],
  ['hzdvox',    'her voice: on the frame she moves, never clipping, never twice at once'],
  ['wolves',    'the pack, the Alpha and the flag that changes a whole species'],
  ['gravehorn', "GRAVEHORN: the entrance, every move told and opened, the charge jumped, the toss thrown and parried, twin horns, the kick from behind, the exit"],
  ['vfx-primitives', 'the VFX rule: no new circle, oval or painted glow added as a combat effect (docs/VFX_BLOCKED.md)'],
  ['furnace',   'FURNACE CHOIR: every move told and opened, the third hit answered by the bellows (and the parry that turns it), the phase-two drop, the veto list'],
  ['retired',   'the deleted art stays deleted, and no creature wears another body while its art loads'],
  ['gait',      'she runs ON the ground: no bouncing, no falling plate mid-stride'],
  ['motion',    'the fired guardian plates are on screen, not just in the manifest'],
  ['tinker',    "Ratchet's plate set is seven poses, not one picture seven times"],
  ['folk',      'the machine folk have jobs, and no two of them share a beat'],
  ['rubble',    'the first tunnel is buried, it calls, and it takes the blade'],
  ['cavedark',  'the cave is dark, and light is the only map of it'],
  ['terrainrun', 'irregularity is not elevation: she runs it, and so do they'],
  ['enemygait', 'machines stand on the floor, turn on their feet, fly the same at any frame rate, and step with the ground'],
  ['infection-eyes', 'red eyes for the rank and file, purple for guardians; incense smoke born at the eye, in the world, and ending'],
  // every placed kind and guardian in its own room: the one harness that is a
  // survey of the whole cast, so it gets a survey's time
  // measured 58-99 s (the slow end with other sessions loading the box) on the
  // 4-core studio machine once it stopped waiting for a
  // MEDIA_PEND that never empties (557-670 s before); 240 s is ~2.5x the worst
  // and still inside the studio collector's 360 s per-harness kill
  ['infection-roster', 'every hostile body and every guardian: an eye, its colour, on the head, facing, and the smoke born there', { timeout: 240000 }],
  ['infection-poses', 'every guardian, every drawn state, both facings: an eye on the art, never twice, never under the loading silhouette, the smoke born there', { timeout: 420000 }],
  ['reach',     'she hits what she is standing next to, and she turns to it'],
  ['gatecue',   'the first built thing the player finds sounds like one'],
  ['cuefamily', 'the things she is shot at with do not all sound alike'],
  ['shopread',  'a structure she can enter is never the wall behind it'],
  ['beacon',    'a marker lights the way TO a character, never over one'],
  ['doorway',   'the painted door is where she walks in, not the wall beside it'],
  ['cross',     'a room crossing is a move, not a cut'],
  ['look',      'hold up or down standing still and the frame pans that way; taps, walks and jumps never do'],
  ['seam',      'a room boundary is a place she walks through, not a door'],
  ['vlink',     'the way up ends on a ledge, and every up/down pair is one shaft: drawn, solid, crossed without a cut'],
  ['seam-look', 'a floor wears one face across a vertical seam: seen from below, stood on from above, nothing black in front of it'],
  ['roomcache', 'a doorway costs a frame: rooms baked ahead, never rebaked on a revisit, the save off the crossing'],
  ['mapgrid',   'two rooms cannot stand on the same square of the map'],
  ['mapexits',  'the map shows rooms where they really are: every shaft stacked, every side exit edge to edge'],
  ['shaftfit',  'a shaft is one hole through two rooms, and no sky hangs under another room\'s floor'],
  ['glowcost',  'the most expensive thing the renderer does, counted'],
  ['meadow',    'the greenery keeps its colour all the way to the screen'],
  ['drawclock', 'a frozen clock freezes the frame: draw never reads the wall clock'],
  ['guard',     'she braces, and bracing costs the hit its push'],
  ['shield',    'the brace holds, the plate has a side, the hymn can be jumped'],
  ['airattack', 'a strike in the air is its own move, once it has one'],
  ['grapple',   'the grappling claw: walls, enemies, aim assist, and everything that outranks it'],
  ['grapple-contract', 'protected and zero-damage grapple targets never grant combat side effects', { noBrowser: true }],
  ['reel-contract', 'capture reels fail closed for runtime errors and missing required beats', { noBrowser: true }],
  ['hitshape',  'authored hit shapes: every swing inside its old square, the far corners trimmed, the Forge overlay'],
  ['slashlayer','her cuts on their own layer, drawn after her, with a glow copy on the dial'],
  ['crestfight','the expensive seals change how she fights: each attack block measured with every weapon, drawn, one style at a time, in five languages'],
  ['face',      'face acting: effort on the reel, relief after a repair, fear at a roar, drawn'],
  ['glide',     'the glide: after the double jump, JUMP held caps the fall; let go and she drops'],
  ['dmglog',    'the damage log as a check: cores lost by source per room, the 40% flag, the Forge overlay'],
  ['loadout',   'arms, crests and relics each wear their own registered hue and frame, on every screen and the HUD'],
  ['soar',      'Volt Soar: UP + claw on the ground, six tiles straight up, to the first ceiling, cutting what she passes'],
  ['shopscale', 'a shop door has no depth, a gate and a cave do'],
  ['foescale',  'every machine reads in the hero\'s weight class'],
  ['enemy-sight', 'they see her before they come: each walker roams while she is unseen and comes for her along the ground once she is in its sight (a turn, a beat, a sound), never through a wall and never off a ledge, and gives up when she is gone; a flier homes in, a turret only aims, the pack\'s wolf loses the wall; the shield-walker is at least twice her height in its box and 1.6 of her drawn, standing on the ground in every room it is put in', { timeout: 300000 }],
  ['hum-foes',  'THE HUM\'s foes and its agent, played: the workers fly in threes and send one at a time (a peel before every dart, a spent wheel after), the lancer aims and locks before it dives and sticks in the floor when it misses, the grub rears before it spits wax that slows her, the nurse mends and lifts the downed and keeps away, the dangler drops from the roof and swings and is cut down by its thread, the spiderlings crouch before they pounce and take turns with every foot on the ground; they see her and come, never through rock, fliers cast nothing that floats, each is bound, purified and pays scrap, each is heard as recordings; SMOKER\'s smoke bank hides him, a blow on the censer bares him, he locks and is purified into the carrier note; the masher, back-bouncer and heal-trader lose to him and a reader wins', { timeout: 900000 }],
  ['contrast',  'nothing is drawn round a hostile body — no rim, no halo, no keyline (owner, 2026-11-16: "why still framed with light") — and the share of each silhouette that reads off its room is measured and printed, room by room', { timeout: 420000 }],
  ['foelevel',  'a machine\'s level is its kingdom plus the run, and it spends it'],
  ['scrapmoves','kingdom A picks the floor up — and never on a fresh save'],
  ['conduits',  'kingdom B\'s three moves fire, stay optional, and warn first'],
  ['foundry',   'kingdom C\'s machines learn to leave melt behind, and warn first'],
  ['archives',  'kingdom D files, strikes out and cross-references — and warns before each'],
  ['nestmoves', 'the Virus Nest\'s own three moves fire, warn first, and stay in kingdom E'],
  ['cachemoves','the Crystal Cache bends the answer — behind, off the arc and in the air'],
  ['cacheroster','the Cache has machines to bend it: V1 and V2 spawn them with the moves, V1B and X1 spawn none'],
  ['npcstrip',  'the five work strips are twelve frames of work, foot-aligned and steady'],
  ['opening',   'she wakes, she walks, she arrives — and only then does anything move'],
  // two full playthroughs (desktop, phone) read at a player's pace
  ['opening-order', 'the opening played with real input in the owner\'s order, desktop and phone, to Old Servo', { timeout: 900000 }],
  ['campaign-ch1', 'chapter one played end to end with keyboard input only, from a cleared browser to the chapter-two teaser (long, real time)', { timeout: 3600000 }],
  ['campaign-contract', 'chapter-one campaign certification fails closed for missing, late, partial and error-bearing evidence', { noBrowser: true }],
  ['hero',      'her arm is ONE piece, she has two of them, nothing bolted on'],
  ['preload',   'the art for the rooms she can reach is fetched before she reaches them'],
  ['boot',      'a cold open spends what it needs and buys the rest behind itself'],
  ['lowres',    'the whole world at quarter size, and nothing sliced by pixel gets one'],
  ['demo',      'the web is never stopped; a store build without the game is, at one edge, after the end-of-kingdom card'],
  ['k2-door',   "NULLFANG's door: grown over, roared open, the dash road, the end-of-kingdom card, into the Conduits"],
  ['k1-lair',   "the lion's lair: he wakes on his rock, lands on her ground and fights; the door under the same rock; the wide painting at every camera limit"],
  ['nf-turn',   'NULLFANG turns as the lion turns: every turn on the ground is the filmed take, never the side view squeezed and mirrored'],
  ['ground-shadow', 'what a body casts lies on the ground under it, smaller and paler the higher it is — never a shadow in the sky'],
  ['connector-forge', 'Patch-7 casts the connector before the Furnace when she brings both blades: the joined throw exists in the dragon\'s fight'],
  ['page-weight', 'the built page carries the code and not its notes: no whole-line comment, every code line in order, under 2.4 MB to download'],
  ['no-standin', 'the six shop-door structures draw their painted plate and nothing at all until it is here — no code-drawn stand-in'],
  ['one-plate', 'one line on screen at a time, a line never said twice, and two reward cards given together are both shown'],
  ['fresh-phone', 'a first visit on a phone: the light films, the sound bank waits for the film, the opening theme is never given up while it downloads'],
  ['twin',      'the swirl: four passes, a ring not a punch, and two blades afterwards'],
  ['crystal',   'the purifier: gift, tree, reach, rising finisher, launcher, the throw that returns'],
  ['sage-motion', 'Meadow Sage committed strikes, planted motion, matching ring contact and rescue invariants'],
  ['sage',      'the duelist that can only be cleansed: floor, lock, purity, tame, the once-paid gift'],
  ['kingdom1',  'kingdom 1 holds its rules: the den rest catches deaths, the tunnel tells the sage, NPCs own their places'],
  ['memnote',   'the memory game is audible: phone-register bells, and the music steps aside'],
  ['platform',  'RULE ONE: web, phone, app and desktop shell are the same game'],
  ['packs',     'a campaign pack is a folder of JSON: loads by query, saves apart, base game untouched'],
  ['warp',      "?room= drops the owner into any room: locked, loud when refused, and never his save"],
  // the owner's test tool of 2026-12-04 (js/landing.js, LP_ON): start at any pod, loaded as the road leaves her
  ['talonhost', 'TALONHOST, the falcon: the masher, the back-bouncer and the heal-trader never win; a reader of the stoop wins two in three inside two minutes, never bound', { timeout: 900000 }],
  ['boomerang', 'the thrown blades fly like a boomerang: 350 px out, climbing where they turn, home to her paw, never the swirl\'s light', { timeout: 120000 }],
  ['talon-art', 'TALONHOST drawn as the robot peregrine from the owner\'s sheets: every beat its own strip, never the old eagle or its cable, on the ground its feet on the ground, it wakes on the floor, its feather the sheet\'s blade', { timeout: 180000 }],
  ['aerie', 'TALONHOST\'s arena is the owner\'s painting: 46 wide, its deck her floor within 8 px, both dishes perches, arriving from either side she stands, the wall to B5 there to break', { timeout: 180000 }],
  ['ferry-talk', 'Bilge is talked to from the dock\'s end, paid or not; no loose-rock line over a talk; DOWN + X breaks the planks', { timeout: 120000 }],
  ['fight-art', 'every fight shown only from its own pictures: behind an opaque loading dark until they are in, then no stand-in asked for', { timeout: 600000 }],
  ['landing-fights', 'every boss, guardian and agent a landing of its own: in its room, alive, a blow lands within 25 s, dying wakes her at its door', { timeout: 600000 }],
  ['landing-points', 'every pod a landing point: the beat it belongs to re-derived through the gates, the loadout paid by the game\'s own grant points in story order, she stands on its ground, fights before won and none after, his save untouched, keys/pad/finger/✕', { timeout: 600000 }],
  ['denlight',  'every interior at full glow, the way a strong phone shows it: lit, not a disc'],
  ['bake3d',    'any authored GLB bakes to a turnaround the atlas can wear: grounded, rotating, silhouettes apart'],
  ['forge',     'the Forge: gated to the owner, every op changes the live world, main rooms edit like DLCs'],
  // the playtest of 2026-12-03 (three gamer agents on the live build; the owner: "fix all")
  ['cat-fair',  'the cave cat is fair to fight: it sprints and coils only inside the picture, only its bite hurts and never twice inside 2.4 s, it lies spent (winded, then panting) a full second after every lunge (at her feet when it bit), the skilled bot kills it in a few swings and the masher still wins', { timeout: 300000 }],
  ['hazard-reset', 'a reset from the teeth sets her down two tiles clear facing away, and the stick that carried her in is let go of first: B2 and E2 held right reset her once, not over and over', { timeout: 300000 }],
  ['fair-hits', 'what hits her is in the picture and named: the Foundry shaft gun never locks from above or below the frame, every bolt and touch has a source, and WAXWARD never repeats one attack three times running', { timeout: 300000 }],
  ['guard-fair', 'the meadow\'s shielded walker backs off from under a palm she is perched on, and keeps the wounds she gave it until she dies or rests', { timeout: 300000 }],
  ['checkpoint', 'the pod she walks past is where she wakes (and where Continue starts), at full cores and no more lives; one heal\'s charge comes back between fights; a run that reached the booth continues in the booth with its scrap', { timeout: 300000 }],
  ['slump',     'at one core she slumps only at rest: never with a direction held, never with a machine near or after her', { timeout: 300000 }],
  ['perch-cam', 'landing on a palm\'s crown does not re-aim the frame, and stepping back down does not jump it', { timeout: 300000 }],
  ['archives-climb', 'D1\'s way up to C2 is two ordinary jumps, on ledges that stand on stems', { timeout: 300000 }],
  ['mem-trim',  'a long walk on a phone holds what is near her, not every sheet she has seen: under the device ceiling, under 640 MB alive after 60 rooms, her body kept, a room walked back into drawn again', { timeout: 600000 }],
];

const want = process.argv.slice(2);
const unknown = want.filter(n => !SUITE.some(([name]) => name === n));
if (unknown.length) {
  console.error('Unknown test harness(es): ' + unknown.join(', '));
  process.exit(1);
}
const run = SUITE.filter(([n]) => !want.length || want.includes(n));
let failed = 0, pending = 0, sinceCheck = [], browserRan = false;
for (const [name, what, opt] of run) {
  const file = path.join(__dirname, name + '.cjs');
  if (!fs.existsSync(file)) { failed++; console.error('FAILED: ' + name + ' — missing harness ' + file); continue; }
  console.log('\n── ' + name + '  — ' + what);
  if (!(opt && opt.noBrowser)) {
    ensureServer();
    if (!servedCheck(browserRan ? 'before ' + name : 'before the first browser harness')) {
      // fail closed: nothing after this point would be testing the pinned build,
      // and the harnesses since the last good check may not have been either
      console.error(browserRan ? 'Refusing to continue: the served build changed during the run. Results of '
        + (sinceCheck.join(', ') || 'none') + ' (run since the last good check) are suspect.'
        : 'Refusing to run browser harnesses against a build that is not this checkout.');
      dropSnapshot(); process.exit(2);
    }
    browserRan = true; sinceCheck = [];
  }
  if (!(opt && opt.noBrowser)) sinceCheck.push(name);
  // every harness says how long it took, so a timeout in SUITE can be set
  // from a measurement instead of raised until the failure goes away
  const began = Date.now();
  try {
    console.log(execFileSync('node', [file], { encoding: 'utf8', timeout: (opt && opt.timeout) || 300000, maxBuffer: 10 * 1024 * 1024 }).trim());
  } catch (e) {
    if (opt && opt.pending) {
      pending++;
      console.log('PENDING (' + opt.pending + '): ' + (e.stdout || '') + (e.stderr || e.message));
    } else {
      failed++;
      console.log('FAILED: ' + (e.stdout || '') + (e.stderr || e.message));
    }
  }
  console.log('   (' + name + ': ' + ((Date.now() - began) / 1000).toFixed(1) + ' s)');
}
// the last harness is not followed by a "before", so the end gets its own look
if (browserRan && !servedCheck('at the end of the run')) {
  failed++;
  console.error('FAILED: the served build changed during the run; results of '
    + (sinceCheck.join(', ') || 'none') + ' (run since the last good check) are suspect.');
}
dropSnapshot();
console.log('\n' + (failed ? failed + ' harness(es) failed' : 'all ' + run.length + ' harnesses ran')
  + (pending ? ' (' + pending + ' pending, see suite notes)' : ''));
process.exitCode = failed ? 1 : 0;

