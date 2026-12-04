// ===========================================================================
// HOARFROST — the ice griffin, the Frozen Archives' mini-boss on the Peaks (D7).
//
// docs/MYTHIC_KINGDOMS.md: "climbs and folds -> the ice dive -> pulls out, wing joints bare (its weak point);
// a fan of ice feathers, talon rake, blizzard wings". docs/CHARACTER_LOGBOOK.md: the head, wings and taloned
// forelegs of a great eagle and the hind body of a lion, frost-white and silver plates, wing feathers ending in
// blades of clear ice. Corrupted by the Eye (purple in its eyes and seams) until she PURIFIES it.
//
// ITS BODY is ChatGPT's fourteen sheets (assets/source/logbook/griffin/sheet_*), cut by tools/hoarfrost-cut.py
// into one strip a move, every cell on one root (its feet), measured per cell into HF_ART (js/hoarfrost-art.js):
// every pose drawn here is a real frame picked by the live state. ITS FOUR EFFECTS are the archived ChatGPT sheets
// keyed by tools/hoarfrost-fx.py (hf_* in js/bossvfx.js): the ice feather (take B, turning END OVER END: one
// frame a 45 degree turn, one way, never rolled along its length), the dive's impact (anchored on the ground),
// the hail gust, the screech (rings travelling out from the beak, in sequence).
//
// THE HIT IS THE DRAWN SHAPE (the ledger: "what looks sharp cuts"): every strike tests her body against the
// MASK of the frame being drawn — the griffin's own cell for the dive, the rake's talons and the beak, the
// effect's own frame for a feather, the impact, a gust and the screech's rings (hfMaskHit). Nothing hurts
// outside a strike.
//
// THE SIGNATURE: THE ICE DIVE. It climbs on its wings over her (air), hangs with its wings spread and folds them
// (the tell; it tracks her and LOCKS at HF.lockAt), dives beak and talons first along a straight line to where
// she was, and the ice bursts where it lands. It pulls out low with its wings flared: THE WING JOINTS ARE BARE —
// its weak point, where the wings meet the body: a blow there lands whole. Everywhere else, and at any other time,
// its frost plates turn a blow (HF.plate). The fling, the rake and the gust leave the joints open for a moment too
// (shorter, the conditional rung); the beak leaves them open only above its back (positional).
//
// SENTENCES (boss-patterns §2), every tell >= 0.5 s and never shortened in phase two:
//   "climb -> hangwarn (the tell, locks) -> dive -> impact -> bare (the opening: the wing joints) -> recover"
//   "flingwarn (wings back) -> fling (3 feathers, 5 in phase two, end over end) -> fspent (joints, short)"
//   "rakewarn (rears) -> rake (both talons down) -> rspent (lands on all fours: joints, short)"
//   "beakwarn (head back) -> beak -> bspent (jerks back: joints only from above)"
//   phase two adds: "screechwarn -> screech (the rings) -> climb -> ... dive"  (the screech is a connector)
//                   "gustwarn (wings up) -> gust (two hail gusts along the floor) -> gspent (joints, short)"
//   greed is answered: four turned blows in HF.greedWin -> hide (a statue of ice: nothing lands) -> burst
//   (hail thrown both ways along the floor). She behind it: it hops round in the air (no turn art yet: the
//   prompt block griffin.sheet.turn waits in docs/logbook/web/griffin_more.md).
// NO MOVE TWICE IN A ROW (hfDraw: the move just thrown has no weight), and the dive is never more than three
// moves away (the cold-dice floor, boss-openings §4).
//
// THE END: the blow that would end it brings it down (the 'end' strip: staggering, buckling, kneeling); she
// PURIFIES it with the blade like the sages (js/purification.js), but it is a mini-boss — no life is paid
// (its brOffer wrapper, hfHook, takes the ritual's answer before the sages' fork). Purified, it rises with its own pale-blue eyes
// (the 'awake' strip's first frames), looks at her and flies off the Peaks. What it gives: the Quill (a piece
// of the Archives) and what it knows of the kingdom's agent, REDACTOR. A purified griffin sheet is queued
// (griffin.sheet.pure) — until then, those nearest real frames.
// ===========================================================================

const HF = {
  K: 0.85,                       // strip px -> world px (the idle body ~170 px tall, ~260 long: a big griffin)
  hp: 200,                       // BSTAT (FOE_HP and the kingdom's weapon curve on top)
  walk: 115, walkBack: 85, pref: [210, 330],
  decide: [0.6, 0.85], decide2: [0.45, 0.65],
  // the ice dive
  climb: 0.7, climb2: 0.55, hangH: 190, hangSide: 210, hang: 0.85, lockAt: 0.6, diveV: 900, diveMin: 0.28,
  impact: 0.6, impactHurt: 0.2, impH: 160, talon: 90, bare: 1.25, bare2: 1.05, recover: 0.32, diveCores: 2,
  // the feathers
  flingWarn: 0.7, fling: 0.25, fspent: 0.75, fOpen: 0.5, nF: 3, nF2: 5, fT: 1.0, fG: 1100, fGap: 58, fSpin: 130, fH: 108,
  // the rake, the beak
  rakeReach: 200, rakeWarn: 0.6, rake: 0.24, rspent: 0.6, rOpen: 0.45, rakeStep: 46,
  beakReach: 165, beakWarn: 0.5, beak: 0.18, bspent: 0.45,
  // phase two
  screechWarn: 0.7, screech: 0.85, screechH: 440, gustWarn: 0.7, gust: 1.05, gspent: 0.65, gOpen: 0.45,
  gustV: 330, gustLife: 1.0, gustH: 200,
  rage: 1.65,
  // greed, the hide and its burst
  greedN: 4, greedWin: 1.6, hideCD: 7, hideIn: 0.45, hideHold: 0.75, burst: 0.32, burstV: 430, burstLife: 0.6,
  // the turn, the daze, the end
  hop: 0.8, hopH: 90, daze: 2.0, down: 1.3, plate: 0.1,
  // the purified griffin leaves
  rise: 0.7, look: 1.4, away: 1.3,
};
// THE STRIPS: move -> media key (8 cells each, HF_ART.moves)
const HF_MOVES = ['idle', 'walk', 'run', 'air', 'awake', 'atk1', 'atk2', 'atk3', 'atk4', 'special1', 'special2', 'hide', 'hurt', 'end'];
const HF_FX = ['hf_ice_feather', 'hf_dive_impact', 'hf_hail_gust', 'hf_screech'];
if (typeof MEDIA_SRC !== 'undefined') {
  for (const m of HF_MOVES) MEDIA_SRC.images['hf_' + m] = HF_ART.moves[m].file;
  Object.assign(MEDIA_SRC.audio, {
    hf_screech0: 'assets/sfx/hoarfrost/hf_screech0.ogg', hf_screech1: 'assets/sfx/hoarfrost/hf_screech1.ogg',
    hf_tell: 'assets/sfx/hoarfrost/hf_tell.ogg', hf_wing0: 'assets/sfx/hoarfrost/hf_wing0.ogg',
    hf_wing1: 'assets/sfx/hoarfrost/hf_wing1.ogg', hf_wing2: 'assets/sfx/hoarfrost/hf_wing2.ogg',
    hf_climb: 'assets/sfx/hoarfrost/hf_climb.ogg', hf_dive: 'assets/sfx/hoarfrost/hf_dive.ogg',
    hf_impact0: 'assets/sfx/hoarfrost/hf_impact0.ogg', hf_impact1: 'assets/sfx/hoarfrost/hf_impact1.ogg',
    hf_fling: 'assets/sfx/hoarfrost/hf_fling.ogg', hf_fhit: 'assets/sfx/hoarfrost/hf_fhit.ogg',
    hf_gust: 'assets/sfx/hoarfrost/hf_gust.ogg', hf_rake: 'assets/sfx/hoarfrost/hf_rake.ogg',
    hf_beak: 'assets/sfx/hoarfrost/hf_beak.ogg', hf_kneel: 'assets/sfx/hoarfrost/hf_kneel.ogg',
    hf_land: 'assets/sfx/hoarfrost/hf_land.ogg',
  });
}
// HEARD over the score, as recordings (FIGHT_VOICE plays them; a wind-up's cue climbs — the rise law)
const HF_VOICE = {
  tell_hoarfrost: [['hf_tell', 1.0, 0.82, 1.12]],
  hf_screech: [['hf_screech0', 1.0, 1], ['hf_screech1', 1.0, 1]],
  hf_wing: [['hf_wing0', 0.7, 1], ['hf_wing1', 0.7, 1], ['hf_wing2', 0.7, 0.95]],
  hf_climb: [['hf_climb', 0.85, 1]], hf_dive: [['hf_dive', 0.9, 1]],
  hf_impact: [['hf_impact0', 1.0, 1], ['hf_impact1', 1.0, 1]],
  hf_fling: [['hf_fling', 0.85, 1]], hf_fhit: [['hf_fhit', 0.6, 1], ['hf_fhit', 0.6, 1.12]],
  hf_gust: [['hf_gust', 0.9, 1], ['hf_gust', 0.9, 0.92]], hf_rake: [['hf_rake', 0.9, 1]], hf_beak: [['hf_beak', 0.9, 1]],
  hf_kneel: [['hf_kneel', 0.9, 1]], hf_land: [['hf_land', 0.7, 1], ['hf_land', 0.7, 0.9]],
};
if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, HF_VOICE);
if (typeof TELL_VOICE !== 'undefined') TELL_VOICE.hoarfrost = 1;
if (typeof SFX_VOICE !== 'undefined') Object.assign(SFX_VOICE, { tell_hoarfrost: 2.2, hf_screech: 1.8, hf_impact: 1.3, hf_dive: 1.2, hf_wing: 1.1, hf_climb: 1.1 });
if (typeof SFX_DIP !== 'undefined') SFX_DIP.hf_screech = [1.2, 0.5];
// each blow rings in its own material: frost-white plate over silver
if (typeof HIT_BANK !== 'undefined') HIT_BANK.bosshit_hoarfrost = ['glass_medium', 0.7];
if (typeof RECORDED_TRACKS !== 'undefined') RECORDED_TRACKS.boss_hoarfrost = [['mus_eye', 0.6], ['mus_boss', 0.6]];
if (typeof MUS_FALL !== 'undefined') MUS_FALL.boss_hoarfrost = 'boss';
if (typeof BSTAT !== 'undefined') BSTAT.hoarfrost = { w: 150, h: 120, hp: HF.hp, dazeAt: 6, dazeSpan: 2.4, zone: 'D', mini: 1 };
if (typeof MAP_BOSSROOM !== 'undefined') MAP_BOSSROOM.D7 = 'Hoarfrost';
if (typeof RELIC_ICONS !== 'undefined') RELIC_ICONS.quill = '✒';
function hfVoice(n) { if (typeof sfx === 'function') sfx(n); }

// ---------------------------------------------------------------------------
// THE DRAWN SHAPE. A mask is rows of hex (bit i = column i, the art facing left), decoded once.
const HF_MASKS = new Map();
function hfMaskGrid(m) {
  let g = HF_MASKS.get(m);
  if (g) return g;
  g = new Uint8Array(m.c * m.r);
  for (let r = 0; r < m.r; r++) {
    const s = m.b[r] || '0';
    for (let j = 0; j < s.length; j++) {
      const v = parseInt(s[s.length - 1 - j], 16);
      for (let q = 0; q < 4; q++) if (v & (1 << q)) { const c = j * 4 + q; if (c < m.c) g[r * m.c + c] = 1; }
    }
  }
  HF_MASKS.set(m, g);
  return g;
}
// is the local point (strip px from the root, the art facing left) inside the drawn shape?
function hfMaskAt(m, lx, ly) {
  const c = Math.floor((lx - m.x) / m.s), r = Math.floor((ly - m.y) / m.s);
  if (c < 0 || r < 0 || c >= m.c || r >= m.r) return false;
  return hfMaskGrid(m)[r * m.c + c] === 1;
}
// does the rect (world) touch the mask drawn at (ox, oy), scale k, mirrored (flip), turned by rot?
// `keep(lx, ly)` narrows it to the striking part (the talons, the beak)
function hfMaskHit(m, ox, oy, k, flip, rot, rect, keep) {
  if (!m || !rect) return false;
  const cs = Math.cos(-rot || 0), sn = Math.sin(-rot || 0);
  const nx = Math.max(2, Math.ceil(rect.w / 8)), ny = Math.max(2, Math.ceil(rect.h / 8));
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    const wx = rect.x + rect.w * i / nx - ox, wy = rect.y + rect.h * j / ny - oy;
    let lx = (wx * cs - wy * sn) / k, ly = (wx * sn + wy * cs) / k;
    if (flip) lx = -lx;
    if (keep && !keep(lx, ly)) continue;
    if (hfMaskAt(m, lx, ly)) return true;
  }
  return false;
}
function hfHerRect() { return player ? { x: player.x, y: player.y, w: player.w, h: player.h } : null; }
function hfCell(move, i) { const M = HF_ART.moves[move]; return M.cells[Math.max(0, Math.min(7, i | 0))]; }
// a point of the cell (strip px from the root) in the world
function hfPt(M, cell, p) {
  const k = HF.K, s = M.face > 0 ? -1 : 1, cs = Math.cos(M.tilt || 0), sn = Math.sin(M.tilt || 0);
  const lx = p[0] * k * s, ly = p[1] * k;
  return [M.x + lx * cs - ly * sn, M.y + lx * sn + ly * cs];
}

// ---------------------------------------------------------------------------
function hfGround(x) {
  if (typeof humGroundY === 'function') return humGroundY(x);
  return G.roomDef ? (G.roomDef.h - 2) * TILE : 480;
}
// THE FLOOR IT FIGHTS ON: the run of solid floor round where it was set down, in from each end by a body's
// half — never over the shaft in the floor (a hole is not ground) nor into a wall
function hfBounds() {
  if (G._hfBounds && G._hfBounds.room === G.roomId) return G._hfBounds.v;
  const g = G.grid, W = G.roomDef.w, row = G.roomDef.h - 2;
  const x0 = Math.floor(((G.boss && G.boss.spawnX) || W * TILE / 2) / TILE) + 2;
  const solid = (tx) => !!(g && g[row] && g[row][tx] === '#');
  let a = Math.min(W - 2, Math.max(1, x0)), z = a;
  while (a > 1 && solid(a - 1)) a--;
  while (z < W - 2 && solid(z + 1)) z++;
  const v = [a * TILE + 110, (z + 1) * TILE - 110];
  G._hfBounds = { room: G.roomId, v };
  return v;
}
function hfInit(b) {
  if (b.hf) return b.hf;
  b.hpMax = Math.round(HF.hp * FOE_HP * (ZONE_ATK.D || 1.6) * DF().ehp); b.hp = b.hpMax;
  b.dazeWhole = true;
  const x = b.x + b.w / 2;
  const M = b.hf = { x, y: hfGround(x), face: -1, tilt: 0, t0: 0, log: [], recent: [], moves: {}, sinceDive: 0,
    feathers: [], gusts: [], screech: null, impact: null, turned: [], picks: [], hpPrev: b.hp, mv: 'idle', cell: 0, trav: 0,
    boxX: null, boxY: null, hitAt: {} };
  b.face = -1; b.faceVis = -1;
  b.hideAt = (bx, by) => hfHideAt(b, bx, by);
  if (typeof PURIFICATION_KINDS !== 'undefined' && !PURIFICATION_KINDS.includes('hoarfrost')) PURIFICATION_KINDS.push('hoarfrost');
  if (typeof mediaAudio === 'function') for (const k in MEDIA_SRC.audio) if (/^hf_/.test(k)) mediaAudio(k);
  if (typeof mediaFetch === 'function') for (const m of HF_MOVES) mediaFetch('hf_' + m, 1);
  if (typeof bossVfxPrefetch === 'function') bossVfxPrefetch(HF_FX.concat(['jfx_ice_break']));
  hfBox(b);
  return M;
}
function hfSet(b, st, t) {
  const M = b.hf;
  b.st = st; b.t = t; M.t0 = t;
  M.moves[st] = (M.moves[st] || 0) + 1;
  const L = M.log; L.push([st, +(M.now || 0).toFixed(2)]); if (L.length > 160) L.shift();
}
function hfK(b) { return b.hf.t0 > 0 ? clamp(1 - b.t / b.hf.t0, 0, 1) : 1; }
function hfIn(b) { return b.hf.t0 - b.t; }
// THE BODY BOX the rest of the game reads (her blows, the camera, the HUD, the wall): the torso of the drawn cell
function hfBox(b) {
  const M = b.hf, c = hfCell(M.mv, M.cell), k = HF.K;
  const com = hfPt(M, c, c.com);
  b.w = Math.round(c.box[2] * k * 0.5); b.h = Math.round(Math.min(c.box[3] * k * 0.66, 150));
  b.x = com[0] - b.w / 2;
  b.y = c.air ? com[1] - b.h / 2 : Math.min(com[1] - b.h * 0.45, M.y - b.h);
  M.boxX = b.x; M.boxY = b.y;
}
// A BOX MOVED FROM OUTSIDE carries the body with it (a harness, the purification's stage, its film)
function hfSyncBox(b) {
  const M = b.hf; if (!M || M.boxX == null) return;
  const dx = b.x - M.boxX, dy = b.y - M.boxY;
  if (!dx && !dy) return;
  M.x += dx; M.y += dy; M.boxX = b.x; M.boxY = b.y;
}
// WHERE A BLOW LANDS DECIDES IT (types.js dealDmg reads hideAt)
function hfOpenNow(b) {
  const st = b.st, M = b.hf, inS = hfIn(b);
  if (st === 'bare' || st === 'daze' || st === 'down') return true;
  if (st === 'fspent') return inS < HF.fOpen;
  if (st === 'rspent') return inS < HF.rOpen;
  if (st === 'gspent') return inS < HF.gOpen;
  if (st === 'bspent') return true;
  return false;
}
function hfHideAt(b, x, y) {
  const M = b.hf; if (!M) return 1;
  const st = b.st;
  if (st === 'down' || st === 'daze') return 1;
  if (st === 'hide' || st === 'dorm' || st === 'pure') return 0;
  if (hfOpenNow(b)) {
    // THE WING JOINTS: where the wings meet the body, the shoulders of the drawn cell
    const c = hfCell(M.mv, M.cell), w = hfPt(M, c, c.wing);
    const near = Math.abs(x - w[0]) < 92 && y < M.y - 46 && y > w[1] - 100;
    // (from above only, as the beak jerks back: the blow must come down on its back)
    const whole = near && (st !== 'bspent' || (player && player.y + player.h < w[1] + 10));
    (M.blows = M.blows || []).push({ st, x: Math.round(x), y: Math.round(y), wx: Math.round(w[0]), wy: Math.round(w[1]), feet: Math.round(M.y), whole });
    if (M.blows.length > 40) M.blows.shift();
    if (whole) { M.weakHit = 0.3; return 1; }
  }
  // (a blow on the plate while its joints are open is a miss of the joints, not greed)
  if (!hfOpenNow(b)) { M.turnedAt = (M.turnedAt || []); M.turnedAt.push(M.now || 0); }
  M.clink = 0.2;
  return HF.plate;
}

// ---------------------------------------------------------------------------
// A DECK, NOT DICE: weighted by where she is; the move just thrown has no weight (never one move twice
// running), the one before it half; the dive comes at least every fourth move (the cold-dice floor)
// (the two dives are one family: neither follows the other)
function hfFam(k) { return k === 'dive2' ? 'dive' : k; }
function hfDraw(b, deck) {
  const M = b.hf, R = M.recent;
  if (M.sinceDive >= 3 && deck.dive > 0 && hfFam(R[0]) !== 'dive') { R.unshift('dive'); R.length = Math.min(R.length, 3); return 'dive'; }
  let tot = 0; const w = {};
  for (const k in deck) {
    let x = deck[k]; if (!(x > 0)) continue;
    if (hfFam(R[0]) === hfFam(k)) x = 0; if (hfFam(R[1]) === hfFam(k)) x *= 0.5;
    if (x > 0) { w[k] = x; tot += x; }
  }
  let pick = null;
  if (tot > 0) { let r = Math.random() * tot; for (const k in w) { r -= w[k]; if (r <= 0) { pick = k; break; } } if (!pick) pick = Object.keys(w)[0]; }
  else pick = hfFam(R[0]) === 'dive' ? 'feather' : 'dive';
  R.unshift(pick); R.length = Math.min(R.length, 3);
  return pick;
}
function hfHer(b) {
  const M = b.hf, px = player.x + player.w / 2, py = player.y + player.h;
  const dx = px - M.x;
  return { px, py, dx, ad: Math.abs(dx), side: Math.sign(dx) || M.face, front: (Math.sign(dx) || M.face) === M.face, up: hfGround(px) - py };
}
function hfHurt(b, d, x, src) {
  if (!player || player.dead || (player.iT || 0) > 0 || G.rescue) return false;
  const c0 = player.cores;
  player.hurt(d, x, 'hoarfrost.' + src, b);
  return player.cores < c0;
}
function hfDecide(b) {
  const M = b.hf, p2 = b.phase === 2, her = hfHer(b);
  if (!her.front) { M.hopFrom = M.x; M.hopTo = clamp(M.x + her.side * 50, ...hfBounds()); hfSet(b, 'hop', HF.hop); hfVoice('hf_wing'); return; }
  const deck = {
    dive: 2.4 + (her.ad > 320 ? 1.4 : 0) + (her.up > 60 ? 2 : 0),
    feather: her.ad > 170 ? 2.2 : 0.3,
    rake: her.ad < HF.rakeReach ? 2.8 : 0,
    // (the beak strikes at its own head height: an answer to her in the air in its face, never to her on the ground)
    beak: her.ad < HF.beakReach && her.up > 30 ? 3.2 : 0,
    gust: p2 && her.ad > 130 && her.ad < 600 ? 1.9 : 0,
    screech: p2 ? (her.ad < 380 ? 1.7 : 0.6) : 0,
    // phase two's own dive: it springs straight back up off the ice into a second hang and dives again — only
    // the second one pulls out bare (a sentence of its own, "dive, dive, bare": the first impact is no opening)
    dive2: p2 ? 1.6 : 0,
  };
  const mv = hfDraw(b, deck);
  M.sinceDive = mv === 'dive' || mv === 'dive2' || mv === 'screech' ? 0 : M.sinceDive + 1;
  M.picks.push(mv); if (M.picks.length > 60) M.picks.shift();
  M.chainN = mv === 'dive2' ? 1 : 0;
  if (mv === 'dive' || mv === 'dive2') { hfClimbBegin(b); }
  else if (mv === 'feather') { hfSet(b, 'flingwarn', HF.flingWarn); }
  else if (mv === 'rake') { hfSet(b, 'rakewarn', HF.rakeWarn); }
  else if (mv === 'beak') { hfSet(b, 'beakwarn', HF.beakWarn); }
  else if (mv === 'gust') { hfSet(b, 'gustwarn', HF.gustWarn); M.gustN = 0; }
  else if (mv === 'screech') { hfSet(b, 'screechwarn', HF.screechWarn); }
}
function hfClimbBegin(b, dur) {
  const M = b.hf, her = hfHer(b), [L, R] = hfBounds();
  const side = Math.sign(M.x - her.px) || -M.face;
  M.from = { x: M.x, y: M.y };
  M.hang = { x: clamp(her.px + side * HF.hangSide, L, R), y: hfGround(M.x) - HF.hangH };
  hfSet(b, 'climb', dur || HF.climb); hfVoice('hf_climb');
}
// THE LOCK: its talons come down on where she stood (the body behind them), never past the floor's end
function hfLockAt(M, px) {
  const [L, R] = hfBounds(), x = clamp(px - M.face * HF.talon, L, R);
  return { x, y: hfGround(x) };
}
function hfIdle(b) { const d = b.phase === 2 ? HF.decide2 : HF.decide; hfSet(b, 'idle', rnd(d[0], d[1])); }

// ---------------------------------------------------------------------------
function hfStep(b, dt) {
  const M = hfInit(b);
  hfSyncBox(b);
  // THE RITUAL OWNS IT: the purification walks her up, holds and lights; the body only kneels
  if (G.purification && G.purification.b === b) { M.face = Math.sign(b.face || M.face) || M.face; return; }
  if (b.dead) return;
  const p2 = b.phase === 2;
  M.now = (M.now || 0) + dt;
  b.t -= dt; b.anim = (b.anim || 0) + dt; if (b.hurtT > 0) b.hurtT -= dt;
  if (M.clink > 0) M.clink -= dt;
  if (M.weakHit > 0) M.weakHit -= dt;
  if (b.dazeCD > 0) b.dazeCD -= dt;
  if (b.dazeWin > 0) b.dazeWin -= dt;
  // the warning gets its sound: its own recorded cry, climbing
  if (b.st !== b._tellSt) { b._tellSt = b.st; b._tellDur = b.t; if (!b.dead && TELL_ST.test(b.st || '')) hfVoice(b.tellCue()); }
  const her = player && !player.dead ? hfHer(b) : null;
  const [BL, BR] = hfBounds();
  // a blow that landed whole: it flinches in its own frost (the hurt strip's recoil)
  if (b.hp < M.hpPrev && M.weakHit > 0) M.flinch = 0.22;
  if (M.flinch > 0) M.flinch -= dt;
  M.hpPrev = b.hp;
  // GREED IS ANSWERED: four blows turned on its plate inside HF.greedWin, and it hides in a statue of ice
  // (once in HF.hideCD; between, greed in its face is met by the talons or the beak at once — never the same
  // answer twice running)
  if (M.turnedAt) M.turnedAt = M.turnedAt.filter(t => M.now - t < HF.greedWin);
  if (M.hideCD > 0) M.hideCD -= dt;
  const neutral = /^(idle|walk)$/.test(b.st);
  if (neutral && M.turnedAt && M.turnedAt.length >= HF.greedN) {
    M.turnedAt = [];
    if (!(M.hideCD > 0) && M.recent[0] !== 'hide') { M.hideCD = HF.hideCD; M.recent.unshift('hide'); M.recent.length = 3; M.picks.push('hide'); hfSet(b, 'hide', HF.hideIn + HF.hideHold); }
    else b.t = 0;                                    // it answers now, from the deck
  }
  // THE BREAK INTO PHASE TWO, at half, out of a moment it is not committed to
  if (!p2 && b.hp <= b.hpMax / 2 && /^(idle|walk|bare|fspent|rspent|bspent|recover)$/.test(b.st)) {
    b.phase = 2; hfSet(b, 'rage', HF.rage); M.screech = null;
  }
  // the hit-group break, taken out of anything it is not committed to
  if (b.dazeReq && /^(idle|walk|bare|fspent|rspent|bspent|gspent|recover|flingwarn|rakewarn|beakwarn)$/.test(b.st)) {
    b.dazeReq = false; b.dazeCD = 6; hfSet(b, 'daze', HF.daze);
  }
  let mv = 'idle', cell = 0;
  const k = hfK(b), inS = hfIn(b);
  switch (b.st) {
    case 'dorm': {
      mv = 'awake'; cell = 0;
      M.y = hfGround(M.x);
      // it wakes when she stands on the Peaks with her own feet (out of the shaft, the staging over)
      if (!G.bossEntry && player && player.on && her && her.ad < 900 && her.px > BL - 110 && her.px < BR + 110) {
        M.face = her.side; hfSet(b, 'wake', 2.3);
      }
      break;
    }
    case 'wake': {
      mv = 'awake'; cell = Math.min(7, Math.floor(k * 8));
      if (cell >= 5 && !M.woke) { M.woke = 1; hfVoice('hf_screech'); hfScreechFx(b, 0.75, false); }
      if (b.t <= 0) { M.woke = 0; hfIdle(b); }
      break;
    }
    case 'idle': case 'walk': {
      if (!her) { mv = 'idle'; cell = Math.floor(b.anim * 7) % 8; break; }
      if (!her.front && b.t > 0.25) b.t = 0.25;          // she slipped behind: it answers soon
      // NEUTRAL: face to her, at its own distance, on its feet
      let v = 0;
      if (her.front) {
        if (her.ad > HF.pref[1]) v = M.face * HF.walk;
        else if (her.ad < HF.pref[0] - 40) v = -M.face * HF.walkBack;
      }
      const nx = clamp(M.x + v * dt, BL, BR); v = (nx - M.x) / Math.max(dt, 1e-4); M.x = nx;
      if (Math.abs(v) > 5) { b.st = 'walk'; mv = 'walk'; M.trav += v * M.face * dt; cell = ((Math.floor(M.trav / 150 * 8) % 8) + 8) % 8; }
      else { b.st = 'idle'; mv = 'idle'; cell = Math.floor(b.anim * 7) % 8; }
      M.y = hfGround(M.x);
      if (b.t <= 0) hfDecide(b);
      break;
    }
    case 'hop': {
      // a griffin turns on its wings: up, round at the top of the hop, down facing her (air strip)
      mv = 'air'; cell = Math.min(7, Math.floor(k * 8));
      M.x = M.hopFrom + (M.hopTo - M.hopFrom) * k;
      M.y = hfGround(M.x) - Math.sin(Math.PI * k) * HF.hopH;
      if (k >= 0.5 && her && !M.hopTurned) { M.hopTurned = 1; M.face = her.side; }
      if (b.t <= 0) { M.hopTurned = 0; M.y = hfGround(M.x); hfVoice('hf_land'); hfIdle(b); b.t = Math.min(b.t, 0.35); }
      break;
    }
    // ---- THE ICE DIVE ----
    case 'climb': {
      mv = 'air'; cell = Math.min(4, Math.floor(k * 5));
      const e = k * k * (3 - 2 * k);
      M.x = M.from.x + (M.hang.x - M.from.x) * e; M.y = M.from.y + (M.hang.y - M.from.y) * e;
      if (her && Math.sign(her.px - M.x) && k > 0.5) M.face = Math.sign(her.px - M.x);
      if (b.t <= 0) { hfSet(b, 'hangwarn', HF.hang); M.lock = null; }
      break;
    }
    case 'hangwarn': {
      // THE TELL: hung over her, wings spread, then folded — it watches where she is until it locks
      mv = 'atk1'; cell = 1 + Math.min(2, Math.floor(k * 3));
      M.y = M.hang.y + Math.sin(inS * 7) * 3;
      if (!M.lock && her) {
        M.face = Math.sign(her.px - M.x) || M.face;
        if (k >= HF.lockAt) M.lock = hfLockAt(M, her.px);
      }
      if (b.t <= 0) {
        if (!M.lock) M.lock = hfLockAt(M, her ? her.px : M.x + M.face * HF.talon);
        M.from = { x: M.x, y: M.y };
        const d = Math.hypot(M.lock.x - M.x, M.lock.y - M.y);
        hfSet(b, 'dive', Math.max(HF.diveMin, d / HF.diveV)); hfVoice('hf_dive'); M.hitAt.dive = 0;
      }
      break;
    }
    case 'dive': {
      mv = 'atk1'; cell = k < 0.45 ? 4 : 5;
      M.x = M.from.x + (M.lock.x - M.from.x) * k; M.y = M.from.y + (M.lock.y - M.from.y) * k;
      // nose along the line it falls on (the art faces left: a dive to the left tips the nose down-left)
      // (canvas turns clockwise: a nose on the left goes down by turning the other way)
      M.tiltWant = M.face * clamp(Math.atan2(M.lock.y - M.from.y, Math.abs(M.lock.x - M.from.x) + 1), 0, 0.55);
      if (her && !M.hitAt.dive) {
        const c = hfCell('atk1', cell);
        if (hfMaskHit(c.mask, M.x, M.y, HF.K, M.face > 0, M.tilt, hfHerRect())) { M.hitAt.dive = 1; hfHurt(b, HF.diveCores, M.x, 'dive'); }
      }
      if (b.t <= 0) {
        M.x = M.lock.x; M.y = M.lock.y; M.tiltWant = 0;
        hfVoice('hf_impact'); cam.shake = Math.max(cam.shake || 0, 9); G.hitStop = Math.max(G.hitStop || 0, 0.06);
        if (typeof padRumble === 'function') padRumble(0.8, 0.7, 260);
        M.impact = { x: M.x + M.face * HF.talon, y: hfGround(M.x + M.face * HF.talon), t: 0, hit: false };
        if (typeof bossVfx === 'function') bossVfx('hf_dive_impact', M.impact.x, M.impact.y, { h: HF.impH, dur: HF.impact });
        if (M.chainN > 0) { M.chainN--; hfClimbBegin(b, HF.climb2); }
        else hfSet(b, 'bare', p2 ? HF.bare2 : HF.bare);
      }
      break;
    }
    case 'bare': {
      // PULLED OUT LOW, WINGS FLARED: the wing joints are bare (the opening, and it looks like one)
      mv = 'atk1'; cell = inS < 0.12 ? 5 : 6;
      M.y = hfGround(M.x);
      if (b.t <= 0) hfSet(b, 'recover', HF.recover);
      break;
    }
    case 'recover': {
      mv = 'atk1'; cell = 7; M.y = hfGround(M.x);
      if (b.t <= 0) hfIdle(b);
      break;
    }
    // ---- THE FEATHERS ----
    case 'flingwarn': {
      mv = 'atk2'; cell = 1 + Math.min(2, Math.floor(k * 3)); M.y = hfGround(M.x);
      if (her) M.aim = { x: her.px, y: player.y + player.h * 0.5 };
      if (b.t <= 0) { hfSet(b, 'fling', HF.fling); hfFling(b); }
      break;
    }
    case 'fling': mv = 'atk2'; cell = 4 + Math.min(1, Math.floor(k * 2)); if (b.t <= 0) hfSet(b, 'fspent', HF.fspent); break;
    case 'fspent': mv = 'atk2'; cell = k < 0.6 ? 6 : 7; if (b.t <= 0) hfIdle(b); break;
    // ---- THE RAKE ----
    case 'rakewarn': {
      mv = 'atk3'; cell = 1 + Math.min(2, Math.floor(k * 3)); M.y = hfGround(M.x);
      if (b.t <= 0) { hfSet(b, 'rake', HF.rake); hfVoice('hf_rake'); M.hitAt.rake = 0; M.rakeFrom = M.x; }
      break;
    }
    case 'rake': {
      mv = 'atk3'; cell = 4 + Math.min(1, Math.floor(k * 2));
      M.x = clamp(M.rakeFrom + M.face * HF.rakeStep * k, BL, BR); M.y = hfGround(M.x);
      if (her && !M.hitAt.rake) {
        const c = hfCell('atk3', cell), fr = c.box[0] + 0.45 * c.box[2];
        if (hfMaskHit(c.mask, M.x, M.y, HF.K, M.face > 0, M.tilt, hfHerRect(), (lx) => lx < fr)) { M.hitAt.rake = 1; hfHurt(b, 1, M.x, 'rake'); }
      }
      if (b.t <= 0) { hfSet(b, 'rspent', HF.rspent); hfVoice('hf_land'); }
      break;
    }
    case 'rspent': mv = 'atk3'; cell = k < 0.7 ? 6 : 7; if (b.t <= 0) hfIdle(b); break;
    // ---- THE BEAK ----
    case 'beakwarn': {
      mv = 'atk4'; cell = 1 + Math.min(2, Math.floor(k * 3)); M.y = hfGround(M.x);
      if (b.t <= 0) { hfSet(b, 'beak', HF.beak); hfVoice('hf_beak'); M.hitAt.beak = 0; }
      break;
    }
    case 'beak': {
      mv = 'atk4'; cell = 4 + Math.min(1, Math.floor(k * 2));
      if (her && !M.hitAt.beak) {
        const c = hfCell('atk4', cell), fr = c.box[0] + 0.32 * c.box[2], up = c.com[1];
        if (hfMaskHit(c.mask, M.x, M.y, HF.K, M.face > 0, M.tilt, hfHerRect(), (lx, ly) => lx < fr && ly < up)) { M.hitAt.beak = 1; hfHurt(b, 1, M.x, 'beak'); }
      }
      if (b.t <= 0) hfSet(b, 'bspent', HF.bspent);
      break;
    }
    case 'bspent': mv = 'atk4'; cell = k < 0.6 ? 6 : 7; if (b.t <= 0) hfIdle(b); break;
    // ---- PHASE TWO: THE SCREECH, THEN THE DIVE ----
    case 'screechwarn': {
      mv = 'special2'; cell = 1 + Math.min(2, Math.floor(k * 3)); M.y = hfGround(M.x);
      if (b.t <= 0) { hfSet(b, 'screech', HF.screech); hfVoice('hf_screech'); hfScreechFx(b, HF.screech, true); }
      break;
    }
    case 'screech': {
      mv = 'special2'; cell = 4 + Math.min(2, Math.floor(k * 3));
      if (b.t <= 0) { M.sinceDive = 0; hfClimbBegin(b); }
      break;
    }
    case 'rage': {
      // the break: struck back on its haunches, then up, wings wide, and it screeches (no blow: the warning)
      M.y = hfGround(M.x);
      if (inS < 0.35) { mv = 'hurt'; cell = Math.min(2, Math.floor(inS / 0.35 * 3)); }
      else { mv = 'special2'; cell = 1 + Math.min(5, Math.floor((inS - 0.35) / (HF.rage - 0.35) * 6)); if (!M.raged) { M.raged = 1; hfVoice('hf_screech'); hfScreechFx(b, 1.0, false); cam.shake = Math.max(cam.shake || 0, 6); } }
      if (b.t <= 0) { M.raged = 0; hfIdle(b); }
      break;
    }
    // ---- PHASE TWO: THE BLIZZARD WINGS ----
    case 'gustwarn': mv = 'special1'; cell = 1 + Math.min(1, Math.floor(k * 2)); M.y = hfGround(M.x); if (b.t <= 0) { hfSet(b, 'gust', HF.gust); M.gustN = 0; } break;
    case 'gust': {
      mv = 'special1'; cell = 3 + Math.min(3, Math.floor(k * 4));
      // two great strokes, a gust of hail along the floor at each, toward where she is
      if ((M.gustN === 0 && k >= 0.05) || (M.gustN === 1 && k >= 0.55)) {
        M.gustN++; hfVoice('hf_gust');
        const dir = her ? (Math.sign(her.px - M.x) || M.face) : M.face;
        const fx = M.x + dir * 120;
        M.gusts.push({ x: fx, y: hfGround(fx), dir, t: 0, life: HF.gustLife, v: HF.gustV, hit: false });
      }
      if (b.t <= 0) hfSet(b, 'gspent', HF.gspent);
      break;
    }
    case 'gspent': mv = 'special1'; cell = 7; if (b.t <= 0) hfIdle(b); break;
    // ---- GREED: THE STATUE, THEN THE BURST ----
    case 'hide': {
      mv = 'hide'; cell = inS < HF.hideIn ? 1 + Math.min(2, Math.floor(inS / HF.hideIn * 3)) : 4 + (Math.floor((inS - HF.hideIn) * 3) % 2);
      M.y = hfGround(M.x);
      if (b.t <= 0) {
        hfSet(b, 'burst', HF.burst); hfVoice('hf_gust');
        for (const dir of [-1, 1]) M.gusts.push({ x: M.x + dir * 60, y: hfGround(M.x + dir * 60), dir, t: 0, life: HF.burstLife, v: HF.burstV, hit: false });
      }
      break;
    }
    case 'burst': mv = 'hide'; cell = 6 + Math.min(1, Math.floor(k * 2)); if (b.t <= 0) hfIdle(b); break;
    case 'daze': mv = 'hurt'; cell = 3 + Math.min(3, Math.floor(k * 4)); M.y = hfGround(M.x); if (b.t <= 0) hfIdle(b); break;
    // ---- THE END ----
    case 'down': {
      mv = 'end'; cell = Math.min(3, Math.floor(k * 4)); M.y = hfGround(M.x);
      if (b.t <= 0 && !M.asked) {
        M.asked = 1;
        // she purifies it with the blade, as she purifies the sages (no blade: the hint, and it fights on)
        const ok = typeof purificationBegin === 'function' && purificationBegin(b);
        if (!G.purification) { M.asked = 0; b.humBeaten = 0; if (ok) { b.hp = Math.max(b.hp, 2); hfIdle(b); } else { b.hp = 1; b.t = 0.5; } }
      }
      break;
    }
    case 'pure': {
      // PURIFIED: it rises with its own pale-blue eyes, looks at her, and flies off the Peaks
      const T1 = HF.rise, T2 = T1 + HF.look;
      if (inS < T1) { mv = 'end'; cell = 4; M.y = hfGround(M.x); }
      else if (inS < T2) { mv = 'awake'; cell = 1 + Math.min(2, Math.floor((inS - T1) / HF.look * 3)); M.y = hfGround(M.x); if (her) M.face = her.side; }
      else {
        const q = clamp((inS - T2) / HF.away, 0, 1);
        if (!M.flew) { M.flew = 1; M.awayFrom = { x: M.x, y: M.y }; hfVoice('hf_climb'); }
        mv = 'air'; cell = 1 + Math.min(3, Math.floor(q * 4));
        M.x = M.awayFrom.x - M.face * 260 * q; M.y = M.awayFrom.y - 420 * q * q;
        b.fade = 1 - clamp((q - 0.45) / 0.55, 0, 1);
      }
      if (b.t <= 0) { b.dead = true; b.fade = 0; }
      break;
    }
  }
  hfFxStep(b, dt);
  hfPose(b, mv, cell);
  // A BODY STANDS ON THE GROUND: pitched to the line under its fore and hind feet, held up only so far that no
  // foot is in the ground (js/game.js groundSeat's rule); in the air it is pitched by its flight alone
  let tw = b.st === 'dive' && M.tiltWant != null ? M.tiltWant : 0;
  const standing = !/^(climb|hangwarn|hop|pure|dive)$/.test(b.st) || (b.st === 'pure' && !M.flew);
  const xa = M.x - 95, xb = M.x + 95, ga = standing ? hfGround(xa) : 0, gb = standing ? hfGround(xb) : 0;
  if (standing) tw = clamp(Math.atan2(gb - ga, xb - xa), -0.22, 0.22);
  M.tilt = (M.tilt || 0) + (tw - (M.tilt || 0)) * Math.min(1, dt * 12);
  // (the feet are set by the pitch it is drawn at, so an easing pitch never sinks a foot)
  if (standing) { const sl = Math.tan(M.tilt); M.y = Math.min(ga - sl * (xa - M.x), gb - sl * (xb - M.x)); }
  b.face = M.face; b.faceVis = M.face;
  hfBox(b);
  b.hideK = hfOpenNow(b) ? 1 : (b.st === 'hide' ? 0 : HF.plate);
}
function hfPose(b, mv, cell) { const M = b.hf; M.mv = mv; M.cell = Math.max(0, Math.min(7, cell | 0)); }

// THE FEATHERS leave the wings flung forward and come down where she stood when the wings went back: a fan
// thrown high, each feather on its own arc to its own spot (HF.fGap apart, the middle one on her), every one
// landing at once (HF.fT) — the read is "out from under it", and a step of the fan's half-width is the answer
function hfFling(b) {
  const M = b.hf, p2 = b.phase === 2, n = p2 ? HF.nF2 : HF.nF;
  const c = hfCell('atk2', 4), o = hfPt(M, c, c.wing);
  const aim = M.aim || { x: M.x + M.face * 300, y: M.y - 18 };
  const T = HF.fT;
  for (let i = 0; i < n; i++) {
    const tx = aim.x + (i - (n - 1) / 2) * HF.fGap, ty = hfGround(tx) - 18;
    const vx = (tx - o[0]) / T, vy = (ty - o[1] - 0.5 * HF.fG * T * T) / T;
    M.feathers.push({ x: o[0], y: o[1], vx, vy, d: i * 18, hit: false });
  }
  hfVoice('hf_fling');
}
// the screech: the rings leave the beak in sequence, the way it faces
function hfScreechFx(b, dur, hurts) {
  const M = b.hf, c = hfCell('special2', 4), o = hfPt(M, c, c.front);
  // (the rings go out along the line from its beak to her, turned down toward the ground she stands on — never up)
  const her = player ? [player.x + player.w / 2, player.y + player.h / 2] : [o[0] + M.face * 200, o[1]];
  const rot = M.face * clamp(Math.atan2(her[1] - o[1], Math.abs(her[0] - o[0]) + 1), 0, 0.6);
  M.screech = { x: o[0], y: o[1], dir: M.face, rot, t: 0, dur, hurts, hit: false };
}
function hfFxCell(name, t, dur) { return clamp(Math.floor(t / dur * 8), 0, 7); }
function hfFxHit(name, cell, x, y, h, flip, rect, rot) {
  const F = HF_ART.fx[name.replace(/^hf_/, '')]; if (!F) return false;
  return hfMaskHit(F.masks[cell], x, y, h / F.ch, flip, rot || 0, rect);
}
function hfFxStep(b, dt) {
  const M = b.hf, rect = player && !player.dead ? hfHerRect() : null;
  // the impact: the ice bursts up where it landed (the first frames, while the spikes stand)
  if (M.impact) {
    const I = M.impact; I.t += dt;
    if (I.t <= HF.impactHurt && rect && !I.hit) {
      const cell = hfFxCell('dive_impact', I.t, HF.impact);
      if (hfFxHit('hf_dive_impact', cell, I.x, I.y, HF.impH, M.face > 0, rect)) { I.hit = true; hfHurt(b, 1, I.x, 'impact'); }
    }
    if (I.t > HF.impact) M.impact = null;
  }
  // the feathers: each turns end over end as it flies (one turn every HF.fSpin px), and breaks on the ice
  for (let i = M.feathers.length - 1; i >= 0; i--) {
    const f = M.feathers[i];
    f.vy += HF.fG * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.d += Math.hypot(f.vx, f.vy) * dt;
    f.cell = Math.floor((f.d / HF.fSpin) * 8) % 8;
    if (rect && !f.hit && hfFxHit('hf_ice_feather', f.cell, f.x, f.y, HF.fH, f.vx < 0, rect)) { f.hit = true; hfHurt(b, 1, f.x, 'feather'); }
    const W = G.roomDef.w * TILE;
    if (f.y >= hfGround(f.x) - 6 || f.x < TILE || f.x > W - TILE || f.hit) {
      if (typeof bossVfx === 'function') bossVfx('jfx_ice_break', f.x, Math.min(f.y, hfGround(f.x) - 6), { h: 96 });
      hfVoice('hf_fhit');
      M.feathers.splice(i, 1);
    }
  }
  // the hail gusts run along the floor
  for (let i = M.gusts.length - 1; i >= 0; i--) {
    const g = M.gusts[i]; g.t += dt; g.x += g.dir * g.v * dt; g.y = hfGround(g.x);
    const cell = hfFxCell('hail_gust', g.t, g.life);
    if (rect && !g.hit && cell >= 1 && cell <= 6 && hfFxHit('hf_hail_gust', cell, g.x, g.y, HF.gustH, g.dir < 0, rect)) {
      g.hit = true; hfHurt(b, 1, g.x - g.dir * 40, 'gust');
    }
    const W = G.roomDef.w * TILE;
    if (g.t >= g.life || g.x < TILE || g.x > W - TILE) M.gusts.splice(i, 1);
  }
  // the screech's rings
  if (M.screech) {
    const S = M.screech; S.t += dt;
    const cell = hfFxCell('screech', S.t, S.dur);
    if (S.hurts && rect && !S.hit && cell >= 1 && cell <= 5 && hfFxHit('hf_screech', cell, S.x, S.y, HF.screechH, S.dir < 0, rect, S.rot)) {
      S.hit = true; hfHurt(b, 1, S.x, 'screech');
    }
    if (S.t >= S.dur) M.screech = null;
  }
}

// ---------------------------------------------------------------------------
// THE BLOW THAT WOULD END IT brings it down to its knees; the purification follows (hfStep 'down')
function hfDown(b) {
  const M = hfInit(b);
  if (b.st === 'down' || b.st === 'pure' || b.dead || G.purification) { b.hp = Math.max(1, b.hp); return; }
  b.hp = 1; b.humBeaten = 1;
  M.feathers.length = 0; M.gusts.length = 0; M.screech = null; M.impact = null; M.tiltWant = 0;
  if (b.st === 'climb' || b.st === 'hangwarn' || b.st === 'dive' || b.st === 'hop') M.y = hfGround(M.x);
  hfSet(b, 'down', HF.down); M.asked = 0;
  hfVoice('hf_kneel'); hfVoice('hf_screech');
  cam.shake = Math.max(cam.shake || 0, 10); G.hitStop = Math.max(G.hitStop || 0, 0.15);
}
// the ritual's answer, taken before the sages' fork: a mini-boss pays no life
function hfPurified(b) {
  const M = hfInit(b);
  b.tamed = true; b.purified = true; b.hp = 0; b.fade = 1; b.hideBar = true;   // (the fight is over: no bar over a friend)
  M.flew = 0;
  hfSet(b, 'pure', HF.rise + HF.look + HF.away);
  G.onBossDead('hoarfrost');
}

// ---------------------------------------------------------------------------
// DRAWING: the cell the state chose, at its root, mirrored to face her (the art faces left), pitched to the
// ground; then what it throws, each its own generated frame
function hfDraw2(c, b) {
  const M = hfInit(b);
  hfSyncBox(b);
  let mv = M.mv, cell = M.cell;
  if (G.purification && G.purification.b === b) { mv = 'end'; cell = 2 + (Math.floor((G.purification.clock || 0) * 1.5) % 2); M.face = Math.sign(b.face || M.face) || M.face; }
  // a whole blow on the bare joints: the recoil frame for a moment
  if (M.flinch > 0 && /^(bare|fspent|rspent|gspent|bspent)$/.test(b.st)) { mv = 'hurt'; cell = M.flinch > 0.11 ? 0 : 1; }
  let key = 'hf_' + mv;
  if (typeof mediaFetch === 'function') mediaFetch(key);
  let im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[key];
  // a strip still in flight: its idle, never nothing
  if (!(im && im.naturalWidth)) { key = 'hf_idle'; im = MEDIA_IMG[key]; cell = 0; }
  if (im && im.naturalWidth) {
    const A = HF_ART, k = HF.K, cw = im.naturalWidth / 8, ch = im.naturalHeight;
    c.save();
    if (b.fade != null && b.fade < 1) c.globalAlpha = Math.max(0, b.fade);
    c.translate(M.x, M.y);
    if (M.tilt) c.rotate(M.tilt);
    if (M.face > 0) c.scale(-1, 1);
    c.drawImage(im, cell * cw, 0, cw, ch, -A.ax * k, -A.ay * k, A.cw * k, A.ch * k);
    // the infection's eye, where the art has it in this cell (tools/eyemap.cjs): its purple smoke leaves from there
    if (typeof infEyeArt === 'function' && key !== 'hf_end' && !b.purified) infEyeArt(c, key, cell, -A.ax * k, -A.ay * k, A.cw * k, A.ch * k);
    c.restore();
    M.drawn = { key, cell, x: M.x, y: M.y, flip: M.face > 0, tilt: M.tilt || 0 };
  }
  if (typeof drawBossVfxCell !== 'function') return;
  for (const f of M.feathers) drawBossVfxCell(c, 'hf_ice_feather', f.cell || 0, f.x, f.y, HF.fH, f.vx < 0, 0, 1);
  for (const g of M.gusts) drawBossVfxCell(c, 'hf_hail_gust', hfFxCell('hail_gust', g.t, g.life), g.x, g.y, HF.gustH, g.dir < 0, 0, 1 - clamp((g.t / g.life - 0.85) / 0.15, 0, 1));
  if (M.screech) { const S = M.screech; drawBossVfxCell(c, 'hf_screech', hfFxCell('screech', S.t, S.dur), S.x, S.y, HF.screechH, S.dir < 0, S.rot || 0, 1); }
}

// ---------------------------------------------------------------------------
(function hfHook() {
  if (typeof Boss === 'undefined') return;
  const U = Boss.prototype.update, D = Boss.prototype.draw, X = Boss.prototype.die;
  Boss.prototype.update = function (dt) {
    if (this.kind === 'hoarfrost') { try { hfStep(this, dt); } catch (e) { (G.hfErrors = G.hfErrors || []).push(String(e)); if (!this._hfErr) { this._hfErr = 1; console.error(e); } } return; }
    return U.call(this, dt);
  };
  { const W = Boss.prototype.update; W.toString = () => Function.prototype.toString.call(W) + '\n' + U.toString() + '\n' + hfStep.toString(); }
  Boss.prototype.draw = function (c) {
    if (this.kind === 'hoarfrost') { if (this.dead && !this.purified) return; if (this.dead && (this.fade || 0) <= 0) return; c.save();
      // bracketed like every body (js/infection-eyes.js): its art reports its eye, where its purple smoke leaves from
      const eyeOn = typeof infEyeBodyBegin === 'function', pc = eyeOn ? INF_CUR : null, pk = eyeOn ? INF_CUR_CLASS : null;
      if (eyeOn) infEyeBodyBegin(this);
      try { hfDraw2(c, this); } catch (e) { (G.hfErrors = G.hfErrors || []).push(String(e)); if (!this._hfDErr) { this._hfDErr = 1; console.error(e); } }
      finally { if (eyeOn) { INF_CUR = pc; INF_CUR_CLASS = pk; } }
      c.restore(); return; }
    return D.call(this, c);
  };
  Boss.prototype.die = function () {
    if (this.kind === 'hoarfrost' && !(typeof isHero === 'function' && isHero())) { if (!this.dead) hfDown(this); return; }
    return X.apply(this, arguments);
  };
  // THE RITUAL'S ANSWER (js/purification.js purificationFinish -> brOffer): HOARFROST is purified; no fork, no life
  if (typeof brOffer === 'function') {
    const BO = brOffer;
    brOffer = function () {
      const fb = G.forkBoss;
      if (fb && fb.kind === 'hoarfrost') { G.forkBoss = null; hfPurified(fb); return; }
      return BO.apply(this, arguments);
    };
  }
  // WHAT IT GIVES: the cell every guardian is built round, the Quill (a piece of the Archives), and what it saw
  const obd = G.onBossDead;
  G.onBossDead = function (kind) {
    if (kind !== 'hoarfrost' || (typeof isHero === 'function' && isHero())) return obd.apply(this, arguments);
    const f = this.save.flags;
    f.bossHoarfrost = 1;
    if (typeof invAdd === 'function') invAdd('batt');
    this.save.scrap += 40;
    if (typeof G.dropScrap === 'function' && this.boss) G.dropScrap(this.boss.cx(), this.boss.y + this.boss.h - 20, typeof bossScrap === 'function' ? bossScrap(this.boss) : 90);
    this.grantRelic('quill');
    // THE AGENT IS NAMED (STORY_CANON: every mini-boss speaks of the kingdom's agent)
    this.toast(t('hf_pure'));
    if (typeof checkEvo === 'function') checkEvo();
    if (typeof setMusic === 'function') setMusic(G.roomDef ? (G.roomDef.mus || G.roomDef.zone) : 'D');
    if (typeof persist === 'function') persist();
  };
})();

// THE WORDS
TEXT_LAYERS.push({
  en: { mini_hoarfrost: 'HOARFROST — the griffin of the Peaks',
    hf_pure: 'HOARFROST is purified. Its eyes clear; it looks down at the Stacks, where REDACTOR struck out its name.',
    rl_quill: "Hoarfrost's Quill", rl_quilld: 'A feather of clear ice HOARFROST gave her, purified. It remembers every name REDACTOR struck out of the Archives.' },
  ar: { mini_hoarfrost: 'هورفروست — عنقاء القمم',
    hf_pure: 'تطهّر هورفروست. صفت عيناه؛ ينظر إلى الرفوف حيث شطب المُحرِّر اسمه.',
    rl_quill: 'ريشة هورفروست', rl_quilld: 'ريشة من جليد صافٍ أعطاها هورفروست لها بعد أن تطهّر. تتذكّر كل اسم شطبه المُحرِّر من الأرشيف.' },
  tr: { mini_hoarfrost: 'HOARFROST — Zirvelerin griffonu',
    hf_pure: 'HOARFROST arındı. Gözleri berraklaştı; REDACTOR\'un adını sildiği raflara bakıyor.',
    rl_quill: 'Hoarfrost\'un Tüyü', rl_quilld: 'Arınan HOARFROST\'un ona verdiği berrak buzdan bir tüy. REDACTOR\'un Arşiv\'den sildiği her adı hatırlıyor.' },
  zh: { mini_hoarfrost: 'HOARFROST —— 群峰的狮鹫',
    hf_pure: 'HOARFROST 被净化了。它的双眼恢复清澈；它望向书库——REDACTOR 在那里划掉了它的名字。',
    rl_quill: 'HOARFROST 的羽笔', rl_quilld: '被净化的 HOARFROST 给她的一根透明冰羽。它记得 REDACTOR 从档案中划掉的每一个名字。' },
  ru: { mini_hoarfrost: 'HOARFROST — грифон Вершин',
    hf_pure: 'HOARFROST очищен. Его глаза проясняются; он смотрит вниз, на Хранилища, где REDACTOR вычеркнул его имя.',
    rl_quill: 'Перо Хоарфроста', rl_quilld: 'Перо из чистого льда, которое ей отдал очищенный HOARFROST. Оно помнит каждое имя, вычеркнутое REDACTOR из Архивов.' },
});
