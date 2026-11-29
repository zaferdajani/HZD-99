// ===========================================================================
// THE HUM'S FOES — kingdom 6 (zone F), the hive (docs/INSECT_KINGDOMS.md,
// docs/HUM_BUILD.md: this file is the FOES builder's).
//
// Six machines, each built on what the real animal does:
//
//   WORKER (honeybee)  flies in threes in a loose formation; ONE peels off at a
//                      time — it drops out of the line and tilts its head at her
//                      (the tell), darts straight at where she was, and wheels
//                      away spent (the opening). The one that leaves the line is
//                      the one coming.
//   LANCER (wasp)      hovers, then AIMS — it stops dead and curls its abdomen
//                      under to point the sting at her (the tell, tracking, then
//                      locked: it stops turning) — and dives in a straight line.
//                      A miss drives the sting into the floor and it is STUCK a
//                      beat, wings thrashing (the opening). In the air its plate
//                      turns half of a blow.
//   GRUB (larva)       lies curled in its wax cell on the floor; it REARS up, head
//                      back (the tell), and spits a glob of wax on an arc. The wax
//                      sticks to her and slows her a moment. She can step out of
//                      the arc or cut the glob out of the air. After the spit it
//                      sags over the cell's lip (the opening).
//   NURSE (bee)        does not fight. It keeps its distance from her, flies to
//                      the most hurt of the others and MENDS it (a stream of wax
//                      from its mouth, a second and a half), and it lifts a downed
//                      one back into the fight. Cut it down first or the fight
//                      never ends. A blow breaks the mend.
//   DANGLER (spider)   hangs in the roof until she passes under, DROPS on its
//                      thread to her height, pulls back on it (the tell) and SWINGS
//                      through her. Strike the THREAD (above its body: an up-cut or
//                      a jump) and it falls, and lies on its back winded (the
//                      opening); then it gets up and hunts on the floor.
//   SPIDERLING         small but readable, low and in numbers: it walks its round
//                      in stops and starts, sees her, and comes scuttling; close
//                      in it CROUCHES (front legs up, the tell) and pounces; it
//                      lands splayed (the opening). They take turns.
//
// THEY SEE HER AND COME (js/sight.js): every one of them roams until it sees her,
// stands a beat, then comes. They are infected people like the meadow's machines
// (STORY_ACTOR_ROLES): her blow binds one, the crystal purifies it (finishCleanse
// -> pureGift), and it pays scrap like its peers.
//
// DRAWN IN CODE, AS STAND-INS (owner, 2026-11-28: "once [Higgsfield] has enough
// credits, we can improve those characters graphics"). Each is a plated machine:
// head, thorax, abdomen, jointed legs, beating wing plates (the spiders eight
// legs in an alternating gait, each foot set down on the ground under it). The
// POSE is computed from the simulation (HUM_POSE: world-space joints, a pure
// function of the body's state) and kept apart from the PAINTER (HUM_PAINT), so a
// fired parts sheet replaces the painter later (HUM_ART) without touching a
// fight. No light, rim, halo or outline round any body: the plates are fills,
// the seams are inside them, the tell is the acting part turning amber.
//
// HEARD AS REAL THINGS: every cue is a recording (tools/hum-audio.py, CC0,
// assets/CREDITS.md), wired through audio.js's FIGHT_VOICE — never an oscillator.
//
// tests/hum-foes.cjs plays every one of them.
// ===========================================================================
const HUM_KINDS = { worker: 'fly', lancer: 'fly', nurse: 'fly', grub: 'lie', dangler: 'hang', spiderling: 'walk' };
// every number is seconds or px; every wind-up is 0.40 s or more (combat-design §2)
const HUM = Object.freeze({
  worker: { peel: 0.5, dart: 0.55, dartV: 360, wheel: 0.75, spent: 0.4, gap: 0.9, first: 0.8, slot: 30,
    up: 110, side: 80, near: 380, armForm: 0.6, armDart: 0.6, buzz: 1.9 },
  lancer: { aim: 0.6, track: 0.36, diveV: 520, dive: 1.0, stuck: 1.1, rise: 0.6, cd: [1.4, 2.4],
    side: 130, up: 140, reach: 280, armAir: 0.6 },
  grub: { rear: 0.55, lock: 0.2, fly: 0.7, g: 700, sag: 0.8, cd: [1.6, 2.6], reach: 320, band: 150,
    slow: 1.3, globR: 9 },
  nurse: { flee: 170, keep: 230, mend: 1.2, mendK: 0.4, revive: 2.0, reviveK: 0.5, reach: 300, near: 70,
    revives: 3, cd: 0.8 },
  dangler: { see: 170, drop: 0.45, hang: [0.5, 0.9], wind: 0.5, swing: 0.45, back: 0.7, theta: 0.95,
    swings: 2, climb: 0.8, fall: 1.4, armHang: 0.5, reel: 80, thread: 22 },
  spider: { crouch: 0.4, pounce: 0.38, pvx: 320, pvy: -240, recover: 0.6, reach: 84, turn: 0.35,
    roam: [1.0, 2.4], pause: [0.5, 1.2] },
});
// the HURT BOX is the drawn body (types.js hurtBoxOf), in body-box units
const HUM_HB = { fly: [1.3, 1.25, 0.15], walk: [1.2, 1.35, 0.35], hang: [1.2, 1.3, 0.3] };
const HUM_PAL = {
  worker: { plate: '#c98a2b', dark: '#4a2f12', band: '#2b1c0e', hi: '#f2c46a', wing: '205,225,235', leg: '#3a2914' },
  lancer: { plate: '#d8b21c', dark: '#1d1a14', band: '#141210', hi: '#fbe27a', wing: '200,215,228', leg: '#24211b' },
  nurse:  { plate: '#e3c48a', dark: '#6b4e2a', band: '#8a6a3e', hi: '#fff0c8', wing: '222,232,238', leg: '#5a4326' },
  grub:   { plate: '#e8dcc0', dark: '#a38f6b', band: '#c7b48e', hi: '#fff8e6', cup: '#b98a3a', cupDk: '#6e4f1e' },
  dangler: { plate: '#3d3a44', dark: '#1a1820', band: '#5e2a2a', hi: '#77748a', leg: '#2a2730' },
  spiderling: { plate: '#4a4238', dark: '#201c18', band: '#6a3a22', hi: '#8a7e6a', leg: '#2e2822' },
};
// the art that replaces a painter, kind -> { ready(), paint(c, pose, e) } (empty until fired)
const HUM_ART = {};
// MORE KINDS, FROM OTHER FILES (js/hum-spiders.js: the spider cave's jumper, trapdoor, orb-weaver
// and huntsman): kind -> { init(e), hit(e) (a blow ended what it was doing), armour(e), hbox(e),
// shadow(e) (does it cast one now) }; every hook optional, read where the six kinds are read.
const HUM_EXT = {};

// ---- the recordings -------------------------------------------------------
// HOW LOUD EACH TAKE IS: its loudest tenth of a second, measured by tools/hum-audio.py
// (assets/source/audio/hum/cuts.json). A cue is played at the level that brings that to HUM_BODY —
// a machine of the hive is as loud as her own hit on it (tests/hum-foes.cjs J); `m` leans a cue
// over or under that, never past clipping.
const HUM_RMS = { hm_bee1: 0.385, hm_bee2: 0.174, hm_wasp: 0.164, hm_dive: 0.186, hm_sting: 0.168, hm_nurse: 0.366,
  hm_spit: 0.186, hm_wax: 0.167, hm_skit1: 0.169, hm_skit2: 0.162, hm_silk: 0.194, hm_snap: 0.205,
  sm_puff: 0.232, sm_bank: 0.277, sm_chain1: 0.182, sm_chain2: 0.162, sm_clank: 0.301, sm_douse: 0.23 };
const HUM_BODY = 0.12;
function humTake(k, m, rate, end) { const t = [k, Math.min(1.05, HUM_BODY / (HUM_RMS[k] || 0.2) * (m || 1)), rate || 1]; if (end) t.push(end); return t; }
// cue -> takes [recording, level, rate, rate it ends on]; heard through audio.js fightVoice
const HUM_VOICE = {
  hum_bee: [humTake('hm_bee1', 1.05), humTake('hm_bee2', 1.05, 1.04)],
  hum_peel: [humTake('hm_bee1', 1.3, 1.04, 1.3), humTake('hm_bee2', 1.3, 1.04, 1.3)],   // the buzz climbs: the warning rises
  hum_dart: [humTake('hm_dive', 1.1, 1.08)],
  hum_wasp: [humTake('hm_wasp', 1.05)],
  hum_aim: [humTake('hm_wasp', 1.3, 0.94, 1.3)],
  hum_dive: [humTake('hm_dive', 1.2, 0.92)],
  hum_sting: [humTake('hm_sting', 1.3)],
  hum_nurse: [humTake('hm_nurse', 1.05)],
  hum_mend: [humTake('hm_nurse', 1.15, 0.86, 1.06)],
  hum_rear: [humTake('hm_spit', 1.1, 0.72, 0.9)],
  hum_spit: [humTake('hm_spit', 1.4)],
  hum_wax: [humTake('hm_wax', 1.3)],
  hum_skit: [humTake('hm_skit1', 1.1), humTake('hm_skit2', 1.1)],
  hum_silk: [humTake('hm_silk', 1.1)],
  hum_snap: [humTake('hm_snap', 1.3)],
};
const HUM_TAKES = { hm_bee1: 'bee1', hm_bee2: 'bee2', hm_wasp: 'wasp', hm_dive: 'dive', hm_sting: 'sting', hm_nurse: 'nurse',
  hm_spit: 'spit', hm_wax: 'wax', hm_skit1: 'skit1', hm_skit2: 'skit2', hm_silk: 'silk', hm_snap: 'snap' };
(function humVoiceInstall() {
  if (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.audio)
    for (const k in HUM_TAKES) if (!MEDIA_SRC.audio[k]) MEDIA_SRC.audio[k] = 'assets/sfx/hum/' + HUM_TAKES[k] + '.ogg';
  if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, HUM_VOICE);
  // what they sound like when they see her, and how far they see (js/sight.js)
  if (typeof SIGHT_CUE !== 'undefined') Object.assign(SIGHT_CUE, { worker: 'hum_bee', lancer: 'hum_wasp', nurse: 'hum_nurse',
    grub: 'hum_rear', dangler: 'hum_silk', spiderling: 'hum_skit' });
  if (typeof SIGHT_RANGE !== 'undefined') Object.assign(SIGHT_RANGE, { worker: 360, lancer: 380, nurse: 360, grub: 320, dangler: 400 });   // (the dangler looks DOWN from the roof: a room's height)
  if (typeof SIGHT_CHASE !== 'undefined') Object.assign(SIGHT_CHASE, { spiderling: 1.7, dangler: 1.4 });
  if (typeof SIGHT_ALERT !== 'undefined') Object.assign(SIGHT_ALERT, { spiderling: 0.35, grub: 0.45 });
})();

// ---- shared helpers ---------------------------------------------------------
function humIs(e) { return !!e && !!HUM_KINDS[e.kind] && !(typeof isHero === 'function' && isHero()); }
function humActive(e) { return !!e && !e.dead && !e.disabled && !e.calm && !e.rescued && !((e.hypnoT || 0) > 0); }
function humSet(e, s, t) { e.hs = s; e.hT = t || 0; e.hAge = 0; }
function humSide(a, b) { return Math.sign(a - b) || 1; }
// the floor under x, near y (the surface curve where there is one)
function humGround(x, nearY) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  if (gc && Math.abs(gc[0] - nearY) < TILE * 1.2) return gc[0];
  const tx = Math.floor(x / TILE);
  for (let ty = Math.floor((nearY - TILE) / TILE); ty < Math.floor((nearY + TILE * 2) / TILE); ty++) {
    const c = typeof tileAt === 'function' ? tileAt(tx, ty) : '.';
    if ((c === '#' || c === 'B' || c === '=') && !(typeof solidAt === 'function' && solidAt(tx, ty - 1))) return ty * TILE;
  }
  return nearY;
}
// two-bone IK: the knee of a limb from hip (hx,hy) to foot (fx,fy), bones a and b; `up` picks the side
function humIK(hx, hy, fx, fy, a, b, up) {
  let dx = fx - hx, dy = fy - hy, d = Math.hypot(dx, dy) || 1e-3;
  const dm = Math.min(a + b - 0.01, Math.max(Math.abs(a - b) + 0.01, d));
  if (dm !== d) { dx *= dm / d; dy *= dm / d; d = dm; }
  const ang = Math.atan2(dy, dx), A = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  const k = ang + (up ? -A : A);
  return [hx + Math.cos(k) * a, hy + Math.sin(k) * a, hx + dx, hy + dy];
}
function humHurt(e, move) {
  if (player.dead) return;
  player.hurt(DF().edmg, e.x + e.w / 2, e.kind + '.' + move, e);
}
function humStrike(e, k) { e.strike = humBox(e, k); e.strikeMove = e.hs; }
function humBox(e, k) { const w = e.w * k, h = e.h * k; return { x: e.x + e.w / 2 - w / 2, y: e.y + e.h / 2 - h / 2, w, h }; }

// ONE STRENGTH, AND A BODY ITS SIZE: the traits a common machine rolls are taken off
// (a marked ring over the head is a ring round a body), the fliers lose the feet they
// were given, and each kind's own clocks start at a number.
function humEnsure(e) {
  if (e._hum) return;
  e._hum = 1;
  let th = 1, ts = 1;
  for (const tr of e.traits || []) if (typeof TRAITS !== 'undefined' && TRAITS[tr]) { th *= TRAITS[tr].hp || 1; ts *= TRAITS[tr].spd || 1; }
  e.traits = []; e.spd /= ts; e.hp = e.hpMax0 = Math.round((e.hpMax0 || e.hp) / th);
  const fam = HUM_KINDS[e.kind];
  if (fam === 'fly' || fam === 'hang') { e.stepUp = 0; e.on = false; }
  e.hs = 'idle'; e.hT = 0; e.hAge = 0; e.hideK = 1; e.strike = null; e.atkCD = rnd(0.6, 1.4);
  e.home = { x: e.x + e.w / 2, y: e.y + e.h / 2 };
  if (e.kind === 'worker') humFlightJoin(e);
  if (e.kind === 'dangler') humDanglerInit(e);
  if (e.kind === 'spiderling') { e.roamT = rnd(0.4, 1.4); e.pauseT = 0; }
  if (e.kind === 'nurse') { e.revN = 0; }
  if (HUM_EXT[e.kind] && HUM_EXT[e.kind].init) HUM_EXT[e.kind].init(e);
}

// ---- the worker's flight -----------------------------------------------------
// up to three workers that start near each other fly as one; the formation has
// a centre that roams their home, or stations itself over her once any of them
// has seen her, and it hands the attack to ONE of them at a time.
function humFlightJoin(e) {
  const near = (G.enemies || []).find(o => o !== e && o.kind === 'worker' && o.flight && o.flight.members.length < 3
    && Math.hypot(o.flight.home.x - e.home.x, o.flight.home.y - e.home.y) < 260);
  if (near) { e.flight = near.flight; e.slot = e.flight.members.length; e.flight.members.push(e); return; }
  e.flight = { members: [e], home: { x: e.home.x, y: e.home.y }, c: { x: e.home.x, y: e.home.y }, t: rnd(0, 6),
    nextT: HUM.worker.first, turn: 0, aware: 0, buzzT: rnd(0.3, 1.2) };
  e.slot = 0;
}
function humFlightLead(fl) { return fl.members.find(humActive) || null; }
function humFlightStep(fl, dt, px, py) {
  const T = HUM.worker, live = fl.members.filter(humActive);
  fl.t += dt;
  fl.aware = live.some(m => (m.aware || 0) === 2 || (m.hurtT || 0) > 0) ? 2 : live.some(m => (m.aware || 0) > 0) ? 1 : 0;
  let tx, ty;
  if (fl.aware === 2 && !player.dead) {
    const side = humSide(fl.c.x, px);
    tx = px + side * T.side; ty = player.y - T.up + Math.sin(fl.t * 1.3) * 8;
  } else { tx = fl.home.x + Math.sin(fl.t * 0.5) * 70; ty = fl.home.y + Math.sin(fl.t * 0.9) * 10; }
  // the centre is a point, flown at the flight's own pace (and never through rock: it rests at a wall)
  const sp = (live[0] ? live[0].spd : 120) * (fl.aware === 2 ? 0.9 : 0.45), dx = tx - fl.c.x, dy = ty - fl.c.y, d = Math.hypot(dx, dy) || 1;
  const step = Math.min(d, sp * dt), nx = fl.c.x + dx / d * step, ny = fl.c.y + dy / d * step;
  if (!(typeof solidAt === 'function' && solidAt(Math.floor(nx / TILE), Math.floor(ny / TILE)))) { fl.c.x = nx; fl.c.y = ny; }
  // its wings, heard: the flight buzzes as it flies (a recorded bee, never the same take twice running)
  if ((fl.buzzT -= dt) <= 0) { fl.buzzT = T.buzz + rnd(-0.3, 0.4); if (Math.abs(fl.c.x - px) < 560) sfx('hum_bee'); }
  // ONE AT A TIME: the attack is handed round the line, and only to a worker in its place in it
  if (fl.aware === 2 && !player.dead) {
    const out = live.some(m => m.hs === 'peel' || m.hs === 'dart');
    if (!out && (fl.nextT -= dt) <= 0) {
      const inLine = live.filter(m => m.hs === 'form' && Math.hypot(m.x + m.w / 2 - px, m.y + m.h / 2 - py) < T.near);
      if (inLine.length) {
        const m = inLine[fl.turn++ % inLine.length];
        humSet(m, 'peel', T.peel); m.faceTo = humSide(px, m.x + m.w / 2);
        sfx('hum_peel'); sfx('tell');
      } else fl.nextT = 0.3;
    }
  }
}
function humSlot(e) {
  const fl = e.flight, i = e.slot % 3, O = [[-HUM.worker.slot, 4], [0, -16], [HUM.worker.slot, 6]][i];
  return { x: fl.c.x + O[0] + Math.sin(e.anim * 1.7 + i * 2.1) * 6, y: fl.c.y + O[1] + Math.sin(e.anim * 2.3 + i) * 4 };
}
function humWorkerStep(e, dt, px, py, cx, cy) {
  const T = HUM.worker, fl = e.flight;
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  if (humFlightLead(fl) === e) humFlightStep(fl, dt, px, py);
  switch (e.hs) {
    case 'peel': {                                   // THE TELL: it drops out of the line, head at her
      const s = humSlot(e), side = humSide(cx, px);
      const k = smoothK(FLY_K.hold, dt);
      e.vx = lerp(e.vx, ((s.x + side * 14) - cx) * 2.2, k); e.vy = lerp(e.vy, ((s.y + 26) - cy) * 2.2, k);
      e.faceTo = humSide(px, cx);
      moveEnt(e, dt);
      if (e.hT <= 0) {
        // the line is LOCKED here, at the end of the tell: a step after it is a miss
        const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1;
        e.dvx = dx / d * T.dartV; e.dvy = dy / d * T.dartV; e.dTo = { x: px, y: py };
        humSet(e, 'dart', T.dart); sfx('hum_dart');
      }
      return;
    }
    case 'dart': {                                   // committed: straight, at where she was
      e.vx = e.dvx; e.vy = e.dvy; e.faceTo = Math.sign(e.dvx) || e.faceTo;
      const col = moveEnt(e, dt);
      humStrike(e, 0.9);
      const past = ((cx - e.dTo.x) * e.dvx + (cy - e.dTo.y) * e.dvy) / T.dartV > 60;
      if (e.hT <= 0 || col.l || col.r || col.u || col.d || past) {
        humSet(e, 'wheel', T.wheel); fl.nextT = T.gap;
        if (col.d && !G.artProbe) burst(cx, e.y + e.h, 5, '#9a7a4a', 120, 0.3, 300, 2);
      }
      return;
    }
    case 'wheel': {                                  // THE OPENING: spent, it slows and turns back up
      const s = humSlot(e), k = smoothK(FLY_K.riseX, dt);
      // (it hangs where it struck, wings labouring, for the first half — within her reach — then climbs
      // back to its place: an opening that has already flown off over her head is not an opening)
      if (e.hAge < HUM.worker.spent) { const kh = smoothK(FLY_K.hold, dt); e.vx = lerp(e.vx, 0, kh); e.vy = lerp(e.vy, 12, kh); }
      else { e.vx = lerp(e.vx, (s.x - cx) * 0.6, k); e.vy = lerp(e.vy, Math.min(-40, (s.y - cy) * 0.6), smoothK(FLY_K.riseY * 0.4, dt)); }
      moveEnt(e, dt);
      if (e.hT <= 0) humSet(e, 'form');
      return;
    }
    default: {                                       // in its place in the line
      if (e.hs !== 'form') humSet(e, 'form');
      const s = humSlot(e);
      flySteer(e, s.x, s.y, e.spd * (fl.aware === 2 ? 1 : 0.6), dt);
      e.faceTo = aw > 0 || fl.aware > 0 ? humSide(px, cx) : (Math.abs(e.vx) > 14 ? Math.sign(e.vx) : e.faceTo || 1);
      moveEnt(e, dt);
    }
  }
}

// ---- the lancer -------------------------------------------------------------
function humLancerStep(e, dt, px, py, cx, cy) {
  const T = HUM.lancer;
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  switch (e.hs) {
    case 'aim': {                                    // THE TELL: dead still, the abdomen curling under at her
      const k = smoothK(FLY_K.hold, dt); e.vx = lerp(e.vx, 0, k); e.vy = lerp(e.vy, 0, k);
      // it TRACKS her through the first part of the aim, then the head stops turning: locked
      if (e.hAge < T.track) { e.aimX = lerp(e.aimX, px, smoothK(14, dt)); e.aimY = lerp(e.aimY, py, smoothK(14, dt)); }
      e.faceTo = humSide(e.aimX, cx); moveEnt(e, dt);
      if (e.hT <= 0) {
        const dx = e.aimX - cx, dy = e.aimY - cy, d = Math.hypot(dx, dy) || 1;
        e.dvx = dx / d * T.diveV; e.dvy = dy / d * T.diveV; humSet(e, 'dive', T.dive); sfx('hum_dive');
      }
      return;
    }
    case 'dive': {                                   // straight down the line it locked
      e.vx = e.dvx; e.vy = e.dvy; e.faceTo = Math.sign(e.dvx) || e.faceTo;
      const col = moveEnt(e, dt);
      humStrike(e, 0.95);
      if (col.d) {                                    // THE MISS: the sting goes into the floor
        humSet(e, 'stuck', T.stuck); e.vx = e.vy = 0; sfx('hum_sting');
        if (!G.artProbe) burst(cx + e.faceTo * e.w * 0.3, e.y + e.h, 8, '#c9a25a', 150, 0.35, 420, 2);
      } else if (col.l || col.r || col.u || e.hT <= 0) { humSet(e, 'rise', T.rise); e.vy = -120; }
      return;
    }
    case 'stuck': {                                  // THE OPENING: it pulls at the sting, wings thrashing
      e.vx = 0; e.vy = 60; moveEnt(e, dt); e.on = true;
      if (e.hT <= 0) { humSet(e, 'rise', T.rise); e.vy = -170; e.on = false; atkReset(e); }
      return;
    }
    case 'rise': {
      e.vy = lerp(e.vy, -110, smoothK(4, dt)); e.vx = lerp(e.vx, 0, smoothK(3, dt));
      moveEnt(e, dt);
      if (e.hT <= 0) humSet(e, 'hover');
      return;
    }
    default: {
      if (e.hs !== 'hover') humSet(e, 'hover');
      if (aw === 2 && !player.dead) {
        const side = humSide(cx, px);
        flySteer(e, px + side * T.side, player.y - T.up + Math.sin(e.anim * 1.6) * 6, e.spd, dt);
        e.faceTo = humSide(px, cx);
        if ((e.atkCD -= dt * (e.attackSpeed || 1)) <= 0 && Math.abs(px - cx) < T.reach && cy < py - 30
            && sightClear(cx, cy, px, py)) {
          humSet(e, 'aim', T.aim); e.aimX = px; e.aimY = py; sfx('hum_aim'); sfx('tell');
        }
      } else if (aw === 1) {
        const k = smoothK(FLY_K.hold, dt); e.vx = lerp(e.vx, 0, k); e.vy = lerp(e.vy, 0, k); e.faceTo = humSide(px, cx);
      } else {
        flySteer(e, e.home.x + Math.sin(e.anim * 0.6) * 2.5 * TILE, e.home.y + Math.sin(e.anim * 1.3) * 6, e.spd * 0.45, dt);
        if (Math.abs(e.vx) > 14) e.faceTo = Math.sign(e.vx);
      }
      moveEnt(e, dt);
    }
  }
}
function atkReset(e) { const R = HUM.lancer.cd; e.atkCD = rnd(R[0], R[1]) * (1 - (e.iq || 0) * 0.25); }

// ---- the grub ----------------------------------------------------------------
// its wax: a projectile like the game's others (G.projs), so her blade can cut it out of the air
class HumGlob {
  constructor(x, y, vx, vy, owner) { this.x = x; this.y = y; this.vx = vx; this.vy = vy; this.r = HUM.grub.globR; this.dead = false;
    this.friendly = false; this.color = '#4a3414'; this.owner = owner; this.t = 0; }   // (dark: the frame's light pass lights every projectile by its colour, and wax is no lamp)
  box() { return { x: this.x - this.r, y: this.y - this.r, w: this.r * 2, h: this.r * 2 }; }
  update(dt) {
    this.t += dt; this.vy += HUM.grub.g * dt; this.x += this.vx * dt; this.y += this.vy * dt;
    if (!player.dead && aabb(this.box(), player)) {
      // IT STICKS: no blow, a weight — she runs at half her pace a moment (Player.slowT), wax on her
      player.slowT = Math.max(player.slowT || 0, HUM.grub.slow); player.humWaxT = HUM.grub.slow;
      sfx('hum_wax'); this.dead = true;
      if (!G.artProbe) burst(this.x, this.y, 9, '#c99a44', 140, 0.4, 500, 2.6);
      G.humWaxHits = (G.humWaxHits | 0) + 1;
      return;
    }
    if (typeof solidAt === 'function' && (solidAt(Math.floor(this.x / TILE), Math.floor((this.y + this.r) / TILE)) || this.t > 3 || this.y > G.roomDef.h * TILE + 40)) {
      this.dead = true; if (!G.artProbe) burst(this.x, this.y, 7, '#b88a3a', 110, 0.35, 500, 2.4);
    }
  }
  draw(c) {
    c.save();
    const g = c.createRadialGradient(this.x - 2, this.y - 3, 1, this.x, this.y, this.r);
    g.addColorStop(0, '#f2d28a'); g.addColorStop(0.6, '#c99434'); g.addColorStop(1, '#8a5e1c');
    c.fillStyle = g; c.beginPath();
    const st = clamp(Math.hypot(this.vx, this.vy) / 600, 0, 0.5), a = Math.atan2(this.vy, this.vx);
    c.ellipse(this.x, this.y, this.r * (1 + st), this.r * (1 - st * 0.4), a, 0, 7); c.fill();
    c.restore();
  }
}
function humGrubStep(e, dt, px, py, cx, cy) {
  const T = HUM.grub;
  e.vy += 2000 * dt; e.vx = 0; moveEnt(e, dt);
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  e.faceTo = aw > 0 ? humSide(px, cx) : (e.faceTo || e.dir || 1);
  switch (e.hs) {
    case 'rear': {                                  // THE TELL: it rears up out of its cell, head back
      if (e.hT > T.lock) { e.aimX = px; e.aimY = player.y + player.h * 0.4; }
      if (e.hT <= 0) {
        const f = e.faceTo, sx = cx + f * e.w * 0.32, sy = e.y - e.h * 0.35, Tf = T.fly;
        G.projs.push(new HumGlob(sx, sy, (e.aimX - sx) / Tf, (e.aimY - sy - 0.5 * T.g * Tf * Tf) / Tf, e));
        sfx('hum_spit'); humSet(e, 'sag', T.sag); e.atkCD = rnd(T.cd[0], T.cd[1]);
      }
      return;
    }
    case 'sag': if (e.hT <= 0) humSet(e, 'lie'); return;          // THE OPENING: slumped over the lip
    default:
      if (e.hs !== 'lie') humSet(e, 'lie');
      if (aw === 2 && !player.dead && (e.atkCD -= dt * (e.attackSpeed || 1)) <= 0 && Math.abs(px - cx) < T.reach && Math.abs(py - cy) < T.band) {
        humSet(e, 'rear', T.rear); e.aimX = px; e.aimY = py; sfx('hum_rear'); sfx('tell');
      }
  }
}

// ---- the nurse -----------------------------------------------------------------
function humNurseWard(e) {
  let best = null, bk = 0;
  for (const o of G.enemies || []) {
    if (o === e || !HUM_KINDS[o.kind] || o.dead || o.rescued || o.calm || o.kind === 'nurse') continue;
    const d = Math.hypot(o.x - e.x, o.y - e.y); if (d > HUM.nurse.reach) continue;
    // a downed one first (it can be lifted back), then the most hurt
    const down = o.disabled && o.storyKey && (e.revN | 0) < HUM.nurse.revives && G.save && G.save.rescues && G.save.rescues[o.storyKey] === 'disabled';
    const k = down ? 2 : (!o.disabled && o.hp < o.hpMax0 * 0.85) ? 1 + (1 - o.hp / o.hpMax0) * 0.5 : 0;
    if (k > bk) { bk = k; best = o; }
  }
  return best;
}
function humNurseStep(e, dt, px, py, cx, cy) {
  const T = HUM.nurse;
  let aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  // it is part of the fight its sisters are in, seen or not
  if (aw < 2 && (G.enemies || []).some(o => o !== e && HUM_KINDS[o.kind] && humActive(o) && (o.aware || 0) === 2 && Math.hypot(o.x - e.x, o.y - e.y) < T.reach)) { e.aware = 2; aw = 2; }
  const dp = Math.hypot(px - cx, py - cy), away = humSide(cx, px);
  // she is RIGHT ON IT: whatever it saw or did not, it feels her and it is in the fight
  // (it used to need its own sight or a sister's for this, and a nurse whose sisters were past its
  // reach and whose look had not come round yet drifted on toward her: tests/hum-foes.cjs D)
  if (!player.dead && dp < T.flee) { e.aware = 2; aw = 2; }
  if (e.hs === 'mend') {
    const w = e.ward;
    const lost = !w || w.dead || w.rescued || w.calm || (e.mendDown && !w.disabled) || (!e.mendDown && w.disabled);
    // a blow breaks it, and so does her coming close: it will not be caught at it
    if (lost || (e.hurtT || 0) > 0 || dp < T.flee) { humSet(e, 'hover'); e.atkCD = T.cd; e.ward = null; }
    else {
      const k = smoothK(FLY_K.hold, dt); e.vx = lerp(e.vx, 0, k); e.vy = lerp(e.vy, 0, k); moveEnt(e, dt);
      e.faceTo = humSide(w.x + w.w / 2, cx);
      if (e.hT <= 0) {
        if (e.mendDown) {
          w.disabled = false; w.hp = Math.round(w.hpMax0 * T.reviveK); w.hurtT = 0; w.aware = 2; w.cleanseT = 0;
          if (G.save && G.save.rescues && w.storyKey) { delete G.save.rescues[w.storyKey]; if (typeof persist === 'function') persist(); }
          e.revN = (e.revN | 0) + 1;
        } else w.hp = Math.min(w.hpMax0, w.hp + Math.round(w.hpMax0 * T.mendK));
        G.humMends = (G.humMends | 0) + 1;
        if (!G.artProbe) burst(w.x + w.w / 2, w.y + w.h / 2, 10, '#e9c46a', 90, 0.5, -30, 2.2);
        humSet(e, 'hover'); e.atkCD = T.cd; e.ward = null;
      }
    }
    return;
  }
  if (e.hs !== 'hover') humSet(e, 'hover');
  let tx, ty;
  if (aw === 2 && !player.dead) {
    const w = (e.atkCD -= dt) <= 0 ? humNurseWard(e) : null;
    if (dp < T.flee) { tx = cx + away * 220; ty = Math.min(cy, player.y - 50); }            // she is close: away from her
    else if (w) {
      const wx = w.x + w.w / 2, wy = w.disabled ? w.y - 40 : w.y - 20;
      tx = wx + humSide(wx, px) * 40; ty = wy - 30;
      if (Math.abs(tx - px) < T.keep) tx = px + humSide(tx, px) * T.keep;
      if (Math.hypot(cx - wx, cy - wy) < T.near + 30 && dp > T.flee) {
        e.ward = w; e.mendDown = !!w.disabled; humSet(e, 'mend', w.disabled ? T.revive : T.mend); sfx('hum_mend');
      }
    } else {
      // nobody to mend yet: it keeps WITH ITS SISTERS, off her, never closer to her than the keep —
      // a nurse that waited by her instead flew out of reach of the very ones it mends
      let sx = 0, sy = 0, n = 0;
      for (const o of G.enemies || []) if (o !== e && HUM_KINDS[o.kind] && o.kind !== 'nurse' && humActive(o) && Math.hypot(o.x - e.x, o.y - e.y) < T.reach * 1.4) { sx += o.x + o.w / 2; sy += o.y; n++; }
      if (n) { sx /= n; sy /= n; tx = sx + humSide(sx, px) * 50; ty = sy - 50; if (Math.abs(tx - px) < T.keep) tx = px + humSide(tx, px) * T.keep; }
      else { tx = px + away * T.keep; ty = player.y - 120; }
    }
    e.faceTo = humSide(px, cx);
  } else { tx = e.home.x + Math.sin(e.anim * 0.5) * 50; ty = e.home.y + Math.sin(e.anim * 1.1) * 8; if (Math.abs(e.vx) > 14) e.faceTo = Math.sign(e.vx); }
  // the room is the room: not out through its walls
  tx = clamp(tx, 30, G.roomDef.w * TILE - 30);
  // close to her it does not drift off, it BOLTS: straight away from her at once (a startled bee),
  // not eased round on the cruising steer that would carry it on toward her for a beat
  if (!player.dead && dp < T.flee) {
    const ux = (cx - px) / (dp || 1), uy = Math.min(-0.35, (cy - py) / (dp || 1)), k = smoothK(14, dt);
    e.vx = lerp(e.vx, ux * e.spd * 1.3, k); e.vy = lerp(e.vy, uy * e.spd * 1.3, k); moveEnt(e, dt);
  } else { flySteer(e, tx, ty, e.spd, dt); moveEnt(e, dt); }
}

// ---- the dangler -----------------------------------------------------------------
function humDanglerInit(e) {
  const cx = e.x + e.w / 2, tx = Math.floor(cx / TILE);
  let ay = null;
  for (let ty = Math.floor(e.y / TILE); ty > Math.floor(e.y / TILE) - 14 && ty >= -2; ty--)
    if (typeof solidAt === 'function' && solidAt(tx, ty)) { ay = (ty + 1) * TILE; break; }
  if (ay == null) ay = e.y - 3 * TILE;            // no roof over it: a thread from as high as it can be seen
  e.ax = cx; e.ay = ay; e.threaded = true; e.th = 0; e.thV = 0;
  e.Lmin = e.h * 0.7; e.L = e.Lmin; e.Lgo = e.Lmin; e.swN = 0;
  // the floor under its anchor, the furthest the thread can let it down
  let fy = null; for (let ty = Math.floor(ay / TILE); ty < Math.floor(ay / TILE) + 20; ty++) if (solidAt(tx, ty)) { fy = ty * TILE; break; }
  e.Lmax = Math.max(e.Lmin, (fy == null ? ay + 8 * TILE : fy) - ay - e.h * 0.6 - 4);
  e.hideAt = function (x, y) { return humDanglerHideAt(this, x, y); };
  // (it is put on its thread by its first step, not here: a body drawn before it has ever stepped
  // stands where it was made — tests/foescale.cjs draws one so)
}
function humDanglerPlace(e) {
  const bx = e.ax + Math.sin(e.th) * e.L, by = e.ay + Math.cos(e.th) * e.L;
  e.x = bx - e.w / 2; e.y = by - e.h / 2; e._placed = 1;
}
// THE THREAD IS ITS WEAK POINT: a blow above its body, on the line up to the roof, cuts it
function humDanglerHideAt(e, x, y) {
  if (!e.threaded || e.disabled) return e.hideB == null ? 1 : e.hideB;
  if (humThreadStruck(e, x, y)) { humDanglerCut(e); return 0; }
  return e.hideB == null ? 1 : e.hideB;
}
// does this blow meet the silk above its body? The blade's own drawn shape (js/hitshape.js) against
// the thread, piece by piece from its back up to the roof; a blow with no swing (a thrown edge) by its point
function humThreadStruck(e, x, y) {
  const bx = e.x + e.w / 2, top = e.y + 2, vx = bx - e.ax, vy = top - e.ay, L = Math.hypot(vx, vy) || 1, R = HUM.dangler.thread;
  if (typeof player !== 'undefined' && player && player.swing && typeof swingTouches === 'function') {
    for (let d = 4; d < Math.min(L, 320); d += 10) {
      const px = bx - vx / L * d, py = top - vy / L * d;
      if (swingTouches(player, { x: px - 4, y: py - 6, w: 8, h: 12 })) return true;
    }
    return false;
  }
  const u = clamp(((x - e.ax) * vx + (y - e.ay) * vy) / (L * L), 0, 1);
  return Math.hypot(x - (e.ax + vx * u), y - (e.ay + vy * u)) < R && y < top + 4;
}
function humDanglerCut(e) {
  if (!e.threaded) return;
  e.threaded = false;
  // it keeps the swing it had: thrown along the arc's tangent
  const v = e.thV * e.L;
  e.vx = Math.cos(e.th) * v; e.vy = -Math.sin(e.th) * v * 0.4 + 40;
  e.stub = Math.min(e.L * 0.5, 60);
  humSet(e, 'fall', 2); sfx('hum_snap');
  if (!G.artProbe) burst(e.x + e.w / 2, e.y, 6, '#d8d8e0', 90, 0.4, 200, 1.6);
  G.humCuts = (G.humCuts | 0) + 1;
}
function humDanglerStep(e, dt, px, py, cx, cy) {
  const T = HUM.dangler;
  if (!e.threaded) { humSpiderGround(e, dt, px, py, cx, cy); return; }
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 1) : 2;
  const side = humSide(px, e.ax);
  // how far down it lets itself: to her chest, as far as the floor allows
  const want = clamp(player.y + player.h * 0.35 - e.ay, e.Lmin, e.Lmax);
  const th0 = e.th;
  switch (e.hs) {
    case 'drop':                                      // down the silk, fast
      e.L = lerp(e.Lgo0, e.Lgo, clamp(e.hAge / T.drop, 0, 1) ** 0.6); e.th = lerp(e.th, 0, smoothK(6, dt));
      if (e.hT <= 0) humSet(e, 'hang', rnd(T.hang[0], T.hang[1]));
      break;
    case 'hang':
      e.L += clamp(want - e.L, -T.reel * dt, T.reel * dt);
      e.th = lerp(e.th, Math.sin(e.anim * 1.6) * 0.1, smoothK(4, dt)); e.faceTo = side;
      if (aw === 0 || Math.abs(px - e.ax) > 300) { humSet(e, 'climb', T.climb); e.Lgo0 = e.L; break; }
      if (e.hT <= 0) {
        if (e.swN >= T.swings) { e.swN = 0; humSet(e, 'climb', T.climb); e.Lgo0 = e.L; }
        else if (Math.abs(px - e.ax) < e.L * Math.sin(T.theta) + 60) { e.sw = side; humSet(e, 'windprep', T.wind); sfx('tell'); }
        else humSet(e, 'hang', 0.3);
      }
      break;
    case 'windprep':                                  // THE TELL: it pulls back up its arc, away from her, fangs up
      e.th = lerp(e.th, -e.sw * T.theta, smoothK(7, dt)); e.faceTo = e.sw;
      if (e.hT <= 0) { humSet(e, 'swing', T.swing); e.th0 = e.th; sfx('hum_silk'); }
      break;
    case 'swing': {                                   // through her and out the other side
      const p = clamp(e.hAge / T.swing, 0, 1);
      e.th = lerp(e.th0, e.sw * T.theta, (1 - Math.cos(Math.PI * p)) / 2); e.faceTo = e.sw;
      if (e.hT <= 0) { humSet(e, 'back', T.back); e.swN++; }
      break;
    }
    case 'back': e.th = lerp(e.th, 0, smoothK(3, dt)); if (e.hT <= 0) humSet(e, 'hang', rnd(T.hang[0], T.hang[1])); break;
    case 'climb':
      e.L = lerp(e.Lgo0, e.Lmin, clamp(e.hAge / T.climb, 0, 1)); e.th = lerp(e.th, 0, smoothK(5, dt));
      if (e.hT <= 0) humSet(e, 'perch');
      break;
    default:                                          // in the roof, legs drawn in, still
      if (e.hs !== 'perch') humSet(e, 'perch');
      e.L = e.Lmin; e.th = 0;
      if (aw === 2 && !player.dead && Math.abs(px - e.ax) < T.see && py > e.ay) {
        e.Lgo0 = e.L; e.Lgo = want; humSet(e, 'drop', T.drop); sfx('hum_silk');
      }
  }
  e.thV = (e.th - th0) / Math.max(dt, 1e-4);
  humDanglerPlace(e); e.vx = 0; e.vy = 0;
  if (e.hs === 'swing') humStrike(e, 0.95);
}

// ---- the spiders on the ground (the spiderling, and a dangler cut down) -------------
function humSpiderGround(e, dt, px, py, cx, cy) {
  const T = HUM.spider;
  e.vy += 2000 * dt; e.stepUp = ENEMY_STEP_UP;
  const big = e.kind === 'dangler';
  switch (e.hs) {
    case 'fall': {                                    // cut down: it comes off the thread and lands on its back
      e.vx *= Math.pow(0.4, dt);
      const col = moveEnt(e, dt);
      if (col.d || e.on) { humSet(e, 'flipped', HUM.dangler.fall); e.vx = 0; sfx('hum_skit'); if (!G.artProbe) burst(cx, e.y + e.h, 6, '#7a7068', 120, 0.3, 300, 2); }
      return;
    }
    case 'flipped':                                   // THE OPENING: on its back, legs kicking at the air
      e.vx = 0; moveEnt(e, dt);
      if (e.hT <= 0) { humSet(e, 'chase'); e.aware = 2; }
      return;
    case 'crouch': {                                  // THE TELL: down on its back legs, the front pair up
      e.vx = 0; moveEnt(e, dt);
      if (e.hT <= 0) { humSet(e, 'pounce', T.pounce); e.vx = e.faceTo * T.pvx * (big ? 1.1 : 1); e.vy = T.pvy; e.on = false; sfx('hum_skit'); }
      return;
    }
    case 'pounce': {
      const col = moveEnt(e, dt); humStrike(e, 0.95);
      if ((col.d || e.on) && e.hAge > 0.08) { humSet(e, 'recover', T.recover); e.vx = 0; }
      else if (col.l || col.r) e.vx = 0;
      return;
    }
    case 'recover':                                   // THE OPENING: landed splayed
      e.vx *= Math.pow(0.01, dt); moveEnt(e, dt);
      if (e.hT <= 0) humSet(e, 'chase');
      return;
  }
  const aw = typeof foeAware === 'function' ? foeAware(e, dt, px, py, cx, 0) : 2;
  if (aw > 0 && !player.dead) {
    if (e.hs !== 'chase') humSet(e, 'chase');
    const r = typeof foeChase === 'function' ? foeChase(e, dt, px, cx, aw, 1) : 1;
    e.faceTo = humSide(px, cx);
    moveEnt(e, dt);
    const gap = Math.abs(px - cx) - e.w / 2 - player.w / 2;
    // THEY TAKE TURNS: none crouches while another near it has just begun to
    const busy = (G.enemies || []).some(o => o !== e && (o.kind === 'spiderling' || o.kind === 'dangler') && (o.hs === 'crouch' || (o.hs === 'pounce' && o.hAge < 0.2))
      && Math.abs(o.x - e.x) < 240 && o.hAge < T.turn + T.crouch);
    if (r === 1 && e.on && gap < T.reach && Math.abs(py - cy) < 60 && !busy && (e.atkCD -= dt * (e.attackSpeed || 1)) <= 0) {
      humSet(e, 'crouch', T.crouch); e.vx = 0; e.atkCD = rnd(0.9, 1.6); sfx('tell');
    }
    return;
  }
  // ITS ROUND, IN STOPS AND STARTS (a spider walks, freezes, walks)
  if (e.hs !== 'roam') humSet(e, 'roam');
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

// HOW MUCH OF A BLOW LANDS, by what it is doing: whole in its openings, part of it where it is plated
function humArmour(e) {
  switch (e.kind) {
    case 'worker': return e.hs === 'wheel' || e.hs === 'peel' ? 1 : HUM.worker.armForm;
    case 'lancer': return e.hs === 'stuck' || (e.hs === 'rise' && e.hAge < 0.3) ? 1 : HUM.lancer.armAir;
    case 'dangler': return e.threaded && !e.disabled ? (e.hideB = HUM.dangler.armHang) : (e.hideB = 1);
    default: return HUM_EXT[e.kind] && HUM_EXT[e.kind].armour ? HUM_EXT[e.kind].armour(e) : 1;
  }
}
const HUM_STEP = { worker: humWorkerStep, lancer: humLancerStep, grub: humGrubStep, nurse: humNurseStep,
  dangler: humDanglerStep, spiderling: humSpiderGround };

// ONE STEP OF A HUM MACHINE THAT IS FIGHTING. The shared prelude of Enemy.update
// (bound, purified, charmed, staggered, knocked back) is the engine's own and runs
// there; this is the rest, and its body hurts only while it strikes.
function humStep(e, dt) {
  e.anim += dt; e.hurtT -= dt; e.hT -= dt; e.hAge += dt; e.strike = null; e.strikeMove = null;
  if ((e.iqT = (e.iqT || 0) - dt) <= 0) { e.iqT = 2.5; e.iq = foeIQ(); }
  if (e.expireT != null) { e.expireT -= dt; if (e.expireT <= 0) { e.die(0, -0.5); return; } }
  // a blow that knocked it about ends what it was doing: the strike is spent, never resumed untold
  if (e._humHit) {
    e._humHit = 0;
    if (e.hs === 'dart' || e.hs === 'peel') { humSet(e, 'wheel', HUM.worker.wheel); if (e.flight) e.flight.nextT = HUM.worker.gap; }
    else if (e.hs === 'aim' || e.hs === 'dive') { humSet(e, 'rise', HUM.lancer.rise); atkReset(e); }
    else if (e.hs === 'rear') { humSet(e, 'sag', HUM.grub.sag); e.atkCD = rnd(1, 1.8); }
    else if (e.hs === 'crouch' || e.hs === 'pounce') humSet(e, 'recover', HUM.spider.recover);
    else if (e.hs === 'windprep' || e.hs === 'swing') humSet(e, 'back', HUM.dangler.back);
    else if (HUM_EXT[e.kind] && HUM_EXT[e.kind].hit) HUM_EXT[e.kind].hit(e);
  }
  const px = player.x + player.w / 2, py = player.y + player.h / 2, cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  HUM_STEP[e.kind](e, dt, px, py, cx, cy);
  e.dir = e.faceTo || e.dir || 1;
  const want = e.faceTo || 1;
  e.faceVis += clamp(want - e.faceVis, -dt * FACE_RATE * 1.6, dt * FACE_RATE * 1.6);
  if (onSpike(e)) { e._envDeath = 1; e.die(0, -0.4); return; }
  if (e.y > G.roomDef.h * TILE + 40) { e._envDeath = 1; e.die(0, 1); return; }
  e.parryable = false;
  e.hideK = humArmour(e);
  if (e.strike && !player.dead && aabb(e.strike, player)) humHurt(e, e.strikeMove || e.hs);
}
// a purified flier keeps the air: it drifts near home, wings beating, harmless
function humCalmFly(e, dt) {
  e.anim += dt; e.hurtT -= dt; e.stagT = 0; e.hypnoT = 1e9;
  const h = e.home || { x: e.x, y: e.y };
  flySteer(e, h.x + Math.sin(e.anim * 0.4 + e.sx * 0.01) * 60, h.y + Math.sin(e.anim * 0.9) * 8, e.spd * 0.3, dt);
  moveEnt(e, dt);
  if (Math.abs(e.vx) > 10) e.faceTo = Math.sign(e.vx);
  e.faceVis += clamp((e.faceTo || 1) - e.faceVis, -dt * FACE_RATE, dt * FACE_RATE);
}

// ===========================================================================
// THE POSE — a pure function of the body's state, in world coordinates. Nothing
// here moves a timer, spends a cue or touches the fight (creature-motion-combat §5:
// render it twice and nothing changes).
// ===========================================================================
function humFace(e) { return faceSide(e); }
function humTellK(e) {
  const tellOf = { peel: HUM.worker.peel, aim: HUM.lancer.aim, rear: HUM.grub.rear, windprep: HUM.dangler.wind, crouch: HUM.spider.crouch };
  const T = tellOf[e.hs]; return T ? clamp(e.hAge / T, 0, 1) : 0;
}
// THE FLYING INSECT: head, thorax, abdomen, six jointed legs, two pairs of wing plates
function humInsectPose(e) {
  const f = humFace(e), s = e.h / 30, cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  const down = !!e.disabled, stuck = e.hs === 'stuck', lancer = e.kind === 'lancer', nurse = e.kind === 'nurse';
  const fly = !down && !stuck;
  const tell = humTellK(e);
  // the body's pitch: into its travel, nose down in the peel and the dive, sting-first stuck in the floor
  let pitch = fly ? clamp((e.vy || 0) / 900, -0.35, 0.5) * 0.6 + clamp((e.vx || 0) * f / 900, -0.2, 0.3) : 0;
  if (e.hs === 'peel') pitch = 0.35 * tell;
  if (e.hs === 'dive' || e.hs === 'dart') pitch = Math.atan2(e.dvy || 0, Math.abs(e.dvx || 1)) * 0.7;
  if (stuck) pitch = -0.55 + Math.sin(e.anim * 22) * 0.06;
  if (down) pitch = 0;
  // the abdomen curls UNDER before a sting (the real wasp's tell), held through the dive
  let curl = nurse ? 0.12 : 0.18;
  if (e.hs === 'aim') curl = 0.2 + 1.05 * tell; else if (e.hs === 'dive') curl = 1.15; else if (stuck) curl = 1.3;
  if (e.hs === 'wheel') curl = -0.15;
  if (fly) curl += Math.sin(e.anim * 3.1) * 0.05;                  // breathing: the abdomen pumps
  const bob = fly ? Math.sin(e.anim * 9) * 1.2 * s : 0;
  const L = lancer ? { hd: 6, th: [8, 6.5], ab: [15, 6], pet: 5, st: 7 } : nurse ? { hd: 6.5, th: [9, 8], ab: [12, 9.5], pet: 2, st: 3 } : { hd: 6, th: [8, 7], ab: [12, 8], pet: 2.5, st: 4 };
  const co = Math.cos(pitch), si = Math.sin(pitch), fy = down ? -1 : 1, by = down ? e.y + e.h - 9 * s : cy + bob;
  // body-local -> world (down, it lies on its back: mirrored top to bottom, legs in the air)
  const P = (lx, ly) => [cx + f * (lx * co - ly * fy * si) * s, by + (lx * si + ly * fy * co) * s];
  const head = P(12, -3), thorax = P(1, -2), pet = P(-6, -1);
  // the abdomen hangs off the petiole, `curl` below the body's axis (which the pitch has turned)
  const q = curl - pitch, ac = Math.cos(q), as = Math.sin(q), abL = L.ab[0] + L.pet;
  const abd = [pet[0] - f * ac * abL * s * 0.95, pet[1] + fy * as * abL * s * 0.95];
  const tip = [pet[0] - f * ac * (abL * 2 - 4) * s, pet[1] + fy * as * (abL * 2 - 4) * s];
  const sting = [tip[0] - f * ac * L.st * s, tip[1] + fy * as * L.st * s];
  // six legs: three seen near, three far behind them
  const legs = [];
  for (let i = 0; i < 6; i++) {
    const near = i < 3, j = i % 3, hip = P(4 - j * 4, 4 + (near ? 0 : -1));
    let foot;
    if (down) foot = P(5 - j * 5, 9 + (j === 1 ? 2 : 0));                          // on its back: legs drawn in over its belly
    else if (stuck) foot = [cx + f * (10 - j * 9) * s, e.y + e.h];               // braced on the floor
    else foot = P(7 - j * 7 + Math.sin(e.anim * 4 + j) * 1.5, 15 + j * 1.5 + Math.sin(e.anim * 3 + i) * 1.2);  // dangling under it
    const lg = lancer ? 1.2 : 1;
    const k = humIK(hip[0], hip[1], foot[0], foot[1], 8 * s * lg, 9 * s * lg, f * (j === 2 ? -1 : 1) > 0);   // front and middle knees forward, the hind ones back
    legs.push({ near, hip, knee: [k[0], k[1]], foot: [k[2], k[3]] });
  }
  // the wings: plates beating fast while it flies (a blur of three), folded flat down or stuck
  const beat = fly ? Math.sin(e.anim * 2 * Math.PI * (e.hs === 'peel' || e.hs === 'aim' ? 34 : 26)) : 0;
  const wingRoot = P(0, -8);
  const wings = [];
  if (down) wings.push({ root: wingRoot, a: f > 0 ? Math.PI - 0.12 : 0.12, len: 18 * s, w: 6 * s, fold: 1 });
  else if (stuck) for (const ph of [-1, 1]) wings.push({ root: wingRoot, a: -Math.PI / 2 - f * 0.5 + ph * 0.5 * Math.sin(e.anim * 60), len: 18 * s, w: 6 * s, blur: 1 });
  else for (const k of [0, 1]) wings.push({ root: wingRoot, a: -Math.PI / 2 - f * (0.9 - 0.75 * beat) + (k ? f * 0.2 : 0), len: (k ? 13 : 19) * s * (lancer ? 1.05 : 1), w: (k ? 4.5 : 6.5) * s, blur: 1 });
  const eye = P(14.5, -4.5);
  return { kind: e.kind, f, s, head, hdR: L.hd * s, thorax, thR: [L.th[0] * s, L.th[1] * s], pet, abd, abR: [L.ab[0] * s, L.ab[1] * s],
    abA: Math.atan2(fy * as, -f * ac), tip, sting, legs, wings, eye, down, tell, pitch, stingHot: e.hs === 'aim' ? tell : e.hs === 'dive' ? 1 : 0,
    antA: (down ? 0.6 : -0.9 + Math.sin(e.anim * 2.3) * 0.15), headTilt: e.hs === 'peel' ? tell * 0.4 : 0,
    mend: e.hs === 'mend' && e.ward ? { to: [e.ward.x + e.ward.w / 2, e.ward.y + e.ward.h * 0.4], k: clamp(e.hAge / Math.max(0.1, e.hT + e.hAge), 0, 1) } : null,
    anim: e.anim };
}
// THE LARVA: a curled, segmented body in its wax cell on the floor
function humLarvaPose(e) {
  const f = humFace(e), s = e.h / 40, cx = e.x + e.w / 2, gy = e.y + e.h, down = !!e.disabled;
  const tell = humTellK(e);
  const rise = e.hs === 'rear' ? Math.sin(Math.min(1, tell * 1.15) * Math.PI / 2) : 0, sag = e.hs === 'sag' ? 1 - clamp(e.hAge / HUM.grub.sag, 0, 1) : 0;
  const br = down ? 0 : Math.sin(e.anim * 2.4) * 0.06;
  const segs = [];
  const N = 7;
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);                                        // 0 tail .. 1 head
    // lying: a low C along the floor of the cell; rearing: the front third stands up, head back
    let x = (u - 0.55) * 46, y = -9 - Math.sin(u * Math.PI) * 6 * (1 + br);
    if (u > 0.5) { const q = (u - 0.5) / 0.5; x -= rise * q * q * 14; y -= rise * q * 30; x += sag * q * 8; y += sag * q * 5; }
    if (down) { y = -6; x = (u - 0.5) * 48; }
    const r = (6 + Math.sin(u * Math.PI) * 6.5 - (u > 0.9 ? 1.5 : 0)) * (1 + br * (i % 2 ? 1 : -1));
    segs.push({ x: cx + f * x * s, y: gy + y * s, r: r * s });
  }
  const hd = segs[N - 1];
  const mouth = [hd.x + f * hd.r * 0.8, hd.y + (rise ? -hd.r * 0.3 : hd.r * 0.2)];
  return { kind: 'grub', f, s, segs, mouth, eye: [hd.x + f * hd.r * 0.45, hd.y - hd.r * 0.35], cup: { x: cx, y: gy, w: e.w * 0.62, h: 15 * s }, tell, rise, down, open: e.hs === 'rear' ? tell : 0 };
}
// THE SPIDER: cephalothorax, abdomen, eight legs. On the ground each foot is SET DOWN
// on the ground under it in an alternating gait (two groups of four), clocked by the
// floor it has covered; hung on its thread it spreads them; cut down, it lies on its
// back with them curled.
function humSpiderPose(e) {
  const f = humFace(e), big = e.kind === 'dangler', s = e.h / (big ? 34 : 20) * (big ? 1.25 : 1), cx = e.x + e.w / 2;
  const down = !!e.disabled || e.hs === 'flipped', hung = big && e.threaded && !e.disabled;
  const tell = humTellK(e);
  const crouch = e.hs === 'crouch' ? tell : 0, splay = e.hs === 'recover' ? 1 - clamp(e.hAge / HUM.spider.recover, 0, 1) : 0;
  const air = !hung && !down && !e.on && e.hs !== 'roam' && e.hs !== 'chase';
  let cy = e.y + e.h * 0.55 + crouch * 4 * s + splay * 3 * s;
  // hung, the body tips with the swing and the thread comes into its back
  // hung, the body tips so its back faces the anchor (rot is nose-down, in its own facing); on its back
  // it is mirrored top to bottom, legs in the air
  const rot = hung ? -e.th * f * 0.8 : 0, fy = down ? -1 : 1;
  if (down) cy = e.y + e.h * 0.62;
  const R = (lx, ly) => { const c = Math.cos(rot), si = Math.sin(rot), ly2 = ly * fy; return [cx + f * (lx * c - ly2 * si) * s, cy + (lx * si + ly2 * c) * s]; };
  const ceph = R(6, -2), abd = R(-9, -4), eye = R(11.5, -4.5), fang = R(13, 1.5);
  const legs = [];
  const rest = [25, 10, -6, -21], hipX = [7, 4, 1, -2], S = 15, gd = (e.walkD || 0) / (2 * S * s);
  for (let i = 0; i < 8; i++) {
    const near = i < 4, j = i % 4;
    const hip = R(hipX[j], near ? 1 : -1);
    let foot, up = true;
    if (down) {                                     // on its back: legs curled up over the body
      const wig = e.hs === 'flipped' ? Math.sin(e.anim * 18 + i) * 3 : 0;
      foot = R(hipX[j] * 0.5 + rest[j] * 0.14, 1.5 + (j % 2) * 1.5 + wig * 0.5);
    } else if (hung) {                              // spread, the front pair reaching (fangs up in the tell)
      const wind = e.hs === 'windprep' ? tell : e.hs === 'swing' ? 1 : 0;
      foot = R(rest[j] * 1.05 + (j < 2 ? wind * 6 : 0), 14 + (j < 2 ? -wind * 16 : 0) + Math.sin(e.anim * 2 + i) * 1.2 + (near ? 0 : -3));
    } else if (air) {
      foot = R(rest[j] * 1.1, 12);
    } else {
      // the gait: groups (L1 R2 L3 R4) and (R1 L2 R3 L4) half a cycle apart; duty 0.6
      const off = ((j + (near ? 0 : 1)) % 2) * 0.5, ph = ((gd + off) % 1 + 1) % 1;
      let dx, lift = 0;
      if (ph < 0.6) dx = S * (0.5 - ph / 0.6);
      else { const v = (ph - 0.6) / 0.4; dx = -S / 2 + S * v; lift = Math.sin(Math.PI * v) * 7; }
      let fxl = (rest[j] + dx) * (1 + splay * 0.25) + (near ? 0 : 2);
      // the crouch: front pair lifted high, the others pressed out
      if (crouch && j === 0) { foot = R(rest[j] * 0.9, -10 - 6 * crouch); }
      if (!foot) {
        const fx = cx + f * fxl * s, gy = humGround(fx, e.y + e.h);
        foot = [fx, gy - lift * s];
      }
    }
    // (curled on its back the legs fold toward us over the belly: they read shorter)
    const fold = down ? 0.55 : 1, a = (big ? 18 : 17) * s * fold, b = (big ? 22 : 21) * s * fold;
    const k1 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, true), k2 = humIK(hip[0], hip[1], foot[0], foot[1], a, b, false);
    // a spider's knees stand ABOVE its body; on its back they fold out to the side
    // (on its back they fold in, tight over the belly: the knee nearer the body; js/hum-spiders.js paints it)
    const kk = down ? (Math.hypot(k1[0] - cx, k1[1] - cy) < Math.hypot(k2[0] - cx, k2[1] - cy) ? k1 : k2) : (k1[1] < k2[1] ? k1 : k2);
    legs.push({ near, hip, knee: [kk[0], kk[1]], foot: [kk[2], kk[3]], j });
  }
  return { kind: e.kind, f, s, ceph, cR: (big ? 7.5 : 6.5) * s, abd, aR: [(big ? 11.5 : 10) * s, (big ? 9.5 : 8) * s], rot, eye, fang,
    legs, down, hung, tell, fangHot: e.hs === 'windprep' ? tell : e.hs === 'swing' ? 1 : e.hs === 'crouch' ? tell : 0,
    thread: big && e._placed && e.threaded && !e.disabled ? { ax: e.ax, ay: e.ay, bx: cx, by: e.y + 2 } : big && !e.threaded && e.stub && !e.disabled ? { ax: e.ax, ay: e.ay, bx: e.ax + Math.sin(e.anim * 2) * 4, by: e.ay + e.stub, loose: 1 } : null };
}
const HUM_POSE = { worker: humInsectPose, lancer: humInsectPose, nurse: humInsectPose, grub: humLarvaPose, dangler: humSpiderPose, spiderling: humSpiderPose };

// ===========================================================================
// THE PAINTERS — the code-drawn stand-ins. Fills only; seams inside the plates.
// ===========================================================================
function humMix(a, b, k) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - k) + ((pb >> 16) & 255) * k), g = Math.round(((pa >> 8) & 255) * (1 - k) + ((pb >> 8) & 255) * k), bl = Math.round((pa & 255) * (1 - k) + (pb & 255) * k);
  return 'rgb(' + r + ',' + g + ',' + bl + ')';
}
// a plate: an ellipse lit from above (its own upper band), shaded below — no line round it
function humPlate(c, x, y, rx, ry, a, col, dark, hi) {
  c.save(); c.translate(x, y); c.rotate(a);
  const g = c.createLinearGradient(0, -ry, 0, ry);
  g.addColorStop(0, hi); g.addColorStop(0.35, col); g.addColorStop(1, dark);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill();
  c.restore();
}
function humLimb(c, a, b, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
function humPaintLegs(c, legs, near, col, w) {
  for (const L of legs) if (L.near === near) {
    humLimb(c, L.hip, L.knee, w, col); humLimb(c, L.knee, L.foot, w * 0.75, col);
    c.fillStyle = col; c.beginPath(); c.arc(L.knee[0], L.knee[1], w * 0.62, 0, 7); c.fill();
  }
}
function humPaintInsect(c, p, e) {
  const C = HUM_PAL[p.kind] || HUM_PAL.worker, s = p.s, sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  const tellCol = typeof TELL_COL !== 'undefined' ? TELL_COL : '#ffc24a';
  // far legs and the far wing behind the body
  humPaintLegs(c, p.legs, false, humMix(C.leg, '#000000', 0.35), 1.6 * s);
  if (!sil) for (const w of p.wings.slice(1)) humPaintWing(c, w, C, p);
  // the abdomen: banded plates, the sting at its tip (amber in the tell)
  humPlate(c, p.abd[0], p.abd[1], p.abR[0], p.abR[1], p.abA, C.plate, C.dark, C.hi);
  c.save(); c.translate(p.abd[0], p.abd[1]); c.rotate(p.abA);
  c.fillStyle = C.band;
  for (const k of (p.kind === 'nurse' ? [-0.35, 0.15] : [-0.5, -0.05, 0.4])) { c.beginPath(); c.ellipse(k * p.abR[0], 0, p.abR[0] * 0.11, p.abR[1] * 0.93, 0, 0, 7); c.fill(); }
  c.restore();
  const sc = p.stingHot > 0 ? humMix(C.dark, tellCol, clamp(p.stingHot, 0, 1)) : C.dark;
  humLimb(c, p.tip, p.sting, (p.kind === 'lancer' ? 2.2 : 1.6) * s, sc);
  // the petiole, the thorax, the head
  humLimb(c, p.pet, p.thorax, 3 * s, C.dark);
  humPlate(c, p.thorax[0], p.thorax[1], p.thR[0], p.thR[1], p.f > 0 ? p.pitch : Math.PI - p.pitch, humMix(C.plate, C.dark, 0.25), C.dark, C.hi);
  c.save(); c.translate(p.head[0], p.head[1]); c.rotate(p.f * p.headTilt);
  humPlate(c, 0, 0, p.hdR, p.hdR * 0.9, 0, humMix(C.plate, C.dark, 0.15), C.dark, C.hi);
  // mandibles and the elbowed antennae
  c.fillStyle = C.dark; c.beginPath(); c.ellipse(p.f * p.hdR * 0.85, p.hdR * 0.5, p.hdR * 0.35, p.hdR * 0.18, p.f * 0.5, 0, 7); c.fill();
  c.strokeStyle = C.dark; c.lineWidth = 1.1 * s; c.lineCap = 'round';
  const ax = p.f * p.hdR * 0.4, ay = -p.hdR * 0.8, kx = ax + p.f * Math.cos(p.antA) * 6 * s, ky = ay + Math.sin(p.antA) * 6 * s;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(kx, ky); c.lineTo(kx + p.f * 5 * s, ky + 1.5 * s); c.stroke();
  c.restore();
  // the compound eye: a dark lens (the infection's light is the eye system's, js/infection-eyes.js)
  c.fillStyle = '#120c08'; c.beginPath(); c.ellipse(p.eye[0], p.eye[1], 2.6 * s, 3.2 * s, 0, 0, 7); c.fill();
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
  humPaintLegs(c, p.legs, true, C.leg, 1.9 * s);
  if (!sil) humPaintWing(c, p.wings[0], C, p);
  // the nurse's mend: a thread of wax from its mouth to the one it is mending
  if (!sil && p.mend && !G.artProbe) {
    const m0 = [p.head[0] + p.f * p.hdR, p.head[1] + p.hdR * 0.4], m1 = p.mend.to;
    c.fillStyle = 'rgba(233,196,106,0.85)';
    for (let i = 0; i < 9; i++) { const u = ((i / 9 + p.anim * 1.3) % 1); const x = lerp(m0[0], m1[0], u), y = lerp(m0[1], m1[1], u) - Math.sin(u * Math.PI) * 18;
      c.beginPath(); c.arc(x, y, 1.6 * s, 0, 7); c.fill(); }
  }
}
function humPaintWing(c, w, C, p) {
  if (!w) return;
  c.save(); c.translate(w.root[0], w.root[1]);
  const n = w.blur ? 3 : 1;
  for (let i = 0; i < n; i++) {
    c.save(); c.rotate(w.a + (i - 1) * (w.blur ? 0.22 : 0));
    c.fillStyle = 'rgba(' + C.wing + ',' + (w.blur ? (i === 1 ? 0.34 : 0.14) : 0.4) + ')';
    c.beginPath(); c.ellipse(w.len * 0.5, 0, w.len * 0.5, w.w * 0.5, 0, 0, 7); c.fill();
    // the wing's veins: the plate's ribs (inside it)
    c.strokeStyle = 'rgba(60,50,40,' + (w.blur ? 0.12 : 0.3) + ')'; c.lineWidth = 0.7;
    c.beginPath(); c.moveTo(1, 0); c.lineTo(w.len * 0.9, 0); c.moveTo(w.len * 0.3, 0); c.lineTo(w.len * 0.7, -w.w * 0.3); c.stroke();
    c.restore();
  }
  c.restore();
}
function humPaintLarva(c, p, e) {
  const C = HUM_PAL.grub, s = p.s;
  // the cell it lies in: a rounded wax cup set into the floor (its back half behind it)
  const u = p.cup;
  c.fillStyle = C.cupDk; c.beginPath(); c.ellipse(u.x, u.y - u.h * 0.55, u.w, u.h * 0.55, 0, Math.PI, 0); c.fill();
  // the body, tail first so the head is in front
  for (let i = 0; i < p.segs.length; i++) {
    const g = p.segs[i];
    humPlate(c, g.x, g.y, g.r * 1.05, g.r, 0, i % 2 ? C.plate : C.band, C.dark, C.hi);
  }
  const hd = p.segs[p.segs.length - 1];
  // the head capsule: harder, browner; the mouth opens in the tell
  humPlate(c, hd.x + p.f * hd.r * 0.25, hd.y, hd.r * 0.75, hd.r * 0.7, 0, '#c9a46a', '#7a5a2a', '#f0d8a8');
  if (p.open > 0) { c.fillStyle = '#3a240c'; c.beginPath(); c.ellipse(p.mouth[0], p.mouth[1], hd.r * 0.28 * (0.4 + p.open), hd.r * 0.2 * (0.3 + p.open), 0, 0, 7); c.fill(); }
  c.fillStyle = '#1c120a'; c.beginPath(); c.arc(p.eye[0], p.eye[1], 1.8 * s, 0, 7); c.fill();
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
  // the cup's front lip, over the body's lower half
  const lg = c.createLinearGradient(0, u.y - u.h, 0, u.y);
  lg.addColorStop(0, C.cup); lg.addColorStop(1, C.cupDk);
  c.fillStyle = lg; c.beginPath(); c.moveTo(u.x - u.w, u.y - u.h * 0.55);
  c.quadraticCurveTo(u.x - u.w * 0.95, u.y + 1, u.x, u.y + 1); c.quadraticCurveTo(u.x + u.w * 0.95, u.y + 1, u.x + u.w, u.y - u.h * 0.55);
  c.quadraticCurveTo(u.x, u.y - u.h * 0.2, u.x - u.w, u.y - u.h * 0.55); c.fill();
}
function humPaintSpider(c, p, e) {
  const C = HUM_PAL[p.kind] || HUM_PAL.spiderling, s = p.s, sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  const tellCol = typeof TELL_COL !== 'undefined' ? TELL_COL : '#ffc24a';
  if (p.thread && !sil) {                              // its silk, a fine line from the roof into its back
    c.strokeStyle = 'rgba(225,228,236,' + (p.thread.loose ? 0.5 : 0.75) + ')'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(p.thread.ax, p.thread.ay); c.lineTo(p.thread.bx, p.thread.by); c.stroke();
  }
  humPaintLegs(c, p.legs, false, humMix(C.leg, '#000000', 0.4), 1.7 * s);
  humPlate(c, p.abd[0], p.abd[1], p.aR[0], p.aR[1], p.f > 0 ? p.rot : -p.rot, C.plate, C.dark, C.hi);
  // the abdomen's mark (the band's own plate, set into it)
  c.fillStyle = C.band; c.beginPath(); c.ellipse(p.abd[0], p.abd[1] + (p.down ? 2 : -1) * s, p.aR[0] * 0.38, p.aR[1] * 0.28, 0, 0, 7); c.fill();
  humPlate(c, p.ceph[0], p.ceph[1], p.cR * 1.15, p.cR, p.f > 0 ? p.rot : -p.rot, humMix(C.plate, C.dark, 0.2), C.dark, C.hi);
  // the fangs: amber as it winds up
  c.fillStyle = p.fangHot > 0 ? humMix(C.dark, tellCol, p.fangHot) : C.dark;
  c.beginPath(); c.ellipse(p.fang[0], p.fang[1], 1.8 * s, 3.4 * s, p.f * 0.4, 0, 7); c.fill();
  c.fillStyle = '#0c0a0c'; c.beginPath(); c.arc(p.eye[0], p.eye[1], 1.9 * s, 0, 7); c.fill();
  c.beginPath(); c.arc(p.eye[0] - p.f * 2.6 * s, p.eye[1] - 0.8 * s, 1.2 * s, 0, 7); c.fill();
  if (!p.down && typeof infEyeMark === 'function') infEyeMark(c, p.eye[0], p.eye[1], e, 'hum');
  humPaintLegs(c, p.legs, true, C.leg, 2 * s);
}
const HUM_PAINT = { worker: humPaintInsect, lancer: humPaintInsect, nurse: humPaintInsect, grub: humPaintLarva, dangler: humPaintSpider, spiderling: humPaintSpider };
function humPainter(kind) { const A = HUM_ART[kind]; return A && A.ready && A.ready() ? A.paint : HUM_PAINT[kind]; }

// ONE SHE CAN FREE SAYS SO (the same cue every bound machine wears: Enemy.draw)
function humBoundCue(c, e) {
  const cx = e.x + e.w / 2;
  c.save(); c.strokeStyle = '#ffd685'; c.lineWidth = 2; c.beginPath();
  if (!e.rescued) { c.moveTo(cx - 5, e.y - 9); c.lineTo(cx - 5, e.y - 17); c.lineTo(cx + 5, e.y - 17); c.lineTo(cx + 5, e.y - 9); }
  c.stroke();
  if (e.disabled && !(e.cleanseT > 0) && G.save && G.save.flags && G.save.flags.crystal) {
    const hb = hurtBoxOf(e), pu = 0.5 + 0.5 * Math.sin(performance.now() / 320 + e.x * 0.013), my = hb.y - 26 - pu * 6;
    c.fillStyle = 'rgba(120,215,255,' + (0.28 + 0.2 * pu).toFixed(3) + ')';
    c.beginPath(); c.moveTo(cx, my - 13); c.lineTo(cx + 11, my); c.lineTo(cx, my + 13); c.lineTo(cx - 11, my); c.closePath(); c.fill();
    c.fillStyle = 'rgba(235,250,255,' + (0.75 + 0.25 * pu).toFixed(3) + ')';
    c.beginPath(); c.moveTo(cx, my - 7); c.lineTo(cx + 6, my); c.lineTo(cx, my + 7); c.lineTo(cx - 6, my); c.closePath(); c.fill();
    G.boundCue = (G.boundCue | 0) + 1;
  }
  if (e.cleanseT > 0) { c.fillStyle = '#b9f3ff'; c.fillRect(cx - 12, e.y - 24, 24 * (1 - e.cleanseT / 0.65), 3); }
  c.restore();
}
function humDraw(c, e) {
  humEnsure(e);
  if ((e.disabled || e.rescued) && !G.artProbe) humBoundCue(c, e);      // (a cue over the body, not the body: the probe measures bodies)
  const p = HUM_POSE[e.kind](e);
  G.humPose = G.humPose || {}; G.humPose[e.kind] = p;          // the last pose drawn, for the harness
  // a body on the ground casts its shadow there; a flier casts nothing that floats under it
  const fam = HUM_KINDS[e.kind];
  const X = HUM_EXT[e.kind];
  if (!G.artProbe && (X && X.shadow ? X.shadow(e) : (fam === 'walk' || fam === 'lie' || (fam === 'hang' && !e.threaded) || e.disabled || e.hs === 'stuck') && (e.on || e.disabled || fam === 'lie')))
    contactShadow(c, e.x + e.w / 2, e.y + e.h, e.w * 0.55, 0.34);
  c.save();
  if (e.hurtT > 0 && !(typeof FOE_READ !== 'undefined' && FOE_READ.sil)) c.globalAlpha *= 0.75;
  try { humPainter(e.kind)(c, p, e); } finally { c.restore(); }
}

// ---- the hooks into the engine ---------------------------------------------------
(function humInstall() {
  if (typeof Enemy === 'undefined') return;
  const _upd = Enemy.prototype.update;
  Enemy.prototype.update = function (dt) {
    if (!humIs(this)) return _upd.call(this, dt);
    humEnsure(this);
    // a body her blow bound comes off its thread, and lies where it falls
    if (this.disabled && this.threaded) { this.threaded = false; this.stub = Math.min(this.L * 0.5, 60); }
    if (this.calm && !this.disabled && (HUM_KINDS[this.kind] === 'fly' || (this.kind === 'dangler' && this.threaded))) {
      if (this.kind === 'dangler') { this.threaded = false; this.stub = 30; }
      else { humCalmFly(this, dt); return; }
    }
    if (this.disabled || this.calm || (this.hypnoT || 0) > 0 || (this.stagT || 0) > 0 || (this.kbT || 0) > 0) {
      if ((this.kbT || 0) > 0 || (this.stagT || 0) > 0) this._humHit = 1;
      // (a knocked flier recovers its flight: the engine's knock is a walker's)
      if (this.kind === 'dangler' && this.threaded) { this.kbT = 0; this.stagT = 0; this._humHit = 1; humStep(this, dt); return; }
      return _upd.call(this, dt);
    }
    humStep(this, dt);
  };
  const _draw = Enemy.prototype.draw;
  Enemy.prototype.draw = function (c) { if (!humIs(this)) return _draw.apply(this, arguments); humDraw(c, this); };
  // a bound one lies the way its own painter lays it, not squashed by the shared one
  if (typeof foeDrawDown === 'function') {
    const _fdd = foeDrawDown;
    foeDrawDown = function (c, e) { if (humIs(e)) { e.draw(c); return; } return _fdd(c, e); };
  }
  if (typeof hurtBoxOf === 'function') {
    const _hb = hurtBoxOf;
    hurtBoxOf = function (e) {
      if (!humIs(e)) return _hb(e);
      if (HUM_EXT[e.kind] && HUM_EXT[e.kind].hbox) { const xb = HUM_EXT[e.kind].hbox(e); if (xb) return xb; }
      const fam = HUM_KINDS[e.kind], cx = e.x + e.w / 2;
      if (fam === 'lie') { const up = e.hs === 'rear' ? 0.6 : 0.15; return { x: e.x - 4, y: e.y - e.h * up, w: e.w + 8, h: e.h * (1 + up) }; }
      const K = HUM_HB[fam === 'hang' && !e.threaded ? 'walk' : fam], w = e.w * K[0], h = e.h * K[1];
      const b = { x: cx - w / 2, y: e.y + e.h - h + e.h * (fam === 'fly' ? (K[1] - 1) / 2 : 0), w, h };
      if (fam === 'hang' && e.threaded && !e.disabled) {
        // ...and the thread is part of what a blade can meet
        const x0 = Math.min(b.x, e.ax - HUM.dangler.thread * 0.6), x1 = Math.max(b.x + b.w, e.ax + HUM.dangler.thread * 0.6);
        return { x: x0, y: Math.min(b.y, e.ay), w: x1 - x0, h: b.y + b.h - Math.min(b.y, e.ay) };
      }
      return b;
    };
  }
  if (typeof foeHitSound === 'function') {
    const _fh = foeHitSound;
    foeHitSound = function (e, big) {
      if (!big && humIs(e)) return HUM_KINDS[e.kind] === 'fly' ? 'hit_wing' : e.kind === 'grub' ? 'hit_soft' : 'hit';
      return _fh(e, big);
    };
  }
})();
