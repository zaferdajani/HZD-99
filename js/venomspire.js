// ===========================================================================
// VENOMSPIRE — the scorpion, THE HUM's sage (F7; owner, 2026-11-28: "instead of
// getting the poison from wasp, we can make it from a scorpion. So a scorpion
// fight is a good fight that we can do instead of a flying insect. Make it
// epic."). A ground fight at NULLFANG's scale and over it: ~430 px from claw to
// tail. Purified with the blade, never killed; a life for the sage; it gives up
// its STINGER (G.save.flags.stinger), the venom's source (js/venom.js, js/hum-road.js).
//
// The real scorpion's moves, each with its tell, its counter and its opening:
//  THE TAIL STRIKE (the signature): the tail rises over the back and SWAYS,
//    tracking her; it goes still (the lock, the stinger warming) and stabs down
//    in an arc at where she stood — two cores. Out of the point is the answer.
//    Missed, the stinger is STUCK in the stone for a beat: the tail's BASE JOINT
//    and the back are the WEAK POINT (whole blows); the claws and the carapace
//    ring off.
//  THE PINCER GRAB: the claws open wide and draw back, and snap shut ahead.
//    Caught, she is pinned (struggle: every attack press loosens it); held too
//    long, the tail comes down on her held body. Jump it, or be out of reach.
//  THE CLAW SWEEP: one claw drawn back low, swept along the floor — jump it.
//  THE REAR LASH: at its back, the tail cocks low and lashes behind — jump it;
//    spent, the joint is open.
//  THE TURN: it turns through the head-on view; the joint shows for that beat.
// THREE STAGES, EACH SAID (as NULLFANG's are), no tell shortened in any:
//  1 (full to half): the duel above.
//  2 (at half): it REARS, claws high, and HISSES — her held where she stands —
//    and then it BURROWS: it sinks into the sand and a ripple runs along the
//    floor at her; where the ripple stops the ground bulges and cracks (the tell)
//    and it bursts up there, claws first. Surfaced, half in the sand, its back
//    and the joint are open.
//  3 (at a quarter): THE FURY — the hiss again, the stinger burning: three
//    stabs chained (the third wind-up rises higher and sways wider than the
//    two before it, and only the third sticks), and the SAND-SWEEP, a wave of
//    sand thrown both ways along the floor (jump it).
// Sentences:
//   "tailwarn -> tailstab -> stuck (open) -> pull"         "grabwarn -> grab -> [held -> heldsting] | grabspent"
//   "sweepwarn -> sweep -> sweepspent"   "lashwarn -> lash -> lashspent (open)"   "turn (open joint)"
//   stage 2: "burrowwarn -> under -> emergewarn -> emerge -> surfaced (open) -> digout"
//   stage 3: "fury1warn -> stab -> fury2warn -> stab -> fury3warn -> stab -> stuck (open)"  "sandwarn -> sand -> sandspent"
// ===========================================================================
const VS = {
  S: 1.8, walk: 115,      // (the kingdom's sage: ~560 px claw to stinger, over NULLFANG's size)
  tailWarn: 0.8, tailLock: 0.25, stab: 0.22, tipReach: 188, lunge: 190, venomR: 95, stuck: 0.85, stuck2: 0.75, stuck3: 1.0, pull: 0.4, tailRecover: 0.6,
  grabWarn: 0.6, grab: 0.2, grabSpent: 0.6, held: 1.6, heldMash: 0.13, grabReach: 120,
  sweepWarn: 0.5, sweep: 0.22, sweepSpent: 0.45,
  lashWarn: 0.5, lash: 0.2, lashSpent: 0.55,
  turn: 0.6, notice: 1.4, decide: [0.8, 1.1], decide2: [0.7, 0.95], decide3: [0.55, 0.8],
  breakT: 2.0, furyT: 1.7, awe2: 1.0, awe3: 0.8,
  burrowWarn: 0.9, ripple: 280, under: 2.4, emergeWarn: 0.65, emerge: 0.28, emergeW: 72, surfaced: 1.05, digout: 0.4,
  fury1: 0.55, fury2: 0.55, fury3: 0.75, furyStab: 0.2,
  sandWarn: 0.6, sand: 0.3, sandSpent: 0.5, wave: 380, waveT: 1.3,
  dazeT: 1.8,
};
// the eight walking legs: low and splayed, the body carried close to the ground
const VS_LEGS = (() => {
  // THE OWNER'S PLATE (assets/source/hum/gpt/venomspire_plate.png) sets them (owner, 2026-11-29, of the first
  // assembly: "you are failing at actually putting them together in a natural way"): four hips spread along
  // the body's underside from behind the head to the tail's root (plate x 920, 1190, 1460, 1750 at y 525 ->
  // body units through VS_PLATE), each foot planted a little out from its hip — the front ones forward, the
  // hind ones back — so the legs splay along the whole body and stand it a third of its height off the sand
  const out = [], hips = [42, 1, -39, -83], reach = [22, 8, -6, -19];
  for (let i = 0; i < 4; i++) for (const side of [1, -1])
    out.push({ hx: hips[i], hy: 32, hz: side * 16, reach: reach[i], spread: 28, group: (i + (side > 0 ? 0 : 1)) % 2, l1: 36, l2: 36, i });
  return out;
})();
const VS_COL = {
  plate: [[132, 62, 42], [40, 16, 12], [226, 150, 132]],    // corrupted: rust-red plate, a lit top and a dark underside
  under: [[64, 28, 20], [22, 9, 7], [104, 52, 36]],          // the underside, in its own shade
  pure: [[176, 132, 70], [70, 46, 22], [246, 214, 150]],     // purified: the clean bronze-gold
  joint: [[214, 186, 150], [110, 80, 60], [250, 236, 210]],  // the tail's base joint: pale membrane
  leg: 'rgb(150,78,52)', legFar: 'rgb(82,40,30)', knob: 'rgb(196,120,86)',
  sting: [40, 20, 16],
};
// tail chain targets (degrees, absolute in the body's frame: 0 forward, 90 up)
const VS_TAIL = {
  // five segments (the metasoma) and the telson — the venom bulb and the stinger
  // at rest as in the owner's plate: up from the root at the rear, then forward over the whole back, high,
  // the telson over the front with its point down (the plate's six links resampled onto the five segments:
  // 75, 34, 14, 4.5, 4; the telson -32). It RISES from this to strike (raised, high): the tell is a shape.
  // (owner, 2026-11-29: "It's oval instead of rounded bend ... It's more of a round thing, lifted upward,
  // elegant": the rest is ONE round arc — every joint turns it by the same angle — lifted over the back)
  rest:   [112, 84, 56, 28, 0, -28],
  // raised, it leaves the body going BACK and up — the body's own rise carried on (the arch) — and curls over
  // in one round C, every joint 32 degrees, the bulb over the front (owner: "a curve, continuous curve")
  raised: [124, 96, 68, 40, 12, -16],
  high:   [120, 92, 64, 36, 8, -20],
  // yanked out of the stone the stinger snaps UP and BACK over the body (never forward along the floor)
  yank:   [124, 118, 104, 84, 58, 24],
  low:    [176, 180, 184, 188, 192, 198],
  cocked: [150, 164, 176, 184, 190, 198],
  buried: [160, 172, 180, 186, 190, 194],
};
const VS_SEG = 26;             // body units per tail segment (the tail about the body's own length)
// THE TAIL REACHES HER (owner, 2026-11-29: "the curve of the tail keeps it ready on top of the scorpion. But
// the full length of the tail should reach in front of it when it's extended and hit me"): struck out from its
// raised stretch it reaches past the head (VS.tipReach), so the sting comes to her from where it stands and
// the body lunges only the rest (VS.lunge).
// THE TAIL STRETCHES (owner, 2026-11-29: "since this is a robot ... we can stretch the tail further to the
// front, as these connectors hide metallic thread that connects all the parts together"): its links are
// strung on a steel cable, and in the arc and the strike they draw apart along it, so the tail reaches
// further over the front. Each pose has its stretch; the body eases into it (H.tailK).
const VS_STRETCH = { yank: 1.0, rest: 1.34, raised: 1.42, high: 1.42, low: 1.0, cocked: 1.08, buried: 1.0 };
// ...and it TAPERS: wide at the root, narrowing link by link to the venom bulb, which is wide again
// (owner: "the base of the tail is wider ... than the end of the tail until it reaches the venom gland")
const VS_TAPER = [1.32, 1.18, 1.06, 0.95, 0.86, 0.79];
// THE BODY ARCHES WITH THE TAIL (owner, 2026-11-29: "when a scorpion attacks or moves, it actually lifts part
// of its body alongside the tail. It's not a straight body and then a tail that moves. It is a curve,
// continuous curve"): the back of the body rises into the tail's root — the hind legs straighten under it
// (stilting, as real scorpions stand to strike) — so body and tail read as one curve. H.arch, 0..1, eased
// toward the tail's pose (and full for the strike); it lifts the tail's root in the sim itself (vsTailPts),
// so the hits stay where the drawing is.
const VS_ARCH = { lift: 46, hump: 11, from: 34, to: -96, pose: { rest: 0.35, raised: 0.7, high: 0.8, cocked: 0.6, low: 0.2, yank: 0.6, buried: 0 } };
// the back's hump at lx (the hips are carried up with it, so the legs stay under the curved body)
function vsHumpAt(b, lx) { const A = b.hum.artSpine; if (!A) return 0; const u = clamp((A.Fx - lx) / A.Lb, 0, 1); return VS_ARCH.hump * VS.S * 4 * u * (1 - u); }
function vsArchLift(b, lx) {   // body units * S: how far the body at lx is lifted by the arch
  const S = VS.S, A = VS_ARCH, k = clamp((A.from * S - lx) / ((A.from - A.to) * S), 0, 1);
  // (k squared: the lift grows smoothly from the front and steepest at the root, so the back CURVES up into the
  //  tail instead of tilting as a plank — owner: "your error is that the body is not curved and so strait !")
  return k * k * (b.hum.arch || 0) * A.lift * S;
}
// THE STINGER IS BIG (owner: "the stinger is huge ... from the side looking bigger than the heights of the
// body ... The bigger the stinger, the more dangerous the scorpion is"): the bulb is drawn this many times
// the body's own height, and the sim's last link (the telson) is this much longer than a tail link, so the
// bulb hangs from the last link and its point is still the point the stab strikes
const VS_STING = { height: 1.4, seg: 1.0 };
HUM_INIT.venomspire = function (b) {
  const S = VS.S, R = { x: b.cx(), gy: humGroundY(b.cx(), b.y + b.h), yaw: Math.PI, vx: 0, lift: 0, pitch: 0, legSpan: 50 * S };
  humGaitInit(R, VS_LEGS.map(L => Object.assign({}, L, { hx: L.hx * S, hy: L.hy * S, hz: L.hz * S, reach: L.reach * S, spread: L.spread * S, l1: L.l1 * S, l2: L.l2 * S })), 34 * S);
  humGaitStep(R, 0, { snap: 1 });
  const H = b.hum; H.R = R;
  H.P = { claw: 0, clawUp: 0, reach: 0, sweep: 0, rear: 0, tell: 0, stingTell: 0, sink: 0, curl: 0 };
  H.tail = VS_TAIL.rest.map(d => d * Math.PI / 180); H.tailK = VS_STRETCH.rest;
  if (b.st === 'dorm') b.t = 1;   // (the constructor leaves it dormant; a body already set in a state keeps it)
  vsBox(b);
};
function vsFace(b) { return Math.cos(b.hum.R.yaw) >= 0 ? 1 : -1; }
// the tail, in the body's frame: base joint, each joint, the stinger's tip (body units * S)
function vsTailPts(b) {
  const S = VS.S, base = [-96 * S, 46 * S + vsArchLift(b, -96 * S)], pts = [base];
  let x = base[0], y = base[1];
  const L = VS_SEG * S * (b.hum.tailK || 1), T = b.hum.tail;
  for (let i = 0; i < T.length; i++) { const l = i === T.length - 1 ? L * VS_STING.seg : L; x += Math.cos(T[i]) * l; y += Math.sin(T[i]) * l; pts.push([x, y]); }
  return pts;
}
// body frame -> world (ignores the yaw's depth: x along the facing; y up from the ground under the root)
function vsW(b, lx, ly) { const R = b.hum.R, f = Math.cos(R.yaw), sink = b.hum.P.sink * 70 * VS.S; return [R.x + lx * f, R.gy - R.lift - ly + sink]; }
// THE TAIL REACHES FOR A POINT: cyclic coordinate descent over its seven joints, a few passes a step
function vsTailIK(b, tx, ty, passes) {
  const S = VS.S, T = b.hum.tail, n = T.length;
  for (let p = 0; p < (passes || 4); p++) {
    for (let j = n - 1; j >= 0; j--) {
      const pts = vsTailPts(b), tip = pts[n], jt = pts[j];
      const a1 = Math.atan2(tip[1] - jt[1], tip[0] - jt[0]), a2 = Math.atan2(ty - jt[1], tx - jt[0]);
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      d = clamp(d, -0.5, 0.5);
      for (let k = j; k < n; k++) T[k] += d;
    }
  }
}
function vsTailTo(b, key, dt, rate, sway) {
  const T = b.hum.tail, tgt = VS_TAIL[key], K = VS_STRETCH[key];
  if (K) b.hum.tailK = (b.hum.tailK || 1) + (K - (b.hum.tailK || 1)) * Math.min(1, dt * rate * 0.6);
  const A = VS_ARCH.pose[key]; if (A != null) b.hum.archTo = A;
  for (let i = 0; i < T.length; i++) { const g = tgt[i] * Math.PI / 180 + (sway || 0) * (0.4 + i * 0.12); T[i] += (g - T[i]) * Math.min(1, dt * rate); }
}
function vsBox(b) {
  const R = b.hum.R, f = vsFace(b), S = VS.S;
  b.w = 220 * S * 0.72; b.h = 52 * S;
  b.x = R.x + f * (-14 * S) - b.w / 2; b.y = R.gy - R.lift + b.hum.P.sink * 70 * S - b.h;
}
function vsJoint(b) { const p = vsTailPts(b); return vsW(b, p[1][0], p[1][1]); }
// WHERE A BLOW LANDS: the base joint and the back, when the tail is spent; never the claws
HUM_OPEN.venomspire = function (b, x, y) {
  const H = b.hum, st = b.st, R = H.R, f = vsFace(b), S = VS.S;
  if (H.hidden) return 0;
  if (st === 'daze') return 1;
  const local = (x - R.x) * f, j = vsJoint(b), nearJoint = Math.hypot(x - j[0], y - j[1]) < 64 * S * 0.6;
  const open = /^(stuck|surfaced|lashspent|turn)$/.test(st);
  // (in a turn only the joint shows; spent or surfaced, the joint and the back behind the carapace)
  if (open && (nearJoint || (st !== 'turn' && local < 10 * S))) return 1;
  // STUCK, THE WHOLE TAIL IS OPEN: struck out full length it lies stretched from the root over the back to
  // the stinger in the stone in front of it (owner, 2026-11-29: "the full length of the tail should reach in
  // front of it") — the part she can reach is the part she dodged, and it is drawn bared (vsDrawArt)
  if (st === 'stuck') {
    const T = vsTailPts(b);
    // (where it lies across its own pincers the pincers' armour stands: there a blow must land ON the tail,
    // not beside it — the claws still ring off)
    const overClaws = (x - R.x) * f > 72 * S && (x - R.x) * f < 170 * S && y > R.gy - 42 * S;
    for (let i = 1; i < T.length; i++) { const p = vsW(b, T[i][0], T[i][1]); if (Math.hypot(x - p[0], y - p[1]) < (overClaws ? 14 : 30 * S)) return 1; }
  }
  // (the claws, the carapace, the plated back and the joint under its plate: they ring off — only its
  // weak moments are hurt, as the design says)
  return 0;
};
function vsOpenNow(b) { return /^(stuck|surfaced|lashspent|turn|daze)$/.test(b.st); }
// SAND, THROWN: clods and dust in arcs that fall back under gravity (never light: no glow, no rim). dir -1/1
// throws it that way (behind a digging scorpion), 0 all round; power scales speed and count.
// (light sand against the dark hive floor, so it reads at game zoom; a few darker clods among it)
const VS_DIRT = ['#e2c896', '#d4b47f', '#efdcb2', '#b48d5c', '#c9a46f', '#f3e6c4'];
function vsDirt(x, y, n, dir, power) {
  if (typeof addPart !== 'function' || (typeof G !== 'undefined' && G.artProbe)) return;
  for (let i = 0; i < n; i++) {
    const a = dir ? -Math.PI / 2 + dir * rnd(0.35, 1.25) : rnd(-Math.PI * 0.95, -Math.PI * 0.05);
    const sp = rnd(140, 360) * (power || 1);
    const big = Math.random() < 0.35;
    addPart(x + rnd(-6, 6), y, Math.cos(a) * sp, Math.sin(a) * sp, rnd(0.5, 1.0), VS_DIRT[(Math.random() * VS_DIRT.length) | 0], big ? rnd(4.5, 7.5) : rnd(2.5, 4), 980, false);
    // and dust: slow, broad, settling — the haze sand leaves in the air
    if (i % 3 === 0) addPart(x + rnd(-14, 14), y - rnd(0, 8), (dir || rnd(-1, 1)) * rnd(20, 70), -rnd(20, 70), rnd(0.7, 1.2), '#cdb38a', rnd(6, 10), 40, false);
  }
}
// UNDER THE SAND THE EYE IS NOT SEEN: its glow is not reported and the smoke it was laying is put out — a
// sinking head would otherwise trail a straight purple thread up out of the ground
function vsEyeUnder(b) { if (!b.hum.eyeUnder && typeof infEyeKillOwner === 'function') infEyeKillOwner(b); b.hum.eyeUnder = 1; }
HB_STEP.venomspire = function (b, dt, pure) {
  const H = b.hum, R = H.R, P = H.P, S = VS.S;
  const want = { claw: 0, clawUp: 0, reach: 0, sweep: 0, rear: 0, tell: 0, stingTell: 0, sink: 0, curl: 0 };
  let tailKey = 'rest', tailRate = 6, sway = 0, ik = null, vx = 0;
  if (pure) {
    // purified: it rests, tail low, plates cleaned
    vsTailTo(b, 'rest', dt, 3, 0); for (const k in want) P[k] += (want[k] - P[k]) * Math.min(1, dt * 4);
    R.vx = 0; humGaitStep(R, dt, {}); vsBox(b); return;
  }
  const her = humHer(b), f = vsFace(b), st0 = b.st;
  if (!H.arena) H.arena = humArenaX(R.x);
  const L0 = H.arena[0] + 120 * S * 0.5, R0 = H.arena[1] - 120 * S * 0.5;
  const ph = b.phase || 1;
  const decide = () => { const d = ph === 3 ? VS.decide3 : ph === 2 ? VS.decide2 : VS.decide; hbSet(b, 'walk', rnd(d[0], d[1])); };
  // THE STAGES ARE SAID (from a beat it is not committed to)
  const free = /^(walk|idle|turn|pull|grabspent|sweepspent|lashspent|digout|tailrecover|sandspent)$/.test(b.st);
  if (ph === 1 && b.hp <= b.hpMax * 0.5 && free) { b.phase = 2; hbSet(b, 'breakwarn', VS.breakT); humVoice('vs_break'); if (typeof playerAwe === 'function') playerAwe(VS.awe2); cam.shake = Math.max(cam.shake, 6); }
  else if (ph === 2 && b.hp <= b.hpMax * 0.25 && free) { b.phase = 3; hbSet(b, 'furywarn', VS.furyT); humVoice('vs_break'); if (typeof playerAwe === 'function') playerAwe(VS.awe3); cam.shake = Math.max(cam.shake, 6); }
  if (b.dazeReq && /^(walk|grabspent|sweepspent|pull|digout)$/.test(b.st)) { b.dazeReq = false; b.dazeCD = 7; hbSet(b, 'daze', VS.dazeT); }
  b.t -= dt;
  const stabFrom = (lockX, next) => {
    // THE STAB: the body lunges to bring the stinger over the locked point, the tail arcs down onto it
    // (its tail, struck out from its raised stretch, reaches ~VS.tipReach ahead of its middle at the ground —
    // past its head: it lunges only the rest, so the stinger
    // comes down ON the point it locked — never short of it, onto someone who stepped inside)
    H.lockX = lockX;
    const need = clamp((lockX - R.x) * f - VS.tipReach, 0, VS.lunge);
    H.lungeTo = clamp(R.x + f * need, L0, R0);
    H.after = next; H.hitStab = 0; H.stab0 = null; hbSet(b, 'tailstab', VS.stab); humVoice('vs_click');
  };
  switch (b.st) {
    case 'dorm': {
      // half in the sand of its chamber, still; it hears her
      want.sink = 0.55; tailKey = 'low';
      if (!G.bossEntry && player) { hbSet(b, 'notice', VS.notice); humVoice('vs_hiss'); }
      break;
    }
    case 'notice': { const k = humK(b); want.sink = 0.55 * (1 - k); want.clawUp = 0.6 * (1 - k); tailKey = k > 0.4 ? 'raised' : 'low'; if (b.t <= 0) decide(); break; }
    case 'walk': case 'idle': {
      const tf = her.dx > 0 ? 1 : -1;
      if (tf !== f) { humTurnStart(b, 'turn', VS.turn, tf); humVoice('vs_click'); break; }
      const goal = her.px - f * 250, d = goal - R.x;
      if (Math.abs(d) > 30) vx = Math.sign(d) * VS.walk;
      // THE MENACE AT REST: the claws held forward, opening and closing; the tail swaying over the back
      const tt = simNow(); want.claw = 0.4 + 0.3 * Math.sin(tt * 2.3); tailKey = 'rest'; sway = Math.sin(tt * 1.4) * 0.07 - (R.vx || 0) * f / VS.walk * 0.07;   // (the tail curled over its back, trailing the body's motion; it RISES only to strike)
      if (b.t <= 0) {
        const headD = her.dx * f - 70 * S;   // her distance ahead of its head
        const close = headD < 150, mid = headD < 260;
        let deck;
        if (ph === 1) deck = { tail: mid ? 3 : 1.2, grab: close ? 2.4 : 0, sweep: close ? 1.4 : 0 };
        else if (ph === 2) deck = { tail: mid ? 2.4 : 1, grab: close ? 2 : 0, sweep: close ? 1.2 : 0, burrow: 2.2 };
        else deck = { fury: mid ? 2.8 : 1.2, grab: close ? 1.6 : 0, sand: 1.8, burrow: 1.4 };
        const mv = hbDraw(b, deck);
        if (mv === 'tail') hbSet(b, 'tailwarn', VS.tailWarn);
        else if (mv === 'grab') hbSet(b, 'grabwarn', VS.grabWarn);
        else if (mv === 'sweep') hbSet(b, 'sweepwarn', VS.sweepWarn);
        else if (mv === 'burrow') { hbSet(b, 'burrowwarn', VS.burrowWarn); humVoice('vs_dig'); }
        else if (mv === 'sand') hbSet(b, 'sandwarn', VS.sandWarn);
        else { H.furyN = 1; hbSet(b, 'fury1warn', VS.fury1); }
      } else if (Math.abs(vx) < 1) b.st = 'idle'; else b.st = 'walk';
      // her at its back, close to the tail: the lash
      if (!her.ahead && her.ad < 200 * S * 0.75 && /^(walk|idle)$/.test(b.st) && Math.random() < dt * 2.2) hbSet(b, 'lashwarn', VS.lashWarn);
      break;
    }
    case 'turn': humTurnStep(b); tailKey = 'raised'; if (b.t <= 0) decide(); break;
    // ---- THE TAIL STRIKE ----
    case 'tailwarn': {
      // up over the back and SWAYING with her; still for the last quarter second (the lock), the stinger warming
      const k = humK(b), locked = b.t < VS.tailLock;
      tailKey = 'raised'; tailRate = 7;
      if (!locked) { H.track = her.px; sway = Math.sin(humIn(b) * 9) * 0.14; }
      want.stingTell = k; want.tell = 0.4 * k; want.claw = 0.3; want.rear = 0.18 * k;   // (the front lifts as the tail rises)
      if (b.t <= 0) stabFrom(H.track, 'stuck');
      break;
    }
    case 'tailstab': {
      const k = humK(b), e = k * k;
      vx = (H.lungeTo - R.x) / Math.max(b.t, 1 / 60);
      vx = clamp(vx, -900, 900);
      // THE WHIP (a real scorpion's strike, filmed at 500 fps: the telson travels a C or O arc forward over
      // the body and the fastest strikes are the open arcs, 1.3 m/s — Coelho et al. 2017, Functional Ecology):
      // the stinger leaves from where it was raised, swings up and forward over the head and snaps down onto
      // the locked point, slow at first and fastest at the end. Its last frame is the point itself (the hit
      // is unchanged): only the path in is the animal's.
      const tgt = [(H.lockX - R.x) * f, 4 * S];
      if (!H.stab0) { const T0 = vsTailPts(b), q = T0[T0.length - 1]; H.stab0 = [q[0], q[1]]; }
      const A0 = H.stab0, Cx = tgt[0] - 18 * S, Cy = Math.max(A0[1], tgt[1]) + 46 * S, w = Math.pow(k, 2.2), u = 1 - w;
      vsTailIK(b, u * u * A0[0] + 2 * u * w * Cx + w * w * tgt[0], u * u * A0[1] + 2 * u * w * Cy + w * w * tgt[1], 14);
      tailKey = null; want.stingTell = 1;
      if (b.t <= 0) {
        humVoice('vs_stab'); cam.shake = Math.max(cam.shake, 6);
        const tip = vsTailPts(b), q = tip[tip.length - 1], q0 = tip[tip.length - 2], tw = vsW(b, q[0] + (q[0] - q0[0]) * 0.2, q[1] + (q[1] - q0[1]) * 0.2);   // (the drawn stinger's point)
        H.tip = tw;
        if (Math.abs(her.px - tw[0]) < 30 + player.w / 2 && her.py > tw[1] - 70 && player.y < tw[1] + 10) { if (hbHurt(b, 2, tw[0], 'stab')) H.hitStab = 1; }
        // THE VENOM: struck into stone, the stinger throws its venom round the point — a bare step clear of
        // the stinger is not clear of it (jump it, or be well away)
        if (!H.hitStab && Math.abs(her.px - tw[0]) < VS.venomR && player.on && her.py > tw[1] - 40) hbHurt(b, 1, tw[0], 'venom');
        if (typeof burst === 'function') { burst(tw[0], tw[1], 10, '#bfa27a', 200, 0.4, 300, 2.2, false); burst(tw[0], tw[1] - 6, 14, '#9fd04a', 260, 0.45, 500, 2, false); }
        if (H.hitStab) hbSet(b, 'tailrecover', VS.tailRecover);
        else if (H.after === 'stuck') hbSet(b, 'stuck', ph === 3 && H.furyN >= 3 ? VS.stuck3 : ph >= 2 ? VS.stuck2 : VS.stuck);
        else hbSet(b, H.after, H.after === 'fury2warn' ? VS.fury2 : VS.fury3);
      }
      break;
    }
    case 'stuck': {
      // THE STINGER IS IN THE STONE: the tail pulls at it; the base joint stands bare
      tailKey = null; want.tell = 0; want.claw = 0.2;
      if (H.tip) vsTailIK(b, (H.tip[0] - R.x) * f, 2 * S, 2);
      if (b.t <= 0) { hbSet(b, 'pull', VS.pull); H.hitPull = 0; humVoice('vs_click2'); }
      break;
    }
    case 'pull': {
      // THE STINGER CUTS COMING OUT TOO (the ledger: "the hit is the drawn shape, coming and going"): yanked
      // free of the stone it whips back up — anyone still on it is cut (the click at the end of stuck says it)
      tailKey = 'yank'; tailRate = 12;
      // (it cuts in the yank itself — the first moment, the point still low — then it is gone up over the back)
      if (!H.hitPull && b.t > VS.pull * 0.5 && player && !player.dead) {
        const T = vsTailPts(b), q = T[T.length - 1], q0 = T[T.length - 2], tw = vsW(b, q[0] + (q[0] - q0[0]) * 0.2, q[1] + (q[1] - q0[1]) * 0.2);
        if (R.gy - tw[1] < 90 && Math.abs(her.px - tw[0]) < 26 + player.w / 2 && her.py > tw[1] - 60 && player.y < tw[1] + 20) { if (hbHurt(b, 1, tw[0], 'pull')) H.hitPull = 1; }
      }
      if (b.t <= 0) decide(); break;
    }
    case 'tailrecover': tailKey = 'raised'; if (b.t <= 0) decide(); break;
    // ---- THE PINCER GRAB ----
    case 'grabwarn': { const k = humK(b); want.claw = 1; want.clawUp = 0.6 * k; want.reach = -0.4 * k; want.tell = k; tailKey = 'raised'; vx = -f * 30 * k;
      if (b.t <= 0) { hbSet(b, 'grab', VS.grab); H.caught = 0; humVoice('vs_click'); } break; }
    case 'grab': {
      want.claw = 0; want.reach = 1; vx = f * VS.grabReach / VS.grab; tailKey = 'raised';
      const cx = R.x + f * (140 * S), ok = Math.abs(her.px - cx) < 46 && her.py > R.gy - 64 && !G.webHold;
      if (!H.caught && ok && player && !player.dead && (player.iT || 0) <= 0) { H.caught = 1; H.mash = 0; hbSet(b, 'held', VS.held); humVoice('vs_click2'); cam.shake = Math.max(cam.shake, 5); break; }
      if (b.t <= 0) hbSet(b, 'grabspent', VS.grabSpent);
      break;
    }
    case 'held': {
      // PINNED in the claws: she struggles; held too long, the tail comes down on her
      want.claw = 0; want.reach = 0.8; tailKey = 'high'; want.stingTell = humK(b);
      if (player && !player.dead) {
        const cx = R.x + f * (136 * S);
        player.x = cx - player.w / 2; player.y = R.gy - 40 - player.h; player.vx = player.vy = 0;
        if (typeof inP === 'function' && inP('ATK')) { b.t -= VS.heldMash; H.mash++; }
      }
      if (b.t <= 0) {
        if (H.mash >= 6) { hbSet(b, 'grabspent', VS.grabSpent); if (player) { player.vx = -f * 320; player.vy = -260; player.iT = Math.max(player.iT || 0, 0.5); } }
        else { hbSet(b, 'heldsting', 0.35); }
      }
      break;
    }
    case 'heldsting': {
      tailKey = null; want.stingTell = 1; want.reach = 0.8;
      if (player) { const cx = R.x + f * (136 * S); vsTailIK(b, 136 * S, 40, 3); player.x = cx - player.w / 2; player.vx = player.vy = 0; }
      if (b.t <= 0) { humVoice('vs_stab'); hbHurt(b, 2, R.x, 'heldsting'); if (player) { player.vx = -f * 300; player.vy = -300; } hbSet(b, 'grabspent', VS.grabSpent); }
      break;
    }
    case 'grabspent': want.reach = 0.6; tailKey = 'raised'; if (b.t <= 0) decide(); break;
    // ---- THE CLAW SWEEP ----
    case 'sweepwarn': { const k = humK(b); want.sweep = -k; want.tell = k; want.claw = 0.5; if (b.t <= 0) { hbSet(b, 'sweep', VS.sweep); H.hitSweep = 0; humVoice('vs_sweep'); } break; }
    case 'sweep': {
      want.sweep = 1; want.claw = 0.5;
      const ahead = (her.px - R.x) * f;
      if (!H.hitSweep && ahead > 20 * S && ahead < 175 * S && her.py > R.gy - 46) { if (hbHurt(b, 1, R.x, 'sweep')) H.hitSweep = 1; }
      if (b.t <= 0) hbSet(b, 'sweepspent', VS.sweepSpent);
      break;
    }
    case 'sweepspent': want.sweep = 0.6; if (b.t <= 0) decide(); break;
    // ---- THE REAR LASH ----
    case 'lashwarn': { tailKey = 'cocked'; tailRate = 9; want.tell = humK(b); want.stingTell = humK(b); if (b.t <= 0) { hbSet(b, 'lash', VS.lash); H.hitLash = 0; humVoice('vs_sweep'); } break; }
    case 'lash': {
      tailKey = 'low'; tailRate = 22;
      const behind = -(her.px - R.x) * f;
      if (!H.hitLash && behind > 60 * S && behind < 230 * S && her.py > R.gy - 50) { if (hbHurt(b, 1, R.x, 'lash')) H.hitLash = 1; }
      if (b.t <= 0) hbSet(b, 'lashspent', VS.lashSpent);
      break;
    }
    case 'lashspent': tailKey = 'low'; if (b.t <= 0) decide(); break;
    // ---- THE STAGES, SAID ----
    case 'breakwarn': case 'furywarn': {
      // it REARS: claws high and wide, the tail at its highest, the hiss
      const k = humK(b); want.rear = Math.sin(Math.min(1, k * 1.4) * Math.PI / 2) * (1 - Math.max(0, (k - 0.8) / 0.2)); want.clawUp = 1; want.claw = 1; tailKey = 'high';
      if (b.st === 'furywarn') want.stingTell = 1;
      if (b.t <= 0) decide();
      break;
    }
    // ---- STAGE TWO: THE BURROW ----
    case 'burrowwarn': {
      // THE DIG, as a scorpion digs (Hadrurus and Pandinus filmed burrowing: the first two or three pairs of
      // walking legs scratch and kick the sand back, the pincers brace, the tail stays arched): the nose goes
      // down, the front legs rake (vsDrawArt), sand flies back past the tail, the ground trembles a little,
      // and it sinks front first, the tail last
      const k = humK(b);
      want.sink = 0.85 * Math.pow(k, 1.4); want.rear = -0.5 * Math.min(1, k * 2.5); want.claw = 0.15; want.clawUp = -0.25 * Math.min(1, k * 3);
      tailKey = 'rest'; sway = Math.sin(humIn(b) * 9) * 0.05;
      cam.shake = Math.max(cam.shake, 2 + 1.5 * k);
      vsDirt(R.x + f * 70 * S, humGroundY(R.x + f * 70 * S, R.gy) - 2, 5, -f, 1);
      if (Math.random() < 0.35) vsDirt(R.x + rnd(-80, 80) * S * 0.5, R.gy - 2, 1, -f, 0.5);
      if (b.t <= 0) { H.hidden = true; H.rip = { x: R.x, t: 0 }; hbSet(b, 'under', VS.under); cam.shake = Math.max(cam.shake, 5); vsDirt(R.x, R.gy - 4, 14, 0, 1.2); }
      break; }
    case 'under': {
      // under the sand: only the ripple, running at her
      want.sink = 1.2; tailKey = 'buried';
      const r = H.rip, d = her.px - r.x;
      r.x += Math.sign(d) * Math.min(Math.abs(d), VS.ripple * dt); r.t += dt;
      // (the sand it moves through: tufts kicked up along the ripple, the floor trembling over it)
      cam.shake = Math.max(cam.shake, 1.2);
      if (Math.random() < 0.6) vsDirt(r.x + rnd(-30, 30), humGroundY(r.x, R.gy) - 2, 1, Math.sign(d) || 1, 0.45);
      if (Math.abs(d) < 26 || b.t <= 0) { H.emX = clamp(her.px, L0, R0); hbSet(b, 'emergewarn', VS.emergeWarn); humVoice('vs_dig'); }
      break;
    }
    case 'emergewarn': {
      want.sink = 1.2; tailKey = 'buried';
      // the ground bulges and cracks where it will come up (the tell)
      if (Math.random() < 0.8) vsDirt(H.emX + rnd(-VS.emergeW, VS.emergeW), humGroundY(H.emX) - 2, 1, 0, 0.5);
      cam.shake = Math.max(cam.shake, 1.5 + 3 * humK(b));   // (the ground heaving under her before it breaks)
      if (b.t <= 0) {
        R.x = H.emX - f * 40 * S; humGaitStep(R, 0, { snap: 1 });
        H.hidden = false; H.rip = null;
        hbSet(b, 'emerge', VS.emerge); humVoice('vs_emerge'); cam.shake = Math.max(cam.shake, 9);
        if (Math.abs(her.px - H.emX) < VS.emergeW + player.w / 2 && her.py > R.gy - 150) hbHurt(b, 1, H.emX, 'emerge');
        // THE BREAK: the sand thrown up and out all round as it bursts through, clods and dust
        vsDirt(H.emX, R.gy - 6, 46, 0, 1.6);
      }
      break;
    }
    case 'emerge': { const k = humK(b); want.sink = 0.5 * (1 - k) + 0.45 * k; want.clawUp = 1 - k; want.claw = 1 - k; want.rear = 0.45 * (1 - k); tailKey = 'raised';
      cam.shake = Math.max(cam.shake, 3 * (1 - k));
      if (Math.random() < 0.7) vsDirt(R.x + rnd(-90, 90) * S * 0.6, R.gy - 30 * S * (1 - k), 1, 0, 0.35);   // (sand sliding off its back)
      if (b.t <= 0) hbSet(b, 'surfaced', VS.surfaced); break; }
    case 'surfaced': want.sink = 0.45; tailKey = 'buried'; if (b.t <= 0) { hbSet(b, 'digout', VS.digout); humVoice('vs_click2'); } break;
    case 'digout': { const k = humK(b); want.sink = 0.45 * (1 - k); tailKey = 'raised'; want.rear = 0.15 * Math.sin(k * Math.PI);
      cam.shake = Math.max(cam.shake, 1.2);
      if (Math.random() < 0.6) vsDirt(R.x + rnd(-90, 90) * S * 0.6, R.gy - 4, 1, -f, 0.6);   // (it climbs out, the legs kicking free)
      if (b.t <= 0) decide(); break; }
    // ---- STAGE THREE: THE FURY ----
    case 'fury1warn': case 'fury2warn': case 'fury3warn': {
      // each wind-up tracks then locks; the third rises highest and sways widest — the one that sticks
      const k = humK(b), last = b.st === 'fury3warn', locked = b.t < VS.tailLock;   // (every stab locks as long before it as the tail strike does)
      tailKey = last ? 'high' : 'raised'; tailRate = 9;
      if (!locked) { H.track = her.px; sway = Math.sin(humIn(b) * (last ? 7 : 11)) * (last ? 0.22 : 0.1); }
      want.stingTell = 1; want.tell = 0.5 * k;
      if (b.t <= 0) { H.furyN = b.st === 'fury1warn' ? 1 : b.st === 'fury2warn' ? 2 : 3; stabFrom(H.track, H.furyN === 1 ? 'fury2warn' : H.furyN === 2 ? 'fury3warn' : 'stuck'); }
      break;
    }
    // ---- THE SAND-SWEEP ----
    case 'sandwarn': { const k = humK(b); want.sweep = -k; want.sink = 0.15 * k; want.tell = k; if (b.t <= 0) { hbSet(b, 'sand', VS.sand); humVoice('vs_sweep'); H.wave = { x0: R.x + f * 60 * S, t: 0, l: 0, r: 0 }; } break; }
    case 'sand': want.sweep = 1; want.sink = 0.15; if (b.t <= 0) hbSet(b, 'sandspent', VS.sandSpent); break;
    case 'sandspent': want.sweep = 0.5; if (b.t <= 0) decide(); break;
    case 'daze': want.claw = 0.1; want.sink = 0.1; tailKey = 'low'; if (b.t <= 0) decide(); break;
  }
  // the sand wave, both ways along the floor
  if (H.wave) {
    const w = H.wave; w.t += dt; w.l = w.x0 - VS.wave * w.t; w.r = w.x0 + VS.wave * w.t;
    if (w.t > VS.waveT) H.wave = null;
    else if (player && !player.dead && player.on && (Math.abs(her.px - w.l) < 22 || Math.abs(her.px - w.r) < 22)) hbHurt(b, 1, w.x0, 'sand');
  }
  // the pose
  if (tailKey) vsTailTo(b, tailKey, dt, tailRate, sway);
  // the arch: full for the strike, raised a little more while it walks (it moves as one curve too)
  // (raised in the warning, the body drops INTO the strike as the tail whips over — a scorpion lunges forward and
  //  down to sting — and holds there while the stinger is in the stone and coming out: the root stays put)
  { const tgt = /^(tailstab|stuck|pull)$/.test(b.st) ? 0.12 : Math.min(1, (H.archTo != null ? H.archTo : 0.18) + (Math.abs(vx) > 1 ? 0.12 : 0));
    H.arch = (H.arch || 0) + (tgt - (H.arch || 0)) * Math.min(1, dt * (/^(tailstab|stuck|pull)$/.test(b.st) ? 14 : 5)); }
  const ek = Math.min(1, dt * 12);
  for (const k in want) P[k] += (want[k] - P[k]) * ek;
  R.vx = vx;
  R.x = clamp(R.x + vx * dt, L0, R0);
  if (!H.hidden) humGaitStep(R, dt, { wave: 0.3, stepT: Math.abs(vx) > 300 ? 0.07 : 0.12, lift: 10, onPlant: () => { if (Math.random() < 0.25) humVoice('vs_step'); } });
  H.openNow = vsOpenNow(b);
  // (lunging into the stab its body is no wall to her: it must never shove her back onto the point it locked)
  H.noWall = b.st === 'tailstab';
  b.face = f; b.vx = R.vx;
  vsBox(b);
};

// ---------------------------------------------------------------------------
// THE SCORPION, DRAWN (the stand-in; HUM_SHEET.venomspire takes over when fired)
HUM_DRAW.venomspire = function (c, b) {
  const H = b.hum, R = H.R, P = H.P, S = VS.S, st = b.st;
  // purifying (the ritual is on) or purified: it lies low, then its plates come clean
  const subdued = (G.purification && G.purification.b === b) || b.purificationDone ? 1 : 0;
  const pureK = H.pure || 0;
  const col = pureK > 0 ? [0, 1, 2].map(i => VS_COL.plate[i].map((v, j) => v + (VS_COL.pure[i][j] - v) * pureK)) : VS_COL.plate;
  // the ripple under the sand, and the bulge where it will come up
  if (H.rip) {
    const gy = humGroundY(H.rip.x);
    c.save(); c.fillStyle = 'rgba(176,146,104,0.9)';
    c.beginPath(); c.ellipse(H.rip.x, gy + 2, 46, 9 + Math.sin(simNow() * 14) * 2, 0, Math.PI, 0); c.fill(); c.restore();
  }
  if (st === 'emergewarn') {
    const k = humK(b), gy = humGroundY(H.emX);
    c.save(); c.fillStyle = 'rgba(176,146,104,0.95)';
    c.beginPath(); c.ellipse(H.emX, gy + 2, VS.emergeW + 6, 8 + 14 * k, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(60,42,26,0.8)';
    for (let i = -2; i <= 2; i++) c.fillRect(H.emX + i * 18 - 1, gy - 10 * k - 4, 2, 8 + 6 * k);
    c.restore();
  }
  if (H.wave) {
    const w = H.wave, al = 1 - w.t / VS.waveT;
    c.save(); c.fillStyle = 'rgba(190,160,116,' + (0.9 * al).toFixed(3) + ')';
    for (const x of [w.l, w.r]) { const gy = humGroundY(x); c.beginPath(); c.ellipse(x, gy - 2, 22, 12 * al + 4, 0, Math.PI, 0); c.fill(); }
    c.restore();
  }
  if (H.hidden) return;
  // THE OWNER'S PARTS, once every plate is in (the drawing below is the stand-in until then — never a gap)
  const art = vsArt();
  if (art) { vsDrawArt(c, b, art, subdued, pureK); return; }
  const cosY = Math.cos(R.yaw), dirX = cosY >= 0 ? 1 : -1, wk = Math.max(0.62, Math.abs(cosY));
  const sinkPx = P.sink * 70 * S + subdued * 12;
  const rear = P.rear;
  // the body frame on the screen: root on the ground, x along the facing (foreshortened in a turn), up is up;
  // rearing, the front lifts about the hind legs
  const BW = (lx, ly) => {
    // (rearing lifts the front about the hind legs: a shear for the stand-in, the fired parts will pose it)
    const lift = Math.max(0, lx + 40 * S) * rear * 0.55;
    return [R.x + lx * wk * dirX, R.gy - R.lift - ly - lift + sinkPx];
  };
  const items = [];
  // THE LEGS: eight, long and jointed, planted by the gait; the knees stand high over the body; lit along
  // their upper edge, so they read off the sand (folded under when it lies subdued)
  const legCol = (near) => near ? VS_COL.leg : VS_COL.legFar;
  for (const L of R.legs) {
    const hip0 = humProject(R, L.hx, L.hy, L.hz), hip = [hip0[0], hip0[1] + sinkPx - (L.hx > 0 ? rear * 40 * S : 0)];
    let foot = humFootScreen(L);
    if (sinkPx > 40) foot = [foot[0], foot[1] + Math.min(60, sinkPx - 40)];
    const knee = humKnee(hip[0], hip[1], foot[0], foot[1], L.l1, L.l2, 1);
    const near = hip0[2] >= 0;
    items.push([hip0[2] - 1, () => {
      humLeg(c, hip, knee, foot, 6.5 * S, 4.5 * S, legCol(near), VS_COL.knob);
      // the tarsus: a short claw-tipped foot set on the ground
      c.fillStyle = legCol(near); c.beginPath(); c.moveTo(foot[0] - 5 * S * 0.6, foot[1]); c.lineTo(foot[0] + 5 * S * 0.6, foot[1]); c.lineTo(foot[0], foot[1] - 7 * S * 0.6); c.fill();
    }]);
  }
  // THE BODY: a raised armoured body with depth — a dark underside, the long mesosoma above it, and seven
  // separate tergites riding on top, each lit on its upper face
  const und = BW(-30 * S, 32 * S), bk = BW(-38 * S, 42 * S);
  items.push([0, () => humPart(c, 'venomspire', 'back', bk[0], bk[1], 0, 140 * S, 44 * S, () => {
    hbPlate(c, und[0], und[1], 66 * S * wk, 11 * S, rear * 0.25 * dirX * -1, VS_COL.under, { matte: 1 });
    hbPlate(c, bk[0], bk[1], 64 * S * wk, 15 * S, rear * 0.25 * dirX * -1, col, { bands: 6 });
    for (let i = 0; i < 7; i++) {
      const tg = BW((16 - i * 18.5) * S, (50 - Math.abs(i - 3) * 0.8) * S);
      hbPlate(c, tg[0], tg[1], 10.5 * S * wk, (9.5 - i * 0.3) * S, 0, col, {});
    }
  })]);
  // the carapace (prosoma) and its eyes: a domed shield, lit on top, the chin dark under it
  const hd = BW(50 * S, 40 * S), chin = BW(52 * S, 31 * S);
  items.push([1, () => humPart(c, 'venomspire', 'head', hd[0], hd[1], 0, 70 * S, 40 * S, () => {
    hbPlate(c, chin[0], chin[1], 28 * S * wk, 9 * S, -rear * 0.4 * dirX, VS_COL.under, { matte: 1 });
    hbPlate(c, hd[0], hd[1], 33 * S * wk, 15 * S, -rear * 0.4 * dirX, col, { bands: 1 });
    c.fillStyle = 'rgba(16,10,8,0.95)';
    c.beginPath(); c.arc(hd[0] + dirX * 6 * S, hd[1] - 11 * S, 3.2 * S, 0, Math.PI * 2); c.arc(hd[0] + dirX * 13 * S, hd[1] - 9 * S, 2.4 * S, 0, Math.PI * 2); c.fill();
    // the Eye looks out through its median eyes - none once it is purified (infEyeClass)
    if (H.hidden || st === 'burrowwarn' || hd[1] - 11 * S > humGroundY(hd[0], R.gy) - 4) vsEyeUnder(b);
    else { H.eyeUnder = 0; if (typeof infEyeMark === 'function') infEyeMark(c, hd[0] + dirX * 6 * S, hd[1] - 11 * S, b, 'eye'); }
  })]);
  // THE PINCERS: big armoured pedipalps held forward and open — shoulder, arm, forearm, the chela's palm and
  // its two fingers (the moving one opens with P.claw)
  const claws = (near) => {
    const zs = near ? 1 : -1, sh = BW(66 * S, 32 * S + zs * 3 * S);
    const up = P.clawUp, reach = P.reach, swp = P.sweep * (near ? 1 : 0.2);
    const a1 = (-0.05 + up * 1.25 - reach * 0.35 + swp * 0.6), a2 = (0.22 - up * 0.2 - reach * 0.4 - swp * 0.5);
    const L1 = 34 * S, L2 = 30 * S;
    const el = [sh[0] + Math.cos(a1) * L1 * dirX * wk, sh[1] - Math.sin(a1) * L1];
    const wr = [el[0] + Math.cos(a1 + a2) * L2 * dirX * wk, el[1] - Math.sin(a1 + a2) * L2];
    const ca = a1 + a2 + (reach > 0.5 ? -0.2 : 0) - (near ? 0 : 0.12);
    const shade = near ? col : col.map(q => q.map(v => v * 0.72));
    return () => {
      humLeg(c, sh, el, wr, 6.5 * S, 6 * S, legCol(near), VS_COL.knob);
      c.save(); c.translate(wr[0], wr[1]); c.scale(dirX, 1); c.rotate(-ca * wk);
      // the palm (manus): a swollen armoured plate, its underside dark
      hbPlate(c, 22 * S, 4 * S, 26 * S, 10 * S, 0, VS_COL.under, { matte: 1 });
      hbPlate(c, 20 * S, 0, 28 * S, 16 * S, 0, shade, { tell: P.tell, tellK: 1 });
      const op = 0.15 + P.claw * 0.85, fc = hbMix(shade[1].map(v => v * 1.6), HUM_TELL_RGB, P.tell);
      c.fillStyle = fc;
      // the fixed finger (below) and the moving finger (above), hooked, opening apart
      c.beginPath(); c.moveTo(38 * S, 2 * S); c.quadraticCurveTo(68 * S, 8 * S + op * 10 * S, 92 * S, 4 * S + op * 16 * S); c.quadraticCurveTo(70 * S, 4 * S, 40 * S, 14 * S); c.fill();
      c.beginPath(); c.moveTo(38 * S, -3 * S); c.quadraticCurveTo(68 * S, -12 * S - op * 16 * S, 94 * S, -6 * S - op * 26 * S); c.quadraticCurveTo(68 * S, -8 * S - op * 6 * S, 40 * S, -15 * S); c.fill();
      c.restore();
    };
  };
  items.push([-3, claws(false)]);
  items.push([4, claws(true)]);
  // THE TAIL: five segments, each its own plate with a dark joint ring between, and the telson — the
  // venom bulb and its curved stinger, warming amber when it is about to strike
  const T = vsTailPts(b);
  items.push([2, () => {
    const n = T.length - 1;     // links: 0..n-2 the segments, n-1 the telson
    for (let i = 0; i < n - 1; i++) {
      const a = BW(T[i][0], T[i][1]), z = BW(T[i + 1][0], T[i + 1][1]);
      const mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2, ang = Math.atan2(z[1] - a[1], z[0] - a[0]);
      const r = (12.5 - i * 0.6) * S;
      if (i === 0) {
        // THE BASE JOINT: a pale membrane between the plates — bare when the tail is spent
        const bare = vsOpenNow(b) && st !== 'daze' ? 1 : 0.25;
        hbPlate(c, a[0], a[1], r * 1.05, r * 0.95, 0, VS_COL.joint, { matte: bare < 1, tell: 0 });
        if (bare < 1) { c.globalAlpha = 0.75; hbPlate(c, a[0], a[1], r * 1.0, r * 0.9, 0, col, {}); c.globalAlpha = 1; }
      }
      humPart(c, 'venomspire', 'tail' + i, mx, my, ang, VS_SEG * S, r * 2, () => {
        hbPlate(c, mx, my, VS_SEG * S * 0.44, r, ang, col, { tell: 0 });
        // the joint ring to the next segment, dark: the segments read apart
        hbPlate(c, z[0], z[1], r * 0.42, r * 0.78, ang, VS_COL.under, { matte: 1 });
      });
    }
    const pv = BW(T[n - 1][0], T[n - 1][1]), e = BW(T[n][0], T[n][1]);
    const ang = Math.atan2(e[1] - pv[1], e[0] - pv[0]), len = Math.hypot(e[0] - pv[0], e[1] - pv[1]);
    c.save(); c.translate(pv[0], pv[1]); c.rotate(ang);
    hbPlate(c, len * 0.42, 0, len * 0.5, 13 * S, 0, col, { tell: P.stingTell, tellK: 0.9 });
    c.fillStyle = hbMix(VS_COL.sting, HUM_TELL_RGB, P.stingTell);
    c.beginPath(); c.moveTo(len * 0.8, -6 * S); c.quadraticCurveTo(len * 1.15, -2 * S, len * 1.2, 14 * S); c.quadraticCurveTo(len * 1.0, 3 * S, len * 0.8, 6 * S); c.fill();
    c.restore();
  }]);
  humDepthDraw(items);
};

// ---------------------------------------------------------------------------
// THE SCORPION FROM ITS PARTS (owner's articulated kit, 2026-11-29: assets/source/hum/venomspire_kit).
// Twelve plates, forty-three placed on the rig every frame: the head, the closed seven-band back, SIX tail
// links and the telson, two claws of five pieces (upper arm, forearm, palm, the two jaws, each jaw on its
// own hinge), eight legs of three (upper, lower, the foot). tools/vsparts.cjs cut them and measured, on
// each, its bronze ball (the joint it hangs from) and its capped end (the joint it reaches); a plate is
// laid ALONG A BONE: ball on the near joint, end on the far one, its painted top turned to the side the
// animal's back is on. The fight is not touched: the sim's tail (vsTailPts: five segments and the telson)
// is drawn as six links spread along the same curve, and the telson is fitted so its drawn point IS the
// point the stab strikes (the stab's tip, tailstab) — what looks sharp cuts.
// Variants are baked ONCE per plate when it lands (never a canvas read in the play loop): the far side
// (in shadow, behind the body), the tell (the warning's amber, inside the plate only — crossfaded over it,
// never a glow round it) and purified (the corruption's violet lights out, the plates the clean bronze-gold).
// ---------------------------------------------------------------------------
const VS_RIG = (typeof window !== 'undefined' && window.HUM_RIGS && window.HUM_RIGS.venomspire) || null;
(function vsRegister() {
  if (!VS_RIG || typeof MEDIA_SRC === 'undefined') return;
  for (const p in VS_RIG.parts) MEDIA_SRC.images['vs_' + p] = 'assets/characters/hum/venomspire/' + p + '.webp';
})();
// art pixels -> world px: the body plates, the limbs (their bones are the art's own length at this scale),
// the claws
const VS_ARTC = { ready: null, tried: 0 };
function vsArt() {
  if (VS_ARTC.ready) return VS_ARTC.ready;
  if (!VS_RIG || typeof MEDIA_IMG === 'undefined' || typeof document === 'undefined') return null;
  if (typeof window !== 'undefined' && window.VS_STANDIN) return null;
  const out = {};
  for (const p in VS_RIG.parts) {
    const im = MEDIA_IMG['vs_' + p];   // (asking is what fetches it: drawn only where the scorpion is)
    if (!im || !im.naturalWidth) return null;
    out[p] = { im, A: VS_RIG.parts[p] };
  }
  for (const p in out) vsBake(out[p]);
  VS_ARTC.ready = out;
  return out;
}
function vsBake(o) {
  const im = o.im, W = im.naturalWidth, H = im.naturalHeight;
  const mk = () => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [cv, x]; };
  // the far side: in the body's shadow
  const [far, fx] = mk(); fx.globalCompositeOperation = 'source-atop'; fx.fillStyle = 'rgba(18,8,10,0.42)'; fx.fillRect(0, 0, W, H);
  // the tell: the warning's amber, filling the plate's own pixels (crossfaded over the plate as the tell rises)
  const [tell, tx] = mk(); tx.globalCompositeOperation = 'source-atop'; tx.fillStyle = 'rgba(255,194,74,0.8)'; tx.fillRect(0, 0, W, H);
  // the weak point bared (the tail's base joint, spent): the pale membrane under the plate, inside it
  const [bare, bx] = mk(); bx.globalCompositeOperation = 'source-atop'; bx.fillStyle = 'rgba(232,206,176,0.62)'; bx.fillRect(0, 0, W, H);
  // purified: every pixel moved onto the clean bronze-gold by its brightness; the violet lights go out
  const [pure, px] = mk();
  try {
    const d = px.getImageData(0, 0, W, H), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      if (!a[i + 3]) continue;
      const r = a[i], g = a[i + 1], bl = a[i + 2], L = (r * 0.3 + g * 0.55 + bl * 0.15) / 255;
      const violet = bl > 140 && bl > r && g < 0.6 * bl;
      const k = violet ? 0.35 : 1;
      a[i] = Math.min(255, (70 + 200 * L) * k); a[i + 1] = Math.min(255, (46 + 168 * L) * k); a[i + 2] = Math.min(255, (22 + 128 * L) * k);
    }
    px.putImageData(d, 0, 0);
  } catch (e) { /* a tainted canvas: purified keeps the plate's own colours */ }
  // THE EMERALD in the stinger (owner, 2026-11-29: "Maybe it has a shiny emerald inserted into it that sparkle or
  // shines whenever it's about to hit"): the plate's own green pixels, lifted toward white — crossfaded in with
  // the strike's tell, inside the gem only (never a glow round the body). A plate with no emerald bakes nothing.
  let gem = null;
  try {
    const [gc, gx] = mk(), d = gx.getImageData(0, 0, W, H), a = d.data; let n = 0;
    for (let i = 0; i < a.length; i += 4) {
      const r = a[i], g = a[i + 1], bl = a[i + 2];
      if (a[i + 3] > 40 && g > 90 && g > r * 1.35 && g > bl * 1.15) { a[i] = Math.min(255, r * 0.6 + 150); a[i + 1] = 255; a[i + 2] = Math.min(255, bl * 0.6 + 170); n++; }
      else a[i + 3] = 0;
    }
    if (n > 30) { gx.putImageData(d, 0, 0); gem = gc; }
  } catch (e) { /* a tainted canvas: no gem */ }
  o.far = far; o.tell = tell; o.pure = pure; o.bare = bare; o.gem = gem;
}
// one plate along a bone: its ball on (ax, ay), its capped end toward (bx, by). k: scale (art px -> world);
// null fits the plate's own length to the bone. up: a screen vector the plate's painted top turns toward.
// v: { far, tell, pure } (0..1). sub: draw children in the plate's own frame (the jaws on the palm).
// kAlong: a rod that must reach (a shin to its ankle) keeps its thickness k and stretches along its length only
function vsBone(c, o, ax, ay, bx, by, k, up, v, sub, reach, thick) {
  const A = o.A, ball = A.ball, end = A.end;
  const th = Math.atan2(by - ay, bx - ax), ph = Math.atan2(end[1] - ball[1], end[0] - ball[0]);
  const fit = Math.hypot(bx - ax, by - ay) / Math.max(1, Math.hypot(end[0] - ball[0], end[1] - ball[1]));
  const s = k || fit, sl = reach ? Math.max(s, fit) : s;
  // which way up: unmirrored, the plate's top (art -y) lands on (sin r, -cos r); mirror if that faces away
  let r = th - ph, m = 1;
  if (up && (Math.sin(r) * up[0] - Math.cos(r) * up[1]) < 0) { m = -1; r = th - (Math.PI - ph); }
  c.save(); c.translate(ax, ay); c.rotate(r); c.scale(sl * m, s * (thick || 1));   // thick: a tapering chain (the tail)
  vsBlit(c, o, -ball[0], -ball[1], v);
  if (sub) sub(s);
  c.restore();
}
// a vertical band of a plate (source x sx, width sw) into a rectangle, every baked variant with it
function vsBlitPart(c, o, sx, sw, dx, dy, dw, dh, v) {
  v = v || {}; const H = o.im.naturalHeight || o.im.height;
  const one = (im, a) => { if (a != null) c.globalAlpha = Math.min(1, a); c.drawImage(im, sx, 0, sw, H, dx, dy, dw, dh); c.globalAlpha = 1; };
  one(v.far ? o.far : o.im);
  if (v.pure > 0) one(o.pure, v.pure);
  if (v.bare > 0) one(o.bare, v.bare);
  if (v.tell > 0.02) one(o.tell, v.tell);
}
function vsBlit(c, o, x, y, v) {
  v = v || {};
  c.drawImage(v.far ? o.far : o.im, x, y);
  if (v.pure > 0) { c.globalAlpha = Math.min(1, v.pure); c.drawImage(o.pure, x, y); c.globalAlpha = 1; }
  if (v.bare > 0) { c.globalAlpha = Math.min(1, v.bare); c.drawImage(o.bare, x, y); c.globalAlpha = 1; }
  if (v.tell > 0.02) { c.globalAlpha = Math.min(1, v.tell); c.drawImage(o.tell, x, y); c.globalAlpha = 1; }
  if (v.gem > 0.02 && o.gem) { c.globalAlpha = Math.min(1, v.gem); c.drawImage(o.gem, x, y); c.globalAlpha = 1; }
}
// a whole plate (head, back): art point (px, py) on the screen point, turned by a, squeezed by sx in a turn
function vsPlate(c, o, px, py, x, y, a, k, sx, flip, v) {
  c.save(); c.translate(x, y); if (a) c.rotate(a); c.scale(k * sx * flip, k);
  vsBlit(c, o, -px, -py, v); c.restore();
}
// THE ASSEMBLY IS THE OWNER'S PLATE. Every placement below is MEASURED off his plate (2172x800, the creature
// facing left, the floor at y 740) and carried into the body's frame by one scale: VS_PLATE.g game px per plate
// px, with plate x0 the body's root. That one scale is what the fight already was: the plate's tail base lands
// on the sim's tail root (-96, 46 units), its stinger point on the sim's strike point at rest, and its far feet
// on the sim's planted feet — so the plate is laid on the fight, not the fight bent to the plate.
const VS_PLATE = {
  g: 0.27, x0: 1199, floor: 740,
  back: { c: [1350, 472], len: 1100, h: 255, tilt: 4.5 }, // the closed body behind the head: centre, length, height, the top's fall
  head: { c: [730, 505], w: 260 },                      // the head, centre and width (its flat back under the body's front)
  claw: {                                               // shoulder, wrist (the big ball), the palm's mouth
    near: { sh: [630, 575], wr: [490, 605], tip: [300, 615] },
    far:  { sh: [600, 530], wr: [460, 470], tip: [290, 440] },
  },
  palm: 160, jaw: 180,                                  // the palm, ball to mouth; the upper jaw, hinge to point
  armK: 1.3,                                            // the arm's rods: plate px per art px (their thickness, 55 px)
  leg: { up: 131, low: 75, footW: 140 },                // hip to knee, knee to ankle, the foot's width
};
// a plate point -> the body frame (px, x forward, y up from the floor), at this scorpion's scale
function vsPP(x, y) { const k = VS_PLATE.g * VS.S / 1.8; return [(VS_PLATE.x0 - x) * k, (VS_PLATE.floor - y) * k]; }
function vsDrawArt(c, b, art, subdued, pureK) {
  const H = b.hum, R = H.R, P = H.P, S = VS.S, st = b.st, PL = VS_PLATE, g = PL.g * S / 1.8;
  const cosY = Math.cos(R.yaw), dirX = cosY >= 0 ? 1 : -1, wk = Math.max(0.62, Math.abs(cosY));
  const flip = -dirX;                                   // the art faces LEFT: facing right it is mirrored
  const sinkPx = P.sink * 70 * S + subdued * 12, rear = P.rear;
  const BW = (lx, ly) => { const lift = Math.max(0, lx + 40 * S) * rear * 0.55 + vsArchLift(b, lx); return [R.x + lx * wk * dirX, R.gy - R.lift - ly - lift + sinkPx]; };
  const rearA = -Math.atan(rear * 0.55) * dirX;         // rearing, the body pitches up about its hind legs
  const items = [], V = (far, extra) => Object.assign({ far: far ? 1 : 0, pure: pureK }, extra || {});
  const len = (o) => Math.hypot(o.A.end[0] - o.A.ball[0], o.A.end[1] - o.A.ball[1]);
  // HALF IN THE SAND (the burrow, surfaced): what is under the floor is not drawn — the sand closes over it
  if (sinkPx > 3) {
    c.beginPath(); const x0 = R.x - 460, x1 = R.x + 460; c.moveTo(x0, R.gy - 900);
    for (let x = x0; x <= x1; x += 10) c.lineTo(x, humGroundY(x, R.gy) + 3);
    c.lineTo(x1, R.gy - 900); c.closePath(); c.clip();
  }
  // THE BACK: the closed seven-band body, stretched along to the plate's length (the kit's own words: its parts
  // are "resized to approximate reference proportions")
  const back = art.back, bc0 = vsPP(PL.back.c[0], PL.back.c[1]), bc = BW(bc0[0], bc0[1]);
  // THE BODY IS CURVED (owner, 2026-11-29: "your error is that the body is not curved and so strait !"): the back
  // plate is laid as its seven painted bands along a SPINE — the plate's wedge (the top falling toward the tail),
  // a gentle hump over the middle, and the arch (vsArchLift) curving the rear up into the tail's root, which the
  // sim's tail root, the hips and the head all follow through BW — each band turned to the spine where it lies
  const NB = 7, Lb = PL.back.len * g, Fx = bc0[0] + Lb / 2, Hd = PL.back.h * g, tilt = Math.tan(PL.back.tilt * Math.PI / 180);
  const spine = (u) => { const lx = Fx - u * Lb; return BW(lx, bc0[1] + (lx - bc0[0]) * tilt + VS_ARCH.hump * S * 4 * u * (1 - u)); };
  H.artSpine = { Fx, Lb };   // (the hips ride the same hump: vsHumpAt)
  H.artSpinePts = [0, 0.25, 0.5, 0.75, 1].map(spine);   // (read by tests/venomspire-art.cjs K)
  items.push([0, () => {
    const W = back.A.w, sw = W / NB;
    for (let i = 0; i < NB; i++) {
      const p0 = spine(i / NB), p1 = spine((i + 1) / NB), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ov = 0.06;
      c.save(); c.translate(p0[0], p0[1]); c.rotate(Math.atan2(p1[1] - p0[1], p1[0] - p0[0])); if (dirX > 0) c.scale(1, -1);
      vsBlitPart(c, back, Math.max(0, i * sw - sw * ov / 2), Math.min(sw * (1 + ov), W - Math.max(0, i * sw - sw * ov / 2)), -L * ov / 2, -Hd / 2, L * (1 + ov), Hd, V(0));
      c.restore();
    }
  }]);
  // THE HEAD, in front of the body's front, the eyes looking out
  const head = art.head, hc0 = vsPP(PL.head.c[0], PL.head.c[1]), hp = BW(hc0[0], hc0[1]), hk = PL.head.w * g / head.A.w;
  items.push([1, () => {
    vsPlate(c, head, head.A.w / 2, head.A.h / 2, hp[0], hp[1], rearA, hk, wk, flip, V(0));
    const ev = head.A.violet;
    // (from the first stroke of the dig the head is going under: its eye lays no thread down into the sand)
    if (ev && (st === 'burrowwarn' || hp[1] + (ev[1] - head.A.h / 2) * hk > humGroundY(hp[0], R.gy) - 4)) vsEyeUnder(b);
    else if (ev && typeof infEyeMark === 'function') {
      H.eyeUnder = 0;
      c.save(); c.translate(hp[0], hp[1]); c.rotate(rearA); c.scale(hk * wk * flip, hk);
      infEyeMark(c, ev[0] - head.A.w / 2, ev[1] - head.A.h / 2, b, 'eye'); c.restore();
    }
  }]);
  // THE LEGS: hip on the body's underside, the knee by the plate's two bones (bowing out, as his do), the foot
  // set flat where the gait planted it; the far four behind the body, in its shadow
  const LU = art.leg_upper, LL = art.leg_lower, FT = art.foot;
  const l1 = PL.leg.up * g, l2 = PL.leg.low * g, KU = l1 / len(LU), KF = PL.leg.footW * g / FT.A.w;
  const footUp = (FT.A.sole - FT.A.ankle[1]) * KF;
  R.legs.forEach((L, li) => {
    const hip0 = humProject(R, L.hx, L.hy, L.hz), hip = [hip0[0], hip0[1] + sinkPx - Math.max(0, L.hx + 40 * S) * rear * 0.55 - vsArchLift(b, L.hx) - vsHumpAt(b, L.hx)];
    let foot = humFootScreen(L);
    if (sinkPx > 40) foot = [foot[0], foot[1] + Math.min(60, sinkPx - 40)];
    // DIGGING, the first three pairs RAKE: each foot scratches back through the sand and lifts on the return,
    // out of step with its neighbours (the hind pair stays braced)
    if (st === 'burrowwarn' && L.i <= 2) {
      const ph = simNow() * 21 + L.i * 1.9 + (L.hz > 0 ? 0 : 1.1);
      foot = [foot[0] + Math.sin(ph) * 13 * g / 0.27 * dirX, foot[1] - Math.max(0, Math.cos(ph)) * 9 * g / 0.27];
    }
    const ank = [foot[0], foot[1] - footUp];
    const knee = humKnee(hip[0], hip[1], ank[0], ank[1], l1, l2, 1);
    const far = hip0[2] < 0, outv = [(knee[0] - R.x) * 0.3, -1];
    (H.artFeet || (H.artFeet = []))[li] = { sole: [ank[0], ank[1] + footUp], at: foot, far };
    items.push([hip0[2] - 1, () => {
      vsPlate(c, FT, FT.A.ankle[0], FT.A.ankle[1], ank[0], ank[1], 0, KF, 1, flip, V(far));
      // (the shin reaches the ankle whatever the stride — when the body outruns its feet it lengthens, never
      // thickens, and is never short of the foot)
      vsBone(c, LL, knee[0], knee[1], ank[0], ank[1], l2 / len(LL), outv, V(far), null, true);
      vsBone(c, LU, hip[0], hip[1], knee[0], knee[1], KU, outv, V(far));
    }]);
  });
  // THE CLAWS: from the plate's own pose — the near one held forward and a little down, the far one raised —
  // and moved by the fight's own numbers (the stand-in's angles, as changes from its rest): the grab reaches,
  // the sweep cuts low, the rear lifts them. The arm is the two rods, the palm on the wrist's ball, the jaws on
  // their hinges at its mouth, opening with P.claw; amber rises in the palm and the jaws.
  const UA = art.claw_upper_arm, FA = art.claw_forearm, PA = art.claw_palm, JU = art.claw_upper_jaw, JL = art.claw_lower_jaw;
  const KP = PL.palm * g / len(PA), KJ = PL.jaw * g / len(JU) / KP;
  const claws = (near) => {
    const C = PL.claw[near ? 'near' : 'far'];
    const s0 = vsPP(C.sh[0], C.sh[1]), w0 = vsPP(C.wr[0], C.wr[1]), t0 = vsPP(C.tip[0], C.tip[1]);
    const armL = Math.hypot(w0[0] - s0[0], w0[1] - s0[1]), aRest = Math.atan2(w0[1] - s0[1], w0[0] - s0[0]), pRest = Math.atan2(t0[1] - w0[1], t0[0] - w0[0]);
    const up = P.clawUp, reach = P.reach, swp = P.sweep * (near ? 1 : 0.2);
    const sw1 = swp < 0 ? 0.53 * swp : -0.5 * swp, sw2 = swp < 0 ? -0.73 * swp : -0.27 * swp;
    // AT REST THE TWO CLAWS FEEL THE AIR, each on its own beat (never the two as one machine)
    const tt = simNow(), calm = /^(walk|idle)$/.test(st) ? 1 : 0, beat = near ? 0 : 2.1;
    const d1 = up * 1.25 - reach * 0.35 + sw1 + calm * Math.sin(tt * 1.6 + beat) * 0.09, d2 = -up * 0.2 - reach * 0.4 + sw2 + calm * Math.sin(tt * 2.2 + beat) * 0.06;
    const half = armL / 2 / Math.cos(0.14);
    const sh = BW(s0[0], s0[1]);
    const ua = aRest + 0.14 + d1, fa = aRest - 0.14 + d1 + d2;
    const el = [sh[0] + Math.cos(ua) * half * dirX * wk, sh[1] - Math.sin(ua) * half];
    const wr = [el[0] + Math.cos(fa) * half * dirX * wk, el[1] - Math.sin(fa) * half];
    const pa = pRest + d1 + d2 + (reach > 0.5 ? -0.2 : 0);
    const tip = [wr[0] + Math.cos(pa) * 60 * dirX * wk, wr[1] - Math.sin(pa) * 60];
    // (the far claw opens and closes on its own beat, most of a half-cycle off the near one's)
    const clawK = near ? P.claw : P.claw * (1 - calm) + calm * (0.4 + 0.3 * Math.sin(tt * 2.3 + 2.6));
    const open = 0.06 + Math.max(0, Math.min(1, clawK)) * 0.5, tv = V(!near, { tell: P.tell * 0.95 });
    return () => {
      // (the rods at the plate's thickness, not its length: each overlaps into the next ball, as his arm is one
      // heavy limb between two great joints)
      vsBone(c, UA, sh[0], sh[1], el[0], el[1], PL.armK * g, [0, -1], V(!near));
      vsBone(c, FA, el[0], el[1], wr[0], wr[1], PL.armK * g, [0, -1], V(!near));
      vsBone(c, PA, wr[0], wr[1], tip[0], tip[1], KP, [0, -1], tv, () => {
        // the jaws in the palm's own frame: each ball on its hinge, the upper one lifting, the lower dropping
        const tips = [];
        const jaw = (o, hinge, a) => {
          c.save(); c.translate(hinge[0] - PA.A.ball[0], hinge[1] - PA.A.ball[1]); c.rotate(a); c.scale(KJ, KJ);
          vsBlit(c, o, -o.A.ball[0], -o.A.ball[1], tv);
          // (where the drawn point went, in the frame's own pixels: what tests/venomspire-art.cjs measures)
          const m = c.getTransform(), ex = o.A.end[0] - o.A.ball[0], ey = o.A.end[1] - o.A.ball[1]; tips.push([m.a * ex + m.c * ey + m.e, m.b * ex + m.d * ey + m.f]);
          c.restore();
        };
        jaw(JL, PA.A.jawL, -open * 0.55);
        jaw(JU, PA.A.jawU, open);
        (H.artJaws || (H.artJaws = {}))[near ? 'near' : 'far'] = tips;
      });
    };
  };
  items.push([-3, claws(false)]);
  items.push([4, claws(true)]);
  // THE TAIL: the sim's five segments, drawn as six links spread evenly along the same curve, ball first from
  // the body out (each ball covers the cap before it), and the telson fitted so its point is the stab's.
  const T = vsTailPts(b), n = T.length - 1;
  items.push([2, () => {
    // (through the sim's own mapping, vsW — the one the stab's strike point is computed in — so the drawn
    // tail and its point never part from where it strikes, rearing or turning)
    const TW = (lx, ly) => { const w = vsW(b, lx, ly); return [w[0], w[1] + subdued * 12]; };
    const pts = []; for (let i = 0; i < n; i++) pts.push(TW(T[i][0], T[i][1]));
    const seg = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); tot += d; }
    const at = (u) => { let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } d -= seg[i]; } return pts[pts.length - 1]; };
    // the curl's inside is over the back: a link's painted top (its dorsal plate) turns toward it.
    // Each link keeps its own length (the tail's stretch opens gaps between them, the steel cable showing in
    // them) and its own width: the TAPER, widest at the root.
    const K = H.tailK || 1, ctr = BW(-40 * S, 30 * S), LK = art.tail_link, KT = tot / K / 6 / len(LK) * 1.18;
    const Lk = len(LK) * KT, hu = Lk / (2 * tot);
    // the telson (placed below): its drawn point ON the point the stab strikes, its ball back along that line
    const pv = TW(T[n - 1][0], T[n - 1][1]), e = TW(T[n][0], T[n][1]), TS = art.telson;
    const hit = [pv[0] + (e[0] - pv[0]) * 1.2, pv[1] + (e[1] - pv[1]) * 1.2];
    // (BIG: the bulb drawn VS_STING.height times the body's height, hung from the last link by its long sim segment)
    const tl = len(TS) * VS_STING.height * PL.back.h * g / TS.A.h, dl = Math.max(1, Math.hypot(hit[0] - pv[0], hit[1] - pv[1]));
    const tb = [hit[0] - (hit[0] - pv[0]) / dl * tl, hit[1] - (hit[1] - pv[1]) / dl * tl], tmid = [(tb[0] + hit[0]) / 2, (tb[1] + hit[1]) / 2];
    if (K > 1.02) {
      // THE CABLE the links are strung on, behind them: dark steel with one bright strand
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      const wTh = len(LK) * KT * 0.09;
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.lineTo(tb[0], tb[1]);
      c.strokeStyle = 'rgb(46,44,48)'; c.lineWidth = wTh; c.stroke();
      c.strokeStyle = 'rgba(176,170,160,0.75)'; c.lineWidth = wTh * 0.28; c.stroke();
      c.restore();
    }
    for (let i = 0; i < 6; i++) {
      const u = (i + 0.5) / 6, p0 = at(Math.max(0, u - hu)), p1 = at(Math.min(1, u + hu)), mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      // THE BASE JOINT (the weak point) shows bare when the tail is spent: its links go the pale membrane
      // (the two links from the root through the base joint: the reach a blow lands in, HUM_OPEN's nearJoint)
      vsBone(c, LK, p0[0], p0[1], p1[0], p1[1], KT, [mid[0] - ctr[0], mid[1] - ctr[1]], V(0, { bare: (st === 'stuck' || (i <= 1 && vsOpenNow(b) && st !== 'daze')) ? 1 : 0 }), null, true, VS_TAPER[i]);
    }
    // the telson at the links' own scale, its drawn point ON the point the stab strikes (q + (q - q0) * 0.2):
    // its ball sits back along that line, over the last link's cap
    H.artTip = hit; H.artStingL = tl;
    vsBone(c, TS, tb[0], tb[1], hit[0], hit[1], null, [tmid[0] - ctr[0], tmid[1] - ctr[1]], V(0, { tell: P.stingTell * 0.95, gem: Math.pow(P.stingTell, 1.5) * (0.75 + 0.25 * Math.sin(simNow() * 31)) }));
  }]);
  humDepthDraw(items);
}

// THE FREE CHAPTER'S LAST CARD COUNTS WHAT IS LEFT (tests/story-order.cjs): with the Hum's sage the full game
// has one kingdom and one guardian more than it did (the robot world's line; its old text in js/i18n.js)
TEXT_LAYERS.push({
  robo: true,
  en: { demo_end3: "Five kingdoms, five more guardians and Mother's hijacked song are waiting in the full game." },
  ar: { demo_end3: 'خمس ممالك وخمسة حُرّاس آخرون وأغنية الأم المختطَفة تنتظرك في اللعبة الكاملة.' },
  tr: { demo_end3: 'Beş krallık, beş muhafız daha ve Anne’nin kaçırılan şarkısı tam oyunda bekliyor.' },
  zh: { demo_end3: '五个王国、另外五位守护者，以及母亲被劫持的歌，都在完整版中等待。' },
  ru: { demo_end3: 'Пять королевств, ещё пять стражей и похищенная песня Матери ждут в полной игре.' },
});
