// ===========================================================================
// THE SPIDER CAVE'S SPIDERS (owner, 2026-11-29): "the spider arc or chapter should start with the
// spider cave. Think Lord of the Rings, Shelob's spider cave with spiders ... Facing all types of
// spiders until I reach Black Widow."
//
// Four more kinds of the Hum's foes (js/hum-foes.js runs them: humStep, humDraw, its sight, its
// bound cue, its purifying), each built on what the real animal does — one tell, one attack, one
// opening, and they see her before they come (js/sight.js; never through rock):
//
//   JUMPER (jumping spider, Salticidae)  stalks in stops and starts, its two great front eyes on
//       her; frozen, it COILS (the tell: it sinks on its hind legs, the front pair lifts, the fangs
//       warm amber; it tracks her and then LOCKS) and LEAPS a long arc at where she was, a safety
//       line paying out behind it the way the real one lays a dragline. It LANDS splayed and spent
//       (the opening). While it stalks it is quick to flinch: a blow glances (armour).
//   TRAPDOOR (trapdoor spider, Ctenizidae)  waits under a silk-hinged lid in the floor, the lid a
//       crack ajar and its eyes in the crack; no blow reaches it and nothing stands in her way. She
//       comes near and the LID LIFTS, the forelegs come out over the rim (the tell); it BURSTS out
//       along the floor and bites; then it is OUT, in the open beside its hole, pulling back (the
//       opening) before it backs in and shuts the lid. A blow as the lid lifts sends it back down.
//   ORB-WEAVER (garden spider, Araneus)  sits head-down at the hub of a great wheel strung ACROSS
//       THE WAY: the wheel is a wall to her and no blow parts it while it is moored. It PLUCKS its
//       web (the tell: drawn up on the hub, the abdomen tipped at her, spinnerets amber) and FLICKS
//       a gob of sticky silk on an arc; where it lands it lays a web on the floor, and on her it
//       holds her feet. Then it turns to MEND the wheel (the opening). ITS WEAK POINT is the wheel's
//       MOORINGS: cut both lines on one side and the wheel tears loose and falls, and the spider
//       drops on its back winded, open everywhere; then it hunts on the floor. Cut one and leave
//       the other, and it runs out and strings the cut line again.
//   HUNTSMAN (Sparassidae)  flat, fast, legs flung out sideways; it runs ALONG THE ROOF, upside
//       down, at her. Over her it stops dead and spreads (the tell: POISE), and DROPS straight onto
//       her; it lands sprawled (the opening), then dashes off flat and fast and springs back up to
//       the roof. Struck while it poises, it is knocked off the roof.
//
// DRAWN IN CODE AS STAND-INS until Higgsfield's art lands (owner, 2026-11-28), and drawn as real
// spiders: TWO BODY PARTS (the cephalothorax and the abdomen, joined at a narrow waist), EIGHT LEGS
// all from the front part, each leg three segments (femur, tibia, metatarsus) bending at knees
// that stand above the body, the pedipalps and the chelicerae at the front, the eyes where each
// family has them (the jumper's two great forward eyes). Each foot is SET DOWN on the surface it
// walks — the floor, or the roof for the huntsman — in the alternating tetrapod gait (L1 R2 L3 R4
// then R1 L2 R3 L4). The same painter now draws the dangler and the spiderling.
//
// THE ART HOOK: a kind with a parts kit on disk (assets/characters/hum/<kind>/rig.json, handed to
// the page as window.HUM_RIGS by build.cjs) is painted from its plates by hspArtPaint, through
// HUM_ART, without touching a fight: MEDIA keys 'hsp_<kind>_<part>' for the parts named in
// HSP_ART_PARTS. Until the kit is in, the code stand-in draws.
//
// No light, rim, halo or outline round any body: fills only, the seams inside the plates; the tell
// is the acting part turning amber. HEARD as recordings (the Hum's CC0 takes, tools/hum-audio.py,
// through FIGHT_VOICE), never an oscillator. tests/spider-cave.cjs plays every one of them.
// ===========================================================================
const HSP_KINDS = { jumper: 'walk', trapdoor: 'lid', orbweaver: 'orb', huntsman: 'roof' };
const HSP = Object.freeze({
  jumper: { creep: [0.3, 0.55], freeze: [0.35, 0.7], creepK: 0.8, near: 84, far: 300, band: 100,
    coil: 0.55, lock: 0.16, g: 2000, leapV: 560, leapMin: 0.36, leapMax: 0.6, land: 0.8, cd: [1.0, 1.7], arm: 0.6,
    roam: [0.8, 2.0], pause: [0.6, 1.3] },
  trapdoor: { sense: 160, band: 100, lift: 0.6, lock: 0.16, burst: 0.24, lunge: 116, out: 0.95, back: 0.45, shut: [1.0, 1.6] },
  orb: { pluck: 0.6, lock: 0.16, mend: 0.9, cd: [1.5, 2.3], restring: 3.5, restringT: 1.1, arm: 0.35, armRe: 0.6,
    reach: 440, g: 900, globR: 10, hold: 1.1, sheet: 64, sheetLife: 6.5, fallLife: 9 },
  huntsman: { roofV: 270, run: [0.45, 0.9], stop: [0.5, 1.1], over: 30, poise: 0.5, lock: 0.3, g: 2200, sprawl: 0.8,
    dash: 0.65, dashV: 330, climb: 11 * 32, cd: [1.1, 1.9], arm: 0.55, armRun: 0.7 },
});
// WHAT EACH BODY IS (owner, 2026-11-30, of the first stand-ins: "Widow looks like an ant !!!!").
// An ant is three beads on a thin waist with its legs under it; a spider is not. A spider is a
// SMALL front body (the cephalothorax) joined straight to a BIG round abdomen, with no waist to
// see, and EIGHT long legs that all leave the front body, each FEMUR rising steeply to a knee
// that stands HIGH over the body, the tibia and metatarsus coming back down to a foot far out in
// front of or behind it, so the body is slung low between them. Matched to each kind's generated
// picture (assets/source/logbook/<kind>/approve_plate_0.webp): the colours, the bands, the
// proportions — the jumper stocky with its great front eyes, the huntsman flat with its legs flung
// wide, the orb-weaver's abdomen a huge banded globe over a small head.
//
// In body units (`u` units are the body box's height; x forward from the body's centre, y down):
// the two plates [x, y, rx, ry] (the abdomen also its tilt, its tail lifted), the four hips (x, on
// the cephalothorax's underside), each leg's foot in stance (x), how high each knee stands over its
// hip and where along the leg (kx), the body centre's height over the ground, its stride, how high a
// foot lifts, each femur's thickness.
const HSP_BODY = {
  dangler: { u: 26, ceph: [6.5, -2.4, 5.8, 4.4], abd: [-8.5, -8.5, 11.2, 10, -0.25], hips: [9, 7, 4.8, 2.6], rest: [27, 13, -10, -27],
    knee: [22, 21, 21, 22], kx: [0.36, 0.3, 0.28, 0.34], hc: 10, stride: 12, lift: 6, legW: [2.5, 2.2, 2.2, 2.4], palpW: 1.5 },
  spiderling: { u: 22, ceph: [5.5, -2.6, 6.2, 4.8], abd: [-8, -6.8, 9.6, 8.2, -0.15], hips: [8, 6, 4, 2], rest: [21, 10, -8, -21],
    knee: [18, 17, 17, 18], kx: [0.36, 0.3, 0.28, 0.34], hc: 8.5, stride: 10, lift: 5, legW: [2.7, 2.4, 2.4, 2.6], palpW: 1.7 },
  jumper: { u: 22, ceph: [5.5, -4.2, 8.6, 6.8], abd: [-9.5, -5.2, 9.8, 8.4, -0.1], hips: [8.5, 6.5, 4, 1.5], rest: [20, 10, -8, -20],
    knee: [16, 15, 15, 16], kx: [0.36, 0.3, 0.28, 0.34], hc: 8.5, stride: 10, lift: 5, legW: [3.4, 2.9, 2.9, 3.2], palpW: 2.2 },
  trapdoor: { u: 22, ceph: [5.5, -3.4, 7, 5.4], abd: [-10, -5.6, 11.4, 8.8, -0.12], hips: [8, 6, 3.5, 1], rest: [23, 11, -9, -23],
    knee: [14, 13, 13, 14], kx: [0.36, 0.3, 0.28, 0.34], hc: 8.5, stride: 10, lift: 4, legW: [3.5, 3.1, 3.1, 3.3], palpW: 2.2 },
  orbweaver: { u: 20, ceph: [6, -1.8, 5.6, 4.2], abd: [-7.5, -9.5, 11, 10.5, -0.35], hips: [8, 6, 4, 2], rest: [25, 11, -9, -24],
    knee: [19, 17, 17, 19], kx: [0.36, 0.3, 0.28, 0.34], hc: 9.5, stride: 12, lift: 6, legW: [2.1, 1.9, 1.9, 2.0], palpW: 1.3 },
  huntsman: { u: 22, ceph: [5, -1.6, 8.2, 3.9], abd: [-9.5, -2, 9.6, 4.6, -0.05], hips: [7.5, 5.5, 3, 0.5], rest: [36, 15, -12, -34],
    knee: [12, 11, 11, 12], kx: [0.42, 0.36, 0.34, 0.42], hc: 5.5, stride: 15, lift: 5, legW: [2.4, 2.2, 2.2, 2.3], palpW: 1.4 },
};
// THE COLOURS, off the pictures (pigment, not light): the plate, its lit top, its shade; the banding
// laid over it (bone-cream on the gunmetal ones); the seams between the plates (the Hum's violet);
// each leg segment's colour (femur, tibia, metatarsus) and the bronze of the ball joints; the lenses.
// Per kind: how the abdomen is striped (`bands`, `wide`) or armoured over its top (`saddle`: the
// cream plates the dangler and spiderling wear), whether the head wears a pale brow plate, whether
// the legs are two-tone armour (`face`: the cream face on a dark plate).
const HSP_PAL = {
  dangler: { plate: '#36343c', hi: '#8a8698', dk: '#0e0d12', band: '#d6caae', seam: '#9a55ff', legs: ['#34323a', '#34323a', '#27252c'], face: '#d4c8aa', joint: '#8c6b45',
    lens: '#8f45ff', saddle: [0.42, -0.18], brow: 1, fang: '#d6caae', gloss: 1 },
  spiderling: { plate: '#38363e', hi: '#8a8698', dk: '#0e0d12', band: '#d8cbab', seam: '#9a55ff', legs: ['#36343b', '#36343b', '#28262d'], face: '#d6c9aa', joint: '#8c6b45',
    lens: '#9a52ff', saddle: [0.3, -0.3], brow: 1, fang: '#d8cbab', gloss: 1 },
  jumper: { plate: '#1d1c20', hi: '#5c5866', dk: '#08080a', band: '#d9d1bd', seam: '#8a4dff', legs: ['#d4ccb6', '#222126', '#cfc6af'], joint: '#7d6143',
    lens: '#7a2fe0', bands: [0.38, -0.32], wide: 1, fur: 1, fang: '#3a3540' },
  trapdoor: { plate: '#4b3a2d', hi: '#9a7c5e', dk: '#150e09', band: null, seam: '#8a4dff', legs: ['#4f3d2f', '#5a4635', '#3a2c21'], joint: '#a17a4c',
    lens: '#8f45ff', plates: 1, fang: '#2a1d14', gloss: 1 },
  orbweaver: { plate: '#232226', hi: '#6a6672', dk: '#09090b', band: '#dccfae', seam: '#9a55ff', legs: ['#d6caa9', '#262529', '#cfc2a1'], joint: '#8c6b45',
    lens: '#9a52ff', bands: [0.55, 0.0, -0.55], wide: 1, brow: 1, fang: '#d6caa9', gloss: 1 },
  huntsman: { plate: '#5f5244', hi: '#a8967c', dk: '#211a13', band: '#3a3027', seam: '#8a4dff', legs: ['#7a6a57', '#5c4f41', '#3b3229'], joint: '#a07b4e',
    lens: '#8f45ff', mottle: 1, fang: '#2d241b' },
};
const HSP_TELLS = { coil: 1, lift: 1, pluck: 1, poise: 1, crouch: 1, windprep: 1 };
function hspIs(e) { return !!e && !!HSP_KINDS[e.kind]; }

// ---- shared ------------------------------------------------------------------
// THEY TAKE TURNS: none winds up while another spider near it has just begun to
function hspBusy(e) {
  for (const o of G.enemies || []) {
    if (o === e || o.dead || o.disabled || !HUM_KINDS[o.kind] || !HSP_TELLS[o.hs]) continue;
    if (Math.abs(o.x - e.x) < 260 && (o.hAge || 0) < 0.6) return true;
  }
  return false;
}
function hspGroundY(x, y) { return typeof humGround === 'function' ? humGround(x, y) : y; }
// the floor under x: the top of the room's bottom ground (a roof above is not a floor)
function hspFloorAt(x) { return typeof humGroundY === 'function' ? humGroundY(x) : (G.roomDef.h - 2) * TILE; }
function hspRoofAt(x) { return typeof humRoofY === 'function' ? humRoofY(x) : 0; }
function hspGravity(e, dt, g) { e.vy += (g || 2000) * dt; e.stepUp = ENEMY_STEP_UP; }
function hspRoam(e, dt, T) {
  if (e.hs !== 'roam') { humSet(e, 'roam'); e.roamT = rnd(T.roam[0], T.roam[1]); }
  if ((e.pauseT || 0) > 0) { e.pauseT -= dt; enemyGait(e, 0, dt); }
  else {
    if ((e.roamT -= dt) <= 0) { e.roamT = rnd(T.roam[0], T.roam[1]); e.pauseT = rnd(T.pause[0], T.pause[1]); if (chance(0.4)) e.dir = -(e.dir || 1); }
    const d = e.dir || 1;
    if ((typeof ledgeTurn === 'function' && ledgeTurn(e, d)) || (typeof foeWallAhead === 'function' && foeWallAhead(e, d))) e.dir = -d;
    enemyGait(e, (e.dir || 1) * e.spd * 0.45, dt);
  }
  e.faceTo = typeof walkerFaceTarget === 'function' ? walkerFaceTarget(e) : (e.dir || 1);
  moveEnt(e, dt);
}

// ---- THE JUMPER ----------------------------------------------------------------------
function hspJumperStep(e, dt, px, py, cx, cy) {
  const T = HSP.jumper;
  hspGravity(e, dt, T.g);
  switch (e.hs) {
    case 'coil': {                                   // THE TELL: down on its hind legs, the front pair up
      e.vx = 0; moveEnt(e, dt);
      if (e.hT > T.lock) { e.tx = px; e.ty = player.y + player.h; }      // it tracks her, then the head stops: locked
      e.faceTo = humSide(e.tx, cx);
      if (e.hT <= 0) {
        const fy = e.y + e.h, dx = clamp(e.tx - cx, -T.far * 1.15, T.far * 1.15), dy = e.ty - fy;
        const Tf = clamp(Math.abs(dx) / T.leapV, T.leapMin, T.leapMax);
        e.vx = dx / Tf; e.vy = (dy - 0.5 * T.g * Tf * Tf) / Tf; e.on = false;
        e.leapFrom = { x: cx, y: fy }; e.leapN = (e.leapN | 0) + 1;
        if (typeof faceCommit === 'function') faceCommit(e, e.faceTo);
        humSet(e, 'leap', Tf + 0.45); sfx('hum_jump');
      }
      return;
    }
    case 'leap': {                                   // committed: one long arc at where she was
      const col = moveEnt(e, dt); humStrike(e, 1.0);
      if ((col.d || e.on) && e.hAge > 0.06) {
        humSet(e, 'land', T.land); e.vx *= 0.25; sfx('hum_skit');
        if (!G.artProbe) burst(cx, e.y + e.h, 6, '#5a5650', 110, 0.3, 300, 2);
      } else if (col.l || col.r) e.vx = 0;
      else if (e.hT <= 0) humSet(e, 'land', T.land);
      return;
    }
    case 'land':                                     // THE OPENING: landed splayed, spent
      e.vx *= Math.pow(0.004, dt); moveEnt(e, dt);
      if (e.hT <= 0) { humSet(e, 'freeze', rnd(T.freeze[0], T.freeze[1])); e.atkCD = rnd(T.cd[0], T.cd[1]); }
      return;
  }
  // (a jumping spider's eight eyes look all round it: the great front pair forward, the rest to the sides and behind)
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  if (aw > 0 && !player.dead) {
    if (e.hs !== 'creep' && e.hs !== 'freeze') humSet(e, 'freeze', rnd(T.freeze[0], T.freeze[1]));
    e.faceTo = humSide(px, cx);
    const gap = Math.abs(px - cx);
    if (aw === 1) { enemyGait(e, 0, dt); moveEnt(e, dt); return; }
    e.atkCD -= dt * (e.attackSpeed || 1);
    if (e.hs === 'creep') {                          // a few quick steps nearer (or back off, still facing her)
      const toward = gap > T.far - 40 ? 1 : gap < T.near ? -1 : 0.35;
      const d = Math.sign(toward) * e.faceTo;
      const blocked = d && ((typeof ledgeTurn === 'function' && !groundAhead(e, d)) || (typeof foeWallAhead === 'function' && foeWallAhead(e, d)));
      const want = blocked ? 0 : toward * e.faceTo * e.spd * T.creepK;
      if (toward >= 0) enemyGait(e, want, dt); else e.vx = lerp(e.vx, want, smoothK(8, dt));
      if (e.hT <= 0) humSet(e, 'freeze', rnd(T.freeze[0], T.freeze[1]));
    } else {                                         // frozen, the front eyes on her
      enemyGait(e, 0, dt);
      if (e.atkCD <= 0 && e.on && gap >= T.near && gap <= T.far && Math.abs(py - cy) < T.band
          && sightClear(cx, foeEyeY(e), px, py) && !hspBusy(e)) {
        humSet(e, 'coil', T.coil); e.vx = 0; e.tx = px; e.ty = player.y + player.h; sfx('hum_coil'); sfx('tell');
      } else if (e.hT <= 0) humSet(e, 'creep', rnd(T.creep[0], T.creep[1]));
    }
    moveEnt(e, dt);
    return;
  }
  hspRoam(e, dt, T);
}

// ---- THE TRAPDOOR -------------------------------------------------------------------------
function hspTrapInit(e) {
  const cx = e.x + e.w / 2;
  e.holeX = cx; e.gy = hspGroundY(cx, e.y + e.h); e.y = e.gy - e.h; e.vx = 0; e.vy = 0; e.on = true;
  e.atkCD = 0; e.lid = 0.1; humSet(e, 'lurk');
}
function hspTrapHidden(e) { return !!e && e.kind === 'trapdoor' && e.hs === 'lurk' && !e.disabled && !e.calm && !e.rescued; }
function hspTrapStep(e, dt, px, py, cx, cy) {
  const T = HSP.trapdoor;
  switch (e.hs) {
    case 'lift': {                                   // THE TELL: the lid lifts, the forelegs come over the rim
      e.vx = 0; e.vy = 0; e.x = e.holeX - e.w / 2; e.y = e.gy - e.h;
      if (e.hT > T.lock) e.tx = px;
      e.faceTo = humSide(e.tx, e.holeX);
      if (e.hT <= 0) { humSet(e, 'burst', T.burst); e.vx = e.faceTo * T.lunge / T.burst; e.bursts = (e.bursts | 0) + 1; sfx('hum_burst'); }
      return;
    }
    case 'burst': {                                  // out along the floor and the bite
      hspGravity(e, dt); const col = moveEnt(e, dt); humStrike(e, 1.05);
      if (Math.abs(e.x + e.w / 2 - e.holeX) >= T.lunge || col.l || col.r || e.hT <= 0) { humSet(e, 'out', T.out); e.vx = 0; }
      return;
    }
    case 'out': {                                    // THE OPENING: in the open beside its hole, pulling back
      hspGravity(e, dt); e.vx = humSide(e.holeX, cx) * Math.min(26, Math.abs(e.holeX - cx) * 2); moveEnt(e, dt);
      e.faceTo = humSide(px, cx);
      if (e.hT <= 0) { humSet(e, 'back', T.back); e.backFrom = cx; }
      return;
    }
    case 'back': {                                   // it backs into the hole, and the lid comes down
      const k = clamp(e.hAge / T.back, 0, 1);
      e.x = lerp(e.backFrom, e.holeX, k * k) - e.w / 2; e.y = e.gy - e.h; e.vx = 0; e.vy = 0;
      if (e.hT <= 0) { humSet(e, 'lurk'); e.atkCD = rnd(T.shut[0], T.shut[1]); sfx('hum_lid'); }
      return;
    }
  }
  // IT WAITS UNDER ITS LID: no wall, no target, its eyes in the crack
  if (e.hs !== 'lurk') humSet(e, 'lurk');
  e.x = e.holeX - e.w / 2; e.y = e.gy - e.h; e.vx = 0; e.vy = 0; e.on = true;
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, e.holeX, 1) : 2;
  e.atkCD -= dt;
  if (aw === 2 && !player.dead && e.atkCD <= 0 && Math.abs(px - e.holeX) < T.sense && Math.abs(py - (e.gy - 20)) < T.band
      && sightClear(e.holeX, e.gy - 14, px, py) && !hspBusy(e)) {
    humSet(e, 'lift', T.lift); e.tx = px; e.faceTo = humSide(px, e.holeX); sfx('hum_lid'); sfx('tell');
  }
}

// ---- THE ORB-WEAVER -----------------------------------------------------------------------
// the wheel: G.webs row { kind: 'orb' } drawn by js/webs.js; its moorings are THREADS (one blow
// parts one); two rim walls (not drawn: the wheel is) hold her off it while it is moored
function hspOrbInit(e) {
  e.inWeb = false;
  if (e.calm || e.rescued || e.disabled || (typeof isHero === 'function' && isHero())) return;
  const cx = e.x + e.w / 2, roof = hspRoofAt(cx), floor = hspFloorAt(cx);
  const gap = floor - roof;
  if (!(gap > 5 * TILE)) return;                     // no room for a wheel here: it is a floor spider
  // the hub at the height of a jump over her head (so the spider is in the picture with her and her
  // blade can reach it in its opening), the wheel filling the way from near the floor up
  const hy = floor - clamp(gap * 0.4, 128, 160), ry = clamp(Math.min(hy - roof - 24, floor - hy - 36), 64, 118), rx = ry * 0.56;
  const O = { hx: cx, hy, rx, ry, roof, floor, cut: { W: 0, E: 0 }, re: null, loose: 0, seed: (Math.round(cx) * 7 + 13) % 997 };
  e.orb = O; e.inWeb = true; e.vx = e.vy = 0; e.on = false; e.stepUp = 0;
  e.x = cx - e.w / 2; e.y = hy - e.h / 2;
  O.web = webOrb(O.hx, O.hy, O.rx, O.ry, { owner: e, seed: O.seed });
  // the rims: the wheel is across the way, and she is held off it on either side
  const held = () => !O.loose;
  for (const sx of [-1, 1]) webThread(cx + sx * rx, roof, cx + sx * rx, floor, { owner: e, silent: true, tag: 'orbrim', nodraw: 1, guard: held });
  O.moor = { W: [hspOrbMoor(e, -1, 0), hspOrbMoor(e, -1, 1)], E: [hspOrbMoor(e, 1, 0), hspOrbMoor(e, 1, 1)] };
}
// a mooring line: from the rock (x1, y1) to the wheel's frame (x2, y2); `lo` the one to the floor
function hspOrbMoorEnds(O, sx, lo) {
  const fx = O.hx + sx * O.rx * 0.9, fy = O.hy + (lo ? O.ry * 0.52 : -O.ry * 0.5);
  const ax = O.hx + sx * (O.rx + (lo ? 62 : 74));
  const ay = lo ? hspFloorAt(ax) : hspRoofAt(ax);
  return [ax, ay, fx, fy];
}
function hspOrbMoor(e, sx, lo, grow) {
  const O = e.orb, [ax, ay, fx, fy] = hspOrbMoorEnds(O, sx, lo);
  const side = sx < 0 ? 'W' : 'E';
  const w = grow ? webThread(fx, fy, ax, ay, { owner: e, tag: 'moor', grow, cable: 3 })
                 : webThread(ax, ay, fx, fy, { owner: e, silent: true, tag: 'moor', cable: 3 });
  w.orbSide = side; w.orbLo = lo;
  w.onCut = () => hspOrbMoorCut(e, w);
  return w;
}
function hspOrbMoorCut(e, w) {
  const O = e.orb; if (!O || O.loose) return;
  const side = w.orbSide, lines = O.moor[side];
  const i = lines.indexOf(w); if (i >= 0) lines[i] = null;
  G.hspMoorCuts = (G.hspMoorCuts | 0) + 1;
  if (!lines[0] && !lines[1]) hspOrbLoose(e);
  else if (!O.re) O.re = { side, lo: w.orbLo, t: HSP.orb.restring };     // it will run out and string it again
}
// BOTH MOORINGS OF ONE SIDE CUT: the wheel tears loose and falls; the spider drops on its back
function hspOrbLoose(e) {
  const O = e.orb; if (!O || O.loose) return;
  O.loose = 1; O.re = null;
  webClear(w => w.owner === e && w.tag === 'orbrim');
  for (const s of ['W', 'E']) for (const w of O.moor[s]) if (w && !w.cut) webCut(w, (w.x1 + w.x2) / 2, (w.y1 + w.y2) / 2);
  if (O.web) { O.web.fallT = 0.001; O.web.floorY = O.floor; }
  sfx('hum_snap'); sfx('web_snap');
  G.hspOrbFalls = (G.hspOrbFalls | 0) + 1;
  if (e.inWeb) hspOrbLeave(e, true);
}
function hspOrbLeave(e, fall) {
  e.inWeb = false; e.stepUp = ENEMY_STEP_UP; e.on = false; e.vx = 0; e.vy = 40;
  if (fall && !e.disabled && !e.calm) humSet(e, 'fall', 2);
}
// where the spider's body is on the wheel (at the hub, or out along the frame to a cut line)
function hspOrbSeat(e) {
  const O = e.orb;
  let x = O.hx, y = O.hy;
  if (e.hs === 'restring' && e.reTo) {
    const k = e.hAge < HSP.orb.restringT * 0.5 ? (e.hAge / (HSP.orb.restringT * 0.5)) : 1 - (e.hAge - HSP.orb.restringT * 0.5) / (HSP.orb.restringT * 0.5);
    const kk = clamp(k, 0, 1) * 0.8;
    x = lerp(O.hx, e.reTo[0], kk); y = lerp(O.hy, e.reTo[1], kk);
  }
  y += Math.sin((e.anim || 0) * 1.3) * 1.2;
  if (e.hs === 'pluck') y -= 6 * clamp(e.hAge / HSP.orb.pluck, 0, 1);
  e.x = x - e.w / 2; e.y = y - e.h / 2;
}
function hspOrbStep(e, dt, px, py, cx, cy) {
  const T = HSP.orb, O = e.orb;
  if (!e.inWeb) {                                    // down off its wheel: a floor spider (the hive's own ground hunt)
    humSpiderGround(e, dt, px, py, cx, cy);
    return;
  }
  e.vx = 0; e.vy = 0;
  if (O.web) O.web.pull = e.hs === 'pluck' ? clamp(e.hAge / T.pluck, 0, 1) : Math.max(0, (O.web.pull || 0) - dt * 3);
  // a mooring cut and the other still holding: it goes out and strings it again
  if (O.re && e.hs === 'hub' && (O.re.t -= dt) <= 0) {
    const [ax, ay, fx, fy] = hspOrbMoorEnds(O, O.re.side === 'W' ? -1 : 1, O.re.lo);
    e.reTo = [fx, fy]; e.reSide = O.re.side; e.reLo = O.re.lo; humSet(e, 'restring', T.restringT); sfx('hum_silk');
  }
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  switch (e.hs) {
    case 'pluck': {                                  // THE TELL: drawn up on the hub, the abdomen tipped at her
      if (e.hT > T.lock) { e.tx = px; e.ty = player.y + player.h - 6; }
      e.faceTo = humSide(e.tx, cx);
      if (e.hT <= 0) {
        const sx = O.hx, sy = O.hy - 12, d = Math.hypot(e.tx - sx, e.ty - sy), Tf = clamp(d / 520, 0.5, 0.9);
        G.projs.push(new HspSilk(sx, sy, (e.tx - sx) / Tf, (e.ty - sy - 0.5 * T.g * Tf * Tf) / Tf, e));
        e.flicks = (e.flicks | 0) + 1;
        humSet(e, 'mend', T.mend); sfx('hum_flick');
      }
      break;
    }
    case 'mend':                                     // THE OPENING: it turns on the hub to mend its wheel
      if (e.hT <= 0) { humSet(e, 'hub'); e.atkCD = rnd(T.cd[0], T.cd[1]); }
      break;
    case 'restring':
      if (e.hT <= 0) {
        const side = e.reSide, lo = e.reLo, lines = O.moor[side], slot = lines[0] ? 1 : 0;
        if (!O.loose && !lines[slot]) lines[slot] = hspOrbMoor(e, side === 'W' ? -1 : 1, lo, 0.5);
        O.re = null; e.reTo = null; humSet(e, 'hub'); e.atkCD = Math.max(e.atkCD, 0.6);
        G.hspRestrung = (G.hspRestrung | 0) + 1;
      }
      break;
    default:
      if (e.hs !== 'hub') humSet(e, 'hub');
      e.atkCD -= dt * (e.attackSpeed || 1);
      if (aw > 0) e.faceTo = humSide(px, cx);
      if (aw === 2 && !player.dead && e.atkCD <= 0 && Math.hypot(px - O.hx, py - O.hy) < T.reach
          && sightClear(O.hx, O.hy, px, py) && !hspBusy(e)) {
        humSet(e, 'pluck', T.pluck); e.tx = px; e.ty = player.y + player.h - 6; sfx('hum_pluck'); sfx('tell');
      }
  }
  hspOrbSeat(e);
}
// THE FLICKED SILK: a gob of sticky threads on an arc. Her blade cuts it out of the air (a G.projs
// body, like the grub's wax); on her feet it holds her; on the ground it lays a web there.
class HspSilk {
  constructor(x, y, vx, vy, owner) { this.x = x; this.y = y; this.vx = vx; this.vy = vy; this.r = HSP.orb.globR; this.dead = false;
    this.friendly = false; this.color = '#3a3e46'; this.owner = owner; this.t = 0; this.seed = Math.random() * 100; }
  box() { return { x: this.x - this.r, y: this.y - this.r, w: this.r * 2, h: this.r * 2 }; }
  update(dt) {
    const T = HSP.orb;
    this.t += dt; this.vy += T.g * dt; this.x += this.vx * dt; this.y += this.vy * dt;
    if (!player.dead && aabb(this.box(), player)) {
      this.dead = true; sfx('web_creak');
      if (player.on && !G.webHold) {
        const f = webFloor(player.x + player.w / 2 - T.sheet / 2, T.sheet, { life: T.sheetLife, tag: 'flick' });
        G.webHold = { web: f, t: T.hold, age: 0, x: player.x, y: player.y, pulls: 0 }; player.vx = 0; player.swing = null;
      } else player.slowT = Math.max(player.slowT || 0, 0.9);
      G.hspSilkHits = (G.hspSilkHits | 0) + 1;
      if (!G.artProbe) burst(this.x, this.y, 7, '#d8dde6', 110, 0.35, 200, 1.6);
      return;
    }
    const tx = Math.floor(this.x / TILE), ty = Math.floor((this.y + this.r) / TILE);
    if (typeof solidAt === 'function' && (solidAt(tx, ty) || this.t > 3 || this.y > G.roomDef.h * TILE + 40)) {
      this.dead = true;
      // where it falls on the floor it lays a web there
      const gy = hspGroundY(this.x, this.y);
      if (this.t <= 3 && Math.abs(gy - (this.y + this.r)) < TILE * 1.2) { webFloor(this.x - T.sheet / 2, T.sheet, { life: T.sheetLife, tag: 'flick' }); G.hspSheets = (G.hspSheets | 0) + 1; }
      if (!G.artProbe) burst(this.x, this.y, 6, '#c9ced8', 90, 0.3, 300, 1.4);
    }
  }
  draw(c) {
    const t = this.t, a = Math.atan2(this.vy, this.vx);
    c.save(); c.lineCap = 'round';
    // a tangle of fine fibres balled round a wet core, trailing back along its flight
    c.strokeStyle = 'rgba(214,220,230,0.5)'; c.lineWidth = 0.8;
    for (let i = 0; i < 7; i++) {
      const q = this.seed + i * 1.7, r0 = this.r * (0.35 + 0.5 * ((i * 37) % 10) / 10);
      c.beginPath(); c.ellipse(this.x, this.y, r0, r0 * 0.6, q + t * 3, 0, Math.PI * 1.6); c.stroke();
    }
    c.strokeStyle = 'rgba(226,231,240,0.35)'; c.lineWidth = 0.7;
    for (let i = 0; i < 4; i++) {
      const o = (i - 1.5) * 2.4;
      c.beginPath(); c.moveTo(this.x, this.y + o * 0.3);
      c.quadraticCurveTo(this.x - Math.cos(a) * 14, this.y - Math.sin(a) * 14 + o, this.x - Math.cos(a) * (24 + i * 4), this.y - Math.sin(a) * (24 + i * 4) + o * 1.6); c.stroke();
    }
    const g = c.createRadialGradient(this.x - 2, this.y - 2, 0.5, this.x, this.y, this.r * 0.6);
    g.addColorStop(0, 'rgba(236,240,246,0.7)'); g.addColorStop(1, 'rgba(170,178,190,0.15)');
    c.fillStyle = g; c.beginPath(); c.arc(this.x, this.y, this.r * 0.6, 0, 7); c.fill();
    c.restore();
  }
}

// ---- THE HUNTSMAN --------------------------------------------------------------------------
function hspHuntInit(e) {
  e.inv = 0; e.flip = 1;
  const cx = e.x + e.w / 2, roof = hspRoofAt(cx), floor = hspFloorAt(cx);
  if (roof > 0 && floor - roof <= HSP.huntsman.climb && !e.calm && !e.disabled) hspHuntCling(e, cx);
  else { e.stepUp = ENEMY_STEP_UP; e.groundMode = 1; humSet(e, 'roam'); }
  e.runT = rnd(0.3, 0.8); e.pauseT = 0;
}
function hspHuntCling(e, cx) {
  e.inv = 1; e.flip = -1; e.vx = 0; e.vy = 0; e.on = false; e.stepUp = 0;
  e.x = cx - e.w / 2; e.y = hspRoofAt(cx); humSet(e, 'roof');
}
// along the roof: one step, if the roof there is roof and the body fits under it
function hspRoofMove(e, dx) {
  const cx = e.x + e.w / 2, nx = clamp(cx + dx, TILE * 1.5, G.roomDef.w * TILE - TILE * 1.5);
  const r0 = hspRoofAt(cx), r1 = hspRoofAt(nx + Math.sign(dx) * e.w * 0.5);
  if (Math.abs(r1 - r0) > TILE * 2.2) return false;
  const ty0 = Math.floor((hspRoofAt(nx) + 2) / TILE), ty1 = Math.floor((hspRoofAt(nx) + e.h - 2) / TILE), tx = Math.floor((nx + Math.sign(dx) * e.w * 0.5) / TILE);
  for (let ty = ty0; ty <= ty1; ty++) if (solidAt(tx, ty)) return false;
  e.x = nx - e.w / 2; e.y = hspRoofAt(nx); e.walkD = (e.walkD || 0) + Math.abs(nx - cx);
  return true;
}
function hspHuntStep(e, dt, px, py, cx, cy) {
  const T = HSP.huntsman;
  switch (e.hs) {
    case 'poise': {                                  // THE TELL: dead still over her, legs flung wide
      e.vx = 0; e.vy = 0;
      if (e.hAge < T.lock) hspRoofMove(e, clamp(px - cx, -70 * dt, 70 * dt));
      if (e.hT <= 0) { humSet(e, 'drop', 1.6); e.vy = 40; e.on = false; e.inv = 0; e.drops = (e.drops | 0) + 1; sfx('hum_drop'); }
      return;
    }
    case 'drop': case 'fall': {                      // straight down onto her (knocked off, it only falls)
      e.vx = 0; e.vy += T.g * dt; e.stepUp = ENEMY_STEP_UP;
      e.flip = clamp(-1 + e.hAge / 0.14 * 2, -1, 1);
      const col = moveEnt(e, dt);
      if (e.hs === 'drop') humStrike(e, 1.05);
      if (col.d || e.on || e.hT <= 0) {
        humSet(e, 'sprawl', T.sprawl); e.flip = 1; sfx('hum_skit');
        if (!G.artProbe) burst(cx, e.y + e.h, 7, '#5a5650', 120, 0.3, 300, 2);
      }
      return;
    }
    case 'sprawl':                                   // THE OPENING: landed flat, legs splayed
      hspGravity(e, dt); e.vx *= Math.pow(0.002, dt); moveEnt(e, dt);
      if (e.hT <= 0) { humSet(e, 'dash', T.dash); e.dashDir = humSide(cx, px); sfx('hum_run'); }
      return;
    case 'dash': {                                   // off, flat and fast, away from her
      hspGravity(e, dt); const d = e.dashDir || 1;
      const stop = (typeof foeWallAhead === 'function' && foeWallAhead(e, d)) || !groundAhead(e, d);
      e.vx = stop ? 0 : d * T.dashV; e.faceTo = d; moveEnt(e, dt);
      if (e.hT <= 0 || stop) {
        const roof = hspRoofAt(cx), gap = e.y - roof;
        if (roof > 0 && gap > 0 && gap <= T.climb) { humSet(e, 'spring', 1.2); e.vx = 0; e.vy = -Math.sqrt(2 * T.g * (gap + 14)); e.on = false; sfx('hum_jump'); }
        else { e.groundMode = 1; humSet(e, 'roam'); }
      }
      return;
    }
    case 'spring': {                                 // up to the roof, turning over as it goes
      e.vx = 0; e.vy += T.g * dt; e.stepUp = 0;
      e.flip = clamp(1 - e.hAge / 0.3 * 2, -1, 1);
      const col = moveEnt(e, dt), roof = hspRoofAt(cx);
      if (col.u || e.y <= roof + 3) { hspHuntCling(e, cx); e.atkCD = rnd(T.cd[0], T.cd[1]); return; }
      if (col.d || e.hT <= 0) { e.groundMode = 1; humSet(e, 'roam'); e.flip = 1; }
      return;
    }
  }
  // no roof it can reach: it hunts on the floor like the hive's own
  if (e.groundMode) { e.flip = 1; e.inv = 0; humSpiderGround(e, dt, px, py, cx, cy); return; }
  // ON THE ROOF, upside down: runs in bursts, and at her once it has seen her
  if (e.hs !== 'roof') humSet(e, 'roof');
  e.vx = 0; e.vy = 0; e.inv = 1; e.flip = -1;
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  e.atkCD -= dt * (e.attackSpeed || 1);
  if (aw === 2 && !player.dead) {
    const dx = px - cx, d = Math.sign(dx);
    e.faceTo = d || e.faceTo;
    if (Math.abs(dx) > T.over) { if (!hspRoofMove(e, d * Math.min(Math.abs(dx) - T.over * 0.5, T.roofV * dt))) e.atkCD = Math.max(e.atkCD, 0.2); }
    else if (e.atkCD <= 0 && py > cy && sightClear(cx, e.y + e.h + 4, px, py) && !hspBusy(e)) {
      humSet(e, 'poise', T.poise); sfx('hum_pluck'); sfx('tell');
    }
    return;
  }
  if (aw === 1) { e.faceTo = humSide(px, cx); return; }
  // its round: a dash along the roof, a dead stop, another
  if (e.pauseT > 0) { e.pauseT -= dt; return; }
  if ((e.runT -= dt) <= 0) { e.runT = rnd(T.run[0], T.run[1]); e.pauseT = rnd(T.stop[0], T.stop[1]); if (chance(0.45)) e.dir = -(e.dir || 1); return; }
  const d = e.dir || 1;
  if (!hspRoofMove(e, d * T.roofV * 0.7 * dt)) e.dir = -d;
  e.faceTo = e.dir || 1;
}

// ---- how much of a blow lands, what a blow ends, where the body is --------------------------
function hspArmour(e) {
  switch (e.kind) {
    case 'jumper': return e.hs === 'roam' || e.hs === 'creep' || e.hs === 'freeze' ? HSP.jumper.arm : 1;
    case 'trapdoor': return hspTrapHidden(e) ? 0 : e.hs === 'back' ? 0.6 : 1;
    case 'orbweaver': return e.inWeb ? (e.hs === 'mend' ? 1 : e.hs === 'restring' ? HSP.orb.armRe : HSP.orb.arm) : 1;
    case 'huntsman': return e.hs === 'roof' ? HSP.huntsman.arm : (e.hs === 'dash' || e.hs === 'spring') ? HSP.huntsman.armRun : 1;
  }
  return 1;
}
function hspHit(e) {
  switch (e.kind) {
    case 'jumper': if (e.hs === 'coil' || e.hs === 'leap') humSet(e, 'land', HSP.jumper.land); break;
    case 'trapdoor':
      if (e.hs === 'lift') { humSet(e, 'back', HSP.trapdoor.back); e.backFrom = e.x + e.w / 2; }
      else if (e.hs === 'burst') { humSet(e, 'out', HSP.trapdoor.out); e.vx = 0; }
      break;
    case 'orbweaver': if (e.inWeb && e.hs === 'pluck') humSet(e, 'mend', HSP.orb.mend); break;
    case 'huntsman': if (e.hs === 'poise' || e.hs === 'roof') { humSet(e, 'fall', 1.6); e.inv = 0; e.on = false; } break;
  }
}
function hspHbox(e) {
  const cx = e.x + e.w / 2;
  if (hspTrapHidden(e)) return { x: -99999, y: -99999, w: 0, h: 0 };
  if (e.kind === 'trapdoor' && e.hs === 'lift') return { x: e.holeX - e.w * 0.6, y: e.gy - e.h * 0.55, w: e.w * 1.2, h: e.h * 0.55 };
  if (e.kind === 'orbweaver' && e.inWeb) { const w = e.w * 1.25, h = e.h * 1.35; return { x: cx - w / 2, y: e.y + e.h / 2 - h / 2, w, h }; }
  if (e.kind === 'huntsman' && e.inv) { const w = e.w * 1.2, h = e.h * 1.3; return { x: cx - w / 2, y: e.y, w, h }; }
  const w = e.w * 1.15, h = e.h * 1.3;
  return { x: cx - w / 2, y: e.y + e.h - h, w, h };
}
function hspShadow(e) {
  if (e.kind === 'trapdoor') return !hspTrapHidden(e) && e.hs !== 'lift' && !!e.on;
  if (e.kind === 'orbweaver' && e.inWeb) return false;
  if (e.kind === 'huntsman' && e.inv) return false;
  return !!(e.on || e.disabled);
}
const HSP_STEP = { jumper: hspJumperStep, trapdoor: hspTrapStep, orbweaver: hspOrbStep, huntsman: hspHuntStep };
const HSP_INIT = {
  jumper: (e) => { e.roamT = rnd(0.4, 1.2); e.pauseT = 0; },
  trapdoor: hspTrapInit, orbweaver: hspOrbInit, huntsman: hspHuntInit,
};

// ===========================================================================
// THE POSE — a pure function of the body's state, in world coordinates (nothing here moves a
// timer). A spider seen from the side, on the floor or upside down under the roof.
// ===========================================================================
function hspTellK(e) {
  const T = { coil: HSP.jumper.coil, lift: HSP.trapdoor.lift, pluck: HSP.orb.pluck, poise: HSP.huntsman.poise, crouch: HUM.spider.crouch, windprep: HUM.dangler.wind }[e.hs];
  return T ? clamp(e.hAge / T, 0, 1) : 0;
}
// a body's leg lengths, from its standing pose: the femur from the hip up to a knee that stands
// HIGH over it, the lower leg from the knee down to the foot in stance — so a foot in stance is
// always ON the ground and the knee is where a spider's knee is
const HSP_HIPY = 1.2;
const HSP_LEGS = {};
function hspLegs(kind) {
  if (HSP_LEGS[kind]) return HSP_LEGS[kind];
  const B = HSP_BODY[kind], out = [];
  for (let j = 0; j < 4; j++) {
    const hx = B.hips[j], hy = HSP_HIPY, fx = B.rest[j], fy = B.hc;
    const kx = hx + (fx - hx) * B.kx[j], ky = hy - B.knee[j];
    out.push({ a: Math.hypot(kx - hx, ky - hy), b: Math.hypot(fx - kx, fy - ky) });
  }
  return (HSP_LEGS[kind] = out);
}
function hspSidePose(e) {
  const kind = e.kind, B = HSP_BODY[kind], LL = hspLegs(kind), f = humFace(e), s = e.h / B.u, cx = e.x + e.w / 2;
  const tell = hspTellK(e);
  const down = !!e.disabled || e.hs === 'flipped';
  const inHole = kind === 'trapdoor' && (hspTrapHidden(e) || e.hs === 'lift' || (e.disabled && e.inHole));
  // the dangler on its thread: hung from its spinnerets, tipped with the swing, legs spread
  const hung = kind === 'dangler' && e.threaded && !e.disabled;
  // 1 upright on the floor .. -1 upside down under the roof (it turns over through 0 as it drops)
  let fl = e.flip == null ? 1 : e.flip;
  if (down) fl = 1;
  const inv = fl < 0;
  const air = !hung && !down && !inv && !e.on && !inHole && /^(leap|drop|fall|spring|pounce)$/.test(e.hs);
  const coil = e.hs === 'coil' || e.hs === 'crouch' ? tell : 0;
  const splay = /^(land|sprawl|recover)$/.test(e.hs) ? 1 - clamp(e.hAge / (HSP.jumper.land), 0, 1) * 0.6 : 0;
  const pose = e.hs === 'poise' ? tell : 0;
  const wind = hung ? (e.hs === 'windprep' ? tell : e.hs === 'swing' ? 1 : 0) : 0;
  // the surface line under (or over) it, and the body centre on it
  const feetY = e.y + e.h, roofY = e.y;
  let cy = inv ? roofY + B.hc * s : feetY - B.hc * s;
  cy += coil * 3.2 * s + splay * 2.6 * s;
  if (inv) cy += pose * 3 * s;
  if (hung) cy = e.y + e.h * 0.55;
  let sink = 0;
  if (kind === 'trapdoor') {
    if (hspTrapHidden(e)) sink = 1;
    else if (e.hs === 'lift') sink = 1 - 0.55 * Math.sin(Math.min(1, tell * 1.2) * Math.PI / 2);
    else if (e.hs === 'back') sink = clamp(e.hAge / HSP.trapdoor.back, 0, 1) ** 2;
    else if (e.disabled && e.inHole) sink = 1;
    cy += sink * (B.hc + 8) * s;
  }
  if (down && !(kind === 'trapdoor' && e.inHole)) cy = feetY - B.abd[3] * 0.8 * s;
  const fy = down ? -1 : (inv ? -1 : 1) * Math.max(0.15, Math.abs(fl));
  // hung, the body tips so its back faces the anchor (nose-down, in its own facing)
  const rot = hung ? -(e.th || 0) * f * 0.8 : 0;
  // body-local -> world: x forward along the facing, y down (mirrored upside down / on its back), turned by rot
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const R = (lx, ly) => { const X = f * lx * s, Y = ly * fy * s; return [cx + X * cr - Y * sr, cy + X * sr + Y * cr]; };
  const ceph = R(B.ceph[0], B.ceph[1]);
  // the abdomen: the jumper's lifts as it coils
  const abdLift = kind === 'jumper' ? -coil * 2 : 0;
  const abd = R(B.abd[0], B.abd[1] + abdLift);
  const legs = [];
  const gd = (e.walkD || 0) / (2 * B.stride * s);
  const surf = (x) => inv ? hspRoofAt(x) : hspGroundY(x, feetY);
  // how far along the body's own DOWN a point is (so a knee is chosen away from the surface it walks)
  const downOf = (x, y) => ((x - cx) * -sr + (y - cy) * cr) * (fy < 0 ? -1 : 1);
  for (let i = 0; i < 8; i++) {
    const near = i < 4, j = i % 4;
    const hip = R(B.hips[j], HSP_HIPY + (near ? 0.4 : -0.8));
    let foot;
    if (down) {                                       // on its back: legs curled in over the belly
      const wig = e.hs === 'flipped' ? Math.sin((e.anim || 0) * 18 + i) * 2.5 : 0;
      foot = R(B.hips[j] * 0.5 + B.rest[j] * 0.12, 1.5 + (j % 2) * 1.2 + wig * 0.5);
    } else if (hung) {                                // spread round it, the front pair reaching (and lifting in the pull-back)
      foot = R(B.rest[j] * 0.95 + (j < 2 ? wind * 6 : 0), B.hc * 1.15 + (j < 2 ? -wind * 18 : 0) + Math.sin((e.anim || 0) * 2 + i) * 1.2 + (near ? 0 : -3));
    } else if (inHole && sink > 0.3) {                // in its burrow: legs folded under it, the forelegs at the rim
      if (j < 2 && e.hs === 'lift') foot = [e.holeX + f * (14 + j * 5 + tell * 8) * s, e.gy - 1];
      else if (j === 0 && hspTrapHidden(e)) foot = [e.holeX + f * 9 * s, e.gy + 1];
      else foot = R(B.rest[j] * 0.6, B.hc * 0.8);
    } else if (air) {                                 // in the air: the front pair reach ahead, the rest trail
      foot = j < 2 ? R(B.rest[j] * 1.05 + 4, B.hc * 0.3 + j * 2) : R(B.rest[j] * 1.05, B.hc * 0.8 + j);
      if (e.hs === 'drop' || e.hs === 'fall') foot = R(B.rest[j] * 1.1, B.hc * 0.95);
    } else {
      // the gait: (L1 R2 L3 R4) and (R1 L2 R3 L4) half a cycle apart; duty 0.6
      const off = ((j + (near ? 0 : 1)) % 2) * 0.5, ph = ((gd + off) % 1 + 1) % 1;
      let dx, lift = 0;
      if (ph < 0.6) dx = B.stride * (0.5 - ph / 0.6);
      else { const v = (ph - 0.6) / 0.4; dx = -B.stride / 2 + B.stride * v; lift = Math.sin(Math.PI * v) * B.lift; }
      const fxl = (B.rest[j] + dx) * (1 + splay * 0.16 + pose * 0.18) + (near ? 0 : 1.5);
      if (coil && j === 0) foot = R(B.rest[j] * 0.8, -B.knee[0] * 0.5 - 5 * coil);           // the front pair raised
      else if (coil && j === 1) foot = R(B.rest[j] * 1.05, B.hc * (1 - coil * 0.15));
      if (!foot) { const fx = cx + f * fxl * s; foot = [fx, surf(fx) + (inv ? 1 : -1) * lift * s]; }
    }
    const fold = down ? 0.55 : 1, a = LL[j].a * s * fold, b = LL[j].b * s * fold;   // (curled on its back, the legs fold toward us: shorter)
    const k1 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, true), k2 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, false);
    // the knees stand away from the surface (high over the body on the floor, below it on the roof; hung,
    // up toward the thread); on its back they fold in, tight over the belly: the knee nearer the body
    const kk = down ? (Math.hypot(k1[0] - cx, k1[1] - cy) < Math.hypot(k2[0] - cx, k2[1] - cy) ? k1 : k2)
      : (downOf(k1[0], k1[1]) < downOf(k2[0], k2[1]) ? k1 : k2);
    legs.push({ near, j, hip, knee: [kk[0], kk[1]], foot: [kk[2], kk[3]] });
  }
  const fangHot = /^(leap|burst|drop|swing|pounce)$/.test(e.hs) ? 1 : /^(coil|lift|poise|crouch|windprep)$/.test(e.hs) ? tell : 0;
  const legHot = e.hs === 'coil' ? tell : e.hs === 'lift' ? tell : e.hs === 'poise' ? tell * 0.6 : e.hs === 'windprep' ? tell * 0.8 : e.hs === 'crouch' ? tell * 0.6 : 0;
  const eye = R(B.ceph[0] + B.ceph[2] * 0.7, B.ceph[1] - B.ceph[3] * 0.35);
  const P = {
    kind, f, s, fy, inv, down, air, hung, rot, ceph, cephR: [B.ceph[2] * s, B.ceph[3] * s], abd, abdR: [B.abd[2] * s, B.abd[3] * s], abdTilt: B.abd[4] || 0,
    eye, fang: R(B.ceph[0] + B.ceph[2] * 0.8, B.ceph[1] + B.ceph[3] * 0.85), legs, tell, fangHot, legHot, palpW: B.palpW * s,
    spinHot: 0, sink, hole: kind === 'trapdoor' ? { x: e.holeX, y: e.gy, lid: hspLidAngle(e), side: -f } : null,
    line: kind === 'jumper' && e.hs === 'leap' && e.leapFrom ? { x: e.leapFrom.x, y: e.leapFrom.y, bx: abd[0], by: abd[1] } : null,
    thread: kind === 'dangler' ? (hung && e._placed ? { ax: e.ax, ay: e.ay, bx: abd[0], by: abd[1] - B.abd[3] * 0.6 * s }
      : !e.threaded && e.stub && !e.disabled ? { ax: e.ax, ay: e.ay, bx: e.ax + Math.sin((e.anim || 0) * 2) * 4, by: e.ay + e.stub, loose: 1 } : null) : null,
    anim: e.anim || 0,
  };
  return P;
}
function hspLidAngle(e) {
  if (e.disabled) return 3.02;
  switch (e.hs) {
    case 'lurk': return 0.1 + Math.sin((e.anim || 0) * 0.9) * 0.03;
    case 'lift': return 0.1 + 0.85 * Math.sin(Math.min(1, hspTellK(e) * 1.2) * Math.PI / 2);
    case 'burst': case 'out': return 1.9;
    case 'back': return 1.9 - 1.8 * clamp(e.hAge / HSP.trapdoor.back, 0, 1);
  }
  return 0.1;
}
// THE ORB-WEAVER AT ITS HUB, seen from its back (the wheel faces us): head down, abdomen up, eight
// legs out along the radials — the front two pairs reaching down, the back two up
function hspOrbPose(e) {
  if (!e.inWeb) return hspSidePose(e);
  const s = e.h / 20 * 0.55, cx = e.x + e.w / 2, cy = e.y + e.h / 2, tell = hspTellK(e);
  const pull = e.hs === 'pluck' ? tell : 0;
  const ceph = [cx, cy + 6 * s], abd = [cx, cy - 7 * s - pull * 2 * s];
  const ANG = [0.75, 1.2, 1.95, 2.4], LEN = [36, 30, 22, 32];
  const legs = [];
  for (const side of [-1, 1]) for (let j = 0; j < 4; j++) {
    const hip = [cx + side * 3.6 * s, ceph[1] - 2.5 * s + j * 1.6 * s];
    const a = ANG[j] + (e.hs === 'mend' ? Math.sin((e.anim || 0) * 9 + j) * 0.08 : 0) - pull * (j < 2 ? 0.12 : -0.1);
    const L = LEN[j] * s * (1 - pull * 0.1);
    const foot = [cx + side * Math.sin(a) * L, ceph[1] + Math.cos(a) * L];
    // the knee bends out, away from the body's line
    const mx = (hip[0] + foot[0]) / 2, my = (hip[1] + foot[1]) / 2, nx = foot[1] - hip[1], ny = -(foot[0] - hip[0]), nl = Math.hypot(nx, ny) || 1;
    const bow = 0.2 * L * (j < 2 ? 1 : -1) * side;
    legs.push({ near: side > 0, j, hip, knee: [mx + nx / nl * bow, my + ny / nl * bow], foot });
  }
  return { kind: 'orbweaver', dorsal: true, f: 1, s, ceph, cephR: [5.6 * s, 6.2 * s], abd, abdR: [10.6 * s, 12.2 * s], legs,
    eye: [cx, ceph[1] + 4.4 * s], down: false, tell, fangHot: pull, spinHot: pull, anim: e.anim || 0, inv: false, fy: 1 };
}
// the hive's two (their own poses in js/hum-foes.js) get the same anatomy from their fields
function hspAdapt(p) {
  if (p.cephR) return p;
  p.cephR = [p.cR * 1.15, p.cR]; p.abdR = p.aR; p.fy = p.down ? -1 : 1; p.palpW = 1.4 * p.s;
  return p;
}

// ===========================================================================
// THE PAINTER — fills only, no line round a body. Three-segment legs, two plates and a waist.
// ===========================================================================
function hspMix(a, b, k) { return typeof humMix === 'function' ? humMix(a, b, k) : a; }
function hspSeg(c, a, b, wa, wb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  c.beginPath();
  c.moveTo(a[0] + nx * wa, a[1] + ny * wa); c.lineTo(b[0] + nx * wb, b[1] + ny * wb);
  c.arc(b[0], b[1], wb, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
  c.lineTo(a[0] - nx * wa, a[1] - ny * wa);
  c.arc(a[0], a[1], wa, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true);
  c.closePath(); c.fill();
}
// a bronze ball joint (pigment: a dark rim inside it, its own lit cap)
function hspJoint(c, x, y, r, col) {
  c.fillStyle = hspMix(col, '#000000', 0.45); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(x - r * 0.12, y - r * 0.12, r * 0.78, 0, 7); c.fill();
  c.fillStyle = hspMix(col, '#ffffff', 0.45); c.beginPath(); c.arc(x - r * 0.32, y - r * 0.34, r * 0.28, 0, 7); c.fill();
}
// ONE LEG, as the pictures have it: the femur (hip -> knee, the knee the highest point), the tibia
// down and out to the ankle, the metatarsus and tarsus down to the foot; the lower leg bowed AWAY
// from the body (a spider's leg is an arch, not a stick); bronze balls at the knee and the ankle;
// each segment its own colour. `dim` darkens the far side's legs; `hot` warms the acting pair amber.
function hspLeg(c, L, w, C, dim, hot) {
  const h = L.hip, k = L.knee, f = L.foot;
  const lx = f[0] - k[0], ly = f[1] - k[1], ll = Math.hypot(lx, ly) || 1;
  let nx = -ly / ll, ny = lx / ll;
  const mx = k[0] + lx * 0.5, my = k[1] + ly * 0.5;
  if (nx * (mx - h[0]) + ny * (my - h[1]) < 0) { nx = -nx; ny = -ny; }
  const an = [mx + nx * ll * 0.07 - lx * 0.04, my + ny * ll * 0.07 - ly * 0.04];
  const col = (i) => { let v = C.legs[i]; if (hot > 0 && i < 2) v = hspMix(v, TELL_COL, hot * 0.85); return dim ? hspMix(v, '#000000', dim) : v; };
  c.fillStyle = col(0); hspSeg(c, h, k, w * 0.55, w * 0.46);
  c.fillStyle = col(1); hspSeg(c, k, an, w * 0.44, w * 0.34);
  c.fillStyle = col(2); hspSeg(c, an, f, w * 0.32, w * 0.12);
  // two-tone armour (the dangler's, the spiderling's): the bone-cream face of each plate on its upper side
  if (C.face) {
    let fc = C.face; if (hot > 0) fc = hspMix(fc, TELL_COL, hot * 0.85); if (dim) fc = hspMix(fc, '#000000', dim);
    c.fillStyle = fc;
    for (const [a, b, wa, wb] of [[h, k, w * 0.3, w * 0.25], [k, an, w * 0.25, w * 0.19]]) {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      let ox = -dy / d, oy = dx / d; if (oy > 0) { ox = -ox; oy = -oy; }
      hspSeg(c, [a[0] + ox * w * 0.16 + dx * 0.1, a[1] + oy * w * 0.16 + dy * 0.1], [b[0] + ox * w * 0.16 - dx * 0.1, b[1] + oy * w * 0.16 - dy * 0.1], wa, wb);
    }
  }
  // the round of each tube: a lit run along its upper side (inside it)
  if (w > 1.4) {
    c.globalAlpha *= 0.4;
    for (const [a, b, wa, i] of [[h, k, w * 0.16, 0], [k, an, w * 0.12, 1]]) {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      let ox = -dy / d, oy = dx / d; if (oy > 0) { ox = -ox; oy = -oy; }
      c.fillStyle = hspMix(col(i), '#ffffff', 0.5);
      hspSeg(c, [a[0] + ox * w * 0.2 + dx * 0.15, a[1] + oy * w * 0.2 + dy * 0.15], [b[0] + ox * w * 0.2 - dx * 0.15, b[1] + oy * w * 0.2 - dy * 0.15], wa, wa * 0.8);
    }
    c.globalAlpha /= 0.4;
  }
  const jc = dim ? hspMix(C.joint, '#000000', dim) : C.joint;
  hspJoint(c, k[0], k[1], w * 0.46, jc);
  hspJoint(c, an[0], an[1], w * 0.36, jc);
}
// one band wrapping round a globe: the crescent inside one ellipse and outside the same one moved
// back by `bw` of the radius (the fill is in the current fillStyle; the caller clips to the globe)
function hspBand(c, x0, rx, ry, bw) {
  c.save();
  c.beginPath(); c.ellipse(x0 + rx * 0.62, 0, rx * 0.74, ry * 1.5, 0, 0, 7); c.clip();
  c.beginPath(); c.rect(-rx * 3, -ry * 3, rx * 6, ry * 6); c.ellipse(x0 + rx * 0.62 + rx * bw, 0, rx * 0.74, ry * 1.5, 0, 0, 7);
  c.fill('evenodd');
  c.restore();
}
// a plate: an ellipse shaded from its lit top-front to its dark underside — no line round it
function hspPlate(c, x, y, rx, ry, a, col, hi, dk) {
  c.save(); c.translate(x, y); c.rotate(a || 0);
  const g = c.createRadialGradient(rx * 0.22, -ry * 0.48, Math.min(rx, ry) * 0.08, 0, 0, Math.max(rx, ry) * 1.04);
  g.addColorStop(0, hi); g.addColorStop(0.42, col); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill();
  c.restore();
}
// THE ABDOMEN (in body units, the body's own frame: x forward, y down): the big round plate, its
// bands wrapping round it, the seams between its plates, its round shading, its gloss; the
// spinnerets at its tail
function hspPaintAbd(c, p, C, B) {
  const [ax, ay, rx, ry] = B.abd, tilt = -(B.abd[4] || 0);
  c.save(); c.translate(ax, ay); c.rotate(tilt);
  hspPlate(c, 0, 0, rx, ry, 0, C.plate, C.hi, C.dk);
  c.save(); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.clip();
  // the bands: crescents wrapping round the globe, the bone-cream the pictures have on gunmetal
  if (C.bands && C.band) {
    c.fillStyle = C.band;
    const bw = C.wide ? 0.3 : 0.22;
    for (const u of C.bands) hspBand(c, u * rx, rx, ry, bw);
  }
  // THE SADDLE (the dangler's, the spiderling's): bone-cream armour plates over the top of the globe,
  // a dark gap between each, a violet seam along their lower edge — as their pictures wear them
  if (C.saddle && C.band) {
    c.save();
    c.beginPath(); c.ellipse(rx * 0.1, -ry * 1.2, rx * 1.2, ry * 1.02, 0.12, 0, 7); c.clip();
    c.fillStyle = C.band; c.fillRect(-rx, -ry, rx * 2, ry * 2);
    c.fillStyle = hspMix(C.plate, '#000000', 0.25);
    for (const u of C.saddle) hspBand(c, u * rx, rx, ry, 0.09);
    c.restore();
    c.strokeStyle = C.seam; c.lineWidth = 0.55; c.globalAlpha = 0.85;
    c.beginPath(); c.ellipse(rx * 0.1, -ry * 1.2, rx * 1.2, ry * 1.02, 0.12, Math.PI * 0.12, Math.PI * 0.92); c.stroke();
    c.globalAlpha = 1;
  }
  if (C.mottle) {                                     // the huntsman's: dark blotches down its back
    c.fillStyle = C.band; c.globalAlpha = 0.6;
    for (let k = 0; k < 7; k++) { const u = (k % 4) / 3 - 0.5, v = k < 4 ? -0.4 : 0.1; c.beginPath(); c.ellipse(u * rx * 1.3, v * ry, rx * 0.11, ry * 0.2, 0.3, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  if (C.fur) {                                        // the jumper's coat: short dark hairs over the plate
    c.strokeStyle = hspMix(C.plate, '#000000', 0.5); c.lineWidth = 0.35; c.globalAlpha = 0.55;
    c.beginPath();
    for (let k = 0; k < 46; k++) { const t = k * 2.399, r = Math.sqrt((k + 0.5) / 46); const x = Math.cos(t) * rx * r, y = Math.sin(t) * ry * r; c.moveTo(x, y); c.lineTo(x - 1.1, y + 0.6); }
    c.stroke(); c.globalAlpha = 1;
  }
  // the seams between the plates: the Hum's violet, inside the body
  c.strokeStyle = C.seam; c.lineWidth = 0.4; c.globalAlpha = 0.75; c.lineCap = 'round';
  c.beginPath(); c.ellipse(-rx * 0.05, ry * 0.05, rx * 0.8, ry * 0.78, 0, Math.PI * 1.08, Math.PI * 1.72); c.stroke();
  c.beginPath(); c.moveTo(rx * 0.35, -ry * 0.86); c.quadraticCurveTo(rx * 0.12, 0, rx * 0.32, ry * 0.8); c.stroke();
  if (C.plates) {                                     // the trapdoor's armour: its plates, a rivet at each
    c.strokeStyle = hspMix(C.plate, '#000000', 0.55); c.globalAlpha = 0.9; c.lineWidth = 0.5;
    for (const u of [0.42, -0.08, -0.55]) { c.beginPath(); c.ellipse(u * rx + rx * 0.6, 0, rx * 0.7, ry * 1.4, 0, Math.PI * 0.62, Math.PI * 1.38); c.stroke(); }
    c.fillStyle = C.joint; for (const [u, v] of [[0.3, -0.7], [-0.2, -0.82], [-0.65, -0.55]]) { c.beginPath(); c.arc(u * rx, v * ry, 0.55, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1;
  // its roundness over the bands: the underside falls into shade
  const sh = c.createLinearGradient(0, -ry, 0, ry);
  sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(0.55, 'rgba(0,0,0,0.08)'); sh.addColorStop(1, 'rgba(0,0,0,0.55)');
  c.fillStyle = sh; c.fillRect(-rx, -ry, rx * 2, ry * 2);
  if (C.gloss) {                                      // a glossy plate catches a sheen ON it
    const g = c.createRadialGradient(rx * 0.18, -ry * 0.55, 0.2, rx * 0.18, -ry * 0.55, rx * 0.45);
    g.addColorStop(0, 'rgba(235,232,245,0.42)'); g.addColorStop(1, 'rgba(235,232,245,0)');
    c.fillStyle = g; c.fillRect(-rx, -ry, rx * 2, ry * 2);
  }
  c.restore();
  // the spinnerets at its tail (amber as an orb-weaver loads its flick)
  c.fillStyle = p.spinHot > 0 ? hspMix(C.dk, TELL_COL, p.spinHot) : hspMix(C.plate, '#000000', 0.3);
  c.beginPath(); c.ellipse(-rx * 0.96, ry * 0.18, rx * 0.12, ry * 0.1, 0.4, 0, 7); c.fill();
  c.restore();
}
// THE FRONT BODY: the small carapace (its brow plate, its seams, its gloss), the eyes at its front,
// the chelicerae and fangs under it, the palps before it
function hspPaintCeph(c, p, C, B, e) {
  const [x, y, rx, ry] = B.ceph, hot = p.fangHot || 0, jump = p.kind === 'jumper';
  // the chelicerae and fangs, under the front
  const chx = x + rx * 0.72, chy = y + ry * 0.55;
  hspPlate(c, chx, chy, rx * 0.24, ry * 0.42, 0.15, hspMix(C.plate, C.dk, 0.2), C.hi, C.dk);
  c.fillStyle = hot > 0 ? hspMix(C.fang, TELL_COL, hot) : C.fang;
  c.beginPath(); c.moveTo(chx - rx * 0.12, chy + ry * 0.2);
  c.quadraticCurveTo(chx + rx * 0.24, chy + ry * 0.55, chx + rx * 0.02, chy + ry * 0.95);
  c.quadraticCurveTo(chx + rx * 0.0, chy + ry * 0.55, chx - rx * 0.2, chy + ry * 0.35); c.closePath(); c.fill();
  // the pedipalps: two short feelers before the face
  c.fillStyle = C.legs[0];
  const pw = (B.palpW || 1.4) * 0.6, pa = [x + rx * 0.8, y + ry * 0.2], pb = [pa[0] + rx * 0.4, pa[1] + ry * 0.4], pc = [pb[0] + rx * 0.22, pb[1] + ry * 0.35];
  hspSeg(c, pa, pb, pw * 0.55, pw * 0.45); hspSeg(c, pb, pc, pw * 0.45, pw * 0.5);
  // the carapace
  hspPlate(c, x, y, rx, ry, 0.06, C.plate, C.hi, C.dk);
  c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0.06, 0, 7); c.clip();
  if (C.brow && C.band) {                             // the pale brow plate the pictures give the head
    c.fillStyle = C.band; c.beginPath(); c.ellipse(x + rx * 0.25, y - ry * 0.62, rx * 0.72, ry * 0.5, 0.08, 0, 7); c.fill();
    c.fillStyle = hspMix(C.band, '#000000', 0.35); c.beginPath(); c.ellipse(x + rx * 0.25, y - ry * 0.2, rx * 0.72, ry * 0.12, 0.08, 0, 7); c.fill();
  }
  if (jump && C.band) {                               // the jumper's pale face fringe round its great eyes
    c.fillStyle = C.band; c.beginPath(); c.ellipse(x + rx * 0.62, y + ry * 0.05, rx * 0.36, ry * 0.75, 0, 0, 7); c.fill();
  }
  c.strokeStyle = C.seam; c.lineWidth = 0.4; c.globalAlpha = 0.75;
  c.beginPath(); c.moveTo(x - rx * 0.7, y - ry * 0.2); c.quadraticCurveTo(x, y + ry * 0.15, x + rx * 0.55, y - ry * 0.05); c.stroke();
  c.globalAlpha = 1;
  const sh = c.createLinearGradient(0, y - ry, 0, y + ry);
  sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.5)');
  c.fillStyle = sh; c.fillRect(x - rx, y - ry, rx * 2, ry * 2);
  if (C.gloss) {
    const g = c.createRadialGradient(x + rx * 0.05, y - ry * 0.55, 0.2, x + rx * 0.05, y - ry * 0.55, rx * 0.5);
    g.addColorStop(0, 'rgba(235,232,245,0.36)'); g.addColorStop(1, 'rgba(235,232,245,0)');
    c.fillStyle = g; c.fillRect(x - rx, y - ry, rx * 2, ry * 2);
  }
  c.restore();
  // the eyes: dark lenses with the Hum's violet in them (pigment in glass: nothing round the body)
  const lens = (ex, ey, r) => {
    const g = c.createRadialGradient(ex + r * 0.25, ey - r * 0.25, r * 0.1, ex, ey, r);
    g.addColorStop(0, C.lens); g.addColorStop(0.7, hspMix(C.lens, '#000000', 0.55)); g.addColorStop(1, '#050408');
    c.fillStyle = g; c.beginPath(); c.arc(ex, ey, r, 0, 7); c.fill();
    if (!p.down && r > 0.7) { c.fillStyle = 'rgba(240,236,255,0.75)'; c.beginPath(); c.arc(ex + r * 0.3, ey - r * 0.32, r * 0.22, 0, 7); c.fill(); }
  };
  let ex, ey;
  if (jump) {                                         // the jumper's two great forward eyes
    ex = x + rx * 0.84; ey = y + ry * 0.02;
    lens(ex - 0.9, ey - 0.4, ry * 0.36);
    lens(ex, ey, ry * 0.42);
    lens(x + rx * 0.35, y - ry * 0.62, ry * 0.14); lens(x - rx * 0.1, y - ry * 0.75, ry * 0.12);
  } else {
    ex = x + rx * 0.72; ey = y - ry * 0.34;
    for (const [u, v, r] of [[0, 0, 0.2], [-0.18, -0.28, 0.15], [0.12, 0.32, 0.13], [-0.36, 0.05, 0.12]]) lens(ex + u * rx, ey + v * ry, r * ry);
  }
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, ex, ey, e, 'hum');
}
function hspPaintSide(c, p, e) {
  hspAdapt(p);
  const C = HSP_PAL[p.kind] || HSP_PAL.spiderling, B = HSP_BODY[p.kind] || HSP_BODY.spiderling, s = p.s, sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  const W = B.legW.map(v => v * s * 0.62);
  // a dangler's thread into its back (its own line; the room's silk is js/webs.js's)
  if (p.thread && !sil && typeof webStrand === 'function') webStrand(c, p.thread.ax, p.thread.ay, p.thread.bx, p.thread.by, 0, p.thread.loose ? 0.6 : 0.15, simNow(), p.thread.loose ? 0.6 : 0.9, { seed: 3, discs: 1, w: 0.8 });
  // a jumper's safety line, paid out behind it as it leaps
  if (p.line && !sil && typeof webStrand === 'function') webStrand(c, p.line.x, p.line.y, p.line.bx, p.line.by, 6, 0, simNow(), 0.7, { seed: 9, w: 0.6, discs: 1 });
  // a trapdoor: the burrow's dark mouth and its lid (the lid behind the body when thrown open)
  const H = p.hole;
  if (H) hspPaintHole(c, p, H, 0);
  const clip = H && p.sink > 0.02;
  if (clip) { c.save(); c.beginPath(); c.rect(H.x - 200, H.y - 400, 400, 400 + 1.5); c.clip(); }
  for (const L of p.legs) if (!L.near) hspLeg(c, L, W[L.j] * 0.9, C, 0.62, (L.j < 2 ? p.legHot : 0) || 0);
  // the body, in its own frame and units: the abdomen behind, the front body over its front
  c.save();
  c.translate(p.abd[0], p.abd[1]); c.rotate(p.rot || 0); c.scale(p.f * s, p.fy * s); c.translate(-B.abd[0], -B.abd[1]);
  hspPaintAbd(c, p, C, B);
  c.restore();
  c.save();
  c.translate(p.ceph[0], p.ceph[1]); c.rotate(p.rot || 0); c.scale(p.f * s, p.fy * s); c.translate(-B.ceph[0], -B.ceph[1]);
  hspPaintCeph(c, p, C, B, e);
  c.restore();
  for (const L of p.legs) if (L.near) hspLeg(c, L, W[L.j], C, 0, (L.j < 2 ? p.legHot : 0) || 0);
  if (clip) c.restore();
  if (H) hspPaintHole(c, p, H, 1);
}
// the burrow: a dark mouth in the floor, and over it the silk-hinged lid of earth
function hspPaintHole(c, p, H, front) {
  const s = p.s, R = 10 * s, open = H.lid;
  if (!front) {
    if (open > 0.05) {
      c.fillStyle = '#060504'; c.beginPath(); c.ellipse(H.x, H.y + 1, R, 3.2 * s, 0, 0, 7); c.fill();
    }
    return;
  }
  // the lid: a disc of soil and silk seen nearly edge-on, swung up about its hinge on the far side
  const hx = H.x + H.side * R, hy = H.y + 0.5;
  c.save(); c.translate(hx, hy); c.rotate(H.side * open);
  const g = c.createLinearGradient(0, -3 * s, 0, 2 * s);
  g.addColorStop(0, '#5c4b3c'); g.addColorStop(0.6, '#3c3026'); g.addColorStop(1, '#1e1812');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(-H.side * R, -3.4 * s, -H.side * R * 2, -0.4 * s);
  c.quadraticCurveTo(-H.side * R, 2.2 * s, 0, 0.6 * s); c.closePath(); c.fill();
  // its silk lining (the underside) shows pale once it is up
  if (open > 0.4) { c.fillStyle = 'rgba(196,200,208,0.35)'; c.beginPath(); c.ellipse(-H.side * R, 0.8 * s, R * 0.85, 1.1 * s, 0, 0, 7); c.fill(); }
  c.restore();
}
function hspPaintDorsal(c, p, e) {
  const C = HSP_PAL.orbweaver, s = p.s;
  const W = [1.5 * s, 1.35 * s, 1.2 * s, 1.4 * s];
  for (const L of p.legs) hspLeg(c, L, W[L.j], C, L.near ? 0 : 0.12, 0);
  // the abdomen from its back: the great banded globe (the picture's stripes, seen from above)
  const [ax, ay] = p.abd, [rx, ry] = p.abdR;
  hspPlate(c, ax, ay, rx, ry, 0, C.plate, C.hi, C.dk);
  c.save(); c.beginPath(); c.ellipse(ax, ay, rx, ry, 0, 0, 7); c.clip();
  c.fillStyle = C.band;
  // (seen from its back the bands run across it: the side view's band turned a quarter)
  for (const v of C.bands) { c.save(); c.translate(ax, ay); c.rotate(-Math.PI / 2); hspBand(c, v * ry, ry, rx, 0.26); c.restore(); }
  c.strokeStyle = C.seam; c.lineWidth = 0.45 * s; c.globalAlpha = 0.75;
  c.beginPath(); c.moveTo(ax, ay - ry * 0.95); c.lineTo(ax, ay + ry * 0.95); c.stroke();
  c.globalAlpha = 1;
  const sh = c.createRadialGradient(ax - rx * 0.2, ay - ry * 0.3, rx * 0.2, ax, ay, rx * 1.1);
  sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.5)');
  c.fillStyle = sh; c.fillRect(ax - rx, ay - ry, rx * 2, ry * 2);
  const g = c.createRadialGradient(ax + rx * 0.25, ay - ry * 0.45, 0.2, ax + rx * 0.25, ay - ry * 0.45, rx * 0.45);
  g.addColorStop(0, 'rgba(235,232,245,0.4)'); g.addColorStop(1, 'rgba(235,232,245,0)');
  c.fillStyle = g; c.fillRect(ax - rx, ay - ry, rx * 2, ry * 2);
  c.restore();
  // the spinnerets at its top end (amber as it loads the flick)
  c.fillStyle = p.spinHot > 0 ? hspMix(C.dk, TELL_COL, p.spinHot) : hspMix(C.plate, '#000000', 0.3);
  c.beginPath(); c.ellipse(ax, ay - ry * 0.98, 2.2 * s, 1.6 * s, 0, 0, 7); c.fill();
  // carapace, fangs and palps at the bottom end (head down)
  const [x, y] = p.ceph, [crx, cry] = p.cephR;
  c.fillStyle = C.legs[0];
  for (const sd of [-1, 1]) hspSeg(c, [x + sd * 2.6 * s, y + cry * 0.6], [x + sd * 4.6 * s, y + cry * 1.25], 0.9 * s, 0.8 * s);
  c.fillStyle = p.fangHot > 0 ? hspMix(C.fang, TELL_COL, p.fangHot) : C.fang;
  for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(x + sd * 1.4 * s, y + cry * 0.95, 1.2 * s, 2 * s, sd * 0.25, 0, 7); c.fill(); }
  hspPlate(c, x, y, crx, cry, 0, C.plate, C.hi, C.dk);
  c.save(); c.beginPath(); c.ellipse(x, y, crx, cry, 0, 0, 7); c.clip();
  c.fillStyle = C.band; c.beginPath(); c.ellipse(x, y - cry * 0.45, crx * 0.75, cry * 0.5, 0, 0, 7); c.fill();
  c.restore();
  for (const [u, v, r] of [[-1.3, 3.6, 0.9], [1.3, 3.6, 0.9], [-2.4, 2.6, 0.7], [2.4, 2.6, 0.7]]) {
    c.fillStyle = '#050408'; c.beginPath(); c.arc(x + u * s, y + v * s, r * s, 0, 7); c.fill();
    c.fillStyle = C.lens; c.beginPath(); c.arc(x + u * s + 0.15 * s, y + v * s - 0.15 * s, r * 0.6 * s, 0, 7); c.fill();
  }
  if (typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
}
function hspPaint(c, p, e) { if (p.dorsal) return hspPaintDorsal(c, p, e); return hspPaintSide(c, p, e); }

// ---- THE ART HOOK: a fired parts kit replaces the stand-in (HUM_ART) ----------------------
// assets/characters/hum/<kind>/rig.json: { "parts": { "<part>": { "w", "h", "a": [x, y] root,
// "b": [x, y] tip } } } with <part>.webp beside it, for the parts below. A plate along a bone is
// laid root on the near joint, tip on the far one; a body plate is centred on its plate and
// scaled to its radii. The pose is the stand-in's own, so the fight never changes.
const HSP_ART_PARTS = ['cephalothorax', 'abdomen', 'femur', 'tibia', 'tarsus', 'fang'];
const HSP_ART = {};
(function hspArtInstall() {
  const RIGS = (typeof window !== 'undefined' && window.HUM_RIGS) || {};
  // (WIDOWLOOM's pieces too: js/widowloom.js paints her from them when they are in, wdArtReady)
  for (const kind of Object.keys(HSP_BODY).concat(['widowloom'])) {
    const rig = RIGS[kind];
    if (!rig || !rig.parts || typeof MEDIA_SRC === 'undefined') continue;
    for (const part of Object.keys(rig.parts)) if (HSP_ART_PARTS.includes(part)) MEDIA_SRC.images['hsp_' + kind + '_' + part] = 'assets/characters/hum/' + kind + '/' + part + '.webp';
    HSP_ART[kind] = { rig, ready: null };
    if (HSP_BODY[kind]) HUM_ART[kind] = { ready: () => hspArtReady(kind), paint: hspArtPaint };
  }
})();
function hspArtReady(kind) {
  const A = HSP_ART[kind]; if (!A) return false;
  if (A.ready) return true;
  if (typeof MEDIA_IMG === 'undefined') return false;
  for (const part of HSP_ART_PARTS) { if (!A.rig.parts[part]) return false; const im = MEDIA_IMG['hsp_' + kind + '_' + part]; if (!im || !im.naturalWidth) return false; }
  A.ready = 1; return true;
}
function hspArtPaint(c, p, e) {
  const k = p.kind, flip = p.fy < 0;
  for (const L of p.legs) if (!L.near) hspArtLeg(c, k, L, flip);
  hspArtPlate(c, k, 'abdomen', p.abd, p.abdR || p.aR, p.f, p.fy, (p.rot || 0) - p.f * (p.abdTilt || 0));
  hspArtPlate(c, k, 'cephalothorax', p.ceph, p.cephR || [p.cR * 1.15, p.cR], p.f, p.fy, p.rot || 0);
  if (p.fang) hspArtPlate(c, k, 'fang', p.fang, [p.s * 1.6, p.s * 3], p.f, p.fy, p.rot || 0);
  for (const L of p.legs) if (L.near) hspArtLeg(c, k, L, flip);
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
}
// a leg piece laid along its bone: its `a` (the thicker end, nearer the body) on joint a, its `b` on joint b
function hspArtBone(c, kind, part, a, b, flip) {
  const A = HSP_ART[kind], R = A && A.rig.parts[part], I = MEDIA_IMG['hsp_' + kind + '_' + part];
  if (!R || !I) return;
  const ra = R.a || [0, R.h / 2], rb = R.b || [R.w, R.h / 2];
  const L = Math.hypot(rb[0] - ra[0], rb[1] - ra[1]) || 1, d = Math.hypot(b[0] - a[0], b[1] - a[1]), k2 = d / L;
  c.save(); c.translate(a[0], a[1]); c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.atan2(rb[1] - ra[1], rb[0] - ra[0]));
  c.scale(k2, k2 * (flip ? -1 : 1)); c.drawImage(I, -ra[0], -ra[1]); c.restore();
}
// a body plate centred where the stand-in's is and scaled to its radii; the sheet faces LEFT (rig.faces -1),
// so a body facing right (f 1) draws it mirrored
function hspArtPlate(c, kind, part, at, r, f, fy, rot) {
  const A = HSP_ART[kind], R = A && A.rig.parts[part], I = MEDIA_IMG['hsp_' + kind + '_' + part];
  if (!R || !I || !r) return;
  const fc = A.rig.faces || 1;
  c.save(); c.translate(at[0], at[1]); if (rot) c.rotate(rot);
  c.scale(f * fc * r[0] * 2 / R.w, (fy < 0 ? -1 : 1) * r[1] * 2 / R.h); c.drawImage(I, -R.w / 2, -R.h / 2); c.restore();
}
function hspArtLeg(c, kind, L, flip) {
  const an = [L.knee[0] + (L.foot[0] - L.knee[0]) * 0.55, L.knee[1] + (L.foot[1] - L.knee[1]) * 0.55];
  hspArtBone(c, kind, 'femur', L.hip, L.knee, flip); hspArtBone(c, kind, 'tibia', L.knee, an, flip); hspArtBone(c, kind, 'tarsus', an, L.foot, flip);
}

// ---- the recordings: the Hum's own CC0 takes, cut and levelled (js/hum-foes.js HUM_RMS) -------
const HSP_VOICE = {
  hum_coil: [humTake('hm_skit2', 1.05, 0.8, 0.68)],                         // the scrape of its legs setting
  hum_jump: [humTake('hm_skit1', 1.25, 1.22), humTake('hm_skit2', 1.25, 1.18)],
  hum_lid: [humTake('hm_wax', 1.15, 0.66), humTake('hm_snap', 1.05, 0.62)],   // earth and silk lifting
  hum_burst: [humTake('hm_skit1', 1.35, 0.9), humTake('hm_skit2', 1.35, 0.95)],
  hum_pluck: [humTake('hm_silk', 1.1, 0.78, 1.05)],                         // the wheel drawn taut: it rises
  hum_flick: [humTake('hm_silk', 1.3, 1.28)],
  hum_drop: [humTake('hm_silk', 1.2, 0.72)],
  hum_run: [humTake('hm_skit1', 1.05, 1.4), humTake('hm_skit2', 1.05, 1.35)],
};

// ---- into the hive's tables and the engine ----------------------------------------------------
(function hspInstall() {
  if (typeof HUM_KINDS === 'undefined') return;
  Object.assign(HUM_KINDS, HSP_KINDS);
  for (const k of Object.keys(HSP_KINDS)) {
    HUM_STEP[k] = HSP_STEP[k];
    HUM_POSE[k] = k === 'orbweaver' ? hspOrbPose : hspSidePose;
    HUM_PAINT[k] = hspPaint;
    HUM_EXT[k] = { init: HSP_INIT[k], hit: hspHit, armour: hspArmour, hbox: hspHbox, shadow: hspShadow };
    // (a body measured for its size is measured as it stands: the trapdoor out of its hole)
    if (k === 'trapdoor') HUM_EXT[k].measure = (e) => { humEnsure(e); humSet(e, 'out', 9); e.on = true; };
    // (...and where it was put, not wherever the room it was measured in would have hung it: the orb-weaver on
    // its hub, the huntsman on its feet — the size of a body is not the height of a roof)
    if (k === 'orbweaver') HUM_EXT[k].measure = (e) => { const x = e.x, y = e.y; humEnsure(e); e.x = x; e.y = y; e.inWeb = true; humSet(e, 'hub'); };
    if (k === 'huntsman') HUM_EXT[k].measure = (e) => { const x = e.x, y = e.y; humEnsure(e); e.x = x; e.y = y; e.inv = 0; e.flip = 1; e.on = true; e.groundMode = 1; humSet(e, 'roam'); };
  }
  // the hive's two spiders take the same anatomy
  HUM_PAINT.dangler = hspPaint; HUM_PAINT.spiderling = hspPaint;
  // ...and the same body: a small front body on a big abdomen, the knees high (its own pose's states)
  HUM_POSE.dangler = hspSidePose; HUM_POSE.spiderling = hspSidePose;
  Object.assign(HUM_VOICE, HSP_VOICE);
  if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, HSP_VOICE);
  if (typeof SIGHT_CUE !== 'undefined') Object.assign(SIGHT_CUE, { jumper: 'hum_skit', trapdoor: 'hum_lid', orbweaver: 'hum_silk', huntsman: 'hum_run' });
  if (typeof SIGHT_RANGE !== 'undefined') Object.assign(SIGHT_RANGE, { jumper: 360, trapdoor: 220, orbweaver: 440, huntsman: 440 });
  if (typeof SIGHT_CHASE !== 'undefined') Object.assign(SIGHT_CHASE, { orbweaver: 1.4 });
  if (typeof SIGHT_ALERT !== 'undefined') Object.assign(SIGHT_ALERT, { jumper: 0.4, trapdoor: 0.2, orbweaver: 0.4, huntsman: 0.35 });
  if (typeof Enemy === 'undefined') return;
  // a body on the roof, on its wheel or under its lid is not knocked about by the engine's walker
  // knockback (it would be pulled off where it is): the blow ends what it was doing instead
  const up0 = Enemy.prototype.update;
  Enemy.prototype.update = function (dt) {
    if (hspIs(this) && humIs(this)) {
      humEnsure(this);
      const anchored = (this.kind === 'orbweaver' && this.inWeb) || (this.kind === 'huntsman' && this.inv) || (this.kind === 'trapdoor' && (this.hs === 'lurk' || this.hs === 'lift' || this.hs === 'back'));
      if ((this.disabled || this.calm) && this.kind === 'orbweaver' && this.inWeb) hspOrbLeave(this, false);
      if ((this.disabled || this.calm) && this.kind === 'huntsman' && this.inv) { this.inv = 0; this.flip = 1; this.on = false; this.stepUp = ENEMY_STEP_UP; }
      if (this.disabled && this.kind === 'trapdoor' && this.inHole == null) this.inHole = (this.hs === 'lurk' || this.hs === 'lift') ? 1 : 0;
      if (anchored && !this.disabled && !this.calm && ((this.kbT || 0) > 0 || (this.stagT || 0) > 0)) { this.kbT = 0; this.stagT = 0; this._humHit = 1; }
      // bound in its hole, it stays there (the engine's fall would leave it standing on the lid)
      if (this.disabled && this.kind === 'trapdoor' && this.inHole) { this.vx = 0; this.vy = 0; this.y = (this.gy || this.y + this.h) - this.h; }
    }
    return up0.call(this, dt);
  };
  if (typeof bodySolid === 'function') {
    const bs = bodySolid;
    bodySolid = function (e) {
      if (e && hspIs(e) && (hspTrapHidden(e) || (e.kind === 'trapdoor' && e.hs === 'lift') || (e.kind === 'orbweaver' && e.inWeb) || (e.kind === 'huntsman' && e.inv))) return false;
      return bs.apply(this, arguments);
    };
  }
})();
