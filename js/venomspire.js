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
  tailWarn: 0.8, tailLock: 0.25, stab: 0.22, tipReach: 100, lunge: 260, venomR: 95, stuck: 1.15, stuck2: 1.0, stuck3: 1.3, pull: 0.4, tailRecover: 0.6,
  grabWarn: 0.6, grab: 0.2, grabSpent: 0.6, held: 1.6, heldMash: 0.13, grabReach: 120,
  sweepWarn: 0.5, sweep: 0.22, sweepSpent: 0.45,
  lashWarn: 0.5, lash: 0.2, lashSpent: 0.55,
  turn: 0.6, notice: 1.4, decide: [0.8, 1.1], decide2: [0.7, 0.95], decide3: [0.55, 0.8],
  breakT: 2.0, furyT: 1.7, awe2: 1.0, awe3: 0.8,
  burrowWarn: 0.6, ripple: 280, under: 2.4, emergeWarn: 0.65, emerge: 0.28, emergeW: 72, surfaced: 1.05, digout: 0.4,
  fury1: 0.55, fury2: 0.55, fury3: 0.75, furyStab: 0.2,
  sandWarn: 0.6, sand: 0.3, sandSpent: 0.5, wave: 380, waveT: 1.3,
  dazeT: 1.8,
};
// the eight walking legs: low and splayed, the body carried close to the ground
const VS_LEGS = (() => {
  // (eight long jointed legs that stand the body up off the sand, knees high over it, splayed wide)
  const out = [], hips = [26, 13, 0, -13], reach = [58, 20, -24, -66];
  for (let i = 0; i < 4; i++) for (const side of [1, -1])
    out.push({ hx: hips[i], hy: 36, hz: side * 16, reach: reach[i], spread: 28, group: (i + (side > 0 ? 0 : 1)) % 2, l1: 46, l2: 46, i });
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
  rest:   [140, 112, 76, 40, 4, -40],
  raised: [104, 94, 80, 60, 30, -6],
  high:   [100, 94, 80, 58, 30, -10],
  low:    [176, 180, 184, 188, 192, 198],
  cocked: [150, 164, 176, 184, 190, 198],
  buried: [160, 172, 180, 186, 190, 194],
};
const VS_SEG = 26;             // body units per tail segment (the tail about the body's own length)
HUM_INIT.venomspire = function (b) {
  const S = VS.S, R = { x: b.cx(), gy: humGroundY(b.cx(), b.y + b.h), yaw: Math.PI, vx: 0, lift: 0, pitch: 0, legSpan: 50 * S };
  humGaitInit(R, VS_LEGS.map(L => Object.assign({}, L, { hx: L.hx * S, hy: L.hy * S, hz: L.hz * S, reach: L.reach * S, spread: L.spread * S, l1: L.l1 * S, l2: L.l2 * S })), 34 * S);
  humGaitStep(R, 0, { snap: 1 });
  const H = b.hum; H.R = R;
  H.P = { claw: 0, clawUp: 0, reach: 0, sweep: 0, rear: 0, tell: 0, stingTell: 0, sink: 0, curl: 0 };
  H.tail = VS_TAIL.rest.map(d => d * Math.PI / 180);
  if (b.st === 'dorm') b.t = 1;   // (the constructor leaves it dormant; a body already set in a state keeps it)
  vsBox(b);
};
function vsFace(b) { return Math.cos(b.hum.R.yaw) >= 0 ? 1 : -1; }
// the tail, in the body's frame: base joint, each joint, the stinger's tip (body units * S)
function vsTailPts(b) {
  const S = VS.S, base = [-96 * S, 46 * S], pts = [base];
  let x = base[0], y = base[1];
  for (const a of b.hum.tail) { x += Math.cos(a) * VS_SEG * S; y += Math.sin(a) * VS_SEG * S; pts.push([x, y]); }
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
  const T = b.hum.tail, tgt = VS_TAIL[key];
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
  // stuck, the tail's first three segments stretched over the back are open with the joint
  if (st === 'stuck') {
    const T = vsTailPts(b);
    for (let i = 1; i <= 3; i++) { const p = vsW(b, T[i][0], T[i][1]); if (Math.hypot(x - p[0], y - p[1]) < 30 * S) return 1; }
  }
  // (the claws, the carapace, the plated back and the joint under its plate: they ring off — only its
  // weak moments are hurt, as the design says)
  return 0;
};
function vsOpenNow(b) { return /^(stuck|surfaced|lashspent|turn|daze)$/.test(b.st); }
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
    // (its tail reaches ~VS.tipReach ahead of its middle at the ground: it lunges the rest, so the stinger
    // comes down ON the point it locked — never short of it, onto someone who stepped inside)
    H.lockX = lockX;
    const need = clamp((lockX - R.x) * f - VS.tipReach, 0, VS.lunge);
    H.lungeTo = clamp(R.x + f * need, L0, R0);
    H.after = next; H.hitStab = 0; hbSet(b, 'tailstab', VS.stab); humVoice('vs_click');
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
      const tt = G.time || 0; want.claw = 0.4 + 0.3 * Math.sin(tt * 2.3); tailKey = 'rest'; sway = Math.sin(tt * 1.4) * 0.07;   // (the tail curled over its back; it RISES only to strike)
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
      // the tail arcs down onto the point
      const tgt = [(H.lockX - R.x) * f, 4 * S];
      vsTailIK(b, tgt[0], tgt[1] + (1 - e) * 120 * S, 3);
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
      if (b.t <= 0) { hbSet(b, 'pull', VS.pull); humVoice('vs_click2'); }
      break;
    }
    case 'pull': tailKey = 'raised'; tailRate = 10; if (b.t <= 0) decide(); break;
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
    case 'burrowwarn': { const k = humK(b); want.sink = 0.8 * k; tailKey = 'low'; want.claw = 0.4;
      if (Math.random() < 0.5 && typeof burst === 'function') burst(R.x + rnd(-60, 60), R.gy - 4, 1, '#bfa27a', 160, 0.5, 400, 2, false);
      if (b.t <= 0) { H.hidden = true; H.rip = { x: R.x, t: 0 }; hbSet(b, 'under', VS.under); }
      break; }
    case 'under': {
      // under the sand: only the ripple, running at her
      want.sink = 1.2; tailKey = 'buried';
      const r = H.rip, d = her.px - r.x;
      r.x += Math.sign(d) * Math.min(Math.abs(d), VS.ripple * dt); r.t += dt;
      if (Math.abs(d) < 26 || b.t <= 0) { H.emX = clamp(her.px, L0, R0); hbSet(b, 'emergewarn', VS.emergeWarn); humVoice('vs_dig'); }
      break;
    }
    case 'emergewarn': {
      want.sink = 1.2; tailKey = 'buried';
      // the ground bulges and cracks where it will come up (the tell)
      if (typeof burst === 'function' && Math.random() < 0.6) burst(H.emX + rnd(-VS.emergeW, VS.emergeW), humGroundY(H.emX) - 2, 1, '#bfa27a', 120, 0.4, 500, 2, false);
      if (b.t <= 0) {
        R.x = H.emX - f * 40 * S; humGaitStep(R, 0, { snap: 1 });
        H.hidden = false; H.rip = null;
        hbSet(b, 'emerge', VS.emerge); humVoice('vs_emerge'); cam.shake = Math.max(cam.shake, 9);
        if (Math.abs(her.px - H.emX) < VS.emergeW + player.w / 2 && her.py > R.gy - 150) hbHurt(b, 1, H.emX, 'emerge');
        if (typeof burst === 'function') burst(H.emX, R.gy - 10, 22, '#bfa27a', 300, 0.6, 500, 3, false);
      }
      break;
    }
    case 'emerge': { const k = humK(b); want.sink = 0.5 * (1 - k) + 0.45 * k; want.clawUp = 1 - k; want.claw = 1 - k; tailKey = 'raised'; if (b.t <= 0) hbSet(b, 'surfaced', VS.surfaced); break; }
    case 'surfaced': want.sink = 0.45; tailKey = 'buried'; if (b.t <= 0) { hbSet(b, 'digout', VS.digout); humVoice('vs_click2'); } break;
    case 'digout': { const k = humK(b); want.sink = 0.45 * (1 - k); tailKey = 'raised'; if (b.t <= 0) decide(); break; }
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
  const ek = Math.min(1, dt * 12);
  for (const k in want) P[k] += (want[k] - P[k]) * ek;
  R.vx = vx;
  R.x = clamp(R.x + vx * dt, L0, R0);
  if (!H.hidden) humGaitStep(R, dt, { stepT: Math.abs(vx) > 300 ? 0.07 : 0.12, lift: 10, onPlant: () => { if (Math.random() < 0.25) humVoice('vs_step'); } });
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
    c.beginPath(); c.ellipse(H.rip.x, gy + 2, 46, 9 + Math.sin((G.time || 0) * 14) * 2, 0, Math.PI, 0); c.fill(); c.restore();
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
    if (typeof infEyeMark === 'function') infEyeMark(c, hd[0] + dirX * 6 * S, hd[1] - 11 * S, b, 'eye');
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
