// SKILLED (fair, react 250 ms) — a player who has learned SMOKER (js/smoker.js).
// Decides on him only through ctx.seen (his move 250 ms ago); reads live what is already in the
// room: the smoke bank (bo.bank: its edges), the rolling puffs (bo.haz) and the censer once it is
// thrown (bo.cen: a thing in flight). Discipline: two blows in an opening (three when he is bared),
// then out; never pokes him in his neutral; strikes the CENSER when it comes out of the smoke or
// lies on the floor after a hook.
module.exports = { boss: 'smoker', bot: `(bo, P, ctx) => {
  const s = ctx.seen, st = s.st, pc = P.x + P.w / 2, pm = P.y + P.h / 2, dx = s.cx - pc, ad = Math.abs(dx), dir = Math.sign(dx) || 1;
  const L = 'ArrowLeft', R = 'ArrowRight', W = G.roomDef.w * TILE;
  const nearWall = d => (d < 0 ? pc < 150 : pc > W - 150);
  const go = d => { if ((d < 0 && pc < 60) || (d > 0 && pc > W - 60)) return; keys[d > 0 ? R : L] = 1; };
  const jump = (h) => { if (P.on) { keysP.Space = 1; keys.Space = 1; ctx.hold = h || 14; } };
  if (ctx.hold > 0) { ctx.hold--; keys.Space = 1; }
  const swing = () => { if (ctx.frame - (ctx.lastSwing || -99) > 13) { keysP.KeyX = 1; ctx.lastSwing = ctx.frame; return true; } return false; };
  const face = (x) => { const d = Math.sign(x - pc); if (d && d !== P.face) keys[d > 0 ? R : L] = 1; };
  if (st !== ctx.lastSt) { ctx.hits = 0; ctx.lastSt = st; ctx.moved = 0; ctx.from = pc; }
  // ---- what is already flying, read with her own eyes ----
  for (const h of (bo.haz || [])) if (h.k === 'puff') { const d = (pc - h.x) * h.dir; if (d > 30 && d < 120) jump(18); }
  const cen = bo.cen, cd = cen ? Math.hypot(cen.x - pc, cen.y - pm) : 1e9;
  const flung = st === 'lash' || st === 'lashback' || st === 'lashprep';
  if (flung && cen) {
    // the censer is out of the smoke: get over its line and cut it as it passes, or as it goes home
    // (over it on its way out; after it on its way home, and cut it)
    // (whether it is coming or going is seen in its flight: read live, like any thing thrown)
    const coming = ctx.pcd != null && cd < ctx.pcd - 0.5; ctx.pcd = cd;
    if (coming && cd < 160 && P.on && !ctx.jumped) { jump(18); ctx.jumped = 1; }
    if (cd < 80) { face(cen.x); swing(); }
    else if (!coming && ctx.jumped) go(Math.sign(cen.x - pc));
    return;
  }
  ctx.jumped = 0; ctx.pcd = null;
  const b = bo.bank;
  // ---- one of the hive in his chamber (a bee, a wasp, a spider): she cuts it down first, between his
  //      moves, read as he is read (where it was 250 ms ago); she never turns her back on him for it ----
  const add = G.enemies.find(q => q !== bo && !q.dead && !q.disabled && !q.calm && !q.rescued && q.kind !== 'sage');
  if (add) {
    const hist = ctx.addH && ctx.addOf === add ? ctx.addH : (ctx.addOf = add, ctx.addH = []);
    hist.push({ hs: add.hs, x: add.x + add.w / 2, y: add.y + add.h / 2 }); if (hist.length > 16) hist.shift();
    const a = hist[0], bd = Math.abs(a.x - pc), bv = pm - a.y;
    // (his own moves come first: only in his neutral, or in the smoke while he lurks, is there time for it)
    const busy = !/^(stand|walk|lurk|regather|bankend)$/.test(st) || ad < 150;
    if (!busy) {
      if ((a.hs === 'peel' || a.hs === 'dart' || a.hs === 'aim' || a.hs === 'dive' || a.hs === 'crouch' || a.hs === 'pounce') && bd < 150) { jump(14); go(-Math.sign(a.x - pc) || 1); return; }
      if (bd < 72 && bv > -40 && bv < 90) { face(a.x); swing(); return; }
      if ((a.hs === 'wheel' || a.hs === 'stuck' || a.hs === 'recover') && bd < 220) { go(Math.sign(a.x - pc)); return; }
    }
  }
  switch (st) {
    case 'bared': {                       // THE opening: run in, three blows (two after half), then out
      const lim = bo.hp <= bo.hpMax0 * 0.5 ? 2 : 3;
      if (ctx.hits < lim) { if (ad > 58) go(dir); else { face(s.cx); if (swing()) ctx.hits++; } } else if (ad < 120) go(-dir);
      return; }
    case 'swingrec': case 'puffrec': {
      const lim = bo.hp <= bo.hpMax0 * 0.5 ? 1 : 2;
      if ((bo.haz || []).some(h => h.k === 'puff' && (pc - h.x) * h.dir > -40)) return;   // a cloud still rolling at her: not through it
      if (ctx.hits < lim && ad < 170) { if (ad > 58) go(dir); else { face(s.cx); if (swing()) ctx.hits++; } } else if (ad < 120) go(-dir);
      return; }
    case 'hookprep':                      // out from under it (it picks her spot and holds it), not far
      if (Math.abs(pc - ctx.from) < 110) go(nearWall(-dir) ? dir : -dir); return;
    case 'hook': return;
    case 'hookrec':                       // the censer lies on the floor: strike it
      if (cen) { const cx = cen.x; if (Math.abs(cx - pc) > 40) go(Math.sign(cx - pc)); else { face(cx); swing(); } }
      return;
    case 'swingprep': case 'swing':       // the censer comes round low at the hip: over it, and land beside him
      if (b && pc > b.x0c && pc < b.x1c) {   // ...in the smoke: its embers show where it is — cut it, then out
        if (cen && cd < 80) { face(cen.x); swing(); } else jump(18);
        return; }
      if (ad < 210) { jump(22); if (ad > 50) go(dir); } return;
    case 'puffprep': case 'puff': if (ad < 120) go(-dir); return;
    case 'shoveprep': case 'shove': case 'gasp': if (ad < 140) go(-dir); return;
    case 'bankprep': if (ad < 200) go(-dir); return;
    case 'lurk': case 'regather': case 'bankend': {
      // stand a little off the smoke's edge on her side: near enough to reach him when the censer falls
      if (!b) return; let side = pc < (b.x0c + b.x1c) / 2 ? -1 : 1;
      if ((side < 0 ? b.x0c : W - b.x1c) < 160) side = -side;       // no room outside it on this side: the other
      const want = (side < 0 ? b.x0c : b.x1c) + side * 100;
      if (Math.abs(pc - want) > 24) go(Math.sign(want - pc));
      return; }
    default: {                            // his neutral: no pokes; hold just outside the swing
      if (ad > 190) go(dir); else if (ad < 150) go(-dir);
      return; }
  }
}` };
