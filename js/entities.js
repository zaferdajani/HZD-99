// CLAWBYTE — player, enemies, bosses, projectiles, pickups
const DIFFS = [
  { cores: 7, edmg: 1, ehp: 0.75, pdmg: 1.25, espd: 1, lives: 0 },
  { cores: 5, edmg: 1, ehp: 1, pdmg: 1, espd: 1, lives: 0 },
  { cores: 5, edmg: 2, ehp: 1.15, pdmg: 1, espd: 1.2, lives: 9 },
];
function DF() { return DIFFS[G.save.diff]; }
// The real input readers, aliased once. Player.update SHADOWS `inD`/`inP` with
// dead stubs while she is stunned (one line instead of a check at every input
// site), and a `const` cannot initialise from the name it is shadowing — so the
// originals are captured here, at load, from the hoisted declarations.
const IN_D = inD, IN_P = inP;
function hasCrest(id) { return G.save.equip.indexOf(id) >= 0; }
// THE CREST'S ATTACK BLOCK (C1; CREST_ATTACK beside CRESTS in js/game.js).
// The style is taken once, when a swing starts, and travels ON the swing (and
// its drawing), so everything that swing does — its box, its shape, its push,
// its freeze, its cut — reads the same block. Guarded: the combat harnesses
// run this file in a bare VM without game.js, where she wears nothing.
function crestStyleNow() { return typeof crestStyle === 'function' && G.save ? crestStyle(G.save) : null; }
function swingCrest(s) { return s && s.crest && typeof crestAttackOf === 'function' ? crestAttackOf(s.crest) : null; }
// a factor of the swing she is in now (1 when no seal shapes it)
function crestSwingMul(k) {
  const b = typeof player !== 'undefined' && player ? swingCrest(player.swing) : null;
  return b && b[k] != null ? b[k] : 1;
}
// WHAT A GUARDIAN PAYS (owner, 2026-11-16: "bosses will drop more scraps if
// they die, but I'm mostly purifying them. But still, I should get a scrap
// after I defeat them"). Thirty for every one of them, freed or broken, was a
// crawler's purse on a kingdom's guardian. A Sage pays 140, the Wolf King and
// the micro-bosses 90 — the same whether she purifies it or not.
// A PURIFIED MACHINE GIVES SOMETHING BACK (owner, 2026-11-16: "freeing the
// robots should grant me something in return, maybe a hidden object... find one
// NPC that when I free will give me something that makes me want to free the
// others" — and: "it should be purifying, not freeing"). A purification paid
// eight scrap and a line of text, the same as leaving the thing lying there.
// It is a LADDER now, and she is told where she stands on it every time:
//   the FIRST one she purifies remembers who it was and where it hid its spare
//   — a CORE, kept: one more life for good, on the first press;
//   and then the ones after it pool what they kept — at 3, 6, 10 and 15.
// Each purification says the count and how many more to the next gift, which
// is the whole point: the reason to do the next one is on the screen.
// NO LIVES FROM THE LADDER (owner, 2026-11-20: "Getting extra lives should be
// only rewarded when you defeat a sage. Not everywhere."). It pays scrap now;
// a life is a sage's, and Ratchet's one dear spare (sageLife, js/braid.js).
const PURE_GIFTS = [[1, 'scrap', 40], [3, 'scrap', 80], [6, 'scrap', 120], [10, 'scrap', 180], [15, 'scrap', 240]];
function pureNext(n) { for (const g of PURE_GIFTS) if (g[0] > n) return g[0]; return 0; }
function pureGift(n) {
  const g = PURE_GIFTS.find(q => q[0] === n);
  if (g) {
    if (g[1] === 'core') { G.save.coresMax = (G.save.coresMax || 4) + 1; if (player) player.cores = player.maxCores(); }
    else { G.save.scrap += g[2]; }
    G.save.iq = (G.save.iq || 0) + 4;
    const nx = pureNext(n);
    const body = (g[1] === 'core' ? t(n === 1 ? 'pure_firstd' : 'pure_cored') : t(n === 1 ? 'pure_first_scrapd' : 'pure_scrapd').replace('%s', String(g[2])))
      + '  ' + (nx ? t('pure_next').replace('%n', String(n)).replace('%m', String(nx)) : t('pure_all').replace('%n', String(n)));
    if (typeof showItem === 'function') showItem(t(n === 1 ? 'pure_first' : g[1] === 'core' ? 'pure_core' : 'pure_scrap'), body);
    sfx('chargeReady');
    return;
  }
  const nx = pureNext(n);
  G.toast(nx ? t('pure_next').replace('%n', String(n)).replace('%m', String(nx)) : t('pure_all').replace('%n', String(n)));
}
// WHAT A BLOW SOUNDS LIKE DEPENDS ON WHAT IT LANDED ON (owner, 2026-11-16:
// "create different sounds for hitting different enemies... I do not like it
// that all of them have the same metallic hitting sound"). Her blade rang the
// same steel off a wolf's flank, a bat's wing and a turret's housing. The voice
// of a hit is the BODY's now (audio.js `hit_*`): a wolf's plate thuds and the
// animal yelps, a cat's is quick and thin with a spit, a wing slaps, a robe
// takes the edge dull, a housing rings, a blob squelches. The steel ring stays
// for what is plainly steel — a guard, a crawler drone — and guardians keep
// their own clang.
// NULLFANG's prowl and run, by gear (p1 prowl 165 -> 180, run 285 -> 300 on
// 2026-11-14; the fury's own gear 2026-11-16)
// HIS DASH IS HIS SIGNATURE (owner, 2026-11-20: "his fight should be epic as i
// described with dash attack as signature"). The crouch-and-dash — the red, curved,
// low lunge that ends in a slash, the move he gives her when he is purified — is
// what the fight is built round now, not one of two coin-flip outcomes of a crouch:
//   - it is the FIRST thing he does: the first coil of the fight is always the dash;
//   - in phase two it CHAINS: dash, slash, crouch again (a shorter red tell, never
//     under 0.42 s) and dash again — and below a quarter of his health, three;
//   - only the END of a chain is the opening: he lands the last slash spent, flank
//     heaving, for long enough to make her chain of blows count. In the middle of
//     one, the answer is to be out of the line (jump it, or dash through it).
// A chain is a sentence the player learns: it always runs to its count, the last
// link always looks different (it is struck hardest and he stays down), and the
// next dash cannot start a new chain straight away (lastMove 'lunge'). Between links
// he takes one breath on his feet (0.3 s, a blow's worth: the openings doctrine);
// the end of a chain is 0.2 s down plus the standing idle after it (~0.75 s, under the gift line).
const NF_DASH = { coil2: 0.48, coil3: 0.42, link: 0.3, spentEnd: 0.2 };
function nfDashChainStart(b) {
  if (b.dashLeft > 0) return;                       // a link inside a running chain
  b.dashOpened = true;
  b.dashLeft = b.phase === 2 ? (b.hp <= b.hpMax * 0.25 ? 2 : 1) : 0;   // links AFTER this one
  b.dashLink = 0;
}
function nfDashChainNext(b, adist) {
  if (b.dashLeft > 0 && !player.dead) {
    // AGAIN — after a breath: a third of a second on his feet (one blow's opening,
    // the doctrine's floor), then straight back down into the red crouch. The
    // crouch's own replant turns him if she got behind him; he never snaps round.
    b.dashLeft--; b.dashLink = (b.dashLink || 0) + 1;
    b.st = 'recover'; b.t = NF_DASH.link; b.vx = 0; b.dashNext = true;
    b.landAt = b.anim || 0;
    return;
  }
  const chained = (b.dashLink || 0) > 0;
  b.dashLink = 0; b.dashLeft = 0; b.dashNext = false;
  if (!chained) {
    // one dash, then the short opening it always had
    b.st = 'idle'; b.t = b.fury ? rnd(0.3, 0.45) : b.phase === 2 ? rnd(0.35, 0.6) : rnd(0.34, 0.52);
    return;
  }
  // SPENT: the end of the chain. He stays down a beat longer, and it is announced,
  // because she has earned it — but it is not a gift (that is the null crash's)
  b.st = 'recover'; b.t = NF_DASH.spentEnd; b.vx = 0; b.landAt = b.anim || 0;
  b.pounced2 = true;     // and the phase-two leap-again does not spend the opening for him
  cam.shake = Math.max(cam.shake, 10); G.hitStop = Math.max(G.hitStop || 0, 0.08);
  if (typeof padRumble === 'function') padRumble(0.7, 0.5, 200);
  for (let i = 0; i < 12; i++) addPart(b.cx() + rnd(-b.w * 0.6, b.w * 0.6), b.y + b.h - 4, rnd(-170, 170), rnd(-120, -30), rnd(0.35, 0.6), '#cdbd9c', rnd(2.5, 4.5), 200, false);
}
// the next link: out of the breath, down into the red crouch
function nfDashLink(b) {
  b.dashNext = false;
  b.lunging = true; b.coilDur = b.dashLeft > 0 ? NF_DASH.coil2 : NF_DASH.coil3;
  b.st = 'crouch'; b.t = b.coilDur; b.vx = 0; b.coilTick = 0; b.coilFlashed = false; b.replanted = false;
  b.lastMove = 'lunge'; b.turnStreak = 0;
  if (typeof fx === 'function') b.coilFx = fx('gather', b.cx(), b.y + b.h - 34, { rx: 150, ry: 120, dur: b.t, col: '#ff4a3a', hot: '#fff6df', follow: b, power: 1.1 });
  beastSound('coil');
}
// HE RISES ON HIS HIND LEGS (owner, 2026-11-21: "Maybe they rise up a little bit on and stand
// on two legs, on the two back legs ... find out how real lions attack"). A lion squaring up
// to a rival rears, head high, and swats with both forepaws, then drops its weight onto them.
// Filmed on his own body over a real-lion motion reference (assets/source/beast/
// studio-2026-11-21). Phase two only, close in, in front of him, never twice running:
//   rearwarn  the rise (the tell, 0.6 s — the head goes up, the forelegs leave the ground)
//   rear      two swats high in front, then both paws slammed down in front of him
//   rearspent low on all fours after the slam — the opening — then the prowl
// The answer: be out of his reach when he rises (or behind him). Swats reach high: a jump
// over them is not an answer, which is what makes it his and not the swipe.
const NF_REAR = { warn: 0.6, active: 0.75, swats: [0.3, 0.55], slam: 0.7, spent: 0.55, swatReach: 132, slamReach: 160, cd: 6 };   // swats and slam on the take's own frames (2.9 s, 3.55 s, 3.96 s)
function nfRearReady(b, adist, dist) {
  return b.kind === 'glitch' && b.phase === 2 && !!b.rageSeen && adist < 190 && adist > 40
    && (Math.sign(dist) || b.face) === b.face && (b.rearCD || 0) <= 0 && b.lastMove !== 'rear'
    && typeof player !== 'undefined' && Math.abs((player.y + player.h) - (b.y + b.h)) < 64   // on his own floor: the swats and the slam reach her there
    && typeof MEDIA_RAW !== 'undefined' && !!(MEDIA_RAW.beastStudioRear && MEDIA_RAW.beastStudioRear.naturalWidth);
}
function nfRearStart(b) {
  b.st = 'rearwarn'; b.t = NF_REAR.warn; b.vx = 0; b.lastMove = 'rear'; b.turnStreak = 0; b.rearCD = NF_REAR.cd; b.rearSlammed = false;
  beastSound('coil');
}
function nfPace(b, running) { return running ? (b.fury ? 330 : 300) : (b.fury ? 240 : b.phase === 2 ? 210 : 180); }
function foeHitSound(e, big) {
  // (each guardian rings in its own metal: audio.js HIT_BANK; each body its own recording: js/juice.js wraps this)
  if (big) return e && e.kind ? 'bosshit_' + e.kind : 'bosshit';
  if (!e) return 'hit';
  if (typeof isCheetah === 'function' && isCheetah(e)) return typeof kbVoice === 'function' ? kbVoice(e, 'hit_cat', 'hit_wolf') : 'hit_cat';
  if (typeof isWolf === 'function' && isWolf(e)) return 'hit_wolf';
  switch (e.kind) {
    case 'bat': case 'flier': return 'hit_wing';
    case 'sage': return 'hit_robe';
    case 'turret': case 'kiln': return 'hit_housing';
    case 'blob': case 'snare': return 'hit_soft';
    case 'rime': return 'hit_ice';
    case 'surge': return 'hit_spark';
  }
  return 'hit';
}
// her drawn cell as one flat colour, on a scratch canvas: the dash's afterimage
// (and nothing else — one canvas, redrawn per echo, never kept)
const HERO_ECHO = { cv: null, x: null, ox: 170, oy: 250, w: 340, h: 320, rec: false, last: null };
function heroEchoCell(pose, col) {
  if (typeof drawStripCell !== 'function') return null;
  let o = HERO_ECHO.cv;
  if (!o) { o = HERO_ECHO.cv = document.createElement('canvas'); o.width = HERO_ECHO.w; o.height = HERO_ECHO.h; HERO_ECHO.x = o.getContext('2d'); }
  const x = HERO_ECHO.x, keep = typeof G !== 'undefined' ? G.lastStrip : null, rec0 = HERO_ECHO.rec; HERO_ECHO.rec = false;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, o.width, o.height);
  x.translate(HERO_ECHO.ox, HERO_ECHO.oy);
  const drew = drawStripCell(x, pose.key, pose.f, pose.cells, pose.cx, pose.base, pose.height, pose.flip);
  if (typeof G !== 'undefined') G.lastStrip = keep;                // (the diag reads what drew HER, not her echo)
  HERO_ECHO.rec = rec0;
  if (!drew) return null;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height);
  x.globalCompositeOperation = 'source-over';
  return o;
}
function bossScrap(b) {
  const k = b && b.kind;
  return (k === 'alpha' || k === 'horn' || k === 'carrier' || k === 'chime') ? 90 : 140;
}
function hasMod(id) { return !!G.save.abil[id]; }
function hasSkill(id) { return G.save.skills && G.save.skills.indexOf(id) >= 0; }
// evolution: power milestones make the character visibly bigger and better-geared
function evoPts() {
  const s = G.save; if (!s) return 0;
  const bosses = ['Glitch', 'Brood', 'Atlas', 'Zero', 'Prism', 'Mother'].filter(b => s.flags && s.flags['boss' + b]).length;
  return Object.keys(s.abil || {}).length * 2 + (s.skills || []).length * 2 + bosses * 3 + (s.relics || []).length;
}
// THE SILHOUETTE CHANGES ON A VICTORY (.claude/skills/underdog-arc §2.4).
// It used to fire at 5/14/26 hidden points — two abilities and a bought skill
// were tier 1 in a corridor, and a guardian's fall was worth three points of
// nothing in particular. Now the tier IS the count of guardians she has put
// down: 1 on the first, 2 on the third, 3 on the fifth. `extra` lets the
// victory frame count the guardian that is falling this instant, before its
// flag lands after the cut; and a save that already wore a higher tier keeps
// it (never author down, even a save).
function evoTier(extra) {
  const n = (typeof guardiansFelled === 'function' ? guardiansFelled() : 0) + (extra || 0);
  const byWar = n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
  return Math.max(byWar, (G && G.save && G.save.evo) || 0);
}
function relicHas(id) { return G.save.relics && G.save.relics.indexOf(id) >= 0; }

// ---- tile queries against the live room ----
// THE ROOM ABOVE AND THE ROOM BELOW ARE SOLID TOO — for her body, and only
// while it is being moved. A vertical pair is one shaft drawn as two rooms
// (js/game.js, VERTICAL LINKS): the jump up through a hole is real physics into
// the floor of the room above, and a fall lands on what is really under it.
// It is a flag rather than a rule for every query because everything else that
// asks about tiles — the bake, the enemies, the blade breaking a hatch — is
// about THIS room and must keep reading air past its edge.
let tileLinkOn = false;
// GLACIERE'S FLOOR, the Nest's way in, is sealed until she is purified — and, in the robot
// world, until the Hum's sage is too (js/hum-world.js hwNestShut). Every reader of the seal asks here.
function d3KernelShut() {
  const f = G.save && G.save.flags;
  if (!f || !f.bossZero) return true;
  return typeof hwNestShut === 'function' && hwNestShut();
}
// AN AGENT'S CHAMBER KEEPS ITS ROCK WHOLE WHILE HE FIGHTS (2026-12-04; the ledger's boss row, "no place
// to hide"). Every deep chamber (js/world.js GROTTOES, GF1D in js/hum-world.js) keeps a pocket in its roof
// over the duel floor, sealed behind a bite: broken from below it was a room out of the agent's reach —
// the reader climbed into GF1D's and stood there untouched while SMOKER worked the floor under her, and
// the duel never ended (tests/boss-ladder.cjs G). While an agent stands unbeaten in the room the bite is
// rock; once he is locked or purified it is the bite again, and the tile layer and the ground are re-read.
let agentRockWas = null;
function agentHoldsRock() {
  let on = false;
  for (const e of G.enemies || []) if (e.kind === 'sage' && !e.dead && !e.tame && !e.locked) { on = true; break; }
  const key = on ? G.roomId : null;
  if (key !== agentRockWas) { agentRockWas = key; tileDirty = true; surfRoom = null; }
  return on;
}
function tileAt(tx, ty) {
  const g = G.grid;
  if (ty < 0 || ty >= g.length || tx < 0 || tx >= g[0].length) {
    if (tileLinkOn && (ty < 0 || ty >= g.length) && typeof vlinkTile === 'function') return vlinkTile(tx, ty);
    return '.';
  }
  if (G.roomId === 'D3' && ty >= 15 && tx >= 15 && tx <= 17 && d3KernelShut()) return '#';
  // (VENOMSPIRE's hollow east wall holds while she fights: js/hum-world.js)
  if (G.roomId === 'F7' && typeof hwPlugShut === 'function' && hwPlugShut(tx, ty)) return '#';
  // X1: a hard