// THE READER for WAXWARD (F3, js/hum-bosses.js). Fair play: every decision about the bee reads ctx.seen
// (the bee as it was 250 ms ago); her own body and the arena are read live.
//   ramwarn / ram   -> it is coming the length of the floor: go over it (jump, held, drifting toward it, so
//                      she lands at its back); never stand in its lane
//   seal / stuck    -> its back is to her and the wax glands are open: in at the abdomen and cut, and OUT at
//                      the first curl (stingwarn) — greed is stung
//   stingspent      -> the spent sting is open: cut
//   buttwarn / butt -> she is in its face: back off
//   liftwarn / hover / slamwarn -> it is over her: keep moving, out from under where it locked
//   slamspent, daze, down -> open: cut
//   neutral         -> hold off its plated head (never strike the face) and wait for the ram
module.exports = { boss: 'waxward', bot: `(bo, P, ctx) => {
  const s = ctx.seen; if (!s) return;
  const pc = P.x + P.w / 2, d = s.cx - pc, ad = Math.abs(d), dir = d > 0 ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const face = s.face || -1, front = (Math.sign(-d) || 1) === face;
  const RW = G.roomDef.w * TILE;
  if (ctx.jt > 0) { ctx.jt--; keys.Space = 1; if (ctx.jd) keys[ctx.jd] = 1; }
  const jump = (n, k) => { if (P.on) { keysP.Space = 1; keys.Space = 1; ctx.jt = n || 22; ctx.jd = k || null; } };
  const cut = () => { if ((P.face || 1) !== dir) keys[toward] = 1; keysP.KeyX = 1; };
  // its back: the abdomen reaches ~110 px behind its middle
  const backX = s.cx - face * 118;
  const goBack = () => { const g = backX - pc; if (Math.abs(g) > 14) keys[g > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; else cut(); if (Math.abs(g) < 60) cut(); };
  const st = s.st; if (st !== ctx.last) { ctx.prev = ctx.last; ctx.last = st; ctx.enter = ctx.frame; }
  const since = (ctx.frame - ctx.enter) / 60;
  if (st === 'dorm' || st === 'notice') { if (ad > 420) keys[toward] = 1; return; }
  if (st === 'ramwarn' || st === 'ram') {
    const coming = (Math.sign(-d) || 1) === face;             // it faces her: the ram is hers
    if (!coming) { if (ad < 160) keys[away] = 1; return; }
    // THE RHYTHM, learned: the wind-up is 0.75 s and the ram 600 px/s, its head ~90 px ahead of its middle.
    // What she saw is 250 ms old: time the jump to be high as the head arrives, steer over it, and use
    // the second jump if it is still under her at the top
    const arrive = st === 'ramwarn' ? Math.max(0, 0.75 - since - 0.25) + Math.max(0, ad - 137) / 600 : Math.max(0, ad - 150 - 137) / 600;
    if (P.on && arrive < 0.3) jump(30, toward);
    else if (!P.on) { keys[toward] = 1; if (P.vy > -60 && !ctx.dj && Math.abs(s.cx + face * 150 - pc) < 200) { keysP.Space = 1; keys.Space = 1; ctx.dj = 1; ctx.jt = 18; } }
    if (P.on) ctx.dj = 0;
    return;
  }
  if (st === 'skid') { goBack(); return; }
  if (st === 'seal' || st === 'stuck') { if (since > 1.25 && st === 'seal') { keys[away] = 1; return; } goBack(); return; }
  if (st === 'stingwarn' || st === 'sting') { if (!front && ad < 220) keys[away] = 1; return; }
  if (st === 'stingspent') { if (since < 0.08) return; goBack(); return; }
  if (st === 'buttwarn' || st === 'butt') { if (front && ad < 300) { if (ad < 230) jump(24, away); else keys[away] = 1; } return; }
  if (st === 'liftwarn' || st === 'hover') { if (ad < 200) keys[away] = 1; return; }
  if (st === 'slamwarn' || st === 'slam') { if (ad < 240) keys[away] = 1; return; }
  // the wax thrown out along the floor by the drop (read live: a hazard in flight)
  const wv = bo.hum && bo.hum.wave; if (wv) { for (const x of [wv.l, wv.r]) { const dx = x - pc, out = Math.sign(x - wv.x0); if (Math.abs(dx) < 70 && Math.sign(-dx) === out) jump(16); } }
  if (st === 'slamspent' || st === 'daze' || st === 'down') { if (ad > 70) keys[toward] = 1; cut(); return; }
  if (st === 'turn') { if (ad < 150) keys[away] = 1; return; }
  // neutral: hold ~260 off its face; never trade with the plate
  if (ad < 230) keys[away] = 1; else if (ad > 300) keys[toward] = 1;
}` };
