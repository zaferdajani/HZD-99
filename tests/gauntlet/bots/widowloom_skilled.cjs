// THE READER for WIDOWLOOM (F5, js/widowloom.js). Fair play: every decision about the widow reads ctx.seen
// (as she was 250 ms ago); her silk in the room (G.webs: threads, sheets, a falling sheet) is read live, as
// the room and hazards in flight are.
//   roam (on the roof)   -> stay near her, never long under her; her web walls are cut on the way
//   dropwarn / drop      -> out from under her
//   hang / climb         -> THE WEAK POINT: jump at her line and cut it above her body; out at bitewarn
//   fall / winded        -> she is on her back: in and cut
//   string / lay         -> a thread in the way is cut; a falling sheet is left; a sheet on the floor is jumped
//   held                 -> struggle (attack and jump)
//   phase two, prowl     -> hold off her forelegs; stabwarn: back off; stabspent / bitespent: in at the head
module.exports = { boss: 'widowloom', bot: `(bo, P, ctx) => {
  const s = ctx.seen; if (!s) return;
  const pc = P.x + P.w / 2, feet = P.y + P.h, d = s.cx - pc, ad = Math.abs(d), dir = d > 0 ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const face = s.face || -1, front = (Math.sign(-d) || 1) === face;
  if (ctx.jt > 0) { ctx.jt--; keys.Space = 1; if (ctx.jd) keys[ctx.jd] = 1; }
  const jump = (n, k) => { if (P.on) { keysP.Space = 1; keys.Space = 1; ctx.jt = n || 22; ctx.jd = k || null; } };
  const st = s.st; if (st !== ctx.last) { ctx.prev = ctx.last; ctx.last = st; ctx.enter = ctx.frame; }
  const since = (ctx.frame - ctx.enter) / 60;
  // HELD in a sheet: struggle
  if (typeof webHeld === 'function' && webHeld()) { if (ctx.frame % 3 === 0) keysP.KeyX = 1; if (ctx.frame % 3 === 1) keysP.Space = 1; return; }
  const webs = (G.webs || []);
  // where she wants to go this frame, then the silk between
  let goal = null, cutUp = false, hit = false;
  const stay = (lo, hi) => { if (ad < lo) goal = pc - dir * 120; else if (ad > hi) goal = s.cx - dir * (lo + hi) / 2; };
  const floorW = s.y + s.h > G.roomDef.h * TILE - 4 * TILE;
  if (st === 'dorm' || st === 'notice') stay(150, 260);
  else if (st === 'roam' || st === 'string' || st === 'lay' || st === 'stringwarn' || st === 'laywarn' || st === 'turn') { if (floorW) stay(200, 260); else stay(110, 220); }
  else if (st === 'dropwarn' || st === 'drop') { if (ad < 120) goal = pc - dir * 150; }
  else if (st === 'hang' || st === 'climb' || st === 'descend') {
    // BAIT her guard: stand a little off her (in her bite's reach, out of the flick's), wait for the bite
    goal = s.cx - dir * 100;
  }
  else if (st === 'flickwarn' || st === 'flick') { goal = pc - dir * 120; }
  else if (st === 'bitewarn' || st === 'bite') { if (floorW) { if (front && ad < 260) jump(20, away); goal = pc - dir * 160; } else if (ad < 190) goal = pc - dir * 200; }
  else if (st === 'bitespent' || st === 'flickspent') {
    // her guard is spent: in under her line and up at it
    if (floorW && st === 'bitespent') { goal = s.cx - dir * 60; hit = true; }
    else { goal = s.cx - dir * 30; if (P.on && ad < 80 && (!ctx.lastJ || ctx.frame - ctx.lastJ > 30)) { jump(28); ctx.lastJ = ctx.frame; } if (!P.on) cutUp = true; }
  }
  else if (st === 'fall' || st === 'winded' || st === 'daze' || st === 'down') { goal = s.cx - dir * 50; hit = true; }
  else if (st === 'right' || st === 'lineup') stay(120, 200);
  else if (st === 'wrapwarn' || st === 'wrap') { goal = pc - dir * 160; }
  else if (st === 'prowl') stay(220, 280);
  else if (st === 'stabwarn' || st === 'stab') { if (front && ad < 300) { goal = pc - dir * 200; if (ad < 200) jump(20, away); } }
  else if (st === 'stabspent') { goal = s.cx + face * 70; hit = true; }
  // a falling sheet: out from under it
  for (const w of webs) if (w.kind === 'floor' && w.fall > 0 && w.age < w.fall && pc > w.x - 30 && pc < w.x + w.w + 30) goal = (pc < w.x + w.w / 2 ? w.x - 50 : w.x + w.w + 50);
  if (goal != null && Math.abs(goal - pc) > 10) {
    const k = goal > pc ? 'ArrowRight' : 'ArrowLeft', sd = goal > pc ? 1 : -1;
    keys[k] = 1;
    // a thread across the way: face it and cut it
    for (const w of webs) {
      if (w.kind !== 'thread' || w.cut || w.age < w.grow) continue;
      const ty = Math.max(Math.min(w.y1, w.y2), Math.min(feet - 20, Math.max(w.y1, w.y2)));
      const tx = Math.abs(w.y2 - w.y1) > 1 ? w.x1 + (w.x2 - w.x1) * (ty - w.y1) / (w.y2 - w.y1) : (w.x1 + w.x2) / 2;
      if (feet - 20 < Math.min(w.y1, w.y2) || P.y > Math.max(w.y1, w.y2)) continue;
      if (Math.sign(tx - pc) === sd && Math.abs(tx - pc) < 46) { keysP.KeyX = 1; break; }
    }
    // a sheet on the floor ahead: over it
    for (const w of webs) if (w.kind === 'floor' && !(w.fall > 0 && w.age < w.fall) && P.on) { const edge = sd > 0 ? w.x : w.x + w.w; if (Math.sign(edge - pc) === sd && Math.abs(edge - pc) < 40) jump(24, k); }
  }
  if (cutUp) { keys.ArrowUp = 1; keysP.KeyX = 1; }
  if (hit) { if ((P.face || 1) !== dir) keys[toward] = 1; keysP.KeyX = 1; }
}` };
