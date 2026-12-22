// ===========================================================================
// THE HUM'S FIGHTS — the plumbing the three share, and WAXWARD (F3).
//
// Owner, 2026-11-28: the hive's guard bee and the black widow are its two
// mini-bosses, and its sage is the scorpion, VENOMSPIRE, who gives the stinger
// (docs/HUM_BUILD.md, docs/INSECT_KINGDOMS.md). Each runs its own machine end to
// end, as GRAVEHORN and MIREJAW do: Boss.update/draw/die are wrapped here for
// these three kinds only (no shared file is edited but BSTAT), and every number
// a fight is tuned on lives in its own table.
//
// THE LEDGER, as it bears on these three:
//  - beaten by FIGHTING it, on its signature move and its weak point; no move
//    repeated (a recency debt on every deck), no place to hide (WAXWARD walls the
//    arena in; WIDOWLOOM reaches every floor from her roof; VENOMSPIRE comes up
//    under her), never easy, never long.
//  - a body stands ON the ground: every foot is planted by the gait (js/hum-rig.js).
//  - HEARD: every cue is a recording (tools/hum-boss-audio.py; FIGHT_VOICE plays them),
//    never an oscillator; a wind-up's cue CLIMBS (the rise law).
//  - no light, rim or halo round a body: a tell is amber inside the acting part.
//  - the verb is PURIFY: VENOMSPIRE is purified with the blade (js/purification.js);
//    the two mini-bosses are beaten and leave, the Eye's hold on them broken.
// ===========================================================================
const HB_KINDS = { waxward: 1, widowloom: 1, venomspire: 1 };
const HB_STEP = {}, HUM_DRAW = {}, HUM_DOWN = {}, HUM_OPEN = {}, HUM_INIT = {};
// what each one is, for the fight: its hp before the toughness every machine took
// (FOE_HP) and the kingdom's weapon curve (HUM_ATK: the Hum is after the Crystal
// Cache, fought with the joined purifier — fixed here rather than read from
// ZONE_ATK, so the fight does not change if a zone table is retuned elsewhere),
// the scrap it pays and its music.
const HUM_ATK = 1.95;
const HUM_B = {
  waxward:    { hp: 400, scrap: 120, mus: [['mus_eye', 0.6], ['mus_boss', 0.6]] },
  widowloom:  { hp: 400, scrap: 120, mus: [['mus_eye', 0.6], ['mus_boss', 0.6]] },
  venomspire: { hp: 400, scrap: 220, mus: [['mus_prism', 0.62], ['mus_boss', 0.6]] },
};
// THE VOICES — recordings cut by tools/hum-boss-audio.py (assets/CREDITS.md, THE HUM).
// cue -> takes [file, level, rate, (rate it climbs to)], played through FIGHT_VOICE
if (typeof MEDIA_SRC !== 'undefined') Object.assign(MEDIA_SRC.audio, {
  hm_wx_buzz: 'assets/sfx/hum/wx_buzz.ogg', hm_wx_tell: 'assets/sfx/hum/wx_tell.ogg', hm_wx_wing: 'assets/sfx/hum/wx_wing.ogg',
  hm_wx_pass: 'assets/sfx/hum/wx_pass.ogg', hm_wx_wax: 'assets/sfx/hum/wx_wax.ogg', hm_wx_sting: 'assets/sfx/hum/wx_sting.ogg',
  hm_web_snap: 'assets/sfx/hum/web_snap.ogg', hm_web_twang: 'assets/sfx/hum/web_twang.ogg', hm_web_creak: 'assets/sfx/hum/web_creak.ogg',
  hm_wd_hiss: 'assets/sfx/hum/wd_hiss.ogg', hm_wd_hiss2: 'assets/sfx/hum/wd_hiss2.ogg', hm_wd_steps: 'assets/sfx/hum/wd_steps.ogg',
  hm_wd_bite: 'assets/sfx/hum/wd_bite.ogg',
  hm_vs_click: 'assets/sfx/hum/vs_click.ogg', hm_vs_click2: 'assets/sfx/hum/vs_click2.ogg', hm_vs_hiss: 'assets/sfx/hum/vs_hiss.ogg',
  hm_vs_break: 'assets/sfx/hum/vs_break.ogg', hm_vs_stab: 'assets/sfx/hum/vs_stab.ogg', hm_vs_dig: 'assets/sfx/hum/vs_dig.ogg',
  hm_vs_emerge: 'assets/sfx/hum/vs_emerge.ogg', hm_vs_sweep: 'assets/sfx/hum/vs_sweep.ogg', hm_vs_step: 'assets/sfx/hum/vs_step.ogg',
});
const HB_VOICE = {
  // WAXWARD: a big bee's wings and the colony's anger; its mandibles on the wax
  tell_waxward: [['hm_wx_tell', 1.0, 0.86, 1.18]],
  wx_buzz: [['hm_wx_buzz', 0.95, 0.9], ['hm_wx_buzz', 0.95, 0.82]], wx_wing: [['hm_wx_wing', 0.9, 0.86]],
  wx_pass: [['hm_wx_pass', 0.7, 0.9]], wx_wax: [['hm_wx_wax', 0.95, 0.95]], wx_sting: [['hm_wx_sting', 1.0, 1]],
  // the silk
  web_snap: [['hm_web_snap', 0.85, 1], ['hm_web_snap', 0.85, 1.12]], web_twang: [['hm_web_twang', 0.7, 0.9], ['hm_web_twang', 0.7, 1.05]],
  web_creak: [['hm_web_creak', 0.6, 0.95], ['hm_web_creak', 0.6, 1.1]],
  // WIDOWLOOM: a real arthropod's hiss, her feet, her fangs
  tell_widowloom: [['hm_wd_hiss', 1.0, 0.9, 1.12], ['hm_wd_hiss2', 1.0, 0.88, 1.1]],
  wd_hiss: [['hm_wd_hiss2', 1.0, 0.8]], wd_steps: [['hm_wd_steps', 0.55, 0.9], ['hm_wd_steps', 0.55, 1.05]], wd_bite: [['hm_wd_bite', 1.0, 0.95]],
  // VENOMSPIRE: claws and legs clicking, the hiss pitched down to its size, the stinger in stone, the sand
  tell_venomspire: [['hm_vs_hiss', 1.0, 0.86, 1.14], ['hm_vs_click', 1.0, 0.9, 1.15]],
  vs_click: [['hm_vs_click', 0.9, 0.92], ['hm_vs_click2', 0.9, 0.9]], vs_break: [['hm_vs_break', 1.25, 1]],
  vs_stab: [['hm_vs_stab', 1.0, 1]], vs_dig: [['hm_vs_dig', 0.95, 1]], vs_emerge: [['hm_vs_emerge', 1.1, 1]],
  vs_sweep: [['hm_vs_sweep', 0.95, 1]], vs_step: [['hm_vs_step', 0.38, 0.9], ['hm_vs_step', 0.38, 1.08]],
  // a heavy body meeting the floor, a blow ringing off plate: Kenney's recorded impacts, pitched for these bodies
  hm_thud: [['hk_plate_heavy_0', 0.85, 0.7], ['hk_plate_heavy_1', 0.85, 0.72], ['hk_plate_heavy_2', 0.85, 0.68]],
  hm_clink: [['hk_metal_light_0', 0.5, 1.15], ['hk_metal_light_1', 0.5, 1.2], ['hk_metal_light_2', 0.5, 1.1]],
  hm_step: [['hk_plate_light_0', 0.18, 0.8], ['hk_plate_light_1', 0.18, 0.85], ['hk_plate_light_2', 0.18, 0.78]],
};
// each rings in its own material when her blade lands (foeHitSound: 'bosshit_' + kind)
if (typeof HIT_BANK !== 'undefined') Object.assign(HIT_BANK, { bosshit_waxward: ['plate_medium', 0.75], bosshit_widowloom: ['metal_medium', 0.7], bosshit_venomspire: ['plate_heavy', 0.8] });
if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, HB_VOICE);
if (typeof TELL_VOICE !== 'undefined') Object.assign(TELL_VOICE, { waxward: 1, widowloom: 1, venomspire: 1 });
if (typeof SFX_DIP !== 'undefined') Object.assign(SFX_DIP, { vs_break: [1.6, 0.45], wd_hiss: [0.8, 0.6] });
if (typeof RECORDED_TRACKS !== 'undefined') for (const k in HUM_B) RECORDED_TRACKS['boss_' + k] = HUM_B[k].mus;
if (typeof MUS_FALL !== 'undefined') for (const k in HUM_B) MUS_FALL['boss_' + k] = 'boss';
function humVoice(n) { if (typeof sfx === 'function') sfx(n); }

// ---------------------------------------------------------------------------
// THE SHARED MACHINE
function humInit(b) {
  if (b.hum) return b.hum;
  const B = HUM_B[b.kind];
  b.hpMax = Math.round(B.hp * FOE_HP * HUM_ATK * DF().ehp); b.hp = b.hpMax;
  // only a WHOLE blow counts toward the hit-group break: hammering the plate is not pressing an advantage
  b.dazeWhole = true;
  const H = b.hum = { t0: 0, log: [], hpPrev: b.hp, recent: [], moves: {}, flinch: 0, clink: 0, weakT: 0 };
  b.hideAt = (x, y) => humHideAt(b, x, y);
  // the sage is purified with the blade, like every sage before her
  if (b.kind === 'venomspire' && typeof PURIFICATION_KINDS !== 'undefined' && !PURIFICATION_KINDS.includes('venomspire')) PURIFICATION_KINDS.push('venomspire');
  if (HUM_INIT[b.kind]) HUM_INIT[b.kind](b);
  if (typeof mediaAudio === 'function') for (const k in MEDIA_SRC.audio) if (/^hm_/.test(k)) mediaAudio(k);
  return H;
}
function hbSet(b, st, t) {
  b.st = st; b.t = t; b.hum.t0 = t;
  b.hum.moves[st] = (b.hum.moves[st] || 0) + 1;
  const L = b.hum.log; L.push([st, +(G.time || 0).toFixed(2)]); if (L.length > 120) L.shift();
}
function humK(b) { return b.hum.t0 > 0 ? clamp(1 - b.t / b.hum.t0, 0, 1) : 1; }
function humIn(b) { return b.hum.t0 - b.t; }
// A DECK, NOT DICE (boss-patterns §1): weighted, a move just used halves twice
// over for the next two draws (the recency debt), the same move never three in a row
function hbDraw(b, deck) {
  const H = b.hum, R = H.recent;
  let tot = 0; const w = {};
  for (const k in deck) {
    let x = deck[k]; if (!(x > 0)) continue;
    if (R[0] === k) x *= 0.25; if (R[1] === k) x *= 0.5;
    if (R[0] === k && R[1] === k) x = 0;
    w[k] = x; tot += x;
  }
  if (tot <= 0) { const ks = Object.keys(deck).filter(k => deck[k] > 0); if (ks[0]) { R.unshift(ks[0]); R.length = Math.min(R.length, 3); } return ks[0]; }
  let r = Math.random() * tot;
  for (const k in w) { r -= w[k]; if (r <= 0) { R.unshift(k); R.length = Math.min(R.length, 3); return k; } }
  const k = Object.keys(w)[0]; R.unshift(k); return k;
}
// A TURN GOES ROUND THROUGH THE HEAD-ON VIEW: the yaw is set up so the path between its two ends passes
// a quarter turn (the head toward the camera), never the back of the body
function humTurnStart(b, st, dur, face) {
  const H = b.hum, R = H.R, TAU = Math.PI * 2;
  let from = ((R.yaw % TAU) + TAU) % TAU; if (from > Math.PI * 1.5) from -= TAU;
  R.yaw = from; H.yawFrom = from; H.yawTo = face > 0 ? 0 : Math.PI;
  hbSet(b, st, dur);
}
function humTurnStep(b) {
  const H = b.hum, k = humK(b), e = k * k * (3 - 2 * k);
  H.R.yaw = H.yawFrom + (H.yawTo - H.yawFrom) * e;
  if (b.t <= 0) H.R.yaw = H.yawTo;
}
// where she is, from the body's point of view
function humHer(b) {
  const R = b.hum.R, px = player.x + player.w / 2, py = player.y + player.h;
  const dx = px - R.x, face = Math.cos(R.yaw) >= 0 ? 1 : -1;
  return { px, py, dx, ad: Math.abs(dx), face, ahead: Math.sign(dx) === face, side: Math.sign(dx) || face };
}
function hbHurt(b, d, x, src) {
  if (!player || player.dead || (player.iT || 0) > 0 || G.rescue) return false;
  const c0 = player.cores;
  player.hurt(d, x, b.kind + '.' + src, b);
  return player.cores < c0;
}
// THE FLOOR A FIGHT HAS: from x outward along the ground until it rises into a wall (more than a tile and a
// half above the floor here) or the room ends — the room the WORLD builder made, whatever its shape
function humArenaX(x0) {
  const W = G.roomDef.w * TILE;
  if (x0 == null) x0 = W / 2;
  const f0 = humGroundY(x0);
  const walk = (dir) => { let x = x0; for (; x > TILE && x < W - TILE; x += dir * 8) { const g = humGroundY(x); if (f0 - g > TILE * 1.5) break; } return x - dir * 10; };
  return [Math.max(TILE * 1.5, walk(-1)), Math.min(W - TILE * 1.5, walk(1))];
}
// WHERE A BLOW LANDS DECIDES IT (types.js dealDmg reads hideAt)
function humHideAt(b, x, y) {
  const f = HUM_OPEN[b.kind];
  const k = f ? f(b, x, y) : 1;
  const H = b.hum;
  if (k >= 1) H.weakT = 0.3; else if (k > 0) H.clink = 0.2;
  return k;
}
function hbUpdate(b, dt) {
  b.anim += dt; b.hurtT -= dt;
  if (b.meet) return;
  const H = humInit(b);
  humSyncBox(b);
  // THE RITUAL OWNS HER: the purification walks, holds and lights; the body only lies still
  if (G.purification && G.purification.b === b) { b.humBeaten = 1; H.subdued = Math.min(1, (H.subdued || 0) + dt * 2); b.vx = b.vy = 0; return; }
  if (b.dead) {
    if (b.purified || b.tamed) { H.pure = Math.min(1, (H.pure || 0) + dt * 0.6); H.subdued = Math.max(0, (H.subdued || 0) - dt * 0.5); }
    if (HB_STEP[b.kind] && (b.purified || b.tamed)) HB_STEP[b.kind](b, dt, 'pure');
    return;
  }
  if (H.flinch > 0) H.flinch -= dt;
  if (H.clink > 0) H.clink -= dt;
  if (H.weakT > 0) H.weakT -= dt;
  // the warning gets its sound — a recording that climbs (FIGHT_VOICE's rise)
  if (b.st !== b._tellSt) { b._tellSt = b.st; b._tellDur = b.t; if (TELL_ST.test(b.st || '')) sfx(b.tellCue()); }
  // a blow that landed whole: the flinch, the body's own answer
  if (b.hp < H.hpPrev) {
    if (H.weakT > 0) H.flinch = 0.28;
    else if (H.clink > 0) humVoice('hm_clink');
  }
  H.hpPrev = b.hp;
  if (b.dazeCD > 0) b.dazeCD -= dt;
  if (b.dazeWin > 0) b.dazeWin -= dt;
  HB_STEP[b.kind](b, dt);
  // the gauntlet's probe and the HUD read hideK: is a whole blow possible right now, anywhere?
  b.hideK = H.openNow ? 1 : 0.12;
  H.boxX = b.x;
}
// A BOX MOVED FROM OUTSIDE CARRIES THE BODY WITH IT: a staging, a scripted walk or a harness that places
// the body by its box (b.x) moves the rig the same way — root, planted feet and a hanging body alike.
// It only follows a placement; it never advances the body's own time
function humSyncBox(b) {
  const H = b.hum, R = H && H.R;
  if (!R) return;
  if (H.boxX == null) { H.boxX = b.x; return; }
  const d = b.x - H.boxX;
  if (!d) return;
  R.x += d; if (R.bx != null) R.bx += d;
  for (const L of (R.legs || [])) if (L.fx != null) { L.fx += d; L.sx0 += d; L.tx += d; }
  H.boxX = b.x;
}
// hidden, a body is no wall and no target (VENOMSPIRE under the sand, WIDOWLOOM up in the dark)
function humHidden(b) { return !!(b && b.hum && b.hum.hidden); }

(function humHook() {
  if (typeof Boss === 'undefined') return;
  const U = Boss.prototype.update, D = Boss.prototype.draw, X = Boss.prototype.die;
  Boss.prototype.update = function (dt) {
    if (HB_KINDS[this.kind] && !(typeof isHero === 'function' && isHero())) { try { hbUpdate(this, dt); } catch (e) { if (!this._humErr) { this._humErr = 1; console.error(e); } } return; }
    return U.call(this, dt);
  };
  // (tests/artbible.cjs reads the states a boss can be in out of this function's source: the wrapper
  // shows the machine it wraps as well as its own, so wrapping hides nothing from that measure)
  { const W = Boss.prototype.update; W.toString = () => Function.prototype.toString.call(W) + '\n' + U.toString(); }
  Boss.prototype.draw = function (c) {
    if (HB_KINDS[this.kind] && !(typeof isHero === 'function' && isHero())) {
      // (a body is set up the first time it is seen, even before its first step: a room shown on its entry beat)
      if (!this.hum) humInit(this);
      if (!this.hum || !this.hum.R) return;
      humSyncBox(this);
      if (this.dead && !this.purified && !this.tamed) return;
      c.save(); try { HUM_DRAW[this.kind](c, this); } catch (e) { if (!this._humDErr) { this._humDErr = 1; console.error(e); } } c.restore();
      return;
    }
    return D.call(this, c);
  };
  Boss.prototype.die = function () {
    if (HB_KINDS[this.kind] && HUM_DOWN[this.kind] && !(typeof isHero === 'function' && isHero())) { if (!this.dead) HUM_DOWN[this.kind](this); return; }
    return X.apply(this, arguments);
  };
})();
(function humHook2() {
  // a body under the sand or up in the dark is no wall and no target
  if (typeof bodySolid === 'function') { const bs = bodySolid; bodySolid = function (e) { if (humHidden(e) || (e && e.hum && e.hum.noWall)) return false; return bs.apply(this, arguments); }; }
  if (typeof nfHidden === 'function') { const nh = nfHidden; nfHidden = function (b) { if (humHidden(b)) return true; return nh.apply(this, arguments); }; }
  // THE REWARDS (G.onBossDead): the seals, the agent's name, the stinger
  const obd = G.onBossDead;
  G.onBossDead = function (kind) {
    if (!HB_KINDS[kind] || (typeof isHero === 'function' && isHero())) return obd.apply(this, arguments);
    const f = this.save.flags;
    f['boss' + kind.charAt(0).toUpperCase() + kind.slice(1)] = 1;
    if (typeof invAdd === 'function') invAdd('batt');
    if (kind === 'waxward') { f.humSeal1 = 1; showItem(t('hum_seal1'), t('hum_seal1d')); }
    else if (kind === 'widowloom') { f.humSeal2 = 1; showItem(t('hum_seal2'), t('hum_seal2d')); }
    else if (kind === 'venomspire') { f.stinger = 1; showItem(t('hum_stinger'), t('hum_stingerd')); }
    if (typeof setMusic === 'function') setMusic(G.roomDef ? (G.roomDef.mus || G.roomDef.zone) : 'X');
    if (typeof persist === 'function') persist();
  };
})();
// a mini-boss beaten: it goes down, gets up broken, and leaves; the room is hers
function humGone(b) {
  if (b.dead) return;
  b.dead = true; b.hp = 0;
  if (typeof G.dropScrap === 'function') G.dropScrap(b.hum.R.x, b.hum.R.gy - 60, HUM_B[b.kind].scrap);
  G.onBossDead(b.kind);
}

// ===========================================================================
// WAXWARD — the guard bee (F3). Real guard bees stand at the hive's mouth and
// plug it with their own heads; they build with wax they secrete from glands
// under the abdomen and shape with the mandibles.
//
// THE SIGNATURE, THE SEALING: it RAMS the length of the floor, wings roaring,
// and where the ram ends it sets its head to the end of the hall and BUILDS: a
// wall of wax rises in front of its mandibles and shuts that end of the arena.
// Three walls, and the floor is half of what it was. No place to hide, by
// construction: the corners are the first thing it takes.
// THE WEAK POINT: building, it has its back to her and the wax glands on its
// abdomen are open (they part, pale and warm). Blows to the front ring off its
// plated head. Greed is answered: stay at its back too long and the abdomen
// curls under and it stings backwards.
// PHASE TWO (at half): the ALARM — it lifts on its wings over her, hangs, and
// drops; spent from the drop it lies open for a breath.
//
// Sentences (boss-patterns §2):
//   "ramwarn -> ram -> seal (her opening at its back) -> [stingwarn -> sting] -> turn"
//   "buttwarn -> butt"                       (she is in its face: no opening)
//   "stingwarn -> sting -> stingspent"       (she is at its back: the spent sting is open)
//   "liftwarn -> hover -> slamwarn -> slam -> slamspent"   (phase two: open after the drop)
// Every tell is >= 450 ms (her reaction is 250); no tell shrinks in phase two.
// ===========================================================================
const WX = {
  S: 1.3,                         // the body's scale over the units below: ~250 px tail to mandibles
  walk: 120, ram: 600, ramWarn: 0.75, skid: 0.32,
  seal: 1.75, sealOpenFrom: 0.15, stingAt: 0.95,       // the sting comes this far into a seal if she is at its back
  wallH: 300, wallW: 46, walls: 3, shut: 0.17,          // each wall shuts this share of the floor
  buttWarn: 0.5, butt: 0.2, buttReach: 120, buttSpent: 0.4,
  stingWarn: 0.48, sting: 0.18, stingReach: 118, stingSpent: 0.62,
  turn: 0.55, notice: 0.9, decide: [0.75, 1.05], decide2: [0.6, 0.85],
  liftWarn: 0.7, hover: 0.55, slamWarn: 0.5, slam: 0.32, slamSpent: 1.0, hoverH: 210,
  backoff: 1.0,
  stuck: 0.95, dazeT: 1.7, buzzWarn: 0.4, buzz: 0.2, buzzSpent: 0.55, wave: 380, waveT: 0.85, stingAt2: 0.72,
};
// the bee's plates, in body units (x forward from the thorax, y up from the ground, z toward the camera)
const WX_LEGS = [
  // tripod gait: front and hind of the near side with the middle of the far side, then the rest
  { hx: 14, hy: 40, hz: 12, reach: 30, spread: 12, group: 0, l1: 30, l2: 36 },
  { hx: 4, hy: 38, hz: 12, reach: 0, spread: 14, group: 1, l1: 30, l2: 36 },
  { hx: -6, hy: 38, hz: 12, reach: -30, spread: 12, group: 0, l1: 33, l2: 42 },
  { hx: 14, hy: 40, hz: -12, reach: 30, spread: 12, group: 1, l1: 30, l2: 36 },
  { hx: 4, hy: 38, hz: -12, reach: 0, spread: 14, group: 0, l1: 30, l2: 36 },
  { hx: -6, hy: 38, hz: -12, reach: -30, spread: 12, group: 1, l1: 33, l2: 42 },
];
const WX_COL = {
  plate: [[70, 58, 36], [26, 20, 14], [150, 128, 84]],     // the dark armoured plate
  gold: [178, 104, 30],                                     // the bands: a deep ochre, so the warning's amber stays the warning's
  eye: [[34, 30, 40], [10, 8, 14], [96, 92, 120]],
  leg: 'rgb(38,30,22)', legFar: 'rgb(24,19,14)', joint: 'rgb(86,70,44)',
  gland: [[236, 214, 150], [150, 120, 60], [255, 244, 200]],
};
HUM_INIT.waxward = function (b) {
  const S = WX.S, R = { x: b.cx(), gy: humGroundY(b.cx(), b.y + b.h), yaw: Math.PI, vx: 0, lift: 0, pitch: 0, legSpan: 60 * S };
  humGaitInit(R, WX_LEGS.map(L => Object.assign({}, L, { hx: L.hx * S, hy: L.hy * S, hz: L.hz * S, reach: L.reach * S, spread: L.spread * S, l1: L.l1 * S, l2: L.l2 * S })), 46 * S);
  humGaitStep(R, 0, { snap: 1 });
  const H = b.hum; H.R = R;
  H.P = { head: 0, curl: 0, wing: 0, beat: 0, gland: 0, tell: 0, mand: 0 };
  H.walls = []; H.wallN = 0; H.face = -1; H.yawTo = Math.PI;
  const a = humArenaX(R.x); H.L0 = a[0]; H.R0 = a[1]; H.F0 = a[1] - a[0];
  if (b.st === 'dorm') b.t = 1;   // (the constructor leaves it dormant; a body already set in a state keeps it)
  wxBox(b);                        // (its box is its body from the first frame it is seen)
};
function wxBounds(b) {
  const H = b.hum; let L = H.L0, R = H.R0;
  for (const w of H.walls) { if (w.side < 0) L = Math.max(L, w.x + WX.wallW / 2); else R = Math.min(R, w.x - WX.wallW / 2); }
  return [L, R];
}
function wxFace(b) { return Math.cos(b.hum.R.yaw) >= 0 ? 1 : -1; }
function wxBox(b) {
  const R = b.hum.R, f = wxFace(b), S = WX.S;
  b.w = 190 * S * 0.82; b.h = 78 * S;
  b.x = R.x + f * (-12 * S) - b.w / 2; b.y = R.gy - R.lift - b.h;
}
// the open parts, where a blow lands whole
HUM_OPEN.waxward = function (b, x, y) {
  const H = b.hum, st = b.st, R = H.R, f = wxFace(b), S = WX.S;
  if (st === 'dorm' || st === 'down' || st === 'leave') return st === 'down' ? 1 : 0.12;
  if (st === 'daze' || st === 'slamspent') return 1;
  const local = (x - R.x) * f;
  const back = local < -18 * S;
  const glands = st === 'seal' || st === 'stuck' || st === 'stingspent';
  if (glands && back) return 1;
  if (back) return 0.15;                 // the abdomen's back plates turn a blow
  if (local > 30 * S) return 0.05;       // the plated head: it rings off
  return 0.1;
};
function wxOpenNow(b) { const st = b.st; return st === 'seal' || st === 'stuck' || st === 'stingspent' || st === 'daze' || st === 'slamspent' || st === 'down'; }
HUM_DOWN.waxward = function (b) {
  const H = humInit(b);
  if (b.st === 'down' || b.st === 'leave') { b.hp = Math.max(1, b.hp); return; }
  b.hp = 1; b.humBeaten = 1; H.R.lift = 0;
  hbSet(b, 'down', 2.2); humVoice('wx_wing');
  cam.shake = Math.max(cam.shake, 8); G.hitStop = Math.max(G.hitStop || 0, 0.14);
};
HB_STEP.waxward = function (b, dt, pure) {
  const H = b.hum, R = H.R, P = H.P, S = WX.S, p2 = b.phase === 2;
  if (pure) return;
  const her = humHer(b), f = wxFace(b);
  const [BL, BR] = wxBounds(b);
  let vx = 0;
  const want = { head: 0, curl: 0, wing: 0, beat: 0, gland: 0, tell: 0, mand: 0.2 };
  const decide = () => { const d = p2 ? WX.decide2 : WX.decide; hbSet(b, 'idle', rnd(d[0], d[1])); };
  if (!p2 && b.hp <= b.hpMax / 2 && /^(idle|walk|turn)$/.test(b.st)) {
    b.phase = 2; humVoice('wx_buzz'); hbSet(b, 'liftwarn', WX.liftWarn); H.forceLift = 1;
  }
  if (b.dazeReq && /^(idle|walk|turn|buttspent|stingspent|stuck)$/.test(b.st)) { b.dazeReq = false; b.dazeCD = 6; hbSet(b, 'daze', WX.dazeT); }
  b.t -= dt;
  // A WALL BEGUN IS A WALL: whatever takes the bee out of the sealing (the daze, the alarm, its fall),
  // the wax it laid stands — never a half-built wall left for the rest of the fight
  if (H.wall && !/^(seal|stingwarn|sting|stingspent)$/.test(b.st)) { H.wall.h = 1; H.wall.built = 1; H.wall = null; }
  if (/^(idle|walk|turn|buttspent|stingspent)$/.test(b.st) && Math.abs(her.px - R.x) < 110 * S && her.py < R.gy - 70 * S && her.py > R.gy - 260) hbSet(b, 'buzzwarn', WX.buzzWarn);
  switch (b.st) {
    case 'dorm': {
      // at the hall's far end, head down in the comb: it hears her come in
      want.head = -0.3;
      if (!G.bossEntry && player && (her.ad < 520 || (G.time || 0) > 0)) { H.yawTo = her.dx > 0 ? 0 : Math.PI; hbSet(b, 'notice', WX.notice); humVoice('wx_pass'); }
      break;
    }
    case 'notice': want.wing = 0.6; want.beat = 0.5; want.head = 0.2; if (b.t <= 0) decide(); break;
    case 'idle': case 'walk': {
      // NEUTRAL: it keeps its plated face to her, a little way off, walking on its six legs
      const tf = her.dx > 0 ? 1 : -1;
      if (tf !== f && b.st !== 'turn') { humTurnStart(b, 'turn', WX.turn, tf); break; }
      const goal = her.px - f * 230, d = goal - R.x;
      if (Math.abs(d) > 30) vx = Math.sign(d) * WX.walk;
      if (b.t <= 0) {
        const near = her.ad < 150 && her.ahead;
        const room = (f > 0 ? BR - R.x : R.x - BL) > 240;
        const deck = {
          ram: her.ad < 230 ? 0 : (H.wallN < WX.walls ? 3 : 1.6) * (room ? 1 : 0.3),   // (a ram needs a run at her: closer, it butts)
          butt: near ? 2.6 : her.ad < 230 ? 1.2 : 0.2,
          lift: p2 ? 1.4 : 0,
          // NO ONE MOVE OVER AND OVER (the ledger, row 2; playtest 2026-12-03: "WAXWARD took her
          // from 10 cores in ~10 s"): with her in its face the deck held nothing but the butt, the
          // recency rule zeroed it and the empty deck fell back to... the butt — nine in a row,
          // a core every two seconds against a wall. Once it has butted, it backs off to where a
          // run can start from, face to her, and the fight moves on (tests/fair-hits.cjs)
          back: her.ad < 230 && H.recent[0] === 'butt' ? 2.2 : 0,
        };
        const mv = hbDraw(b, deck);
        if (mv === 'ram') { H.ramDir = f; hbSet(b, 'ramwarn', WX.ramWarn); }
        else if (mv === 'back') hbSet(b, 'backoff', WX.backoff);
        else if (mv === 'butt') hbSet(b, 'buttwarn', WX.buttWarn);
        else hbSet(b, 'liftwarn', WX.liftWarn);
      } else b.st = Math.abs(vx) > 0 ? 'walk' : 'idle';
      break;
    }
    case 'turn': {
      // it turns about its own middle, through the head-on view, its legs stepping round
      humTurnStep(b);
      if (b.t <= 0) decide();
      break;
    }
    case 'ramwarn': {
      // THE TELL: head down, forelegs dug in, the wings thrown up and roaring, the glands warming
      const k = humK(b); want.head = -0.5 * k; want.wing = 1; want.beat = 0.4 + 0.6 * k; want.tell = k; vx = -f * 30 * k;
      if (b.t <= 0) { hbSet(b, 'ram', 3); humVoice('wx_buzz'); H.hitRam = 0; }
      break;
    }
    case 'ram': {
      want.head = -0.5; want.wing = 1; want.beat = 1;
      vx = H.ramDir * WX.ram;
      // where it stops: the end of its floor, or short of it by the share a new wall takes
      const bound = H.ramDir > 0 ? BR : BL, headX = R.x + H.ramDir * 70 * S;
      let stopAt = bound - H.ramDir * 18;
      if (H.wallN < WX.walls) stopAt = bound - H.ramDir * (WX.shut * H.F0);
      // SHE IS NEVER SEALED IN: a wall goes up beyond where she stands, never between her and the rest
      if (H.wallN < WX.walls && Math.sign(her.px - stopAt) === H.ramDir) stopAt = her.px + H.ramDir * 60;
      if (Math.abs(bound - stopAt) < 110 && H.wallN < WX.walls) stopAt = bound - H.ramDir * 18;
      if (!H.hitRam && Math.abs(her.px - (R.x + H.ramDir * 40 * S)) < 95 * S && her.py > R.gy - 80 * S && her.py < R.gy + 20) {
        if (hbHurt(b, 1, R.x, 'ram')) { H.hitRam = 1; cam.shake = Math.max(cam.shake, 9); }
      }
      if ((headX - stopAt) * H.ramDir >= 0 || b.t <= 0) {
        R.x -= H.ramDir * Math.max(0, (headX - stopAt) * H.ramDir);
        const canWall = H.wallN < WX.walls && Math.abs(bound - stopAt) >= 110;
        H.wallX = stopAt + H.ramDir * 14;
        hbSet(b, 'skid', WX.skid); H.thenSeal = canWall;
        cam.shake = Math.max(cam.shake, 5); humVoice('hm_thud');
      }
      break;
    }
    case 'skid': want.head = -0.2; want.wing = 0.6; want.beat = 0.4; vx = H.ramDir * 140 * (b.t / WX.skid);
      if (b.t <= 0) {
        if (H.thenSeal) { H.wall = { x: H.wallX, side: H.ramDir, h: 0, built: 0 }; H.walls.push(H.wall); H.wallN++; hbSet(b, 'seal', WX.seal); humVoice('wx_wax'); H.stung = 0; }
        else { hbSet(b, 'stuck', WX.stuck); humVoice('wx_wax'); }
      }
      break;
    case 'seal': {
      // THE SEALING: its back to her, the wax glands open, the mandibles working the wall up
      const k = humK(b), inS = humIn(b);
      want.head = 0.15 + Math.sin(inS * 14) * 0.08; want.mand = 0.6 + Math.sin(inS * 18) * 0.4; want.gland = inS > WX.sealOpenFrom ? 1 : inS / WX.sealOpenFrom; want.curl = 0.1;
      if (H.wall) { H.wall.h = Math.min(1, k * 1.25); H.wall.built = H.wall.h >= 1 ? 1 : 0; }
      // greed answered: if she is at its back past the sting's moment, the abdomen curls under
      if (!H.stung && inS > (p2 ? WX.stingAt2 : WX.stingAt) && !her.ahead && her.ad < WX.stingReach + 40) { H.stung = 1; H.afterSting = 'seal'; hbSet(b, 'stingwarn', WX.stingWarn); break; }
      if (b.t <= 0) { if (H.wall) { H.wall.h = 1; H.wall.built = 1; } H.wall = null; humTurnStart(b, 'turn', WX.turn, -f); }
      break;
    }
    case 'stuck': {
      // no wall left to build: the ram ends with its head plugged in the comb, glands bare
      want.head = 0.3; want.gland = 1; want.mand = 0.4;
      if (b.t <= 0) humTurnStart(b, 'turn', WX.turn, -f);
      break;
    }
    case 'buttwarn': { const k = humK(b); want.head = 0.5 * k; want.tell = k; want.mand = 1; vx = -f * 40 * k; if (b.t <= 0) { hbSet(b, 'butt', WX.butt); H.hitButt = 0; humVoice('wx_pass'); } break; }
    case 'butt': {
      want.head = -0.45; vx = f * WX.buttReach / WX.butt;
      if (!H.hitButt && Math.abs(her.px - (R.x + f * 92 * S)) < 58 && her.py > R.gy - 60 * S) { if (hbHurt(b, 1, R.x, 'butt')) H.hitButt = 1; }   // the plated head, low: jump it or brace
      if (b.t <= 0) hbSet(b, 'buttspent', WX.buttSpent);
      break;
    }
    case 'buttspent': want.head = -0.2; if (b.t <= 0) decide(); break;
    // GIVING GROUND: it walks backwards on its six legs, plated face still to her, to a run's length
    case 'backoff': {
      want.head = 0.1; want.wing = 0.3;
      const room = f > 0 ? R.x - BL : BR - R.x;
      if (room > 70 * S && her.ad < 300) vx = -f * WX.walk * 1.4;
      if (b.t <= 0 || room <= 70 * S) decide();
      break;
    }
    // HER ON ITS BACK IS NO HIDING PLACE: the wings flare (the tell) and beat down hard — thrown off
    case 'buzzwarn': { const k = humK(b); want.wing = 1; want.beat = 0.3 + 0.7 * k; want.tell = k; if (b.t <= 0) { hbSet(b, 'buzz', WX.buzz); humVoice('wx_wing'); H.hitBuzz = 0; } break; }
    case 'buzz': {
      want.wing = 1.15; want.beat = 1;
      const top = R.gy - 92 * S;
      if (!H.hitBuzz && Math.abs(her.px - R.x) < 120 * S && her.py < top + 30 && her.py > top - 150) { if (hbHurt(b, 1, R.x, 'buzz')) { H.hitBuzz = 1; player.vy = -420; player.vx = (Math.sign(her.px - R.x) || 1) * 380; } }
      if (b.t <= 0) hbSet(b, 'buzzspent', WX.buzzSpent);
      break;
    }
    case 'buzzspent': want.wing = 0.6; want.beat = 0.2; if (b.t <= 0) decide(); break;
    case 'stingwarn': {
      // THE ABDOMEN CURLS UNDER: the sting is coming, backwards
      const k = humK(b); want.curl = 0.4 + 0.6 * k; want.tell = k; want.gland = H.afterSting ? 1 : 0;
      if (b.t <= 0) { hbSet(b, 'sting', WX.sting); humVoice('wx_sting'); H.hitSting = 0; }
      break;
    }
    case 'sting': {
      want.curl = 1.15; want.gland = 0.6;
      if (!H.hitSting && !her.ahead && her.ad < WX.stingReach * 1.15 + 30 && her.py > R.gy - 90 * S) { if (hbHurt(b, 1, R.x - f * 90 * S, 'sting')) H.hitSting = 1; }
      if (b.t <= 0) hbSet(b, 'stingspent', WX.stingSpent);
      break;
    }
    case 'stingspent': want.curl = 0.8; want.gland = 1;
      if (b.t <= 0) { if (H.afterSting === 'seal' && H.wall) { H.wall.h = 1; H.wall.built = 1; H.wall = null; } H.afterSting = null; const tf = her.dx > 0 ? 1 : -1; if (tf !== f) humTurnStart(b, 'turn', WX.turn, tf); else decide(); }
      break;
    // PHASE TWO: THE ALARM — up on its wings, over her, and down
    case 'liftwarn': { const k = humK(b); want.wing = 1; want.beat = 1; want.tell = k; want.curl = 0.3 * k; R.lift = 30 * k * k; if (b.t <= 0) { hbSet(b, 'hover', WX.hover); humVoice('wx_buzz'); } break; }
    case 'hover': {
      want.wing = 1; want.beat = 1; want.curl = 0.3;
      R.lift += (WX.hoverH - R.lift) * Math.min(1, dt * 6);
      const d = her.px - R.x; vx = clamp(d * 3, -420, 420);
      if (b.t <= 0) { H.slamX = her.px; hbSet(b, 'slamwarn', WX.slamWarn); }
      break;
    }
    case 'slamwarn': { const k = humK(b); want.wing = 1; want.beat = 1; want.curl = 0.6 + 0.4 * k; want.tell = k; R.lift = WX.hoverH + 16 * k; break; }
    case 'slam': break;
    case 'slamspent': want.head = -0.4; want.wing = 0.3; if (b.t <= 0) decide(); break;
    case 'daze': want.head = -0.5; want.wing = 0.2; if (b.t <= 0) decide(); break;
    case 'down': want.head = -0.7; want.wing = 0.15; want.beat = 0.2; if (b.t <= 0) { hbSet(b, 'leave', 1.6); } break;
    case 'leave': {
      // broken from the Eye's hold, it backs into the comb it came from and is still
      want.head = -0.3; want.wing = 0.4; want.beat = 0.3;
      vx = -f * 90; b.fade = Math.max(0, b.t / 1.6);
      if (b.t <= 0) humGone(b);
      break;
    }
  }
  if (b.st === 'slamwarn' && b.t <= 0) { hbSet(b, 'slam', WX.slam); }
  if (b.st === 'slam') {
    R.lift = Math.max(0, R.lift - (WX.hoverH + 30) / WX.slam * dt);
    want.curl = 0.6; want.wing = 0.8;
    if (R.lift <= 0) {
      R.lift = 0; hbSet(b, 'slamspent', WX.slamSpent); humVoice('hm_thud'); cam.shake = Math.max(cam.shake, 10);
      if (Math.abs(her.px - R.x) < 120 * S && her.py > R.gy - 50) hbHurt(b, 1, R.x, 'slam');
      // the drop throws a skin of wax out along the floor both ways: jump it
      H.wave = { x0: R.x, l: R.x, r: R.x, t: 0, y: R.gy };
      if (typeof padRumble === 'function') padRumble(0.7, 0.8, 240);
    }
  }
  if (b.st !== 'hover' && b.st !== 'slam' && b.st !== 'slamwarn' && b.st !== 'liftwarn') {
    // standing tall on straightened legs to curl the abdomen under (the sting), crouched when broken
    const stand = /^(stingwarn|sting|stingspent)$/.test(b.st) ? 26 * Math.min(1, P.curl) : /^(down|daze|slamspent|leave)$/.test(b.st) ? -16 : 0;
    R.lift += (stand - R.lift) * Math.min(1, dt * (R.lift > stand + 30 ? 14 : 8));
  }
  // THE WAX WAVE runs both ways along the ground (WX.wave px/s); a body on the ground in its path is struck
  if (H.wave) {
    const w = H.wave; w.t += dt; w.l = w.x0 - WX.wave * w.t; w.r = w.x0 + WX.wave * w.t;
    if (w.t > WX.waveT) H.wave = null;
    else if (player && !player.dead && player.on && (Math.abs(her.px - w.l) < 20 || Math.abs(her.px - w.r) < 20) && Math.abs(her.py - humGroundY(her.px, w.y)) < 14) hbHurt(b, 1, w.x0, 'wave');
  }
  // the body moves; the arena's walls hold it (its own wax holds it too)
  R.vx = vx;
  R.x = clamp(R.x + vx * dt, BL + 60 * S, BR - 60 * S);
  // she stays inside the floor that is left: the wax is a wall to her
  for (const w of H.walls) {
    if (w.h < 0.25) continue;
    const top = R.gy - WX.wallH * w.h;
    if (player.y + player.h <= top + 6) continue;
    const half = WX.wallW / 2 + player.w / 2;
    if (Math.abs(player.x + player.w / 2 - w.x) < half) {
      const side = -w.side;                     // the open floor is on the bee's side
      player.x = w.x + side * half - player.w / 2; if (Math.sign(player.vx) === -side) player.vx = 0;
    }
  }
  // the pose eases toward the move's own numbers (simulation; the draw only reads it)
  const ek = Math.min(1, dt * 12);
  for (const k in want) P[k] += (want[k] - P[k]) * (k === 'beat' ? Math.min(1, dt * 20) : ek);
  P.flap = (P.flap || 0) + dt * (8 + 34 * P.beat);
  R.air = /^(liftwarn|hover|slamwarn|slam)$/.test(b.st) ? Math.max(0, R.lift) : 0;
  const flying = R.air > 6;
  humGaitStep(R, dt, { stepT: Math.abs(vx) > 300 ? 0.07 : 0.13, lift: flying ? 0 : 12, onPlant: () => { if (Math.abs(vx) > 300 && Math.random() < 0.3) humVoice('hm_step'); } });
  H.openNow = wxOpenNow(b);
  b.face = wxFace(b); b.vx = R.vx;
  wxBox(b);
};

// ---------------------------------------------------------------------------
// THE BEE, DRAWN (the stand-in; HUM_SHEET.waxward takes over when fired)
function wxDrawWall(c, b, w) {
  const R = b.hum.R, h = WX.wallH * w.h, gy = humGroundY(w.x, R.gy), x = w.x, hw = WX.wallW / 2 + 8;
  if (h < 2) return;
  c.save();
  // a slab of wax, rounded at its crown and swelling at its foot: no right angle anywhere
  const g = c.createLinearGradient(x - hw, 0, x + hw, 0);
  g.addColorStop(0, 'rgb(120,82,28)'); g.addColorStop(0.45, 'rgb(214,158,58)'); g.addColorStop(1, 'rgb(104,70,24)');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - hw - 14, gy + 4);
  c.bezierCurveTo(x - hw - 4, gy - h * 0.2, x - hw, gy - h * 0.8, x - hw * 0.6, gy - h + 10);
  c.quadraticCurveTo(x, gy - h - 12, x + hw * 0.6, gy - h + 10);
  c.bezierCurveTo(x + hw, gy - h * 0.8, x + hw + 4, gy - h * 0.2, x + hw + 14, gy + 4);
  c.closePath(); c.fill();
  // the comb in it: hexagonal cells pressed into the wax, darker inside it
  c.save(); c.clip();
  c.fillStyle = 'rgba(70,44,12,0.35)';
  for (let yy = gy - 10; yy > gy - h; yy -= 15) for (let xx = x - hw; xx < x + hw; xx += 16) {
    const ox = ((Math.round((gy - yy) / 15)) % 2) * 8;
    c.beginPath();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const px = xx + ox + Math.cos(a) * 6, py = yy + Math.sin(a) * 6; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.closePath(); c.fill();
  }
  // still soft at the top while it is being built
  if (!w.built) { c.fillStyle = 'rgba(255,226,150,0.35)'; c.fillRect(x - hw, gy - h, hw * 2, 18); }
  c.restore();
  c.restore();
}
HUM_DRAW.waxward = function (c, b) {
  const H = b.hum, R = H.R, P = H.P, S = WX.S, st = b.st;
  for (const w of H.walls) wxDrawWall(c, b, w);
  if (H.wave) {
    const w = H.wave, al = 1 - w.t / WX.waveT;
    c.save(); c.fillStyle = 'rgba(214,160,62,' + (0.85 * al).toFixed(3) + ')';
    for (const x of [w.l, w.r]) { const gy = humGroundY(x, w.y); c.beginPath(); c.ellipse(x, gy - 4, 16, 9 * al + 3, 0, Math.PI, 0); c.fill(); }
    c.restore();
  }
  if (b.fade != null && b.fade < 1) c.globalAlpha = Math.max(0, b.fade);
  const cosY = Math.cos(R.yaw), dirX = cosY >= 0 ? 1 : -1;
  const pr = (x, y, z) => humProject(R, x, y, z);
  const items = [];
  const curl = P.curl, head = P.head;
  // body points (local)
  const thor = [8 * S, 58 * S], petiole = [-10 * S, 56 * S];
  const abdA = -0.35 - Math.min(1, curl) * 0.9;                                  // the abdomen hangs back from the petiole and curls under
  const abdL = 54 * S, abd = [petiole[0] + Math.cos(Math.PI + abdA) * abdL * 0.55, petiole[1] - Math.sin(Math.PI + abdA) * abdL * 0.55 * -1];
  const abdC = [petiole[0] - Math.cos(abdA) * abdL * 0.55, petiole[1] + Math.sin(abdA) * abdL * 0.55];
  const headC = [36 * S + head * 6 * S, 60 * S - head * 14 * S];
  const tellK = P.tell, gland = P.gland;
  const tilt = (a) => (a) * (cosY >= 0 ? 1 : -1);
  // legs
  const fly = Math.min(1, (R.air || 0) / 40);
  for (const L of R.legs) {
    const hip = pr(L.hx, L.hy, L.hz);
    let foot = humFootScreen(L);
    // in the air the legs hang under it (a flier's feet are on nothing, so nothing is drawn under them)
    if (fly > 0) { const hang = [hip[0] + dirX * L.reach * 0.25, hip[1] + (L.l1 + L.l2) * 0.72]; foot = [foot[0] + (hang[0] - foot[0]) * fly, foot[1] + (hang[1] - foot[1]) * fly]; }
    const knee = humKnee(hip[0], hip[1], foot[0], foot[1], L.l1, L.l2, 1);
    const near = hip[2] >= 0;
    items.push([hip[2] - 1, () => humLeg(c, hip, knee, foot, 3.4 * S * 0.7, 2.6 * S * 0.7, near ? WX_COL.leg : WX_COL.legFar, WX_COL.joint)]);
  }
  // the abdomen (gaster): banded, the glands underneath
  const A = pr(abdC[0], abdC[1], 0);
  items.push([A[2], () => humPart(c, 'waxward', 'abdomen', A[0], A[1], tilt(-abdA) * Math.abs(cosY), 40 * S * Math.max(0.55, Math.abs(cosY)), 30 * S, () => {
    hbPlate(c, A[0], A[1], 40 * S * Math.max(0.62, Math.abs(cosY)), 27 * S, tilt(-abdA) * Math.abs(cosY), WX_COL.plate,
      { bands: 3, stripe: WX_COL.gold, stripes: [-0.55, -0.1, 0.35], shape: 'tear', tell: tellK * 0.0 });
    // the wax glands: four plates on the underside, PALE when they part — the weak point
    if (gland > 0.02) {
      c.save(); c.translate(A[0], A[1]); c.rotate(tilt(-abdA) * Math.abs(cosY));
      for (let i = 0; i < 4; i++) {
        const gx = (-0.5 + i * 0.3) * 40 * S * dirX * -1, gyy = 18 * S;
        hbPlate(c, gx, gyy, 6 * S * (0.6 + 0.4 * gland), 4 * S * gland + 1, 0, WX_COL.gland, { matte: 1, tell: 0.35 + 0.4 * gland, tellK: 0.7 });
      }
      c.restore();
    }
    // the sting: a dark spine at the tip, out when it curls
    const tip = pr(abdC[0] - Math.cos(abdA) * 38 * S, abdC[1] + Math.sin(abdA) * 38 * S - curl * 6 * S, 0);
    if (curl > 0.35) { c.fillStyle = hbMix([30, 24, 18], HUM_TELL_RGB, tellK); c.beginPath(); c.moveTo(tip[0], tip[1]); c.lineTo(tip[0] - dirX * 16 * S * curl, tip[1] + 10 * S * curl); c.lineTo(tip[0] + dirX * 2, tip[1] + 4); c.fill(); }
  })]);
  // the wings: folded back along the abdomen, thrown up and blurred when they beat
  const wingRoot = pr(thor[0] - 4 * S, thor[1] + 18 * S, 0);
  const flapA = Math.sin(P.flap) * 0.5 * P.beat;
  const wingA = dirX > 0 ? Math.PI + 0.12 - P.wing * 1.25 + flapA : -0.12 + P.wing * 1.25 - flapA;
  items.push([-8, () => humWing(c, wingRoot[0], wingRoot[1] - 2, 62 * S, 13 * S, wingA - dirX * 0.18, P.beat, '#b9c7d6')]);
  // the thorax: the ribbed engine of the wings
  const T = pr(thor[0], thor[1], 0);
  items.push([T[2] + 0.5, () => humPart(c, 'waxward', 'thorax', T[0], T[1], 0, 30 * S, 30 * S, () =>
    hbPlate(c, T[0], T[1], 26 * S * Math.max(0.75, Math.abs(cosY)), 24 * S, (R.pitch || 0), WX_COL.plate, { bands: 2 }))]);
  items.push([12, () => humWing(c, wingRoot[0], wingRoot[1], 70 * S, 15 * S, wingA, P.beat, '#cfdbe6')]);
  // the head: compound eye, mandibles, antennae
  const Hd = pr(headC[0], headC[1], 0);
  items.push([Hd[2] + 1, () => humPart(c, 'waxward', 'head', Hd[0], Hd[1], 0, 26 * S, 28 * S, () => {
    const rx = 19 * S * Math.max(0.8, Math.abs(cosY)), ry = 21 * S;
    hbPlate(c, Hd[0], Hd[1], rx, ry, tilt(head * 0.5), WX_COL.plate, { tell: tellK, tellK: 0.9 });
    hbPlate(c, Hd[0] + dirX * 4 * S, Hd[1] - 4 * S, 9 * S * Math.max(0.5, Math.abs(cosY)), 13 * S, tilt(0.3), WX_COL.eye, {});
    // the Eye looks out through it (js/infection-eyes.js): none once it is free of the Eye
    if (typeof infEyeMark === 'function') infEyeMark(c, Hd[0] + dirX * 4 * S, Hd[1] - 4 * S, b, 'eye');
    // the mandibles: two hooked plates that work the wax
    const mx = Hd[0] + dirX * 16 * S, my = Hd[1] + 13 * S, ma = P.mand * 0.5;
    c.fillStyle = hbMix([60, 46, 26], HUM_TELL_RGB, tellK);
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(mx + dirX * 12 * S, my + s * ma * 8 * S + 4 * S, mx + dirX * 4 * S, my + 9 * S + s * ma * 3 * S); c.lineTo(mx - dirX * 2, my + 4); c.fill(); }
    // antennae, elbowed, pointing ahead
    c.strokeStyle = 'rgb(40,32,24)'; c.lineWidth = 2;
    const ax = Hd[0] + dirX * 6 * S, ay = Hd[1] - 16 * S, sw = Math.sin(simNow() * 3) * 2;
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + dirX * 6 * S, ay - 14 * S); c.lineTo(ax + dirX * 22 * S, ay - 12 * S + sw); c.stroke();
  })]);
  humDepthDraw(items);
};

// THE WORDS: the names on the bar, the seals, the stinger (five languages; never in i18n.js)
TEXT_LAYERS.push({
  en: { b_waxward: 'WAXWARD', b_widowloom: 'WIDOWLOOM', b_venomspire: 'VENOMSPIRE',
        hum_seal1: 'Hive Seal I', hum_seal1d: "The hive no longer keeps its own door. The Eye's agent SMOKER does.",
        hum_seal2: 'Hive Seal II', hum_seal2d: 'Her last thread hums one name: SMOKER.',
        hum_stinger: 'The Stinger', hum_stingerd: 'VENOMSPIRE, purified, gives up its stinger. Its venom can be drawn for the blade.' },
  ar: { b_waxward: 'واكسوورد', b_widowloom: 'ويدولوم', b_venomspire: 'فينومسباير',
        hum_seal1: 'ختم الخلية الأول', hum_seal1d: 'لم تعد الخلية تحرس بابها. عميل العين SMOKER يحرسه.',
        hum_seal2: 'ختم الخلية الثاني', hum_seal2d: 'آخر خيوطها يطنّ باسم واحد: سموكر.',
        hum_stinger: 'الإبرة', hum_stingerd: 'فينومسباير، بعد تطهيره، يمنح إبرته. يمكن استخلاص سمّها للنصل.' },
  tr: { b_waxward: 'WAXWARD', b_widowloom: 'WIDOWLOOM', b_venomspire: 'VENOMSPIRE',
        hum_seal1: 'Kovan Mührü I', hum_seal1d: "Kovan artık kendi kapısını korumuyor. Göz'ün ajanı SMOKER koruyor.",
        hum_seal2: 'Kovan Mührü II', hum_seal2d: 'Son ipliği tek bir isim mırıldanıyor: SMOKER.',
        hum_stinger: 'İğne', hum_stingerd: 'Arınan VENOMSPIRE iğnesini bırakıyor. Zehri kılıç için çekilebilir.' },
  zh: { b_waxward: '蜡卫', b_widowloom: '寡织', b_venomspire: '毒尖',
        hum_seal1: '蜂巢封印 I', hum_seal1d: '蜂巢不再守自己的门。守门的是「眼」的特工 SMOKER。',
        hum_seal2: '蜂巢封印 II', hum_seal2d: '她最后一根丝哼着一个名字：SMOKER。',
        hum_stinger: '毒刺', hum_stingerd: '毒尖被净化，交出了它的毒刺。它的毒可以提炼到剑上。' },
  ru: { b_waxward: 'ВОСКОСТРАЖ', b_widowloom: 'ВДОВОТКАЧ', b_venomspire: 'ЯДОШПИЛЬ',
        hum_seal1: 'Печать улья I', hum_seal1d: 'Улей больше не стережёт свою дверь. Её стережёт агент Ока SMOKER.',
        hum_seal2: 'Печать улья II', hum_seal2d: 'Её последняя нить гудит одно имя: SMOKER.',
        hum_stinger: 'Жало', hum_stingerd: 'Очищенный ЯДОШПИЛЬ отдаёт своё жало. Его яд можно перенести на клинок.' },
});
