// THE READER for VENOMSPIRE (F7, js/venomspire.js). Fair play: every decision about the scorpion reads
// ctx.seen (as it was 250 ms ago); what is in flight or in the ground (its sand ripple, the bulge where
// it will come up, the sand wave) is read live, as hazards are.
//   neutral          -> a little beyond its claws, in its tail's band: make it strike
//   tailwarn/furyNwarn -> stand still while it tracks (so its lock is where she stands), then, learned
//                       from the rhythm, step well off the point as it locks
//   stuck            -> THE WEAK POINT: its tail lies stretched to the stinger in front of it, all of it open:
//                       cut the nearest part she can reach (its back only if none is)
//   grabwarn         -> up and away (the jaws of the claws close low)       held -> struggle
//   sweepwarn / lash / the sand wave -> jump it
//   burrow           -> keep moving; when the ground bulges, out of it; surfaced -> its back, cut
module.exports = { boss: 'venomspire', bot: `(bo, P, ctx) => {
  const s = ctx.seen; if (!s) return;
  const pc = P.x + P.w / 2, d = s.cx - pc, ad = Math.abs(d), dir = d > 0 ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const face = s.face || -1, front = (Math.sign(-d) || 1) === face;
  const RW = G.roomDef.w * TILE;
  if (ctx.jt > 0) { ctx.jt--; keys.Space = 1; if (ctx.jd) keys[ctx.jd] = 1; }
  const jump = (n, k) => { if (P.on) { keysP.Space = 1; keys.Space = 1; ctx.jt = n || 22; ctx.jd = k || null; } };
  const st = s.st; if (st !== ctx.last) { ctx.prev = ctx.last; ctx.last = st; ctx.enter = ctx.frame; ctx.dodged = 0; }
  const since = (ctx.frame - ctx.enter) / 60;
  const go = (x) => { if (Math.abs(x - pc) > 12) keys[x > pc ? 'ArrowRight' : 'ArrowLeft'] = 1; };
  const SC = (typeof VS !== 'undefined' ? VS.S : 1.45) / 1.45;   // (its size, learned: the stand-in's scale)
  const headX = s.cx + face * 100 * SC, backX = s.cx - face * 60 * SC;
  const H = bo.hum || {};
  // held in its claws: struggle
  if (st === 'held' || st === 'heldsting') { if (ctx.frame % 2 === 0) keysP.KeyX = 1; return; }
  // the sand wave (live): jump it
  if (H.wave) { for (const x of [H.wave.l, H.wave.r]) { const dx = x - pc, out = Math.sign(x - H.wave.x0); if (Math.abs(dx) < 64 && Math.sign(-dx) === out) jump(16); } }
  if (st === 'dorm' || st === 'notice' || st === 'breakwarn' || st === 'furywarn') { if (ad < 300) go(pc - dir * 80); return; }
  const strikeBack = () => {
    // to its back: over the head if she is in front of it, then cut down at the back half
    const onBack = (pc - s.cx) * face < 0;
    if (!onBack) { go(backX); if (P.on && Math.abs(pc - headX) < 150) jump(30, toward); if (!P.on) { keys[toward] = 1; if ((pc - s.cx) * face < 20) { keys.ArrowDown = 1; keysP.KeyX = 1; } else if (Math.abs(pc - headX) < 90) keysP.KeyX = 1; } return; }
    go(backX - face * 10); if ((P.face || 1) !== (Math.sign(s.cx - pc) || 1)) keys[toward] = 1; keysP.KeyX = 1;
  };
  if (st === 'tailwarn' || st === 'fury1warn' || st === 'fury2warn' || st === 'fury3warn') {
    // it tracks until the lock: learned, the stab lands ~(wind-up) after it began; step off at the last moment
    const T = st === 'tailwarn' ? 0.8 : st === 'fury3warn' ? 0.75 : 0.55, rem = T - since - 0.25;
    // (learned: it stops tracking 0.25 s before it strikes — move once it has stopped, not before)
    if (rem < 0.22 && !ctx.dodged) { ctx.dodged = 1; const dh = Math.abs(pc - headX); ctx.dodgeDir = (front && dh > 110) ? dir : (pc < 220 ? 1 : pc > RW - 220 ? -1 : (front ? -dir : dir)); ctx.dodgeT = front && dh > 110 ? 22 : 26; }
    if (ctx.dodgeT > 0) { ctx.dodgeT--; keys[ctx.dodgeDir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; if (ctx.dodgeT === 25 && typeof P.dashT !== 'undefined') keysP.KeyC = 1; }
    return;
  }
  if (st === 'tailstab') { if (ctx.dodgeT > 0) { ctx.dodgeT--; keys[ctx.dodgeDir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; } return; }
  // stuck: its tail lies stretched to the stinger in the stone, in front of it (learned: struck out, the whole
  // tail is open) — cut the nearest part of the tail she can reach; its back only if no tail is in reach
  if (st === 'stuck' && typeof vsTailPts === 'function') {
    // (learned: how long it stays stuck in each stage, and that the stinger cuts coming out: off it before then)
    // (a reader leaves on the click — she sees it 250 ms late, as everything here, so she is still at the
    // stinger as it yanks some of the time: that is what this opening costs)
    const stuckFor = (typeof VS !== 'undefined' ? (bo.phase >= 3 ? VS.stuck3 : bo.phase >= 2 ? VS.stuck2 : VS.stuck) : 1.15) - 0.25;
    // (and off it AWAY FROM THE STINGER, which yanks up out of the stone — never back across it)
    if (since > stuckFor) { const T0 = vsTailPts(bo), q = T0[T0.length - 1], tipX = vsW(bo, q[0], q[1])[0], side = Math.sign(pc - tipX) || -dir; go(pc + side * 120); return; }
    let best = null; const T = vsTailPts(bo);
    for (let i = 1; i < T.length; i++) { const w = vsW(bo, T[i][0], T[i][1]); const up = (P.y + P.h) - w[1]; if (up < -10 || up > 110) continue; const dd = Math.abs(w[0] - pc); if (!best || dd < best.d) best = { x: w[0], d: dd, up }; }
    if (best) { const side = Math.sign(best.x - pc) || 1; if (best.d > 34) go(best.x - side * 26); else { if ((P.face || 1) !== side) keys[side > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; if (best.up > 60 && P.on) jump(14); keysP.KeyX = 1; } return; }
  }
  if (st === 'stuck' || st === 'surfaced' || st === 'lashspent' || st === 'daze') { if (st === 'stuck' && since > 0.95) { go(pc - dir * 120); return; } strikeBack(); return; }
  if (st === 'turn') { if (since < 0.3) strikeBack(); return; }
  if (st === 'grabwarn' || st === 'grab') { if (front && ad < 340) { jump(28, away); keys[away] = 1; } return; }
  if (st === 'sweepwarn' || st === 'sweep') { if (front && ad < 320) jump(24, away); return; }
  if (st === 'lashwarn' || st === 'lash') { if (!front && ad < 330) jump(26, away); return; }
  if (st === 'burrowwarn' || st === 'under') { if (H.rip) { const r = H.rip.x - pc; if (Math.abs(r) < 160) go(pc - Math.sign(r || 1) * 200); } return; }
  if (st === 'emergewarn') { const ex = H.emX != null ? H.emX : s.cx; const off = pc - ex; if (Math.abs(off) < 120) { go(ex + (Math.sign(off) || 1) * 160); if (!ctx.dodged) { ctx.dodged = 1; keysP.KeyC = 1; keys[(Math.sign(off) || 1) > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; } } return; }
  if (st === 'emerge') return;
  if (st === 'sandwarn' || st === 'sand' || st === 'sandspent') { if (ad < 200) go(pc - dir * 60); return; }
  if (st === 'grabspent' || st === 'sweepspent' || st === 'pull' || st === 'tailrecover' || st === 'digout') { if (ad < 260) go(pc - dir * 100); return; }
  // neutral: in the tail's band, outside the claws (its head ~100 px ahead of its middle)
  const want = headX - face * -1 * 0 + (front ? -face * -1 : 0);
  const dHead = Math.abs(pc - headX);
  if (front) { if (dHead < 170) keys[away] = 1; else if (dHead > 230) keys[toward] = 1; }
  else { if (ad < 300) keys[away] = 1; }
}` };
