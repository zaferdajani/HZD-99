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
  // X1: a hardlight bridge seals the floor entrance for the length of the
  // Prowler fight — but ONLY once she is inside and standing clear of it.
  // Until then the way in stays open. It holds through the death collapse,
  // then shatters open again.
  if (G.roomId === 'X1' && G.x1Bridge && G.boss && (!G.boss.dead || (G.boss.deathAnimT || 0) > 0)
      && ty >= 15 && tx >= 6 && tx <= 8) return '#';
  const c = g[ty][tx];
  if ((c === 'B' || c === 'v') && G.save.broken[G.roomId + ':' + tx + ',' + ty]) return '.';
  if (c === 'B' && agentHoldsRock()) return '#';
  // THE HUB'S HATCH IS ROCK UNTIL THE STORY MAKES IT A HATCH (js/progress.js
  // pgHubSealed) — the same shape as D3's sealed floor above. One answer here
  // is the whole seal: the drawing, the knock, the prompt and the blade all ask.
  if (c === 'B' && G.roomId === 'A2' && typeof pgHubSealedTile === 'function' && pgHubSealedTile(tx, ty)) return '#';
  // a FRACTURE world's loose rock is authored '#', so the broken check above
  // never saw it: the claw "broke" it, the save recorded it, and the wall
  // stood there. Checked through a per-room set so that every other solid
  // tile — the hot path of all collision — costs one property read.
  if (c === '#' && looseCut(tx, ty)) return '.';
  return c;
}
// THE LOOSE ROCK SHE HAS ALREADY CUT, for this room. Rebuilt only when the
// room or the save changes, or a tile breaks (breakTile drops it); empty —
// the common case, any world without the fracture — answers in one read.
let looseCutSet = null;
function looseCut(tx, ty) {
  let s = looseCutSet;
  if (!s || s.room !== G.roomId || s.save !== G.save || s.grid !== G.grid) {
    s = looseCutSet = { room: G.roomId, save: G.save, grid: G.grid, keys: null };
    const pre = G.roomId + ':', g = G.grid;
    for (const k in G.save.broken) {
      if (k.indexOf(pre) !== 0) continue;
      const [x, y] = k.slice(pre.length).split(',').map(Number);
      if (g[y] && g[y][x] === '#') (s.keys || (s.keys = new Set())).add(x + y * 4096);
    }
  }
  return !!(s.keys && s.keys.has(tx + ty * 4096));
}
function solidAt(tx, ty) { const c = tileAt(tx, ty); return c === '#' || c === 'B'; }
// FRACTURE worlds: a deterministic scatter of ordinary wall is secretly loose.
// Same tiles every visit, and only ever wall that already has open air behind
// it, so it can never seal a route or open one that leads nowhere.
// THE PLUNGE (Player.update): how long a down-strike is kept live once its own
// window has run out and she is still in the air, the tail it is held at, and
// the hop a grounded DOWN + ATTACK takes over a floor that can be cut.
const PLUNGE_HOLD = 1.4, PLUNGE_TAIL = 0.06, PLUNGE_HOP = 330;
// THE DIVE LANDS. The down-strike that reached the floor ends with her claws —
// or the blade she is carrying — driven into it, for PLUNGE_PUNCH seconds, and
// the blue she fell in goes out through what she hit: a column of it straight
// back up, a wave along the terrain, embers, and the thud. A picture and its
// effects only: what the strike HIT was decided on the way down, by the same
// box it always had.
const PLUNGE_PUNCH = 0.34;
// the blue of the dive (drawPlungeMeteor): its body, its hot core, its embers
const PLUNGE_BLUE = '#2f8dff', PLUNGE_HOT = '#eaf6ff', PLUNGE_EMBER = ['#7fd4ff', '#3f8cff', '#e8f6ff'];
function plungeLand(p) {
  const sw = p.swing || {};
  p.swingVis = { t: PLUNGE_PUNCH, t0: PLUNGE_PUNCH, ang: Math.PI / 2, combo: 0, wield: sw.wield || 0, twin: !!sw.twin,
    weaponMode: sw.weaponMode || 'claws', ay: 1, air: true, punch: true, crest: sw.crest };
  p._rake = null;
  const cx = p.x + p.w / 2, fy = p.y + p.h;
  if (typeof sfx === 'function') sfx('plunge_land');
  cam.shake = Math.max(cam.shake, 4);
  if (typeof padRumble === 'function') padRumble(0.5, 0.4, 110);
  G.plungeLands = (G.plungeLands || 0) + 1;
  if (typeof G !== 'undefined' && G.artProbe) return;
  if (typeof fx === 'function') {
    // what she was falling in keeps going: up, out of the place she struck
    fx('pillar', cx, fy, { rx: 46, ry: 190, dur: 0.42, col: PLUNGE_BLUE, hot: PLUNGE_HOT, power: 1.0 });
    fx('ground', cx, fy - 2, { rx: 104, ry: 26, dur: 0.42, col: PLUNGE_BLUE, hot: PLUNGE_HOT, power: 1.15 });
    fx('flash', cx, fy - 6, { rx: 58, ry: 58, dur: 0.16, col: '#7fd4ff', hot: '#ffffff', power: 0.95 });
  }
  for (let i = 0; i < 12; i++) addPart(cx + rnd(-14, 14), fy - 2, rnd(-150, 150), rnd(-260, -60), rnd(0.28, 0.6), PLUNGE_EMBER[i % 3], rnd(1.4, 2.8), 260, true);
  for (let i = 0; i < 5; i++) addPart(cx + rnd(-16, 16), fy - 1, rnd(-110, 110), rnd(-110, -30), rnd(0.25, 0.45), '#c8b89a', rnd(1.4, 2.4), 520);
}
// WHERE IT LANDS, THE BLUE COMES BACK UP. Canvas light in her own frame, for
// the first part of the landing: tongues of the fire she fell in standing up
// out of the point she drove in, and a flat ring of it running out along the
// floor. The shader layer adds its column and its wave through the terrain on
// top where there is one (plungeLand) — this is the part every device draws.
function drawPlungeImpact(c, pl, sv, pass, tipX, floor) {
  if (!sv || !sv.punch || (typeof G !== 'undefined' && G.artProbe)) return false;
  if (typeof isHero === 'function' && isHero()) return false;
  const p = clamp(1 - sv.t / sv.t0, 0, 1);
  if (p > 0.7) return false;
  const q = p / 0.7, a = Math.pow(1 - q, 1.6), out = 1 - Math.pow(1 - q, 3);
  const slot = Math.floor(p * 16);
  if (typeof G !== 'undefined') G.plungeImpact = { pass, a: +a.toFixed(3) };
  c.save();
  c.globalCompositeOperation = 'lighter';
  if (pass === 'back') {
    for (let i = 0; i < 5; i++) {
      const h1 = hash2(slot + i * 3.3, i + 1.5), len = (48 + 70 * h1) * (0.7 + out * 0.6), w = 13 + 8 * h1;
      const x0 = tipX + (i - 2) * 9 * (0.6 + out), sway = (i - 2) * 7 * out + (h1 - 0.5) * 8;
      const g = c.createLinearGradient(0, floor, 0, floor - len);
      const at = Math.pow(1 - q, 0.9);       // the tongues outlast the ring
      g.addColorStop(0, 'rgba(225,244,255,' + (0.95 * at).toFixed(3) + ')');
      g.addColorStop(0.35, 'rgba(80,165,255,' + (0.7 * at).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(30,80,255,0)');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x0 - w / 2, floor);
      c.quadraticCurveTo(x0 - w * 0.4, floor - len * 0.5, x0 + sway, floor - len);
      c.quadraticCurveTo(x0 + w * 0.4, floor - len * 0.5, x0 + w / 2, floor);
      c.fill();
    }
  } else {
    const rx = 12 + 58 * out, ry = 2.5 + 5 * out;
    c.strokeStyle = 'rgba(47,141,255,' + (0.5 * a).toFixed(3) + ')'; c.lineWidth = 5 * (1 - q * 0.6);
    c.beginPath(); c.ellipse(tipX, floor - 1, rx, ry, 0, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(235,248,255,' + (0.9 * a).toFixed(3) + ')'; c.lineWidth = 1.8;
    c.beginPath(); c.ellipse(tipX, floor - 1, rx, ry, 0, 0, 7); c.stroke();
  }
  c.restore();
  return true;
}
// SHE FALLS LIKE A METEOR, AND IT IS BLUE (owner, 2026-11-15: "it needs to show
// the cat's claw with an after effect of the same blue... as if it's fire
// coming down from it... radiating blue going upward, as if you're actually
// hitting the air on your way down, just like a meteor coming down, but blue
// with a claw"; and of the three crescents the claw rake drew under her: "the
// 3 lines you created is working with a slash, not with going down. The going
// down should be different. Create its own VFX").
//
// So the dive wears no cut at all. It wears the air it is going through:
//   BEHIND HER  a body of blue fire that starts at the claw — or the point of
//               the blade — and streams UP past her, against the fall: one
//               long tail and a handful of tongues that flicker on a 40 ms
//               slot, with a white-hot core up the middle;
//   IN FRONT    the head of the meteor: a bright bow of compressed air cupped
//               under the point, two streams peeling off its ends and up her
//               flanks, and thin streaks of light tearing upward beside her.
// How much of it there is follows how fast she is FALLING, so the hop that
// begins a strike from the ground shows a glint at the claws and the fire
// arrives as she turns over and comes down. Additive light only — the channel
// the art rules leave procedural. Drawn in the strip's own frame (x 0 her
// centre, +x the way she faces, `floor` the sole line the point rests on), so
// it cannot part from the picture it belongs to. No clock is read: the flicker
// is hash2 of the strike's own age (tests/drawclock.cjs). G.artProbe draws
// none of it, because it hangs below and around her and would be measured as
// anatomy.
function plungeMeteorPower(pl, sv) {
  if (!sv || !(sv.ay > 0.5) || sv.punch || pl.on) return 0;
  if (typeof isHero === 'function' && isHero()) return 0;
  if (typeof G !== 'undefined' && G.artProbe) return 0;
  const grow = clamp(((sv.age || 0) - 0.03) / 0.1, 0, 1);
  return grow * clamp(((pl.vy || 0) + 150) / 520, 0.14, 1);
}
function drawPlungeMeteor(c, pl, sv, pass, tipX, floor, tall) {
  const k = plungeMeteorPower(pl, sv);
  if (k <= 0) return false;
  const age = sv.age || 0, slot = Math.floor(age * 25);
  const rich = typeof QUAL === 'undefined' || QUAL.glow;
  const L = tall * (0.75 + 0.7 * k), ty = floor - 3;
  if (typeof G !== 'undefined') G.plungeMeteor = { pass, k: +k.toFixed(3), tipX: +tipX.toFixed(1), len: +L.toFixed(1) };
  c.save();
  c.globalCompositeOperation = 'lighter';
  if (pass === 'back') {
    // the tail: one long body of fire from the point to well above her head
    const tongue = (dx, w, len, sway, a, hot) => {
      const g = c.createLinearGradient(0, ty + 6, 0, ty - len);
      if (hot) { g.addColorStop(0, 'rgba(255,255,255,' + (0.85 * a).toFixed(3) + ')'); g.addColorStop(0.3, 'rgba(170,225,255,' + (0.5 * a).toFixed(3) + ')'); }
      else { g.addColorStop(0, 'rgba(120,205,255,' + (0.72 * a).toFixed(3) + ')'); g.addColorStop(0.35, 'rgba(47,141,255,' + (0.42 * a).toFixed(3) + ')'); }
      g.addColorStop(1, 'rgba(30,80,255,0)');
      c.fillStyle = g;
      const x0 = tipX + dx;
      c.beginPath();
      c.moveTo(x0, ty + 6);
      c.bezierCurveTo(x0 - w * 0.62, ty + 2, x0 - w * 0.5, ty - len * 0.42, x0 + sway, ty - len);
      c.bezierCurveTo(x0 + w * 0.5, ty - len * 0.42, x0 + w * 0.62, ty + 2, x0, ty + 6);
      c.fill();
    };
    tongue(0, 40, L, (hash2(slot, 3.1) - 0.5) * 12, 0.75 * k, false);
    const n = rich ? 5 : 2;
    for (let i = 0; i < n; i++) {
      const h1 = hash2(slot + i * 13.7, i + 0.5), h2 = hash2(slot * 1.3 + i * 5.1, i + 7.9);
      tongue((i - (n - 1) / 2) * (rich ? 8.5 : 13), 15 + h1 * 9, L * (0.42 + 0.5 * h2), (h1 - 0.5) * 16, (0.4 + 0.3 * h2) * k, false);
    }
    tongue(0, 13, L * 0.62, (hash2(slot, 9.7) - 0.5) * 6, 0.8 * k, true);
    // ...and the light gathered at the point, under the claws
    const r = 15 + 7 * k, g = c.createRadialGradient(tipX, ty, 0, tipX, ty, r);
    g.addColorStop(0, 'rgba(255,255,255,' + (0.85 * k).toFixed(3) + ')');
    g.addColorStop(0.35, 'rgba(140,215,255,' + (0.5 * k).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(47,141,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(tipX, ty, r, 0, 7); c.fill();
  } else {
    // the head of it: the bow of air she is pushing, cupped under the point
    // (the light gathered there is in the pass BEHIND her, so the claws and the
    // blade are drawn over it and stay what the eye lands on)...
    c.lineCap = 'round';
    const br = 10 + 5 * k, by = ty - 3;
    c.strokeStyle = 'rgba(47,141,255,' + (0.42 * k).toFixed(3) + ')'; c.lineWidth = 5;
    c.beginPath(); c.arc(tipX, by, br, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke();
    c.strokeStyle = 'rgba(235,248,255,' + (0.92 * k).toFixed(3) + ')'; c.lineWidth = 2;
    c.beginPath(); c.arc(tipX, by, br, 0.16 * Math.PI, 0.84 * Math.PI); c.stroke();
    // ...and the two streams that peel off its ends and go up her flanks
    for (const sd of [-1, 1]) {
      const x0 = tipX + sd * br * 0.93, x1 = tipX + sd * (br + 15 + hash2(slot, sd * 2.3) * 8), y1 = ty - L * (0.46 + 0.14 * hash2(slot + 3, sd * 1.7));
      const gs = c.createLinearGradient(0, by, 0, y1);
      gs.addColorStop(0, 'rgba(200,238,255,' + (0.8 * k).toFixed(3) + ')'); gs.addColorStop(1, 'rgba(47,141,255,0)');
      c.strokeStyle = gs; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(x0, by + 3); c.quadraticCurveTo(x0 + sd * 7, ty - L * 0.16, x1, y1); c.stroke();
    }
    // streaks of it tearing upward beside her — the air going by
    const m = rich ? 6 : 3;
    c.lineWidth = 1.4;
    for (let i = 0; i < m; i++) {
      const ph = (age * (2.6 + (i % 3) * 0.7) + hash2(i, 4.4)) % 1, sx = tipX + (hash2(i + 0.3, Math.floor(age * (2.6 + (i % 3) * 0.7) + hash2(i, 4.4))) - 0.5) * 46;
      const y0 = ty - 8 - ph * L, ln = 9 + 12 * k;
      c.strokeStyle = 'rgba(190,232,255,' + ((1 - ph) * 0.7 * k).toFixed(3) + ')';
      c.beginPath(); c.moveTo(sx, y0); c.lineTo(sx, y0 - ln); c.stroke();
    }
  }
  c.restore();
  return true;
}
// is the floor directly under her one a strike from above will cut?
// (two depths: the ground she stands on is a heightfield that can lift her a
// few pixels clear of the tile under it — on the meadow's hatch, thirteen —
// and the tile is still the floor she is standing on)
function plungeFloorUnder(p) {
  const fracture = typeof brHas === 'function' && brHas('fracture');
  for (const dy of [4, 22]) {
    const ty = Math.floor((p.y + p.h + dy) / TILE);
    for (const wx of [p.x + 3, p.x + p.w / 2, p.x + p.w - 3]) {
      const tx = Math.floor(wx / TILE), q = tileAt(tx, ty);
      if (q === 'B' || (fracture && q === '#' && brLoose(tx, ty))) return true;
    }
  }
  return false;
}
// A BRITTLE FLOOR OVER A WAY DOWN GIVES ALL THE WAY (owner, 2026-11-15: "the
// sword should be below the meadow. But I cannot access it because... it's not
// actually accessing beneath"). The meadow's hatch is two tiles thick. A
// down-strike cut the top course, bounced her off it — and she came down on the
// second course, in a pit one tile deep, with the light and the caption already
// gone because the hatch counted as open the moment its first tile broke. It
// took a second strike nobody was asked for.
//   - the hatch is ONE object: cutting any tile of it takes all of it;
//   - anywhere else, a brittle tile cut from above takes the brittle tile
//     under it too when that one is the room's own bottom edge — a floor over
//     an exit is a floor she is meant to go through, not a puzzle of courses.
function plungeThrough(tx, ty) {
  const g = G.grid; if (!g) return;
  if (typeof PG_HUB !== 'undefined' && G.roomId === PG_HUB.room && tx >= PG_HUB.tx0 && tx <= PG_HUB.tx1 && ty >= PG_HUB.ty && ty <= PG_HUB.ty + 1) {
    for (let y = PG_HUB.ty; y <= PG_HUB.ty + 1; y++) for (let x = PG_HUB.tx0; x <= PG_HUB.tx1; x++)
      if ((x !== tx || y !== ty) && tileAt(x, y) === 'B') G.breakTile(x, y);
    return;
  }
  if (ty + 1 === g.length - 1 && tileAt(tx, ty + 1) === 'B') G.breakTile(tx, ty + 1);
}
function brLoose(tx, ty) {
  if (typeof brHas !== 'function' || !brHas('fracture')) return false;
  if (tileAt(tx, ty) !== '#') return false;
  const h = ((tx * 73856093) ^ (ty * 19349663) ^ (universe().seed | 0)) >>> 0;
  if ((h % 1000) / 1000 > 0.06) return false;
  const open = (x, y) => { const c2 = tileAt(x, y); return c2 !== '#' && c2 !== 'B'; };
  return open(tx, ty - 1) || open(tx, ty + 1) || open(tx - 1, ty) || open(tx + 1, ty);
}
// ---- sprite-sheet helpers (real hand-animated art; see assets/CREDITS.md) ----
function sheetReady(key) { return typeof MEDIA_IMG !== 'undefined' && !!MEDIA_IMG[key]; }
// draw one frame of a uniform sheet, standing on the local origin (feet at 0,0)
function drawSheet(c, key, n, cw, ch, frame, scale, yOff) {
  const img = MEDIA_IMG[key]; if (!img) return false;
  const f = clamp(frame | 0, 0, n - 1);
  const dw = cw * scale, dh = ch * scale;
  c.imageSmoothingEnabled = false;
  c.drawImage(img, f * cw, 0, cw, ch, -dw / 2, -dh + (yOff || 0), dw, dh);
  infEyeArt(c, key, f, -dw / 2, -dh + (yOff || 0), dw, dh);
  c.imageSmoothingEnabled = true;
  return true;
}
// soft contact shadow — the cheapest, strongest "grounded / lit scene" cue
function contactShadow(c, cx, feetY, w, alpha) {
  if (typeof FOE_READ !== 'undefined' && FOE_READ.sil) return;   // a rim's stencil is the body, not its shadow (js/foeread.js)
  c.save();
  const g = c.createRadialGradient(cx, feetY, 1, cx, feetY, w);
  g.addColorStop(0, 'rgba(0,0,0,' + (alpha || 0.4) + ')');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, feetY, w, w * 0.32, 0, 0, 7); c.fill();
  c.restore();
}
// ===========================================================================
// IRREGULARITY IS NOT ELEVATION (owner, 2026-08-24)
//
//   "Since we already created irregular surfaces, these irregular surfaces
//    should not be considered as all to be elevations. There should be room
//    for running on irregular surfaces without jumping. So a minimum
//    irregularity in the surface should not require a jump and certainly
//    should not stop enemies from moving, because most of the enemies now,
//    they cannot move on an irregular surface and it's trapped in creases
//    created by the terrain surface."
//
// Two numbers answer it, and they are deliberately different.
//
// STEP_DOWN is how far below the feet ground still counts as ground — for the
// ledge probe above. It is one tile and a hair — the same step a walker climbs:
// enough that a heap is one continuous floor both ways, small enough that a
// real drop (two tiles) is still a drop.
//
// STEP_UP is how high a body climbs without jumping, and it is set PER BODY
// because the two kinds of body are asking different questions of a step.
//
//   THE PLAYER gets 20 px, and the number was measured rather than chosen.
//
//     A tile step-up COMPOSES with the heightfield: she does not stand on the
//     tile top, she stands on the curve above it, so what stops her is never
//     32 px, it is whatever is left of 32 after the curve has already lifted
//     her. Measured in CV2, she was stopped dead for 473 frames out of 480 by
//     TWO POINT NINE PIXELS of tile — the curve had carried her to within
//     3 px of the step ahead and the square collider still called it a wall.
//     That is the owner's sentence exactly: irregularity treated as elevation.
//
//     So every column of every room was asked what rise it presents to a body
//     standing on the surface. The answer is a long tail concentrated at the
//     bottom: 213 rises under 4 px, 201 more under 8, 181 under 12, 126 under
//     16, 69 under 20 — and then it thins.
//
//     It was set to 20 first and tests/terrainrun.cjs found the boundary being
//     honest rather than theoretical: a TWENTY-ONE PIXEL rise in CV1 still
//     stopped her dead. Twenty-one pixels against a thirty-six pixel body is
//     not a ledge by any reading, so the allowance moved to meet it. 24 is the
//     line, and it is the same number the harness asserts — the contract is
//     that nothing at or under the allowance stops her, so the test cannot
//     drift away from the code.
//
//     It also cost W2's jump lesson its step, and that turned out to be the
//     lesson's fault rather than the threshold's: measured, the step she is
//     taught to jump presented ELEVEN PIXELS of rise. A tutorial demanding a
//     jump over an 11 px lip was already teaching the wrong thing. The step is
//     two tiles now (world.js) and reads as 43 — unmistakably a step, to the
//     collider and to the eye. tests/wake.cjs holds the lesson's order.
//   AN ENEMY gets a whole tile. Nothing is being taught to a crawler. A patrol
//     stuck between two floor knobs is never a design decision, it is a bug
//     with a pulse, so the walkers climb what the terrain generator scatters
//     in front of them. They still cannot climb onto a '=' gantry from the
//     side — that is a platform you jump up through, and letting a blob walk
//     onto one would put enemies on every shelf in the game.
// ===========================================================================
// ===========================================================================
// THE JUMP, AND WHY IT IS THIS HIGH (owner, 2026-08-24)
//
//   "jumping should push me higher than terrain of the above floor to allow me
//    to actually choose direction to land on instead of falling back down"
//
// Measured across all 73 rooms before changing anything: the apex was 139 px —
// FOUR AND A THIRD TILES — and 58.7% of every standable surface above a floor
// sat beyond it. The gap histogram peaks at four tiles (218 of them) and again
// at six (230). So more than half the platforms in the game could not be
// reached from the floor under them, and the commonest tier of all was the one
// just out of reach. He was not describing a feel, he was describing geometry.
//
// 920 puts the apex at 201 px — 6.28 tiles — which clears the six-tile tier
// with margin and leaves the seven-and-up tiers to the double jump, where they
// belong. The float band does the other half of the sentence: see the note at
// the gravity line.
const JUMP_V = 920;        // apex 201 px = 6.28 tiles, with the float below
const JUMP_FLOAT = 150;    // |vy| under this and gravity goes soft: the hang
const JUMP_CUT = 280;      // a released button still leaves a usable hop
// TUNNEL-SAFE TERMINAL FALL SPEED (gamedev skill pack audit, `platformer`'s
// "falling through thin floors" gotcha, 2026-12-23). moveEnt's vertical
// resolver is a discrete per-SIM_STEP check, not a sweep: it only tests the
// tile row her feet land ON after the step, not every row crossed. That is
// provably tunnel-proof against a one-tile-thick floor only while a single
// step moves her at most one tile (TILE / SIM_STEP = 32 / (1/30) = 960 px/s).
// The two uncapped fall states here used 980 and 1020 — both over that line,
// so a long enough fall could in principle skip clean through a thin floor
// on an unlucky frame. Nobody has reported it; the margin was simply never
// checked against the tile grid before. A hair under the line for float
// safety, and ~2-6% slower terminal fall is not something a player feels.
const TERMINAL_VY = 950;
// (16 until 2026-11-16 — half a tile. But a body that climbs a tile (STEP_UP,
// 34 px) and may only step DOWN half of one is a body that walks up a heap and
// cannot come off it: it reached the crest of the hulk between it and her and
// stood there, which the owner met as "this one is trapped now because of the
// terrain". What it can walk up, it can walk down. Two tiles is still a drop.)
const STEP_DOWN = 34;
const PLAYER_STEP_UP = 24;
// her i-frame blink: the dimmed frames' alpha (js/game.js, the world pass). Never so low she is lost in what she stands in front of
const PLAYER_BLINK_A = 0.7;
// a guardian's wake hands her the fight with this many seconds before its body strikes (Boss.update)
const BOSS_HAND_GRACE = 0.6;
const ENEMY_STEP_UP = TILE + 2;
// The obstruction's top in this column, if the body can climb onto it: returns
// the new feet Y, or null. Solid tiles only — never '=' — and it must be able
// to STAND there, body and headroom, or the step is a wall after all.
function stepUpTop(e, tx, lift) {
  const feet = e.y + e.h;
  const base = Math.floor((feet - 1) / TILE);
  let top = null;
  for (let k = 0; k <= 2; k++) {
    const ty = base - k;
    if (!solidAt(tx, ty)) { top = (ty + 1) * TILE; break; }
  }
  if (top == null) return null;
  const rise = feet - top;
  if (rise <= 0.5 || rise > lift) return null;
  // headroom for the whole body at the new height, in this column and the one
  // it is stepping out of — otherwise it is a crawlspace, not a step
  const ny = top - e.h;
  const b0 = Math.floor(ny / TILE), b1 = Math.floor((top - 1) / TILE);
  const ox = Math.floor((e.x + e.w / 2) / TILE);
  for (let ty = b0; ty <= b1; ty++) if (solidAt(tx, ty) || solidAt(ox, ty)) return null;
  return top;
}
function moveEnt(e, dt) {
  // her body, and only hers, collides on past the room's top and bottom
  tileLinkOn = e === player;
  const col = { l: 0, r: 0, u: 0, d: 0 };
  const xStart = e.x;
  e.x += e.vx * dt;
  const t0 = Math.floor(e.y / TILE), t1 = Math.floor((e.y + e.h - 1) / TILE);
  // ...and a blocked move is a STEP before it is a wall (see the note above).
  const lift = (e.stepUp || 0);
  if (e.vx > 0) {
    const tx = Math.floor((e.x + e.w) / TILE);
    for (let ty = t0; ty <= t1; ty++) if (solidAt(tx, ty)) {
      const top = lift > 0 && e.vy >= -1 ? stepUpTop(e, tx, lift) : null;
      if (top != null) { e.y = top - e.h - 0.01; e.vy = 0; col.d = 1; break; }
      e.x = tx * TILE - e.w - 0.01; e.vx = 0; col.r = 1; break;
    }
  } else if (e.vx < 0) {
    const tx = Math.floor(e.x / TILE);
    for (let ty = t0; ty <= t1; ty++) if (solidAt(tx, ty)) {
      const top = lift > 0 && e.vy >= -1 ? stepUpTop(e, tx, lift) : null;
      if (top != null) { e.y = top - e.h - 0.01; e.vy = 0; col.d = 1; break; }
      e.x = (tx + 1) * TILE + 0.01; e.vx = 0; col.l = 1; break;
    }
  }
  const prevB = e.y + e.h;
  e.y += e.vy * dt;
  const x0 = Math.floor(e.x / TILE), x1 = Math.floor((e.x + e.w - 1) / TILE);
  if (e.vy >= 0) {
    const ty = Math.floor((e.y + e.h) / TILE);
    for (let tx = x0; tx <= x1; tx++) {
      const c = tileAt(tx, ty);
      // e.thruPlat: a body falling past one-way ledges on purpose (NULLFANG's
      // pounce at a player on the floor below them)
      if (c === '#' || c === 'B' || (c === '=' && !e.thruPlat && prevB <= ty * TILE + 1)) { e.y = ty * TILE - e.h - 0.01; e.vy = 0; col.d = 1; break; }
    }
  } else {
    const ty = Math.floor(e.y / TILE);
    let bonk = false;
    for (let tx = x0; tx <= x1; tx++) if (solidAt(tx, ty)) { bonk = true; break; }
    // CORNER CORRECTION (opt-in via e.ccorr — the player only). Clipping a
    // ceiling corner by a few pixels on the way up is an aiming error smaller
    // than a paw; the canon answer (Celeste nudges up to 4px, we allow 8) is
    // to slide the body sideways around the corner and keep the jump's speed
    // instead of bonking. Only a small shift qualifies, and only into space
    // that is actually clear for the whole body — otherwise it is a real
    // ceiling and stops her like one.
    if (bonk && e.ccorr) {
      const clearAt = (nx) => {
        const a0 = Math.floor(nx / TILE), a1 = Math.floor((nx + e.w - 1) / TILE);
        for (let tx = a0; tx <= a1; tx++) if (solidAt(tx, ty)) return false;
        const b0 = Math.floor(e.y / TILE), b1 = Math.floor((e.y + e.h - 1) / TILE);
        for (let ty2 = b0; ty2 <= b1; ty2++) if (solidAt(a0, ty2) || solidAt(a1, ty2)) return false;
        return true;
      };
      const dxR = (Math.floor(e.x / TILE) + 1) * TILE + 0.01 - e.x;          // clear the left corner
      const dxL = e.x + e.w - Math.floor((e.x + e.w - 1) / TILE) * TILE + 0.01; // clear the right corner
      if (dxR > 0 && dxR <= 8 && clearAt(e.x + dxR)) { e.x += dxR; bonk = false; }
      else if (dxL > 0 && dxL <= 8 && clearAt(e.x - dxL)) { e.x -= dxL; bonk = false; }
    }
    if (bonk) { e.y = (ty + 1) * TILE + 0.01; e.vy = 0; col.u = 1; }
  }
  // How far below her feet the ground may be and still count as underfoot.
  //
  // A CONSTANT WAS THE WRONG SHAPE, and measuring said so. The first pass used
  // 14 px, reasoning that one frame at full run is ~11 px of travel. Then the
  // curve was asked directly how far it descends over 11 px inside a single
  // tile row: A0/A1/D3 reach 15.9 px, B4 28.9, and the Foundry 51.8. So 14 was
  // under the commonest case — that is the one skip the gait harness still
  // caught — and no constant can be right for all four, because 52 px is a
  // tile and a half and would glue her over real drops.
  //
  // A SLOPE LIMIT is the right shape and is what character controllers use:
  // ground counts as underfoot if reaching it is a walkable descent RELATIVE TO
  // HOW FAR SHE TRAVELLED. Fast, she keeps contact over steeper ground; slow or
  // still, almost none — so it can never quietly hold her over a cliff. The
  // small constant term keeps a standing body on the ground it is standing on.
  //
  // The Foundry stays a fall, and that is correct rather than conceded: a
  // surface that drops 52 px in 11 is not a slope, it is a cliff drawn inside
  // one tile row, and the fix for that lives in the terrain amplitude and not
  // in the collider.
  // The constant term is not padding: buildSurfaceCurve deliberately puts
  // FRACTURES in the curve — 'a slab dropped a few px against its neighbour',
  // up to 16 px of hard break between adjacent samples. A fracture is a step,
  // not a slope, so no speed-proportional term can cover it and a body walking
  // over one falls off a cliff a fifth of her height. 10 clears the downward
  // half of that amplitude at any speed, standing still included.
  const GROUND_SNAP = 10 + Math.abs(e.vx || 0) * dt * 1.6;
  // THE HEIGHTFIELD. The tile resolver above snaps a landing to ty * TILE — the
  // top of a square — which is why the level stayed a flat line however the
  // terrain was drawn. Where the surface curve rises above that tile top, real
  // material was added and she should stand ON it: mounds become things she
  // walks over and jumps onto, not scenery she passes through.
  //
  // Only upward. Where the curve dips below the tile, the square still wins —
  // a body sinking into drawn ground is how a floor stops being trustworthy.
  if (e.vy >= 0 && !e.noHeightfield && typeof groundColumnAt === 'function') {
    const cx = e.x + e.w / 2;
    const gc = groundColumnAt(cx);
    if (gc) {
      const gy = gc[0], gTop = gc[1];      // surface, and the tile top under it
      const feet = e.y + e.h;
      // She is caught by the mound when her feet are between its surface and
      // the square top it was built on — that band IS the added material. The
      // tile top is what proves something solid is holding it up.
      if (gy < gTop && feet > gy - 0.5 && feet <= gTop + 1.5) {
        e.y = gy - e.h - 0.01; e.vy = 0; col.d = 1;
      } else if (e.on && e.vy >= 0 && gy < gTop && feet <= gy && gy - feet <= GROUND_SNAP) {
        // DOWNHILL, which is the half that was missing and the reason running
        // looked wrong. Going UP a mound her feet land inside the band above and
        // she is caught. Going DOWN, the next column's surface is LOWER than her
        // feet, so she is outside that band entirely — unsupported, in mid-air,
        // one frame of gravity, caught again on the next column, over and over.
        //
        // Measured before this line existed: running across level ground she was
        // airborne 8 frames in 24, her feet juddering 20 px, vy spiking to 153,
        // and the pose snapping to a falling plate that is drawn CENTRED instead
        // of from the foot — so she also popped and changed size. She was not
        // running, she was skipping.
        //
        // A body that was standing on the ground keeps standing on it while the
        // ground is still under its feet. That is the ground snap every
        // platformer with slopes has, and it cannot glue her over a pit: the
        // gy < gTop test means there is a solid tile holding this surface up.
        e.y = gy - e.h - 0.01; e.vy = 0; col.d = 1;
      }
    }
  }
  // MACHINES KNOW WHEN THEY ARE STANDING. Only the hero ever set `on`, so for
  // every enemy the downhill branch just above read `e.on` as undefined and
  // never ran: a walker going down a curve left the surface each column and
  // fell back onto the next one — the same skip that branch was written to
  // cure in her — and the hopper-wolf's airborne plate (wolfPose reads
  // `on === false`) could never be chosen, so it ran its walk frames in mid-
  // air. Opt-in (`groundTrack`, set by the Enemy constructor) because the hero
  // and the guardians keep their own flag with their own rules, and a body that
  // does not ask must not have a field written onto it behind its back.
  //
  // `airT` is how long it has been off the ground — the pose reads it so one
  // frame of daylight over a fracture is not drawn as a leap — and `walkD` is
  // floor actually covered, which is what a gait is clocked by (atlas 'walk').
  if (e.groundTrack) {
    e.on = !!col.d;
    e.airT = col.d ? 0 : (e.airT || 0) + dt;
    if (col.d) e.walkD = (e.walkD || 0) + Math.abs(e.x - xStart);
  }
  tileLinkOn = false;
  return col;
}
// WHAT STOPS A SHOT — which is not the same question as what stops a BODY.
//
// '=' is a one-way platform: a body jumps up through it and lands on top. The
// projectile test reused solidAt, which is correctly honest about '=' being
// passable, so every shot fired from under a gantry went straight up through
// the floor and hit whoever was standing on it. Standing on a platform reads
// as cover and therefore has to BE cover — in both directions, and for her own
// shuriken too, which is what makes it a position worth taking rather than a
// place the rules happen to favour her.
function blocksShot(tx, ty) {
  const c = tileAt(tx, ty);
  return c === '#' || c === 'B' || c === '=';
}
// SWEPT, NOT SAMPLED. A shot travels further than a tile in one step whenever
// the machine is slow or the shot is fast, and a point test taken only at the
// end of the step walks it clean through a one-tile floor without ever having
// been inside it. Returns the last free point before the block, or null.
function shotSweep(x0, y0, x1, y1) {
  // a shot that STARTS inside terrain (a turret muzzle buried in its own
  // mounting) is given the step to get out rather than killed on spawn
  if (blocksShot(Math.floor(x0 / TILE), Math.floor(y0 / TILE))) return null;
  const dx = x1 - x0, dy = y1 - y0;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 8));
  let px = x0, py = y0;
  for (let i = 1; i <= steps; i++) {
    const x = x0 + dx * (i / steps), y = y0 + dy * (i / steps);
    if (blocksShot(Math.floor(x / TILE), Math.floor(y / TILE))) return { x: px, y: py };
    px = x; py = y;
  }
  return null;
}
// HOW FAR FROM THE TEETH A RESET SETS HER DOWN, in tiles each way (js/game.js hazardRescue)
const HAZARD_CLEAR = 2;
function hazardNear(tx, ty, r) {
  for (let y = ty - 1; y <= ty + 1; y++) for (let x = tx - r; x <= tx + r; x++) { const c2 = tileAt(x, y); if (c2 === '^' || c2 === 'v') return true; }
  return false;
}
function onSpike(e) {
  const x0 = Math.floor((e.x + 5) / TILE), x1 = Math.floor((e.x + e.w - 5) / TILE);
  const y0 = Math.floor((e.y + 6) / TILE), y1 = Math.floor((e.y + e.h - 2) / TILE);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) { const c2 = tileAt(tx, ty); if (c2 === '^' || c2 === 'v') return true; }
  return false;
}
// IS THERE FLOOR AHEAD? — the ledge probe every patrol turns on, and the
// single line that stopped the whole roster walking.
//
// It used to sample ONE POINT, four pixels below the feet. That was correct
// for as long as a body's feet sat exactly on a tile top, and it stopped being
// correct the day the surface curve became a heightfield: a body standing on a
// mound stands ABOVE the tile that holds the mound up — measured in A1, 9.4 px
// above it, on ground that is perfectly flat — so the probe landed in the air
// row and reported a cliff. Every walker in the game then turned round on
// every frame of every room.
//
// Measured before it was believed, over ten seconds of patrol: the A1 crawler
// covered 44 px and reversed 566 times; the A2 guard 38 px and 583; the C2
// blob 9 px and 592. Six hundred frames, five hundred and ninety-two turns.
// They were not trapped by the terrain's creases — they were vibrating in
// place, and the owner watching them called it exactly right: since the
// irregular surfaces arrived, the enemies cannot move.
//
// So the probe now asks the question the RESOLVER answers, in the two forms
// ground can take:
//
//   THE HEIGHTFIELD, where the curve has added real material above the tile —
//     the same test moveEnt uses to stand a body on it.
//   THE TILES, scanned down a STEP rather than sampled at a point, because
//     ground a few pixels below the feet is ground you walk onto, not a cliff
//     you fall off. The scan stops at one step: a genuine drop still turns a
//     patrol round, which is what keeps enemies off the pits.
// TURN ROUND, OR STAND STILL — but never spin.
//
// Every patrol reads `col.d && !groundAhead(...)` and reverses. That is right
// when the ground runs out ahead and wrong when it has run out BOTH ways: a
// body on an island then flips on every frame forever, which is a different
// bug with the same symptom as the probe bug above and survived the fix to it.
// Measured on the A2 guard: 147 turns in 360 frames, with no ground ahead on
// 124 of them. It reverses only if the other way is actually better.
//
// A THIRD way to hit the same symptom, found tuning the terrain-bumpiness
// pass (owner, 2026-09-11), and this one is not a flicker in the read — it
// is a real, if gentle, SLOPE the crawler is standing on. buildSurfaceCurve's
// own step-ramp (RAD ~1.5 tiles either side of a real one-tile rise, the same
// pass that turns the player's steps into something she runs up) spreads
// CV2's authored lip at the room's own east mouth into a ~48px grade. A body
// partway up that grade is a genuinely ambiguous read — the ground a few px
// ahead really is a different height than the ground a few px behind — so
// the ledge probe flips with it, correctly, every time her feet cross the
// next sub-pixel of gradient: measured 76-156 turns in 360 frames, and it
// tracked her exact sub-pixel position on the slope rather than any one
// broken column.
//
// A time-based cooldown does not fit this shape: the slowest patrol in the
// roster (the blob, ~18-30 px/s under its own breathing) can take several
// seconds to clear a 48px grade, and gating on a clock either reopens before
// she is off it (too short to matter) or holds her motionless in an empty
// room for no reason a player would read as intentional (too long). What
// actually resolves the ambiguity is DISTANCE: once she has moved a tile and
// a half from wherever she last turned, she is off the graded span this
// class of slope produces and any new answer from groundAhead() is a fresh
// question, not the same flicker asked again. Gating on ground actually
// covered, not on time spent, costs a real ledge nothing (the first read
// still turns her) and never traps her — she is walking the whole gated
// span, same direction, at her own speed, not standing still.
const LEDGE_GATE = TILE * 1.5;
function ledgeTurn(e, dir) {
  if (e.turnX != null && Math.abs(e.x - e.turnX) < LEDGE_GATE) return false;
  const should = !groundAhead(e, dir) && groundAhead(e, -dir);
  if (should) e.turnX = e.x;
  return should;
}
function groundAhead(e, dir) {
  const ax = dir > 0 ? e.x + e.w + 3 : e.x - 3;
  const feet = e.y + e.h;
  // A BED OF SPIKES IS NOT GROUND TO WALK ON. The heightfield lays its surface
  // over a spike tile as it does over rock, so the probe below read the Nest's
  // spike beds as floor and walked its machines into them: E2's walker died on
  // its own island's edge inside a second of the room loading, every visit,
  // before she ever saw it (measured 2026-11-25, before and after it grew).
  const sp = tileAt(Math.floor(ax / TILE), Math.floor((feet + 2) / TILE));
  if (sp === '^' || sp === 'v') return false;
  if (typeof groundColumnAt === 'function') {
    const gc = groundColumnAt(ax);
    // gc[0] < gc[1] is the proof that a solid tile is holding this surface up
    if (gc && gc[0] < gc[1] && gc[0] - feet <= STEP_DOWN && feet - gc[0] <= TILE) return true;
  }
  const tx = Math.floor(ax / TILE);
  const t0 = Math.floor((feet + 2) / TILE), t1 = Math.floor((feet + STEP_DOWN) / TILE);
  for (let ty = t0; ty <= t1; ty++) {
    const c = tileAt(tx, ty);
    if (c === '#' || c === 'B' || c === '=') return true;
  }
  return false;
}
// ===========================================================================
// THE WALKERS' GAIT — it starts, it stops, and a turn is a TURN.
//
// Every walker used to write vx = dir * spd outright: full speed on the first
// frame, full speed the other way on the frame it decided to turn round. The
// picture eased round over ~0.18 s (faceVis, dt*5.5) but the velocity had
// already flipped, so for that long every turn slid the body backwards under
// an image still pointing the old way — the moonwalk in the owner's study
// (plan §1). The order is now the order an animal does it in:
//
//   1. BRAKE to a stop, still facing where it was going;
//   2. TURN — the picture comes round while the body stands (and the wolves'
//      plate mirrors on the crossing, which is now a standing flip);
//   3. ACCELERATE the new way, and never before the picture shows that way.
//
// What that buys, measured by tests/enemygait.cjs: outside a brake, sign(vx)
// never disagrees with the side the picture faces. Ledge and wall turns go
// through the same three steps; the brake is short enough (≤ 4 px at the
// fastest patrol in the roster, a swift crawler) that the ledge probe's own
// look-ahead still covers it, so nothing walks off a ledge it used to turn at.
// Tuning lives in docs/combat/ENEMY_CRAWLER.md.
// ===========================================================================
const WALK_ACC_T = 0.16;     // s: standstill -> its own patrol speed
const WALK_BRAKE_T = 0.09;   // s: patrol speed -> standstill
const FACE_RATE = 5.5;       // faceVis units per second, the rate it always turned at
// RECOVERY POSES' CLOCKS — visual only, nothing in the rules reads them. The
// hopper holds its landing crouch for the first third of a second of the gap
// after touchdown; a turret's barrel kicks back for this long after a shot.
const HOP_LAND_T = 0.32;
const TURRET_KICK_T = 0.3;
// the kinds that walk on the floor and therefore turn with their feet. The
// sage is a duelist that BACKS AWAY while facing her on purpose, which is a
// step, not a moonwalk, and keeps its own footwork.
const WALKERS = { crawler: 1, guard: 1, blob: 1, hopper: 1 };
// which side the picture shows: the sign of the eased facing
function faceSide(e) { return (e.faceVis == null ? (e.dir || 1) : e.faceVis) >= 0 ? 1 : -1; }
// where a walker's picture is heading: wherever it is moving, and only once it
// has stopped, wherever it has decided to go
function walkerFaceTarget(e) { return e.vx ? Math.sign(e.vx) : (e.dir || faceSide(e)); }
// drive vx toward `want` (signed px/s) under the three rules above
function enemyGait(e, want, dt) {
  const ref = Math.max(24, e.spd || 24);
  const ws = Math.sign(want), vs = Math.sign(e.vx);
  if (vs && vs !== ws) {                       // 1. braking, never through zero
    const dv = ref / WALK_BRAKE_T * dt;
    e.vx = Math.abs(e.vx) <= dv ? 0 : e.vx - vs * dv;
    return;
  }
  if (!ws) return;
  if (faceSide(e) !== ws) { e.vx = 0; return; } // 2. standing while it turns
  const a = ref / (Math.abs(e.vx) > Math.abs(want) ? WALK_BRAKE_T : WALK_ACC_T) * dt;
  const d = want - e.vx;                        // 3. accelerating (or easing off)
  e.vx = Math.abs(d) <= a ? want : e.vx + Math.sign(d) * a;
}
// AN ATTACK COMMITS THE FACING. A lunge or a leap writes its velocity in one
// frame — that IS the move — so the picture is brought across to that side
// in the same frame rather than eased after it. It only has to cross the
// middle (0.2 past it): the rest of the turn eases on as usual, so the atlas
// still sweeps rather than popping to profile. A no-op when it already faces.
function faceCommit(e, s) {
  if (s && faceSide(e) !== s) e.faceVis = s * 0.2;
}
// FRAME-RATE-PROOF SMOOTHING. `lerp(a, b, 0.1)` once per update is a rate per
// FRAME, and update runs at the display's rate (1/30 s steps on a slow phone,
// 1/144 on a fast monitor), so a flier on a 120 Hz screen closed four times
// faster than on a 30 Hz one. 1 - exp(-k·dt) is the same approach expressed
// per second: k is chosen so that at 60 Hz it equals the old per-frame
// fraction, which keeps the tuning everyone has been looking at.
function smoothK(k, dt) { return 1 - Math.exp(-k * dt); }
// Resolve the same support used by collision, including raised ground and platforms.
// null means open space: never print a shadow on an imaginary floor over a pit.
// WHAT A BODY CASTS LIES ON THE GROUND (owner, 2026-12-05, of NULLFANG's leap: "jumping Nilfang is showing
// shadows, which is fake. There shouldn't be a shadow in the sky"). A shadow drawn at the body's own feet rose
// with every jump. This lays it on the ground under the body's middle (the curve, a tile, a deck) and lets it
// shrink and pale as the body rises; nothing under it in reach, no shadow. tests/ground-shadow.cjs
const GROUND_SHADOW = { seat: 10, reach: 260, shrink: 0.45, pale: 0.75 };
function groundShadowY(cx, feet) {
  let best = Infinity;
  const take = y => { if (Number.isFinite(y) && y >= feet - GROUND_SHADOW.seat && y - feet <= GROUND_SHADOW.reach) best = Math.min(best, y); };
  if (typeof groundColumnAt === 'function') { const gc = groundColumnAt(cx); if (gc) take(Math.min(gc[0], gc[1])); }
  const tx = Math.floor(cx / TILE);
  for (let ty = Math.floor((feet - GROUND_SHADOW.seat) / TILE); ty * TILE <= feet + GROUND_SHADOW.reach; ty++)
    if (solidAt(tx, ty) || tileAt(tx, ty) === '=') { take(ty * TILE); if (best < Infinity) break; }
  for (const p of G.plats || []) if (cx >= p.x && cx <= p.x + p.w) take(p.y);
  return best < Infinity ? best : null;
}
function groundShadow(c, cx, feet, w, alpha) {
  const gy = groundShadowY(cx, feet);
  if (gy === null) return null;
  const air = clamp((gy - feet) / 220, 0, 1);
  contactShadow(c, cx, gy, w * (1 - air * GROUND_SHADOW.shrink), (alpha || 0.4) * (1 - air * GROUND_SHADOW.pale));
  return gy;
}
function shadowGroundY(body, maxDrop = 240) {
  const cx = body.x + body.w / 2, feet = body.y + body.h;
  let support = Infinity;
  const accept = y => { if (Number.isFinite(y) && y >= feet - 2 && y - feet <= maxDrop) support = Math.min(support, y); };
  if (typeof groundColumnAt === 'function') {
    const gc = groundColumnAt(cx);
    if (gc) accept(Math.min(gc[0], gc[1]));
  }
  const tx = Math.floor(cx / TILE);
  for (let ty = Math.floor((feet - 2) / TILE); ty * TILE <= feet + maxDrop; ty++) {
    if (solidAt(tx, ty) || tileAt(tx, ty) === '=') { accept(ty * TILE); if (support < Infinity) break; }
  }
  for (const p of G.plats || []) if (cx >= p.x && cx <= p.x + p.w) accept(p.y);
  return support < Infinity ? support : null;
}

function touchingWall(e, dir) {
  const tx = Math.floor((dir > 0 ? e.x + e.w + 2 : e.x - 2) / TILE);
  const t0 = Math.floor((e.y + 4) / TILE), t1 = Math.floor((e.y + e.h - 4) / TILE);
  // a shaft wall that belongs to the room above is still a wall she can slide
  tileLinkOn = e === player;
  let hit = false;
  for (let ty = t0; ty <= t1; ty++) if (solidAt(tx, ty)) { hit = true; break; }
  tileLinkOn = false;
  return hit;
}

const FLIP_DUR = 0.62;   // the double-jump pirouette, start to finish

// ===========================================================================
// THE ATTACK TABLE — ONE CLAW STAT, A ROW PER MOVE (handoff Part 2, A1-A3).
//
// Player.dmg() is the one stat: 12 x weapon tier x crest x resolve x relics x
// difficulty. Every strike she has is a row here, keyed off that stat, so one
// upgrade lifts every move at once and nothing is hand-rebalanced at a call
// site. Before the table each move carried its own literals inline — the
// finisher's 1.35 inside the swing, 0.6 in the plunge ring, 0.35/0.8 in
// grapple.js, 310/220/120 knockback on every slash, 240 on the throw — and a
// change to one move was a hunt through four files.
//
//   mult        x dmg(). `skill: [id, mult]` replaces it while the skill is owned
//   floor       the least the rounded number may be (moves that always register)
//   feral, wield, purity, crit
//               which CONDITIONAL factors the row takes (ATK_MOD, applied in
//               Player.attackDmg and nowhere else)
//   multi       a sustained move: it re-hits on its own clock, every `every`
//               seconds of GAME time — never per frame and never per update()
//               call, because the loop runs a fixed SIM_STEP and may call
//               update() several times in one frame
//   kb          px/s along the blow's direction. 0 PINS the body where it was
//               struck; null means the move does not knock at all
//   kbV         px/s along the blow's vertical component
//   kbUp        px/s of lift on top of that (null: the move leaves vy alone)
//   kbT         s the body is a thrown object before its own brain resumes
//   freeze      hit-stop on contact, s. For a multi-hit, on its FIRST contact
//   tickFreeze  hit-stop on a multi-hit's later contacts (0: no stutter)
//   freezeBig   hit-stop against a guardian, where it differs
//   recoil      px/s her own blow pushes HER back
//   crest       the row is HER SWING (slash, finisher): the seal that sets her
//               fighting style scales its kb, kbV and freeze (CREST_ATTACK in
//               js/game.js, C1). Damage is never touched by it
//
// A1 — the damage is exactly what each move dealt before the table existed.
// tests/attacks.cjs swings every row across a matrix of builds and checks it
// against the pre-refactor formulas, written out by hand in the harness.
//
// A2 — KNOCKBACK, CHOSEN PER MOVE, and why:
//   slash      310  the jab, unchanged. A chain's opener must leave the foe
//                   inside the next beat's reach: 310 over 0.26 s carries a
//                   crawler ~50 px, which the next beat still covers.
//   finisher   465  1.5x the jab, ~80 px. The third beat ENDS the exchange and
//                   buys her space; at 310 (the old number, the same as the
//                   jab) the finisher landed like the first hit.
//   throw      465  the thrown blade is the spear (Silksong's Silkspear: 1.5x
//                   magnitude), along its flight. Was 240.
//   throwBack    0  the RETURN pass still cuts, but pins. A blade flying home
//                   that carried the foe with it dragged it onto her — the old
//                   240 toward the catcher made the throw punish the thrower.
//   swirl        0  a multi-hit PINS (Silksong's multi-hitters use 0). The ring
//                   is worth standing in only if what it catches stays caught;
//                   the old 120 px/s outward shove walked a foe out of a 62 px
//                   ring before the last pass. The 60 px/s lift stays: juggled,
//                   not thrown, exactly as the swirl's own note says.
//   burst      420  the radial "get off me", unchanged.
//   plunge     260  the ring beside the pogo, radial, unchanged.
//   grapHit    260  the claw's arrival strike, unchanged; she bounces off it.
//   grapBite  null  the bite holds the foe on the line while she reels in.
//   thunder      0  NOSTOS's bolt falls from straight above: it pins and lifts.
//   risecut         the up-slash launcher: the slash's push, then a fixed 430
//                   lift that meets an air chain — kept exactly as it was.
//   clash      260  every parry (js/parry.js parryClash: the perfect guard and
//                   GRAVEHORN's strike on his horn): steel on steel, no damage,
//                   the attacker is shoved back on its heels.
//   counter    360  the parry's answer (js/parry.js): FLAT 36, upgrades do not
//                   scale it (Silksong's Cross Stitch is 15 flat on a 5 needle).
//   soar         0  Volt Soar (js/soar.js): FLAT 48 to everything she passes,
//                   pinned and thrown upward, out of her way.
//
// A3 — only the FIRST contact of a move freezes the game. The swirl froze
// 35 ms on every pass: four stutters in the one move whose point is that you
// watch it. Its later passes now freeze 0 (tickFreeze). Ranged kit — stars,
// suits, the wave, the EMP — is priced in ammo and volts, not in the claw
// stat, and is deliberately not in this table.
// ===========================================================================
const ATK_MOD = {
  feral: 1.45,                // FERAL CLAWS (clawT): the claws rake deeper
  wield: [1, 1.25, 1.45],     // bare paws / a crystal / the joined blade
  purity: 1.3,                // skill 'purity': a pure edge on a guardian or the corrupted
  crit: 2, critChance: 0.1,   // relic 'lens'
};
const ATTACKS = {
  slash:     { mult: 1, feral: 1, wield: 1, purity: 1, crit: 1, crest: 1,
               kb: 310, kbV: 220, kbUp: 120, kbT: 0.26, freeze: 0.05, freezeBig: 0.06, recoil: 62 },
  finisher:  { mult: 1.35, skill: [['reach', 'calc'], 1.55],   // (Long Rake: Combat Calculus folded into it)
              feral: 1, wield: 1, purity: 1, crit: 1, crest: 1,
               kb: 465, kbV: 220, kbUp: 120, kbT: 0.30, freeze: 0.085, recoil: 130 },
  risecut:   { mult: 1, kbUp: 430, kbT: 0.4, lift: 300 },   // rides on the slash it launches from
  plunge:    { mult: 0.6, kb: 260, kbUp: 180, kbT: 0.3 },
  throw:     { mult: 1.15, skill: ['boomer', 1.45], kb: 465, kbT: 0.22, freeze: 0.05 },
  throwBack: { mult: 1.15, skill: ['boomer', 1.45], kb: 0, kbT: 0.22, freeze: 0.05 },
  swirl:     { mult: 0.95, floor: 1, multi: true, every: 0.16,
               kb: 0, kbUp: 60, kbT: 0.16, freeze: 0.035, tickFreeze: 0 },
  burst:     { mult: 3.2, kb: 420, kbV: 200, kbUp: 180, kbT: 0.3, freeze: 0.12 },
  thunder:   { mult: 1.6, kb: 0, kbUp: 180, kbT: 0.3 },
  grapBite:  { mult: 0.35, floor: 1, kb: null, freeze: 0.035 },
  grapHit:   { mult: 0.8, floor: 1, kb: 260, kbUp: 160, kbT: 0.26, freeze: 0.07 },
  clash:     { mult: 0, kb: 260, freeze: 0.14 },
  counter:   { mult: 0, flat: 36, kb: 360, kbUp: 160, kbT: 0.3, freeze: 0.09 },
  soar:      { mult: 0, flat: 48, kb: 0, kbUp: 320, kbT: 0.3, freeze: 0.04 },
};
// every row carries every field, so a reader (or the Forge) never has to know
// which ones a move happened to need
for (const id in ATTACKS) ATTACKS[id] = Object.assign({ id, mult: 1, skill: null, floor: 0,
  flat: 0, feral: 0, wield: 0, purity: 0, crit: 0, crest: 0, multi: false, every: 0, kb: null, kbV: 0, kbUp: null,
  kbT: 0, freeze: 0, tickFreeze: 0, freezeBig: null, recoil: 0 }, ATTACKS[id]);
// Knockback, from the row. dx/dy are the blow's unit direction. Guardians and
// turrets are never moved by her blows; returns whether this body was.
// A row marked `crest` (the swing's two rows) is scaled by the attack block of
// the seal that set her style (CREST_ATTACK, js/game.js): a fixed blow never is.
function attackKnock(e, id, dx, dy) {
  const A = ATTACKS[id];
  if (A.kb == null || (typeof Boss !== 'undefined' && e instanceof Boss) || e.kind === 'turret') return false;
  e.kbT = A.kbT;
  const ck = A.crest && !A.flat ? crestSwingMul('kb') : 1;
  if (A.kb) e.vx += dx * A.kb * ck; else e.vx = 0;        // 0 PINS
  if (A.kbUp != null) e.vy = Math.min(e.vy, 0) + (dy || 0) * A.kbV * ck - A.kbUp;
  return true;
}
// Hit-stop, from the row. `later`: a multi-hit's contact after its first.
function attackFreeze(id, big, later) {
  const A = ATTACKS[id];
  const f = (later ? A.tickFreeze : (big && A.freezeBig != null ? A.freezeBig : A.freeze))
    * (A.crest && !A.flat ? crestSwingMul('freeze') : 1);
  if (f > 0) G.hitStop = Math.max(G.hitStop || 0, f);
  return f;
}

// ===========================================================================
// THE SLASH, DEFINED ONCE.
//
// The paw's pose and the claw effect used to be authored separately — two
// hand-tuned sets of angles that had no reason to agree, and did not. The
// effect swept one way while the limb throwing it swung another, which is the
// exact thing that reads as "the hand is not moving with the slash".
//
// Both now come from this table. Each beat of the string is one DIAGONAL rake:
// a cat pulls its claws down and back toward itself, it does not swipe flat and
// away. And each beat is thrown by a different paw — right, then left, then
// both crossing — so a three-hit string is three different motions instead of
// one arm doing everything.
//
//   hand : F front paw, B rear paw, X both (the finisher crosses them)
//   a0→a1: where the paw starts and finishes, in radians around the shoulder,
//          relative to the aim. Positive is DOWNWARD on this canvas, so every
//          arc here ends lower than it starts.
//   r0→r1: reach at the start and at full extension
// ===========================================================================
// THE SWIRL — the twin-blade supercharge. Numbers in seconds, because the loop
// is a fixed-step float accumulator and frame integers would be fabricated
// precision (see the combat skill, §0.1).
//
//   startup   ~0     she is already committed when the charge releases
//   active    0.64   FOUR passes, one every 0.16
//   recovery  0.30   she lands out of the turn; this is the cost
//
// Her own recovery is the risk she is buying the ring with. 300 ms is longer
// than any of her combo beats (0.23–0.33) and is meant to be felt: the swirl is
// a decision, not a better button.
// The pass clock is the swirl row's `every` (ATTACKS above): one number.
const SWIRL_T = 0.64, SWIRL_STEP = ATTACKS.swirl.every, SWIRL_R = 62;
// the plate's diagonal pogo (C1) rebounds her FORWARD at her own run speed, so
// holding on carries her over what she struck and letting go lets it bleed off
const DIAG_POGO_VX = 340;
const SLASH = [
  { hand: 'F', a0: -0.95, a1: 0.42, r0: 11.5, r1: 21 },   // beat 1 — right paw, steep down-rake
  { hand: 'B', a0: -0.45, a1: 0.92, r0: 11, r1: 20 },     // beat 2 — left paw, shallower, crosses under
  { hand: 'X', a0: -1.05, a1: 0.55, r0: 12, r1: 23 },     // beat 3 — both, closing in an X
];
// the rear paw's half of the finisher travels the other way, so the two arcs
// cross rather than chasing each other
const SLASH_X_B = { a0: 0.75, a1: -0.8, r0: 12, r1: 21 };
// Both forelegs are built the same way; the far one is simply darker, so the
// two read as near and far rather than as one arm that changed sides.
// ===========================================================================
// ONE LIMB. NO BEADS. THIS IS A RULE, NOT A PREFERENCE.
//
// The owner has ruled out the jointed arm repeatedly, and it kept coming back
// because of what is written just below this line in the previous version of
// this comment: an argument that a machine's arm SHOULD show its segments, and
// that a smooth taper reads as flesh. That argument is mine, it is about my
// taste, and it was never what was asked for. Worse, the last round of this
// only SOFTENED it — three beads became two, the shoulder puck was flattened,
// and the note congratulated itself for it. A rule half-applied is a rule
// ignored with extra steps.
//
// So: her arm is ONE piece. A single continuous tapered casing from shoulder
// to wrist, thick where it leaves the shoulder and narrow at the paw, bending
// through the elbow as a CURVE rather than a hinge. No pucks. No rings. No gap
// at the bend. Nothing on the limb that reads as a bead on a string.
//
// It still bends — the IK solve is unchanged, and the elbow is still where the
// elbow was — but the bend is in the silhouette, the way it is in the opening
// film, instead of being announced by hardware bolted to the outside.
//
// tests/hero.cjs enforces this: it spies on the draw and fails if a joint is
// ever stamped onto her arm. That is the only version of this rule that has
// ever survived a week.
function armBone(c, x0, y0, x1, y1, w, trim, dark, mid, lit) {
  const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d;
  const ax = x0 + ux * trim, ay = y0 + uy * trim;
  const bx = x1 - ux * trim, by = y1 - uy * trim;
  c.lineCap = 'round';
  c.strokeStyle = dark; c.lineWidth = w + 1.8;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
  c.strokeStyle = mid; c.lineWidth = w;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
  if (lit) {                                     // top-lit edge along the casing
    c.strokeStyle = lit; c.lineWidth = Math.max(0.9, w * 0.3);
    c.beginPath();
    c.moveTo(ax - uy * w * 0.24, ay + ux * w * 0.24 - 0.6);
    c.lineTo(bx - uy * w * 0.24, by + ux * w * 0.24 - 0.6);
    c.stroke();
  }
}
// KEPT, AND DELIBERATELY UNCALLED. This stamped the pucks onto her arm and is
// the exact thing the rule forbids. It stays as a named function so
// tests/hero.cjs can spy on it and fail the build the moment anything calls it
// again — a rule with a tripwire under it, rather than a rule in a comment.
function armJoint(c, x, y, r, dark, mid, glow) {
  if (typeof G !== 'undefined' && G) G._armJointCalls = (G._armJointCalls || 0) + 1;
  c.fillStyle = dark;
  c.beginPath(); c.arc(x, y, r + 0.9, 0, 7); c.fill();
  c.fillStyle = mid;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  if (glow) { c.fillStyle = glow; c.beginPath(); c.arc(x, y, r * 0.42, 0, 7); c.fill(); }
}
// The limb, as one shape. Sampled along shoulder -> elbow -> wrist as a single
// quadratic through the elbow, with the half-width tapering along it, so the
// outline is continuous and the bend is a curve rather than a corner.
const ARM_SEG = 14;
function armBones(c, shX, shY, ex, ey, hx, hy, far, glow) {
  c.lineJoin = 'round';
  const dark = far ? 'rgba(32,41,54,0.92)' : 'rgba(38,48,62,0.92)';
  const mid = far ? '#6d7a8c' : '#8593a6';
  const lit = far ? 'rgba(190,205,224,0.34)' : 'rgba(226,236,250,0.52)';
  const w0 = (far ? 3.4 : 3.8) * 1.16;          // shoulder half-width
  const w1 = (far ? 3.4 : 3.8) * 0.62;          // wrist half-width
  // the elbow is the control point of ONE curve, not a hinge between two bones
  const px = [], py = [], pw = [];
  for (let i = 0; i <= ARM_SEG; i++) {
    const t = i / ARM_SEG, u = 1 - t;
    px.push(u * u * shX + 2 * u * t * ex + t * t * hx);
    py.push(u * u * shY + 2 * u * t * ey + t * t * hy);
    // taper, with a little swell through the forearm so it is a limb and not
    // a cone — a straight linear taper is the other way to look wrong
    pw.push((w0 + (w1 - w0) * t) * (1 + 0.10 * Math.sin(t * Math.PI)) * 0.5);
  }
  const side = (sign) => {
    for (let i = 0; i <= ARM_SEG; i++) {
      const j = sign > 0 ? i : ARM_SEG - i;
      const a2 = px[Math.min(ARM_SEG, j + 1)] - px[Math.max(0, j - 1)];
      const b2 = py[Math.min(ARM_SEG, j + 1)] - py[Math.max(0, j - 1)];
      const d = Math.hypot(a2, b2) || 1;
      const nx = -b2 / d * pw[j] * sign, ny = a2 / d * pw[j] * sign;
      const X = px[j] + nx, Y = py[j] + ny;
      if (i === 0 && sign > 0) c.moveTo(X, Y); else c.lineTo(X, Y);
    }
  };
  // contour, then the casing, as ONE closed outline
  c.beginPath(); side(1); side(-1); c.closePath();
  c.fillStyle = dark; c.fill();
  c.save(); c.clip();
  c.fillStyle = mid;
  c.beginPath(); side(1); side(-1); c.closePath(); c.fill();
  // one continuous top-lit edge running the whole length — the read that
  // replaces the hinge: light says where the limb turns
  c.strokeStyle = lit; c.lineWidth = Math.max(0.9, w0 * 0.34);
  c.beginPath();
  for (let i = 0; i <= ARM_SEG; i++) {
    const a2 = px[Math.min(ARM_SEG, i + 1)] - px[Math.max(0, i - 1)];
    const b2 = py[Math.min(ARM_SEG, i + 1)] - py[Math.max(0, i - 1)];
    const d = Math.hypot(a2, b2) || 1;
    const X = px[i] - b2 / d * pw[i] * 0.5, Y = py[i] + a2 / d * pw[i] * 0.5 - 0.5;
    if (i === 0) c.moveTo(X, Y); else c.lineTo(X, Y);
  }
  c.stroke();
  c.restore();
  // the one light she keeps: a soft glow INSIDE the casing at the elbow, with
  // no ring and no edge — the machine showing through the shell rather than a
  // bolt sitting on it
  if (glow) {
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
    const gg = c.createRadialGradient(ex, ey, 0, ex, ey, w0 * 1.5);
    gg.addColorStop(0, glow); gg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gg; c.beginPath(); c.arc(ex, ey, w0 * 1.5, 0, 7); c.fill();
    c.restore();
  }
}
function armPaw(c, hx, hy, wr, spread, far) {
  c.save(); c.translate(hx, hy); c.rotate(wr);
  const k2 = far ? 0.9 : 1;
  c.fillStyle = far ? 'rgba(32,41,54,0.9)' : 'rgba(38,48,62,0.9)';   // contour
  c.beginPath(); c.ellipse(0.3, 0, 4.1 * k2, 3.5 * k2, 0, 0, 7); c.fill();
  for (let k = -1; k <= 1; k++) {
    c.beginPath(); c.arc(2.5 * k2, k * 1.65 * spread, 1.9 * k2, 0, 7); c.fill();
  }
  c.fillStyle = far ? '#9fadc0' : '#dbe3ef';
  c.beginPath(); c.ellipse(0.3, 0, 3.2 * k2, 2.6 * k2, 0, 0, 7); c.fill();   // pad
  c.fillStyle = far ? '#b6c3d4' : '#f2f6fd';
  for (let k = -1; k <= 1; k++) {                                            // three toes
    c.beginPath(); c.arc(2.5 * k2, k * 1.65 * spread, 1.1 * k2, 0, 7); c.fill();
  }
  c.restore();
}
// Where the throwing paw is RIGHT NOW. One function, so nothing downstream can
// disagree with it: the limb is drawn here and the effect is rotated by it.
function slashPose(sv, face, back) {
  const S = back ? Object.assign({}, SLASH[2], SLASH_X_B) : SLASH[sv.combo] || SLASH[0];
  const raw = clamp(1 - sv.t / sv.t0, 0, 1);
  // ANTICIPATION: the paw pulls back past the start of the arc for the first
  // beat, then whips through it
  const pr = raw < 0.18 ? -(raw / 0.18) * 0.3 : (raw - 0.18) / 0.82;
  const prc = Math.max(0, pr);
  const aim = sv.ang * (face < 0 ? -1 : 1);          // local space; already flipped
  const span = S.a1 - S.a0;
  return {
    hand: S.hand,
    dir: span >= 0 ? 1 : -1,                          // which way this arc sweeps
    ang: aim + S.a0 + span * pr,
    reach: (pr < 0 ? S.r0 - 1 : S.r0) + (S.r1 - S.r0) * Math.sin(prc * Math.PI),
    p: raw,
  };
}

// ===========================================================================
// THE JOINT LAYER — why her limbs used to snap.
//
// Every pose in this rig was evaluated fresh each frame and drawn exactly
// where the formula said. That is fine while one formula is running, but the
// moment the state changed — run to swing, swing to idle, ground to air, hurt
// to anything — the arm was simply somewhere else on the next frame. No amount
// of polish inside a single pose fixes that; the eye reads the seam between
// poses, not the poses.
//
// So the joints now have MEMORY. Each one carries a value and a velocity and
// is driven toward its target by a critically-damped spring: it arrives
// instead of appearing, carries a little of its old motion into the new pose,
// and settles. That single change smooths every transition in the game at
// once, in every direction she can face and every motion she can be in,
// including ones nobody thought to hand-tune.
// ===========================================================================
const RIG_MAXDT = 1 / 30;      // a dropped frame must never fling a limb
function rigStep(s, key, target, stiff, dt) {
  const p = '_' + key, v = '_' + key + 'v';
  if (s[p] === undefined) { s[p] = target; s[v] = 0; return target; }
  // Sub-step, and take the step size FROM the stiffness. A fixed sub-step is
  // the classic way to blow one of these up: a stiff spring integrated at a
  // step near its own period does not settle, it diverges — and a limb that
  // diverges leaves the screen. The step is bounded by the damping term, so
  // the stiffest joint here stays as stable as the loosest.
  const damp = 2 * Math.sqrt(stiff);
  const hMax = Math.min(RIG_MAXDT, 1.4 / damp);
  let left = Math.min(dt, 0.1);
  while (left > 1e-6) {
    const h = Math.min(left, hMax);
    s[v] += (stiff * (target - s[p]) - damp * s[v]) * h;
    s[p] += s[v] * h;
    left -= h;
  }
  return s[p];
}
// the same spring, but on a circle: always take the short way round, so an
// angle crossing ±π drags through the near side instead of unwinding
function rigAng(s, key, target, stiff, dt) {
  const p = '_' + key;
  if (s[p] !== undefined) {
    let d = target - s[p];
    while (d > Math.PI) { s[p] += Math.PI * 2; d -= Math.PI * 2; }
    while (d < -Math.PI) { s[p] -= Math.PI * 2; d += Math.PI * 2; }
  }
  return rigStep(s, key, target, stiff, dt);
}
// Two-bone IK. The elbow used to be pinned at a fixed angular offset from the
// shoulder→hand line, so it bent by the same amount whether the arm was tucked
// or fully extended — the giveaway that nothing underneath was jointed. Now the
// upper arm and forearm have LENGTHS, and the elbow lands wherever those two
// lengths can actually meet the hand.
function rigIK(sx, sy, hx, hy, l1, l2, bend) {
  const dx = hx - sx, dy = hy - sy;
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01, (l1 + l2) * 0.998);
  const base = Math.atan2(dy, dx);
  const cosA = clamp((d * d + l1 * l1 - l2 * l2) / (2 * d * l1), -1, 1);
  const a = base + Math.acos(cosA) * bend;
  return { x: sx + Math.cos(a) * l1, y: sy + Math.sin(a) * l1, base };
}

// ---- HER AUTHORED BODY -----------------------------------------------------
// assets/characters/hero/states.png: one keyed, foot-aligned cell per state,
// assembled by tools/herostates.cjs. Indexed BY NAME, never by number — the
// tool's STATES array is the wire format, and naming keeps appending to it safe.
//
// This is the arrangement NOSTOS's hero has always used (drawHeroSprite first,
// the procedural rig as the fallback), pointed at her for the first time. Her
// procedural body is not deleted: it draws until the sheet loads, and it draws
// forever if the sheet is missing.
// Registration and anatomical scale are prepared by tools/hero-delivery.cjs.
const HERO_REG = {};
const HERO_CELL = {
  idle: 0, walk_a: 1, walk_b: 2, run_a: 3, run_b: 4, rise: 5, apex: 6,
  fall: 7, land: 8, dash: 9, skid: 10, wall_cling: 11, djump_jet: 12,
  claw_1: 13, claw_2: 14, finisher: 15, charge: 16, burst: 17, hurt: 18,
  heal: 19, song: 20, slump: 21, walk_c: 22, run_c: 23,
};
const HERO_CELLS = 24;
// All replacement locomotion states are already right-facing.
const HERO_CELL_MIRROR = {}; // Every replacement locomotion frame faces right.
// Shared delivery scale preserves the approved guard's world-space size.
const HERO_DELIVERY_K = 1.441025641025641;
const HERO_POSE_K = {};
// The plate is drawn from the FOOT, like everything else in this file: y=0 is
// the floor and up is negative. HERO_DH is the whole cell's height in world
// units — bigger than she is, because the cell has headroom over her ears — and
// HERO_FLOOR is the 4px margin herostates.cjs leaves under the grounded poses,
// scaled into those units so her soles land on y=0 and not just near it.
// HERO_FLOOR sinks the plate to the SOIL LINE: the cells carry a baked
// contact shadow and a few px of margin under the feet, and anchoring the
// cell bottom to the floor stood her on top of the grass fringe — reported
// as "running on top of grass instead of the ground". Sunk, her feet meet
// the dirt and the front grass blades brush her ankles, which is what
// standing IN a meadow looks like.
const HERO_DH = 60, HERO_FLOOR = 6;
// HER PRESENCE SCALE, shared (owner, from his phone: "my hero is so small... increase by twenty to thirty percent";
// grows with her evolution). Player.draw applies it; anything else that draws HER in the world (js/wakeroom.js) must
// apply the same, or she changes size the moment the other path takes over (owner, 2026-12-04: "Why is the hero in
// two sizes? Whenever it leaves the chair, it starts as small and then suddenly it grows bigger").
const PLAYER_VIS = 1.25;
function playerVisK() { const evo = typeof evoTier === 'function' ? evoTier() : 0; return PLAYER_VIS * (1 + evo * 0.07); }
// 1.78 read as oversized against NPCs and enemies (owner, 2026-09-11); cut
// 25% to 1.335, still too big by the owner's own follow-up the same day —
// a second 25% cut lands at 1.00125, effectively the ORIGINAL unscaled
// body (1.78 * 0.75 * 0.75 ~= 1). Rounded to exactly 1.0 rather than kept
// at a spurious-precision 1.00125. Still visual only; collision and attack
// reach are unchanged. NPC/enemy art scale (js/atlas.js ATLAS/ATLAS2) is
// corrected the same direction, by the same compounded 0.5625 factor —
// which returns every one of those k-values to its own original Sep-2
// value, since they were tuned against this constant before it existed
// (i.e. against an implicit 1.0).
const HERO_SCREEN_SCALE = 1.0;
// js/presentation.js loads before this file (source-files.json), so its own
// PRESENTATION.heroVisualScale literal can't read this constant at
// declaration time — it has to be synced here, once, after both exist.
// Skipping that step is exactly how the two went stale against each other
// last time (tests/reconciliation.cjs caught PRESENTATION still saying
// 1.335 while this constant had already moved to 1.335, then to 1.0).
if (typeof PRESENTATION !== 'undefined') PRESENTATION.heroVisualScale = HERO_SCREEN_SCALE;
// Six frames of the real blow per attack (js/media.js swingClaw1 and friends).
// All four are fired: combo 1, combo 2, the combo-3 finisher and the charged
// burst. Anything not here still falls through to its pose cell, which is the
// contract the half-done set shipped under and is worth keeping.
//
// K IS PER STRIP AND IT IS MEASURED, NOT CHOSEN. A strip cell is square and
// the figure fills whatever fraction of it that swing's widest frame allows —
// so drawing every strip at HERO_DH makes her a different size in each attack.
// Each k matches the strip cell that holds the SAME POSE as the sheet cell it
// replaces (tools/swingk.cjs prints them): the sheet's subject fraction over
// the strip's, so the character comes out the size she already was.
//   claw_1   sheet 140/169  strip 236/320 (cell 0, the guard)
//   claw_2   sheet 140/169  strip 306/320 (cell 2, the arm extended)
//   finisher sheet 131/169  strip 283/320 (cell 0, both arms up)
//   burst    sheet 132/169  strip 241/320 (cell 5, arms flung wide)
// ---------------------------------------------------------------------------
// THE TRANSITION LAYER — what separates this body's motion from a studio's.
//
// Measured, not assumed: tools/statecensus.cjs plays the real game headlessly
// and counts what the body actually does. Over two minutes across fifteen
// rooms it changes pose 446 times a MINUTE, and the jump arc alone —
// rise>apex>fall — is 12% of every change that happens. Every one of those is
// currently a hard cut between two stills.
//
// A studio does not draw the poses and cut between them; it draws the MOVE and
// lets the pose be whatever frame the move is on. The mechanism for that is
// already in this file — drawRoboSwing indexes a fired strip by the swing's
// own clock — it was just wearing an attack's name. Generalised here.
//
// THE TRIGGERS ARE THE CLOCKS THE PHYSICS ALREADY KEEPS. landT counts out the
// impact, skidT the turn, takeoffT the push; every transition worth drawing
// already has a timer, because the game already knew the moment was happening.
// A pose is simply what gets drawn when there is no clip for that clock.
//
// Anything with no strip fired falls through to its pose cell — the same
// contract the half-finished swing set shipped under, and the reason this can
// land before the art does.
const HERO_TRANS = {
  // st: { key, cells, k, t: p => timer, t0: p => duration }
  // A cells count of 0 means the strip is not fired yet: drawRoboTrans skips
  // it and the pose cell draws, which is the contract everything here ships
  // under. The counts are filled in by the cut (tools/vidstrip.cjs auto:N).
  // k is measured by tools/swingk.cjs against the sheet cell of the same
  // moment (land 8, skid 10, dash 9) so she keeps her size across the change.
  // DRAWN (2026-09-15). Four cells: touch, absorb, rise, stand — the compression
  // the census called the most conspicuous thing missing, because a drop that
  // ends with no squash is the clearest "this body has no weight" tell there is.
  // k against the sheet's land cell 8 (211 of 300) using cell 1, the absorb.
  land: { key: 'transLand', cells: 4, k: HERO_DELIVERY_K, t: p => p.landT, t0: p => p.land0 || 0.12 },
  // DRAWN (2026-09-15), replacing a two-cell filmed stand-in with the real
  // turnaround: plant, lean against the momentum, whip round, settle. k against
  // the sheet's skid cell 10 (210 of 300) using cell 1, the braced lean.
  skid: { key: 'transSkid', cells: 4, k: HERO_DELIVERY_K, t: p => p.skidT, t0: p => p.skid0 || 0.14 },
  // DRAWN (2026-09-15): six cells, stand -> drop -> drive -> recover. k against
  // the sheet's dash cell 9 (240 of 300) using the strip's cell 2, which holds
  // that same low driving pose — cell 0 is her standing and would read 15% out.
  dash: { key: 'transDash', cells: 6, k: HERO_DELIVERY_K, t: p => p.dashT, t0: p => p.dash0 || 0.16 },
  // the knockback (§2aw, 2026-09-05): flung back with the impact sparks,
  // lands, straightens — six cells over the 0.3 s the pose timer holds.
  // k 0.90: the sheet's hurt cell stands 204 (airborne) against the strip's
  // flung cell at 257 measured to the idle's 231.
  // DRAWN (2026-09-15): struck, head snapped back, recoiling, recovering — and
  // her visor does the acting, going to a pained squint in the middle cells.
  // k against the sheet's hurt cell 18 (204 of 300) using cell 1, the impact.
  hurt: { key: 'hzdHurt', cells: 4, k: HERO_DELIVERY_K, t: p => p.hurtPoseT, t0: () => 0.3 },
  // THE MEND (2026-09-16). Five drawn cells: she stands, brings both hands to
  // the core light, bows her head, straightens as it takes.
  //
  // healT is the one timer here that counts UP — 0 to 0.85, because it is
  // charging something rather than running out. The table's progress is
  // 1 - t/t0, so the count is inverted at the accessor rather than by teaching
  // every other entry about a direction it does not have. The last instant
  // (t exactly 0) falls through to the pose cell, which is correct: healT is
  // reset the same frame the heal lands.
  // k 0.8217 against the sheet's heal cell 19 (208 of 300) using cell 0.
  heal: { key: 'hzdHeal', cells: 5, k: HERO_DELIVERY_K, t: p => 0.85 - p.healT, t0: () => 0.85 },
  // THE GUARD (owner sheet, 2026-09-15: BLOCK/GUARD row). A held brace, not a
  // clip — one fired still, same treatment as the charge pose, indexed as a
  // one-cell strip so it goes through the same t/t0 machinery as everything
  // else in this table rather than a special case. t0 is a constant so the
  // "progress" fraction is always 0 and cell 0 (the only cell) always draws,
  // for as long as guardT is held >0 by the input in Player.update.
  guard: { key: 'hzdGuard', cells: 1, k: HERO_DELIVERY_K, t: p => p.guardT, t0: () => 1 },
  //
  // WAITING ON ART (docs/ART_QUEUE.md §2x), in census order:
  //   land   fall>land>idle|run, the impact — 8/min and the most conspicuous
  //          when missing, because a drop that ends with no compression is the
  //          single clearest "this body has no weight" tell
  //   skid   the run-turnaround — plant, lean against the momentum, whip round
};
// How much of an incoming blow the brace cuts. A first pass, not a tuned
// final number — see the note in Player.hurt().
// what a dizzy body cannot do (Player.update, playerDizzy in js/gravehorn.js)
const DIZZY_BLOCK = { JUMP: 1, ATK: 1, DASH: 1, CLAW: 1, CAST: 1, SONG: 1, HEAL: 1, ARM: 1, GUARD: 1 };
const GUARD_REDUCTION = 0.65;          // a blow from behind the brace, or the one that breaks it
const GUARD_HEAT_PER_HIT = 0.8;        // heat per held blow; cools 1/s (Player.update)
const GUARD_BREAK_HEAT = 2.2;          // the third held blow inside ~2 s breaks the brace
const GUARD_BREAK_T = 0.6;             // ...and it stays down this long
// THE JUMP IS AN ARC, NOT A CLOCK, so it is indexed differently: rise, apex and
// fall are three stills of ONE continuous movement, and the thing that says
// where in it she is, is her own vertical speed. Cell 0 is the takeoff stretch,
// the middle cells are the hang, the last are the reach for the ground — which
// makes the arc read as one move at any jump height, including the clipped ones
// a variable-height jump produces. 53 pose changes a minute collapse into it.
// Three plates — takeoff stretch, apex tuck, the reach for the ground — fired
// as stills (2026-09-02) after eleven video takes either started the jump in
// the last half-second or never left the ground. k against the sheet's apex.
// THE PUSH, which the air arc never covered. HERO_AIR_STRIP begins after her
// feet have left; the coil and the launch stretch happen before that and were
// drawn procedurally — a squash-and-stretch on the plate, in drawRoboPlate.
//
// It rides `takeoffT`, a countdown that has existed since long before the art
// did and was described in the source as "jump coil + launch stretch": exactly
// this. Nothing new is timed; the drawing catches up with the clock.
//
// The procedural squash needs no suppressing. Player.draw returns the moment
// drawRoboTrans draws anything, so the plate stage — and the stretch inside it —
// never runs on a frame this strip owns.
// k 0.9121 against the sheet's rise cell 5 (236 of 300) using the strip's cell
// 3, the launch stretch, which is the pose that cell holds.
let HERO_TAKEOFF = { key: 'transTakeoff', cells: 4, k: HERO_DELIVERY_K };
// DRAWN (2026-09-15) and now EIGHT cells, not three: the rise sheet's four
// frames are 0-3 and the fall sheet's four are 4-7, which is exactly the shape
// this lookup already wanted — it indexes by her own vertical speed from full
// climb to full drop, so a concatenated rise-then-fall IS the arc it samples.
// k 0.8341 against the sheet's apex cell 6 (208 of 300) using cell 2.
let HERO_AIR_STRIP = { key: 'transAir', cells: 8, k: HERO_DELIVERY_K, up: 770, down: 700 };
// THE DEATH SEQUENCE (owner brief, 2026-09-14: "dying... is something you
// have been failing at"). He was right in a specific way: draw() returned
// on the very first line whenever this.dead was true, so from the moment
// she died the only thing onscreen was die()'s particle burst fading out —
// no body, authored or procedural, ever drew again. The one state in her
// whole roster that shipped with zero art.
// Three fired stills, same treatment as HERO_AIR_STRIP's jump arc: a
// stagger (the hit that kills her), a buckle, and down. Indexed by
// G.deadT — the timer G.onPlayerDeath() itself owns and counts to zero
// before respawn() fires — rather than a clock this class would have to
// invent and keep in step with it. `hold` is how much of deadT's own
// 1.8 s the three-frame slide spends moving; the remainder holds on the
// last cell so she is not still visibly settling the instant she respawns.
// DRAWN (2026-09-15): six cells — struck, reeling with the eye spiralling,
// down to her knees, forward onto the ground, still, and the eye-lights dimming
// out. k 0.8705 against the sheet's slump (253 of 300) using cell 0.
let HERO_DEATH_STRIP = { key: 'hzdDeath', cells: 6, k: HERO_DELIVERY_K, total: 1.8, hold: 1.2 };
// THE MEND'S LIGHT — an EFFECT strip, not a pose strip, so it carries none of
// the k/floor machinery above. Nothing here is anchored to her feet or measured
// against the reference sheet's subject height, because the thing being drawn is
// light rather than a body: it is square, centred on her chest, sized in world
// units and added rather than composited. Five plates assembled by
// tools/fxstrip.cjs, which anchors on the light's centroid and keeps each
// plate's real size, because the growth IS the animation.
// alpha 0.85 rather than 1: the plates were drawn on black, so at full strength
// the core blows out to white against a lit room and eats her chest.
let HERO_HEAL_FX = { key: 'hzdHealFx', cells: 5, size: 58, alpha: 0.85 };
// THE SUPERCHARGE'S ENERGY — 19 cells over a 12-cell body strip, and the
// mismatch is deliberate rather than tolerated: both are sampled by the swing's
// own normalised progress, so the energy keeps its own cadence (a long crackling
// build, a one-frame compression, then three frames of release) across the same
// window the body moves in. Tying an effect's cell count to the body's would
// have meant throwing away two thirds of what was drawn.
//
// The sheet could not be cut by gutters at all — its release arcs are drawn
// overlapping each other's columns, so every projection method read four of them
// as one frame 726px wide. tools/sheetslice.cjs --cc finds them as SHAPES
// instead. The three tail fragments it also finds are dropped: a 2px speck
// between two wisps is not a frame, and playing it blinks the effect out.
//
// `dx` puts it ahead of her claw rather than on her chest, where the heal sits.
// Forward is +x here: drawRoboSwing runs inside drawRoboPlate's transform and
// facing is applied further out, which is why the body cell passes flip=false.
let HERO_BURST_FX = {
  key: 'swingBurstFx', cells: 19,
  // TWO RANGES, TWO CLOCKS, because the sheet is drawn as two things. Fourteen
  // cells of crackle that grows, then five of strike: a compression, a crescent,
  // two arcs and the break-up. Playing all nineteen over the swing put the whole
  // build inside a window that is already white with the procedural flash — the
  // art was on screen and could not be seen. The build belongs to chargeT, which
  // is the timer that IS the build.
  charge:  { from: 0,  to: 13 },   // chargeT / CHARGE_READY, holds on 13
  release: { from: 14, to: 18 },   // the swing's own progress
  // two sets of placement numbers for the two spaces — `size/dx/dy` are the
  // strip cell's, `wsize/wdx/wdy` are world pixels off her own box
  size: 92, dx: 15, dy: -7,
  wsize: 46, wdx: 11, wdy: -3,
  alpha: 0.9,
};
// where chargeT is considered charged — the same 0.6 the update loop uses
const CHARGE_READY = 0.6;
// THE IMPATIENT WAIT (owner, 2026-08-27: "like a cute kid waiting anxiously
// for something from a grown-up... cross their hands, tapping one leg on the
// floor, and saying Yalla!"). Not a transition and not a pose: a LOOP that
// takes over the idle after she has stood untouched for a while — the Sonic
// foot-tap, hers. Null until the fired strip is cut and keyed; the procedural
// idle (ear twitches, look-arounds, weight shifts) remains the floor.
// k 0.78: the fidget figure fills 89% of its cell against the idle cell's 69%,
// and drawing both at HERO_DH would grow her the moment she got impatient.
// intro 7: cells 0-6 are the arms crossing — played once — and 7-15 are the
// bounce-and-tap she holds for as long as she is ignored.
// DRAWN (2026-09-15): eight front-on cells, her visor doing the acting while her
// feet stay planted. intro drops to 0 — the filmed take had a six-cell run-in
// before its loop, and a drawn cycle has no run-in to skip. fps 6.5 matches the
// idle it takes over from, so the handover does not change tempo.
// k 0.8895 against the sheet's idle (231 of 300) on cell 0 (277 of 320).
let HERO_FIDGET = { key: 'heroFidget', cells: 8, k: HERO_DELIVERY_K, fps: 6.5, intro: 0 };
// Cling, slip, catch — three stills at 5 fps, because every video take of a
// wall slide painted her a pole to hold. Authored with the wall at her RIGHT.
// DRAWN (2026-09-15): four cells of the cling — braced, slipping, catching,
// braced again. k 0.9065 against the sheet's wall_cling cell 11 (232 of 300).
let HERO_WALL_STRIP = { key: 'transWall', cells: 4, k: HERO_DELIVERY_K, fps: 5 };
const FIDGET_AFTER = 5;        // seconds of stillness before she runs out of patience
// IS THE PLAYER BUSY WITH SOMETHING THAT IS NOT MOVING HER? Reading, being
// taught, being given something, standing with someone. Every one of these
// leaves her body still for longer than FIDGET_AFTER through no impatience of
// the player's, and an impatient "yalla" over the top of it is the game
// heckling him for reading its own text.
//   - a person or a thing in reach (G.near): she is WITH it, not waiting
//   - words on screen: a toast, a lesson chip, the opening's guide prompt
//   - a ceremony: a meeting, a rest, an offer, a finisher, a break, a transition
//   - the repair bench and the wrist-release it ends in
function heroOccupied() {
  if (typeof G === 'undefined' || !G) return false;
  if (G.near || G.meet || G.recharge || G.offer || G.finish || G.break || G.trans || G.lesson || G.armLesson || G.ghCard) return true;
  if (G.toasts && G.toasts.length) return true;
  if (G.zoneToast) return true;
  // the opening's one-control-at-a-time guide is a thing being read
  if (G.tut && !(G.save && G.save.flags && G.save.flags.tut)) return true;
  if (typeof repairSession !== 'undefined' && repairSession) return true;
  if (typeof ratchetReleaseSession !== 'undefined' && ratchetReleaseSession) return true;
  if (typeof TRI !== 'undefined' && TRI && TRI.node) return true;
  return false;
}
// SHE STANDS STILL, AND ACTS ONE THING AT A TIME (owner, 2026-09-27: "the
// idle makes the character move very fast, impatiently glitching all around,
// instead of smoothly — like Sonic left idle: he taps his foot on the ground").
// The idle and fidget strips are not in-betweens of one motion; each cell is a
// different expression (blink, smile, glance, the '!' twitch, a foot tap with
// dust). Cycled at 6.5 fps her whole face changed six times a second. Now each
// strip is a SCRIPT of held beats: a calm pose held for seconds, one gesture,
// back to calm. Every supplied cell still appears. Past FIDGET_AFTER the
// impatience comes in bouts — the foot-tap rhythm on the two dust cells, a
// twitch, a glance — with the calm idle resting between them.
// [cell, seconds held]
const HERO_IDLE_BEATS = [[0, 2.2], [3, 0.14], [0, 1.6], [4, 1.0], [7, 0.45], [0, 1.3], [1, 0.9],
  [0, 1.7], [3, 0.12], [2, 0.25], [3, 0.12], [0, 1.1], [5, 0.5], [6, 0.9], [0, 0.7]];
const HERO_FIDGET_BEATS = [[5, 0.7], [7, 0.35], [3, 0.2], [7, 0.32], [3, 0.2], [7, 0.32], [3, 0.2],
  [7, 0.45], [4, 0.55], [0, 0.3], [6, 0.22], [1, 0.5], [2, 0.3]];
const beatsLength = b => b.reduce((n, x) => n + x[1], 0);
const FIDGET_BOUT = beatsLength(HERO_FIDGET_BEATS), IDLE_REST = 6.5;
// SHE CROSSES HER ARMS AND TAPS HER FOOT (owner, 2026-11-14: "look for how Sonic
// used to stamp with his feet and cross his hand when he's idle and waiting, and
// give the character the same move when it says yalla"). The fidget strip cannot
// do it — its eight cells are front-on with her arms at her sides — so this is
// its own strip (ART_QUEUE 1-imp): 0 settle into the cross, 1/3/5 toe up,
// 2/4/6 toe down (6 with a glance at the player), 7 the hold with an ear flick.
// The bout that opens at FIDGET_AFTER — the one "yalla" is said over — plays it,
// and so does every second bout after; the old fidget keeps the bouts between,
// so the face she already had is not retired by the one she gained.
// A tap is 0.28 s, three and a half a second: the body in cells 1-6 is one
// drawing and only the foot moves, so this is the one script in the idle that is
// allowed a rhythm (the 2026-09-27 ruling was against her whole FACE changing
// six times a second, not against a foot).
// INERT UNTIL THE SHEET EXISTS: with no `heroImpatient` in the manifest nothing
// here is reachable and every bout is the fidget, exactly as before.
// NOT mirrored-cancelled like the fidget: this is a three-quarter view facing
// RIGHT, so it turns with her.
let HERO_IMPATIENT = { key: 'heroImpatient', cells: 8, k: HERO_DELIVERY_K };
const HERO_TAP = 0.14;
const HERO_IMPATIENT_BEATS = (() => {
  const T = HERO_TAP, b = [[0, 0.4],
    [1, T], [2, T], [3, T], [4, T], [5, T], [2, T],
    [1, T], [2, T], [3, T], [4, T], [5, T], [6, 0.6],     // ...and a look at whoever is keeping her
    [1, T], [2, T], [3, T], [4, T], [7, 0.4]];
  // it fills the fidget's own bout, so the rest between bouts starts where it always did
  b.push([2, Math.max(0.2, FIDGET_BOUT - beatsLength(b))]);
  return b;
})();
// THE FIDGET IS NOT A POSE-SHEET STILL (owner, 2026-11-20: "hero keeps
// glitching when standing into just like twitching"). When a bout of fidgeting
// began before its filmed take had arrived, the frame fell through to the old
// pose sheet's idle cell — a different drawing of her, held for the bout or
// until the file landed, then snapped back: a twitch. Like the impatient take
// above it, the fidget plays only once it is here; until then she keeps
// breathing on her own idle, and the take is asked for at once.
function heroFidgetReady() {
  const F = typeof HERO_FIDGET !== 'undefined' ? HERO_FIDGET : null, im = F && typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[F.key];
  if (im && im.complete && im.naturalWidth) return true;
  if (F && typeof mediaFetch === 'function') mediaFetch(F.key, true);
  return false;
}
function heroImpatientReady() {
  const P = HERO_IMPATIENT, im = P && typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[P.key];
  if (im && im.complete && im.naturalWidth) return true;
  if (P && typeof mediaFetch === 'function') mediaFetch(P.key, true);   // a no-op for a key the manifest does not carry
  return false;
}
function beatCell(beats, t) {
  let k = ((t % beatsLength(beats)) + beatsLength(beats)) % beatsLength(beats);
  for (const [cell, d] of beats) { if (k < d) return cell; k -= d; }
  return beats[beats.length - 1][0];
}
// the first moment a script shows a cell (harnesses drive frames by time)
function beatTime(beats, cell) {
  let t = 0;
  for (const [c0, d] of beats) { if (c0 === cell) return t + d / 2; t += d; }
  return -1;
}
// the first idleT at which the combined schedule shows `cell` of one strip
function heroIdleTimeFor(cell, fidget, imp) {
  for (let t = 0; t < 120; t += 0.01) {
    const q = heroIdleClip(t);
    if (q.fidget === !!fidget && !!q.imp === !!imp && q.cell === cell) return t + 0.005;
  }
  return -1;
}
// What a still body is doing at idleT: {fidget, cell}. Before FIDGET_AFTER it
// is the idle script; after it, fidget bouts of FIDGET_BOUT with IDLE_REST of
// the idle script (continuing where it left off) between them.
function heroIdleClip(t) {
  if (t <= FIDGET_AFTER) return { fidget: false, cell: beatCell(HERO_IDLE_BEATS, t) };
  const u = t - FIDGET_AFTER, P = FIDGET_BOUT + IDLE_REST, n = Math.floor(u / P), k = u - n * P;
  if (k < FIDGET_BOUT) {
    // bouts 0, 2, 4… are the crossed arms and the tapping foot, once that strip exists
    if (n % 2 === 0 && heroImpatientReady()) return { fidget: true, imp: true, cell: beatCell(HERO_IMPATIENT_BEATS, k) };
    return { fidget: true, cell: beatCell(HERO_FIDGET_BEATS, k) };
  }
  return { fidget: false, cell: beatCell(HERO_IDLE_BEATS, FIDGET_AFTER + n * IDLE_REST + (k - FIDGET_BOUT)) };
}
// THE CELL COUNT IS HOW MANY DIFFERENT PICTURES THE TAKE ACTUALLY HOLDS.
//
// Two owner reports, and the second corrected the first. "Use the films to
// actually improve the actual ingame move by maximizing frames for each move" —
// so the strips were re-cut at the source frame rate, six cells becoming
// thirteen. Then: "the images that Higgsfield is generating does not always
// create the correct sequence of the movements... a big percentage of what is
// inside is replicated images."
//
// He was right, and tools/framedupe.cjs put a number on it: across the shipped
// strips, THIRTY-EIGHT cells were the same drawing as the cell before them —
// 19 of patch's 24 and 12 of mono's. More cells was the wrong instrument. A
// generated take is not a metronome: the model holds a pose, moves fast, holds
// again, so sampling on a CLOCK spends cells inside the holds and skips the
// part where the body moves.
//
// The frames are chosen by CONTENT now (tools/vidstrip.cjs `auto:N`): walk the
// window finely and keep a frame only when it differs from the last one KEPT.
// N is a CEILING, not a count — a take with fewer distinct pictures yields a
// shorter strip, which is both the better animation and the honest report on
// what the take contains. Dead cells across every strip in the game: 38 -> 1.
//
// The reference cell each k is measured against moves with every recount, so
// tools/swingk.cjs is re-run and its DEF re-pointed whenever a strip is re-cut.
//   claw_1   sheet 140/169  strip 257/320 (11 cells, ref 0 — the guard)
//   claw_2   sheet 140/169  strip 310/320 (11 cells, ref 3 — the arm extended)
//   finisher sheet 131/169  strip 256/320 ( 9 cells, ref 0 — both arms up)
//   burst    sheet 132/169  strip 247/320 ( 9 cells, ref 6 — arms flung wide)
// THE HIT STRING FACES WHERE SHE HITS (§2aw, 2026-09-05). The claw strips
// were fired looking at the camera — the owner: "all of them looking at me
// instead of turning to enemy and hit" — and tests/hero.cjs measures it (eye
// gap over height 0.113–0.139 against the walk's widest 0.099). The three
// punches were fired from her own plates in the house three-quarter facing
// screen-right, so they drive the string now: jab, hook, uppercut for the
// first, second and third hit. The claw strips stay on disk, unwired. The
// jab is a 0.3 s snap held for the rest of its take, so its six cells are
// the snap alone and the strip plays BACK for the return (pingpong). k per
// strip against the sheet's guard (claw_1, 261 of 300): jab's guard stands
// 291, hook's 270, uppercut's 270.
//
// ...AND THEN MEASURED, AND PUT BACK (2026-09-05, an hour later). Wired, the
// punches failed the OTHER law — tests/frames.cjs, the owner's earlier and
// more specific ruling: "it should transition in milliseconds from one frame
// to another... three kind of hits with three moves that changes from still
// to hit without transitions in between." The hook is two guard cells, six
// near-identical extended cells (0.3% silhouette change between them) and
// two guard cells: a pose held for the whole blow, in profile. The jab's six
// cells hold two dead duplicates. The claw strips are the wrong facing with
// a real motion; the punches are the right facing with none. A motion the
// player reads as the blow beats a facing the player reads as a still, so
// the claws drive the string until a take has both — the brief in
// ART_QUEUE §2aw says exactly what that take needs. The punch strips stay on
// disk, unwired; the facing law stays red on the claws.
//
// THE CROSS AND THE UPPERCUT, REFIRED (art session, 2026-09-05 22:40) and
// measured again: the cross moves 8–39% of its silhouette between every cell
// and the uppercut 3–35%, so both pass the blow-is-a-move law now, and both
// were fired in the three-quarter facing the target. They take the second
// and third hits. The jab was not refired (two dead cells in six) so the
// first hit stays on the claw strip: she opens toward the lens and turns
// into the target for the cross and the uppercut, which reads as turning to
// it. k against the sheet's guard (261 of 300): cross 283 -> 0.92, uppercut
// 273 -> 0.956.
const SWING_STRIP = {
  air:{key:'swingAir',cells:6,k:HERO_DELIVERY_K},
  // THE DOWN-STRIKE IS A DIVE, CLAWS FIRST (owner, 2026-11-15: first "the
  // Superman pose where she hits the floor", then "going down should be with a
  // claw, not just a fist. The motion is correct, but it needs to show the
  // cat's claw"). Eight cells: 0 tuck, the clawed arm cocked · 1 the dive,
  // claws leading · 2-3 the near-vertical dive (the two cells the fall holds
  // on, for as long as the plunge is held) · 4 landed, claws in the floor ·
  // 5 held · 6 rising · 7 standing. The cells are chosen in drawRoboSwing: in
  // the air by how long the strike has been falling, on the ground by the
  // landing's own clock (plungeLand). `tip` is where the point of the strike
  // is in each of the four flying cells and the two landed ones, in sheet
  // pixels right of the cell's centre (it rests on the sole line) — the head
  // of the meteor sits on it, and the landing's blue comes up out of it.
  down:{key:'swingDown',cells:8,k:HERO_DELIVERY_K,plunge:1,tip:[-26,76,10,-2,35,48]},
  // Poster order: short jab, two sweeping scratches, rising uppercut.
  claw_1: {key:'swingClawJab',cells:5,k:HERO_DELIVERY_K},
  claw_2: {key:'swingClaw1',cells:6,k:HERO_DELIVERY_K},
  finisher: { key: 'swingUppercut', cells: 6,  k: HERO_DELIVERY_K },
  // 2026-09-08: complete side-facing charged claw action with recovery.
  // Neutral frame matches idle: (231/300)/(281/320) = 0.8769.
  // DRAWN (2026-09-15), and this is the one the owner rejected the filmed version
  // of. Twelve cells: ready, sink, brace, hold, release, extend, follow through.
  // Its frames TOUCH end to end in the delivered sheet, so sheetslice was given
  // the count (--frames 12) rather than inferring it from runs that do not exist.
  //
  // k 0.9503, and the reference is not a pose match because it cannot be: the
  // sheet's burst cell is the OLD design's release with both arms flung wide
  // (aspect 1.00) and the drawn release simply is not that shape (0.81 at its
  // widest). So the reference is the strip's own release cell and the check is
  // external — it lands on the same 0.9503 the walk measured independently,
  // which is what agreement between two unrelated measurements is worth.
  // fx is the energy strip that plays over this attack; only the burst has one
  // fired so far, and an attack without one simply draws its body. The table
  // holds the OBJECT, which is safe only because HERO_BURST_FX is declared
  // above this one — top-level let does not hoist its value, so a strip table
  // that pointed DOWN the file would read undefined here and never draw.
  burstLegacy: {key:'swingClawChargeAlt',cells:12,k:HERO_DELIVERY_K,order:[6,7,8,9,10,11],fx:HERO_BURST_FX},
  burst:    { key: 'swingClawCharge', cells: 12, k: HERO_DELIVERY_K, order:[6,7,8,9,10,11], fx: HERO_BURST_FX },
};
// Gameplay stores the ordinary combo as 0, 1, 2. Keep both the pose fallback
// and the strip renderer on that same numbering: treating it as 1, 2, 3
// repeated the jab and made the authored uppercut unreachable from input.
// Weapon bodies use the same attack clock and retain the unarmed fallback until loaded.
// how far a blade out-reaches a paw (Player.hitbox), and how much further out
// and larger its cut is DRAWN so the picture admits to it (fxK, drawRoboSwing).
// Jab far edge: claws 86 px, single 114, joined 126. Finisher (measured level): 100, 121, 134.
const SWORD_REACH = { single: 1.54, joined: 1.7, fxSingle: 1.36, fxJoined: 1.3, plungeSingle: 1.2, plungeJoined: 1.35 };
const HERO_SINGLE_FX = {key:'swingSingleFx',cells:6,release:{from:0,to:5},dx:42,dy:0,size:64,alpha:.68};
// [effect cell, x, y offset from torso centre, size] for each body pose.
const HERO_SINGLE_FX_POSES = [null,[0,30,-8,48],[1,0,-28,58],
  [2,45,4,60],[3,43,-4,58],[1,5,-25,54],[4,46,0,65],
  [3,45,12,58],[5,42,9,48],null];
const HERO_DUAL_FX={key:'swingDualFx',cells:8,release:{from:0,to:7},dx:35,dy:0,size:64,alpha:.7};
const HERO_DUAL_FX_POSES=[null,null,[1,38,-5,58],[2,38,2,58],[3,5,-5,70],[5,48,2,54],[6,38,8,48],null];
const HERO_SINGLE_NORMAL_FX_POSES=[null,null,[3,35,10,60],[2,10,-12,64],[1,10,-24,62],[4,40,2,68],[5,35,9,48],null];
SWING_STRIP.air.fx={...HERO_SINGLE_FX,release:{from:1,to:2},dx:22,dy:0,size:62};
// (the down-strike wears no scratch light: it wears the blue it falls through —
// drawPlungeMeteor — and leaves a column of it where it lands — plungeLand)
// THE SAME DIVE WITH A BLADE IN HER HANDS (owner, 2026-11-15: "also create the
// same motion or different motion for swords, but the same concept"): point
// down, both paws on it, and driven into the floor where she lands. Same eight
// beats and the same cell choice as the claws' (plunge:1). The single blade
// and the joined one are 384-px cells — a blade held straight down under a
// cape streaming straight up is taller than a 320 cell — hence k × 1.2, as
// joined.webp has always been.
const HERO_PLUNGE = {
  single:{key:'swingDownSingle',cells:8,k:HERO_DELIVERY_K*1.2,plunge:1,tip:[-30,92,-36,-31,-20,-8]},
  dual:{key:'swingDownDual',cells:8,k:HERO_DELIVERY_K,plunge:1,tip:[-34,66,-19,-20,-6,-4]},
  joined:{key:'swingDownJoined',cells:8,k:HERO_DELIVERY_K*1.2,plunge:1,tip:[-25,107,-22,-27,-43,-34]},
};
const HERO_WEAPON_CHARGES={single:{key:'swingSingleCharge',cells:10,k:HERO_DELIVERY_K,order:[3,4,5,6,7,8,9],fx:HERO_SINGLE_FX,fxPoses:HERO_SINGLE_FX_POSES},dual:{key:'swingDualCharge',cells:10,k:HERO_DELIVERY_K,order:[3,4,5,6,7,8,9],fx:HERO_DUAL_FX,
  fxPoses:[null,[0,0,0,50],[3,0,0,64],[3,0,-5,74],[3,0,-5,78],[3,0,-5,82],[4,12,-5,80],[5,12,0,84],[7,15,5,60],null]}};
const HERO_JOINED_FX_POSES=[null,[3,0,-4,62],[2,34,10,62],[1,33,-12,65],[3,0,-34,65],[5,49,0,58],[6,40,5,50],null];
const HERO_WEAPON_SWINGS = {
  joined:[
    {key:'swingJoined',cells:8,k:HERO_DELIVERY_K*1.2,fxK:SWORD_REACH.fxJoined,fx:HERO_DUAL_FX,fxPoses:HERO_JOINED_FX_POSES,order:[0,1,2,6,7]},
    {key:'swingJoined',cells:8,k:HERO_DELIVERY_K*1.2,fxK:SWORD_REACH.fxJoined,fx:HERO_DUAL_FX,fxPoses:HERO_JOINED_FX_POSES,order:[0,2,3,6,7]},
    {key:'swingJoined',cells:8,k:HERO_DELIVERY_K*1.2,fxK:SWORD_REACH.fxJoined,fx:HERO_DUAL_FX,fxPoses:HERO_JOINED_FX_POSES,order:[0,3,4,5,6,7]},
  ],
  dual:[
    {key:'swingDual',cells:8,k:HERO_DELIVERY_K,fx:HERO_DUAL_FX,fxPoses:HERO_DUAL_FX_POSES,order:[0,1,2,3,6,7]},
    {key:'swingDual',cells:8,k:HERO_DELIVERY_K,fx:HERO_DUAL_FX,fxPoses:HERO_DUAL_FX_POSES,order:[0,3,2,5,6,7]},
    {key:'swingDual',cells:8,k:HERO_DELIVERY_K,fx:HERO_DUAL_FX,fxPoses:HERO_DUAL_FX_POSES,order:[0,1,4,5,6,7]},
  ],
  single: [
    {key:'swingSingle',cells:8,k:HERO_DELIVERY_K,fxK:SWORD_REACH.fxSingle,fx:HERO_SINGLE_FX,fxPoses:HERO_SINGLE_NORMAL_FX_POSES,order:[0,1,2,6,7]},
    {key:'swingSingle',cells:8,k:HERO_DELIVERY_K,fxK:SWORD_REACH.fxSingle,fx:HERO_SINGLE_FX,fxPoses:HERO_SINGLE_NORMAL_FX_POSES,order:[0,2,3,5,6,7]},
    {key:'swingSingle',cells:8,k:HERO_DELIVERY_K,fxK:SWORD_REACH.fxSingle,fx:HERO_SINGLE_FX,fxPoses:HERO_SINGLE_NORMAL_FX_POSES,order:[0,1,3,4,5,6,7]},
  ],
};
function heroWeaponSwing(sv) {
  if (!sv) return null;
  if (sv.charged) return HERO_WEAPON_CHARGES[sv.weaponMode] || null;
  // in the air a weapon has one move of its own: the dive
  if (sv.air) return sv.ay > 0.5 ? HERO_PLUNGE[sv.weaponMode] || null : null;
  const strips=HERO_WEAPON_SWINGS[sv.weaponMode];
  return strips && strips[Math.max(0,Math.min(2,sv.combo|0))];
}
function warmHeroWeaponArt(mode) {
  if(typeof mediaFetch!=='function')return;
  const strips=mode==='claws'?Object.values(SWING_STRIP):
    [...(HERO_WEAPON_SWINGS[mode]||[]),HERO_WEAPON_CHARGES[mode],HERO_PLUNGE[mode]].filter(Boolean);
  const keys=new Set();for(const s of strips){keys.add(s.key);if(s.fx)keys.add(s.fx.key);}
  if(mode==='claws')keys.add('swingSingleFx');
  if(mode==='joined'){keys.add('heroJoinedThrow');keys.add('heroJoinedProjectile');}
  for(const key of keys)mediaFetch(key,1);
}
function heroSwingState(swing) {
  if (swing.charged) return 'burst';
  const ground = swing.combo === 2 ? 'finisher'
    : swing.combo === 1 ? 'claw_2' : 'claw_1';
  // AN ATTACK IN THE AIR IS A DIFFERENT MOVE, and until now the renderer could
  // not tell that it was one: swingVis carried the angle but never whether her
  // feet were on the ground, so a plunge onto an enemy's head drew the standing
  // jab. The mechanics have always distinguished them — swing.ay > 0 while
  // airborne IS the pogo, and the `plunge` skill hangs a shockwave off exactly
  // that — so this is the drawing catching up with the game.
  //
  // THE FALLBACK IS THE POINT. Routing to a strip that has not been fired would
  // return a name SWING_STRIP has no entry for, drawRoboSwing would return
  // false, and an animated combo swing would be replaced by ONE HELD POSE.
  // That is worse than showing the wrong animation, so the new states are only
  // selected once their sheets actually exist. The day air.webp lands, adding
  // its entry is the whole change; nothing here needs touching.
  if (swing.air) {
    const want = swing.ay > 0 ? 'down' : 'air';
    if (SWING_STRIP[want] && SWING_STRIP[want].cells) return want;
  }
  return ground;
}
// ---- HOW FAR ONE STEP CARRIES HER, OFF THE PLATES THEMSELVES ---------------
//
// The step length is the foot-to-foot distance at CONTACT: when the trailing
// sole leaves the floor it lands where the leading one is, so the body travels
// exactly that far per step. Measured on the sheet, in the ankle band (the
// bottom 8%) of each cell, sole to sole across both feet — the painted
// contacts, 2026-09-03: walk_a spans 137 cell-pixels and walk_c 112 — call it
// 125 — and the plate is drawn HERO_DH tall out of a 300px cell, so
//   125 * (60 / 300) = 24.9 world units.
// walk_b's feet are together, which is the passing pose, and is the check that
// the other two are really contacts. (The 3D plates before them measured 66px
// sole to sole in a 169px cell: 23.4 — the painted stride is the same step.)
//
// THE RUN NUMBER IS NOT MEASURED AND SAYS SO. run_a and run_b span 20 and 18
// cell-pixels — neither is a contact pose, so the sheet cannot answer it, and
// the one run cell that does show a contact (run_c) is off-model (see
// heroState). So the run uses the walk's measured step scaled by 1.6, the
// ordinary walk-to-run stride ratio. When an on-model run contact is fired,
// measure it the same way and delete this paragraph.
const HERO_STEP_WALK = 29.3, HERO_STEP_RUN = 38;
// One place, because the pose cycle, the stride phase and the foot-plant lock
// must all agree about how long a step is — three copies of 23 is three
// chances for a future edit to desynchronise the legs from the floor.
// WHERE A WALK BECOMES A RUN. 120 was most of the way to useless: `speed()` is
// 340, so anything past a third of the stick was already a "run" and the walk
// cells drew almost never — measured, a light push on the phone stick lands at
// 186 px/s and was picking run poses. The analogue stick's reachable band is
// 116 (its dead-zone floor) to 340, so the split goes at 210: a light push is a
// walk, a committed push is a run, and the keyboard — which has no analogue and
// always asks for everything — stays a run, as it should.
const HERO_RUN_VX = 210;
// WHAT A PAD'S STICK ASKS FOR WITHOUT THE CLICK. Under the walk/run split, so
// the walk cells draw; over the touch stick's dead-zone floor (116), so a pad
// walk is not slower than a light thumb. The click (RUN, L3 by default) lifts
// the cap to speed() for as long as the stick stays pushed.
const PAD_WALK_VX = 185;
// BEATS PER SECOND, BY GAIT — a beat is one cell change, half a step. A human
// walk is about two steps a second (four beats), a run three to three and a
// half (six to seven); these are the soft ceilings the stride phase saturates
// toward, not the rates it runs at. See the cadence paragraph in Player.update.
const HERO_CADENCE = { walk: 5, run: 7 };
// THE CYCLES, WHEN THEY ARE FIRED. Her walk is three stills and her run two,
// and the owner read the sheet correctly: "these are multiple moves instead of
// a single one like walking and running." A gait is ONE move drawn as a loop —
// contact, recoil, passing, high point, on both legs — and the slot for that
// loop is here, indexed by the stride phase so the feet still agree with the
// floor. Zero cells means not fired: the pose cells draw, as they do now.
// The brief is docs/ART_QUEUE.md §2au; cut with tools/vidstrip.cjs auto:N and
// measure k with tools/swingk.cjs against walk_a / run_a.
// THE RUN IS FIRED AND CUT (§2aw, 2026-09-05): sixteen cells of which the
// first NINE are one stride — measured, not read off the ledger: the cells'
// silhouettes repeat at a lag of nine (IoU 0.935 against ~0.7 at every other
// lag) and the ankle spread peaks at cells 4 and 13. So the loop runs cells
// 0–8 and the rest of the strip is the same stride again. k 0.92: run_a on
// the sheet stands 269 px in a 300 cell, the strip's contact cell 291.
//
// THE WALK IS FIRED AND NOT USABLE AS CUT: its sixteen cells are one slow
// drift (IoU falls monotonically 0.97 -> 0.81 across the strip, the ankle
// spread shrinks 182 -> 166 with no return) — the auto cut filled its sixteen
// inside the first moments of a five-second take, before a stride happened.
// Zero cells here until it is re-cut evenly across ONE stride (ART_QUEUE
// §2aw); the three walk plates keep drawing meanwhile.
// ...AND RE-CUT (art session, 2026-09-05 21:50): sixteen cells sampled evenly
// over one measured stride (1.75–3.08 s of the take, left contact to left
// contact). Measured here before wiring: silhouette IoU falls to its minimum
// at lag 7–8 (the opposite contact) and climbs back to 0.89 at lag 15 — one
// cycle across the strip, 3–10% of silhouette moving between every cell.
// ...AND REPLACED BY DRAWN KEYFRAMES (2026-09-15). Both re-cuts above were
// windowing a FILM, and the whole difficulty — finding the stride inside a take,
// the auto cut spending cells in the holds — is a difficulty of that route, not
// of the animation. The walk now comes in as eight authored frames of one cycle:
// tools/sheetslice.cjs measures them at 335px tall with a 1% spread and a foot
// line that holds to within a pixel across all eight, which is the property
// every cut of the film failed to have. Eight cells, no from/to window, because
// a drawn cycle IS the cycle and has no surplus to trim.
let HERO_GAIT = {
  walk: { key: 'gaitWalk', cells: 8, k: HERO_DELIVERY_K },
  run:  { key: 'gaitRun',  cells: 16, k: HERO_DELIVERY_K, from: 0, to: 15 },
};
// THE STANDING LOOP: breath, a weight shift, one blink — a front view like
// the fidget, so it cancels the body mirror the same way. Eleven cells at
// nine a second is the take's own pace; after FIDGET_AFTER the fidget owns
// the idle as before. k 0.79: idle on the sheet stands 231 of 300, the loop 291.
// Re-authored 2026-09-15 as eight drawn frames (2% height spread, foot line
// dead constant). fps drops 9 -> 6.5 to hold the BREATH at the length it had:
// the loop is what reads as calm, not the frame rate, and 11/9 s of breath
// played over 8 cells at 9 fps would pant.
let HERO_IDLE = { key: 'hzdIdle', cells: 8, k: HERO_DELIVERY_K, fps: 6.5 };
function heroStepLen(vx) { return Math.abs(vx) > HERO_RUN_VX ? HERO_STEP_RUN : HERO_STEP_WALK; }
// Airborne cells are CENTRED in their cell rather than stood on its floor (the
// tool does this, because a flying pose has no contact point to align). They
// must be drawn centred too, or she steps up a few pixels the frame she leaves
// the ground.
const HERO_AIR = {
  // run_b LEFT THE AIR LIST. The old second run cell was a LEAP — feet off
  // the ground — so it was centred in its cell like every other airborne pose.
  // The re-fired pair is contact and passing, two grounded steps of one stride,
  // and a grounded cell stands on the cell's floor line. Left in the air list
  // it would float half a body above the floor on every other frame.
  rise: 1, apex: 1, fall: 1, dash: 1, wall_cling: 1, djump_jet: 1, hurt: 1,
};

// ---- THE EYES ARE THE ONLY PART OF HER THAT ACTS ---------------------------
//
// She has no mouth, no brows and a ceramic face that cannot move. Everything
// she feels has to come out of two lights, which is a constraint and not a
// shortage — the portrait bust in game.js has always worked this way, and its
// comment calls the visor "the LED strip that does the acting". This is that,
// on her body, at gameplay size.
//
// THE PLATES CANNOT DO IT. Her eyes are baked into all 22 of them, so authored
// alone she wears one expression per pose forever: the same face landing a jump
// as taking a hit. So the eye-lights are REPAINTED live over the plate — the
// baked pair is covered with the visor's own dark, and a new pair is drawn in
// whatever shape the moment calls for.
//
// WHERE they are per pose is measured, not guessed: tools/heroeyes.cjs finds
// the cyan pair in each cell and writes this table. Three poses defeat it (her
// eyes are dim, tipped away, or drowned by a brighter cyan elsewhere) and are
// set by hand there, said out loud, and checked on its --mark image.
// generated by tools/heroeyes.cjs from hzd_states_front.png
const HERO_EYE = {
  idle:        { lx: 0.592, ly: 0.561, rx: 0.653, ry: 0.565, ew: 0.020, eh: 0.055 },
  walk_a:      { lx: 0.577, ly: 0.511, rx: 0.647, ry: 0.515, ew: 0.023, eh: 0.059 },
  walk_b:      { lx: 0.579, ly: 0.511, rx: 0.647, ry: 0.516, ew: 0.022, eh: 0.058 },
  run_a:       { lx: 0.586, ly: 0.557, rx: 0.653, ry: 0.561, ew: 0.022, eh: 0.056 },
  run_b:       { lx: 0.587, ly: 0.564, rx: 0.654, ry: 0.567, ew: 0.023, eh: 0.056 },
  rise:        { lx: 0.743, ly: 0.272, rx: 0.812, ry: 0.265, ew: 0.027, eh: 0.058 },
  apex:        { lx: 0.643, ly: 0.411, rx: 0.710, ry: 0.422, ew: 0.027, eh: 0.056 },
  fall:        { lx: 0.625, ly: 0.550, rx: 0.678, ry: 0.573, ew: 0.037, eh: 0.050 },
  land:        { lx: 0.684, ly: 0.653, rx: 0.739, ry: 0.660, ew: 0.025, eh: 0.056 },
  dash:        { lx: 0.884, ly: 0.463, rx: 0.926, ry: 0.472, ew: 0.025, eh: 0.050 },
  skid:        { lx: 0.507, ly: 0.537, rx: 0.568, ry: 0.541, ew: 0.022, eh: 0.058 },
  wall_cling:  { lx: 0.577, ly: 0.363, rx: 0.632, ry: 0.380, ew: 0.027, eh: 0.044 },   // BY HAND (detector scored 6.28)
  djump_jet:   { lx: 0.691, ly: 0.307, rx: 0.757, ry: 0.311, ew: 0.023, eh: 0.058 },
  claw_1:      { lx: 0.691, ly: 0.588, rx: 0.740, ry: 0.597, ew: 0.023, eh: 0.050 },
  claw_2:      { lx: 0.642, ly: 0.553, rx: 0.699, ry: 0.559, ew: 0.019, eh: 0.056 },
  finisher:    { lx: 0.685, ly: 0.495, rx: 0.750, ry: 0.499, ew: 0.022, eh: 0.058 },
  charge:      { lx: 0.661, ly: 0.623, rx: 0.720, ry: 0.631, ew: 0.027, eh: 0.053 },
  burst:       { lx: 0.579, ly: 0.564, rx: 0.644, ry: 0.571, ew: 0.023, eh: 0.058 },
  hurt:        { lx: 0.629, ly: 0.434, rx: 0.687, ry: 0.451, ew: 0.031, eh: 0.056 },
  heal:        { lx: 0.601, ly: 0.515, rx: 0.662, ry: 0.521, ew: 0.022, eh: 0.056 },
  song:        { lx: 0.592, ly: 0.517, rx: 0.654, ry: 0.518, ew: 0.020, eh: 0.056 },
  slump:       { lx: 0.637, ly: 0.697, rx: 0.707, ry: 0.720, ew: 0.047, eh: 0.041 },
  walk_c:      { lx: 0.581, ly: 0.513, rx: 0.649, ry: 0.517, ew: 0.023, eh: 0.058 },
  run_c:       { lx: 0.589, ly: 0.567, rx: 0.655, ry: 0.570, ew: 0.022, eh: 0.056 },
};

// THE MOODS. Same names as drawPortrait()'s expressions in game.js, on purpose:
// the face on her body and the face in the dialogue box must never disagree.
//
// SHE IS CUTE BY DEFAULT AND THAT IS THE RULE, not a starting value. `calm` is
// two big soft rounded lights with a slow blink, and everything else is a
// DEPARTURE from it that decays back. A character whose resting face is neutral
// reads as a machine; hers reads as a kid, and the fight is what makes it
// harden.
//
// Shape does the work, not colour. Red is the virus in this game and amber is
// the one reserved telegraph (ART_BIBLE §3.5), so her feelings are NOT allowed
// to reach for either — an angry cat with red eyes would read as infected. Her
// range is her own cyan-to-mint, and what changes is the SHAPE of the light:
//   squash    < 1 narrows the light to a slit, > 1 opens it round and wide
//   tilt      inner corners down = angry, outer corners down = sad. This one
//             trick carries most of the emotion in every cartoon ever drawn
//   glow      brightness, and its pulse
//   ar        aspect: > 1 wide and sleepy, < 1 tall and alert
//   asym      the FAR eye's size against the near one. Two identical lights are
//             a readout; one slightly smaller is a face with a thought behind
//             it, which is the whole of `curious`
//
// Every row was checked on tools/moodshot.cjs, and two were rewritten because
// of it: `sad` first differed from `calm` only in brightness (a droop the eye
// cannot see is not a droop) and `curious` was a second `excited`.
// THE SLUMP IS A REST'S POSE: one core left, on her feet, standing still with no direction held,
// and nothing near her or hunting her (tests/slump.cjs)
function heroSlumps(p) {
  if (!p || p.cores > 1 || !p.on || Math.abs(p.vx || 0) > 2) return false;
  if (typeof IN_D === 'function' && typeof G !== 'undefined' && G.state === 'PLAY' && (IN_D('LEFT') || IN_D('RIGHT'))) return false;
  if (typeof pgThreat === 'function' && pgThreat()) return false;
  return true;
}
const HERO_MOOD = {
  //            squash tilt    glow  ar    pulse  asym
  calm:       { sq: 1.00, tl:  0.00, gl: 1.00, ar: 1.00, pu: 0.00, as: 1.00 },
  happy:      { sq: 0.55, tl: -0.30, gl: 1.15, ar: 1.35, pu: 0.00, as: 1.00 },  // shut upward — the ^^ smile
  excited:    { sq: 1.25, tl:  0.00, gl: 1.30, ar: 0.85, pu: 7.00, as: 1.00 },  // wide, bright, buzzing
  determined: { sq: 0.72, tl: -0.34, gl: 1.12, ar: 1.15, pu: 0.00, as: 1.00 },  // narrowed, inner down
  angry:      { sq: 0.50, tl: -0.62, gl: 1.30, ar: 1.30, pu: 3.20, as: 1.00 },  // hard slits, steep, burning
  sad:        { sq: 0.52, tl:  0.62, gl: 0.42, ar: 1.25, pu: 0.00, as: 1.00 },  // outer corners dragged down
  hurt:       { sq: 0.22, tl:  0.10, gl: 0.85, ar: 1.40, pu: 15.0, as: 1.00 },  // screwed shut, flickering
  curious:    { sq: 1.10, tl:  0.14, gl: 0.95, ar: 0.92, pu: 0.00, as: 0.62 },  // one eye small: a question
  weary:      { sq: 0.45, tl:  0.26, gl: 0.40, ar: 1.30, pu: 1.10, as: 1.00 },  // one core left: guttering
  // FACE ACTING (handoff Part 2 D4): the three moments the face used to sit
  // out. Effort is a squeeze with a strain flicker, one eye harder than the
  // other; relief is the exhale after a repair, soft and a little drooped;
  // fear is wide, lifted at the outer corners, trembling — at a guardian's roar.
  effort:     { sq: 0.60, tl: -0.22, gl: 1.20, ar: 1.22, pu: 9.00, as: 0.80 },  // the reel, the soar, the counter
  relief:     { sq: 0.70, tl:  0.24, gl: 1.05, ar: 1.15, pu: 0.00, as: 1.00 },  // just after a repair lands
  afraid:     { sq: 1.38, tl:  0.30, gl: 0.88, ar: 0.78, pu: 11.0, as: 1.00 },  // a guardian roars
};

// ================= PLAYER =================
// THE ROAR HOLDS HER STILL (owner, 2026-11-27). NULLFANG's roar used to throw her (300-640 px/s
// and up) with the frame shaking and bending round her — off a palm's crown, that was a fall; on
// a phone it read as the game glitching. Now it holds her: where she stands, on the ground or in
// the air, for `dur` seconds, her controls gone with it (stunT), and the frame steady.
// tests/roar-hold.cjs.
function playerAwe(dur) {
  const p = typeof player !== 'undefined' ? player : null;
  if (!p || p.dead) return;
  p.aweT = Math.max(p.aweT || 0, dur); p.aweX = p.x; p.aweY = p.y;
  p.vx = 0; p.vy = 0; p.swing = null; p.chargeT = 0;
  p.stunT = Math.max(p.stunT || 0, dur); p.dizzyT = 0; p.knockT = 0; p.flungT = 0;
}
class Player {
  constructor(x, y) {
    this.x = x; this.y = y; this.w = 24; this.h = 36;
    this.vx = 0; this.vy = 0; this.face = 1; this.faceVis = 1; this.on = false;
    this.cores = 5; this.volts = 33;
    this.coyote = 0; this.jbuf = 0; this.airJumps = 0;
    this.ccorr = true;   // moveEnt slides her around clipped ceiling corners
    this.stepUp = PLAYER_STEP_UP;   // ...and walks her up irregularity, not up the jump lesson
    this.dashT = 0; this.dashCD = 0; this.iT = 0; this.atkCD = 0; this.guardT = 0;
    this.swing = null; this.healT = 0; this.castCD = 0;
    this.dead = false; this.wallSlide = 0; this.trail = [];
    this.lastSafe = { x, y, room: typeof G !== 'undefined' ? G.roomId : null }; this.anim = 0; this.landT = 0;
    this.lean = 0; this.flipT = 0; this.jetT = 0; this.skidT = 0;
    this.combo = 0; this.comboT = 0; this.dashVX = 0; this.dashVY = 0; this.rechargeT = 0;
    this.chargeT = 0; this.chargeTick = 0; this.healTick = 0;
    this.mood = null; this.moodT = 0;      // a scripted feeling, and its clock
    // THE SWIRL and the window it leaves: while twinT runs the blade is in two
    // and her combo swings both. See swirl().
    this.swirlT = 0; this.swirlTick = 0; this.swirlHits = 0; this.swirlFroze = false; this.twinT = 0;
    this.clawT = 0; this.clawCD = 0; this.pounceT = 0;   // FERAL CLAWS (robo-cat)
    this.armCD = 0; this.songT = 0; this.songCD = 0; this.starCD = 0;
    this.downBuf = 0; this.pogoT = 0; this.slowT = 0;   // frost-slow from the Archivist
    // THE STUN. Nothing in the game took her controls away until the Wolf Pack
    // Alpha's roar, and taking them away is the most expensive thing a boss can
    // do to a player — so it is one field, read in exactly one place, and every
    // move that sets it has a wind-up long enough to leave the radius.
    this.stunT = 0;
    // scarf (4 segments) + tail (3 segments) spring chains — angles + velocities
    this.scarfA = [-0.4, -0.55, -0.7, -0.85]; this.scarfV = [0, 0, 0, 0];
    this.tailA = [0.9, 0.75, 0.6]; this.tailV = [0, 0, 0];
    // motion-depth state: anticipation / overshoot / settle + idle micro-life
    this.takeoffT = 0; this.takeoff0 = 0.16; this.takeoffCoil = 0; // jump coil + launch stretch
    this.land0 = 0.12;                                   // duration of the current landing bounce
    this.hurtPoseT = 0;                                  // limbs flail for a beat on knockback
    this.earL = 0; this.earV = 0;                        // ear-tip inertia (spring, px of trail)
    this.earTwitchT = 0; this.earTwitchSide = 1;         // idle ear twitch
    this.idleT = 0; this.lookX = 0; this.lookTgt = 0;    // look-around visor shift + weight shift
    this.dashTrailT = 0;                                 // afterimage spawn metronome
  }
  maxCores() { return G.save.coresMax + (hasCrest('plate') ? 1 : 0) + (relicHas('silent') ? 1 : 0); }
  speed() { return 340 * (hasCrest('sprint') ? 1.15 : 1) * (relicHas('shard') ? 1.04 : 1) * (typeof swShellSpeedK === 'function' ? swShellSpeedK() : 1); }
  // weaponAtk is the tier she is HOLDING (js/weapons.js): the one multiplier
  // that makes an earned sword worth earning. Every other move reads dmg(), so
  // the combo, finisher, burst, hurricane and throw all inherit it from here.
  dmg() { return Math.round(12 * weaponAtk() * (hasCrest('claws') ? 1.25 : 1) * (G.save.flags && G.save.flags.resolve ? 1.18 : 1) * (1 + (relicHas('fang') ? 0.08 : 0) + (relicHas('whisker') ? 0.06 : 0)) * DF().pdmg); }
  // THE ONE PLACE A STRIKE'S DAMAGE IS COMPUTED: dmg() x the move's row
  // (ATTACKS) x the conditional factors the row takes (ATK_MOD). ctx carries
  // the swing's own state — { clawT, wield, pure, target, x, y } — and may be
  // omitted for moves that take no factor. The factor ORDER (row, feral,
  // wield; round; purity; crit) is the order the inline code used, so the
  // rounding is the same rounding and no number moved (tests/attacks.cjs).
  attackDmg(id, ctx) {
    const A = ATTACKS[id], c = ctx || {};
    if (A.flat) return A.flat;          // a fixed blow: no stat, no factor, no crit
    let dm = this.dmg() * (A.skill && (Array.isArray(A.skill[0]) ? A.skill[0].some(hasSkill) : hasSkill(A.skill[0])) ? A.skill[1] : A.mult);
    if (A.feral && c.clawT > 0) dm *= ATK_MOD.feral;
    if (A.wield && c.wield) dm *= ATK_MOD.wield[c.wield];
    dm = Math.max(A.floor, Math.round(dm));
    // PURITY: the crystal is a disinfectant before it is a weapon. With the
    // skill, a pure edge bites the Eye's own machines — guardians and the
    // corrupted — harder, and says so in white.
    if (A.purity && c.pure && hasSkill('purity') && c.target && (c.target instanceof Boss || c.target.miniboss)) {
      dm = Math.round(dm * ATK_MOD.purity);
      burst(c.x, c.y, 8, '#ffffff', 220, 0.3, -60, 2.4, true);
      // the cleansing cut itself (skillfx 'purity'): the red motes struck white on the arc
      if (typeof bossVfx === 'function' && c.x != null) bossVfx('sk_purity', c.x, c.y, { h: 130, flip: this.face < 0 });
    }
    if (A.crit && relicHas('lens') && chance(ATK_MOD.critChance)) {
      dm *= ATK_MOD.crit;
      burst(c.x, c.y, 10, '#ffffff', 340, 0.4, 100, 4, true);
    }
    return dm;
  }
  voltMax() { return relicHas('collar') ? 110 : 99; }
  healCost() { return relicHas('coolant') ? 28 : 33; }
  gainVolts(n) { this.volts = clamp(this.volts + Math.round(n * (hasCrest('siphon') ? 1.5 : 1)) + (relicHas('silk') ? 2 : 0), 0, this.voltMax()); }
  update(dt) {
    this.sinceSwing = (this.sinceSwing == null ? 9 : this.sinceSwing) + dt;
    if (this.dead) return;
    // IN THE FALCON'S TALONS (TALON_STOOP): held where TALONHOST carries her, no move, no blow, until she is let go
    if (G.bound && !G.bound.dead && G.bound.st === 'bind') { this.vx = 0; this.vy = 0; this.on = false; this.swing = null; return; }
    if (G.bound) G.bound = null;
    // HELD BY THE ROAR (owner, 2026-11-27: "Whenever the nilfang appears to intimidate the player,
    // screen should freeze, I should freeze instead of glitching. That might make me fall down").
    // She stands exactly where the roar found her — no shove, no stagger, no slide, no gravity in
    // the air — and her pose holds, until it lets her go (playerAwe). A body moved away from the
    // spot by something else (a door, a rescue, a blow) is let go at once.
    if ((this.aweT || 0) > 0) {
      if (Math.abs(this.x - this.aweX) > 64 || Math.abs(this.y - this.aweY) > 64) this.aweT = 0;
      else {
        this.aweT -= dt; this.stunT = Math.max(0, (this.stunT || 0) - dt);
        this.x = this.aweX; this.y = this.aweY; this.vx = 0; this.vy = 0;
        this.swing = null; this.chargeT = 0; this.dashT = 0;
        this.iT = Math.max(0, (this.iT || 0) - dt);
        return;
      }
    }
    // ---- STUNNED: THE CONTROLS ARE GONE, AND THEY ARE GONE ALL AT ONCE ------
    // Gating each input site separately is how a stun ends up letting you dash
    // out of it because one branch was missed. `inD`/`inP` are top-level
    // functions in the concatenated build, so SHADOWING them for the length of
    // this method kills every read in it — walk, jump, attack, dash, cast, the
    // pad, the touch controller — from one line, which is also the only way
    // RULE ONE holds without four copies of the same check.
    const _stun = (this.stunT = Math.max(0, (this.stunT || 0) - dt)) > 0;
    // DIZZY (js/gravehorn.js playerDizzy): she can still WALK, slowly — and
    // nothing else. One rule, applied here once for every input device.
    const _dz = (this.dizzyT = Math.max(0, (this.dizzyT || 0) - dt)) > 0;
    this.flungT = Math.max(0, (this.flungT || 0) - dt);
    this.knockT = Math.max(0, (this.knockT || 0) - dt);       // a blow's throw, still carrying her (hurt())
    const inD = _stun ? () => false : _dz ? (a => !DIZZY_BLOCK[a] && IN_D(a)) : IN_D;
    const inP = _stun ? () => false : _dz ? (a => !DIZZY_BLOCK[a] && IN_P(a)) : IN_P;
    if (_stun && chance(0.5))
      addPart(this.x + this.w / 2 + rnd(-10, 10), this.y - 4,
        rnd(-30, 30), rnd(-50, -20), 0.4, '#ffe08a', 2, 60);
    // she TURNS, fast but with weight: the body flexes through the flip in
    // ~100ms and kicks a little dust — same law as every creature in the game
    {
      const pvs = Math.sign(this.faceVis || 1);
      this.faceVis += clamp(this.face - this.faceVis, -dt * 18, dt * 18);
      if ((Math.sign(this.faceVis) || 1) !== pvs && this.on)
        for (let i = 0; i < 3; i++)
          addPart(this.x + this.w / 2 + rnd(-6, 6), this.y + this.h - 2,
            rnd(-60, 60), rnd(-70, -20), 0.25, '#8fa3b5', 2, 400);
    }
    // scarf + tail follow-through: spring-damper chains (k=0.3, damping 0.8
    // per 60fps frame). Each segment chases the one before it, so the cloth
    // whips and settles instead of ticking like a metronome.
    {
      const f60 = clamp(dt * 60, 0, 3);
      const wind = clamp(this.vx * this.face, 0, 420) / 420;   // forward speed streams it back
      const fall = clamp(this.vy / 900, -1, 1);                // + falling lifts, − rising drops
      for (let i = 0; i < 4; i++) {
        const rest = -0.34 - i * 0.14 + wind * (0.44 + i * 0.1) + fall * (0.5 + i * 0.14)
          + Math.sin(this.anim * (9 + i * 1.3) + i * 1.9) * (0.05 + wind * 0.16 + Math.abs(fall) * 0.08);
        const drive = i ? this.scarfA[i - 1] * 0.6 + rest * 0.4 : rest;
        this.scarfV[i] = (this.scarfV[i] + (drive - this.scarfA[i]) * 0.3 * f60) * Math.pow(0.8, f60);
        this.scarfA[i] = clamp(this.scarfA[i] + this.scarfV[i] * f60 * 0.6, -1.5, 1.4);
      }
      const runK = clamp(Math.abs(this.vx) / this.speed(), 0, 1);
      for (let i = 0; i < 3; i++) {
        const rest = 0.95 - i * 0.16 - wind * 0.5 + fall * 0.4
          + Math.sin(this.anim * 6 - i * 0.9) * (0.12 + runK * 0.1);
        const drive = i ? this.tailA[i - 1] * 0.55 + rest * 0.45 : rest;
        this.tailV[i] = (this.tailV[i] + (drive - this.tailA[i]) * 0.3 * f60) * Math.pow(0.8, f60);
        this.tailA[i] = clamp(this.tailA[i] + this.tailV[i] * f60 * 0.6, -0.4, 2.2);
      }
      // ear-tip inertia: the tall antenna ears trail the head — swept back at a
      // run, thrown forward when she brakes, lifted in a fall (same spring feel
      // as the scarf, one scalar: px of horizontal tip-lag in local space)
      const eTgt = -clamp(this.vx * this.face / this.speed(), -1, 1) * 3.4 - fall * 1.6;
      this.earV = (this.earV + (eTgt - this.earL) * 0.32 * f60) * Math.pow(0.76, f60);
      this.earL = clamp(this.earL + this.earV * f60 * 0.7, -5, 5);
      // idle micro-life: randomized ear twitches, tail flicks, look-arounds and
      // slow weight shifts — she never stands like a statue
      const idle = this.on && Math.abs(this.vx) < 30 && !this.swingVis && this.dashT <= 0
        && this.healT <= 0 && this.landT <= 0 && this.chargeT <= 0 && this.swirlT <= 0
        && G.state === 'PLAY' && !G.dialog && !G.cut && !G.gateWalk && !G.wake && !G.bossEntry
        && !['LEFT','RIGHT','UP','DOWN','JUMP','ATK','INT','HEAL','DASH'].some(a => IN_D(a));
      this.wallT = (this.wallSlide !== 0 && !this.on) ? (this.wallT || 0) + dt : 0;
      // IDLE IS NOT "STANDING STILL" (owner, 2026-11-14: "the character shouldn't
      // be saying yalla when the player is reading or interacting with the NPC.
      // That does not mean the character is idle... being idle is just standing
      // still without doing anything, not interacting with anything"). While she
      // is occupied her small life goes on — ears, tail, the look-around — but the
      // patience clock does not run, so neither the fidget nor the line can come
      // out of a conversation, a lesson or a reward. See heroOccupied().
      if (idle && heroOccupied()) { this.idleT = 0; this.idleSpoke = false; }
      if (idle) {
        this.idleT += dt;
        this.earTwitchIn = (this.earTwitchIn == null ? rnd(1.0, 2.6) : this.earTwitchIn) - dt;
        if (this.earTwitchIn <= 0) {
          this.earTwitchIn = rnd(1.6, 4.4); this.earTwitchT = 0.34;
          this.earTwitchSide = chance(0.5) ? -1 : 1;
        }
        this.lookIn = (this.lookIn == null ? rnd(1.6, 3.4) : this.lookIn) - dt;
        if (this.lookIn <= 0) {
          this.lookIn = rnd(2.4, 5.5);
          this.lookTgt = chance(0.6) ? (chance(0.5) ? -2.6 : 2.6) : 0;
          this.lookHold = rnd(0.5, 1.2);
        }
        this.tailFlickIn = (this.tailFlickIn == null ? rnd(1.8, 4.5) : this.tailFlickIn) - dt;
        if (this.tailFlickIn <= 0) {
          this.tailFlickIn = rnd(2.4, 6);
          this.tailV[0] += 0.55; this.tailV[1] += 0.35; this.tailV[2] += 0.2;
        }
        // THE LOW-CORE IDLE (handoff Part 2 D5). On her last core a still body
        // is not resting, it is running down: the pack sputters — a few sparks
        // and a stutter in the light, at uneven gaps, the way a failing cell
        // catches. Glow and sparks are the procedural layer (ART_BIBLE §0.0);
        // the slumped body itself is queued (ART_QUEUE §2bl). G.artProbe keeps
        // it out of the measurements.
        if (this.cores <= 1 && !G.artProbe) {
          this.sputterIn = (this.sputterIn == null ? rnd(0.4, 1.0) : this.sputterIn) - dt;
          if (this.sputterIn <= 0) {
            this.sputterIn = rnd(0.7, 1.6);
            this.sputters = (this.sputters || 0) + 1;
            const bx = this.x + this.w / 2 - (this.face || 1) * 6, by = this.y + this.h * 0.38;
            burst(bx, by, 4, chance(0.5) ? '#ffd08a' : '#aef7d8', 120, 0.3, 380, 1.8, true);
            this.sputterT = 0.12;
          }
        }
        // Once per uninterrupted idle, at five seconds. Narrative audio and
        // the character voice arbiter retain priority; there is no bypass.
        if (this.idleT >= FIDGET_AFTER && !this.idleSpoke) {
          this.idleSpoke = true;
          if (typeof hzdSay === 'function') hzdSay('yalla', 600);
        }
      } else { this.idleT = 0; this.idleSpoke = false; this.lookTgt = 0; this.lookHold = null; this.yallaIn = null; }
      if (this.lookHold != null) {
        this.lookHold -= dt;
        if (this.lookHold <= 0) { this.lookTgt = 0; this.lookHold = null; }
      }
      this.earTwitchT = Math.max(0, this.earTwitchT - dt);
      this.lookX = lerp(this.lookX, this.lookTgt, 1 - Math.pow(0.001, dt));
      this.takeoffT = Math.max(0, this.takeoffT - dt);
      this.hurtPoseT = Math.max(0, this.hurtPoseT - dt);
    }
    if (this.rechargeT > 0) {
      this.rechargeT -= dt; this.anim += dt;
      this.vx = 0; this.vy = Math.min(this.vy + 2300 * dt, TERMINAL_VY);
      moveEnt(this, dt);
      return;
    }
    this.anim += dt;
    // THE CADENCE IS HUMAN NOW, AND IT WAS NOT. `anim` is seconds, so a cell
    // chosen by floor(anim * 10) flips the picture TEN TIMES A SECOND —
    // measured at 9.81 at full run. A sprinting human turns over about four
    // steps a second and a walk about two; ten is roughly double the fastest
    // cadence a body can produce, and with two poses to alternate it is not a
    // stride at all, it is a strobe. It is most of what reads as "unnatural",
    // and the new step bob inherited it and became a buzz rather than a rise
    // and fall.
    //
    // A dedicated phase, advanced by SPEED rather than by the clock, because
    // that is the relationship a gait actually has: she takes more steps per
    // second because she is travelling faster, not because more time passed.
    // Airborne it does not advance at all — feet that keep walking in mid-air
    // are the other classic tell.
    //
    // ...and the DIVISOR IS THE ART'S STEP, measured, not chosen. 88 units a
    // step was a number from before the plates existed; her walk contacts put
    // her soles 137 and 112 cell-pixels apart (walk_a, walk_c), which at the
    // plate's draw scale of HERO_DH/300 is HERO_STEP_WALK world units. The body
    // was covering three and a half of those for every step the legs claimed,
    // and a leg that claims a step it did not take IS the skating the owner
    // kept reporting. See HERO_STEP_WALK for how the run number is arrived at.
    // ...AND THE CADENCE HAS A CEILING A BODY CAN ACTUALLY PRODUCE. The
    // quotient above is honest about distance and impossible about time: at
    // the pad's walk (185 px/s over a 23-unit step) it asked for 8 beats a
    // second, and at the full run (340 over 38) for 8.9 — the same rate, for
    // both gaits, and both faster than a sprinter's legs turn over. So the
    // walk did not read as a walk; it read as the run's strobe at a lower
    // speed, which is the owner's "the dynamics of movement is so bad" once
    // the skating and the facing were gone. docs/GAIT.md has the arithmetic.
    //
    // Animation practice picks the CADENCE first and lets the ground slip:
    // every kit the eye accepts runs its cycle at two to three and a half
    // strides a second whatever the speed, and hides the slip in a long drawn
    // stride. The ceiling is soft (tanh), so the rate still rises with speed
    // inside each gait instead of pinning to a flat number the moment she
    // moves. tests/gait.cjs holds both bands.
    {
      const raw = this.on ? clamp(Math.abs(this.vx) / heroStepLen(this.vx), 0, 11) : 0;
      const cap = Math.abs(this.vx) > HERO_RUN_VX ? HERO_CADENCE.run : HERO_CADENCE.walk;
      this.stridePh = (this.stridePh || 0) + dt * cap * Math.tanh(raw / cap);
    }
    this.dashCD -= dt; this.atkCD -= dt; this.iT -= dt; this.castCD -= dt;
    this.jbuf -= dt; this.landT -= dt; this.comboT -= dt;
    this.throwPoseT = Math.max(0,(this.throwPoseT||0)-dt);
    this.catchPoseT = Math.max(0,(this.catchPoseT||0)-dt);
    if (this.slowT > 0) {
      this.slowT -= dt;
      if (chance(0.3)) addPart(this.x + rnd(0, this.w), this.y + rnd(0, this.h),
        rnd(-15, 15), rnd(-25, 5), 0.4, '#bfe8ff', 2, 100);
    }
    // COOLANT FREEZE coats any floor in ice; NULL GRAVITY makes jumps go light
    const ice = !!G.roomDef.ice || (G.iceT || 0) > 0;
    // THE CHAMBER HOLD. Standing in a guardian's room while the lights come up
    // is staging, and staging that the player can walk out of is not staging.
    // Her controls come back the moment the room is lit.
    // ...and the same hold covers the WAKING: the two seconds in which the
    // cradle lets go of her. A release you can walk out of halfway through is
    // a loading screen with a picture on it.
    const held = !!G.bossEntry || !!G.wake || !!G.gateWalk || !!(G.meet && !G.meet.interactive) || !!G.ghHold;
    // MOTHER'S SONG mirrors your inputs for its few seconds — fight it
    let dirRaw = held ? 0 : (inD('RIGHT') ? 1 : 0) - (inD('LEFT') ? 1 : 0);
    // THE STICK THAT CARRIED HER INTO THE TEETH IS LET GO OF FIRST (js/game.js
    // hazardRescue): set down after a reset, the direction she was holding does not
    // walk her straight back in. She moves that way again once she has let it go.
    // (read off the device itself: through the stun of the reset `inD` reads nothing held)
    if (this.hzLatch) {
      const real = (IN_D('RIGHT') ? 1 : 0) - (IN_D('LEFT') ? 1 : 0);
      if (real !== this.hzLatch) this.hzLatch = 0; else if (dirRaw === this.hzLatch) dirRaw = 0;
    }
    const dir = (G.revT || 0) > 0 ? -dirRaw : dirRaw;
    const healing = this.healT > 0;

    if (typeof grapUpdate === 'function' && grapUpdate(this, dt)) {
      // THE GRAPPLING CLAW owns her motion while it flies and while it reels (js/grapple.js)
    } else if (this.dashT > 0) {
      this.dashT -= dt;
      this.vx = this.dashVX; this.vy = this.dashVY;
      if (this.dashT <= 0) {
        if (this.dashVY < 0) this.vy = -240; else this.vy = Math.min(this.vy, 320);
        // the dash LANDS: a snap of light where she stops, and the wake closes on her
        const cx = this.x + this.w / 2, cy = this.y + this.h * 0.45;
        burst(cx, cy, 9, '#bff6ff', 210, 0.3, 0, 2.5, true);
        if (this.dashFx) this.dashFx.end = true;
      }
      // AFTERIMAGES OF HER (owner, 2026-11-16: "I should be seeing a ghost of my
      // shape behind me, not the old cat"). Each echo keeps the very cell she
      // was drawn with at that instant, so what is left hanging in the air is
      // her own outline — helmet, shoulders, blade — not a stand-in blob.
      this.dashTrailT -= dt;
      if (this.dashTrailT <= 0) {
        this.dashTrailT = 0.034;
        const mp = this._echoPose;
        this.trail.push({ x: this.x, y: this.y, face: this.face, t: 0.36, t0: 0.36,
          pose: mp || null });
      }
      if (this.dashFx) { this.dashFx.x1 = this.x + this.w / 2; this.dashFx.y1 = this.y + this.h * 0.5; }
    } else {
      // horizontal — crisp starts and stops
      // ...and the first meeting's swat carries her the length of the mound:
      // ground friction would stop a 980 px/s throw inside a third of a second
      // ...and a body THROWN (a guardian's toss, a charge) keeps its flight:
      // on the floor's friction a 600 px/s throw would stop in a fifth of a second
      // ...AND A BLOW THROWS HER. hurt() sets 250 px/s of knockback and this
      // line then braked it at 2900 px/s²: gone in five frames, nine pixels of
      // travel — a hit that left her standing where it found her. (The harness
      // that reported "thrown back 43 px" was reading a key a previous section
      // had left held down; it was measuring her WALKING.) For the beat hurt()
      // names, the throw keeps its flight and her stick cannot cancel it.
      const acc = (ice ? 1000 : 3000), fric = G.meet ? 1300 : (this.flungT > 0 || this.knockT > 0) ? 420 : ice ? 260 : 2900;   // 980²/(2·1300) ≈ 370 px of throw: she lands inside the aftermath frame
      // (a shove is a skid until she stops or takes the stick back: heroState)
      if (this.knockT > 0) this._shoved = true;
      else if (dir !== 0 || Math.abs(this.vx) <= 12 || !this.on) this._shoved = false;
      if (dir !== 0 && !healing && !(this.flungT > 0) && !(this.knockT > 0)) {
        // TURN BOOST: reversing bites harder than accelerating. Pressing away
        // from current speed is always a correction the player already wants
        // finished — every feel-canon movement kit does this (not on ice:
        // ice keeps its commitment, that is what ice IS).
        const turn = !ice && Math.sign(this.vx) === -dir ? 1.6 : 1;
        this.vx += dir * acc * turn * dt;
        // frozen joints: the Archivist's beams halve her top speed for a spell
        // ...and HOW HARD SHE IS BEING PUSHED, from the input contract rather
        // than from a device. A phone's thumb-stick is analogue and this game
        // threw the magnitude away, so touch had exactly one gait: full sprint,
        // always, with no way to inch up to a ledge. It reads TOUCH.axis to fix
        // that and the raw GP codes to decide whether a pad was walking — which
        // meant the movement resolver knew which device was live, and a fourth
        // device could not be added without editing physics. PI.moveX carries
        // the magnitude and PI.run carries "full speed, please", however the
        // device chose to say it (js/engine.js, THE INPUT CONTRACT).
        const push = Math.abs(PI.moveX) || 1;
        const padCap = PI.run ? 1 : Math.min(1, PAD_WALK_VX / this.speed());
        const cap = this.speed() * (this.slowT > 0 ? 0.5 : 1) * (this.dizzyT > 0 ? 0.45 : 1) * push * padCap;
        this.vx = clamp(this.vx, -cap, cap);
        this.face = dir;
      } else {
        const s = Math.sign(this.vx);
        this.vx -= s * fric * dt;
        if (Math.sign(this.vx) !== s) this.vx = 0;
      }
      // asymmetric gravity: quick rise, floaty apex hang, heavier fall
      //
      // THE APEX BAND IS WIDER NOW (owner, 2026-08-24: "jumping should push me
      // higher than terrain of the above floor to allow me to actually choose
      // direction to land on instead of falling back down"). The second half
      // of that sentence is not about height at all — it is about TIME. A jump
      // that arrives at the lip with no float is a commitment made on the
      // ground; a jump that hangs is a decision made in the air.
      //
      // 90 -> 150 doubles the window where gravity is soft: 0.25 s of hang
      // instead of 0.15 s, which is the difference between steering and
      // watching. It also adds ~6 px of apex on its own.
      let grav = this.vy < 0 ? 2150 : 3050;
      if (!this.on && Math.abs(this.vy) < JUMP_FLOAT) grav *= 0.55;
      if ((G.lowGravT || 0) > 0) grav *= 0.32;   // NULL GRAVITY field
      this.vy = Math.min(this.vy + grav * dt, TERMINAL_VY);
      // THE GLIDE caps the fall once the double jump is spent (js/glide.js)
      if (typeof glideStep === 'function') glideStep(this, dt);
      // THE T-CROSSING CARRY (set in applyTransition): while her feet are
      // still below the destination's floor line she is inside the shaft she
      // jumped up through, and the rise is re-asserted AFTER gravity — a
      // load-hitch cannot bleed it away frame by frame. The moment she is
      // clear, normal physics owns the jump again; the timer is only the
      // failsafe against a shaft this rule cannot understand.
      if (this.tCarry > 0) {
        this.tCarry = Math.max(0, this.tCarry - dt);
        const floorTop = (G.roomDef.h - 2) * TILE;
        // clear the moment she is out of the shaft (feet above the floor
        // line) OR standing on anything — never re-launch a landed body
        if (this.on || this.y + this.h <= floorTop + 2) this.tCarry = 0;
        else this.vy = Math.min(this.vy, -680);
      }
      this.wallSlide = 0;
      if (hasMod('wall') && !this.on && this.vy > 0 && dir !== 0 && touchingWall(this, dir)) {
        this.vy = Math.min(this.vy, 150); this.wallSlide = dir;
        if (chance(0.3)) addPart(dir > 0 ? this.x + this.w : this.x, this.y + this.h * 0.7, -dir * 40, rnd(-20, 60), 0.3, PAL[G.roomDef.zone].glow, 2, 300, true);
        // hot friction flecks off the paw pressed to the wall
        if (chance(0.22)) addPart(dir > 0 ? this.x + this.w : this.x, this.y + this.h * 0.35,
          -dir * rnd(30, 90), rnd(-90, -30), 0.24, '#ffd76a', 1.6, 700, true);
      }
      // jumping
      if (inP('JUMP')) this.jbuf = 0.12;
      if (this.jbuf > 0) {
        if (this.on || this.coyote > 0) {
          this.vy = -JUMP_V * (relicHas('spring') ? 1.045 : 1);
          this.on = false; this.coyote = 0; this.jbuf = 0; this.jetT = 0.2; sfx('jump');
          this.takeoffT = this.takeoff0 = 0.17; this.takeoffCoil = 1;   // coil 1-2 frames, then stretch
        } else if (this.wallSlide !== 0) {
          this.vy = -700; this.vx = -this.wallSlide * 430; this.face = -this.wallSlide; this.jbuf = 0;
          this.jetT = 0.22; this.flipT = FLIP_DUR; sfx('jump');
          this.takeoffT = this.takeoff0 = 0.12; this.takeoffCoil = 0;   // launch stretch only
          burst(this.wallSlide > 0 ? this.x + this.w : this.x, this.y + this.h / 2, 6, PAL[G.roomDef.zone].glow, 140, 0.3, 400, 3, true);
        } else if (this.airJumps > 0) {
          // THE DOUBLE JUMP IS A BACK JET NOW, not a pirouette (owner's call).
          // She is a robot: the second jump is HARDWARE — the back thruster
          // lights and shoves her, the same family as the dash boots. boostT
          // drives the thrust pose and the plume; the spin is retired from
          // this move (the wall jump keeps its flip, which is a different
          // gymnastic). Authored back-jet gear plates are queued in
          // ART_QUEUE §1c; the plume itself is additive light, which is the
          // one thing the art rules leave procedural (§0.0).
          this.vy = -680; this.airJumps--; this.jbuf = 0;
          this.jetT = 0.34; this.boostT = 0.3; sfx('djump');
          if (typeof glideHint === 'function') glideHint();
          this.takeoffT = this.takeoff0 = 0.12; this.takeoffCoil = 0;
          burst(this.x + this.w / 2, this.y + this.h, 10, '#8ff6ff', 160, 0.35, 500, 3, true);
          // the jet itself, generated (skillfx 'thrust', tools/fxsheets.py): out of her feet, riding with her
          if (typeof bossVfx === 'function') { const me = this; bossVfx('sk_thrust', this.x + this.w / 2, this.y + this.h, { h: 120, follow: () => [me.x + me.w / 2, me.y + me.h] }); }
          if (typeof padRumble === 'function') padRumble(0.4, 0.3, 160);
        }
      }
      // (a body THROWN is not a jump being released: the cut must not eat the throw)
      if (!inD('JUMP') && this.vy < -JUMP_CUT && !(this.flungT > 0)) this.vy = -JUMP_CUT;
      // omnidirectional dash — travels at the angle you hold
      if (inP('DASH') && hasMod('dash') && this.dashCD <= 0) {
        let ddx = (inD('RIGHT') ? 1 : 0) - (inD('LEFT') ? 1 : 0);
        let ddy = (inD('UP') ? -1 : 0) + (inD('DOWN') && !this.on ? 1 : 0);
        if (!ddx && !ddy) ddx = this.face;
        if (ddx) this.face = ddx;
        const dn = Math.hypot(ddx, ddy) || 1;
        this.dashVX = ddx / dn * 940;
        this.dashVY = ddy / dn * 880;
        this.dashT = 0.16 * (hasCrest('sprint') ? 1.2 : 1); this.dash0 = this.dashT;
        this.dashCD = 0.45; this.vx = this.dashVX; this.vy = this.dashVY;
        this.dashTrailT = 0.012;  // first afterimage drops just behind her
        // THE LAUNCH: the air is punched where she left — a ring that bows the
        // picture for a blink, sparks thrown back along the line, and the wake
        // (drawn in draw(): ribbons of light from where she was to where she is)
        {
          const cx = this.x + this.w / 2, cy = this.y + this.h * 0.5;
          this.dashFx = { x0: cx, y0: cy, x1: cx, y1: cy, t: 0, T: 0.42, end: false, ux: ddx / dn, uy: ddy / dn };
          if (typeof shockRipple === 'function') shockRipple(cx, cy, { R: 150, dur: 0.34, amp: 9, width: 26, col: '#8ff6ff', fronts: 1, nudge: 0 });
          for (let i = 0; i < 12; i++) addPart(cx + rnd(-8, 8), cy + rnd(-20, 20), -ddx / dn * rnd(120, 420) + rnd(-40, 40), -ddy / dn * rnd(120, 420) + rnd(-40, 40), rnd(0.18, 0.4), i % 3 ? '#8ff6ff' : '#ffffff', rnd(1.5, 3), 0, true);
          cam.shake = Math.max(cam.shake, 2.5);
        }
        this.healT = 0; sfx('dash');
        // from the ground, the ground is scuffed and thrown behind her (js/juice.js)
        if (this.on && typeof juiceFeet === 'function') { juiceFeet('dash'); juiceDust('dash', this.x + this.w / 2, this.y + this.h, ddx || this.face, 1); }
        if (typeof padRumble === 'function') padRumble(0.10, 0.22, 45);
      }
    }
    // pose state (ninja/robot animation)
    const leanT = clamp(this.vx * this.face / this.speed(), -1, 1) * 0.15
      + (!this.on && this.dashT <= 0 ? clamp(this.vy / 1800, -0.1, 0.16) : 0);
    this.lean = lerp(this.lean, leanT, 1 - Math.pow(0.002, dt));
    this.flipT = Math.max(0, this.flipT - dt);
    this.boostT = Math.max(0, (this.boostT || 0) - dt);
    this.jetT = Math.max(0, this.jetT - dt);
    this.skidT = Math.max(0, this.skidT - dt);
    if (this.on && dir !== 0 && Math.sign(this.vx) === -dir && Math.abs(this.vx) > 200) {
      this.skidT = 0.14; this.skid0 = 0.14;
      if (chance(0.5)) addPart(this.x + this.w / 2 + dir * 10, this.y + this.h, dir * rnd(40, 110), rnd(-80, -20), 0.35, '#9fb8c8', 2.5, 600);
    }
    if (this.on && Math.abs(this.vx) > 280 && chance(0.1))
      addPart(this.x + this.w / 2 - this.face * 10, this.y + this.h - 2, -this.face * rnd(20, 60), rnd(-40, -10), 0.3, '#8fa3b5', 2, 500);
    // ---- FERAL CLAWS: the robo-cat's signature power ----
    // the volt-blade dissolves into twin purple energy claws, a halo of light
    // wraps the frame, and every strike becomes a raking claw hit
    this.clawT = Math.max(0, this.clawT - dt);
    this.clawCD = Math.max(0, this.clawCD - dt);
    this.pounceT = Math.max(0, this.pounceT - dt);
    G._pillarToldT = Math.max(0, (G._pillarToldT || 0) - dt);
    G._sgToldT = Math.max(0, (G._sgToldT || 0) - dt);
    const heroP = typeof isHero === 'function' && isHero();
    if (inP('CLAW') && this.clawCD <= 0 && this.clawT <= 0 && this.volts >= 30) {
      this.volts -= 30;
      this.clawT = 7; this.clawCD = 11;
      sfx('chargeReady'); sfx('castarc');
      G.flash = Math.max(G.flash, heroP ? 0.42 : 0.3);
      cam.shake = Math.max(cam.shake, heroP ? 7 : 5);
      G.addRing(this.x + this.w / 2, this.y + this.h / 2);
      const c1 = heroP ? '#ffd76a' : '#b06aff';
      burst(this.x + this.w / 2, this.y + this.h / 2, 26, c1, 300, 0.7, 60, 3, true);
      burst(this.x + this.w / 2, this.y + this.h / 2, 12, '#ffffff', 200, 0.5, 20, 2, true);
      if (heroP) {
        // the sky answers: a bolt from Olympus strikes the hero as he is blessed
        G.bolt = { x: this.x + this.w / 2, y: this.y + this.h / 2, t: 0.35, t0: 0.35 };
        burst(this.x + this.w / 2, this.y, 18, '#fff6c0', 260, 0.6, -60, 3, true);
      }
      G.toast(t(heroP ? 'wrath_on' : 'claw_on'));
    }
    if (this.clawT > 0 && chance(0.5))
      addPart(this.x + rnd(-6, this.w + 6), this.y + rnd(0, this.h), rnd(-18, 18), rnd(-42, -12), 0.5,
        heroP ? (chance(0.5) ? '#ffd76a' : '#fff6c0') : (chance(0.5) ? '#b06aff' : '#e0a0ff'), 2.2, -40, true);
    // Down is buffered: players press DOWN and ATK together, and whichever lands
    // first used to decide the swing. Holding the intent for a beat fixes that.
    if (inD('DOWN')) this.downBuf = 0.16; else this.downBuf -= dt;
    this.pogoT -= dt;
    if ((this.pogoMemT || 0) > 0) { this.pogoMemT -= dt; if (this.pogoMemT <= 0) this.pogoN = 0; }
    // ---- THE SLASH -------------------------------------------------------
    // The single worst thing about the old melee was invisible: pressing ATK
    // during recovery DROPPED the press. A player attacking on rhythm — which is
    // what anyone does once they know the timing — was throwing away every other
    // input and feeling like the character was ignoring them. Nothing else about
    // an attack matters as much as the game agreeing that you pressed the button.
    //
    // So the press is now held for a beat and spent the instant the swing is
    // free. This is the difference between "sluggish" and "tight", and it is
    // almost entirely this one buffer.
    // ...unless it is the answer to a parry, which spends the press itself
    // (js/parry.js) — fresh, or buffered through the clash's own freeze,
    // which is exactly when a player who saw the clash presses it
    if (this.atkBuf > 0 && this.counterT > 0 && typeof parryCounter === 'function' && parryCounter(this)) this.atkBuf = 0;
    if (inP('ATK') && !G.bossEntry && !G.ghHold && !(typeof parryCounter === 'function' && parryCounter(this))) this.atkBuf = 0.2;
    else this.atkBuf = (this.atkBuf || 0) - dt;
    if (this.atkBuf > 0 && this.atkCD <= 0 && this.swirlT <= 0) {
      this.atkBuf = 0;
      // The combo ACCELERATES. Three identical beats read as one slow beat
      // repeated; opening fast and landing heavy on the finisher is what makes
      // a three-hit string feel like a sentence instead of a metronome.
      // THE SEAL SHE FIGHTS WITH (C1): taken once, here, and carried on the
      // swing so its box, shape, push, freeze and cut all read the same block
      const crest = crestStyleNow(), blk = swingCrest({ crest });
      // a two-beat seal (chain 2) goes straight from the jab to the finisher
      const nextC = this.comboT > 0 ? (blk && blk.chain === 2 ? (this.combo === 0 ? 2 : 0) : (this.combo + 1) % 3) : 0;
      this.atkCD = (typeof COMBAT_HERO_CD !== 'undefined' ? COMBAT_HERO_CD[nextC] : [0.26, 0.23, 0.33][nextC]) * (hasCrest('over') ? 0.7 : 1) * (blk ? blk.cd : 1);
      let ax = (inD('RIGHT') ? 1 : 0) - (inD('LEFT') ? 1 : 0);
      // STANDING ON A FLOOR SHE CAN CUT, DOWN + ATTACK IS THE WHOLE MOVE
      // (owner, 2026-11-15: "improve the down hitting mechanism. It's not
      // easy"). The down-strike only existed in the air, so opening a hatch
      // took three inputs in the right order inside half a second — jump, then
      // down, then strike — on the one floor the chapter cannot go on without.
      // On a floor that will give, holding down and striking is enough: she
      // hops and drives the strike into it herself. Only there: everywhere
      // else down-and-strike on the ground is the swing it always was.
      if (this.on && inD('DOWN') && !inD('UP') && plungeFloorUnder(this)) {
        this.vy = -PLUNGE_HOP; this.on = false; this.coyote = 0; this.downBuf = 0.16;
      }
      let ay = (inD('UP') ? -1 : 0) + (this.downBuf > 0 && !this.on ? 1 : 0);
      // a down-attack goes straight down. Diagonal aim used to push the hitbox
      // forward of whatever you were standing over, which is why it kept missing.
      // The plate's slam is the one exception, and on purpose: its down-strike
      // is the diagonal pogo, forward-down the way she faces (or is holding).
      if (ay > 0) ax = blk && blk.down === 'diag' ? (ax || this.face) : 0;
      // SHE TURNS TO WHAT SHE IS FIGHTING when the player has not said
      // otherwise (owner, 2026-08-24: "facing my first enemy was not accurate").
      //
      // ax was only ever the HELD direction, so the commonest way to meet the
      // first wolf — run at it, let go, swing — kept whatever facing the run
      // left behind, and a wolf that had run PAST her got clawed at empty air
      // while it bit her back. Holding a direction is an explicit statement and
      // still wins outright; this only fills the silence, and only for a target
      // close enough that no other reading is plausible.
      if (!ax && !ay) {
        const near = this.nearestFoe(96);
        ax = near ? near : this.face;
      }
      if (!ax && !ay) ax = this.face;
      if (ax) this.face = ax;
      // Ownership and equipment are separate; an airborne weapon leaves empty paws.
      const mode = G.boomer ? 'claws' : weaponMode(G.save);
      const wield = mode === 'joined' ? 2 : mode === 'claws' ? 0 : 1;
      {
      this.combo = nextC;
      this.comboT = 0.9;
      // THE CRYSTAL'S FINISHER RISES. Lost Crown grammar: the third beat of a
      // grounded chain is a diagonal cut that carries UP-forward, so a chain
      // that ends near a wall or a jumper ends by reaching after them. Claw
      // chains keep their flat finisher — the rake is a cat's move, not a
      // swordsman's.
      let aay = ay;
      if (wield >= 1 && this.combo === 2 && !ay && this.on) aay = -0.55;
      const ang = Math.atan2(aay, ax);
      // active a touch longer, so a swing that looks like it should connect does
      // Dual swords widen the arc with a second independently held blade.
      const twin = mode === 'dual';
      const tk = blk ? blk.t : 1;
      this.swing = { t: 0.15 * tk, t0: 0.15 * tk, ax, ay: aay, ang, combo: this.combo, set: new Set(), wield,
                     pure: wield >= 1, twin, weaponMode: mode, crest };
      // how long her blade was quiet before this one (a parry is one clean
      // strike, not the next of a mash: js/gravehorn.js ghParry)
      this.swing.gap = this.sinceSwing == null ? 9 : this.sinceSwing; this.sinceSwing = 0;
      // ay and air ride along so the RENDERER can tell an airborne or downward
      // strike from a standing one — see heroSwingState. They are the swing's
      // own aim and stance at the moment it started, not the body's current
      // state: she may land mid-swing, and the move she began is the move she
      // is playing.
      this.swingVis = { t: 0.24 * tk, t0: 0.24 * tk, ang, combo: this.combo, wield, twin, weaponMode: mode,
                        ay: aay, air: !this.on, crest };
      // the cut the seal draws (drawCrestEdge) is the box the swing really has
      if (blk) { const hb0 = this.hitbox(); this.swingVis.reach = hb0.R + hb0.half; this.swingVis.half = hb0.half; }
      this.startScratchWake(this.swingVis);
      // her skills' strips are asked for at her first swing, so the first plunge or launcher has its picture
      if (!G._skFxAsked && typeof bossVfxPrefetch === 'function') {
        G._skFxAsked = 1;
        bossVfxPrefetch(['sk_plunge', 'sk_risecut', 'sk_purity', 'sk_reach', 'sk_wave', 'sk_boomer', 'sk_emp', 'sk_thrust', 'sk_reflex']);
      }
      // THE LONG RAKE's own light (skillfx 'reach'): the full-length arc over the finisher, riding with her
      if (this.combo === 2 && hasSkill('reach') && typeof bossVfx === 'function') {
        const me = this, f0 = this.face;
        bossVfx('sk_reach', this.x + this.w / 2 + f0 * 40, this.y + this.h * 0.45, { h: 150, flip: f0 < 0,
          follow: () => [me.x + me.w / 2 + f0 * 40, me.y + me.h * 0.45] });
      }
      if (hasSkill('wave')) {
        const wn = Math.hypot(ax, ay) || 1;
        const wv = new Proj(this.x + this.w / 2 + ax / wn * 22, this.y + this.h / 2 - 2 + ay / wn * 22,
          ax / wn * 430, ay / wn * 430, true, Math.round(8 * DF().pdmg), CLAW_WAVE.r, PAL[G.roomDef.zone].glow, 0, 0.34);
        wv.clawWave = 1; G.projs.push(wv);
      }
      // EVERY grounded swing steps into the strike. Only the finisher used to
      // move her, so the first two hits felt like swiping at air from a standstill.
      if (this.on && !ay) this.vx += ax * (this.combo === 2 ? 230 : 96) * (blk ? blk.step : 1);
      // and in the air a level swing arrests the fall for a moment: it reads as
      // committing weight to the blow rather than flailing while dropping
      if (!this.on && !ay && this.vy > -60) this.vy = Math.min(this.vy, 40);
      // PAW PUNCH — in claw mode the finisher becomes a pouncing strike:
      // she launches at the target like a cat, claws first
      if (this.clawT > 0 && this.combo === 2) {
        if (heroP) {
          // THUNDERFALL — Zeus answers the strike: a bolt falls from the sky
          const tx2 = this.x + this.w / 2 + ax * 46, ty2 = this.y + this.h / 2 + ay * 20;
          G.bolt = { x: tx2, y: ty2, t: 0.4, t0: 0.4 };
          G.flash = Math.max(G.flash, 0.5);
          cam.shake = Math.max(cam.shake, 9);
          G.addRing(tx2, ty2);
          sfx('burstout');
          burst(tx2, ty2, 22, '#fff6c0', 320, 0.6, 120, 4, true);
          // the bolt itself wounds anything beneath it
          for (const e of G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'dorm' && G.boss.st !== 'intro' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : [])) {
            if (e.dead || e.disabled || e.rescued) continue;
            if (Math.abs((e.x + e.w / 2) - tx2) < 46 && Math.abs((e.y + e.h / 2) - ty2) < 120) {
              if (dealDmg(e, this.attackDmg('thunder'), armEl(), tx2, ty2, true, 'thunder') <= 0) continue;
              attackKnock(e, 'thunder', 0, 0);
              if (e.hp <= 0) e.die(Math.sign(ax) || 1, -0.5);
            }
          }
        } else {
          this.pounceT = 0.22;
          this.vx += ax * 320;
          if (!this.on) this.vy = Math.min(this.vy, -80);
          cam.shake = Math.max(cam.shake, 5);
          sfx('wave');
          burst(this.x + this.w / 2 + ax * 18, this.y + this.h / 2 + ay * 18, 14, '#b06aff', 260, 0.4, 60, 3, true);
        }
      }
      this.healT = 0; sfx('atk');
      if (typeof padRumble === 'function') padRumble(0.04, 0.10, 22);
      }
    }
    // HOLD TO GUARD (owner sheet, 2026-09-15: BLOCK/GUARD row). A defensive
    // brace, not a move: while held and grounded with nothing else claiming
    // her hands, hurt() below cuts incoming damage and drops the knockback.
    // Cancelled by attacking, dashing, charging or healing — the same
    // mutual exclusion every other held verb in this file already respects.
    // ...and a BROKEN brace cannot be raised until it recovers (see hurt():
    // three braced hits inside two seconds break it). The heat it is measured
    // by cools here, so a block she takes now is forgotten two seconds on.
    this.guardBreakT = Math.max(0, (this.guardBreakT || 0) - dt);
    this.guardHeat = Math.max(0, (this.guardHeat || 0) - dt);
    const wasGuard = this.guardT > 0;
    this.guardT = (inD('GUARD') && (typeof guardUnlocked !== 'function' || guardUnlocked()) && this.on && !this.swingVis && this.dashT <= 0
      && this.chargeT <= 0.05 && this.healT <= 0 && this.guardBreakT <= 0) ? 1 : 0;
    // the perfect-guard window and the counter it opens (js/parry.js)
    if (typeof parryGuardStep === 'function') parryGuardStep(this, dt, wasGuard);
    // hold attack to charge the volt-burst
    // ...ONLY ONCE THE PACK IS WIRED (burstUnlocked, game.js): before the first
    // volt cell is bought, a held ATTACK is an attack, and nothing builds.
    if (inD('ATK') && this.dashT <= 0 && this.swirlT <= 0 && !G.boomer
        && (typeof burstUnlocked !== 'function' || burstUnlocked())) {
      if(this.chargeT<=0)this._chargeArtCount=(this._chargeArtCount||0)+1;
      this.chargeT += dt;
      // CAN SHE ACTUALLY PAY FOR IT?
      //
      // The build-up used to look and sound identical whether or not she had
      // the volts: same rising ticks, same brightening aura, same white flash
      // at full charge — and then, on release, nothing but a soft refusal
      // buried under the swing. A promise kept every time except when it isn't
      // is not a cost, it is a bug, and it was reported as one.
      //
      // The charge still runs when she is short, because a move you cannot see
      // is a move you never learn. It runs DULL: no rising ladder, sparse cold
      // particles, and the price said out loud the first time she asks for it.
      this.chargeOk = this.volts >= BURST_VOLTS;
      // SHE HOLDS A NOTE WHILE IT BUILDS. Every other bark in the game is an
      // event — one syllable on one frame — but a charge is a STATE, and the
      // thing the player needs to hear is that it is still going. So the vocal
      // starts once, a beat in, and is not re-triggered: the rising tick ladder
      // is the clock, her voice is the effort under it.
      //
      // Only when she can PAY. The refusal path is deliberately dull (see
      // below) and a hero straining for a move she cannot afford is exactly the
      // promise-that-isn't this whole branch was rewritten to stop making.
      // ...AND IT STARTS WHERE THE CHARGE BECOMES VISIBLE, NOT BEFORE IT.
      //
      // 0.14 was earlier than the move's own tell: the tick ladder and the
      // particles both start at 0.25, so her voice was committing to a charge a
      // tenth of a second before anything on screen agreed, and an ordinary tap
      // held 150 ms — which is most of them — started a 1.60 second held vowel
      // for a burst that never happened. 0.30 sits after the visual tell and
      // far beyond any tap, so the order is: the ladder starts, then she leans
      // into it, then it fires at 0.6.
      if (this.chargeT > 0.30 && !this.chargeVoxed && this.chargeOk) {
        this.chargeVoxed = true;
        if (typeof hzdHold === 'function') hzdHold('charge');
      }
      if (this.chargeT > 0.25) {
        this.chargeTick -= dt;
        if (this.chargeTick <= 0) {
          this.chargeTick = 0.11;
          if (this.chargeOk) sfxChargeTick(Math.min(1, this.chargeT / 0.6));
        }
        // sparks thrown OFF the chassis: born on her outline, flung outward,
        // short-lived. The drawn storm (drawChargeStorm below) is the current
        // IN her; these are what did not make it into the frame.
        if (chance(this.chargeOk ? 0.55 : 0.16)) {
          const a = rnd(0, Math.PI * 2), sp = rnd(40, 110);
          addPart(this.x + this.w / 2 + Math.cos(a) * 13, this.y + this.h * 0.45 + Math.sin(a) * 22,
            Math.cos(a) * sp, Math.sin(a) * sp, 0.2,
            !this.chargeOk ? '#7d6b8a' : this.chargeT >= 0.6 ? '#ffffff' : PAL[G.roomDef.zone].glow, 2, 0, true);
        }
        if (this.chargeT >= 0.6 && this.chargeT - dt < 0.6) {
          sfx(this.chargeOk ? 'chargeReady' : 'no');
          // said once, at the exact moment the player is asking the question
          if (!this.chargeOk && !G.save.burstTold) {
            G.save.burstTold = 1;
            G.toast(t('tt_burst_need').replace('%n', BURST_VOLTS).replace('%v', Math.floor(this.volts)));
          }
        }
      }
    } else {
      // THE BURST COSTS SOMETHING NOW. Held attack put out 2.6x damage in a
      // 128 px circle with full knockback, at no cost and no cooldown — which
      // is strictly better than the combo the whole game is built around, so
      // finding it ended the melee game rather than deepening it. It is a
      // resource decision now, and it is in the controls screen where it can
      // be found on purpose instead of by accident.
      if (this.chargeT >= 0.6 && this.swirlT <= 0 && !G.boomer) {
        if (this.volts >= BURST_VOLTS) {
          this.volts -= BURST_VOLTS;
          // the held note ends in a shout — the one place her voice is allowed
          // to sit ON TOP of the impact rather than under it, because this is
          // the move the whole charge was for
          // the held note gives way to the shout rather than fighting it: two
          // of her voices overlapping is the mud, not the drama
          if (typeof hzdRelease === 'function') hzdRelease(0.05);
          if (typeof hzdSay === 'function') hzdSay('release', 0);
          this.releaseCharged();
        } else { sfx('no'); this.chargeT = 0; }
      }
      // AND AN ABANDONED CHARGE ENDS ITS NOTE. Letting go early is the common
      // case — it is every ordinary attack — so this is the line that stops her
      // straining through a fight she is winning in single hits.
      if (this.chargeVoxed && typeof hzdRelease === 'function') hzdRelease();
      this.chargeT = 0; this.chargeVoxed = false;
    }
    if (this.scratchWake) {
      this.scratchWake.t -= dt;
      if (this.scratchWake.t <= 0 || this.dead) this.scratchWake = null;
    }
    if (this.swingVis) { this.swingVis.t -= dt; this.swingVis.age = (this.swingVis.age || 0) + dt; if (this.swingVis.t <= 0) { this.swingVis = null; this._rake = null; } }
    // heal
    if (inD('HEAL') && this.on && this.dashT <= 0 && this.volts >= this.healCost() && this.cores < this.maxCores()
        && (typeof healUnlocked !== 'function' || healUnlocked())) {
      this.healT += dt; this.vx = 0;
      if (chance(0.5)) addPart(this.x + rnd(0, this.w), this.y + this.h, rnd(-20, 20), rnd(-120, -60), 0.5, '#aef7d8', 2.5, -50, true);
      this.healTick -= dt;
      if (this.healTick <= 0) { this.healTick = 0.16; sfxHealTick(this.healT / 0.85); }
      if (this.healT >= 0.85) {
        this.healT = 0; this.volts -= this.healCost(); this.cores++;
        this.reliefT = 0.9;                              // the face exhales (heroMood 'relief')
        G.coreFlash = { i: this.cores - 1, t: 0.5 };
        if (this.cores >= this.maxCores()) G.coresFullT = 0.8;
        if (typeof padRumble === 'function') padRumble(0.12, 0.25, 90);
        sfx('heal'); burst(this.x + this.w / 2, this.y + this.h / 2, 16, '#aef7d8', 180, 0.5, 100, 3, true);
      }
    } else this.healT = 0;
    this.armCD -= dt; this.songT -= dt; this.songCD -= dt; this.starCD -= dt;
    if (this.moodT > 0) this.moodT -= dt;
    if (this.reliefT > 0) this.reliefT -= dt;
    if (this.sputterT > 0) this.sputterT -= dt;     // the low-core stutter in her lights
    // THE SWIRL runs on its own clock so its four passes keep their spacing
    // whatever the frame rate is doing
    if (this.swirlT > 0) {
      this.swirlT -= dt; this.swirlTick += dt;
      while (this.swirlTick >= SWIRL_STEP && this.swirlT > -SWIRL_STEP) {
        this.swirlTick -= SWIRL_STEP;
        this.swirlPass();
      }
      if (this.swirlT <= 0) { this.swirlTick = 0; this.atkCD = Math.max(this.atkCD, 0.30); }
    }
    // Dual swords are equipment, never a timed buff that auto-joins.
    this.twinT = 0;
    // shuriken — hers from the start, aimed with UP or DOWN
    if (inP('STAR') && this.starCD <= 0) throwStar(this);
    // cycle the suit wheel (slot 0 is the plain bolt, so EMP is never lost)
    if (inP('ARM') && cycleArm(1)) {
      const a = activeArm();
      sfx('ui'); G.toast(a ? t('arm_' + a.id) : t('arm_none'));
    }
    // CAST fires whichever suit is worn; with none worn it is the old EMP bolt
    const arm = (typeof activeArm === 'function') ? activeArm() : null;
    const empCost = hasSkill('router') ? 18 : 26;
    if (inP('CAST') && arm && this.armCD <= 0 && this.volts >= arm.cost) {
      this.volts -= arm.cost; this.armCD = arm.cd;
      fireArm(this, arm);
    } else if (inP('CAST') && !arm && hasMod('emp') && this.castCD <= 0 && this.volts >= empCost) {
      this.volts -= empCost; this.castCD = 0.5; sfx('castarc');
      const emp = new Proj(this.x + this.w / 2 + this.face * 16, this.y + this.h / 2 - 4, this.face * 540, 0, true, Math.round(22 * DF().pdmg), 11, '#7df3ff');
      emp.vfx = 'sk_emp';                // it flies as its generated bolt (skillfx 'emp'; Proj.draw)
      G.projs.push(emp);
    }
    // the Song — quiets the orders without touching the body
    if (inP('SONG') && this.songCD <= 0 && this.volts >= SONG_COST) {
      if ((G.songLockT || 0) > 0) {
        // MOTHER'S SONG is jamming the channel — the keytar chokes
        this.songCD = 0.5; sfx('no');
      } else {
        this.songCD = 1.1;
        const n = playSong();
        if (n) G.toast(t('song_hit').replace('%s', n));
        if ((G.darkT || 0) > 0) G.revealT = 3;   // the Song lights her up
      }
    }
    // resolve movement
    const wasFalling = this.vy;
    const xBeforeMove = this.x;
    const col = moveEnt(this, dt);
    this.lastCol = col;   // what the resolver met this step (js/soar.js reads the ceiling)
    // ...and against the machines in the room: she cannot walk through one (js/solid.js)
    if (typeof solidResolve === 'function') solidResolve(this, xBeforeMove, dt);
    if (col.d) {
      if (!this.on && wasFalling > 420) {
        this.landT = wasFalling > 700 ? 0.22 : 0.12; this.land0 = this.landT; sfx('land');
        if (typeof padRumble === 'function')
          padRumble(wasFalling > 700 ? 0.5 : 0.2, wasFalling > 700 ? 0.35 : 0.3, wasFalling > 700 ? 140 : 80);
        // the ground she lands on, thrown up and heard (js/juice.js): grass, grit, slag, snow, silk, sand
        // (the burst keeps its dice — a seeded fight sees the same rolls — and takes the ground's colour)
        burst(this.x + this.w / 2, this.y + this.h, wasFalling > 700 ? 14 : 6, typeof juiceDustCol === 'function' ? juiceDustCol() : '#9fb8c8', wasFalling > 700 ? 150 : 90, 0.35, 500, 2);
        if (typeof juiceDust === 'function') juiceDust('land', this.x + this.w / 2, this.y + this.h, this.face, wasFalling > 700 ? 1 : 0.45);
        if (typeof juiceFeet === 'function') juiceFeet('land');
      }
      this.on = true; this.coyote = 0.1;
      this.airJumps = hasMod('djump') ? (hasSkill('triple') ? 2 : 1) : 0;
    } else { this.on = false; this.coyote -= dt; }
    const contact = Math.floor((this.stridePh || 0) / 2);
    if (this.on && Math.abs(this.vx) > 70 && this.dashT <= 0 && !this.swingVis) {
      if (this.stepContact != null && this.stepContact !== contact) {
        sfx((G.roomDef.ice || (G.iceT || 0) > 0) ? 'stepice' : 'step');
        if (typeof juiceDust === 'function') juiceDust('step', this.x + this.w / 2 - Math.sign(this.vx) * 6, this.y + this.h, Math.sign(this.vx) || this.face, 0.3);
      }
      this.stepContact = contact;
    } else this.stepContact = null;
    // hazard tiles. The GROUNDING CREST is the one piece of kit that lets her
    // stand on a live rail — and standing on one is the only way to reach what
    // is under the brittle stretch of it.
    if (onSpike(this) && hasCrest('ground')) {
      if (chance(0.5)) addPart(this.x + rnd(0, this.w), this.y + this.h - 2,
        rnd(-40, 40), rnd(-70, -20), 0.3, chance(0.5) ? '#9fe8ff' : '#ffffff', 2, 90, true);
      this.groundedOn = true;
    } else if (onSpike(this)) {
      if (!(typeof G !== 'undefined' && G.rescue)) this.hurt(1, this.x - this.vx, 'hazard.teeth');
      if (!this.dead) hazardRescue(this);
    } else if (this.on && this.vy === 0 && !(typeof kgUnderWater === 'function' && kgUnderWater(this.x + this.w / 2, this.y + this.h - 1))) {
      // (never the bed of the water: the Outfall is one tile deep over solid floor, so she stood
      // there on it, the bed counted as footing, and the water "gave her back" to where she
      // already was — tests/mire-ferry.cjs, tests/piranha.cjs G)
      // remember a safe spot (solid, non-hazard footing) — and one she is not set
      // straight back down at the lip of the pit from (playtest, 2026-12-03, B2 and E2:
      // "holding right drops her into a saw pit, fade to black, reset to the same spot,
      // again and again, a core each time"): no teeth within HAZARD_CLEAR tiles of her
      // feet. (The feet are read a row deeper too: on the rolling ground she stands up to a
      // tile over the tile that holds the mound up, and a +4 probe found air there —
      // B2's whole floor never counted, so the reset went back to the ledge: the row
      // under her feet or the one below it.)
      const bx = Math.floor((this.x + this.w / 2) / TILE), fy = Math.floor((this.y + this.h + 2) / TILE);
      const by = (solidAt(bx, fy) || tileAt(bx, fy) === '=') ? fy : fy + 1;
      if ((solidAt(bx, by) || tileAt(bx, by) === '=') && !hazardNear(bx, by, HAZARD_CLEAR))
        this.lastSafe = { x: this.x, y: this.y, room: G.roomId };
      // ...and the old, looser footing (no teeth in the tile beside her feet), kept as the fallback
      // for a room whose only ground is close to its teeth: never a reset to another room's spot
      const by4 = Math.floor((this.y + this.h + 4) / TILE);
      if (solidAt(bx, by4) && tileAt(bx, by4 - 1) !== '^' && tileAt(bx - 1, by4) !== '^' && tileAt(bx + 1, by4) !== '^')
        this.lastSafeNear = { x: this.x, y: this.y, room: G.roomId };
    }
    // swing hits
    if (this.swing && this.swing.t > 0) {
      // …and the other order too: ATK first, DOWN a frame later. Within the first
      // 60ms the swing is still re-aimable.
      if (this.swing.t > (this.swing.t0 || 0.15) - 0.09 && this.swing.ay <= 0 && !this.on && inD('DOWN')) {
        const sb = swingCrest(this.swing), dg = sb && sb.down === 'diag';
        this.swing.ax = dg ? (this.swing.ax || this.face) : 0; this.swing.ay = 1;
        this.swing.ang = Math.atan2(1, this.swing.ax);
        // the swing is re-aimable for 60ms and the DRAWING has to follow it,
        // or a strike re-aimed into a plunge goes on playing the one it was
        if (this.swingVis) {
          this.swingVis.ay = 1; this.swingVis.ang = this.swing.ang;
          // ...and the seal's edge follows it onto the plunge's own box
          if (sb) { const hb1 = this.hitbox(); this.swingVis.reach = hb1.R + hb1.half; this.swingVis.half = hb1.half; }
        }
      }
      this.swing.t -= dt;
      // THE PLUNGE HOLDS UNTIL IT LANDS (owner, 2026-11-15: "the hit is actually
      // super fast that sometimes it does not allow me to hit the floor. It
      // finishes before actually reaching the floor"). Measured on the meadow's
      // hatch: a strike is live for 0.15 s and reaches 60 px under her feet, and
      // a jump is 184 px high — so a down-strike thrown anywhere in the first
      // two thirds of a jump was over while she was still in the air, and the
      // floor never felt it. A strike aimed DOWN now stays live for as long as
      // she is in the air: it ends when she lands, when it bounces her off
      // something (the pogo, unchanged), or after PLUNGE_HOLD at the outside.
      if (this.swing.ay > 0.5 && !this.on && !this.swing.pogoed && this.swing.t < PLUNGE_TAIL) {
        this.swing.heldT = (this.swing.heldT || 0) + dt;
        if (this.swing.heldT < PLUNGE_HOLD) {
          this.swing.t = PLUNGE_TAIL;
          // ...and so does its picture: she is still diving
          if (this.swingVis && this.swingVis.ay > 0 && !this.swingVis.punch) this.swingVis.t = Math.max(this.swingVis.t, 0.1);
        }
      }
      // IT LANDS: the claws go into the floor (plungeLand) — once per strike,
      // and not when it has already bounced her off something
      if (this.swing.ay > 0.5 && this.on && !this.swing.punched && !this.swing.pogoed && this.swing.wasAir) {
        this.swing.punched = 1; plungeLand(this);
      }
      if (!this.on && this.swing.ay > 0.5) this.swing.wasAir = 1;
      // embers shed into the air she is falling through: they hang where they
      // were let go, so against her they go UP
      if (!this.on && this.swing.ay > 0.5 && this.vy > 90 && !G.artProbe && !(typeof isHero === 'function' && isHero()) && chance(dt * 46))
        addPart(this.x + this.w / 2 + rnd(-9, 9), this.y + this.h - rnd(0, 16), rnd(-26, 26), rnd(-70, 10), rnd(0.22, 0.5), PLUNGE_EMBER[(Math.random() * 3) | 0], rnd(1.2, 2.4), -90, true);
      const hb = this.hitbox();
      let pogo = false, ring = false;
      // A freed guardian is never a target. Swinging at the beast you saved is
      // not an attack, it is a poke — so it is intercepted here, before any of
      // the damage machinery, and answered instead.
      if (typeof isPet === 'function' && isPet(G.boss) && !this.swing.set.has(G.boss)
          && aabb(hb, hurtBoxOf(G.boss))) {
        this.swing.set.add(G.boss);
        petPoke(G.boss, hb.x + hb.w / 2, hb.y + hb.h / 2);
      }
      const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
      const n0 = Math.hypot(this.swing.ax, this.swing.ay) || 1;
      const kx = this.swing.ax / n0 || this.face, ky = this.swing.ay / n0;
      for (const e of targets) {
        if (e.dead || e.disabled || e.rescued || this.swing.set.has(e)) continue;
        if (swingTouches(this, hurtBoxOf(e), hb)) {      // the authored shape inside the box (js/hitshape.js)
          this.swing.set.add(e);
          // the opener and the second beat are the slash row; the third is
          // the finisher's. Feral claws rake deeper, the crystal has an edge,
          // a pure edge bites the corrupted, the lens can crit: all of it is
          // the row's named factors, applied in attackDmg (ATTACKS / ATK_MOD).
          const aid = this.swing.combo === 2 ? 'finisher' : 'slash';
          let dm = this.attackDmg(aid, { clawT: this.clawT, wield: this.swing.wield, pure: this.swing.pure,
                                         target: e, x: hb.x + hb.w / 2, y: hb.y + hb.h / 2 });
          // BOUNCING ON A GUARDIAN IS NOT A PLAN (owner, 2026-11-15: "hitting
          // the rhino downward with a hit constantly is an easy hack to beat it,
          // which should not happen"). Measured on the Alpha: twenty-odd
          // down-strikes off its back, never touched, dead. The first one is
          // the move and lands whole. Each one after it without her feet
          // finding the floor is worth less (POGO_FADE) — and the guardian is
          // told it was struck from above (plungedT), which is what its own
          // answer to the air reads.
          //
          // AND IT IS NOT A PLAN FROM THE FLOOR EITHER (owner, 2026-11-17: "do not
          // allow player to keep hitting rhino with an endless down hit, rhino
          // should not allow it"). The count used to clear the moment her feet
          // found the floor, so hop - one down-strike - land beside him - hop
          // was a whole blow every time, and he spent the fight answering the
          // air while she was already on the ground: 67 hits, never touched
          // (measured). The count is a MEMORY now (POGO_MEMORY): it clears only
          // when she has left his back alone that long. And the fade ends at
          // nothing — the third one inside it rings off the plate.
          const bounce = this.swing.ay > 0.5 && (e instanceof Boss || e.kind === 'sage');   // (the agent too: the gauntlet's pogo bot broke it untouched)
          const fade = bounce ? POGO_FADE[Math.min(this.pogoN || 0, POGO_FADE.length - 1)] : 1;
          if (bounce) { this.pogoN = (this.pogoN || 0) + 1; this.pogoMemT = POGO_MEMORY; e.plungedT = 0.7; }
          if (bounce && fade <= 0) {
            // plate: sparks, the ring of a blade that did not bite — and no
            // rebound. She is left hanging just over him, her blade spent,
            // inside whatever he has for the air above his back (see `ring`)
            sfx('block'); cam.shake = Math.max(cam.shake, 3);
            burst(hb.x + hb.w / 2, hb.y + hb.h / 2, 12, '#bfe9ff', 260, 0.28, 300, 2.4, true);
            ring = true;
            continue;
          }
          if (bounce) dm = Math.max(1, Math.round(dm * fade));
          dm = dealDmg(e, dm, armEl(), hb.x + hb.w / 2, hb.y + hb.h / 2, true, aid);
          if (dm <= 0) continue;
          if (attackKnock(e, aid, kx, ky)) {
            // RISECUT: the up-slash becomes a LAUNCHER (Lost Crown's juggle
            // grammar). The enemy goes up far enough to meet an air chain,
            // and a grounded cut that connects lifts her into the juggle too.
            if (this.swing.ay < 0 && this.swing.wield >= 1 && hasSkill('risecut')) {
              e.vy = -ATTACKS.risecut.kbUp; e.kbT = ATTACKS.risecut.kbT;
              if (this.on) this.vy = -ATTACKS.risecut.lift, this.on = false;
              // the launcher's own light (skillfx 'risecut'): the crescent sweeping up through what it lifts
              if (typeof bossVfx === 'function') bossVfx('sk_risecut', e.x + e.w / 2, e.y + e.h / 2, { h: 170, flip: this.face < 0 });
            }
          }
          // A BLOW PAYS FOR A HEAL ONLY WHEN IT WAS EARNED (the gauntlet, 2026-11-24: "trade a hit, heal
          // inside its invulnerability, trade again" beat every guardian, the rhino included — a turned
          // blow paid 11 volts like a clean one, and a heal of 33 fit inside the 1.3 s she is untouchable
          // after being hit). A blow thrown while she is still invulnerable from a hit pays nothing, and
          // neither does a blow a guardian's plate turned: only a blow into an opening buys a heal.
          if (!((this.iT || 0) > 0.25 && (e instanceof Boss || e.kind === 'sage'))
              && !((e instanceof Boss || e.kind === 'sage') && (e.turnedT || 0) > 0.2))
            this.gainVolts(11);
          // IMPACT, WEIGHTED. One flat freeze for every hit makes a finisher land
          // like a jab. Hit-stop, shake and rumble now all scale with what the
          // blow actually was, so the third hit of a combo reads as the third hit.
          const heavy = this.swing.combo === 2, big = e instanceof Boss;
          sfx(foeHitSound(e, big));
          cam.shake = Math.max(cam.shake, heavy ? 5 : big ? 3.4 : 2.5);
          attackFreeze(aid, big);
          // RECOIL. Contact has to push back on HER too, or the enemy is made of
          // paper — a few pixels against the swing is all it takes to sell mass.
          this.vx -= kx * ATTACKS[aid].recoil * crestSwingMul('recoil');
          if (typeof padRumble === 'function') padRumble(heavy ? 0.42 : 0.2, heavy ? 0.6 : 0.42, heavy ? 110 : 60);
          this.hitConfirmT = 0.14;
          burst(hb.x + hb.w / 2, hb.y + hb.h / 2, 14, '#fff2a8', 280, 0.35, 300, 3, true);
          burst(hb.x + hb.w / 2, hb.y + hb.h / 2, 6, '#ffffff', 160, 0.2, 100, 2, true);
          if (this.swing.combo === 2) G.impact = { t: 0.12, t0: 0.12, x: hb.x + hb.w / 2, y: hb.y + hb.h / 2 };
          if (this.swing.ay > 0) pogo = true;
          if (e.hp <= 0) e.die(kx, ky);
        }
      }
      // THE BURIED MOUTH takes the blade. Any blade, any claw, once per swing:
      // the first tunnel must not be gated behind a skill a run may not own.
      if (!this.swing.rubHit && typeof rubbleHit === 'function' && rubbleHit(hb, false))
        this.swing.rubHit = true;
      // the pillar shrugs off ordinary claws — and SAYS so, because a wall
      // that eats hits silently reads as a bug rather than a lock. Sparks fly
      // on every hit; the hint line is throttled so it teaches, not nags.
      for (const s2 of G.statics) {
        if (s2.type !== 'pillar' || this.swing.pilHit || !aabb(hb, s2)) continue;
        this.swing.pilHit = true;                       // one clink per swing
        burst(hb.x + hb.w / 2, hb.y + hb.h / 2, 6, '#bfe9ff', 180, 0.22, 220, 2, true);
        sfx('no');
        if ((G._pillarToldT || 0) <= 0) { G._pillarToldT = 3; G.toast(t(typeof ghHoldsStone === 'function' && ghHoldsStone() ? 'grv_stone_held' : 'pl_hint')); }
      }
      // Wick's wax cell opens to a blow (js/hum-road.js)
      if (typeof hrStrike === 'function') hrStrike(hb, this.swing);
      // A STRUCK POD IS A USED POD (owner, 2026-11-27: "Why isn't hitting the pods give me any
      // energy that helps me to recharge?"). The blade went through it and nothing happened, so the
      // pod read as scenery. A swing that meets a pod and nothing else does what INTERACT does there
      // (doInteract: rest, recharge, save, and its "rested"), once per swing — but not while a hostile
      // body is close enough to make a rest a trap, and not past a lesson that holds INTERACT.
      if (!this.swing.podHit && !this.swing.set.size && !G.recharge && G.state === 'PLAY'
          && typeof doInteract === 'function' && (typeof tutAllows !== 'function' || tutAllows('INT'))) {
        for (const s2 of G.statics) {
          if (s2.type !== 'bench' || !aabb(hb, s2)) continue;
          this.swing.podHit = true;
          const pc = s2.x + s2.w / 2, py = s2.y + s2.h / 2;
          const hunted = G.enemies.some(e => !e.dead && !e.disabled && !e.rescued && !(typeof isPet === 'function' && isPet(e))
            && Math.abs(e.x + e.w / 2 - pc) < POD_STRIKE_CLEAR && Math.abs(e.y + e.h / 2 - py) < 200)
            || (typeof bossActive === 'function' && bossActive());
          if (hunted) { burst(pc, s2.y + 10, 6, '#8ff6ff', 160, 0.25, 200, 2, true); sfx('no'); break; }
          doInteract(s2);
          break;
        }
      }
      // WHIFF. A miss used to be silent, which made a missed swing feel like a
      // dropped input rather than a mistake. The blade now cuts air on the frame
      // the window closes, and only if nothing was struck.
      if (this.swing.t <= 0 && !this.swing.set.size && !this.swing.whiffed) {
        this.swing.whiffed = true;
        sfx('whiff');
      }
      // hostile projectiles can be swatted
      for (const p of G.projs) if (!p.friendly && !p.dead && (p.touches ? p.touches(hb) : aabb(hb, p.box()))) { p.dead = true; burst(p.x, p.y, 6, p.color, 150, 0.25, 300, 2, true); }
      // breakable + spike tiles in swing range
      const x0 = Math.floor(hb.x / TILE), x1 = Math.floor((hb.x + hb.w) / TILE);
      const y0 = Math.floor(hb.y / TILE), y1 = Math.floor((hb.y + hb.h) / TILE);
      for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
        const raw = tileAt(tx, ty);
        // only a grounded cat can cut a live rail; anyone else is just being hit
        if (raw === 'v') {
          if (hasCrest('ground') && this.swing.ay > 0) {
            G.breakTile(tx, ty); pogo = true;
            sfx('glass'); cam.shake = Math.max(cam.shake, 7);
            for (let i = 0; i < 14; i++)
              addPart(tx * TILE + 16, ty * TILE + 16, rnd(-220, 220), rnd(-260, 60),
                rnd(0.4, 0.8), chance(0.5) ? '#9fe8ff' : '#fff2a8', rnd(2, 3.4), 500, true);
          }
          continue;
        }
        const c = (raw === '#' && brLoose(tx, ty)) ? 'B' : raw;
        if (c === 'B') {
          // floor blocks (at/below the feet) only break with a DOWN-attack
          // (jump, hold down, hit), and a down-attack still cuts anything
          // brittle in ONE — every pogo route in the game is a single strike.
          //
          // A SIDE OR CEILING SECRET TAKES TWO BLOWS, and that is the tell
          // (docs/plan §5 fix 3). One blow used to open it, so the only thing
          // that ever said "hollow" was the rock vanishing. Now the first blow
          // KNOCKS: a hollow note, a puff of grit out of the seam, the crack
          // opening wider — and the second one breaks it. A floor struck from
          // the side knocks too and stays put, which is the room telling her
          // this is hollow and the hit came from the wrong direction.
          // One swing is several frames long; a tile counts once per swing.
          const floorBlock = ty * TILE >= this.y + this.h - 6;
          const struck = this.swing.struck || (this.swing.struck = new Set());
          const key = tx + ty * 4096;
          if (struck.has(key)) continue;
          struck.add(key);
          if (this.swing.ay > 0) { G.breakTile(tx, ty); pogo = true; plungeThrough(tx, ty); }
          else if (!floorBlock) { if (G.knockTile(tx, ty, true) >= 2) G.breakTile(tx, ty); }
          else G.knockTile(tx, ty, false);
        } else if (c === '^' && this.swing.ay > 0) pogo = true;
      }
      // A BLOW THAT RANG OFF PLATE is not a bounce: no height, no second
      // jump back, no dash handed back, and the blade is a moment recovering.
      // (A real rebound put her 210 px up, over the top of the Alpha's
      // skybite, on a rhythm that never broke — measured, 58 in a row.)
      if (ring && !pogo) {
        this.swing.pogoed = 1; this.swing.t = 0;
        this.vy = -210; this.atkCD = Math.max(this.atkCD, 0.5); this.pogoT = 0.1;
        if (this.dashT > 0 && this.dashVY > 0) { this.dashT = 0; this.dashVY = 0; }
      }
      if (pogo && this.swing.ay > 0) {
        this.swing.pogoed = 1;                 // it has landed its blow: the hold is over
        // PLUNGE: with the skill, the down-slash's rebound frame also slams a
        // ring into the floor — everything grounded nearby takes a smaller,
        // second bite. Priced as a tier-2 node because it turns the pogo from
        // an escape move into an opener.
        if (this.swing.wield >= 1 && hasSkill('plunge')) {
          const px0 = this.x + this.w / 2, py0 = this.y + this.h;
          // the strike and its shock along the floor (skillfx 'plunge'), laid on the ground's curve; the old
          // ring only while the strip is still on its way (the ledger: no ring)
          if (typeof bossVfxReady === 'function' && bossVfxReady('sk_plunge')) bossVfx('sk_plunge', px0, py0, { h: 120 });
          else G.addRing(px0, py0);
          cam.shake = Math.max(cam.shake, 6);
          burst(px0, py0, 18, '#e8f4ff', 300, 0.5, 200, 3, true);
          for (const e2 of G.enemies) {
            if (e2.dead || this.swing.set.has(e2)) continue;
            if (Math.abs(e2.x + e2.w / 2 - px0) < 78 && Math.abs(e2.y + e2.h - py0) < 40) {
              this.swing.set.add(e2);
              if (dealDmg(e2, this.attackDmg('plunge'), armEl(), e2.x + e2.w / 2, e2.y + e2.h / 2, true, 'plunge') <= 0) continue;
              attackKnock(e2, 'plunge', Math.sign(e2.x - px0), 0);
              attackFreeze('plunge');
              if (e2.hp <= 0) e2.die(Math.sign(e2.x - px0) || 1, -0.4);
            }
          }
        }
        // A short, crisp rebound rather than a free jump — hold JUMP to get the
        // taller one. Either way you leave the enemy instead of falling into it.
        this.vy = inD('JUMP') ? -880 : -660;
        // THE DIAGONAL POGO (the plate's slam): the rebound carries her on,
        // forward over what she struck, instead of straight back up off it
        if (this.swing.ax) this.vx = this.swing.ax * DIAG_POGO_VX;
        if (this.dashT > 0 && this.dashVY > 0) { this.dashT = 0; this.dashVY = 0; }
        this.iT = Math.max(this.iT, 0.18);   // no contact damage from what you just hit
        this.pogoT = 0.18;
        this.airJumps = hasMod('djump') ? (hasSkill('triple') ? 2 : 1) : 0;
        this.dashCD = Math.min(this.dashCD, 0); this.swing.t = 0; sfx('pogo');
        if (typeof padRumble === 'function') padRumble(0.3, 0.55, 90);
        cam.shake = Math.max(cam.shake, 4);
        attackFreeze('slash');            // the rebound is the down-slash's own contact
        burst(this.x + this.w / 2, this.y + this.h + 4, 10, '#cfe8ff', 220, 0.3, 260, 3, true);
      }
    }
    for (let i = this.trail.length - 1; i >= 0; i--) { this.trail[i].t -= dt; if (this.trail[i].t <= 0) this.trail.splice(i, 1); }
    if (this.dashFx) { this.dashFx.t += dt; if (this.dashFx.t >= this.dashFx.T) this.dashFx = null; }
    this.updateBoomer(dt);
  }
  // ---- THE THROWN BLADE ---------------------------------------------------
  // Out flat and fast, a beat of hang, then home to her paw — and it cuts on
  // every pass: the same enemy can be hit going and coming, which is the
  // whole reason a boomerang is not just a slower projectile. While it flies
  // she is unarmed (the atk router and the audio's wielded() both check
  // G.boomer), so a throw is a real decision, not free damage.
  updateBoomer(dt) {
    const b = G.boomer;
    if (!b) return;
    // (a blade put in flight by other code — a harness, an old save's state — starts its flight where it is)
    if (b.sx == null) { b.sx = b.x; b.sy = b.y; b.dir = Math.sign(b.vx || 0) || 1; b.t = 0; b.home = b.out === false; }
    b.t += dt; b.spin += dt * 24;
    (b.trail || (b.trail = [])).push({ x: b.x, y: b.y, spin: b.spin });
    if (b.trail.length > 7) b.trail.shift();
    const u = b.t / BOOMER.T;
    if (!b.home && u < BOOMER.loop) {
      // the flight: x out to its reach and back; it leaves her paw at hand height, climbs over the far stretch as
      // it turns, and comes back down the same way — low where the walkers are, high where it turns
      const px = b.x, py = b.y, a = 2 * Math.PI * u, sn = Math.sin(Math.PI * u);
      const nx = b.sx + b.dir * BOOMER.R * (1 - Math.cos(a)) / 2;
      const ny = b.sy - BOOMER.H * sn * sn;
      b.vx = (nx - px) / Math.max(dt, 1e-3); b.vy = (ny - py) / Math.max(dt, 1e-3);
      if (b.out && u >= 0.5) { b.out = false; b.set.clear(); }      // it turns: it cuts again on the way home
      b.x = nx; b.y = ny;
    } else {
      if (!b.home) { b.home = true; b.out = false; }
      // homing return — to where she IS, not where she stood when she threw
      const tx = this.x + this.w / 2, ty = this.y + this.h / 2 - 4;
      const dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy) || 1;
      const sp = Math.min(980, 560 + b.t * 500);
      b.vx = dx / d * sp; b.vy = dy / d * sp;
      if (d < Math.max(26, sp * dt)) {                          // the catch
        G.boomer = null;
        this.catchPoseT = 0.18;
        this.atkCD = Math.min(this.atkCD, 0.08);
        sfx('chargeReady');
        burst(tx, ty, 8, '#ffffff', 160, 0.25, 60, 2, true);
        if (typeof padRumble === 'function') padRumble(0.2, 0.3, 60);
        return;
      }
    }
    if (b.home) { b.x += b.vx * dt; b.y += (b.vy || 0) * dt; }
    // it cuts both ways, once per pass
    // (the spinning blades' own reach: the hit is the drawn shape, drawBoomer's 84 px, the tips' sweep inside it)
    const bb = { x: b.x - 30, y: b.y - 30, w: 60, h: 60 };
    const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
    for (const e of targets) {
      if (e.dead || e.disabled || e.rescued || b.set.has(e)) continue;
      if (typeof isPet === 'function' && isPet(e)) continue;
      if (aabb(bb, hurtBoxOf(e))) {
        b.set.add(e);
        // out, it is the spear; on its way home it cuts and PINS (ATTACKS)
        const aid = b.out ? 'throw' : 'throwBack';
        const dm = dealDmg(e, this.attackDmg(aid), armEl(), b.x, b.y, true, aid);
        if (dm <= 0) continue;
        sfx(e instanceof Boss ? 'bosshit' : 'hit');
        attackFreeze(aid);
        burst(b.x, b.y, 10, '#ffffff', 240, 0.3, 120, 2.6, true);
        attackKnock(e, aid, Math.sign(b.vx), 0);
        if (e.hp <= 0) e.die(Math.sign(b.vx) || 1, -0.3);
      }
    }
    // a wall, a roof or the floor turns it home early rather than eating it
    if (!b.home && solidAt(Math.floor((b.x + Math.sign(b.vx) * 16) / TILE), Math.floor((b.y + Math.sign(b.vy || 0) * 10) / TILE))) { b.home = true; b.out = false; b.set.clear(); }
  }
  // ---- THE SWIRL: the twin-blade supercharge --------------------------------
  //
  // With both halves in her paws the charged blow is not a punch, it is a DANCE.
  // She comes up onto one toe and turns, and the two crystals draw a flower in
  // the air around her — the same five-petal ring the art plate carries.
  //
  // WHY IT IS A DIFFERENT MOVE AND NOT A BIGGER ONE. The single-crystal burst is
  // a shove: one hit, everything within 128 px, over in a moment. The swirl is
  // FOUR passes over 640 ms in a tighter ring, so it does more to a thing that
  // stays and much less to a thing that leaves. That makes it a positioning
  // move — you open with it when something is committed, not when something is
  // approaching — and it is the greedy axis from the combat skill: the window
  // fits three passes comfortably and tempts you to stand there for the fourth.
  //
  // Ownership persists after the spin. Joining requires the later connector
  // and an explicit equipped-mode choice; time never changes equipment.
  swirl() {
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    this.chargeT = 0;
    this.swirlT = SWIRL_T; this.swirlTick = 0; this.swirlHits = 0; this.swirlFroze = false; this.swirlImpactDone = false;
    this.twinT = 0;
    this.swing = null; this.atkBuf = 0;
    this.atkCD = Math.max(this.atkCD, SWIRL_T + 0.3);
    // she rises and turns: light, buoyant, off the floor for the whole move
    this.vy = Math.min(this.vy, -110);
    // its OWN cue, on the pass clock — not the burst's thud. See crystalSwirl()
    sfx('crystalSwirl');
    // NO cam.shake here. The combat skill's camera rule is that the screen must
    // never shake through a frame the player has to read, and the whole point of
    // this move is that you watch it. The flash and the ring carry the weight.
    G.flash = Math.max(G.flash, 0.4);
    G.addRing(cx, cy, 30);
    this.swingVis = { t: SWIRL_T, t0: SWIRL_T, ang: 0, combo: 3, charged: true, swirl: true, wield: 1, twin: true, weaponMode: 'dual' };
    burst(cx, cy, 22, '#ffffff', 260, 0.7, 90, 3, true);
  }
  // one damage pass of the swirl, called on its own clock from update()
  swirlPass() {
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    const R = SWIRL_R, dm = this.attackDmg('swirl');
    const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
    let hit = 0;
    for (const e of targets) {
      if (e.dead || e.disabled || e.rescued || (typeof isPet === 'function' && isPet(e))) continue;
      const ex = e.x + e.w / 2 - cx, ey = e.y + e.h / 2 - cy;
      const d = Math.hypot(ex, ey);
      if (d > R + Math.max(e.w, e.h) / 2) continue;
      // Specials obey the same purification, ally and guardian defenses as
      // ordinary strikes. A blocked/purifying hit earns no launch or volts.
      if (dealDmg(e, dm, armEl(), e.x + e.w / 2, e.y + e.h / 2, true, 'swirl') <= 0) continue;
      hit++;
      e.hurtT = 0.18;
      const n = d || 1;
      // it LIFTS and PINS rather than throws: a thing juggled inside the ring
      // stays in it for the next pass, which is what makes standing your
      // ground pay (ATTACKS.swirl: kb 0, a 60 px/s lift)
      attackKnock(e, 'swirl', ex / n, ey / n);
      this.gainVolts(4);
      if (e.hp <= 0) e.die(ex / n, ey / n);
    }
    // ONLY THE FIRST CONTACT FREEZES (A3). A 35 ms stop on every pass was four
    // stutters in a move that exists to be watched; the first one still lands
    // the weight, the rest keep the dance moving (ATTACKS.swirl.tickFreeze).
    if (hit) { attackFreeze('swirl', false, this.swirlFroze); this.swirlFroze = true; sfx('hit');
      if (typeof padRumble === 'function') padRumble(0.22, 0.38, 65);
    }
    this.swirlHits += hit;
    burst(cx, cy, 8, '#eafffb', 210, 0.35, 60, 2, true);
  }
  throwJoined() {
    if (G.boomer || weaponMode(G.save) !== 'joined') return false;
    const dir = this.face || 1;
    this.chargeT = 0; this.comboT = 0; this.combo = 0;
    this.swing = null; this.swingVis = null; this.atkBuf = 0;
    this.atkCD = 0.5;
    // A REAL BOOMERANG'S FLIGHT (owner, 2026-12-07: "Boomerang should throw the two swords further away. It
    // should move in a boomerang motion"): seen from the side it climbs as it flies out, turns at the far end
    // and comes home on a lower curve, a tilted loop — then into her paw wherever she is (BOOMER below)
    const sx = this.x + this.w / 2, sy = this.y + this.h / 2 - 4;
    G.boomer = { x: sx, y: sy, sx, sy, dir, vx: dir * 700, vy: 0, t: 0, out: true, spin: 0, set: new Set(), trail: [] };
    this.vx -= dir * 90;
    this.throwPoseT = 0.18; this.catchPoseT = 0;
    this.healT = 0;
    sfx('crystalJoin');
    if (typeof padRumble === 'function') padRumble(0.3, 0.4, 90);
    return true;
  }
  // THE CRESCENT — the single blade's OWN charged cut (owner, 2026-11-15: "the
  // supercharge attack did not change. The attack itself did not change in
  // motion and characteristics and VFX. You need to give it a unique
  // perspective"). He was right, and by one line: the twin blades had their
  // swirl and the joined blade its throw, and the single blade fell through to
  // the claws' radial burst wearing a different body strip — same rings, same
  // 165 px round her, same roar-wave.
  //
  // A blade is not a burst. Charged, it is ONE cut thrown forward: she steps
  // into it and a standing crescent of the crystal's light leaves the edge and
  // RUNS — CRESCENT.reach along the floor, taller than she is, through
  // everything in the line (each thing once), stopped only by a wall. Where
  // the claws answer a crowd round her, the blade answers a corridor: more
  // than twice the burst's distance, and nothing at all behind her back.
  crescent() {
    this.chargeT = 0;
    const f = this.face || 1, cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    this.burstImpactDone = false;
    sfx('chargedHit'); sfx('wave');
    cam.shake = Math.max(cam.shake, 3);
    G.flash = Math.max(G.flash, 0.3);
    this.swingVis = { t: 0.36, t0: 0.36, ang: 0, combo: 3, charged: true, weaponMode: 'single', wield: 1 };
    this.startScratchWake(this.swingVis);
    this.vx += f * CRESCENT.step;                         // the step into it
    burst(cx + f * 30, cy, 24, '#ffffff', 420, 0.45, 40, 4, true);
    burst(cx + f * 30, cy, 16, CRESCENT.col, 300, 0.6, 20, 4, true);
    (G.crescents || (G.crescents = [])).push({ x: cx + f * 30, y: cy - 4, dir: f, left: CRESCENT.reach * (hasSkill('wave') ? 1.3 : 1), t: 0,
      hit: new Set(), dm: this.attackDmg('burst'), h: CRESCENT.h, el: armEl(), by: this });
    if (typeof padRumble === 'function') padRumble(0.5, 0.7, 160);
    return true;
  }
  releaseCharged() {
    if (G.boomer || this.swirlT > 0) { this.chargeT = 0; return false; }
    // the tutorial's burst lesson (TUT_STEPS 'burst') completes on a real
    // release, whichever weapon shaped it
    // ...at the jammed winch, while the opening teaches it (opBurstMisses)
    if (G.save && G.save.flags && !G.save.flags.burstDone
        && !(typeof opBurstMisses === 'function' && opBurstMisses(this))) { G.save.flags.burstDone = 1; }
    const mode = weaponMode(G.save);
    if (mode === 'dual') return this.swirl();
    if (mode === 'joined') return this.throwJoined();
    if (mode === 'single') return this.crescent();
    this.chargeT = 0;
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    this.burstImpactDone = false;
    sfx('chargedHit');
    // THE MOVE THE WHOLE CHARGE WAS FOR (owner, 2026-09-15: "no supercharge or
    // after effect"). Verified live: the release fired every time, but the
    // shared G.flash wash is deliberately dampened to 32% for ordinary hits
    // and stays dampened here too — cranking that shared multiplier would
    // brighten every regular hit in the game along with it. So the burst gets
    // its OWN bigger presence instead: three rings instead of two (one more
    // sweep to read), and both particle bursts roughly doubled in count and
    // size — this move's punch is now carried by things only IT fires.
    // Release is visible on a miss; confirmed damage owns the heavy pause.
    cam.shake = Math.max(cam.shake, 2);
    G.flash = Math.max(G.flash, 0.55);
    G.impact = { t: 0.16, t0: 0.16, x: cx, y: cy };
    G.addRing(cx, cy); G.addRing(cx, cy, 60); G.addRing(cx, cy, 130);
    // roarWave is the game's own proven "biggest moment" shockwave — already
    // used for boss roars and the Oath save. Her own supercharge earns the
    // same visual class rather than a smaller bespoke effect built to match.
    // a white edge over the kingdom's own light, so the wave is hers in every zone
    if (typeof roarWave === 'function') roarWave(cx, cy, '#ffffff', PAL[G.roomDef.zone].glow);
    // flagged so the body can draw the BURST plate rather than the ordinary
    // third-hit finisher — same combo number, different blow
    this.swingVis = { t: 0.32, t0: 0.32, ang: 0, combo: 3, charged: true, chargeArtAlt:mode==='claws' && this._chargeArtCount>0 && this._chargeArtCount%2===0, weaponMode: mode, wield: mode === 'single' ? 1 : 0 };
    this.startScratchWake(this.swingVis);
    burst(cx, cy, 60, '#ffffff', 460, 0.7, 180, 6, true);
    burst(cx, cy, 36, PAL[G.roomDef.zone].glow, 340, 0.9, 90, 6, true);
    // BIGGER HIT, FARTHER REACH (owner, 2026-09-18: "supercharge attack should
    // reduce more lives from enemies and have more reach"). 2.6 -> 3.2 on the
    // damage; 128 -> 165 on the radius, with the ring FX scaled to match so the
    // visible burst never undersells what it actually touches.
    const R = 165, dm = this.attackDmg('burst');
    const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
    for (const e of targets) {
      if (e.dead || e.disabled || e.rescued || (typeof isPet === 'function' && isPet(e))) continue;
      const ex = e.x + e.w / 2 - cx, ey = e.y + e.h / 2 - cy;
      const d = Math.hypot(ex, ey);
      if (d > R + Math.max(e.w, e.h) / 2) continue;
      // In particular, a charged claw must stop at a sage's song-lock and
      // a crystal burst must cleanse it, never bypass the shared harm rule.
      if (dealDmg(e, dm, armEl(), e.x + e.w / 2, e.y + e.h / 2, true, 'burst') <= 0) continue;
      e.hurtT = 0.2;
      const n = d || 1;
      attackKnock(e, 'burst', ex / n, ey / n);
      this.gainVolts(11);
      if (e.hp <= 0) e.die(ex / n, ey / n);
    }
    // shatter breakables caught in the burst
    const t0x = Math.floor((cx - R) / TILE), t1x = Math.floor((cx + R) / TILE);
    const t0y = Math.floor((cy - R) / TILE), t1y = Math.floor((cy + R) / TILE);
    for (let ty = t0y; ty <= t1y; ty++) for (let tx = t0x; tx <= t1x; tx++)
      if (tileAt(tx, ty) === 'B') G.breakTile(tx, ty);
    // ...and the pile over the first tunnel goes down three courses at once
    if (typeof rubbleHit === 'function')
      rubbleHit({ x: cx - R, y: cy - R, w: R * 2, h: R * 2 }, true);
    // THE PILLAR ANSWERS ONLY TO THIS. Ordinary claws glance off pure crystal
    // (see the swing's hint below); the supercharged claw is the quarry tool —
    // the owner's design, and the reason the burst was taught before the cave.
    // Shattering is once per save (flags.pl_*), and the shard goes into the
    // BAG so the inventory screen shows what she is carrying back to Ratchet.
    for (let i = G.statics.length - 1; i >= 0; i--) {
      const s = G.statics[i];
      if (s.type !== 'pillar') continue;
      const sx = s.x + s.w / 2, sy = s.y + s.h / 2;
      if (Math.hypot(sx - cx, sy - cy) > R + 60) continue;
      // ...BUT NOT WHILE ITS SOLDIER STANDS (js/gravehorn.js ghHoldsStone): a
      // burst thrown beside the stone mid-fight used to crack it and put the
      // marble in her bag with him still alive. It rings, it says why, it holds.
      if (typeof ghHoldsStone === 'function' && ghHoldsStone()) {
        burst(sx, sy, 10, '#bfe9ff', 220, 0.3, 200, 2, true); sfx('no');
        if ((G._pillarToldT || 0) <= 0) { G._pillarToldT = 3; G.toast(t('grv_stone_held')); }
        continue;
      }
      G.statics.splice(i, 1);
      G.save.flags['pl_' + (s.extra || 'cshard')] = 1;
      sfx('glass');
      cam.shake = Math.max(cam.shake, 11);
      G.flash = Math.max(G.flash, 0.65);
      G.hitStop = Math.max(G.hitStop, 0.1);
      burst(sx, sy, 42, '#ffffff', 400, 0.9, 160, 4, true);
      burst(sx, sy, 26, '#bfe9ff', 320, 1.2, 60, 3, true);
      if (typeof padRumble === 'function') padRumble(0.8, 0.7, 360);
      if (typeof questTake === 'function') questTake('cshard');
    }
    if (hasSkill('wave')) {
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        const wv = new Proj(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24,
          Math.cos(a) * 430, Math.sin(a) * 430, true, Math.round(8 * DF().pdmg), CLAW_WAVE.r, PAL[G.roomDef.zone].glow, 0, 0.34);
        wv.clawWave = 1; G.projs.push(wv);
      }
      sfx('wave');
    }
  }
  hitbox() {
    const s = this.swing;
    const n = Math.hypot(s.ax, s.ay) || 1;
    const down = s.ay > 0 && !s.ax;
    // the down box starts at the feet and is wider than it is deep, so landing on
    // something slightly to one side still rebounds
    // THE LONG RAKE, FOR REAL. 'reach' costs 50 IQ and promised the finisher a
    // longer arc; it swapped the ARC ART from 62 px to 104 px and never touched
    // this function, so the picture had been lying about where the claws were
    // since the day it shipped. The hitbox now grows with the drawing.
    const rk = s.combo === 2 && typeof hasSkill === 'function' && hasSkill('reach');
    // a sword out-reaches a paw: the crystal adds real length to every cut,
    // and the joined blade a little more. The DRAWN arc grows the same way
    // (drawRake), because a hitbox the picture does not admit to is the exact
    // lie the long-rake fix above was about.
    // (2026-11-15, the owner holding the blade: "getting the sword means I need
    // to have longer attacks, longer reach". The comment above had been true
    // of the factors and false of the result: the claws were retuned to clear
    // her body by 86 px and the sword's x1.2 sat on a SMALLER base, so its jab
    // reached 89 px to the claws' 86 and its finisher 95 to their 100 — the
    // sword was the shorter weapon on the third hit. SWORD_REACH puts the
    // blade a third past the paw, and the joined blade past that.)
    // ...ON THE CUTS SHE AIMS. The down-strike keeps the blade's older factors
    // (SWORD_REACH.plunge*): "longer reach" was said of her attacks out in
    // front, and a plunge box grown by the same half again stopped being a
    // strike under her feet — the twin's straight-down hit a thing 60 px ahead
    // of her, which is the plate seal's diagonal and nobody else's
    // (tests/crestfight).
    const dn = s.ay > 0.5;
    const wm = s.wield === 2 ? (dn ? SWORD_REACH.plungeJoined : SWORD_REACH.joined)
      : s.wield ? (dn ? SWORD_REACH.plungeSingle : SWORD_REACH.single) : 1;
    // TWIN widens, it does not lengthen. The second blade covers the ground
    // either side of the first, so `half` grows and `R` does not — she is not
    // reaching further, she is filling more of what she can already reach.
    const tw = s.twin ? 1.45 : 1;
    // Ground claws now clear the body by 86px (jab/double) or 100px
    // (uppercut). Swords retain their longer ranges. The wake uses this box.
    // THE PLATE'S DIAGONAL POGO (C1) is a down-strike sent forward at 45
    // degrees: the plunge's own box, carried along the diagonal.
    // (ay > 0.5: a real down aim. A level swing built from an angle carries
    // sin(PI) = 1e-16 in ay, and that is not a plunge.)
    const diag = s.ay > 0.5 && !!s.ax;
    const plunge = down || diag;
    const claw = !s.wield && !plunge && !(typeof isHero==='function' && isHero());
    let R = (plunge ? 46 : (s.combo === 2 ? (rk ? (claw ? 76 : 68) : (claw ? 58 : 50)) : (claw ? 50 : 44))) * wm;
    let half = (plunge ? 32 : (s.combo === 2 ? (rk ? (claw ? 50 : 46) : (claw ? 42 : 35)) : (claw ? 36 : 30))) * wm * tw;
    // THE SEAL SHE FIGHTS WITH (CREST_ATTACK, js/game.js) lays its reach and
    // width over every weapon form the same way, after the weapon's own
    // factors. REACH IS THE FAR EDGE — where the cut stops, the thing a player
    // actually judges — so a x1.25 seal puts the far edge 25% further out and a
    // wider seal grows the cut across the aim without pushing that edge on.
    const blk = swingCrest(s), near0 = R - half;
    if (blk) { const far = (R + half) * blk.R; half *= blk.half; R = far - half; }
    const cx = this.x + this.w / 2 + s.ax / n * R;
    const cy = this.y + this.h / 2 + s.ay / n * R;
    // ax0/ay0 is the swing's ANCHOR — where R put the box before any edge rule
    // touched it. It is carried on the box because the twin's law is about the
    // anchor ("half grows, R does not") and the near-edge floor below moves the
    // box's geometric centre, so centre-of-box stopped being a witness for it.
    // R and half ride along too: the crest's cut is drawn from them (drawCrestEdge)
    const box = { x: cx - half, y: cy - half, w: half * 2, h: half * 2, ax0: cx, ay0: cy, R, half };
    // ...AND THE NEAR EDGE REACHES BACK TO HER OWN BODY.
    //
    // The box was centred R in front of her and R is 44 for a claw, so with
    // half at 30 it covered 14 to 74 px out — and anything that had closed
    // INSIDE 14 px was behind the claws and could not be hit at all. That is
    // the other half of the owner's report: the claw appearing past the enemy
    // rather than at a safe distance from it. A wolf that runs into her is the
    // commonest fight in the game and it was the one the hitbox could not
    // answer.
    //
    // Only the near edge moves. The far edge is the move's reach and stays
    // exactly where the drawing says it is — this does not extend her range, it
    // stops there being a dead ring around her feet.
    // A STRAIGHT DOWN- OR UP-CUT KEEPS ITS NEAR EDGE when a seal moves its far
    // one: the plunge's box starts at her feet, and a reaching seal must not
    // open a gap under them (the side cuts have the body rule just below).
    if (blk && !s.ax && near0 < R - half) {
      const d = (R - half) - near0;
      if (s.ay > 0) { box.y -= d; box.h += d; } else if (s.ay < 0) box.h += d;
    }
    if (!plunge) {
      const bx = this.x, bw = this.w;
      if (s.ax > 0 && box.x > bx + bw) { box.w += box.x - (bx + bw); box.x = bx + bw; }
      else if (s.ax < 0 && box.x + box.w < bx) { box.w += bx - (box.x + box.w); }
      // ...AND A RISING CUT STILL COVERS WHAT STANDS IN FRONT OF HER. The same
      // dead ring, turned on its side: a cut aimed up-and-out carries its box
      // up with its reach, and a long blade under a reaching seal carried it
      // clean over a small thing pressed against her chest (measured: the
      // joined blade's finisher under the claws seal missed a body touching
      // her). The lower edge comes back down to her own middle; the far edge
      // and the top are the move's reach and do not change.
      if (s.ax && s.ay < 0) { const low = this.y + this.h / 2 + 12; if (box.y + box.h < low) box.h = low - box.y; }
    }
    return box;
  }
  // Which side the nearest living thing she can fight is on, or 0 for none in
  // range. Sign only: this decides FACING, and a facing assist that also moved
  // her would be the game playing itself.
  nearestFoe(range) {
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    let best = null, bd = range * range;
    const consider = (e) => {
      if (!e || e.dead || e.tame || e.calm) return;
      const dx = (e.x + e.w / 2) - cx, dy = (e.y + e.h / 2) - cy;
      // vertical window: something on a shelf above her is not what this swing
      // is about, and turning to it would be worse than not turning at all
      if (Math.abs(dy) > 56) return;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = dx; }
    };
    for (const e of (G.enemies || [])) consider(e);
    if (G.boss) consider(G.boss);
    if (best == null) return 0;
    return best === 0 ? this.face : (best > 0 ? 1 : -1);
  }
  // The third argument is the point of this: WHAT hit her, by name. One
  // parameter turns "I think that attack is unfair" into a ranked table, and
  // the published heuristic is blunt — any single attack above about 40% of all
  // damage taken has a telegraph problem. Nothing is sent anywhere; it lives in
  // the run and is read from the console.
  hurt(d, fromX, src, foe) {
    if (this.dead || this.iT > 0) return;
    // THE FIRST MEETING IS NOT A FIGHT (owner, 2026-11-30: appear, roar, the comic,
    // retreat): nothing touches her while it plays — not him, not a machine, not a spike
    if (typeof G !== 'undefined' && G.meet) return;
    this.aweT = 0;        // a blow lets the roar's hold go (playerAwe)
    if (typeof combatIncoming === 'function') d = combatIncoming(d, foe, src);
    // A BLOW MET IN THE PARRY WINDOW is turned before anything is spent: no
    // core, no heat, no log entry. Only callers that name the attacker can be
    // parried, and only while that attacker shows the glint (js/parry.js).
    if (foe && typeof parryTry === 'function' && parryTry(this, foe, fromX)) return;
    this.grap = null;   // a hit knocks the claw loose
    this.soar = null;   // ...and ends a soar
    try {
      G.dmgLog = G.dmgLog || {};
      const key = src || 'unknown';
      G.dmgLog[key] = (G.dmgLog[key] | 0) + 1;
    } catch (e) {}
    if (this.dashT > 0 && hasCrest('phantom')) return;
    // THE GUARD (owner sheet, 2026-09-15: BLOCK/GUARD). Bracing CUTS the blow,
    // it does not stop it — a repeatable defensive option has to still cost
    // something or it trivializes every fight already tuned around dodging,
    // which a one-shot relic/the Oath above are not. GUARD_REDUCTION is a
    // first pass, not a tuned final number, and no boss tell is unblockable
    // yet — that is real follow-up work, not shipped by this change.
    const guarded = this.guardT > 0;
    // A BRACE SHE IS FACING INTO HOLDS. The cut above floored at ONE core —
    // and nearly everything in this game hits for one core — so a block was a
    // hit with a different sound. The owner: "blocking is not actually
    // blocking. Enemies were able to hit me when I'm blocking." Now a hit
    // that arrives from the side she faces is STOPPED: no core, a short shove,
    // sparks off the plate. What keeps it from replacing the dodge: it heats.
    // Three held blows inside two seconds BREAK the brace (guardBreakT) — the
    // third lands cut, and she cannot raise it again for 0.6 s. A blow from
    // BEHIND is cut, not stopped, as before. So against one machine the brace
    // is an answer; against a room of them, or a guardian's chain, it is a
    // beat she has to move out of. before → after: min 1 core → 0 core from
    // the front, cut from behind; break at GUARD_BREAK_HEAT.
    const pcx = this.x + this.w / 2, faceDir = this.faceVis || this.face || 1;
    const facing = guarded && (Math.sign(fromX - pcx) || faceDir) === faceDir;
    if (facing) {
      this.guardHeat = (this.guardHeat || 0) + GUARD_HEAT_PER_HIT;
      if (this.guardHeat < GUARD_BREAK_HEAT) {
        this.iT = 0.32;                       // contact cannot chain through a held plate
        this.hurtPoseT = 0.12; this.healT = 0;
        cam.shake = Math.max(cam.shake, 3); sfx('block');
        if (typeof padRumble === 'function') padRumble(0.4, 0.2, 110);
        G.flash = Math.max(G.flash, 0.12);
        burst(pcx + faceDir * 12, this.y + this.h * 0.45, 10, '#cfe0f0', 220, 0.35, 120, 2.2, true);
        const kb = 0.22;
        // ...and no hop: the brace needs her feet on the ground, so a block
        // that lifted her would drop the brace for the next blow of a chain
        this.vx = (typeof solidThrowDir === 'function' ? solidThrowDir(this, Math.sign(pcx - fromX) || -faceDir) : (Math.sign(pcx - fromX) || -faceDir)) * 250 * kb;
        return;
      }
      // the third: the plate gives. This blow lands cut, and the brace is down
      this.guardBreakT = GUARD_BREAK_T; this.guardHeat = 0;
      sfx('break'); cam.shake = Math.max(cam.shake, 6);
      burst(pcx + faceDir * 12, this.y + this.h * 0.45, 16, '#ffd76a', 260, 0.45, 160, 2.6, true);
    }
    if (guarded) d = Math.max(1, Math.round(d * (1 - GUARD_REDUCTION)));
    // THE HIDE SHELL on her back (js/sewer.js): a blow from behind rings off
    // it (it heats like the brace), and a heavy one comes through lighter
    if (typeof swShellTurn === 'function' && swShellTurn(this, fromX, src)) return;
    if (typeof swShellCut === 'function') d = swShellCut(d);
    if (relicHas('aegis') && !G.save.usedAegis) {
      G.save.usedAegis = true;
      this.iT = 1.2;
      sfx('chargeReady');
      G.addRing(this.x + this.w / 2, this.y + this.h / 2);
      G.toast(t('rl_aegis'));
      burst(this.x + this.w / 2, this.y + this.h / 2, 16, '#ffd76a', 240, 0.5, 200, 3, true);
      return;
    }
    // THE OATH — what the lion owes her for not finishing it. Once per room,
    // the blow that would leave her on her last core is answered instead: it
    // comes out of the dark, roars everything off her, and is gone. Deliberately
    // a SAVE and not a stat, so the tame reward is a different KIND of power
    // from the +18% the kill hands out rather than a bigger or smaller number.
    if (G.save.flags && G.save.flags.oath && !this.oathUsed && this.cores - d <= 1 && this.cores > 1) {
      this.oathUsed = true;
      this.iT = 1.6; this.healT = 0;
      const cx0 = this.x + this.w / 2, cy0 = this.y + this.h / 2;
      if (typeof roarWave === 'function') roarWave(cx0, cy0, '#ffb347');
      sfx('roar_beast'); cam.shake = Math.max(cam.shake, 9);
      G.hitStop = Math.max(G.hitStop, 0.12);
      if (typeof padRumble === 'function') padRumble(0.7, 0.9, 320);
      for (const e of G.enemies) {
        if (e.dead || e.disabled || e.rescued) continue;
        const dx0 = e.x + e.w / 2 - cx0, dy0 = e.y + e.h / 2 - cy0;
        const dd = Math.hypot(dx0, dy0);
        if (dd > 250) continue;
        e.kbT = 0.45; e.stagT = Math.max(e.stagT || 0, 0.8);
        e.vx += (dx0 / (dd || 1)) * 520; e.vy = -260;
      }
      for (let i = 0; i < 26; i++)
        addPart(cx0 + rnd(-30, 30), cy0 + rnd(-20, 20), rnd(-160, 160), rnd(-180, 60),
          rnd(0.5, 1), chance(0.5) ? '#ffb347' : '#ffe0a8', rnd(2.4, 4), 120, true);
      G.toast(t('oath_fire'));
      return;
    }
    if (typeof dmgNote === 'function') dmgNote(src, d);   // what actually cost her cores (js/dmglog.js)
    this.cores -= d; this.iT = hasSkill('reflex') ? 1.65 : 1.3; this.healT = 0;
    // the blow turned aside (skillfx 'reflex'): shards thrown off the point it met her — never a ring round her
    if (hasSkill('reflex') && typeof bossVfx === 'function') bossVfx('sk_reflex', this.x + this.w / 2, this.y + this.h * 0.45, { h: 110, flip: this.face < 0 });
    if (typeof combatLog === 'function') combatLog(this, d, Math.min(this.cores + d, d), src || 'incoming', 'hero-hit');
    this.hurtPoseT = guarded ? 0.15 : 0.3;   // limbs flail for a beat while the knockback carries her
    // Math.max, like every other cam.shake write in the game: a bare assignment here
    // let a small guarded-hit shake (4) cut off a bigger shake still decaying from a
    // split second earlier (a boss slam she then walked into), snapping the camera
    // still instead of letting it settle (game-feel skill's trauma-additive pattern).
    cam.shake = Math.max(cam.shake, guarded ? 4 : 9); sfx(guarded ? 'block' : 'hurt');
    if (typeof padRumble === 'function') padRumble(guarded ? 0.5 : 0.85, guarded ? 0.3 : 0.5, guarded ? 140 : 240);
    // (no ring round her as she is hit: THE LEDGER, "remove the ring")
    G.flash = Math.max(G.flash, guarded ? 0.2 : 0.4);
    G.impact = { t: 0.12, t0: 0.12, x: this.x + this.w / 2, y: this.y + this.h / 2, hurt: 1 };
    burst(this.x + this.w / 2, this.y + this.h / 2, 14, '#ff5f6d', 260, 0.5, 500, 3, true);
    // BEING HIT IS AN EVENT TOO (owner, 2026-11-14, from the fight film: "when
    // the lion is hitting me, I'm not actually being hit with a step back and
    // frozen moment and flash"). The blow cost a core, shook the camera and
    // threw her — but the world never STOPPED for it, and her own body never
    // lit, so a hit read as a number going down. Now the frame freezes on the
    // contact (longer for a guardian's blow than a crawler's), she flashes
    // white and then red (drawHeroHitFlash, js/combat-stats.js), and the hit's
    // light bursts where it landed — and only then does the knockback below
    // carry her off. A braced hit gets the short version: she held.
    {
      // a guardian's blow, by whichever road it arrived: a named attacker, a
      // source tagged with a guardian's kind, or — its body simply hitting hers,
      // which carries no source at all — a living guardian standing on her
      const gb = typeof G !== 'undefined' && G.boss && !G.boss.dead && G.boss.st !== 'dorm' ? G.boss : null;
      const onHer = gb && Math.abs(gb.x + gb.w / 2 - pcx) < gb.w / 2 + this.w / 2 + 48
        && Math.abs(gb.y + gb.h / 2 - (this.y + this.h / 2)) < gb.h / 2 + this.h / 2 + 48;
      const big = (typeof Boss !== 'undefined' && foe instanceof Boss) || onHer
        || /^(glitch|alpha|brood|zero|atlas|prism|horn|mother|chime|carrier|moth|lattice|lens)\./.test(String(src || ''));
      G.hitStop = Math.max(G.hitStop || 0, guarded ? 0.04 : big ? 0.13 : 0.09);
      this._bigHit = big && !guarded;
      const now = performance.now();
      this.hitFlashAt = now; this.hitFlashUntil = now + (guarded ? 110 : 230);
      if (typeof fx === 'function')
        fx('flash', this.x + this.w / 2, this.y + this.h * 0.45, { rx: big ? 130 : 95, ry: big ? 130 : 95, dur: 0.24, col: '#ff5f6d', hot: '#ffffff', power: guarded ? 0.7 : 1.15 });
      // ...AND IT RINGS (owner, 2026-11-14: "hitting the enemy or the enemy hits
      // me will produce the frozen moment with flash sound clashing"). She is
      // metal too: the same clash a struck machine gives, under her own cry.
      if (!guarded && typeof sfx === 'function' && now - (G.clashAt || 0) > 70) { G.clashAt = now; sfx('clash'); }
      // a guardian's blow is the bigger event on every channel, not only the freeze
      if (big && !guarded) {
        cam.shake = Math.max(cam.shake, 12);
        if (typeof padRumble === 'function') padRumble(1, 0.75, 320);
      }
    }
    // a braced hit still shoves her, just far less — she stood her ground,
    // she was not thrown by it
    const kbm = (relicHas('ember') ? 0.5 : 1) * (guarded ? 0.35 : 1);
    // (away from the blow — unless that is INTO the machine she is standing against: js/solid.js)
    const throwDir = Math.sign(this.x + this.w / 2 - fromX) || 1;
    // a guardian's blow throws her further than a crawler's: about 60 px against 40
    const heavy = this._bigHit ? 1.35 : 1; this._bigHit = false;
    this.vx = (typeof solidThrowDir === 'function' ? solidThrowDir(this, throwDir) : throwDir) * 250 * kbm * heavy; this.vy = -240 * kbm;
    this.knockT = guarded ? 0 : heavy > 1 ? 0.2 : 0.16;
    if (this.cores <= 0 && hasCrest('nine') && !G.save.usedNine) {
      G.save.usedNine = true; this.cores = 3; this.iT = 2.2;
      sfx('win'); G.toast(t('c_nine'));
      burst(this.x + this.w / 2, this.y + this.h / 2, 26, '#ffd76a', 300, 0.8, 100, 4, true);
      return;
    }
    if (this.cores <= 0) this.die();
  }
  die() {
    if (this.dead) return;
    this.dead = true;
    G.boomer = null; this.swirlT = 0; this.chargeT = 0;
    this.swing = null; this.swingVis = null;
    if (typeof hzdRelease === 'function') hzdRelease();
    this.deathAnimT = 1.6;   // the destroyed row plays out while the wreck settles sfx('wreck');
    burst(this.x + this.w / 2, this.y + this.h / 2, 40, '#8ff6ff', 340, 0.9, 300, 4, true);
    G.onPlayerDeath();
  }
  // Odyssey hero — real hand-animated character art (CC0, ansimuz), with the
  // code-drawn rig kept as an automatic fallback until the sheets decode.
  // Which authored plate she is in RIGHT NOW.
  //
  // Ordered by what overrides what, and the order is the design: a state her
  // body is PUT INTO (hurt, healing, singing) beats one she chose (running),
  // because the read the player needs is the one she is not in control of.
  // Everything below the airborne test is a ground state, so the test for
  // "is she on the floor" sits in the middle rather than at the top.
  heroState(run) {
    if (this.hurtPoseT > 0) return 'hurt';
    if (this.healT > 0) return 'heal';
    if (this.songT > 0) return 'song';
    if (this.swingVis) {
      // releaseCharged() flags its own swing: the charged blow is a BURST, a
      // different drawing from the third hit of an ordinary combo.
      return heroSwingState(this.swingVis);
    }
    // THE WOLVERINE CROSS (owner report #2). The charge pose is arms crossed at
    // the chest, body UPRIGHT, feet neutral — verified against cell 16 of the
    // sheet, which was re-fired that way. Upright matters because this pose
    // composites over a JUMP: the old crouch was a grounded pose drawn in
    // mid-air, and a character crouching while airborne reads as a bug, which
    // is what "can't stay crouching and jump and charged at the same time"
    // was describing. No code change is needed for it — the plate is the pose.
    if (this.chargeT > 0.05 && this.on && Math.abs(this.vx) <= 34) return 'charge';
    if (this.guardT > 0) return 'guard';
    // the claw's reel is drawn as her dash plate: the same low driving pose, held
    if (this.grap && this.grap.st === 'pull') return 'dash';
    if (this.dashT > 0) return 'dash';
    if (this.wallSlide !== 0 && !this.on) return 'wall_cling';
    if (!this.on) {
      // A ONE-FRAME DROP IS NOT A FALL. Stepping off a lip, cresting a mound,
      // any bump in the floor takes her off the ground for a frame or two, and
      // swapping to an airborne plate for that long is a flicker rather than a
      // pose — the airborne cells are drawn centred instead of from the foot, so
      // she jumps and grows every time it happens. The jump already has a 0.1 s
      // coyote grace; the DRAWING never used it.
      //
      // A real jump is unaffected: it leaves the ground rising, and the guard
      // only holds while she is not (vy >= 0).
      const hop = this.coyote > 0 && this.vy >= 0;
      if (!hop) {
        if ((this.boostT || 0) > 0) return 'djump_jet';
        if (this.vy < -140) return 'rise';
        if (this.vy < 140) return 'apex';               // the hang, both ways through zero
        return 'fall';
      }
    }
    if (this.skidT > 0) return 'skid';
    // SHOVED, SHE SKIDS — she does not walk (owner, 2026-11-20: "when the hero
    // comes out of the gate to face the alpha, it glitches into multiple moves
    // by its own"). The Alpha's howl throws her back a step (js/ripple.js), and
    // the speed it gave her read as a walk: a few frames of stride she never
    // asked for, sometimes backwards. A body carried by a blow or a wave slides
    // on its feet, braced, until it stops.
    if (((this.knockT || 0) > 0 || this._shoved) && Math.abs(this.vx) > 12 && !(this.flungT > 0)) return 'skid';
    if (this.landT > 0 && Math.abs(this.vx) <= 34) return 'land';
    // one core left and standing still: the carriage sags. Moving cancels it —
    // a limp that survives a sprint reads as a bug, not as damage.
    // ...AND ONLY AT REST (playtest, 2026-12-03: "at low health the hero stays in a
    // crouched pose for long stretches, even walking and standing"). It took any speed
    // under 20 px/s — the first and last frames of every walk, a stand-off with a
    // machine — and held her on all fours for them. Now it is a rest's pose: she stands
    // still with no direction held, and no machine is near her or after her.
    if (heroSlumps(this)) return 'slump';
    if (Math.abs(this.vx) > 12) {
      // THE RUN PAIR, RE-FIRED AND UNPARKED (2026-08-20). The last firing
      // failed three ways — long legs, a facing that read backward, and a
      // second pose that was a LEAP, so the cycle hopped rather than ran. The
      // new pair keeps the short legs and the house facing, and its two poses
      // are CONTACT and PASSING: the opposite steps of one stride.
      //
      // Cycled on the same speed-driven stride phase the walk uses, so
      // crossing the walk/run threshold lands on a footfall instead of a pop —
      // the two gaits share a clock rather than each keeping their own.
      // FOUR BEATS AT A WALK. Two poses flipped at stride cadence is a
      // flipbook: the same leg leads every step, so she hops rather than
      // walks. A stride is contact -> passing -> OPPOSITE contact -> passing,
      // and walk_c is the fired opposite contact. The passing pose serves both
      // halves — at cycle speed no eye separates a left-foot pass from a
      // right-foot pass drawn the same, and firing a second one would buy a
      // frame nobody can see.
      const k = [0, 1, 2, 1][Math.floor(this.stridePh || 0) % 4];
      if (Math.abs(this.vx) > HERO_RUN_VX) {
        // THE RUN STAYS ON TWO. run_c came back off-model and is benched, not
        // deleted: measured against run_a and run_b at the same figure height
        // (130px) its skull is 72 cell-pixels wide against their 60 and 56 —
        // a quarter wider — its ears are longer and thinner, and its whiskers
        // are two marks on one cheek where the rest of the sheet carries
        // three plus the far pair. Cycled in, her head would swell every
        // fourth frame. The cell is keyed and the brief is on THE FIRING LIST
        // (ART_QUEUE §1g); the day an on-model one lands, this becomes
        // ['run_a', 'run_b', 'run_c'][k] and the run has four beats too.
        return k === 1 ? 'run_b' : 'run_a';
      }
      return ['walk_a', 'walk_b', 'walk_c'][k];
    }
    return 'idle';
  }
  // Draw the authored plate for the current state. Returns false if the sheet
  // has not loaded, so the caller falls back to the procedural body rather than
  // drawing nothing — the same contract drawAtlas() has with the guardians.
  //
  // Facing, squash, lean and the pirouette are ALREADY in the transform by the
  // time this runs (see the c.scale at the top of draw()), so this draws her
  // square-on at the origin and inherits all of it. That does mean a leftward
  // facing mirrors the plate and flips its lit side; the procedural body has
  // always been mirrored the same way, so this matches what shipped rather
  // than introducing a new inconsistency.
  // THE SWING IS A MOVE, NOT A POSE — and this file already proved the point
  // for the other game. drawHeroSprite steps six frames across the swing with
  // Math.floor(p * n); heroState() returns ONE cell name for the cat and never
  // reads swingVis.t, so her body holds a single drawing for all 240 ms of a
  // blow and then snaps back. The owner: "it should transition in milliseconds
  // from one frame to another... what you're doing is three kind of hits with
  // three moves that changes from still to hit without transitions in between."
  //
  // The blade made it worse rather than covering it: swAng sweeps the sword
  // through the arc with p, so the weapon travelled while the body behind it
  // stood still — a moving blade on a frozen body reads as a sticker dragged
  // across the screen, which is why the sword felt faker than the claw.
  //
  // ONE STRIP PER ATTACK, indexed by the swing's own progress. Falls through to
  // the pose cell whenever the strip is not here yet, which is the same
  // contract every other authored renderer in this file keeps.
  drawRoboSwing(c) {
    this._authoredSwingFx = null;
    const sv = this.swingVis;
    if (!sv) return false;
    const weapon = heroWeaponSwing(sv);
    const ready = weapon && typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[weapon.key] && MEDIA_RAW[weapon.key].naturalWidth;
    if (weapon && !ready && typeof mediaFetch === 'function') mediaFetch(weapon.key,1);
    if (sv.swirl && !ready) return false;
    const S = ready ? weapon : sv.chargeArtAlt ? SWING_STRIP.burstLegacy : SWING_STRIP[heroSwingState(sv)];
    if (!S || !S.cells) return false;      // unfired: the pose cell covers it
    const p = clamp(1 - sv.t / sv.t0, 0, 0.999);
    // THE CELL IS SIZED TO THE SHEET, NOT TO ITSELF — see SWING_STRIP: each
    // strip carries its own measured k, because drawing them all at HERO_DH
    // makes her shrink or swell the instant she attacks.
    const h = HERO_DH * S.k;
    // a pingpong strip is the strike alone: out through the cells, then back
    let cell = S.order ? S.order[Math.min(S.order.length-1,Math.floor(p*S.order.length))] : S.pingpong
      ? (p < 0.5 ? Math.floor(p * 2 * S.cells) : Math.floor((1 - p) * 2 * S.cells))
      : Math.floor(p * S.cells);
    if (S.plunge) {
      // on the ground: the claws (or the blade) in the floor, held, rising,
      // standing — on the landing's own clock. In the air: tuck, the dive, then
      // the two dive cells turn about for as long as she is still falling.
      if (sv.punch) cell = 4 + Math.min(3, Math.floor(p * 4));
      else if (this.on) cell = 4 + Math.min(1, Math.floor(p * 2));
      else { const a = sv.age || 0; cell = a < 0.05 ? 0 : a < 0.11 ? 1 : 2 + (Math.floor(a * 11) & 1); }
    }
    // the dive's fire: its body goes down BEHIND her, its head over the top
    const im0 = S.plunge && typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[S.key];
    const meteor = im0 && im0.naturalWidth && cell < 4 && plungeMeteorPower(this, sv) > 0;
    // sheet pixels to her frame: the cell is h tall on screen whatever its size
    const mTip = meteor ? (S.tip ? S.tip[cell] : 0) * h / im0.naturalHeight : 0;
    if (meteor) drawPlungeMeteor(c, this, sv, 'back', mTip, HERO_FLOOR, HERO_DH * HERO_DELIVERY_K);
    // ...and where it lands, the blue comes back up out of the point
    const hit = S.plunge && sv.punch && im0 && im0.naturalWidth && S.tip;
    const hTip = hit ? (S.tip[Math.min(5, Math.max(4, cell))] || 0) * h / im0.naturalHeight : 0;
    if (hit) drawPlungeImpact(c, this, sv, 'back', hTip, HERO_FLOOR);
    const drew = drawStripCell(c, S.key, Math.min(S.cells - 1, cell), S.cells,
                               0, HERO_FLOOR, h, false);
    if (meteor && drew) drawPlungeMeteor(c, this, sv, 'front', mTip, HERO_FLOOR, HERO_DH * HERO_DELIVERY_K);
    if (hit && drew) drawPlungeImpact(c, this, sv, 'front', hTip, HERO_FLOOR);
    // ...and the energy over the top of it, on the same clock. Only if the BODY
    // drew: an effect hanging in the air beside the procedural fallback pose is
    // worse than no effect, and this is the one strip whose art is optional.
    // IN THE AIR THE CUT GOES WHERE SHE AIMS IT (owner, 2026-11-16: "when I
    // jump and hit, the direction of the head does not apply. So it hits only
    // in its place. There is no up, there is no up left or up right hit").
    // The box has always followed the held direction — up, and both
    // diagonals — but the airborne strip carried one fixed flourish at her
    // side, so an up-cut in the air LOOKED like a level one that missed. An
    // airborne swing that is not the dive now wears the aimed cut the ground
    // claws wear (the scratch wake: rotated to the swing, as long as the box),
    // whatever she is holding.
    const airCut = sv.air && !(sv.ay > 0.5);
    const worldScratch = (airCut || (!sv.wield && !sv.air)) && !sv.swirl &&
      typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW.swingSingleFx?.naturalWidth;
    if (drew && S.fx && !worldScratch) {
      const cue = S.fxPoses ? S.fxPoses[cell] : undefined, fk = S.fxK || 1;   // a blade's cut is drawn as far out as it reaches
      if (cue) this.drawSwingFx(c,S.fx,{from:cue[0],to:cue[0]},0,cue[1]*fk,HERO_FLOOR-HERO_DH/2+cue[2],cue[3]*fk);
      else if (cue !== null) this.drawSwingFx(c, S.fx, S.fx.release, p,
                      S.fx.dx, HERO_FLOOR - HERO_DH / 2 + S.fx.dy, S.fx.size);
      if (typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[S.fx.key]?.naturalWidth) this._authoredSwingFx = sv;
    }
    return drew;
  }
  // A scratch leaves light in the air after her paw has returned. This is
  // visual only; damage remains in the existing swing/contact code.
  startScratchWake(sv) {
    // (on the ground it is the claws' own cut; in the air it is every
    // weapon's, because no weapon has an aimed airborne strip — see airCut)
    const airCut = sv && sv.air && !(sv.ay > 0.5) && !sv.charged;
    if ((typeof isHero==='function' && isHero()) || !sv || sv.swirl) return;
    if (!airCut && (sv.wield || sv.air || (sv.weaponMode && sv.weaponMode !== 'claws'))) return;
    const angle=sv.charged?(this.face<0?Math.PI:0):(sv.ang||0);
    const ax=Math.cos(angle), ay=Math.sin(angle);
    let reach=165;
    if (!sv.charged) {
      const old=this.swing;
      // the seal's reach too (C1): the wake's tip is where the claws really reach
      this.swing={ax,ay,combo:sv.combo,wield:airCut?(sv.wield||0):0,twin:airCut&&sv.twin,crest:sv.crest};
      const box=this.hitbox();this.swing=old;
      // Rectangular contact geometry projected onto the direction of the cut.
      const cx=this.x+this.w/2,cy=this.y+this.h/2;
      reach=Math.max(...[[box.x,box.y],[box.x+box.w,box.y],
        [box.x,box.y+box.h],[box.x+box.w,box.y+box.h]].map(([x,y])=>(x-cx)*ax+(y-cy)*ay));
    }
    const duration=sv.t0+.18;
    this.scratchWake={t:duration,t0:duration,attackT:sv.t0,combo:sv.combo,
      charged:!!sv.charged,ang:angle,reach,x:this.x+this.w/2,y:this.y+this.h/2};
    if(typeof mediaFetch==='function')mediaFetch('swingSingleFx',1);
  }
  scratchWakeReady() {
    const w=this.scratchWake,im=typeof MEDIA_RAW!=='undefined'&&MEDIA_RAW.swingSingleFx;
    return !!(w&&im&&im.complete&&im.naturalWidth);
  }
  // pass 'glow' (the slash layer's duplicate, D1): the same strip, a size up,
  // softened, at under half strength — a halo with the cut's own shape
  drawScratchWake(c, pass) {
    const w=this.scratchWake,im=typeof MEDIA_RAW!=='undefined'&&MEDIA_RAW.swingSingleFx;
    if(!w||!im?.complete||!im.naturalWidth)return false;
    const glowK = pass === 'glow' ? SLASH_GLOW.alpha : 1;
    if (G.slashPasses) G.slashPasses.push({ layer: 'scratch', pass: pass || 'base' });
    const age=w.t0-w.t,p=clamp(age/w.attackT,0,1);
    const gate=w.charged?1:clamp((age-.025)/.035,0,1);
    const fade=age>w.attackT?Math.pow(clamp(w.t/.18,0,1),1.5):1;
    // Follow the active paw, then leave the recovery wake at the strike site.
    if(age<w.attackT*.7){w.x=this.x+this.w/2;w.y=this.y+this.h/2;}
    c.save();c.translate(w.x,w.y);
    // Mirroring leaves the rising crescent rising for either facing.
    // (ang - PI, not PI - ang: the two agree only for a LEVEL cut. On a
    // diagonal the old form sent an up-left cut DOWN-left — which is why
    // there was "no up left" hit to see.)
    const left=Math.cos(w.ang)<-1e-6;c.rotate(left?w.ang-Math.PI:w.ang);c.scale(left?-1:1,1);
    if (pass === 'glow') { c.scale(SLASH_GLOW.scale, SLASH_GLOW.scale); c.filter = 'blur(' + SLASH_GLOW.blur + 'px)'; }
    const cw=im.naturalWidth/6;
    c.globalCompositeOperation='lighter';
    const paint=(frame,near,far,height,y,alpha)=>{
      c.globalAlpha=gate*fade*alpha*glowK;
      // The authored FX occupies the centre 88% of its padded cell.
      c.drawImage(im,frame*cw+cw*.06,im.naturalHeight*.06,cw*.88,im.naturalHeight*.88,
        near,y-height/2,far-near,height);
    };
    const tip=w.reach,near=12;
    // PLAY THE STRIP (owner, 2026-09-19: "animate the blue after effect that
    // comes when attacking"). single_fx.webp is an authored six-cell SEQUENCE —
    // gather, twist, sweep, cut, burst, wisp — and this was holding cell 4, the
    // burst, as a still for the whole wake, with one more still stacked under
    // it per combo. Reach-accurate, and frozen. Now the frame follows the cut:
    // 0..5 across the attack (about 40 ms a cell at the jab's tempo), the wisp
    // held through the recovery and fading with it, and the previous cell left
    // underneath at lower alpha so consecutive frames read as one motion rather
    // than six pictures. The geometry the tests measure is untouched: the tip
    // lands at contact reach, the cut faces the target, mirroring is as before.
    const seq=6, f=age<w.attackT?Math.min(seq-1,Math.floor(p*seq)):seq-1;
    const prev=Math.max(0,f-1), trail=f>0?.42:0;
    if(w.charged){
      paint(prev,near+16,tip-8,124,-10,trail);
      paint(f,near,tip,145,0,.9);
      // releaseCharged already emits the radial rings and contact particles.
    }else if(w.combo===2){
      // the uppercut rises: the cell is lifted and tall, the trail hangs below it
      paint(prev,near+8,tip,86,-4,trail);
      paint(f,near,tip,132,-30,.9);
    }else if(w.combo===1){
      paint(prev,near+8,tip,66,7,trail);
      paint(f,near,tip,74,-8,.88);
    }else{
      paint(prev,near+6,tip-4,44,2,trail);
      paint(f,near,tip,48,0,.85);
    }
    c.filter = 'none';
    c.restore();return true;
  }
  // ADDED AS LIGHT, NOT COMPOSITED AS AN OBJECT. The plates are energy on
  // transparency, so 'lighter' is what they are: the dark of the sheet adds
  // nothing and the core blows out to white the way a real arc would. Centred
  // rather than foot-anchored — an arc does not stand on the floor.
  // THE CENTRE IS PASSED IN, because the two callers are in different spaces and
  // that is not obvious from either of them. The swing draws inside
  // drawRoboPlate's transform, where the units are the strip cell's and facing
  // is already applied outside; the charge draws from draw() in WORLD units,
  // where it is not. Baking either one in here put the crackle at a plausible
  // but wrong size in whichever caller did not own the constants.
  drawSwingFx(c, FX, range, p, cx, cy, size) {
    // The globals are REACHED FOR, not assumed. drawRoboPlate already guards
    // MEDIA_IMG this way and for the same reason: the combat harnesses run this
    // file in a bare VM with drawStripCell stubbed and no media layer at all, so
    // an unguarded MEDIA_RAW here is a crash rather than a missing effect — and
    // an effect that cannot be drawn is always allowed to simply not draw.
    if (typeof MEDIA_RAW === 'undefined') return;
    const im = MEDIA_RAW[FX.key];
    if (!im || !im.complete || !im.naturalWidth) {
      if (typeof mediaFetch === 'function') mediaFetch(FX.key, 1);
      return;
    }
    const cw = im.naturalWidth / FX.cells;
    const n = range.to - range.from + 1;
    const i = range.from + clamp(Math.floor(p * n), 0, n - 1);
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = FX.alpha;
    if(FX.rotation){c.translate(cx,cy);c.rotate(FX.rotation);cx=0;cy=0;}
    c.drawImage(im, i * cw, 0, cw, im.naturalHeight,
                cx - size / 2, cy - size / 2, size, size);
    c.restore();
  }
  // ONE TRANSITION CLIP, indexed by the clock that made the transition happen.
  // Returns false whenever the art for this moment is not fired, which is most
  // of them for now — and false here means the pose cell draws, exactly as it
  // always did. Nothing about the physics or the state machine changes; this
  // only decides what is on screen while a state the game already entered
  // plays out.
  drawRoboTrans(c, st) {
    // THE PUSH COMES FIRST, because by the time takeoffT is running she is
    // already airborne and `st` already says 'rise' — the air arc would take the
    // frame and the launch would never be seen. Foot-anchored, not centred like
    // the air cells: movestrip stands every cell on the cell floor, and the coil
    // reads as a push off the ground rather than a pose in mid-air.
    const TK = HERO_TAKEOFF;
    if (TK && TK.cells && this.takeoffT > 0 && this.landT <= 0
        && (st === 'rise' || st === 'apex' || st === 'fall')) {
      const t0 = this.takeoff0 || 0.12;
      const p = clamp(1 - this.takeoffT / t0, 0, 0.999);
      if (drawHeroMotionCell(this, c, TK.key, p * (TK.cells - 1), TK.cells,
                             0, HERO_FLOOR, HERO_DH * TK.k, false)) return true;
    }
    const A = HERO_AIR_STRIP;
    if (A && (st === 'rise' || st === 'apex' || st === 'fall')) {
      // her own vertical speed is the position in the arc
      const p = clamp((this.vy + A.up) / (A.up + A.down), 0, 1);
      const h = HERO_DH * A.k;
      // airborne cells are centred rather than stood on the floor, and a strip
      // cell is anchored at its bottom — so the bottom goes half a cell below
      // the same centre the pose cells use
      return drawHeroMotionCell(this, c, A.key, p * (A.cells - 1), A.cells, 0, -18 + h / 2, h, false);
    }
    // the gait loops: one full stride is the four beats the pose cycle steps
    // through ([0,1,2,1] in heroState), so the strip wraps on stridePh % 4
    if (st === 'walk_a' || st === 'walk_b' || st === 'walk_c'
        || st === 'run_a' || st === 'run_b' || st === 'run_c') {
      const Gt = HERO_GAIT && (Math.abs(this.vx) > HERO_RUN_VX ? HERO_GAIT.run : HERO_GAIT.walk);
      if (Gt && Gt.cells) {
        // the loop may be a RANGE of the strip (a take cut longer than one stride)
        const from = Gt.from || 0, to = Gt.to == null ? Gt.cells - 1 : Gt.to, n = to - from + 1;
        const cell = from + (((this.stridePh || 0) % 4 + 4) % 4) / 4 * n;
        if (drawHeroMotionCell(this, c, Gt.key, cell, Gt.cells, 0, HERO_FLOOR, HERO_DH * (Gt.k || 1), false)) return true;
      }
    }
    // Keep the supplied expressive idle in every idle mood. A mood changes
    // only the eye lights; it must not swap the entire body for an old still.
    const I = HERO_IDLE;
    // (asked for well before the first bout: standing a second and a half is enough)
    if ((this.idleT || 0) > 1.5 && st === 'idle') heroFidgetReady();
    let clip = heroIdleClip(this.idleT || 0);
    // (a fidget whose take is not here yet stays on the idle: heroFidgetReady)
    if (clip.fidget && !clip.imp && !heroFidgetReady()) clip = { fidget: false, cell: beatCell(HERO_IDLE_BEATS, this.idleT || 0) };
    // (and through the coyote frames: off a lip for a frame or two she is still
    // STANDING — heroState keeps 'idle' there — and the idle that draws standing
    // has to be the same picture, or the old pose-sheet still flashes in: the
    // twitch the owner saw "in certain areas", which were lips and bumps)
    if (I && I.cells && st === 'idle' && (this.on || this.coyote > 0) && !clip.fidget) {
      const cell = clip.cell;
      const h = HERO_DH * (I.k || 1), flip = this.faceVis < 0;
      if (drawHeroMotionCell(this, c, I.key, cell, I.cells, 0, HERO_FLOOR, h, flip)) {
        if (this.heroMood(st) !== 'calm') {
          // Measured light centres in each supplied 320px cell.
          const e = [[141,170,173,170],[146,169,180,170],[147,172,178,170],
            [140,175,175,175],[178,173,205,172],[140,171,171,171],
            [151,172,183,170],[143,171,173,171]][Math.floor(cell)];
          c.save(); if (flip) c.scale(-1,1);
          this.drawHeroEyes(c,st,h,h,HERO_FLOOR-h,
            {lx:e[0]/320,ly:e[1]/320,rx:e[2]/320,ry:e[3]/320,ew:18/320,eh:20/320});
          c.restore();
        }
        return true;
      }
    }
    const P = HERO_IMPATIENT;
    if (P && st === 'idle' && clip.imp
      && drawHeroMotionCell(this, c, P.key, clip.cell, P.cells, 0, HERO_FLOOR, HERO_DH * (P.k || 1), false)) return true;
    const F = HERO_FIDGET;
    if (F && st === 'idle' && clip.fidget) {
      // the scripted bout (HERO_FIDGET_BEATS), not the strip run end to end
      const cell = clip.cell;
      if (drawHeroMotionCell(this, c, F.key, cell, F.cells, 0, HERO_FLOOR, HERO_DH * (F.k || 1), this.faceVis < 0)) return true;
    }
    // THE WALL SLIDE IS HELD, NOT TIMED: it loops on its own clock for as
    // long as she clings, the way the fidget does, so it is not in the table.
    const Wl = HERO_WALL_STRIP;
    if (Wl && Wl.cells && st === 'wall_cling') {
      const cell = Math.floor((this.wallT || 0) * (Wl.fps || 10)) % Wl.cells;
      // NOT flipped here: the body transform already mirrors with her facing,
      // and on a wall she faces the wall — so the plate's wall-at-right lands
      // on whichever side the wall is. (The fidget cancels that flip because
      // it is a front view; this is a profile and must keep it.)
      if (drawHeroMotionCell(this, c, Wl.key, cell, Wl.cells, 0, HERO_FLOOR, HERO_DH * (Wl.k || 1), false)) return true;
    }
    const T = HERO_TRANS[st];
    if (!T || !T.cells) return false;
    // BLOWN BACK: a shove (the howl's wave, a blow's throw) is the skid take's
    // third cell held — leaning back from the push, arms out, feet sliding —
    // not its turnaround, which starts from a run
    if (st === 'skid' && !(this.skidT > 0))
      return drawHeroMotionCell(this, c, T.key, 2, T.cells, 0, HERO_FLOOR, HERO_DH * T.k, false);
    const t = T.t(this), t0 = T.t0(this);
    if (!(t > 0) || !(t0 > 0)) return false;
    const p = clamp(1 - t / t0, 0, 0.999);
    return drawHeroMotionCell(this, c, T.key, p * (T.cells - 1), T.cells,
                         0, HERO_FLOOR, HERO_DH * T.k, false);
  }
  drawRoboRecharge(c) {
    const rc=G.recharge;
    if(!rc || this.dead)return false;
    const phase=rc.phase==='dock'?Math.max(0,Math.min(.999,1-rc.dockT/rc.dock0)):
      Math.max(0,Math.min(.999,1-rc.t/rc.dur));
    const frame=rc.phase==='dock'?Math.floor(phase*4):4+Math.floor(phase*4);
    return drawStripCell(c,'heroRecharge',frame,8,0,HERO_FLOOR,HERO_DH*HERO_DELIVERY_K,false);
  }
  drawRoboCharge(c) {
    if (this.dead || this.hurtPoseT > 0 || this.dashT > 0 || this.swingVis ||
        !this.on || Math.abs(this.vx)>34 || this.chargeT <= .08 || G.boomer) return false;
    let mode=weaponMode(G.save);
    // the purify gesture is the SWORD's: she draws it for it even if she fought with her claws
    if(G.state==='PURIFY'&&mode==='claws'&&typeof weaponOwned==='function'&&weaponOwned('single',G.save))mode=weaponOwned('dual',G.save)?'dual':'single';
    if(mode==='joined')return false;
    const S=HERO_WEAPON_CHARGES[mode] || (this._chargeArtCount>0 && this._chargeArtCount%2===0 ? SWING_STRIP.burstLegacy : SWING_STRIP.burst);
    const count=mode==='single'||mode==='dual'?3:6;
    const frame=Math.min(count-1,Math.floor(this.chargeT/.12));
    return drawStripCell(c,S.key,frame,S.cells,0,HERO_FLOOR,HERO_DH*S.k,false);
  }
  drawRoboJoinedThrow(c) {
    if (this.dead || this.hurtPoseT > 0 || this.dashT > 0 || this.swingVis) return false;
    let frame = -1;
    if (this.throwPoseT > 0 && G.boomer) frame=3; // actual released weapon means empty paws
    else if (this.catchPoseT > 0 && !G.boomer) frame=this.catchPoseT>.09?4:5;
    else if (!G.boomer && this.on && Math.abs(this.vx)<=34 && this.chargeT>.08 && weaponMode(G.save)==='joined')
      frame=Math.min(2,Math.floor(this.chargeT/.2));
    if(frame<0)return false;
    return drawStripCell(c,'heroJoinedThrow',frame,6,0,HERO_FLOOR,HERO_DH*HERO_DELIVERY_K,false);
  }
  drawRoboPlate(c, run) {
    c.save();
    c.scale(HERO_SCREEN_SCALE, HERO_SCREEN_SCALE);
    try {
    if (typeof MEDIA_IMG === 'undefined') return false;
    // the swing plays its own strip when one is fired for that attack; it
    // returns false until the art lands and the pose cell covers it meanwhile
    if (typeof G !== 'undefined') G.lastStrip = null;
    if (this.drawRoboRecharge(c)) { G.heroDrawn=G.lastStrip; return true; }
    if (this.drawRoboJoinedThrow(c)) { G.heroDrawn=G.lastStrip; return true; }
    if (this.drawRoboCharge(c)) { G.heroDrawn=G.lastStrip; return true; }
    if (this.swingVis && this.drawRoboSwing(c)) { this._motionPose = null; this._motionBlend = null; if (typeof G !== 'undefined') G.heroDrawn = G.lastStrip; return true; }
    const st = this.heroState(run);
    // ...and every other moment the body is mid-change plays its clip the same
    // way, for the same reason, with the same fallback
    if (this.drawRoboTrans(c, st)) { if (typeof G !== 'undefined') G.heroDrawn = G.lastStrip; return true; }
    // SHE IS THE SAME CAT IN EVERY POSE. Every cell is drawn at HERO_DH, which
    // is the CELL's height and not hers — so a pose whose figure fills more of
    // its cell arrives on screen as a bigger character. Measured across the
    // sheet, the charge cell is 72x131 against a median of 120x131 and an idle
    // of 77x117: standing to charge made her 12% TALLER than standing still and
    // no wider, which is exactly the owner's "becomes slimmer". Corrected back
    // to her idle height. Only the poses that were measured wrong are listed —
    // a crouch is legitimately shorter and a jump stretch legitimately longer,
    // and normalising those would flatten the animation rather than fix it.
    // Critical motion never falls through to retired pose sheets. A missing
    // essential gait sheet also actively re-requests the asset rather than
    // waiting on the passive lazy fetch.
    if (/^(walk_|run_)/.test(st) || ['rise','apex','fall','land','dash','skid','wall_cling'].includes(st)) {
      if (/^(walk_|run_)/.test(st) && typeof requestHeroArt === 'function') requestHeroArt();
      if (typeof G !== 'undefined') G.heroDrawn = 'loading:' + st;
      return true;
    }
    const im = MEDIA_IMG.heroStates;
    if (!im) return false;
    const cw = im.width / HERO_CELLS, ch = im.height;
    this._motionPose = null; this._motionBlend = null;
    const col = HERO_CELL[st] || 0;
    // the pose cell drew her: say so, so the diag panel can tell a strip
    // that has not arrived from a strip that is not wired
    if (typeof G !== 'undefined') G.heroDrawn = 'sheet:' + st;
    const dh = HERO_DH * (HERO_POSE_K[st] || HERO_DELIVERY_K), dw = dh * (cw / ch);
    // grounded cells stand on the cell's floor line; airborne cells are centred
    const dy = HERO_AIR[st] ? -dh * 0.5 - 18 : -dh + HERO_FLOOR;
    c.save();
    // THE ROBOT HURRY — LEAN REMOVED (owner report #5, 2026-08-21). The bounce
    // went first; the forward lean was kept on the argument that it is a
    // carriage rather than a cycle, and that argument was wrong. The authored
    // plates already carry their own lean — cell by cell, drawn by someone who
    // could see the whole body — so rotating the composited result on top of
    // them tips the HEAD through an arc every time the pose flips. That is the
    // "moving the whole body, making it smaller and bigger" the owner reported:
    // a rotation about the feet swings the top of a 60-unit sprite sideways and
    // its bounding box in and out, which the eye reads as scale.
    //
    // Nothing rotates the body here any more. `moving` is still computed
    // because the registration below is a locomotion-only correction.
    const moving = this.on && Math.abs(this.vx) > 12 && !this.swingVis
      && this.dashT <= 0 && this.landT <= 0 && this.skidT <= 0
      && this.hurtPoseT <= 0 && this.healT <= 0 && this.chargeT <= 0.05;
    // REGISTRATION: the two walk plates were fired as independent stills and
    // their heads do not sit at the same x (measured: centers 14.6px apart in
    // the 160px cell). Flipped raw at run cadence that is a strobing head —
    // the owner's "head is over-mobile". These offsets pull each plate so the
    // HEAD holds still and the legs do the moving, which is how a walk reads.
    const reg = HERO_REG[st];
    if (reg) c.translate(reg * dw, 0);
    // FOOT-PLANT LOCK. The plate translated with the body while the legs
    // flipped underneath it, so the planted sole slid backwards across the
    // ground on every step — the skating half of "the walking is not natural",
    // and the half that survived getting the cadence right. A sole on the
    // floor belongs to the WORLD, not to the body: through one cell the plate
    // is drawn half a step ahead at footfall and half a step behind at the
    // hand-off, giving back exactly the travel the body took, and the pose
    // swap passes the plant to the other foot, which lands ahead again.
    // AND IT IS DELIBERATELY SMALL, for a reason that is measurable. A FULL
    // lock means the drawn body separates from the collider by half a step —
    // ±11 world units at a walk on a body 57 wide — and a body that far from
    // its own hitbox stops being trustworthy: hits, ledges and the sword's
    // reach all read off the box, not the picture. tests/hero.cjs caught the
    // first draft doing exactly this: at a maximal stride phase a third of her
    // silhouette had crossed her own spine, and she measured one-armed.
    // Capped at about three world units at a walk and four at a run — enough to
    // stop a sole scrubbing backwards, small enough that she is still where she
    // is drawn.
    //
    // ...and it EASES with speed rather than switching on. The correction
    // vanishing the instant `moving` goes false would jump her body sideways by
    // its full amount on every stop, which is a worse artefact than the one
    // being fixed.
    if (moving && !(typeof G !== 'undefined' && G.artProbe)) {
      const lockPx = run ? 4 : 3;
      const ease = clamp((Math.abs(this.vx) - 12) / 48, 0, 1);
      c.translate((0.5 - ((this.stridePh || 0) % 1)) * 2 * lockPx * ease, 0);
    }
    // the wrong-way cell is turned round about its own centre, so the
    // registration and foot-plant corrections above still apply to it
    if (HERO_CELL_MIRROR[st]) { c.scale(-1, 1); }
    // (what she wears, on this cell too, in place of what it covers — the air jump is drawn here:
    // js/gearworn.js, a preview, off; then this is the plain drawImage it always was)
    if (!(typeof gearWornDrawCell === 'function' && gearWornDrawCell(c, 'heroStates', col, HERO_CELLS, im, -dw / 2, dy, dw, dh)))
      c.drawImage(im, col * cw, 0, cw, ch, -dw / 2, dy, dw, dh);
    if (HERO_CELL_MIRROR[st]) { c.scale(-1, 1); }
    this.drawHeroEyes(c, st, dw, dh, dy);
    c.restore();
    return true;
    } finally { c.restore(); }
  }
  // What she is FEELING, which is a different question from what she is doing.
  //
  // A scripted mood always wins (moodSet: dialogue, a pickup, a story beat),
  // then the things being done TO her, then the things she is doing. Combat
  // hardens her face and nothing else does, which is the whole arc in one
  // function: she is a cute maintenance unit until something makes her serious.
  heroMood(st) {
    if (this.moodT > 0 && this.mood) return this.mood;
    if (this.hurtPoseT > 0) return 'hurt';
    // a guardian's roar frightens her — its entrance, or any state it names roar
    if (G && (G.bossEntry || (G.boss && !G.boss.dead && /roar/i.test(G.boss.st || '')))) return 'afraid';
    if (this.cores <= 1) return 'weary';
    if (this.healT > 0) return 'happy';                 // relief, eyes closed
    if ((this.reliefT || 0) > 0) return 'relief';       // ...and the exhale after it lands
    if ((this.grap && this.grap.st === 'pull') || this.soar || this.counterAct) return 'effort';
    if (this.songT > 0) return 'excited';
    if (st === 'burst') return 'angry';                 // the charged blow only
    if (this.chargeT > 0.05) return 'determined';
    if (this.swingVis) return 'determined';
    if ((this.boostT || 0) > 0 || st === 'djump_jet') return 'excited';
    if (G && G.boss && !G.boss.dead) return 'determined';   // a fight is on
    return 'calm';
  }
  // Set a mood for a moment, over the top of everything: moodSet('happy', 1.2)
  moodSet(m, t) { this.mood = m; this.moodT = Math.max(this.moodT || 0, t || 1); }
  // Repaint her eye-lights over the plate's baked pair.
  drawHeroEyes(c, st, dw, dh, dy, eyeMap) {
    const E = eyeMap || HERO_EYE[st]; if (!E) return;
    const M = HERO_MOOD[this.heroMood(st)] || HERO_MOOD.calm;
    const t = this.anim;
    // THE BLINK IS THE CUTENESS. Two lights that never close are a sensor; two
    // that blink are alive. It runs on her own animation clock so it does not
    // tick in lockstep with anything else on screen, and it is suppressed while
    // her eyes are already narrowed — a slit does not blink, it just vanishes.
    const blink = M.sq > 0.6 && ((t * 0.47) % 3.1) < 0.10 ? 0.12 : 1;
    const pulse = M.pu ? 1 + Math.sin(t * M.pu) * 0.16 : 1;
    const px = (nx) => -dw / 2 + nx * dw, py = (ny) => dy + ny * dh;
    // ew/eh are the eye's MEASURED FULL SIZE in the baked art; the ellipse
    // calls below take RADII. Passing them straight through drew every eye at
    // double the plate's size — two huge lights swallowing the visor mask the
    // owner approved on the model ('the eyes and the mask is different, and I
    // don't like it in the game'). Halved, the repaint sits exactly where the
    // baked eye is, the dark visor band around it stays visible, and the
    // blink/mood machinery keeps working at the correct scale.
    const ew = E.ew * dw * 0.5, eh = E.eh * dh * 0.5;
    c.save();
    for (const side of [-1, 1]) {
      const ex = px(side < 0 ? E.lx : E.rx), ey = py(side < 0 ? E.ly : E.ry);
      // 1. COVER the baked light with the visor's own dark. Soft-edged, because
      //    a hard patch on a rendered face reads as a sticker — the same lesson
      //    media.js learned about cutting the guardians out.
      const g = c.createRadialGradient(ex, ey, 0, ex, ey, Math.max(ew, eh) * 1.3);
      g.addColorStop(0, 'rgba(14,19,26,1)');
      g.addColorStop(0.62, 'rgba(14,19,26,0.96)');
      g.addColorStop(1, 'rgba(14,19,26,0)');
      c.fillStyle = g;
      c.beginPath(); c.ellipse(ex, ey, ew * 1.25, eh * 1.2, 0, 0, 7); c.fill();
      // 2. DRAW the light she is actually wearing.
      c.save();
      c.translate(ex, ey);
      c.rotate(side < 0 ? -M.tl : M.tl);      // inner corners down = angry, outer = sad
      // the far eye (screen-left when she faces right) carries the asymmetry
      const k = side < 0 ? (M.as == null ? 1 : M.as) : 1;
      const rw = ew * M.ar * k, rh = eh * M.sq * blink * k;
      // ...dipping for the instant a failing cell sputters (the low-core idle)
      const lit = (0.55 + 0.45 * Math.min(1.4, M.gl * pulse)) * ((this.sputterT || 0) > 0 ? 0.45 : 1);
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = 'rgba(' + Math.round(90 * lit) + ',' + Math.round(255 * lit) + ',' + Math.round(232 * lit) + ',1)';
      c.shadowColor = '#37ffd0'; c.shadowBlur = 3 * M.gl * pulse;
      c.beginPath(); c.ellipse(0, 0, Math.max(0.6, rw), Math.max(0.35, rh), 0, 0, 7); c.fill();
      // a white-hot core, because a light with no hotter centre reads as paint
      c.fillStyle = 'rgba(235,255,250,' + (0.55 * lit).toFixed(2) + ')';
      c.beginPath(); c.ellipse(0, -rh * 0.15, rw * 0.45, Math.max(0.3, rh * 0.42), 0, 0, 7); c.fill();
      c.shadowBlur = 0;
      c.restore();
    }
    c.restore();
  }
  drawHeroSprite(c, run, evo) {
    if (typeof MEDIA_IMG === 'undefined' || !MEDIA_IMG.heroIdle || !MEDIA_IMG.heroRun
        || !MEDIA_IMG.heroJump || !MEDIA_IMG.heroAtk) return false;
    // sheet, frame count, cell size (uniform grids measured from the art)
    let key, n, cw, ch, fps, fr;
    if (this.swingVis) {
      key = 'heroAtk'; n = 6; cw = 96; ch = 48;
      const p = clamp(1 - this.swingVis.t / this.swingVis.t0, 0, 0.999);
      fr = Math.floor(p * n);
    } else if (!this.on) {
      key = 'heroJump'; n = 5; cw = 61; ch = 77;
      fr = this.vy < -220 ? 1 : this.vy < 60 ? 2 : this.vy < 420 ? 3 : 4;
    } else if (run) {
      key = 'heroRun'; n = 12; cw = 66; ch = 48;
      // Use the same distance-driven stride as CLAWBYTE. A fixed 16 fps
      // played a sprint at walking speed and kept cycling against a wall.
      fr = Math.floor((((this.stridePh || 0) % 4 + 4) % 4) / 4 * n);
    } else {
      key = 'heroIdle'; n = 4; cw = 38; ch = 48; fps = 7;
      fr = Math.floor(this.anim * fps) % n;
    }
    fr = clamp(fr | 0, 0, n - 1);
    const img = MEDIA_IMG[key];
    // draw standing on the feet (local origin), scaled to the play size
    const s = 1.2, dw = cw * s, dh = ch * s;
    c.imageSmoothingEnabled = false;
    // grounded frames sit on the floor; the jump sheet is taller, keep feet aligned
    c.drawImage(img, fr * cw, 0, cw, ch, -dw / 2, -dh + 3, dw, dh);
    c.imageSmoothingEnabled = true;
    if (evo >= 3) {                       // apex halo stays, drawn over the art
      c.strokeStyle = '#c8ffa0'; c.shadowColor = '#c8ffa0'; c.shadowBlur = 9; c.lineWidth = 2;
      c.beginPath(); c.arc(0, -dh + 16, 13, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.shadowBlur = 0;
    }
    return true;
  }
  drawHeroRig(c, P, bob, run, ph, spdK, evo) {
    if (this.drawHeroSprite(c, run, evo)) return;
    const gold = evo >= 3 ? '#e6c56f' : '#c79a4e', goldD = '#8a6f38';
    const crim = '#b23140', crimD = '#7c2430', skin = '#d9a97a', skinD = '#b8895f';
    const b4 = bob * 0.4;
    // --- flowing crimson cloak behind ---
    const cw = Math.sin(this.anim * 5) * (2 + spdK * 4) + (this.on ? 0 : 5);
    c.fillStyle = crimD;
    c.beginPath(); c.moveTo(-3, -30 + bob);
    c.quadraticCurveTo(-16 - spdK * 14, -18 + cw, -14 - spdK * 18, 0 + cw);
    c.quadraticCurveTo(-6, -6, -3, -14 + bob); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,150,120,0.22)'; c.lineWidth = 1.4; c.stroke();
    // --- legs (human, two-segment, bronze greaves + sandals) ---
    const legH = (hipX, phase, front) => {
      const hipY = -15 + bob * 0.3; let footX, footY, lift = 0;
      if (run) { footX = hipX + Math.sin(phase) * 8; lift = Math.max(0, -Math.cos(phase)) * 5; footY = -lift; }
      else if (!this.on) { footX = hipX + 3; footY = -3; }
      else { footX = hipX + 1; footY = 0; }
      const kx = (hipX + footX) / 2 + (front ? 2 : -1), ky = (hipY + footY) / 2;
      c.strokeStyle = front ? skin : skinD; c.lineWidth = 5; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(kx, ky); c.lineTo(footX, footY - 1); c.stroke();
      c.strokeStyle = front ? gold : goldD; c.lineWidth = 3;
      c.beginPath(); c.moveTo(kx, ky); c.lineTo(footX, footY - 1); c.stroke();
      c.fillStyle = goldD; c.fillRect(footX - 3, footY - 1, 8, 3);
    };
    legH(-5, ph + Math.PI, false); legH(5, ph, true);
    // --- pteruges (leather war-skirt strips) ---
    for (let i = -2; i <= 2; i++) {
      const sway = Math.sin(this.anim * 6 + i) * 1.5 + (run ? Math.sin(ph * 2) * 1 : 0);
      c.fillStyle = i % 2 ? '#8a5a34' : '#9c6a3e';
      c.beginPath(); c.moveTo(i * 4 - 2, -16 + b4); c.lineTo(i * 4 + 2, -16 + b4);
      c.lineTo(i * 4 + 2 + sway, -7); c.lineTo(i * 4 - 2 + sway, -7); c.closePath(); c.fill();
    }
    // --- back arm holding a round hoplite shield (hidden mid-swing) ---
    if (!this.swingVis) {
      c.fillStyle = gold;
      c.beginPath(); c.arc(-9, -19 + b4, 7.5, 0, 7); c.fill();
      c.strokeStyle = goldD; c.lineWidth = 1.5; c.beginPath(); c.arc(-9, -19 + b4, 7.5, 0, 7); c.stroke();
      c.fillStyle = crim; c.beginPath(); c.arc(-9, -19 + b4, 3, 0, 7); c.fill();
      c.fillStyle = goldD; c.beginPath(); c.arc(-9, -19 + b4, 1.2, 0, 7); c.fill();
    }
    // --- torso: crimson tunic under a shaded bronze breastplate ---
    const tg = c.createLinearGradient(0, -30, 0, -13);
    tg.addColorStop(0, crim); tg.addColorStop(1, crimD);
    c.fillStyle = tg; rr(c, -10, -30 + b4, 20, 18, 5); c.fill();
    const bpg = c.createLinearGradient(0, -30, 0, -15);
    bpg.addColorStop(0, '#f0dca0'); bpg.addColorStop(0.5, gold); bpg.addColorStop(1, goldD);
    c.fillStyle = bpg;
    c.beginPath(); c.moveTo(-9, -29 + b4); c.lineTo(9, -29 + b4); c.lineTo(8, -17 + b4);
    c.quadraticCurveTo(0, -13 + b4, -8, -17 + b4); c.closePath(); c.fill();
    c.strokeStyle = goldD; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -27 + b4); c.lineTo(0, -16 + b4); c.stroke();
    c.fillStyle = gold; c.beginPath(); c.arc(-8, -28 + b4, 4, 0, 7); c.arc(8, -28 + b4, 4, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,245,210,0.5)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-8, -28.5 + b4); c.lineTo(8, -28.5 + b4); c.stroke();
    // --- head: skin, helmet dome, nose-guard, flowing plume, an eye (emotion) ---
    const hy = -34 + bob;
    c.fillStyle = skin; c.fillRect(-2, -32 + b4, 6, 4);           // neck
    c.fillStyle = skin; rr(c, -1, hy - 8, 14, 13, 5); c.fill();   // face
    c.fillStyle = '#2a1e14'; c.fillRect(6, hy - 2, 3, 3);          // eye
    c.strokeStyle = '#2a1e14'; c.lineWidth = 1; c.beginPath(); c.moveTo(4.5, hy - 4); c.lineTo(9, hy - 3); c.stroke(); // brow
    c.fillStyle = gold; c.beginPath(); c.arc(6, hy - 3, 9, Math.PI, 0); c.fill(); // helmet dome
    c.fillRect(-3, hy - 4, 18, 3);
    c.fillStyle = goldD; c.fillRect(11, hy - 4, 2, 7);            // nose guard
    const pv = Math.sin(this.anim * 7) * 2 + (run ? Math.sin(ph * 2) * 1.5 : 0);
    c.fillStyle = crim;
    c.beginPath(); c.moveTo(3, hy - 11); c.quadraticCurveTo(-7, hy - 17, -11 - spdK * 4, hy - 7 + pv);
    c.quadraticCurveTo(-4, hy - 11, 3, hy - 8); c.closePath(); c.fill();
    if (evo >= 3) {
      c.strokeStyle = '#c8ffa0'; c.shadowColor = '#c8ffa0'; c.shadowBlur = 8; c.lineWidth = 2;
      c.beginPath(); c.arc(6, hy - 2, 11, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.shadowBlur = 0;
    }
    // --- front arm + LIVE SWORD (windup → sweep → follow-through on attack) ---
    let swAng;
    if (this.swingVis) {
      const sv = this.swingVis, p = 1 - sv.t / sv.t0;
      if (sv.combo === 2) swAng = -1.5 + p * 2.7;        // overhead finisher
      else if (sv.combo === 1) swAng = 1.0 - p * 1.9;    // rising cut
      else swAng = -0.9 + p * 1.9;                       // descending cut
    } else {
      swAng = -1.05 + Math.sin(this.anim * 2) * 0.07;    // ready stance, breathing
    }
    const shX = 6, shY = -26 + b4;
    const handX = shX + Math.cos(swAng) * 8, handY = shY + 6 + Math.sin(swAng) * 8;
    c.strokeStyle = skin; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(shX, shY); c.lineTo(handX, handY); c.stroke();
    c.strokeStyle = gold; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo((shX + handX) / 2, (shY + handY) / 2); c.lineTo(handX, handY); c.stroke();
    c.save(); c.translate(handX, handY); c.rotate(swAng + Math.PI / 2);
    c.fillStyle = goldD; c.fillRect(-1.6, -2, 3.2, 6); c.fillRect(-4.5, -2, 9, 2);  // hilt + guard
    const bl = 27, blg = c.createLinearGradient(0, -2, 0, -bl);
    blg.addColorStop(0, '#9aa7b8'); blg.addColorStop(0.5, '#eef3fa'); blg.addColorStop(1, '#ffffff');
    c.fillStyle = blg; c.shadowColor = this.swingVis ? '#ffffff' : 'rgba(0,0,0,0)'; c.shadowBlur = this.swingVis ? 8 : 0;
    c.beginPath(); c.moveTo(-2, -2); c.lineTo(-1.5, -bl + 3); c.lineTo(0, -bl); c.lineTo(1.5, -bl + 3); c.lineTo(2, -2); c.closePath(); c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(-0.4, -4); c.lineTo(0, -bl + 3); c.stroke();
    c.restore();
  }
  // Self-contained on purpose: the live rig's transform stack (turning,
  // squash-and-stretch, evolution scale) is built for a body still being
  // simulated, and death is a still frame in whatever facing she died
  // facing. Same anchor convention as the rest of draw() — feet-centre —
  // without the machinery that has nothing left to animate.
  drawDeath(c) {
    c.save();
    c.scale(HERO_SCREEN_SCALE, HERO_SCREEN_SCALE);
    c.translate(this.x + this.w / 2, this.y + this.h);
    const tfv = this.faceVis == null ? this.face : this.faceVis;
    c.scale(Math.sign(tfv) || this.face || 1, 1);
    const D = HERO_DEATH_STRIP;
    const deadT = (typeof G !== 'undefined' && G.deadT != null) ? G.deadT : 0;
    const elapsed = (D.total || 1.8) - deadT;
    const p = clamp(elapsed / (D.hold || 1.2), 0, 1) * (D.cells - 1);
    drawHeroMotionCell(this, c, D.key, p, D.cells, 0, 0, HERO_DH * (D.k || 1), false);
    if (typeof G !== 'undefined') G.heroDrawn = G.lastStrip;
    c.restore();
  }
  draw(c) {
    if (this.dead) { this.drawDeath(c); return; }
    if (typeof grapDraw === 'function') grapDraw(c, this);   // the claw's cable, behind her
    // (the i-frame flicker is applied by the CALLER as an alpha — see the player
    //  draw block in game.js. It used to `return` here, which is why she
    //  vanished outright on alternate frames instead of blinking.)
    const P = PAL[G.roomDef.zone];
    // THE WAKE: ribbons of light from where the dash began to where she is,
    // hot at her end and gone at the other; they thin and die after she stops
    if (this.dashFx) {
      const d = this.dashFx, k = 1 - d.t / d.T, len = Math.hypot(d.x1 - d.x0, d.y1 - d.y0);
      if (len > 8 && k > 0) {
        const nx = -d.uy, ny = d.ux;
        c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const off = (i - 2.5) * 9 + Math.sin(i * 12.9898) * 4, tail = 0.15 + ((i * 37) % 10) / 22;
          const ax = d.x0 + (d.x1 - d.x0) * tail * (1 - k) + nx * off, ay = d.y0 + (d.y1 - d.y0) * tail * (1 - k) + ny * off;
          const bx = d.x1 + nx * off * 0.7, by = d.y1 + ny * off * 0.7;
          const g = c.createLinearGradient(ax, ay, bx, by);
          g.addColorStop(0, 'rgba(120,150,255,0)'); g.addColorStop(0.55, 'rgba(110,235,255,' + (0.34 * k).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,' + (0.75 * k).toFixed(3) + ')');
          c.strokeStyle = g; c.lineWidth = (i % 2 ? 2.2 : 4) * (0.4 + 0.6 * k);
          c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
        }
        c.restore();
      }
    }
    for (const tr of this.trail) {
      // dash echoes: HER OWN OUTLINE, the cell she wore at that instant, as
      // light — white-hot when it is fresh, cooling through cyan to violet and
      // drifting back along the line as it dies
      const k = tr.t / (tr.t0 || 0.25);
      const col = k > 0.7 ? '#f2feff' : k > 0.38 ? '#62e6ff' : '#8f7dff';
      const o = tr.pose ? heroEchoCell(tr.pose, col) : null;
      c.save(); c.globalCompositeOperation = 'lighter';
      if (o) {
        c.globalAlpha = 0.1 + k * 0.55;
        c.translate(tr.x + this.w / 2, tr.y + this.h);
        c.scale(tr.face || 1, 1);
        c.drawImage(o, -HERO_ECHO.ox, -HERO_ECHO.oy);
        if (k > 0.7) { c.globalAlpha = (k - 0.7) * 1.6; c.drawImage(o, -HERO_ECHO.ox, -HERO_ECHO.oy); }   // the freshest one burns
      } else {
        // (her sheet is not here yet: a plain mote of light, never a stand-in body)
        c.globalAlpha = 0.2 + k * 0.3; c.fillStyle = P.glow;
        c.beginPath(); c.ellipse(tr.x + this.w / 2, tr.y + this.h * 0.45, 10, 22, 0, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // contact shadow — tightens and darkens as the hero nears the ground,
    // and LEANS AWAY FROM THE ROOM'S LIGHT: drawLights accumulates every
    // light near her into G._shadX, and the shadow is thrown up to 9px in
    // the opposite direction, slightly longer the harder it is pushed — a
    // shadow that answers the scene instead of a disc printed under her
    {
      const gy = shadowGroundY(this);
      if (gy !== null) {
        const air = clamp((gy - this.y - this.h) / 200, 0, 1);
        const throwX = (G._shadX || 0) * 9;
        // (owner, 2026-12-04: "Create shadow for both") sized to the body that is DRAWN — her collider is a third of
        // her drawn width, and a 14 px shadow under a 75 px cat did not read on the darker kingdoms
        const drawnW = Math.max(this.w * 0.6, 26 * (typeof playerVisK === 'function' ? playerVisK() : 1));
        contactShadow(c, this.x + this.w / 2 + throwX, gy,
          drawnW * (1 - air * 0.4) * (1 + Math.abs(throwX) * 0.03), 0.6 * (1 - air * 0.7));
      }
    }
    // where the paws finish this frame, recorded as they are drawn and read back
    // once the body's transform has been popped (see rakeMark / the swing block)
    this._rake = null;
    c.save();
    c.translate(this.x + this.w / 2, this.y + this.h);
    {
      const tfv = this.faceVis == null ? this.face : this.faceVis;
      c.scale((Math.sign(tfv) || this.face) * (0.86 + 0.14 * Math.abs(tfv)), 1);
    }
    const run = this.on && Math.abs(this.vx) > 40 && this.dashT <= 0;
    const sprintK = clamp((Math.abs(this.vx) - 120) / 240, 0, 1);   // 0→1 into a full sprint
    // the joint springs run on render time, not sim time: they smooth what the
    // eye actually receives, so they stay smooth at any frame rate
    {
      const nw = performance.now();
      this.rigDt = this._rigT ? Math.min((nw - this._rigT) / 1000, 0.1) : 1 / 60;
      this._rigT = nw;
    }
    // ninja stride: the faster she moves, the quicker and longer the cycle
    const ph = this.anim * (13 + sprintK * 7);
    const bob = run ? Math.sin(ph * 2) * (1.4 - sprintK * 0.9) : Math.sin(this.anim * 2.4) * 0.9;
    // --- squash & stretch: one signed, volume-conserving deformation ---
    let sy = 1, sx = 1;
    if (this.landT > 0 && Math.abs(this.vx) <= 34) {
      // landing: deep squash -> overshoot stretch -> settle (damped bounce,
      // pinned at the feet so the dome dips and rebounds)
      const l0 = this.land0 || 0.12, lk = 1 - this.landT / l0;
      const A = Math.abs(this.vx) > 12 ? 0.045 : (l0 > 0.15 ? 0.3 : 0.17);
      // cos crosses zero exactly at lk=1, so the settle never pops
      const w = A * Math.cos(lk * Math.PI * 1.5) * (1 - lk * 0.5);
      sy -= w; sx += w * 0.72;
    }
    if (this.pogoT > 0) {
      // pogo rebound: she stretches tall off the bounce, then settles
      const pk = this.pogoT / 0.18;
      sy += 0.22 * pk * pk; sx -= 0.13 * pk * pk;
    }
    if (this.takeoffT > 0 && this.landT <= 0) {
      // jump: 1-2 frames of anticipation coil, then a launch stretch
      const el = this.takeoff0 - this.takeoffT;
      if (this.takeoffCoil && el < 0.05) { sy -= 0.16; sx += 0.12; }
      else {
        const q = this.takeoffT / Math.max(0.01, this.takeoff0 - (this.takeoffCoil ? 0.05 : 0));
        sy += 0.18 * q; sx -= 0.1 * q;
      }
    }
    // ---- THE THREE POSES THE STATE SHEET CAUGHT MISSING -------------------
    // The full-state audit (tools/statesheet.cjs) put every state next to idle
    // and three of them were the same drawing: the Song, the beat after firing
    // an arm, and standing at one core. Each is a MECHANIC the body ignored.
    // The fixes live here, in the same carriage/rotation stage as every other
    // pose, so they compose with running, landing and the rest instead of
    // fighting them — and tests/hero.cjs now holds each one to the guardians'
    // silhouette law, so none of them can quietly become idle again.
    //
    // THE SONG: she stands INTO it — up on her toes, chest lifted, head back.
    // A note thrown at the sky, which is what the Song is in the fiction.
    const songK = this.songT > 0 ? clamp(this.songT / 0.5, 0, 1) : 0;
    // ARM FIRE: the shot has a beat of recoil. The body rocks back off the
    // firing line and settles as the cooldown runs out, so every arm reads as
    // having KICK even before its projectile is seen.
    const kick = this.armCD > 0 ? clamp(this.armCD / 0.3, 0, 1) : 0;
    // ONE CORE LEFT: she is hurt and it shows between fights — shoulders
    // dropped, carriage low, the run unaffected (a limp that slows the PLAYER
    // is punishing the state twice; this is body language, not a debuff).
    const lowK = (heroSlumps(this) && !run && this.dashT <= 0
                  && !this.swingVis && this.healT <= 0) ? 1 : 0;
    // AIRBORNE — the find that put this block under a harness: mid-air she
    // measured 0.92 IoU against standing still. A standing picture on a
    // parabola is exactly what NULLFANG's leap was convicted of, and she had
    // been doing it herself all along. The rise stretches her ALONG the jump
    // and tips her back off it; the fall compresses and pitches her INTO it,
    // reading forward the way anything falling with intent does. Blended by
    // vertical speed so the apex passes through neutral instead of popping.
    let airRot = 0;
    // THE BOOST POSE: the back jet is shoving her, so the body stretches hard
    // along the thrust and tips back against it — a rocket, not a dancer.
    if ((this.boostT || 0) > 0) {
      const bk = this.boostT / 0.3;
      sy += 0.20 * bk; sx -= 0.11 * bk;
      airRot = -0.16 * bk;
    } else if (!this.on && this.wallSlide === 0 && this.dashT <= 0 && this.flipT <= 0
        && this.landT <= 0 && this.hurtPoseT <= 0) {
      const vk = clamp(this.vy / 760, -1, 1);
      if (vk < 0) { sy += -vk * 0.13; sx -= -vk * 0.08; }   // the rise: drawn long
      else { sy -= vk * 0.05; sx += vk * 0.04; }            // the fall: gathered
      airRot = vk < 0 ? vk * 0.07 : vk * 0.12;              // back off it, then into it
    }
    // THE STRIDE HAS A VERTICAL, and the authored body had none at all.
    //
    // `bob` is computed thirty lines up and handed ONLY to drawHeroRig — the
    // procedural fallback that draws for a second before the sheet loads. The
    // PLATE path, which is what every player actually sees, translated
    // horizontally at a constant height while two pictures alternated. A
    // running body's centre of mass rises and falls once per step; hers did not
    // move at all, and a figure that holds one height while its picture flips
    // is a cut-out sliding along the floor. That is most of what "the movement
    // is horrible" is pointing at.
    //
    // IN PHASE WITH THE PLATE, which is the half that has to be right. The cell
    // swaps on floor(anim * F), so every integer of that product is a FOOTFALL:
    // the body is lowest there and highest between. Driving this off any other
    // clock — including the rig's own `ph`, which runs at a different rate —
    // puts the rise on the wrong foot and reads worse than no rise at all.
    //
    // Suppressed under G.artProbe with every other ground-anchored effect:
    // tests/artbible.cjs measures her soles against the floor, and a body
    // legitimately mid-stride is not the frame that question is asking about.
    const usePlate = !(typeof isHero === 'function' && isHero())
      && typeof MEDIA_IMG !== 'undefined' && !!MEDIA_IMG.heroStates;
    let stepLift = 0;
    const authoredGait = usePlate && this.on && Math.abs(this.vx) > 12
      && !!MEDIA_RAW[(Math.abs(this.vx) > HERO_RUN_VX ? HERO_GAIT.run : HERO_GAIT.walk).key];
    if (usePlate && !authoredGait && this.on && Math.abs(this.vx) > 12 && this.dashT <= 0
        && !this.swingVis && this.landT <= 0 && this.skidT <= 0
        && this.hurtPoseT <= 0 && !(typeof G !== 'undefined' && G.artProbe)) {
      const sp = this.stridePh || 0;
      const lift = Math.abs(Math.sin(Math.PI * sp));     // 0 at contact, 1 between
      stepLift = -lift * (run ? 1.6 + sprintK * 1.8 : 1.3);
      // ...AND THE FOOT LANDS. A short compression at contact, gone by mid
      // stride — the weight arriving, which is the other half of a step. Volume
      // conserving like every other deformation in this block, so she squashes
      // rather than shrinking.
      const hit = Math.pow(1 - lift, 5) * (run ? 0.05 : 0.03);
      sy -= hit; sx += hit * 0.7;
    }
    const cr = (this.skidT > 0 ? 0.2 : (this.wallSlide !== 0 ? 0.1 : 0))
             + (run && !authoredGait ? sprintK * 0.12 : 0)                           // low, coiled sprint carriage
             - songK * 0.08                                        // the Song: drawn UP, not down
             + lowK * 0.11;                                        // one core: sagging carriage
    // recorded so tests/gait.cjs can check the PHASE rather than trust it: a
    // bob that is out of step with the footfall is worse than none, and that
    // is not something a still frame or a reading of this file would show.
    //
    // AND THE PHASE IS CAUGHT HERE, NOT SAMPLED FROM OUTSIDE. The cell swaps
    // roughly every third frame, so a harness reading one frame in one can miss
    // the crossing by most of a step and report a correct bob as inverted —
    // which is exactly what it did. This sees every frame: the worst |lift|
    // ever observed ON a cell change. Zero is right; anything near the
    // amplitude means the two clocks have drifted apart.
    this._stepLift = stepLift;
    this._authoredGait = authoredGait;
    if (usePlate) {
      const gc = this.heroState(run);
      if (gc !== this._gaitCell) {
        this._gaitCell = gc;
        if (/^walk_/.test(gc)) this._swapLift = Math.max(this._swapLift || 0, Math.abs(stepLift));
      }
    }
    if (stepLift) c.translate(0, stepLift);                         // the step's own rise and fall
    if (this.wallSlide !== 0) c.translate(2.5, 0);                  // body pressed INTO the wall
    if (kick > 0) c.translate(-2.6 * kick, 0);                      // rocked off the firing line
    // The authored stride already contains its recoil and posture.
    c.rotate((authoredGait ? 0 : this.lean) + (this.skidT > 0 ? -0.14 : 0) + (this.wallSlide !== 0 ? 0.1 : 0)
             + (run && !authoredGait ? sprintK * 0.3 : 0)
             + (this.hurtPoseT > 0 ? -0.3 * (this.hurtPoseT / 0.3) : 0)  // thrown back, off balance
             + airRot                                       // the leap's own pitch
             - songK * 0.13                                        // head and chest thrown back to sing
             - kick * 0.09                                         // recoil rocks her heels-back
             + lowK * 0.07                                         // one core: hunched forward
             + (this.idleT > 0.9 ? Math.sin(this.idleT * 0.9) * 0.022 : 0)); // idle weight shift
    // THE FRAME THE CUT LIVES IN, captured here and not one line later. Below
    // this point the transform stops describing where she IS and starts
    // describing what her body is DOING to itself: the spiral of the double
    // jump, the landing squash, the evolution scale. A mark left in the air
    // takes part in none of that. Marked here, the cut always hangs on the side
    // she is facing — mid-pirouette the arm may be anywhere, but the swipe is
    // still thrown forward, which is the thing the player is reading.
    // (only while a swing is alive — getTransform allocates, and the loop is
    // meant to stay allocation-light)
    if (this.swingVis) this._rakeM = c.getTransform();
    if (this.flipT > 0) {
      // THE SPIRAL: the double jump is a ninja pirouette about her own
      // VERTICAL axis — head to toe through the middle of the body — not a
      // cartwheel. Two eased twists; the silhouette slims through each
      // profile pass and mirrors on the far side, so the spin reads as a
      // body turning in place, with a whisker of axis wobble for style.
      // IT USED TO SPIN TOO FAST TO SEE. Two full twists inside half a second
      // is eight profile passes, one every four frames, each squeezed to 22%
      // of her width — the eye gets a strobe, not a pirouette, and no amount of
      // extra artwork would have fixed a rotation running faster than the
      // display can show it. One turn now, never narrower than a third of her
      // width, and the smear below fills in the frames the screen cannot.
      const k = 1 - this.flipT / FLIP_DUR;
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const th = e * Math.PI * 2;                  // one full twist
      // MOTION BLUR, which is what "more frames" actually means here: the
      // silhouette is stamped at the phases she passed through between this
      // frame and the last, so the turn reads continuous instead of stepped.
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let g = 1; g <= 3; g++) {
        const kb = Math.max(0, k - g * 0.055);
        const eb = kb < 0.5 ? 2 * kb * kb : 1 - Math.pow(-2 * kb + 2, 2) / 2;
        const tb = eb * Math.PI * 2, fb = Math.cos(tb);
        c.save();
        c.scale((fb < 0 ? -1 : 1) * Math.max(0.52, Math.abs(fb)), 1);
        c.rotate(Math.sin(tb) * 0.19);
        c.globalAlpha = 0.22 - g * 0.05;
        c.fillStyle = P.glow;
        rr(c, -13, -25, 26, 19, 9); c.fill();                    // body
        c.beginPath(); c.arc(2, -33, 10.5, 0, 7); c.fill();      // head
        c.beginPath(); c.moveTo(-7, -39); c.lineTo(-3, -49); c.lineTo(2, -40); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(5, -40); c.lineTo(9, -49); c.lineTo(13, -39); c.closePath(); c.fill();
        c.restore();
      }
      c.restore();
      c.globalAlpha = 1;
      // SHE FOLDED LIKE PAPER, and a flat scale on x is exactly why: squeezing a
      // drawing to a third of its width does not turn a body, it closes a book.
      // Nothing about the figure got thicker as it turned edge-on, because a
      // sheet has no thickness to show.
      //
      // A real body seen edge-on is still a body — narrower, but not gone, and
      // its EDGE is what you see. So the squeeze stops at 0.52 rather than 0.33
      // (a robot cat has depth: shoulders, a chest, a pack), the figure leans
      // into the turn instead of staying bolt upright, and it lifts slightly at
      // the profile pass the way a spinning thing does when it is not on a
      // spit. Same one turn, same timing — it just has a third dimension now.
      const fx = Math.cos(th);
      const edge = 1 - Math.abs(fx);                 // 0 face-on, 1 edge-on
      c.scale((fx < 0 ? -1 : 1) * Math.max(0.52, Math.abs(fx)), 1 + edge * 0.06);
      c.rotate(Math.sin(th) * 0.19);
      c.translate(0, -edge * 1.6);
    }
    c.scale(sx, sy * (1 - cr));
    // evolution: the frame grows with each power milestone (visual only — hitbox unchanged)
    const evo = typeof evoTier === 'function' ? evoTier() : 0;
    // ...on top of a base presence scale (owner, from his phone: "my hero is
    // so small... increase by twenty to thirty percent"). Visual only, feet
    // anchored at the origin, hitbox untouched — the same contract as the
    // evolution growth, so she is easier to hit exactly never.
    const VIS = PLAYER_VIS;
    c.scale(VIS * (1 + evo * 0.07), VIS * (1 + evo * 0.07));
    const hero = typeof isHero === 'function' && isHero();
    const spdK = Math.min(1, Math.abs(this.vx) / 360);
    if (evo >= 3) {
      // apex aura — raw power radiating off the body
      c.save(); c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.14 + Math.sin(this.anim * 3.2) * 0.05;
      const ag = c.createRadialGradient(0, -16, 6, 0, -16, 42);
      ag.addColorStop(0, hero ? '#ffd98a' : P.glow); ag.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = ag; c.beginPath(); c.arc(0, -16, 42, 0, 7); c.fill();
      c.restore(); c.globalAlpha = 1;
    }
    if (hero) {
      this.drawHeroRig(c, P, bob, run, ph, spdK, evo);
    } else {
    // HER BODY, authored or drawn. drawRoboPlate() puts the authored plate for
    // the current state on screen and returns true; everything guarded below is
    // the procedural body, which now runs only until the sheet loads (and
    // forever, unchanged, if it never does).
    //
    // The guard stops at the thruster jets on purpose. The plates carry her
    // shell, head, ears, visor, limbs AND her scarf — so the procedural scarf
    // must not run over them, or she wears two. The jets are additive light
    // fired from the body rather than part of it (§0.0), they respond to state
    // the art cannot know, and they are the same in both paths, so they sit
    // OUTSIDE the guard and draw either way.
    // (the cell that draws her this frame is remembered — whichever drawer it
    // came through, a stride or a swing — so a dash can leave HER behind it)
    HERO_ECHO.rec = true; HERO_ECHO.last = null;
    const _plate = this.drawRoboPlate(c, run);
    HERO_ECHO.rec = false; this._echoPose = HERO_ECHO.last;
    // the hide shirt is worn ON her body, over this very cell (js/sewer.js)
    if (_plate && typeof swShirtOverlay === 'function') swShirtOverlay(c, this._echoPose);
    if (!_plate) {
    if (hero && evo >= 2) {
      // crimson war-cloak flowing behind
      const cwv = Math.sin(this.anim * 5) * (2 + spdK * 4);
      c.fillStyle = evo >= 3 ? '#8a1f2e' : '#7c2430';
      c.beginPath(); c.moveTo(-2, -27 + bob);
      c.quadraticCurveTo(-18 - spdK * 12, -20 + cwv, -16 - spdK * 16, -2 + cwv);
      c.quadraticCurveTo(-8, -8, -4, -12 + bob);
      c.closePath(); c.fill();
      if (!this.swingVis) {
        // round shield slung on the back
        c.fillStyle = evo >= 3 ? '#e6c56f' : '#b8934c';
        c.beginPath(); c.arc(-10, -18 + bob * 0.4, 8, 0, 7); c.fill();
        c.strokeStyle = '#8a6f38'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(-10, -18 + bob * 0.4, 8, 0, 7); c.stroke();
        c.fillStyle = '#8a6f38'; c.beginPath(); c.arc(-10, -18 + bob * 0.4, 2.5, 0, 7); c.fill();
      }
    }
    {
      // scarf — the 4-segment spring chain, rendered as a tapering ribbon.
      // The angles live in update(); here we just walk the chain backward.
      let sx0 = 0, sy0 = -22.5 + bob;   // knotted at the neck, under the big head
      const seg = [[sx0, sy0]];
      for (let i = 0; i < 4; i++) {
        const L = 7 + spdK * 3.5 + (this.on ? 0 : 1.5);
        sx0 -= Math.cos(this.scarfA[i]) * L; sy0 -= Math.sin(this.scarfA[i]) * L;
        seg.push([sx0, sy0]);
      }
      c.lineCap = 'round'; c.lineJoin = 'round';
      // dark fold under, bright cloth over — reads as a folded ribbon
      c.strokeStyle = '#b91c1c';
      c.beginPath(); c.moveTo(seg[0][0], seg[0][1] + 2.2);
      for (let i = 1; i <= 4; i++) c.lineTo(seg[i][0], seg[i][1] + 2.2 - i * 0.3);
      c.lineWidth = 4.6; c.stroke();
      c.strokeStyle = '#e63946';
      c.beginPath(); c.moveTo(seg[0][0], seg[0][1]);
      for (let i = 1; i <= 4; i++) c.lineTo(seg[i][0], seg[i][1]);
      c.lineWidth = 3.6; c.stroke();
      // split tip — the scarf ends in two tails that flutter apart
      c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(seg[3][0], seg[3][1]);
      c.lineTo(seg[4][0] - 1, seg[4][1] + 4 + Math.sin(this.anim * 11) * 2); c.stroke();
    }
    if (!hero) {
      // tail — energy conduit on the 3-segment spring chain: it lags a turn,
      // streams back at a sprint and flags upward in a fall
      let tx0 = -11, ty0 = -10;
      const tp = [[tx0, ty0]];
      for (let i = 0; i < 3; i++) {
        const L = 8.5 - i * 0.5;
        tx0 -= Math.cos(this.tailA[i]) * L; ty0 -= Math.sin(this.tailA[i]) * L;
        tp.push([tx0, ty0]);
      }
      c.strokeStyle = '#cfd8e6'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(tp[0][0], tp[0][1]);
      for (let i = 1; i <= 3; i++) c.lineTo(tp[i][0], tp[i][1]);
      c.stroke();
      c.strokeStyle = P.glow; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(tp[0][0] - 1.5, tp[0][1] - 2.5);
      for (let i = 1; i <= 3; i++) c.lineTo(tp[i][0] + 0.5, tp[i][1] + 1);
      c.stroke();
      c.fillStyle = P.glow; c.beginPath(); c.arc(tp[3][0], tp[3][1], 2.6, 0, 7); c.fill();
    }
    // segmented digitigrade legs with glowing joints
    const leg = (hipX, phase, front) => {
      const hipY = -9 + bob * 0.3;
      let fx, fy, lift = 0, knee = 0;
      if (this.hurtPoseT > 0) {
        // knockback flail: both legs thrown forward, kicking at nothing
        fx = hipX + (front ? 7 : 4.5) + Math.sin(this.anim * 34 + (front ? 0 : 2.1)) * 2.5;
        fy = -6 - Math.max(0, Math.sin(this.anim * 30 + (front ? 1.2 : 3))) * 3;
      } else if (run) {
        // stride reaches further and the knee drives higher the faster she goes
        const reach = 7.5 + sprintK * 7;
        fx = hipX + Math.sin(phase) * reach;
        lift = Math.max(0, -Math.cos(phase)) * (4.5 + sprintK * 7);
        fy = -lift;
        knee = Math.max(0, -Math.cos(phase)) * sprintK * 5;   // tucked knee on recovery
      } else if (!this.on) { fx = hipX + 2.5; fy = -4; }
      else { fx = hipX + 1; fy = 0; }
      // the foot is springed too, so leaving the ground, landing, and dropping
      // out of a run all BEND the leg through the change instead of cutting to
      // the new pose. Stiff enough that a running stride still lands on beat.
      const lk = front ? 'legF' : 'legB';
      fx = rigStep(this, lk + 'x', fx, run ? 2600 : 520, this.rigDt);
      fy = rigStep(this, lk + 'y', fy, run ? 2600 : 520, this.rigDt);
      const kx = (hipX + fx) / 2 - 3.5 - lift * 0.3 + knee, ky = (hipY + fy) / 2 - 1 - knee * 0.5;
      // short, stubby limbs — spec §1.1: chubby means the legs stay little
      c.strokeStyle = front ? '#aab6c6' : '#7f8b9c'; c.lineWidth = 4.2; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(kx, ky); c.lineTo(fx, fy - 1); c.stroke();
      c.fillStyle = front ? '#cfd8e6' : '#93a0b2';
      // the foot points on push-off instead of staying flat
      c.save(); c.translate(fx, fy - 1); c.rotate(run ? Math.cos(phase) * 0.5 * sprintK : 0);
      c.fillRect(-3, -1.2, 7, 3.2); c.restore();
      c.fillStyle = P.glow;
      c.beginPath(); c.arc(hipX, hipY, 1.9, 0, 7); c.arc(kx, ky, 1.5, 0, 7); c.fill();
      // dust kicks off the back foot at full tilt
      if (run && sprintK > 0.4 && front && Math.cos(phase) > 0.85 && chance(0.5))
        addPart(this.x + this.w / 2 - this.face * 8, this.y + this.h - 1,
                -this.face * rnd(50, 130), rnd(-60, -14), 0.32, '#9fb8c8', 2.4, 500);
    };
    // Rear arm. It used to appear the instant she crossed into a sprint and
    // vanish the instant she dropped out of one — a whole limb popping in and
    // out of the silhouette. It is always there now, and it SWINGS between
    // tucked and trailing, so the ninja-run builds instead of switching on.
    {
      const trail = clamp((sprintK - 0.1) / 0.6, 0, 1);
      const bTgt = (run ? 1.25 : 1.5) + trail * 1.6 - Math.sin(ph) * (0.1 + trail * 0.16);
      const bAng = rigAng(this, 'armB', bTgt, 200, this.rigDt);
      // it has to reach PAST the back of the torso to be seen at all — a
      // trailing arm that stops inside the silhouette is a trailing arm nobody
      // ever saw. At rest it stays short and the body hides it, which is right
      // for a side view; the sprint is what swings it out.
      const bLen = rigStep(this, 'armBL', 10 + trail * 6, 180, this.rigDt);
      const bx2 = -9, by2 = -19 + bob * 0.4;
      const bhx = bx2 + Math.cos(bAng) * bLen, bhy = by2 + Math.sin(bAng) * bLen;
      const bEl = rigIK(bx2, by2, bhx, bhy, Math.max(5.6, bLen * 0.58), Math.max(5.6, bLen * 0.58), -1);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.strokeStyle = 'rgba(32,41,54,0.85)'; c.lineWidth = 4.6;
      c.beginPath(); c.moveTo(bx2, by2); c.lineTo(bEl.x, bEl.y); c.lineTo(bhx, bhy); c.stroke();
      c.strokeStyle = '#6d7a8c'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(bx2, by2); c.lineTo(bEl.x, bEl.y); c.lineTo(bhx, bhy); c.stroke();
      c.fillStyle = 'rgba(32,41,54,0.85)'; c.beginPath(); c.ellipse(bhx, bhy, 3.1, 2.7, 0, 0, 7); c.fill();
      c.fillStyle = '#8d9aac'; c.beginPath(); c.ellipse(bhx, bhy, 2.3, 1.9, 0, 0, 7); c.fill();
    }
    // speed smear behind her at full sprint
    if (run && sprintK > 0.5) {
      c.save(); c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.1 * sprintK;
      c.fillStyle = P.glow;
      for (let k = 1; k <= 2; k++) rr(c, -13 - k * 7, -24 + bob * 0.4, 26, 20, 7), c.fill();
      c.restore(); c.globalAlpha = 1;
    }
    leg(-7, ph + Math.PI, false); leg(6, ph, true);
    // EMPOWERED halo — violet Feral Claws (cat) / golden Wrath of Olympus (hero)
    if (this.clawT > 0) {
      const divine = hero;
      c.save(); c.globalCompositeOperation = 'lighter';
      const pulse = 0.7 + Math.sin(this.anim * 7) * 0.3;
      const fade = Math.min(1, this.clawT / 1.2);              // dims as it expires
      const hg = c.createRadialGradient(0, -16, 4, 0, -16, 40);
      if (divine) {
        hg.addColorStop(0, 'rgba(255,225,140,0.5)');
        hg.addColorStop(0.5, 'rgba(255,180,60,0.3)');
        hg.addColorStop(1, 'rgba(255,180,60,0)');
      } else {
        hg.addColorStop(0, 'rgba(160,80,255,0.45)');
        hg.addColorStop(0.5, 'rgba(122,31,208,0.3)');
        hg.addColorStop(1, 'rgba(122,31,208,0)');
      }
      c.globalAlpha = (0.5 + pulse * 0.4) * fade;
      c.fillStyle = hg; c.beginPath(); c.arc(0, -16, 40, 0, 7); c.fill();
      // orbiting halo ring — a crown of light / a laurel of divine favour
      c.globalAlpha = (0.45 + pulse * 0.35) * fade;
      c.strokeStyle = divine ? '#ffd76a' : '#e0a0ff'; c.lineWidth = 2.2;
      c.beginPath(); c.ellipse(0, -42, 16, 5, Math.sin(this.anim * 1.6) * 0.25, 0, 7); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(0, -42, 16, 5, Math.sin(this.anim * 1.6) * 0.25, 0.6, 3.1); c.stroke();
      if (divine) {
        // static arcs crawling over the champion — the storm clings to him
        c.globalAlpha = fade * (0.5 + Math.sin(this.anim * 19) * 0.4);
        c.strokeStyle = '#fff6c0'; c.lineWidth = 1.3; c.lineCap = 'round';
        for (let k = 0; k < 2; k++) {
          const sx2 = rnd(-11, 11), sy2 = rnd(-32, -6);
          c.beginPath(); c.moveTo(sx2, sy2);
          c.lineTo(sx2 + rnd(-6, 6), sy2 + rnd(5, 11));
          c.lineTo(sx2 + rnd(-8, 8), sy2 + rnd(12, 20));
          c.stroke();
        }
      }
      c.restore(); c.globalAlpha = 1;
    }
    // volt-blade sheathed on the back (hidden mid-swing — it's in the paw)
    if (!this.swingVis && this.clawT <= 0) {
      c.save(); c.translate(-11, -19 + bob * 0.4); c.rotate(-1.0);
      c.fillStyle = '#8892a2'; c.fillRect(-2, 0, 4, 8);
      c.fillStyle = '#5c6678'; c.fillRect(-4.5, -1, 9, 3);
      const bg = c.createLinearGradient(0, -26, 0, 0);
      bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, P.glow);
      c.fillStyle = bg; c.shadowColor = P.glow; c.shadowBlur = 9;
      c.beginPath(); c.moveTo(-1.8, -2); c.lineTo(-1.8, -22); c.lineTo(0, -27); c.lineTo(1.8, -22); c.lineTo(1.8, -2); c.closePath(); c.fill();
      c.shadowBlur = 0; c.restore();
      if (!hero && evo >= 2) {
        // second volt-blade — crossed sheaths, war-ready
        c.save(); c.translate(-5, -18 + bob * 0.4); c.rotate(-1.35);
        c.fillStyle = '#8892a2'; c.fillRect(-1.6, 0, 3.2, 6);
        c.fillStyle = '#5c6678'; c.fillRect(-3.5, -1, 7, 2.6);
        c.fillStyle = evo >= 3 ? '#ffd76a' : P.glow; c.shadowColor = c.fillStyle; c.shadowBlur = 7;
        c.beginPath(); c.moveTo(-1.4, -2); c.lineTo(-1.4, -17); c.lineTo(0, -21); c.lineTo(1.4, -17); c.lineTo(1.4, -2); c.closePath(); c.fill();
        c.shadowBlur = 0; c.restore();
      }
    }
    // ---- THE FAR FORELEG -------------------------------------------------
    // SHE HAD ONE ARM. The rear arm was only ever drawn while it was throwing
    // the second beat of a combo — every other frame of the game, standing,
    // walking, running, jumping, she was a one-armed cat, and at the size she
    // is played that does not read as "the far arm is hidden behind her", it
    // reads as a missing limb.
    //
    // It lives HERE, before the shell, because that is what makes it the far
    // arm: drawn behind the body and darker, so the near arm crossing the
    // belly still wins the eye. Its swing is the near arm's in antiphase — the
    // opposite foreleg, which is what a walk actually is — and it is deliberately
    // held closer to the body, since a rear limb that reaches as far forward as
    // the front one stops reading as depth and starts reading as a second cat.
    //
    // AND IT HAS TO CLEAR THE SILHOUETTE. Mounted on the near side and aimed
    // forward like the front arm, it is drawn every frame and hidden by the
    // belly in all of them — which is exactly the bug it was added to fix,
    // committed twice. It is mounted on the BACK edge of the chest and hangs
    // down the far side, so the paw shows past the body's outline: a limb you
    // can see is a limb, and one you cannot is nothing.
    if (!hero) {
      // SHE IS DRAWN ALMOST FRONT-ON — one visor, two eyes, both ears — so the
      // far arm is not a limb hiding behind a profile, it is the other arm, and
      // it belongs on the other shoulder doing the mirror of what this one does.
      // Hung down the back edge instead, it spent every frame inside the belly:
      // present in the code, absent from the screen, which is the same bug.
      const fsX = -10, fsY = -19.5 + bob * 0.4;
      const MIR = Math.PI;                                  // pi - a mirrors an angle
      let fAng, fReach;
      if (this.hurtPoseT > 0) {
        fAng = MIR + 1.9 - Math.sin(this.anim * 30) * 0.75; fReach = 11.5;
      } else if (this.wallSlide !== 0) {
        fAng = MIR + 0.55; fReach = 11;                     // reaching away from the wall
      } else if (run && sprintK > 0.25) {
        fAng = MIR - 1.35 - sprintK * 0.5 + Math.sin(ph) * 0.12;
        fReach = 13 + sprintK * 3;
      } else if (!this.onGround) {
        fAng = MIR - 0.62; fReach = 11.5;                   // tucked in the air
      } else {
        const sw = run ? Math.sin(ph) : 0;                  // ANTIPHASE to the near arm
        fAng = MIR - 0.72 - sw * 0.26 - Math.sin(this.anim * 2 + 1.1) * 0.05;
        fReach = 12.6 + sw * 1.1;
      }
      fAng = rigAng(this, 'armFA', fAng, 260, this.rigDt);
      fReach = rigStep(this, 'armFR', fReach, 200, this.rigDt);
      const fhx = fsX + Math.cos(fAng) * fReach, fhy = fsY + Math.sin(fAng) * fReach;
      const fbone = Math.max(6.6, fReach * 0.56);
      const fel = rigIK(fsX, fsY, fhx, fhy, fbone, fbone, -1);
      armBones(c, fsX, fsY, fel.x, fel.y, fhx, fhy, true, null);
      armPaw(c, fhx, fhy, fAng, 1, true);
    }
    // body — the CHUBBY ceramic shell (spec §1.1): rounded, bottom-heavy,
    // wider at the hips than the chest. A pear, not a box.
    const by0 = -24 + bob * 0.4;
    // WHY SHE READ FLAT. This gradient ran straight down — top-to-bottom, its
    // axis CONCENTRIC with the outline — which is pillow shading: light bleeds
    // in evenly from the edge and the form has no direction, so it reads as a
    // sticker of a body rather than a body. Every value also sat in the light
    // half (white, bone, pale grey, with the dark stop only touching the last
    // pixel row), and a shape with no shadow side cannot be round.
    //
    // The light is committed now: upper-left, front-side-top, the same key that
    // lights the guardians. The gradient axis runs DIAGONALLY ACROSS the shell,
    // so there is a lit cheek and a shaded cheek, and it carries a real ramp —
    // hue-shifted rather than mixed with grey: warm bone in the light, cool
    // violet-slate in the shadow, because a shadow takes its colour from the
    // sky and a highlight from the lamp.
    const grad = c.createLinearGradient(-13, by0 - 2, 13, by0 + 19);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.26, '#f6f2e6');      // warm light
    grad.addColorStop(0.52, '#cbd0da');      // the turn
    grad.addColorStop(0.78, '#8b93ab');      // terminator
    grad.addColorStop(1, '#5d6480');         // cool core shadow
    c.fillStyle = grad;
    const belly = () => {
      c.beginPath();
      c.moveTo(-10, by0 + 1);
      c.quadraticCurveTo(-17, by0 + 9, -14.5, by0 + 16);
      c.quadraticCurveTo(-8, by0 + 20.5, 0, by0 + 20.5);
      c.quadraticCurveTo(8, by0 + 20.5, 14.5, by0 + 16);
      c.quadraticCurveTo(17, by0 + 9, 10, by0 + 1);
      c.quadraticCurveTo(0, by0 - 2.5, -10, by0 + 1);
      c.closePath();
    };
    belly(); c.fill();
    // Everything below is clipped to the shell, so shading stays ON the form.
    c.save(); belly(); c.clip();
    // CORE SHADOW. The darkest band on a round object is not its edge — it is
    // just inside the edge on the shaded side, because the very rim picks up
    // bounce. Without this a gradient still reads as a disc; with it the shell
    // turns away from you.
    const core = c.createRadialGradient(-5, by0 + 6, 3, -1, by0 + 10, 24);
    core.addColorStop(0, 'rgba(60,70,95,0)');
    core.addColorStop(0.62, 'rgba(58,68,92,0)');
    core.addColorStop(0.88, 'rgba(52,60,84,0.5)');
    core.addColorStop(1, 'rgba(70,80,104,0.22)');   // bounce lifts the last rim
    c.fillStyle = core; c.fillRect(-20, by0 - 4, 40, 28);
    // ambient occlusion pooling under the round belly
    const ao2 = c.createLinearGradient(0, by0 + 10, 0, by0 + 21);
    ao2.addColorStop(0, 'rgba(60,75,95,0)'); ao2.addColorStop(1, 'rgba(45,58,75,0.5)');
    c.fillStyle = ao2; c.fillRect(-20, by0 - 4, 40, 28);
    // CAST SHADOW FROM THE HEAD. The single strongest cue that two parts are at
    // different depths, and it was missing entirely — the head simply sat in
    // front of the chest touching nothing. A big round head above a chest puts
    // a soft crescent across the top of it, offset to the shadow side.
    const hcast = c.createRadialGradient(3, by0 - 8, 4, 3, by0 - 6, 20);
    hcast.addColorStop(0, 'rgba(40,48,70,0.5)');
    hcast.addColorStop(0.7, 'rgba(40,48,70,0.22)');
    hcast.addColorStop(1, 'rgba(40,48,70,0)');
    c.fillStyle = hcast; c.fillRect(-20, by0 - 4, 40, 20);
    c.restore();
    // SPECULAR, SEGMENTED. A rim stroked around the whole outline is the glass
    // dome error — it reads as a transparent bubble. This is a short arc on the
    // lit side only, fading to nothing at both ends.
    const spec = c.createLinearGradient(-14, by0 + 2, -6, by0 + 14);
    spec.addColorStop(0, 'rgba(255,255,255,0)');
    spec.addColorStop(0.42, 'rgba(255,255,255,0.92)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    c.strokeStyle = spec; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-8, by0 + 1.5); c.quadraticCurveTo(-14, by0 + 4, -14.5, by0 + 12); c.stroke();
    // and a COOL BACK-RIM on the shadow side, which is what actually lifts her
    // off a dark background — the guardians all have one and she had none
    const brim = c.createLinearGradient(9, by0 + 3, 15, by0 + 15);
    brim.addColorStop(0, 'rgba(150,205,255,0)');
    brim.addColorStop(0.45, 'rgba(150,205,255,0.5)');
    brim.addColorStop(1, 'rgba(150,205,255,0)');
    c.strokeStyle = brim; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(10, by0 + 1.5); c.quadraticCurveTo(16.4, by0 + 5, 14.6, by0 + 15); c.stroke();
    c.strokeStyle = 'rgba(74,86,106,0.9)'; c.lineWidth = 1.2; belly(); c.stroke();
    // evolution gear on the torso
    if (!hero && evo >= 1) {
      // shoulder pauldron riding the back of the shell
      c.fillStyle = evo >= 3 ? '#4a5668' : '#68758a';
      rr(c, -16, -25 + bob * 0.4, 11, 6, 3); c.fill();
      c.strokeStyle = evo >= 3 ? '#ffd76a' : '#93a0b2'; c.lineWidth = 1;
      rr(c, -16, -25 + bob * 0.4, 11, 6, 3); c.stroke();
    }
    if (!hero && evo >= 2) {
      // armored belly plate
      c.fillStyle = 'rgba(90,104,124,0.85)';
      rr(c, -10, -20 + bob * 0.4, 14, 8, 4); c.fill();
      c.strokeStyle = evo >= 3 ? '#ffd76a' : 'rgba(150,165,185,0.8)'; c.lineWidth = 1;
      rr(c, -10, -20 + bob * 0.4, 14, 8, 4); c.stroke();
    }
    if (hero && evo >= 1) {
      // hammered bronze breastplate (gold at apex)
      c.fillStyle = evo >= 3 ? '#e6c56f' : '#b8934c';
      rr(c, -11, -23 + bob * 0.4, 21, 12, 5); c.fill();
      c.strokeStyle = '#8a6f38'; c.lineWidth = 1;
      rr(c, -11, -23 + bob * 0.4, 21, 12, 5); c.stroke();
      c.beginPath(); c.moveTo(-1, -21 + bob * 0.4); c.lineTo(-1, -13 + bob * 0.4); c.stroke();
    }
    // chest light + gold power socket (spec: upgrade sockets are gold)
    c.fillStyle = P.glow; c.shadowColor = P.glow; c.shadowBlur = 8;
    c.beginPath(); c.arc(7, -15 + bob * 0.4, 2.6, 0, 7); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#ffd76a'; c.shadowColor = '#ffd76a'; c.shadowBlur = 5;
    c.beginPath(); c.arc(-11.5, -18 + bob * 0.4, 1.8, 0, 7); c.fill(); c.shadowBlur = 0;
    c.strokeStyle = '#8a6f38'; c.lineWidth = 0.8;
    c.beginPath(); c.arc(-11.5, -18 + bob * 0.4, 2.6, 0, 7); c.stroke();
    // head — the OVERSIZED dome (spec §1.1: head is 40% of her): this is
    // what makes the silhouette read CAT at 36px. In the stride it bobs in
    // COUNTER-PHASE to the body — the dome stays level-ish while the hips pump
    const hy = -30 + (run ? -bob * 0.6 : bob);
    // The dome, lit by the same lamp as the shell — upper-left, gradient axis
    // running diagonally ACROSS the form. Straight down the outline was the
    // pillow-shading tell, and it made the biggest, roundest part of her the
    // flattest thing on screen.
    const hgd = c.createLinearGradient(-11, hy - 12, 14, hy + 8);
    hgd.addColorStop(0, '#ffffff');
    hgd.addColorStop(0.3, '#f4f0e4');
    hgd.addColorStop(0.58, '#cdd2dc');
    hgd.addColorStop(0.82, '#8f97ad');
    hgd.addColorStop(1, '#646b86');
    c.fillStyle = hgd;
    const dome = () => rr(c, -12, hy - 12, 27, 21, 10);
    dome(); c.fill();
    c.save(); dome(); c.clip();
    // core shadow inside the lower-right edge, with the rim lifting again on
    // bounce — the thing that separates a sphere from a disc
    const hcore = c.createRadialGradient(-4, hy - 5, 3, 1, hy - 1, 22);
    hcore.addColorStop(0, 'rgba(60,70,95,0)');
    hcore.addColorStop(0.6, 'rgba(58,68,92,0)');
    hcore.addColorStop(0.9, 'rgba(50,58,82,0.52)');
    hcore.addColorStop(1, 'rgba(74,84,110,0.2)');
    c.fillStyle = hcore; c.fillRect(-14, hy - 14, 32, 26);
    // THE EARS CAST ONTO THE SKULL. Two roots, offset to the shadow side, and
    // suddenly the ears are standing ON the head rather than stuck behind it.
    if (!hero) {
      c.fillStyle = 'rgba(46,54,78,0.34)';
      c.beginPath(); c.ellipse(-4.5, hy - 9.5, 5.2, 3.4, -0.5, 0, 7); c.fill();
      c.beginPath(); c.ellipse(9.5, hy - 9.5, 5.2, 3.4, 0.5, 0, 7); c.fill();
    }
    // cheek/jaw shadow — the underside of the dome turning away
    const jaw = c.createLinearGradient(0, hy + 1, 0, hy + 9);
    jaw.addColorStop(0, 'rgba(70,88,110,0)'); jaw.addColorStop(1, 'rgba(58,72,98,0.5)');
    c.fillStyle = jaw; c.fillRect(-14, hy, 32, 12);
    c.restore();
    c.strokeStyle = 'rgba(74,86,106,0.9)'; c.lineWidth = 1.2; dome(); c.stroke();
    // top specular, kept SHORT and fading at both ends — a highlight that runs
    // the whole width is a glass dome, not a painted shell
    const hspec = c.createLinearGradient(-7, hy - 11, 12, hy - 10);
    hspec.addColorStop(0, 'rgba(255,255,255,0)');
    hspec.addColorStop(0.35, 'rgba(255,255,255,0.95)');
    hspec.addColorStop(1, 'rgba(255,255,255,0)');
    c.strokeStyle = hspec; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-6, hy - 10.4); c.quadraticCurveTo(4, hy - 11.6, 11, hy - 10); c.stroke();
    // cool back-rim down the shadow edge of the skull
    const hrim = c.createLinearGradient(13, hy - 8, 15, hy + 5);
    hrim.addColorStop(0, 'rgba(150,205,255,0)');
    hrim.addColorStop(0.45, 'rgba(150,205,255,0.55)');
    hrim.addColorStop(1, 'rgba(150,205,255,0)');
    c.strokeStyle = hrim; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(14.4, hy - 8); c.quadraticCurveTo(15.6, hy - 2, 12.4, hy + 6); c.stroke();
    if (hero) {
      // bronze helmet with crimson crest (gold at apex)
      c.fillStyle = evo >= 3 ? '#e6c56f' : '#b8934c';
      c.beginPath(); c.arc(6, hy - 6, 11, Math.PI, 0); c.fill();
      c.fillRect(-5, hy - 7, 22, 3);
      c.strokeStyle = '#e63946'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.arc(4, hy - 8, 13, Math.PI * 1.15, Math.PI * 1.8); c.stroke();
      if (evo >= 3) {
        // divine laurel glow
        c.strokeStyle = '#c8ffa0'; c.shadowColor = '#c8ffa0'; c.shadowBlur = 8; c.lineWidth = 2.5;
        c.beginPath(); c.arc(6, hy - 5, 12.5, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
        c.shadowBlur = 0;
      }
    } else {
      // antenna ears — one of the three features that must read at 36px:
      // tall, set on top of the dome, cyan sensor inners. The TIPS carry
      // inertia: swept back at a run, thrown up in a fall — plus the idle
      // twitch, one ear at a time on its randomized timer
      const eT = this.earTwitchT > 0 ? Math.sin(this.earTwitchT * 34) * this.earTwitchT * 8.5 : 0;
      const eLx = this.earL || 0, eLy = clamp(-this.vy * 0.004, -3, 3);
      const lTx = eLx + (this.earTwitchSide < 0 ? eT : 0);
      const rTx = eLx + (this.earTwitchSide > 0 ? eT : 0);
      // AN EAR IS NOT A TRIANGLE. These were three straight lines each, filled
      // flat, with a flat triangle of cyan inside — raw primitives at their
      // default orientation, which is the exact signature of programmer art
      // and the flattest thing left on her once the dome was lit. A real ear
      // curves INWARD along its outer edge and cups toward the head; a
      // triangle never does either.
      //
      // Each ear is now a path with a concave outer edge and a rounded tip,
      // shaded by the same upper-left lamp as the rest of her — lit on the
      // outer face, dropping into shadow toward the cup.
      // ONE EAR, STATED PLAINLY. Written with sign arithmetic first and got
      // knobs, spikes and splayed bulges out of it three times running — the
      // control points are easier to reason about named than mirrored.
      //   bo = base outer (against the skull)   bi = base inner
      //   tip = where it points, carrying the twitch and the fall-inertia
      // The outer edge bows INWARD on its way up, which is the one thing a
      // triangle cannot do and the reason ears drawn as triangles read as
      // cardboard.
      const earPath = (bo, bi, tipX, co, ci) => {
        const ty = hy - 21.5 + eLy;
        c.beginPath();
        c.moveTo(bo, hy - 8);
        c.quadraticCurveTo(co, hy - 15.5, tipX, ty);          // outer, concave
        c.quadraticCurveTo(ci, hy - 14.5, bi, hy - 9.6);      // inner, back to the skull
        c.quadraticCurveTo((bo + bi) / 2, hy - 7.6, bo, hy - 8);
        c.closePath();
      };
      const EARS = [
        { bo: -11.5, bi: -1.5, tip: -6.5 + lTx, co: -11.2, ci: -3.4, gx: -12, gy: 0 },
        { bo: 15.5, bi: 5.5, tip: 10.5 + rTx, co: 15.2, ci: 7.4, gx: 16, gy: 4 },
      ];
      for (const E of EARS) {
        const eg = c.createLinearGradient(E.gx, hy - 20, E.bi, hy - 8);
        eg.addColorStop(0, '#ffffff');
        eg.addColorStop(0.4, '#e6e8ec');
        eg.addColorStop(0.76, '#a6aebe');
        eg.addColorStop(1, '#79839a');
        c.fillStyle = eg; earPath(E.bo, E.bi, E.tip, E.co, E.ci); c.fill();
        // the cup — the inner face turns away from the lamp hardest
        c.save(); earPath(E.bo, E.bi, E.tip, E.co, E.ci); c.clip();
        const cup = c.createLinearGradient(E.bi, hy - 9, E.tip, hy - 19);
        cup.addColorStop(0, 'rgba(56,66,90,0.5)'); cup.addColorStop(1, 'rgba(56,66,90,0)');
        c.fillStyle = cup; c.fillRect(-16, hy - 26, 36, 22);
        c.restore();
        c.strokeStyle = 'rgba(120,131,150,0.8)'; c.lineWidth = 0.8;
        earPath(E.bo, E.bi, E.tip, E.co, E.ci); c.stroke();
      }
      // the sensor inside each ear: a lit membrane, brightest at the base where
      // the light in it comes from, not a flat cyan wedge
      const sens = (ax, tx2, bx2, ty) => {
        const sg = c.createLinearGradient(0, ty, 0, hy - 9.5);
        sg.addColorStop(0, 'rgba(255,255,255,0.5)');
        sg.addColorStop(0.45, P.glow);
        sg.addColorStop(1, 'rgba(20,60,70,0.55)');
        c.fillStyle = sg;
        c.beginPath(); c.moveTo(ax, hy - 9.5);
        c.quadraticCurveTo((ax + tx2) / 2, hy - 14, tx2, ty);
        c.quadraticCurveTo((tx2 + bx2) / 2, hy - 13.5, bx2, hy - 10.5);
        c.closePath(); c.fill();
      };
      c.globalAlpha = 0.85;
      sens(-9, -6.4 + lTx * 0.72, -3, hy - 17 + eLy * 0.72);
      sens(12.6, 9.6 + rTx * 0.72, 6.4, hy - 17 + eLy * 0.72);
      c.globalAlpha = 1;
      if (evo >= 3) {
        // apex antennae with glowing tips
        c.strokeStyle = '#ffd76a'; c.lineWidth = 1.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-6, hy - 20); c.lineTo(-9, hy - 27); c.moveTo(10, hy - 20); c.lineTo(13, hy - 27); c.stroke();
        c.fillStyle = '#ffd76a'; c.shadowColor = '#ffd76a'; c.shadowBlur = 6;
        c.beginPath(); c.arc(-9, hy - 27, 1.6, 0, 7); c.arc(13, hy - 27, 1.6, 0, 7); c.fill();
        c.shadowBlur = 0;
      }
    }
    // THE VISOR — and this was the flattest thing on her, which matters more
    // than anything else on the model because it is where the eye goes.
    //
    // It was a black capsule with two flat rectangles laid on top: features
    // sitting ON the face as separate marks, the emoji-face error. A visor is
    // a LENS SET INTO A SOCKET, and three things say so — the socket is cut
    // into the skull and shades its own upper lip, the eyes glow from BEHIND
    // the glass rather than being painted on it, and the glass carries a
    // reflection of the room that the eyes do not move with.
    const vis = () => rr(c, -8, hy - 7, 22, 10, 5);
    c.fillStyle = hero ? '#2a1e10' : '#0a1420'; vis(); c.fill();
    c.save(); vis(); c.clip();
    // the socket is RECESSED: the skull above it casts down into the well
    const well = c.createLinearGradient(0, hy - 7, 0, hy - 1);
    well.addColorStop(0, 'rgba(0,0,0,0.75)'); well.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = well; c.fillRect(-9, hy - 8, 24, 8);
    // eye blocks slide inside the band when she glances around while idle
    const lk = clamp(this.lookX || 0, -2.4, 2.4);
    const eyeCol = this.healT > 0 ? '#aef7d8' : P.glow;
    // behind the glass: a soft bloom pool, then the hard element inside it, so
    // the light has somewhere to come FROM
    c.globalCompositeOperation = 'lighter';
    for (const ex of [-1.75 + lk, 8.25 + lk]) {
      const pool = c.createRadialGradient(ex, hy - 2, 0.5, ex, hy - 2, 7);
      pool.addColorStop(0, eyeCol); pool.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 0.5; c.fillStyle = pool;
      c.beginPath(); c.arc(ex, hy - 2, 7, 0, 7); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.fillStyle = eyeCol; c.shadowColor = eyeCol; c.shadowBlur = 8;
    rr(c, -5 + lk, hy - 4.8, 6.5, 5.6, 1.6); c.fill();
    rr(c, 5 + lk, hy - 4.8, 6.5, 5.6, 1.6); c.fill();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(190,255,246,0.75)';                // hot top edge of each element
    c.fillRect(-5 + lk, hy - 4.8, 6.5, 1.3); c.fillRect(5 + lk, hy - 4.8, 6.5, 1.3);
    // THE GLASS ITSELF, in front of everything: a curved sheen running down
    // from the upper left, which is what makes the band read as a covered lens
    // instead of a hole with lights in it. It does NOT track the eyes — a
    // reflection belongs to the room, not to where she is looking.
    const gl = c.createLinearGradient(-8, hy - 7, 6, hy + 3);
    gl.addColorStop(0, 'rgba(255,255,255,0.34)');
    gl.addColorStop(0.42, 'rgba(255,255,255,0.07)');
    gl.addColorStop(0.62, 'rgba(255,255,255,0)');
    c.fillStyle = gl;
    c.beginPath();
    c.moveTo(-8, hy - 7); c.lineTo(9, hy - 7);
    c.quadraticCurveTo(-1, hy - 3.4, -8, hy + 1);
    c.closePath(); c.fill();
    c.restore();
    c.strokeStyle = 'rgba(58,58,74,0.9)'; c.lineWidth = 1; vis(); c.stroke();
    // a bright lip on the top edge of the bezel — the socket has a thickness
    const lip = c.createLinearGradient(-6, hy - 7, 10, hy - 6);
    lip.addColorStop(0, 'rgba(226,236,250,0)');
    lip.addColorStop(0.4, 'rgba(226,236,250,0.7)');
    lip.addColorStop(1, 'rgba(226,236,250,0)');
    c.strokeStyle = lip; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-5, hy - 6.6); c.lineTo(11, hy - 6.6); c.stroke();
    if (!hero) {
      // whisker antennae
      c.strokeStyle = 'rgba(200,220,240,0.7)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(15, hy - 1); c.lineTo(21, hy - 3); c.moveTo(15, hy + 2); c.lineTo(21, hy + 3); c.stroke();
    }
    // visor scan sweep — the cyan bar crossing the whole band
    const scn = this.anim % 2.6;
    if (scn < 0.45) {
      c.fillStyle = 'rgba(255,255,255,0.8)';
      c.fillRect(-7 + (scn / 0.45) * 19, hy - 6, 2.6, 8);
    }
    // panel seam + vents on torso
    c.strokeStyle = 'rgba(70,85,105,0.55)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-9, -16 + bob * 0.4); c.lineTo(7, -16 + bob * 0.4); c.stroke();
    c.fillStyle = (this.dashT > 0 || this.healT > 0) ? P.glow : 'rgba(70,85,105,0.6)';
    for (let k = 0; k < 3; k++) c.fillRect(-10 + k * 3, -12 + bob * 0.4, 1.6, 4);
    // --- front arm: a cat scratches — the paw rakes, nothing is held.
    // (the hero form still carries the volt-blade through the old arcs) ---
    {
      // The shoulder used to sit at x=6 — six pixels inside a torso that is
      // seventeen wide. Every resting and running pose therefore put the whole
      // arm INSIDE her own silhouette, in the same metal as the belly: drawn
      // every frame, visible in none of them. It rides on the front edge now,
      // and every pose below is aimed to keep the paw clear of the body.
      const shX = 10, shY = -20 + bob * 0.4;
      let ang, reach = 14;
      // which paw is throwing, and where it is — resolved once, read by the
      // limb here, by the rear arm below, and by the claw effect
      const swingPose = this.swingVis ? slashPose(this.swingVis, this.face, false) : null;
      const swingHand = swingPose ? swingPose.hand : null;
      if (this.hurtPoseT > 0) {
        // knockback flail: the arm windmills for a beat
        ang = -1.9 + Math.sin(this.anim * 36) * 0.75; reach = 13;
      } else if (this.swingVis && (hero || swingHand !== 'B')) {
        const sv = this.swingVis;
        if (hero) {
          const prRaw = clamp(1 - sv.t / sv.t0, 0, 1);
          const pr = prRaw < 0.18 ? -(prRaw / 0.18) * 0.34 : (prRaw - 0.18) / 0.82;
          const prc = Math.max(0, pr);
          const aim = sv.ang * (this.face < 0 ? -1 : 1);
          // sword arcs: long, shoulder-led
          if (sv.combo === 2) ang = aim - 1.5 + pr * 2.8;
          else if (sv.combo === 1) ang = aim + 1.15 - pr * 2.2;
          else ang = aim - 1.0 + pr * 2.1;
          reach = 13 + Math.sin(prc * Math.PI) * 4;
        } else {
          ang = swingPose.ang; reach = swingPose.reach;
        }
      } else if (this.swingVis && swingHand === 'B') {
        // the OTHER paw is throwing this one. This arm braces across the chest
        // rather than mirroring the strike — a cat that rakes with one forepaw
        // plants the other, it does not swing both at everything.
        ang = 0.35 + swingPose.p * 0.3; reach = 12.5;
      } else if (this.wallSlide !== 0) {
        // wall-slide: palm planted on the wall above the shoulder
        ang = -0.9 + Math.sin(this.anim * 3) * 0.05; reach = 13.5;
      } else if (run && sprintK > 0.25) {
        // NINJA SPRINT: the arm sweeps back — but LOW, past the hip, so the paw
        // clears the belly instead of disappearing into it
        ang = 1.35 + sprintK * 0.5 + Math.sin(ph) * 0.12;
        reach = 15 + sprintK * 4;
      } else {
        // relaxed guard, held at the front edge of the chest where it can be
        // seen: the paw pumps a little with the walk and breathes at a stand
        const armSw = run ? Math.sin(ph + Math.PI) : 0;
        ang = 0.72 + armSw * 0.26 + Math.sin(this.anim * 2) * 0.06;
        reach = 14 + armSw * 1.2;
      }
      // Everything above only says where the arm WANTS to be. The spring says
      // where it is — stiff through a strike so the rake keeps its snap, loose
      // the rest of the time so travel, landing and idle flow into each other.
      const stiff = this.swingVis ? 900 : this.hurtPoseT > 0 ? 700 : 230;
      ang = rigAng(this, 'armA', ang, stiff, this.rigDt);
      reach = rigStep(this, 'armR', reach, stiff * 0.75, this.rigDt);
      const hx = shX + Math.cos(ang) * reach, hy = shY + Math.sin(ang) * reach;
      // the elbow is SOLVED now. The bones grow with the reach, so a tucked arm
      // folds hard and an extended one straightens out — the fold itself
      // animates, which is most of what sells a limb as jointed
      const bone = Math.max(7.6, reach * 0.56);
      const el = rigIK(shX, shY, hx, hy, bone, bone, -1);
      const ex = el.x, ey = el.y;
      // upper + fore arm — chubby means round little arms too. Drawn twice: a
      // dark contour underneath, then the metal inside it. Without the contour
      // the arm is the same value as the belly it crosses and vanishes into it,
      // which is exactly what it used to do.
      armBones(c, shX, shY, ex, ey, hx, hy, false, P.glow);
      // THE PAW. It was a circle, which meant it pointed nowhere and could not
      // lead or trail the arm. It is now a pad with three toes, and its wrist
      // rides a softer spring than the arm does — so it drags behind the swing
      // and whips through at the end, the way a real paw follows a foreleg.
      const wr = rigAng(this, 'armW', ang, this.swingVis ? 520 : 160, this.rigDt);
      const spread = this.swingVis ? 1 + Math.sin(clamp(1 - this.swingVis.t / this.swingVis.t0, 0, 1) * Math.PI) * 0.5 : 1;
      armPaw(c, hx, hy, wr, spread, false);
      // the cut is drawn later, in world space, and has to know where this paw
      // finished — otherwise it goes back to guessing from the aim
      // the same condition the near arm is drawn under, so the mark can never
      // describe a limb that is not on screen: in hero form this arm throws
      // every beat, in cat form the middle beat belongs to the other paw
      if (this.swingVis && (hero || swingHand !== 'B'))
        rakeMark(this, c, shX, shY, hx, hy, swingPose ? swingPose.dir : 1, false);
      // (the shoulder and elbow lights are part of the joints themselves now)
      // FERAL CLAWS: three purple energy talons splay from the paw
      if (this.clawT > 0) {
        c.save(); c.translate(hx, hy); c.rotate(ang);
        const flick = 0.85 + Math.sin(this.anim * 22) * 0.15;
        for (let k = -1; k <= 1; k++) {
          const len = (15 + Math.abs(k) * -3) * flick, spread = k * 0.34;
          c.save(); c.rotate(spread);
          const cg2 = c.createLinearGradient(0, 0, len, 0);
          cg2.addColorStop(0, 'rgba(255,255,255,0.95)');
          cg2.addColorStop(0.45, '#e0a0ff'); cg2.addColorStop(1, 'rgba(176,106,255,0)');
          c.fillStyle = cg2; c.shadowColor = '#b06aff'; c.shadowBlur = 12;
          c.beginPath(); c.moveTo(0, -2.2); c.quadraticCurveTo(len * 0.6, -1.6, len, 0);
          c.quadraticCurveTo(len * 0.6, 1.6, 0, 2.2); c.closePath(); c.fill();
          c.shadowBlur = 0; c.restore();
        }
        c.restore();
      }
      // THE RAKE ITSELF used to be drawn here, and that was the bug. Inside her
      // transform it inherits everything the body is doing: the double jump's
      // spiral squashes it to half width and mirrors it, the sprint's forward
      // pitch tips it over, and — because it was centred on a paw that is inside
      // her silhouette at both ends of the swing — the arc washed straight
      // across her chest. It is now composited in world space, after her, in
      // front of her. See the swing block further down.
      // the cat's own claws bare from the paw for the strike: three hooked
      // talons splayed along the swipe, steel-white with glowing tips
      if (this.swingVis && this.clawT <= 0 && !hero && swingHand !== 'B') {
        c.save(); c.translate(hx, hy); c.rotate(ang);
        for (let k = -1; k <= 1; k++) {
          const len = 11 - Math.abs(k) * 2, spread = k * 0.38;
          c.save(); c.rotate(spread);
          // claw steel per the locked palette: #C0C0D0 body, #E8E8FF edge
          const cg2 = c.createLinearGradient(0, 0, len, 0);
          cg2.addColorStop(0, '#e8e8ff'); cg2.addColorStop(0.55, '#c0c0d0'); cg2.addColorStop(1, P.glow);
          c.fillStyle = cg2; c.shadowColor = P.glow; c.shadowBlur = 8;
          // hooked like a real claw: curves down toward the tip
          c.beginPath(); c.moveTo(0, -1.6);
          c.quadraticCurveTo(len * 0.55, -2.2, len, 1.2);
          c.quadraticCurveTo(len * 0.5, 1.8, 0, 1.6); c.closePath(); c.fill();
          c.shadowBlur = 0; c.restore();
        }
        c.restore();
      }
      // ---- THE FAR PAW'S OWN BEAT ----------------------------------------
      // The second hit of the string is thrown by the OTHER foreleg, and the
      // rear arm lives behind the body, so it is drawn again here — in front,
      // for exactly as long as it is striking. Darker than the near one, so it
      // still reads as the far side rather than as this arm teleporting.
      if (this.swingVis && !hero && (swingHand === 'B' || swingHand === 'X')) {
        const bp = slashPose(this.swingVis, this.face, swingHand === 'X');
        const bsx = -2, bsy = -19 + bob * 0.4;
        const ba = rigAng(this, 'armFB', bp.ang, 900, this.rigDt);
        const br = rigStep(this, 'armFBR', bp.reach, 700, this.rigDt);
        const bhx = bsx + Math.cos(ba) * br, bhy = bsy + Math.sin(ba) * br;
        const bbone = Math.max(7.2, br * 0.56);
        const bel = rigIK(bsx, bsy, bhx, bhy, bbone, bbone, -1);
        armBones(c, bsx, bsy, bel.x, bel.y, bhx, bhy, true, null);
        const bwr = rigAng(this, 'armFBW', ba, 520, this.rigDt);
        armPaw(c, bhx, bhy, bwr, 1 + Math.sin(bp.p * Math.PI) * 0.5, true);
        if (this.clawT <= 0) {
          c.save(); c.translate(bhx, bhy); c.rotate(ba);
          for (let k = -1; k <= 1; k++) {
            const len = 10 - Math.abs(k) * 2;
            c.save(); c.rotate(k * 0.38);
            const cg3 = c.createLinearGradient(0, 0, len, 0);
            cg3.addColorStop(0, '#cfd6e6'); cg3.addColorStop(0.55, '#9aa3b6'); cg3.addColorStop(1, P.glow);
            c.fillStyle = cg3; c.shadowColor = P.glow; c.shadowBlur = 6;
            c.beginPath(); c.moveTo(0, -1.5);
            c.quadraticCurveTo(len * 0.55, -2, len, 1.1);
            c.quadraticCurveTo(len * 0.5, 1.7, 0, 1.5); c.closePath(); c.fill();
            c.shadowBlur = 0; c.restore();
          }
          c.restore();
        }
        rakeMark(this, c, bsx, bsy, bhx, bhy, bp.dir, true);
      }
      // the blade, held IN the paw — hero form only
      if (this.swingVis && this.clawT <= 0 && hero) {
        c.save(); c.translate(hx, hy); c.rotate(ang + Math.PI / 2);
        c.fillStyle = '#5c6678'; c.fillRect(-1.8, 0, 3.6, 7);        // grip
        c.fillStyle = '#8892a2'; c.fillRect(-4.5, -1.5, 9, 3);       // guard
        const bl = 30;
        const bg2 = c.createLinearGradient(0, -bl, 0, 0);
        bg2.addColorStop(0, '#ffffff'); bg2.addColorStop(0.55, '#eaf6ff'); bg2.addColorStop(1, P.glow);
        c.fillStyle = bg2; c.shadowColor = P.glow; c.shadowBlur = 12;
        c.beginPath(); c.moveTo(-2, -2); c.lineTo(-1.6, -bl + 4); c.lineTo(0, -bl);
        c.lineTo(1.6, -bl + 4); c.lineTo(2, -2); c.closePath(); c.fill();
        c.shadowBlur = 0;
        c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-0.4, -5); c.lineTo(0, -bl + 4); c.stroke();   // edge highlight
        c.restore();
      }
    }
    // THE BACK JET at full burn — the double jump's engine. A single hard
    // plume from the lower back, angled down and behind her, with shock
    // diamonds stepped along it: a jet, not a candle. Additive light only.
    //
    // AND IT IS SCOPED TO THIS BRANCH ON PURPOSE — checked 2026-08-21 against
    // the request to composite assets/characters/gear/jetpack_fire.png onto her
    // back here. The plate path does not need it: heroState returns 'djump_jet'
    // for the whole boost and cell 12 of the sheet ALREADY has the pack strapped
    // on and firing, drawn at her scale from her own side view. Compositing the
    // gear render over it puts a second jetpack across her chest — measured, not
    // guessed. The two gear plates are illustrations of the object, not rig
    // parts; the surface that wants them is the shop/inventory card, not the
    // body. This plume is for the seconds before the sheet lands, and that is
    // the only body that has no engine drawn on it.
    if ((this.boostT || 0) > 0) {
      const bk = this.boostT / 0.3;
      c.save(); c.globalCompositeOperation = 'lighter';
      c.translate(-9, -14);                      // the pack sits on her lower back
      c.rotate(0.5);                             // exhaust thrown down-behind
      const L = 26 + bk * 22 + rnd(-2, 2);
      const jg = c.createLinearGradient(0, 0, 0, L);
      jg.addColorStop(0, '#ffffff'); jg.addColorStop(0.25, '#8ff6ff');
      jg.addColorStop(0.6, '#37ffd0'); jg.addColorStop(1, 'rgba(55,255,208,0)');
      c.fillStyle = jg; c.globalAlpha = 0.55 + bk * 0.4;
      c.beginPath(); c.moveTo(-4.5, 0); c.lineTo(4.5, 0); c.lineTo(1.5, L); c.lineTo(-1.5, L); c.closePath(); c.fill();
      // shock diamonds — the read that says PRESSURE rather than flame
      c.fillStyle = '#ffffff';
      for (let q = 1; q <= 3; q++) {
        const dy2 = q * L * 0.24, w2 = (4.2 - q) * 1.15 * bk;
        c.globalAlpha = (0.5 - q * 0.12) * bk;
        c.beginPath(); c.moveTo(0, dy2 - w2); c.lineTo(w2, dy2); c.lineTo(0, dy2 + w2); c.lineTo(-w2, dy2); c.closePath(); c.fill();
      }
      c.restore();
    }
    }  // end of the procedural body — the jets below draw in BOTH paths
    // thruster jets
    if (this.jetT > 0 || (!this.on && this.vy < -140 && this.dashT <= 0)) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const px of (this.flipT > 0 ? [-7, 6] : [-8])) {
        const L = rnd(8, 15) + (this.jetT > 0 ? 5 : 0);
        // spec §2.3: jet-orange core fading to cyan at the edge
        const jg = c.createLinearGradient(px, -6, px - 5, -6 + L + 8);
        jg.addColorStop(0, '#fff1d8'); jg.addColorStop(0.4, '#ff8c42'); jg.addColorStop(1, 'rgba(55,255,208,0)');
        c.fillStyle = jg;
        c.beginPath(); c.moveTo(px - 2.4, -6); c.lineTo(px + 2.4, -6); c.lineTo(px - 4, -6 + L + 8); c.closePath(); c.fill();
      }
      c.restore();
    }
    }
    c.restore();
    // combo pips — 1/2/3 tiny lights above the head while the chain is alive;
    // the newest pip burns white so you can read where you are mid-combo
    if (this.comboT > 0) {
      const n = this.combo + 1, a = clamp(this.comboT / 0.3, 0, 1);
      c.save(); c.globalAlpha = 0.85 * a;
      for (let i = 0; i < n; i++) {
        const px2 = this.x + this.w / 2 + (i - (n - 1) / 2) * 9;
        c.fillStyle = i === n - 1 ? '#ffffff' : PAL[G.roomDef.zone].glow;
        c.shadowColor = PAL[G.roomDef.zone].glow; c.shadowBlur = 6;
        c.beginPath(); c.arc(px2, this.y - 12, i === n - 1 ? 2.6 : 2, 0, 7); c.fill();
      }
      c.shadowBlur = 0; c.restore(); c.globalAlpha = 1;
    }
    // Authored effects replace the procedural slash only when both images loaded.
    // Impact particles and sounds still come from confirmed gameplay contacts.
    // the scratch itself is drawn on the slash layer, after her (D1); here it
    // only decides whether the procedural fallback below is needed
    const scratchDrawn = this.scratchWakeReady();
    this._slashScratch = scratchDrawn;
    // (and never on the dive: three talon crescents under her feet are a
    // slash's mark — the owner: "the 3 lines you created is working with a
    // slash, not with going down" — the dive wears drawPlungeMeteor instead)
    if (this.swingVis && !scratchDrawn && this._authoredSwingFx !== this.swingVis && !(this.swingVis.ay > 0.5 && !hero)) {
      const sv = this.swingVis;
      if (typeof G !== 'undefined') G.rakeFallback = (G.rakeFallback | 0) + 1;   // counted, for tests/plunge.cjs
      const p = 1 - sv.t / sv.t0;
      // ---- THE SWIRL draws its own thing and nothing else ------------------
      // The rake arcs follow her PAWS, and through a pirouette the paws go
      // round with her — which would draw two arcs chasing each other's tails
      // and read as a mess. The dance is one shape, so it is drawn as one: a
      // ring the blades are cutting, opened into petals where they cross.
      if (sv.swirl) {
        const cx = this.x + this.w / 2, cy = this.y + this.h / 2 - 4;
        const spin = p * Math.PI * 3.2;                 // a turn and a half
        const grow = Math.sin(Math.min(1, p * 1.25) * Math.PI * 0.5);   // opens fast
        const fade = 1 - Math.max(0, (p - 0.72) / 0.28);                // closes late
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.translate(cx, cy);
        c.rotate(spin);
        c.scale(1, 0.46);                               // seen from above-ish, so it lies flat
        const R = SWIRL_R * (0.55 + grow * 0.55);
        // FIVE PETALS, the shape the art plate carries: a rose curve, which is
        // what two blades crossing on a turn actually leave behind
        for (const pass of [0, 1]) {
          c.beginPath();
          for (let i = 0; i <= 96; i++) {
            const a = i / 96 * Math.PI * 2;
            const rr2 = R * (0.72 + 0.28 * Math.cos(a * 5 + pass * Math.PI));
            const px = Math.cos(a) * rr2, py = Math.sin(a) * rr2;
            i ? c.lineTo(px, py) : c.moveTo(px, py);
          }
          c.closePath();
          c.strokeStyle = pass ? 'rgba(190,245,255,' + (0.5 * fade).toFixed(3) + ')'
                               : 'rgba(255,255,255,' + (0.85 * fade).toFixed(3) + ')';
          c.lineWidth = pass ? 5.5 : 2.4;
          c.shadowColor = '#dff6ff'; c.shadowBlur = pass ? 16 : 7;
          c.stroke();
        }
        c.restore();
        // motes thrown off the ring, in world space so they do not spin with it
        if (chance(0.7)) {
          const a = rnd(0, 7);
          addPart(cx + Math.cos(a) * SWIRL_R * 0.9, cy + Math.sin(a) * SWIRL_R * 0.42,
                  Math.cos(a) * 90, Math.sin(a) * 42 - 30, 0.4, '#ffffff', 2.2, 40, true);
        }
        c.globalCompositeOperation = 'source-over';
        return;
      }
      const ease = p * p * (3 - 2 * p);
      const gcol = PAL[G.roomDef.zone].glow;
      const empowered = this.clawT > 0;
      const divineHit = empowered && typeof isHero === 'function' && isHero();
      const clawed = empowered && !divineHit;
      const col = divineHit ? '#ffd76a' : clawed ? '#b06aff' : (sv.combo === 2 ? '#ffd76a' : gcol);
      // Resolve the paws recorded during the body pass into world space. The old
      // conversion did this by hand — body centre, plus the local x flipped by
      // the facing sign — which quietly ignored the facing SCALE, the run lean,
      // the landing squash, the evolution scale and, worst of all, the double
      // jump's spiral. Ask the context instead: it knows the exact matrix each
      // paw was drawn under, and the inverse of the world matrix takes it back.
      const marks = [];
      if (this._rake && this._rake.length) {
        const inv = c.getTransform().invertSelf();
        for (const rk of this._rake) {
          const M = inv.multiply(rk.m);
          const o = M.transformPoint(new DOMPoint(rk.sx, rk.sy));   // shoulder
          const t = M.transformPoint(new DOMPoint(rk.x, rk.y));     // paw
          // a mirrored frame reverses which way an arc sweeps, so the travel
          // direction has to be mirrored with it or the cut bows the wrong way
          const mir = M.a * M.d - M.b * M.c < 0 ? -1 : 1;
          marks.push({ sx: o.x, sy: o.y, x: t.x, y: t.y,
                       a: Math.atan2(t.y - o.y, t.x - o.x),
                       r: Math.hypot(t.x - o.x, t.y - o.y),
                       dir: rk.dir * mir, far: rk.far });
        }
      }
      // THE AUTHORED RAKE, composited in world space so nothing the body is
      // doing can deform it. Each beat of the combo escalates the shape and the
      // finisher is a crossing double-rake; the sheet is painted on black, so
      // brightness IS the alpha and no cutting is needed.
      // ...ON ITS OWN LAYER (handoff Part 2 D1): the marks are kept, and
      // drawSlashLayer composites them after her body is finished, each with
      // its glowing duplicate on top, the way Silksong ships every slash.
      this._slashMarks = hero ? null : marks;
      // WRATH OF OLYMPUS: the cut lands as a forked thunderbolt
      const boltCut = (len, wid, alpha) => {
        const hl = len / 2;
        c.save();
        for (let pass = 0; pass < 2; pass++) {
          c.globalAlpha = alpha * (pass ? 1 : 0.85);
          c.strokeStyle = pass ? '#ffffff' : '#ffb43c';
          c.lineWidth = pass ? 2.4 : 6.5; c.lineCap = 'round'; c.lineJoin = 'round';
          c.shadowColor = '#ffd76a'; c.shadowBlur = pass ? 12 : 24;
          c.beginPath(); c.moveTo(-hl, 6);
          for (let s2 = 1; s2 <= 4; s2++)
            c.lineTo(-hl + (len * s2) / 5 + rnd(-4, 4), -wid * 0.55 * Math.sin((s2 / 5) * Math.PI) + rnd(-5, 5));
          c.lineTo(hl, 2); c.stroke();
          // a forked branch splitting off the main arc
          c.lineWidth = pass ? 1.4 : 3.4;
          c.beginPath(); c.moveTo(0, -wid * 0.4);
          c.lineTo(hl * 0.35 + rnd(-4, 4), -wid * 0.15); c.lineTo(hl * 0.55, wid * 0.35);
          c.stroke();
        }
        c.shadowBlur = 0; c.restore(); c.globalAlpha = 1;
      };
      // the cat's cut is a CLAW RAKE: three curved talon crescents, sharp at
      // both ends, full in the belly — the wake of a paw, not a sword edge
      const talonRake = (len, wid, alpha, body, edge) => {
        body = body || col; edge = edge || '#ffffff';
        const hl = len / 2;
        c.save();
        for (let k = -1; k <= 1; k++) {
          const off = k * wid * 0.42, L = hl * (1 - Math.abs(k) * 0.14), W = wid * (1 - Math.abs(k) * 0.1);
          c.globalAlpha = alpha * (1 - Math.abs(k) * 0.2);
          c.shadowColor = body; c.shadowBlur = 14;
          c.fillStyle = body;
          c.beginPath();
          c.moveTo(-L, 6 + off);
          c.quadraticCurveTo(0, -W + off, L, 1 + off);
          c.quadraticCurveTo(0, -W * 0.55 + off, -L, 6 + off);
          c.closePath(); c.fill();
          c.shadowBlur = 0;
          // razor edge along the leading curve
          c.strokeStyle = edge; c.globalAlpha = alpha * (0.9 - Math.abs(k) * 0.25);
          c.lineWidth = 1.6; c.lineCap = 'round';
          c.beginPath(); c.moveTo(-L * 0.94, 5 + off);
          c.quadraticCurveTo(0, -W * 0.96 + off, L * 0.94, 0.5 + off); c.stroke();
        }
        c.restore(); c.globalAlpha = 1;
      };
      // in claw mode a strike is a RAKE: three parallel talon streaks
      const cut = divineHit ? boltCut : clawed ? (len, wid, alpha) => {
        const hl = len / 2;
        c.save();
        for (let k = -1; k <= 1; k++) {
          const off = k * wid * 0.34, thin = 3.4 - Math.abs(k) * 1.1;
          c.globalAlpha = alpha * (1 - Math.abs(k) * 0.18);
          // deep violet body so the rake stays purple through the bloom pass
          c.strokeStyle = '#8a2be2'; c.shadowColor = '#7a1fd0'; c.shadowBlur = 10;
          c.lineWidth = thin * 1.5; c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-hl * 0.95, 5 + off);
          c.quadraticCurveTo(0, -wid * 0.7 + off, hl * 0.95, 1 + off);
          c.stroke();
          c.strokeStyle = '#c77dff'; c.lineWidth = thin * 0.75; c.shadowBlur = 6;
          c.beginPath();
          c.moveTo(-hl * 0.95, 5 + off);
          c.quadraticCurveTo(0, -wid * 0.7 + off, hl * 0.95, 1 + off);
          c.stroke();
          c.shadowBlur = 0;
          c.strokeStyle = 'rgba(255,240,255,' + (alpha * 0.55) + ')'; c.lineWidth = thin * 0.22;
          c.beginPath();
          c.moveTo(-hl * 0.9, 5 + off);
          c.quadraticCurveTo(0, -wid * 0.7 + off, hl * 0.9, 1 + off);
          c.stroke();
        }
        c.restore(); c.globalAlpha = 1;
      } : (len, wid, alpha) => talonRake(len, wid, alpha, col);
      if (sv.combo === 3) {
        // SUPERCHARGED: two claw sweeps closing in an X in front of the cat —
        // gold over zone-glow, a shock ring, and a four-point spark at the cross
        const cbx = this.x + this.w / 2 + (this.face || 1) * 34, cby = this.y + this.h / 2;
        const a3 = Math.min(1, (1 - p) * 1.7);
        const drift3 = (1 - ease) * 0.3;
        c.save();
        c.translate(cbx, cby);
        c.globalCompositeOperation = 'lighter';
        // slim shock ring racing outward from the cross
        c.globalAlpha = a3 * 0.8;
        c.strokeStyle = '#ffffff'; c.shadowColor = gcol; c.shadowBlur = 22;
        c.lineWidth = 3.5 * (1 - p * 0.6);
        c.beginPath(); c.arc(0, 0, 34 + ease * 104, 0, 7); c.stroke();
        c.shadowBlur = 0;
        // the two rakes: they close toward each other as the strike settles
        const gr3 = 0.7 + ease * 0.55;
        c.save(); c.rotate(-0.62 + drift3); c.scale(gr3, gr3);
        talonRake(158, 44, a3, '#ffd76a'); c.restore();
        c.save(); c.rotate(0.62 - drift3); c.scale(gr3, -gr3);
        talonRake(158, 44, a3 * 0.92, gcol); c.restore();
        // spark cross where the claws meet
        c.globalAlpha = a3;
        c.strokeStyle = '#ffffff'; c.shadowColor = '#ffd76a'; c.shadowBlur = 16;
        c.lineWidth = 2.2; c.lineCap = 'round';
        c.rotate(ease * 0.6);
        for (let k = 0; k < 4; k++) {
          c.rotate(Math.PI / 2);
          c.beginPath(); c.moveTo(4, 0); c.lineTo(20 + ease * 14, 0); c.stroke();
        }
        c.restore();
        c.globalAlpha = 1;
      } else {
      c.save();
      // THE CUT COMES OFF THE PAW, AND HANGS IN FRONT OF HER.
      //
      // It was already anchored to the paw and rotated by the paw's live angle,
      // which fixed the hand looking detached. What it was still doing wrong is
      // sitting CENTRED on that paw — and the paw is inside her silhouette at
      // the start and the end of every swing, and is dragged back inside it by
      // its own spring whenever she is running or has just left the ground. So
      // the rear half of every rake was painted across her own chest, and the
      // faster she moved the more of it landed on her. A cat does not wear the
      // mark it makes: the claws lead, the cut hangs in the air ahead of them.
      //
      // The stroke is now laid ACROSS the swing rather than along it — see
      // rakePlace — and carried out to a radius that clears her, with the paw
      // leading the mark it is making.
      const mk3 = marks[0] || {
        sx: this.x + this.w / 2, sy: this.y + this.h - 20,
        x: this.x + this.w / 2 + Math.cos(sv.ang) * 26,
        y: this.y + this.h - 20 + Math.sin(sv.ang) * 26,
        a: sv.ang, r: 26, dir: 1,
      };
      const pd3 = mk3.dir;
      c.globalCompositeOperation = 'lighter';
      const grow = 0.55 + ease * 0.65;         // the cut extends as it lands
      const drift = (1 - ease) * 0.22;         // slight rotation as it settles
      // the rake materializes a frame AFTER the arm's wind-up — anticipation
      const gate = clamp((p - 0.07) / 0.07, 0, 1);
      const far3 = (typeof hasSkill === 'function' && hasSkill('reach')) || empowered;
      // finisher: the X still crosses, but its span is earned — the long
      // version belongs to the Long Rake skill and to the feral claws
      const L3 = sv.combo === 2 ? (far3 ? 92 : 56) : (far3 ? 62 : 44);
      // captured marks live in body space (aim must fold facing out); the
      // synthesized fallback is world space (aim is the raw swing angle)
      rakePlace(c, mk3, marks[0]
        ? Math.atan2(Math.sin(sv.ang), Math.cos(sv.ang) * (this.faceVis || 1))
        : sv.ang);
      c.rotate(drift * pd3);
      c.scale(grow, pd3);
      c.translate(-L3 * RAKE_LAG, 0);
      if (sv.combo === 2) {
        // the finisher crosses two rakes. They have to open WIDE — at a narrow
        // angle six streaks at slightly different tilts read as a firework, not
        // as two paws closing on the same point.
        c.rotate(-0.52);
        cut(L3, L3 * 0.28, Math.min(1, (1 - p) * 1.7) * gate);
        c.rotate(1.04); c.scale(1, -1);
        cut(L3, L3 * 0.28, Math.min(1, (1 - p) * 1.4) * gate);
      } else {
        cut(L3, 18, Math.min(1, (1 - p) * 1.7) * gate);
      }
      c.restore();
      c.globalAlpha = 1;
      }
    }
    // THE CHARGE IS THE AIR IONISING AND THE CURRENT RUNNING THROUGH HER.
    //
    // Owner, 2026-09-19: "instead of looking like circles coming to the
    // character can you animate the supercharge to make it like electricity
    // surge coming from ionization of the air around it surging through its
    // body up and down... this is a robot so all supercharge should be
    // considered as robotic." The previous pass drew power ARRIVING — rings
    // sweeping in to her chest — and rings sweeping in read as circles around
    // a cat, not as a machine taking charge. A robot charging is a circuit:
    // the air around the chassis ionises into a haze, the haze bleeds current
    // into the frame, and the current runs the frame end to end. In depth order:
    //   1. the ION HAZE — a soft field the shape of her, breathing, with motes
    //      of ionised air drawn out of it into the body (the "from somewhere"
    //      is the air itself now, not a ring)
    //   2. the SURGE — one bright band running her length, up and down, faster
    //      as the charge fills, with a jagged arc across the chassis at the band
    //   3. SPINE BOLTS — vertical arcs foot-to-ear inside her outline, struck per
    //      50 ms slot so they flicker rather than animate, some branching out
    //   4. SPARKS thrown OFF the body, outward — current that missed the frame
    //   5. at full charge the chassis is SHEATHED: white bolts and a corona the
    //      shape of her pulsing on the outline. No circle anywhere.
    // All additive light, the one part of the look that is ours to draw
    // (ART_BIBLE §0.0); no shadowBlur (measured +10 ms/frame elsewhere); no
    // allocation in the draw path — every random is hash2 of a time slot, so a
    // replayed frame draws the same storm (tests/drawclock.cjs).
    // (not in the purify scene: there her charge is the PURIFY gesture, and the storm round
    // her body smothered her — owner 2026-11-21 on that scene; the scene's own motes carry it)
    if (this.chargeT > 0.02 && !(typeof G !== 'undefined' && (G.artProbe || G.state === 'PURIFY'))) {
      const ck = clamp(this.chargeT / 0.6, 0, 1);
      const cok = this.chargeOk !== false;
      const now = performance.now() / 1000;
      const bot = this.y + this.h, top = bot - CHARGE_BODY_H, bh = bot - top;   // feet to ear-tips
      const cx = this.x + this.w / 2, cy = bot - bh * 0.55;                      // her chest
      const hw = this.w * 0.5 + 4;                                                // half the chassis
      const col = !cok ? '#7d6b8a' : PAL[G.roomDef.zone].glow;             // the wide passes keep the colour
      const hot = !cok ? '#7d6b8a' : ck >= 1 ? '#ffffff' : col;              // the thin ones go white at full
      const tint = !cok ? 'rgba(125,107,138,' : ck >= 1 ? 'rgba(255,255,255,' : 'rgba(150,235,255,';
      c.save();
      c.globalCompositeOperation = 'lighter';

      // --- 1. the ion haze: a field the shape of her, not a circle
      const breathe = 1 + Math.sin(now * (5 + ck * 6)) * 0.06;
      const hrx = (hw + 28 + ck * 10) * breathe, hry = (bh * 0.64 + 14) * breathe;   // the drawn plate is wider than the collider
      // rim-lit: the field is brightest a little OUTSIDE her outline and
      // near-dark on her, so the ionised air reads as a corona and she stays
      // the colour she was drawn (the fill version washed her to white)
      // SHE IS WHITE. Additive light on a white plate is blow-out, not
      // light — every fill that lands on her body erases her — so the field
      // is a RIM: zero over her, brightest just outside her outline.
      const hz = c.createRadialGradient(cx, cy, 2, cx, cy, hrx);
      hz.addColorStop(0, tint + '0)');
      hz.addColorStop(0.6, tint + '0)');
      hz.addColorStop(0.78, tint + (cok ? 0.12 + ck * 0.14 : 0.04) + ')');
      hz.addColorStop(1, tint + '0)');
      c.fillStyle = hz; c.globalAlpha = 1;
      c.beginPath(); c.ellipse(cx, cy, hrx, hry, 0, 0, 7); c.fill();
      // motes of ionised air pulled from the haze's rim INTO the chassis, each
      // falling in along its own radius; more of them, faster, as it fills
      const motes = 6 + Math.round(ck * 8), mlife = 0.55 - ck * 0.2;
      for (let i = 0; i < motes; i++) {
        const ph = ((now / mlife) + hash2(i, 41)) % 1;                 // 0 rim -> 1 body
        const gen = Math.floor(now / mlife + hash2(i, 41));
        const a = hash2(gen, 43 + i) * Math.PI * 2;
        const rx = (hw + 18 + ck * 12) * (1 - ph) + hw * 0.6 * ph;
        const ry = (bh * 0.6 + 12) * (1 - ph) + bh * 0.4 * ph;
        c.globalAlpha = (cok ? 0.85 : 0.25) * Math.sin(ph * Math.PI);
        c.fillStyle = ph > 0.7 ? '#ffffff' : hot;
        c.beginPath(); c.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 1 + ph * 1.6, 0, 7); c.fill();
      }

      // --- 2. the surge: TWO bands running her length, one rising while the
      //       other falls ("up and down"), each with a jagged arc across the
      //       chassis where it is — a wide coloured stroke under a thin white one
      const sslot = Math.floor(now / 0.05);
      for (let band = 0; band < 2; band++) {
        const w0 = now * (4.5 + ck * 7) + band * Math.PI;
        const sy = top + (0.5 + 0.5 * Math.sin(w0)) * bh;
        const lead = band === 0 ? 1 : 0.7;                        // the second is the echo
        // its glow sits where the arc LEAVES the chassis, one lobe a side —
        // a glow across her would whiten her (see the haze)
        c.globalCompositeOperation = 'lighter';
        for (const side of [-1, 1]) {
          const lx = cx + side * (hw + 5);
          const sg = c.createRadialGradient(lx, sy, 1, lx, sy, 11 + ck * 4);
          sg.addColorStop(0, tint + ((cok ? 0.45 + ck * 0.3 : 0.12) * lead) + ')');
          sg.addColorStop(1, tint + '0)');
          c.fillStyle = sg; c.globalAlpha = 1;
          c.beginPath(); c.arc(lx, sy, 11 + ck * 4, 0, 7); c.fill();
        }
        // the arc itself is drawn NORMALLY: the zone colour under a white
        // core — the colour shows on her white body, the white on the dark
        // room behind her, and neither erases her
        c.globalCompositeOperation = 'source-over';
        for (let pass = 0; pass < 2; pass++) {
          c.globalAlpha = (pass ? (cok ? 0.95 : 0.35) : (cok ? 0.55 : 0.15)) * lead;
          c.strokeStyle = pass ? (cok ? '#ffffff' : hot) : col;
          c.lineWidth = pass ? 1.3 : 3.2;
          c.beginPath();
          c.moveTo(cx - hw - 6, sy);
          for (let seg = 1; seg <= 6; seg++) {
            const jy = seg === 6 ? 0 : (hash2(sslot + band * 977, 61 + seg) - 0.5) * (7 + ck * 7);
            c.lineTo(cx - hw - 6 + (seg / 6) * (hw * 2 + 12), sy + jy);
          }
          c.stroke();
        }
      }

      // --- 3. spine bolts: current running the frame end to end, inside her
      //       outline. Struck on their own clock; not every slot fires.
      //       Normal blending, for the reason the arcs are.
      c.globalCompositeOperation = 'source-over';
      const bolts = 2 + Math.round(ck * 3);
      for (let i = 0; i < bolts; i++) {
        const slot = Math.floor(now / 0.05) + i * 53;
        if (hash2(slot, 71) > (cok ? 0.6 + ck * 0.35 : 0.3)) continue;
        const x0 = cx + (hash2(slot, 73) - 0.5) * hw * 1.5;
        const x1 = cx + (hash2(slot, 79) - 0.5) * hw * 1.5;
        const y0 = top + hash2(slot, 83) * bh * 0.25, y1 = bot - hash2(slot, 89) * bh * 0.25;
        // the bolt is drawn twice: a wide coloured stroke, then a thin white
        // core over it — additive light has no edge and a bolt is all edge
        for (let pass = 0; pass < 2; pass++) {
          c.globalAlpha = (pass ? 0.95 : 0.5) * ((cok ? 0.6 : 0.25) + ck * 0.4);
          c.strokeStyle = pass ? (cok ? '#ffffff' : hot) : col;
          c.lineWidth = pass ? (cok ? 1.2 : 0.8) : (cok ? 2.8 : 1.6);
          c.beginPath(); c.moveTo(x0, y0);
          for (let seg = 1; seg <= 6; seg++) {
            const jx = seg === 6 ? 0 : (hash2(slot, 97 + seg) - 0.5) * (10 + ck * 10);
            c.lineTo(x0 + (x1 - x0) * (seg / 6) + jx, y0 + (y1 - y0) * (seg / 6));
          }
          c.stroke();
        }
        // a branch off the lower third, out past the outline
        if (hash2(slot, 101) < 0.6) {
          const bxx = x0 + (x1 - x0) * 0.6, byy = y0 + (y1 - y0) * 0.6;
          const dir = hash2(slot, 103) < 0.5 ? -1 : 1;
          c.globalAlpha = (cok ? 0.5 : 0.2) + ck * 0.3; c.lineWidth = 1.1; c.strokeStyle = hot;
          c.beginPath(); c.moveTo(bxx, byy);
          c.lineTo(bxx + dir * hw * 0.9, byy + (hash2(slot, 107) - 0.5) * 12);
          c.lineTo(bxx + dir * (hw * 1.7 + ck * 10), byy + (hash2(slot, 109) - 0.5) * 20);
          c.stroke();
        }
      }

      // --- 4. sparks thrown off the chassis: short radial streaks born on the
      //       outline and dying a few pixels out (additive: they are off her)
      c.globalCompositeOperation = 'lighter';
      const sparks = cok ? 3 + Math.round(ck * 5) : 2, slife = 0.18;
      for (let i = 0; i < sparks; i++) {
        const ph = ((now / slife) + hash2(i, 113)) % 1;
        const gen = Math.floor(now / slife + hash2(i, 113));
        const a = hash2(gen, 127 + i) * Math.PI * 2;
        const ex = cx + Math.cos(a) * hw, ey = cy + Math.sin(a) * bh * 0.5;
        const len = (4 + ck * 8) * ph;
        c.globalAlpha = (cok ? 0.8 : 0.3) * (1 - ph);
        c.strokeStyle = hot; c.lineWidth = 1;
        c.beginPath();
        c.moveTo(ex + Math.cos(a) * len * 0.4, ey + Math.sin(a) * len * 0.4);
        c.lineTo(ex + Math.cos(a) * (len + 3), ey + Math.sin(a) * (len + 3));
        c.stroke();
      }

      // (no chest core. Twice now a glow on her chest has been the thing that
      // blew her middle to white; the current in her is the bolts, and the
      // light of it is the rim, the lobes and the sparks — all off her body.)

      // --- 5. full: the chassis sheathed. A corona the SHAPE OF HER pulsing on
      //     her outline — "ready" without a sound, and without a circle.
      if (ck >= 1 && cok) {
        c.globalCompositeOperation = 'source-over';
        const pulse = Math.sin(now * 18), rslot = Math.floor(now / 0.06);
        const rx0 = hw + 7 + pulse * 1.5, ry0 = bh * 0.56 + 5 + pulse * 1.5;
        // the sheath is a jittered outline: 22 points around her, each thrown
        // in or out per 60 ms slot, so it crackles instead of orbiting
        for (let pass = 0; pass < 2; pass++) {
          c.globalAlpha = pass ? 0.5 + pulse * 0.15 : 0.22 + pulse * 0.06;
          c.strokeStyle = pass ? '#ffffff' : col; c.lineWidth = pass ? 1.2 : 3.4;
          c.beginPath();
          for (let k2 = 0; k2 <= 22; k2++) {
            const a = (k2 % 22) / 22 * Math.PI * 2;
            const j = 1 + (hash2(rslot, 131 + (k2 % 22)) - 0.5) * 0.22;
            const px2 = cx + Math.cos(a) * rx0 * j, py2 = cy + Math.sin(a) * ry0 * j;
            if (k2 === 0) c.moveTo(px2, py2); else c.lineTo(px2, py2);
          }
          c.stroke();
        }
      }
      c.restore(); c.globalAlpha = 1;
    }
    // FIREDASH — combustion-engine exhaust: white-hot core at the feet,
    // conical flame body fading behind, shock diamonds and shine flashes
    if (this.dashT > 0) {
      // the hardware first, under its own light — see drawThrustBoots()
      if (typeof drawThrustBoots === 'function') drawThrustBoots(c, this);
      const dvx = this.dashVX || this.face * 900, dvy = this.dashVY || 0;
      const dn = Math.hypot(dvx, dvy) || 1;
      const ex = -dvx / dn, ey = -dvy / dn;          // exhaust direction (backwards)
      const pxn = -ey, pyn = ex;                     // perpendicular
      const now = performance.now();
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const foot of [-3.5, 3.5]) {              // twin nozzles, one per foot
        const bx = this.x + this.w / 2 + ex * 8 + pxn * foot;
        const by = this.y + this.h - 7 + ey * 6 + pyn * foot;
        const flick = 0.82 + Math.sin(now / 22 + foot) * 0.18;
        // layered cone: wide orange body → golden mid → white-hot core at the shoe
        for (const [len, wid, col, al] of [[62, 12, '#ff7a2e', 0.42], [42, 8, '#ffd76a', 0.6], [24, 5, '#ffffff', 0.9]]) {
          const L2 = len * flick;
          const tx = bx + ex * L2, ty = by + ey * L2;
          const g2 = c.createLinearGradient(bx, by, tx, ty);
          g2.addColorStop(0, col); g2.addColorStop(1, 'rgba(255,110,30,0)');
          c.fillStyle = g2; c.globalAlpha = al;
          c.beginPath();
          c.moveTo(bx + pxn * wid, by + pyn * wid);
          c.lineTo(bx - pxn * wid, by - pyn * wid);
          c.lineTo(tx, ty);
          c.closePath(); c.fill();
        }
        // shock diamonds along the plume — the jet-engine signature
        c.fillStyle = '#ffffff';
        for (let k = 1; k <= 3; k++) {
          const dd = (10 + k * 11) * flick, ds = (4 - k) * 1.5;
          const dx2 = bx + ex * dd, dy2 = by + ey * dd;
          c.globalAlpha = 0.75 - k * 0.18;
          c.beginPath();
          c.moveTo(dx2 + ex * ds * 1.6, dy2 + ey * ds * 1.6);
          c.lineTo(dx2 + pxn * ds, dy2 + pyn * ds);
          c.lineTo(dx2 - ex * ds * 1.6, dy2 - ey * ds * 1.6);
          c.lineTo(dx2 - pxn * ds, dy2 - pyn * ds);
          c.closePath(); c.fill();
        }
        // stray shine sparks flying off the plume
        for (let k = 0; k < 3; k++) {
          const sd = rnd(16, 58), sw = rnd(-9, 9);
          c.globalAlpha = rnd(0.3, 0.8);
          c.fillRect(bx + ex * sd + pxn * sw - 1, by + ey * sd + pyn * sw - 1, 2, 2);
        }
        // nozzle glow at the shoe
        const ng = c.createRadialGradient(bx, by, 1, bx, by, 9);
        ng.addColorStop(0, '#ffffff'); ng.addColorStop(1, 'rgba(255,160,60,0)');
        c.globalAlpha = 0.95; c.fillStyle = ng;
        c.beginPath(); c.arc(bx, by, 9, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // THE CHARGE'S CRACKLE — the first fourteen cells of the supercharge effects
    // sheet, on chargeT rather than on the swing. Only while the charge is
    // ALLOWED: the update loop already greys its particles when it is not
    // (`!this.chargeOk`), and answering a refused charge with bright energy
    // would promise a strike that is not coming.
    if (this.chargeT > 0 && this.chargeOk && this.swirlT <= 0) {
      const FX = HERO_BURST_FX;
      const p = clamp(this.chargeT / CHARGE_READY, 0, 1);
      // world units, and facing applies here — she charges at the claw she is
      // pointing with, so a fixed +x would put it behind her half the time
      this.drawSwingFx(c, FX, FX.charge, p,
                       this.x + this.w / 2 + this.faceVis * FX.wdx,
                       this.y + this.h / 2 + FX.wdy, FX.wsize);
    }
    // THE MEND'S LIGHT. Five drawn plates (assets/source/hero/delivered/v4/
    // heal_fx.png) instead of the stroked circle that stood in for them: a spark
    // that swells to a sparkle burst, turns over once, and falls away. Blended
    // with 'lighter' because that is what it IS — the plates carry their own
    // soft matte and a bloom added as light needs no cutout, which is also why
    // this one generated sheet escapes the art-prompts rule against generating
    // pure glow.
    //
    // The ring stays as the fallback rather than being deleted. The engine never
    // assumes it has the good version, and a heal with no feedback at all while
    // a 76 KB sheet decodes is worse than the circle ever was.
    if (this.healT > 0) {
      const FX = HERO_HEAL_FX;
      const im = MEDIA_RAW[FX.key];
      const mx = this.x + this.w / 2, my = this.y + this.h / 2;
      if (im && im.complete && im.naturalWidth) {
        const cw = im.naturalWidth / FX.cells;
        const f = clamp(Math.floor(this.healT / 0.85 * FX.cells), 0, FX.cells - 1);
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = FX.alpha;
        c.drawImage(im, f * cw, 0, cw, im.naturalHeight,
                    mx - FX.size / 2, my - FX.size / 2, FX.size, FX.size);
        c.restore();
      } else {
        mediaFetch(FX.key, true);
        c.strokeStyle = '#aef7d8'; c.globalAlpha = 0.7; c.lineWidth = 2;
        c.beginPath(); c.arc(mx, my, 26 - this.healT * 18, 0, 7); c.stroke();
        c.globalAlpha = 1;
      }
    }
  }
}

// ================= PROJECTILES =================
class Proj {
  constructor(x, y, vx, vy, friendly, dmg, r, color, grav, life) {
    this.x = x; this.y = y; this.vx = vx; this.vy = vy;
    this.friendly = friendly; this.dmg = dmg; this.r = r; this.color = color;
    this.grav = grav || 0; this.life = life || 3; this.dead = false; this.el = null;
  }
  box() { return { x: this.x - this.r, y: this.y - this.r, w: this.r * 2, h: this.r * 2 }; }
  // WHAT LOOKS SHARP CUTS (owner, 2026-11-17, of the rhino's horn: "is not hurting me when
  // touching them"). The sweep that correction asks for found the same fault here: a feather
  // drawn 52 long, a void lance 115 long and an ice shard 42 long all hurt in the little square
  // at their middle, so the point of the lance went through her. A projectile that wears a
  // sprite is as long as its sprite: how far it reaches each side of its middle, along its flight.
  reach() {
    // (measured off the drawn pixels by tests/sharp.cjs: lance 57 a side, fast feather 20, shard 16)
    if (this.glcFx === 'lance') return 44;
    if (this.glcFx === 'shard') return 8;
    if (this.feather) return 13;   // the blade drawn 40 long whatever its speed (js/talon.js TH.fea)
    // a generated shard (js/bossvfx.js) is drawn ~2.4 r from its middle to its point
    if (this.vfx === 'chime_shard') return this.r * 1.4;
    return 0;
  }
  boxes() {
    const L = this.reach(); if (!(L > 0)) return [this.box()];
    const sp = Math.hypot(this.vx, this.vy) || 1, hx = this.vx / sp, hy = this.vy / sp, out = [];
    const n = Math.max(2, Math.ceil(L / this.r));
    for (let i = -n; i <= n; i++) { const d = L * i / n; out.push({ x: this.x + hx * d - this.r, y: this.y + hy * d - this.r, w: this.r * 2, h: this.r * 2 }); }
    return out;
  }
  touches(t) { return this.boxes().some(q => aabb(q, t)); }
  update(dt) {
    this.life -= dt; if (this.life <= 0) { this.dead = true; return; }
    this.vy += this.grav * dt;
    const sx = this.x, sy = this.y;
    this.x += this.vx * dt; this.y += this.vy * dt;
    const bump = shotSweep(sx, sy, this.x, this.y);
    if (bump) {
      this.x = bump.x; this.y = bump.y;
      this.dead = true; burst(this.x, this.y, 6, this.color, 130, 0.3, 400, 2, true);
      if (this.vfxEnd && typeof bossVfx === 'function' && !G.artProbe) bossVfx(this.vfxEnd, this.x, this.y, { h: this.r * 12 });
      return;
    }
    if (this.friendly) {
      const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
      for (const e of targets) {
        if (e.dead || e.disabled || e.rescued) continue;
        if (aabb(this.box(), hurtBoxOf(e))) {
          const dealt = dealDmg(e, this.dmg, this.el || armEl(), this.x, this.y, false, 'projectile'); this.dead = true;
          if (dealt <= 0) return;
          if (this.freeze) {                       // HALT: holds a target still
            e.stagT = Math.max(e.stagT || 0, 2.0);
            burst(this.x, this.y, 14, ELEM.glazz.glow, 200, 0.6, 40, 3, true);
          }
          if (this.pool) {                         // FORGE: splash where it lands
            for (const o of targets) {
              if (o === e || o.dead) continue;
              if (Math.hypot(o.x + o.w / 2 - this.x, o.y + o.h / 2 - this.y) < 78)
                dealDmg(o, Math.round(this.dmg * 0.6), 'hott', o.x + o.w / 2, o.y);
            }
            burst(this.x, this.y, 18, ELEM.hott.glow, 260, 0.7, 260, 4, true);
          }
          if (this.chain > 0) {                    // ARCLIGHT: jumps onward
            let best = null, bd = 190;
            for (const o of targets) {
              if (o === e || o.dead) continue;
              const d = Math.hypot(o.x + o.w / 2 - this.x, o.y + o.h / 2 - this.y);
              if (d < bd) { bd = d; best = o; }
            }
            if (best) {
              const nx = best.x + best.w / 2, ny = best.y + best.h / 2;
              const j = new Proj(this.x, this.y, (nx - this.x) * 4, (ny - this.y) * 4, true,
                                 Math.round(this.dmg * 0.75), this.r, this.color, 0, 0.3);
              j.el = this.el; j.chain = this.chain - 1; G.projs.push(j);
            }
          }
          if (!(e instanceof Boss) && e.kind !== 'turret') {
            e.kbT = 0.22; e.vx += Math.sign(this.vx) * 260; e.vy -= 120;
          }
          sfx('hit'); burst(this.x, this.y, 10, this.color, 200, 0.35, 200, 3, true);
          if (e.hp <= 0) e.die(Math.sign(this.vx), -0.3);
          return;
        }
      }
    } else if (!player.dead && this.touches(player)) {
      this.dead = true;
      player.hurt(DF().edmg, this.x, this.src);
      if (this.vfxEnd && typeof bossVfx === 'function' && !G.artProbe) bossVfx(this.vfxEnd, this.x, this.y, { h: this.r * 12 });
      if (this.frost) {                          // Archivist beam: frozen joints
        player.slowT = Math.max(player.slowT, 2);
        burst(this.x, this.y, 12, '#bfe8ff', 180, 0.5, 100, 2.5, true);
      }
    }
  }
  draw(c) {
    // TALONHOST's metallic feathers wear the sheet's own art
    if (this.feather && typeof drawFeather === 'function' && drawFeather(c, this)) return;
    // GLACIERE's void lance and ice shards wear hers
    if (this.glcFx && typeof drawGlcProj === 'function' && drawGlcProj(c, this)) return;
    // QUANTUM CLAW's wave wears her own claw-light (drawClawWave)
    if (this.clawWave && drawClawWave(c, this)) return;
    // a boss's shot that wears a generated strip (js/bossvfx.js): nose first along its flight
    if (this.vfx && typeof drawBossVfxLoop === 'function'
      && drawBossVfxLoop(c, this.vfx, (G.time || 0) + this.x * 0.013, this.x, this.y, this.r * 5.2, false, Math.atan2(this.vy, this.vx), 1)) return;
    c.shadowColor = this.color; c.shadowBlur = 12; c.fillStyle = this.color;
    c.beginPath(); c.arc(this.x, this.y, this.r, 0, 7); c.fill();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.beginPath(); c.arc(this.x, this.y, this.r * 0.4, 0, 7); c.fill();
  }
}

// ================= MOVING PLATFORMS =================
// Powered rail slabs for the later zones: each one ping-pongs between two
// anchors on a smooth cosine, carries whoever rides it, and is ONE-WAY —
// she jumps up through it freely and only lands from above.
// ===========================================================================
// THE GRINDER. A cone sitting still on the floor is a warning sign, not a
// threat — you route around it once and never think about it again. A wheel
// that PATROLS the rail is a different thing entirely: it has to be read, timed
// and beaten, and it turns a static wall into a piece of play.
//
// It is built like a machine that would actually exist in this factory: a
// bolted hub, spokes under tension, and a hardened tooth ring that bites the
// rail it runs on and throws sparks off it. Rotation is derived from distance
// travelled, never from a timer, because a wheel that slides instead of rolling
// is the one thing the eye catches instantly.
// ===========================================================================
class SawWheel {
  constructor(x0, x1, ty) {
    this.r = 19;
    this.railY = ty * TILE;                 // top of the hazard rail
    this.x0 = x0 + this.r; this.x1 = x1 - this.r;
    if (this.x1 < this.x0) { const m = (x0 + x1) / 2; this.x0 = this.x1 = m; }
    this.x = this.x0; this.y = this.railY + TILE - this.r * 0.62;
    this.spd = 74 + ((x0 * 7919) % 40);     // each rail runs at its own pace
    this.dir = ((x0 / TILE) | 0) % 2 ? 1 : -1;
    this.rot = 0; this.sparkT = 0; this.arcSeed = 0; this.arcT = 0;
  }
  update(dt) {
    const span = this.x1 - this.x0;
    if (span <= 1) { this.rot += dt * 5; return; }
    const nx = this.x + this.dir * this.spd * dt;
    if (nx > this.x1) { this.x = this.x1; this.dir = -1; }
    else if (nx < this.x0) { this.x = this.x0; this.dir = 1; }
    else this.x = nx;
    // rolling, not sliding: the tooth ring turns exactly as far as it travelled
    this.rot += (this.dir * this.spd * dt) / this.r;
    // the arc re-strikes on its own clock, so it flickers instead of spinning
    this.arcT -= dt;
    if (this.arcT <= 0) { this.arcT = 0.055; this.arcSeed = (this.arcSeed + 5) % 12; }
    // it grinds where it touches
    this.sparkT -= dt;
    if (this.sparkT <= 0 && typeof addPart === 'function') {
      this.sparkT = 0.035;
      for (let i = 0; i < 2; i++)
        addPart(this.x - this.dir * this.r * 0.55, this.y + this.r * 0.86,
          -this.dir * rnd(90, 260), rnd(-140, -20), rnd(0.18, 0.38),
          chance(0.5) ? '#fff0c0' : '#ffa23c', rnd(1.6, 2.6), 620, true);
    }
    // and it hurts, above the rail, which is the entire point of it moving
    if (player && !player.dead && player.iT <= 0) {
      const dx = (player.x + player.w / 2) - this.x, dy = (player.y + player.h / 2) - this.y;
      if (Math.hypot(dx, dy) < this.r + 12) player.hurt(1, this.x);
    }
  }
  draw(c2) {
    const P = PAL[G.roomDef.zone];
    c2.save();
    c2.translate(this.x, this.y);
    // the shadow it casts into its own trench
    c2.globalAlpha = 0.4; c2.fillStyle = '#000';
    c2.beginPath(); c2.ellipse(0, this.r * 0.9, this.r * 0.95, 4, 0, 0, 7); c2.fill();
    c2.globalAlpha = 1;
    c2.rotate(this.rot);
    const R = this.r;
    // hardened tooth ring — swept, so the leading edge of each tooth is the
    // one that would catch
    c2.fillStyle = rkMix('#8f9daa', P.edge, 0.12);
    c2.beginPath();
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * Math.PI * 2, a1 = ((i + 0.42) / N) * Math.PI * 2, a2 = ((i + 1) / N) * Math.PI * 2;
      c2.lineTo(Math.cos(a0) * R * 0.82, Math.sin(a0) * R * 0.82);
      c2.lineTo(Math.cos(a1) * R * 1.16, Math.sin(a1) * R * 1.16);
      c2.lineTo(Math.cos(a2) * R * 0.82, Math.sin(a2) * R * 0.82);
    }
    c2.closePath(); c2.fill();
    c2.strokeStyle = '#141a22'; c2.lineWidth = 1.4; c2.stroke();
    // the honed inner edge of the ring
    c2.strokeStyle = '#eaf4ff'; c2.globalAlpha = 0.5; c2.lineWidth = 1.4;
    c2.beginPath(); c2.arc(0, 0, R * 0.8, 0, 7); c2.stroke();
    c2.globalAlpha = 1;
    // disc, spokes, bolted hub
    const g = c2.createRadialGradient(-R * 0.3, -R * 0.35, 2, 0, 0, R * 0.8);
    g.addColorStop(0, '#7c8996'); g.addColorStop(1, '#2b333d');
    c2.fillStyle = g;
    c2.beginPath(); c2.arc(0, 0, R * 0.78, 0, 7); c2.fill();
    c2.strokeStyle = '#0e131a'; c2.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c2.beginPath(); c2.moveTo(Math.cos(a) * R * 0.2, Math.sin(a) * R * 0.2);
      c2.lineTo(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72); c2.stroke();
    }
    c2.fillStyle = '#5d6975';
    c2.beginPath(); c2.arc(0, 0, R * 0.26, 0, 7); c2.fill();
    c2.strokeStyle = '#0e131a'; c2.lineWidth = 1.1; c2.stroke();
    c2.fillStyle = '#0e131a';
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      c2.beginPath(); c2.arc(Math.cos(a) * R * 0.16, Math.sin(a) * R * 0.16, 1.5, 0, 7); c2.fill();
    }
    // ---- IT IS ELECTRIC ----------------------------------------------
    // The blade is not merely sharp, it is LIVE: the tooth ring carries a
    // charge that lights its own edge and jumps to whatever is nearest. An
    // arc is the cheapest possible way to say "do not touch this", and it
    // is the thing that stops a wheel reading as a cog.
    c2.globalCompositeOperation = 'lighter';
    c2.globalAlpha = 0.55 + Math.sin(this.rot * 3) * 0.2;
    c2.strokeStyle = '#bdf0ff'; c2.lineWidth = 2.2;
    c2.beginPath(); c2.arc(0, 0, R * 1.02, 0, 7); c2.stroke();
    c2.globalAlpha = 0.9; c2.strokeStyle = '#ffffff'; c2.lineWidth = 1;
    // arcs jumping tooth to tooth
    const AN = 12;
    for (let i = 0; i < 3; i++) {
      const j = ((this.arcSeed || 0) + i * 5) % AN;
      const a0 = (j / AN) * Math.PI * 2, a1 = ((j + 1) / AN) * Math.PI * 2;
      const mid = (a0 + a1) / 2, bulge = R * (1.1 + ((j * 7) % 5) / 16);
      c2.beginPath();
      c2.moveTo(Math.cos(a0) * R * 1.14, Math.sin(a0) * R * 1.14);
      c2.quadraticCurveTo(Math.cos(mid) * bulge * 1.32, Math.sin(mid) * bulge * 1.32,
                          Math.cos(a1) * R * 1.14, Math.sin(a1) * R * 1.14);
      c2.stroke();
    }
    c2.globalAlpha = 0.6; c2.fillStyle = '#9fe8ff';
    c2.beginPath(); c2.arc(0, 0, R * 0.14, 0, 7); c2.fill();
    c2.restore();
  }
}
// ===========================================================================
// THE CHAINSAW RIG. A blade on a rail, running back and forth inside its own
// housing — and the thing that makes it read as dangerous is not the blade, it
// is the SPARKS. A saw that slides silently along a bar is a moving rectangle.
// One that throws a rooster-tail of sparks off the rail while it travels, and
// slams into its housing at each end hard enough to shower the floor, is a
// machine that is working, and working is what makes it frightening.
//
// So there are two spark sources, and they are different on purpose:
//   TRAVEL   a thin continuous spray off the shoe where the carriage grinds
//            the rail, thrown BACKWARD from the direction of travel, scaled by
//            how fast it is going — so it thins out at the ends of the stroke
//            where the saw slows, and fans at the middle where it is quickest.
//   IMPACT   a hard burst at each end when it hits the box, plus a screech and
//            a kick of the camera. It fires once per arrival, latched, because
//            an impact that repeats every frame while the saw sits at the end
//            is not an impact, it is a fountain.
//
// It travels on the same eased path the moving platforms use, so it is always
// slowest at the ends: there is always a window to cross, and the window is
// visible from across the room because the sparks stop.
// ===========================================================================
class SawRig {
  constructor(tx, ty, spec) {
    this.r = 15;                                   // blade radius
    this.x0 = tx * TILE + TILE / 2;
    this.y0 = ty * TILE - 2;                       // the blade rides on the deck
    this.x1 = this.x0 + ((spec && spec[0]) || 0) * TILE;
    this.y1 = this.y0 + ((spec && spec[1]) || 0) * TILE;
    this.per = Math.max(1.6, (spec && spec[2]) || 3.2);
    this.ph = Math.random() * this.per;
    const u0 = (1 - Math.cos(this.ph / this.per * Math.PI * 2)) / 2;
    this.x = this.x0 + (this.x1 - this.x0) * u0;
    this.y = this.y0 + (this.y1 - this.y0) * u0;
    this.spin = 0; this.sp = 0; this.end = 0; this.hitT = 0;
  }
  update(dt) {
    const px = this.x, py = this.y;
    this.ph += dt;
    const u = (1 - Math.cos(this.ph / this.per * Math.PI * 2)) / 2;
    this.x = this.x0 + (this.x1 - this.x0) * u;
    this.y = this.y0 + (this.y1 - this.y0) * u;
    const dx = this.x - px, dy = this.y - py;
    this.sp = Math.hypot(dx, dy) / Math.max(dt, 1e-4);
    this.spin += dt * (26 + this.sp * 0.06);       // the blade never stops
    if (this.hitT > 0) this.hitT -= dt;
    // THE ENDS OF THE STROKE. Latched, so the shower fires on arrival and not
    // once per frame for as long as it rests there.
    const at = u < 0.02 ? -1 : u > 0.98 ? 1 : 0;
    if (at && at !== this.end) {
      this.end = at;
      this.hitT = 0.22;
      const dirx = this.x1 - this.x0, diry = this.y1 - this.y0;
      const n = Math.hypot(dirx, diry) || 1;
      const sx = this.x + dirx / n * this.r * at, sy = this.y + diry / n * this.r * at;
      for (let i = 0; i < 16; i++) {
        const a = Math.atan2(-diry, -dirx) * at + rnd(-1.1, 1.1);
        const v = rnd(90, 320);
        addPart(sx, sy, Math.cos(a) * v, Math.sin(a) * v - rnd(0, 60),
          rnd(0.22, 0.6), i % 3 ? '#ffb347' : '#fff3d0', rnd(1.5, 3), 780, true);
      }
      // only when the player can actually see it hit — a saw grinding in a
      // room she has walked away from should not shake her camera
      if (Math.abs(this.x - cam.x - 480) < 620 && Math.abs(this.y - cam.y - 270) < 400) {
        sfx('grind'); cam.shake = Math.max(cam.shake, 3.5);
      }
    } else if (!at) this.end = 0;
    // THE TRAVELLING SPRAY, off the shoe, thrown back down the rail
    if (this.sp > 22 && parts.length < 420) {
      const k = clamp(this.sp / 260, 0, 1);
      const n = Math.random() < k ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const back = Math.atan2(-dy, -dx) + rnd(-0.5, 0.5);
        const v = rnd(40, 150) * (0.4 + k);
        addPart(this.x - dx / Math.max(1, Math.hypot(dx, dy)) * this.r * 0.8,
          this.y + this.r * 0.55,
          Math.cos(back) * v, Math.sin(back) * v - rnd(10, 70),
          rnd(0.14, 0.4), Math.random() < 0.3 ? '#fff3d0' : '#ffa235', rnd(1, 2.2), 900, true);
      }
    }
    if (!player.dead && player.iT <= 0
        && Math.abs(player.x + player.w / 2 - this.x) < this.r + player.w * 0.4
        && Math.abs(player.y + player.h / 2 - this.y) < this.r + player.h * 0.4) {
      player.hurt(DF().edmg, this.x, 'saw.blade');
      burst(this.x, this.y, 10, '#ff8a4a', 240, 0.5, 700, 3, true);
    }
  }
  draw(c) {
    const P = PAL[G.roomDef.zone];
    // the rail it runs on, and the housing box at each end
    c.save();
    c.strokeStyle = 'rgba(120,132,148,0.55)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(this.x0, this.y0); c.lineTo(this.x1, this.y1); c.stroke();
    c.strokeStyle = 'rgba(40,48,58,0.9)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(this.x0, this.y0); c.lineTo(this.x1, this.y1); c.stroke();
    for (const e of [[this.x0, this.y0, -1], [this.x1, this.y1, 1]]) {
      const hot = this.hitT > 0 && this.end === e[2] ? this.hitT / 0.22 : 0;
      c.fillStyle = '#2b3340'; rr(c, e[0] - 9, e[1] - 13, 18, 26, 4); c.fill();
      c.strokeStyle = hot ? '#ffd08a' : 'rgba(150,165,185,0.5)';
      c.lineWidth = hot ? 2.5 : 1.5;
      rr(c, e[0] - 9, e[1] - 13, 18, 26, 4); c.stroke();
      c.fillStyle = 'rgba(90,100,115,0.9)';
      c.fillRect(e[0] - 5, e[1] - 9, 3, 3); c.fillRect(e[0] + 2, e[1] + 6, 3, 3);
    }
    c.restore();
    // THE CARRIAGE. Drawn as a body with the blade in FRONT of it, because the
    // first version drew ten open strokes on a bare disc and what came out was
    // a white star — a sea urchin on a wire, not a machine. A saw blade is a
    // solid plate with teeth cut into its rim, and the teeth only read as teeth
    // if the plate behind them is there to be cut from.
    const dirx = (this.x1 - this.x0) || 1, diry = this.y1 - this.y0;
    const along = Math.atan2(diry, dirx);
    const back = this.sp > 4 ? (this.x < (this.x0 + this.x1) / 2 ? -1 : 1) : -1;
    c.save();
    c.translate(this.x, this.y);
    // motor body, sitting behind the blade along the rail
    c.save();
    c.rotate(along);
    // TRAILING the blade, not hidden behind it. At first the body was drawn
    // centred on the hub, where a blade of the same size covers it completely —
    // so the rig read as a disc floating on a wire with no machine driving it.
    const bx = back * (this.r * 0.95) - 11;
    c.fillStyle = '#232a34';
    rr(c, bx, -10, 22, 20, 4); c.fill();
    c.strokeStyle = 'rgba(150,168,190,0.55)'; c.lineWidth = 1.4;
    rr(c, bx, -10, 22, 20, 4); c.stroke();
    c.fillStyle = '#39424f';
    for (let i2 = 0; i2 < 3; i2++) c.fillRect(bx + 4 + i2 * 5, -6, 3, 12);
    // the drive arm reaching from the motor to the hub
    c.strokeStyle = 'rgba(170,186,206,0.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(bx + (back > 0 ? 0 : 22), 0); c.lineTo(0, 0); c.stroke();
    c.fillStyle = P.glow;
    c.globalAlpha = 0.55 + Math.sin(this.spin * 4) * 0.25;
    c.fillRect(bx + 2, 5, 18, 2);
    c.globalAlpha = 1;
    c.restore();
    // the blade: one filled plate, teeth cut around its rim
    c.save();
    c.rotate(this.spin);
    const R = this.r, root = R * 0.74, N = 12;
    c.beginPath();
    for (let i2 = 0; i2 < N; i2++) {
      const a0 = i2 / N * Math.PI * 2, a1 = (i2 + 0.42) / N * Math.PI * 2, a2 = (i2 + 1) / N * Math.PI * 2;
      if (!i2) c.moveTo(Math.cos(a0) * root, Math.sin(a0) * root);
      else c.lineTo(Math.cos(a0) * root, Math.sin(a0) * root);
      c.lineTo(Math.cos(a0 + 0.02) * R, Math.sin(a0 + 0.02) * R);   // leading edge
      c.lineTo(Math.cos(a1) * R, Math.sin(a1) * R);
      c.lineTo(Math.cos(a2) * root, Math.sin(a2) * root);
    }
    c.closePath();
    const bg = c.createLinearGradient(-R, -R, R, R);
    bg.addColorStop(0, '#aab6c4'); bg.addColorStop(0.5, '#7c8896'); bg.addColorStop(1, '#5d6874');
    c.fillStyle = bg; c.fill();
    c.strokeStyle = 'rgba(240,248,255,0.55)'; c.lineWidth = 1; c.stroke();
    // hub and bolts
    c.fillStyle = '#39424f';
    c.beginPath(); c.arc(0, 0, R * 0.3, 0, 7); c.fill();
    c.fillStyle = '#1b2029';
    c.beginPath(); c.arc(0, 0, R * 0.12, 0, 7); c.fill();
    c.fillStyle = 'rgba(200,214,230,0.7)';
    for (let i2 = 0; i2 < 3; i2++) {
      const a3 = i2 / 3 * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a3) * R * 0.46, Math.sin(a3) * R * 0.46, 1.4, 0, 7); c.fill();
    }
    c.restore();
    // it is turning far too fast to see: one soft ring sells the speed
    c.save();
    c.globalAlpha = 0.22;
    c.strokeStyle = '#e8f0fa'; c.lineWidth = R * 0.24;
    c.beginPath(); c.arc(0, 0, R * 0.88, 0, 7); c.stroke();
    c.restore();
    c.restore();
    // heat glow, brighter the harder it is working
    c.save();
    c.globalCompositeOperation = 'lighter';
    const k = 0.10 + clamp(this.sp / 300, 0, 1) * 0.16 + (this.hitT > 0 ? 0.3 : 0);
    const g2 = c.createRadialGradient(this.x, this.y, 2, this.x, this.y, this.r * 2.4);
    g2.addColorStop(0, 'rgba(255,176,90,' + k.toFixed(3) + ')');
    g2.addColorStop(1, 'rgba(255,120,40,0)');
    c.fillStyle = g2;
    c.beginPath(); c.arc(this.x, this.y, this.r * 2.4, 0, 7); c.fill();
    c.restore();
  }
}
class MovingPlat {
  constructor(tx, ty, spec) {
    // spec: [dxTiles, dyTiles, periodSec, widthTiles?]
    const wT = (spec && spec[3]) || 3;
    this.w = wT * TILE; this.h = 12;
    this.x0 = tx * TILE; this.y0 = ty * TILE - this.h;
    this.x1 = this.x0 + ((spec && spec[0]) || 0) * TILE;
    this.y1 = this.y0 + ((spec && spec[1]) || 0) * TILE;
    this.per = Math.max(1.4, (spec && spec[2]) || 3.4);
    this.ph = 0; this.x = this.x0; this.y = this.y0;
    this.fdx = 0; this.fdy = 0;
  }
  update(dt) {
    this.ph += dt;
    const k = (1 - Math.cos(this.ph / this.per * Math.PI * 2)) / 2;   // 0→1→0
    const nx = this.x0 + (this.x1 - this.x0) * k;
    const ny = this.y0 + (this.y1 - this.y0) * k;
    this.fdx = nx - this.x; this.fdy = ny - this.y;
    this.x = nx; this.y = ny;
  }
  draw(c) {
    const P = PAL[G.roomDef.zone];
    const moving = Math.abs(this.fdx) + Math.abs(this.fdy) > 0.01;
    c.save();
    // the rail slab wears the same authored deck the built world does, so a
    // moving platform never reads as a different material to stand on
    if (typeof drawDeck === 'function' && typeof platVariant === 'function'
        && drawDeck(c, this.x, this.y - 5, this.w, 30, platVariant())) {
      // its own rail line and thruster wash still tell you it TRAVELS
      c.strokeStyle = 'rgba(150,170,190,0.14)'; c.lineWidth = 2;
      c.setLineDash([4, 7]);
      c.beginPath();
      c.moveTo(this.x0 + this.w / 2, this.y0 + this.h / 2);
      c.lineTo(this.x1 + this.w / 2, this.y1 + this.h / 2);
      c.stroke(); c.setLineDash([]);
      if (moving) {
        const dir = Math.atan2(this.fdy, this.fdx) + Math.PI;
        const jx = this.x + this.w / 2 + Math.cos(dir) * this.w * 0.5;
        const jy = this.y + this.h / 2 + Math.sin(dir) * 8;
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
        const jg = c.createRadialGradient(jx, jy, 1, jx, jy, 14);
        jg.addColorStop(0, P.glow); jg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = jg; c.beginPath(); c.arc(jx, jy, 14, 0, 7); c.fill();
        c.restore();
      }
      c.restore();
      return;
    }
    // rail ghost: the travel line, faint, so the timing is readable
    c.strokeStyle = 'rgba(150,170,190,0.14)'; c.lineWidth = 2;
    c.setLineDash([4, 7]);
    c.beginPath();
    c.moveTo(this.x0 + this.w / 2, this.y0 + this.h / 2);
    c.lineTo(this.x1 + this.w / 2, this.y1 + this.h / 2);
    c.stroke(); c.setLineDash([]);
    // slab body: dark metal, chamfered, with the zone's light on its lip
    const g = c.createLinearGradient(0, this.y, 0, this.y + this.h);
    g.addColorStop(0, '#4a5462'); g.addColorStop(0.35, '#2c323c'); g.addColorStop(1, '#171b22');
    c.fillStyle = g; rr(c, this.x, this.y, this.w, this.h, 4); c.fill();
    c.strokeStyle = '#0c0f14'; c.lineWidth = 2; rr(c, this.x, this.y, this.w, this.h, 4); c.stroke();
    // emissive top strip — her landing surface, always readable
    c.fillStyle = P.glow; c.globalAlpha = 0.85;
    rr(c, this.x + 3, this.y + 1.5, this.w - 6, 3, 2); c.fill();
    c.globalAlpha = 1;
    // side thruster wash when it moves
    if (moving) {
      const dir = Math.atan2(this.fdy, this.fdx) + Math.PI;
      const jx = this.x + this.w / 2 + Math.cos(dir) * this.w * 0.5;
      const jy = this.y + this.h / 2 + Math.sin(dir) * 8;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
      const jg = c.createRadialGradient(jx, jy, 1, jx, jy, 14);
      jg.addColorStop(0, P.glow); jg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = jg; c.beginPath(); c.arc(jx, jy, 14, 0, 7); c.fill();
      c.restore();
    }
    // underside vents
    c.fillStyle = 'rgba(8,10,14,0.8)';
    for (let i = 0; i < Math.floor(this.w / 22); i++)
      c.fillRect(this.x + 8 + i * 22, this.y + this.h - 3, 10, 2);
    c.restore();
  }
}
// ride resolve, run every frame after her physics: standing on a slab means
// the slab's motion is hers too. One-way from above; never a head bonk.
function platRide(p) {
  if (!G.plats || !G.plats.length || p.dead) return;
  for (const pl of G.plats) {
    if (p.x + p.w <= pl.x + 2 || p.x >= pl.x + pl.w - 2) continue;
    const feet = p.y + p.h;
    const catchBand = 12 + Math.abs(pl.fdy) * 2;
    if (p.vy >= -1 && feet >= pl.y - 5 && feet <= pl.y + catchBand) {
      if (!p.on && p.vy > 420) {                 // real landing: squash + dust
        p.landT = p.vy > 700 ? 0.22 : 0.12; p.land0 = p.landT;
        sfx('land');
        burst(p.x + p.w / 2, pl.y, 6, '#9fb8c8', 90, 0.35, 500, 2);
      }
      p.x += pl.fdx;
      p.y = pl.y - p.h;
      p.vy = Math.min(p.vy, Math.max(0, pl.fdy * 60));
      p.on = true; p.coyote = 0.1;
      p.airJumps = hasMod('djump') ? (hasSkill('triple') ? 2 : 1) : 0;
      return;
    }
  }
}

// ================= PICKUPS =================
// open air from a pickup to her, sampled every 12 px through the tile grid
function scrapSees(o) {
  const x0 = o.x + o.w / 2, y0 = o.y + o.h / 2;
  const dx = player.x + player.w / 2 - x0, dy = player.y + player.h / 2 - y0;
  const n = Math.ceil(Math.hypot(dx, dy) / 12);
  for (let i = 1; i < n; i++) {
    if (solidAt(Math.floor((x0 + dx * i / n) / TILE), Math.floor((y0 + dy * i / n) / TILE))) return false;
  }
  return true;
}
class Scrap {
  constructor(x, y, val) {
    this.x = x; this.y = y; this.w = 10; this.h = 10; this.val = val;
    this.vx = rnd(-130, 130); this.vy = rnd(-320, -120); this.t = rnd(0, 9);
    this.dead = false;
  }
  update(dt) {
    this.t += dt;
    if (this.rest === undefined) this.rest = 0;
    // A shard that lands in spikes, or on a ledge you cannot stand on, used to be
    // gone for good. After a moment at rest it drifts to you instead.
    const settled = this.rest > 1.2;
    // ...but never THROUGH rock. Scrap left in a sealed pocket — behind a
    // hollow wall, under a brittle crust, in a cave's hidden hold — used to
    // fly straight out through the stone the moment she came near, so the
    // secret paid before it was found. It drifts only along open air now;
    // cut the seal and the line opens.
    if (settled && !player.dead && dist2(this.x, this.y, player.x, player.y) < 320 * 320 && scrapSees(this)) {
      const dx = player.x + 12 - this.x, dy = player.y + 18 - this.y, d = Math.hypot(dx, dy) || 1;
      this.x += dx / d * 300 * dt; this.y += dy / d * 300 * dt;
      this.vx = 0; this.vy = 0;
      if (chance(dt * 8)) addPart(this.x, this.y, 0, -30, 0.4, '#ffd76a', 1.6, 0, true);
      if (aabb(this, player)) { this.dead = true; bankScrap(this.val); sfx('pick'); }
      return;
    }
    if (hasCrest('magnet') && !player.dead && dist2(this.x, this.y, player.x, player.y) < 210 * 210) {
      const dx = player.x + 12 - this.x, dy = player.y + 18 - this.y, d = Math.hypot(dx, dy) || 1;
      this.vx += dx / d * 1900 * dt; this.vy += dy / d * 1900 * dt;
    } else this.vy += 900 * dt;
    const pv = this.vy;
    const col = moveEnt(this, dt);
    if (col.d) { this.vy = pv < -50 ? 0 : -pv * 0.35; this.vx *= 0.82; }
    if (col.l || col.r) this.vx = 0;
    this.rest = (col.d && Math.abs(this.vy) < 30 && Math.abs(this.vx) < 20) ? this.rest + dt : 0;
    if (!player.dead && aabb(this, player)) {
      this.dead = true; bankScrap(this.val); sfx('pick');
      addPart(this.x, this.y, 0, -60, 0.4, '#ffd76a', 3, 0, true);
    }
  }
  draw(c) {
    const s = this.size || (this.val >= 15 ? 6 : 4);
    c.save(); c.translate(this.x + 5, this.y + 5); c.rotate(this.t * 3);
    c.shadowColor = '#ffd76a'; c.shadowBlur = 8; c.fillStyle = '#ffd76a';
    c.fillRect(-s / 2, -s / 2, s, s);
    c.restore(); c.shadowBlur = 0;
  }
}
// THE HUSK — what is left standing where HZD-99 fell.
// Hollow Knight leaves a shade you must fight. A repair unit leaves something
// worse and more personal: her own previous chassis, still upright, still running
// the last orders she gave it, with the broadcast already behind its eyes. It
// holds the scrap and the charge she was carrying.
// Two ways to take it back, and they are not equal — walk into it and it gives up
// the scrap, or play the Song first and it remembers itself, releasing the charge
// as well. The recovery uses the one power that is hers.
class Pouch {
  constructor(x, y, amount) {
    this.x = x; this.y = y; this.w = 22; this.h = 30; this.amount = amount;
    this.vy = 0; this.vx = 0; this.dead = false; this.t = 0;
    this.calmed = false;                 // has the Song reached it
    this.volts = (G.save.pouchVolts || 0);
    this.drift = chance(0.5) ? 1 : -1;
    this.hypnoT = 0; this.stagT = 0; this.kind = 'husk';
  }
  update(dt) {
    this.t += dt;
    // the Song calms it — the same call that charms mimics
    if (!this.calmed && this.hypnoT > 0) {
      this.calmed = true;
      burst(this.x + 11, this.y + 12, 22, ELEM.murr.glow, 240, 0.8, -40, 3, true);
      sfx('powerUp'); G.toast(t('husk_calm'));
    }
    // it paces where it fell until it is calmed, then waits for her
    if (!this.calmed) {
      this.vx = this.drift * 22 * (0.6 + Math.sin(this.t * 1.6) * 0.4);
      if (!groundAhead(this, this.drift)) this.drift *= -1;
    } else this.vx = 0;
    this.vy += 900 * dt;
    const col = moveEnt(this, dt);
    if (col.l || col.r) this.drift *= -1;
    if (!player.dead && aabb(this, player)) {
      this.dead = true;
      G.save.scrap += this.amount;
      let msg = t('pouch_back') + '  +' + this.amount;
      if (this.calmed && this.volts > 0) {
        player.gainVolts(this.volts);
        msg += '  ·  +' + this.volts + '⚡';
      }
      G.save.pouch = null; G.save.pouchVolts = 0;
      sfx('bench'); G.toast(msg);
      burst(this.x + 11, this.y + 14, 26, this.calmed ? ELEM.murr.glow : '#ffd76a', 300, 0.7, 60, 4, true);
    }
  }
  draw(c) {
    const cx = this.x + 11, sway = Math.sin(this.t * (this.calmed ? 1.4 : 3.4)) * (this.calmed ? 1 : 2.2);
    contactShadow(c, cx, this.y + this.h, 11, 0.4);
    c.save(); c.translate(cx + sway * 0.3, this.y + this.h);
    // hollow chassis: her outline, emptied out
    const g = c.createLinearGradient(-9, -28, 8, 2);
    g.addColorStop(0, this.calmed ? '#6f8f96' : '#4a5560');
    g.addColorStop(1, '#151c24');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-8, 0); c.lineTo(-9, -16);
    c.quadraticCurveTo(-9, -26, 0, -26);
    c.quadraticCurveTo(9, -26, 9, -16); c.lineTo(8, 0);
    c.closePath(); c.fill();
    // ears, so it is unmistakably her shape
    c.beginPath(); c.moveTo(-7, -22); c.lineTo(-9, -31); c.lineTo(-2, -24); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(7, -22); c.lineTo(9, -31); c.lineTo(2, -24); c.closePath(); c.fill();
    // the eyes are the whole point: red while the broadcast still has it,
    // her own teal once the Song has reached it
    const col = this.calmed ? ELEM.murr.col : '#ff2f4f';
    c.fillStyle = col; c.shadowColor = col;
    c.shadowBlur = 10 + Math.sin(this.t * 5) * 5;
    c.fillRect(-6, -20, 4.2, 2.6); c.fillRect(1.8, -20, 4.2, 2.6);
    c.shadowBlur = 0;
    // the scrap it is holding, visible in the chest cavity
    c.fillStyle = '#ffd76a'; c.shadowColor = '#ffd76a'; c.shadowBlur = 8;
    c.fillRect(-2.4, -13, 4.8, 4.8);
    c.shadowBlur = 0;
    c.restore();
    if (this.calmed) {   // it hums back
      c.save(); c.globalAlpha = 0.5 + Math.sin(this.t * 4) * 0.3;
      ftxt('♪', cx + 12, this.y - 4, 12, ELEM.murr.glow);
      c.restore(); c.globalAlpha = 1;
    }
  }
}

// glowing relic drop — grab it before you forget it
class RelicPickup {
  constructor(x, y, id) {
    this.x = x; this.y = y; this.w = 20; this.h = 20; this.id = id;
    this.vx = rnd(-60, 60); this.vy = -280; this.t = 0; this.dead = false;
  }
  update(dt) {
    this.t += dt;
    this.vy += 700 * dt;
    const col = moveEnt(this, dt);
    if (col.d) { this.vy = 0; this.vx *= 0.8; }
    if (chance(0.25)) addPart(this.x + 10, this.y + 10, rnd(-25, 25), rnd(-50, -10), 0.4, '#ffd76a', 2, 0, true);
    if (!player.dead && aabb(this, player)) {
      this.dead = true;
      G.grantRelic(this.id);
    }
  }
  draw(c) {
    const bob = Math.sin(this.t * 4) * 3;
    c.save(); c.translate(this.x + 10, this.y + 10 + bob);
    c.shadowColor = '#ffd76a'; c.shadowBlur = 14;
    c.fillStyle = '#2c2517'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
    c.strokeStyle = '#ffd76a'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.stroke();
    c.shadowBlur = 0;
    c.font = '700 11px "Segoe UI", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#ffd76a'; c.fillText(RELIC_ICONS[this.id] || '◆', 0, 1);
    c.restore();
  }
}
// ================= ENEMIES =================
function drawTurretLock(c, e, cx) {
  const cy = e.y + e.h / 2;
  // across the lock it was ACTUALLY given: a conduit gun's is longer (see
  // CONDUIT_TRAIN_LOCK), and a beam that finished brightening early would be
  // reporting a shot that has not been fired yet
  const k = 1 - clamp(e.lockT / (e.lock0 || 0.55), 0, 1);            // 0 -> 1 across the lock
  const px = player ? player.x + player.w / 2 : cx, py = player ? player.y + player.h / 2 : cy;
  c.save();
  // the beam finds you: faint and wide at first, thin and bright at the end.
  // It runs off to wherever she is, so it is decoration to the bible's
  // measurements (G.artProbe), never to the player.
  if (!G.artProbe) {
  c.globalAlpha = 0.10 + k * 0.5;
  c.strokeStyle = TELL_COL; c.lineWidth = 3.5 - k * 2.2;
  c.setLineDash([9, 7]); c.lineDashOffset = -performance.now() / 45;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
  c.setLineDash([]);
  }
  // and the eye itself, quickening
  c.globalAlpha = 0.55 + Math.sin(e.anim * (16 + k * 26)) * 0.35;
  c.fillStyle = TELL_COL; c.shadowColor = TELL_COL; c.shadowBlur = 12;
  c.beginPath(); c.arc(cx, cy - e.h * 0.34, 2.4 + k * 2.2, 0, 7); c.fill();
  c.shadowBlur = 0;
  c.restore();
  c.globalAlpha = 1;
}
// Rising, and no longer gently (owner, 2026-09-18: "enemies should get stronger
// and tougher"). At the deepest point a machine now carries 2.1x the plating and
// about a quarter more pace. Difficulty still arrives mostly through what they DO
// and how they are combined — this is the floor under that, not the mechanism
// itself — but the floor was low enough that the back half of the game escalated
// by terrain alone. The curve is steeper because the player's side of it now
// grows too: WEAPON_ATK (js/weapons.js) hands her up to 1.95x for questing her
// swords, and these numbers are chosen against that so an upgraded player holds
// roughly her time-to-kill while an un-upgraded one feels every border she
// crosses. Raising the two together is the point; raising either alone is not.
const ZONE_K = { A: 1.0, B: 1.25, C: 1.5, D: 1.8, E: 2.1, X: 2.0 };
// ...and the same machine is tougher everywhere, including the first meadow,
// where there is no zone escalation to do it. One multiplier over EKIND rather
// than twelve edited rows: the table stays a description of what each machine
// IS, and this stays a dial on how hard the game is.
const FOE_HP = 1.15;
// WHICH WEAPON EACH FIGHT IS TUNED AGAINST.
//
// A guardian's HP is authored flat (BSTAT) with no zone escalation, so raising
// the player's attack would have made every guardian FASTER to kill — the exact
// opposite of the instruction. They cannot take one shared multiplier either:
// the largest (1.95, the joined blade) would make NULLFANG half again as long
// as the fight its own note asks for ("losable, not long"), and the smallest
// would hand MOTHER-V over. So each fight is tuned against the weapon she is
// expected to be HOLDING when she arrives, which is a property of the kingdom
// it stands in — the one thing about a guardian that cannot drift.
const ZONE_ATK = { A: 1.3, B: 1.45, C: 1.6, D: 1.6, E: 1.95, X: 1.95 };
// ===========================================================================
// THE MACHINES LEARN. Zone scaling makes them tougher the deeper you go; this
// makes them CLEVERER the stronger you get, which is a different axis and the
// more interesting one. A player who has taken four powers and three guardians
// is not asking for enemies with more health — they are asking to be read.
//
// What rises with it: how soon they commit, whether they aim where she IS or
// where she is GOING, whether they follow up, whether they track her while
// winding up. What never rises with it: THE LENGTH OF THE WARNING. Difficulty
// that comes from shortening the tell is difficulty bought by making the game
// unreadable, and that trade is never worth taking — every attack stays as
// readable at full cunning as it was in the first room.
// ===========================================================================
function foeIQ() {
  const sv = typeof G !== 'undefined' && G.save;
  if (!sv) return 0;
  let mods = 0; for (const k in (sv.abil || {})) if (sv.abil[k]) mods++;
  let won = 0;
  for (const k of ['bossGlitch', 'bossBrood', 'bossAtlas', 'bossZero', 'bossPrism'])
    if (sv.flags && sv.flags[k]) won++;
  const skills = (sv.skills || []).length;
  // four powers and three guardians is about three quarters of the way up
  return clamp(mods * 0.11 + won * 0.10 + skills * 0.035, 0, 1);
}
// CUNNING IS ONE AXIS; MUSCLE IS THE OTHER. Getting smarter alone eventually
// reads as an enemy that dodges well and still dies in two hits — the fight
// gets fussier without getting bigger. This is the second dial: the same
// machines, reinforced, as the virus gets more of the city to work with.
// Multiplied with the zone curve, so depth and progress compound instead of
// competing (a first-kingdom frame late in a run is still the weakest thing in
// the game; a Nest frame late in a run is the hardest).
function foePow() { return 1 + foeIQ() * 0.55; }
// AND MIX AND MATCH. A flat multiplier makes every enemy the same enemy with
// bigger numbers. Traits make the same room play differently twice: one crawler
// is quick, the next is armoured, the one after goes off when it dies. Each is
// marked on the body so it is read before it is discovered, and none of them
// touches a telegraph — an enemy is never harder because it warned you less.
const TRAITS = {
  swift:    { spd: 1.32, hp: 0.92, col: '#7de8ff' },
  tough:    { spd: 0.9,  hp: 1.75, col: '#c8b28a' },
  volatile: { spd: 1.06, hp: 0.9,  col: '#ff9a5a' },
};
const TRAIT_KEYS = ['swift', 'tough', 'volatile'];
// ===========================================================================
// THE MACHINE HAS A LEVEL, AND THE LEVEL IS WHAT IT SPENDS (owner, 2026-09-18:
// "improve enemy level and skills point with more moves that need to be created
// for them with every kingdom").
//
// Two dials already existed and neither was a level: foeIQ() reads the RUN's
// progress, and ZONE_K reads the KINGDOM's depth. Nothing combined them, which
// is why traits — the one thing that made two crawlers play differently — were
// rolled off progress ALONE: a Virus Nest machine on a fresh save reinforced
// exactly like the first crawler in the meadow, because the table never asked
// where it was standing.
//
// The level asks both. A kingdom sets the floor (the Nest builds better
// machines than the meadow, always) and the run raises it (the virus has more
// of the city to work with the further she gets).
const FOE_ZONE_LV = { A: 1, B: 2, C: 3, D: 4, E: 5, X: 5 };
function foeLevel(zone) {
  const z = zone || (typeof G !== 'undefined' && G.roomDef && G.roomDef.zone) || 'A';
  // the run is worth up to two levels on top of whatever the kingdom is worth
  return clamp((FOE_ZONE_LV[z] || 1) + Math.round(foeIQ() * 2), 1, 7);
}
// ...AND THE POINTS ARE WHAT IT BUYS THEM WITH. One per level after the first,
// so the opening meadow on a fresh save spends nothing and is exactly the game
// it always was.
function foeSkillPts(lv) { return Math.max(0, (lv | 0) - 1); }
// WHERE A KINGDOM'S NEW MOVES GO.
//
// This is a registry, and it is deliberately empty in this commit: the moves
// themselves are per-kingdom content and belong to the kingdom sessions (see
// CLAUDE.md, KINGDOMS ARE THE UNIT), which are briefed to add rows here and
// implement the behaviour behind hasMove(). It exists now so that five sessions
// working in parallel extend ONE mechanism instead of inventing five, which is
// the whole reason the integrator owns the framework and not the content.
//
// TWO KINDS OF KEY, AND THE SECOND ONE IS WHY THIS IS SAFE TO WORK ON IN
// PARALLEL. Most machines are shared — a crawler walks in all five kingdoms —
// so five sessions all editing `crawler` would collide on one row and quietly
// overwrite each other's moves. So a row may be scoped to a kingdom:
//
//   crawler:    [{ id: 'burrow', cost: 1 }]   // a crawler ANYWHERE
//   'crawler@C': [{ id: 'slag', cost: 2 }]    // ...and only in the Foundry
//
// A kingdom session writes `@<its own zone>` keys and nothing else, so no two
// sessions ever touch the same row. The unscoped row is the integrator's.
//
// Cheapest first, scoped moves after shared ones. A move is affordable when the
// machine's remaining points cover it, and EVERY move needs its own telegraph —
// the law above TRAITS is not relaxed by this: an enemy is never harder because
// it warned you less.
const FOE_MOVES = {};
// ---------------------------------------------------------------------------
// KINGDOM D — THE ARCHIVES. Three moves, and the kingdom's own sentence runs
// through all of them: THE ARCHIVES DO NOT CHASE YOU, THEY KEEP A RECORD OF
// YOU. Zone D is the floor you cannot stop on, so every one of these attacks
// the ground rather than the body — and each attacks a DIFFERENT ground.
//
// They are deliberately not three flavours of cold, because the kingdom
// already has a guardian made of cold. GLACIERE projects: her ABSOLUTE ZERO
// is one aura centred on HER, expanding NOW. Nothing here is centred on the
// machine that casts it and nothing here resolves when it is cast:
//
//   recall   (rime)   — a second circle on a place she has ALREADY LEFT
//   redact   (turret) — a strip of floor struck out where she is GOING
//   crossref (guard)  — the room is told, and the room's REST closes up
//
// Scoped '@D' per the parallel-session rule above: the Archives' crawler is
// still the integrator's crawler, and no unscoped row is touched here.
//
// COSTS. Zone D's floor is level 4, so an Archives machine lands with 3 to 5
// points. At 1, `redact` is on every turret in the kingdom; at 2, `recall`
// and `crossref` are on every rime and guard — which is correct, because a
// kingdom's own machine should be the kingdom's own question, taught at its
// door. What the points still buy is the SECOND move on a body: the rime's
// `erasure` at 3 needs a machine deep enough to hold both, so an early
// Archives coil files one record and a late one files a record it then
// strikes out.
FOE_MOVES['rime@D'] = [{ id: 'recall', cost: 2 }, { id: 'erasure', cost: 3 }];
FOE_MOVES['turret@D'] = [{ id: 'redact', cost: 1 }];
FOE_MOVES['guard@D'] = [{ id: 'crossref', cost: 2 }];
function foeMovesFor(kind, lv, zone) {
  const z = zone || (typeof G !== 'undefined' && G.roomDef && G.roomDef.zone) || 'A';
  const list = (FOE_MOVES[kind] || []).concat(FOE_MOVES[kind + '@' + z] || []);
  if (!list.length) return [];
  let pts = foeSkillPts(lv);
  const out = [];
  for (const m of list) {
    const cost = m.cost || 1;
    if (cost > pts) continue;
    pts -= cost; out.push(m.id);
  }
  return out;
}
// ===========================================================================
// KINGDOM A — THE SCRAP MEADOWS ARM THEIR OWN MACHINES.
//
// One idea, worn three ways: the meadow is made of scrap, and a machine that
// has been here long enough learns to PICK THE SCRAP UP. Nothing here is a new
// body, a new sheet or a new state machine — it is the roster she already knows
// reaching down and using the floor she has been walking on since the first
// minute of the game. That is what a returning player is supposed to read:
// not "a new enemy", but "these have been busy".
//
// THE CONSTRAINT NO OTHER KINGDOM HAS. foeLevel('A') is 1 on a fresh save,
// which is ZERO points, which buys none of this — so the tutorial, the waking
// floor and the first hour are byte-for-byte the game they have always been.
// The run's own progress is what raises the meadow to level 2-3, so these
// appear on the walk BACK through it and nowhere else. tests/scrapmoves.cjs
// measures both halves of that, and the fresh-save half is the important one.
//
// EVERY ONE OF THEM PAYS FOR ITS REACH WITH A LONGER WARNING. The law above
// TRAITS is not relaxed by a level: an enemy is never harder because it warned
// you less. A crawler that drags a plate has to pick the plate up first, and
// picking it up takes TELL_SWIPE where the bare lunge took TELL_FAST — the tell
// gets 43% LONGER, in exchange for the reach. Same for the hopper's rake. The
// blob's bloom goes further still and paints the two tiles it is about to throw
// at, because a hazard that lands where she is not standing has to be shown or
// it is not a read at all.
FOE_MOVES['crawler@A'] = [{ id: 'scrapdrag', cost: 1 }];
FOE_MOVES['hopper@A'] = [{ id: 'scrapkick', cost: 1 }];
FOE_MOVES['blob@A'] = [{ id: 'rustbloom', cost: 1 }];
// The bloom's sag, against the plain drip's 0.34: nearly twice the warning for
// a throw that leaves the tile under it and takes the two beside it instead.
const BLOB_BLOOM = 0.62;
// how far a bloom throws, how far a dragged plate reaches past the nose, and
// how far the hopper's rake washes along the floor — all in pixels, all read
// off the body so a trait that changes its size does not change its reach
const BLOOM_THROW = 30, DRAG_REACH = 16, KICK_REACH = 96;
// TRAITS ARE THE FIRST THING THE POINTS BUY, and they are still SPARSE on
// purpose. Handing a deep-kingdom machine every trait it can afford would undo
// the reason traits exist ("a flat multiplier makes every enemy the same enemy
// with bigger numbers") — so the cap is two however rich it gets, and each one
// still has to win a roll. A Nest room is LIKELY to be reinforced; it is never
// uniformly reinforced.
function rollTraits(lv) {
  const pts = foeSkillPts(lv), out = [];
  if (pts <= 0) return out;
  const max = Math.min(2, Math.ceil(pts / 2));
  const chance = 0.25 + pts * 0.09;
  for (let i = 0; i < max; i++) {
    if (Math.random() >= chance) continue;
    const t = TRAIT_KEYS[Math.floor(Math.random() * TRAIT_KEYS.length)];
    if (out.indexOf(t) < 0) out.push(t);
  }
  return out;
}
// ===========================================================================
// KINGDOM 5 — THE VIRUS NEST'S OWN MOVES (`@E` rows only; the unscoped rows
// are the integrator's, and the four other kingdom sessions own their own
// letters — see the registry note above).
//
// The Nest is the last kingdom before the end, and what it has that no other
// kingdom has is that the machinery HAS STOPPED BEING MACHINERY. The other
// four buy behaviour; these three buy biology. Each is the kingdom's own idea
// rather than a bigger number:
//
//   thornbed  (blob,  cost 1) the drip TAKES ROOT, and the air over the pool
//                             stops being free — the answer she learned to a
//                             blob ("go over it") is the one that is argued.
//   shed      (guard, cost 2) the plate is grown tissue: deny it enough hits
//                             and it TEARS LOOSE and crawls at her, and the
//                             guard is bare for good. The one move in the
//                             game where SHE opens the window and pays for it.
//   infest    (snare, cost 3) the Nest does not kill the machine, it RECRUITS
//                             it. The snare spends its own punish window
//                             calling a spore into another machine in the
//                             room, and a carrier bursts into a spore bed
//                             where it dies. Kill order becomes a decision.
//
// WHY A 3 LANDS HERE AND NOWHERE ELSE: a cost-3 row needs four skill points,
// which is level 5, which is the Nest's floor alone (FOE_ZONE_LV.E === 5) —
// every other kingdom would have to finish the run to afford one. And all
// three fit: a Nest machine has 4 points before the run adds anything.
//
// AND EVERY ONE OF THEM WARNS FIRST, which matters more here than anywhere
// because a player in this kingdom is already handling the hardest machines
// in the game. thornbed grows for THORN_RISE in amber before it can touch
// her; shed gathers for TELL_SWIPE and can be interrupted; infest swells a
// sac across the WHOLE limp window and pops if the snare is struck. Cunning
// buys reach, count and persistence in all three. It never buys silence.
FOE_MOVES['blob@E'] = [{ id: 'thornbed', cost: 1 }];
FOE_MOVES['guard@E'] = [{ id: 'shed', cost: 2 }];
FOE_MOVES['snare@E'] = [{ id: 'infest', cost: 3 }];
// THORNBED. The rise is the telegraph and it is longer than TELL_FAST on
// purpose: the pool it grows out of is already under her feet by then, so the
// warning has to pay for the ground it costs. Live for 1.6 s, and it dies with
// the blob that grew it — kill the blob and the bed goes with it.
const THORN_RISE = 0.5, THORN_LIVE = 1.6, THORN_H = 36, THORN_HALF = 13;
// SHED. Three denied hits tear the tissue loose. Three because two is a slip
// and four is a chore — it is the number of swings a player who has decided
// the plate is the answer will land before looking for another one.
const SHED_HITS = 3, CREEP_LIFE = 2.4;
// INFEST. Two carriers per snare, ever: a cascade would turn the room into one
// event instead of a decision, and the whole point is the CHOICE of what to
// kill. The bed a carrier leaves behind uses the blob's own pool, because the
// floor going hostile already has a vocabulary in this game and inventing a
// second one for the same meaning is how a room stops being readable.
const INFEST_MAX = 2, INFEST_REACH = 420;
// ---------------------------------------------------------------------------
// thornbed: the stalk that grows out of a Nest blob's pool. Kept on the BLOB
// rather than on the pool because the pool is the shared blob's, in the shared
// layer, and a kingdom's move may not reach into it — and because "kill the
// blob, the bed dies" is a better rule than a hazard that outlives its cause.
function thornStep(e, dt) {
  if ((e.thornRise || 0) > 0) {
    e.thornRise -= dt;
    if (e.thornRise <= 0) { e.thornRise = 0; e.thornT = THORN_LIVE; sfx('spikeup'); }
    return;
  }
  if ((e.thornT || 0) <= 0) return;
  e.thornT -= dt;
  if (chance(dt * 16)) addPart(e.thornX + rnd(-4, 4), e.thornY - rnd(4, THORN_H),
    rnd(-16, 16), rnd(-40, -10), 0.4, '#ff6b7a', 1.8, 60, true);
  if (player.dead || player.iT > 0) return;
  const fx = player.x + player.w / 2;
  if (Math.abs(fx - e.thornX) < THORN_HALF + player.w * 0.4
      && player.y + player.h > e.thornY - THORN_H && player.y < e.thornY)
    player.hurt(DF().edmg, e.thornX, 'blob.thornbed');
}
// ---------------------------------------------------------------------------
// shed: the denied hit is counted off hurtT's RISING EDGE. js/types.js's
// dealDmg sets hurtT = 0.12 on the branch that denies a hit to a raised plate
// and nothing else in the frame raises it while the plate is up, so the edge is
// the signal — and reading it here means the move never touches the shared
// damage path, which four other sessions are also standing in.
function shedStep(e, dt) {
  const prev = e._shedHurt || 0;
  if (e.hurtT > prev + 1e-4 && e._shedGuard && !e.plateShed) {
    e.shedN = (e.shedN || 0) + 1;
    burst(e.x + e.w / 2 + e.dir * e.w * 0.52, e.y + e.h * 0.5, 5, '#ff8a8a', 150, 0.3, 40, 2, true);
  }
  e._shedHurt = Math.max(0, e.hurtT);
  e._shedGuard = !!e.guard;
  // THE TEAR WAITS FOR A CLEAN BEAT, and it is checked every frame rather than
  // on the frame of the hit. Firing it the instant the third blow lands could
  // drop it on top of a coil the player is already reading, and two amber
  // wind-ups at once is one wind-up nobody can read. The count keeps until the
  // machine is between actions, which is never more than one lunge away.
  if ((e.shedN || 0) >= SHED_HITS && !e.plateShed && (e.crouchT || 0) <= 0
      && (e.coilT || 0) <= 0 && (e.lungeT || 0) <= 0 && (e.windedT || 0) <= 0) {
    e.shedN = 0; e.crouchT = TELL_SWIPE; e.vx = 0; sfx('tell');
  }
  // the torn tissue, once it is loose: SLOW and it HOMES, which is the whole
  // difference between it and the Conduits' charge wave. That one asks "can
  // you be airborne on a beat"; this one cannot be jumped, only walked away
  // from or out-lived — and it is the price of an opening she chose to open.
  const cr = e.creep;
  if (!cr) return;
  cr.life -= dt; cr.ph += dt * 9;
  const want = Math.sign((player.x + player.w / 2) - cr.x) || cr.dir;
  cr.dir = want;
  cr.x += cr.dir * cr.spd * dt;
  // THE FLOOR IS NOT THE TILE TOP. Terrain here is a HEIGHTFIELD (the NO RIGHT
  // ANGLES order: `groundColumnAt`, applied in the vertical resolver), so a body
  // resting on organic ground stands ABOVE the tile it stands on — measured at
  // 18 px on A0's own floor. Probing the single tile at the creep's foot finds
  // air and kills it on the frame it is born, which is exactly what it did. So
  // it probes DOWN one tile: enough to find ground under any lift the curve can
  // add, never enough to walk on air over a real gap. And it rides the curve
  // rather than the grid, so it crawls over the mounds instead of through them.
  const ctx2 = Math.floor(cr.x / TILE);
  let railOn = false;
  for (let d = 2; d <= TILE + 2 && !railOn; d += 8)
    railOn = (tt => tt === '#' || tt === 'B' || tt === '=')(tileAt(ctx2, Math.floor((cr.y + d) / TILE)));
  if (railOn && typeof groundColumnAt === 'function') {
    const gc = groundColumnAt(cr.x);
    if (gc && Math.abs(gc[0] - cr.y) < TILE) cr.y = gc[0];
  }
  if (cr.life <= 0 || !railOn) {
    burst(cr.x, cr.y - 4, 7, '#7a5a6a', 140, 0.35, 120, 2, true);
    e.creep = null; return;
  }
  if (chance(dt * 26)) addPart(cr.x + rnd(-7, 7), cr.y - rnd(1, 9), rnd(-24, 24), rnd(-60, -14), 0.3, '#ff5f6d', 1.9, 240, true);
  if (!player.dead && player.iT <= 0 && player.on
      && Math.abs(player.x + player.w / 2 - cr.x) < 16
      && player.y + player.h > cr.y - 22 && player.y + player.h < cr.y + 10)
    player.hurt(DF().edmg, cr.x, 'guard.shed');
}
// ---------------------------------------------------------------------------
// infest: what the snare does with the punish window SHE earned. The sac
// swells across the whole limp beat — the countdown IS the telegraph, and it is
// the longest tell any minion in the game wears — and a single hit on the
// snare pops it. So the window still pays exactly what it always paid; it has
// simply stopped being a window you can spend walking away.
function infestStep(e, dt) {
  if (e.sacT == null) {                 // the limp beat just began: pick a host
    e.sacT = 0; e.host = null;
    // seed the strike-detector from the CURRENT hurt, or a hit she landed
    // during the tell would pop a sac that had not been grown yet
    e._sacHurt = Math.max(0, e.hurtT);
    if ((e.infestN || 0) >= INFEST_MAX) return;
    let best = null, bd = INFEST_REACH * INFEST_REACH;
    for (const o of G.enemies) {
      // never a sage (its own law of harm owns it), never something she has
      // already won over — a cured machine or a tamed wolf is hers, and the
      // Nest taking it back would punish the mercy the whole left-hand path
      // is built on
      if (o === e || o.dead || o.calm || o.tame || o.infested || o.kind === 'sage') continue;
      const d = dist2(o.x + o.w / 2, o.y + o.h / 2, e.x + e.w / 2, e.y + e.h / 2);
      if (d < bd) { bd = d; best = o; }
    }
    if (!best) return;
    e.host = best; e.sacT = Math.max(0.35, e.windedT); e.sac0 = e.sacT;
    sfx('castnull');
    return;
  }
  if (e.sacT <= 0) return;
  // STRUCK: the sac is a soft thing on a limp body and it bursts. Same edge
  // read the guard's plate uses, and the same reason — no shared damage hook.
  if (e.hurtT > (e._sacHurt || 0) + 1e-4) {
    e.sacT = 0; e.host = null;
    burst(e.x + e.w / 2, e.y + e.h * 0.3, 14, '#9fffa8', 220, 0.45, 40, 2.6, true);
    sfx('no');
    e._sacHurt = Math.max(0, e.hurtT);
    return;
  }
  e._sacHurt = Math.max(0, e.hurtT);
  e.sacT -= dt;
  const sx = e.x + e.w / 2, sy = e.y + e.h * 0.24;
  if (chance(dt * 12)) addPart(sx + rnd(-5, 5), sy + rnd(-3, 3), rnd(-14, 14), rnd(-26, -6), 0.4,
    e.sacT < (e.sac0 || 1) * 0.4 ? '#9fffa8' : TELL_COL, 2, -30, true);
  if (e.sacT > 0) return;
  const h = e.host; e.host = null;
  if (!h || h.dead || h.calm || h.infested) return;
  h.infested = 1;
  e.infestN = (e.infestN || 0) + 1;
  const hx = h.x + h.w / 2, hy = h.y + h.h / 2;
  for (let i = 0; i < 9; i++) addPart(lerp(sx, hx, i / 9), lerp(sy, hy, i / 9),
    rnd(-30, 30), rnd(-30, 30), 0.5, '#9fffa8', 2.4, 0, true);
  burst(hx, hy, 16, '#9fffa8', 260, 0.5, 60, 3, true);
  sfx('phase');
}
// ===========================================================================
// KINGDOM X — THE CRYSTAL CACHE BENDS THE ANSWER (owner, 2026-09-18: "improve
// enemy level and skills point with more moves that need to be created for
// them with every kingdom"). The sixth and last kingdom to file its rows.
//
// `@X`-SCOPED AND NOTHING ELSE, per the registry note above FOE_MOVES: the
// unscoped rows are the integrator's and five other sessions own their own
// letters. Zone X is the Cache AND the crystal cave that shares its seam
// (CV1..CV3 carry zone 'X' in js/world.js), so these rows are what the whole
// quarry builds — which is also why the roster here is exactly three kinds.
//
// THE ROSTER IS SMALL AND THAT IS THE SHAPE OF THE KINGDOM. Measured off
// world.js rather than assumed: the only enemy kinds standing anywhere in
// zone X are CRAWLER, HOPPER and BAT. No kiln, no turret, no guard, no blob —
// so there is nothing here to hide a weak idea behind. Three machines, three
// moves, one each.
//
// THE ONE SENTENCE ALL THREE SPEAK: THE CACHE REFRACTS THE ANSWER. Every
// other kingdom buys reach, cadence, ground or biology; down here the machine
// is grown through with seam crystal and what bends is the LINE the attack
// travels. So each move is aimed squarely at the ANSWER THE PLAYER ALREADY
// LEARNED for that machine, and at nothing else:
//
//   facet   (crawler, 2) YOU LEARNED TO STEP BEHIND IT. The facet grown along
//                        its spine splits the lunge, and the frame it commits
//                        a lance sweeps the floor it left — behind it. The
//                        forward lunge, the reach and the winded 0.55 s are
//                        all untouched; what changes is that the free side
//                        stops being free.
//   refract (hopper,  3) YOU LEARNED TO READ THE ARC. It leaves on the honest
//                        line and turns ONCE, at the top, onto a spot the
//                        floor has been painted with since the crouch began.
//                        The only attack in the game whose DESTINATION is
//                        told instead of inferred — and the read moves from
//                        the machine to the ground.
//   glint   (bat,     1) YOU LEARNED TO CHASE IT DOWN. The dive sheds
//                        splinters that hang in the air where it passed, so
//                        the lane behind it is briefly not a corridor. The
//                        game's only AIRBORNE hazard: the blob's pool taught
//                        the floor going hostile, this teaches the air.
//
// THE PRICES ARE THE KINGDOM'S DEPTH. FOE_ZONE_LV.X is 5 — tied with the Nest
// for the highest floor in the game — so a Cache machine lands with 4 points
// and reaches 6. That is what pays for a cost-3: `refract` needs four points,
// which is level 5, which is this kingdom's floor and the Nest's and nobody
// else's. At 1 the bat's splinters are on every bat down here from the first
// walk, because a kingdom's own question should be asked at its door.
//
// AND EVERY ONE OF THEM WARNS FIRST — the law above TRAITS is not relaxed by
// depth, and this is the deepest room in the game, where it matters most.
// Two of the three LENGTHEN a tell (the crawler's coil and the bat's shiver
// both go TELL_FAST -> TELL_SWIPE, 43% more warning) and the third paints its
// landing spot on the floor for the whole crouch AND the whole flight, which
// is over a second of notice for a machine that used to tell you nothing
// about where it would come down. Not one of them shortens anything.
FOE_MOVES['bat@X'] = [{ id: 'glint', cost: 1 }];
FOE_MOVES['crawler@X'] = [{ id: 'facet', cost: 2 }];
FOE_MOVES['hopper@X'] = [{ id: 'refract', cost: 3 }];
// FACET. The rear lance reaches a little further than the body is wide and
// lives for a fifth of a second — long enough to be a place, short enough
// that it is a sweep and not a wall. It is deliberately SHORTER-lived than
// the winded window it shares a beat with: the punish is still there, it just
// has to be taken from the front or from above now.
const FACET_REACH = 34, FACET_LIVE = 0.22;
// REFRACT. How far off the honest arc the bend lands, the ceiling on the
// speed it may turn onto (so a bend is a turn and never a teleport), and
// where in the flight it turns — 0.28 s is the apex of the hopper's own
// -560 / 2000 arc, so it bends at the top where the change is most visible.
// REFRACT_FLIGHT is the hopper's own hang time, 2 * 560 / 2000, and REFRACT_OFF
// is measured off the spot THAT arc would reach — not off her feet. Measuring
// it off the player was the version that did not work: from a take-off far
// enough away the bend could not cover the gap and the machine landed short of
// its own paint, which is a telegraph that lies.
//
// AND REFRACT_TURN IS A LIMIT ON THE CHANGE, NOT ON THE SPEED. That was the
// second half of the same bug: a ceiling on vx is a ceiling the honest arc has
// already spent most of, so a cap that reads as generous in the abstract left
// nothing to turn WITH. Measured off the arc the change is always exactly
// REFRACT_OFF / (FLIGHT - APEX) = 221 px/s whatever the machine's speed, so
// 300 is a turn every Cache hopper can make and no hopper can exceed.
const REFRACT_OFF = 62, REFRACT_TURN = 300, REFRACT_APEX = 0.28, REFRACT_FLIGHT = 0.56;
// GLINT. Each splinter hangs armed and HARMLESS for GLINT_ARM before it can
// touch anything — longer than TELL_FAST, and it is drawn amber for all of it
// — then bites for GLINT_LIVE. Six at most, one every GLINT_GAP, so a dive
// leaves a dotted line through the air rather than a wall of glass.
const GLINT_ARM = 0.42, GLINT_LIVE = 1.15, GLINT_GAP = 0.15, GLINT_R = 11, GLINT_MAX = 6;
// ---------------------------------------------------------------------------
// facet: the strip of floor BEHIND the machine, computed from where it is
// standing and which way it is facing. One function so the amber the tell
// draws and the lance that actually fires can never disagree — a telegraph
// that is computed twice is a telegraph that eventually lies. It tracks the
// dir through the coil on purpose: a clever crawler turns to keep its nose on
// her while it gathers, and the strip turning with it is visible, which is
// exactly how the crawler's facing has always been part of its warning.
function facetStrip(e) {
  const cx = e.x + e.w / 2, back = -(e.dir || 1);
  return { x: back > 0 ? cx + e.w * 0.4 : cx - e.w * 0.4 - FACET_REACH,
    y: e.y + 2, w: FACET_REACH, h: e.h - 4 };
}
// ...and the lance once it has fired, FROZEN where the tell promised it. The
// body is already moving away by then — it is mid-lunge — so a strip that
// rode along with it would be a different strip from the one she was shown.
function facetStep(e, dt) {
  if ((e.lanceT || 0) <= 0) return;
  e.lanceT -= dt;
  const lb = { x: e.lanceX, y: e.lanceY, w: FACET_REACH, h: e.lanceH };
  if (chance(dt * 34)) addPart(lb.x + rnd(0, FACET_REACH), lb.y + rnd(0, lb.h),
    rnd(-34, 34), rnd(-80, -10), 0.34, '#8fe8ff', 1.9, 320);
  if (player.dead || player.iT > 0) return;
  if (aabb(lb, player)) player.hurt(DF().edmg, lb.x + FACET_REACH / 2, 'crawler.facet');
}
// ---------------------------------------------------------------------------
// refract: choosing the spot the arc will bend onto. BOTH SIDES ARE TRIED and
// the one with floor under it wins — a mark painted over a pit is a promise
// the machine cannot keep, and a telegraph that lies is worse than no move at
// all. If neither side has ground, the leap is simply the leap it always was.
function refractMark(e, aim) {
  const rw = ((G.roomDef && G.roomDef.w) || 60) * TILE;
  const order = chance(0.5) ? [1, -1] : [-1, 1];
  for (const s of order) {
    const mx = clamp(aim + s * REFRACT_OFF, TILE * 1.5, rw - TILE * 1.5);
    let my = e.y + e.h;
    // THE FLOOR IS NOT THE TILE TOP. Terrain here is a HEIGHTFIELD (the NO
    // RIGHT ANGLES order: `groundColumnAt`), so a body resting on organic
    // ground stands ABOVE the tile it stands on — which means a probe that
    // starts two pixels under its own feet finds AIR and walks a whole tile
    // PAST the floor it is standing on. That painted the mark a tile into the
    // rock and the machine landed nowhere near it. Step in quarter-tiles, then
    // snap to the curve the way the Nest's creep rides it, so the paint sits
    // on the surface a body would actually come down on.
    for (let k = 0; k < 24; k++) {
      if (solidAt(Math.floor(mx / TILE), Math.floor((my + 2) / TILE))) {
        if (typeof groundColumnAt === 'function') {
          const gc = groundColumnAt(mx);
          if (gc && Math.abs(gc[0] - my) < TILE) my = gc[0];
        }
        return { x: mx, y: my };
      }
      my += TILE / 4;
    }
  }
  return null;
}
// ---------------------------------------------------------------------------
// glint: the splinters a Cache bat sheds down its dive. They are kept on the
// BAT, like the breaker's waves and the Foundry's gobs, for the same two
// reasons — the room's hazard lists belong to the shared layer a kingdom may
// not reach into, and "kill the bat, the glass goes with it" is a better rule
// than a hazard that outlives whatever made it.
function glintStep(e, dt) {
  const m = e.motes;
  if (!m || !m.length) return;
  for (let i = m.length - 1; i >= 0; i--) {
    const g = m[i];
    if (g.arm > 0) {                       // ARMING — drawn, audible, harmless
      g.arm -= dt;
      if (g.arm <= 0) { g.arm = 0; sfx('shard'); }
      continue;
    }
    g.life -= dt;
    if (g.life <= 0) { m.splice(i, 1); continue; }
    if (chance(dt * 10)) addPart(g.x + rnd(-6, 6), g.y + rnd(-6, 6),
      rnd(-16, 16), rnd(-16, 16), 0.4, '#8fe8ff', 1.7, 30, true);
    if (player.dead || player.iT > 0) continue;
    if (Math.abs(player.x + player.w / 2 - g.x) < GLINT_R + player.w * 0.4
      && Math.abs(player.y + player.h / 2 - g.y) < GLINT_R + player.h * 0.4)
      player.hurt(DF().edmg, g.x, 'bat.glint');
  }
}
// KINGDOM B — THE DATA CONDUITS' MOVES (owner, 2026-09-18: "improve enemy level
// and skills point with more moves that need to be created for them with every
// kingdom").
//
// Every row here is `@B`-SCOPED AND NOTHING ELSE. The unscoped rows are the
// integrator's, and five kingdom sessions writing `flier:` would each silently
// overwrite the last — the scoped key is the whole reason this is safe to work
// on in parallel (see the note above FOE_MOVES).
//
// The three moves are the kingdom's own vocabulary made playable — SIGNAL,
// PACKET, BANDWIDTH — and each one asks a question the conduits already ask
// with their terrain, one machine at a time:
//
//   relay  (surge, 2)   THE BREAKER IS A REPEATER. Its floor wave no longer
//                       dies at the wall it reaches: it latches there and runs
//                       back down the rail. Behind the wave stops being
//                       automatically safe, which is the one place the plain
//                       breaker let her stand and stop thinking.
//   packet (flier, 1)   THE SURVEY LENS IS A COURIER. It holds station, draws
//                       the lane it is about to drop into, and delivers a
//                       charge packet to the floor. The air stops being the
//                       only thing the flier owns — and the tile she is
//                       standing on to hit it is the tile it is aiming at.
//   train  (turret, 2)  BANDWIDTH IS METERED. The gun declares a count and
//                       spends it: three shots at a fixed cadence whatever the
//                       range, after a lock half again as long as the ordinary
//                       one. Crossing the lane becomes counting, not guessing.
//
// THE PRICES ARE THE KINGDOM'S SHAPE. B's floor is level 2 (FOE_ZONE_LV), which
// is ONE point, so a conduit machine met on a fresh save carries the courier's
// packet and nothing else. The repeater and the metered train cost two and
// arrive only once the run has raised the level under them. A player's first
// walk through the conduits is the kingdom it always was plus one new question;
// a player who comes back having taken four powers meets all three.
//
// AND EVERY ONE OF THEM WARNS FIRST. The law above TRAITS is not relaxed by a
// move — an enemy is never harder because it warned you less — so: the repeater
// wears a second ring through its WHOLE charge (this one comes back is known
// before the first wave is on the floor) and then latches visibly, stationary
// and harmless, for CONDUIT_RELAY_HOLD at the wall before it turns; the courier
// holds TELL_SWIPE dead still with its drop lane drawn all the way to the floor
// it will hit; and the train's lock is LONGER than the plain gun's and draws a
// pip for every shot it intends to send. Not one of the three shortens a tell
// and two of them lengthen one. Difficulty is in what they do.
// ===========================================================================
FOE_MOVES['flier@B'] = [{ id: 'packet', cost: 1 }];
FOE_MOVES['surge@B'] = [{ id: 'relay', cost: 2 }];
FOE_MOVES['turret@B'] = [{ id: 'train', cost: 2 }];
// The repeater's latch at the wall: the return trip's entire telegraph, and the
// wave neither moves nor hurts for any of it. Sized against TELL_FAST — long
// enough to be read from across the room, short enough that baiting the vent
// and walking in behind it is still the right answer, just no longer a free one.
const CONDUIT_RELAY_HOLD = 0.3;
// The courier's packet: how hard it falls, how long the charge it spills stays
// live, how wide that charge reaches, and how many one lens may have in flight.
// The cap matters — three couriers in a gallery could otherwise carpet a floor
// they were meant to punctuate.
const CONDUIT_PACK_G = 1500, CONDUIT_PACK_LIVE = 1.0, CONDUIT_PACK_R = 26, CONDUIT_PACK_MAX = 3;
// The metered train: the declared count, the gap between packets, and the lock
// that pays for declaring it — 0.8 s against the plain gun's 0.55.
const CONDUIT_TRAIN_N = 3, CONDUIT_TRAIN_GAP = 0.2, CONDUIT_TRAIN_LOCK = 0.8;
// ONE SHOT FROM A TURRET, wherever it is fired from. Extracted rather than
// copied so the metered train fires exactly the gun the plain turret fires: a
// train that drifted from the single shot would be a second weapon wearing the
// first one's name, and the drift would never show up in a screenshot.
function turretShot(e, cx, cy, px, py) {
  // a practised gunner shoots where you will be — unchanged, and the train
  // inherits it rather than restating it
  const aimX = leadX(px, e.iq * 0.42);
  const d = Math.hypot(aimX - cx, py - cy) || 1;
  const shot = new Proj(cx, cy - 6, (aimX - cx) / d * 340, (py - cy) / d * 340, false, 1, 6, '#ff5c6c');
  shot.src = 'turret.shot';          // what hit her has a name (js/dmglog.js; tests/fair-hits.cjs)
  G.projs.push(shot);
  sfx('shoot');
  // the lead the bolt was given, handed back: the Archives' REDACT lays its bar
  // on the ground the shot is going to, and it has to be the SAME number or the
  // bar and the bolt stop agreeing
  return aimX;
}
// WHERE THE BREAKER'S WAVE ACTUALLY HAS A RAIL — and the reason this exists.
//
// The wave used to probe ONE fixed cell: the tile 4 px under the foot the wave
// was vented at. That is correct only on ground whose surface is exactly a tile
// top, and since the heightfield landed (groundColumnAt, the NO RIGHT ANGLES
// rule) no ground in this game is. A body stands on the CURVE, which sits above
// the square that holds it up — 15.6 px above it where the breaker stands in
// B2, 1.9 px in B1 — so the probe read the air over the floor, `railOn` came
// back false on the frame after the vent, and every wave the machine ever sent
// died where it was born. Measured in both of the breaker's own rooms before
// this line existed: 1 frame of life, 0 px of travel. The kingdom's signature
// attack was a sound and a puff of sparks.
//
// So it asks for the support the walkers already ask for (groundAhead), and the
// wave RIDES what it finds instead of carrying the height it was born at across
// a room that is never level. It will follow a step DOWN — a floor wave that
// stopped at a lip would be stranger than one that did not — and it still will
// not climb a ledge, which is the property the machine's read depends on: a
// full tile up is outside the band and returns null, so "get above it" stays
// the answer it has always been.
// RAIL_RISE is how much the rail may come UP under the wave in one step, and it
// is the whole of "it never climbs a ledge" expressed as a number. The wave
// covers about 4 px a frame, so a mound at 45 degrees hands it 4 px of rise —
// ten is generous for real terrain and far under the sixteen a hull lip offers.
const RAIL_RISE = 10, RAIL_DROP = TILE * 1.6;
function railSurfaceY(x, y) {
  if (typeof groundColumnAt === 'function') {
    const gc = groundColumnAt(x);
    // gc[0] < gc[1] is the proof that a solid tile is holding this surface up
    if (gc && gc[0] < gc[1] && y - gc[0] <= RAIL_RISE && gc[0] - y <= RAIL_DROP) return gc[0];
  }
  const tx = Math.floor(x / TILE);
  for (let ty = Math.floor(y / TILE); ty <= Math.floor((y + RAIL_DROP) / TILE); ty++) {
    // never a tile top ABOVE the wave: a lip is a wall to a thing crawling the
    // floor, and stepping up onto one is exactly the read this machine sells
    if (ty * TILE < y - 2) continue;
    const c = tileAt(tx, ty);
    if (c === '#' || c === 'B' || c === '=') return ty * TILE;
  }
  return null;
}
// Where the courier's packet will land, so the lane it draws ENDS ON THE FLOOR
// it will actually hit rather than running off the bottom of the frame. A
// warning that says "somewhere below" is not a warning about a place.
function conduitFloorY(x, fromY) {
  const tx = Math.floor(x / TILE);
  let ty = Math.floor(fromY / TILE);
  const rows = (G.grid && G.grid.length) || 0;
  for (; ty < rows; ty++) if (solidAt(tx, ty)) return ty * TILE;
  return rows * TILE;
}
// THE DELIVERED PACKETS, on their own clock. Called at the TOP of the flier's
// update, above every branch, because the dive path has its own early `break`
// and a packet frozen in mid-air through a dive would be a hazard that stops
// obeying gravity exactly when she stops watching it.
function conduitDrops(e, dt) {
  const ds = e.drops; if (!ds || !ds.length) return;
  const rows = (G.grid && G.grid.length) || 0;
  for (let i = ds.length - 1; i >= 0; i--) {
    const d = ds[i];
    d.ph += dt * 12;
    if (d.live > 0) {
      // SPILLED. The floor here is hostile, grounded-only — the same answer the
      // breaker's wave takes, because this is the same kingdom asking the same
      // question from the other side: the surge owns the floor, and the courier
      // is what puts a piece of the floor under someone who was in the air.
      d.live -= dt;
      if (d.live <= 0) { ds.splice(i, 1); continue; }
      if (!player.dead && player.iT <= 0 && player.on
          && Math.abs(player.x + player.w / 2 - d.x) < CONDUIT_PACK_R
          && Math.abs(player.y + player.h - d.y) < 16)
        player.hurt(DF().edmg, d.x, 'conduit.packet');
      if (chance(dt * 20))
        addPart(d.x + rnd(-CONDUIT_PACK_R, CONDUIT_PACK_R), d.y - 2, rnd(-24, 24), rnd(-70, -20), 0.3, '#ff9a6a', 2, 240, true);
      continue;
    }
    d.vy += CONDUIT_PACK_G * dt; d.y += d.vy * dt;
    const tx = Math.floor(d.x / TILE), ty = Math.floor((d.y + 5) / TILE);
    if (ty >= rows) { ds.splice(i, 1); continue; }   // dropped through the world
    if (solidAt(tx, ty)) {
      d.y = ty * TILE; d.vy = 0; d.live = CONDUIT_PACK_LIVE;
      sfx('spikeup');
      burst(d.x, d.y - 4, 10, '#ff9a6a', 180, 0.4, 70, 2.2, true);
    }
  }
}
// EVERY CONDUIT MOVE'S WARNING, DRAWN IN WORLD SPACE.
//
// It has to be here and not in the per-kind body art, because the body art is
// behind early returns: an authored plate (drawPlateAnchored) or the eagle-mini
// flier renderer both `return` before the procedural drum or lens is reached,
// and a telegraph that disappears the day the sprite sheet finishes loading is
// exactly the failure the turret's own lock light already suffered once. Called
// once from Enemy.draw, above everything that can return.
function drawConduitFX(c, e, cx) {
  if (e.dead) return;
  if (e.kind === 'surge' && e.hasMove('relay')) {
    // THE REPEATER DECLARES ITSELF BEFORE IT VENTS: a second ring and a pair of
    // out-and-back chevrons through the whole charge, so "this one comes back"
    // is known while there is still time to choose a side of the room — not
    // discovered when it returns.
    if ((e.crouchT || 0) > 0) {
      const k = 1 - clamp(e.crouchT / TELL_SWIPE, 0, 1);
      const ry = e.y + e.h * 0.4;
      c.save();
      c.globalAlpha = 0.3 + Math.sin(e.anim * 22) * 0.18;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.6;
      for (const r of [16 + k * 9, 27 + k * 13]) { c.beginPath(); c.arc(cx, ry, r, 0, 7); c.stroke(); }
      c.globalAlpha = 0.75; c.fillStyle = TELL_COL;
      for (const s of [-1, 1]) {
        const ax = cx + s * (30 + k * 10);
        c.beginPath(); c.moveTo(ax + s * 5.5, ry); c.lineTo(ax, ry - 4); c.lineTo(ax, ry + 4); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(ax - s * 4, ry); c.lineTo(ax + s * 1.5, ry - 4); c.lineTo(ax + s * 1.5, ry + 4); c.closePath(); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // ...and it LATCHES at the wall before it turns.
    if (e.waves) for (const w of e.waves) {
      if (!(w.hold > 0)) continue;
      const k = 1 - clamp(w.hold / CONDUIT_RELAY_HOLD, 0, 1);
      c.save(); c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.45 + Math.sin(e.anim * 40) * 0.3;
      c.strokeStyle = TELL_COL; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(w.x, w.y); c.lineTo(w.x, w.y - 16 - k * 10); c.stroke();
      c.globalAlpha = 0.4;
      c.beginPath(); c.arc(w.x, w.y - 8, 6 + k * 13, 0, 7); c.stroke();
      c.globalAlpha = 0.9; c.fillStyle = TELL_COL;
      const back = -w.dir;                       // where it is about to run
      c.beginPath(); c.moveTo(w.x + back * 13, w.y - 8);
      c.lineTo(w.x + back * 4, w.y - 13); c.lineTo(w.x + back * 4, w.y - 3); c.closePath(); c.fill();
      c.restore(); c.globalAlpha = 1;
    }
  }
  if (e.kind === 'flier' && e.hasMove('packet')) {
    // THE LANE, DRAWN BEFORE THE DROP. The warning says WHERE as well as WHEN,
    // which is the only thing that makes a drop from above a decision instead
    // of a tax — the same reason the turret's lock grew an aim line.
    if ((e.packetT || 0) > 0) {
      const k = 1 - clamp(e.packetT / TELL_SWIPE, 0, 1);
      const by = e.y + e.h, fy = conduitFloorY(cx, by);
      c.save();
      c.globalAlpha = 0.16 + k * 0.42;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.5 + k * 1.5;
      c.setLineDash([7, 6]); c.lineDashOffset = -performance.now() / 40;
      c.beginPath(); c.moveTo(cx, by); c.lineTo(cx, fy); c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 0.22 + k * 0.45;
      c.beginPath(); c.ellipse(cx, fy - 2, CONDUIT_PACK_R * (0.35 + k * 0.65), 5, 0, 0, 7); c.stroke();
      c.globalAlpha = 0.55 + Math.sin(e.anim * (18 + k * 30)) * 0.4;   // the belly lamp, quickening
      c.fillStyle = TELL_COL; c.shadowColor = TELL_COL; c.shadowBlur = 12;
      c.beginPath(); c.arc(cx, by - 2, 2.2 + k * 2.4, 0, 7); c.fill();
      c.shadowBlur = 0; c.restore(); c.globalAlpha = 1;
    }
    if (e.drops) for (const d of e.drops) {
      c.save();
      if (d.live > 0) {
        // the spilled charge wears the breaker's own red: in this game that hue
        // is reserved for the floor going hostile, and this IS the floor going
        // hostile. Ground-anchored, so G.artProbe switches it off with the rest.
        if (!G.artProbe) {
          const a = clamp(d.live / 0.35, 0, 1) * 0.55;
          c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
          c.strokeStyle = '#ff5f6d'; c.lineWidth = 2; c.lineCap = 'round';
          for (let i = 0; i < 5; i++) {
            const ax = d.x + (i - 2) * (CONDUIT_PACK_R / 2.6);
            const ah = 5 + Math.abs(Math.sin(d.ph + i * 1.3)) * 9;
            c.beginPath(); c.moveTo(ax - 4, d.y); c.quadraticCurveTo(ax, d.y - ah, ax + 4, d.y); c.stroke();
          }
          c.globalAlpha = a * 0.5;
          c.beginPath(); c.ellipse(d.x, d.y - 1, CONDUIT_PACK_R, 5, 0, 0, 7); c.stroke();
        }
      } else {
        // the packet itself, falling: a braced cube with its own lamp, so what
        // is coming down reads as a THING and not as a particle
        c.globalAlpha = 0.95;
        c.fillStyle = '#1d2733'; c.strokeStyle = '#ff8a5a'; c.lineWidth = 1.4;
        c.beginPath(); c.rect(d.x - 4, d.y - 4, 8, 8); c.fill(); c.stroke();
        c.globalAlpha = 0.5 + Math.sin(d.ph * 3) * 0.4;
        c.fillStyle = TELL_COL;
        c.beginPath(); c.arc(d.x, d.y, 1.8, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
  }
  if (e.kind === 'turret' && e.hasMove('train')) {
    // THE COUNT IS DECLARED. One pip per shot the gun intends to send: filling
    // as the (longer) lock runs, then going dark one at a time as the train
    // spends itself, so the number left is on screen while she is deciding
    // whether the gap is hers.
    const locking = (e.lockT || 0) > 0.02, firing = (e.trainT || 0) > 0;
    if (!locking && !firing) return;
    const k = locking ? 1 - clamp(e.lockT / (e.lock0 || CONDUIT_TRAIN_LOCK), 0, 1) : 1;
    c.save();
    for (let i = 0; i < CONDUIT_TRAIN_N; i++) {
      const pipx = cx + (i - (CONDUIT_TRAIN_N - 1) / 2) * 7.5, pipy = e.y - 13;
      const spent = firing && i < (e.burst | 0);
      const lit = !spent && (firing || k > i / CONDUIT_TRAIN_N);
      c.globalAlpha = spent ? 0.18 : lit ? 0.95 : 0.35;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.2;
      c.beginPath(); c.arc(pipx, pipy, 2.4, 0, 7); c.stroke();
      if (lit) { c.fillStyle = TELL_COL; c.beginPath(); c.arc(pipx, pipy, 1.5, 0, 7); c.fill(); }
    }
    c.restore(); c.globalAlpha = 1;
  }
}
// where she will BE, not where she is — the single most human-feeling thing a
// simple enemy can do, and it costs one line
function leadX(px, k) {
  return px + (typeof player !== 'undefined' && player ? player.vx : 0) * k;
}
// The blob's drip tell and the rebound after it. 0.34 s sits in TELL_FAST's
// neighbourhood on purpose: long enough to be a decision, short enough that
// standing next to a blob is still a bad idea.
const BLOB_TELL = 0.34, BLOB_REB = 0.26;
// ===========================================================================
// THE ARCHIVES' TWO INSTRUMENTS — shared by kingdom D's moves so that the
// kingdom reads as ONE institution rather than as three unrelated gadgets.
//
// THE CARD. What `recall` files: the ground she was standing on when a coil
// began to charge, planted as a hoarfrost index card and left standing there,
// visible, for the whole of the coil's charge. Only when the coil's own
// circle has already snapped does the card ARM and grow a circle of its own,
// over a second full TELL_HEAVY. So the second circle is warned for the sum
// of both — 1.4 s of something drawn on the floor — which is the only way a
// delayed attack is allowed to exist under this file's law: a move that
// resolves later must warn longer, not less.
//
// The two numbers are written out rather than read off TELL_HEAVY/TELL_SWIPE
// because the build CONCATENATES these files into one scope and those two are
// declared several thousand lines below this point: a top-level `const` is in
// the temporal dead zone until its own line runs, so reading them here throws
// on load and takes the whole page with it (CLAUDE.md, "Name collisions are
// silent until they aren't"). tests/archives.cjs asserts the copies still
// equal the originals, which is the part a comment cannot do.
const CARD_TELL = 0.7;               // === TELL_HEAVY: the card's own growth
const CARD_R = 0.62;                 // ...to 62% of the coil's told radius
// THE REDACTION BAR. What `redact` and `erasure` leave: a strip of floor
// struck out of the record. It lands PALE and HARMLESS and crystallises in
// place for its own TELL_SWIPE — its telegraph is the thing itself, arriving
// early — and only then does standing on it cost a core. Grounded-only, like
// the blob's pool, because a floor hazard that also owns the air is not a
// floor hazard; jumping it is the answer and the answer has to work.
const BLOT_SETTLE = 0.5, BLOT_LIVE = 1.4;   // BLOT_SETTLE === TELL_SWIPE
// one blot per machine, replaced rather than stacked — an Archives room can
// never carpet itself, however long the fight runs
function blotLay(owner, x, y, r, src) {
  owner.blot = { x: x, y: y, r: r, t: BLOT_SETTLE + BLOT_LIVE, src: src };
}
// stepped from the owner's case BEFORE any state branch, so a machine that is
// mid-charge or dark still owes the floor it struck out. Returns nothing; it
// bites on its own.
function blotStep(owner, dt) {
  const b = owner.blot; if (!b) return;
  b.t -= dt;
  if (b.t <= 0) { owner.blot = null; return; }
  if (b.t > BLOT_LIVE) return;                    // still settling: harmless
  if (player.dead || player.iT > 0 || !player.on) return;
  const fx = player.x + player.w / 2, fy = player.y + player.h;
  if (Math.abs(fx - b.x) < b.r && Math.abs(fy - b.y) < 18)
    player.hurt(DF().edmg, b.x, b.src || 'archives.redact');
}
// RECALL, stepped. Two lives in one object: DORMANT while the coil charges
// (planted, drawn, harmless — it is only a mark on the floor), then ARMED by
// the snap, growing a circle of its own and snapping in turn. `erasure` hangs
// off the end of the second life: the deep coil does not only fetch the place
// she was, it strikes it out and leaves the floor unusable.
function rimeCardStep(owner, dt) {
  if ((owner.cardSnapT || 0) > 0) owner.cardSnapT -= dt;   // the flash decays on its own
  const k = owner.card; if (!k) return;
  if (!k.armed) return;                    // dormant: the coil's own tell owns it
  k.t -= dt;
  k.r = Math.min(k.max, k.r + owner.spd * CARD_R * dt);
  if (k.t > 0) return;
  // THE CARD SNAPS. Same shape as the coil's own circle and tested the same
  // way — a circle on a point, grounded and airborne alike — because the
  // whole lesson of this kingdom is that a radius is answered with distance
  // and it would be a lie to teach it twice with two different rules.
  const ddx = player.x + player.w / 2 - k.x, ddy = player.y + player.h / 2 - k.y;
  if (!player.dead && player.iT <= 0 && ddx * ddx + ddy * ddy < k.r * k.r)
    player.hurt(DF().edmg, k.x, 'rime.recall');
  owner.cardSnapR = k.r; owner.cardSnapX = k.x; owner.cardSnapY = k.y;
  owner.cardSnapT = 0.22;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * 6.283 + rnd(-0.12, 0.12);
    addPart(k.x + Math.cos(a) * k.r, k.y + Math.sin(a) * k.r,
      Math.cos(a) * rnd(16, 48), -rnd(16, 70), 0.34, i % 3 ? '#a8e4f4' : '#e6fbff', 2, 150, true);
  }
  // ERASURE: the fetched record is struck out, and the floor under it goes
  // with it. It lands pale and takes its own BLOT_SETTLE to crystallise, so
  // a circle she has watched for 1.4 s becomes a strip she gets another half
  // second to leave. The cost of being deep is never a shorter warning. And
  // there is nothing to strike out if she was airborne when the record was
  // taken: you cannot redact a place nobody was standing.
  if (owner.hasMove('erasure') && k.on) {
    blotLay(owner, k.x, k.fy, Math.max(26, k.r * 0.8), 'rime.erasure');
    sfx('crack');
  } else sfx('icecolumn');
  owner.card = null;
}
// CROSSREF, stepped. THE ARCHIVES CROSS-REFERENCE: one machine sees her and
// the room is told. It is the only move in this kingdom that attacks nothing
// — it spends itself on the OTHER machines, pulling their REST in, which is
// the one thing this file has always said cunning is allowed to buy ("a wider
// circle and a shorter rest, never a shorter warning"). Not one telegraph in
// the room gets shorter; what closes is the quiet between them.
//
// It runs as its own timer, beside the guard's state machine rather than
// inside it, so a guard without the move is byte-for-byte the guard that
// shipped: the lunge, the plate and the window are untouched either way.
const CROSSREF_TELL = 0.5;      // === TELL_SWIPE — the sweep, before it lands
const CROSSREF_FLOOR = 0.55;    // no machine is ever pulled closer than this
const CROSSREF_R = 380;         // earshot
const CROSSREF_T_KINDS = ['turret', 'hopper'];   // ...whose `t` IS the attack clock
function crossrefStep(owner, dt, px, cx) {
  if (!owner.hasMove('crossref')) return;
  // a room does not file her the instant she walks in: the first sweep waits
  if (owner.refCD == null) owner.refCD = rnd(1.2, 2.6);
  owner.refCD -= dt;
  if ((owner.refT || 0) > 0) {
    owner.refT -= dt;
    if (owner.refT > 0) return;
    // THE CALL LANDS. Every machine still at rest inside earshot has its
    // waiting cut short — never a machine that is already winding up or
    // already committed, because pulling a timer that is mid-telegraph is
    // exactly the thing the law forbids, and never below the floor, so a
    // called room still arrives one readable tell at a time.
    for (const e of G.enemies) {
      if (e === owner || e.dead || e.calm || e.hypnoT > 0) continue;
      if (Math.abs(e.x - owner.x) > CROSSREF_R) continue;
      if ((e.coilT || 0) > 0 || (e.crouchT || 0) > 0 || (e.lockT || 0) > 0) continue;
      if ((e.lungeT || 0) > 0 || (e.diveT || 0) > 0 || (e.reelT || 0) > 0) continue;
      let pulled = false;
      if ((e.atkCD || 0) > CROSSREF_FLOOR) { e.atkCD = CROSSREF_FLOOR; pulled = true; }
      // `t` is only an attack clock on two kinds. On a crawler it is the
      // patrol-turn timer and pulling it would make a called room pirouette
      // instead of attack — a called machine must do its OWN job sooner, not
      // a different one.
      if (CROSSREF_T_KINDS.indexOf(e.kind) >= 0 && (e.t || 0) > CROSSREF_FLOOR) {
        e.t = CROSSREF_FLOOR; pulled = true;
      }
      // WHO WAS TOLD IS DRAWN ON THEM. A move that changes machines across
      // the room and shows nothing on those machines is a one-channel tell
      // wearing a costume: she has to be able to look at the room and see
      // which of it just woke up.
      if (pulled) e.refd = 0.9;
    }
    sfx('chirp');
    owner.refCD = rnd(5.5, 7.5);
    return;
  }
  // it files the sighting on the beat it NOTICES her — the same beat the turn
  // already warns on — and only from rest, never out of a wind-up
  if (owner.refCD > 0 || player.dead) return;
  if ((owner.coilT || 0) > 0 || (owner.lungeT || 0) > 0 || (owner.windedT || 0) > 0) return;
  if (Math.abs(px - cx) > CROSSREF_R * 0.6) return;
  owner.refT = CROSSREF_TELL;
  sfx('tellmid');
}
// THE FILED CARD, DRAWN. Dormant it is a small hoarfrost card standing on the
// floor with an amber tick — a mark, not a threat, and deliberately quiet so
// the coil's own growing circle stays the loud thing during the charge. Armed
// it grows the same honest boundary the coil draws: frost line, amber dashed
// rim, and danger red only for the one beat the circle is real. The shapes
// match on purpose. It is the same institution filing and the same institution
// collecting, and she should recognise the second from having survived the
// first.
function drawRimeCard(c, e) {
  const k = e.card;
  if (k) {
    c.save();
    if (!k.armed) {
      // planted: the card itself, leaning, ticking
      const bob = Math.sin(e.anim * 3) * 0.8;
      c.globalAlpha = 0.8;
      c.fillStyle = 'rgba(230,251,255,0.75)';
      c.strokeStyle = TELL_COL; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(k.x - 6, k.fy); c.lineTo(k.x - 5, k.fy - 11 + bob);
      c.lineTo(k.x + 6, k.fy - 12 + bob); c.lineTo(k.x + 5, k.fy);
      c.closePath(); c.fill(); c.stroke();
      c.globalAlpha = 0.4 + Math.sin(e.anim * 9) * 0.3;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(k.x - 3, k.fy - 7 + bob); c.lineTo(k.x + 3, k.fy - 7.5 + bob); c.stroke();
      // the frost crust it stands in, so it reads as planted and not floating
      c.globalAlpha = 0.3;
      c.fillStyle = '#a8e4f4';
      c.beginPath(); c.ellipse(k.x, k.fy, 9, 2.6, 0, 0, 7); c.fill();
    } else if (k.r > 2) {
      const held = k.r >= k.max - 1;
      c.globalCompositeOperation = 'lighter';
      const fg = c.createRadialGradient(k.x, k.y, k.r * 0.3, k.x, k.y, k.r);
      fg.addColorStop(0, 'rgba(168,228,244,0)');
      fg.addColorStop(1, 'rgba(168,228,244,0.16)');
      c.fillStyle = fg;
      c.beginPath(); c.arc(k.x, k.y, k.r, 0, 7); c.fill();
      c.strokeStyle = 'rgba(230,251,255,0.5)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(k.x, k.y, k.r, 0, 7); c.stroke();
      c.strokeStyle = TELL_COL; c.lineWidth = held ? 2.4 : 1.6;
      c.globalAlpha = held ? 0.8 + Math.sin(e.anim * 26) * 0.2 : 0.55;
      c.setLineDash([6, 6]); c.lineDashOffset = -performance.now() / 40;
      c.beginPath(); c.arc(k.x, k.y, k.r, 0, 7); c.stroke(); c.setLineDash([]);
    }
    c.restore(); c.globalAlpha = 1;
  }
  if ((e.cardSnapT || 0) > 0) {
    const a = clamp(e.cardSnapT / 0.22, 0, 1), r = e.cardSnapR || 0;
    c.save(); c.globalCompositeOperation = 'lighter';
    const sg = c.createRadialGradient(e.cardSnapX, e.cardSnapY, 2, e.cardSnapX, e.cardSnapY, r);
    sg.addColorStop(0, 'rgba(230,251,255,' + 0.5 * a + ')');
    sg.addColorStop(0.75, 'rgba(255,95,109,' + 0.3 * a + ')');
    sg.addColorStop(1, 'rgba(255,95,109,' + 0.45 * a + ')');
    c.fillStyle = sg;
    c.beginPath(); c.arc(e.cardSnapX, e.cardSnapY, r, 0, 7); c.fill();
    c.strokeStyle = '#ff5f6d'; c.globalAlpha = a; c.lineWidth = 2.4;
    c.beginPath(); c.arc(e.cardSnapX, e.cardSnapY, r, 0, 7); c.stroke();
    c.restore(); c.globalAlpha = 1;
  }
}
// THE REDACTION BAR, DRAWN — and the whole point of the drawing is that its
// two lives do not look alike. Settling it is pale frost with the amber tick
// every warning in this game wears, and the strike-through is still being
// ruled across it. Live it is the registry's danger red, because that is what
// this game's red means and it is worn only while the floor is actually
// hostile. Gone, it fades rather than blinks out.
function drawBlot(c, e) {
  const b = e.blot; if (!b) return;
  const settling = b.t > BLOT_LIVE;
  const k = settling ? 1 - clamp((b.t - BLOT_LIVE) / BLOT_SETTLE, 0, 1) : 1;
  const fade = settling ? 1 : Math.min(1, b.t / 0.5);
  c.save();
  c.globalAlpha = (settling ? 0.35 + k * 0.25 : 0.55) * fade;
  const g = c.createLinearGradient(0, b.y - 9, 0, b.y + 3);
  if (settling) { g.addColorStop(0, 'rgba(214,244,255,0.5)'); g.addColorStop(1, 'rgba(140,200,225,0.12)'); }
  else { g.addColorStop(0, 'rgba(255,95,109,0.45)'); g.addColorStop(1, 'rgba(160,40,60,0.15)'); }
  c.fillStyle = g;
  c.beginPath(); c.ellipse(b.x, b.y, b.r, 5.5, 0, 0, 7); c.fill();
  c.strokeStyle = settling ? TELL_COL : '#ff5f6d';
  c.lineWidth = settling ? 1.4 : 2;
  c.beginPath(); c.ellipse(b.x, b.y, b.r, 5.5, 0, 0, 7); c.stroke();
  // the strike-through: ruled across the bar as it settles, complete when it
  // is real — the one element that says ERASED rather than merely COLD
  c.globalAlpha = (settling ? 0.5 * k : 0.85) * fade;
  c.strokeStyle = settling ? TELL_COL : '#ff9aa6'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(b.x - b.r * 0.85, b.y - 1); c.lineTo(b.x - b.r * 0.85 + b.r * 1.7 * k, b.y - 1); c.stroke();
  c.restore(); c.globalAlpha = 1;
  if (!settling && chance(0.22 * fade))
    addPart(b.x + rnd(-b.r, b.r), b.y - 2, rnd(-8, 8), rnd(-34, -10), 0.4, '#cfe9ff', 1.7, 40, true);
}
// ===========================================================================
// KINGDOM C — THE FOUNDRY'S MOVES (owner, 2026-09-18: "improve enemy level and
// skills point with more moves that need to be created for them with every
// kingdom"). Three rows, all scoped `@C` so they reach the Foundry and nowhere
// else — the unscoped rows belong to the integrator and the other four kingdom
// sessions are writing their own keys at the same time.
//
// THE KINGDOM HAS ONE ANSWER AND THESE ARE THREE WAYS OF SAYING IT: the floor
// here is not yours. The Foundry already owns the LANE (the kiln's plume goes
// straight up) and the Archives own the RADIUS; what a level buys a Foundry
// machine is the ability to leave MELT on the ground behind whatever it just
// did, so the room after the attack is a different room from the room before
// it. Each one denies a place, never a moment — which is also why none of them
// costs the player a frame of warning:
//
//   cinder      a Foundry crawler's lunge BURNS ITS LANE. Answer: punish it
//               from off the line it just ran, not from on it.
//   slagsplash  a Foundry hopper lands in the crust and THROWS TWO GOBS in
//               visible arcs. Answer: watch the arcs, be where they are not.
//   pour        a Foundry kiln TIPS after the blow and lays melt on one told
//               side. Answer: take the spent window from the other side.
//
// Priced so the kingdom's own floor (level 3 = 2 points) buys the common one
// outright, the uncommon one exactly, and the deep one not at all: `pour`
// costs 3 and needs a run that has already taken powers and guardians, so the
// first kiln she is TAUGHT on in C1 is the kiln the kingdom introduced and the
// one that pours is a later, dearer machine.
//
// TELEGRAPHS. The law above TRAITS binds every one of these and was the first
// thing designed, not the last: an enemy is never harder because it warned you
// less. Every tell below is the machine's EXISTING full-length wind-up with a
// SECOND readable channel added on top — embers dripping from a crawler's
// vents, a hopper's feet running white, a bead of melt hanging off the lip the
// kiln has chosen and a marked patch of floor under it — and the arcs and the
// patch are warnings of PLACE, which is the only kind of warning a positional
// attack can honestly give. Not one of these shortens a timer.
FOE_MOVES['crawler@C'] = [{ id: 'cinder', cost: 1 }];
FOE_MOVES['hopper@C'] = [{ id: 'slagsplash', cost: 2 }];
FOE_MOVES['kiln@C'] = [{ id: 'pour', cost: 3 }];
// WHAT THE FOUNDRY LEAVES BEHIND. It is the blob's pool — same list, same
// lifetime clock, same grounded-only hit — with `hot` set, because building a
// second hazard list would mean a second cap, a second cleanup on room load
// and a second thing to forget. `hot` is what the renderer and the hurt label
// read (js/game.js); `rMax` is how far this particular spill runs, since a
// poured runnel is not the size of a drip. Returns the pool so a caller can
// mark it further, or null when the shared cap is already full.
const SLAG_SPREAD = 90;          // melt runs, then sets: fast to rMax, then still
function slagPool(x, y, rMax, life) {
  G.pools = G.pools || [];
  if (G.pools.length >= 14) return null;
  const q = { x: x, y: y, t: life, t0: life, r: 0, rMax: rMax, hot: 1 };
  G.pools.push(q);
  return q;
}
// THE SECOND TELL CHANNEL, IN ONE PLACE. Every Foundry move spends its whole
// wind-up shedding sparks from the part of the machine that is about to pour,
// so the move is read off the BODY before it is read off the floor. Rate is
// per second and does not scale with anything — a tell that thins out as the
// machine gets cleverer is the shortened warning wearing a different hat.
function emberTell(x, y, rate, dt) {
  if (!chance(dt * rate)) return;
  addPart(x + rnd(-5, 5), y + rnd(-2, 2), rnd(-18, 18), rnd(10, 60), 0.34,
    chance(0.45) ? '#ffe2a8' : '#ff9430', 2, 260, true);
}
// THE MEADOW'S SHIELD-WALKER IS BIG (owner, 2026-11-25, looking at it in A2:
// "I don't want this small hero. This should be a big one. It looks like an
// armored one that walks... this one needs to be bigger"). It drew 0.77 of
// her height — a figure her own size holding a plate, which read as another
// small hero. It stands about 1.8 of her now (tests/foescale.cjs, tests/enemy-sight.cjs):
//   size     body, walls, hurt box and drawing together, about its own middle and
//            its own feet (90 x 66 body; drawn ~126 px against her ~71)
//   lungeK   the shield-bash covers ground in proportion: × the crawler's lunge
//   coil     the wind-up of a heavy body is the longer tell, never a shorter one
//   winded   ...and the bash costs it longer to recover from: the opening grows
//   notice   px: the band its wind-up is armed in, out from its wider front
//   noticeY  px: and its taller middle
// (coil is TELL_SWIPE's 0.5 s, written out: that constant is declared further
// down this file and a top-level const cannot read it before its line runs)
const GUARD = { size: 3.0, lungeK: 2.0, coil: 0.5, winded: 0.2, notice: 210, noticeY: 90, perchX: 150, perchHold: 70 };
// IT DOES NOT STAND UNDER HER (playtest, 2026-12-03: "the A1 shield guard can be cheesed from a
// palm top — it can't reach, she heals there, pogoes it"). Its whole question is "can you wait
// for the opening", and a perch over its head answered it for nothing: it stood under her, its
// plate facing the way she was not, and took every blow from above. With her feet over its head
// it walks off from under the perch to where she has to come down to fight it, and stands there
// facing her — and nothing arms while it does. tests/guard-fair.cjs
function guardPerch(e, dt, px, py, cx) {
  if (e.kind !== 'guard' || !player || player.dead) return false;
  const dx = px - cx, ad = Math.abs(dx);
  if (!player.on || !(player.y + player.h < e.y + e.h * 0.35) || ad > GUARD.perchX + GUARD.perchHold) return false;
  const want = Math.sign(dx) || e.dir || 1, away = -want;
  e.lostT = 0;                                   // (she is right over its head: it does not lose her)
  // it WALKS off — a machine, not a cat: it turns and goes, then turns back and stands (no backwards
  // walk it has no picture for). Past perchX it holds there, plate to her, until she comes down.
  if (ad < GUARD.perchX && groundAhead(e, away)) { e.dir = away; enemyGait(e, away * e.spd * 1.25, dt); }
  else { e.dir = want; enemyGait(e, 0, dt); }
  return true;
}
const EKIND = {
  crawler: { w: 28, h: 20, hp: 30, spd: 62 },
  // THE ARMOURED WALKER. These are its numbers at the size it was MEASURED at
  // (assets/bodybox.json); it is built GUARD.size times this (Enemy's
  // constructor, as a cave cat is built CAT_SIZE times a crawler), so the
  // table the walls are read from still describes it. hp 44 -> 90 and patrol
  // 52 -> 38 px/s (owner, 2026-11-25: "a big one... an armored one that walks"):
  // heavy and deliberate, not quick. GUARD below holds the rest.
  guard: { w: 30, h: 22, hp: 90, spd: 38 },
  flier: { w: 26, h: 22, hp: 24, spd: 120 },
  turret: { w: 28, h: 30, hp: 45, spd: 0 },
  hopper: { w: 26, h: 24, hp: 36, spd: 180 },
  blob: { w: 34, h: 26, hp: 52, spd: 30 },
  // the blob's drip tell and the rebound after it. 0.34 s is TELL_FAST's
  // neighbourhood on purpose: long enough to be a decision, short enough
  // that standing next to a blob is still a bad idea.
  bat: { w: 24, h: 18, hp: 18, spd: 150 },
  // THE BREAKER — the Data Conduits' own machine (kingdom 2). spd is the
  // WAVE's speed, not the body's: the drum is bolted where it stands.
  surge: { w: 30, h: 24, hp: 40, spd: 250 },
  // THE KILN VENT — the Foundry's own machine (kingdom 3). spd is the
  // PLUME's rise speed, not the body's: the pot is plumbed where it stands.
  kiln: { w: 30, h: 26, hp: 42, spd: 460 },
  // THE RIME COIL — the Archives' own machine (kingdom 4). spd is the
  // RING's growth speed, not the body's: the coil is bolted where it stands.
  rime: { w: 28, h: 26, hp: 44, spd: 300 },
  // THE NEST SNARE — the Virus Nest's own machine (kingdom 5). spd is the
  // REEL's base pull, not the body's: the polyp is rooted where it grew.
  snare: { w: 28, h: 26, hp: 46, spd: 720 },
  // THE EYE'S AGENTS STAND OVER HER (owner, 2026-11-16, three times in one
  // sitting: "This enemy is so small, the character is very out of scale. It
  // should be much larger, at least double my size, or at least 1.5 my size";
  // "the proportion of the character is so small"). The body was 26 x 42 — a
  // figure that measured two thirds of her height. It is 48 x 102 now: one and
  // three quarters of her on the same plates (tests/foescale.cjs holds the band:
  // an agent reads between 1.5 and 2 of her; nothing else is as big as she is).
  sage: { w: 48, h: 102, hp: 150, spd: 170 },
  // THE HUM (kingdom 6, zone F) — the hive's machines, each built on the real
  // insect (js/hum-foes.js). spd is the body's flight or walk; the grub is set
  // in its cell and its spd is 0. Sizes are the drawn body's, inside her weight
  // class (tests/foescale.cjs).
  worker: { w: 34, h: 30, hp: 26, spd: 130 },
  lancer: { w: 36, h: 32, hp: 34, spd: 150 },
  grub: { w: 56, h: 40, hp: 40, spd: 0 },
  nurse: { w: 34, h: 30, hp: 30, spd: 115 },
  dangler: { w: 40, h: 34, hp: 34, spd: 120 },
  spiderling: { w: 40, h: 30, hp: 16, spd: 120 },
  // THE SPIDER CAVE's (js/hum-spiders.js; owner, 2026-11-29): the jumping spider, the trapdoor
  // spider (under its lid in the floor), the orb-weaver (on its wheel across the way) and the
  // huntsman (flat, on the roof). spd is the body's walk; the huntsman runs the roof faster.
  jumper: { w: 64, h: 50, hp: 26, spd: 120 },
  trapdoor: { w: 68, h: 48, hp: 30, spd: 110 },
  orbweaver: { w: 52, h: 44, hp: 40, spd: 110 },
  huntsman: { w: 72, h: 32, hp: 30, spd: 150 },
};
// Authored roles, never inferred from the sprite colour. Sages keep their
// dedicated rescue encounter; industrial hazards contain no captive person.
const STORY_ACTOR_ROLES = Object.freeze({
  crawler: 'infected-person', guard: 'infected-person', flier: 'infected-person',
  hopper: 'infected-person', bat: 'infected-person', sage: 'sage',
  turret: 'empty-construct', blob: 'empty-construct', surge: 'empty-construct',
  kiln: 'empty-construct', rime: 'empty-construct', snare: 'empty-construct',
  // the hive's (js/hum-foes.js): infected like the meadow's, bound by her blow, purified by the crystal
  worker: 'infected-person', lancer: 'infected-person', grub: 'infected-person', nurse: 'infected-person',
  dangler: 'infected-person', spiderling: 'infected-person',
  jumper: 'infected-person', trapdoor: 'infected-person', orbweaver: 'infected-person', huntsman: 'infected-person'
});
// ...and a STAGED body (the corridor meeting, the break: Boss.meet) is a
// scene, not a fight — no blow lands on it, so nothing can free or fell the
// lion out of the story's order while he is only passing through.
function storyProtected(e) { return !!(e && (e.disabled || e.rescued || e.meet)); }
// ===========================================================================
// THE FLIER'S BODY — flown per second, not per frame.
//
// Every smoothing line in the flier and the bat was `lerp(v, target, 0.1)`
// once per update, and update runs once per DISPLAY frame (SIM_STEP only caps
// the step), so the same machine closed four times faster on a 120 Hz screen
// than on a 30 Hz phone. Each fraction is now a per-second rate through
// smoothK, chosen so that at 60 Hz it is the fraction it always was:
// k = -ln(1 - f) · 60. tests/enemygait.cjs flies one through the production
// mainLoop at 30, 60 and 120 fps and holds the three paths together.
// ===========================================================================
const FLY_K = {
  pkt: 17.3,     // was 0.25/frame: the courier's packet tell stops it dead
  dive: 7.67,    // was 0.12: steering into the dive
  riseX: 1.83,   // was 0.03: drifting back over her while it withdraws
  riseY: 6.32,   // was 0.10: the climb out
  hold: 13.4,    // was 0.20: the stop in the air that IS its tell
  steer: 3.5,    // station-keeping and patrol: how fast it takes up a heading
};
const FLY_KP = 2.4;            // 1/s: wanted speed per pixel off station
// its rounds (flierPatrol): a beat either side of its post, a ledge at each end
const FLY_PATROL_R = 3 * TILE; // how far either side of where it was placed
const FLY_PERCH_DROP = 3;      // tiles below the beat it will look for somewhere to sit
const FLY_PERCH_T = 2.2;       // s sat on a perch
const FLY_HOVER_T = 1.0;       // s holding still where there is nothing to sit on
const FLY_CRUISE = 0.5;        // of its speed, on its rounds — it hunts at full
const FLY_LEG_MAX = 6;         // s: a leg that has not arrived by now is abandoned
// Steer toward (tx, ty) as a CENTRE point: a wanted velocity proportional to
// the distance, capped at `cap`, which the real velocity eases toward.
function flySteer(e, tx, ty, cap, dt) {
  let wx = (tx - (e.x + e.w / 2)) * FLY_KP, wy = (ty - (e.y + e.h / 2)) * FLY_KP;
  const m = Math.hypot(wx, wy);
  if (m > cap) { wx *= cap / m; wy *= cap / m; }
  const k = smoothK(FLY_K.steer, dt);
  e.vx = lerp(e.vx, wx, k); e.vy = lerp(e.vy, wy, k);
}
// WHERE ITS ROUNDS GO, worked out once from the room around where it was put:
// the clear air along its own altitude either side (stopping short of any
// wall), and under each end, the first floor or ledge within FLY_PERCH_DROP
// tiles that its whole body can sit on with clear air above. No ledge in
// reach means that end is a hover, not a landing far below its beat — the
// rooms were composed with it at that height and its rounds keep it there.
function flierPlan(e) {
  const r0 = Math.floor(e.sy / TILE), r1 = Math.floor((e.sy + e.h - 1) / TILE);
  const colClear = (tx, a, b) => { for (let ty = a; ty <= b; ty++) if (solidAt(tx, ty)) return false; return true; };
  const home = e.sx + e.w / 2;
  const end = (s) => {
    let d = 0;
    while (d + 4 <= FLY_PATROL_R && colClear(Math.floor((home + s * (d + 4 + e.w / 2)) / TILE), r0, r1)) d += 4;
    return home + s * d;
  };
  const perch = (x) => {
    const a = Math.floor((x - e.w / 2 + 2) / TILE), b = Math.floor((x + e.w / 2 - 2) / TILE);
    for (let ty = r1 + 1; ty <= r1 + FLY_PERCH_DROP; ty++) {
      let floor = true, air = true;
      for (let tx = a; tx <= b; tx++) {
        const c = tileAt(tx, ty);
        if (!(c === '#' || c === 'B' || c === '=')) floor = false;
        if (!colClear(tx, r0, ty - 1)) air = false;
      }
      if (!air) return null;
      if (floor) return ty * TILE - e.h;          // body y, sat on that top
    }
    return null;
  };
  const xs = [end(-1), end(1)];
  return { xs, perch: [perch(xs[0]), perch(xs[1])] };
}
// ITS ROUNDS, one step. Out along its beat at half speed, facing the way it
// goes (the facing reads its travel), down onto the ledge at the end if there
// is one, sit — wings folded, `on` the floor like anything else standing —
// then up to its altitude and back the other way. Deterministic on purpose:
// nothing here rolls a die, so the same room at a different frame rate flies
// the same rounds.
function flierPatrol(e, dt, cx, cy) {
  if (!e.pat) e.pat = flierPlan(e);
  const P = e.pat, leg = e.patLeg;
  if (e.perchT > 0) {
    e.perchT -= dt;
    if (e.perched) { e.vx = 0; e.vy = 60; }   // its weight on the ledge
    else { const k = smoothK(FLY_K.hold, dt); e.vx = lerp(e.vx, 0, k); e.vy = lerp(e.vy, 0, k); }
    if (e.perchT <= 0) {
      if (e.perched) e.vy = -70;              // the hop off
      e.perched = false; e.patLeg = 1 - leg; e.legT = 0;
    }
    return;
  }
  e.legT = (e.legT || 0) + dt;
  const alt = e.sy + e.h / 2, px0 = P.xs[leg], pk = P.perch[leg];
  let tx = px0, ty = alt;
  // over the end of the beat: straight down onto the ledge
  if (pk != null && Math.abs(cx - px0) < 6) ty = pk + e.h / 2;
  // below its altitude and not yet there (it just left a ledge, or came back
  // from a dive): straight up first, so it never cuts a corner into the rock
  else if (cy > alt + 6 && e.legT < FLY_LEG_MAX * 0.5) tx = cx;
  flySteer(e, tx, ty, e.spd * FLY_CRUISE, dt);
  // ...and it has arrived when it is there, or — for a ledge — when it is
  // standing on it: the surface curve can hold it a few px above the tile top
  // the plan was read from, and that is still sitting on the ledge
  const sit = pk != null && ty !== alt && (e.on || Math.abs(cy - ty) < 3);
  const arrived = tx === px0 && Math.abs(cx - tx) < 3 && (sit || Math.abs(cy - ty) < 3);
  if (arrived || e.legT > FLY_LEG_MAX) {
    e.perched = arrived && sit;
    e.perchT = e.perched ? FLY_PERCH_T : FLY_HOVER_T;
  }
}
class Enemy {
  constructor(kind, x, y) {
    const k = EKIND[kind];
    this.kind = kind; this.x = x; this.y = y; this.w = k.w; this.h = k.h;
    // a cave cat is half as big again as the kind it is built on (wolves.js
    // CAT_SIZE) — about its own middle and its own feet, so it stands where
    // the room put it
    if (typeof isCheetah === 'function' && typeof CAT_SIZE === 'number' && isCheetah(this)) {
      this.sizeK = CAT_SIZE;
      this.w = Math.round(k.w * CAT_SIZE); this.h = Math.round(k.h * CAT_SIZE);
      this.x -= (this.w - k.w) / 2; this.y -= this.h - k.h;
    }
    // ...and the shield-walker GUARD.size times its measured self, the same way
    if (kind === 'guard') {
      this.sizeK = GUARD.size;
      this.w = Math.round(k.w * GUARD.size); this.h = Math.round(k.h * GUARD.size);
      this.x -= (this.w - k.w) / 2; this.y -= this.h - k.h;
    }
    this.hypnoT = 0; this.stagT = 0; this.faceVis = 1;
    // a walker climbs what the terrain scatters in front of it; a flier has no
    // feet to put on it and would 'step up' out of its own flight path
    this.stepUp = (kind === 'flier' || kind === 'bat') ? 0 : ENEMY_STEP_UP;
    // EVERY TIMER STARTS AT A NUMBER. The new wind-ups read `(this.atkCD -= dt)`
    // and `this.crouchT <= 0` — and on an undefined field the first gives NaN
    // (and NaN <= 0 is false, forever) while the second is false immediately.
    // Every one of them would have failed silently in the shipped game exactly
    // as it failed in the harness: the enemy simply never winds up, with no
    // error anywhere. Declared here, once, where the fields belong.
    this.iq = foeIQ();
    this.atkCD = rnd(0.5, 1.6);
    this.coilT = 0; this.lungeT = 0; this.windedT = 0;
    this.holdT = 0; this.diveT = 0; this.riseT = 0;
    this.crouchT = 0; this.gathered = false; this.wasAir = false; this.burst = 0;
    this.gatherT = 0; this.stepT = 0; this.denied = 0; this.pureM = 0;
    // ...and the same rule for what a KINGDOM's moves add. cindT is read as
    // `(this.cindT || 0) - dt` at its call site and would survive undefined,
    // but the law above is that a timer starts at a number and is declared
    // where the fields are, not wherever it first happens to be safe.
    this.cindT = 0; this.gobs = null; this.pourSide = 0;
    // KINGDOM A's three moves, declared here for the same reason:
    // `(this.crouchT -= dt)` on an undefined field is NaN and NaN is never > 0,
    // so a move whose fields are born on first use is a move that silently
    // never happens. dragT/rakeT are the tell lengths actually used (0 = this
    // machine did not buy the move), drag0/rake0 the 0..1 the draw hangs the
    // picked-up scrap on, plate/loaded whether it is carrying any, washT/washR
    // the hopper's floor ring, bloom/bloomN the blob's cycle count.
    this.dragT = 0; this.drag0 = 0; this.plate = 0;
    this.rakeT = 0; this.rake0 = 0; this.loaded = 0;
    this.washT = 0; this.washR = 0;
    this.bloom = false; this.bloomN = 0;
    // KINGDOM X's three, declared here for the same reason: a field born on
    // first use is a move that silently never happens. facetT/facet0 are the
    // crawler's rear-lance tell and the 0..1 its amber hangs on (0 = this
    // machine did not buy it), lanceT/lanceX/lanceY/lanceH the strip once it
    // is frozen and firing; bendT/bend0 the hopper's paint tell, markX/markY
    // the spot it painted and bendAt the flight time left before the arc
    // turns onto it; motes/glintT the bat's suspended splinters.
    this.facetT = 0; this.facet0 = 0; this.lanceT = 0;
    this.lanceX = 0; this.lanceY = 0; this.lanceH = 0;
    this.bendT = 0; this.bend0 = 0; this.bendAt = 0;
    this.markX = null; this.markY = null; this.arcX = null; this.bendDir = 0;
    this.motes = null; this.glintT = 0;
    // THE WORLD USED TO BE FLAT. EKIND is one global table, so a crawler in the
    // last kingdom was byte-identical to the one in the first — and the last
    // NEW enemy type appears at the midpoint, which left the back half of the
    // game escalating by terrain alone. The frames are the same machines; the
    // deeper you go, the more the virus has done to them.
    const zone = (G.roomDef && G.roomDef.zone) || 'A';
    const zk = ZONE_K[zone] || 1;
    this.zoneK = zk;
    // its LEVEL, and what that level bought: traits now, plus whatever moves
    // its kingdom has authored into FOE_MOVES. Both are fixed at spawn, so a
    // machine does not change what it is while she is fighting it.
    this.level = foeLevel(zone);
    this.traits = rollTraits(this.level);
    this.moves = foeMovesFor(kind, this.level, zone);
    let th = 1, ts = 1;
    for (const tr of this.traits) { th *= TRAITS[tr].hp; ts *= TRAITS[tr].spd; }
    const pw = foePow();
    this.hp = Math.round(k.hp * FOE_HP * DF().ehp * zk * pw * th);
    this.hpMax0 = this.hp;
    if (typeof combatInit === 'function') combatInit(this);
    this.spd = k.spd * DF().espd * (0.88 + zk * 0.12) * (0.94 + pw * 0.06) * ts;
    this.vx = 0; this.vy = 0; this.dir = chance(0.5) ? 1 : -1;
    this.t = rnd(0.5, 2); this.sx = x; this.sy = y; this.hurtT = 0; this.dead = false; this.anim = rnd(0, 9);
    this.kbT = 0; this.tr = [];
    // GROUNDED, LIKE THE HERO (see moveEnt). Born with the answer the floor
    // gives at its spawn rather than a guess, so a turret bolted to a ledge —
    // which never moves and so never asks again — still knows it is standing,
    // and a flier spawned in the air knows it is not. The picture starts on
    // the side it is walking, so the first step is not a turn.
    this.groundTrack = true; this.airT = 0; this.walkD = 0;
    this.on = kind !== 'flier' && kind !== 'bat' && typeof solidAt === 'function' && !!G.grid
      && solidAt(Math.floor((x + this.w / 2) / TILE), Math.floor((y + this.h + 1) / TILE));
    this.faceVis = this.dir;
    // the recovery beats the pose reads (purely visual clocks: no rule reads
    // them) — the hopper's landing and the turret's recoil — and the flier's
    // patrol-and-perch, declared here for the same reason as every timer above
    this.landT = 0; this.kickT = 0;
    this.pat = null; this.patLeg = 0; this.legT = 0; this.perchT = 0; this.perched = false; this.faceT = this.dir;
    if(typeof sageDuelInit==='function')sageDuelInit(this);
  }
  // THE HOOK A KINGDOM SESSION WRITES AGAINST. Its kind's row in FOE_MOVES says
  // what the move costs; this says whether THIS machine could afford it when it
  // spawned. Safe on an enemy built before the field existed (a save loaded
  // mid-flight, a harness that hand-rolls one), which is why it is a method and
  // not a bare array read at the call site.
  hasMove(id) { return !!this.moves && this.moves.indexOf(id) >= 0; }
  // SCRAPDRAG lets go of its plate in three different places — the lunge
  // running out, a wall taking it, and the machine dying mid-lunge — and a
  // plate that survives any one of them is a hitbox with no picture on it.
  // One method, called from all three.
  shear() {
    if (!this.plate) return;
    this.plate = 0; this.drag0 = 0;
    const px0 = this.x + this.w / 2 + this.dir * (this.w * 0.6);
    burst(px0, this.y + this.h * 0.5, 7, '#b4702f', 190, 0.4, 620, 2.4, false);
    if (typeof sfx === 'function') sfx('break');
  }
  update(dt) {
    if (this.disabled) {
      this.vx = 0; this.vy += 900 * dt; moveEnt(this, dt);
      // A BOUND BODY'S CLOCK STILL RUNS (owner, 2026-11-19, of the cheetahs:
      // "when they die, they should fall down the floor in a kneeling way, not
      // standing still"). The fold that plays from the blow that binds it is
      // clocked on `anim` from `_fallAt` (wolves.js), and so is the breath it
      // lies there with — and this branch returned before `anim` moved, so the
      // fold sat on its first cell, the cat STANDING, for as long as she looked.
      // The fold art was fired and wired on 11-17 and never once played.
      this.anim += dt;
      if (this.cleanseT > 0) {
        const near = player && Math.abs(player.x + player.w / 2 - this.x - this.w / 2) < rescueReach(this)
          && Math.abs(player.y + player.h / 2 - this.y - this.h / 2) < 60;
        if (!near || player.dead || player.cores !== this.cleanseHP || G.state !== 'PLAY') this.cleanseT = 0;
        else {
          this.cleanseT -= dt;
          if (this.cleanseT <= 0) this.finishCleanse();
        }
      }
      return;
    }
    this.anim += dt; this.hurtT -= dt;
    // the hide's own window (js/types.js dealDmg sets turnedT=0.25 on a turned
    // blow, read by Player's volt gate): ungated here exactly as Boss decays
    // its own copy, or the sage/smoker's first turned hit latches true for
    // the rest of the fight and nothing it takes afterward buys a heal.
    if (this.turnedT > 0) this.turnedT -= dt;
    if(typeof sageDuelTick==='function')sageDuelTick(this,dt);
    // a pack wolf's own clocks, and the blow that rolls it (js/wolfhunt.js)
    if (typeof wolfFrame === 'function') wolfFrame(this, dt);
    if (this.landT > 0) this.landT -= dt;
    const attackDt = dt * (this.attackSpeed || 1);
    if (this.kickT > 0) this.kickT -= dt;
    // the mark CROSSREF leaves on whoever it told, fading on its own so it
    // reads as a moment and not as a permanent badge
    if ((this.refd || 0) > 0) this.refd -= dt;
    // cheap, and it means a machine that was in the room before you took a
    // power is as sharp as one spawned after it
    if ((this.iqT = (this.iqT || 0) - dt) <= 0) { this.iqT = 2.5; this.iq = foeIQ(); }
    // summoned brood expires: called minions burn out after their tour
    if (this.expireT != null && !this.dead) {
      this.expireT -= dt;
      if (this.expireT <= 0) { this.die(0, -0.5); return; }
    }
    // turn toward where we are going, in time rather than in frames drawn.
    // A walker turns only once it has stopped (enemyGait); a flier faces the
    // way it is TRAVELLING, held through a near-hover by a dead band so a body
    // hanging over her does not flip its picture on every wobble.
    let wantF;
    // ON GUARD (js/cheetahhunt.js): a predator that has seen her keeps its
    // face to her whatever its feet are doing — it backs up, it does not turn
    // its back. The hunt names the side each frame it holds the guard.
    if ((this.guardT || 0) > 0 && this.guardFace) { wantF = this.guardFace; this.guardT -= dt; }
    else if (WALKERS[this.kind]) wantF = walkerFaceTarget(this);
    else if (this.kind === 'flier') {
      if (Math.abs(this.vx) > 14) this.faceT = Math.sign(this.vx);
      wantF = this.faceT || this.dir || 1;
    } else wantF = this.dir || 1;
    // (a wolf going over its back keeps the side it was thrown facing: it
    // comes up nose-on to the blow, and easing round mid-roll would turn it)
    if (!((this.rollT || 0) > 0)) this.faceVis += clamp(wantF - this.faceVis, -dt * FACE_RATE, dt * FACE_RATE);
    // CURED. On ground the player's mercy has bought back, machines wake up as
    // what they were built to be. They potter about, they will not touch her,
    // and their sensor burns cyan instead of red. This is the whole reward for
    // choosing LEFT, and it has to be visible from across the room.
    if (this.calm) {
      this.stagT = 0; this.hypnoT = 1e9;
      this.t -= dt;
      if (this.t <= 0) { this.dir = -this.dir || 1; this.t = rnd(1.6, 4.2); }
      // pottering is still walking: it stops, turns and sets off (enemyGait)
      if (WALKERS[this.kind]) enemyGait(this, this.dir * this.spd * 0.26, dt);
      else this.vx = this.dir * this.spd * 0.26;
      this.vy += 900 * dt;
      const col = moveEnt(this, dt);
      if (col.l || col.r) this.dir = -this.dir;
      if (chance(dt * 2.2)) addPart(this.x + this.w / 2 + rnd(-5, 5), this.y - 2, rnd(-10, 10), -22, 0.7, '#37ffd0', 2, -20, true);
      return;
    }
    // THE PACK CHANGED SIDES. Handled before every other behaviour and it
    // returns, so nothing below it runs: not the hunt, not the wind-up, and —
    // because touch damage lives at the BOTTOM of this method — not the
    // contact hit either. A friendly wolf you cannot walk through is not
    // friendly.
    if (typeof wolfTameStep === 'function' && wolfTameStep(this, dt)) return;
    // charmed by the Song: it keeps the body and quiets the orders
    if (this.hypnoT > 0) {
      this.hypnoT -= dt; this.stagT = 0;
      this.vx = 0; this.vy += 900 * dt;
      moveEnt(this, dt);
      if (Math.random() < dt * 6) burst(this.x + this.w / 2, this.y - 4, 1, ELEM.murr.glow, 40, 0.6, -30, 2, true);
      return;
    }
    if (this.stagT > 0) { this.stagT -= dt; this.vx = 0; return; }
    // light trail — infected machines smear glowing red light as they move
    const mx = this.x + this.w / 2, my = this.y + this.h / 2;
    if (!this.tr.length || Math.hypot(mx - this.tr[0].x, my - this.tr[0].y) > 3) {
      this.tr.unshift({ x: mx, y: my });
      if (this.tr.length > 9) this.tr.pop();
      if ((Math.abs(this.vx) > 30 || Math.abs(this.vy) > 30) && chance(0.3))
        addPart(mx + rnd(-4, 4), my + rnd(-4, 4), -this.vx * 0.12, -this.vy * 0.12 - 14, 0.4, '#ff4f6d', 2.2, 0, true);
    } else if (this.tr.length > 1 && chance(0.25)) this.tr.pop();
    // knocked back: physics only — can be launched into spikes or off ledges
    if (this.kbT > 0) {
      this.kbT -= dt;
      this.vy += 2000 * dt;
      moveEnt(this, dt);
      this.vx *= Math.pow(0.02, dt);
      if (onSpike(this)) { this._envDeath = 1; this.die(Math.sign(this.vx) || 1, -0.4); return; }
      if (this.y > G.roomDef.h * TILE + 40) { this._envDeath = 1; this.die(0, 1); return; }
      if (!player.dead && !this.meek && aabb(this, player) && !(typeof sageDuelActive==='function'&&sageDuelActive(this)))
        player.hurt(DF().edmg, this.x + this.w / 2, this.kind + '.knockback');
      return;
    }
    // ...and a wolf thrown hard enough goes over its back: the scramble up is
    // the second half of that, on the ground, before its brain resumes
    if (typeof wolfRollStep === 'function' && wolfRollStep(this, dt)) return;
    const px = player.x + player.w / 2, py = player.y + player.h / 2;
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    switch (this.kind) {
      // EVERY FRAME NOW ASKS ITS OWN QUESTION. They used to share this case
      // label — literally the same code, one of them slower — which is why the
      // roster read as one enemy in five costumes. A cast needs each member to
      // ask something different, or one of them is redundant.
      //
      // The crawler asks: CAN YOU READ A WIND-UP? It patrols, and inside its
      // reach it stops, coils for TELL_FAST, and lunges — and the lunge leaves
      // it winded, which is where the player is meant to hit it.
      // THE GUARD asks the question the whole game is built on and nothing had
      // ever asked: CAN YOU WAIT? It holds a plate up and takes almost nothing
      // through it, and it drops that plate only while it is winded from its
      // own lunge. Mashing does not work; the punish window does. It is a
      // crawler with one field changed — no new art, no new AI — which is the
      // cheapest way there is to teach patience before a boss demands it.
      case 'guard':
      case 'crawler': {
        let chase = 0;                    // js/sight.js: 2 the alert beat, 1 coming
        this.vy += 2000 * dt;
        crossrefStep(this, dt, px, cx);   // the Archives guard's filing sweep
        // KINGDOM X — FACET (crawler@X, cost 2). The lance is ticked at the
        // top of the case, outside the branch chain, because it outlives the
        // frame it was thrown on: the body is already mid-lunge and moving
        // away from the floor the lance is sweeping. Nothing runs here for a
        // machine that did not buy the move, so a crawler in any other
        // kingdom is byte-for-byte the crawler it has always been.
        facetStep(this, dt);
        this.guard = this.kind === 'guard' && !this.plateShed
          && this.windedT <= 0 && this.lungeT <= 0;
        // THE NEST GUARD'S PLATE IS NOT BOLTED ON (move `shed`, guard@E). It
        // is grown tissue, and tissue tears: every hit the plate denies splits
        // it further — visibly, the plate reddens a step per hit — and at
        // SHED_HITS it gathers for TELL_SWIPE and the tissue comes loose,
        // crawling off at her while the guard is left bare FOR GOOD. The guard
        // asks "can you wait?"; the Nest guard asks the sharper version of it,
        // which is "will you pay for the window if you refuse to?" Nothing
        // here runs for a guard that did not buy the move, so a guard in any
        // other kingdom is the machine it always was.
        if (this.kind === 'guard' && this.hasMove('shed')) shedStep(this, dt);
        if (this.kind === 'guard' && (this.crouchT || 0) > 0) {   // THE TEAR
          this.crouchT -= dt; this.vx *= Math.pow(0.02, dt);
          if (this.crouchT <= 0) {
            this.plateShed = 1; this.guard = false;
            const cd = Math.sign(px - cx) || this.dir || 1;
            this.creep = { x: cx + cd * (this.w / 2 + 6), y: this.y + this.h,
              dir: cd, spd: this.spd * 1.9, life: CREEP_LIFE + this.iq * 0.6, ph: 0 };
            burst(cx + this.dir * this.w * 0.52, this.y + this.h * 0.5, 18, '#ff6b7a', 260, 0.5, 90, 3, true);
            cam.shake = Math.max(cam.shake, 3); sfx('snarecast');
          }
        } else if (this.lungeT > 0) {                        // committed
          this.lungeT -= dt;
          this.vx = this.dir * this.spd * 4.2 * (this.kind === 'guard' ? GUARD.lungeK : 1);
          // the lunge is written in one frame, so the picture commits with it
          // (a clever one tracks her through the coil, and a wall it hits
          // mid-commit sends it back the other way)
          faceCommit(this, this.dir);
          // CINDER (kingdom C, cost 1). A Foundry crawler runs with its belly
          // vents open and a crust of slag on them, and the lunge BURNS THE
          // LANE IT RAN: melt drops off it at a fixed cadence along the whole
          // commit, so the line the machine just crossed is briefly not a
          // place to stand. It changes WHERE the punish window is taken, never
          // whether there is one — the winded 0.55 s is untouched, and it is
          // spent standing OFF the lane instead of on it. Everywhere else in
          // the game a crawler is exactly the crawler it always was: the row
          // is scoped `crawler@C`, so hasMove is false outside the Foundry.
          if (this.hasMove('cinder')) {
            this.cindT = (this.cindT || 0) - dt;
            if (this.cindT <= 0) {
              this.cindT = 0.075;
              slagPool(cx, this.y + this.h - 2, 13, 1.15);
            }
          }
          // SCRAPDRAG, THE ACTIVE HALF: the plate it picked up rides ahead of
          // the nose, so the lunge has REACH the bare one never had. The
          // spacing she learned in the meadow's first fight no longer clears
          // it — which is the whole point of walking back through a kingdom.
          if (this.plate) {
            const pb = { x: this.dir > 0 ? this.x + this.w : this.x - DRAG_REACH,
                         y: this.y + 2, w: DRAG_REACH, h: this.h - 4 };
            if (!player.dead && aabb(pb, player))
              player.hurt(DF().edmg, cx, 'crawler.scrapdrag');
            if (chance(dt * 26))
              addPart(pb.x + rnd(0, DRAG_REACH), pb.y + rnd(0, pb.h), rnd(-40, 40), rnd(-70, -10),
                0.3, '#b4702f', 1.8, 480);
          }
          // the punish window shrinks with cunning but never closes — and never
          // below HALF A SECOND. It used to bottom out at a third (0.55 −
          // 0.22·iq), which is under her own 230 ms recovery twice over: one
          // hit, then the plate is back. docs/combat: an opening under ~250 ms
          // fits no attack cycle; 500 ms fits two. The kingdom levels raised
          // iq for everything, and this was the line that turned the meadow's
          // first shielded machine into "practically invincible" (owner,
          // 2026-09-19). before → after: 0.55−0.22·iq (min 0.33) → max(0.5,
          // 0.75−0.22·iq).
          if (this.lungeT <= 0) {
            this.windedT = Math.max(0.5, 0.75 - this.iq * 0.22)
              + (this.kind === 'guard' ? GUARD.winded : 0); this.vx = 0;
            // A CAT THAT HAS RUN LIES THERE PANTING (js/cheetahhunt.js CAT_HUNT.spent): the
            // winded window is the crawler's own, and after it the cat stays down, still and
            // open, panting, until CAT_HUNT.spent has passed — long enough to walk to it and
            // land two — before it gets up and backs off
            if (typeof catHunter === 'function' && catHunter(this)) this.panT = Math.max(0, CAT_HUNT.spent - this.windedT);
            this.shear();
          }
        } else if (this.windedT > 0) {                      // the punish window
          this.windedT -= dt; this.vx *= Math.pow(0.02, dt);
        } else if (this.coilT > 0) {                        // the tell
          this.coilT -= dt; this.vx = 0;
          // ...and the SECOND CHANNEL of that tell, for the whole of it. The
          // coil is TELL_FAST whether or not the machine bought cinder; what
          // the move adds is a shower of melt off the underside through every
          // frame of it, so the lane is announced before it is laid rather
          // than discovered by standing in it.
          if (this.hasMove('cinder')) emberTell(cx, this.y + this.h - 3, 34, dt);
          // a clever one keeps its nose on her while it gathers, so stepping
          // around it stops being a free answer
          if (this.iq > 0.55) this.dir = Math.sign(px - cx) || this.dir;
          // SCRAPDRAG, THE WIND-UP: it is hooking a plate of meadow scrap up
          // off the floor, and drag0 is how far it has got. The draw hangs the
          // plate on this, so the warning is a THING rising in front of the
          // nose rather than a number — and the ring above it is already the
          // reserved amber.
          if (this.dragT > 0) this.drag0 = clamp(1 - this.coilT / this.dragT, 0, 1);
          // FACET'S WIND-UP: the seam crystal along its spine is filling, and
          // facet0 is how full. The draw hangs the rear strip's amber on this,
          // so the floor it is about to sweep brightens for the whole coil
          // rather than appearing on the frame it fires.
          if (this.facetT > 0) this.facet0 = clamp(1 - this.coilT / this.facetT, 0, 1);
          if (this.coilT <= 0) {
            // A CHEETAH COVERS MORE GROUND WITH THE SAME WARNING. Same tell
            // length, half again the commit — which is what makes the second
            // animal a different problem rather than the first one reskinned.
            this.lungeT = (0.22 + this.iq * 0.06)
              * (typeof isCheetah === 'function' && isCheetah(this) ? 1.5 : 1);
            if (this.dragT > 0) { this.plate = 1; this.drag0 = 1; this.dragT = 0; }
            // FACET'S ACTIVE HALF: the split goes off on the frame the body
            // commits, and the strip is FROZEN where the tell drew it. It is
            // a sweep of the floor it just left, not a second body — which is
            // why it is over in FACET_LIVE and why the winded window that
            // follows is exactly as long as it always was.
            if (this.facetT > 0) {
              const fs = facetStrip(this);
              this.lanceX = fs.x; this.lanceY = fs.y; this.lanceH = fs.h;
              this.lanceT = FACET_LIVE; this.facetT = 0; this.facet0 = 0;
              burst(fs.x + FACET_REACH / 2, fs.y + fs.h * 0.6, 12, '#8fe8ff', 220, 0.4, 260, 2.4, true);
              sfx('crack');
            }
            sfx('dash');
            if (typeof wolfHunter === 'function' && wolfHunter(this)) sfx('wolf_lunge');
          }
        } else {
          // A PACK WOLF HUNTS (js/wolfhunt.js): it notices her, shows its
          // teeth, charges, stalks in to the distance its lunge really covers
          // and bites from THERE. Anything else walks its beat as it always did:
          // up to speed, and down from it before a turn.
          // ...and a CHEETAH hunts like a cheetah (js/cheetahhunt.js): the long
          // creep that freezes when she looks, the sprint, the skid when it
          // overshoots. Asked FIRST and instead: wolfHunt clears `hunt` on
          // anything that is not a wolf, every frame, and a cat whose hunt is
          // cleared every frame never runs out of patience and never remembers her.
          const cat = typeof catHunt === 'function' && catHunter(this);
          let hunting = cat ? catHunt(this, dt, px, py, cx, cy)
            : typeof wolfHunt === 'function' ? wolfHunt(this, dt, px, py, cx, cy) : 0;
          // ...and EVERYTHING ELSE LOOKS (js/sight.js): it walks its beat until
          // it sees her, turns and stands a beat, then comes along the ground
          // (2 = the beat, when nothing arms; 1 = coming)
          chase = 0;
          if (!hunting) {
            const aw = typeof foeAware === 'function' ? foeAware(this, dt, px, py, cx, 0) : 0;
            if (aw && guardPerch(this, dt, px, py, cx)) chase = 2;
            else if (aw) chase = foeChase(this, dt, px, cx, aw);
            else enemyGait(this, this.dir * this.spd, dt);
          }
          const big = this.kind === 'guard';
          // IT NOTICES HER. Requiring it to already be facing the right way
          // meant it ignored anyone who walked up behind it — which is most of
          // the time, since she moves five times faster than it patrols. It
          // TURNS to face her first and lunges on the following pass, so the
          // turn itself becomes part of the warning.
          if (!player.dead && hunting !== 2 && chase !== 2
              // (a cat coils only where she can see it do it: js/sight.js foeInFrame)
              && (!cat || typeof foeInFrame !== 'function' || foeInFrame(this, CAT_HUNT.framePad))
              && Math.abs(px - cx) < (hunting ? (cat ? catReach(this) : wolfReach(this)) : big ? GUARD.notice : 160)
              && Math.abs(py - cy) < (big ? GUARD.noticeY : 70)
              && (this.atkCD -= attackDt) <= 0) {
            const want = Math.sign(px - cx) || this.dir;
            if (want !== this.dir) { this.dir = want; this.atkCD = 0.28 - this.iq * 0.14; }
            else {
              // THE TELL NEVER SHORTENS — and SCRAPDRAG makes it LONGER. The
              // reach is bought with warning, not stolen from it: hooking a
              // plate off the floor takes TELL_SWIPE where the bare lunge took
              // TELL_FAST, so the machine that hits further is also the one
              // that told you sooner. That trade is the only way a move is
              // allowed to be added to anything in this game.
              const drag = this.hasMove('scrapdrag');
              // ...and the Cache buys its rear lance with exactly the same
              // coin. A facet crawler coils for TELL_SWIPE where the bare one
              // coiled for TELL_FAST: the machine that owns the ground behind
              // it is also the one that told you sooner. (drag and facet can
              // never both be held — one row is crawler@A and the other
              // crawler@X — but the tell is written to take either.)
              const fac = this.hasMove('facet');
              // (the armoured walker's bash is a heavy body's: TELL_SWIPE too)
              this.coilT = (drag || fac) ? TELL_SWIPE : big ? GUARD.coil : TELL_FAST;
              this.dragT = drag ? TELL_SWIPE : 0; this.drag0 = 0;
              this.facetT = fac ? TELL_SWIPE : 0; this.facet0 = 0;
              this.atkCD = rnd(2.2 - this.iq * 1.1, 3.4 - this.iq * 1.6);
              this.vx = 0; sfx((drag || fac || big) ? 'tellmid' : 'tell');
              // BOTH CHANNELS for the Cache too: the seam crystal rings under
              // the tell blip, so the crawler that owns its own back is told
              // apart from the one that does not without having to see it.
              if (fac) sfx('lumen');
              // BOTH CHANNELS, the law the bosses are held to (tests/tells).
              // A cinder crawler's wind-up looks different AND sounds
              // different: the vent hiss lays under the ordinary tell blip, so
              // the one that burns the floor is told apart from the one that
              // does not without having to see its belly.
              if (this.hasMove('cinder')) sfx('vent');
            }
          }
        }
        const col = moveEnt(this, dt);
        // (one that is coming for her holds at a wall or an edge facing her
        // — foeChase — rather than being turned round by it)
        const coming = (this.aware || 0) > 0 && this.lungeT <= 0;
        if (coming) { /* its face stays on her */ }
        else if (col.l) this.dir = 1; else if (col.r) this.dir = -1;
        // (a wolf on a hunt keeps its own watch on the edge and holds there, nose
        // on her: the patrol's turn-round is for a machine with nowhere to be)
        else if (col.d && this.lungeT <= 0 && !this.hunt && ledgeTurn(this, this.dir)) this.dir *= -1;
        // a plate driven into a wall is a plate no longer: running it into the
        // scenery disarms the lunge, which makes the room part of the answer
        if (this.plate && (col.l || col.r)) this.shear();
        break;
      }
      // The blob asks: ARE YOU STILL STANDING THERE? It is slow and it does not
      // chase well — but it drips, and what it drips stays on the floor. It is
      // the only enemy in the game that punishes holding a position, which is
      // exactly the question the roster was missing, and it pairs with the
      // turret (which punishes approaching) to make a room out of two enemies.
      case 'blob': {
        // the breath still sets the pace; the gait decides how it gets there,
        // so a ledge or a wall is a stop and a roll the other way, not a slide.
        // Once it has SEEN her it rolls at her instead (js/sight.js), on the
        // same breath, holding at an edge or a wall it cannot get over.
        const breath = 0.6 + Math.sin(this.anim * 4) * 0.4;
        const bAw = typeof foeAware === 'function' ? foeAware(this, dt, px, py, cx, 0) : 0;
        if (bAw) foeChase(this, dt, px, cx, bAw, breath);
        else enemyGait(this, this.dir * this.spd * breath, dt);
        this.vy += 2000 * dt;
        this.dripT = (this.dripT || rnd(0.6, 1.4)) - dt;
        // THE DRIP HAS A TELL, AND THE TELL IS THE BODY.
        //
        // It was the only attack in the game that arrived with no warning at
        // all: the pool simply existed, under her feet, and the lesson it
        // taught was "do not stand near a blob", which is not a read. It is
        // also why the thing showed the same picture for a whole fight —
        // tests/kingdom.cjs asks every enemy for four silhouettes alive and
        // the blob managed two, because everything that moved on it was
        // interior colour and three 2 px legs.
        //
        // One change answers both, because in a body made of melt they are the
        // same change: the mass DISTENDS for the last third of a second, hangs
        // a pendant of itself under the belly, and lets go — then rebounds
        // flat, the way a drop leaving a surface pulls the surface after it.
        // Read the sag, step off the tile.
        // RUSTBLOOM (kingdom A) changes the SHAPE of the drip, not its rate.
        // A meadow blob that has been sitting in the scrap long enough is full
        // of rust-water, and every third cycle it does not drip — it BLOOMS:
        // sags for nearly twice as long, then throws the load sideways and
        // leaves the tile under itself CLEAN. The read it adds is the one the
        // blob never asked before: standing next to it was always the answer,
        // and now it is the mistake. The long sag is the price of that, and the
        // draw paints the two tiles it is about to take while the sag runs, so
        // she is told where, not merely that.
        const tell = this.bloom ? BLOB_BLOOM : BLOB_TELL;
        this.drip0 = Math.max(0, Math.min(1, (tell - this.dripT) / tell));
        this.blobReb = Math.max(0, (this.blobReb || 0) - dt);
        if (this.dripT <= 0 && this.on !== false) {
          this.dripT = rnd(1.1 - this.iq * 0.4, 1.8 - this.iq * 0.6);
          this.drip0 = 0; this.blobReb = BLOB_REB;
          G.pools = G.pools || [];
          if (this.bloom) {
            for (const s2 of [-1, 1])
              if (G.pools.length < 14)
                G.pools.push({ x: cx + s2 * BLOOM_THROW, y: this.y + this.h - 2, t: 4.2, t0: 4.2, r: 0 });
            burst(cx, this.y + this.h - 4, 10, '#b4702f', 210, 0.45, 520, 2.2, false);
            if (typeof sfx === 'function') sfx('lob');
          } else if (G.pools.length < 14) {
            G.pools.push({ x: cx, y: this.y + this.h - 2, t: 4.2, t0: 4.2, r: 0 });
          }
          // decided a whole cycle AHEAD, because a tell cannot lengthen for an
          // attack that has not been chosen yet
          this.bloomN = (this.bloomN | 0) + 1;
          this.bloom = this.hasMove('rustbloom') && this.bloomN % 3 === 0;
          // THE NEST BLOB'S DRIP TAKES ROOT (move `thornbed`, blob@E). One
          // stalk at a time, seeded where the pool landed, and only if the
          // last one has finished — so the floor is never a forest.
          if (this.hasMove('thornbed') && (this.thornRise || 0) <= 0 && (this.thornT || 0) <= 0) {
            this.thornX = cx; this.thornY = this.y + this.h - 2;
            this.thornRise = THORN_RISE; this.thornT = 0;
          }
        }
        // grows, lives, withers — every frame, so the stalk keeps its clock
        // whether or not the body is still dripping
        if (this.hasMove('thornbed')) thornStep(this, dt);
        const col = moveEnt(this, dt);
        if ((this.aware || 0) > 0) { /* coming for her: foeChase holds it at the wall or edge */ }
        else if (col.l) this.dir = 1; else if (col.r) this.dir = -1;
        else if (col.d && ledgeTurn(this, this.dir)) this.dir *= -1;
        break;
      }
      // The flier asks: CAN YOU MOVE OUT FROM UNDER SOMETHING? It takes station
      // above you, holds — visibly, for TELL_FAST — and drops. Then it climbs
      // back out of reach, so the fight has a rhythm instead of being a wasp.
      case 'flier': {
        // KINGDOM B — THE COURIER (FOE_MOVES['flier@B'], 'packet'). Its packets
        // run on their own clock ABOVE every branch below, because the dive
        // path has its own early `break` and a packet frozen in mid-air through
        // a dive is a hazard that stops obeying gravity exactly when she stops
        // watching it. Both lines are inert on a flier that never bought one.
        if (this.drops && this.drops.length) conduitDrops(this, dt);
        if (this.packetCD == null) this.packetCD = rnd(1.2, 2.6);
        else if (this.packetCD > 0) this.packetCD -= dt;
        // IT HUNTS ONCE IT HAS SEEN HER (js/sight.js), not whenever she is
        // inside a circle: no wall between them, and a beat in the air first
        // in which it turns to her and holds (the alert) before it comes in.
        const fAw = player.dead || typeof foeAware !== 'function' ? (player.dead ? 0 : 2) : foeAware(this, dt, px, py, cx, 1);
        const near = fAw === 2 && dist2(cx, cy, px, py) < 340 * 340 && !player.dead;
        if (fAw === 1 && !this.perched && !(this.diveT > 0) && !(this.holdT > 0) && !(this.riseT > 0) && !(this.packetT > 0)) {
          this.faceT = Math.sign(px - cx) || this.faceT || 1;
          const ka = smoothK(FLY_K.hold, dt);
          this.vx = lerp(this.vx, 0, ka); this.vy = lerp(this.vy, 0, ka);
          moveEnt(this, dt);
          break;
        }
        // she came close: whatever it was doing on its rounds, it is off the
        // perch and hunting now
        if (near && (this.perchT > 0 || this.perched)) {
          if (this.perched) this.vy = Math.min(this.vy, -90);
          this.perchT = 0; this.perched = false;
        }
        if ((this.packetT || 0) > 0) {                        // the delivery's tell
          this.packetT -= dt;
          const kp = smoothK(FLY_K.pkt, dt);
          this.vx = lerp(this.vx, 0, kp); this.vy = lerp(this.vy, 0, kp);
          if (this.packetT <= 0) {
            this.drops = this.drops || [];
            if (this.drops.length < CONDUIT_PACK_MAX)
              this.drops.push({ x: cx, y: this.y + this.h, vy: 0, live: 0, ph: 0 });
            this.packetCD = rnd(3.4, 4.8);
          }
          moveEnt(this, dt);
          break;
        }
        if (this.diveT > 0) {
          this.diveT -= dt;
          // it aims where she is GOING once it has learned to
          this.vx = lerp(this.vx, (leadX(px, this.iq * 0.36) - cx) * 1.2, smoothK(FLY_K.dive, dt));
          this.vy = 430;
          if (this.diveT <= 0 || moveEnt(this, dt).d) { this.diveT = 0; this.riseT = 0.9 - this.iq * 0.35; }
          else break;
        } else if (this.riseT > 0) {                        // withdrawing
          this.riseT -= dt;
          this.vx = lerp(this.vx, (px - cx) * 0.5, smoothK(FLY_K.riseX, dt));
          this.vy = lerp(this.vy, -180, smoothK(FLY_K.riseY, dt));
        } else if (this.holdT > 0) {                        // the tell
          this.holdT -= dt;
          const kh = smoothK(FLY_K.hold, dt);
          this.vx = lerp(this.vx, 0, kh); this.vy = lerp(this.vy, -20, kh);
          if (this.holdT <= 0) this.diveT = 0.75;
        } else if (near) {
          // STATION ABOVE YOU — steered, not sprung. It used to be an undamped
          // spring (vx += Δ·1.6·dt) under a speed cap, which never settles: it
          // swung through her head-height line and back for as long as she
          // stood there, and how far it swung depended on the step size. Now
          // it wants a velocity proportional to how far off station it is
          // (capped at its speed) and eases its real velocity toward that at a
          // per-second rate, so it arrives, holds, and does the same thing at
          // 30 Hz as at 144.
          flySteer(this, px, py - 120, this.spd, dt);
          // THE DELIVERY IS CHECKED FIRST, so the two attacks can never open in
          // the same frame — a courier that dived and dropped at once would be
          // two telegraphs overlapping, which reads as neither.
          if (this.hasMove('packet') && this.packetCD <= 0 && Math.abs(px - cx) < 70 && cy < py - 40) {
            this.packetT = TELL_SWIPE;     // longer than the dive's tell, never shortened by iq
            sfx('tell');
          } else if (Math.abs(px - cx) < 46 + this.iq * 26 && cy < py - 60 && (this.atkCD -= attackDt) <= 0) {
            this.holdT = TELL_FAST;                          // unchanged, always
            this.atkCD = rnd(2.4 - this.iq * 1.1, 3.6 - this.iq * 1.5); sfx('tell');
          }
        } else {
          // ITS ROUNDS. Not a sine wave about its spawn — a beat between two
          // posts, and a ledge to sit on at each end when there is one
          // (flierPatrol, above the class).
          flierPatrol(this, dt, cx, cy);
        }
        moveEnt(this, dt);
        break;
      }
      // THE BAT — the caves' own hazard (owner: "robot bats, coming from the
      // ceiling"). It hangs in the rock like one more stalactite until she is
      // beneath it, SHIVERS for the tell, drops in a swooping dive, and
      // climbs home when the swoop is spent. The opening is the climb: on
      // the way back up it is slow, lit, and cannot hurt her.
      case 'bat': {
        if (this.hang == null) this.hang = 1;
        // KINGDOM X — GLINT (bat@X, cost 1). The splinters are ticked at the
        // top of the case because every branch below ends in a `break`, and a
        // hazard that only runs while the machine is diving would blink out
        // the moment it started climbing home. Nothing here runs for a bat
        // that did not buy the move.
        glintStep(this, dt);
        // ...and only once it has SEEN her through the open cave (js/sight.js):
        // the rock it hangs in is not a window
        const bAw = typeof foeAware !== 'function' ? 2 : foeAware(this, dt, px, py, cx, 1);
        const near = Math.abs(px - cx) < 150 + this.iq * 70 && py > cy - 20 && !player.dead && bAw === 2;
        if (this.hang) {
          this.vx = 0; this.vy = 0;
          if (this.holdT > 0) {                     // the shiver — wings rustle
            this.holdT -= dt;
            if (this.holdT <= 0) { this.hang = 0; this.diveT = 0.85; this.vy = 80; }
          } else if (near && (this.atkCD -= attackDt) <= 0) {
            // ...and a Cache bat shivers LONGER for it. The dive is about to
            // leave something behind it, so the dive is announced sooner:
            // TELL_SWIPE against the bare TELL_FAST, the same trade every
            // other kingdom's moves make.
            const gl = this.hasMove('glint');
            this.holdT = gl ? TELL_SWIPE : TELL_FAST;
            sfx(gl ? 'tellmid' : 'tell');
            if (gl) sfx('lumen');
            this.atkCD = rnd(2.6 - this.iq, 4 - this.iq * 1.4);
          }
          break;                                    // anchored to the rock
        }
        if (this.diveT > 0) {
          this.diveT -= dt;
          // GLINT'S ACTIVE HALF: seam crystal cracks off the brow as it dives
          // and HANGS where it fell out — the game's only airborne hazard.
          // Each splinter is dead for GLINT_ARM before it can touch anything,
          // amber for all of it, so the lane behind the bat is written in the
          // air a beat before it costs. Capped at GLINT_MAX: a dotted line
          // through the room, never a wall of glass.
          if (this.hasMove('glint')) {
            this.glintT = (this.glintT || 0) - dt;
            if (this.glintT <= 0) {
              this.glintT = GLINT_GAP;
              this.motes = this.motes || [];
              if (this.motes.length < GLINT_MAX)
                this.motes.push({ x: cx, y: cy, arm: GLINT_ARM, life: GLINT_LIVE });
            }
          }
          // per second, not per frame (FLY_K): 0.10 and 0.12 at 60 Hz
          this.vx = lerp(this.vx, (leadX(px, this.iq * 0.3) - cx) * 1.7, smoothK(6.32, dt));
          this.vy = lerp(this.vy, 300 + Math.sin(this.anim * 9) * 90, smoothK(7.67, dt));
          if (moveEnt(this, dt).d || this.diveT <= 0) { this.diveT = 0; this.riseT = 1.2; }
          break;
        }
        if (this.riseT > 0) {                       // climbing home, harmless-slow
          this.riseT -= dt;
          this.vx = lerp(this.vx, Math.sin(this.anim * 5) * 60, smoothK(5.0, dt));
          this.vy = lerp(this.vy, -230, smoothK(6.32, dt));
          const m = moveEnt(this, dt);
          if (m.u) { this.hang = 1; this.riseT = 0; this.vx = 0; this.vy = 0; }
          else if (this.riseT <= 0) this.riseT = 0.6;   // keep climbing till rock
          break;
        }
        this.hang = 1;                              // never idles in mid-air
        break;
      }
      // THE SAGE — docs/combat/SAGE.md. A hero-scale DUELIST: it wears her
      // own verbs, its openings are temporal, and it can only be CLEANSED,
      // never killed — the reason the purifier exists. Sentences, in words:
      //   coil -> lunge -> lunge -> EXHALE     (the exhale is the opening)
      //   gather -> EMBER RING                 (grounded; jump it)
      // Three denied openings force a long exhale — the cold-dice floor.
      case 'sage': {
        if(typeof sageDuelActive==='function'&&sageDuelActive(this)){sageDuelStep(this,dt);break;}
        if (this.tame) {
          // purified: it kneels in peace and cannot touch her (return skips
          // the contact hit at the bottom, the wolves' own law)
          this.vx = 0; this.vy += 900 * dt; moveEnt(this, dt);
          this.faceVis = Math.sign(px - cx) || this.faceVis;
          if (chance(dt * 1.4)) addPart(cx + rnd(-8, 8), this.y + 6, rnd(-6, 6), -18, 0.7, '#57a8ff', 1.8, -20, true);
          return;
        }
        if (this.locked) {
          // SONG-LOCKED: kneeling, chanting, knitting itself back together.
          // Claws got it here; only the crystal gets it further (sageStruck).
          this.vx = 0; this.vy += 900 * dt; moveEnt(this, dt);
          const fl = this.hpMax0 * 0.45;
          if (this.hp < fl) this.hp = Math.min(fl, this.hp + this.hpMax0 * 0.06 * dt);
          if (chance(dt * 5)) addPart(cx + rnd(-9, 9), this.y + rnd(0, 12), rnd(-8, 8), -30, 0.6,
            chance(0.5) ? '#ff6a3a' : '#3a1a20', 2, -30, true);
          return;                                // the duel is over; the choice is hers
        }
        this.vy += 900 * dt;
        // the ember ring runs on its own clock once cast
        if (this.ringR != null) {
          this.ringR += 200 * dt;
          const rd = Math.abs(Math.hypot(px - cx, py - (this.y + this.h)) - this.ringR);
          if (rd < 16 && player.on && !player.dead) player.hurt(DF().edmg, cx, 'sage.ring');
          if (this.ringR > 250) this.ringR = null;
        }
        if (this.windedT > 0) {                   // THE EXHALE — the opening
          this.windedT -= dt; this.vx = 0; moveEnt(this, dt);
          if (this.windedT <= 0) {
            if (!this.struck) this.denied++; else this.denied = 0;
            this.struck = false;
          }
          break;
        }
        if (this.lungeT > 0) {
          this.lungeT -= dt; moveEnt(this, dt);
          if (this.lungeT <= 0) {
            if (this.lunges > 0) { this.lunges--; this.vx = Math.sign(px - cx) * this.spd * 2.2; this.lungeT = 0.22; }
            else this.windedT = 0.7;
          }
          break;
        }
        if (this.coilT > 0) {
          this.coilT -= dt; this.vx = 0; moveEnt(this, dt);
          if (this.coilT <= 0) { this.lunges = 1; this.vx = Math.sign(px - cx) * this.spd * 2.2; this.lungeT = 0.22; }
          break;
        }
        if (this.gatherT > 0) {
          this.gatherT -= dt; this.vx = 0; moveEnt(this, dt);
          if (this.gatherT <= 0) { this.ringR = 20; sfx('shockring'); cam.shake = Math.max(cam.shake, 5); }
          break;
        }
        // neutral: hold duel range, decide on the beat
        const dxp = px - cx;
        this.vx = Math.abs(dxp) > 160 ? Math.sign(dxp) * this.spd * 0.6
          : Math.abs(dxp) < 70 ? -Math.sign(dxp) * this.spd * 0.4 : 0;
        this.dir = Math.sign(dxp) || 1;
        moveEnt(this, dt);
        if ((this.stepT -= dt) <= 0 && !player.dead && Math.abs(dxp) < 420) {
          // A DUEL GETS DUEL MUSIC. The chambers inherited their zone's
          // ambient stream, so a sage fight played over walking music — the
          // owner: "not epic, not from the theme, sounds like old Atari."
          // The moment the sage takes its first beat at her, the guardian
          // fight track takes the room; the taming resolves it (sageTame).
          if (!this.duelMus) { this.duelMus = 1; if (typeof setMusic === 'function') setMusic('sage'); }
          this.stepT = 0.9;
          if (this.denied >= 3) { this.windedT = 1.2; this.denied = 0; }
          else if (Math.abs(dxp) < 190 && chance(0.65)) { this.coilT = TELL_SWIPE; sfx('tellmid'); }
          else if (chance(0.5)) { this.gatherT = TELL_HEAVY; sfx('tellmid'); }
        }
        break;
      }
      case 'turret': {
        // sweep → LOCK (the red light is the tell) → fire
        this.t -= dt;
        // IT LOOKS before it locks (js/sight.js): seen, the barrel comes off
        // its sweep and round onto her for a beat (enemyYaw reads `aware`),
        // and only then may it lock. It has no feet: aiming IS its coming.
        const seesHer = typeof foeAware !== 'function' || foeAware(this, dt, px, py, cx, 1) === 2;
        blotStep(this, dt);                // REDACT's struck-out floor
        // KINGDOM B — THE METERED TRAIN (FOE_MOVES['turret@B'], 'train'). Once
        // the first packet is away the rest of the train runs on its own gap,
        // not on the lock: the count was declared during a lock half again as
        // long as the plain gun's, and the pips have been on screen since.
        if ((this.trainT || 0) > 0) {
          this.trainT -= dt;
          if (this.trainT <= 0) {
            turretShot(this, cx, cy, px, py); this.kickT = TURRET_KICK_T;
            this.burst = (this.burst | 0) + 1;
            if (this.burst < CONDUIT_TRAIN_N) this.trainT = CONDUIT_TRAIN_GAP;
            else { this.burst = 0; this.t = 2.2 / DF().espd; }
          }
          break;
        }
        if ((this.lockT || 0) > 0) {
          this.lockT -= dt;
          if (this.lockT <= 0) {
            this.lockT = 0;
            // a practised gunner shoots where you will be (turretShot), the
            // lock is still the tell it always was and the beam still shows
            // you the line — what changes is that standing still stops being
            // safe just because you were moving when it locked.
            const aimX = turretShot(this, cx, cy, px, py);
            this.kickT = TURRET_KICK_T;    // the recoil pose: barrel back, body rocked
            // FAR AWAY IT FIRES A BURST, close up a single shot. The question
            // it asks is "can you cross this ground?", and a burst is what
            // makes crossing a decision instead of a stroll.
            this.burst = (this.burst | 0) + 1;
            // ...and a conduit gun ignores the range entirely: the count it
            // showed you is the count you get, near or far, which is what makes
            // the gap countable instead of guessable.
            if (this.hasMove('train')) { this.trainT = CONDUIT_TRAIN_GAP; break; }
            const far = dist2(cx, cy, px, py) > 240 * 240;
            if (far && this.burst < 2 + Math.round(this.iq * 2)) { this.t = 0.16; this.lockT = 0.0001; }
            else {
              // REDACT (Archives only). The Foundry's turret shoots at you;
              // this one STRIKES THE RECORD OUT. One bar per volley, laid on
              // the floor beneath the LED aim — the ground she is going to,
              // not the ground she is on — so the bolt she reads correctly
              // and steps out of is the bolt that takes the step away. It
              // lands pale and crystallises for its own BLOT_SETTLE before it
              // bites, and it is grounded-only: jumping it is the answer, and
              // on a floor she cannot stop on, deciding to jump early is the
              // whole read. Never on the shots INSIDE a burst — a volley
              // leaves one bar, so a long fight cannot pave the room.
              if (this.hasMove('redact') && !player.dead) {
                // a bar lies on a floor: hers when she is on one, the
                // turret's own otherwise — the bolt carries on down
                blotLay(this, aimX, player.on ? player.y + player.h : this.y + this.h,
                  30, 'turret.redact');
                sfx('patch');
              }
              this.burst = 0; this.t = 2.0 / DF().espd;
            }
          }
        } else if (this.t <= 0 && !player.dead && seesHer && dist2(cx, cy, px, py) < 440 * 440
            // ...and only from INSIDE THE PICTURE: a gun 300 px under the frame took her
            // cores in the Foundry shaft with nothing on screen to read (js/sight.js foeInFrame)
            && (typeof foeInFrame !== 'function' || foeInFrame(this, 8, true))) {
          // the train PAYS for declaring its count with a longer warning
          this.lockT = this.lock0 = this.hasMove('train') ? CONDUIT_TRAIN_LOCK : 0.55;
          sfx('ui');
        }
        break;
      }
      case 'hopper': {
        this.vy += 2000 * dt;
        // SLAGSPLASH (kingdom C, cost 2) — the gobs, first, because they keep
        // flying while the machine that threw them is mid-leap or crouched for
        // the next one. Same shape as the breaker's waves: a small list on the
        // body, ticked at the top of its own case, drawn in world space — and
        // like the waves they go with the body, so killing the hopper in the
        // air takes its melt out of the sky with it.
        //
        // THE ARC IS THE WARNING. A thrown hazard cannot warn you with a timer
        // — by the time a timer would fire, the melt is already where it is
        // going — so it warns you with PLACE: two gobs leave the feet on a
        // readable parabola, and a marked patch of floor lights under each one
        // the whole way down. Nothing about them damages her in the air. The
        // question is only "are you standing where that is about to land", and
        // she is given the whole flight to answer it.
        if (this.gobs && this.gobs.length) {
          for (let i = this.gobs.length - 1; i >= 0; i--) {
            const g = this.gobs[i];
            g.vy += 1400 * dt;
            g.x += g.vx * dt; g.y += g.vy * dt; g.life -= dt;
            // where it is GOING, recomputed each step so the mark is honest
            // about a gob that clips a ledge instead of the floor it left
            let ty = g.y, vy2 = g.vy;
            for (let k = 0; k < 40 && !solidAt(Math.floor(g.x / TILE), Math.floor(ty / TILE)); k++) {
              vy2 += 1400 * 0.03; ty += vy2 * 0.03;
            }
            g.mark = ty;
            const landed = g.vy > 0 && solidAt(Math.floor(g.x / TILE), Math.floor((g.y + 4) / TILE));
            if (landed || g.life <= 0) {
              if (landed) { slagPool(g.x, g.y + 4, 20, 2.6); sfx('lob'); }
              this.gobs.splice(i, 1); continue;
            }
            if (chance(dt * 30)) addPart(g.x + rnd(-3, 3), g.y, rnd(-16, 16), rnd(-20, 20), 0.3, '#ff9430', 2, 200, true);
          }
        }
        // SCRAPKICK, THE ACTIVE HALF (kingdom A): the heap it raked together
        // during the crouch goes out along the floor when it lands. It is a
        // GROUNDED hazard with a finite reach — jumped, or out-walked — which
        // is deliberately the same answer the Conduits' breaker wave wants, so
        // the meadow is where that answer is learned rather than where it is
        // sprung. It never climbs and it never follows: it is a ring on the
        // floor she was already told about.
        if ((this.washT || 0) > 0) {
          this.washT -= dt;
          this.washR = Math.min(KICK_REACH, (this.washR || 0) + 300 * dt);
          if (!player.dead && player.iT <= 0 && player.on
              && Math.abs(px - cx) < this.washR
              && Math.abs((player.y + player.h) - (this.y + this.h)) < 22)
            player.hurt(DF().edmg, cx, 'hopper.scrapkick');
          if (chance(dt * 34)) {
            const sd = chance(0.5) ? 1 : -1;
            addPart(cx + sd * this.washR, this.y + this.h - 2, sd * rnd(30, 120), rnd(-90, -20),
              0.34, '#b4702f', 2, 640);
          }
          if (this.washT <= 0) this.washR = 0;
        }
        // KINGDOM X — REFRACT, THE BEND (hopper@X, cost 3). The leap left the
        // floor on the honest line and turns ONCE, at the top of the arc,
        // onto the spot the floor has been painted with since the crouch
        // began. The turn is a turn and not a teleport: the speed it may bend
        // onto is capped, so the machine visibly swings across rather than
        // appearing somewhere. And it is bent at the APEX because that is the
        // slowest, highest, most readable moment of the whole jump.
        if ((this.bendAt || 0) > 0) {
          this.bendAt -= dt;
          if (this.bendAt <= 0) {
            this.bendAt = 0;
            // how long it has left in the air, solved rather than assumed, so
            // the bend arrives at the painted mark and not near it
            const d = (this.markY == null ? this.y + this.h : this.markY) - (this.y + this.h);
            const tf = d > 0
              ? (-this.vy + Math.sqrt(Math.max(0, this.vy * this.vy + 4000 * d))) / 2000
              : 0.22;
            const want = (this.markX - cx) / Math.max(0.1, tf);
            this.vx = clamp(want, this.vx - REFRACT_TURN, this.vx + REFRACT_TURN);
            this.dir = Math.sign(this.vx) || this.dir;
            faceCommit(this, Math.sign(this.vx));   // the bend swings the body round with it
            burst(cx, cy, 11, '#8fe8ff', 200, 0.4, 0, 2.2, true);
            sfx('lumen');
          }
        }
        const col = moveEnt(this, dt);
        if (col.d) {
          // it LANDS HARD. The shock is a moment of danger on the ground next
          // to it, which is what stops the answer from being "stand where it
          // was and swing" every single time.
          if (this.wasAir && Math.abs(px - cx) < 62 && Math.abs(py - cy) < 40 && !player.dead
              && player.iT <= 0 && player.on) player.hurt(DF().edmg, cx, 'hopper.landing');
          if (this.wasAir) {
            // THE RECOVERY POSE'S CLOCK: it absorbs the landing, legs folded
            // and chest down, for the first part of the decision gap that
            // follows — the opening the doc names (ENEMY_HOPPER B5), now with
            // a picture of its own instead of the standing plate
            this.landT = HOP_LAND_T;
            cam.shake = Math.max(cam.shake, 2);
            for (let i = 0; i < 7; i++)
              addPart(cx + rnd(-16, 16), this.y + this.h, rnd(-90, 90), rnd(-120, -20), 0.35, '#b9c6d4', 2.2, 700);
            // ...and a Foundry hopper lands in the crust, so the landing
            // THROWS. Two gobs, one each way, symmetric on purpose: the move
            // does not aim, it displaces — which is what keeps the answer
            // positional ("be off both arcs") instead of a coin flip on which
            // side it picked. The landing shock itself is unchanged.
            if (this.hasMove('slagsplash')) {
              this.gobs = this.gobs || [];
              for (const sgn of [-1, 1])
                this.gobs.push({ x: cx + sgn * 8, y: this.y + this.h - 6, vx: sgn * 165, vy: -250, life: 2.2, mark: this.y + this.h });
              sfx('vent');
            }
            // ...and REFRACT lands ON the paint, which is the whole claim
            // the move makes. The mark goes out with the landing, so the
            // floor never carries a warning for a jump that is over.
            if (this.markX != null) {
              burst(cx, this.y + this.h - 2, 12, '#8fe8ff', 240, 0.45, 520, 2.4, false);
              sfx('shard');
              this.markX = null; this.markY = null; this.bendAt = 0;
            }
            // ...and the raked heap goes with it
            if (this.loaded) {
              this.loaded = 0; this.washT = 0.42; this.washR = 6;
              cam.shake = Math.max(cam.shake, 4);
              burst(cx, this.y + this.h - 2, 12, '#b4702f', 260, 0.45, 600, 2.4, false);
              if (typeof sfx === 'function') sfx('rock');
            }
          }
          this.wasAir = false;
          this.vx = 0;
          if (this.crouchT > 0) {
            this.crouchT -= dt;
            // the Foundry's move adds an ember shower for every frame of the
            // crouch; the meadow's adds a heap rising under the springs, whose
            // SIZE is the reach it is about to have. Two kingdoms, two
            // pictures, and neither of them shortens the crouch.
            if (this.hasMove('slagsplash')) emberTell(cx, this.y + this.h - 2, 40, dt);
            // the Cache's adds neither: the picture is on the FLOOR, a patch
            // of caustic light where it means to come down, and bend0 is how
            // far the crouch has got. She is told the destination before the
            // machine has left the ground.
            if (this.bendT > 0) this.bend0 = clamp(1 - this.crouchT / this.bendT, 0, 1);
            if (this.rakeT > 0) {
              this.rake0 = clamp(1 - this.crouchT / this.rakeT, 0, 1);
              if (chance(dt * 22))
                addPart(cx + rnd(-26, 26), this.y + this.h - 1, rnd(-18, 18), rnd(-40, -8),
                  0.3, '#b4702f', 1.6, 540);
            }
            if (this.crouchT > 0) break;
            if (this.rakeT > 0) { this.loaded = 1; this.rake0 = 1; this.rakeT = 0; }
          }
          this.t -= dt;
          // it leaps at what it has SEEN (js/sight.js): the pack's and the
          // cats' leapers keep their own notice and only lose the wall; any
          // other leaper looks, turns, stands its beat, then comes
          const beast = (typeof isWolf === 'function' && isWolf(this)) || (typeof isCheetah === 'function' && isCheetah(this));
          const hSees = typeof foeAware !== 'function' ? true
            : beast ? foeLOS(this, dt, px, py, cx) : foeAware(this, dt, px, py, cx, 0) === 2;
          // it faces its prey while gathering — so the leap goes nose-first
          // (one that has not seen her yet is not facing anything in particular)
          if (beast || (this.aware || 0) > 0) this.dir = Math.sign(px - cx) || this.dir || 1;
          // ...and a CAT does not stand like furniture until then: it paces its
          // ground with its eyes on her, and comes in if she hangs back
          // (js/cheetahhunt.js). The walk is over a beat before it gathers, so
          // the crouch and the leap start from the stand they always did.
          //
          // It stays ON GUARD: face to her, feet going either way — forward
          // through the gait, backward as a back-step whose stride runs in
          // reverse (no slide: tests/enemygait, tests/cheetah-hunt).
          if (typeof catPace === 'function' && typeof isCheetah === 'function' && isCheetah(this)) catPace(this, dt, px, cx);
          if (this.t <= 0 && !player.dead && hSees && Math.abs(px - cx) < 380) {
            // THE CROUCH. It used to launch on the frame a random timer hit
            // zero — it faced you first, but facing is not a warning. Now it
            // gathers for TELL_FAST with a cue, and the leap is a thing you
            // saw coming.
            //
            // SCRAPKICK LENGTHENS IT, never the reverse: raking a heap of
            // meadow scrap under itself takes TELL_SWIPE where the bare gather
            // took TELL_FAST. Same trade the crawler's plate makes — reach
            // bought with warning.
            // (a pack's leaper never gathers on the beat another wolf's tell
            // started: js/wolfmind.js — it waits, the tell is the full one)
            if (this.crouchT <= 0 && !this.gathered && typeof wolfTellOK === 'function' && !wolfTellOK(this)) { this.t = 0.12; break; }
            if (this.crouchT <= 0 && !this.gathered) {
              const rake = this.hasMove('scrapkick');
              // REFRACT'S WIND-UP, and it is the longest warning any of the
              // three Cache moves wears: the spot is CHOSEN AND PAINTED here,
              // at the top of a TELL_SWIPE crouch, and it stays lit through
              // the crouch AND the whole flight — over a second of notice for
              // a machine that used to tell you nothing at all about where it
              // would come down. If neither side of the honest arc has floor
              // under it the mark is not taken and the leap is the plain leap.
              const bendm = this.hasMove('refract');
              this.crouchT = (rake || bendm) ? TELL_SWIPE : TELL_FAST;
              this.paceVx = 0;                    // the gather starts from a stand (js/cheetahhunt.js)
              this.rakeT = rake ? TELL_SWIPE : 0; this.rake0 = 0;
              this.bendT = 0; this.bend0 = 0; this.markX = null; this.markY = null;
              if (bendm) {
                // where the HONEST arc would put it down — same nose, same
                // speed, same hang time the leap below will use. The mark is
                // REFRACT_OFF to one side of THAT, not of her feet: the move
                // does not aim, it displaces, which is what keeps the answer
                // positional rather than a coin flip on which side it picked.
                this.bendDir = Math.sign(leadX(px, this.iq * 0.5) - cx) || this.dir || 1;
                this.arcX = cx + this.bendDir * this.spd * (1 + this.iq * 0.18) * REFRACT_FLIGHT;
                const mk = refractMark(this, this.arcX);
                if (mk) { this.markX = mk.x; this.markY = mk.y; this.bendT = TELL_SWIPE; }
              }
              this.gathered = true; sfx(rake ? 'tellmid' : 'tell');
              // both channels again: a splash hopper crouches with its feet
              // pooling white and shedding melt, and hisses under the tell
              if (this.hasMove('slagsplash')) sfx('vent');
              if (this.markX != null) sfx('lumen');
              this.dir = Math.sign(px - cx) || 1;
              this.t = 0.01;
              break;
            }
            this.gathered = false;
            this.t = rnd(1.1 - this.iq * 0.4, 1.9 - this.iq * 0.6);
            // a refract hopper leaves on the nose the paint was drawn for. It
            // is half a second since the spot was chosen and she may have
            // crossed it in the meantime; re-aiming here would send the body
            // one way and leave the promise lying on the floor the other.
            this.dir = this.markX != null
              ? (this.bendDir || this.dir || 1)
              : (Math.sign(leadX(px, this.iq * 0.5) - cx) || 1);
            this.vy = -560; this.vx = this.dir * this.spd * (1 + this.iq * 0.18); this.wasAir = true;
            faceCommit(this, this.dir);           // it leaves nose-first, never tail-first
            // the arc leaves HONEST — same take-off, same nose, same speed —
            // and the clock that will bend it starts now
            this.bendAt = this.markX != null ? REFRACT_APEX : 0;
            this.bendT = 0;
            // ITS OWN VOICE, NOT HERS (owner, 2026-11-16: "when it jumps, it's
            // producing my jumping sound... It should have its own animalistic
            // sound"). 'jump' is the sound of HER legs. A beast leaves the
            // ground with its throat: the pack's lunge for a wolf, the cat's
            // own for a cat; a machine that is neither keeps a plain servo kick.
            sfx(typeof isCheetah === 'function' && isCheetah(this) ? (typeof kbVoice === 'function' ? kbVoice(this, 'cat_leap', 'wolf_lunge') : 'cat_leap')
              : typeof isWolf === 'function' && isWolf(this) ? 'wolf_lunge' : 'hop');
          } else if (this.markX != null && !this.wasAir) {
            // A MARK IS A PROMISE ABOUT A JUMP. If the crouch finished and the
            // leap never came — she walked out of the 380 band while it
            // gathered — the promise is dropped rather than left burning on a
            // floor nothing is coming to. A telegraph for an attack that is
            // not happening teaches the player to stop believing the floor,
            // which costs more than the move is worth.
            this.markX = null; this.markY = null; this.bendAt = 0;
          }
        }
        break;
      }
      // THE BREAKER (kingdom 2's own machine) asks: CAN YOU BE AIRBORNE ON A
      // BEAT? A squat breaker drum bolted to the conduit rail. When she is in
      // its band it charges for TELL_SWIPE — fins flare, the amber ring reads —
      // then VENTS: a charge wave crawls the floor BOTH ways at wave speed,
      // and the floor under her feet is briefly not hers. The wave is jumped
      // (grounded-only damage), out-ranged (finite reach, dies at walls and
      // gaps — unless it is a kingdom-B REPEATER, which latches at the wall and
      // comes back, see FOE_MOVES['surge@B'] — never climbs a ledge), or never
      // met at all (bait the vent and walk in behind it: 0.9 s of open vents
      // is a two-hit window that tempts three — the greed axis, per the combat
      // registry, and the repeater is what makes "behind it" a read of its own
      // rather than a free square). It is what
      // the Conduits teach before TALONHOST asks "where are you standing?"
      // for keeps. Zoner; threat 2; tell never shortens with iq — cunning
      // buys a faster wave and a shorter rest, not a shorter warning.
      case 'surge': {
        this.vy += 2000 * dt; this.vx = 0;
        moveEnt(this, dt);
        this.dir = 0;                 // omnidirectional: no misleading tell wedge
        // the waves run on their own clock once vented
        if (this.waves && this.waves.length) {
          for (let i = this.waves.length - 1; i >= 0; i--) {
            const w = this.waves[i];
            // KINGDOM B — THE REPEATER'S LATCH (FOE_MOVES['surge@B'], 'relay').
            // A relayed wave stops dead at the wall it reached and flares there,
            // stationary and HARMLESS, for the whole of CONDUIT_RELAY_HOLD
            // before it runs back. The return trip gets its own telegraph
            // rather than arriving out of a corner she had already cleared.
            if (w.hold > 0) {
              w.hold -= dt; w.ph += dt * 46;
              if (w.hold <= 0) { w.dir = -w.dir; w.life = w.life0 || w.life; w.x += w.dir * 6; }
              continue;
            }
            w.x += w.dir * w.spd * dt; w.life -= dt; w.ph += dt * 30;
            const wtx = Math.floor(w.x / TILE);
            const rail = railSurfaceY(w.x, w.y);           // the rail it rides
            const bty = Math.floor(((rail == null ? w.y : rail) - 10) / TILE);  // the air it needs
            const blocked = rail == null || solidAt(wtx, bty);
            // ...and only GEOMETRY sends it back. A wave that simply ran out of
            // life dies where it always died, so the move lengthens the reach of
            // a closed room and changes nothing at all in an open one.
            if (blocked && w.relay > 0) {
              w.relay--; w.x -= w.dir * w.spd * dt; w.hold = CONDUIT_RELAY_HOLD;
              sfx('tell'); continue;
            }
            if (w.life <= 0 || blocked) { this.waves.splice(i, 1); continue; }
            w.y = rail;                                    // ...and it rides it
            // grounded-only: feet near the rail line is the hit, air is the answer
            if (!player.dead && player.iT <= 0
                && Math.abs(player.x + player.w / 2 - w.x) < 18
                && player.y + player.h > w.y - 26 && player.y + player.h < w.y + 8)
              player.hurt(DF().edmg, w.x, 'surge.wave');
            if (chance(dt * 22)) addPart(w.x + rnd(-5, 5), w.y - rnd(2, 14), rnd(-30, 30), rnd(-90, -30), 0.28, '#ff5f6d', 2, 300, true);
          }
        }
        if (this.windedT > 0) {            // VENTED — the punish window (0.9 s)
          this.windedT -= dt;
          break;
        }
        if (this.crouchT > 0) {            // the charge — fins up, amber on
          this.crouchT -= dt;
          if (this.crouchT <= 0) {
            const fy = this.y + this.h;
            const life = Math.min(1.05, 300 / Math.max(1, this.spd));
            this.waves = this.waves || [];
            for (const s of [-1, 1])
              // life0 and relay are the repeater's: one return, at full reach
              this.waves.push({ x: cx + s * (this.w / 2 + 6), y: fy, dir: s, spd: this.spd,
                life, life0: life, ph: 0, hold: 0, relay: this.hasMove('relay') ? 1 : 0 });
            this.windedT = 0.9;            // opening_ms = 900 − 33: two hits, tempts three
            sfx('spikeup');
          }
          break;
        }
        // idle: latched, humming, watching its band
        // ...once it has SEEN her: not through a wall (js/sight.js). Plumbed in,
        // it has no feet to come with and no face to turn: its charge is its beat
        if (!player.dead && (typeof foeAware !== 'function' || foeAware(this, dt, px, py, cx, 1) > 0) && Math.abs(px - cx) < 230 && Math.abs(py - cy) < 90
            && (this.atkCD -= attackDt) <= 0) {
          this.crouchT = TELL_SWIPE;       // zone-B floor: the tell never shortens
          this.atkCD = rnd(2.4 - this.iq * 0.8, 3.6 - this.iq * 1.2);
          sfx('tell');
        }
        break;
      }
      // THE KILN VENT (kingdom 3's own machine) asks FURNACE CHOIR's question
      // a kingdom early: HEAT RUNS ON A BEAT — AND HOW MUCH OF THE QUIET WILL
      // YOU SPEND STANDING IN ITS LANE? A squat casting pot plumbed into the
      // Foundry floor. When she is in its patch it charges for TELL_SWIPE —
      // damper petals hinge open, the amber ring reads — then it BLOWS: a
      // column of furnace heat stands straight up off the mouth, and the air
      // over the vent is briefly not hers, grounded or airborne alike (the
      // surge owns the floor; the kiln owns the LANE — two different answers).
      // The column is side-stepped (finite half-width), out-waited (finite
      // burn), or never met at all (cross on the beat's quiet). Then the pot
      // is SPENT: grates fall open for 0.95 s — a window that fits two hits
      // and tempts three, which is exactly the greed axis its guardian's
      // whole fight is built on (registry §4: FURNACE CHOIR, greed test).
      // Zoner; threat 2; the tell never shortens with iq — cunning buys a
      // taller plume and a shorter rest, not a shorter warning.
      case 'kiln': {
        this.vy += 2000 * dt; this.vx = 0;
        moveEnt(this, dt);
        this.dir = 0;                 // omnidirectional: no misleading tell wedge
        if ((this.plumeT || 0) > 0) {      // BLOWING — the lane is closed
          this.plumeT -= dt;
          this.plumeH = Math.min(this.plumeMax || 150, (this.plumeH || 0) + this.spd * dt);
          const my = this.y + 2;           // the mouth: the column stands on it
          if (!player.dead && player.iT <= 0
              && Math.abs(player.x + player.w / 2 - cx) < 19
              && player.y + player.h > my - this.plumeH && player.y < my + 6)
            player.hurt(DF().edmg, cx, 'kiln.plume');
          if (chance(dt * 26)) addPart(cx + rnd(-8, 8), my - rnd(0, this.plumeH),
            rnd(-24, 24), rnd(-160, -60), 0.3, chance(0.4) ? '#ffd08a' : '#ff5f6d', 2.2, -80, true);
          // POUR (kingdom C, cost 3) — the deep pot. A kiln that has been fed
          // this long does not simply stop: when the column dies the crucible
          // TIPS, and a runnel of melt runs out over one lip and sets on the
          // floor beside it. The spent window is untouched — still 0.95 s,
          // still two hits and the temptation of three — but it now has a
          // SIDE, and the side is the one she was standing on when the charge
          // began. The pot cannot make her stop punishing it; it can make her
          // cross first, which is the Foundry's whole lesson about spending
          // the quiet, charged for real money.
          if (this.plumeT <= 0 && this.hasMove('pour')) {
            const side = this.pourSide || 1;
            slagPool(cx + side * 30, this.y + this.h - 2, 22, 3.0);
            sfx('vent');
          }
          if (this.plumeT <= 0) { this.plumeH = 0; this.windedT = 0.95; }
          break;
        }
        if (this.windedT > 0) {            // SPENT — the punish window (0.95 s)
          this.windedT -= dt;
          break;
        }
        if (this.crouchT > 0) {            // the charge — petals up, amber on
          this.crouchT -= dt;
          // THE SIDE IS TOLD FROM THE FIRST FRAME OF THE CHARGE and never
          // revised, so the read is a shape on the floor for the whole of
          // TELL_SWIPE plus the whole 0.8 s of the blow — 1.3 s of warning for
          // a hazard that arrives after all of it. Choosing it once is also
          // what makes it fair: a pot that re-aimed while she crossed would be
          // a homing hazard with a wind-up, which is not a read at all.
          if (this.hasMove('pour')) emberTell(cx + (this.pourSide || 1) * 9, this.y + 4, 30, dt);
          if (this.crouchT <= 0) {
            this.plumeT = 0.8; this.plumeH = 0;
            // cunning buys REACH: a taller column each iq step, never less warning
            this.plumeMax = 140 + this.iq * 70;
            sfx('plume');
          }
          break;
        }
        // idle: plumbed in, breathing embers, watching its patch — the band
        // reaches UP, because the lane it closes does
        // ...once it has SEEN her: not through a wall (js/sight.js). Plumbed in,
        // it has no feet to come with and no face to turn: its charge is its beat
        if (!player.dead && (typeof foeAware !== 'function' || foeAware(this, dt, px, py, cx, 1) > 0) && Math.abs(px - cx) < 210 && py > cy - 190 && py < cy + 70
            && (this.atkCD -= attackDt) <= 0) {
          this.crouchT = TELL_SWIPE;       // the kingdom floor: the tell never shortens
          this.atkCD = rnd(2.2 - this.iq * 0.7, 3.4 - this.iq * 1.1);
          sfx('tell');
          // it tips toward the side she is on — the cunning is that it denies
          // the ground she already chose, not that it arrives unannounced
          if (this.hasMove('pour')) { this.pourSide = Math.sign(px - cx) || 1; sfx('vent'); }
        }
        break;
      }
      // THE RIME COIL (kingdom 4's own machine) asks GLACIERE's question a
      // kingdom early: THE COLD CLOSES AS A CIRCLE, AND JUMPING IS NOT AN
      // ANSWER TO A RADIUS — DISTANCE IS. A waisted condenser bobbin bolted
      // into the Archives floor. When she is in its patch it charges for
      // TELL_HEAVY — the frost crown extends, the amber ring reads — and the
      // whole tell is SPENT GROWING THE BOUNDARY: a frost ring swells from
      // the coil to a told edge and holds there, so the read is a shape on
      // the ground, not a timer in her head. Then it SNAPS: everything
      // inside the circle at that instant is hit, grounded or airborne alike
      // (the surge owns the floor, the kiln owns the lane, the rime owns the
      // RADIUS — three machines, three different answers). On ice, where the
      // Archives already forbid stopping, leaving a circle is a commitment
      // made EARLY — which is exactly the read GLACIERE's ABSOLUTE ZERO
      // hush demands for keeps ("be outside it when the silence lands").
      // Then it is DARK: the core dies for 1.0 s — a window that fits two
      // hits and tempts three. Zoner; threat 2; the tell never shortens with
      // iq — cunning buys a wider circle and a shorter rest, never a shorter
      // warning; TELL_HEAVY, not TELL_SWIPE, because the answer costs
      // ground and the warning has to pay for the ground it costs.
      case 'rime': {
        this.vy += 2000 * dt; this.vx = 0;
        moveEnt(this, dt);
        this.dir = 0;                 // omnidirectional: no misleading tell wedge
        if ((this.snapT || 0) > 0) this.snapT -= dt;   // the flash decays on its own
        // RECALL and ERASURE are stepped HERE, above every state branch, and
        // that placement is the design. A filed record is not the coil's
        // attack — it is a record — so it keeps its own clock while the coil
        // charges, while the coil is DARK, and while she is hitting the coil
        // in the window the dark core opens. Punishing the machine and
        // answering what the machine already filed are two decisions now, and
        // on a floor she cannot stop on they are made with her feet.
        blotStep(this, dt);                            // ERASURE's struck-out floor
        rimeCardStep(this, dt);                        // RECALL's filed card
        if (this.windedT > 0) {            // DARK — the punish window (1.0 s)
          this.windedT -= dt;
          break;
        }
        if (this.crouchT > 0) {            // the charge — crown up, boundary growing
          this.crouchT -= dt;
          this.ringR = Math.min(this.ringMax || 120, (this.ringR || 0) + this.spd * dt);
          if (this.crouchT <= 0) {
            // THE SNAP: one instant, one circle — inside is hit, outside is not
            const r = this.ringR || 0;
            const ddx = player.x + player.w / 2 - cx, ddy = player.y + player.h / 2 - cy;
            if (!player.dead && player.iT <= 0 && ddx * ddx + ddy * ddy < r * r)
              player.hurt(DF().edmg, cx, 'rime.snap');
            // the circle's death is drawn where its edge WAS, so the miss
            // teaches as well as the hit
            this.snapR = r; this.snapT = 0.22;
            for (let i = 0; i < 14; i++) {
              const a = i / 14 * 6.283 + rnd(-0.1, 0.1);
              addPart(cx + Math.cos(a) * r, cy + Math.sin(a) * r,
                Math.cos(a) * rnd(20, 60), -rnd(20, 90), 0.35, i % 3 ? '#a8e4f4' : '#e6fbff', 2, 160, true);
            }
            this.ringR = 0;
            this.windedT = 1.0;            // opening_ms = 1000 − 33: two hits, tempts three
            sfx('castice');
            // RECALL. The card has been standing on the floor for the whole
            // charge; the snap is what ARMS it. From here it grows its own
            // circle over a second full CARD_TELL, so the ground she just
            // left is told twice before it is ever real.
            if (this.card) { this.card.t = CARD_TELL; this.card.armed = 1; sfx('shard'); }
          }
          break;
        }
        // idle: bolted in, breathing cold, watching its patch — the band is
        // a little wider than the widest circle, so the first read is free
        // ...once it has SEEN her: not through a wall (js/sight.js). Plumbed in,
        // it has no feet to come with and no face to turn: its charge is its beat
        if (!player.dead && (typeof foeAware !== 'function' || foeAware(this, dt, px, py, cx, 1) > 0) && Math.abs(px - cx) < 240 && Math.abs(py - cy) < 150
            && (this.atkCD -= attackDt) <= 0) {
          this.crouchT = TELL_HEAVY;       // the kingdom floor: the tell never shortens
          this.ringR = 0;
          // cunning buys REACH: a wider circle each iq step, never less warning
          this.ringMax = 104 + this.iq * 48;
          this.atkCD = rnd(2.6 - this.iq * 0.8, 3.8 - this.iq * 1.2);
          sfx('tell');
          // RECALL FILES THE GROUND SHE IS STANDING ON, at the instant the
          // coil begins to charge — not at the snap. The card is planted and
          // visible from this frame, so it is never information she is
          // denied: the circle says LEAVE and the card says WHERE YOU LEAVE
          // FROM IS ON RECORD. One card at a time; a coil interrupted before
          // its snap simply keeps the one it filed.
          if (this.hasMove('recall') && !this.card && !player.dead) {
            this.card = { x: px, y: py, fy: player.y + player.h, on: !!player.on,
                          r: 0, max: this.ringMax * CARD_R, t: 0, armed: 0 };
            sfx('ui');
          }
        }
        break;
      }
      // THE NEST SNARE (kingdom 5's own machine) asks MOTHER-V's question a
      // kingdom early — the only question in the game the Null Core asks
      // with her own hands: THE NEST DOES NOT STRIKE YOU, IT DRAWS YOU IN,
      // AND STANDING YOUR GROUND IS A DECISION YOU MAKE WITH YOUR FEET. A
      // thorned polyp rooted where it grew. When she is in its patch it
      // charges for TELL_HEAVY — the maw leans open, a tendril arcs OUT
      // toward her and hovers, the amber ring reads — and the whole tell is
      // spent showing the line it wants to close. Then it LATCHES: if she is
      // inside the told reach at that instant the reel begins — 0.9 s of
      // steady horizontal drag toward the thorned core, grounded or airborne
      // alike (the surge owns the floor, the kiln owns the lane, the rime
      // owns the radius, the snare owns the LINE OF PULL — four machines,
      // four different answers). And unlike its three siblings the failure
      // is RECOVERABLE, which is the actual lesson: run against the reel
      // and the moment the line is overstretched it snaps — exactly the
      // read MOTHER-V's tendril grab demands for keeps ("break line-of-pull
      // by moving"). A latch that finds nobody inside the reach whiffs, and
      // the whiff pays the same as the snap. Then the tendril hangs LIMP
      // for 1.0 s — a window that fits two hits and tempts three.
      // Disruptor; threat 2; the tell never shortens with iq — cunning buys
      // a longer reach and a harder grip, never a shorter warning;
      // TELL_HEAVY, not TELL_SWIPE, because the answer costs ground and the
      // warning has to pay for the ground it costs.
      case 'snare': {
        this.vy += 2000 * dt; this.vx = 0;
        moveEnt(this, dt);
        this.dir = 0;                 // omnidirectional: no misleading tell wedge
        if (this.windedT > 0) {            // LIMP — the punish window (1.0 s)
          this.windedT -= dt;
          // THE NEST DOES NOT KILL THE MACHINE, IT RECRUITS IT (move `infest`,
          // snare@E). The limp beat she earned is the beat the polyp spends
          // CALLING: a spore sac swells on the slack maw for the whole window
          // and, if it is allowed to finish, seeds another machine in the room
          // — and a carrier bursts into a spore bed where it dies. One hit on
          // the snare pops the sac, so the window pays exactly what it always
          // paid; it has only stopped being a window she can spend walking
          // away. The most demanding move in the game and the reason a cost-3
          // row exists: it turns KILL ORDER into a decision, in the one
          // kingdom where every other decision has already been asked.
          if (this.hasMove('infest')) infestStep(this, dt);
          break;
        }
        if ((this.reelT || 0) > 0) {       // LATCHED — the line is closing
          this.reelT -= dt;
          const rdx = px - cx, rdy = py - cy;
          const rd = Math.hypot(rdx, rdy) || 1;
          if (rd > (this.reachR || 150) * 1.4) {
            // SHE BROKE IT: running against the reel overstretched the line.
            // The correct answer is rewarded with the same limp window the
            // timer would have paid, so fighting free is never worse than
            // waiting out the drag.
            this.reelT = 0;
            burst(lerp(cx, px, 0.5), lerp(cy, py, 0.5), 8, '#ff9a9a', 180, 0.3, 60, 2, true);
          } else if (!player.dead) {
            // the reel is horizontal, like the guardian's own grab: jumping
            // does not answer a pull, motion against it does
            player.vx += (Math.sign(cx - px) || 1) * (this.pull || this.spd) * dt;
            if (chance(0.5)) addPart(lerp(cx, px, rnd(0.2, 0.9)), lerp(cy, py, rnd(0.2, 0.9)),
              rnd(-24, 24), rnd(-24, 24), 0.2, '#ff4d4d', 1.8, 0, true);
          }
          if (this.reelT <= 0) { this.windedT = 1.0; this.sacT = null; sfx('snarecast'); }
          break;
        }
        if (this.crouchT > 0) {            // the reach — tendril out, hovering
          this.crouchT -= dt;
          if (this.crouchT <= 0) {
            const ldx = px - cx, ldy = py - cy;
            const r = this.reachR || 150;
            if (!player.dead && ldx * ldx + ldy * ldy < r * r) {
              this.reelT = 0.9; sfx('dash');           // THE LATCH
            } else {
              // the whiff teaches as well as the hit: the tendril closes on
              // nothing and the polyp pays the full limp window for it
              this.windedT = 1.0; this.sacT = null; sfx('snarecast');
            }
          }
          break;
        }
        // idle: rooted, pulsing on the broadcast, watching its patch — the
        // band is a little wider than the longest reach, so the first read
        // is free
        // ...once it has SEEN her: not through a wall (js/sight.js). Plumbed in,
        // it has no feet to come with and no face to turn: its charge is its beat
        if (!player.dead && (typeof foeAware !== 'function' || foeAware(this, dt, px, py, cx, 1) > 0) && Math.abs(px - cx) < 250 && Math.abs(py - cy) < 130
            && (this.atkCD -= attackDt) <= 0) {
          this.crouchT = TELL_HEAVY;       // the kingdom floor: the tell never shortens
          // cunning buys REACH and GRIP: a longer line and a harder pull
          // each iq step, never less warning (and never past the guardian's
          // own 1150 — the minion must stay the lesson, not the exam)
          this.reachR = 150 + this.iq * 70;
          this.pull = this.spd * (0.9 + this.iq * 0.35);
          this.atkCD = rnd(2.6 - this.iq * 0.8, 3.8 - this.iq * 1.2);
          sfx('tell');
        }
        break;
      }
    }
    // spikes are spikes for everyone: a machine that lands in the pit dies
    // in it — no creature camps where the player cannot stand
    if (onSpike(this)) { this._envDeath = 1; this.die(0, -0.4); return; }
    // THE GUARD'S LUNGE IS THE FIRST PARRYABLE BLOW A PLAYER MEETS: from the
    // last PARRY_LEAD of the coil through the commit, it wears the glint
    // (drawParryTells), and a brace raised in time turns it (js/parry.js)
    this.parryable = this.kind === 'guard' && !this.plateShed
      && (this.lungeT > 0 || (this.coilT > 0 && this.coilT <= PARRY_LEAD));
    // touch damage
    const sageContact=typeof sageDuelActive==='function'&&sageDuelActive(this);
    // (a MEEK body has lost its sting and nothing else: the opening's first
    // machine, once she is down to two cores — js/game.js tutStep)
    // (a pack wolf going over her head to her other side is not a blow: js/wolfmind.js)
    // (a CAT hurts with its bite and nothing else: lying spent, backing off on guard or
    // skidding past her, its body is a body. Touch counted in every state, so a cat that
    // ran on through her or lay spent against her could take a core outside any warning —
    // playtest 2026-12-03, "chains hits"; js/cheetahhunt.js, tests/cat-fair.cjs)
    // (...and the leaping cat the same: its leap and its landing are its blows — hopper.landing —
    // its body pacing on guard between them is not)
    const catBody = (typeof catHunter === 'function' && catHunter(this) && !((this.lungeT || 0) > 0))
      || (this.kind === 'hopper' && typeof isCheetah === 'function' && isCheetah(this) && this.on !== false);
    if (!player.dead && !this.meek && !catBody && !((this.vaultT || 0) > 0) && aabb(this, player) && (!sageContact||sageDuelContact(this))) {
      const cores0 = player.cores;
      // (every touch is named — a hit the damage log called "unknown" is one nobody could find)
      player.hurt(DF().edmg,cx,sageContact?'sage.lunge':(typeof catHunter === 'function' && catHunter(this) ? 'cat.bite' : this.kind + '.body'),this);
      // a wolf's bite that LANDED is held and worried (js/wolfhunt.js)
      if (player.cores < cores0 && typeof wolfBit === 'function') wolfBit(this);
      // ...and a cat's that landed ENDS its run where it bit: it lies there spent, and
      // it cannot bite again until it has backed off and come round (js/cheetahhunt.js)
      if (player.cores < cores0 && typeof catBit === 'function') catBit(this);
    }
  }
  // VOLATILE: it takes the room with it. Telegraphed by its own colour on the
  // body and by a beat of warning light, so it is a thing you step away from
  // rather than a thing that happens to you.
  die(kx, ky) {
    if (storyProtected(this)) return;
    // ...and only HER blow binds one (owner, 2026-10-16: "this particular one
    // I did not actually hit, so why is it staying still as if it was
    // defeated?"). A body that walked into a pit, onto spikes or off the bottom
    // of the room was saved as bound all the same, and from then on stood at
    // its spawn point on every visit waiting for a blade it had never earned.
    // The room takes it instead: it is gone for this visit, unrecorded, and
    // wakes as itself the next time she comes through.
    if (this.storyKey && this.actorRole === 'infected-person' && this._envDeath) {
      this.dead = true; this.vx = this.vy = 0; this.tr.length = 0;
      burst(this.x + this.w / 2, this.y + this.h / 2, 8, '#8a8a96', 160, 0.4, 300, 2.5, true);
      return;
    }
    if (this.storyKey && this.actorRole === 'infected-person') {
      this.disabled = true; this.hp = 1; this.vx = this.vy = 0;
      this._fallAt = this.anim || 0;            // the moment it went down: a filmed fold plays from here (wolves.js)
      this.cleanseT = 0; this.tr.length = 0;
      (G.save.rescues || (G.save.rescues = {}))[this.storyKey] = 'disabled';
      persist();
      return;
    }
    // A CARRIER DOES NOT DIE QUIETLY (move `infest`, snare@E). What the Nest
    // put in it comes back out as a spore bed on the ground it fell on — the
    // blob's own pool, because "the floor is hostile here" already has a
    // vocabulary in this game and a second one for the same meaning is how a
    // room stops being readable. The pool opens from a radius of ZERO and
    // spreads, which is the telegraph: the burst announces it and the ground
    // is not dangerous yet when it does. Killing the carrier is still right —
    // it just decides WHERE she cannot stand next, which is the whole reason
    // the marking is painted on the body from the moment it is seeded.
    if (this.infested && !this.dead && !this.sporeBurst) {
      this.sporeBurst = 1;
      const sx = this.x + this.w / 2, sy = this.y + this.h - 2;
      G.pools = G.pools || [];
      if (G.pools.length < 14) G.pools.push({ x: sx, y: sy, t: 4.2, t0: 4.2, r: 0 });
      burst(sx, sy - 6, 20, '#9fffa8', 280, 0.55, 40, 3, true);
      if (typeof sfx === 'function') sfx('snarecast');
    }
    if (this.traits && this.traits.indexOf('volatile') >= 0 && !this.dead && !this.popped) {
      this.popped = true;
      const bx = this.x + this.w / 2, by = this.y + this.h / 2;
      G.pools = G.pools || [];
      burst(bx, by, 22, TRAITS.volatile.col, 320, 0.55, 90, 3.2, true);
      cam.shake = Math.max(cam.shake, 5);
      if (typeof sfx === 'function') sfx('blast');
      if (!player.dead && player.iT <= 0
          && Math.hypot(player.x + player.w / 2 - bx, player.y + player.h / 2 - by) < 74)
        player.hurt(DF().edmg, bx, this.kind + '.volatile');
    }
    return this._die0(kx, ky);
  }
  finishCleanse() {
    if (!this.disabled || !this.storyKey || !G.save.flags.crystal) return;
    const states = G.save.rescues || (G.save.rescues = {});
    if (states[this.storyKey] === 'rescued') return;
    states[this.storyKey] = 'rescued';
    this.disabled = false; this.rescued = true; this.calm = true;
    this.hp = EKIND[this.kind].hp; this.hypnoT = 1e9; this.cleanseT = 0;
    if (typeof questKill === 'function') questKill(this.kind);
    bankScrap(14); player.gainVolts(12);
    burst(this.x + this.w / 2, this.y, 8, '#9fefff', 70, 0.5, -15, 2, true);
    if (typeof cleanseBegin === 'function') cleanseBegin(this.x, this.y, this.w, this.h, 'pg_freed', null, true);
    else sfx('pick');
    pureGift(Object.keys(states).filter(k => states[k] === 'rescued').length);
    persist();
  }
  _die0(kx, ky) {
    if (this.dead) return;
    if (this.plate) this.shear();          // killed mid-lunge: the plate falls
    this.dead = true;
    // her first kill (game.js TUT_STEPS 'claw'): the step is this, and it is
    // written down the frame it happens so a reload cannot ask for it twice
    if (this.firstFoe && G.save && G.save.flags && !G.save.flags.firstKill) { G.save.flags.firstKill = 1; if (typeof persist === 'function') persist(); }
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    // an animal cries out as it goes down; a machine comes apart in metal (audio.js FIGHT_VOICE)
    // (its own recorded fall, js/juice.js; the shared ones before that file is here)
    const jdie0 = typeof isWolf === 'function' && isWolf(this) ? 'wolf_die' : typeof isCheetah === 'function' && isCheetah(this) ? (typeof kbVoice === 'function' ? kbVoice(this, 'cat_die', 'wolf_die') : 'cat_die') : 'edie';
    const jdc = typeof juiceDieCue === 'function' ? juiceDieCue(this) : null;
    if (jdc) { this._juiceSaid = 1; juiceDryCue(jdie0); }     // (the fall it replaces still rolls its dice: js/juice.js juiceDry)
    sfx(jdc || jdie0);
    player.gainVolts(8);
    burst(cx, cy, 10, PAL[G.roomDef.zone].glow, 200, 0.4, 400, 3, true);
    // a slag blob does not die clean: it bursts into two small blobs
    if (this.kind === 'blob' && !this.mini && !onSpike(this)) {
      for (const s of [-1, 1]) {
        const b2 = new Enemy('blob', cx - 10 + s * 10, this.y + this.h - 16);
        b2.w = 20; b2.h = 15; b2.hp = 12; b2.mini = true;
        b2.dir = s; b2.vx = s * 130; b2.vy = -240; b2.kbT = 0.35;
        G.enemies.push(b2);
      }
    }
    G.wrecks.push(new Wreck(this, kx || 0, ky || 0));
    // THE BRAID: every machine that dies leaves a mark on the world, and none of
    // them stop the game to discuss it. Only guardians are asked about.
    if (typeof brKill === 'function' && !this.mini) brKill(G.roomId);
    // CHOIR: in a world where they hear each other die, the dead call the living
    if (typeof brHas === 'function' && brHas('choir') && chance(0.35)) {
      const e2 = new Enemy(chance(0.5) ? 'crawler' : 'flier', cx + rnd(-80, 80), this.y - 40);
      e2.expireT = 14; G.enemies.push(e2);
    }
  }
  draw(c) {
    const P = PAL[G.roomDef.zone];
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    if (this.disabled || this.rescued) {
      // A broken square is an exposed binding; a complete circle is a cure.
      // Shape as well as colour makes the state legible without audio.
      // (the cured one wears no circle over its head: a halo is a ring round
      // a body, which the ledger refuses. It is told by its calm walk.)
      c.save(); c.strokeStyle = '#ffd685'; c.lineWidth = 2;
      c.beginPath();
      if (!this.rescued) { c.moveTo(cx - 5, this.y - 9); c.lineTo(cx - 5, this.y - 17); c.lineTo(cx + 5, this.y - 17); c.lineTo(cx + 5, this.y - 9); }
      c.stroke();
      // ONE SHE CAN FREE SAYS SO, FROM ACROSS THE ROOM. The bracket above is
      // ten pixels of amber, and it was the only sign there was: with the
      // blade in her paw a bound machine looked exactly as it had without it.
      // Now it wears the blade's own light — a ring breathing on the ground
      // round it, and a marker over it that bobs — and that is what tells her
      // which bodies are waiting and where to stand. Light only; the words
      // ("{INT} — Cleanse binding") come when she is in reach.
      if (this.disabled && !(this.cleanseT > 0) && G.save && G.save.flags && G.save.flags.crystal && !(typeof isHero === 'function' && isHero())) {
        const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(this) : this;
        const pu = 0.5 + 0.5 * Math.sin(performance.now() / 320 + this.x * 0.013);
        c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
        if (!G.artProbe) {
          c.strokeStyle = 'rgba(140,228,255,' + (0.3 + 0.4 * pu).toFixed(3) + ')'; c.lineWidth = 2.2;
          c.beginPath(); c.ellipse(cx, this.y + this.h + 1, hb.w / 2 + 8 + pu * 5, 5 + pu * 1.5, 0, 0, 7); c.stroke();
        }
        const my = hb.y - 26 - pu * 6;
        c.fillStyle = 'rgba(120,215,255,' + (0.28 + 0.2 * pu).toFixed(3) + ')';
        c.beginPath(); c.moveTo(cx, my - 13); c.lineTo(cx + 11, my); c.lineTo(cx, my + 13); c.lineTo(cx - 11, my); c.closePath(); c.fill();
        c.fillStyle = 'rgba(235,250,255,' + (0.75 + 0.25 * pu).toFixed(3) + ')';
        c.beginPath(); c.moveTo(cx, my - 7); c.lineTo(cx + 6, my); c.lineTo(cx, my + 7); c.lineTo(cx - 6, my); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(200,242,255,' + (0.6 + 0.4 * pu).toFixed(3) + ')'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(cx - 6, my + 17); c.lineTo(cx, my + 23); c.lineTo(cx + 6, my + 17); c.stroke();
        G.boundCue = (G.boundCue | 0) + 1;       // counted, for tests/bound-cue.cjs
      }
      if (this.cleanseT > 0) { c.fillStyle = '#b9f3ff'; c.fillRect(cx - 12, this.y - 24, 24 * (1 - this.cleanseT / 0.65), 3); }
      c.restore();
    }
    // light trail — glowing red smear behind the moving machine
    if (this.tr.length > 2) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      for (let i = 1; i < this.tr.length; i++) {
        const a = (1 - i / this.tr.length) * 0.28;
        c.strokeStyle = 'rgba(255,79,109,' + a.toFixed(3) + ')';
        c.lineWidth = Math.max(1, 6 * (1 - i / this.tr.length));
        c.beginPath(); c.moveTo(this.tr[i - 1].x, this.tr[i - 1].y); c.lineTo(this.tr[i].x, this.tr[i].y); c.stroke();
      }
      c.restore();
    }
    // KINGDOM B'S WARNINGS, in world space and above every early return below —
    // an authored plate and the eagle-mini flier both return before the
    // procedural body is reached, and a telegraph that vanishes the day the
    // sprite sheet loads is the failure the turret's lock light already had
    // once. Inert on any machine that did not buy a conduit move.
    if (typeof drawConduitFX === 'function') drawConduitFX(c, this, cx);
    // authored nose-left like the bosses, and eased so a mimic turns rather than
    // snapping. flier faces its travel vector; the rest face their walk direction.
    const TP = turnPose(this.faceVis);
    // Only the crawler is authored in profile. The rest are drawn head-on, so
    // they must never be scaled toward zero — they just lean.
    const profile = this.kind === 'crawler';
    const flipS = profile
      ? -TP.dir * (TP.pose === 'q' ? 0.82 + TP.t * 0.18 : 1)
      : -TP.dir;
    // the ground animals have no stand-in body (see the pack, below): until
    // their art is here there is no shadow either — a shadow with nothing
    // standing in it is the wrong body by another name
    if ((this.kind === 'crawler' || this.kind === 'hopper') && !groundBeastReady(this)) return;
    // grounded creatures cast a contact shadow (lighting pass)
    if (this.kind !== 'flier' && this.kind !== 'bat') groundShadow(c, cx, this.y + this.h, this.w * 0.55, 0.38);
    // the cave bat is its own machine, hanging or flying; authored plates are
    // queued (ART_QUEUE) — this is the engine-drawn first pass, same standing
    // as the other minion fallbacks
    // ...and its shiver wears the ring and the downward wedge every other
    // wind-up does: drawBat returns before the shared block ever ran
    if (this.kind === 'bat') { drawEnemyTell(c, this, cx); drawBat(c, this); return; }
    if (this.kind === 'sage') { drawSage(c, this); return; }
    // ---- hero world: real hand-animated creatures ----
    if (typeof isHero === 'function' && isHero()) {
      const SPR = {
        crawler: () => {
          const moving = Math.abs(this.vx) > 12;
          return moving ? ['houndRun', 5, 67, 32, Math.floor(this.anim * 14)]
                        : ['houndIdle', 6, 64, 32, Math.floor(this.anim * 7)];
        },
        flier: () => ['ghost', 7, 64, 80, Math.floor(this.anim * 8)],
        hopper: () => ['skull', 12, 64, 112, Math.floor(this.anim * 12)],
      };
      const pick = SPR[this.kind] && SPR[this.kind]();
      if (pick && sheetReady(pick[0])) {
        const [key, n, cw, ch, fr] = pick;
        c.save();
        if (this.hurtT > 0) c.globalAlpha = 0.6;
        c.translate(cx, this.y + this.h);
        c.scale(flipS, 1);
        // fit the art to the hitbox height, a touch larger for presence
        const sc = (this.h * 1.5) / ch;
        drawSheet(c, key, n, cw, ch, fr % n, sc, this.kind === 'flier' ? 6 : 2);
        c.restore();
        return;
      }
      // the hound and the skull wait for their own sheets: there is no
      // machine body under them to borrow (NEVER THE WRONG BODY, Boss.draw)
      if (this.kind === 'crawler' || this.kind === 'hopper') return;
    }
    // THE GROUND MACHINES ARE THE PACK (meadow and conduits) AND THE CHEETAH
    // LINE (every kingdom after) — js/wolves.js. Every CLAWBYTE zone is one or
    // the other, so a crawler or hopper has no other body: until its plates
    // land it draws NOTHING, the rule Boss.draw states as "never the wrong
    // body". The whelp rig, the roster's turntable rows and the procedural
    // hauler/leak-seeker that used to stand in were all a different creature
    // flashing up for a frame; the plates are fetched on room entry
    // (beastPreload) so the wait is the first frame or two at most.
    const heroEn = typeof isHero === 'function' && isHero();
    // ...and once it HAS drawn, everything that reads the animal still runs
    // over it: its trait marks, the scrap-drag plate, the landing mark, the
    // shared wind-up ring. Returning here (as it used to) dropped every one of
    // those tells for the pack and the cheetahs the day their plates landed.
    let beastBody = false;
    if (isWolf(this)) { drawWolf(c, this); beastBody = true; }
    else if (isCheetah(this)) { drawCheetah(c, this); beastBody = true; }
    else if (this.kind === 'crawler' || this.kind === 'hopper') return;
    // every flying minion is a small TALONHOST — talons only, no feathers
    if (!heroEn && this.kind === 'flier' && typeof drawEagleMini === 'function' && drawFlierMini(c, this)) return;
    // THE TURRET'S HALF-SECOND, PUT BACK ON SCREEN. There has always been a red
    // targeting light for the 0.55 s lock — drawn seven hundred lines below,
    // inside the procedural fallback, which stopped executing the day the
    // sprite atlas started loading. In the shipped game the only warning before
    // a bullet was a sound. It is drawn HERE now, above every early return, and
    // it brings an aim line with it: the line finds you over the half second,
    // so the warning says where the shot is going as well as that it is coming.
    // WHAT THIS ONE IS. A ring in the trait's own colour, plus a mark: a
    // chevron for quick, a bar for armoured, a dot for the one that goes off.
    // Colour alone would fail roughly one man in twelve, so the shape carries
    // the same information.
    if (this.traits && this.traits.length && !this.dead && !this.rescued) {   // a cured one is no threat to read, and wears no ring
      c.save();
      this.traits.forEach((tr, ti) => {
        const T = TRAITS[tr]; if (!T) return;
        const ry = this.y - 6 - ti * 7;
        c.globalAlpha = 0.85;
        c.strokeStyle = T.col; c.lineWidth = 1.6;
        c.beginPath(); c.arc(cx, ry, 3.6, 0, 7); c.stroke();
        c.fillStyle = T.col;
        if (tr === 'swift') { c.beginPath(); c.moveTo(cx - 2, ry + 1.6); c.lineTo(cx, ry - 1.8); c.lineTo(cx + 2, ry + 1.6); c.closePath(); c.fill(); }
        else if (tr === 'tough') c.fillRect(cx - 2.4, ry - 1.2, 4.8, 2.4);
        else { c.beginPath(); c.arc(cx, ry, 1.7, 0, 7); c.fill(); }
      });
      c.restore(); c.globalAlpha = 1;
    }
    // the plate: up means wait, down means now — drawn HERE only while the
    // walker's own art is not in (the stand-in body below). The fired body
    // carries its plate in its arms, as tall as it is, and a second plate
    // drawn beside the first one was a pale stub at its shins once the body
    // grew (owner, 2026-11-25). The window used to be told by a ring drawn
    // round the whole body too, which the ledger refuses (no ring round any
    // body): the opening is the plate coming down and the body slumping over
    // it (enemyAtlasPose 'winded').
    if (this.kind === 'guard' && !this.dead
        && !(typeof atlasOf === 'function' && atlasOf('guard') && atlasReady(atlasOf('guard')))) {
      const up = !!this.guard, sk = this.sizeK || 1;
      c.save();
      c.translate(cx + this.dir * (this.w * 0.52), this.y + this.h * 0.5);
      if (!up) c.rotate(this.dir * 0.5);              // lowered: it hangs off the arm
      c.globalAlpha = up ? 0.95 : 0.35;
      c.fillStyle = up ? '#9fb3c8' : '#5b6a7a';
      rr(c, -3 * sk, -this.h * 0.5, 6 * sk, this.h, 2 * sk); c.fill();
      c.strokeStyle = up ? '#dfeaf6' : 'rgba(190,210,230,0.4)'; c.lineWidth = 1.2;
      rr(c, -3 * sk, -this.h * 0.5, 6 * sk, this.h, 2 * sk); c.stroke();
      c.restore(); c.globalAlpha = 1;
    }
    // ===================================================================
    // KINGDOM A — WHAT THE MEADOW PICKED UP, DRAWN.
    //
    // These are the telegraphs for scrapdrag / scrapkick / rustbloom, and they
    // live HERE, in front of the atlas call, for the same reason the guard's
    // plate and the breaker's waves do: the authored sheet has one pose per
    // machine, so anything the body is holding has to be drawn beside it or it
    // does not exist on screen. A hitbox with no picture is the exact thing the
    // telegraph law forbids.
    //
    // The reserved amber above them is already drawn by the shared wind-up
    // block below — this is the second channel, the thing itself, so the
    // warning is not carried by one hue alone.
    if (!this.dead && (this.drag0 > 0 || this.plate)) {
      // the plate: hooked up off the floor during the coil, then shoved.
      const k = this.plate ? 1 : this.drag0;
      const ox = cx + this.dir * (this.w * 0.5 + (this.plate ? DRAG_REACH * 0.5 : 4));
      const oy = this.y + this.h - 3 - k * (this.h * 0.55);
      c.save();
      c.translate(ox, oy);
      c.rotate(this.dir * (0.9 - k * 0.75));        // it comes up edge-on, then flat
      const pw = DRAG_REACH * (0.55 + k * 0.45), ph = 3 + k * 2;
      c.fillStyle = '#7d4a22';
      c.beginPath(); rr(c, -pw / 2, -ph / 2, pw, ph, 1.2); c.fill();
      c.fillStyle = '#b4702f';
      c.fillRect(-pw / 2, -ph / 2, pw, 1.1);        // the rust edge catching light
      c.strokeStyle = 'rgba(20,14,8,0.55)'; c.lineWidth = 0.6;
      c.beginPath(); rr(c, -pw / 2, -ph / 2, pw, ph, 1.2); c.stroke();
      c.restore();
      if (this.plate) {                              // it is a weapon now, not cargo
        c.save(); c.globalAlpha = 0.5;
        c.strokeStyle = TELL_COL; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(ox, this.y + 3); c.lineTo(ox, this.y + this.h - 2); c.stroke();
        c.restore(); c.globalAlpha = 1;
      }
    }
    if (!this.dead && this.rake0 > 0 && !this.loaded) {
      // the heap: scraped in under the springs while it crouches, and its SIZE
      // is the reach it is about to have. She is told how far before it goes.
      const k = this.rake0, hw = 10 + k * 16, hh = 2 + k * 4;
      c.save();
      c.fillStyle = '#7d4a22'; c.globalAlpha = 0.9;
      c.beginPath(); c.ellipse(cx, this.y + this.h - 1, hw, hh, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#b4702f'; c.globalAlpha = 0.7;
      c.beginPath(); c.ellipse(cx, this.y + this.h - 1, hw * 0.6, hh * 0.7, 0, Math.PI, 0); c.fill();
      c.globalAlpha = 0.35 + k * 0.4;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.4; c.setLineDash([4, 4]);
      c.lineDashOffset = -performance.now() / 60;
      for (const sd of [-1, 1]) {
        c.beginPath();
        c.moveTo(cx + sd * hw, this.y + this.h - 1);
        c.lineTo(cx + sd * KICK_REACH * k, this.y + this.h - 1);
        c.stroke();
      }
      c.setLineDash([]); c.restore(); c.globalAlpha = 1;
    }
    if (!this.dead && (this.washT || 0) > 0) {
      // the ring on the floor: grounded-only, so it is drawn ON the floor
      const a = clamp(this.washT * 2.4, 0, 1);
      c.save(); c.globalAlpha = a * 0.75;
      c.strokeStyle = '#d08a3c'; c.lineWidth = 2.4;
      for (const sd of [-1, 1]) {
        c.beginPath();
        c.moveTo(cx + sd * 4, this.y + this.h - 2);
        c.quadraticCurveTo(cx + sd * this.washR * 0.6, this.y + this.h - 9,
          cx + sd * this.washR, this.y + this.h - 2);
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    if (!this.dead && this.bloom && this.drip0 > 0) {
      // THE BLOOM PAINTS WHERE, NOT MERELY THAT. Two amber marks on the two
      // tiles it is about to throw at, filling in as the sag runs — because a
      // hazard that lands where she is NOT standing has to name its ground or
      // the read is a guess. The sag itself is the puppet's (drip0 -> `sag`).
      c.save();
      for (const sd of [-1, 1]) {
        const mx = cx + sd * BLOOM_THROW, my = this.y + this.h - 2;
        c.globalAlpha = 0.25 + this.drip0 * 0.55;
        c.strokeStyle = TELL_COL; c.lineWidth = 1.6;
        c.setLineDash([4, 4]); c.lineDashOffset = -performance.now() / 70;
        c.beginPath(); c.ellipse(mx, my, 13, 4.5, 0, 0, 7); c.stroke();
        c.setLineDash([]);
        c.globalAlpha = this.drip0 * 0.5;
        c.fillStyle = '#b4702f';
        c.beginPath(); c.ellipse(mx, my, 13 * this.drip0, 4.5 * this.drip0, 0, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    if ((this.lockT || 0) > 0 && !this.dead) drawTurretLock(c, this, cx);
    // the breaker's charge waves live on the rail, not on the body — drawn in
    // world space, danger red per the registry: area denial, "the floor going
    // hostile", exactly what the hue is reserved to mean
    if (this.kind === 'surge' && this.waves && this.waves.length) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const w of this.waves) {
        const a = clamp(w.life * 2.2, 0, 1);
        c.globalAlpha = 0.55 * a;
        c.strokeStyle = '#ff5f6d'; c.lineWidth = 2; c.lineCap = 'round';
        // a crest of crawling arcs, tallest at the front edge
        for (let i = 0; i < 3; i++) {
          const ax = w.x - w.dir * i * 7;
          const ah = (14 - i * 3.5) * (0.7 + Math.sin(w.ph + i * 1.7) * 0.3);
          c.beginPath();
          c.moveTo(ax - 5, w.y);
          c.quadraticCurveTo(ax + rnd(-2, 2), w.y - ah, ax + 5, w.y);
          c.stroke();
        }
        c.globalAlpha = 0.3 * a;
        const gl = c.createRadialGradient(w.x, w.y - 4, 1, w.x, w.y - 4, 26);
        gl.addColorStop(0, '#ff5f6d'); gl.addColorStop(1, 'rgba(255,95,109,0)');
        c.fillStyle = gl;
        c.beginPath(); c.ellipse(w.x, w.y - 3, 26, 12, 0, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // the kiln's plume stands on the mouth, not on the body — drawn in world
    // space, danger red at its skin per the registry (area denial, "this space
    // is briefly not yours"), white-hot only at the throat where it is born
    if (this.kind === 'kiln' && (this.plumeT || 0) > 0 && !this.dead) {
      const my = this.y + 2, ph = this.plumeH || 0;
      const a = clamp(this.plumeT * 4, 0, 1);
      c.save(); c.globalCompositeOperation = 'lighter';
      // the column: a gradient stalk born white and dying danger red
      const gl = c.createLinearGradient(0, my, 0, my - ph);
      gl.addColorStop(0, 'rgba(255,242,221,' + 0.5 * a + ')');
      gl.addColorStop(0.4, 'rgba(255,148,48,' + 0.4 * a + ')');
      gl.addColorStop(1, 'rgba(255,95,109,' + 0.16 * a + ')');
      c.fillStyle = gl;
      c.beginPath();
      c.moveTo(cx - 13, my);
      c.quadraticCurveTo(cx - 15 + Math.sin(this.anim * 21) * 3, my - ph * 0.55, cx - 8 + Math.sin(this.anim * 17) * 3, my - ph);
      c.lineTo(cx + 8 + Math.sin(this.anim * 19 + 2) * 3, my - ph);
      c.quadraticCurveTo(cx + 15 + Math.sin(this.anim * 23 + 4) * 3, my - ph * 0.55, cx + 13, my);
      c.closePath(); c.fill();
      // tongues climbing the stalk — the crest that says it is MOVING up
      c.strokeStyle = '#ff5f6d'; c.lineWidth = 2; c.lineCap = 'round';
      c.globalAlpha = 0.5 * a;
      for (let i = 0; i < 3; i++) {
        const ty = my - ((this.anim * 130 + i * ph / 3) % Math.max(ph, 1));
        const tw = 10 - i * 2;
        c.beginPath();
        c.moveTo(cx - tw, ty);
        c.quadraticCurveTo(cx + Math.sin(this.anim * 25 + i * 2.4) * 5, ty - 9, cx + tw, ty);
        c.stroke();
      }
      // the crown: where the reach STOPS, marked so the read is a shape
      c.globalAlpha = 0.4 * a;
      const cg = c.createRadialGradient(cx, my - ph, 1, cx, my - ph, 20);
      cg.addColorStop(0, '#ff5f6d'); cg.addColorStop(1, 'rgba(255,95,109,0)');
      c.fillStyle = cg;
      c.beginPath(); c.ellipse(cx, my - ph, 20, 9, 0, 0, 7); c.fill();
      c.restore(); c.globalAlpha = 1;
    }
    // KINGDOM C'S TELLS, IN WORLD SPACE — drawn here rather than on the body
    // for the same reason the plume and the waves are: they are statements
    // about the FLOOR, and a hazard's warning has to be where the hazard will
    // be. It also keeps them independent of whether a machine's authored plate
    // has landed yet (ART_QUEUE §2l), which a body-space tell would not be.
    //
    // The pour: a bead of melt swells on the lip the pot has chosen and a
    // patch brightens on the ground under it, through the charge AND the blow,
    // so the spill is a place she has been looking at for 1.3 s before it is
    // a place she can be burned by. Amber while it is a warning — the game's
    // one meaning for that hue — never the danger red the live column wears.
    if (this.kind === 'kiln' && !this.dead && this.hasMove('pour')
        && ((this.crouchT || 0) > 0 || (this.plumeT || 0) > 0)) {
      const side = this.pourSide || 1;
      // 0 at the first frame of the charge, 1 as the melt lets go
      const k = (this.crouchT || 0) > 0
        ? clamp(1 - this.crouchT / TELL_SWIPE, 0, 1) * 0.45
        : 0.45 + clamp(1 - this.plumeT / 0.8, 0, 1) * 0.55;
      const lx = cx + side * 9.5, ly = this.y + 3;
      const fy = this.y + this.h - 2;
      c.save(); c.globalCompositeOperation = 'lighter';
      // the patch: where it is going to run, marked as a shape on the ground.
      // Ground-anchored, so it is exactly the decoration G.artProbe exists to
      // switch off — tests/artbible.cjs measures where a machine's feet are,
      // and a lit ellipse under them is a light it would measure instead.
      if (!G.artProbe) {
        c.globalAlpha = 0.16 + k * 0.4;
        const pg = c.createRadialGradient(cx + side * 30, fy, 1, cx + side * 30, fy, 24);
        pg.addColorStop(0, '#ffb04a'); pg.addColorStop(1, 'rgba(255,176,74,0)');
        c.fillStyle = pg;
        c.beginPath(); c.ellipse(cx + side * 30, fy, 22, 7, 0, 0, 7); c.fill();
      }
      // the bead: hanging off the lip, heavier as it is about to let go
      c.globalAlpha = 0.5 + k * 0.5;
      c.fillStyle = '#ffd08a';
      const bl = 2 + k * 7;
      c.beginPath();
      c.moveTo(lx - 2.4, ly);
      c.quadraticCurveTo(lx - 3.2, ly + bl * 0.7, lx, ly + bl);
      c.quadraticCurveTo(lx + 3.2, ly + bl * 0.7, lx + 2.4, ly);
      c.closePath(); c.fill();
      c.restore(); c.globalAlpha = 1;
    }
    // The splash gobs: the arc IS the warning, so both the gob and the square
    // it is falling toward are drawn, and neither of them can hurt her — the
    // melt only bites once it has set. The mark is recomputed every step in
    // update(), so it tells the truth about a gob that is going to clip a
    // ledge instead of reaching the floor the hopper jumped from.
    if (this.kind === 'hopper' && this.gobs && this.gobs.length && !this.dead) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const g of this.gobs) {
        if (!G.artProbe) {                       // ground-anchored, same rule
          c.globalAlpha = 0.42;
          const mg = c.createRadialGradient(g.x, g.mark, 1, g.x, g.mark, 20);
          mg.addColorStop(0, '#ffb04a'); mg.addColorStop(1, 'rgba(255,176,74,0)');
          c.fillStyle = mg;
          c.beginPath(); c.ellipse(g.x, g.mark, 18, 6, 0, 0, 7); c.fill();
        }
        c.globalAlpha = 0.9;
        c.fillStyle = '#ffe2a8';
        c.beginPath(); c.ellipse(g.x, g.y, 5, 6.5 - clamp(g.vy / 400, -1, 1) * 1.5, 0, 0, 7); c.fill();
        c.globalAlpha = 0.45;
        c.fillStyle = '#ff9430';
        c.beginPath(); c.ellipse(g.x, g.y - 6, 3.4, 7, 0, 0, 7); c.fill();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // =====================================================================
    // KINGDOM 5'S THREE READS, drawn in world space because all three
    // threaten ground or a body that is not this one. Every one of them is
    // amber while it is only a warning and infection-red or spore-green
    // once it is real — the house rule, unchanged: an enemy is never harder
    // because it warned you less. The two that are anchored to the FLOOR are
    // suppressed under G.artProbe with every other ground FX, so the bible
    // harness measures feet rather than what is growing under them.
    // ---------------------------------------------------------------------
    // THORNBED: the stalk growing out of a Nest blob's pool. The rise is the
    // whole telegraph — it is drawn at its true height from the first frame
    // of growth, amber and translucent, so the column it will own is legible
    // before it can touch her. Red and solid only once it is live.
    if (this.kind === 'blob' && !this.dead && !G.artProbe
        && ((this.thornRise || 0) > 0 || (this.thornT || 0) > 0)) {
      const rising = (this.thornRise || 0) > 0;
      const k = rising ? 1 - clamp(this.thornRise / THORN_RISE, 0, 1) : 1;
      const bx = this.thornX, by = this.thornY;
      const h = THORN_H * (rising ? 0.25 + k * 0.75 : 1);
      const fade = rising ? 1 : clamp(this.thornT / 0.4, 0, 1);
      c.save();
      // the column it claims — dashed amber over the whole told height, so
      // the read is "this air is about to be taken", not "a spike appeared"
      if (rising) {
        c.globalAlpha = 0.18 + k * 0.34;
        c.strokeStyle = TELL_COL; c.lineWidth = 1.4;
        c.setLineDash([4, 6]); c.lineDashOffset = -performance.now() / 45;
        c.beginPath();
        c.rect(bx - THORN_HALF, by - THORN_H, THORN_HALF * 2, THORN_H);
        c.stroke(); c.setLineDash([]);
      }
      // the stalk: a tapered thorn with two barbs, leaning on its own pulse
      const lean = Math.sin(this.anim * (rising ? 3 : 9)) * (rising ? 1.4 : 2.6);
      c.globalAlpha = (rising ? 0.45 + k * 0.4 : 0.92) * fade;
      c.fillStyle = rising ? TELL_COL : '#c4384a';
      c.beginPath();
      c.moveTo(bx - THORN_HALF * 0.62, by);
      c.quadraticCurveTo(bx - 2.4, by - h * 0.55, bx + lean, by - h);
      c.quadraticCurveTo(bx + 3.2, by - h * 0.55, bx + THORN_HALF * 0.62, by);
      c.closePath(); c.fill();
      c.strokeStyle = rising ? TELL_COL : '#ff8a96'; c.lineWidth = 1.2;
      c.stroke();
      for (const s of [-1, 1]) {                       // the barbs
        c.beginPath();
        c.moveTo(bx + s * 2.4, by - h * 0.52);
        c.lineTo(bx + s * (THORN_HALF * 0.95), by - h * 0.38);
        c.lineTo(bx + s * 2.4, by - h * 0.34);
        c.closePath(); c.fill();
      }
      // live: the tip burns, and the burn is on the body's own beat
      if (!rising) {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = (0.4 + Math.sin(this.anim * 13) * 0.28) * fade;
        c.fillStyle = '#ff5f6d'; c.shadowColor = '#ff5f6d'; c.shadowBlur = 8;
        c.beginPath(); c.arc(bx + lean, by - h, 2.6, 0, 7); c.fill();
        c.shadowBlur = 0;
      }
      c.restore(); c.globalAlpha = 1;
    }
    // ---------------------------------------------------------------------
    // SHED: the tissue the plate became, crawling. Danger red on the floor —
    // the registry's area-denial hue, worn because the floor is denied — and
    // it is drawn low, wide and slow-pulsing so it never reads as the
    // Conduits' charge wave, which is a thin fast line.
    if (this.creep && !G.artProbe) {
      const cr = this.creep;
      c.save();
      c.globalCompositeOperation = 'lighter';
      const a = clamp(cr.life * 1.6, 0, 1);
      const bob = Math.sin(cr.ph) * 1.6;
      const g = c.createRadialGradient(cr.x, cr.y - 3, 1, cr.x, cr.y - 3, 20);
      g.addColorStop(0, 'rgba(255,120,130,' + (0.5 * a).toFixed(2) + ')');
      g.addColorStop(1, 'rgba(180,40,60,0)');
      c.fillStyle = g;
      c.beginPath(); c.ellipse(cr.x, cr.y - 3, 19, 9, 0, 0, 7); c.fill();
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 0.9 * a;
      c.fillStyle = '#b8364a';
      c.beginPath();
      c.moveTo(cr.x - 15, cr.y + 2);
      c.quadraticCurveTo(cr.x - 6, cr.y - 11 - bob, cr.x + 2, cr.y - 3 + bob);
      c.quadraticCurveTo(cr.x + 9, cr.y - 12 + bob, cr.x + 15, cr.y + 2);
      c.closePath(); c.fill();
      c.strokeStyle = '#ff96a2'; c.lineWidth = 1.1; c.stroke();
      // three feeler thorns, the only part that says which way it is going
      c.strokeStyle = '#ff5f6d'; c.lineWidth = 1.4; c.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        c.beginPath(); c.moveTo(cr.x + i * 5, cr.y - 2);
        c.lineTo(cr.x + i * 5 + cr.dir * 7, cr.y - 9 - Math.sin(cr.ph + i) * 2.4);
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // ...and the plate that is gone stays gone, visibly: a torn socket where
    // it hung, so a bare Nest guard is never mistaken for one still holding.
    if (this.kind === 'guard' && this.plateShed && !this.dead) {
      c.save();
      c.globalAlpha = 0.75;
      c.strokeStyle = '#7d4b58'; c.lineWidth = 1.6; c.lineCap = 'round';
      const ox = cx + this.dir * (this.w * 0.5);
      c.beginPath();
      c.moveTo(ox, this.y + this.h * 0.24);
      c.lineTo(ox + this.dir * 4, this.y + this.h * 0.42);
      c.lineTo(ox, this.y + this.h * 0.62);
      c.stroke();
      c.restore(); c.globalAlpha = 1;
    }
    // ---------------------------------------------------------------------
    // INFEST, the snare's half: the sac, swelling on the slack maw for the
    // whole limp beat, with a filament reaching toward the machine it has
    // chosen. Amber for the first stretch — it is still only a warning, and
    // one hit ends it — then spore-green for the last, which is the beat
    // where she has run out of window. The filament is the read that makes
    // the move fair: the room tells her WHICH machine, in time to choose.
    if (this.kind === 'snare' && !this.dead && (this.sacT || 0) > 0) {
      const k = 1 - clamp(this.sacT / (this.sac0 || 1), 0, 1);
      const hot = k > 0.6;
      const sx = cx, sy = this.y + this.h * 0.24;
      const col = hot ? '#9fffa8' : TELL_COL;
      c.save();
      if (this.host && !this.host.dead) {
        const hx = this.host.x + this.host.w / 2, hy = this.host.y + this.host.h / 2;
        c.globalAlpha = 0.2 + k * 0.4;
        c.strokeStyle = col; c.lineWidth = 1.5; c.lineCap = 'round';
        c.setLineDash([3, 8]); c.lineDashOffset = -performance.now() / 38;
        c.beginPath(); c.moveTo(sx, sy);
        c.quadraticCurveTo(lerp(sx, hx, 0.5), Math.min(sy, hy) - 34, lerp(sx, hx, k * 0.92), lerp(sy, hy, k * 0.92));
        c.stroke(); c.setLineDash([]);
        // a ring closing on the chosen machine — the honest boundary, like
        // the reel's own dashed reach
        c.globalAlpha = 0.25 + k * 0.45;
        c.lineWidth = 1.8;
        c.beginPath(); c.arc(hx, hy, this.host.w * 1.3 - k * this.host.w * 0.5, 0, 7); c.stroke();
      }
      // the sac itself, on the body: it grows, and the growth is the clock
      c.globalAlpha = 0.55 + k * 0.4;
      c.fillStyle = col;
      c.beginPath(); c.ellipse(sx, sy, 3.4 + k * 5.4, 3 + k * 6.2, 0, 0, 7); c.fill();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.3 + Math.sin(this.anim * (10 + k * 26)) * 0.25;
      c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 10;
      c.beginPath(); c.arc(sx, sy, 2.4 + k * 3.4, 0, 7); c.fill();
      c.shadowBlur = 0;
      c.restore(); c.globalAlpha = 1;
    }
    // ...and INFEST's other half: the carrier, marked from the moment it is
    // seeded. Read before it is discovered — the same law the traits wear,
    // and the reason the spore bed a carrier leaves is a decision about kill
    // order rather than an ambush.
    if (this.infested && !this.dead) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      const pl = 0.45 + Math.sin(this.anim * 4.4) * 0.22;
      c.globalAlpha = pl * 0.55;
      c.strokeStyle = '#9fffa8'; c.lineWidth = 1.6;
      c.setLineDash([3, 5]); c.lineDashOffset = performance.now() / 60;
      c.beginPath(); c.ellipse(cx, this.y + this.h / 2, this.w * 0.72, this.h * 0.78, 0, 0, 7);
      c.stroke(); c.setLineDash([]);
      // three veins crawling on the shell, on their own slow clock
      c.globalAlpha = pl * 0.8;
      c.strokeStyle = '#7dffa0'; c.lineWidth = 1.2; c.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const ph = this.anim * 1.7 + i * 2.1;
        const vx0 = cx + Math.cos(ph) * this.w * 0.3;
        const vy0 = this.y + this.h * (0.25 + i * 0.25);
        c.beginPath(); c.moveTo(vx0, vy0);
        c.quadraticCurveTo(vx0 + Math.sin(ph) * 6, vy0 + 4, vx0 + Math.cos(ph * 1.3) * 9, vy0 + 7);
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
      if (chance(0.07)) addPart(cx + rnd(-this.w * 0.5, this.w * 0.5), this.y + rnd(0, this.h),
        rnd(-10, 10), rnd(-30, -8), 0.5, '#9fffa8', 1.7, -20, true);
    }
    // =====================================================================
    // KINGDOM X'S THREE READS, drawn in world space because every one of
    // them threatens a place the body is not. The house rule is worn the
    // same way the other five wear it: AMBER while it is only a warning,
    // seam-blue once it is real — and the two anchored to the FLOOR are
    // suppressed under G.artProbe with every other ground FX so the bible
    // harness measures feet rather than what is lit under them.
    // ---------------------------------------------------------------------
    // FACET: the strip of floor behind the machine. Drawn at its TRUE extent
    // from the first frame of the coil — dashed amber, brightening with the
    // fill — so the ground it is about to sweep is legible before the body
    // has moved at all. Solid seam-blue only for the fifth of a second it is
    // really there, and frozen where the amber promised it would be.
    if (this.kind === 'crawler' && !this.dead && !G.artProbe
        && (this.facetT > 0 || (this.lanceT || 0) > 0)) {
      const live = (this.lanceT || 0) > 0;
      const fs = live
        ? { x: this.lanceX, y: this.lanceY, w: FACET_REACH, h: this.lanceH }
        : facetStrip(this);
      const k = live ? clamp(this.lanceT / FACET_LIVE, 0, 1) : this.facet0;
      c.save();
      if (!live) {
        c.globalAlpha = 0.16 + k * 0.4;
        c.strokeStyle = TELL_COL; c.lineWidth = 1.4;
        c.setLineDash([4, 6]); c.lineDashOffset = -performance.now() / 45;
        c.beginPath(); c.rect(fs.x, fs.y, fs.w, fs.h); c.stroke();
        c.setLineDash([]);
        // the facet itself, filling on the spine — the second channel, on the
        // body, so the machine that owns its own back is read from its shape
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.35 + k * 0.5;
        c.fillStyle = TELL_COL; c.shadowColor = TELL_COL; c.shadowBlur = 7;
        c.beginPath();
        c.moveTo(cx - 5, this.y + 3);
        c.lineTo(cx, this.y - 1 - k * 4);
        c.lineTo(cx + 5, this.y + 3);
        c.closePath(); c.fill();
        c.shadowBlur = 0;
      } else {
        // the lance: a flat pane of split light lying on the floor it swept,
        // fading out across its own short life
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.5 * k + 0.25;
        const lg = c.createLinearGradient(fs.x, fs.y, fs.x, fs.y + fs.h);
        lg.addColorStop(0, 'rgba(143,232,255,0)');
        lg.addColorStop(1, 'rgba(143,232,255,0.85)');
        c.fillStyle = lg;
        c.fillRect(fs.x, fs.y, fs.w, fs.h);
        c.globalAlpha = 0.6 * k + 0.3;
        c.strokeStyle = '#d6f6ff'; c.lineWidth = 1.5; c.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const lx2 = fs.x + fs.w * (0.12 + i * 0.25);
          c.beginPath();
          c.moveTo(lx2, fs.y + fs.h);
          c.lineTo(lx2 + (i - 1.5) * 2.4, fs.y + fs.h * (0.15 + (1 - k) * 0.35));
          c.stroke();
        }
      }
      c.restore(); c.globalAlpha = 1;
    }
    // ---------------------------------------------------------------------
    // REFRACT: the painted landing spot. This is the whole move — the arc is
    // allowed to lie precisely because the FLOOR does not — so it is lit from
    // the first frame of the crouch, stays lit for the entire flight, and
    // reads at a glance as a place rather than an effect: a caustic ellipse
    // with the crystal's own cross in it, pulsing on its own clock.
    if (this.kind === 'hopper' && !this.dead && !G.artProbe && this.markX != null) {
      const mk = 0.45 + this.bend0 * 0.55;
      const pulse = 0.72 + Math.sin(this.anim * 7) * 0.28;
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.34 * mk * pulse;
      const mg = c.createRadialGradient(this.markX, this.markY - 2, 1, this.markX, this.markY - 2, 30);
      mg.addColorStop(0, '#ffd27a'); mg.addColorStop(1, 'rgba(255,210,122,0)');
      c.fillStyle = mg;
      c.beginPath(); c.ellipse(this.markX, this.markY - 2, 28, 10, 0, 0, 7); c.fill();
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 0.35 + 0.45 * mk;
      c.strokeStyle = TELL_COL; c.lineWidth = 1.6;
      c.setLineDash([5, 5]); c.lineDashOffset = performance.now() / 55;
      c.beginPath(); c.ellipse(this.markX, this.markY - 2, 16 * mk + 6, 6 * mk + 2.5, 0, 0, 7);
      c.stroke(); c.setLineDash([]);
      // the cross: two facet lines through the mark, the picture that says
      // "light landed here" rather than "something is glowing"
      c.globalAlpha = 0.3 + 0.4 * mk;
      c.lineWidth = 1.2; c.lineCap = 'round';
      for (const a of [0.42, -0.42]) {
        c.beginPath();
        c.moveTo(this.markX - Math.cos(a) * 15, this.markY - 2 - Math.sin(a) * 5);
        c.lineTo(this.markX + Math.cos(a) * 15, this.markY - 2 + Math.sin(a) * 5);
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // ---------------------------------------------------------------------
    // GLINT: the splinters hanging where the dive passed. Not a ground FX —
    // the whole point is that they are in the AIR — so no artProbe guard, and
    // no shadow under them either. Amber, hollow and growing while they are
    // arming and cannot touch her; seam-blue, solid and sharp-edged for the
    // beat they can. Two different shapes, not two different brightnesses:
    // the read has to survive being glanced at.
    if (this.kind === 'bat' && this.motes && this.motes.length) {
      c.save();
      for (const g of this.motes) {
        if (g.arm > 0) {
          const k = 1 - clamp(g.arm / GLINT_ARM, 0, 1);
          c.globalAlpha = 0.25 + k * 0.5;
          c.strokeStyle = TELL_COL; c.lineWidth = 1.3;
          c.setLineDash([3, 4]); c.lineDashOffset = -performance.now() / 50;
          c.beginPath(); c.arc(g.x, g.y, GLINT_R * (0.35 + k * 0.65), 0, 7); c.stroke();
          c.setLineDash([]);
          continue;
        }
        const fade = clamp(g.life / 0.3, 0, 1);
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.5 * fade;
        c.fillStyle = '#8fe8ff'; c.shadowColor = '#8fe8ff'; c.shadowBlur = 9;
        c.beginPath();
        for (let i = 0; i < 6; i++) {                 // a six-point splinter
          const a = i * Math.PI / 3 + this.anim * 0.8;
          const r = i % 2 ? GLINT_R * 0.42 : GLINT_R;
          c[i ? 'lineTo' : 'moveTo'](g.x + Math.cos(a) * r, g.y + Math.sin(a) * r);
        }
        c.closePath(); c.fill();
        c.shadowBlur = 0;
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 0.9 * fade;
        c.strokeStyle = '#d6f6ff'; c.lineWidth = 1.1;
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // the rime's circle is the READ, drawn in world space as the TRUE hit
    // shape — a circle on the body's centre, because the snap tests exactly
    // that circle and a floor ellipse would lie about the air. Frost skin,
    // amber at the growing edge (a warning is amber everywhere in this game);
    // danger red only for the one beat the circle is real (the registry's
    // area-denial hue, worn at the moment the area denies)
    if (this.kind === 'rime' && !this.dead && ((this.ringR || 0) > 2 || (this.snapT || 0) > 0)) {
      const ry = this.y + this.h / 2;
      c.save();
      if ((this.ringR || 0) > 2) {
        const r = this.ringR;
        const held = r >= (this.ringMax || 120) - 1;     // the edge has arrived
        c.globalCompositeOperation = 'lighter';
        // the cold filling the circle, thin — presence, not opacity
        const fg = c.createRadialGradient(cx, ry, r * 0.3, cx, ry, r);
        fg.addColorStop(0, 'rgba(168,228,244,0)');
        fg.addColorStop(1, 'rgba(168,228,244,0.16)');
        c.fillStyle = fg;
        c.beginPath(); c.arc(cx, ry, r, 0, 7); c.fill();
        // the boundary itself: frost line under an amber dashed rim — the
        // same amber the body wears, because they are the same warning
        c.strokeStyle = 'rgba(230,251,255,0.55)'; c.lineWidth = 2;
        c.beginPath(); c.arc(cx, ry, r, 0, 7); c.stroke();
        c.strokeStyle = TELL_COL; c.lineWidth = held ? 2.4 : 1.6;
        c.globalAlpha = held ? 0.8 + Math.sin(this.anim * 26) * 0.2 : 0.55;
        c.setLineDash([6, 6]); c.lineDashOffset = -performance.now() / 40;
        c.beginPath(); c.arc(cx, ry, r, 0, 7); c.stroke(); c.setLineDash([]);
      }
      if ((this.snapT || 0) > 0) {
        // the snap: the circle is REAL for one flash, then it is gone
        const a = clamp(this.snapT / 0.22, 0, 1), r = this.snapR || 0;
        c.globalCompositeOperation = 'lighter';
        const sg = c.createRadialGradient(cx, ry, 2, cx, ry, r);
        sg.addColorStop(0, 'rgba(230,251,255,' + 0.5 * a + ')');
        sg.addColorStop(0.75, 'rgba(255,95,109,' + 0.3 * a + ')');
        sg.addColorStop(1, 'rgba(255,95,109,' + 0.45 * a + ')');
        c.fillStyle = sg;
        c.beginPath(); c.arc(cx, ry, r, 0, 7); c.fill();
        c.strokeStyle = '#ff5f6d'; c.globalAlpha = a; c.lineWidth = 2.6;
        c.beginPath(); c.arc(cx, ry, r, 0, 7); c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // KINGDOM D'S TWO INSTRUMENTS, drawn in world space for the same reason
    // the coil's circle is: they are not on the machine, they are on the
    // FLOOR, and the floor is the thing she has to answer. Both are drawn
    // even while their owner is dark or staggered — a record does not stop
    // being a record because the machine that filed it is down.
    if (!this.dead) { drawRimeCard(c, this); drawBlot(c, this); }
    // CROSSREF: the sweep going out, and the mark it leaves on whoever it
    // reached. Two channels, because a move that changes the room and shows
    // nothing is a move she cannot read.
    if (!this.dead && (this.refT || 0) > 0) {
      const k = 1 - clamp(this.refT / CROSSREF_TELL, 0, 1);
      c.save();
      c.globalAlpha = 0.5 * (1 - k * 0.5);
      c.strokeStyle = TELL_COL; c.lineWidth = 2 - k;
      c.setLineDash([3, 9]); c.lineDashOffset = -performance.now() / 30;
      c.beginPath(); c.arc(cx, this.y + this.h * 0.4, 18 + k * (CROSSREF_R * 0.6), 0, 7); c.stroke();
      c.setLineDash([]);
      // the drawer edge lifting on the body: the sweep has a source
      c.globalAlpha = 0.6 + Math.sin(this.anim * 24) * 0.3;
      c.strokeStyle = TELL_COL; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx - 8, this.y - 3 - k * 4); c.lineTo(cx + 8, this.y - 3 - k * 4); c.stroke();
      c.restore(); c.globalAlpha = 1;
    }
    if (!this.dead && (this.refd || 0) > 0) {
      // FILED: a pale index tick over a machine the sweep just woke
      const a = clamp(this.refd / 0.9, 0, 1);
      c.save();
      c.globalAlpha = 0.85 * a;
      c.strokeStyle = '#cfe9ff'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(cx - 4, this.y - 11); c.lineTo(cx + 4, this.y - 11);
      c.moveTo(cx - 4, this.y - 8); c.lineTo(cx + 2, this.y - 8); c.stroke();
      c.restore(); c.globalAlpha = 1;
    }
    // the snare's tendril is the READ, drawn in world space because the line
    // it threatens runs from the body to HER. Through the tell it stretches
    // out and hovers (amber — a warning is amber everywhere in this game,
    // and the reach boundary is dashed at the told radius so the latch
    // circle never lies); through the reel it is taut and infection-red —
    // the registry's danger hue, worn at the moment the line is real
    if (this.kind === 'snare' && !this.dead
        && ((this.crouchT || 0) > 0 || (this.reelT || 0) > 0)) {
      const sy = this.y + this.h * 0.28;
      const tpx = player ? player.x + player.w / 2 : cx;
      const tpy = player ? player.y + player.h / 2 : sy;
      c.save();
      if ((this.crouchT || 0) > 0) {
        const k = 1 - clamp(this.crouchT / TELL_HEAVY, 0, 1);
        const r = this.reachR || 150;
        // the told reach: a dim dashed arc at the latch radius — the honest
        // boundary, like the rime's held ring, drawn low so it reads as
        // ground the line can claim
        c.globalAlpha = 0.16 + k * 0.3;
        c.strokeStyle = TELL_COL; c.lineWidth = 1.6;
        c.setLineDash([5, 7]); c.lineDashOffset = -performance.now() / 50;
        c.beginPath(); c.arc(cx, sy, r, 0, 7); c.stroke(); c.setLineDash([]);
        // the tendril, growing toward her across the whole tell and hovering
        // just short — when it can touch the drawing of you, it can take you
        const gk = Math.min(1, k * 1.25);
        const ex = lerp(cx, tpx, gk * 0.86), ey = lerp(sy, tpy, gk * 0.86);
        c.globalAlpha = 0.35 + k * 0.45;
        c.strokeStyle = TELL_COL; c.lineWidth = 2.6 - k * 0.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, sy);
        c.quadraticCurveTo(lerp(cx, ex, 0.5), Math.min(sy, ey) - 26 - k * 10, ex, ey);
        c.stroke();
        // the open hook at its tip, quickening on the body's own pulse
        c.globalAlpha = 0.5 + Math.sin(this.anim * (14 + k * 22)) * 0.3;
        c.fillStyle = TELL_COL; c.shadowColor = TELL_COL; c.shadowBlur = 9;
        c.beginPath(); c.arc(ex, ey, 2.2 + k * 1.8, 0, 7); c.fill();
        c.shadowBlur = 0;
      } else {
        // LATCHED: the line is real — taut, red, vibrating with the reel
        const jit = Math.sin(this.anim * 46) * 2.2;
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.7;
        c.strokeStyle = '#ff4d4d'; c.lineWidth = 2.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, sy);
        c.quadraticCurveTo(lerp(cx, tpx, 0.5), lerp(sy, tpy, 0.5) + jit, tpx, tpy);
        c.stroke();
        c.globalAlpha = 0.35;
        c.strokeStyle = '#ff9a9a'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(cx, sy);
        c.quadraticCurveTo(lerp(cx, tpx, 0.5), lerp(sy, tpy, 0.5) - jit, tpx, tpy);
        c.stroke();
      }
      c.restore(); c.globalAlpha = 1;
    }
    // EVERY WIND-UP WEARS THE SAME COLOUR (drawEnemyTell, below the class)
    drawEnemyTell(c, this, cx);
    // the pack's body is already down (above); nothing below is its body
    if (beastBody) return;
    // a walker on a FILMED STRIDE draws that instead (ART_QUEUE §2cc-iv/v);
    // the turntable below keeps everything the strip is not — turns, tells,
    // the drip, the shed plate
    if (drawRosterWalk(c, this, cx)) return;
    // Pre-rendered 3D turnaround. Selected by angle, never mirrored, so the baked
    // key light stays on the correct side as the machine turns.
    if (drawAtlas(c, this.kind, this.faceVis, cx, this.y + this.h, this.h, {
          flash: this.hurtT > 0 ? 1 : 0,
          charm: this.hypnoT > 0 ? 1 : 0,
          grounded: this.kind !== 'flier',
          t: this.anim, vx: this.vx, vy: this.vy,
          mode: { guard: 'walk', blob: 'pulse', flier: 'hover', turret: 'breathe' }[this.kind] || 'breathe',
          // the drip tell, handed to the puppet: the authored sheet has one
          // pose, so the gathering and the release have to be deformation
          sag: this.drip0 || 0, reb: (this.blobReb || 0) / BLOB_REB,
          yawScan: enemyYaw(this),
          // the gait's clock is the floor it has covered (moveEnt's walkD),
          // and the state it is in has a pose of its own (enemyAtlasPose)
          dist: (this.walkD || 0) / (this.sizeK || 1),   // (a bigger body's stride, as drawRosterWalk)
          pose: enemyAtlasPose(this),
        })) return;
    c.save();
    if (this.hurtT > 0) { c.globalAlpha = 0.6; }
    c.translate(cx, cy);
    // virus glitch — the infection makes the body stutter
    if (chance(0.04)) c.translate(rnd(-1.5, 1.5), rnd(-1.5, 1.5));
    const flip = flipS;
    c.scale(flip, 1);
    // always-on RED eyes: the infection marker — friendlies never have these
    // one recessed sensor, not two flat red squares. A charmed mimic goes cyan,
    // because the Song has quieted its orders for a moment.
    const eyes = (x, y, s) => {
      const st = this.hypnoT > 0 ? 'alert' : (this.stagT > 0 ? 'overdrive' : 'locked');
      drawSensor(c, x + s * 0.9, y + s * 0.6, s * 0.62, st, this.anim);
      infEyeMark(c, x + s * 0.9, y + s * 0.6);
    };
    // shaded metal body gradient (top-lit → dark belly) for dimensionality
    const eg = c.createLinearGradient(0, -12, 0, 14);
    eg.addColorStop(0, '#616e82'); eg.addColorStop(0.55, '#454f60'); eg.addColorStop(1, '#28303c');
    // ---- one faction, five species ------------------------------------------
    // These are 26-34px tall in play, so they are designed AT that size: the
    // silhouette carries the recognition and detail is spent only where it
    // separates one machine from another. Each still reads as the job it used to
    // do (STORY.md: a mimic keeps its work, it only stops caring what the work
    // does to you), and each owns a distinct base geometry so no two share an
    // outline: blob = sagging dome, flier = pure circle, turret = rooted
    // trapezoid. (The crawler's wedge and the hopper's teardrop are gone: those
    // two are always the pack or the cheetah line now, never a procedural body.)
    const EL = (typeof ELEM !== 'undefined' && typeof MIMIC_EL !== 'undefined' && ELEM[MIMIC_EL[this.kind]]) || { col: '#8aa2b5', glow: '#cfe3ef' };
    // Derived from the NULL-SEEKER DRILLER that rules Zone A: the minions are
    // built out of the same materials as the boss, so a room reads as one family.
    // Ceramic is the armour, steel the frame, bronze the joints — and each part
    // gets its own light axis instead of one gradient over everything.
    const plate = (path, y0, y1, k) => { c.fillStyle = ramp(c, MAT.ceramic, -8, y0, 8, y1, k); path(); c.fill(); };
    const frame = (path, y0, y1, k) => { c.fillStyle = ramp(c, MAT.steel, -8, y0, 8, y1, k); path(); c.fill(); };
    const joint = (jx, jy, jr) => {
      c.fillStyle = ramp(c, MAT.bronze, jx - jr, jy - jr, jx + jr, jy + jr);
      c.beginPath(); c.arc(jx, jy, jr, 0, 7); c.fill();
      occl(c, jx, jy + jr * 0.6, jr * 1.4, jr * 0.8, 0.4);
    };
    const seam = (x0, y0, x1, y1, a) => {   // additive panel line, never black
      c.strokeStyle = 'rgba(190,214,235,' + (a || 0.22) + ')'; c.lineWidth = 0.7;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    };
    const accent = (fn, glow) => {          // element tell: material, not eyes
      c.fillStyle = EL.col;
      if (glow) { c.shadowColor = EL.col; c.shadowBlur = 5; }
      fn(); c.shadowBlur = 0;
    };
    switch (this.kind) {
      case 'blob': {
        // BRUT — foundry spillage that cooled into something with legs. The only
        // asymmetric mimic: it sags, and it has three stubby legs, not four.
        const ph = this.anim * 5;
        const pulse = 0.55 + Math.sin(ph) * 0.45;
        // THE TELL IS THE SHAPE. sag rises through the third of a second before
        // it drips; reb is the flat rebound after the drop lets go. Both move
        // the OUTLINE — a body of melt has no other way to mean anything, and a
        // tell drawn in interior colour is a tell nobody sees at speed.
        const sag = this.drip0 || 0, reb = (this.blobReb || 0) / BLOB_REB;
        const wide = 1 + reb * 0.16 - sag * 0.07;          // squash-and-stretch
        const tall = 1 - reb * 0.20 + sag * 0.06;
        const belly = sag * 5.5;                           // how far the gut hangs
        c.save(); c.scale(wide, tall);
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 2.4; c.lineCap = 'round';
        for (const [lx, lp] of [[-8, 0], [-1, 2.1], [7.5, 4.2]]) {
          const lift = Math.max(0, Math.sin(ph * 1.6 + lp)) * 1.4;
          // the legs SPLAY when it braces to drip and buckle on the rebound —
          // three 2 px lines that move 1.4 px are why this used to read as a
          // photograph of an enemy rather than an enemy
          c.beginPath(); c.moveTo(lx, 6);
          c.lineTo(lx + 0.6 + Math.sign(lx || 1) * (sag * 3.4 + reb * 1.6), 11 - lift - reb * 2.6 + sag * 1.2);
          c.stroke();
        }
        // the mass: wide, low, and deliberately lopsided — and now its floor
        // sags with the weight it is about to lose
        plate(() => {
          c.beginPath(); c.moveTo(-16, 6);
          c.bezierCurveTo(-17, -4, -9, -11, 1, -11);
          c.bezierCurveTo(10, -11, 16, -6, 15, 1);
          c.bezierCurveTo(14.4, 5, 12, 7, 8, 7 + belly * 0.5);
          c.bezierCurveTo(4, 9 + belly, -12, 9 + belly * 0.8, -16, 6);
          c.closePath();
        }, -12, 8);
        // ...and the pendant it hangs before it lets go: a real lobe of the
        // body, filled with the body's own ramp, so the silhouette grows a
        // teardrop rather than the crust merely brightening
        if (sag > 0.05) {
          const r = 1.4 + sag * 3.6, dy = 7 + belly * 0.9 + sag * 2.2;
          plate(() => {
            c.beginPath(); c.moveTo(-2.6 - r * 0.5, 6 + belly * 0.7);
            c.quadraticCurveTo(-1, dy + r, 0.4, dy + r * 1.35);
            c.quadraticCurveTo(1.8, dy + r, 2.6 + r * 0.5, 6 + belly * 0.7);
            c.closePath();
          }, 4, dy + r * 1.4);
        }
        // molten underglow first — the heat is INSIDE, the crust sits over it
        c.save(); c.globalAlpha = 0.5 + pulse * 0.3;
        const ug = c.createRadialGradient(-1, 3, 1, -1, 3, 15);
        ug.addColorStop(0, EL.col); ug.addColorStop(1, 'rgba(255,122,52,0)');
        c.fillStyle = ug; c.beginPath(); c.ellipse(-1, 3, 14, 6, 0, 0, 7); c.fill();
        c.restore();
        // cooled crust: several DARK irregular plates, so the gaps between them
        // are what glows. Plates lighter than the body read as planks taped on.
        c.fillStyle = MAT.steel.deep;
        const crust = [
          [[-14, 3], [-11, -5], [-4, -8], [-3, -1], [-8, 4]],
          [[-1.5, -9], [5, -9.5], [7, -3.5], [0.5, -2.5]],
          [[8.5, -6], [14, -2], [13, 3], [8, 2]],
          [[-2, 0], [6, -1], [7.5, 5], [-1, 6]],
        ];
        for (const poly of crust) {
          c.beginPath(); poly.forEach((pt, i) => i ? c.lineTo(pt[0], pt[1]) : c.moveTo(pt[0], pt[1]));
          c.closePath(); c.fill();
        }
        // a few short hot flecks where the crust has not closed
        c.save(); c.globalAlpha = pulse;
        c.fillStyle = '#ffd9a0'; c.shadowColor = EL.col; c.shadowBlur = 4;
        c.fillRect(-3.4, -6, 0.9, 2.2); c.fillRect(7.4, -2.6, 0.8, 2.6);
        c.fillRect(-1.2, 5.4, 2.4, 0.8);
        c.shadowBlur = 0; c.restore();
        eyes(-3, -6, 2.2);
        c.restore();                                    // the squash transform
        break;
      }
      case 'flier': {
        // OKK — a survey lens that never landed. The lens IS the big shape, and
        // it is the only mimic with a single eye, so it never reads as the others.
        const ph = this.anim * 6, bob = Math.sin(ph) * 0.8;
        c.save(); c.translate(0, bob);
        // housing ring behind the lens
        c.strokeStyle = ramp(c, MAT.bronze, -10, -10, 10, 10); c.lineWidth = 2.4;
        c.beginPath(); c.arc(0, 0, 10.5, 0, 7); c.stroke();
        c.strokeStyle = MAT.steel.mid; c.lineWidth = 1;
        for (let i = 0; i < 3; i++) {                    // mounting struts
          const a = ph * 0.6 + i / 3 * Math.PI * 2;
          c.beginPath(); c.moveTo(Math.cos(a) * 6.5, Math.sin(a) * 6.5);
          c.lineTo(Math.cos(a) * 10.5, Math.sin(a) * 10.5); c.stroke();
        }
        // the lens body
        plate(() => { c.beginPath(); c.arc(0, 0, 7, 0, 7); c.closePath(); }, -8, 7);
        // single red iris — infection marker, one not two
        drawSensor(c, -1.2, 0, 2.5, this.hypnoT > 0 ? 'alert' : 'locked', this.anim);
        c.fillStyle = 'rgba(255,255,255,0.4)';   // specular, so the lens reads as glass
        c.beginPath(); c.ellipse(-3.4, -2.4, 1.8, 1, -0.5, 0, 7); c.fill();
        // arc emitters underneath
        accent(() => {
          for (const ex of [-5, 5]) { c.beginPath(); c.arc(ex, 8.4, 1.3, 0, 7); c.fill(); }
        }, true);
        c.strokeStyle = MAT.bronze.mid; c.lineWidth = 1;
        c.beginPath(); c.moveTo(0, -10.5); c.lineTo(0.6, -14); c.stroke();
        c.restore();
        break;
      }
      case 'surge': {
        // BRYT — a line breaker that kept its rail and lost its manners. Base
        // geometry no other mimic owns: a low HORIZONTAL DRUM with insulator
        // fins on its back — no legs (blob has legs), no barrel (that is the
        // turret), no wedge (the crawler's). Engine-drawn stand-in; authored
        // plates are queued (ART_QUEUE §2i) per the four-class art bible.
        const tell = (this.crouchT || 0) > 0;
        const vented = (this.windedT || 0) > 0;
        const k2 = tell ? 1 - clamp(this.crouchT / TELL_SWIPE, 0, 1) : 0;
        const hum = Math.sin(this.anim * (tell ? 26 : 7)) * (tell ? 1.2 : 0.4);
        // THE AUTHORED BREAKER (§2i): three plates on the reads the fallback
        // teaches — latched flat, fins flared, vents fallen open. The engine
        // drum below stays the stand-in while a plate is in flight.
        {
          const bp = vented ? 'breakerVented' : tell ? 'breakerTell' : 'breakerRest';
          c.save(); c.scale(1 / flip, 1);       // symmetric machine, never flips
          const bDrew = typeof drawPlateAnchored === 'function' &&
            drawPlateAnchored(c, bp, 0, this.h / 2, this.h * (tell ? 1.35 : 1.1), false, true);
          c.restore();
          if (bDrew) break;
        }
        // symmetric machine: undo the flip so it never appears to jump sides
        c.save(); c.scale(1 / flip, 1);
        // cable stubs arcing into the rail on both sides — it is PLUMBED in
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 2.2; c.lineCap = 'round';
        for (const s of [-1, 1]) {
          c.beginPath(); c.moveTo(s * 11, 6);
          c.quadraticCurveTo(s * 17, 7, s * 19, 12); c.stroke();
        }
        // the mount saddle it is bolted to
        frame(() => { c.beginPath(); c.moveTo(-13, 12); c.lineTo(-11, 7); c.lineTo(11, 7); c.lineTo(13, 12); c.closePath(); }, 6, 12);
        for (const bx of [-9, 9]) joint(bx, 10.4, 1.5);
        // the drum — lifts a little as it charges, sags a little vented
        const lift = tell ? -k2 * 2.5 : vented ? 1.2 : 0;
        c.save(); c.translate(hum * 0.4, lift);
        plate(() => { c.beginPath(); c.ellipse(0, 0, 13, 8.5, 0, 0, 7); c.closePath(); }, -9, 9);
        seam(-11, -2.5, 11, -2.5, 0.2);
        // end caps
        c.fillStyle = ramp(c, MAT.bronze, -14, -4, -10, 4);
        c.beginPath(); c.ellipse(-11.4, 0, 2.6, 6.8, 0, 0, 7); c.fill();
        c.beginPath(); c.ellipse(11.4, 0, 2.6, 6.8, 0, 0, 7); c.fill();
        // insulator fins: folded flat at rest, FLARED through the charge,
        // drooped when vented — the silhouette IS the state (art bible §3.3)
        const flare = tell ? 0.55 + k2 * 0.75 : vented ? 0.12 : 0.3;
        for (const [fx, fs] of [[-6, -0.25], [0, 0], [6, 0.25]]) {
          c.save(); c.translate(fx, -7); c.rotate(fs * (1 - flare));
          plate(() => {
            c.beginPath(); c.moveTo(-2.6, 0);
            c.lineTo(-1.6, -3 - flare * 6.5); c.lineTo(1.6, -3 - flare * 6.5);
            c.lineTo(2.6, 0); c.closePath();
          }, -10 - flare * 6, -6);
          c.restore();
        }
        // the charge window: dull at rest, hot through the tell, dark vented —
        // plus open side vents while it is spent, so the window reads
        c.save();
        c.globalAlpha = vented ? 0.35 : 0.75 + k2 * 0.25;
        accent(() => { c.beginPath(); c.ellipse(0, 1.5, 5 + k2 * 1.5, 3 + k2, 0, 0, 7); c.fill(); }, tell);
        c.restore();
        if (vented) {
          c.fillStyle = '#1a222c';
          for (const s of [-1, 1]) c.fillRect(s * 8 - 2, -1, 4, 5.5);
          c.save(); c.globalAlpha = 0.4 + Math.sin(this.anim * 9) * 0.2;
          c.fillStyle = '#ff9a6a';
          for (const s of [-1, 1]) c.fillRect(s * 8 - 1.2, 0, 2.4, 3.6);
          c.restore();
        }
        eyes(-3, -5.5, 1.9);
        c.restore();   // drum lift
        c.restore();   // the un-flip
        break;
      }
      case 'kiln': {
        // GLOD — a casting pot that never stopped being fed. Base geometry no
        // other mimic owns: a squat VERTICAL CRUCIBLE with a flared mouth and
        // three damper petals on the rim — no legs (blob), no horizontal drum
        // (the breaker), no barrel (the turret), no wedge (the crawler).
        // Engine-drawn stand-in; authored plates are queued (ART_QUEUE §2l)
        // per the four-class art bible.
        const tell = (this.crouchT || 0) > 0;
        const blowing = (this.plumeT || 0) > 0;
        const spent = (this.windedT || 0) > 0;
        const k2 = tell ? 1 - clamp(this.crouchT / TELL_SWIPE, 0, 1) : 0;
        const shiver = blowing ? Math.sin(this.anim * 40) * 1.1 : tell ? Math.sin(this.anim * 24) * k2 * 0.8 : 0;
        // PLATE FIRST (ART_QUEUE §2l/§2n/§2p). Three states, three
        // silhouettes: at rest, the tell, and spent. The engine drawing
        // below stays the loading fallback, exactly as the breaker does.
        {
          const pk = spent ? 'kilnSpent' : tell ? 'kilnTell' : 'kilnRest';
          c.save(); c.scale(1 / flip, 1);   // symmetric machine, never flips
          const drew = typeof drawPlateAnchored === 'function' &&
            drawPlateAnchored(c, pk, 0, this.h / 2, this.h * (tell ? 1.35 : 1.1), false, true);
          c.restore();
          if (drew) break;
        }
        // symmetric machine: undo the flip so it never appears to jump sides
        c.save(); c.scale(1 / flip, 1);
        // feed pipes arcing into the floor on both sides — it is PLUMBED in
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 2.4; c.lineCap = 'round';
        for (const s of [-1, 1]) {
          c.beginPath(); c.moveTo(s * 10, 8);
          c.quadraticCurveTo(s * 17, 9, s * 19, 13); c.stroke();
        }
        // the slag skirt it sits in — cooled spillage, never a square plinth
        frame(() => {
          c.beginPath(); c.moveTo(-14, 13);
          c.quadraticCurveTo(-11, 7, -6, 8.5);
          c.quadraticCurveTo(0, 6.5, 6, 8.5);
          c.quadraticCurveTo(11, 7, 14, 13);
          c.closePath();
        }, 7, 13);
        for (const bx of [-8, 8]) joint(bx, 11.5, 1.4);
        // the pot — swells a little as it charges, sags a little spent
        const sag = spent ? 1.2 : 0;
        c.save(); c.translate(shiver, sag);
        plate(() => {
          c.beginPath();
          c.moveTo(-9, -8);                          // the flared mouth lip
          c.quadraticCurveTo(-13, -4, -11.5, 2);     // belly out
          c.quadraticCurveTo(-10, 8, 0, 9);
          c.quadraticCurveTo(10, 8, 11.5, 2);
          c.quadraticCurveTo(13, -4, 9, -8);
          c.quadraticCurveTo(0, -10, -9, -8);        // no straight rim
          c.closePath();
        }, -9, 9);
        seam(-10, 1, 10, 1, 0.2);
        // bronze mouth collar
        c.strokeStyle = ramp(c, MAT.bronze, -10, -10, 10, -6);
        c.lineWidth = 2.2;
        c.beginPath(); c.ellipse(0, -8, 9.6, 2.6, 0, 0, 7); c.stroke();
        // damper petals: folded over the mouth at rest, HINGED OPEN through
        // the charge, hanging wide and drooped when spent — the silhouette IS
        // the state (art bible §3.3)
        const open = tell ? 0.35 + k2 * 1.15 : blowing ? 1.6 : spent ? 1.85 : 0.25;
        for (const [px2, s] of [[-6, -1], [0, 0], [6, 1]]) {
          c.save(); c.translate(px2, -8.5);
          if (s) c.rotate(s * open);                 // side petals hinge out
          else c.translate(0, -open * 2.2);          // the middle petal lifts
          plate(() => {
            c.beginPath(); c.moveTo(-3, 0);
            c.quadraticCurveTo(0, -4.5 - open * 2.4, 3, 0);
            c.closePath();
          }, -13 - open * 3, -8);
          c.restore();
        }
        // the throat: dull embers at rest, white through the charge and the
        // blow, dead dark when spent — plus fallen-open side grates while it
        // is spent, so the window reads across the room
        c.save();
        c.globalAlpha = spent ? 0.22 : blowing ? 1 : 0.6 + k2 * 0.4;
        accent(() => { c.beginPath(); c.ellipse(0, -7.5, 5.5 + k2 * 2, 2 + k2, 0, 0, 7); c.fill(); }, tell || blowing);
        c.restore();
        if (spent) {
          c.fillStyle = '#1a222c';
          for (const s of [-1, 1]) c.fillRect(s * 8.5 - 2, 0, 4, 6);
          c.save(); c.globalAlpha = 0.4 + Math.sin(this.anim * 9) * 0.2;
          c.fillStyle = '#ff9a6a';
          for (const s of [-1, 1]) c.fillRect(s * 8.5 - 1.2, 1, 2.4, 4);
          c.restore();
        } else if (!blowing && chance(0.06)) {
          // idle breath: one ember slipping the dampers now and then
          addPart(cx + rnd(-3, 3), this.y - 2, rnd(-8, 8), rnd(-40, -20), 0.5, '#ff9430', 1.6, -30, true);
        }
        eyes(-4, 2.5, 1.8);
        c.restore();   // pot shiver/sag
        c.restore();   // the un-flip
        break;
      }
      case 'rime': {
        // RIM — an archive climate unit that never stopped chilling. Base
        // geometry no other mimic owns: a WAISTED CONDENSER BOBBIN — two
        // lobes and a pinched middle, wrapped in a cooling coil — no legs
        // (blob), no horizontal drum (the breaker), no flared crucible mouth
        // (the kiln), no barrel (the turret), no wedge (the crawler).
        // Engine-drawn stand-in; authored plates are queued (ART_QUEUE §2n)
        // per the four-class art bible.
        const tell = (this.crouchT || 0) > 0;
        const dark = (this.windedT || 0) > 0;
        const k2 = tell ? 1 - clamp(this.crouchT / TELL_HEAVY, 0, 1) : 0;
        const shiver = tell ? Math.sin(this.anim * 30) * k2 * 1.1 : 0;
        // PLATE FIRST (ART_QUEUE §2l/§2n/§2p). Three states, three
        // silhouettes: at rest, the tell, and spent. The engine drawing
        // below stays the loading fallback, exactly as the breaker does.
        {
          const pk = dark ? 'rimeDark' : tell ? 'rimeTell' : 'rimeRest';
          c.save(); c.scale(1 / flip, 1);   // symmetric machine, never flips
          const drew = typeof drawPlateAnchored === 'function' &&
            drawPlateAnchored(c, pk, 0, this.h / 2, this.h * (tell ? 1.35 : 1.1), false, true);
          c.restore();
          if (drew) break;
        }
        // symmetric machine: undo the flip so it never appears to jump sides
        c.save(); c.scale(1 / flip, 1);
        // feed lines arcing into the floor both sides — it is PLUMBED into
        // the stacks' chiller loop
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 2.2; c.lineCap = 'round';
        for (const s of [-1, 1]) {
          c.beginPath(); c.moveTo(s * 9, 9);
          c.quadraticCurveTo(s * 16, 10, s * 18, 13); c.stroke();
        }
        // the hoar skirt it stands in — frost crust, never a square plinth
        frame(() => {
          c.beginPath(); c.moveTo(-13, 13);
          c.quadraticCurveTo(-10, 8, -5, 9.5);
          c.quadraticCurveTo(0, 7.5, 5, 9.5);
          c.quadraticCurveTo(10, 8, 13, 13);
          c.closePath();
        }, 8, 13);
        for (const bx of [-7, 7]) joint(bx, 11.5, 1.4);
        // the bobbin — lifts a hair as it charges, slumps a hair when dark
        const sag = dark ? 1.1 : tell ? -k2 * 1.6 : 0;
        c.save(); c.translate(shiver, sag);
        plate(() => {
          c.beginPath();
          c.moveTo(-8, -10);                          // upper lobe
          c.quadraticCurveTo(-11.5, -6, -9, -1.5);
          c.quadraticCurveTo(-5.5, 0.5, -9.5, 3);     // the pinched waist
          c.quadraticCurveTo(-12, 7.5, -7, 9.5);      // lower lobe
          c.quadraticCurveTo(0, 11, 7, 9.5);
          c.quadraticCurveTo(12, 7.5, 9.5, 3);
          c.quadraticCurveTo(5.5, 0.5, 9, -1.5);
          c.quadraticCurveTo(11.5, -6, 8, -10);
          c.quadraticCurveTo(0, -12, -8, -10);        // no straight shoulder
          c.closePath();
        }, -11, 10);
        // the cooling coil wrapped around the waist — bronze, three sagging turns
        c.strokeStyle = ramp(c, MAT.bronze, -8, 0, 8, 5); c.lineWidth = 1.8; c.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.moveTo(-8.5 + i * 0.7, 0.4 + i * 2.1);
          c.quadraticCurveTo(0, 2.6 + i * 2.1, 8.5 - i * 0.7, 0.2 + i * 2.1);
          c.stroke();
        }
        seam(-7, -8, 7, -8, 0.2);
        // the frost crown around the upper collar: laid low at rest, EXTENDED
        // through the charge, snapped drooping when it is dark — the
        // silhouette IS the state (art bible §3.3)
        const ext = tell ? 0.4 + k2 * 1.2 : dark ? 0.08 : 0.3;
        for (const [nx, s] of [[-5.5, -1], [0, 0], [5.5, 1]]) {
          c.save(); c.translate(nx, -9.5);
          if (dark) c.rotate(s * 1.9 + (s === 0 ? 0.5 : 0));   // snapped over
          else c.rotate(s * (0.6 - ext * 0.35));               // fanning upright
          plate(() => {
            c.beginPath(); c.moveTo(-2.2, 0);
            c.lineTo(-0.7, -3 - ext * 7); c.lineTo(0.7, -3 - ext * 7);
            c.lineTo(2.2, 0); c.closePath();
          }, -12 - ext * 6, -9);
          c.restore();
        }
        // the cold core in the upper lobe: a dull pulse at rest, white-bright
        // through the charge, DEAD DARK for the whole window — plus fallen-
        // open frost vents while it is dark, so the window reads across a room
        c.save();
        c.globalAlpha = dark ? 0.12 : tell ? 0.75 + k2 * 0.25 : 0.45 + Math.sin(this.anim * 2.2) * 0.15;
        accent(() => { c.beginPath(); c.ellipse(0, -5.5, 4.5 + k2 * 2, 3.4 + k2, 0, 0, 7); c.fill(); }, tell);
        c.restore();
        if (dark) {
          c.fillStyle = '#131c26';
          for (const s of [-1, 1]) c.fillRect(s * 7.5 - 2, 2, 4, 6);
          c.save(); c.globalAlpha = 0.35 + Math.sin(this.anim * 9) * 0.15;
          c.fillStyle = '#a8e4f4';
          for (const s of [-1, 1]) c.fillRect(s * 7.5 - 1.2, 3, 2.4, 4.4);
          c.restore();
        } else if (!tell && chance(0.05)) {
          // idle breath: cold FALLS — one frost mote slipping off the crown
          addPart(cx + rnd(-4, 4), this.y + 2, rnd(-6, 6), rnd(8, 26), 0.6, '#bfeaff', 1.5, 30, true);
        }
        eyes(-3, -3, 1.8);
        c.restore();   // bobbin shiver/sag
        c.restore();   // the un-flip
        break;
      }
      case 'snare': {
        // KNOT — a nest polyp that grew around a maintenance node and kept
        // its grip. Base geometry no other mimic owns: a ROOTED TEARDROP
        // BULB under an open thorn maw — no legs (blob), no horizontal drum
        // (the breaker), no flared crucible mouth (the kiln: its mouth is a
        // machine part; this is a mouth), no waisted bobbin (the rime), no
        // barrel (the turret), no wedge (the crawler). Engine-drawn
        // stand-in; authored plates are queued (ART_QUEUE §2p) per the
        // four-class art bible.
        const tell = (this.crouchT || 0) > 0;
        const reel = (this.reelT || 0) > 0;
        const limp = (this.windedT || 0) > 0;
        const k2 = tell ? 1 - clamp(this.crouchT / TELL_HEAVY, 0, 1) : 0;
        // the heartbeat: the broadcast's own ~0.9 Hz, racing when the line
        // is real — the one machine in the game that pulses like its boss
        const beat = limp ? 0 : (Math.sin(this.anim * (reel ? 11 : 5.65)) + 1) / 2;
        // PLATE FIRST (ART_QUEUE §2l/§2n/§2p). Three states, three
        // silhouettes: at rest, the tell, and spent. The engine drawing
        // below stays the loading fallback, exactly as the breaker does.
        {
          const pk = limp ? 'snareLimp' : tell ? 'snareTell' : 'snareRest';
          c.save(); c.scale(1 / flip, 1);   // symmetric machine, never flips
          const drew = typeof drawPlateAnchored === 'function' &&
            drawPlateAnchored(c, pk, 0, this.h / 2, this.h * (tell ? 1.4 : 1.1), false, true);
          c.restore();
          if (drew) break;
        }
        // symmetric machine: undo the flip, then LEAN toward the target —
        // the body aims where the tendril goes, so the read has a direction
        // without a wedge lying about one
        const twd = (typeof player !== 'undefined' && player)
          ? (Math.sign(player.x + player.w / 2 - (this.x + this.w / 2)) || 1) : 1;
        c.save(); c.scale(1 / flip, 1);
        // the holdfast: root-tendrils splayed into the floor — it GREW here
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 2.4; c.lineCap = 'round';
        for (const [rx, ry2] of [[-11, 13], [-5, 13.5], [6, 13.5], [12, 13]]) {
          c.beginPath(); c.moveTo(rx * 0.35, 8);
          c.quadraticCurveTo(rx * 0.8, 10.5, rx, ry2); c.stroke();
        }
        c.save();
        c.translate(twd * (tell ? k2 * 2.2 : reel ? 2.2 : 0), limp ? 1.6 : -beat * 1.1);
        if (limp) c.rotate(twd * 0.14);              // sagged off its rooting
        // the bulb: a woven teardrop, fuller on one side — tissue, not turning
        plate(() => {
          c.beginPath();
          c.moveTo(-3, -11);
          c.quadraticCurveTo(-9.5, -8.5, -10.5, -1);
          c.quadraticCurveTo(-11.5, 6.5, -6, 9.5);
          c.quadraticCurveTo(0, 11.5, 6.5, 9);
          c.quadraticCurveTo(11.5, 6, 10, -1.5);
          c.quadraticCurveTo(9, -8, 3.5, -10.5);
          c.quadraticCurveTo(0, -12, -3, -11);
          c.closePath();
        }, -11, 10);
        // the winding strands: dead cable-tissue wrapped over the weave —
        // bronze, sagging, never a clean hoop
        c.strokeStyle = ramp(c, MAT.bronze, -9, -2, 9, 8); c.lineWidth = 1.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-10, 0.5); c.quadraticCurveTo(-2, 3.6, 9.5, 1); c.stroke();
        c.beginPath(); c.moveTo(-8.5, 5.5); c.quadraticCurveTo(1, 8, 8, 5); c.stroke();
        seam(-6, -7.5, 5, -8.5, 0.18);
        // the maw: a ring of thorn hooks around the crown — closed low at
        // rest, SPREAD through the tell (the silhouette is the state, art
        // bible §3.3), clenched during the reel, hanging slack when limp
        const spread = tell ? 0.35 + k2 * 1.0 : reel ? 0.2 : limp ? 0.06 : 0.3;
        for (const [nx, s] of [[-6, -1], [-2, -0.4], [2.5, 0.4], [6.5, 1]]) {
          c.save(); c.translate(nx, -9 + Math.abs(s) * 1.4);
          if (limp) c.rotate(s * 2.1 + 0.3);         // thorns drooped over
          else c.rotate(s * (1.15 - spread * 0.7));  // fanning open
          frame(() => {
            c.beginPath(); c.moveTo(-1.8, 0);
            c.quadraticCurveTo(-0.6, -2.5 - spread * 5.5, 0.9, -3.2 - spread * 6);
            c.quadraticCurveTo(0.9, -1.4 - spread * 3, 1.8, 0);
            c.closePath();
          }, -13 - spread * 5, -8);
          c.restore();
        }
        // the core in the bulb's heart: the infection's own red, pulsing on
        // the beat — white-hot through the tell, DEAD DARK for the whole
        // limp window, so the opening reads across a room
        c.save();
        c.globalAlpha = limp ? 0.1 : tell ? 0.7 + k2 * 0.3 : 0.35 + beat * 0.3;
        accent(() => { c.beginPath(); c.ellipse(twd * 0.8, -2.5, 4.2 + k2 * 2, 5 + k2, 0, 0, 7); c.fill(); }, tell || reel);
        c.restore();
        if (limp) {
          // the spent tendril, lying where it fell — visibly empty hands
          c.strokeStyle = '#5a2430'; c.lineWidth = 2; c.lineCap = 'round';
          c.beginPath(); c.moveTo(twd * 3, -8);
          c.quadraticCurveTo(twd * 12, -2, twd * 17, 12);
          c.quadraticCurveTo(twd * 20, 13.5, twd * 23, 13); c.stroke();
        } else if (!tell && !reel && chance(0.04)) {
          // idle breath: a spore mote drifting UP off the maw — the Nest
          // exhales; the Archives' cold falls, this rises
          addPart(cx + rnd(-4, 4), this.y - 2, rnd(-8, 8), -rnd(8, 24), 0.6, '#ff9a9a', 1.5, -24, true);
        }
        eyes(-4, -6, 1.7);
        c.restore();   // the lean
        c.restore();   // the un-flip
        break;
      }
      default: {
        // VAKT — bolted down, still guarding a door that leads nowhere. Rooted
        // trapezoid: the only mimic with no legs and a horizontal base.
        const ph = this.anim * 3;
        const aim = Math.sin(ph * 0.5) * 0.22;
        // base, wider at the floor, with visible anchor bolts
        plate(() => {
          c.beginPath(); c.moveTo(-13, 15); c.lineTo(-8, 2); c.lineTo(8, 2); c.lineTo(13, 15); c.closePath();
        }, 0, 15);
        for (const bx of [-9.5, 9.5]) joint(bx, 12.4, 1.6);
        seam(-8.6, 6, 8.6, 6, 0.2);
        // shoulder collar — head-area mass, where recognition lives
        plate(() => {
          c.beginPath(); c.moveTo(-9, 2); c.lineTo(-7.5, -3); c.lineTo(7.5, -3); c.lineTo(9, 2); c.closePath();
        }, -4, 3);
        c.save(); c.rotate(aim);
        // turret head + barrel
        plate(() => {
          c.beginPath(); c.moveTo(-6.5, -3); c.lineTo(-5, -10); c.lineTo(5, -10); c.lineTo(6.5, -3); c.closePath();
        }, -11, -2);
        c.fillStyle = ramp(c, MAT.steel, -13, -9, -5, -5); c.fillRect(-13, -8.4, 8, 3.4);   // barrel
        accent(() => {                                                // arc coils
          for (let i = 0; i < 3; i++) c.fillRect(-12 + i * 2.4, -8.8, 1, 4.2);
        }, true);
        eyes(-3.4, -8, 2);
        c.restore();
        // (the lock light is drawn in draw(), above every early return)
        break;
      }
    }
    c.restore();
  }
}

// ---------------------------------------------------------------------------
// THE SCALE LAW (sprite spec, section C: WORLD SCALE / CHARACTER SCALE).
// HZD-99 is the canonical reference. Ordinary minions must read SMALLER than her;
// every boss must read LARGER. Two minions had drifted out of that order: the
// flier and the blob were drawn at boss-like multiples of their own hitbox
// (~2.5x and ~2.7x, against ~1.45x for everything else), which pushed both above
// the hero — and pushed the blob above an actual boss.
//
// This trims the DRAWING only. Collision boxes, damage and fight tuning are
// untouched, and the scale is taken about each creature's ground-contact point
// so feet stay planted on the same floor line (section M: GROUNDING).
// ---------------------------------------------------------------------------
// The blob is oversized in BOTH games — it has no hand-drawn Odyssey sheet, so
// the Odyssey draws it from the same atlas and inherits the same problem. The
// flier only overshoots in CLAWBYTE; the Odyssey's ghost has its own sheet and
// already sits correctly under that hero, so trimming it there would shrink it
// to nothing.
const EDRAW = { blob: 0.56 };
// COMPARABLE WITH THE HERO (owner, 2026-09-18: "make their size comparable with
// my hero"). Measured rather than guessed — she draws 76px in CLAWBYTE, and the
// machines came in from 0.28x of that (the bat) to 0.95x (the turret), so the
// kingdom emitters and the small fliers were reading as props beside her. These
// bring the low end up to roughly 0.56-0.82x: unmistakably her weight class,
// still under her, which keeps the SCALE LAW above intact (minions read smaller,
// guardians read larger).
//
// CLAWBYTE ONLY, and that is not an oversight. The same probe against the
// Odyssey build measures its own hero at 61px with crawler/turret/hopper ALREADY
// at 1.15/1.18/1.11 of her — that world's sheets are their own, and a shared
// multiplier would push things that are already too big further past its hero.
// guard and hopper are absent because they measured in her band already; a
// number that changes nothing is a number that will drift.
//
// The TURRET goes the other way, and it is the one thing here that got SMALLER.
// Measured against a pinned, fully-decoded idle it reads 1.01x of her — a
// minion standing fractionally taller than the protagonist, which is the SCALE
// LAW broken rather than merely approached. It has been that way for a while
// and nothing caught it, because nothing measured it. 0.87 puts it at 0.88x:
// still the biggest machine in the roster, still clearly under her.
const EDRAW_ROBO = {
  crawler: 1.18, flier: 0.96, blob: 0.77, bat: 2.0,
  surge: 1.7, kiln: 1.7, rime: 1.6, snare: 1.65, sage: 1.22, turret: 0.87,
};
const _enemyDrawRaw = Enemy.prototype.draw;
Enemy.prototype.draw = function (c) {
  const hero = typeof isHero === 'function' && isHero();
  // the robo table is an OVERRIDE, not a fallback: the blob carries a shared
  // trim for the Odyssey and its own larger number here, and the old precedence
  // (shared first) made a robo entry for it unreachable.
  const k = (hero ? 0 : EDRAW_ROBO[this.kind]) || EDRAW[this.kind];
  if (!k) return _enemyDrawRaw.call(this, c);
  const px = this.x + this.w / 2, py = this.y + this.h;
  c.save();
  c.translate(px, py); c.scale(k, k); c.translate(-px, -py);
  try { _enemyDrawRaw.call(this, c); } finally { c.restore(); }
};

// tumbling burning wreck — the dramatic enemy death
class Wreck {
  constructor(e, kx, ky) {
    this.x = e.x; this.y = e.y; this.w = e.w; this.h = e.h; this.kind = e.kind;
    const n = Math.hypot(kx, ky) || 1;
    this.vx = (kx / n) * rnd(240, 380) + rnd(-40, 40);
    this.vy = (ky / n) * 220 - rnd(180, 320);
    this.rot = 0; this.vr = rnd(-9, 9) || 6;
    this.t = rnd(0.7, 1); this.dead = false; this.bounced = 0;
  }
  update(dt) {
    this.t -= dt; this.rot += this.vr * dt;
    this.vy += 1900 * dt;
    const pv = this.vy;
    const col = moveEnt(this, dt);
    if (col.d && pv > 120) {
      this.vy = -pv * 0.45; this.vx *= 0.7; this.vr *= 0.8; this.bounced++;
      sfx('phit');
      burst(this.x + this.w / 2, this.y + this.h, 5, '#9fb8c8', 100, 0.3, 500, 2);
    }
    if (col.l || col.r) this.vx *= -0.5;
    if (chance(0.4)) addPart(this.x + rnd(0, this.w), this.y + rnd(0, this.h), rnd(-40, 40), rnd(-90, 0), 0.35, chance(0.5) ? '#ffd76a' : '#ff8a5c', 2.5, 500, true);
    if (this.t <= 0 || this.bounced >= 3 || onSpike(this) || this.y > G.roomDef.h * TILE + 60) this.explode();
  }
  explode() {
    if (this.dead) return;
    this.dead = true;
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    sfx('wreckbig'); cam.shake = Math.max(cam.shake, 4);
    burst(cx, cy, 22, PAL[G.roomDef.zone].glow, 300, 0.6, 400, 4, true);
    burst(cx, cy, 10, '#ffd76a', 240, 0.5, 600, 3, true);
    G.addRing(cx, cy);
    // The waking floor's one machine pays for the lesson that follows it: the
    // trader two screens away is useless if the first kill cannot buy anything
    // from him, and a tutorial that asks you to farm is not a tutorial.
    G.dropScrap(cx, cy, G.roomId === 'A0' ? 18 : irnd(4, 9));
    G.maybeDropRelic(cx, cy);
  }
  draw(c) {
    c.save();
    c.translate(this.x + this.w / 2, this.y + this.h / 2);
    c.rotate(this.rot);
    c.fillStyle = '#39424f';
    rr(c, -this.w / 2, -this.h / 2 + 3, this.w, this.h - 6, 5); c.fill();
    c.fillStyle = '#20262f';
    c.fillRect(-this.w / 2 + 3, -3, this.w * 0.4, 5);
    c.fillStyle = 'rgba(255,138,92,0.9)'; c.shadowColor = '#ff8a5c'; c.shadowBlur = 8;
    c.beginPath(); c.arc(this.w * 0.15, -2, 2.5, 0, 7); c.fill();
    c.shadowBlur = 0;
    c.restore();
  }
}

// EVERY WIND-UP WEARS THE SAME COLOUR. One hue, one meaning, used by nothing
// else in the game — and always with motion and sound beside it, because
// roughly one man in twelve cannot rely on hue alone. A function now rather
// than a block inside Enemy.draw, because the authored fliers return from
// draw long before that block and so wound up for their dive with no ring and
// no wedge at all — the doc's "amber ring + downward wedge" (ENEMY_FLIER B5)
// was only ever true of the fallback. Decoration, not body: off under
// G.artProbe like the guardians' wash, so the bible measures the silhouette.
// The dash crawls on the SIMULATION clock (anim), never the wall clock.
function drawEnemyTell(c, e, cx) {
  if (e.dead || G.artProbe) return;
  // the turret's LOCK is a wind-up like any other and wears the same ring —
  // its beam says where, the ring says it is coming, as everywhere else. The
  // hair-trigger re-locks between a burst's shots (0.0001 s) are not a tell.
  const lock = (e.lockT || 0) > 0.05 ? e.lockT : 0;
  if (!((e.coilT || 0) > 0 || (e.holdT || 0) > 0 || (e.crouchT || 0) > 0 || lock)) return;
  const w = Math.max(e.coilT || 0, e.holdT || 0, e.crouchT || 0, lock);
  const k = 1 - clamp(w / TELL_FAST, 0, 1);
  // (the armoured walker is drawn taller than its body: its tell is centred
  // on the body that is drawn, not on the lower half of it)
  const tb = e.kind === 'guard' && typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
  const tcy = tb.y + tb.h / 2;
  c.save();
  c.globalAlpha = 0.30 + k * 0.5;
  // (a body built bigger wears a heavier line, or its warning thins out
  // against it: sizeK, the shield-walker)
  const tk = Math.sqrt(e.sizeK || 1);
  c.strokeStyle = TELL_COL; c.lineWidth = (2 + k * 1.4) * tk;
  c.setLineDash([5 * tk, 5 * tk]); c.lineDashOffset = -(e.anim || 0) * 1000 / 55;
  c.beginPath();
  c.arc(cx, tcy, e.w * 0.72 + 10 - k * 6, 0, 7);
  c.stroke(); c.setLineDash([]);
  // a wedge pointing where it is about to go — motion, not just colour
  const dx = (e.coilT || e.crouchT) ? e.dir : 0, dy = e.holdT ? 1 : 0;
  if (dx || dy) {
    c.globalAlpha = 0.5 + k * 0.5; c.fillStyle = TELL_COL;
    const ox = cx + dx * (e.w * 0.9 + k * 10), oy = tcy + dy * (e.h * 0.9 + k * 10);
    c.beginPath();
    c.moveTo(ox + (dy * 7 + dx * 7) * tk, oy + (dx * 7 + dy * 7) * tk);
    c.lineTo(ox - dy * 7 * tk, oy - dx * 7 * tk);
    c.lineTo(ox + dx * 13 * tk, oy + dy * 13 * tk);
    c.closePath(); c.fill();
  }
  c.restore(); c.globalAlpha = 1;
}
// THE FLYING MINION'S STATES. The small TALONHOST (drawEagleMini, eagle.js)
// flaps or stoops and nothing else, so its wind-up, its withdrawal and its
// rest on a ledge were all the same flapping picture. The guardian's own sheet
// already holds the poses those states want, so they are taken from it, one
// whole figure each, at the mini's scale:
//   holdT / packetT  — kCharge: wings thrown wide, the core lit. The STOP in
//                      the air that is its tell, now a shape as well as a stop.
//   riseT            — kRecover: wings drooped, climbing out spent. The opening.
//   perched          — pRest: folded, sat on the ledge at the end of its beat.
// Everything else is the mini's own flight, BANKED toward where it is going —
// it is drawn front-on, so leaning into its travel is how it faces it.
// THE MINI'S OWN FLIGHT IS FILMED (ART_QUEUE §2cc-vi): a cruise beat at
// patrol pace and a harder chase beat, each one wingbeat of measured-distinct
// cells, front-on like the figure pair they replace and banked the same way.
// And it PERCHES on a plate of its own instead of borrowing the boss's.
// Cell sizes are in hitbox WIDTHS, matched to the figures' drawn wingspan
// (pDown: 2.39 widths across at the mini's scale).
const TALON_MINI = {
  cruise: { img: 'talonMiniCruise8', cells: 8, beat: 0.7, w: 2.42 },
  chase:  { img: 'talonMiniChase6',  cells: 6, beat: 0.42, w: 2.42 },
};
function drawFlierMini(c, e) {
  if (typeof kbDrawFlier === 'function' && kbFlierHere(e) && kbDrawFlier(c, e)) return true;   // the Foundry's cinder wyrmling (js/wolves.js)
  const fig = ((e.holdT || 0) > 0 || (e.packetT || 0) > 0) ? 'kCharge'
    : (e.riseT || 0) > 0 ? 'kRecover' : e.perched ? 'pRest' : null;
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  if (fig === 'pRest' && typeof drawStripCell === 'function') {
    const ph = e.w * 2.3;                         // pRest is 2.2 widths across
    if (e.hurtT > 0) c.globalAlpha = 0.72;
    const ok = drawStripCell(c, 'talonMiniPerch', 0, 1, cx, e.y + e.h, ph, (e.dir || -1) > 0);
    c.globalAlpha = 1;
    if (ok) return true;
  }
  if (!fig) {
    const bank = clamp((e.vx || 0) / Math.max(60, e.spd || 60), -1, 1) * 0.22;
    c.save();
    c.translate(cx, cy); c.rotate(bank); c.translate(-cx, -cy);
    let ok = false;
    try {
      // the chase beat when it is diving or flying flat out, the cruise otherwise
      const fast = (e.vy || 0) > 120 || Math.hypot(e.vx || 0, e.vy || 0) > Math.max(90, (e.spd || 60) * 1.4);
      const T = fast ? TALON_MINI.chase : TALON_MINI.cruise;
      const sh = e.w * T.w;
      const cell = Math.floor(((((e.anim || 0) / T.beat) % 1) + 1) % 1 * T.cells);
      if (e.hurtT > 0) c.globalAlpha = 0.72;
      if (e.hypnoT > 0) c.globalAlpha = 0.85;
      ok = typeof drawStripCell === 'function' && drawStripCell(c, T.img, cell, T.cells, cx, cy + sh / 2, sh, false);
      c.globalAlpha = 1;
      if (!ok) ok = drawEagleMini(c, e);
    } finally { c.restore(); }
    return ok;
  }
  if (typeof egFigA !== 'function' || typeof eagleImg !== 'function') return false;
  EG_PURE = false;
  const im = eagleImg(); if (!im || !im.naturalWidth) return false;
  drawEnemyTell(c, e, cx);
  c.save();
  try {
    const S = (e.w * 3.2) / 532;
    // a perched bird's weight is on its feet: sat on the ledge, not hung
    // over it at its flying height
    c.translate(cx, e.perched ? e.y + e.h * 0.62 : cy);
    c.scale(S, S);
    if (e.hurtT > 0) c.globalAlpha = 0.72;
    if (e.hypnoT > 0) c.globalAlpha = 0.85;
    egFigA(c, fig, 1, fig === 'kRecover' ? 0.12 * faceSide(e) : 0);
  } catch (e2) { c.restore(); return false; }
  c.restore();
  return true;
}
// ================= BOSSES =================
// ---------------------------------------------------------------------------
// USING THE WHOLE TURNTABLE.
//
// Every machine is a pre-rendered 3D turnaround, eight authored angles that the
// renderer cross-fades between — but the only thing that ever moved the yaw was
// which way it was facing. That makes a turn read as a volume and everything
// else read as a cutout, which is why the cast looked flatter than the art
// actually is.
//
// So the yaw now answers to what the machine is DOING as well as where it is
// looking. Nothing here changes a silhouette or a palette: it is the same
// authored frames, sampled at angles they were rendered for and never reached.
// ---------------------------------------------------------------------------
function enemyYaw(e) {
  // a turntable row rendered the other way round reads its facing mirrored
  // (ATLAS.sub[kind].yawFlip, js/atlas.js) — here too, or the walker's base
  // angle undoes it and the body turns its back the moment it stops
  const Sub = typeof ATLAS !== 'undefined' && ATLAS.sub[e.kind];
  const base = yawColF(Sub && Sub.yawFlip ? -e.faceVis : e.faceVis);
  // The turntable wraps, and angles 5-7 are the BACK of the model. A
  // side-scroller must never show those, so every offset is clamped to keep the
  // whole sweep inside the front hemisphere 0..4 — measured, because the first
  // version of this happily rotated a crawler around to face away from camera.
  const S = (c, a) => ({ c: clamp(c, a, 4 - a), r: 0, a });
  // NO MORE HEAD-SCAN ON ANYTHING THAT WALKS. The crawler swept its yaw ±0.22
  // forever and every other walker fell through to a ±0.25 default, and the
  // renderer cross-faded the two angles either side of wherever the sweep had
  // got to — a permanent double exposure (plan §1). A walker now faces where
  // its feet are going and nothing else. Where an offset survives (the
  // hopper's twist in the air, the blob's roll, the flier's bank) it moves the
  // angle the body is SHOWN at, one authored angle at a time (drawAtlas
  // `single`), never two pictures at once.
  switch (e.kind) {
    case 'turret':
      // a sentry sweeping its arc — it does not walk, so the sweep IS its
      // motion. While it LOCKS, and through the kick after the shot, it stops
      // sweeping and turns its barrel square onto her: the stop and the turn
      // are part of the tell, and the beam leaves the muzzle it is drawn from.
      // ...and from the moment it has SEEN her (js/sight.js) it stops its sweep
      // and keeps the barrel on her: a turret's way of coming for her
      if ((e.lockT || 0) > 0 || (e.kickT || 0) > 0 || (e.trainT || 0) > 0 || (e.aware || 0) > 0) {
        const pd = (typeof player !== 'undefined' && player)
          ? (Math.sign(player.x + player.w / 2 - (e.x + e.w / 2)) || 1) : 1;
        return S(yawColF(pd), 0);
      }
      return Object.assign(S(2, 1.6), { r: 0.55 });
    case 'flier':
      // BANKS into its own movement, the way anything that flies has to
      return S(base + clamp(e.vx / 150, -1, 1) * 1.15, 0);
    case 'blob':
      // a mass that has no front rolls where it is going
      return S(base + clamp(e.vx / 120, -1, 1) * 0.8, 0);
    default:
      return null;
  }
}
// WHICH POSE THE STATE WEARS (drawAtlas ATLAS_POSE). Every attack has a wind-
// up and a recovery, and each of them now changes the SILHOUETTE rather than
// only the colour: tests/artbible.cjs's ENEMY cast measures it.
// THE ROSTER WALKS ON FILMED STRIDES (ART_QUEUE §2cc-iv/v). The turntable
// is one authored picture per angle, so its walk is a cut-out bobbing along
// the floor; these strips are one real stride each, cut from a Higgsfield
// take with every cell measured distinct. Played on the SAME clock as the
// turntable's gait — floor covered, walkD, one cycle per two ATLAS_STRIDEs —
// so the feet cannot outrun the ground. `h` is the CELL height in hitboxes,
// measured so the strip body matches the turntable body it replaces (guard:
// 1.82 hitboxes of machine either way; blob: the same length of shell).
// Only while settled into a heading: through a turn the turntable's angles
// are the honest picture, and a mirrored profile is not.
// THE SAME GRADE AS THE SHEET IT STANDS IN FOR, or the body changes colour
// the moment it starts walking: the guard's turntable is the npcs sheet (pop
// grade, 0.45 shadow lift), the blob's is the roster (its colour/form/rim
// grade is baked into the strip file — tools2 rostergrade, the same numbers
// as atlas.js — and the pop grade with no lift is applied here).
const ROSTER_WALK = {
  guard: { img: 'guardWalk8', cells: 8, h: 1.89, lift: 0.45 },
  blob:  { img: 'blobCrawl8', cells: 8, h: 4.0, lift: 0 },
};
function drawRosterWalk(c, e, cx) {
  const S = ROSTER_WALK[e.kind];
  if (!S || e.dead || (typeof isHero === 'function' && isHero())) return false;
  if (Math.abs(e.vx || 0) < 12 || enemyAtlasPose(e)) return false;
  const fv = e.faceVis != null ? e.faceVis : (e.dir || -1);
  if (Math.abs(fv) < 0.9) return false;
  // the strip carries the plate in its arms; a guard that has shed it is not that picture
  if (e.kind === 'guard' && e.plateShed) return false;
  // the drip and its rebound are deformation of the turntable body
  if (e.kind === 'blob' && ((e.drip0 || 0) > 0 || (e.blobReb || 0) > 0)) return false;
  // (a body built bigger strides further: the shield-walker's step is its own
  // size's, or its feet would skate GUARD.size times slower than the ground)
  const cyc = ((((e.walkD || 0) / (2 * ATLAS_STRIDE * (e.sizeK || 1))) % 1) + 1) % 1;
  const cell = Math.floor(cyc * S.cells);
  mediaFetch(S.img, 1);
  const raw = MEDIA_RAW[S.img];
  if (!raw || !raw.naturalWidth) return false;
  const im = (typeof popArt === 'function' && popArt(S.img, null, S.lift)) || raw;
  const h = e.h * S.h, flip = fv > 0;                      // authored facing LEFT
  const cw = im.naturalWidth / S.cells, dw = h * (cw / im.naturalHeight);
  if (typeof G !== 'undefined') G.lastStrip = S.img + ':' + cell;
  c.save();
  c.translate(cx, e.y + e.h);
  if (flip) c.scale(-1, 1);
  if (e.hurtT > 0) c.globalAlpha = 0.85;
  c.drawImage(im, cell * cw, 0, cw, im.naturalHeight, -dw / 2, -h, dw, h);
  infEyeArt(c, S.img, cell, -dw / 2, -h, dw, h);
  if (e.hurtT > 0) {
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
    c.drawImage(im, cell * cw, 0, cw, im.naturalHeight, -dw / 2, -h, dw, h);
  }
  c.restore();
  return true;
}
function enemyAtlasPose(e) {
  switch (e.kind) {
    case 'guard':
      if ((e.coilT || 0) > 0 || (e.crouchT || 0) > 0) return 'coil';
      if ((e.lungeT || 0) > 0) return 'lunge';
      if ((e.windedT || 0) > 0 || (e.panT || 0) > 0) return 'winded';
      return null;
    case 'flier':
      if ((e.holdT || 0) > 0 || (e.packetT || 0) > 0) return 'coil';
      if ((e.diveT || 0) > 0) return 'lunge';
      if ((e.riseT || 0) > 0) return 'winded';
      if (e.perched) return 'perch';
      return null;
    case 'turret':
      if ((e.lockT || 0) > 0) return 'coil';
      if ((e.kickT || 0) > 0) return 'kick';
      return null;
    default:
      return null;
  }
}
// the states that own their stagger rather than being interrupted by one.
// `daze` joined them with the hit-group break for every guardian: a Song cast
// into a guardian that is already broken open used to FREEZE the break's own
// clock (stagT returns early), so the two stacked into one long stunlock. The
// break keeps counting down through a stagger now; the Song still pays out
// its own window, it just cannot lengthen this one.
const BOSS_SELF_STAG = { nullend: 1, cffloor: 1, daze: 1 };

// ---------------------------------------------------------------------------
// ONE GUARDIAN, ONE QUESTION — and it has to be asked no matter what lands the
// last blow.
//
// Four separate places in the combat code destroy an entity the instant its
// health reaches zero: the claw's hitbox, the shuriken, the Song, and the
// pounce. Every one of them called die() on the spot. So a guardian killed by
// an actual attack — which is every guardian a player has ever killed — was
// already dead and already playing its death by the time Boss.update looked at
// its health and offered the choice. The fork only ever fired in tests that
// subtracted health directly without swinging anything, which is precisely why
// it passed its own test suite while never once appearing in the game.
//
// The question therefore lives HERE, and die() asks it before doing anything
// else. Whatever kills a guardian, it kneels first.
// ---------------------------------------------------------------------------
// ===========================================================================
// THE EYE'S CONSTRUCTS — the mini-bosses, and why they are a different kind of
// thing from a guardian.
//
// A guardian is a MACHINE THAT WAS INFECTED. It had a life before the Song and
// it can have one after, which is why the fight ends in a question and why
// sparing one turns it into something that follows you home.
//
// These did not. They were MADE by the source of the Song — the Eye — and there
// is nothing underneath the virus to give back. So they are destroyed, they are
// never offered the fork, and they leave no trophy but the Power Cell they were
// built around.
//
// AND THEY ARE NOT UGLY, deliberately. The obvious reading of "made by the
// enemy" is teeth and spikes, and that reading is wrong here: the Eye does not
// build monsters, it builds INSTRUMENTS. A wind-chime. A courier still running
// its route. A moth going to the heat. A frost lattice growing toward you. Each
// is clean, symmetrical, almost pretty — and each is trying to kill you. The
// unease is the point, and it is the reason they are procedural geometry and
// light rather than authored creatures (ART_BIBLE.md §1, class E).
const MINIS = {
  // (owner, 2026-11-24: every boss after the rhino is harder than the rhino. Measured: CHIME died
  // in about ten blows. Health ×1.5 for all five — the later ones were scaled from it.)
  chime:  { w: 44, h: 58, hp: 290, zone: 'A', col: '#9fe8ff', acc: '#eefcff' },
  carrier:{ w: 52, h: 46, hp: 250, zone: 'B', col: '#57a8ff', acc: '#cfe6ff' },
  moth:   { w: 60, h: 48, hp: 300, zone: 'C', col: '#ffab4a', acc: '#ffe6b8' },
  lattice:{ w: 50, h: 62, hp: 350, zone: 'D', col: '#bfeaff', acc: '#ffffff' },
  lens:   { w: 46, h: 46, hp: 400, zone: 'X', col: '#ff7ad1', acc: '#ffd9f2' },
};
// THE CONSTRUCTS' FIGHT RULES (the gauntlet, 2026-11-24: CHIME was open the whole fight and a
// button-masher killed it in five seconds). Their wind-up is the kingdom-1 floor and over it; they
// are plated while they act and open only while they rest; and a player who lands three blows in a
// breath gets the PEAL — the far move at once, faster, with more of it. (The rest stays 0.6 s: at 0.5
// CHIME, which stands on the road before NULLFANG, measured as hard as he is — and the kingdom climbs.)
// (the plate was 0.12, CHIME's 0.16: the stronger blade of 2026-11-27 — x1.69, the owner's order for
// shorter fights — let a masher break CHIME in ten seconds through it, so the plate turns the same share
// of a blow it turned before; what she lands in a rest is the stronger blade, whole)
const MINI_TELL = 0.45, MINI_HIDE = 0.07, MINI_REST = 0.60;
const MINI_GREED = { n: 3, win: 1.1, tell: 0.45, spd: 1.15 };
// CHIME stands on the road (A9, before NULLFANG): its plate is thinner, so a player who has not yet
// learned its rests still wears it down — the chapter's playthrough measured it a wall at 0.12
const MINI_HIDE_OF = { chime: 0.095 };
// ...and with the stronger blade (2026-11-27) two blows into one breath of CHIME's rest are already
// greed: a player mashing in its face broke it in ten seconds at three (tests/boss-ladder.cjs B, E)
const MINI_GREED_N = { chime: 2 };
// THE TOLL: the bell's answer to a player under it (see the chime branch of Boss.update). under: how
// close to its middle counts as under it; dwell: how long she may stand there before it answers; tell: the shiver; v: the drop; ring: the floor it rings
// either side of where it lands; rest: how long it sits on the floor, open; greed: inside this, two blows
// in a breath are answered with the toll; cores: what it costs her to be under it when it lands
const CHIME_TOLL = { under: 60, dwell: 0.27, tell: 0.5, v: 980, ring: 64, rest: 0.42, greed: 110, slide: 0, cores: 2, mend: 260 };
// THE CHORD (2026-12-04; tests/boss-ladder.cjs C — the reader beat CHIME 3/3 losing a third of a core, no
// harder than the rhino): its one ring of eight left a road between every two notes, and a player who had
// read the ring walked out through one untouched — its song, the thing it IS, never touched her. So the
// ring answers itself: `gap` s after the first, a second ring of eight from where the bell then hangs,
// turned half a step into the first ring's roads and sung a little faster (`v`), so it closes on the first
// and the two ring out as one of sixteen. A road through the first meets a note of the second: read the
// second ring, step again. The same notes (the generated shards), the same ring sound, no new tell.
const CHIME_CHORD = { gap: 0.24, v: 230 };
function isMini(b) { return !!(b && MINIS[b.kind]); }
// TWO AUTHORED PLATES EACH, and the reason there are two is the silhouette law.
//
// The first cut of these was procedural line art — a few strokes and a glow —
// on the argument that they are "geometry and light, not creatures". That was
// a rationalisation written while the art connector was down, and it shows:
// next to a rendered guardian they read as flat 2D drawings in a 3D game. They
// are generated and rendered like everything else now.
//   k    — how many hitbox-heights the plate occupies
//   fly  — bob amplitude and lean, for the ones that hover
//   spin — constant rotation, for the ones that have no up
const MINI_ART = {
  chime:   { rest: 'eyeChime',   warn: 'eyeChimeW',   k: 1.9, fly: 1 },
  carrier: { rest: 'eyeCarrier', warn: 'eyeCarrierW', k: 1.8, fly: 1 },
  moth:    { rest: 'eyeMoth',    warn: 'eyeMothW',    k: 1.7, fly: 1 },
  // `foot` anchors the plate by its BOTTOM instead of its centre. The two
  // lattice plates have different aspect ratios (it grows), so centring them
  // moved the thing's base 11 px off the floor between rest and wind-up —
  // which tests/artbible.cjs measures as feet leaving the ground.
  lattice: { rest: 'eyeLattice', warn: 'eyeLatticeW', k: 1.8, fly: 0, spin: 0.22, foot: 1 },
  lens:    { rest: 'eyeLens',    warn: 'eyeLensW',    k: 1.7, fly: 1, spin: 0.35 },
};
// ---------------------------------------------------------------------------
// HOW THEY LOOK, and why none of them has a face.
//
// "They do not need to look evil" is the brief, and the honest way to honour it
// is not to soften a monster — it is not to draw a monster. Each of these is an
// OBJECT that happens to be hunting you: a mobile, a courier, a moth, a growing
// crystal, a lens. Clean, symmetrical, mostly still. Nothing snarls, nothing
// bares anything, and that is exactly what makes them uncomfortable to be in a
// room with.
//
// They are procedural on purpose (ART_BIBLE.md §1, class E): every one of them
// is geometry and light rather than a creature with anatomy, and a generator
// asked for "a beautiful lethal machine" returns a beautiful lethal ANIMAL.
// CHIME'S MOVES, FILMED (ART_QUEUE §2ax, Kingdom 1). Four takes over the
// construct's own grammar: the hover loop, the ring (wind-up cells 0–4, the
// ring 5–7, settle), the note (wind-up 0–3, the strike 4–6, settle) and the
// fall for the death. The rest plate is all mobile (630 of 630 px) and draws
// at 1.9 hitbox heights; the rest take's chime hangs 310 of its 320-px cell,
// so the cell draws at 1.9 * 320/310 heights. k per take against the rest
// take's 310: ring 159 -> 1.95, note 212 -> 1.46, fall 320 -> 0.97. A
// hovering thing is drawn about its centre, like its plate.
const CHIME_STRIP_H = 1.9 * 320 / 310;
const MINI_STRIP = {
  chime: {
    rest:     { key: 'chRest', cells: 9,  k: 1,    loop: 8 },
    ringwarn: { key: 'chRing', cells: 12, k: 1.95, from: 0, to: 4,  t0: 0.35 },
    ring:     { key: 'chRing', cells: 12, k: 1.95, from: 5, to: 11, t0: 0.5 },
    notewarn: { key: 'chNote', cells: 12, k: 1.46, from: 0, to: 3,  t0: 0.35 },
    // the toll: the shiver is the ring's wind-up, the drop and the sit are its struck body
    tollwarn: { key: 'chRing', cells: 12, k: 1.95, from: 0, to: 4,  t0: 0.35 },
    toll:     { key: 'chRing', cells: 12, k: 1.95, from: 5, to: 8,  t0: 0.3 },
    tollrest: { key: 'chRing', cells: 12, k: 1.95, from: 9, to: 11, t0: 0.5 },
    note:     { key: 'chNote', cells: 12, k: 1.46, from: 4, to: 11, t0: 0.5 },
    dead:     { key: 'chFall', cells: 12, k: 0.97, death: 1 },
  },
};
function miniStripCell(b) {
  if (typeof G !== 'undefined' && (G.bossRig || G.miniRig)) return null;
  const T = MINI_STRIP[b.kind]; if (!T) return null;
  let st = b.dead ? 'dead' : b.st;
  if (st === 'idle') st = 'rest';
  const S = T[st]; if (!S) return null;
  const from = S.from || 0, to = S.to == null ? S.cells - 1 : S.to, n = to - from + 1;
  let cell;
  if (S.loop) cell = from + (Math.floor((b.anim || 0) * S.loop) % n);
  else if (S.death) {
    const T2 = 1.6 - Math.max(0, Math.min(1.6, b.deathAnimT == null ? 0 : b.deathAnimT));
    cell = from + Math.min(n - 1, Math.floor((T2 / 1.6) * n));
  } else {
    const p = Math.max(0, Math.min(0.999, 1 - (b.t || 0) / (S.t0 || 1)));
    cell = from + Math.floor(p * n);
  }
  return { S, cell };
}
function drawMini(c, b, cx, cy) {
  const M = MINIS[b.kind], A = MINI_ART[b.kind], t = b.anim || 0;
  const warn = /warn$/.test(b.st || '');
  // NOTHING ROUND THE BODY (the owner, four times: "Why still framed with light ?!!!"). A radial
  // wash used to sit behind every construct, brighter on the wind-up. The wind-up is read off the
  // FLOOR under it now, where the note will fall — light on the ground, never a glow round a body.
  if (warn && !G.artProbe && !b.dead && typeof tellFloorLight === 'function')
    tellFloorLight(c, cx, cy + b.h * 0.5, Math.max(40, b.w), Math.pow(clamp(1 - (b.t || 0) / Math.max(0.01, b.windT || MINI_TELL), 0, 1), 0.62));
  c.save();
  c.translate(cx, cy);
  // the filmed move, when its strip is here: the death take holds its last
  // cell, so the plate's long fade becomes a short one at the very end
  const pick = miniStripCell(b);
  const sim = pick && MEDIA_RAW[pick.S.key];
  if (pick && sim && sim.naturalWidth) {
    if (b.dead) c.globalAlpha *= clamp((b.deathAnimT || 0) / 0.35, 0, 1);
    const S = pick.S, H = b.h * CHIME_STRIP_H * S.k;
    const bob = Math.sin(t * (A.fly ? 3.1 : 1.6)) * (A.fly ? 4 : 1.6);
    const lean = clamp((b.vx || 0) / 900, -0.22, 0.22) * (A.fly ? 1 : 0.4);
    const pop = warn ? 1 + 0.06 * Math.sin(t * 22) : 1;
    c.save();
    c.translate(0, bob);
    c.rotate(lean);
    c.scale(pop * (b.face > 0 ? -1 : 1), pop);
    // Boss contact flash is applied once by foeDraw, without fading its metal body.
    drawStripCell(c, S.key, pick.cell, S.cells, 0, H / 2, H, false);
    if (b.hurtT > 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
      drawStripCell(c, S.key, pick.cell, S.cells, 0, H / 2, H, false); c.restore();
    }
    c.restore();
    c.restore();
    return;
  }
  if (b.dead) c.globalAlpha *= Math.max(0, 1 - (1.6 - (b.deathAnimT || 0)) / 1.6);
  const im = MEDIA_IMG[warn ? A.warn : A.rest];
  if (im && im.naturalWidth) {
    // scaled to the hitbox by HEIGHT and drawn about its centre. The wind-up
    // plate is a different drawing rather than the same one tinted, so the
    // silhouette genuinely changes — which is the one rule this class cannot
    // satisfy with a rig, because it has no rig.
    const k = (b.h * A.k) / im.naturalHeight;
    const w = im.naturalWidth * k, h = im.naturalHeight * k;
    // and it is ALIVE: a bob, a lean into its own motion, and a swell on the
    // wind-up. A static plate slid around a room is the thing the guardians'
    // leap was rebuilt to stop being.
    const bob = Math.sin(t * (A.fly ? 3.1 : 1.6)) * (A.fly ? 4 : 1.6);
    // grounded constructs hang off the floor line, not off their own middle
    const foot = A.foot ? (b.h / 2 - h / 2) : 0;
    const lean = clamp((b.vx || 0) / 900, -0.22, 0.22) * (A.fly ? 1 : 0.4);
    const pop = warn ? 1 + 0.06 * Math.sin(t * 22) : 1;
    c.save();
    c.translate(0, bob + foot);
    c.rotate(lean + (A.spin ? t * A.spin : 0));
    c.scale(pop * (b.face > 0 ? -1 : 1), pop);
    // Keep the mini-boss opaque during a confirmed hit.
    c.drawImage(im, -w / 2, -h / 2, w, h);
    infEyeArt(c, warn ? A.warn : A.rest, 0, -w / 2, -h / 2, w, h);
    // hurt flash: the plate re-drawn as pure white through a lighter pass
    if (b.hurtT > 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5;
      c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
    }
    c.restore();
  }
  c.restore();
}
// The five differ in the SHAPE of a move, never in its grammar.
//   near  — inside this, use `close`; outside it, use `far`
//   dur   — how long the committed move lasts
//   fly   — holds a station in the air instead of standing on the floor
const MINI_KIT = {
  // CHIME — a mobile of tuning forks. It sings, and the song is a ring of
  // notes. Slow, wide, and completely avoidable if you read the wind-up.
  chime:   { fly: 1, spd: 120, stand: 150, hover: 90, near: 190,
             close: 'note', far: 'ring', dur: 0.5, lungeV: 0 },
  // CARRIER — a courier that never stopped. It throws the parcel, then runs
  // its route straight through you.
  carrier: { fly: 1, spd: 175, stand: 200, hover: 70, near: 230,
             close: 'lunge', far: 'toss', dur: 0.42, lungeV: 480 },
  // MOTH — going to the heat. Scatters cinders, then climbs and drops.
  moth:    { fly: 1, spd: 150, stand: 170, hover: 130, near: 210,
             close: 'drop', far: 'cinder', dur: 0.55, lungeV: 0 },
  // LATTICE — it does not chase. It GROWS toward you, and what it grows is
  // solid until it shatters.
  lattice: { fly: 0, spd: 90, stand: 0, hover: 0, near: 260,
             close: 'spike', far: 'grow', dur: 0.6, lungeV: 0 },
  // LENS — the Eye's own instrument. It focuses, and then the line it drew is
  // where the beam goes.
  lens:    { fly: 1, spd: 140, stand: 240, hover: 120, near: 300,
             close: 'lunge', far: 'beam', dur: 0.7, lungeV: 420 },
};
// WHAT EACH COMMITTED MOVE ACTUALLY DOES. Split out of the state machine so the
// machine stays readable — the machine is about WHEN, this is about WHAT.
function miniFire(b, st, K) {
  const n0 = G.projs.length;
  miniFire0(b, st, K);
  // CHIME's notes are generated ice shards that shatter where they strike (js/bossvfx.js)
  if (b.kind === 'chime') for (let i = n0; i < G.projs.length; i++) { const q = G.projs[i]; if (!q.friendly) { q.vfx = 'chime_shard'; q.vfxEnd = 'chime_burst'; } }
}
function miniFire0(b, st, K) {
  const col = MINIS[b.kind].col;
  const cx = b.cx(), cy = b.cy();
  // Player has no cx()/cy() — only Boss does. Writing player.cy() crashed every
  // aimed move the moment it fired, and tests/minis.cjs found it before the
  // fight was ever played.
  const pcx = player.x + player.w / 2, pcy = player.y + player.h / 2;
  if (st === 'ring') {
    // a ring of eight notes, slow enough to walk out of — and its answer, the chord, follows (CHIME_CHORD)
    b.ring(8, 180, b.anim); b.ringOff = b.anim; b.chordDone = false;
    sfx('ringshot');
  } else if (st === 'note') {
    // three aimed notes in a narrow fan
    const a0 = Math.atan2(pcy - cy, pcx - cx);
    for (let i = -1; i <= 1; i++)
      b.shoot(Math.cos(a0 + i * 0.22) * 260, Math.sin(a0 + i * 0.22) * 260, 6);
    sfx('shoot');
  } else if (st === 'toss') {
    // the parcel: a heavy arc that lands where she IS, not where she was
    const dx = pcx - cx;
    G.projs.push(new Proj(cx, cy, clamp(dx * 1.05, -420, 420), -300, false, 1, 9, col, 900, 3));
    sfx('lob');
  } else if (st === 'cinder') {
    // cinders scattered wide and falling — an area to leave, not a shot to dodge
    for (let i = 0; i < 7; i++)
      G.projs.push(new Proj(cx + rnd(-30, 30), cy, rnd(-180, 180), rnd(-260, -140), false, 1, 5, col, 780, 3));
    sfx('cinder');
  } else if (st === 'drop') {
    b.vy = 620; b.vx = 0;                    // straight down onto her
    sfx('dash');
  } else if (st === 'grow') {
    // IT BUILDS. Three columns of ice marching toward her along the floor —
    // the only construct whose attack persists in the room after it fires.
    const gy = b.y + b.h;
    for (let i = 1; i <= 3; i++) {
      const gx = cx + b.face * i * 92;
      G.projs.push(new Proj(gx, gy - 14, 0, -170, false, 1, 8, col, -520, 1.1));
    }
    sfx('spikeup');
  } else if (st === 'spike') {
    for (let i = -1; i <= 1; i++) b.shoot(b.face * 300, i * 130, 7);
    sfx('shoot');
  } else if (st === 'beam') {
    // the focus already told you the line; this is that line arriving
    const a0 = Math.atan2(pcy - cy, pcx - cx);
    for (let i = 0; i < 5; i++)
      G.projs.push(new Proj(cx + Math.cos(a0) * i * 22, cy + Math.sin(a0) * i * 22,
        Math.cos(a0) * 520, Math.sin(a0) * 520, false, 1, 6, col, 0, 1.6));
    sfx('lance');
  }
}
function bossFork(b) {
  if (typeof purificationBegin === 'function' && b && !b.forkAsked && purificationBegin(b)) return true;
  // the Eye's constructs are never offered mercy: there is nobody in there
  if (isMini(b)) return false;
  if (!b || b.forkAsked || b.dead || b.kind === 'mother') return false;
  if (typeof brOffer !== 'function' || typeof G === 'undefined') return false;
  if (typeof player === 'undefined' || !player || player.dead) return false;
  if (typeof isHero === 'function' && isHero()) return false;
  // no blade, no freeing: the song holds it together (brNeedsBlade, braid.js)
  if (typeof brNeedsBlade === 'function' && brNeedsBlade(b)) return true;
  b.forkAsked = true;
  b.hp = 0; b.vx = 0; b.vy = 0; b.stagT = 0;
  // G.forkBoss FIRST, and that ordering is now load-bearing. It used to be set
  // after brOffer because brOffer only opened a dialog and the answer arrived
  // frames later. Under TAME_ONLY brOffer ANSWERS ON THE SPOT — and brAnswer
  // reads G.forkBoss to find the creature it is answering about, so setting it
  // afterwards meant every guardian resolved into an empty branch: no tame, no
  // spoil, no flag, and a boss left standing at zero health. tests/wolves.cjs
  // caught it on the Alpha.
  G.forkBoss = b;
  brOffer(b.kind === 'glitch' ? 'firstboss' : 'boss');
  return true;
}
// `dazeAt` opts a guardian into the hit-group break (see DAZE_WINDOW in
// types.js): land this many hits inside the rolling window and it comes apart
// for a second and a half. NULLFANG is the first guardian you meet and the one
// whose whole read is "a big cat you can out-time", so it is where the mechanic
// is TAUGHT — five hits, 1.1 s between them.
//
// EVERY GUARDIAN BREAKS NOW (2026-10-08, the Hollow Knight study, plan §3).
// The others were left off "until this one had been played enough", and the
// cost of waiting was a roster in which only the first fight ever rewarded
// pressing an advantage. `dazeSpan` is how long a hit stays "recent" for that
// guardian: NULLFANG walks the floor beside her, so a group is five hits in
// one burst; the fliers are only in reach during their recoveries, so a group
// is two punishes back to back, and 1.1 s would make the break unreachable by
// construction. Six hits, roughly two clean three-hit combos, everywhere.
// `zone` is the kingdom the guardian stands in, and it is load-bearing now: it
// picks the weapon tier the fight is balanced against (ZONE_ATK). The minis
// already carried one; the guardians say it here rather than having it inferred
// from a lair id that a kingdom session is free to move.
const BSTAT = Object.assign({
  // (harder, owner 2026-11-20: "fighting Nelfang was so much easier than the
  // first boss ... make Nelfang a little bit more harder" — was 220 hp)
  glitch: { w: 84, h: 56, hp: 300, dazeAt: 6, zone: 'A' },
  // (harder, owner 2026-12-07: "it was super easy to kill for a boss that's late in the game" — a walk-in masher
  // killed it in 6.7 s: 320 hp, and six hits broke it for 3.2 s. The falcon's stoop is its signature now: TALON_STOOP)
  brood: { w: 96, h: 64, hp: 800, dazeAt: 9, dazeSpan: 2.2, zone: 'B' },
  // `tell` overrides the warning size footprint would derive (see
  // Boss.tellCue). FURNACE CHOIR is tall and narrow, so its footprint reads
  // small, but it is a foundry that warns with bells and a hymn — the light
  // tell under that is the wrong instrument for the thing arriving.
  atlas: { w: 62, h: 74, hp: 460, tell: 'tellmid', dazeAt: 6, dazeSpan: 2.6, zone: 'C' },
  zero: { w: 112, h: 62, hp: 500, dazeAt: 6, dazeSpan: 3.6, zone: 'D' },   // GLACIERE: a long floating quadruped
  // PRISM is the nimble rival, so it stays the smallest guardian — but a boss
  // still has to stand over HZD-99 (36), and at 34 it stood under her.
  prism: { w: 62, h: 46, hp: 520, dazeAt: 6, dazeSpan: 2.4, zone: 'X' },
  mother: { w: 120, h: 120, hp: 750, dazeAt: 7, dazeSpan: 3.2, zone: 'E' },
  // THE ALPHA. The first mini-boss in the run, and the only one that is TAMED
  // rather than destroyed — see js/wolves.js. Wider than NULLFANG and shorter:
  // it is a quadruped that fights along the floor, and its reach is the length
  // of it. 300 HP puts it just above the first guardian's 220 while she still
  // has no dash, which is where the fight wants to sit — losable, not long.
  alpha: { w: 104, h: 58, hp: 440, zone: 'A' },      // (300 until 2026-11-15: measured dead in 8.5 s to a player who never moved)
  // GRAVEHORN (js/gravehorn.js), the Eye's rhino on the raw marble. The box is
  // the barrel and the legs under it; his head and horns are measured off the
  // rig (ghBoxes), because a 243 px animal is not a rectangle. 220 per phase
  // (329 on Normal), two phases, fought with claws and the Volt Burst — the
  // blade comes after. 150 measured as a phase spent in ONE hornless window by
  // the chapter-one autopilot; at 220 a phase takes three or four openings.
  horn: { w: 176, h: 120, hp: 220, dazeAt: 6, dazeSpan: 2.6, zone: 'A', tell: 'tellbig' },
  // MIREJAW (js/mirejaw.js), the swamp's crocodile: a mini-boss of the Conduits
  // but not one of the Eye's constructs, so not in MINIS. A long body on the
  // ground; a hide only its weak points get through, so its number is lower
  // than its fight.
  mirejaw: { w: 300, h: 64, hp: 240, dazeAt: 6, dazeSpan: 2.4, zone: 'B', mini: 1 },
  // THE HUM (js/hum-bosses.js, js/widowloom.js, js/venomspire.js): each runs its own machine and
  // sets its own hp there (HUM_B); the box is re-measured off its rig every step
  waxward: { w: 200, h: 100, hp: 175, dazeAt: 6, dazeSpan: 2.4, zone: 'F', mini: 1 },
  widowloom: { w: 120, h: 90, hp: 165, dazeAt: 6, dazeSpan: 2.4, zone: 'F', mini: 1 },
  venomspire: { w: 230, h: 110, hp: 300, dazeAt: 7, dazeSpan: 2.6, zone: 'F' },
// ...and the Eye's constructs join the same table, so every piece of machinery
// that already works on a boss — the hurt flash, the health bar, the telegraph
// wash, the artbible harness — works on them without a second code path. They
// differ in what they ARE, not in how they are plumbed.
}, MINIS);
// ===========================================================================
// THE RAKE — HZD-99's claw arc, from an authored light sheet.
//
// The sheet is painted on pure black, which is the whole trick: drawn with
// 'lighter' the black contributes nothing and the glow composites correctly
// over any background, so there is no alpha channel to cut and no matte to
// get wrong. Brightness is the alpha.
//
// The art arcs from upper-left down to lower-right, so each draw rotates it
// onto the swing direction and mirrors it for the way she is facing.
// ===========================================================================
const RAKE = {
  rake1: [39, 33, 156, 178], rake2: [229, 34, 195, 177], heavy: [457, 30, 252, 214],
  burstL: [807, 68, 168, 164], xrake: [37, 249, 304, 291], burstM: [542, 278, 159, 151],
  burstS: [407, 313, 83, 81], ring: [761, 329, 231, 60], streak: [372, 472, 374, 49],
};
// ---------------------------------------------------------------------------
// WHERE THE CUT GOES — AND WHY IT WAS LANDING ON HER
//
// A CLAW MARK IS TANGENTIAL, NOT RADIAL. The claws swing on an arc about the
// shoulder, so the streaks they leave run ACROSS the strike, curving around her
// — three parallel crescents perpendicular to the line from shoulder to paw.
// The cut used to be laid out the other way: its long axis pointed along that
// line, so it ran from her chest outward like a spear, and everything from the
// midpoint back was painted on the cat throwing it. Rotating it a quarter turn
// is most of this fix, and it is why the effect never read as a swipe.
//
// The second half is the radius. A straight chord tangent to a circle lies
// entirely OUTSIDE that circle, so once the arc is tangential, keeping its
// midpoint at least RAKE_CLEAR from the shoulder puts the whole stroke clear of
// her — at every angle, at every point in the swing, whatever the body is doing.
// That is the property the old version could not have at any offset: a radial
// stroke through her shoulder always crosses her.
//
// RAKE_CLEAR is measured from the shoulder (10, -20), which sits on her front
// edge, out past the far side of her head and hips. RAKE_OUT then carries the
// mark BEYOND the claws — a swipe leaves its mark in the air the claws opened,
// not on the claws — and it is what stops a stroke this long from curling round
// her: at radius 25 an arc of 44 subtends ninety degrees and wraps her like a
// halo; the same arc at 34 subtends fifty and reads as a swipe through the air.
const RAKE_CLEAR = 31, RAKE_OUT = 12;
// how far the arc trails BEHIND the paw, as a fraction of its own length: the
// claws lead the mark they are making
const RAKE_LAG = 0.3;
function rakePlace(c, mk, aim) {
  const r = mk.r || 1;
  const R = Math.max(r + RAKE_OUT, RAKE_CLEAR);
  let ux = (mk.x - mk.sx) / r, uy = (mk.y - mk.sy) / r;
  if (aim != null) {
    // THE MARK FOLLOWS THE AIM, NOT THE PAW. The paw is high in the wind-up
    // and low in the follow-through, so a mark anchored to it landed over her
    // head mid-swing and under her feet at the end — reported exactly so:
    // "scratching under her feet instead of in front of her like a normal
    // cat." The cut's sweep still comes from the paw's travel; only its HOME
    // is now two-thirds the swing's aim, one-third the paw — a forward cut
    // marks forward at chest height, an up-cut above, a pogo below.
    const bx = Math.cos(aim), by = Math.sin(aim);
    ux = ux * 0.34 + bx * 0.66; uy = uy * 0.34 + by * 0.66;
    const n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n;
  }
  c.translate(mk.sx + ux * R, mk.sy + uy * R);
  // +x becomes the direction the paw is travelling; -y, after the caller's
  // y-flip by dir, points away from the shoulder, so the crescent bows outward
  c.rotate(mk.a + Math.PI / 2 * mk.dir);
}
// THE SLASH LAYER (handoff Part 2 D1). Called by game.js right after
// player.draw, in the same world transform the marks were resolved in. Two
// passes: the authored rake, then its glow copy — larger, blurred, additive —
// spent only when the quality dial spends glow (QUAL.glow, js/perf.js).
// A crest that changes her cut (C1) swaps the arc here, not in the body draw.
const SLASH_GLOW = { scale: 1.18, alpha: 0.45, blur: 2.5 };
function drawSlashLayer(c, pl) {
  if (!pl) return;
  // A DOWN-STRIKE IS A DIVE, NOT A CUT (owner, 2026-11-15: "the 3 lines you
  // created is working with a slash, not with going down. The going down
  // should be different"): it draws no rake, no scratch light, no edge. It
  // wears the blue it falls through (drawPlungeMeteor) and leaves a column of
  // it where it lands (plungeLand). The hero's world keeps its blade.
  if (pl.swingVis && pl.swingVis.ay > 0.5 && !(typeof isHero === 'function' && isHero())) {
    pl._slashScratch = false; pl._slashMarks = null; return;
  }
  const glow = typeof QUAL === 'undefined' || QUAL.glow;
  // the passes this frame drew (tests/slashlayer.cjs reads it); only kept on
  // frames that cut, so the loop allocates nothing otherwise
  if (pl._slashScratch || (pl._slashMarks && pl._slashMarks.length) || (pl.swingVis && pl.swingVis.crest)) G.slashPasses = [];
  // the authored scratch (the plate era's cut, single_fx.webp)
  if (pl._slashScratch) {
    pl.drawScratchWake(c, 'base');
    if (glow) pl.drawScratchWake(c, 'glow');
  }
  pl._slashScratch = false;
  // the seal's edge (C1): every weapon form, both worlds, whatever body drew
  if (drawCrestEdge(c, pl, 'base') && glow) drawCrestEdge(c, pl, 'glow');
  // the procedural body's rake, when that is the body being drawn
  const marks = pl._slashMarks;
  pl._slashMarks = null;
  if (!marks || !marks.length || !pl.swingVis) return;
  for (const mk of marks) {
    drawRake(c, pl, mk, 'base');
    if (glow) drawRake(c, pl, mk, 'glow');
  }
}
// THE SEAL'S EDGE (handoff Part 2 C1). A seal that changes how she fights has
// to be SEEN changing it, on every weapon: the claws' authored scratch, the
// sword strips and the joined blade each draw their own cut, and on top of it
// this lays one crescent of the seal's own light, built from the box the swing
// really has — its outer rim at the cut's reach, its span the cut's width, its
// thickness its weight. A reaching seal draws a longer arc, the slam a wider,
// heavier one, the quick swipes a short thin flick. Additive light only (the
// channel the art rules leave procedural); the authored arc plates that will
// replace it are queued in docs/ART_QUEUE.md §2bo.
function drawCrestEdge(c, pl, pass) {
  const sv = pl.swingVis;
  const blk = sv && !sv.charged && !sv.swirl && sv.reach ? swingCrest(sv) : null;
  if (!blk) return false;
  const p = clamp(1 - sv.t / sv.t0, 0, 1);
  if (p < 0.04) return false;                 // nothing during the wind-up
  // snaps in, holds, thins away — the cut's own envelope
  const a = p < 0.25 ? p / 0.25 : Math.pow(1 - (p - 0.25) / 0.75, 1.4);
  if (a <= 0.02) return false;
  if (G.slashPasses) G.slashPasses.push({ layer: 'crest', pass: pass || 'base', crest: sv.crest });
  const reach = sv.reach, half = sv.half;
  const lw = clamp(half * 0.17, 2.5, 16);      // the cut's weight is its width (16: the twin blades' slam is wider than 11 could say)
  const rad = Math.max(8, reach - lw / 2);     // the outer rim lands on the reach
  const span = Math.min(1.25, Math.atan2(half, Math.max(1, reach - half)));
  // the arc opens across the cut as the swing travels, then holds
  const open = Math.min(1, p / 0.4);
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.translate(pl.x + pl.w / 2, pl.y + pl.h / 2);
  c.rotate(sv.ang || 0);
  // the glow copy is the same stroke, FATTER and softened — never scaled out
  // from her centre the way the rake's copy is, because a scaled copy of this
  // arc would draw a second rim past the reach the seal really gives her
  const glowP = pass === 'glow';
  if (glowP) c.filter = 'blur(' + SLASH_GLOW.blur + 'px)';
  c.globalAlpha = a * (glowP ? SLASH_GLOW.alpha : 0.9);
  c.strokeStyle = blk.tint; c.lineCap = 'round';
  c.lineWidth = lw * (glowP ? 2 : 1);           // the halo: twice the stroke, blurred
  c.beginPath(); c.arc(0, 0, rad, -span, -span + span * 2 * open); c.stroke();
  // a thinner inner rim, so it reads as a crescent and not a ring segment
  if (glowP) { c.filter = 'none'; c.restore(); return true; }   // the halo needs no inner rim
  c.lineWidth = Math.max(1.2, lw * 0.4); c.globalAlpha *= 0.6;
  c.beginPath(); c.arc(0, 0, Math.max(4, rad - lw * 1.4), -span * 0.8, -span * 0.8 + span * 1.6 * open); c.stroke();
  c.filter = 'none';
  c.restore();
  return true;
}
// QUANTUM CLAW'S WAVE IS HER CLAW, THROWN (owner, 2026-11-29, of the Neural Tree: "still using the
// linear circles ... It does not show any flashy effect"). The wave the skill throws off every cut was a
// seven-pixel dot of the zone's glow; it now wears the fired claw-light of the slash sheet (RAKE.rake2,
// the same art her second cut leaves in the air), stood across its flight and carried along it, opening
// as it leaves and thinning as it spends. Its hit is the drawn crescent (CLAW_WAVE.r): what looks sharp cuts.
const CLAW_WAVE = { r: 11, h: 30, life: 0.34 };
function drawClawWave(c, p) {
  // its own generated wave first (skillfx 'wave': three claw ribbons flickering in flight)
  if (typeof bossVfxReady === 'function' && bossVfxReady('sk_wave')) {
    const k0 = clamp(1 - p.life / CLAW_WAVE.life, 0, 1), a0 = k0 < 0.12 ? k0 / 0.12 : Math.pow(1 - (k0 - 0.12) / 0.88, 1.1);
    return drawBossVfxLoop(c, 'sk_wave', (G.time || 0) + p.x * 0.01, p.x, p.y, CLAW_WAVE.h * 1.15, false, Math.atan2(p.vy, p.vx), a0);
  }
  const im = (typeof MEDIA_IMG !== 'undefined') ? MEDIA_IMG.slashFx : null;
  if (!im || !im.naturalWidth) return false;
  const r = RAKE.rake2, k = clamp(1 - p.life / CLAW_WAVE.life, 0, 1);
  const h = CLAW_WAVE.h * (0.8 + k * 0.35), w = r[2] / r[3] * h;
  const a = k < 0.15 ? k / 0.15 : Math.pow(1 - (k - 0.15) / 0.85, 1.2);
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha *= 0.95 * a;
  c.translate(p.x, p.y); c.rotate(Math.atan2(p.vy, p.vx));
  // the art arcs from upper-left to lower-right: a quarter turn stands it across the flight, bowed forward
  c.rotate(-Math.PI / 4);
  c.drawImage(im, r[0], r[1], r[2], r[3], -w * 0.62, -h / 2, w, h);
  c.restore();
  return true;
}
function drawRake(c, pl, mk, pass) {
  const dir = mk.dir, far = mk.far;
  if (G.slashPasses) G.slashPasses.push({ layer: 'rake', pass: pass || 'base' });
  const im = (typeof MEDIA_IMG !== 'undefined') ? MEDIA_IMG.slashFx : null;
  if (!im || !im.naturalWidth) return;
  const sv = pl.swingVis, p = clamp(1 - sv.t / sv.t0, 0, 1);
  if (p < 0.06) return;                       // nothing during the wind-up
  // the swing's aim in the MARK's (body) space: the body transform mirrors
  // with facing, so forward is +x either way — fold the facing out of ang
  const abody = Math.atan2(Math.sin(sv.ang), Math.cos(sv.ang) * (pl.faceVis || 1));
  // snaps in, holds a moment, thins away — a cut does not fade evenly
  const a = p < 0.22 ? p / 0.22 : Math.pow(1 - (p - 0.22) / 0.78, 1.5);
  if (a <= 0.02) return;
  const claw = pl.clawT > 0;
  // THE CRYSTAL'S CUT IS LIGHT. Until the authored slash sheets (ART_QUEUE
  // §1b-i) land as MEDIA keys, the purifier's arc is drawn as pure additive
  // light — the one channel the art rules leave procedural (§0.0) — and never
  // as the claw sheet, which is claw art and would put a cat's rake on a
  // sword's cut.
  if (sv.wield) { if (pass !== 'glow') drawCrystalArc(c, pl, mk, sv, p, abody); return; }   // the crystal's cut is already light
  // THE LONG RAKE IS EARNED. The wide shining arc is the best-looking thing in
  // the sheet, and spending it on every third punch from the first room leaves
  // nothing to grow into. The default finisher is a heavier version of the same
  // short cut she has been throwing all along; the long one belongs to the
  // skill, and to the feral claws.
  const longRake = claw || (typeof hasSkill === 'function' && hasSkill('reach'));
  const key = sv.combo === 2 ? (longRake ? 'xrake' : 'rake2')
    : sv.combo === 1 ? 'rake2' : 'rake1';
  const r = RAKE[key];
  // it grows through the swing, so the arc opens rather than sitting still
  // sized against HER, not against the screen: she is 36px tall, so a rake that
  // reads as a heavy blow is about her own height and not three times it
  // SIZED AGAINST HER REACH, NOT HER BODY. At her own height the arc washed
  // straight across the cat throwing it; a rake belongs in front of the paw,
  // close in, where a cat actually pulls its claws.
  const h = (sv.combo === 2 ? (longRake ? 34 : 24) : sv.combo === 1 ? 21 : 19)
    * (claw ? 1.3 : 1) * (far ? 0.9 : 1) * (0.84 + p * 0.26);
  // the art is WIDER than it is tall and its width is now the sweep, so it is
  // sized by the length of the stroke rather than by its thickness
  const w = r[2] / r[3] * h;
  c.save();
  c.globalCompositeOperation = 'lighter';
  rakePlace(c, mk, abody);
  c.scale(1, dir);                            // bow away from the shoulder
  // The finisher already has its own authored identity — the golden crossing X
  // drawn below. This sweep sits UNDER it at half strength so the third beat
  // reads as one heavier blow rather than two effects arguing.
  c.globalAlpha = a * (claw ? 0.95 : 0.8) * (sv.combo === 2 ? 0.5 : 1) * (far ? 0.8 : 1);
  if (pass === 'glow') {
    // the duplicate: the same stroke, a size up, softened, at under half
    // strength — a halo that has the cut's own shape, not a generic bloom
    c.globalAlpha *= SLASH_GLOW.alpha;
    c.filter = 'blur(' + SLASH_GLOW.blur + 'px)';
    c.scale(SLASH_GLOW.scale, SLASH_GLOW.scale);
    c.drawImage(im, r[0], r[1], r[2], r[3], -w * (0.5 + RAKE_LAG), -h / 2, w, h);
    c.filter = 'none';
    c.restore();
    return;
  }
  c.drawImage(im, r[0], r[1], r[2], r[3], -w * (0.5 + RAKE_LAG), -h / 2, w, h);
  // the strike flash: one bright burst on the frame the hitbox is live, thrown
  // at the LEADING tip of the stroke — where the claws are, not where they were
  if (p > 0.18 && p < 0.42 && sv.combo !== 2) {
    const b = RAKE.burstS;
    const bh = (sv.combo === 2 ? 22 : 15) * (claw ? 1.3 : 1);
    const bw = b[2] / b[3] * bh;
    c.globalAlpha = (1 - Math.abs(p - 0.3) / 0.12) * 0.85;
    c.drawImage(im, b[0], b[1], b[2], b[3], w * (0.5 - RAKE_LAG) - bw / 2, -bh / 2, bw, bh);
  }
  c.restore();
}
// The purifier's stroke: a tapered crescent of white light, bright at the
// leading edge, with a cold blue wash behind it. The joined blade (wield 2)
// cuts TWICE — a second crescent trails the first by a beat, which is the
// visual twin of the doubled whoosh in audio.js. All additive; no body art.
function drawCrystalArc(c, pl, mk, sv, p, abody) {
  const heavy = sv.combo === 2;
  const L = (heavy ? 50 : sv.combo === 1 ? 38 : 33) * (sv.wield === 2 ? 1.15 : 1);
  const TH = heavy ? 13 : 9;
  c.save();
  c.globalCompositeOperation = 'lighter';
  rakePlace(c, mk, abody);
  c.scale(1, mk.dir);
  const passes = sv.wield === 2 ? [0, 0.16] : [0];
  for (const off of passes) {
    const q = clamp(p - off, 0, 1);
    if (q <= 0.05) continue;
    const env = q < 0.22 ? q / 0.22 : Math.pow(1 - (q - 0.22) / 0.78, 1.5);
    if (env <= 0.02) continue;
    const grow = 0.8 + q * 0.35;
    const a0 = -Math.PI * 0.78, a1 = -Math.PI * 0.22;
    c.beginPath();
    c.arc(0, L * 0.62 * grow, L * grow, a0, a1);
    c.arc(0, L * 0.62 * grow, (L - TH) * grow, a1, a0, true);
    c.closePath();
    const g = c.createRadialGradient(0, L * 0.62 * grow, (L - TH) * grow, 0, L * 0.62 * grow, L * grow);
    g.addColorStop(0, 'rgba(140,190,255,0)');
    g.addColorStop(0.55, 'rgba(210,235,255,' + (0.5 * env) + ')');
    g.addColorStop(1, 'rgba(255,255,255,' + (0.9 * env) + ')');
    c.fillStyle = g;
    c.shadowColor = '#cfe8ff'; c.shadowBlur = 10 * env;
    c.fill();
    c.shadowBlur = 0;
    // the leading tip flashes on the frames the hitbox is live
    if (q > 0.18 && q < 0.45) {
      const tipA = a1, R2 = (L - TH / 2) * grow;
      c.globalAlpha = (1 - Math.abs(q - 0.3) / 0.16) * 0.9;
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(Math.cos(tipA) * R2, L * 0.62 * grow + Math.sin(tipA) * R2, heavy ? 4.5 : 3.2, 0, 7);
      c.fill();
      c.globalAlpha = 1;
    }
  }
  c.restore();
}
// THE BOOMERANG'S FLIGHT: T seconds out and back, R its reach, H how high it climbs where it turns; after `loop`
// of it, it homes into her paw wherever she is
const BOOMER = { T: 1.05, R: 390, H: 110, loop: 0.86 };
// The blade in flight — a dark grip with two white crystal ends, spinning.
// Drawn in world space from the game's draw pass (after projectiles).
function drawBoomer(c) {
  const b = G.boomer;
  if (!b) return;
  c.save();
  c.translate(b.x, b.y);
  c.rotate(b.spin);
  const art=typeof MEDIA_RAW!=='undefined' && MEDIA_RAW.heroJoinedProjectile;
  if(art && art.naturalWidth){
    // NOT THE SUPERCHARGE'S LIGHT (owner, 2026-12-07: the throw "looks so much similar to the supercharged sword
    // attack"): the joined blades themselves, bigger, spinning, and the path they cut shown by their own
    // after-images along the loop — never the swirl's ring of light
    c.restore();
    const S = 84, tr = b.trail || [];
    for (let i = 0; i < tr.length; i++) {
      const p = tr[i], k = (i + 1) / (tr.length + 1);
      c.save(); c.globalAlpha = 0.32 * k * k; c.translate(p.x, p.y); c.rotate(p.spin);
      c.drawImage(art, -S / 2 * (0.8 + 0.2 * k), -S / 2 * (0.8 + 0.2 * k), S * (0.8 + 0.2 * k), S * (0.8 + 0.2 * k)); c.restore();
    }
    c.save(); c.translate(b.x, b.y); c.rotate(b.spin);
    c.drawImage(art, -S / 2, -S / 2, S, S);
    c.restore();
    return;
  }
  if(typeof mediaFetch==='function')mediaFetch('heroJoinedProjectile',1);
  // the grip is a solid thing and drawn as one
  c.fillStyle = '#2a3442';
  c.beginPath(); c.roundRect ? c.roundRect(-5, -2.6, 10, 5.2, 2.4) : c.rect(-5, -2.6, 10, 5.2); c.fill();
  c.globalCompositeOperation = 'lighter';
  for (const s of [1, -1]) {
    const g = c.createLinearGradient(0, 0, s * 24, 0);
    g.addColorStop(0, 'rgba(210,235,255,0.15)');
    g.addColorStop(0.55, 'rgba(240,250,255,0.95)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.shadowColor = '#cfe8ff'; c.shadowBlur = 8;
    c.beginPath();
    c.moveTo(s * 5, -3); c.lineTo(s * 20, -1.7); c.lineTo(s * 24, 0);
    c.lineTo(s * 20, 1.7); c.lineTo(s * 5, 3);
    c.closePath(); c.fill();
  }
  c.restore();
}
// Records where a paw was, and what it was swinging around, in the context it
// was drawn in. The matrix is captured rather than the world position, because
// by the time the cut is composited the body's transform — facing mirror, run
// lean, landing squash, evolution scale and the double jump's spiral — has been
// popped, and only the matrix knows what all of that did to these two points.
function rakeMark(pl, c, sx, sy, hx, hy, dir, far) {
  (pl._rake || (pl._rake = [])).push({
    m: pl._rakeM || c.getTransform(), sx: sx, sy: sy, x: hx, y: hy,
    dir: dir == null ? 1 : dir, far: !!far,
  });
}
// THE SAGE'S LAW OF HARM (docs/combat/SAGE.md). Fighting: normal damage
// down to a hard floor at 30% — the song holds the body together past it,
// and reaching the floor drops it into the SONG-LOCK. Locked: claws glance
// (sparks and the hint line — Ratchet said it in dialogue, the fight says
// it in play); crystal strikes fill PURITY, and full purity tames it.
// Tamed: strikes are pokes, the wolves' own mercy law.
function sageStruck(e, dm, x, y) {
  if (e.tame) {
    burst(x, y, 5, '#9ffcff', 150, 0.3, 0, 2, true);
    if (typeof sfx === 'function') sfx('pick');
    return 0;
  }
  const wield = typeof wielded === 'function' ? wielded() : 'claw';
  const floor = Math.round(e.hpMax0 * 0.3);
  if (e.locked) {
    if (wield === 'claw') {
      burst(x, y, 6, '#bfe9ff', 180, 0.22, 220, 2, true);
      sfx('no');
      if ((G._sgToldT || 0) <= 0) { G._sgToldT = 4; G.toast(t('sg_hint')); }
      return 0;
    }
    e.pureM += (wield === 'crystal2' ? 0.34 : 0.25);
    e.hurtT = 0.15;
    burst(x, y, 14, '#ffffff', 260, 0.5, 60, 3, true);
    sfx('bosshit');
    G.hitStop = Math.max(G.hitStop, 0.06);
    if (e.pureM >= 1) sageTame(e);
    return 0;
  }
  e.struck = true;
  if (e.hp - dm <= floor) {
    e.hp = floor; e.locked = true; e.hurtT = 0.2;
    e.coilT = e.gatherT = e.lungeT = e.windedT = 0; e.ringR = null;
    if(typeof sageDuelReset==='function')sageDuelReset(e,'locked');
    G.flash = Math.max(G.flash, 0.3);
    cam.shake = Math.max(cam.shake, 6);
    sfx('tell');
    if (!G.save.flags.sgLockSeen) { G.save.flags.sgLockSeen = 1; G.toast(t('sg_lock')); persist(); }
    return dm;
  }
  e.hp -= dm; e.hurtT = 0.2;
  return dm;
}
// EVERY SAGE IS SOMEBODY. Seven chambers, seven identities, and what each
// one gives is what its kingdom valued — a cell kept safe, a mending kit,
// teaching, weight of metal. The identity card carries the cave's story
// beat; the gift closure carries its economy. A chamber with no row falls
// back to the generic payout, so a new network is never silently giftless.
const SAGE_GIFT = {
  GA1D: () => invAdd('batt'),                                    // a cell, kept safe
  GA2D: () => { invAdd('kit'); G.save.scrap += 80; },            // what a pack values
  GB1D: () => { G.save.iq += 25; if (typeof k2Robo === 'function' && k2Robo()) G.grantRelic('sigil3'); },   // it teaches — and gives back the vault's last seal (conduits-road.js)
  GC1D: () => { G.save.scrap += 200; },                          // weight of metal
  GD1D: () => { G.save.scrap += 150; G.save.iq += 10; },         // the Archives hoard
  GX1D: () => { G.save.scrap += 120; G.save.iq += 15; },         // tribute to the sword
  GE1D: () => invAdd('batt'),                                    // it knelt closest and held on
};
function sageTame(e) {
  if(typeof sageDuelReset==='function')sageDuelReset(e,'pure');
  e.tame = 1; e.locked = false; e.calm = true; e.pureM = 1;
  const key = 'sageTame_' + G.roomId;
  G.save.flags[key] = 1;
  // the duel track resolves: the chamber goes back to its zone's own quiet
  // (the zone key is what loadRoom itself plays for a non-boss room)
  if (e.duelMus && typeof setMusic === 'function' && G.roomDef) setMusic(G.roomDef.mus || G.roomDef.zone);
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  // A RESCUE, NOT A KILL (owner, 2026-10-09: "The Sage is rescued, not killed.
  // Cleansing must look and read differently from destroying an enemy"). No
  // fanfare-and-burst — that is the kill's vocabulary. The cleansing light
  // (js/progress.js) and the words for what happened.
  if (typeof cleanseBegin === 'function' && !(typeof isHero === 'function' && isHero())) {
    cleanseBegin(e.x, e.y, e.w, e.h, 'pg_rescued');
    if (G.roomId === 'GA1D') {
      G.toast(t('pg_sage_free'));
    }
  } else {
    sfx('win');
    G.flash = Math.max(G.flash, 0.5);
    G.addRing(cx, cy);
    burst(cx, cy, 30, '#ffffff', 320, 0.9, 60, 3, true);
  }
  burst(cx, cy, 18, '#57a8ff', 120, 1.1, -40, 2.6, true);
  // THE GIFT — the cave gives "instead of taking from the tamed sage"
  if (!G.save.flags['sageGift_' + G.roomId]) {
    G.save.flags['sageGift_' + G.roomId] = 1;
    (SAGE_GIFT[G.roomId] || (() => { G.save.scrap += 120; G.save.iq += 15; }))();
    const ik = 'sg_t_' + G.roomId;
    const nm = t(ik) === ik ? t('sg_tamed') : t(ik);
    const ds = t(ik + 'd') === ik + 'd' ? t('sg_tamedd') : t(ik + 'd');
    if (typeof showItem === 'function') showItem(nm, ds);
    if (typeof iqNudge === 'function') iqNudge();
    // THE MAP IS HANDED OVER, SEEN (owner, 2026-11-20: "this agent should give
    // me the map after purifying him, which he did not ... and I still don't
    // know how to access the map. It should be simpler and more direct"): when
    // this purification is what unlocks it, the chart flies from the agent to
    // the map button, and the button pulses — with an arrow on it — until she
    // opens it once (drawMapGive / drawMapButton, js/game.js)
    if (typeof mapUnlocked === 'function' && mapUnlocked() && !G.save.flags.mapSeen) {
      G.save.flags.mapSeen = 1; G.mapGive = { t: 0, wx: cx, wy: cy }; G.mapBtnNew = 1; G.mapPointT = 9;
    }
  }
  // THE RULE, FOR SAGES TOO: "defeating a boss or a sage always reveals a
  // cave." Chamber sages are already inside theirs; a future SURFACE sage
  // needs only a GATE_ROOM row gated on 'sageTame_<its room>' and this
  // fires the reveal the moment it is purified.
  for (const rid in (typeof GATE_ROOM !== 'undefined' ? GATE_ROOM : {})) {
    if (!gateDoorsAll(rid).some(d => d.need === key || d.lock === key)) continue;
    G.toast(t('cave_open'));
    sfx('chargeReady');
    break;
  }
  // "I CAN CLOSE OUR END" — the promise kept in the room she is standing in,
  // not only in the rooms she walks into next (comic p26: the audit asked for
  // the coordinated shutdown and the machines' reaction, and had only the
  // reveal). Everything still hunting her in the chamber stands down at the
  // moment the halo turns, which is the only frame where the player can see
  // that the sage did it rather than that the room happened to be empty.
  for (const o of (G.enemies || [])) {
    if (!o || o === e || o.dead || o.kind === 'sage') continue;
    const wasCalm = o.calm;
    // the ones that were people are freed with it — even one the Braid had
    // already calmed — and wear the cure's circle
    if (o.actorRole === 'infected-person' && !o.rescued) {
      o.rescued = true; o.disabled = false;
      if (typeof cleanseBegin === 'function') cleanseBegin(o.x, o.y, o.w, o.h, 'pg_freed', null, true);
    }
    o.calm = true; o.hypnoT = 1e9;
    if (wasCalm) continue;
    o.stagT = 0;
    burst(o.x + o.w / 2, o.y + o.h / 2, 9, '#37ffd0', 110, 0.7, -12, 2.2, true);
  }
  if (typeof firstSageRevelation === 'function') firstSageRevelation();
  persist();
}
// THE SAGE, DRAWN — a robed machine monk, hooded, kneeling half-inside the
// song. Engine-drawn first pass in the minion fallback style; authored
// plates queued (ART_QUEUE). A purified one shows blue from the light pass;
// an infected one wears nothing but its body (the halo it had is withdrawn).
function drawSage(c, e) {
  const cx = e.x + e.w / 2, base = e.y + e.h;
  const t2 = e.anim;
  const kneel = e.locked || e.tame;
  const bob = kneel || (typeof sageDuelActive==='function'&&sageDuelActive(e)) ? 0 : Math.sin(t2 * 2.2) * 1.6;
  // NOTHING IS DRAWN BEHIND IT (owner, 2026-11-17: "remove the ring"). While
  // she carried crystal light an infected agent wore a dark disc with an ember
  // ring stroked round it — a red circle framing the body, which is the line
  // NO LIGHT ROUND A BODY refuses. The crystal's sense still counts it
  // (drawLights); the body is told by its own art.
  // THE AUTHORED SAGE (§2e): six plates indexed by the same state the whole
  // fight reads — amber on exactly the three telegraph states, ember gone and
  // crystal blue on pure. The procedural monk below stays as the fallback
  // while a plate is in flight, which is the house arrangement everywhere.
  const sagePlate = e.tame ? 'sagePure'
    : e.locked ? 'sageLock'
    : e.gatherT > 0 ? 'sageGather'
    : e.coilT > 0 ? 'sageCoil'
    : e.lungeT > 0 ? 'sageLunge' : 'sageStand';
  // per-state height: the silhouettes are genuinely different shapes, so each
  // maps its own opaque-box height to the body rather than one shared number
  const sageH = { sagePure: 0.72, sageLock: 0.66, sageLunge: 0.62 }[sagePlate] || 1.12;
  const sageFlip = !!(typeof player !== 'undefined' && player && player.x + player.w / 2 < cx);
  // THE EXHALE HAS A BODY. The sage's opening (windedT, docs/combat/SAGE.md)
  // drew the plain standing plate, so the one window the duel is built round
  // looked exactly like the sage waiting to strike. It now BOWS over the spent
  // breath — doubled forward toward her, shoulders sunk — pivoted on its feet,
  // until an authored exhale plate comes off THE FIRING LIST (ART_QUEUE §2cc).
  const exhale = !kneel && (e.windedT || 0) > 0;
  // ...and now it has its own plate and its own walk (ART_QUEUE §2cc-vii),
  // both authored three-quarter facing LEFT, so they turn toward her the
  // opposite way to the front-on set. The bow transform stays only as the
  // fallback while the exhale plate is in flight. Cell heights are matched to
  // the standing plate's 1.12 hitboxes of body (the bow stands a little lower).
  // (the rig, where one has landed — js/agentrig.js: the same body posed from parts. THE MIX,
  // owner 2026-11-17: "rig for motion and plates for big poses". rigK says who has the body
  // this frame: 1 the rig alone · 2 the plate alone (the rig kept its pose and stood aside) ·
  // between 0 and 1 the rig is drawn and this pose's plate fades in over it at that share.)
  const rigK = typeof agentRigDraw === 'function' ? (agentRigDraw(c, e) || 0) : 0;
  const rigUnder = rigK > 0 && rigK < 1;
  if (rigUnder) { c.save(); c.globalAlpha *= rigK; }
  let sageDrew = rigK === 1 || (typeof drawSageDuelBody==='function'&&drawSageDuelBody(c,e));
  const towardHer = !sageFlip;
  // (this chamber's agent, if it has been fired: its own picture of each state — AGENT_ART)
  const AK = typeof agentKey === 'function' ? agentKey : (k) => k;
  const AH = typeof agentHeight === 'function' ? agentHeight : (k, h) => h;
  const AL = typeof agentLeft === 'function' ? agentLeft : () => false;
  // a lunge that is under way keeps the way it was thrown: stepping through it must not turn the picture round
  const agentFace = (e.lungeT > 0 && Math.abs(e.vx || 0) > 1) ? e.vx > 0 : towardHer;
  if (!sageDrew && exhale && typeof drawStripCell === 'function')
    sageDrew = drawStripCell(c, AK('sageExhale'), 0, 1, cx, base, e.h * AH('sageExhale', 1.07), towardHer);
  else if (!sageDrew && !kneel && sagePlate === 'sageStand' && Math.abs(e.vx || 0) > 12 && typeof drawStripCell === 'function') {
    // one stride per 56 px of floor it covers (moveEnt's walkD), like every
    // walker — never the clock, or the robe would pace faster than the feet
    const cell = Math.floor(((((e.walkD || 0) / 56) % 1) + 1) % 1 * 8);
    sageDrew = drawStripCell(c, AK('sageWalk8'), cell, 8, cx, base + bob, e.h * AH('sageWalk8', 1.155), towardHer);
  }
  if (!sageDrew) {
    if (exhale) {
      c.save();
      c.translate(cx, base); c.rotate((sageFlip ? -1 : 1) * 0.2); c.scale(1.08, 0.8); c.translate(-cx, -base);
    }
    try {
      sageDrew = typeof drawPlateAnchored === 'function' &&
        drawPlateAnchored(c, AK(sagePlate), cx, base + bob, e.h * AH(sagePlate, sageH), AL(sagePlate) ? agentFace : sageFlip, true);
    } finally { if (exhale) c.restore(); }
  }
  if (rigUnder) { c.restore(); sageDrew = true; }       // (the rig is under it: never the drawn fallback on top)
  if (sageDrew) {
    // the plate carries the body; the ring, purity bar and halo still ride it
  } else {
  c.save();
  c.translate(cx, base + bob);
  const lean = kneel ? 0 : clamp(e.vx / 260, -1, 1) * 0.12;
  c.rotate(lean);
  const H2 = kneel ? e.h * 0.72 : e.h;
  const coil = e.coilT > 0 ? 1 - e.coilT / TELL_SWIPE : 0;
  const gath = e.gatherT > 0 ? 1 - e.gatherT / TELL_HEAVY : 0;
  // the robe — a tapered cowl, torn at the hem
  const rg = c.createLinearGradient(0, -H2, 0, 0);
  rg.addColorStop(0, e.tame ? '#54687e' : '#54404c');
  rg.addColorStop(1, e.tame ? '#242f3c' : '#241820');
  c.fillStyle = rg;
  c.beginPath();
  c.moveTo(-4, -H2);
  c.quadraticCurveTo(-13 - coil * 3, -H2 * 0.55, -11, 0);
  for (let k = -11; k < 11; k += 4) c.lineTo(k + 2, k % 8 === 1 ? -3 : 0);
  c.lineTo(11, 0);
  c.quadraticCurveTo(13 + coil * 3, -H2 * 0.55, 4, -H2);
  c.closePath(); c.fill();
  // the rim light — one lit edge, so the silhouette reads against dark rock
  // (black-on-black was invisible in the render-and-look pass)
  c.strokeStyle = e.tame ? '#8fb0cc' : '#8a6a7a';
  c.lineWidth = 1.4; c.globalAlpha = 0.85;
  c.beginPath();
  c.moveTo(-4, -H2);
  c.quadraticCurveTo(-13 - coil * 3, -H2 * 0.55, -11, 0);
  c.stroke();
  c.globalAlpha = 1;
  // the hood — deep, and nothing in it but the eyes
  c.fillStyle = e.tame ? '#2c3a4c' : '#241820';
  c.beginPath();
  c.ellipse(0, -H2 + 4, 9, 8, 0, Math.PI * 0.95, Math.PI * 2.05);
  c.quadraticCurveTo(7, -H2 + 12, 0, -H2 + 13);
  c.quadraticCurveTo(-7, -H2 + 12, -9, -H2 + 4);
  c.closePath(); c.fill();
  c.fillStyle = '#05070a';
  c.beginPath(); c.ellipse(0, -H2 + 8, 6, 5.5, 0, 0, 7); c.fill();
  // gathering: ember light pools in the sleeves
  if (gath > 0) {
    c.save(); c.globalCompositeOperation = 'lighter';
    c.globalAlpha = gath;
    for (const s of [-1, 1]) {
      c.fillStyle = '#ff8a4a'; c.shadowColor = '#ff5a2a'; c.shadowBlur = 10;
      c.beginPath(); c.arc(s * (12 + gath * 4), -H2 * 0.4, 3 + gath * 2.5, 0, 7); c.fill();
    }
    c.shadowBlur = 0; c.restore();
  }
  // the eyes — ember while the song holds it, blue once it lets go
  const hot = e.coilT > 0 || e.gatherT > 0 || e.lungeT > 0;
  const ec = e.tame ? '#6ac8ff' : hot ? '#ff7a3a' : '#c85a3a';
  c.fillStyle = ec; c.shadowColor = ec; c.shadowBlur = hot ? 9 : 5;
  const blink = e.locked ? 0.6 + Math.sin(t2 * 6) * 0.4 : 1;
  c.globalAlpha = blink;
  for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 2.6, -H2 + 8, 1.4, 0, 7); c.fill(); infEyeMark(c, s * 2.6, -H2 + 8); }
  c.globalAlpha = 1; c.shadowBlur = 0;
  c.restore();
  }
  // the ember ring HUGS THE GROUND — it hurts her feet, so it is drawn at
  // her feet: a squashed ellipse crawling outward, not a hoop in the air
  // (the first render read as a giant circle over the whole room)
  if (e.ringR != null) {
    const origin=typeof sageRingOrigin==='function'?sageRingOrigin(e):{x:cx,y:base};
    c.save(); c.globalCompositeOperation = 'lighter';
    c.globalAlpha = clamp(1 - e.ringR / 250, 0.12, 0.55);
    c.strokeStyle = '#ff6a3a'; c.lineWidth = 3;
    c.shadowColor = '#ff5a2a'; c.shadowBlur = 6;
    c.beginPath(); c.ellipse(origin.x, origin.y, e.ringR, 9, 0, Math.PI, Math.PI * 2); c.stroke();
    // sparks riding the wavefront
    for (const s of [-1, 1]) {
      c.fillStyle = '#ffb08a';
      c.beginPath(); c.arc(origin.x + s * e.ringR, origin.y - 2, 2, 0, 7); c.fill();
    }
    c.shadowBlur = 0; c.restore();
  }
  // purity, shown: the lock chant dims as the crystal fills it
  if (e.locked && e.pureM > 0) {
    c.save(); c.globalCompositeOperation = 'lighter';
    c.globalAlpha = 0.5 + e.pureM * 0.4;
    c.fillStyle = '#ffffff'; c.shadowColor = '#cfe8ff'; c.shadowBlur = 8;
    c.fillRect(cx - 14, base - e.h - 10, 28 * clamp(e.pureM, 0, 1), 3);
    c.restore();
  }
}
// THE ROBOT BAT, DRAWN. Hanging: folded wing panels around the body, head
// down, one red optic — one more dark shape in the ceiling until it shivers.
// Flying: angular metal wings flapping from the shoulder joint. All paths
// and gradients, in the minion fallback style; authored plates queued.
function drawBat(c, e) {
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  const hang = !!e.hang;
  const shiver = hang && e.holdT > 0 ? Math.sin((e.anim || 0) * 42) * 1.6 : 0;   // sim clock, never the wall's
  const flap = Math.sin(e.anim * 18) * (e.diveT > 0 ? 0.9 : 0.6);
  // THE AUTHORED BAT (§2d): five plates on the same reads the fallback uses.
  // hang is the only one with its optic dark; shiver rattles amber out of the
  // seams; flap_up/flap_dn alternate on the stride counter; dive is the
  // swept-back arrowhead. Hanging plates are authored head-down, so they
  // anchor from the ceiling by their opaque top; fliers centre on the body.
  const batPlate = hang ? (e.holdT > 0 ? 'batShiver' : 'batHang')
    : e.diveT > 0 ? 'batDive'
    : (Math.sin(e.anim * 18) > 0 ? 'batFlapUp' : 'batFlapDn');
  // THE FLIGHT IS FILMED (ART_QUEUE §2cc-vii): one full wingbeat in six
  // measured-distinct cells, on the same 18 rad/s beat the two plates
  // alternated on, so nothing about its rhythm changes — only that the wing
  // now passes THROUGH the stroke instead of jumping between its ends.
  // Cell height matches the plates' drawn wingspan (1.8 hitboxes across).
  if (!hang && batPlate !== 'batDive') {
    const cell = Math.floor(((((e.anim || 0) * 18) / (Math.PI * 2)) % 1 + 1) % 1 * 6);
    const sh = e.h * 1.85;
    if (typeof drawStripCell === 'function' && drawStripCell(c, 'batFlight6', cell, 6, cx, cy + sh / 2, sh, e.vx > 0)) return;
  }
  const batH = e.h * (hang ? 1.3 : batPlate === 'batDive' ? 1.15 : 1.75);
  const batBase = hang ? e.y + batH : cy + batH / 2;
  // FACING PER PLATE: the flap plates were authored facing LEFT and the dive
  // facing RIGHT, and one shared mirror rule flew the flapping bat backwards
  // between every dive
  const batFlip = !hang && (batPlate === 'batDive' ? e.vx < 0 : e.vx > 0);
  if (typeof drawPlateAnchored === 'function' &&
      drawPlateAnchored(c, batPlate, cx + shiver, batBase, batH, batFlip, true)) return;
  c.save();
  c.translate(cx + shiver, cy);
  if (hang) c.scale(1, -1);                    // head down, feet in the rock
  // body — a gunmetal teardrop
  const bg = c.createLinearGradient(0, -9, 0, 9);
  bg.addColorStop(0, '#3a4450'); bg.addColorStop(1, '#1c232c');
  c.fillStyle = bg;
  c.beginPath(); c.ellipse(0, 0, 6.5, 9, 0, 0, 7); c.fill();
  // wings — folded shells while hanging, angular panels in flight
  c.fillStyle = '#242e3a';
  c.strokeStyle = '#39434f'; c.lineWidth = 1;
  for (const s of [-1, 1]) {
    c.save();
    if (hang) {
      c.translate(s * 4.5, -1);
      c.rotate(s * 0.18 + shiver * 0.05 * s);
      c.beginPath();
      c.moveTo(0, -7); c.quadraticCurveTo(s * 7, -2, s * 5, 8);
      c.quadraticCurveTo(s * 2, 10, 0, 7); c.closePath();
      c.fill(); c.stroke();
    } else {
      c.translate(s * 5, -3);
      c.rotate(s * (0.5 + flap));
      c.beginPath();
      c.moveTo(0, 0); c.lineTo(s * 13, -4); c.lineTo(s * 16, 2);
      c.lineTo(s * 9, 3); c.lineTo(s * 12, 8); c.lineTo(s * 3, 6);
      c.closePath(); c.fill(); c.stroke();
    }
    c.restore();
  }
  // claw feet gripping the rock (they read as the attachment)
  if (hang) {
    c.strokeStyle = '#4a5663'; c.lineWidth = 1.6;
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(s * 2, 8); c.lineTo(s * 3.4, 11.5); c.stroke();
    }
  }
  // the optic — dull while it sleeps, hot through the shiver and the dive
  const hot = e.holdT > 0 || e.diveT > 0;
  c.fillStyle = hot ? '#ff5f6d' : '#7a3540';
  if (hot) { c.shadowColor = '#ff5f6d'; c.shadowBlur = 8; }
  c.beginPath(); c.arc(0, hang ? 5.5 : -4.5, 2.1, 0, 7); c.fill();
  if (!hang) infEyeMark(c, 0, -4.5);
  c.shadowBlur = 0;
  c.restore();
}
// EVERY GUARDIAN'S REAL BODY, AND THE SHEET IT ARRIVES IN. One table, checked
// per kind. If a kind is in here it has authored art and must never be drawn as
// anything else — not as the driller it was prototyped from, not as another
// guardian whose sheet happens to be in memory.
const BOSS_ART = {
  glitch: 'beastParts',      // NULLFANG      — the lion
  brood: 'th_run',           // TALONHOST     — the robot peregrine (js/talon.js)
  zero: 'glaciereParts',     // GLACIERE      — the unicorn
  atlas: 'dragonParts',      // FURNACE CHOIR — the dragon
  prism: 'prismParts',       // PRISM PROWLER — the cat
  mother: 'motherParts',     // MOTHER-V      — the Null Core
};
// It is there; its body just has not come over the wire yet. A dark mass with a
// live rim and two eyes reads as "something enormous, in the dark, watching" —
// which is the right thing to be looking at for the half second this lasts, and
// is honest in a way that showing the wrong creature never was.
function drawBossHold(c, b) {
  // a freed guardian is never a menace in the dark: nothing until his own body lands
  if (b && b.purified) return;
  const P = PAL[G.roomDef.zone];
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  const pu = 0.5 + Math.sin((b.anim || 0) * 3) * 0.5;
  c.save();
  c.fillStyle = 'rgba(7,10,16,0.94)';
  c.beginPath(); c.ellipse(cx, cy, b.w * 0.56, b.h * 0.56, 0, 0, 6.2832); c.fill();
  c.globalAlpha = 0.22 + pu * 0.28; c.strokeStyle = P.glow; c.lineWidth = 2.5; c.stroke();
  c.globalAlpha = 0.45 + pu * 0.55; c.fillStyle = P.glow;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.ellipse(cx + s * b.w * 0.15, cy - b.h * 0.16, 3.6, 2.3, 0, 0, 6.2832);
    c.fill();
    infEyeMark(c, cx + s * b.w * 0.15, cy - b.h * 0.16);
  }
  c.restore();
}
// ---------------------------------------------------------------------------
// HOW LONG A WARNING HAS TO BE. Not a feel value — a computed one:
//
//     tell = reaction time + time for the dodge to actually clear + buffer
//
// Simple visual reaction is ~250 ms for an adult and 280-350 ms at 8-10 years
// old; choosing between four possible attacks is slower still. The dash needs
// ~80 ms to carry her out of a swipe box, and rAF plus display latency eats
// ~50 ms before she ever sees the frame. That puts the floor at half a second
// for the player this game is built for. Hornet, in Hollow Knight, telegraphs
// between 0.5 and 0.66 s — these are the same numbers arrived at twice.
const TELL_SWIPE = 0.5, TELL_FAST = 0.35, TELL_HEAVY = 0.7;
// THE CRESCENT (Player.crescent): px, px/s. Stepped and drawn here because it
// outlives the swing that threw it.
const CRESCENT = { reach: 380, v: 940, h: 96, w: 46, step: 230, col: '#8fe6ff', hot: '#ffffff' };
function crescentStep(dt) {
  const L = G.crescents; if (!L || !L.length) return;
  for (let i = L.length - 1; i >= 0; i--) {
    const w = L[i]; w.t += dt;
    const adv = CRESCENT.v * dt; w.x += w.dir * adv; w.left -= adv;
    const hb = { x: w.x - CRESCENT.w / 2, y: w.y - w.h / 2, w: CRESCENT.w, h: w.h };
    const targets = G.enemies.concat(G.boss && !G.boss.dead && G.boss.st !== 'intro' && G.boss.st !== 'dorm' && !(typeof nfHidden === 'function' && nfHidden(G.boss)) ? [G.boss] : []);
    for (const e of targets) {
      if (e.dead || e.disabled || e.rescued || w.hit.has(e) || (typeof isPet === 'function' && isPet(e))) continue;
      if (!aabb(hb, hurtBoxOf(e))) continue;
      w.hit.add(e);
      if (dealDmg(e, w.dm, w.el, e.x + e.w / 2, e.y + e.h / 2, true, 'burst') <= 0) continue;
      e.hurtT = 0.2;
      attackKnock(e, 'burst', w.dir, -0.25);
      if (w.by && w.by.gainVolts) w.by.gainVolts(11);
      G.hitStop = Math.max(G.hitStop, e instanceof Boss ? 0.09 : 0.06);
      cam.shake = Math.max(cam.shake, 6);
      burst(e.x + e.w / 2, e.y + e.h / 2, 18, CRESCENT.hot, 360, 0.4, 60, 4, true);
      sfx(e instanceof Boss ? 'bosshit' : 'hit');
      if (e.hp <= 0) e.die(w.dir, -0.3);
    }
    // what a blade's light cuts on its way: brittle rock, the pile, hostile shots
    const tx = Math.floor(w.x / TILE);
    for (let ty = Math.floor(hb.y / TILE); ty <= Math.floor((hb.y + hb.h - 1) / TILE); ty++) if (tileAt(tx, ty) === 'B') G.breakTile(tx, ty);
    if (typeof rubbleHit === 'function' && !w.rub && rubbleHit(hb, true)) w.rub = 1;
    for (const pr of G.projs) if (!pr.friendly && !pr.dead && aabb(hb, pr.box())) { pr.dead = true; burst(pr.x, pr.y, 6, pr.color, 150, 0.25, 300, 2, true); }
    if (!G.artProbe && chance(dt * 70)) addPart(w.x - w.dir * rnd(4, 26), w.y + rnd(-w.h * 0.45, w.h * 0.45), -w.dir * rnd(30, 140), rnd(-40, 40), rnd(0.18, 0.4), chance(0.4) ? CRESCENT.hot : CRESCENT.col, rnd(1.4, 2.6), 0, true);
    // it ends at its reach, or against the rock
    const wtx = Math.floor((w.x + w.dir * 10) / TILE);
    const wall = solidAt(wtx, Math.floor(w.y / TILE)) && solidAt(wtx, Math.floor((w.y - w.h * 0.3) / TILE));
    if (w.left <= 0 || wall || w.x < 4 || w.x > G.roomDef.w * TILE - 4) {
      if (!G.artProbe) burst(w.x, w.y, wall ? 20 : 10, CRESCENT.col, wall ? 320 : 200, 0.4, 40, 3, true);
      if (wall) { cam.shake = Math.max(cam.shake, 4); sfx('hit'); }
      L.splice(i, 1);
    }
  }
}
// the cut itself: light, drawn where it is — a tall crescent, its hot edge
// leading, the last of it thinning as it runs out of reach
function drawCrescents(c) {
  const L = G.crescents; if (!L || !L.length) return;
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (const w of L) {
    const fade = Math.min(1, w.left / 90) * Math.min(1, w.t / 0.04 + 0.4), H = w.h / 2;
    for (let g = 4; g >= 0; g--) {
      const bx = w.x - w.dir * g * 15, a = fade * (g ? 0.26 / g : 1), k = 1 - g * 0.07;
      c.save(); c.translate(bx, w.y); c.scale(w.dir, 1);
      const gr = c.createLinearGradient(-10, 0, 26, 0);
      gr.addColorStop(0, 'rgba(143,230,255,0)'); gr.addColorStop(0.55, 'rgba(143,230,255,' + (0.55 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,' + (0.95 * a).toFixed(3) + ')');
      c.fillStyle = gr;
      c.beginPath();
      c.moveTo(-6, -H * k); c.quadraticCurveTo(34 * k, -H * 0.42 * k, 26 * k, 0); c.quadraticCurveTo(34 * k, H * 0.42 * k, -6, H * k);
      c.quadraticCurveTo(12 * k, H * 0.3 * k, 10 * k, 0); c.quadraticCurveTo(12 * k, -H * 0.3 * k, -6, -H * k);
      c.fill();
      if (!g) {
        const gl = c.createRadialGradient(14, 0, 2, 14, 0, H * 1.25);
        gl.addColorStop(0, 'rgba(143,230,255,' + (0.30 * fade).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(143,230,255,0)');
        c.fillStyle = gl; c.beginPath(); c.ellipse(14, 0, H * 0.8, H * 1.25, 0, 0, 7); c.fill();
      }
      c.restore();
    }
  }
  c.restore();
}
// what each successive down-strike off a guardian's back is worth, until her
// feet find the floor again (Player.update, the swing)
// a pod she strikes is used only with no hostile body this near it (px, either side): a whiff beside
// a pod in the middle of a fight must not dock her into a 1.4 s rest
const POD_STRIKE_CLEAR = 300;
const POGO_FADE = [1, 0.5, 0];
// how long she must leave a guardian's back alone before a down-strike is whole again
const POGO_MEMORY = 5.0;
// Every state whose whole job is to say "this is coming". The cue fires when
// the state is ENTERED, centrally, so a new attack cannot be written without
// one — which is exactly how the old swipe ended up with its sound on the hit
// instead of on the warning.
// THE STATE NAME IS THE CONTRACT. Any boss state whose name matches this fires
// the tell cue exactly once on entry, which is how the audio channel of every
// telegraph in the game gets handled without a boss author having to remember
// it. The corollary is the trap: a wind-up state named something that does NOT
// match is silently a ONE-CHANNEL telegraph, and nothing warns you.
//
// 'roar' is here because of exactly that. NULLFANG's roar opens with a 500 ms
// inhale — orb gathering in the throat, debris lifting off the floor — and then
// shoves the player across the room. The inhale is a real telegraph and it had
// no sound of its own: the only audio was `roar_beast`, which plays 500 ms
// LATER and is the hit, not the warning. On the game's FIRST boss, whose entire
// job is to prove the telegraph contract is real before any later fight can
// rely on the player trusting it.
// 'volley' and 'broodcall' joined it for the same reason 'roar' did, found the
// same way one zone later: TALONHOST spends 900 ms hauling itself to centre-top
// with its wings loading before a seven-feather fan leaves, and 500 ms with its
// head thrown back before the screech that calls the brood. Both are real
// telegraphs, both were visual-only, and neither is called anything a list of
// wind-up-sounding words would ever have contained.
//
// Which is the actual lesson: a lexical rule cannot find these. `tests/tells.cjs`
// no longer guesses from state names — it watches for states that set `windT`,
// because setting windT IS the engine declaring "I am winding up", and any state
// that declares that and earns no cue is a one-channel telegraph by construction.
const TELL_ST = /warn|charge|crouch|coil|lock|prep|spin|gather|roar|volley|broodcall|forgebell|hymn|stoopclimb/i;
// ONE COLOUR THAT MEANS ONE THING. The Hue Law already says crimson is infected
// and cyan is clean — but those encode WHOSE side a thing is on, and nothing in
// the palette meant "this is about to hit you". A tell needs a channel of its
// own, used by nothing else, the way Cuphead's pink means parryable everywhere
// with no exceptions. This amber is that channel. It is also paired with motion
// and sound in every use, because roughly one man in twelve cannot rely on hue.
const TELL_COL = '#ffc24a';
const BURST_VOLTS = 25;
// how tall the charge storm stands, feet to ear-tips, in world px: the drawn
// plate, not the 36 px collider (measured against the idle plate in A1)
const CHARGE_BODY_H = 58;
// GLACIERE'S REST BEAT, in one place because it was wrong in five.
//
// Measured over twenty-five seconds of a real fight: SIXTY-TWO PER CENT of her
// samples were `idle`. Every power ended with `this.st = 'idle'; this.t = 2.1`
// — a two-second pause after a half-second telegraph — so the fight she
// actually presents is a hovering unicorn waiting for a timer, punctuated. The
// tell is not the problem and never was; the silence after it is.
//
// A rest beat has a job: it is the window you attack into. It has to be long
// enough to be a window and short enough that you are still being fought.
// Roughly one second, tightening as she loses, with a little variance so the
// rhythm is not a metronome you can set your watch by.
function glcRest(b) { return bossRest(b, 0.85); }
// ...and it was wrong for all six, which is why this is now one function.
//
// Measured against a player who MOVES (tests/bosspace.cjs — the earlier figures
// came from a stationary target, which is not the fight), the roster spent
// between 57% and 73% of every encounter in `idle`. FURNACE CHOIR was the
// clearest case and the shape is identical in all of them: a half-second
// telegraph, an attack, and then THREE SECONDS of a guardian standing still.
// That is not a punish window. It is a queue.
//
// A rest beat has one job: be the window the player attacks INTO. Long enough
// to land the three-hit combo — about 0.7 s — and short enough that they are
// still being fought. `k` scales it for a power that has earned a longer
// breath: a room-clearing rite gets one, a jab does not.
function bossRest(b, k) {
  // 0.72 s is the floor, not a feel value: that is what her three-hit combo
  // takes to land, and a window shorter than the punish it exists for is a
  // tease. Phase two drops under it deliberately — by then she is expected to
  // take the first two hits and leave.
  const base = b.phase === 2 ? rnd(0.45, 0.62) : rnd(0.74, 0.98);
  return base * (k || 1);
}
// a held wind-up glides to a stop rather than stopping dead — the tell is
// still a stillness, it just arrives like one
function glcBrake(b, k, dt) { const f = Math.exp(-k * dt); b.vx *= f; b.vy *= f; }
// how long she HOLDS at hitting height after each power, [phase 1, phase 2].
// 0.6-1.0 s is the plan's band: one clean three-hit combo is 0.72 s, so the
// short end is "one combo and leave" and the long end is reserved for the
// powers that asked the most of the player to survive (the nova you crowded
// her into, the hush). Phase two tightens every one — toward one hit, never
// below it (boss-openings §1).
const GLC_HOLD = {
  lance: [0.8, 0.7], shard: [0.8, 0.7], dash: [0.8, 0.65], prison: [0.75, 0.65],
  orbs: [0.95, 0.75], nova: [0.9, 0.75], az: [1.0, 0.85], dc: [0.65, 0.65],
};
// (glcRecover, the recovery that comes down to her ice: js/glaciere-perch.js)
// every power's wind-up, in one place, so a chained power is told exactly as
// fully as a drawn one — a chain may add a link, never shorten a tell
function glcCast(b, mv, px, py) {
  if (mv === 'lance') { b.st = 'lancewarn'; b.t = 0.7; b.windT = 0.5; sfx('castice'); }
  else if (mv === 'shard') { b.st = 'shardwarn'; b.t = 0.5; b.windT = 0.4; sfx('castice'); }
  else if (mv === 'dash') { b.st = 'dashwarn'; b.t = 0.55; b.windT = 0.5; b.glcDashDir = 0; sfx('dash'); }
  else if (mv === 'orbs') { b.st = 'orbs'; b.t = 1.0; b.windT = 0.5; sfx('castice'); }
  else {
    // THE PRISON GETS ITS OWN STATE. It used to be cast from inside `idle`,
    // which made idle itself a one-channel wind-up: no way to look at a
    // hovering guardian and know a cage is coming.
    b.st = 'prisonwarn'; b.t = 0.5; b.windT = 0.5; b.prisonAim = { x: px, y: py }; sfx('prison');
  }
}
// TALONHOST'S WINDOWS. Every move ends low now: the fan's recoil, the swoop's
// pull-up and the screech's spent wings each put her in claw range for a beat
// before she climbs back to the cable. Short — the REST beat is still the big
// one and the fight's identity — but present after everything (boss-openings
// §3, rung 1: zone B is where openings are still obvious).
const BROOD_HOLD = { volley: [0.4, 0.32], swoop: [0.36, 0.3], call: [0.5, 0.4] };
// THE STOOP — the peregrine's own attack, and TALONHOST's signature (owner, 2026-12-07: "more challenging and more
// realistic"). A falcon climbs high over its prey, folds its wings and drops on it near-vertically, faster than
// anything else alive, striking with the talons and binding to what it hits. Here: she CLIMBS out of reach over
// HZD-99 (`climb` s, her shadow on the floor following the cat), LOCKS (`lock` s before the drop: the shadow stops
// following and the folded body shivers), then DROPS at `v` px/s. A dash or a step out of the shadow beats it;
// a miss buries her talons in the floor (`stuck` s: the opening, on the ground). A hit BINDS: carried up `lift` s
// and dropped, `dmg` cores. Phase two: a shorter climb and lock, and she may stoop twice in a row.
const TALON_OPEN_CAP = 0.15;
const TALON_STOOP = { climb: [1.0, 0.8], lock: [0.42, 0.34], v: 1450, stuck: [1.1, 0.9], lift: 0.75, dmg: 5, top: 22 };
function broodRecover(b, hold) {
  // (a short labour low after a move — one blow's worth, and that blow is turned on her hide (0.3): it was where a
  // walk-in masher did most of its damage, 2026-12-07; her real openings are the stoop she misses, the rest, the crash)
  const s = bossRecSpot(b);
  b.st = 'recover'; b.t = hold; b.recX = s.x; b.recY = s.y; b.recSink = 0.5;
}
// FURNACE CHOIR'S WINDOWS (FURN_REC, furnRecover) live with his machine in
// js/furnace-fight.js.
// MOTHER-V'S WINDOWS: the hold at the player's level after each move, [p1, p2].
// The last fight is the tightest — these sit at the minimal end of the
// doctrine (one hit, toward two), and her hit-group break and the Song's
// stagger are where the bigger windows live.
const MOTHER_HOLD = { wave: [0.7, 0.55], ring: [0.6, 0.5], beam: [0.55, 0.45], grab: [0.6, 0.5] };
function motherRecover(b, mv) {
  const s = bossRecSpot(b);
  b.st = 'recover'; b.recT = MOTHER_HOLD[mv][b.phase === 2 ? 1 : 0];
  b.recX = s.x; b.recY = s.y; b.recSink = 0.8;
}
// ---------------------------------------------------------------------------
// THE TEMPLATE EVERY GUARDIAN NOW SHARES (2026-10-08, the Hollow Knight study,
// plan §3): warning -> attack -> PUNISH WINDOW, a hit-group break, and a move
// chosen from where she is standing rather than from a counter. The pieces
// that are the same for all of them live here, once.
//
// HOW HIGH A FLIER HANGS WHILE IT IS OPEN. Forty pixels between its feet and
// hers is chosen from both sides of the arithmetic: her forward swing reaches
// 54 px above her own feet (hitbox(): centre at mid-body, half-height 36), so
// a hurtbox whose bottom is 40 px up takes a plain grounded strike; and she
// is 36 px tall, so a body whose underside is 40 px up clears her head and she
// can walk under it without wearing contact damage. Lower and the window costs
// her a hit to stand in; higher and it needs a jump, which is what GLACIERE's
// 72-183 px hover already asked of her and what the recovery exists to fix.
const BOSS_REC_LIFT = 40;
// the guardians that hang in the air rather than stand on the floor
const BOSS_FLIES = { brood: 1, mother: 1 };   // (GLACIERE stands on the ice since 2026-12-03: js/glaciere-perch.js)
// THE DECK (.claude/skills/boss-patterns §1). Weights, never dice across the
// whole moveset, and RECENCY DEBT: the last two moves drawn are worth half for
// the next draw, which kills the double-lunge feel-bad without forbidding it.
// `deck` is [[move, weight], ...]; a weight of 0 removes a move this draw.
function bossDraw(b, deck) {
  const last = b.deckLast || (b.deckLast = []);
  let tot = 0;
  for (const d of deck) { d[2] = d[1] > 0 ? d[1] * (last.indexOf(d[0]) >= 0 ? 0.5 : 1) : 0; tot += d[2]; }
  let pick = null, r = rnd(0, tot);
  for (const d of deck) { if (d[2] <= 0) continue; pick = d[0]; r -= d[2]; if (r <= 0) break; }
  last.unshift(pick); if (last.length > 2) last.length = 2;
  return pick;
}
// WHERE A FLIER SINKS TO WHEN IT IS SPENT: beside her, at her level, never on
// top of her. The level is HER ground (a ledge if she is standing on one); the
// side is whichever keeps a body-width gap from her and still fits the room,
// so the window never opens by dropping a guardian onto the player.
function bossRecSpot(b, lift) {
  const W = G.roomDef.w * TILE, floor = (G.roomDef.h - 2) * TILE;
  const pcx = player.x + player.w / 2;
  const ground = player.on ? Math.min(floor, player.y + player.h) : floor;
  const gap = b.w / 2 + player.w / 2 + 26;
  let x = b.cx();
  if (Math.abs(x - pcx) < gap) {
    const s0 = Math.sign(x - pcx) || -(b.face || 1);
    const lo = b.w / 2 + 16, hi = W - b.w / 2 - 16;
    const a = pcx + s0 * gap, c = pcx - s0 * gap;
    x = (a >= lo && a <= hi) ? a : (c >= lo && c <= hi) ? c : clamp(a, lo, hi);
  }
  return { x, y: ground - (lift == null ? BOSS_REC_LIFT : lift) - b.h };
}
// ...and the level is HER level for the whole recovery, not the level she
// stood at when it began: the ground in these rooms rolls (the terrain curve
// lifts the floor 10-20 px in places), and a target fixed at the start of the
// sink leaves the window out of reach the moment she steps off the mound
function bossRecTrack(b, lift) {
  if (!player.on || player.dead) return;
  const floor = (G.roomDef.h - 2) * TILE;
  b.recY = Math.min(floor, player.y + player.h) - (lift == null ? BOSS_REC_LIFT : lift) - b.h;
}
// THE HIT-GROUP BREAK, for every guardian that is not NULLFANG (whose break is
// written into its own machine, where it was taught first). dealDmg raises
// `dazeReq`; it is TAKEN here, and only out of a state the guardian is not
// committed to — a charge cut off mid-line, or a meltdown that never pours,
// would be the break deleting a move rather than opening a window. A request
// that arrives during a committed state waits for it to end.
//
// `dur` is the window (phase one, phase two: the same read, a smaller prize),
// `cd` how long before it can break again so a fast player cannot hold it
// down, `after` the state it gets up into. Fliers fall: "grounded and open"
// is the point of the break, and a floating stagger is a window you cannot
// reach — which is the complaint this whole pass is answering.
const BREAK_KIT = {
  brood:  { dur: [1.5, 1.3], cd: [8, 9.5], fly: true,  after: 'rise', col: '#8fd8ff',
            busy: { swoop: 1, cfcrash: 1, cffloor: 1, stoop: 1, stoopclimb: 1, bind: 1 } },
  atlas:  { dur: [1.6, 1.3],  cd: [6, 7.5], fly: false, after: 'idle', col: '#ffb060',
            busy: { meltwarn: 1, ventwarn: 1, vent: 1, rise: 1, droplock: 1, dive: 1 } },
  zero:   { dur: [1.8, 1.5],  cd: [6, 7.5], fly: true,  after: 'idle', col: '#a5d8ff',
            busy: { dash: 1, dccast: 1, leap: 1 } },
  prism:  { dur: [1.5, 1.2],  cd: [5.5, 7], fly: false, after: 'rest', col: '#37ffd0',
            busy: { dashslash: 1, pounce: 1, lsvanish: 1, arcspin: 1, arcstorm: 1 } },
  mother: { dur: [1.7, 1.35], cd: [7, 8.5], fly: true,  after: 'idle', col: '#b48cff',
            busy: { msong: 1, tnull: 1, grab: 1 } },
};
// returns true while the break owns the frame (the guardian's own machine is
// skipped), false otherwise
function guardBreak(b, dt) {
  const K = BREAK_KIT[b.kind];
  if (!K || !b.dazeAt) return false;
  if ((b.dazeWin || 0) > 0) b.dazeWin -= dt;
  if ((b.dazeCD || 0) > 0) b.dazeCD -= dt;
  const p2 = b.phase === 2 ? 1 : 0;
  if (b.dazeReq && b.st !== 'daze' && !K.busy[b.st]) {
    b.dazeReq = false;
    b.st = 'daze'; b.dazeDur = K.dur[p2]; b.t = b.dazeDur;
    b.vx = 0; if (!K.fly) b.vy = Math.max(0, b.vy || 0); else b.vy = 0;
    b.windT = 0; b.chain = null;
    // WHAT IT WAS HOLDING DROPS WITH IT. The guardian's own machine is
    // skipped for the length of the break, so anything it was carrying would
    // otherwise hang frozen in the air — a beam that stays drawn and does not
    // fire, a ring stopped mid-expansion. The break shatters them instead,
    // which is also the most legible reward there is for having caused it.
    const cx = b.cx(), cy = b.cy();
    if (b.kind === 'zero') {
      if (b.orbs) for (const ob of b.orbs) burst(ob.x, ob.y, 8, '#d24bff', 160, 0.4, 0, 2.5, true);
      b.orbs = null; b.nova = null; b.azR = 0; b.marks.length = 0; b.iceTrail = null; b.glcShardQ = null; b.glcThunderAim = null;
      b.loco = null; b.surf = null;                    // (she falls off whatever ice she was on: glcFight puts her back on the ice under her)
    } else if (b.kind === 'mother') {
      b.beam = null; b.lash = null; b.nwave = null;
    } else if (b.kind === 'brood') {
      b.feaQ = null;
    }
    sfx('phase'); sfx('bosshit');
    cam.shake = Math.max(cam.shake, 8);
    G.hitStop = Math.max(G.hitStop, 0.11);
    burst(cx, cy, 26, K.col, 340, 0.7, 260, 4, true);
    if (typeof roarWave === 'function') roarWave(cx, cy, K.col);
    if (typeof padRumble === 'function') padRumble(0.75, 0.6, 220);
    G.toast(t('gd_open'));
  }
  if (b.st !== 'daze') return false;
  b.t -= dt;
  // the floor is the arena's tile floor, lifted where the terrain curve has
  // real material over it (groundColumnAt) — a broken flier lands ON the
  // drawn ground, not inside a mound of it
  let floorY = (G.roomDef.h - 2) * TILE;
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(b.cx()) : null;
  if (gc && gc[1] >= floorY - 1 && gc[0] < floorY && gc[0] > floorY - 60) floorY = gc[0];
  floorY -= b.h;
  if (K.fly) {
    // it FALLS — out of the air and onto the floor, where she can reach it
    b.vx = 0;
    if (b.y < floorY) {
      b.vy = Math.min(900, (b.vy || 0) + 1900 * dt);
      b.y = Math.min(floorY, b.y + b.vy * dt);
      if (b.y >= floorY) {
        b.vy = 0; cam.shake = Math.max(cam.shake, 6); sfx('land');
        for (let i = 0; i < 10; i++)
          addPart(b.cx() + rnd(-b.w * 0.5, b.w * 0.5), b.y + b.h - 3, rnd(-160, 160), rnd(-150, -30),
            rnd(0.35, 0.55), K.col, rnd(2.5, 3.5), 260, true);
      }
    } else { b.y = floorY; b.vy = 0; }
  } else {
    b.vx = 0; b.vy += 2100 * dt;
    moveEnt(b, dt);
  }
  if (b.t <= 0) {
    b.st = K.after;
    b.t = K.after === 'rise' ? 1.2 : K.after === 'rest' ? 0.35 : bossRest(b, 0.6);
    b.dazeCD = K.cd[p2]; b.dazeHits = 0; b.dazeWin = 0;
  }
  return true;
}
// NULLFANG LANDS WHERE SHE IS, NEVER ON THE FURNITURE BESIDE HER. The led
// landing spot is a point; the lion is 84 px of body around it, and A4 ends on
// a two-tile hulk. A leap aimed at a player standing at the hulk's foot came
// down on top of it — 70 px above her, out of a grounded strike's reach, for
// the whole landing settle (tests/openings.cjs: pounce>recover, worst 0 ms).
// So the spot slides back along the leap, half a tile at a time, until the
// body's footprint is clear of solid tile over the two rows above her floor.
function bossLandClear(b, x, feetY) {
  const ry = Math.floor(feetY / TILE) - 1;
  const clearAt = cx => {
    const t0 = Math.floor((cx - b.w / 2) / TILE), t1 = Math.floor((cx + b.w / 2 - 1) / TILE);
    for (let tx = t0; tx <= t1; tx++)
      if (solidAt(tx, ry) || solidAt(tx, ry - 1)) return false;
    return true;
  };
  if (clearAt(x)) return x;
  const back = Math.sign(b.cx() - x) || -(b.face || 1);
  for (let k = 1; k <= 20; k++) {
    const nx = x + back * k * TILE / 2;
    if (clearAt(nx)) return nx;
  }
  return x;
}
class Boss {
  // WHICH OF THE THREE WARNINGS THIS GUARDIAN MAKES.
  //
  // The warning is one sound at three sizes, and the size has to track the
  // thing making it or the three sizes are decoration. It shipped for one
  // build wired to 'tellbig' for every boss, which meant a brood wasp and
  // MOTHER-V made the identical 4.36-weight noise and the player learned
  // nothing from hearing it.
  //
  // Footprint is the read, because footprint is what the player SEES coming:
  // PRISM is small and quick and gets the light tell however much HP it has,
  // MOTHER-V at 120x120 is more than double anything else and gets the
  // heaviest. A kingdom session can override per boss with `tell:` in BSTAT
  // rather than fight the thresholds.
  tellCue() {
    // ITS OWN VOICE FIRST (owner, 2026-08-24: each guardian gets its own tell,
    // SOUND_BIBLE §10). The gesture is shared — a rising pair, because a rise
    // encodes time remaining — and only the instrument is the creature's, so
    // the cue stays learnable while saying WHICH thing is about to move.
    if (typeof TELL_VOICE !== 'undefined' && TELL_VOICE[this.kind]) return 'tell_' + this.kind;
    // ...and a guardian with no voice of its own is never silent: it falls back
    // to the weight its own footprint earns, which is what the player sees
    // coming. PRISM is small and quick and takes the light tell whatever its
    // HP; MOTHER-V at 120x120 takes the heaviest.
    const st = BSTAT[this.kind];
    if (st && st.tell) return st.tell;
    const area = this.w * this.h;
    return area >= 9000 ? 'tellbig' : area >= 4800 ? 'tellmid' : 'tell';
  }
  constructor(kind, x, y) {
    const s = BSTAT[kind];
    this.kind = kind; this.w = s.w; this.h = s.h;
    this.x = x - s.w / 2; this.y = y - s.h;
    // FOE_HP is the same toughness raise every machine took; ZONE_ATK is the
    // weapon this fight is tuned against, so an earned blade shortens it back
    // to where it was rather than trivialising it. A guardian with no zone
    // falls to the middle of the weapon curve rather than to 1, which would
    // silently make it the easiest thing in its own kingdom.
    this.hpMax = Math.round(s.hp * FOE_HP * (ZONE_ATK[s.zone] || 1.6) * DF().ehp); this.hp = this.hpMax;
    if (typeof combatInit === 'function') combatInit(this);
    this.vx = 0; this.vy = 0; this.st = 'dorm'; this.t = 1.4; this.phase = 1;
    // THE WOLF KING WALKS HIS OWN DEN (owner, 2026-11-16: "there's an elevation
    // in the terrain when I fought the alpha that prevented him from walking
    // all the way, so I can just hide behind it... just like the rhino, bad
    // for playing"). The hulks at both ends of A10 rise a tile a column — a
    // ramp to anything that can take a step — and a boss had no step at all:
    // a tile was a wall to him, and the door she came in by was a place to
    // sit the fight out. He steps up what a pack wolf steps up.
    if (kind === 'alpha') this.stepUp = ENEMY_STEP_UP;
    this.hurtT = 0; this.dead = false; this.anim = 0; this.face = -1;
    this.cycle = 0; this.marks = []; this.beam = null;
    this.hypnoT = 0; this.stagT = 0;
    this.dazeAt = s.dazeAt || 0; this.dazeHits = 0; this.dazeWin = 0; this.dazeCD = 0;
    this.dazeSpan = s.dazeSpan || 0;
    // faceVis trails face, so a machine visibly TURNS instead of teleporting its
    // nose to the other side. Passing through zero squashes the body, which reads
    // as it swinging round.
    this.faceVis = this.face;
    this.bores = []; this.hymn = null; this.prison = null;
    this.windT = 0; this.overdriveT = 0;
    // TALONHOST WAKES ON THE GROUND (2026-12-09): a falcon perched in mid-air is a falcon floating; it sleeps on the
    // arena's floor, wakes there (its awake sheet is planted), and climbs to its hunting height (homeY) on its first
    // wingbeats — the old body hung from a ceiling cable at homeY from the first frame
    if (kind === 'brood') { this.homeY = 60; this.y = G.roomDef ? (G.roomDef.h - 2) * TILE - s.h : 60; }
    if (kind === 'atlas') { this.nestX = this.x + s.w / 2; this.nestFootY = y; }
    if (kind === 'mother') { this.y = 110; this.x = G.roomDef.w * TILE / 2 - s.w / 2; }
    // recorded AFTER the per-kind placement, or the flyers get sent back to a
    // position they never actually occupied
    this.spawnX = this.x; this.spawnY = this.y;
  }
  cx() { return this.x + this.w / 2; }
  cy() { return this.y + this.h / 2; }
  shoot(vx, vy, r, grav, life, origin) {
    G.projs.push(new Proj(origin ? origin.x : this.cx(), origin ? origin.y : this.cy(), vx, vy, false, 1, r || 7, PAL[G.roomDef.zone].glow, grav || 0, life || 4));
  }
  ring(n, speed, off) {
    for (let i = 0; i < n; i++) {
      const a = off + i / n * Math.PI * 2;
      this.shoot(Math.cos(a) * speed, Math.sin(a) * speed, 6);
    }
    sfx('ringshot');
  }
  syncMotionTell() {
    if (this.kind === 'horn') return; // its cinematic/shot machine owns its cues
    if (this.st !== this._tellSt) {
      this._tellSt = this.st;
      this._tellDur = !this.dead && TELL_ST.test(this.st || '')
        ? Math.max(.18, this.st === 'nwcharge' ? this.nwT || .4 : this.t || .4) : 0;
      if (!this.dead) {
        if (this.st !== 'thunderwarn' && TELL_ST.test(this.st || '')) sfx(this.tellCue());
      }
    }
  }
  update(dt) {
    this.anim += dt; this.hurtT -= dt;
    if (typeof bossMotionBegin === 'function') bossMotionBegin(this, dt);
    const lionMotion = this.kind === 'glitch' && !this.meet;
    if (lionMotion) beastMotionBegin(this);
    if (this.kind === 'alpha') alphaMotionBegin(this);
    try {
    // THE FIRST MEETING drives this body by hand (js/game.js meetStep): no
    // deck, no cooldowns, no hitboxes of its own — a staged sequence, not a
    // fight she could have won
    if (this.meet) return;
    // GRAVEHORN runs his own machine end to end (js/gravehorn.js): no fork, no
    // midpoint, no purification — he is the Eye's soldier, not a guardian.
    // MIREJAW runs his own machine end to end (js/mirejaw.js), as GRAVEHORN does
    if (this.kind === 'mirejaw') { mjStep(this, dt); return; }
    if (this.kind === 'horn') {
      // A STAGGER FROM OUTSIDE HIS OWN MACHINE (the Song, a weakness) holds
      // him where he stands, as it holds every guardian — none of his own
      // moves use stagT, so without this it was set and never spent. His
      // shots in the air keep flying; the cinematic beats are not interrupted.
      if (this.stagT > 0 && !GH_CINE[this.st] && this.st !== 'dorm') {
        this.stagT -= dt; this.vx = 0;
        if (this.missiles) ghProjStep(this, dt);
        return;
      }
      ghStep(this, dt); return;
    }
    if (typeof isHero === 'function' && isHero()) {
    const wAx = dt > 1e-4 ? (this.vx - (this._pvx == null ? this.vx : this._pvx)) / dt : 0;
    const wantLean = clamp(this.vx / 460, -1, 1) * 0.055 + clamp(wAx / 4200, -0.6, 0.6) * 0.035;
    this._lean = (this._lean || 0) + (wantLean - (this._lean || 0)) * (1 - Math.pow(0.002, dt));
    if ((this._pvy || 0) > 150 && Math.abs(this.vy) < 24 && !this._squashT) this._squashT = 0.22;
    if (this._squashT > 0) this._squashT = Math.max(0, this._squashT - dt);
    this._pvx = this.vx; this._pvy = this.vy;
    }
    this.syncMotionTell();
    // FURNACE CHOIR's state log and his parry glint's reset (js/furnace-fight.js)
    if (this.kind === 'atlas') fcLogStep(this, dt);
    if (this.roarBuzzT > 0) {
      // the roar VIBRATES: a held tremble on the camera and, through the
      // rumble motors, on the controller — re-armed in short pulses
      const pb = Math.floor(this.roarBuzzT * 5.5);
      this.roarBuzzT -= dt;
      if (this.kind !== 'glitch') cam.shake = Math.max(cam.shake, 2.6);   // (NULLFANG's roar holds the frame still)
      if (Math.floor(this.roarBuzzT * 5.5) !== pb && typeof padRumble === 'function')
        padRumble(0.4, 0.55, 200);
    }
    if (this.shieldT > 0) this.shieldT -= dt;          // shorted plating recovers
    // THE HIDE'S OWN WINDOW NEVER CLOSED (owner, 2026-12-18: "hitting the
    // bosses isn't giving me any... power to energy to heal"). turnedT is
    // set to 0.25 the instant a blow is turned (types.js dealDmg) so that
    // ONE blow doesn't buy a heal — but nothing anywhere ever counted it
    // back down, so the first turned hit of a fight latched true forever,
    // and every hit after it, turned or clean, paid zero volts for the
    // rest of the fight (js/entities.js Player's swing/swirl volt gate
    // reads turnedT > 0.2). A real opening a few seconds later could never
    // buy a heal either. Decremented here like every other boss timer.
    if (this.turnedT > 0) this.turnedT -= dt;
    if (this.deathAnimT > 0) this.deathAnimT -= dt;   // the collapse plays out
    if (this.dead) {
      // THE DEATH SCENE: the wreck does not go quietly — secondary
      // detonations ripple across the body while it comes apart, each one
      // kicking the room and the pad, closing on one last whiteout
      if (this.deathFxT == null) { this.deathFxT = 2.1; this.deathFxNext = 0.12; }
      if (this.deathFxT > 0) {
        this.deathFxT -= dt; this.deathFxNext -= dt;
        if (this.deathFxNext <= 0 && this.deathFxT > 0.5) {
          this.deathFxNext = rnd(0.12, 0.28);
          const bx = this.cx() + rnd(-this.w * 0.7, this.w * 0.7);
          const by = this.y + rnd(0, this.h);
          burst(bx, by, 10, chance(0.5) ? '#ffffff' : PAL[G.roomDef.zone].glow, 230, 0.5, 150, 3, true);
          cam.shake = Math.max(cam.shake, 5); sfx('hit');
          if (typeof padRumble === 'function') padRumble(0.3, 0.42, 120);
        }
        if (this.deathFxT <= 0.5 && !this.deathFinale) {
          this.deathFinale = true;
          burst(this.cx(), this.cy(), 70, '#ffffff', 480, 1.2, 150, 5, true);
          burst(this.cx(), this.cy(), 30, PAL[G.roomDef.zone].glow, 320, 1.0, 80, 4, true);
          G.flash = Math.max(G.flash, 0.85); cam.shake = Math.max(cam.shake, 18);
          G.hitStop = Math.max(G.hitStop, 0.18);
          sfx('quake'); sfx('phase');
          if (typeof roarWave === 'function') roarWave(this.cx(), this.cy(), '#ffffff');
          if (typeof padRumble === 'function') padRumble(1, 0.8, 700);
          // Normally the blast is the VIRUS leaving, not the guardian dying —
          // that is the whole point of the purification arc. But forceKill means
          // the player was ASKED and chose to end it, and a choice the game
          // quietly reverses two seconds later is not a choice.
          if (this.kind !== 'mother' && !this.purified && !this.forceKill) {
            this.purified = true; this.pureT = 0;
            // only the five guardians have a purification line. The Alpha and
            // the Eye's constructs came through here too and toasted the word
            // "undefined" over the next room — t() of a missing key — which
            // tools/castreel.cjs caught the first time every boss fell on film.
            const pk = { glitch: 'pure_beast', brood: 'pure_brood', atlas: 'pure_atlas',
                         zero: 'pure_zero', prism: 'pure_prism' }[this.kind];
            if (pk) G.notice(t(pk));          // the reward's first line, said alone (G.notice)
          }
          if (this.rewardPend) { this.rewardPend = false; G.onBossDead(this.kind); }
        }
      }
      if (this.purified) {
        // THE PETS: a freed guardian keeps its nature. The lion and the
        // dragon pad to her side; GLACIERE glides at her shoulder; the
        // eagle perches watching over her; the Prowler is just a cat
        // again. All of them purr hearts when she is close.
        this.pureT = (this.pureT || 0) + dt;
        this.faceVis = (this.faceVis || this.face)
          + clamp(this.face - (this.faceVis || this.face), -dt * 5, dt * 5);
        const px2 = player.x + player.w / 2, pd = px2 - this.cx();
        const settled = this.pureT > 1.1 && !player.dead;
        if (settled) this.face = Math.sign(pd) || this.face;
        if (settled && Math.abs(pd) < (this.kind === 'zero' ? 180 : 110) && chance(0.05))
          addPart(this.cx() + rnd(-14, 14), this.y - 6, rnd(-6, 6), rnd(-42, -22),
            rnd(0.7, 1.1), chance(0.5) ? '#ff8fb3' : '#ffc2d4', 2.6, -14, true);
        const floorY2 = 15 * TILE - this.h;
        // THE ALPHA BOWS FIRST, its pack behind it (js/packcall.js)
        if (this.kind === 'alpha' && this.bowT == null && typeof alphaBowBegin === 'function') alphaBowBegin(this);
        if (this.kind === 'alpha' && typeof alphaBowStep === 'function' && alphaBowStep(this, dt)) {
          // (its own beat owns the frame)
        } else
        if (this.kind === 'glitch' || this.kind === 'atlas' || this.kind === 'alpha') {
          if (this.y < floorY2) this.y = Math.min(floorY2, this.y + 320 * dt);
          let mv = 0;
          // (a door it has been sent to wake leads it, at its own prowl: js/game.js ringWakeStep)
          if (this.wakeTo != null) {
            const dd = this.wakeTo - this.cx();
            if (Math.abs(dd) > 6) { mv = Math.sign(dd) * Math.min(this.wakeV || 175, Math.abs(dd) / Math.max(dt, 1e-3)); this.x += mv * dt; this.face = Math.sign(dd); }
          } else if (settled && Math.abs(pd) > 96) { mv = clamp(pd, -70, 70); this.x += mv * dt; }
          if (this.wakeFace && !mv) this.face = this.wakeFace;
          this.petWalk = mv !== 0;
          this.vx = mv;
          if (this.kind === 'glitch' || this.kind === 'alpha') {
            this.st = mv ? (this.kind === 'glitch' ? 'stalk' : 'rest') : 'idle';
            this.vy = 0;
            const ground = groundColumnAt(this.cx());
            if (ground && ground.length) this.y = Math.min(...ground) - this.h;
          }
          if (this.kind === 'atlas') { this.st = 'idle'; this.t = 5; this.vy = 0; }
        } else if (this.kind === 'zero') {
          // she walks at her side ON THE ICE — never riding the air (js/glaciere-perch.js glcPetStep)
          if (typeof glcPetStep === 'function') glcPetStep(this, dt, settled, pd);
        } else if (this.kind === 'brood') {
          this.st = 'restlow'; this.t = 5;
          this.y = floorY2 + 4; this.vy = 0; this.cabV = this.cabV || 0;
        } else if (this.kind === 'prism') {
          this.st = 'dorm';
          if (this.y < floorY2) this.y = Math.min(floorY2, this.y + 320 * dt);
        }
        this.x = clamp(this.x, 8, G.roomDef.w * TILE - this.w - 8);
      }
      // the X1 bridge lets go once the wreck has settled
      if (G.roomId === 'X1' && (this.deathAnimT || 0) <= 0 && !this.bridgeGone) {
        this.bridgeGone = true;
        for (let i = 0; i < 12; i++)
          addPart(6 * TILE + rnd(0, 3 * TILE), 15 * TILE + rnd(-4, 4),
            rnd(-60, 60), rnd(-40, 120), 0.6, '#37ffd0', 2.5, 500, true);
        sfx('glass'); cam.shake = Math.max(cam.shake, 4);
      }
      return;
    }
    // ---- THE FORK ---------------------------------------------------------
    // Every guardian asks, and it asks on the killing blow. The strike that
    // would end it instead puts it on its knees, and the fight stops on the
    // only question the game is built on: do you finish this, or do you free
    // it? Nothing smaller than a guardian is ever allowed to ask — a question
    // repeated over every crawler is what made this one cheap.
    //
    // For NULLFANG it is also, by the Braid's own arithmetic, the single most
    // consequential press in a run: as the FIRST entry on the ledger it carries
    // roughly nine times the weight of the choice you will make an hour later.
    //
    // THIS RUNS BEFORE THE STATE MACHINE, and that placement is the whole point.
    // It used to sit below every state handler, so any state that returned early
    // swallowed the question entirely: PRISM PROWLER killed mid-dash never asked
    // and never died — it sat at zero health, still fighting. A guardian's death
    // cannot be contingent on which move it happened to be in when it died.
    // (The blow itself is caught in die(); this is the backstop for anything
    // that drains a guardian to zero without ever calling it.)
    if (this.hp <= 0 && bossFork(this)) return;
    // A guardian at zero does not fall on its own any more. It is either kneeling
    // with the question still open, or waiting for the blow the game is about to
    // swing on the player's behalf — and dying early would eat both moments.
    if (this.hp <= 0 && (G.forkBoss === this || (G.finish && G.finish.b === this))) return;
    if (this.hp <= 0) { this.die(); return; }
    // TWO STATES ARE THEIR OWN STAGGER. nullend (NULLFANG landing after Null
    // Gravity) and cffloor (TALONHOST grounded with its chest cracked open)
    // re-apply stagT every frame so the boss stays open to attack for the whole
    // window. Returning early on that starved the very timer the handler was
    // counting down: it only ticked on the one frame in eighteen where the
    // stagger had just expired. NULLFANG's 1.15s recovery took 22 seconds and
    // TALONHOST's 1.7s repair took 42 — the boss visibly stopped and stayed
    // stopped, which is exactly how it looked from the outside.
    // ...except a body in the air: FURNACE CHOIR's drop is flown by hand, and
    // a stagger that froze it would hang him over her head. It waits for the
    // landing, where it is an opening again (FC_AIR, js/furnace-fight.js).
    if (this.stagT > 0 && !(this.kind === 'atlas' && FC_AIR[this.st])) {
      this.stagT -= dt;
      if (!BOSS_SELF_STAG[this.st]) {                  // Song / weakness stagger
        // A STAGGER IS AN OPENING, AND AN OPENING IS IN REACH. Every stagger
        // in the game — the Song's, the half-health midpoint's 1.5 s, MOTHER-V
        // hanging exposed after Total Null — froze a flier wherever it hung,
        // which for GLACIERE was 72-183 px over the floor: a free punish you
        // needed a jump to collect. The fliers sag to the player's level for
        // it now (bossRecSpot: beside her, underside over her head). Not
        // mid-swoop: TALONHOST's swoop is a fixed curve it would snap back to.
        if (this.kind === 'zero' && typeof glcStaggerStep === 'function') glcStaggerStep(this, dt);
        else if (BOSS_FLIES[this.kind] && this.st !== 'swoop' && this.st !== 'cfcrash') {
          const s = bossRecSpot(this);
          this.y += (s.y - this.y) * (1 - Math.exp(-6 * dt));
          this.x += (s.x - this.cx()) * (1 - Math.exp(-4 * dt));
          this.vx = 0; this.vy = 0;
        }
        return;
      }
    }
    // GLACIERE sleeps and wakes standing ON her ice (js/glaciere-perch.js glcSeat), never a pixel in it
    if (this.kind === 'zero' && (this.st === 'dorm' || this.st === 'intro') && typeof glcSeat === 'function') glcSeat(this);
    if (this.st === 'dorm') {
      // THE EYE'S CONSTRUCTS DO NOT GET A GUARDIAN'S AWAKENING. The shared
      // handler below rises, ROARS, shakes the room and starts a named boss
      // theme — which is the right ceremony for one of the six and completely
      // wrong for a side fight you went looking for. Worse, it left `intro` in
      // their state list: an attack-shaped state with no wind-up, which is
      // exactly what tests/minis.cjs flagged.
      if (isMini(this)) {
        if (!player.dead && Math.abs(player.x + player.w / 2 - this.cx()) < 340) {
          this.st = 'idle'; this.t = 0.45;
          sfx('castnull'); cam.shake = Math.max(cam.shake, 3);
          setMusic('boss_mini');
          G.toast(t('mini_' + this.kind));
        }
        return;
      }
      // THE ALPHA GETS A GUARDIAN'S CEREMONY, because it earns one: it is the
      // first thing in the run with a name, a theme of its own and a fight you
      // can lose. What it does not get is a guardian's REWARD chain — see
      // onBossDead — and it does not get the fork, because taming is the only
      // ending it has.
      if (this.kind === 'alpha') {
        if (!player.dead && Math.abs(player.x + player.w / 2 - this.cx()) < 380) {
          this.st = 'intro'; this.t = 2.0; this.roared = false;
          sfx('ui'); cam.shake = Math.max(cam.shake, 3);
          setMusic('boss_alpha');
          G.toast(t('alpha_meet'));
        }
        return;
      }
      if (!player.dead && Math.abs(player.x + player.w / 2 - this.cx()) < 380) {
        // THE STIR: it hears her. The wake itself is quiet — servos, a
        // breath — the ROAR belongs to the moment it reaches full height.
        this.st = 'intro'; this.t = 2.0; this.roared = false;
        sfx('ui'); cam.shake = Math.max(cam.shake, 3);
        // each guardian gets its own theme when one has been scored, and the
        // shared boss score until then
        setMusic('boss_' + this.kind);
        // THE REMATCH (underdog-arc §2.1): the corridor's sting again — the
        // slam it arrived on — and the Braid marks that she came back for it
        if (this.kind === 'glitch' && G.save && G.save.flags && G.save.flags.nfMeet) {
          G.toast(t('nf_rematch'));
          if (typeof brMark === 'function') brMark('rematch', G.roomId);
        }
      }
      return;
    }
    if (this.st === 'intro') {
      this.t -= dt;
      if (!this.roared && this.t <= 0.85) {
        // THE ROAR — each guardian announces itself in its own voice, and
        // the room answers: shake, rumble, a burst off the body
        this.roared = true;
        if (this.kind === 'glitch') beastSound('roar');
        else sfx({ glitch: 'roar_beast', brood: 'roar_eagle', zero: 'roar_glc',
              atlas: 'roar_drg', prism: 'roar_prism', alpha: 'alpha_howl' }[this.kind] || 'roar');
        if (this.kind !== 'glitch') cam.shake = Math.max(cam.shake, 11);   // (his holds the frame still: playerAwe)
        this.roarBuzzT = 0.8;
        if (typeof padRumble === 'function') padRumble(0.9, 0.7, 650);
        // NULLFANG'S WAKE IS AN EVENT (owner, 2026-11-20: "more dramatic and
        // more epic instead of just standing there ... intimidating"): his roar
        // goes through the room as the crest's did — the picture bends as the
        // note passes, the frame stops for a breath, the floor's dust goes up
        // and she is shoved back a step (no damage: a roar is not a blow)
        // ...AND NOW IT FREEZES HER, NOT THE PICTURE (owner, 2026-11-27: "screen should freeze, I
        // should freeze instead of glitching. That might make me fall down"): the bent picture, the
        // shaking frame and the shove off her feet are gone; the frame stops for a beat and she is
        // held where she stands, on the ground or in the air (playerAwe)
        if (this.kind === 'glitch') {
          G.hitStop = Math.max(G.hitStop || 0, 0.22);
          if (!player.dead && Math.abs(player.x + player.w / 2 - this.cx()) < 760 && typeof playerAwe === 'function') playerAwe(1.0);
          for (let i = 0; i < 22; i++)
            addPart(this.cx() + rnd(-this.w, this.w), this.y + this.h - 4, rnd(-200, 200), rnd(-230, -60), 0.6, '#9c8f78', 3, 320, true);
        } else if (typeof roarWave === 'function')
          roarWave(this.cx(), this.cy() - this.h * 0.35,
            { glitch: '#b48cff', brood: '#ff5f6d', zero: '#a5d8ff',
              atlas: '#ff9a5a', prism: '#37ffd0', alpha: '#ffc24a' }[this.kind] || '#e05aff');   // atlas: molten, not reward gold (owner, 2026-10-12)
        burst(this.cx(), this.cy() - this.h * 0.3, 16, '#ffffff', 260, 0.5, 160, 3, true);
      }
      if (this.kind === 'atlas' && this.nestFootY != null && this.t <= 0.6 && !this.nestLanded) {
        // DOWN FROM THE ROOST: he leaves the nest on the wing and glides to
        // the arena floor, landing with the whole room's weight
        const floorFoot = 15 * TILE;
        const k2 = clamp((0.6 - this.t) / 0.5, 0, 1);
        const e2 = k2 * k2 * (3 - 2 * k2);
        this.y = this.nestFootY + (floorFoot - this.nestFootY) * e2 - this.h;
        this.x += (G.roomDef.w * TILE * 0.5 - this.w / 2 - this.x) * Math.min(1, dt * 3);
        this.vy = 320;
        this.face = this.faceVis = player.x + player.w / 2 < this.cx() ? -1 : 1;
        if (k2 >= 1) {
          this.nestLanded = true; this.vy = 0;
          cam.shake = Math.max(cam.shake, 9); sfx('slam');
          if (typeof padRumble === 'function') padRumble(0.7, 0.5, 300);
          burst(this.cx(), this.y + this.h, 18, '#c8925c', 220, 0.5, 400, 3);
        }
      }
      // THE HAND-OFF (2026-12-03, the playtest: the fight began with her inside the lion and his body
      // struck before she could act): the waking body is a wall to her (js/solid.js), and for the first
      // beat of the fight its body does not strike — she is eased out of it instead
      if (this.t <= 0) { this.st = 'idle'; this.t = 0.8; this.vy = 0; this.handT = BOSS_HAND_GRACE; }
      return;
    }
    // ---- THE FORK ---------------------------------------------------------
    // Every guardian asks, and it asks on the killing blow. The strike that
    // would end it instead puts it on its knees, and the fight stops on the
    // only question the game is built on: do you finish this, or do you free
    // it? Nothing smaller than a guardian is ever allowed to ask — a question
    // repeated over every crawler is what made this one cheap.
    //
    // For NULLFANG it is also, by the Braid's own arithmetic, the single most
    // consequential press in a run: as the FIRST entry on the ledger it carries
    // roughly nine times the weight of the choice you will make an hour later.
    // NULLFANG BREAKS TWICE (owner, 2026-11-16: "the Guardian was super easy. It
    // had one phase where Rhino had two. This Guardian should have at least two
    // and maybe three. With each phase, it gets harder"). He always had a second
    // gear, entered through the stagger below — and nothing in the picture said
    // so, so the fight read as one. The half is now answered with a ROAR that
    // bends the frame the moment he is back on his feet; and at a quarter the
    // last binding goes the same way and he stops resting altogether (`fury`:
    // no ledge, a faster prowl, every pounce doubled). No warning is shorter in
    // any of them — it is the WAITING that goes, never the telling.
    if (this.kind === 'glitch' && this.phase === 2 && !this.fury && this.hp < this.hpMax / 4 && this.st !== 'daze') {
      this.fury = true; this.breakRoar = 2; this.ambushCD = 1e9;
      this.stagT = Math.max(this.stagT || 0, 1.2); this.t = 1.0; this.vx = 0; this.vy = 0;
      burst(this.cx(), this.cy(), 34, '#ffffff', 340, 0.7, 200, 4, true);
      burst(this.cx(), this.cy(), 26, '#b06aff', 260, 0.9, 60, 3, true);
      cam.shake = 13; sfx('phase'); G.flash = Math.max(G.flash, 0.38); G.hitStop = Math.max(G.hitStop, 0.12);
      if (typeof padRumble === 'function') padRumble(0.9, 0.9, 420);
    }
    if (this.phase === 1 && this.hp < this.hpMax / 2) {
      if (this.kind === 'glitch') this.breakRoar = 1;
      // THE MIDPOINT — the beat every one of these fights was missing. A boss
      // is a dramatic structure, and the published shape puts a turning point
      // at the middle: a moment of relief immediately before the hardest part.
      // Going straight from phase one to phase two made escalation read as the
      // fight getting grindier. This costs a second and a half, hands the
      // player a guaranteed free punish exactly where frustration peaks, and
      // makes the change of gear something you SEE rather than something you
      // slowly infer from being hit more.
      this.phase = 2; this.stagT = Math.max(this.stagT || 0, 1.5); this.t = 1.2;
      // (GLACIERE struck mid-leap keeps her arc and staggers where it lands: zeroing her speed held her in the air)
      if (!(this.kind === 'zero' && this.loco)) { this.vx = 0; this.vy = 0; }
      burst(this.cx(), this.cy(), 30, '#ffffff', 320, 0.7, 200, 4, true);
      burst(this.cx(), this.cy(), 22, TELL_COL, 240, 0.9, 60, 3, true);
      cam.shake = 12; sfx('phase'); G.flash = Math.max(G.flash, 0.35);
      G.hitStop = Math.max(G.hitStop, 0.12);
      if (typeof padRumble === 'function') padRumble(0.8, 0.9, 380);
    }
    const px = player.x + player.w / 2, py = player.y + player.h / 2;
    // each boss up the chain is natively faster and more relentless
    const spd = DF().espd * (this.attackSpeed || BOSS_AGGRO[this.kind] || 1);
    this.windT -= dt; this.overdriveT -= dt;
    if (this.rearCD > 0) this.rearCD -= dt;
    if (this.nullHold > 0) this.nullHold -= dt;
    // every boss looks where it is going, even the ones that do not walk
    // GLACIERE owns facing in her state handler: a committed charge keeps
    // facing along its velocity even after the player crosses behind it.
    if (this.kind === 'brood' || this.kind === 'prism' || this.kind === 'mother')
      this.face = Math.sign(px - this.cx()) || this.face || 1;
    // NULLFANG's turn is a filmed lion turning (js/beast.js BEAST_TURN): 0.52 s
    // end to end against the 0.36 s every other machine whips round in. It is
    // not a pivot any more — the head leads, the paws step round, the tail
    // follows — and four steps squeezed into 0.42 s read as a blur, not a turn.
    const turn = dt * (this.kind === 'glitch' ? 3.85 : 5.5);
    const pvSign = Math.sign(this.faceVis) || 1;
    this.faceVis += clamp((this.face || 1) - this.faceVis, -turn, turn);
    // the pivot kicks up dust the instant the body whips through centre, so a
    // turning machine reads as planting and spinning, never as a flat sliver
    if ((this.kind === 'glitch' || this.kind === 'zero' || this.kind === 'atlas') && (Math.sign(this.faceVis) || 1) !== pvSign) {
      // THE TURN LAW's dust: the crossing frame is masked by a kicked cloud
      const dustCol = this.kind === 'zero' ? '#cfe8f4' : this.kind === 'atlas' ? '#c8925c' : '#b9a888';
      for (let i = 0; i < 8; i++)
        addPart(this.cx() + rnd(-this.w * 0.4, this.w * 0.4), this.y + this.h - rnd(0, 8),
          rnd(-120, 120), rnd(-140, -30), 0.35, dustCol, 3, 260, true);
      sfx('step');
    }
    this.tickAbilities(dt, px, py);
    // the hit-group break owns the frame while it holds (guardBreak, above);
    // NULLFANG's lives inside its own case, where it was taught first
    if (this.kind !== 'glitch' && guardBreak(this, dt)) { /* broken open */ }
    else switch (this.kind) {
      // ---- GLITCH.EXE: charging corrupted hound ----
      case 'glitch': {
        // ---- NULLFANG moves like a LION, traced from the sheet's four
        // poses: it STALKS low (walk figure), SWIPES a paw at arm's reach,
        // flattens into a CROUCH (attack figure) before the POUNCE, and
        // ROARS (roar figure) to shove you back and call the pack. The old
        // boss's drill is gone — nothing here is inherited. ----
        this.vy += 2100 * dt;
        this.swipeCD = this.swipeCD == null ? 0 : this.swipeCD - dt;
        const dist = px - this.cx(), adist = Math.abs(dist);
        // ---- IT TURNS ON THE GROUND, AND IT FINISHES TURNING FIRST ----------
        // (creature-motion-combat §3: store direction at commitment; turn at a
        // stopped, replanted beat.) Filmed 2026-11-13 against the live build: a
        // spring to a ledge behind it launched facing her and mirrored in mid
        // air; a wind-up could begin while the body was still coming round. So
        // a change of facing is one committed pivot — nothing re-aims it while
        // it plays, nothing begins until it has landed — and a leap leaves the
        // ground pointing where it is going.
        let turning = Math.abs((this.faceVis == null ? (this.face || 1) : this.faceVis) - (this.face || 1)) > 0.02;
        // a binding has just broken: the first thing he does on his feet is ROAR
        if (this.breakRoar && !(this.stagT > 0) && (this.st === 'idle' || this.st === 'stalk' || this.st === 'run' || this.st === 'recover')) {
          this.roarBig = this.breakRoar; this.breakRoar = 0;
          this.st = 'roar'; this.t = 1.25; this.vx = 0; this.roared = false; this.roarCD = rnd(5.5, 7); this.lastMove = 'roar'; this.turnStreak = 0;
          this.face = Math.sign(dist) || this.face;
          if (typeof G.toast === 'function') G.toast(t(this.roarBig === 2 ? 'nf_break2' : 'nf_break1'));
        }
        const lookAt = (side) => {
          if (turning || !side || side === this.face) return;
          this.face = side; this.turnStreak = (this.turnStreak || 0) + 1;
          turning = true;                    // from this frame: nothing is chosen until it has landed
        };
        // ...AND IT CANNOT BE DANCED AROUND. Two turns with no attack between
        // them means she is crossing under it faster than it can face her, and
        // a pivot-locked boss that only ever turns is a boss switched off. The
        // answer is the move that needs no facing: the roar, which shoves from
        // both sides. Same 500 ms inhale, same cue, same harmless shove.
        if ((this.turnStreak || 0) >= 2 && !turning && (this.st === 'idle' || this.st === 'stalk' || this.st === 'run')) {
          this.turnStreak = 0;
          this.st = 'roar'; this.t = 1.25; this.vx = 0; this.roared = false;
          this.roarCD = rnd(5.5, 7); this.lastMove = 'roar';
        }
        // ---- THE BREAK ----------------------------------------------------
        // dealDmg counts hits landed close together and raises `dazeReq`. It
        // is taken HERE and only here, and only out of a state the boss is not
        // committed to: interrupting a launched pounce mid-air would leave the
        // animal falling in a pose that has no landing, and interrupting the
        // roar would eat the orb it has already spawned. Everything the player
        // can stand next to and hit — the stalk, the idle, the wind-ups — is
        // fair game, which is all of the fight that matters for this.
        if (this.dazeReq) {
          this.dazeReq = false;
          const committed = this.st === 'pounce' || this.st === 'spring' || this.st === 'dive'
            || this.st === 'nullcharge' || this.st === 'nullhop' || this.st === 'nullend'
            || this.st === 'intro' || this.st === 'dorm' || this.st === 'daze';
          if (!committed) {
            this.st = 'daze'; this.replanted = false;
            if (this.coilFx) { this.coilFx.cut = 1; this.coilFx = null; }
            // phase two shrugs it off faster — the same read, a smaller prize
            this.dazeDur = this.phase === 2 ? 1.05 : 1.4;   // (harder, 2026-11-20: was 1.25 / 1.7)
            this.t = this.dazeDur;
            this.vx = 0; this.swiped = false; this.swiped2 = false;
            // the break is an EVENT and gets announced on every channel the
            // rest of the fight uses, or the player will not notice they have
            // earned anything and will keep playing the safe way
            sfx('phase'); sfx('bosshit');
            cam.shake = Math.max(cam.shake, 8);
            G.hitStop = Math.max(G.hitStop, 0.11);
            burst(this.cx(), this.y + 50, 26, '#d68cff', 340, 0.7, 260, 4, true);
            if (typeof roarWave === 'function') roarWave(this.cx(), this.y + 60, '#d68cff');
            if (typeof padRumble === 'function') padRumble(0.75, 0.6, 220);
            G.toast(t('daze_open'));
          }
        }
        if ((this.dazeWin || 0) > 0) this.dazeWin -= dt;
        if ((this.dazeCD || 0) > 0) this.dazeCD -= dt;
        if (this.st === 'daze') {
          this.vx = 0; this.t -= dt;
          if (this.t <= 0) {
            // it comes back UP, not straight back to work: `recover` is the
            // existing landing settle and it already reads as "getting its feet
            // under it", which is exactly the beat this wants.
            this.st = 'recover'; this.t = 0.42;
            // and it cannot be broken again immediately, or a fast player
            // stunlocks the guardian and the fight stops being a fight
            this.dazeCD = this.phase === 2 ? 7 : 5.5;
            this.dazeHits = 0; this.dazeWin = 0;
            this.swipeCD = Math.max(this.swipeCD, 0.5);
          }
          break;
        }
        if (this.st === 'idle') {
          this.vx = 0; this.t -= dt;
          lookAt(Math.sign(dist) || 1);
          // the ambush clock runs between moves too: with the prowl cut to
          // under a second it spent 5% of the fight in stalk and the dive
          // never came (measured 0 of 90 s in tests/openings.cjs)
          if (this.ambushCD != null) this.ambushCD -= dt;
          if (this.t <= 0 && !turning) {
            this.roarCD = this.roarCD || rnd(4, 5.5); if (this.ambushCD == null) this.ambushCD = rnd(5, 8);
            // THE COLD-DICE FLOOR (.claude/skills/boss-openings §4): three
            // blows in a row that landed mean she has had no opening she could
            // use. It holds still one more beat — an idle is grounded, still,
            // and reachable — and then takes the swipe path, never the coil.
            if (!this.hitSince) this.denied = 0;
            this.hitSince = false;
            if ((this.denied || 0) >= 3) { this.denied = 0; this.t = 0.8; this.lastMove = 'pounce'; return; }
            // THE PROWL IS SHORT NOW. tests/openings.cjs measured the opening
            // after a pounce at 2.1-5.5 s: a quarter-second landing settle, a
            // half-second idle, and then 1.4-2.4 s of walking before the coil
            // was even allowed to fire. The doctrine (.claude/skills/
            // boss-openings) puts a zone-A opening at one hit, generous at two,
            // and a gift past 900 ms — one per fight, and this fight's gift is
            // the null crash. So: the coil may fire straight out of the idle
            // when she is in its band and the last move was not already a
            // pounce (recency debt — a pounce loop is one skill wearing a coat),
            // and the prowl in front of everything else is 0.4-0.8 s.
            const inBand = adist > 170 && adist < 470;
            // THE SWIPE STARTS FROM THE IDLE IT WAS STANDING IN. It used to pass
            // through one frame of `stalk` first — one cell of mid-stride prowl
            // flashed between the standing lion and the rising paw, before
            // every swipe in the fight. Same decision, same priority (the null
            // field and the ambush still go first), one frame sooner.
            const nullDue = !this.nullUsed && this.hp <= this.hpMax * 0.5 && !(this.nullHold > 0) && !this.breakRoar;
            if (!nullDue && nfRearReady(this, adist, dist)) nfRearStart(this);
            else if (!nullDue && this.ambushCD > 0 && adist < 130 && this.swipeCD <= 0) {
              this.st = 'swipewarn'; this.t = TELL_SWIPE; this.vx = 0; this.lastMove = 'swipe'; this.turnStreak = 0;
              this.swipeCD = this.phase === 2 ? rnd(0.7, 1.0) : rnd(0.9, 1.3);
            } else if (inBand && (this.lastMove !== 'pounce' && this.lastMove !== 'lunge' || (this.lastMove === 'pounce' && chance(0.5)))) {
              // HIS DASH (owner, 2026-11-20: "Nilfang should also have the skill
              // of crouching and dash at me. And this would be the skill that he
              // gives me ... a red after effect ... not so linear ... when he
              // dashes at you, he slashes or bites"). Out of the same crouch, a
              // shorter coil and then a LOW, curved lunge straight at her, red
              // after-images streaming off him, that ends in a slash. The leap
              // and the lunge share a tell on purpose: what he does out of it is
              // the read, and the lunge's coil is shorter.
              this.lunging = !this.dashOpened || this.lastMove === 'pounce' || chance(this.phase === 2 ? 0.55 : 0.45);
              if (this.lunging) nfDashChainStart(this);
              this.coilDur = this.lunging ? (this.phase === 2 ? 0.48 : 0.65) : (this.phase === 2 ? 0.9 : 1.0);
              this.st = 'crouch'; this.t = this.coilDur; this.turnStreak = 0; this.replanted = false;
              this.vx = 0; this.coilTick = 0; this.coilFlashed = false; this.lastMove = this.lunging ? 'lunge' : 'pounce';
              if (typeof fx === 'function') this.coilFx = fx('gather', this.cx(), this.y + this.h - 34, { rx: 150, ry: 120, dur: this.t, col: this.lunging ? '#ff4a3a' : TELL_COL, hot: '#fff6df', follow: this, power: 0.9 });
            } else {
              this.st = adist > 520 ? 'run' : 'stalk'; this.t = this.phase === 2 ? rnd(0.3, 0.6) : rnd(0.32, 0.62);
            }
          }
        } else if (this.st === 'stalk' || this.st === 'run') {
          // low prowl toward you, patient, gathering pounce distance
          lookAt(Math.sign(dist) || 1);
          // mid-pivot it plants: the paws are re-placing, not prowling, and
          // nothing is chosen until the body faces what it chose
          if (turning) {
            this.vx += clamp(-this.vx, -1400 * dt, 1400 * dt);
            this.roarCD -= dt; this.ambushCD -= dt;
          } else {
          if (adist > 520) this.st = 'run';
          else if (adist < 370) this.st = 'stalk';
          const pace = nfPace(this, this.st === 'run');   // p1 prowl 165 -> 180, run 285 -> 300 (2026-11-14)
          const desired = this.face * pace * spd;
          this.vx += clamp(desired - this.vx, -1050 * dt, 1050 * dt);
          this.t -= dt; this.roarCD -= dt; this.ambushCD -= dt;
          if (!this.nullUsed && this.hp <= this.hpMax * 0.5 && !(this.nullHold > 0) && !this.breakRoar) {
            // NULL GRAVITY: once per fight, below half health, the virus
            // overrides the room's gravity — the charge-up is the tell
            this.nullUsed = true;
            this.st = 'nullcharge'; this.t = 1.1; this.vx = 0; sfx('castnull');
          } else if (this.ambushCD <= 0) {
            // scan the room for perches ('=' platform runs)
            const per = [];
            for (let ty2 = 3; ty2 < G.roomDef.h - 2; ty2++) {
              let run = 0;
              for (let tx2 = 1; tx2 < G.roomDef.w; tx2++) {
                const ch2 = G.grid && G.grid[ty2] && G.grid[ty2][tx2];
                if (ch2 === '=') run++;
                else { if (run >= 3) per.push([(tx2 - run / 2) * TILE, ty2 * TILE]); run = 0; }
              }
              if (run >= 3) per.push([(G.roomDef.w - run / 2) * TILE, ty2 * TILE]);
            }
            if (per.length) {
              per.sort((a2, b2) => Math.abs(a2[0] - this.cx()) - Math.abs(b2[0] - this.cx()));
              this.perch = per[0];
              this.st = 'springwarn'; this.t = 0.42; this.vx = 0; this.lastMove = 'dive'; this.turnStreak = 0;
              // it looks at the ledge it is about to take — and if that ledge is
              // behind it, it turns to it on the ground, inside the tell
              this.face = Math.sign(per[0][0] - this.cx()) || this.face;
            }
            this.ambushCD = rnd(this.phase === 2 ? 6 : 9, this.phase === 2 ? 9 : 12);
          } else if (nfRearReady(this, adist, dist) && !(!this.nullUsed && this.hp <= this.hpMax * 0.5)) {
            nfRearStart(this);
          } else if (adist < 130 && this.swipeCD <= 0) {
            // the same trap FURNACE's slam was in: gated on range alone, so a
            // player who stays in melee sees one telegraph and nothing else
            this.st = 'swipewarn'; this.t = TELL_SWIPE; this.vx = 0; this.lastMove = 'swipe'; this.turnStreak = 0;
            // 0.9-1.3 s, was 1.5-2.4: measured as a 1.2 s opening after every
            // swipe (p75), which is a gift on the fight's commonest move. The
            // idle below is the opening; the cooldown only has to outlast it.
            this.swipeCD = this.phase === 2 ? rnd(0.7, 1.0) : rnd(0.9, 1.3);
          }
          else if (this.roarCD <= 0) { this.st = 'roar'; this.t = 1.25; this.vx = 0; this.roared = false; this.roarCD = rnd(5.5, 7); this.lastMove = 'roar'; this.turnStreak = 0; }
          else if (this.t <= 0 && adist > 170 && adist < 470) {
            // THE COIL IS THE FIGHT'S BIGGEST SENTENCE, so it gets a second.
            //
            // I shortened this to a third of a second first, on the theory that
            // better animation buys a shorter tell. Wrong instinct: this is the
            // one move in the encounter that can cross the whole arena, and the
            // player's answer to it is not a twitch, it is a decision about
            // where to be. A decision needs time to make, and a moment that
            // matters should LOOK like it matters.
            //
            // So it is a full second of a lion gathering itself — the hips
            // loading, the veins running from virus purple to warning amber,
            // sparks pulled INTO the haunches rather than thrown off them, arcs
            // crawling up from the paws, and the claws coming out. See
            // beastCoilFx. The difficulty is paid for on the other side: the
            // leap leads her now, and in phase two it lands and goes again.
            // (or his DASH out of the same crouch: see the idle's entry above)
            this.lunging = !this.dashOpened || this.lastMove === 'pounce' || (this.lastMove !== 'lunge' && chance(this.phase === 2 ? 0.55 : 0.45));
            if (this.lunging) nfDashChainStart(this);
            this.coilDur = this.lunging ? (this.phase === 2 ? 0.48 : 0.65) : (this.phase === 2 ? 0.9 : 1.0);
            this.st = 'crouch'; this.t = this.coilDur; this.turnStreak = 0; this.replanted = false;
            this.vx = 0; this.coilTick = 0; this.coilFlashed = false; this.lastMove = this.lunging ? 'lunge' : 'pounce';
            if (typeof fx === 'function') this.coilFx = fx('gather', this.cx(), this.y + this.h - 34, { rx: 150, ry: 120, dur: this.t, col: this.lunging ? '#ff4a3a' : TELL_COL, hot: '#fff6df', follow: this, power: 0.9 });
          }
          else if (this.t <= 0) this.t = this.phase === 2 ? rnd(0.3, 0.6) : rnd(0.4, 0.8);
          }
        } else if (this.st === 'rearwarn') {
          // UP ON HIS HIND LEGS: the head goes up, the forelegs come off the ground — the tell
          this.vx = 0; this.t -= dt; this.windT = 0.4;
          if (this.t <= 0) { this.st = 'rear'; this.t = NF_REAR.active; this.rearHits = 0; }
        } else if (this.st === 'rear') {
          // two swats at the top, then the slam
          this.vx = 0; this.t -= dt;
          const el = NF_REAR.active - this.t, f = this.face || 1;
          const swat = NF_REAR.swats.filter(x => el >= x).length;
          while ((this.rearHits || 0) < swat) {
            this.rearHits = (this.rearHits || 0) + 1;
            const box = { x: f > 0 ? this.cx() + 6 : this.cx() - 6 - NF_REAR.swatReach, y: this.y - 70, w: NF_REAR.swatReach, h: this.h * 0.75 + 70 };
            beastSound('swipe');
            if (typeof fx === 'function') fx('slash', this.cx() + f * 60, this.y - 6, { rx: 96, ry: 90, dur: 0.26, flip: f < 0, power: 3.5, col: '#ff4a3a', hot: '#fff6df' });
            if (!player.dead && player.iT <= 0 && aabb(box, player)) { player.hurt(DF().edmg, this.cx(), this.kind + '.rear'); this.denied = (this.denied || 0) + 1; this.hitSince = true; }
          }
          if (!this.rearSlammed && el >= NF_REAR.slam) {
            this.rearSlammed = true;
            const box = { x: f > 0 ? this.cx() + 20 : this.cx() - 20 - NF_REAR.slamReach, y: this.y + this.h - 54, w: NF_REAR.slamReach, h: 62 };
            beastSound('land'); cam.shake = Math.max(cam.shake, 10); G.hitStop = Math.max(G.hitStop || 0, 0.06);
            if (typeof padRumble === 'function') padRumble(0.8, 0.5, 220);
            const lx = this.cx() + f * 90, ly = this.y + this.h - 2;
            if (typeof fx === 'function') { fx('ground', lx, ly, { rx: 200, ry: 32, dur: 0.5, col: '#ff4a3a', hot: '#fff6df', power: 1.3 }); fx('cracks', lx, ly + 3, { rx: 150, ry: 24, dur: 1.3, col: '#a0281e', hot: '#fff0e0', power: 1.1 }); }
            for (let i = 0; i < 12; i++) addPart(lx + rnd(-60, 60), ly - 3, rnd(-200, 200), rnd(-170, -30), rnd(0.35, 0.6), '#b9a888', rnd(2.5, 4), 260, true);
            if (!player.dead && player.iT <= 0 && aabb(box, player)) { player.hurt(DF().edmg, this.cx(), this.kind + '.rearslam'); this.denied = (this.denied || 0) + 1; this.hitSince = true; }
          }
          if (this.t <= 0) { this.st = 'rearspent'; this.t = NF_REAR.spent; this.rearSlammed = false; this.landAt = this.anim || 0; }
        } else if (this.st === 'rearspent') {
          // down on all fours, low, after the slam: the opening, then he rises and goes on
          this.vx = 0; this.t -= dt;
          if (this.t <= 0) { this.st = 'stalk'; this.t = rnd(0.2, 0.35); }
        } else if (this.st === 'swipewarn') {
          // the paw rises — that is your tell
          this.vx = 0; this.t -= dt; this.windT = 0.3;
          if (this.t <= 0) { this.st = 'swipe'; this.t = this.swiped2 ? 0.48 : 0.24; this.swiped = false; }
        } else if (this.st === 'swipe') {
          this.vx = 0; this.t -= dt;
          if (!this.swiped && this.t <= (this.swiped2 ? 0.36 : 0.18)) {
            this.swiped = true;
            this._slashT = .18;
            const f = this.face || 1;
            // THE CLAW ARC DRAWN IS THE BOX THAT HITS (owner: "what looks sharp cuts"). In
            // NULLFANG's duel (js/nullfang-duel.js) the paw reaches cx+150, and the arc is drawn
            // to cx+150 (rx 123: the shader's outer claw sits at 0.865 rx, centred cx+44)
            const duel = typeof nfDuelOn === 'function' && nfDuelOn(this), SW = duel ? NF_DUEL.swipeBox : 108;
            const box = { x: this.cx() + (f > 0 ? 6 : -6 - SW), y: this.y - 24, w: SW, h: this.h + 28 };
            burst(this.cx() + f * 66, this.cy(), 10, '#b06aff', 260, 0.35, 150, 3, true);
            // four claws through the air, exactly over the box they strike
            if (typeof fx === 'function') fx('slash', this.cx() + f * 44, this.cy() - 4, { rx: duel ? 123 : 104, ry: duel ? 112 : 96, dur: 0.3, flip: f < 0, power: 4, col: '#b06aff', hot: '#f4e6ff' });
            // ...and the generated claws over the same box (js/bossvfx.js)
            if (duel && typeof bossVfx === 'function' && !G.artProbe) bossVfx('nf_claw', box.x + box.w / 2, box.y + box.h / 2, { h: SW * 1.2, flip: f > 0 });
            beastSound('swipe');
            if (!player.dead && player.iT <= 0 && aabb(box, player)) { player.hurt(DF().edmg, this.cx(), this.kind + '.' + this.st); this.denied = (this.denied || 0) + 1; this.hitSince = true; }
          }
          // FOLLOW-THROUGH: the blow carries the body a step after it, the way
          // a big cat's weight goes into a strike. After the hit check only,
          // so the swipe's reach (and its answer, out-range) is unchanged.
          if (this.swiped) this.vx = (this.face || 1) * 150 * clamp(this.t / (this.swiped2 ? .36 : .18), 0, 1);
          if (this.t <= 0) {
            // a lion swipes twice when it is angry
            // A LION SWIPES TWICE WHEN IT IS ANGRY — but it used to do so on a
            // coin flip, with a 0.22 s tell. Two separate faults in one line:
            // 0.22 s is below the reaction time of an ADULT (~0.25 s simple
            // visual, slower again for a choice between four attacks), let
            // alone the 8-10 year old this game is for; and firing it half the
            // time means the same read produces different outcomes, which is
            // what "unlearnable" means. It is now always twice in phase two,
            // with a full tell. The pressure comes back as a shorter gap
            // afterwards, which is the lever that does not cost readability.
            // ...AND IN PHASE ONE, TWICE IF SHE STAYS (owner, 2026-11-13: "not
            // challenging... not exciting"; 2026-11-14: finish it). One paw, a
            // long rest, one paw, a long rest was a metronome she could trade
            // into forever. Now the first paw asks a question: still inside its
            // reach and in front of it when the blow ends, and the heavy rake
            // follows — whole tell, same answer (leave, or get behind it). Step
            // out after the first and nothing has changed. Conditional, not
            // random: the same choice always gets the same lion.
            const stays = adist < 150 && (Math.sign(dist) || this.face) === this.face;
            if (this.dashSlash) { this.dashSlash = false; this.swiped2 = false; nfDashChainNext(this, adist); }
            else if (!this.swiped2 && (this.phase === 2 || stays)) { this.swiped2 = true; this.st = 'swipewarn'; this.t = TELL_SWIPE; }
            else { this.swiped2 = false; this.st = 'idle'; this.t = this.fury ? rnd(0.3, 0.45) : this.phase === 2 ? rnd(0.35, 0.6) : rnd(0.34, 0.52); }
          }
        } else if (this.st === 'crouch') {
          // flat to the ground, trembling with intent — then the pounce
          this.vx = 0; this.t -= dt; this.windT = 0.4;
          {
            // THE CHARGE, HEARD AND FELT. A tell carried on one channel is a
            // tell half the room misses: the ladder climbs in pitch as the
            // spring winds, the pad shakes harder, and the last quarter second
            // trembles the camera so it lands even with the sound off.
            const dur = this.coilDur || (this.phase === 2 ? 0.9 : 1.0);
            const k = 1 - Math.max(0, Math.min(1, this.t / dur));
            this.coilK = k;
            this.coilTick = (this.coilTick || 0) - dt;
            if (this.coilTick <= 0) {
              this.coilTick = 0.16 - k * 0.09;
              sfxChargeTick(0.15 + k * 0.85);
              if (typeof padRumble === 'function') padRumble(0.12 + k * 0.5, 0.1 + k * 0.35, 90);
            }
            if (k > 0.74) cam.shake = Math.max(cam.shake, 1.5 + (k - 0.74) * 14);
            // ...and the flash is an EVENT, so it gets one sound and one jolt
            // rather than being part of the ramp. This is the beat that means
            // "move now", and it lands with a fifth of a second still to go.
            if (k > 0.80 && !this.coilFlashed) {
              this.coilFlashed = true;
              sfx('chargeReady'); cam.shake = Math.max(cam.shake, 6);
              G.flash = Math.max(G.flash || 0, 0.10);
              if (typeof padRumble === 'function') padRumble(0.8, 0.55, 140);
            }
          }
          // THE REPLANT. She crossed under it during the coil. It used to launch
          // anyway — backwards, the picture mirroring in the air on the way. It
          // re-plants now: one pivot on the ground, still coiled, still amber,
          // the flash fired again for the new line — and then it goes. That is
          // 0.54 s more warning for her (the turn's 0.52 and a frame to land
          // it), bought by running at a coiling lion.
          if (this.t <= 0 && !this.replanted && (Math.sign(dist) || this.face) !== this.face) {
            this.replanted = true; this.face = Math.sign(dist) || this.face;
            this.t = 0.54; this.coilFlashed = false;
          }
          if (this.t <= 0 && !turning) {
            this.st = 'pounce'; this.replanted = false;
            // AND IT LEADS HER. Aiming at where she is standing makes one
            // sidestep the whole answer — you can beat it without moving your
            // feet until the launch. Aiming at where she is GOING means the
            // dodge has to be a real change of direction, which is the fight
            // this move was always supposed to be.
            let lead = dist + (player.vx || 0) * (this.phase === 2 ? 0.26 : 0.18);
            // COMMITTED: it leaves the ground along the line its body is on. A
            // second crossing after the replant is behind it, and it does not
            // get a third aim — it lands a body-length ahead of itself.
            if ((Math.sign(lead) || this.face) !== this.face) lead = this.face * 150;
            // ...on HER floor: a led spot that would put the body on top of
            // the furniture beside her slides back along the leap until it
            // fits (bossLandClear) — a landing she cannot reach is no landing
            lead = bossLandClear(this, this.cx() + lead, player.y + player.h) - this.cx();
            // A LION'S LEAP, NOT A HOP (owner, 2026-09-27: move like the Lion
            // King's grown Simba). It used to leave at 420-680 px/s up under
            // 2100 gravity — a 42-110 px skip, 0.4-0.65 s long, flat across the
            // floor. It is solved as a real arc now: a set flight time, the
            // launch speed that time needs, and the run that lands it on the
            // led spot. Apex 129-176 px, 0.70-0.82 s in the air (0.62-0.74 in
            // phase two). Damage is still the LANDING box only, so the answer
            // is unchanged — do not be where it comes down — and the longer
            // flight gives the eye the arc to read the landing from.
            // THE LUNGE flies low and fast — a curve a body-height high, not
            // the leap's arc — and it aims at where she IS, closer than the leap
            const air = this.lunging ? (this.phase === 2 ? 0.29 : 0.38) + Math.min(0.06, adist / 6000)
              : (this.phase === 2 ? 0.62 : 0.70) + Math.min(0.12, adist / 4000);
            this.lungeFly = !!this.lunging; this.lunging = false;
            const lcap = this.lungeFly ? (this.phase === 2 ? 1400 : 1150) : 760;   // phase two: a faster dash
            this.vx = clamp(lead / air, -lcap, lcap) * spd;
            this.vy = -2100 * air / 2;
            this.leapT0 = this.anim || 0;
            this.leapDuration = air;
            // ...and it comes down where SHE is. A 150 px apex clears the
            // arena's one-way ledges, so on the way down it would land on one
            // and sit out of her reach (tests/openings.cjs: reach 0 of 53
            // frames). Aimed at a player who is not above it, it falls through
            // them to her floor; aimed at a player ON a ledge, it lands there.
            this.thruPlat = (player.y + player.h) >= (this.y + this.h) - 40;
            beastSound('leap');
            cam.shake = Math.max(cam.shake, 9);
            G.flash = Math.max(G.flash || 0, 0.16);
            this.coilK = 0;
            // the stored charge LEAVES: a ring of it blows off the hind paws
            for (let i = 0; i < 14; i++) {
              const a = rnd(2.2, 4.1);
              addPart(this.cx() - this.face * 18, this.y + this.h - 8,
                Math.cos(a) * rnd(120, 300), Math.sin(a) * rnd(60, 220),
                rnd(0.25, 0.45), i % 3 ? TELL_COL : '#fff6df', rnd(2.5, 4), 120, true);
            }
            // (no rings off the launch: "No light, rim, halo, outline or ring
            // round any body" — the ledger, 4x — and the owner on the same
            // yellow circles round the Alpha, 2026-11-20: "those are so bad")
            if (typeof fx === 'function')
              fx('ground', this.cx() - this.face * 20, this.y + this.h - 2, { rx: 190, ry: 30, dur: 0.5, col: this.lungeFly ? '#ff4a3a' : TELL_COL, hot: '#fff6df', power: 1.2 });
            // launch kickback: the hind paws throw dirt out behind the leap
            for (let i = 0; i < 7; i++)
              addPart(this.cx() - this.face * rnd(10, 40), this.y + this.h - rnd(0, 6),
                -this.face * rnd(80, 220), rnd(-140, -30), rnd(0.3, 0.5), '#b9a888', rnd(2.5, 4), 240, true);
          }
        } else if (this.st === 'pounce') {
          // airborne, claws first, virus streaming off the coat
          if (chance(0.5)) addPart(this.cx() - this.face * 30, this.cy() + rnd(-14, 14),
            -this.face * rnd(60, 140), rnd(-40, 40), 0.3, '#b06aff', 2.5, 0, true);
        } else if (this.st === 'roar') {
          this.vx = 0; this.t -= dt;
          if (!this.roared) {
            // the inhale: a virus orb gathers in the throat and loose ground
            // debris drifts upward — both scream "get clear NOW"
            if (chance(0.7)) addPart(this.cx() + rnd(-90, 90), this.y + this.h - 4,
              rnd(-15, 15), rnd(-80, -30), 0.5, '#8a8a96', 2, -60);
            if (chance(0.8)) {
              const oa = rnd(0, 6.28), or2 = rnd(26, 48);
              addPart(this.cx() + this.face * 30 + Math.cos(oa) * or2, this.cy() - 6 + Math.sin(oa) * or2,
                -Math.cos(oa) * 95, -Math.sin(oa) * 95, 0.3, '#b06aff', 2.5, 0, true);
            }
          }
          if (!this.roared && this.t <= 0.75) {
            this.roared = true;
            // (no shaking frame and no white-out: the roar HOLDS her, and the frame holds with her —
            // owner, 2026-11-27, "I should freeze instead of glitching"; playerAwe)
            beastSound(this.roarBig ? 'roar_big' : 'roar'); G.hitStop = Math.max(G.hitStop, 0.12);
            this.roarBuzzT = 0.6;
            if (typeof padRumble === 'function') padRumble(0.85, 0.65, 500);
            // the roar as pressure leaving the throat, both ways: it shoves from either side
            if (typeof fx === 'function') for (const sd of [1, -1])
              fx('cone', this.cx() + sd * 30, this.cy() - 12, { rx: 300, ry: 220, dur: 0.75, flip: sd < 0, col: '#b48cff', hot: '#ffffff', power: sd === this.face ? 1.2 : 0.8 });
            // ("The roaring was not intimidating." It shook the camera and drew
            // two cones. The picture itself bows to it now — ripple.js — and the
            // roar that answers a broken binding is the big one: wider, longer,
            // and it throws her from further off.)
            const big = this.roarBig || 0; this.roarBig = 0;
            if (big && this.kind === 'glitch') { this.rageSeen = true; this.nullHold = 4; }   // ...and the null field waits: two roars must not run into each other   // from this roar he burns red (beast.js, media.js rageArt)
            if (big) { G.hitStop = Math.max(G.hitStop, 0.22);
              for (let i = 0; i < 18; i++) addPart(this.cx() + rnd(-this.w * 0.8, this.w * 0.8), this.y + this.h - 3, rnd(-140, 140), rnd(-90, -20), rnd(0.3, 0.55), '#8a8a96', rnd(2, 3.5), 160, false); }
            // the roar HOLDS her where she stands (it used to throw her 520-640 px/s — off a palm's
            // crown, a fall): frozen for a beat, then hers again before the pounce comes
            if (adist < (big ? 430 : 250) && !player.dead && typeof playerAwe === 'function') playerAwe(big ? 0.8 : 0.5);
            // and the pack answers
            if (G.enemies.filter(e => !e.dead && (e.kind === 'crawler' || e.kind === 'hopper')).length < (this.phase === 2 ? 2 : 1)) {
              const wx = clamp(this.cx() - this.face * 150, 60, G.roomDef.w * TILE - 60);
              const wl = new Enemy('crawler', wx, this.y + this.h - 26);
              G.enemies.push(wl);
              burst(wx, this.y + this.h - 10, 12, '#b06aff', 220, 0.5, 260, 3, true);
            }
          }
          // (0.2-0.35 s since 2026-11-14: the shove has just put her at pounce
          // range, and a lion that roars and then strolls has wasted its roar)
          if (this.t <= 0) { this.st = 'stalk'; this.t = rnd(0.2, 0.35); }   // was 0.6-1.0, and 1.6-2.6 before that
        } else if (this.st === 'springwarn') {
          // crouched, eyes up at the perch — dust already rising off its back
          this.vx = 0; this.vy = 0; this.windT = 0.3;
          if (!turning) this.t -= dt;          // the crouch is counted from the end of the pivot
          if (chance(0.4)) addPart(this.cx() + rnd(-20, 20), this.y + rnd(0, 10), rnd(-30, 30), rnd(-120, -60), 0.3, '#b9a888', 2, 0, true);
          if (this.t <= 0) {
            this.st = 'spring'; this.u = 0;
            this.sx = this.x; this.sy = this.y;
            this.tx = clamp(this.perch[0] - this.w / 2, 40, G.roomDef.w * TILE - this.w - 40);
            this.ty = this.perch[1] - this.h;
            this.face = Math.sign(this.tx - this.x) || 1;
            beastSound('leap');
          }
        } else if (this.st === 'spring') {
          // one clean leap onto the platform
          this.u += dt / 0.55;
          const u2 = Math.min(1, this.u);
          this.x = lerp(this.sx, this.tx, u2);
          this.y = lerp(this.sy, this.ty, u2) - Math.sin(u2 * Math.PI) * 120;
          this.vx = (this.tx - this.sx) / 0.55; this.vy = 0;
          if (u2 >= 1) {
            this.x = this.tx; this.y = this.ty; this.vx = 0;
            this.st = 'perch'; this.t = this.phase === 2 ? 1.0 : 1.4; this.perchTold = false;
            cam.shake = 5; beastSound('land');
            // grit puffs off the ledge where the paws bite down
            for (let i = 0; i < 6; i++)
              addPart(this.cx() + rnd(-34, 34), this.y + this.h - 2,
                rnd(-90, 90), rnd(-70, -12), rnd(0.25, 0.4), '#b9a888', rnd(2, 3), 140, true);
          }
        } else if (this.st === 'perch') {
          // up on the ledge, tracking you; it flattens and the eye flares
          // in the last half second — that is the dive coming
          this.vx = 0; this.vy = 0; this.t -= dt;
          lookAt(Math.sign(dist) || 1);
          // NO SITTING UP THERE WHILE SHE CUTS AT HIS FEET (owner, 2026-11-16:
          // "The Guardian stood still for so long on top of the platform that
          // made it so much easier to just stand underneath it and hit it and
          // kill it"). The second he spent tracking her was a second she spent
          // under the ledge with her blade up. A blow taken on the perch, or
          // her standing beneath it, ends the wait: he goes straight to the
          // flatten — the dive's own 450 ms tell, never shortened — and the
          // dive lands where she is standing.
          if (this.t > 0.45 && ((this.hurtT || 0) > 0 || (Math.abs(dist) < 96 && player.y > this.y + this.h - 8))) {
            this.t = 0.45; this.perchCut = (this.perchCut || 0) + 1;
          }
          // The dive's telegraph is the LAST 450 ms of the perch, not the whole
          // of it — it sits up there tracking you for a second first, and a cue
          // on entry would be a warning that arrives before there is anything
          // to warn about. So the state name deliberately stays outside TELL_ST
          // and the cue is fired by hand, at the moment the body flattens.
          if (this.t <= 0.45) {
            this.windT = 0.3;
            if (!this.perchTold) { this.perchTold = true; sfx('tellbig'); }
          }
          if (this.t <= 0 && !turning) {
            this.turnStreak = 0;
            this.st = 'dive'; this.u = 0;
            this.sx = this.x; this.sy = this.y;
            this.tx = clamp(px - this.w / 2, 20, G.roomDef.w * TILE - this.w - 20);
            this.ty = player.y + player.h - this.h;
            this.face = Math.sign(this.tx - this.x) || 1;
            beastSound('leap');
          }
        } else if (this.st === 'dive') {
          // claws-first drop onto the prey
          this.u += dt / 0.42;
          const u2 = Math.min(1, this.u);
          this.x = lerp(this.sx, this.tx, u2);
          this.y = lerp(this.sy, this.ty, u2 * u2);   // accelerating fall
          this.vx = (this.tx - this.sx) / 0.42; this.vy = 600;
          if (chance(0.6)) addPart(this.cx() - this.face * 26, this.cy() + rnd(-16, 16), -this.face * rnd(60, 130), rnd(-60, 30), 0.3, '#b06aff', 2.5, 0, true);
          if (u2 >= 1) {
            this.st = 'recover'; this.t = this.phase === 2 ? 0.22 : 0.30;   // measured 1.0 s at 0.45, 917 ms at 0.36 — the ceiling is 900
            cam.shake = 10; beastSound('land');
            if (typeof fx === 'function') {
              const ly = this.y + this.h - 2;
              fx('ground', this.cx(), ly, { rx: 300, ry: 46, dur: 0.65, col: '#b06aff', hot: '#f1dcff', power: 1.35 });
              fx('cracks', this.cx(), ly + 3, { rx: 210, ry: 30, dur: 1.7, col: '#8a3df0', hot: '#f1dcff', power: 1.3 });
              fx('flash', this.cx(), ly - 16, { rx: 190, ry: 190, dur: 0.26, col: '#c69bff', hot: '#ffffff', power: 1.15 });
            }
            for (let i = 0; i < 12; i++)
              addPart(this.cx() + rnd(-this.w * 0.6, this.w * 0.6), this.y + this.h - 4,
                rnd(-180, 180), rnd(-200, -50), 0.45, '#b9a888', 3, 300, true);
            // the heavy landing language: low dust rolls outward along the
            // ground, slow pale plumes hang, and a few dark chips fly
            for (let i = 0; i < 8; i++) {
              const dr = i % 2 ? 1 : -1;
              addPart(this.cx() + dr * rnd(12, this.w * 0.8), this.y + this.h - 3,
                dr * rnd(130, 300), rnd(-36, -6), rnd(0.5, 0.85), '#cdbd9c', rnd(3.5, 5.5), 70);
            }
            for (let i = 0; i < 4; i++)
              addPart(this.cx() + rnd(-30, 30), this.y + this.h - rnd(4, 14),
                rnd(-40, 40), rnd(-90, -40), rnd(0.6, 0.9), '#8f846f', rnd(4, 6), 30);
            for (let i = 0; i < 3; i++)
              addPart(this.cx() + rnd(-20, 20), this.y + this.h - 6,
                rnd(-240, 240), rnd(-260, -140), 0.5, '#8a8a96', 2.5, 700, true);
            const box = { x: this.cx() - 92, y: this.y - 8, w: 184, h: this.h + 22 };
            if (!player.dead && player.iT <= 0 && aabb(box, player)) { player.hurt(DF().edmg, this.cx(), this.kind + '.dive'); this.denied = (this.denied || 0) + 1; this.hitSince = true; }   // (st is already 'recover' here: it was labelled glitch.recover)
            if (this.phase === 2 && typeof bossVfx === 'function') bossVfx('nf_burst', this.cx(), this.y + this.h - 30, { s: 1.1 });
          }
        } else if (this.st === 'recover') {
          // a beat of stillness after the landing — your window
          this.vx *= 0.8; this.t -= dt;
          // settle + idle is the window: 0.36 + 0.35..0.55 = the three-hit
          // combo (0.72 s) and no more — the prowl after it no longer counts
          // IT LANDS AND GOES AGAIN. A pounce that came down beside her used to
          // be followed by a third of a second of settle, another third of
          // standing, and a stroll — the lion handing the fight back after its
          // biggest move, every time. If she is still inside the paw's reach
          // and in front of it when it has its feet, the paw is already coming
          // up: the settle is the opening (one hit, 300 ms and more), and the
          // swipe that follows has its whole tell. Staying to trade is a
          // choice now, and so is leaving.
          if (this.t <= 0 && this.dashNext && !turning) { nfDashLink(this); }
          else if (this.t <= 0 && this.dashNext) { /* the breath holds through his turn */ }
          else if (this.t <= 0) {
            const chain = adist < 135 && (Math.sign(dist) || this.face) === this.face && !turning && this.swipeCD <= 0.5
              && !(!this.nullUsed && this.hp <= this.hpMax * 0.5) && !(this.nullSeq > 0);
            // AND IN PHASE TWO IT LEAPS AGAIN. She dodged the first pounce and
            // is standing at pounce range, in front of it: it coils straight out
            // of the landing — 0.75 s, above the heavy-tell floor, with every
            // channel the first coil has — once. The second landing settles and
            // rests like any other, so the pair still ends in an opening.
            const again = this.phase === 2 && !this.pounced2 && !turning && adist > 170 && adist < 470
              && (Math.sign(dist) || this.face) === this.face && !(this.nullSeq > 0) && (this.denied || 0) < 2;
            if (chain) {
              this.st = 'swipewarn'; this.t = TELL_SWIPE; this.vx = 0; this.lastMove = 'swipe'; this.turnStreak = 0; this.pounced2 = false;
              this.swipeCD = this.phase === 2 ? rnd(0.7, 1.0) : rnd(0.9, 1.3);
            } else if (again) {
              this.pounced2 = true;
              this.st = 'crouch'; this.t = 0.75; this.turnStreak = 0; this.replanted = false;
              this.vx = 0; this.coilTick = 0; this.coilFlashed = false; this.lastMove = 'pounce';
              if (typeof fx === 'function') this.coilFx = fx('gather', this.cx(), this.y + this.h - 34, { rx: 150, ry: 120, dur: this.t, col: TELL_COL, hot: '#fff6df', follow: this, power: 0.9 });
            } else { this.st = 'idle'; this.t = rnd(0.30, 0.45); this.pounced2 = false; }
          }
        } else if (this.st === 'ringcharge') {
          this.vx = 0; this.nwT -= dt;
          const kk = 1 - clamp(this.nwT / 0.7, 0, 1);
          for (let i = 0; i < 2; i++) {
            const a2 = rnd(0, 6.28), rr2 = 130 - kk * 92;
            addPart(this.cx() + Math.cos(a2) * rr2, this.cy() + Math.sin(a2) * rr2,
              -Math.cos(a2) * 210, -Math.sin(a2) * 210, 0.3, TELL_COL, 2.6, 0, true);
          }
          if (this.nwT <= 0) {
            this.ring((this.phase === 2 ? 14 : 10) + (this.mPhase || 0) * 2, 230 * (DF().espd || 1), this.anim);
            this.st = 'idle'; this.t = bossRest(this, 1.1);
          }
        } else if (this.st === 'nullcharge') {
          // dead still while virus light crawls up off the floor and your
          // own jumps start to feel wrong — gravity is being unplugged
          this.vx = 0; this.t -= dt; this.windT = 0.3;
          G.lowGravT = Math.max(G.lowGravT || 0, 0.5);
          if (chance(0.9)) addPart(rnd(40, G.roomDef.w * TILE - 40), G.roomDef.h * TILE - 10,
            rnd(-10, 10), rnd(-70, -25), 0.6, '#b06aff', 2.5, -140, true);
          if (this.t <= 0) {
            this.nullSeq = 3;
            this.st = 'nullhop'; this.t = 0.12;
            G.flash = Math.max(G.flash, 0.25); cam.shake = 6; beastSound('roar');
          }
        } else if (this.st === 'nullhop') {
          // between the field pounces: an instant coil, then launch — the
          // field itself is the wind-up, the pounces have none
          this.vx = 0; this.t -= dt;
          G.lowGravT = Math.max(G.lowGravT || 0, 1.2);
          if (chance(0.5)) addPart(rnd(40, G.roomDef.w * TILE - 40), rnd(60, G.roomDef.h * TILE - 50),
            rnd(-20, 20), rnd(-30, 10), 0.5, '#b06aff', 2, 0, true);
          // each field pounce turns to her on the ground before it leaves it
          if (!turning) this.face = Math.sign(dist) || this.face;
          if (this.t <= 0 && Math.abs((this.faceVis == null ? this.face : this.faceVis) - this.face) <= 0.02) {
            const d2 = px - this.cx();
            this.vx = clamp(d2 * 1.9, -720, 720) * spd;
            this.vy = -(380 + Math.min(240, Math.abs(d2) * 0.45));
            this.leapT0 = this.anim || 0;
            this.leapDuration = -2 * this.vy / 2100;
            this.st = 'pounce'; beastSound('leap');
          }
        } else if (this.st === 'nullend') {
          // the field collapses: everything slams back down and NULLFANG
          // lands hard, stunned — the longest window in the fight
          this.vx = 0; this.t -= dt;
          if (!this.nullCrash) {
            this.nullCrash = true;
            G.lowGravT = 0;
            for (let i = 0; i < 16; i++)
              addPart(rnd(40, G.roomDef.w * TILE - 40), rnd(80, G.roomDef.h * TILE - 80),
                0, rnd(300, 520), 0.5, '#8a8a96', 3, 600);
            cam.shake = 9; sfx('quake');
          }
          this.stagT = Math.max(this.stagT, 0.3);
          if (this.t <= 0) { this.st = 'idle'; this.t = rnd(0.6, 1.0); this.nullCrash = false; }
        }
        if (this.st !== 'pounce') this.thruPlat = false;
        if (this.st === 'pounce' && this.nullSeq > 0) G.lowGravT = Math.max(G.lowGravT || 0, 1.2);
        const col = (this.st === 'spring' || this.st === 'dive') ? {} : moveEnt(this, dt);
        if (this.st === 'pounce' && col.d) {
          cam.shake = 8; beastSound('land');
          // THE LANDING: a wave along the ground, the ground itself cracking
          // alight under the forepaws and cooling, and the light of the hit
          if (typeof fx === 'function') {
            const lx = this.cx() + this.face * 24, ly = this.y + this.h - 2;
            fx('ground', lx, ly, { rx: 250, ry: 40, dur: 0.6, col: '#b06aff', hot: '#f1dcff', power: 1.25 });
            fx('cracks', lx, ly + 3, { rx: 170, ry: 26, dur: 1.5, col: '#8a3df0', hot: '#f1dcff', power: 1.2 });
            fx('flash', lx, ly - 14, { rx: 150, ry: 150, dur: 0.24, col: '#c69bff', hot: '#ffffff' });
          }
          if (typeof padRumble === 'function') padRumble(.65, .35, 160);
          for (let i = 0; i < 10; i++)
            addPart(this.cx() + rnd(-this.w * 0.5, this.w * 0.5), this.y + this.h - 4,
              rnd(-160, 160), rnd(-180, -40), 0.4, '#b9a888', 3, 300, true);
          // heavier landing: dust rolls low and wide off the forepaws
          for (let i = 0; i < 6; i++) {
            const dr = i % 2 ? 1 : -1;
            addPart(this.cx() + this.face * 20 + dr * rnd(8, this.w * 0.6), this.y + this.h - 3,
              dr * rnd(110, 250), rnd(-30, -6), rnd(0.45, 0.7), '#cdbd9c', rnd(3, 5), 70);
          }
          for (let i = 0; i < 3; i++)
            addPart(this.cx() + rnd(-24, 24), this.y + this.h - rnd(4, 12),
              rnd(-30, 30), rnd(-80, -35), rnd(0.55, 0.8), '#8f846f', rnd(3.5, 5.5), 30);
          const box = { x: this.cx() - 80, y: this.y, w: 160, h: this.h + 8 };
          if (!player.dead && player.iT <= 0 && aabb(box, player)) { player.hurt(DF().edmg, this.cx(), this.kind + '.' + this.st); this.denied = (this.denied || 0) + 1; this.hitSince = true; }
          if (this.nullSeq > 0) {
            this.nullSeq--;
            if (this.nullSeq > 0) { this.st = 'nullhop'; this.t = 0.16; }
            else { this.st = 'nullend'; this.t = 1.15; }
          } else if (this.phase === 2 && !this.lungeFly && this.kind === 'glitch' && !player.dead) {
            // THE LEAP GOES ON (owner, 2026-11-21: "He jumps and scratch, but this time he
            // should dash forward also"). In phase two the leap lands into the scratch (its
            // full tell), and out of the scratch, after a breath on his feet, the red crouch
            // and the dash: one sentence — leap, scratch, dash — that ends spent.
            this.landAt = this.anim || 0;
            this.dashSlash = true; this.dashLeft = 1; this.dashLink = 0; this.dashOpened = true;
            this.st = 'swipewarn'; this.t = 0.4; this.vx = 0; this.swiped = false; this.swiped2 = true;
            this.lastMove = 'lunge';
          } else {
            // the punish window: long enough for the three-hit combo, not for
            // three of them
            this.st = 'recover'; this.t = this.phase === 2 ? 0.24 : 0.32;
            this.landAt = this.anim || 0;      // drawBeast's touchdown squash
            // ...and the lunge does not stop at the landing: it SLASHES out of
            // it, a short wind-up straight into the swipe
            if (this.lungeFly) {
              this.lungeFly = false; this.dashSlash = true;
              this.st = 'swipewarn'; this.t = 0.4; this.vx = 0; this.swiped = false; this.swiped2 = true;   // the paw rises a full tell (bosswindow floor): the dash is his signature now, so its slash is read often
              // the slash goes along the dash's own line: a lion that has committed
              // does not snap round on the frame it lands. Behind him, she dodged it.
            }
          }
        }
        // (IT USED TO TURN ROUND AT A WALL HERE — `face *= -1` on any side contact,
        // a patrol's reflex left over from before it hunted. While facing was
        // re-aimed every frame that flip was overwritten before anyone saw it.
        // Once a turn became one committed pivot (2026-11-13) it was not: pressed
        // against a rise in the meadow with her beyond it, the lion pivoted away,
        // pivoted back, was counted as danced-around, and roared — over and over,
        // never coiling, filmed on build 4327eed76e82. It hunts; it has no wall
        // to patrol to. lookAt() owns its facing and nothing else does.)
        // ANTI-WEDGE WATCHDOG: a dive can end beneath a ledge and jam the
        // hunter in place. If it stops registering movement for 2.6s in an
        // active state it WRENCHES itself free toward open floor — and if
        // that fails twice more, it re-enters clean from its spawn point.
        {
          if (this.wdX == null) { this.wdX = this.x; this.wdY = this.y; this.wdT = 0; }
          const activeSt = this.st === 'stalk' || this.st === 'run' || this.st === 'recover'
            || this.st === 'pounce' || this.st === 'crouch' || this.st === 'nullend';
          // A LEAP STRAIGHT UP IS NOT A WEDGE. The watchdog only watched x, so
          // a coil, a pounce at a player standing right under the landing spot
          // (the leap goes up and comes down where it left) and its landing
          // settle added up to 2.6 s of "no movement" — and it fired a wrench
          // pounce out of the punish window 67 ms in (tests/openings.cjs,
          // pounce>recover, a seed where the landing had nowhere to slide).
          if (this.wdY == null) this.wdY = this.y;
          if (Math.abs(this.x - this.wdX) > 10 || Math.abs(this.y - this.wdY) > 24 || !activeSt || this.stagT > 0) {
            this.wdX = this.x; this.wdY = this.y; this.wdT = 0;
          } else if ((this.wdT += dt) > 2.6) {
            this.wdT = 0; this.wdX = this.x; this.wdY = this.y;
            this.wedged = (this.wedged || 0) + 1;
            const mid = G.roomDef.w * TILE / 2;
            if (this.wedged >= 3) {
              this.x = this.spawnX; this.y = this.spawnY; this.vx = 0; this.vy = 0;
              this.st = 'stalk'; this.t = 1.5; this.wedged = 0;
              burst(this.cx(), this.cy(), 14, '#b06aff', 200, 0.5, 100, 3, true);
            } else {
              this.st = 'pounce';
              this.vy = -560; this.vx = (mid > this.cx() ? 1 : -1) * 300;
              this.face = Math.sign(this.vx) || 1;
              cam.shake = Math.max(cam.shake, 4); sfx('dash');
              for (let i = 0; i < 8; i++)
                addPart(this.cx() + rnd(-24, 24), this.y + this.h - 4,
                  rnd(-120, 120), rnd(-160, -40), 0.4, '#b9a888', 2.5, 300, true);
            }
          }
        }
        break;
      }
      // ---- Broodmother: hangs above, spawns and slams ----
      case 'brood': {
        // HER HIDE (types.js dealDmg hideK): whole only where she is open — talons buried after a missed stoop, the
        // rest on the floor, the coolant crash — and turned everywhere else; the low hover after a fan or a swoop
        // takes a turned blow, not a free combo (a walk-in masher killed her in 6.7 s, 2026-12-07)
        // (read at the blow itself, types.js hideAt: a value set here went stale whenever her own machine was skipped —
        // a stagger, the frame a break or a rest ended — and those blows landed whole)
        if (!this.hideAt) this.hideAt = () => (/^(stoopland|restlow|rest|cffloor)$/.test(this.st) ? 1
          : this.st === 'recover' ? 0.15 : this.st === 'rise' ? 0.05 : 0.08);
        // AN OPENING HAS A PRICE, NOT A BILL: once a rest or a break has cost her TALON_OPEN_CAP of her health she
        // tears herself up out of it, screeching (a late-game guardian is not emptied in one window)
        if (!this.onStruck) this.onStruck = (out) => {
          if (!/^(rest|restlow|daze|cffloor)$/.test(this.st)) { this.openTake = 0; return; }
          this.openTake = (this.openTake || 0) + out;
          if (this.openTake >= this.hpMax * TALON_OPEN_CAP && this.hp > 0) {
            this.openTake = 0; this.st = 'rise'; this.t = 0.7; this.dazeHits = 0; this.dazeWin = 0;
            this.dazeCD = Math.max(this.dazeCD || 0, 6);
            sfx('roar_eagle'); cam.shake = Math.max(cam.shake, 6);
          }
        };
        // ---- TALONHOST: hangs from the ceiling mount, rains metallic
        // feathers in fans, swoops through the arena with a wind wake, and
        // must come down low to rest its wings — that's your window ----
        this.bcCD = this.bcCD == null ? 9 : this.bcCD - dt;
        // a stagger now sags her toward the floor (see the stagT block); she
        // CLIMBS back to the cable from there, she does not blink up to it
        if (this.st === 'idle' && this.y > this.homeY + 40) { this.st = 'rise'; this.t = 1.0; }
        if (this.st === 'idle') {
          // IT WENT HOME BETWEEN PASSES. Returning to spawn is the one place in
          // the arena the player never has to be, so every beat between attacks
          // was the eagle drifting AWAY — the opposite of pressure. It holds a
          // station off her shoulder now, swapping sides, the way a bird that is
          // hunting you actually behaves.
          if (this.perchT == null || (this.perchT -= dt) <= 0) {
            this.perchSide = (chance(0.5) ? -1 : 1);
            this.perchT = rnd(1.4, 2.4);
          }
          {
            const bW = G.roomDef.w * TILE;
            const tgt = clamp(px + this.perchSide * rnd(120, 150), 80, bW - 80) - this.w / 2;
            this.x = lerp(this.x, tgt, Math.min(1, dt * 1.6));
          }
          this.y = this.homeY + Math.sin(this.anim * 1.6) * 8;
          this.t -= dt;
          // (a cat that stops to mend itself is prey that has stopped: she does not wait out her circle)
          if (player && (player.healT || 0) > 0) this.t = Math.min(this.t, 0);
          if (!this.frozeUsed && this.hp <= this.hpMax * 0.4) {
            // COOLANT FREEZE: once per fight the ruptured coolant system
            // drops it out of the sky — an uncontrolled fall, not a swoop
            this.frozeUsed = true;
            this.st = 'cfcrash'; this.vy = 60; sfx('hurt');
            this.cabV = (this.cabV || 0) + 2.0;   // torn free — the cable whips
          } else if (this.t <= 0 && this.bcCD <= 0) {
            // BROOD CALL: the territorial screech that summons its brood
            this.st = 'broodcall'; this.t = 1.6;
            this.bcCD = rnd(12, 16); this.bcN = this.phase === 2 ? 4 : 3;
            this.bcT = 0.5; this.bcCried = false;
          } else if (this.t <= 0) {
            // THE DECK, by where she stands — the fixed `cycle++ % 4` (volley,
            // swoop, volley, rest) threw the same four beats at a player in the
            // middle of the arena and one pressed into a corner. The fan rains
            // from centre-top, so it is the answer to a player near the middle;
            // the swoop is the answer to one at the walls or up on a ledge.
            // REST KEEPS ITS PROMISE: it comes on the fourth beat at the
            // latest (the cold-dice floor, boss-openings §4), and may come on
            // the third — "the fourth beat is yours" became "the fourth beat
            // is yours, if not sooner".
            const midDx = Math.abs(px - G.roomDef.w * TILE / 2);
            const ledge = (player.y + player.h) < (G.roomDef.h - 2) * TILE - 40;
            const middle = midDx < 220 && !ledge;
            const since = this.sinceRest || 0;
            const p2s = this.phase === 2;
            // (prey that stops to mend itself is prey that has stopped: she stoops on a cat that is healing)
            const mending = player && (player.healT || 0) > 0;
            const which = mending ? 'stoop' : since >= 5 ? 'rest'
              : bossDraw(this, [['volley', middle ? 1.8 : 0.2], ['swoop', middle ? 0.2 : 2.6], ['stoop', (middle ? 5.2 : 3.0) * (p2s ? 1.3 : 1)], ['rest', since >= 4 ? 0.5 : 0]]);
            this.sinceRest = which === 'rest' ? 0 : since + 1;
            if (which === 'rest') { this.st = 'rest'; this.t = bossRest(this, 0.9); }
            else if (which === 'stoop') { this.st = 'stoopclimb'; this.t = TALON_STOOP.climb[p2s ? 1 : 0]; this.stoopN = p2s ? 2 : 1; this.stoopX = px; sfx('roar_eagle'); }
            else if (which === 'swoop') { this.st = 'swoopwarn'; this.t = 0.55; this.tx = px; this.ty = py; }
            else {
              this.st = 'volley'; this.t = this.phase === 2 ? 1.6 : 1.9; this.fired = 0;
              if (G.enemies.filter(e => !e.dead && e.kind === 'flier').length < (this.phase === 2 ? 2 : 1)) {
                const f = new Enemy('flier', this.cx() - 13, this.y + this.h);
                G.enemies.push(f); sfx('summon');
                burst(this.cx(), this.y + this.h, 10, PAL.B.glow, 180, 0.4, 300, 3, true);
              }
            }
          }
        } else if (this.st === 'volley') {
          // centre-top, then the authored charge -> fire -> recover, raining
          // a fan of metallic feathers you must take cover from
          this.x = lerp(this.x, G.roomDef.w * TILE / 2 - this.w / 2, dt * 3);
          this.y = lerp(this.y, this.homeY, dt * 3);
          this.t -= dt; this.windT = 0.3;
          const volleys = this.phase === 2 ? 2 : 1;
          if (this.fired < volleys && this.t <= (this.fired ? 0.45 : (this.phase === 2 ? 1.05 : 0.9))) {
            this.fired++;
            const n = this.phase === 2 ? 7 : 5;
            // the fan leaves the wings centre-out in a two-frame ripple, and
            // the recoil kicks her back up the cable
            this.feaQ = this.feaQ || [];
            for (let i = 0; i < n; i++)
              this.feaQ.push({ d: Math.abs(i - (n - 1) / 2) * 0.033, i, n });
            this.cabV = (this.cabV || 0) + (this.fired === 1 ? 1.3 : -1.3);
            this.fireKick = 1;
            sfx('quill'); cam.shake = 4;
          }
          if (this.feaQ && this.feaQ.length) {
            for (const q of this.feaQ) {
              q.d -= dt;
              if (q.d > 0) continue;
              const a = Math.PI / 2 + (q.i - (q.n - 1) / 2) * 0.28 + rnd(-0.04, 0.04);
              const f = new Proj(this.cx() + (q.i - (q.n - 1) / 2) * 16, this.y + this.h - 6,
                Math.cos(a) * 330, Math.sin(a) * 330, false, 1, 7, '#ff4c5c', 180, 4);
              f.feather = true; G.projs.push(f);
            }
            this.feaQ = this.feaQ.filter(q => q.d > 0);
          }
          if (this.t <= 0) {
            // SPENT: the recoil of the fan drops her down the cable into claw
            // range for a beat — the volley used to go straight back to a
            // station 350 px over the floor, which is no window at all
            broodRecover(this, BROOD_HOLD.volley[this.phase === 2 ? 1 : 0]);
          }
        } else if (this.st === 'stoopclimb') {
          // THE CLIMB: up out of her reach, over her — the shadow on the floor follows the cat until it locks
          const S2 = TALON_STOOP, p2s = this.phase === 2 ? 1 : 0;
          this.t -= dt; this.windT = 0.3;
          if (this.t > S2.lock[p2s]) this.stoopX = lerp(this.stoopX, px, Math.min(1, dt * 5));
          this.x = lerp(this.x, clamp(this.stoopX, 60, G.roomDef.w * TILE - 60) - this.w / 2, Math.min(1, dt * 6));
          this.y = lerp(this.y, S2.top, Math.min(1, dt * 4));
          if (this.t <= 0) { this.st = 'stoop'; this.vx = 0; this.vy = S2.v; sfx('dash'); }
        } else if (this.st === 'stoop') {
          // THE DROP: straight down the locked line, faster than she can be reached; talons first
          const S2 = TALON_STOOP, p2s = this.phase === 2 ? 1 : 0;
          this.vy = S2.v; this.y += this.vy * dt;
          if (chance(0.8)) addPart(this.cx() + rnd(-18, 18), this.y, rnd(-20, 20), -260, 0.25, '#d6f2fb', 2.6, 0, true);
          const talons = { x: this.x + this.w * 0.2, y: this.y + this.h * 0.5, w: this.w * 0.6, h: this.h * 0.55 };
          if (player && !player.dead && (player.iT || 0) <= 0 && !(player.dashT > 0) && aabb(talons, player)) {
            // BOUND: her talons close on the cat
            this.st = 'bind'; this.t = S2.lift; this.vy = 0;
            G.bound = this; player.vx = 0; player.vy = 0;
            player.iT = Math.max(player.iT || 0, S2.lift + 0.05);   // (her body does not wound her as well: the drop does)
            sfx('bosshit'); cam.shake = Math.max(cam.shake, 9); G.hitStop = Math.max(G.hitStop, 0.08);
            if (typeof padRumble === 'function') padRumble(0.9, 0.7, 260);
          } else {
            const floor = (G.roomDef.h - 2) * TILE - this.h;
            if (this.y >= floor) {
              // MISSED: the talons drive into the floor and hold her there — the window
              this.y = floor; this.vy = 0; this.st = 'stoopland'; this.t = S2.stuck[p2s];
              cam.shake = Math.max(cam.shake, 10); sfx('slam');
              if (typeof juicePic === 'function') juicePic('metal_impact', this.cx(), this.y + this.h, { h: 90 });
              burst(this.cx(), this.y + this.h, 16, '#9aa6b2', 260, 0.5, 400, 3, false);
            }
          }
        } else if (this.st === 'stoopland') {
          // talons buried, wings mantled over them, wrenching free
          this.t -= dt;
          if (this.t <= 0) {
            if ((this.stoopN || 1) > 1) { this.stoopN--; this.st = 'stoopclimb'; this.t = TALON_STOOP.climb[1] * 0.8; this.stoopX = px; }
            else { this.st = 'rise'; this.t = 1.0; }
          }
        } else if (this.st === 'bind') {
          // CARRIED: up with her in the talons, then let go from high
          this.t -= dt;
          this.y = lerp(this.y, 70, Math.min(1, dt * 3));
          this.x += Math.sin(this.anim * 3) * 40 * dt;
          if (player && G.bound === this) {
            player.x = this.cx() - player.w / 2; player.y = this.y + this.h * 0.82; player.vx = 0; player.vy = 0;
          }
          if (this.t <= 0) {
            G.bound = null;
            if (player && !player.dead) {
              player.vy = 120; player.vx = (chance(0.5) ? -1 : 1) * 120;
              player.iT = 0;
              // (no attacker named: the drop from her talons is a fall, not a blow — it cannot be parried)
              player.hurt(TALON_STOOP.dmg, this.cx(), 'brood.bind', null);
            }
            broodRecover(this, BROOD_HOLD.swoop[this.phase === 2 ? 1 : 0]);
          }
        } else if (this.st === 'swoopwarn') {
          // locks on, talons splayed — then the dive
          this.t -= dt; this.windT = 0.3;
          if (this.t <= 0) {
            this.st = 'swoop'; this.t = 0;
            this.sx = this.x; this.sy = this.y;
            const W = G.roomDef.w * TILE;
            this.mx = clamp(this.tx, 70, W - 70);
            this.my = clamp(this.ty + 4, 60, 14.4 * TILE);
            this.ex = clamp(this.mx + (this.cx() < this.mx ? 300 : -300), 90, W - 90) - this.w / 2;
            // the pull-up ends LOW, not back on the cable: 80 px over the
            // height she will labour at, which keeps the whole committed arc
            // over a grounded player's head (the swoop's answer is unchanged —
            // move, or do not be in the air) and puts the recovery where she
            // can reach it
            this.sEndY = Math.max(this.homeY, bossRecSpot(this).y - 80);
            sfx('dash');
            // her departure leaves the empty cable swinging over the perch
            this.cabV = (this.cabV || 0) + (this.cx() < this.mx ? -2.2 : 2.2);
          }
        } else if (this.st === 'swoop') {
          // one diagonal dive straight through where you stood, wind trailing
          this.t += dt / (this.phase === 2 ? 0.8 : 0.9);
          const u = Math.min(1, this.t), iu = 1 - u;
          const nx = iu * iu * this.sx + 2 * iu * u * (this.mx - this.w / 2) + u * u * this.ex;
          const ny = iu * iu * this.sy + 2 * iu * u * (this.my - this.h / 2) + u * u * (this.sEndY == null ? this.homeY : this.sEndY);
          this.vx = (nx - this.x) / Math.max(dt, 0.001);
          this.vy = (ny - this.y) / Math.max(dt, 0.001);
          this.x = nx; this.y = ny;
          // the wake: twin ribbons of wind peeling off the wingtips, each
          // curling outward so the trail arcs instead of scattering
          const wsp = Math.hypot(this.vx, this.vy) || 1;
          const wnx = -this.vy / wsp, wny = this.vx / wsp;
          for (const sgn of [-1, 1]) {
            if (!chance(0.9)) continue;
            const off = sgn * (15 + Math.sin(this.anim * 12 + sgn) * 5);
            addPart(this.cx() + wnx * off - this.vx * 0.03, this.cy() + wny * off - this.vy * 0.03,
              -this.vx * 0.16 + wnx * sgn * 55, -this.vy * 0.16 + wny * sgn * 55,
              0.55, '#d6f2fb', 3.4, 0, true);
          }
          if (chance(0.3)) addPart(this.cx(), this.cy(), rnd(-40, 40), rnd(-40, 40), 0.22, '#ff4c5c', 2, 0, true);
          if (u >= 1) {
            // the catch: she snaps back onto station and the cable takes the
            // leftover momentum as a settling swing
            this.cabV = (this.cabV || 0) + clamp(this.vx * 0.0035, -2.4, 2.4);
            this.vx = 0; this.vy = 0;
            broodRecover(this, BROOD_HOLD.swoop[this.phase === 2 ? 1 : 0]);
          }
        } else if (this.st === 'recover') {
          // labouring low after a move: sink into claw range (fast, eased),
          // HOLD there with the wings beating heavy, then climb. The hold
          // only counts once she is down.
          bossRecTrack(this);
          const k = 1 - Math.exp(-8 * dt);
          this.x += (this.recX - this.w / 2 - this.x) * (1 - Math.exp(-5 * dt));
          this.y += (this.recY - this.y) * k;
          this.recSink -= dt;
          if (Math.abs(this.y - this.recY) < 8 || this.recSink <= 0) {
            this.t -= dt;
            if (this.t <= 0) { this.st = 'rise'; this.t = 1.2; }
          }
        } else if (this.st === 'rest') {
          // wings burn out: it descends into claw range
          this.y = lerp(this.y, 12.4 * TILE, dt * 2.8);
          this.x += Math.sin(this.anim * 2.2) * 22 * dt;
          this.t -= dt;
          if (this.t <= 0 && this.y > 11.6 * TILE) { this.st = 'restlow'; this.t = bossRest(this, 1.0); }
        } else if (this.st === 'restlow') {
          this.y += Math.sin(this.anim * 3) * 8 * dt;
          this.t -= dt;
          if (this.t <= 0) { this.st = 'rise'; this.t = 1.2; }
        } else if (this.st === 'rise') {
          // was lerp(.., 0.06) PER FRAME — a climb twice as fast at 120 Hz as
          // at 60; the same curve, scaled by dt
          this.t -= dt; this.y = lerp(this.y, this.homeY, 1 - Math.pow(0.94, dt * 60));
          if (this.t <= 0) {
            this.st = 'idle'; this.t = bossRest(this, 1.1);
            this.cabV = (this.cabV || 0) + 0.9;   // catching the cable rocks it
          }
        } else if (this.st === 'broodcall') {
          // head thrown back, core strobing — then the brood answers from
          // the arena's edges, one staggered swoop at a time
          this.x = lerp(this.x, G.roomDef.w * TILE / 2 - this.w / 2, dt * 2);
          this.y = lerp(this.y, this.homeY, dt * 2);
          this.t -= dt; this.windT = 0.3;
          if (!this.bcCried && this.t <= 1.1) {
            this.bcCried = true; sfx('roar'); cam.shake = 7;
            this.cabV = (this.cabV || 0) - 1.1;   // the screech throws her back
          }
          if (chance(0.4)) addPart(this.cx() + rnd(-20, 20), this.y + this.h - 8,
            rnd(-40, 40), rnd(-30, 60), 0.3, '#ff4c5c', 2.5, 0, true);
          if (this.bcCried && this.bcN > 0) {
            this.bcT -= dt;
            if (this.bcT <= 0) {
              this.bcT = 0.5; this.bcN--;
              const left = this.bcN % 2 === 0;
              const f = new Enemy('flier', left ? 16 : G.roomDef.w * TILE - 42, rnd(70, 150));
              f.hp = 1; f.expireT = 10; f.dir = left ? 1 : -1;
              G.enemies.push(f); sfx('summon');
              burst(f.x + f.w / 2, f.y + f.h / 2, 8, '#ff4c5c', 160, 0.35, 0, 2.5, true);
            }
          }
          if (this.t <= 0 && this.bcN <= 0) {
            // wings drooped — the window. It was `stagT 0.9`, which froze her
            // at centre-top where the screech left her: a window 350 px over
            // the floor. She comes DOWN for it now, like every other move.
            broodRecover(this, BROOD_HOLD.call[this.phase === 2 ? 1 : 0]);
          }
        } else if (this.st === 'cfcrash') {
          // falling with no lift at all; sparks and coolant trailing
          this.vy += 2600 * dt; this.y += this.vy * dt;
          this.x += Math.sin(this.anim * 9) * 30 * dt;
          if (chance(0.7)) addPart(this.cx() + rnd(-16, 16), this.y + rnd(0, this.h),
            rnd(-60, 60), rnd(-80, 20), 0.4, chance(0.5) ? '#8fd8ff' : '#ffb060', 2.5, 200, true);
          if (this.y >= 12.9 * TILE) {
            this.y = 12.9 * TILE; this.vy = 0;
            this.st = 'cffloor'; this.t = 1.7; this.coreCracked = true;
            G.iceT = 7.5; cam.shake = 10; sfx('crack');
            for (let i = 0; i < 22; i++)
              addPart(this.cx() + rnd(-24, 24), this.cy() + rnd(-10, 10),
                rnd(-280, 280), rnd(-320, -40), 0.7, i % 3 ? '#8fd8ff' : '#e8fbff', 3, 500, true);
            G.toast(t('cf_warn'));
          }
        } else if (this.st === 'cffloor') {
          // grounded with the chest cracked open — hit it while it repairs
          this.t -= dt;
          this.stagT = Math.max(this.stagT, 0.4);
          if (chance(0.5)) addPart(this.cx() + rnd(-14, 14), this.cy(),
            rnd(-60, 60), rnd(-130, -30), 0.5, '#8fd8ff', 2.5, 200, true);
          if (this.t <= 0) { this.st = 'rise'; this.t = 1.4; this.coreCracked = false; }
        }
        break;
      }
      // ---- ATLAS-7: slow walker, slams and lobs ----
      case 'atlas': {
        // FURNACE CHOIR's machine lives in js/furnace-fight.js (fcStep): the
        // bellows that answers the third hit, the drop that takes distance
        // away in phase two, every move told and opened. Its own physics
        // (moveEnt) runs there, because the drop flies by hand.
        fcStep(this, dt, px, py, spd);
        break;
      }
      // ---- Archivist Zero: teleporting caster ----
      case 'zero': {
        // ---- GLACIERE, THE FROZEN PURIFIER, ON THE ICE (owner, 2026-12-03: "flying like a floating
        // leaflet instead of actually unicorn flying ... a unicorn that jumps between ice platforms").
        // Her whole machine is js/glaciere-perch.js glcFight: she stands, walks, runs and JUMPS between
        // D3's perches — never hovers — tells every power from planted hooves (lance, shard fan, frost
        // dash, nova, orbs, the cage, absolute zero, data corruption, phase two's thunderbolt and the
        // snowstorm that slows her), and after each one comes down to the player's ice and holds there,
        // spent: the opening. docs/combat/BOSS_GLACIERE.md, tests/glaciere-perch.cjs ----
        glcFight(this, dt, px, py, spd);
        break;
      }
      // ---- Prism Prowler: rival robo-cat ----
      case 'prism': {
        this.vy += 2100 * dt;
        this.lsCD = this.lsCD == null ? 8 : this.lsCD - dt;
        if (this.st === 'idle') {
          // it PROWLS. Standing dead still between pounces made the rival read
          // as a statue that occasionally teleports; a cat closes the gap.
          this.face = Math.sign(px - this.cx()) || 1;
          const gap = px - this.cx();
          this.vx = Math.abs(gap) > 96 ? Math.sign(gap) * 190 * spd : Math.sign(gap) * 70 * spd;
          this.t -= dt;
          if (!this.arcUsed && this.hp <= this.hpMax * 0.35) {
            // ARC OVERLOAD: once, low health — the turntable overcharges and
            // it vanishes into its own lightning storm
            this.arcUsed = true;
            this.st = 'arcspin'; this.t = 1.2; this.vx = 0; sfx('castarc');
          } else if (this.lsCD <= 0 && this.t <= 0) {
            // LIGHT SPLIT: a cat's pounce, taken through light — three spots
            // glow; only one holds the real body
            this.st = 'lsvanish'; this.t = 0.95; this.lsCD = rnd(10, 14);
            const W2 = G.roomDef.w * TILE;
            this.lsSpots = [0, 1, 2].map(i => ({
              x: clamp(W2 * (0.2 + i * 0.3) + rnd(-60, 60), 70, W2 - 70),
              y: 13.4 * TILE,
            }));
            this.lsReal = Math.floor(rnd(0, 3)) % 3;
            burst(this.cx(), this.cy(), 20, PAL.X.glow, 260, 0.5, 0, 3, true);
            sfx('wave');
          } else if (this.t <= 0) {
            // THE FASTEST BOSS IN THE GAME HAD NO TELLS. Its dash covers 1022
            // px/s against her 340 and fired straight out of idle — nothing to
            // read, nothing to beat, and the same for the pounce. Both now
            // gather first, on the shared budget, with the sound the tell
            // system fires automatically on entering a *warn state. The fight
            // is still the tightest cycle in the game; it is now a fair one.
            // ...AND IT READS THE GAP (2026-10-08). `cycle++ % 3` fired dash,
            // pounce, spread whatever the distance — a spread at point blank
            // and a pounce from across the room. A cat pounces on what is
            // close, slashes across the middle distance, and spits light at
            // what it cannot reach yet.
            const gdx = Math.abs(px - this.cx());
            const gb = gdx < 160 ? 0 : gdx < 380 ? 1 : 2;
            const pick = bossDraw(this, [['pounce', [3, 1, 0.5][gb]], ['dash', [1, 3, 2][gb]], ['spread', [0.5, 1, 3][gb]]]);
            // ...AND THE WARNING SAYS WHICH ONE IT IS (2026-11-12).
            //
            // All three used TELL_FAST, the pounce at 0.86 of it, and
            // tests/bosswindow.cjs measured them at 333 / 367 / 367 ms: three
            // different attacks announcing themselves for the same third of a
            // second, inside the one fight where the doctrine says no two
            // telegraphs may read alike. The deck already separates them by
            // DISTANCE — pounce close, dash mid, spread far — so the player
            // could infer the move from the gap, and then the gap is doing the
            // whole job and the tell is carrying nothing.
            //
            // Now the length is information. The three sizes already exist and
            // already mean something, so they are used as meant: a line you
            // step out of is quick, a leap that commits is the middle, and the
            // arena-changing one gets the heavy tell it was always owed.
            //
            //   dash    TELL_FAST   350 ms  unchanged — a line, answered by a step
            //   pounce  301 -> 500 ms       it was the SHORTEST warning in the
            //                               fight attached to the closest and
            //                               most committed move, which is
            //                               backwards; TELL_SWIPE
            //   spread  350 -> 700 ms       TELL_HEAVY, whose documented job is
            //                               the arena-changing move, which is
            //                               exactly what a spread of light is
            if (pick === 'dash') { this.st = 'dashwarn'; this.t = TELL_FAST; this.vx = 0; }
            else if (pick === 'pounce') { this.st = 'pouncewarn'; this.t = TELL_SWIPE; this.vx = 0; }
            // THE SPREAD HAD NO WIND-UP (docs/combat/AAA_BOSS_AUDIT: "fires
            // from idle with no dedicated tell"). It gathers like the others.
            else { this.st = 'spreadwarn'; this.t = TELL_HEAVY; this.vx = 0; }
          }
        } else if (this.st === 'spreadwarn') {
          this.vx = 0; this.t -= dt;
          this.face = Math.sign(px - this.cx()) || this.face;
          if (chance(0.7)) addPart(this.cx() + this.face * rnd(8, 26), this.cy() - rnd(4, 16),
            this.face * rnd(20, 70), -rnd(20, 80), 0.22, TELL_COL, 2.4, 0, true);
          if (this.t <= 0) {
            this.vy = -480;
            for (let k = -1; k <= 1; k++) {
              const a = Math.atan2(py - this.cy(), px - this.cx()) + k * 0.3;
              this.shoot(Math.cos(a) * 300, Math.sin(a) * 300, 6);
            }
            this.st = 'rest'; this.t = bossRest(this, 0.8);
          }
        } else if (this.st === 'dashslash') {
          this.t -= dt;
          this.trailT = (this.trailT || 0) - dt;
          if (this.trailT <= 0) { this.trailT = 0.03; addPart(this.cx(), this.cy(), 0, 0, 0.3, PAL.X.glow, 5, 0, true); }
          if (this.t <= 0) { this.st = 'rest'; this.t = bossRest(this, 0.75); this.vx = 0; }
        } else if (this.st === 'pounce') {
          // Landing is decided by the actual collision below, not row 14.
          // The old threshold could rest in mid-air or never recover on a ledge.
        } else if (this.st === 'rest') {
          this.vx = 0; this.t -= dt;
          if (this.t <= 0) { this.st = 'idle'; this.t = rnd(0.3, 0.7); }
        } else if (this.st === 'lsvanish') {
          // gone — only the three glowing afterimages remain (the tell)
          this.vx = 0; this.vy = 0; this.t -= dt;
          if (this.t <= 0) {
            const spot = this.lsSpots[this.lsReal];
            this.x = spot.x - this.w / 2; this.y = spot.y - this.h;
            burst(spot.x, spot.y - this.h / 2, 18, PAL.X.glow, 300, 0.5, 60, 3, true);
            sfx('dash');
            // the fakes fire; the real one pounces
            this.lsSpots.forEach((s2, i) => {
              if (i === this.lsReal) return;
              const a = Math.atan2(py - (s2.y - 20), px - s2.x);
              this.shoot(Math.cos(a) * 340, Math.sin(a) * 340, 5, 0, 4, { x: s2.x, y: s2.y - 20 });
              burst(s2.x, s2.y - 20, 10, '#e0e0ff', 200, 0.4, 0, 2.5, true);
            });
            this.lsSpots = null;
            this.face = Math.sign(px - this.cx()) || 1;
            this.st = 'pounce'; this.vy = -420; this.vx = this.face * 460 * spd;
          }
        } else if (this.st === 'arcspin') {
          // the turntable screams up to full speed — sparks climbing the coils
          this.vx = 0; this.t -= dt; this.windT = 0.3;
          if (chance(0.9)) addPart(this.cx() + rnd(-30, 30), this.y + this.h - 6,
            rnd(-40, 40), rnd(-160, -60), 0.4, '#8ff6ff', 2.5, 0, true);
          if (this.t <= 0) {
            this.st = 'arcstorm'; this.t = 5.2; this.stormT = 5.2;
            this.strikes = []; this.strikeT = 0.2;
            G.flash = Math.max(G.flash, 0.3); cam.shake = 8; sfx('roar');
          }
        } else if (this.st === 'dashwarn') {
          this.vx = 0; this.t -= dt;
          this.face = Math.sign(px - this.cx()) || this.face;
          if (chance(0.7)) addPart(this.cx() + this.face * rnd(10, 34), this.cy() + rnd(-14, 14),
            -this.face * rnd(60, 190), rnd(-30, 30), 0.22, TELL_COL, 2.4, 0, true);
          if (this.t <= 0) { this.st = 'dashslash'; this.t = 0.42; this.vx = this.face * 720 * spd; }
        } else if (this.st === 'pouncewarn') {
          this.vx = 0; this.t -= dt;
          this.face = Math.sign(px - this.cx()) || this.face;
          if (chance(0.7)) addPart(this.cx() + rnd(-16, 16), this.y + this.h - rnd(0, 10),
            rnd(-40, 40), -rnd(40, 150), 0.24, TELL_COL, 2.4, 0, true);
          if (this.t <= 0) { this.st = 'pounce'; this.vy = -600; this.vx = this.face * 380 * spd; }
        } else if (this.st === 'arcstorm') {
          // hiding inside the storm: untouchable, but every strike is told
          // by its floor-glow a full second early
          this.vx = 0; this.t -= dt; this.stormT = this.t;
          this.strikeT -= dt;
          if (this.strikeT <= 0 && this.t > 1.0) {
            this.strikeT = 0.6;
            this.strikes.push({ x: clamp(px + rnd(-40, 40), 40, G.roomDef.w * TILE - 40), t: 1.0 });
          }
          if (chance(0.8)) addPart(this.cx() + rnd(-36, 36), this.y + rnd(-10, this.h),
            rnd(-60, 60), rnd(-40, 40), 0.2, '#8ff6ff', 2, 0, true);
          if (this.t <= 0) {
            this.stormT = 0;
            this.st = 'rest'; this.t = bossRest(this, 1.4);
            this.stagT = Math.max(this.stagT, 1.5);   // fell off the disc
            cam.shake = 7; sfx('slam');
          }
        }
        // the storm's lightning: warn on the floor, then the bolt
        if (this.strikes && this.strikes.length) {
          for (let i = this.strikes.length - 1; i >= 0; i--) {
            const s2 = this.strikes[i]; s2.t -= dt;
            if (s2.t <= 0) {
              const gy = 15 * TILE;
              for (let k = 0; k < 8; k++)
                addPart(s2.x + rnd(-10, 10), gy - k * 55 - rnd(0, 40), rnd(-40, 40), rnd(-20, 20), 0.16, '#dffcff', 3, 0, true);
              burst(s2.x, gy - 8, 14, '#8ff6ff', 260, 0.4, 200, 3, true);
              cam.shake = Math.max(cam.shake, 6); sfx('icecolumn');
              if (!player.dead && Math.abs(px - s2.x) < 42 && py > gy - 90) player.hurt(DF().edmg, s2.x);
              this.strikes.splice(i, 1);
            }
          }
        }
        const col = (this.st === 'lsvanish' || this.st === 'arcstorm') ? {} : moveEnt(this, dt);
        if (this.st === 'pounce' && col.d) {
          this.st = 'rest'; this.t = bossRest(this, 0.75); this.vx = 0;
          this.przLandT = .16; cam.shake = Math.max(cam.shake, 6); sfx('land');
        }
        if (this.st === 'dashslash' && (col.l || col.r)) { this.st = 'rest'; this.t = bossRest(this, 0.8); this.vx = 0; }
        break;
      }
      // ---- MOTHER-V: the Null Core ----
      case 'mother': {
        // SHE NEVER MOVED. Her y was a sine and her x was wherever she
        // spawned, so half the last fight in the game measured as a floating
        // shell waiting for a timer — which is the same complaint GLACIERE
        // had, and the same answer: hold a STATION relative to the player,
        // reclaimed after every action, so the beat between attacks is an
        // approach rather than a pause.
        // ...except while she is SPENT: the recovery owns her position then
        // (it sinks her to the player's level — see the 'recover' branch)
        if (this.st !== 'recover') {
          this.y = lerp(this.y, 110 + Math.sin(this.anim * 1.1) * 16
            + clamp(py - 300, -70, 70) * 0.35, Math.min(1, dt * 2.2));
          const mW = G.roomDef.w * TILE;
          if (this.mStat == null || (this.mStatT = (this.mStatT || 0) - dt) <= 0) {
            this.mStat = (chance(0.5) ? -1 : 1) * rnd(90, 210);
            this.mStatT = rnd(1.6, 2.8);
          }
          const tgt = clamp(px + this.mStat, 90, mW - 90) - this.w / 2;
          this.x = lerp(this.x, tgt, Math.min(1, dt * 1.5));
        }
        // PHASE SHIFT: crossing 75/50/25% shatters two more shell plates.
        // The core burns brighter to compensate and each break unlocks a
        // crueller trick: double Null Wave, then the tendril grab, then
        // the exposed core spitting wider rings.
        const phFrac = this.hp / this.hpMax;
        const wantPh = phFrac <= 0.25 ? 3 : phFrac <= 0.5 ? 2 : phFrac <= 0.75 ? 1 : 0;
        if ((this.mPhase || 0) < wantPh) {
          this.mPhase = wantPh;
          burst(this.cx(), this.cy(), 30, '#b48cff', 420, 0.8, 100, 4, true);
          burst(this.cx(), this.cy(), 14, '#ffd76a', 300, 0.6, 0, 3, true);
          cam.shake = 10; sfx('phase'); G.flash = Math.max(G.flash, 0.25);
          this.stagT = Math.max(this.stagT, 0.5);   // reforming — brief window
        }
        this.msCD = this.msCD == null ? 12 : this.msCD - dt;
        // TOTAL NULL: once, below 20% — every light in the arena dies
        if (!this.tnUsed && phFrac <= 0.2 && this.st !== 'msong' && this.st !== 'nwcharge') {
          this.tnUsed = true;
          this.st = 'tnull'; this.nwT = 1.4; this.beam = null;
          G.darkT = 8.4; G.toast(t('tn_warn'));
          sfx('roar'); G.flash = Math.max(G.flash, 0.4); cam.shake = 9;
        }
        this.t -= dt;
        if (this.beam) {
          this.beam.t -= dt;
          if (this.beam.warn && this.beam.t <= 0) { this.beam.warn = false; this.beam.t = 0.5; sfx('beamfire'); cam.shake = 8; }
          else if (!this.beam.warn) {
            if (!player.dead && aabb(this.beam, player)) player.hurt(DF().edmg, this.beam.x + this.beam.w / 2);
            if (this.beam.t <= 0) this.beam = null;
          }
        }
        // NULL WAVE in flight: black ring, red edge — jump it or eat the shove
        if (this.nwave) {
          const nw = this.nwave;
          nw.r += 240 * dt;
          const d2 = Math.hypot(px - this.cx(), py - this.cy());
          if (Math.abs(d2 - nw.r) < 18 && !player.dead && player.iT <= 0) {
            player.hurt(DF().edmg, this.cx());
            player.vx = (Math.sign(px - this.cx()) || 1) * 640;
            player.slowT = Math.max(player.slowT, 1.2);
          }
          if (nw.r > 620) {
            nw.n--;
            if (nw.n > 0) nw.r = 10;
            // the wave's own window was `stagT 1.0` here, which froze her
            // wherever she hung — 250 px over the floor. The sink after the
            // charge (below) is that window now, and it is in reach.
            else this.nwave = null;
          }
        }
        if (this.st === 'nwcharge') {
          // the tell is SILENCE: the halo freezes and the core runs black
          this.nwT -= dt;
          if (this.nwT <= 0) {
            this.nwave = { r: 10, n: (this.mPhase || 0) >= 1 ? 2 : 1 };
            cam.shake = 9; sfx('shockring'); G.flash = Math.max(G.flash, 0.3);
            motherRecover(this, 'wave');
          }
        } else if (this.st === 'msong') {
          // MOTHER'S SONG: the original broadcast — red where hers is cyan
          this.nwT -= dt;
          if (chance(0.8)) {
            const oa = rnd(0, 6.28);
            addPart(this.cx() + Math.cos(oa) * 40, this.cy() + Math.sin(oa) * 40,
              Math.cos(oa) * 160, Math.sin(oa) * 160, 0.4, chance(0.5) ? '#e63946' : '#b48cff', 2.5, 0, true);
          }
          if (this.nwT <= 0) {
            this.st = 'idle';
            G.songLockT = 10; G.revT = 5; G.toast(t('ms_warn'));
            sfx('phase'); cam.shake = 7;
            this.stagT = Math.max(this.stagT, 0.8);
          }
        } else if (this.st === 'tnull') {
          // attacks come out of the dark with sound for a tell; the Song
          // buys three seconds of sight
          this.nwT -= dt;
          if (this.nwT <= 0) { this.nwT = 1.4; sfx('lash'); this.lash = { x: px, y: py, t: 0.5 }; }
          if (this.lash) {
            this.lash.t -= dt;
            if (this.lash.t <= 0) {
              burst(this.lash.x, this.lash.y, 12, '#b48cff', 240, 0.4, 100, 3, true);
              if (!player.dead && Math.hypot(px - this.lash.x, py - this.lash.y) < 46)
                player.hurt(DF().edmg, this.lash.x);
              this.lash = null;
            }
          }
          if ((G.darkT || 0) <= 0) {
            // lights return: she hangs exposed, every plate open — FINISH IT
            this.st = 'idle'; this.t = bossRest(this, 2.0); this.lash = null;
            this.stagT = Math.max(this.stagT, 2.0);
            G.flash = Math.max(G.flash, 0.3); sfx('phase');
          }
        } else if (this.st === 'grabwarn') {
          // a tendril arcs out and hovers on you — break line-of-pull by moving
          this.nwT -= dt;
          if (this.nwT <= 0) { this.st = 'grab'; this.nwT = 0.9; sfx('dash'); }
        } else if (this.st === 'grab') {
          this.nwT -= dt;
          if (!player.dead) {
            player.vx += (Math.sign(this.cx() - px) || 1) * 1150 * dt;
            if (chance(0.6)) addPart(lerp(this.cx(), px, rnd(0.2, 0.9)), lerp(this.cy(), py, rnd(0.2, 0.9)),
              rnd(-30, 30), rnd(-30, 30), 0.2, '#b48cff', 2, 0, true);
          }
          if (this.nwT <= 0) motherRecover(this, 'grab');
        } else if (this.st === 'beamwarn') {
          this.nwT -= dt; this.windT = 0.3;
          if (this.nwT <= 0) motherRecover(this, 'beam');
        } else if (this.st === 'recover') {
          // SPENT: the core sags out of the air to the player's level —
          // underside a body-height over her head, beside her, never on her —
          // and hangs there venting. The hold waits for her own beam to burn
          // out: an opening inside a live beam is not one.
          bossRecTrack(this);
          const k = 1 - Math.exp(-7 * dt);
          this.x += (this.recX - this.w / 2 - this.x) * (1 - Math.exp(-4 * dt));
          this.y += (this.recY - this.y) * k;
          this.recSink -= dt;
          if (!this.beam && (Math.abs(this.y - this.recY) < 8 || this.recSink <= 0)) {
            this.recT -= dt;
            if (this.recT <= 0) { this.st = 'idle'; this.t = (this.phase === 2 ? 0.45 : 0.6) * (1 - (this.mPhase || 0) * 0.08); }
          }
        } else if (this.st === 'ringcharge') {
          // HER RING HAS NEVER ONCE FIRED.
          //
          // `ringcharge` is handled in NULLFANG's state chain and nowhere else.
          // The last boss in the game sets the state, matches none of her own
          // branches, falls through to "pick something", and stands still for
          // the whole beat before choosing again. One action in four was a
          // no-op — which is exactly the 74% of the fight the measurement found
          // her spending in a single state — and the ring itself, sixteen
          // projectiles thrown into a coverless arena, her signature move, has
          // never gone off in a shipped build.
          this.vx = 0; this.nwT -= dt; this.windT = 0.3;
          {
            const rk = 1 - clamp(this.nwT / 0.7, 0, 1);
            for (let i = 0; i < 2; i++) {
              const ra = rnd(0, 6.28), rr3 = 150 - rk * 104;
              addPart(this.cx() + Math.cos(ra) * rr3, this.cy() + Math.sin(ra) * rr3,
                -Math.cos(ra) * 230, -Math.sin(ra) * 230, 0.3, TELL_COL, 2.8, 0, true);
            }
          }
          if (this.nwT <= 0) {
            this.ring((this.phase === 2 ? 16 : 12) + (this.mPhase || 0) * 2,
                      250 * (DF().espd || 1), this.anim);
            sfx('orbshot'); cam.shake = 6;
            motherRecover(this, 'ring');
          }
        } else if (this.t <= 0) {
          const p2 = this.phase === 2;
          // her decision beat, which WAS the fight: 1.5 s of nothing between
          // every action, against actions that last well under a second
          this.t = (p2 ? 0.62 : 0.9) * (1 - (this.mPhase || 0) * 0.08);
          if (this.msCD <= 0 && (this.mPhase || 0) >= 1) {
            this.msCD = rnd(18, 24);
            this.st = 'msong'; this.nwT = 1.6; sfx('msong');
          } else {
            // THE DECK, by range (2026-10-08) — `cycle++ % 4` again, and the
            // same deafness: the wave that leaves her body was thrown at a
            // player across the arena, the beam that crosses the arena at a
            // player under her. Close, the Null Wave; far, the beam and (once
            // the shell is breaking) the tendril that drags you back in; the
            // ring everywhere. The blob is drawn only while the room has
            // space for it.
            const mdx = Math.abs(px - this.cx());
            const mb = mdx < 220 ? 0 : mdx < 420 ? 1 : 2;
            const g2 = (this.mPhase || 0) >= 2;
            const blobOk = G.enemies.filter(e => !e.dead).length < 2;
            const which = bossDraw(this, [
              ['wave', this.nwave ? 0 : [4, 1.5, 0.3][mb]],
              ['ring', [2.5, 2, 1][mb]],
              ['grab', g2 ? [0, 1, 3][mb] : 0],
              ['blob', blobOk ? 0.7 : 0],
              ['beam', [0.3, 2, 4][mb]],
            ]);
            if (which === 'wave') { this.st = 'nwcharge'; this.nwT = 1.1; sfx('no'); }
            // THE RING GATHERS FIRST. Sixteen projectiles used to appear in a
            // single frame, in a 34-tile arena with no cover, while she is
            // usually mid-air with her dash spent. The charge is short — this
            // is still the last boss — but it exists, and the tell system
            // sounds it automatically because the state name says 'charge'.
            else if (which === 'ring') { this.st = 'ringcharge'; this.nwT = 0.7; }
            else if (which === 'grab') { this.st = 'grabwarn'; this.nwT = 0.5; sfx('castnull'); }
            else if (which === 'blob') {
              const b = new Enemy('blob', this.cx() - 17, this.y + this.h);
              G.enemies.push(b);
              burst(this.cx(), this.y + this.h, 12, PAL.E.glow, 200, 0.5, 300, 3, true);
            } else {
              // ...and the same in her chain: the sweeping beam was laid down
              // from inside `idle`, so the automatic telegraph never fired for
              // it and two thirds of the last fight in the game measured as her
              // standing still. It is a named state now, like everything else.
              const horiz = p2 ? chance(0.5) : true;
              this.beam = horiz
                ? { x: 0, y: py - 34, w: G.roomDef.w * TILE, h: 68, t: 0.8, warn: true }
                : { x: px - 34, y: 0, w: 68, h: G.roomDef.h * TILE, t: 0.8, warn: true };
              sfx('beamwarn');
              this.st = 'beamwarn'; this.nwT = 0.8;
            }
          }
        }
        break;
      }
      // ---- THE EYE'S CONSTRUCTS ----------------------------------------
      // ONE state machine for all five, parameterised by MINI_KIT, because
      // five hand-written machines is five places for a telegraph to go
      // missing and the whole point of these is that they are LEGIBLE. What
      // differs between them is the shape of the attack and the shape of the
      // thing; the grammar — drift, wind up with your name on it, commit,
      // recover — is the same, and being the same is what makes them
      // learnable in a game that is about to have five more fights in it.
      // ---- THE ALPHA ---------------------------------------------------
      // Five skills and two recoveries, all of it in js/wolves.js so this
      // switch does not grow a sixth hand-written machine. It is not one of
      // the Eye's constructs and it is not a guardian: it is the pack.
      case 'alpha': alphaStep(this, dt, px, py); break;
      case 'chime': case 'carrier': case 'moth': case 'lattice': case 'lens': {
        const K = MINI_KIT[this.kind];
        const dist = px - this.cx(), adist = Math.abs(dist);
        this.face = Math.sign(dist) || 1;
        this.t -= dt;
        // ---- WHAT IT IS DOING ------------------------------------------
        // Written as one pass with NO early breaks. The first cut broke out of
        // the idle branch and out of the wind-up branch, and the integrate sat
        // at the bottom of the case — so the body only moved during the two
        // tenths of a second it was actually attacking, and every construct
        // measured 60-98% motionless. The state machine decides intent; the
        // block after it always runs.
        // THE TOLL (2026-11-27; ledger 13x, "no place to hide"): standing UNDER the bell and striking up
        // at it was the one place its notes and rings could not reach — a player who only mashed there
        // broke it. So the bell answers the spot under it: it shivers (the wind-up, CHIME_TOLL.tell), drops
        // to the floor onto whatever is beneath it, rings once where it lands, and sits there a breath
        // (an opening: soft to touch, open to blows) before it rises. A player who reads the shiver steps
        // out from under it; one who keeps mashing there takes the bell.
        const under = this.kind === 'chime' && adist < CHIME_TOLL.under && py > this.y + this.h - 6 && (this.st === 'idle' || this.st === 'rest');
        this.underT = under ? (this.underT || 0) + dt : 0;
        // ...and a player MENDING near it (holding heal) is answered as greed is: at once, with what reaches
        // her (ladder E: healing between trades must not carry a player through it)
        if (this.kind === 'chime' && (player.healT || 0) > 0 && adist < CHIME_TOLL.mend && (this.st === 'idle' || this.st === 'rest')) this.miniGreed = true;
        const greedNear = this.kind === 'chime' && this.miniGreed && adist < CHIME_TOLL.greed && (this.st === 'idle' || this.st === 'rest');
        if (greedNear || (under && (this.miniGreed || this.t <= 0 || this.underT >= CHIME_TOLL.dwell))) {
          this.underT = 0;
          this.miniGreed = false; this.miniPeal = false;
          this.st = 'tollwarn'; this.t = CHIME_TOLL.tell; this.vx *= 0.3;
        } else if (this.st === 'idle' || this.st === 'rest') {
          // GREED: three blows landed inside a breath, and it answers at once — the far move, faster
          if (this.miniGreed) {
            this.miniGreed = false; this.miniPeal = true;
            // (the move that REACHES her: in its face that is the close one — the far volley flew over a
            // player mashing under it, owner 2026-11-27, "no move is used that cannot touch her")
            this.st = (adist <= K.near ? K.close : K.far) + 'warn'; this.t = MINI_GREED.tell;
          } else if (this.t <= 0) {
            // alternate the two moves rather than rolling for them: a coin
            // flip between attacks is what combat-design calls unlearnable,
            // and it is why NULLFANG's double swipe was fixed
            this.miniAlt = !this.miniAlt;
            const far = adist > K.near;
            this.st = (far ? K.far : (this.miniAlt ? K.close : K.far)) + 'warn';
            this.t = MINI_TELL;
          }
        } else if (this.st === 'tollwarn') {
          // (it shivers where it hangs: the drop is straight down, so stepping out is always the answer)
          this.windT = CHIME_TOLL.tell; this.vx = 0; this.vy = 0;
          this.x += clamp(dist, -CHIME_TOLL.slide * dt, CHIME_TOLL.slide * dt);
          if (this.t <= 0) { this.st = 'toll'; this.t = 0.6; this.fired = false; this.vy = CHIME_TOLL.v; }
        } else if (this.st === 'toll') {
          // down, as fast as a bell falls; the body is the blow (Boss contact) and the floor rings
          const fy = 15 * TILE - this.h;
          this.vx = 0; this.y += this.vy * dt;
          if (this.y >= fy || this.t <= 0) {
            this.y = Math.min(this.y, fy); this.vy = 0; this.st = 'tollrest'; this.t = CHIME_TOLL.rest;
            const fx0 = this.cx(), floorY = this.y + this.h;
            // what is under it when it lands is struck — on the floor or in the air over its footprint
            if (!player.dead && player.iT <= 0 && Math.abs(player.x + player.w / 2 - fx0) < CHIME_TOLL.ring && player.y + player.h > floorY - 150 && player.y < floorY)
              player.hurt(DF().edmg * CHIME_TOLL.cores, fx0, 'chime.toll');   // a bell's whole weight: two cores
            cam.shake = Math.max(cam.shake, 6); if (typeof sfx === 'function') sfx('bosshit_chime');
            if (typeof padRumble === 'function') padRumble(0.5, 0.4, 200);
            if (!G.artProbe) { burst(fx0, floorY - 4, 14, '#9fe8ff', 240, 0.45, 300, 2.6, true);
              if (typeof bossVfx === 'function') bossVfx('chime_burst', fx0, floorY - 18, { h: CHIME_TOLL.ring * 1.6 }); }
          }
        } else if (this.st === 'tollrest') {
          this.vx = 0; this.vy = 0;
          if (this.t <= 0) { this.st = 'rest'; this.t = bossRest(this, MINI_REST) * 0.5; }
        } else if (/warn$/.test(this.st)) {
          // every wind-up is named <move>warn, so TELL_ST fires its sound and
          // Boss.draw paints the amber — no per-construct telegraph code
          this.windT = this.miniPeal ? MINI_GREED.tell : MINI_TELL;
          if (this.t <= 0) {
            this.st = this.st.replace(/warn$/, '');
            this.t = K.dur; this.fired = false; this.lunged = false;
          }
        } else {
          if (!this.fired) {
            this.fired = true; const n0 = G.projs.length; miniFire(this, this.st, K);
            // the peal: what it threw goes faster, and it throws four more in the gaps
            if (this.miniPeal) { this.miniPeal = false;
              for (let i = n0; i < G.projs.length; i++) { const q = G.projs[i]; if (!q.friendly) { q.vx *= MINI_GREED.spd; q.vy *= MINI_GREED.spd; } }
              for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 8 + (this.anim || 0); this.shoot(Math.cos(a) * 207, Math.sin(a) * 207, 6); }
              cam.shake = Math.max(cam.shake, 4); }
          }
          // THE CHORD: CHIME's ring answers itself — a second ring a beat behind the first, turned half a
          // step into its gaps (CHIME_CHORD)
          if (this.kind === 'chime' && this.st === 'ring' && this.fired && !this.chordDone && this.t <= K.dur - CHIME_CHORD.gap) {
            this.chordDone = true; const n0 = G.projs.length;
            this.ring(8, CHIME_CHORD.v, (this.ringOff || 0) + Math.PI / 8);
            for (let i = n0; i < G.projs.length; i++) { const q = G.projs[i]; if (!q.friendly) { q.vfx = 'chime_shard'; q.vfxEnd = 'chime_burst'; } }
          }
          if (this.st === 'lunge' && !this.lunged) {
            this.lunged = true; this.vx = this.face * K.lungeV; if (K.fly) this.vy = 0;
          }
          if (this.st === 'lunge' && !player.dead && player.iT <= 0 && aabb(hurtBoxOf(this), player))
            player.hurt(DF().edmg, this.cx(), this.kind + '.lunge');
          if (this.t <= 0) { this.lunged = false; this.st = 'rest'; this.t = bossRest(this, MINI_REST); }
        }
        // PLATED WHILE IT ACTS: a blow into a wind-up or a strike is turned; its rest is the opening
        this.hideK = (this.st === 'rest' || this.st === 'idle' || this.st === 'tollrest') ? 1 : (MINI_HIDE_OF[this.kind] || MINI_HIDE);
        // ...and three blows landed inside a breath wake it (counted off what actually came off its health)
        if (this.miniHp != null && this.hp < this.miniHp - 0.5) { this.miniHits = (this.miniHits || []).filter(q => this.anim - q < MINI_GREED.win); this.miniHits.push(this.anim);
          if (this.miniHits.length >= (MINI_GREED_N[this.kind] || MINI_GREED.n) && (this.st === 'rest' || this.st === 'idle')) { this.miniHits = []; this.miniGreed = true; if (typeof sfx === 'function') sfx('tellmid'); } }
        this.miniHp = this.hp;
        // ---- AND WHERE IT IS -------------------------------------------
        // It is NEVER parked. A construct that holds a station between moves is
        // a turret with a wind-up, which is the complaint the guardians were
        // retuned for; these ride a slow figure-of-eight around the station and
        // keep riding it through the telegraph.
        const held = /warn$/.test(this.st) ? 0.55 : 1;
        if (K.fly && (this.st === 'tollwarn' || this.st === 'toll' || this.st === 'tollrest')) {
          // (the toll moves its own body: no hover, no drift)
        } else if (K.fly) {
          const tgt = px - this.face * K.stand, ty2 = py - K.hover;
          this.vx += clamp((tgt - this.cx()) * 2.4, -520, 520) * dt * held;
          this.vy += clamp((ty2 - this.cy()) * 2.4, -420, 420) * dt * held;
          this.vx += Math.cos(this.anim * 1.7) * K.spd * 2.6 * dt * held;
          this.vy += Math.sin(this.anim * 2.6) * 210 * dt * held;
          this.vx = clamp(this.vx, -K.spd * 3.2, K.spd * 3.2);
          this.vy = clamp(this.vy, -240, 240);
          this.x += this.vx * dt; this.y += this.vy * dt;
          this.vx *= 0.985; this.vy *= 0.975;
          const fy = 15 * TILE - this.h;
          if (this.y > fy) { this.y = fy; if (this.vy > 0) this.vy = 0; }
          if (this.y < TILE) { this.y = TILE; if (this.vy < 0) this.vy = 0; }
        } else {
          this.vy += 2100 * dt;
          // it walks, and it keeps walking through its own wind-up — a lattice
          // that stops dead to telegraph is a lattice you can ignore
          if (this.st !== 'spike') this.vx = this.face * K.spd * (0.9 * held + 0.25) * spd;
          moveEnt(this, dt);
        }
        break;
      }
    }
    // arena guard: a boss can never leave the room (out-of-bounds tiles read as
    // empty, so a charge through a doorway would escape and fall into the void)
    const maxX = G.roomDef.w * TILE - this.w;
    if (this.x < 0) { this.x = 0; if (this.vx < 0) this.vx = 0; this.atEdge = 1; }
    else if (this.x > maxX) { this.x = maxX; if (this.vx > 0) this.vx = 0; this.atEdge = 1; }
    else this.atEdge = 0;
    // falling out used to park the boss on the room's bottom edge, which is often
    // inside solid tile — hence a boss stuck in the floor. Send it home instead.
    if (this.y > G.roomDef.h * TILE + 20) {
      this.x = this.spawnX; this.y = this.spawnY; this.vx = 0; this.vy = 0;
      burst(this.cx(), this.cy(), 14, '#ffffff', 200, 0.5, 0, 3, true);
    }
    if ((this.handT || 0) > 0) this.handT -= dt;
    if (!player.dead && aabb(this, player) && this.st !== 'intro' && !((this.handT || 0) > 0)
      && this.st !== 'lsvanish' && this.st !== 'arcstorm' && !(typeof nfHidden === 'function' && nfHidden(this)) && !(this.kind === 'glitch' && this.st === 'lurkpounce')
      && !(this.kind === 'alpha' && typeof ALPHA_SOFT !== 'undefined' && ALPHA_SOFT[this.st])
      && !(this.kind === 'zero' && typeof GLC_BODY_HURTS !== 'undefined' && !GLC_BODY_HURTS[this.st])
      && !(this.kind === 'chime' && this.st === 'tollrest')
      // (TALONHOST open — talons in the floor, resting, crashed, broken, or holding her — is not a body to fall on)
      && !(this.kind === 'brood' && /^(stoopland|rest|restlow|cffloor|daze|bind)$/.test(this.st))) player.hurt(DF().edmg, this.cx(), this.kind + '.body');   // (named: the gauntlet counted 5 of 15 lost cores as '?')
      // (NULLFANG's burst from the leaves hurts with its drawn body only, js/nullfang-duel.js nfBurstBox:
      // the plain box sits in the clump while the drawn lion is still coming out of it — ledger, the hit
      // is the drawn shape)
    } finally {
      if (lionMotion) beastMotionEnd(this, dt);
      if (this.kind === 'alpha') alphaMotionEnd(this, dt);
      if (typeof bossMotionEnd === 'function') bossMotionEnd(this, dt);
      if (!this.meet && !(typeof isHero === 'function' && isHero())) this.syncMotionTell();
      // the guardians' shared effect beats (js/boss-fx.js) — after the tell
      // has been given its final length, which syncMotionTell may have set
      if (typeof bossFxStep === 'function' && !(typeof isHero === 'function' && isHero())) bossFxStep(this, dt, this._poseStart);
    }
  }
  // ---- the three signature systems -----------------------------------------
  plantBore(x) {
    this.bores.push({ x, t: 0, next: 1.6 });
    if (this.bores.length > 4) this.bores.shift();
  }
  tickAbilities(dt, px, py) {
    // boreholes: the Driller's legacy. They keep erupting after it plants them,
    // so the floor you fight on is worse in the second half than the first.
    for (const b of this.bores) {
      b.t += dt; b.next -= dt;
      if (b.next <= 0) {
        b.next = 1.9;
        const gy = G.roomDef.h * TILE;
        for (let i = -1; i <= 1; i++) {
          const pr = new Proj(b.x + i * 9, gy - 8, i * 60, -520, false, 1, 6, MAT.crimson.mid, 900, 1.6);
          G.projs.push(pr);
        }
        burst(b.x, gy - 10, 10, MAT.crimson.mid, 220, 0.5, -200, 3, true);
        sfx('erupt');
      }
    }
    // the hymn: expanding rings. The Song cancels it — dissonance. That is the
    // whole reason this boss has bells.
    if (this._hymnBroke && (this._hymnBroke.t += dt) > 0.7) this._hymnBroke = null;
    if (this.hymn) {
      const h = this.hymn;
      h.t += dt; h.r += 260 * dt;
      if (player.songT > 0) {                        // she sings over it
        this._hymnBroke = { r: h.r, t: 0 };          // (the fronts break where they stood: fcDrawHymn)
        this.hymn = null;
        this.stagT = Math.max(this.stagT, 1.1);
        G.elemPop = { t: 0.6, x: this.cx(), y: this.y - 12, el: 'murr' };
        burst(this.cx(), this.cy(), 30, ELEM.murr.glow, 380, 0.8, 0, 4, true);
        cam.shake = 9; sfx('powerUp');
      } else {
        // THE HEAT ROLLS ALONG THE FLOOR. The ring used to hit her anywhere on
        // its circumference, in the air or on the ground — a 520 px circle at
        // 260 px/s in a 1024 px room, two or three times a cast, with the Song
        // as its only answer. docs/combat calls that a toll: an expanding area
        // with one answer. Owner: "when it roars it's nearly impossible to
        // escape... every move for a sage should have a counter." So the ring
        // takes only a GROUNDED body — JUMP it as it passes — and, since a
        // facing brace holds now, GUARD facing the bell stops it too. Three
        // answers: jump, brace, sing. before → after: any body on the ring →
        // grounded bodies only.
        const d = Math.hypot(px - this.cx(), py - this.cy());
        if (Math.abs(d - h.r) < 16 && !player.dead && player.on) player.hurt(DF().edmg, this.cx(), 'atlas.hymn');
        if (h.r > 520) { h.n--; if (h.n > 0) { h.r = 10; } else this.hymn = null; }
      }
    }
    // FORGE BELL: the fallen weapons — embedded, white-hot, on a fuse.
    // Break them early (one hit each) or be elsewhere when they burst.
    if (this.forge && this.forge.length) {
      for (let i = this.forge.length - 1; i >= 0; i--) {
        const w = this.forge[i];
        if (!w.landed) {
          w.vy += 1700 * dt; w.y += w.vy * dt;
          if (chance(0.5)) addPart(w.x + rnd(-4, 4), w.y, rnd(-20, 20), rnd(-60, -10), 0.3, MAT.molten.mid, 2, 0, true);
          if (w.y >= 15 * TILE - 26) {
            w.y = 15 * TILE - 26; w.landed = true;
            cam.shake = Math.max(cam.shake, 3); sfx('land');
            burst(w.x, w.y + 20, 8, MAT.molten.mid, 180, 0.4, 300, 2.5, true);
          }
        } else {
          w.t -= dt;
          if (player.swing && Math.abs(px - w.x) < 44 && Math.abs(py - (w.y + 10)) < 50) {
            burst(w.x, w.y + 10, 12, MAT.molten.mid, 220, 0.45, 200, 3, true);
            sfx('break'); this.forge.splice(i, 1); continue;
          }
          if (w.t <= 0) {
            burst(w.x, w.y + 8, 18, MAT.molten.lit, 320, 0.55, 200, 3.5, true);
            cam.shake = Math.max(cam.shake, 6); sfx('blast');
            if (!player.dead && Math.hypot(px - w.x, py - (w.y + 8)) < 54) player.hurt(DF().edmg, w.x);
            this.forge.splice(i, 1);
          }
        }
      }
    }
    // MELTDOWN: the slag tide — an orange line climbing the floor. Platforms
    // are the answer; standing in the pour is not.
    if (this.slag) {
      const s = this.slag;
      s.t += dt; s.life -= dt;
      s.h = 30 * Math.min(1, s.t / 1.2) * clamp(s.life / 0.8, 0, 1);
      const top = 15 * TILE - s.h;
      if (s.h > 8 && !player.dead && player.y + player.h > top + 4) {
        s.tick = (s.tick || 0) - dt;
        if (s.tick <= 0) { s.tick = 0.7; player.hurt(1, player.x - 40); }
      }
      if (chance(0.7)) addPart(rnd(30, G.roomDef.w * TILE - 30), top, rnd(-20, 20), rnd(-70, -20), 0.4, MAT.molten.mid, 2.5, 0, true);
      if (s.life <= 0) {
        this.slag = null; this.whiteHot = 0;
        this.stagT = Math.max(this.stagT, 1.0);   // cooling vents open — window
        sfx('phase');
      }
    }
    // the prison: it holds you and takes what you are carrying, rather than
    // wounding you. Break out by attacking it.
    if (this.prison) {
      const q = this.prison;
      q.t += dt;
      const inside = Math.abs(px - q.x) < 62 && Math.abs(py - q.y) < 62;
      if (inside && !player.dead) {
        player.vx *= 0.25;
        q.held += dt;
        if (q.held > 0.7) {
          q.held = 0;
          if (G.save.scrap > 0) { G.save.scrap = Math.max(0, G.save.scrap - 3); G.toast(t('arch_take')); }
          else player.hurt(1, q.x);
        }
      }
      if (player.swing && inside) q.life -= dt * 3;   // hitting the bars breaks them
      q.life -= dt;
      if (q.life <= 0) { this.prison = null; }
    }
  }
  drawAbilities(c) {
    for (const b of this.bores) {                     // a scar in the floor
      const gy = G.roomDef.h * TILE;
      c.save();
      c.fillStyle = MAT.crimson.deep;
      c.beginPath(); c.ellipse(b.x, gy - 4, 13, 5, 0, 0, 7); c.fill();
      const glow = 0.4 + Math.sin(b.t * 4) * 0.3;
      c.globalAlpha = glow;
      c.fillStyle = MAT.crimson.mid;
      c.beginPath(); c.ellipse(b.x, gy - 5, 8, 3, 0, 0, 7); c.fill();
      c.restore(); c.globalAlpha = 1;
      c.save(); c.translate(b.x, gy - 8); tendrils(c, 3, 16, b.t, b.x, 0.35 * glow); c.restore();
    }
    // THE FORGE HYMN'S FRONTS (owner via GPT, 2026-12-04: "two low, uneven fronts of hot air, embers, and grit
    // running along the floor ... the dangerous edge aligned to the actual hit band"): GPT's sheets, once shipped,
    // replace the circle outright (fcDrawHymn, js/furnace-fight.js) — and from then on the circle is never drawn,
    // not even while the sheets are still loading. Until they ship the move is BLOCKED (docs/VFX_BLOCKED.md) and the
    // old circle below stays as its readable warning.
    if ((this.hymn || this._hymnBroke) && typeof fcHymnArtShipped === 'function' && fcHymnArtShipped()) fcDrawHymn(c, this);
    else if (this.hymn) {                             // the ring of the bells (BLOCKED: the stand-in until the fronts land)
      const h = this.hymn;
      c.save(); c.globalAlpha = clamp(1 - h.r / 560, 0, 1);
      c.strokeStyle = MAT.molten.mid; c.lineWidth = 7;
      c.shadowColor = MAT.molten.mid; c.shadowBlur = 14;
      c.beginPath(); c.arc(this.cx(), this.cy(), h.r, 0, 7); c.stroke();
      c.strokeStyle = MAT.molten.lit; c.lineWidth = 2;
      c.beginPath(); c.arc(this.cx(), this.cy(), h.r - 5, 0, 7); c.stroke();
      c.shadowBlur = 0; c.restore(); c.globalAlpha = 1;
    }
    // FORGE BELL weapons: sword, axe and spear silhouettes, embedded, glowing
    if (this.forge) {
      for (const w of this.forge) {
        // the summoned molten orbs: the sheet's authored GLOW CORE, when the
        // dragon atlas is in — same positions, timers and hitchecks either way
        if (typeof drawFurnaceOrb === 'function' && drawFurnaceOrb(c, w, this.anim)) continue;
        c.save(); c.translate(w.x, w.y);
        const hot = w.landed ? 0.6 + Math.sin(w.t * (w.t < 1 ? 22 : 9)) * 0.35 : 0.8;
        c.shadowColor = MAT.molten.mid; c.shadowBlur = 12 * hot;
        c.fillStyle = '#e8d8c8'; c.strokeStyle = MAT.molten.mid; c.lineWidth = 1.4;
        if (w.kind === 0) {          // sword: blade down, crossguard
          c.fillRect(-2.4, -22, 4.8, 44); c.fillRect(-9, -14, 18, 4);
        } else if (w.kind === 1) {   // axe: haft + head
          c.fillRect(-2, -24, 4, 48);
          c.beginPath(); c.moveTo(2, -20); c.quadraticCurveTo(18, -14, 2, -2); c.closePath(); c.fill();
        } else {                     // spear: long shaft + leaf point
          c.fillRect(-1.6, -28, 3.2, 52);
          c.beginPath(); c.moveTo(0, -38); c.lineTo(5, -26); c.lineTo(-5, -26); c.closePath(); c.fill();
        }
        c.globalAlpha = hot; c.strokeStyle = MAT.molten.lit;
        c.strokeRect(-2.4, -22, 4.8, 44);
        c.restore(); c.globalAlpha = 1;
      }
    }
    // MELTDOWN slag tide
    if (this.slag && this.slag.h > 1) {
      const gy = 15 * TILE, top = gy - this.slag.h;
      const W2 = G.roomDef.w * TILE;
      const sg = c.createLinearGradient(0, top, 0, gy);
      sg.addColorStop(0, MAT.molten.lit); sg.addColorStop(0.35, MAT.molten.mid); sg.addColorStop(1, '#7a2c08');
      c.fillStyle = sg; c.fillRect(0, top, W2, this.slag.h + 6);
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5 + Math.sin(this.anim * 7) * 0.2;
      c.fillStyle = MAT.molten.lit; c.fillRect(0, top - 2, W2, 3);
      c.restore(); c.globalAlpha = 1;
    }
    // MELTDOWN: the bell running white-hot — heat aura swallowing the body
    if ((this.whiteHot || 0) > 0 || this.slag) {
      const wk = this.slag ? 1 : this.whiteHot;
      c.save(); c.globalCompositeOperation = 'lighter';
      const wg = c.createRadialGradient(this.cx(), this.cy(), 8, this.cx(), this.cy(), this.w * 1.1);
      wg.addColorStop(0, 'rgba(255,245,224,' + (0.5 * wk) + ')');
      wg.addColorStop(0.5, 'rgba(255,170,80,' + (0.3 * wk) + ')');
      wg.addColorStop(1, 'rgba(255,120,58,0)');
      c.fillStyle = wg; c.beginPath(); c.arc(this.cx(), this.cy(), this.w * 1.1, 0, 7); c.fill();
      c.restore();
    }
    // GLACIERE's telegraphs and standing hazards -------------------------
    if (this.kind === 'zero' && !this.dead) { glcThunderWarn(c, this); if (typeof glcStormDraw === 'function') glcStormDraw(c, this); }
    if (this.nova) {
      c.save(); c.globalAlpha = clamp(1 - this.nova.r / 260, 0, 1);
      c.strokeStyle = '#e0f7fa'; c.lineWidth = 4;
      c.shadowColor = '#a5d8ff'; c.shadowBlur = 14;
      c.beginPath(); c.arc(this.cx(), this.cy(), this.nova.r, 0, 7); c.stroke();
      c.strokeStyle = '#d24bff'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(this.cx(), this.cy(), this.nova.r * 0.9, 0, 7); c.stroke();
      c.shadowBlur = 0; c.restore();
    }
    if (this.iceTrail && typeof drawGlcCrystal === 'function')
      for (const tr of this.iceTrail)
        drawGlcCrystal(c, tr.x, tr.y + 16, 0.34, clamp(tr.t * 0.9, 0, 1));
    if (this.orbs && typeof drawGlcOrb === 'function')
      for (const ob of this.orbs) if (ob.x != null) drawGlcOrb(c, ob.x, ob.y, this.anim + ob.a, 9 - ob.t);
    if (this.kind === 'zero' && this.st === 'dashwarn' && this.glcDashDir) {
      // the charge line, sketched in frost along HER ICE before she takes it (it runs where her hooves will)
      const s0 = this.surf, d = this.glcDashDir, y0 = this.y + this.h - 3;
      const end = s0 && !s0.floor ? (d > 0 ? s0.x1 : s0.x0) : this.cx() + d * 420;
      c.save(); c.globalAlpha = 0.3 + Math.sin(this.anim * 14) * 0.15;
      c.strokeStyle = '#a5d8ff'; c.lineWidth = 2; c.setLineDash([12, 9]);
      c.beginPath(); c.moveTo(this.cx(), y0); c.lineTo(d > 0 ? Math.min(end, this.cx() + 420) : Math.max(end, this.cx() - 420), y0);
      c.stroke(); c.setLineDash([]); c.restore();
    }
    // ABSOLUTE ZERO hush aura — the swelling frost ring is the whole tell
    if (this.st === 'azhush' && this.azR > 0) {
      c.save(); c.globalAlpha = 0.55;
      c.strokeStyle = '#bfe8ff'; c.lineWidth = 3;
      c.shadowColor = '#bfe8ff'; c.shadowBlur = 14;
      c.beginPath(); c.arc(this.cx(), this.cy(), this.azR, 0, 7); c.stroke();
      c.lineWidth = 1.2; c.strokeStyle = '#eefcff';
      c.beginPath(); c.arc(this.cx(), this.cy(), this.azR * 0.86, 0, 7); c.stroke();
      c.shadowBlur = 0; c.restore();
    }
    // LIGHT SPLIT: three refraction ghosts — one holds the cat
    if (this.st === 'lsvanish' && this.lsSpots) {
      const k = clamp(1 - this.t / 0.95, 0, 1);
      for (const s2 of this.lsSpots) {
        c.save(); c.globalAlpha = 0.25 + k * 0.4 + Math.sin(this.anim * 10 + s2.x) * 0.1;
        c.strokeStyle = PAL.X.glow; c.lineWidth = 2;
        c.shadowColor = PAL.X.glow; c.shadowBlur = 12;
        // a crouched-cat outline, faint, shimmering
        c.beginPath(); c.ellipse(s2.x, s2.y - 22, 30, 16, 0, 0, 7); c.stroke();
        c.beginPath(); c.arc(s2.x + 22, s2.y - 34, 10, 0, 7); c.stroke();
        c.beginPath(); c.moveTo(s2.x + 18, s2.y - 42); c.lineTo(s2.x + 22, s2.y - 50); c.lineTo(s2.x + 27, s2.y - 42);
        c.moveTo(s2.x + 26, s2.y - 42); c.lineTo(s2.x + 31, s2.y - 49); c.lineTo(s2.x + 34, s2.y - 41); c.stroke();
        c.shadowBlur = 0; c.restore();
      }
      c.globalAlpha = 1;
    }
    // ARC OVERLOAD: floor glows a second ahead of every bolt
    if (this.strikes) {
      const gy = 15 * TILE;
      for (const s2 of this.strikes) {
        const warn = clamp(1 - s2.t, 0, 1);
        c.save(); c.globalAlpha = 0.3 + warn * 0.5;
        c.fillStyle = '#8ff6ff'; c.shadowColor = '#8ff6ff'; c.shadowBlur = 10;
        c.beginPath(); c.ellipse(s2.x, gy - 4, 30 + warn * 10, 6, 0, 0, 7); c.fill();
        c.shadowBlur = 0; c.restore();
      }
      c.globalAlpha = 1;
    }
    // NULL WAVE ring: black body, red rim — the void moving outward
    if (this.nwave) {
      const nw = this.nwave;
      c.save(); c.globalAlpha = clamp(1 - nw.r / 660, 0, 1);
      c.strokeStyle = '#0d0d12'; c.lineWidth = 10;
      c.beginPath(); c.arc(this.cx(), this.cy(), nw.r, 0, 7); c.stroke();
      c.strokeStyle = '#e63946'; c.lineWidth = 3;
      c.shadowColor = '#e63946'; c.shadowBlur = 12;
      c.beginPath(); c.arc(this.cx(), this.cy(), nw.r + 5, 0, 7); c.stroke();
      c.shadowBlur = 0; c.restore();
    }
    if (this.st === 'nwcharge') {
      // the silent charge: the core swallowed by black
      c.save();
      const k = 1 - clamp(this.nwT / 1.1, 0, 1);
      const dg = c.createRadialGradient(this.cx(), this.cy(), 2, this.cx(), this.cy(), 60);
      dg.addColorStop(0, 'rgba(13,13,18,' + (0.75 * k) + ')');
      dg.addColorStop(1, 'rgba(13,13,18,0)');
      c.fillStyle = dg; c.beginPath(); c.arc(this.cx(), this.cy(), 60, 0, 7); c.fill();
      c.restore();
    }
    if (this.st === 'msong') {
      // inverted song rings — red and violet where hers run cyan
      for (let i = 0; i < 3; i++) {
        const r2 = ((1.6 - this.nwT) * 90 + i * 34) % 150;
        c.save(); c.globalAlpha = clamp(1 - r2 / 150, 0, 1) * 0.7;
        c.strokeStyle = i % 2 ? '#e63946' : '#b48cff'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(this.cx(), this.cy(), 30 + r2, 0, 7); c.stroke();
        c.restore();
      }
      c.globalAlpha = 1;
    }
    if ((this.st === 'grabwarn' || this.st === 'grab') && !player.dead) {
      // the tendril: a waving virus-purple whip reaching for you
      c.save(); c.globalAlpha = this.st === 'grab' ? 0.9 : 0.45;
      c.strokeStyle = '#b48cff'; c.lineWidth = this.st === 'grab' ? 4 : 2.5;
      c.shadowColor = '#b48cff'; c.shadowBlur = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(this.cx(), this.cy() + 20);
      const tx2 = player.x + player.w / 2, ty2 = player.y + player.h / 2;
      for (let k = 1; k <= 5; k++) {
        const u = k / 5;
        c.lineTo(lerp(this.cx(), tx2, u) + Math.sin(this.anim * 11 + k * 1.7) * 16 * (1 - u),
                 lerp(this.cy() + 20, ty2, u) + Math.cos(this.anim * 9 + k * 1.3) * 12 * (1 - u));
      }
      c.stroke(); c.shadowBlur = 0; c.restore();
    }
    if (this.lash) {
      // in the dark: the strike point glows for half a second — MOVE
      c.save(); c.globalAlpha = 0.5 + Math.sin(this.anim * 22) * 0.3;
      c.strokeStyle = '#b48cff'; c.lineWidth = 2;
      c.beginPath(); c.arc(this.lash.x, this.lash.y, 30 + this.lash.t * 40, 0, 7); c.stroke();
      c.restore();
    }
    if (this.prison) {                                // bars of frozen data
      const q = this.prison, k = clamp(q.life, 0, 1);
      c.save(); c.globalAlpha = 0.35 + Math.min(1, q.t * 3) * 0.4 * k;
      c.strokeStyle = MAT.frost.mid; c.lineWidth = 3;
      c.strokeRect(q.x - 62, q.y - 62, 124, 124);
      c.lineWidth = 1.6; c.strokeStyle = MAT.frost.lit;
      for (let i = 1; i < 6; i++) {
        const bx = q.x - 62 + i * 20.6;
        c.beginPath(); c.moveTo(bx, q.y - 62); c.lineTo(bx, q.y + 62); c.stroke();
      }
      c.globalAlpha = 0.5; c.fillStyle = MAT.frost.lit;
      for (let i = 0; i < 5; i++) {                   // extracted memories, rising
        const yy = q.y + 56 - ((q.t * 40 + i * 26) % 120);
        ftxt('◈', q.x - 40 + i * 20, yy, 11, MAT.frost.lit);
      }
      c.restore(); c.globalAlpha = 1;
    }
  }
  die() {
    if (this.dead || this.meet) return;
    // GRAVEHORN goes down on his knees (phase one) or backs into the rock
    // (phase two) — never the fork, never a wreck (js/gravehorn.js ghDown)
    if (this.kind === 'horn') { ghDown(this); return; }
    if (this.kind === 'mirejaw') { mjDown(this); return; }
    // THE BLOW THAT WOULD END IT asks the question instead. This is the path
    // every real kill actually takes — the claw, the shuriken, the Song and the
    // pounce all call die() the moment health hits zero — so the guardian has
    // to kneel here, or it never kneels at all.
    if (!this.forceKill && bossFork(this)) return;
    this.dead = true;
    // MOTHER IS NOT KILLED (docs/STORY_CANON.md: the hijacked singer, not the
    // author). The blast below is the command leaving her, and the game says so.
    if (this.kind === 'mother' && typeof revisedStory === 'function' && revisedStory()) G.toast(t('pure_mother'));
    // A guardian with an authored purification film does not detonate. The
    // film shows the last blow and the virus leaving; we skip straight past
    // the wreck so nothing of him is ever seen destroyed.
    // forceKill is the FINISH branch of the first fork. Without it the film runs
    // either way and both answers end with the lion alive, which would make the
    // choice a costume change. Choosing to end it has to actually end it.
    if (!this.forceKill && !this.skipPurifyFilm && typeof startPurifyCut === 'function' && startPurifyCut(this.kind)) {
      this.deathAnimT = 0; this.deathFxT = 0; this.deathFinale = true;
      this.purified = true; this.pureT = 0; this.rewardPend = true;
      this.vx = 0; this.vy = 0;
      if (this.kind !== 'mother') setMusic(G.roomDef.mus || G.roomDef.zone); else stopMusic();
      G.dropScrap(this.cx(), this.cy(), bossScrap(this));
      // the film path owes the same sentence the cleanse path says: the
      // campaign run freed NULLFANG through his film and never read that he
      // was cleansed, not killed. It waits under the film (toasts hold while
      // a film plays) and reads the moment play resumes.
      const pkF = { glitch: 'pure_beast', brood: 'pure_brood', atlas: 'pure_atlas',
                    zero: 'pure_zero', prism: 'pure_prism' }[this.kind];
      if (pkF) G.notice(t(pkF));          // said alone, after the film and the cards (G.notice)
      sfx('win'); sfx('winSting');   // her motif over the trumpet - a guardian fell
      if (typeof checkEvo === 'function') checkEvo(1, true);   // she grows on THIS frame; the card waits for the cut
      return;
    }
    // A FREED GUARDIAN WITH NO FILM IS STILL FREED, NOT FELLED. Without a
    // purification film this used to fall through to the detonation below —
    // secondary blasts, debris, the wreck sting — so a creature the story says
    // was rescued looked exactly like one that was destroyed (the Alpha, and
    // any guardian whose film cannot play). Cleansing has its own picture
    // (js/progress.js cleanseBegin): a white pulse, the infection rising off
    // the body, the word over it. The reward waits for the light to settle.
    if (this.tamed && !this.forceKill && this.kind !== 'mother' && typeof cleanseBegin === 'function'
        && !(typeof isHero === 'function' && isHero())) {
      this.deathAnimT = 0; this.deathFxT = 0; this.deathFinale = true;
      this.purified = true; this.pureT = 0.7; this.vx = 0; this.vy = 0;
      this.rewardPend = true;
      setMusic(G.roomDef.mus || G.roomDef.zone);
      G.dropScrap(this.cx(), this.cy(), bossScrap(this));
      const pk = { glitch: 'pure_beast', brood: 'pure_brood', atlas: 'pure_atlas',
                   zero: 'pure_zero', prism: 'pure_prism' }[this.kind];
      if (pk) G.notice(t(pk));
      cleanseBegin(this.x, this.y, this.w, this.h, 'pg_freed', this);
      if (typeof checkEvo === 'function') checkEvo(1, true);
      return;
    }
    this.deathAnimT = Math.max(this.deathAnimT || 0, 1.6);
    // (its own stuff, not a white flash: THE LEDGER — js/juice.js juiceBreakCol)
    burst(this.cx(), this.cy(), 60, typeof juiceBreakCol === 'function' ? juiceBreakCol(this) : '#ffffff', 420, 1.1, 200, 5, true);
    burst(this.cx(), this.cy(), 40, PAL[G.roomDef.zone].glow, 300, 1.4, 100, 4, true);
    cam.shake = 16; sfx('wreckbig'); sfx('win'); sfx('winSting');
    if (typeof checkEvo === 'function') checkEvo(1, true);
    if (typeof roarWave === 'function') roarWave(this.cx(), this.cy(), '#ffffff');
    if (typeof padRumble === 'function') padRumble(1, 0.85, 800);
    G.hitStop = Math.max(G.hitStop, 0.22); G.flash = Math.max(G.flash, 0.7);
    // (no rings round the beaten body: THE LEDGER, "remove the ring")
    G.impact = { t: 0.24, t0: 0.24, x: this.cx(), y: this.cy() };
    if (this.kind !== 'mother') setMusic(G.roomDef.mus || G.roomDef.zone); else stopMusic();
    G.dropScrap(this.cx(), this.cy(), bossScrap(this));
    // the reward dialog used to open HERE — freezing the collapse mid-fall
    // so the wreck stood still. Now the death scene plays to its finale
    // first; the spoils wait their turn (update fires them, loadRoom is
    // the safety net if the room is left early).
    this.rewardPend = true;
  }
  draw(c) {
    // ONE ENGINE, TWO WORLDS — and they must never bleed into each other.
    // Every routing decision below checks the theme FIRST: the Odyssey's
    // bosses are never allowed to borrow the machine art, dead or alive.
    const heroWorld = typeof isHero === 'function' && isHero();
    // The old test ORed the art keys across bosses, so NULLFANG counted as
    // "has a body" whenever the EAGLE's sheet happened to be loaded. Per-kind,
    // from one table, is the only version of this that cannot be wrong.
    // ...and a construct with a filmed death (MINI_STRIP) plays it out, as
    // the guardians do — this guard used to drop every dead construct before
    // drawMini's own fade could run, which is why that fade never showed
    if (this.dead && !heroWorld && !BOSS_ART[this.kind] && this.kind !== 'mother'
        && this.kind !== 'alpha'
        && !(typeof MINI_STRIP !== 'undefined' && MINI_STRIP[this.kind] && MINI_STRIP[this.kind].dead)) return;
    const P = PAL[G.roomDef.zone];
    // The intro used to fade the boss up from nothing, which made sense when it
    // arrived out of empty air. Now every guardian is already lying there in a
    // dormant pose, so a fade from zero blinked it out of existence on the exact
    // frame it woke. It stays solid; the rise and the roar carry the moment.
    let a = 1;
    if (this.purified && (this.pureT || 0) < 0.7) a *= clamp((this.pureT || 0) / 0.7 + 0.15, 0.15, 1);
    // Metal does not become transparent when struck. The confirmed-contact
    // flash is owned by foeDraw; authored recoil remains the body's response.
    c.save(); c.globalAlpha = a * (heroWorld && this.hurtT > 0 ? .6 : 1);
    if (!heroWorld && this.kind === 'glitch') beastContactFx(c, this);
    // THE TELEGRAPH WASH, and it lives HERE rather than in each guardian's own
    // file on purpose. TELL_ST has fired the warning SOUND for every boss since
    // it was written; the matching visual was left to each guardian to
    // implement, and tests/artbible.cjs measured the result: NULLFANG's coil
    // reaches 31% amber against a 0% rest, but GLACIERE's lance wind-up sits at
    // 0.0% — no warning colour at all — and FURNACE CHOIR's fire-lob wind-up is
    // actually DIMMER in amber than her own idle, because she is a fire dragon
    // and her rest state already lives in that hue.
    //
    // So the floor is structural: any state whose NAME says a blow is coming
    // gets a rising amber bloom behind the animal and a hot ring at its feet,
    // for every guardian that exists and every guardian added later. It sits
    // BEHIND the body — a wash in front would be the pasted badge ART_BIBLE.md
    // §3.5 forbids — and it is a floor, not a ceiling: a guardian that lerps
    // its own veins toward the amber (see NULLFANG's beastCoilFx) reads better,
    // and should.
    // (G.artProbe is the one measurement hook in this file. tests/artbible.cjs
    // checks that a guardian's FEET are on the floor, and ground-anchored
    // effects — this ring, a charge bead, a shockwave — are lit pixels below
    // the foot line that are not feet. Suppressing decoration for the probe is
    // honest; teaching the probe to guess which bright pixels are anatomy is
    // not. Nothing in the game ever sets it.)
    // (and a STAGED body — the first meeting, the break — warns of no blow: its roar and its
    // crouch to leave carry no wash; owner's ledger, no light round a body)
    // (and the Wolf King's CALL is no blow's wind-up: the howl that summons the pack is told by his head
    // going back and the breath drawn in, and wears no light — 2026-12-03, the playtest's pink column)
    if (!this.dead && !G.artProbe && this.kind !== 'mirejaw' && this.st !== 'thunderwarn' && !this.meet && this.st && TELL_ST.test(this.st)
        && !(this.kind === 'alpha' && this.st === 'broodcall')) {   // (MIREJAW tells with the water itself: no light round a body)
      // ramp over the wind-up's own length, so the bloom grows as the blow
      // approaches instead of switching on
      const dur = Math.max(0.18, this._tellDur || this.t || 0.4);
      const k = clamp(1 - (this.t || 0) / dur, 0, 1);
      const e = Math.pow(k, 0.62);              // §3.6 — lit from the first frame
      // A FLOOR ON THE RADIUS, not a pure multiple of the body. Scaled purely
      // off size, the smallest construct (the Carrier, 52x46) got a 78 px bloom
      // and measured 4.6% amber against a guardian's 180 px — a fainter warning
      // for a faster enemy, which is backwards. The player's eye needs the same
      // signal whatever the thing's size, so small things get proportionally
      // more of it.
      const bx = this.cx(), by = this.y + this.h * 0.55;
      const R = Math.max(104, Math.max(this.w, this.h) * 1.5);
      c.save();
      // CHAKRA, NOT AN OVAL (owner, 2026-11-20: "so linear and not 3D ... make
      // it aura-like or watery, fluid-like"): the amber rises off the body in
      // tongues of light (fxgl.js drawChakra), as tall as the body is and a
      // floor for the small ones, growing with the wind-up
      // (the Alpha's burns in its own colours, as its howl does)
      // GRAVEHORN's wind-ups each burn in their own place (js/gravehorn.js ghTellWash): the horn
      // missile from the head he rears, the charge trailing off his back as if he already ran
      const gw = this.kind === 'horn' && typeof ghTellWash === 'function' ? ghTellWash(this) : null;
      if (typeof drawChakra === 'function' && gw)
        drawChakra(c, gw.x, gw.y, gw.w, gw.h, Math.min(1.2, 0.5 + e * 0.85), [255, 176, 64], this.anim || 0, gw.vx);
      else if (typeof drawChakra === 'function')
        drawChakra(c, bx, this.y + this.h, Math.max(this.w, R * 0.6), Math.max(this.h, R * 0.55), this.kind === 'alpha' ? 0.35 + e * 0.75 : Math.min(1.2, 0.5 + e * 0.85),
          this.kind === 'alpha' ? [255, 95, 138] : [255, 176, 64], this.anim || 0, this.vx || 0);
      // and the floor under it takes the light — the one place a wind-up is
      // always visible even when the animal itself is off the top of the screen.
      // THE FLOOR, not an ellipse at the foot line (owner, 2026-11-14: "looks
      // fake and not blended with terrain"): the amber follows the ground that
      // is actually under the body (js/fxgl.js tellFloorLight).
      if (typeof tellFloorLight === 'function' && !(gw && gw.noFloor))
        tellFloorLight(c, bx, this.y + this.h - 2, this.w * (0.6 + e * 0.5) + 14, e);
      c.restore();
    } // The simulation owns the ramp; outline/extra draws cannot reset it.
    // GRAVEHORN draws his own rig (js/gravehorn.js): his weight is in his legs,
    // not in the shared lean below
    if (!heroWorld && this.kind === 'horn' && typeof drawGravehorn === 'function') { drawGravehorn(c, this); c.restore(); return; }
    if (this.kind === 'mirejaw' && typeof mjDraw === 'function') { mjDraw(c, this); c.restore(); return; }
    // A REACTION HAS TO HAPPEN IN THE CREATURE. Particles thrown around a
    // motionless body read as an effect played AT it; the bend is what turns a
    // poke into an answer. Rides inside the save above, so every early return
    // in this method unwinds it correctly.
    const _pp = (typeof petPose === 'function') ? petPose(this) : null;
    if (_pp) {
      const _px = this.cx(), _py = this.y + this.h;
      c.translate(_px + _pp.dx, _py + _pp.dy);
      c.rotate(_pp.rot); c.scale(_pp.sx, _pp.sy);
      c.translate(-_px, -_py);
    }
    // THE WEIGHT PASS, draw half: the momentum bookkeeping from update()
    // becomes a body that leans into its own speed, bobs with its stride,
    // and compresses when a fall lands — pivoted at the FEET so mass stays
    // planted. Suppressed for the art probe (it measures feet, not physics)
    // and for the dead (their collapses are choreographed per guardian).
    // The rim's stencil (js/foeread.js) raises the probe for decoration only:
    // the lean is pose, and the rim has to fit the body that is drawn.
    if (!this.dead && (!G.artProbe || FOE_READ.sil)
        && (heroWorld || typeof bossOwnsGroundMotion !== 'function' || !bossOwnsGroundMotion(this))) {
      const wx = this.cx(), wy = this.y + this.h;
      const spd = Math.abs(this.vx);
      const bob = Math.abs(this.vy) < 30 && spd > 26
        ? Math.abs(Math.sin(this.anim * (6 + Math.min(6, spd / 90)))) * Math.min(4, spd / 90) : 0;
      const sq = this._squashT > 0 ? Math.sin((this._squashT / 0.22) * Math.PI) * 0.09 : 0;
      if (this._lean || sq || bob) {
        c.translate(wx, wy);
        c.rotate(this._lean || 0);
        c.scale(1 + sq * 0.7, 1 - sq);
        c.translate(-wx, -wy);
        c.translate(0, -bob);
      }
    }
    const cx = this.cx(), cy = this.cy();
    if (this.dead) {
      // a construct with a filmed death (MINI_STRIP) plays it in its own
      // renderer — the per-guardian collapses below never knew the constructs
      if (!heroWorld && isMini(this) && typeof MINI_STRIP !== 'undefined'
          && MINI_STRIP[this.kind] && MINI_STRIP[this.kind].dead) {
        drawMini(c, this, cx, cy); c.restore(); return;
      }
      if (heroWorld) {
        // the Odyssey's creatures die as THEMSELVES: the same sheet they
        // fought with, keeling over and fading — never the lion
        const k = 1 - clamp((this.deathAnimT || 0) / 1.6, 0, 1);
        const BSPR = {
          glitch: ['beast', 6, 55, 67, 1.25], brood: ['ghost', 7, 64, 80, 1.6],
          atlas: ['demon', 6, 160, 144, 1.7], zero: ['ghost', 7, 64, 80, 1.4],
        };
        const s = BSPR[this.kind];
        if (s && typeof sheetReady === 'function' && sheetReady(s[0])) {
          const [key, n, cw, ch, mult] = s;
          c.save();
          c.globalAlpha *= Math.max(0, 1 - k * 0.9);
          c.translate(cx, this.y + this.h + k * 10);
          c.scale(this.face || 1, 1);
          c.rotate(k * 0.45); c.scale(1, 1 - k * 0.4);
          drawSheet(c, key, n, cw, ch, 0, (this.h * 1.55 * mult) / ch, 4);
          c.restore();
        }
        c.restore(); return;
      }
      // each machine dies as itself: the beast folds, the eagle drops,
      // GLACIERE breaks into the sheet's own parts, the PRISM PROWLER
      // shatters into rainbow shards while its turntable spins down, and
      // MOTHER-V's finale plays out — plates one by one, limp tendrils,
      // the fallen halo ringing on the floor, the core flickering out LAST
      // THE ALPHA DOES NOT DIE. It yields — so what stands in the room after
      // the fight is the freed plate, not a death animation, and it stays
      // there for the rest of the run (see PET_HOMES).
      if (this.kind === 'alpha') { drawAlpha(c, this, cx, cy); c.restore(); return; }
      if (this.kind === 'mother') {
        if (typeof drawMother === 'function') drawMother(c, this);
        c.restore(); return;
      }
      if (this.kind === 'prism') {
        if (typeof drawPrism === 'function') drawPrism(c, this);
        c.restore(); return;
      }
      if (this.kind === 'zero') {
        if (typeof drawGlaciere === 'function') drawGlaciere(c, this);
      } else if (this.kind === 'atlas') {
        // FURNACE CHOIR dies as himself: the dragon breaks into the sheet's
        // own parts — wings first, then the head, then the body drops
        if (typeof drawFurnace === 'function') drawFurnace(c, this);
      } else if (this.kind === 'brood') {
        // the robot peregrine falls as itself (js/talon.js); never the old eagle
        if (!(typeof drawTalon === 'function' && drawTalon(c, this))) drawBossHold(c, this);
      } else if (!(typeof drawBeast === 'function' && drawBeast(c, this))) {
        // NEVER THE DRILLER. This used to fall back to the legacy procedural
        // NULL-SEEKER — a drill-nosed walker off driller_12x6.png — whenever
        // the lion's parts sheet was not in memory yet, which is exactly when
        // a player is most likely to be looking: the frame it dies. It was
        // reported as "the old one that has a drill as a nose", and it was.
        drawBossHold(c, this);
      }
      c.restore(); return;
    }
    // telegraphs
    this.drawAbilities(c);
    // LIGHT SPLIT: the body is elsewhere — only the ghosts (drawn above) show
    if (this.st === 'lsvanish') { c.restore(); return; }
    // ARC OVERLOAD: a strobing silhouette inside its own lightning
    if (this.st === 'arcstorm') {
      c.globalAlpha *= 0.35 + Math.sin(this.anim * 26) * 0.25;
    }
    // plating chain feedback: a shorted shield crackles in the key element's
    // color for the length of the window; closed plating pings grey on hit
    if (BOSS_GATE[this.kind]) {
      const R = Math.max(this.w, this.h) * 0.78;
      if ((this.shieldT || 0) > 0) {
        const key = armDef(BOSS_GATE[this.kind]);
        const col = key ? ELEM[key.el].glow : '#ffffff';
        c.save(); c.globalAlpha = 0.32 + Math.sin(this.anim * 18) * 0.14;
        c.strokeStyle = col; c.lineWidth = 2.5; c.setLineDash([10, 7]);
        c.beginPath(); c.arc(cx, cy, R + Math.sin(this.anim * 9) * 3, 0, 7); c.stroke();
        c.setLineDash([]); c.restore();
      } else if (!bossGateOpen(this) && this.hurtT > 0) {
        c.save(); c.globalAlpha = 0.55;
        c.strokeStyle = '#c8d2dc'; c.lineWidth = 3;
        c.beginPath(); c.arc(cx, cy, R, -0.6, 0.6); c.stroke();
        c.beginPath(); c.arc(cx, cy, R, Math.PI - 0.6, Math.PI + 0.6); c.stroke();
        c.restore();
      }
    }
    if (this.kind === 'zero') for (const m of this.marks) {
      c.fillStyle = 'rgba(238,252,255,0.35)';
      c.fillRect(m.x - 10, 12 * TILE, 20, 3 * TILE);
    }
    if (this.kind === 'mother' && this.beam) {
      c.fillStyle = this.beam.warn ? 'rgba(255,90,220,0.22)' : 'rgba(255,120,240,0.6)';
      c.fillRect(this.beam.x, this.beam.y, this.beam.w, this.beam.h);
    }
    // bosses get a heavy contact shadow too (grounded ones)
    // (laid on the ground under him, never at his feet in the air: entities.js groundShadow; not off the lair's rock)
    if ((this.kind === 'glitch' || this.kind === 'prism') && !(this.lair && this.lair.on && this.lair.air))
      groundShadow(c, cx, this.y + this.h, this.w * 0.6, 0.45);
    // FURNACE CHOIR'S SHADOW (owner, 2026-12-04: "Create shadow for both"): sized to the body that is DRAWN (his
    // MOTION_B frame, ~2x his collider), and on the real ground under him even when he is in the air — smaller and
    // fainter the higher he is, so the landing of the drop is read on the floor before he arrives (shadowGroundY:
    // never on an imaginary floor over a pit)
    if (this.kind === 'atlas' && !(this.dead && !this.purified) && this.st !== 'dorm') {
      const gy = shadowGroundY(this, 900);
      if (gy !== null) {
        const q = typeof fcCellOf === 'function' && typeof FC_ART !== 'undefined' ? fcCellOf(this) : null;
        const cell = q && FC_ART.moves[q[0]] && FC_ART.moves[q[0]].cells[q[1]];
        const S = (this.h * 1.9) / (typeof FC_ART !== 'undefined' ? FC_ART.bodyPx : 170);
        const bodyW = cell ? cell.box[2] * S : this.w * 2;
        const up = clamp((gy - this.y - this.h) / 420, 0, 1);
        contactShadow(c, cx, gy, bodyW * 0.42 * (1 - up * 0.45), 0.65 * (1 - up * 0.6));
      }
    }
    // ---- hero world: real hand-animated boss beasts ----
    if (typeof isHero === 'function' && isHero()) {
      const BSPR = {
        glitch: ['beast', 6, 55, 67, 12, 1.25],   // the Bronze Boar
        brood: ['ghost', 7, 64, 80, 8, 1.6],      // the Siren Mother — a spirit, not the iron eagle
        atlas: ['demon', 6, 160, 144, 7, 1.7],    // Talos, the Forge-Giant
        zero: ['ghost', 7, 64, 80, 8, 1.4],       // the Judge of the Dead
      };
      const s = BSPR[this.kind];
      if (s && sheetReady(s[0])) {
        const [key, n, cw, ch, fps, mult] = s;
        // Talos runs FURNACE CHOIR's machine, so his drop's landing mark and
        // his backdraft's cone are the same gameplay here (js/furnace-fight.js)
        const fcFx = this.kind === 'atlas' && typeof fcDrawFx === 'function';
        if (fcFx) fcDrawFx(c, this, 'under');
        c.save();
        if (this.hurtT > 0) c.globalAlpha = 0.65;
        c.translate(cx, this.y + this.h);
        c.scale(this.face || 1, 1);
        if (this.st === 'slamwarn' || this.st === 'charge') {   // menace tell
          c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.28;
          const wg = c.createRadialGradient(0, -this.h / 2, 4, 0, -this.h / 2, this.w);
          wg.addColorStop(0, '#ff6a3c'); wg.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = wg; c.beginPath(); c.arc(0, -this.h / 2, this.w, 0, 7); c.fill();
          c.restore();
        }
        drawSheet(c, key, n, cw, ch, Math.floor(this.anim * fps) % n, (this.h * 1.55 * mult) / ch, 4);
        c.restore();
        if (fcFx) fcDrawFx(c, this, 'over');
        c.restore();
        return;
      }
    }
    // the machine's authored art is CLAWBYTE-only — hard theme gate
    if (!heroWorld && this.kind === 'zero' && typeof drawGlaciere === 'function' && drawGlaciere(c, this)) { c.restore(); return; }
    if (!heroWorld && this.kind === 'atlas' && typeof drawFurnace === 'function' && drawFurnace(c, this)) { c.restore(); return; }
    if (!heroWorld && this.kind === 'glitch' && typeof drawBeast === 'function' && drawBeast(c, this)) { c.restore(); return; }
    if (!heroWorld && this.kind === 'brood' && typeof drawTalon === 'function' && drawTalon(c, this)) { c.restore(); return; }
    if (!heroWorld && this.kind === 'prism' && typeof drawPrism === 'function' && drawPrism(c, this)) { c.restore(); return; }
    if (!heroWorld && this.kind === 'mother' && typeof drawMother === 'function' && drawMother(c, this)) { c.restore(); return; }
    // NEVER THE WRONG BODY. Every guardian's authored art streams in on demand,
    // and until it lands its draw function returns false — which used to drop
    // through to the legacy procedural boss underneath. That is exactly why
    // walking into NULLFANG's room could show you the DRILLER for a moment: not
    // a leftover asset, a fallback firing while the real sheet was still in
    // flight. A guardian that HAS a body now waits behind its own silhouette
    // rather than borrowing somebody else's.
    // the Eye's constructs are drawn, not composited — see MINIS
    if (isMini(this)) { drawMini(c, this, cx, cy); c.restore(); return; }
    if (!heroWorld && this.kind === 'alpha') { drawAlpha(c, this, cx, cy); c.restore(); return; }
    if (!heroWorld && BOSS_ART[this.kind]) {
      if (typeof mediaFetch === 'function') mediaFetch(BOSS_ART[this.kind]);
      drawBossHold(c, this); c.restore(); return;
    }
    if (drawAtlas(c, this.kind, this.faceVis, cx, this.y + this.h, this.h, {
          flash: this.hurtT > 0 ? 1 : 0,
          grounded: this.kind !== 'brood' && this.kind !== 'zero' && this.kind !== 'prism',
          t: this.anim, vx: this.vx, vy: this.vy, air: clamp(-this.vy / 500, 0, 1),
          mode: { brood: 'sway', atlas: 'breathe', zero: 'hover', prism: 'gimbal', mother: 'pulse' }[this.kind] || 'breathe',
          yawSpin: this.kind === 'prism' ? 0.9 : 0,
          yawScan: this.kind === 'zero' ? { c: yawColF(this.faceVis), r: 0.4, a: 0.7 } : null,
        })) { c.restore(); return; }
    // ---- THE LEGACY PROCEDURAL BODIES END HERE, FOR CLAWBYTE ----------------
    // Everything below this line is the pre-authored-art cast: the drill-nosed
    // NULL-SEEKER, the procedural eagle, and the rest. Every one of them has a
    // rendered body now, and the ONLY way to reach these is a sheet that has
    // not arrived yet — so what the player gets is a boss wearing the wrong
    // species for a frame or two. That is worse than showing nothing, because
    // "nothing" is a dark silhouette with two eyes in it and reads as menace,
    // while a drill-nosed walker reads as the wrong game.
    //
    // The Odyssey keeps them: its creatures are hand-animated sheets and these
    // are their honest fallback, not a different cast.
    if (!heroWorld) { drawBossHold(c, this); c.restore(); return; }
    c.translate(cx, cy);
    // The bodies are authored nose-LEFT, but face = +1 means "the player is to my
    // right", so scaling by face directly made every boss charge backwards. Scale
    // by the negated eased facing instead, and never let it hit exactly zero.
    const fv = -(this.faceVis || (this.face || 1));
    const faceScale = Math.abs(fv) < 0.09 ? (fv < 0 ? -0.09 : 0.09) : fv;
    switch (this.kind) {
      case 'glitch': {
        // NULL-SEEKER DRILLER. Authored in three poses off the sheet — SIDE, 3/4
        // and FRONT — so a turn walks through the front view instead of squashing
        // the profile to a sliver.
        const tt = this.anim, p2 = this.phase === 2;
        const st8 = sensorState(this);
        const T = turnPose(this.faceVis);
        const drill = tt * (this.st === 'charge' || this.st === 'bore' ? 46 : 12);

        const legPair = (lx, ph, depth) => {          // depth 1 = near, <1 = far side
          const sw = Math.sin(tt * (this.st === 'charge' ? 14 : 5) + ph);
          const kx = lx + sw * 5 * depth, ky = 4 + Math.abs(sw) * 2;
          c.save(); c.globalAlpha = depth < 1 ? 0.8 : 1;
          c.strokeStyle = depth < 1 ? MAT.steel.deep : MAT.steel.dark;
          c.lineWidth = 5 * depth; c.lineCap = 'round';
          c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx + sw * 3, 24); c.stroke();
          const ang = Math.atan2(ky + 4, kx - lx * 0.7), seg = Math.hypot(kx - lx * 0.7, ky + 4);
          c.save(); c.translate(lx * 0.7, -4); c.rotate(ang);
          c.fillStyle = ramp(c, MAT.steel, 0, -3.4, seg * 0.6, 3.4, depth);
          rr(c, 0, -3.4 * depth, seg * 0.62, 6.8 * depth, 2.4); c.fill();
          c.fillStyle = ramp(c, MAT.ceramic, seg * 0.5, -2, seg, 2, 0.9 * depth);
          c.fillRect(seg * 0.55, -1.9 * depth, seg * 0.45, 3.8 * depth);
          c.fillStyle = ramp(c, MAT.bronze, 0, -4, 6, 4, depth);
          rr(c, -1, -4.2 * depth, 6, 8.4 * depth, 2); c.fill();
          c.restore();
          c.fillStyle = MAT.ceramic.dark; c.fillRect(kx + sw * 3 - 4 * depth, 23, 8 * depth, 3.5);
          occl(c, kx + sw * 3, 26, 7 * depth, 3, 0.5 * depth);
          c.restore();
        };
        const stacks = (sep) => {
          for (const ex of [sep, sep + 7]) {
            c.fillStyle = ramp(c, MAT.steel, ex - 2, -34, ex + 2, -26);
            c.fillRect(ex, -34, 4, 8);
            if (p2) { c.fillStyle = MAT.crimson.mid; c.fillRect(ex, -36, 4, 2.5); }
          }
        };

        if (T.pose === 'front') {
          // ---- FRONT: the drum head-on, the bore-head pointing straight at you,
          // four legs splayed with the far pair dimmed behind the near pair.
          c.save(); c.scale(1 + T.t * 0.10, 1);
          legPair(-19, 1.1, 0.68); legPair(19, 3.4, 0.68);
          legPair(-13, 0, 1);      legPair(13, 2.2, 1);
          stacks(-4);
          c.fillStyle = ramp(c, MAT.ceramic, -14, -22, 16, 12);
          rr(c, -19, -20, 38, 30, 9); c.fill();            // narrower seen head-on
          occl(c, 0, 10, 19, 6, 0.45);
          c.fillStyle = ramp(c, MAT.bronze, -19, -6, 19, 2);
          c.fillRect(-19, -6, 38, 5);
          c.fillStyle = ramp(c, MAT.ceramic, -10, -30, 12, -14, 0.95);
          rr(c, -12, -30, 24, 14, 5); c.fill();
          occl(c, 0, -16, 13, 4, 0.4);
          wear(c, [[-15, -12, 4], [11, 2, 3]]);
          c.save(); c.translate(0, 4);                      // bore-head, end-on
          c.fillStyle = ramp(c, MAT.bronze, -11, -11, 11, 11);
          c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill();
          c.strokeStyle = 'rgba(28,20,10,0.6)'; c.lineWidth = 1.4;
          for (let i = 0; i < 6; i++) {
            const a = drill * 0.16 + i / 6 * Math.PI * 2;
            c.beginPath(); c.moveTo(Math.cos(a) * 3.5, Math.sin(a) * 3.5);
            c.lineTo(Math.cos(a) * 10.5, Math.sin(a) * 10.5); c.stroke();
          }
          c.fillStyle = ramp(c, MAT.steel, -4, -4, 4, 4);
          c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
          c.restore();
          occl(c, 0, 14, 11, 4, 0.5);
          drawSensor(c, 0, -12, 5, st8, tt);
          if (p2 || this.overdriveT > 0) { c.save(); c.translate(0, -28); tendrils(c, 5, 26, tt, 1.2, 0.75); c.restore(); }
          c.restore();
        } else {
          // ---- SIDE and 3/4. The 3/4 narrows the profile and brings the far legs
          // into view, which is what sells the angle rather than a squash.
          const narrow = T.pose === 'q' ? 0.46 + T.t * 0.54 : 1;
          c.scale(-T.dir * narrow, 1);
          if (T.pose === 'q') { legPair(-20, 1.1, 0.66); legPair(18, 3.4, 0.66); }
          legPair(-24, 0, 1); legPair(-11, 2.2, 1); legPair(12, 1.1, 1); legPair(25, 3.4, 1);
          c.fillStyle = ramp(c, MAT.ceramic, -20, -22, 24, 12);
          rr(c, -26, -20, 52, 30, 9); c.fill();
          occl(c, 0, 10, 26, 7, 0.45);
          c.fillStyle = ramp(c, MAT.bronze, -26, -6, 26, 2);
          c.fillRect(-26, -6, 52, 5);
          c.fillStyle = ramp(c, MAT.ceramic, -14, -30, 16, -14, 0.95);
          rr(c, -16, -30, 32, 14, 5); c.fill();
          occl(c, 0, -16, 18, 4, 0.4);
          wear(c, [[-22, -14, 4], [17, 2, 3], [-6, -26, 3]]);
          c.strokeStyle = 'rgba(40,44,50,0.45)'; c.lineWidth = 1;
          c.beginPath(); c.moveTo(-20, -12); c.lineTo(20, -12); c.stroke();
          stacks(8);
          c.save(); c.translate(-30, 2); c.rotate(this.st === 'bore' ? 0.5 : -0.06);
          c.fillStyle = ramp(c, MAT.bronze, -6, -9, 6, 9);
          c.beginPath(); c.moveTo(-22, 0); c.lineTo(4, -9); c.lineTo(4, 9); c.closePath(); c.fill();
          c.strokeStyle = 'rgba(28,20,10,0.6)'; c.lineWidth = 1.2;
          for (let i = 0; i < 4; i++) {
            const o = ((drill + i * 5.5) % 22) - 22;
            c.beginPath(); c.moveTo(o, -7.5); c.lineTo(o + 8, 7.5); c.stroke();
          }
          c.fillStyle = ramp(c, MAT.steel, 2, -10, 10, 10);
          rr(c, 2, -10, 9, 20, 3); c.fill();
          c.restore();
          occl(c, -24, 4, 9, 5, 0.5);
          drawSensor(c, -13, -12, 5, st8, tt);
          if (p2 || this.overdriveT > 0) { c.save(); c.translate(14, -26); tendrils(c, 5, 26, tt, 1.2, 0.75); c.restore(); }
        }
        break;
      }
      case 'brood': {
        // BROODMOTHER NODE — a coolant regulator for the network's arteries that
        // started incubating instead. Ceramic pressure vessel, bronze manifolds,
        // cyan coolant behind glass, and half-formed mimics in pods beneath it.
        const tt = this.anim, p2 = this.phase === 2;
        const st8 = sensorState(this);
        const puls = 1 + Math.sin(tt * 3) * 0.04;
        // the feed cable it still hangs from
        c.strokeStyle = MAT.steel.dark; c.lineWidth = 6;
        c.beginPath(); c.moveTo(0, -this.h / 2); c.lineTo(0, -cy); c.stroke();
        c.strokeStyle = MAT.bronze.dark; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-2, -this.h / 2); c.lineTo(-2, -cy); c.stroke();
        c.save();
        c.rotate(this.faceVis * -0.07);           // swings on its cable toward you
        c.scale(puls, puls);
        // bronze manifold collar at the top, with outlet stubs
        c.fillStyle = ramp(c, MAT.bronze, -22, -30, 22, -20);
        rr(c, -22, -30, 44, 11, 3); c.fill();
        for (const mx of [-26, -18, 18, 26]) {
          c.fillStyle = ramp(c, MAT.bronze, mx - 3, -28, mx + 3, -20);
          c.fillRect(mx - 3, -28, 6, 9);
        }
        occl(c, 0, -19, 22, 4, 0.5);
        // the ceramic vessel
        c.fillStyle = ramp(c, MAT.ceramic, -20, -22, 22, 16);
        c.beginPath();
        c.moveTo(-24, -20); c.lineTo(24, -20);
        c.bezierCurveTo(30, 0, 24, 16, 14, 20);
        c.lineTo(-14, 20);
        c.bezierCurveTo(-24, 16, -30, 0, -24, -20);
        c.closePath(); c.fill();
        wear(c, [[-20, -8, 5], [17, 4, 4], [-6, 14, 3]]);
        // coolant window: cyan fluid with a moving level line
        c.save();
        c.fillStyle = MAT.cyan.deep;
        rr(c, -13, -13, 26, 24, 4); c.fill();
        const lvl = -6 + Math.sin(tt * 1.6) * 2.4;
        const cg2 = c.createLinearGradient(0, lvl, 0, 11);
        cg2.addColorStop(0, MAT.cyan.lit); cg2.addColorStop(1, MAT.cyan.dark);
        c.globalAlpha = 0.85; c.shadowColor = MAT.cyan.mid; c.shadowBlur = 10;
        c.fillStyle = cg2; rr(c, -12, lvl, 24, 11 - lvl, 3); c.fill();
        c.shadowBlur = 0; c.globalAlpha = 1;
        c.strokeStyle = 'rgba(240,251,255,0.5)'; c.lineWidth = 1;
        rr(c, -13, -13, 26, 24, 4); c.stroke();
        c.restore();
        occl(c, 0, -13, 13, 3, 0.4);
        // incubation pods hanging underneath, each with a half-formed mimic
        for (const [bx, bp] of [[-16, 0], [0, 1.7], [16, 3.4]]) {
          const sw = Math.sin(tt * 1.3 + bp) * 0.10;
          c.save(); c.translate(bx, 19); c.rotate(sw);
          c.strokeStyle = MAT.steel.mid; c.lineWidth = 1.4;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 5); c.stroke();
          c.save(); c.globalAlpha = 0.6;
          c.fillStyle = ramp(c, MAT.frost, -7, 5, 7, 22);
          c.beginPath(); c.ellipse(0, 13, 7, 9, 0, 0, 7); c.fill();
          c.restore();
          // the thing inside, not finished
          c.fillStyle = p2 ? MAT.crimson.dark : MAT.steel.dark;
          c.beginPath(); c.ellipse(0, 14, 3.4, 4.4, sw, 0, 7); c.fill();
          c.fillStyle = p2 ? MAT.crimson.mid : MAT.cyan.dark;
          c.beginPath(); c.arc(-1.1, 12.6, 1.1, 0, 7); c.fill();
          c.strokeStyle = 'rgba(240,251,255,0.45)'; c.lineWidth = 0.8;
          c.beginPath(); c.ellipse(0, 13, 7, 9, 0, 0, 7); c.stroke();
          c.restore();
        }
        // coolant dripping from the hem
        for (let i = 0; i < 3; i++) {
          const dy = ((tt * 34 + i * 17) % 26);
          c.globalAlpha = 1 - dy / 26;
          c.fillStyle = MAT.cyan.mid;
          c.beginPath(); c.ellipse(-9 + i * 9, 20 + dy, 1.2, 2.2, 0, 0, 7); c.fill();
        }
        c.globalAlpha = 1;
        drawSensor(c, 0, -24, 5, st8, tt);
        c.restore();
        if (p2 || this.overdriveT > 0) {
          c.save(); c.translate(-20, 6); tendrils(c, 4, 22, tt, 0.9, 0.7); c.restore();
          c.save(); c.translate(20, 6); tendrils(c, 4, 22, tt, 3.4, 0.7); c.restore();
        }
        break;
      }
      case 'atlas': {
        // FURNACE CHOIR — a smelting array that sings. A bronze ring frame of
        // ceramic bells around an open furnace core, molten metal in the slot.
        const tt = this.anim;
        const singing = this.st === 'hymn' || !!this.hymn;
        const heat = singing ? 1 : (this.phase === 2 ? 0.7 : 0.45);
        const st8 = sensorState(this);
        c.rotate(this.faceVis * -0.05);           // leans toward its target
        c.fillStyle = ramp(c, MAT.steel, -26, 24, 26, 37);
        c.beginPath(); c.moveTo(-26, 37); c.lineTo(-18, 22); c.lineTo(18, 22); c.lineTo(26, 37); c.closePath(); c.fill();
        occl(c, 0, 36, 26, 5, 0.55);
        for (const px2 of [-13, 13]) {
          c.fillStyle = ramp(c, MAT.bronze, px2 - 3, 4, px2 + 3, 24);
          c.fillRect(px2 - 3, 4, 6, 20);
        }
        // the column is ceramic and stays ceramic: heat lives in the slot only, so
        // the piece keeps a light-mid-dark structure instead of glowing all over
        c.fillStyle = ramp(c, MAT.ceramic, -11, -30, 9, 22, 0.8);
        rr(c, -10, -30, 20, 54, 4); c.fill();
        c.fillStyle = 'rgba(28,26,22,0.5)';                 // shadowed right flank
        rr(c, 3, -29, 7, 52, 3); c.fill();
        c.save();
        c.fillStyle = '#150a04'; c.fillRect(-5.5, -26, 11, 46);   // cold cavity
        const mg = c.createLinearGradient(0, -26, 0, 20);
        mg.addColorStop(0, MAT.molten.mid); mg.addColorStop(0.45, MAT.molten.lit);
        mg.addColorStop(1, MAT.molten.dark);
        c.globalAlpha = 0.5 + heat * 0.35 + Math.sin(tt * 6) * 0.05;
        c.shadowColor = MAT.molten.mid; c.shadowBlur = 8 + heat * 14;
        c.fillStyle = mg; c.fillRect(-3.4, -24, 6.8, 42);
        c.restore(); c.shadowBlur = 0;
        c.strokeStyle = 'rgba(20,14,8,0.7)'; c.lineWidth = 1.4;   // slot lip
        c.strokeRect(-5.5, -26, 11, 46);
        c.fillStyle = ramp(c, MAT.bronze, -11, -4, 11, 3);        // waist band
        c.fillRect(-11, -4, 22, 5);
        occl(c, 0, 1, 11, 3, 0.45);
        wear(c, [[-9, -6, 4], [6, 10, 3]]);
        c.strokeStyle = ramp(c, MAT.bronze, -30, -34, 30, -26); c.lineWidth = 4;
        c.beginPath(); c.ellipse(0, -30, 29, 7, 0, 0, 7); c.stroke();
        c.strokeStyle = MAT.bronze.lit; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(0, -31, 29, 7, 0, Math.PI, Math.PI * 2); c.stroke();
        for (const [bx, bp] of [[-24, 0], [-13, 1.1], [0, 2.2], [13, 3.3], [24, 4.4]]) {
          const swing = Math.sin(tt * (singing ? 7 : 1.7) + bp) * (singing ? 0.30 : 0.10);
          c.save(); c.translate(bx, -30 + Math.abs(bx) * 0.12); c.rotate(swing);
          c.strokeStyle = MAT.bronze.dark; c.lineWidth = 1.4;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 9); c.stroke();
          for (let k = 2; k < 9; k += 3) { c.fillStyle = MAT.bronze.mid; c.fillRect(-1.2, k, 2.4, 1.6); }
          c.fillStyle = ramp(c, MAT.ceramic, -6, 8, 6, 24, 0.95);
          c.beginPath();
          c.moveTo(-3.5, 9); c.lineTo(3.5, 9);
          c.bezierCurveTo(6.5, 15, 7, 20, 7, 22);
          c.lineTo(-7, 22); c.bezierCurveTo(-7, 20, -6.5, 15, -3.5, 9);
          c.closePath(); c.fill();
          c.fillStyle = ramp(c, MAT.bronze, -7, 21, 7, 25);
          c.fillRect(-7.2, 21.5, 14.4, 2.6);
          c.save(); c.globalAlpha = 0.4 + heat * 0.55;
          c.shadowColor = MAT.molten.mid; c.shadowBlur = 8 + heat * 12;
          c.fillStyle = MAT.molten.mid;
          c.beginPath(); c.ellipse(0, 22.5, 5.4, 1.8, 0, 0, 7); c.fill();
          c.restore(); c.shadowBlur = 0;
          occl(c, 0, 9.5, 5, 2, 0.5);
          c.restore();
        }
        drawSensor(c, 0, -36, 5.5, st8, tt);
        if (this.phase === 2 || this.overdriveT > 0) {
          c.save(); c.translate(-22, -22); tendrils(c, 4, 24, tt, 0.4, 0.7); c.restore();
          c.save(); c.translate(22, -22); tendrils(c, 4, 24, tt, 2.9, 0.7); c.restore();
        }
        break;
      }
      case 'zero': {
        // THE ARCHIVIST — a data librarian: a tapering cloak of ceramic panels
        // and frosted glass, a bronze halo, and jointed arms holding book-racks.
        const tt = this.anim, fl = Math.sin(tt * 2.2) * 3;
        const st8 = sensorState(this);
        const look = -this.faceVis;               // it does not walk; it turns to look
        c.translate(0, fl);
        // the cloak is built from vertical fold panels, each with its own light
        // value, so the form turns instead of reading as one flat cone
        const folds = [-3, -2, -1, 0, 1, 2, 3];
        for (const f of folds) {
          const top = f * 2.6, botL = f * 6.6 - 3.4, botR = f * 6.6 + 3.4;
          // panels facing the light are brighter; the far ones fall away
          const k = clamp(0.95 - Math.abs(f + 0.9) * 0.13, 0.42, 0.95);
          c.fillStyle = ramp(c, MAT.ceramic, top - 4, -14, botR, 29, k);
          c.beginPath();
          c.moveTo(top - 1.6, -14);
          c.bezierCurveTo(top - 2.4, 4, botL + 1.2, 18, botL, 29);
          c.lineTo(botR, 29);
          c.bezierCurveTo(botR - 1.2, 18, top + 2.4, 4, top + 1.6, -14);
          c.closePath(); c.fill();
          // the crease line down each fold
          c.strokeStyle = 'rgba(38,36,32,0.45)'; c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(top + 1.6, -13); c.lineTo(botR, 28); c.stroke();
        }
        // hem: a heavier bronze-weighted edge, and the shadow it throws
        c.fillStyle = ramp(c, MAT.bronze, -22, 25, 22, 30, 0.85);
        c.beginPath(); c.moveTo(-23, 25); c.lineTo(23, 25); c.lineTo(21, 30); c.lineTo(-21, 30); c.closePath(); c.fill();
        occl(c, 0, 29, 22, 4, 0.55);
        c.save(); c.globalAlpha = 0.42;
        c.fillStyle = ramp(c, MAT.frost, -5, -10, 5, 26);
        c.beginPath(); c.moveTo(-4, -12); c.lineTo(4, -12); c.lineTo(8, 27); c.lineTo(-8, 27); c.closePath(); c.fill();
        c.restore();
        c.strokeStyle = 'rgba(60,74,84,0.4)'; c.lineWidth = 0.9;
        for (const sx of [-12, 12]) { c.beginPath(); c.moveTo(sx * 0.5, -8); c.lineTo(sx * 1.5, 26); c.stroke(); }
        for (const [side, ay, ph] of [[-1, -8, 0], [1, -8, 1.6], [-1, 2, 3.1], [1, 2, 4.7]]) {
          const sw = Math.sin(tt * 1.5 + ph) * 2.4;
          const reach = 24 + (side === Math.sign(look) ? 5 : -3);   // reaches toward you
          const ex = side * reach, ey = ay + sw;
          c.strokeStyle = MAT.steel.dark; c.lineWidth = 3.2; c.lineCap = 'round';
          c.beginPath(); c.moveTo(side * 7, ay - 2); c.lineTo(side * 16, ay + 2 + sw * 0.5); c.lineTo(ex, ey); c.stroke();
          c.fillStyle = ramp(c, MAT.bronze, side * 15, ay - 2, side * 17, ay + 4);
          c.beginPath(); c.arc(side * 16, ay + 2 + sw * 0.5, 2.2, 0, 7); c.fill();
          c.save(); c.translate(ex, ey); c.rotate(side * 0.2 + sw * 0.04);
          c.fillStyle = ramp(c, MAT.ceramic, -4, -6, 4, 6, 0.9);
          rr(c, -4.5, -6, 9, 12, 1.5); c.fill();
          c.fillStyle = MAT.bronze.mid; c.fillRect(-4.5, -1, 9, 1.6);
          if (st8 === 'locked' || st8 === 'overdrive') {
            c.fillStyle = MAT.crimson.mid; c.shadowColor = MAT.crimson.mid; c.shadowBlur = 7;
            c.fillRect(-3, -4.5, 6, 1.6); c.shadowBlur = 0;
          }
          c.restore();
          occl(c, ex, ey + 7, 5, 2, 0.4);
        }
        c.fillStyle = ramp(c, MAT.steel, -4, -20, 4, -12);
        c.fillRect(-3.5, -20, 7, 9);
        c.save(); c.translate(look * 2.2, 0); c.rotate(look * 0.09);   // head turn
        c.fillStyle = ramp(c, MAT.ceramic, -8, -30, 8, -18);
        rr(c, -8, -30, 16, 14, 5); c.fill();
        occl(c, 0, -17, 8, 3, 0.45);
        drawSensor(c, 0, -23, 4.6, st8, tt);
        c.restore();
        c.save(); c.translate(look * 1.6, -34);
        c.strokeStyle = ramp(c, MAT.bronze, -16, -4, 16, 4); c.lineWidth = 2.6;
        c.beginPath(); c.ellipse(0, 0, 16, 4.5, Math.sin(tt * 0.5) * 0.16, 0, 7); c.stroke();
        c.strokeStyle = MAT.bronze.lit; c.lineWidth = 1;
        c.beginPath(); c.ellipse(0, -0.8, 16, 4.5, Math.sin(tt * 0.5) * 0.16, Math.PI, Math.PI * 2); c.stroke();
        c.restore();
        if (this.phase === 2 || this.overdriveT > 0) {
          c.save(); c.translate(0, -34); tendrils(c, 6, 22, tt, 1.7, 0.8); c.restore();
        }
        break;
      }
      case 'prism': {
        // PRISM PROWLER — the one machine the network never indexed, so the
        // broadcast never found it. It is NOT infected: it is the only boss whose
        // sensor stays cyan, and the only one with no wear and no tendrils. It is
        // still exactly what it was, and that is the point of it.
        const tt = this.anim;
        const hot = this.st === 'beam' || this.st === 'aim';
        // authored head-on: it turns by swinging its gimbal, never by squashing
        c.rotate(this.faceVis * 0.08);
        // bronze gimbal ring, turning on two axes
        c.strokeStyle = ramp(c, MAT.bronze, -22, -14, 22, 14); c.lineWidth = 2.8;
        c.beginPath(); c.ellipse(0, 0, 21, 13, Math.sin(tt * 0.6) * 0.2, 0, 7); c.stroke();
        c.strokeStyle = MAT.bronze.lit; c.lineWidth = 1;
        c.beginPath(); c.ellipse(0, -1, 21, 13, Math.sin(tt * 0.6) * 0.2, Math.PI, Math.PI * 2); c.stroke();
        c.strokeStyle = ramp(c, MAT.bronze, -6, -16, 6, 16); c.lineWidth = 2.2;
        c.beginPath(); c.ellipse(0, 0, 8, 15, Math.cos(tt * 0.45) * 0.25, 0, 7); c.stroke();
        // ceramic housing shells, clean — no chipping on this one
        for (const sx of [-1, 1]) {
          c.fillStyle = ramp(c, MAT.ceramic, sx * 12 - 6, -11, sx * 12 + 6, 9, 0.95);
          c.beginPath();
          c.moveTo(sx * 9, -10); c.lineTo(sx * 22, -6);
          c.lineTo(sx * 22, 6); c.lineTo(sx * 9, 10);
          c.closePath(); c.fill();
          occl(c, sx * 10, 0, 4, 8, 0.4);
        }
        // the faceted crystal core
        const facets = 7, spin = tt * 0.8;
        c.save();
        for (let i = 0; i < facets; i++) {
          const a0 = spin + i / facets * Math.PI * 2, a1 = spin + (i + 1) / facets * Math.PI * 2;
          const k = 0.45 + 0.55 * Math.abs(Math.cos(a0 + 0.6));
          c.fillStyle = ramp(c, MAT.frost, 0, -10, Math.cos(a0) * 10, 10, k);
          c.beginPath(); c.moveTo(0, 0);
          c.lineTo(Math.cos(a0) * 11, Math.sin(a0) * 9);
          c.lineTo(Math.cos(a1) * 11, Math.sin(a1) * 9);
          c.closePath(); c.fill();
        }
        c.restore();
        // refracted light — a fan of thin cyan rays, brighter while it aims
        c.save(); c.globalCompositeOperation = 'lighter';
        c.globalAlpha = hot ? 0.55 : 0.24;
        for (let i = 0; i < 5; i++) {
          const a = spin * 1.6 + i / 5 * Math.PI * 2;
          c.strokeStyle = MAT.cyan.lit; c.lineWidth = 1.1;
          c.beginPath(); c.moveTo(0, 0);
          c.lineTo(Math.cos(a) * (hot ? 34 : 20), Math.sin(a) * (hot ? 26 : 15));
          c.stroke();
        }
        c.restore(); c.globalAlpha = 1;
        // the eye. Cyan, always — it was never corrected.
        drawSensor(c, 0, 0, 4.6, hot ? 'locked' : 'alert', tt, true);   // clean: never catalogued, never corrected
        break;
      }
      case 'mother': {
        // MOTHER-V — not a machine. The broadcast grew a body out of cable and
        // coolant because it finally wanted hands. So it is the inverse of every
        // other boss: crimson tissue first, with fragments of the ceramic machines
        // it absorbed still stuck in it, half-digested.
        const tt = this.anim, p2 = this.phase === 2;
        // outer cable-flesh: overlapping lobes that breathe
        for (let ring = 3; ring >= 1; ring--) {
          const rr3 = 22 + ring * 12 + Math.sin(tt * 1.2 + ring) * 2.5;
          const g2 = c.createRadialGradient(-rr3 * 0.25, -rr3 * 0.3, 2, 0, 0, rr3);
          g2.addColorStop(0, MAT.crimson.dark);
          g2.addColorStop(0.6, 'rgba(60,10,18,0.92)');
          g2.addColorStop(1, 'rgba(28,6,12,0.5)');
          c.fillStyle = g2;
          c.beginPath();
          for (let i = 0; i <= 16; i++) {
            const a = i / 16 * Math.PI * 2;
            const w2 = rr3 * (1 + Math.sin(a * 3 + tt * 0.8 + ring) * 0.10);
            i ? c.lineTo(Math.cos(a) * w2, Math.sin(a) * w2 * 0.92)
              : c.moveTo(Math.cos(a) * w2, Math.sin(a) * w2 * 0.92);
          }
          c.closePath(); c.fill();
        }
        // absorbed machine parts: ceramic plates and a bronze fitting, embedded
        for (const [ax, ay, ar, aw, ah] of [[-34, -16, -0.5, 15, 9], [30, 10, 0.35, 13, 8], [-14, 34, 0.9, 12, 7], [24, -30, -0.2, 11, 6]]) {
          c.save(); c.translate(ax, ay); c.rotate(ar);
          c.fillStyle = ramp(c, MAT.ceramic, -aw, -ah, aw, ah, 0.62);
          rr(c, -aw, -ah, aw * 2, ah * 2, 2); c.fill();
          c.fillStyle = 'rgba(60,10,18,0.55)';               // tissue creeping over
          rr(c, -aw, ah * 0.2, aw * 2, ah * 0.9, 2); c.fill();
          c.strokeStyle = MAT.bronze.dark; c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(-aw, -ah * 0.3); c.lineTo(aw, -ah * 0.3); c.stroke();
          c.restore();
          occl(c, ax, ay + ah, aw, ah * 0.6, 0.45);
        }
        // cable bundles reaching outward — the hands it wanted
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * Math.PI * 2 + tt * 0.22;
          c.save(); c.rotate(a); c.translate(30, 0);
          tendrils(c, 3, 30 + (p2 ? 14 : 0), tt, i * 1.3, 0.8);
          c.restore();
        }
        // the core: a crimson heart with a ring of extracted sensors round it
        const beat = 1 + Math.sin(tt * 4) * (p2 ? 0.14 : 0.07);
        c.save(); c.scale(beat, beat);
        const cg3 = c.createRadialGradient(-4, -5, 1, 0, 0, 22);
        cg3.addColorStop(0, '#fff0f0'); cg3.addColorStop(0.35, MAT.crimson.mid);
        cg3.addColorStop(1, MAT.crimson.deep);
        c.shadowColor = MAT.crimson.mid; c.shadowBlur = 26;
        c.fillStyle = cg3;
        c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill();
        c.shadowBlur = 0;
        c.restore();
        // the eyes of the machines it has taken, orbiting it
        for (let i = 0; i < 6; i++) {
          const a = tt * 0.7 + i / 6 * Math.PI * 2;
          const ox = Math.cos(a) * 30, oy = Math.sin(a) * 24;
          drawSensor(c, ox, oy, 2.8, 'locked', tt + i);
        }
        drawSensor(c, 0, 0, 7, 'overdrive', tt);
        break;
      }
    }
    c.restore();
  }
}
