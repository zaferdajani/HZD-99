// THE READER for TALONHOST: keeps off the bird's line, steps out of the stoop's shadow when it locks (a dash away),
// and punishes only where she is open — talons in the floor, the rest on the floor, the crash, the break.
// Reads the boss as it was 250 ms ago (the gauntlet's REACT), like a person.
module.exports = { boss: 'brood', bot: `(bo, P, ctx) => {
  const s = ctx.seen; if (!s) return;
  const pc = P.x + P.w / 2, dx = s.cx - pc;
  for (const k of ['ArrowLeft', 'ArrowRight', 'ShiftLeft', 'KeyC']) keys[k] = 0;
  const open = /^(stoopland|rest|restlow|cffloor|daze)$/.test(s.st);
  if (open) { keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = Math.abs(dx) > 40 ? 1 : 0; if (Math.abs(dx) < 120) keysP.KeyX = 1; return; }
  if (s.st === 'stoopclimb' || s.st === 'stoop') {
    // THE ANSWER TO THE STOOP: keep running, the long way across the floor. She follows a beat behind (she has to
    // climb and turn over her prey), so when she locks the cat is already past the line she drops down.
    const W = G.roomDef.w * TILE;
    if (!ctx.runDir) ctx.runDir = pc < W / 2 ? 'ArrowRight' : 'ArrowLeft';
    if ((ctx.runDir === 'ArrowRight' && pc > W - 60) || (ctx.runDir === 'ArrowLeft' && pc < 60)) ctx.runDir = ctx.runDir === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
    keys[ctx.runDir] = 1;
    return;
  }
  ctx.runDir = null;
  ctx.dashed = 0;
  // otherwise: stand off her shoulder, 170 px out, never under her
  const want = 170, W2 = G.roomDef.w * TILE; let back = dx > 0 ? 'ArrowLeft' : 'ArrowRight';
  if ((back === 'ArrowLeft' && pc < 120) || (back === 'ArrowRight' && pc > W2 - 120)) back = null;
  if (Math.abs(dx) < want && back) keys[back] = 1; else if (Math.abs(dx) > want + 80) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
}` };
