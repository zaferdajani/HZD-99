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
// what each body is, in its own units (x forward from the body's centre, y down; `u` units are the
// body box's height): the two plates [x, y, rx, ry], the four hips (on the cephalothorax), each
// leg's foot in stance (x from the centre), the body centre's height over the ground, its stride,
// how high a foot lifts, each leg's thickness, how high its knees arch (leg length / reach)
const HSP_BODY = {
  jumper: { u: 22, ceph: [5, -4.4, 8.4, 6.6], abd: [-9.5, -4.8, 7.6, 6.2], hips: [8, 5.6, 3.2, 0.8], rest: [25, 12, -8, -21],
    hc: 8.5, stride: 11, lift: 5, legW: [2.7, 2.0, 1.9, 2.2], arch: 1.38, palpW: 1.6 },
  trapdoor: { u: 22, ceph: [5, -4.2, 8.2, 6.0], abd: [-10.5, -4.6, 10, 8.0], hips: [7.6, 5.2, 2.4, -0.4], rest: [25, 12, -8.5, -22],
    hc: 8.5, stride: 10, lift: 4, legW: [2.9, 2.5, 2.4, 2.6], arch: 1.34, palpW: 1.9 },
  huntsman: { u: 22, ceph: [4.5, -2.4, 8.4, 4.4], abd: [-9.5, -2.2, 9.2, 5.0], hips: [7, 4, 1, -2], rest: [36, 15, -11, -32],
    hc: 6, stride: 16, lift: 5, legW: [2.0, 1.8, 1.8, 1.9], arch: 1.24, palpW: 1.3 },
  orbweaver: { u: 20, ceph: [6, -3.6, 6.4, 5.2], abd: [-9.5, -8.6, 11.4, 10.4], hips: [7, 4.5, 2, -0.5], rest: [29, 12, -8, -23],
    hc: 9.5, stride: 13, lift: 6, legW: [1.9, 1.6, 1.5, 1.8], arch: 1.5, palpW: 1.2 },
  // the two the hive already had, drawn by the same painter (their own pose, js/hum-foes.js)
  dangler: {}, spiderling: {},
};
// the colours (pigment, not light): carapace, its lit top, its shade, abdomen, its pattern, legs, leg bands
const HSP_PAL = {
  jumper: { ceph: '#1f1c19', hi: '#4f463b', dk: '#0a0807', abd: '#1c1815', pat: '#7d7465', leg: '#1d1916', band: '#463f34', hair: 0, palp: '#6d6558' },
  trapdoor: { ceph: '#21170f', hi: '#544132', dk: '#0a0604', abd: '#1e140d', pat: '#2c1f16', leg: '#1e150e', band: null, hair: 1, gloss: 1, palp: '#2e2119' },
  huntsman: { ceph: '#43352a', hi: '#6e5a44', dk: '#1a130c', abd: '#3f3123', pat: '#261c13', leg: '#3a2d20', band: '#211810', hair: 1, palp: '#5e4a33' },
  orbweaver: { ceph: '#3f3022', hi: '#6a5640', dk: '#160f08', abd: '#4e3d28', pat: '#2a1e12', dots: '#9c917c', leg: '#33281b', band: '#5a4a34', hair: 0, palp: '#5a4530' },
  dangler: { ceph: '#34313b', hi: '#6c6a7e', dk: '#141218', abd: '#2a2830', pat: '#7a2626', leg: '#26232c', band: null, hair: 0, gloss: 1, palp: '#34313b' },
  spiderling: { ceph: '#35302a', hi: '#615749', dk: '#141210', abd: '#312b25', pat: '#4f321e', leg: '#221e19', band: '#3a342b', hair: 0, palp: '#4a4238' },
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
  const T = { coil: HSP.jumper.coil, lift: HSP.trapdoor.lift, pluck: HSP.orb.pluck, poise: HSP.huntsman.poise, crouch: HUM.spider.crouch }[e.hs];
  return T ? clamp(e.hAge / T, 0, 1) : 0;
}
// a body's leg lengths, from how far each foot must reach (so a foot in stance is always ON the ground)
const HSP_LEGS = {};
function hspLegs(kind) {
  if (HSP_LEGS[kind]) return HSP_LEGS[kind];
  const B = HSP_BODY[kind], out = [];
  for (let j = 0; j < 4; j++) {
    const reach = Math.hypot(Math.abs(B.rest[j] - B.hips[j]) + B.stride * 0.6, B.hc + 1.5) * B.arch;
    out.push({ a: reach * 0.47, b: reach * 0.53 });
  }
  return (HSP_LEGS[kind] = out);
}
function hspSidePose(e) {
  const kind = e.kind, B = HSP_BODY[kind], LL = hspLegs(kind), f = humFace(e), s = e.h / B.u, cx = e.x + e.w / 2;
  const tell = hspTellK(e);
  const down = !!e.disabled || e.hs === 'flipped';
  const inHole = kind === 'trapdoor' && (hspTrapHidden(e) || e.hs === 'lift' || (e.disabled && e.inHole));
  // 1 upright on the floor .. -1 upside down under the roof (it turns over through 0 as it drops)
  let fl = e.flip == null ? 1 : e.flip;
  if (down) fl = 1;
  const inv = fl < 0;
  const air = !down && !inv && !e.on && !inHole && (e.hs === 'leap' || e.hs === 'drop' || e.hs === 'fall' || e.hs === 'spring' || e.hs === 'pounce');
  const coil = e.hs === 'coil' || e.hs === 'crouch' ? tell : 0;
  const splay = e.hs === 'land' || e.hs === 'sprawl' || e.hs === 'recover' ? 1 - clamp(e.hAge / (HSP.jumper.land), 0, 1) * 0.6 : 0;
  const pose = e.hs === 'poise' ? tell : 0;
  // the surface line under (or over) it, and the body centre on it
  const feetY = e.y + e.h, roofY = e.y;
  let cy = inv ? roofY + B.hc * s : feetY - B.hc * s;
  cy += coil * 3.2 * s + splay * 2.6 * s;
  if (inv) cy += pose * 3 * s;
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
  // body-local -> world: x forward along the facing, y down (mirrored upside down / on its back)
  const R = (lx, ly) => [cx + f * lx * s, cy + ly * fy * s];
  const ceph = R(B.ceph[0], B.ceph[1]), abd = R(B.abd[0], B.abd[1]);
  // the abdomen: heavy ones hang a little; the jumper's lifts as it coils
  const abdLift = kind === 'jumper' ? -coil * 2 : 0;
  abd[1] += abdLift * s * fy;
  const legs = [];
  const gd = (e.walkD || 0) / (2 * B.stride * s);
  const surf = (x) => inv ? hspRoofAt(x) : hspGroundY(x, feetY);
  for (let i = 0; i < 8; i++) {
    const near = i < 4, j = i % 4;
    const hip = R(B.hips[j], near ? 1.2 : -0.6);
    let foot;
    if (down) {                                       // on its back: legs curled in over the belly
      const wig = e.hs === 'flipped' ? Math.sin((e.anim || 0) * 18 + i) * 2.5 : 0;
      foot = R(B.hips[j] * 0.5 + B.rest[j] * 0.12, 1.5 + (j % 2) * 1.2 + wig * 0.5);
    } else if (inHole && sink > 0.3) {                // in its burrow: legs folded under it, the forelegs at the rim
      if (j < 2 && e.hs === 'lift') foot = [e.holeX + f * (14 + j * 5 + tell * 8) * s, e.gy - 1];
      else if (j === 0 && hspTrapHidden(e)) foot = [e.holeX + f * 9 * s, e.gy + 1];
      else foot = R(B.rest[j] * 0.6, B.hc * 0.8);
    } else if (air) {                                 // in the air: the front pair reach ahead, the rest trail
      foot = j < 2 ? R(B.rest[j] * 1.15 + 4, 1 + j * 2) : R(B.rest[j] * 1.15, B.hc * 0.7 + j);
      if (e.hs === 'drop' || e.hs === 'fall') foot = R(B.rest[j] * 1.25, B.hc * 0.9);
    } else {
      // the gait: (L1 R2 L3 R4) and (R1 L2 R3 L4) half a cycle apart; duty 0.6
      const off = ((j + (near ? 0 : 1)) % 2) * 0.5, ph = ((gd + off) % 1 + 1) % 1;
      let dx, lift = 0;
      if (ph < 0.6) dx = B.stride * (0.5 - ph / 0.6);
      else { const v = (ph - 0.6) / 0.4; dx = -B.stride / 2 + B.stride * v; lift = Math.sin(Math.PI * v) * B.lift; }
      let fxl = (B.rest[j] + dx) * (1 + splay * 0.22 + pose * 0.25) + (near ? 0 : 1.5);
      if (coil && j === 0) foot = R(B.rest[j] * 0.75, -9 - 6 * coil);                      // the front pair raised
      else if (coil && j === 1) foot = R(B.rest[j] * 1.05, B.hc * (1 - coil * 0.15));
      if (!foot) { const fx = cx + f * fxl * s; foot = [fx, surf(fx) + (inv ? 1 : -1) * lift * s]; }
    }
    const fold = down ? 0.55 : 1, a = LL[j].a * s * fold, b = LL[j].b * s * fold;   // (curled on its back, the legs fold toward us: shorter)
    const k1 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, true), k2 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, false);
    // the knees stand away from the surface (above the body on the floor, below it on the roof);
    // on its back they fold out to the side
    // (on its back they fold in, tight over the belly: the knee nearer the body)
    const kk = down ? (Math.hypot(k1[0] - cx, k1[1] - cy) < Math.hypot(k2[0] - cx, k2[1] - cy) ? k1 : k2) : ((k1[1] < k2[1]) !== inv ? k1 : k2);
    legs.push({ near, j, hip, knee: [kk[0], kk[1]], foot: [kk[2], kk[3]] });
  }
  const fangHot = e.hs === 'coil' ? tell : e.hs === 'leap' ? 1 : e.hs === 'lift' ? tell : e.hs === 'burst' ? 1 : e.hs === 'poise' ? tell : e.hs === 'drop' ? 1 : e.hs === 'crouch' ? tell : 0;
  const legHot = e.hs === 'coil' ? tell : e.hs === 'lift' ? tell : e.hs === 'poise' ? tell * 0.6 : 0;
  const eye = R(B.ceph[0] + B.ceph[2] * 0.72, B.ceph[1] - B.ceph[3] * 0.25);
  const P = {
    kind, f, s, fy, inv, down, air, ceph, cephR: [B.ceph[2] * s, B.ceph[3] * s], abd, abdR: [B.abd[2] * s, B.abd[3] * s],
    rot: 0, eye, fang: R(B.ceph[0] + B.ceph[2] * 0.82, B.ceph[1] + B.ceph[3] * 0.7), legs, tell, fangHot, legHot, palpW: B.palpW * s,
    sink, hole: kind === 'trapdoor' ? { x: e.holeX, y: e.gy, lid: hspLidAngle(e), side: -f } : null,
    line: kind === 'jumper' && e.hs === 'leap' && e.leapFrom ? { x: e.leapFrom.x, y: e.leapFrom.y, bx: abd[0], by: abd[1] } : null,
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
  c.arc(b[0], b[1], wb, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, false);
  c.lineTo(a[0] - nx * wa, a[1] - ny * wa);
  c.arc(a[0], a[1], wa, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, false);
  c.closePath(); c.fill();
}
// one leg: femur hip->knee, tibia knee->ankle, metatarsus+tarsus ankle->foot, the ankle bowed on
// along the arch the knee began
function hspLeg(c, L, w, col, C, hot, kneeSide) {
  const h = L.hip, k = L.knee, f = L.foot;
  const lx = f[0] - k[0], ly = f[1] - k[1], ll = Math.hypot(lx, ly) || 1;
  let nx = -ly / ll, ny = lx / ll;
  // bow toward the side the knee stands on (so the leg is one arch)
  const kx = k[0] - (h[0] + f[0]) / 2, ky = k[1] - (h[1] + f[1]) / 2;
  if (nx * kx + ny * ky < 0) { nx = -nx; ny = -ny; }
  const an = [k[0] + lx * 0.58 + nx * ll * 0.07, k[1] + ly * 0.58 + ny * ll * 0.07];
  const tip = hspMix(col, '#000000', 0.3);
  c.fillStyle = col;
  hspSeg(c, h, k, w * 0.56, w * 0.44);
  hspSeg(c, k, an, w * 0.4, w * 0.3);
  c.fillStyle = tip;
  hspSeg(c, an, f, w * 0.27, w * 0.11);
  // its round: a lighter run along the upper side of each segment (the light on a tube, inside it)
  if (C.lit !== 0 && w > 1.2) {
    c.fillStyle = hspMix(col, C.hi || '#888888', 0.5); c.globalAlpha *= 0.55;
    for (const [a, b, wa] of [[h, k, w * 0.2], [k, an, w * 0.15]]) {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      let ox = -dy / d, oy = dx / d; if (oy > 0) { ox = -ox; oy = -oy; }
      const o = w * 0.22;
      hspSeg(c, [a[0] + ox * o + dx * 0.12, a[1] + oy * o + dy * 0.12], [b[0] + ox * o - dx * 0.12, b[1] + oy * o - dy * 0.12], wa, wa * 0.8);
    }
    c.globalAlpha /= 0.55;
  }
  if (C.band) {                                       // the ring at the knee and the ankle: pigment
    c.fillStyle = hot > 0 ? hspMix(C.band, TELL_COL, hot) : C.band;
    hspSeg(c, [k[0] + (an[0] - k[0]) * 0.06, k[1] + (an[1] - k[1]) * 0.06], [k[0] + (an[0] - k[0]) * 0.2, k[1] + (an[1] - k[1]) * 0.2], w * 0.38, w * 0.35);
    hspSeg(c, [an[0] + (f[0] - an[0]) * 0.05, an[1] + (f[1] - an[1]) * 0.05], [an[0] + (f[0] - an[0]) * 0.18, an[1] + (f[1] - an[1]) * 0.18], w * 0.26, w * 0.24);
  } else if (hot > 0) {
    c.fillStyle = hspMix(col, TELL_COL, hot * 0.8);
    hspSeg(c, k, an, w * 0.36, w * 0.27);
  }
  if (C.hair && w > 1.6) {                            // a few fine spines on the tibia (the huntsman's, the trapdoor's)
    c.strokeStyle = hspMix(col, '#000000', 0.2); c.lineWidth = Math.max(0.5, w * 0.1); c.lineCap = 'round';
    c.globalAlpha *= 0.7;
    c.beginPath();
    const dx = an[0] - k[0], dy = an[1] - k[1], d = Math.hypot(dx, dy) || 1, px2 = -dy / d, py2 = dx / d;
    for (let q = 1; q <= 3; q++) {
      const u = q / 4, x = k[0] + dx * u, y = k[1] + dy * u, sgn = q % 2 ? 1 : -1;
      c.moveTo(x + px2 * w * 0.3 * sgn, y + py2 * w * 0.3 * sgn);
      c.lineTo(x + px2 * w * 0.75 * sgn + dx / d * w * 0.9, y + py2 * w * 0.75 * sgn + dy / d * w * 0.9);
    }
    c.stroke(); c.globalAlpha /= 0.7;
  }
}
// a plate: an ellipse shaded from its own lit top to its dark underside — no line round it
function hspPlate(c, x, y, rx, ry, a, col, hi, dk, fy) {
  c.save(); c.translate(x, y); c.rotate(a || 0);
  const up = (fy || 1) >= 0 ? 1 : -1;
  const g = c.createRadialGradient(-rx * 0.18, -ry * 0.42 * up, Math.min(rx, ry) * 0.1, 0, 0, Math.max(rx, ry) * 1.05);
  g.addColorStop(0, hi); g.addColorStop(0.45, col); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill();
  c.restore();
}
function hspPaintAbd(c, p, C) {
  const [ax, ay] = p.abd, [rx, ry] = p.abdR, f = p.f, up = p.fy >= 0 ? 1 : -1, s = p.s;
  hspPlate(c, ax, ay, rx, ry, p.rot ? (p.f > 0 ? p.rot : -p.rot) : 0, C.abd, hspMix(C.abd, C.hi, 0.55), C.dk, p.fy);
  // the spinnerets at its tail (amber as an orb-weaver loads its flick)
  c.fillStyle = p.spinHot > 0 ? hspMix(C.dk, TELL_COL, p.spinHot) : C.dk;
  c.beginPath(); c.ellipse(ax - f * rx * 0.94, ay + up * ry * 0.18, rx * 0.16, ry * 0.12, 0, 0, 7); c.fill();
  c.save(); c.beginPath(); c.ellipse(ax, ay, rx, ry, 0, 0, 7); c.clip();
  switch (p.kind) {
    case 'jumper': {                                  // pale chevrons down its back
      c.fillStyle = C.pat;
      for (let k = 0; k < 3; k++) {
        const x0 = ax + f * rx * (0.35 - k * 0.38), y0 = ay - up * ry * 0.55;
        c.beginPath(); c.moveTo(x0 + f * 2.2 * s, y0); c.lineTo(x0 - f * 1.4 * s, y0 + up * ry * 0.32); c.lineTo(x0 - f * 3.4 * s, y0 + up * ry * 0.22);
        c.lineTo(x0, y0 - up * 0.4 * s); c.closePath(); c.globalAlpha = 0.8 - k * 0.18; c.fill();
      }
      c.globalAlpha = 1;
      c.fillStyle = C.pat; c.globalAlpha = 0.5;
      c.beginPath(); c.ellipse(ax + f * rx * 0.82, ay - up * ry * 0.1, rx * 0.16, ry * 0.7, 0, 0, 7); c.fill(); c.globalAlpha = 1;
      break;
    }
    case 'huntsman': {                                // mottled, dark spots
      c.fillStyle = C.pat;
      for (let k = 0; k < 6; k++) { const u = (k % 3) / 2 - 0.5, v = k < 3 ? -0.35 : 0.2;
        c.globalAlpha = 0.55; c.beginPath(); c.ellipse(ax + u * rx * 1.2, ay + v * ry * up, rx * 0.12, ry * 0.18, 0, 0, 7); c.fill(); }
      c.globalAlpha = 1; break;
    }
    case 'orbweaver': {                               // the folium: a dark leaf down its back, and the cross of pale dots
      c.fillStyle = C.pat; c.globalAlpha = 0.75;
      c.beginPath(); c.ellipse(ax - f * rx * 0.1, ay - up * ry * 0.35, rx * 0.8, ry * 0.42, 0, 0, 7); c.fill();
      c.globalAlpha = 1; c.fillStyle = C.dots;
      for (const [u, v] of [[0.3, -0.62], [0, -0.68], [-0.3, -0.6], [0.02, -0.38], [0.02, -0.86]]) { c.beginPath(); c.arc(ax + f * u * rx, ay + up * v * ry, 0.7 * s, 0, 7); c.fill(); }
      break;
    }
    case 'dangler': {                                 // a widow's kin: the red mark under its glossy black
      c.fillStyle = C.pat; c.beginPath(); c.ellipse(ax, ay + up * ry * 0.5, rx * 0.32, ry * 0.22, 0, 0, 7); c.fill();
      break;
    }
    case 'spiderling': {
      c.fillStyle = C.pat; c.globalAlpha = 0.7; c.beginPath(); c.ellipse(ax, ay - up * ry * 0.4, rx * 0.5, ry * 0.25, 0, 0, 7); c.fill(); c.globalAlpha = 1;
      break;
    }
  }
  if (C.gloss) {                                      // a glossy plate catches a soft sheen ON it (inside the body)
    const g = c.createRadialGradient(ax + f * rx * 0.2, ay - up * ry * 0.45, 0.5, ax + f * rx * 0.2, ay - up * ry * 0.45, rx * 0.55);
    g.addColorStop(0, 'rgba(210,205,220,0.22)'); g.addColorStop(1, 'rgba(210,205,220,0)');
    c.fillStyle = g; c.fillRect(ax - rx, ay - ry, rx * 2, ry * 2);
  }
  c.restore();
}
function hspPaintCeph(c, p, C, e) {
  const [x, y] = p.ceph, [rx, ry] = p.cephR, f = p.f, up = p.fy >= 0 ? 1 : -1, s = p.s;
  const hot = p.fangHot || 0;
  // the waist (pedicel): a short dark stalk
  c.fillStyle = C.dk;
  c.beginPath(); c.ellipse((x + p.abd[0]) / 2 + f * 1 * s, (y + p.abd[1]) / 2, Math.abs(x - p.abd[0]) * 0.22, ry * 0.3, 0, 0, 7); c.fill();
  // the chelicerae and fangs under the front
  const ch = [x + f * rx * 0.72, y + up * ry * 0.62];
  hspPlate(c, ch[0], ch[1], rx * 0.26, ry * 0.36, 0, hspMix(C.ceph, C.dk, 0.3), C.ceph, C.dk, p.fy);
  c.fillStyle = hot > 0 ? hspMix(C.dk, TELL_COL, hot) : C.dk;
  c.beginPath(); c.moveTo(ch[0] - f * rx * 0.12, ch[1] + up * ry * 0.2); c.quadraticCurveTo(ch[0] + f * rx * 0.2, ch[1] + up * ry * 0.55, ch[0] - f * rx * 0.05, ch[1] + up * ry * 0.75);
  c.lineTo(ch[0] - f * rx * 0.2, ch[1] + up * ry * 0.35); c.closePath(); c.fill();
  // the pedipalps: two short feelers at the front
  c.fillStyle = C.palp;
  const pw = p.palpW || 1.4 * s, pa = [x + f * rx * 0.75, y + up * ry * 0.25], pb = [pa[0] + f * rx * 0.45, pa[1] + up * ry * 0.45], pc = [pb[0] + f * rx * 0.28, pb[1] + up * ry * 0.1];
  hspSeg(c, pa, pb, pw * 0.55, pw * 0.45); hspSeg(c, pb, pc, pw * 0.45, pw * 0.55);
  // the carapace
  hspPlate(c, x, y, rx, ry, p.rot ? (p.f > 0 ? p.rot : -p.rot) : 0, C.ceph, C.hi, C.dk, p.fy);
  // the grooves from the fovea, inside the plate
  c.strokeStyle = hspMix(C.ceph, C.dk, 0.55); c.lineWidth = Math.max(0.6, 0.45 * s); c.lineCap = 'round'; c.globalAlpha = 0.7;
  c.beginPath();
  const fx0 = x - f * rx * 0.12, fy0 = y - up * ry * 0.35;
  for (const a of [-0.7, -0.2, 0.35]) { c.moveTo(fx0, fy0); c.lineTo(fx0 + f * Math.cos(a) * rx * 0.55, fy0 + up * Math.sin(a + 0.9) * ry * 0.45); }
  c.stroke(); c.globalAlpha = 1;
  // the eyes: the jumper's two great forward eyes, the rest a small cluster on the head
  if (p.kind === 'jumper') {
    const ex = x + f * rx * 0.86, ey = y - up * ry * 0.08;
    c.fillStyle = '#07080a'; c.beginPath(); c.ellipse(ex, ey, 2.3 * s, 2.6 * s, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(ex - f * 1.6 * s, ey - up * 2.6 * s, 1.1 * s, 1.1 * s, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(x + f * rx * 0.1, y - up * ry * 0.78, 0.9 * s, 0.9 * s, 0, 0, 7); c.fill();
    if (!p.down) c.fillStyle = 'rgba(200,210,220,0.55)', c.beginPath(), c.arc(ex + f * 0.6 * s, ey - up * 0.9 * s, 0.6 * s, 0, 7), c.fill();
    if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, ex, ey, e, 'hum');
  } else {
    c.fillStyle = '#0a090b';
    const ex = p.eye[0], ey = p.eye[1];
    for (const [u, v, r] of [[0, 0, 1.4], [-1.9, -0.9, 1.0], [-0.6, -1.9, 0.9], [-2.8, 0.4, 0.8]]) { c.beginPath(); c.arc(ex + f * u * s, ey + up * v * s, r * s, 0, 7); c.fill(); }
    if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, ex, ey, e, 'hum');
  }
}
function hspPaintSide(c, p, e) {
  hspAdapt(p);
  const C = HSP_PAL[p.kind] || HSP_PAL.spiderling, s = p.s, sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  // (thin legs: a spider's are long and fine, not a toy's)
  const W = HSP_BODY[p.kind] && HSP_BODY[p.kind].legW ? HSP_BODY[p.kind].legW.map(v => v * s * 0.7) : [1.55 * s, 1.4 * s, 1.35 * s, 1.5 * s];
  // a dangler's thread into its back (its own line; the room's silk is js/webs.js's)
  if (p.thread && !sil) {
    if (typeof webStrand === 'function') webStrand(c, p.thread.ax, p.thread.ay, p.thread.bx, p.thread.by, 0, p.thread.loose ? 0.6 : 0.15, simNow(), p.thread.loose ? 0.6 : 0.9, { seed: 3, discs: 1, w: 0.8 });
  }
  // a jumper's safety line, paid out behind it as it leaps
  if (p.line && !sil && typeof webStrand === 'function') webStrand(c, p.line.x, p.line.y, p.line.bx, p.line.by, 6, 0, simNow(), 0.7, { seed: 9, w: 0.6, discs: 1 });
  // a trapdoor: the burrow's dark mouth and its lid (the lid behind the body when thrown open)
  const H = p.hole;
  if (H) hspPaintHole(c, p, H, 0);
  const clip = H && p.sink > 0.02;
  if (clip) { c.save(); c.beginPath(); c.rect(H.x - 200, H.y - 400, 400, 400 + 1.5); c.clip(); }
  for (const L of p.legs) if (!L.near) hspLeg(c, L, W[L.j] * 0.92, hspMix(C.leg, '#000000', 0.38), Object.assign({}, C, { band: C.band ? hspMix(C.band, '#000000', 0.35) : null }), (L.j < 2 ? p.legHot : 0) || 0);
  hspPaintAbd(c, p, C);
  hspPaintCeph(c, p, C, e);
  for (const L of p.legs) if (L.near) hspLeg(c, L, W[L.j], C.leg, C, (L.j < 2 ? p.legHot : 0) || 0);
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
  const W = [1.3 * s, 1.15 * s, 1.0 * s, 1.2 * s];
  for (const L of p.legs) hspLeg(c, L, W[L.j], C.leg, C, 0);
  // the abdomen from above: round, the folium and its cross of pale dots
  const [ax, ay] = p.abd, [rx, ry] = p.abdR;
  hspPlate(c, ax, ay, rx, ry, 0, C.abd, hspMix(C.abd, C.hi, 0.5), C.dk, 1);
  c.save(); c.beginPath(); c.ellipse(ax, ay, rx, ry, 0, 0, 7); c.clip();
  c.fillStyle = C.pat; c.globalAlpha = 0.7;
  c.beginPath(); c.moveTo(ax, ay - ry * 1.05);
  for (let k = 0; k <= 6; k++) { const v = k / 6, w = Math.sin(v * Math.PI) * rx * 0.55 * (1 + 0.18 * Math.sin(v * 14)); c.lineTo(ax + w, ay - ry + v * ry * 2); }
  for (let k = 6; k >= 0; k--) { const v = k / 6, w = Math.sin(v * Math.PI) * rx * 0.55 * (1 + 0.18 * Math.sin(v * 14)); c.lineTo(ax - w, ay - ry + v * ry * 2); }
  c.closePath(); c.fill(); c.globalAlpha = 1;
  c.fillStyle = C.dots;
  for (const [u, v] of [[0, -0.45], [0, -0.15], [0, 0.15], [-0.28, -0.15], [0.28, -0.15]]) { c.beginPath(); c.arc(ax + u * rx, ay + v * ry, 0.75 * s, 0, 7); c.fill(); }
  c.restore();
  // the spinnerets at its top end (amber as it loads the flick)
  c.fillStyle = p.spinHot > 0 ? hspMix(C.dk, TELL_COL, p.spinHot) : C.dk;
  c.beginPath(); c.ellipse(ax, ay - ry * 0.98, 2.2 * s, 1.6 * s, 0, 0, 7); c.fill();
  // waist, carapace, fangs and palps at the bottom end (head down)
  const [x, y] = p.ceph, [crx, cry] = p.cephR;
  c.fillStyle = C.dk; c.beginPath(); c.ellipse(x, (y + ay + ry) / 2 - 1 * s, 2 * s, 2.4 * s, 0, 0, 7); c.fill();
  c.fillStyle = C.palp;
  for (const sd of [-1, 1]) hspSeg(c, [x + sd * 2.6 * s, y + cry * 0.6], [x + sd * 4.6 * s, y + cry * 1.25], 0.9 * s, 0.8 * s);
  c.fillStyle = p.fangHot > 0 ? hspMix(C.dk, TELL_COL, p.fangHot) : C.dk;
  for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(x + sd * 1.4 * s, y + cry * 0.95, 1.2 * s, 2 * s, sd * 0.25, 0, 7); c.fill(); }
  hspPlate(c, x, y, crx, cry, 0, C.ceph, C.hi, C.dk, 1);
  c.fillStyle = '#0a090b';
  for (const [u, v, r] of [[-1.3, 3.6, 0.9], [1.3, 3.6, 0.9], [-2.4, 2.6, 0.7], [2.4, 2.6, 0.7]]) { c.beginPath(); c.arc(x + u * s, y + v * s, r * s, 0, 7); c.fill(); }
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
  for (const kind of Object.keys(HSP_BODY)) {
    const rig = RIGS[kind];
    if (!rig || !rig.parts || typeof MEDIA_SRC === 'undefined') continue;
    for (const part of Object.keys(rig.parts)) MEDIA_SRC.images['hsp_' + kind + '_' + part] = 'assets/characters/hum/' + kind + '/' + part + '.webp';
    HSP_ART[kind] = { rig, ready: null };
    HUM_ART[kind] = { ready: () => hspArtReady(kind), paint: hspArtPaint };
  }
})();
function hspArtReady(kind) {
  const A = HSP_ART[kind]; if (!A) return false;
  if (A.ready) return true;
  if (typeof MEDIA_IMG === 'undefined') return false;
  for (const part of Object.keys(A.rig.parts)) { const im = MEDIA_IMG['hsp_' + kind + '_' + part]; if (!im || !im.naturalWidth) return false; }
  A.ready = 1; return true;
}
function hspArtPaint(c, p, e) {
  const A = HSP_ART[p.kind], P = A.rig.parts, im = (k) => MEDIA_IMG['hsp_' + p.kind + '_' + k];
  const bone = (k, a, b) => {
    const R = P[k]; if (!R) return; const I = im(k), ra = R.a || [0, R.h / 2], rb = R.b || [R.w, R.h / 2];
    const L = Math.hypot(rb[0] - ra[0], rb[1] - ra[1]) || 1, d = Math.hypot(b[0] - a[0], b[1] - a[1]), k2 = d / L;
    c.save(); c.translate(a[0], a[1]); c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.atan2(rb[1] - ra[1], rb[0] - ra[0]));
    c.scale(k2, k2 * (p.fy < 0 ? -1 : 1)); c.drawImage(I, -ra[0], -ra[1]); c.restore();
  };
  const plate = (k, at, r) => {
    const R = P[k]; if (!R) return; const I = im(k);
    c.save(); c.translate(at[0], at[1]); c.scale(p.f * r[0] * 2 / R.w, (p.fy < 0 ? -1 : 1) * r[1] * 2 / R.h); c.drawImage(I, -R.w / 2, -R.h / 2); c.restore();
  };
  const leg = (L) => { const an = [L.knee[0] + (L.foot[0] - L.knee[0]) * 0.58, L.knee[1] + (L.foot[1] - L.knee[1]) * 0.58]; bone('femur', L.hip, L.knee); bone('tibia', L.knee, an); bone('tarsus', an, L.foot); };
  for (const L of p.legs) if (!L.near) leg(L);
  plate('abdomen', p.abd, p.abdR || p.aR);
  plate('cephalothorax', p.ceph, p.cephR || [p.cR * 1.15, p.cR]);
  if (P.fang && p.fang) plate('fang', p.fang, [p.s * 2, p.s * 3]);
  for (const L of p.legs) if (L.near) leg(L);
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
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
