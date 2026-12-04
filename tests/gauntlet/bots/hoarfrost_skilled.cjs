// THE READER for HOARFROST (D7, js/hoarfrost.js). Fair play: every decision about the griffin reads ctx.seen (the
// griffin as it was 250 ms ago); her own body, the arena and what is in flight are read live.
//   climb / hangwarn -> it is over her and will dive where she stands when it locks: run in UNDER where it
//                       hangs (the dive's line passes over her head there) and keep going past it
//   dive / bare      -> it landed with its back to her and its wing joints bare: back in, jump, cut the shoulders
//   flingwarn/fling  -> the feathers come in an arc at where she stood: go in under them, toward it
//   fspent / rspent / gspent -> the joints are open for a moment: jump and cut if she is there, else hold
//   rakewarn / beakwarn -> she is in its face: back off out of the talons' and the beak's reach
//   bspent           -> the beak jerks back: only a blow from above its back lands (jump over it)
//   screechwarn      -> the rings go out in front: get out of its front (back off far)
//   gustwarn / gust  -> hail runs along the floor at her: jump the gust as it comes
//   hide / burst     -> greed is answered: back off out of the burst
//   neutral          -> hold ~300 px off its face and wait for the dive (never trade with the plate)
module.exports = { boss: 'hoarfrost', bot: `(bo, P, ctx) => { ((bo, P, ctx) => {
  const s = ctx.seen; if (!s) return;
  const pc = P.x + P.w / 2, d = s.cx - pc, ad = Math.abs(d), dir = d > 0 ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const face = s.face || -1, front = (Math.sign(-d) || 1) === face;
  if (ctx.jt > 0) { ctx.jt--; keys.Space = 1; if (ctx.jd) keys[ctx.jd] = 1; }
  const jump = (n, k) => { if (P.on) { keysP.Space = 1; keys.Space = 1; ctx.jt = n || 22; ctx.jd = k || null; } };
  const st = s.st; if (st !== ctx.last) { ctx.prev = ctx.last; ctx.last = st; ctx.enter = ctx.frame; }
  const since = (ctx.frame - ctx.enter) / 60;
  // the shoulders: over its middle, high on its back — jump in and cut there
  const cutJoints = () => {
    const g = s.cx - pc;
    if (Math.abs(g) > 58) keys[g > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
    else if ((P.face || 1) !== (Math.sign(g) || 1) && Math.abs(g) > 12) keys[g > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
    if (Math.abs(g) < 90) { if (P.on) jump(16); else if (P.vy > -260) keysP.KeyX = 1; }
  };
  // what is in flight, read live: a gust or a feather coming at her
  const M = bo.hf;
  if (M) {
    for (const g of M.gusts) { const dx = pc - g.x; if (Math.sign(dx) === g.dir && Math.abs(dx) < 150 && Math.abs(dx) > 30) { jump(30); if (!P.on && P.vy > -80 && !ctx.dj) { keysP.Space = 1; keys.Space = 1; ctx.dj = 1; } } }
    if (P.on) ctx.dj = 0;
  }
  if (st === 'dorm' || st === 'wake') { if (ad > 420) keys[toward] = 1; return; }
  if (st === 'climb' || st === 'hangwarn' || st === 'dive') {
    // its talons come down where she stands when it locks (late in the hang): stand still while it rises and
    // hangs, then step out — away from it, about 190 px (or under it if a wall is at her back) — and stand
    const RW = G.roomDef.w * TILE, L = 7 * TILE + 70, R = RW - 2 * TILE;
    if (st === 'climb') { ctx.dodge = null; return; }
    if (ctx.dodge == null && st === 'hangwarn' && since >= 0.32) {
      let to = pc - dir * 190; if (to < L || to > R) to = pc + dir * 190;
      ctx.dodge = Math.max(L, Math.min(R, to));
    }
    if (ctx.dodge != null) { const g = ctx.dodge - pc; if (Math.abs(g) > 10) keys[g > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; }
    return;
  }
  if (st === 'bare') { if (since < 0.08) return; cutJoints(); return; }
  if (st === 'recover') { if (ad < 200 && front) keys[away] = 1; return; }
  // the fan comes down where she stood as the wings went back: step out from under it, toward it
  if (st === 'flingwarn') { ctx.fromX = null; if (ad > 380) keys[toward] = 1; else if (ad < 300) keys[away] = 1; return; }
  if (st === 'fling') { if (ctx.fromX == null) ctx.fromX = pc; const g = ctx.fromX + dir * 200 - pc; if (Math.abs(g) > 12 && ad > 80) keys[g > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; return; }
  if (st === 'fspent' || st === 'rspent' || st === 'gspent') { if (since < 0.32) cutJoints(); else if (front && ad < 240) keys[away] = 1; return; }
  if (st === 'rakewarn' || st === 'rake' || st === 'beakwarn' || st === 'beak') { if (front && ad < 290) keys[away] = 1; return; }
  if (st === 'bspent') { if (since < 0.25 && ad < 160) cutJoints(); return; }
  if (st === 'screechwarn' || st === 'screech' || st === 'rage') { if (front && ad < 520) keys[away] = 1; return; }
  if (st === 'gustwarn' || st === 'gust') { if (front && ad < 220) keys[away] = 1; return; }
  if (st === 'hide' || st === 'burst') { if (ad < 330) keys[away] = 1; return; }
  if (st === 'daze' || st === 'down') { cutJoints(); return; }
  if (st === 'hop') { if (ad < 200) keys[away] = 1; return; }
  // neutral: hold ~300 off its face
  if (ad < 260) keys[away] = 1; else if (ad > 360) keys[toward] = 1;
  else if ((P.face || 1) !== dir) keys[toward] = 1;
})(bo, P, ctx);
  // (the shaft at the left end of the floor is no place to step back into)
  if (P.x + P.w / 2 < 7 * TILE + 70 && keys.ArrowLeft) keys.ArrowLeft = 0;
}` };
