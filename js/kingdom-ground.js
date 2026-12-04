// ===========================================================================
// EVERY KINGDOM STANDS ON SHAPED GROUND, NOT ONLY THE FIRST (owner, 2026-11-30).
//
// "Why is there a decline in the terrain when you created the next kingdoms? Why do I have to check
// every kingdom for terrain quality when I already gave you all the instructions for the first
// kingdom that you're not actually following, such as sharp edges and straight lines for the ground."
// The ledger's terrain row, the twelfth time: "Terrain is shaped ground she stands on — never squares,
// straight lines or decoration; a deck only where it is the way up, and solid".
//
// The meadow got its shape from the rooms themselves (mound, hull: heaps a tile a column), and the
// kingdoms after it were built as a flat frame floor with a row of straight decks over it — the
// surface curve rolled that floor by a few pixels and no more. So three things are done here, for
// every room of the Conduits, the swamp, the Cache, the Foundry, the Archives and the Nest that is not
// an interior and not a carved cave (both have their own orders). The meadow is left as he agreed it,
// and the Hum was built on shaped ground from the start (js/hum-world.js).
//
//   THE SWELL (kgRelief, called by buildSurfaceCurve). The floor swells into low, rolling ground —
//     up to KG.amp px, on value noise of about seven and three tiles' wavelength, never below the tile
//     line (material is only ever ADDED: she can never sink into a floor that was there). In the swamp
//     the straight tile-a-column banks (dcBank, a ramp the curve drew as a ruler with a point on top)
//     are also rounded from above, their toes filled and their crests domed. Where the ground has a
//     job of its own the swell eases back to the room's own floor over a tile or so: at the side seams
//     (both rooms of a join must agree), under every door, keeper, chest, pod, sign and lift, beside
//     the teeth and a loose rock, at the water, at a cliff a jump is asked over, at the foot of a heap
//     or a wall (a floor wave latches there: entities.js, the surge's relay), and wherever the roof or
//     a deck overhead would leave her less than KG.clear tiles to stand in. A boss arena keeps the
//     floor its fight was tuned on. It is the heightfield she stands on (groundColumnAt), not a
//     picture of a hill.
//   THE DECKS (kgDeckPrune, called by buildRoom). A deck stays only where it is the way up: each run
//     of '=' is taken away in turn, and if everything the room offers (its exits, its chests, its
//     keepers, its pickups) can still be reached from every way in — by a stingy body and a generous
//     one, with the plain jump and with the double jump — it stays gone. A deck that carries something
//     (a turret, a chest, a machine posted on it, a floor of teeth), a fight's own decks (a boss arena)
//     and a room that says `decks` keep theirs. deckWhy() says why a deck is there;
//     tests/kingdom-ground.cjs asks it of every deck left.
//   THE LEDGE THAT STAYS STANDS (drawPlatRock, below): a solid thing on a stem down to the ground under
//     it — the zone's equivalent of the meadow's metal palms.
//   THE ART (KG_ART, below): each kingdom's own painted ground body, wall body, fringe strip and ledge
//     objects, read from assets/world/<key>/ when they have been fired, the zone's existing art until.
//
// All names here start kg/KG (one shared scope: js/build.cjs concatenates the sources).
// ===========================================================================
const KG = {
  amp: 60,             // the swell's height, px, at its crest (under two tiles: a walk, never a wall)
  wave: [0.15, 0.37],  // value-noise frequencies, per tile (wavelength about 7 and 3 tiles)
  clear: 4.5,          // tiles of room left over the swell before it eases off
  edge: [3, 7],        // tiles from a side seam: none at the first, all of it by the second
  round: 11,           // samples (4 px) either side the banks are rounded over
  // what stands on the floor and must stay where it was put (everything that walks is lifted by the
  // heightfield on its own)
  walkers: { crawler: 1, hopper: 1, blob: 1, guard: 1, flier: 1, bat: 1, boss: 1, bossChime: 1, saw: 1, surge: 1, gone: 1, plat: 1 },
};
function kgOn(id) {
  const def = typeof ROOMS !== 'undefined' && ROOMS[id];
  return !!(def && def.zone && def.zone !== 'A' && def.zone !== 'F' && !def.indoor && !def.cave);
}
function kgSeed(id) { let s = 7; for (const ch of String(id)) s = (s * 31 + ch.charCodeAt(0)) % 100003; return s; }
function kgVn(x, seed) {
  const h = (n) => { const s = Math.sin(n * 127.1 + seed * 0.37) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u;
}
// the tile columns where the floor has a job: 0 = keep the room's own floor, 1 = free to swell
function kgFreeCols(id, g, raw, N) {
  const Wt = g[0].length, Ht = g.length, def = ROOMS[id];
  const m = new Float32Array(Wt).fill(1);
  const why = KG.debug ? new Array(Wt).fill('') : null; let tag = '';
  const zero = (a, b) => { for (let t = Math.max(0, Math.floor(a)); t <= Math.min(Wt - 1, Math.ceil(b)); t++) { m[t] = 0; if (why) why[t] += tag; } };
  // the side seams: the room next door meets this floor where it is
  for (let t = 0; t < Wt; t++) { const e = Math.min(t, Wt - 1 - t); m[t] = Math.min(m[t], Math.max(0, Math.min(1, (e - KG.edge[0]) / (KG.edge[1] - KG.edge[0])))); }
  // the floor under each tile column, and the room over it
  const isS = (ch) => ch === '#' || ch === 'B' || ch === '=';
  const topT = new Float32Array(Wt).fill(NaN);
  for (let t = 0; t < Wt; t++) {
    const i = Math.min(N - 1, Math.round(((t + 0.5) * TILE) / SURF_STEP));
    topT[t] = raw[i];
    tag = 'n'; if (isNaN(raw[i])) { zero(t - 3, t + 3); continue; }
    const ty = Math.round(raw[i] / TILE);
    let k = ty - 1; while (k >= 0 && !isS(g[k][t])) k--;
    const clear = (k < 0 && def.sky) ? 99 : (ty - 1 - k);       // open rows over the floor (under the open sky, all of it)
    m[t] = Math.min(m[t], Math.max(0, Math.min(1, (clear - KG.clear) / 1.5))); if (why && clear < KG.clear + 1) why[t] += 'h';
    tag = '^';
    // the teeth: on this floor or beside it
    for (let r = Math.max(0, ty - 2); r <= Math.min(Ht - 1, ty + 1); r++) if (g[r][t] === '^' || g[r][t] === 'v') zero(t - 1, t + 1);
    // a loose rock keeps its own face (its tell is the point of it)
    if (g[ty] && g[ty][t] === 'B') zero(t - 1, t + 1);
  }
  // a cliff a jump is asked over, a shaft, a ledge's lip: those heights stay what they were authored
  tag = 'c'; for (let t = 0; t + 1 < Wt; t++) if (!isNaN(topT[t]) && !isNaN(topT[t + 1]) && Math.abs(topT[t] - topT[t + 1]) >= 2 * TILE) zero(t - 2, t + 3);
  // ...and the foot of a heap or a wall stays a foot outside the swamp: a machine's floor wave in
  // the Conduits runs the rail until GEOMETRY stops it and latches there (entities.js, the surge's
  // relay), and a swell or a filled toe there would carry it up onto the heap instead
  if (!/^SW/.test(id)) for (let t = 0; t + 1 < Wt; t++) if (!isNaN(topT[t]) && !isNaN(topT[t + 1]) && Math.abs(topT[t] - topT[t + 1]) >= TILE) zero(t - 1, t + 2);
  // what stands on the floor where it was put
  for (const e of (def.ents || [])) {
    if (!Array.isArray(e) || KG.walkers[e[0]] || typeof e[1] !== 'number') continue;
    tag = 'e';
    const r = e[0] === 'scrap' ? 0.3 : 1;                         // a pickup is small; a chest, a pod, a keeper are not
    zero(e[1] - r, e[1] + r);
  }
  // what rides down to the floor and stops on it: a moving platform's whole run, the sewer's lift
  for (const e of (def.ents || [])) if (Array.isArray(e) && e[0] === 'plat') { const sp = e[3] || [], w = sp[3] || 3, dx = sp[0] || 0; zero(Math.min(e[1], e[1] + dx) - 1, Math.max(e[1], e[1] + dx) + w + 1); }
  if (id === 'GB1' && typeof SW_LIFT !== 'undefined') zero(SW_LIFT.tx - 1, SW_LIFT.tx + SW_LIFT.wT + 1);
  // the doors (every row, every style) and the props nailed to a tile
  const doors = [];
  if (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[id]) doors.push(...(Array.isArray(GATE_ROOM[id]) ? GATE_ROOM[id] : [GATE_ROOM[id]]));
  try { if (typeof gateDoorsAll === 'function' && id === G.roomId) doors.push(...gateDoorsAll(id)); } catch (e) { /* a door table that is not ready yet */ }
  tag = 'd'; for (const d of doors) if (d && typeof d.at === 'number') { const c = d.at * Wt; zero(c - 3.5, c + 3.5); }
  if (typeof ROOM_PROPS !== 'undefined' && ROOM_PROPS[id]) for (const p of ROOM_PROPS[id]) if (typeof p.tx === 'number') zero(p.tx - 3, p.tx + 3);
  // the water: the bed and its banks stay where the water was measured against them (js/drowned.js,
  // js/conduits-road.js — the surface, the depth per column and the shoreline are read off the tiles)
  tag = 'w'; if (typeof DC_WATER !== 'undefined' && DC_WATER[id]) for (const s of DC_WATER[id]) zero(s.x0 - 1, s.x1 + 1);
  if (typeof K2_WATER !== 'undefined' && K2_WATER[id]) for (const s of K2_WATER[id]) zero(s[0] - 1, s[1] + 1);
  if (why) KG.why = why;
  return m;
}
// buildSurfaceCurve's last word for a kingdom outside the meadow: `out` is the curve (y per sample,
// px, down is +), `raw` the tile top under it, `soft` 1 where it is a deck's lip. In place.
function kgRelief(raw, out, soft, N) {
  const id = G.roomId, g = G.grid;
  if (!kgOn(id) || !g || !g[0]) return;
  // (a boss arena keeps the floor its fight was tuned on — its punish windows are measured from
  // that floor (tests/guardians.cjs); arenas are reshaped with their own fights, as the roof law says)
  if (kgFight(id)) return;
  const mt = kgFreeCols(id, g, raw, N);
  // per sample, eased: the kept stretches grow a tile, then the edge is blurred over two either side
  const m0 = new Float32Array(N), m1 = new Float32Array(N), m = new Float32Array(N);
  for (let i = 0; i < N; i++) m0[i] = mt[Math.min(mt.length - 1, Math.floor((i * SURF_STEP) / TILE))];
  const R1 = 1, R2 = Math.round((1.25 * TILE) / SURF_STEP);
  for (let i = 0; i < N; i++) { let v = 1; for (let k = -R1; k <= R1; k++) { const j = i + k; if (j >= 0 && j < N) v = Math.min(v, m0[j]); } m1[i] = v; }
  for (let i = 0; i < N; i++) { let s = 0, c = 0; for (let k = -R2; k <= R2; k++) { const j = i + k; if (j >= 0 && j < N) { s += m1[j]; c++; } } m[i] = s / c; }
  for (let i = 0; i < N; i++) { const u = m[i]; m[i] = u * u * (3 - 2 * u); }
  // 1. ROUND THE BANKS from above: the lowest point within reach (on the same surface), averaged —
  //    never below the curve it covers, so it only fills toes and domes crests
  const R = KG.round, env = new Float32Array(N).fill(NaN), lo = new Float32Array(N).fill(NaN);
  for (let i = 0; i < N; i++) {
    if (isNaN(out[i]) || soft[i]) continue;
    let v = out[i];
    for (let k = -R; k <= R; k++) { const j = i + k; if (j < 0 || j >= N || isNaN(out[j]) || soft[j] || Math.abs(out[j] - out[i]) > 2 * TILE) continue; v = Math.min(v, out[j]); }
    lo[i] = v;
  }
  for (let i = 0; i < N; i++) {
    if (isNaN(lo[i])) continue;
    let s = 0, c = 0;
    for (let k = -R; k <= R; k++) { const j = i + k; if (j < 0 || j >= N || isNaN(lo[j]) || Math.abs(out[j] - out[i]) > 2 * TILE) continue; s += lo[j]; c++; }
    env[i] = Math.min(out[i], s / c);
  }
  // (the banks are rounded where they are banks — the swamp's, built a tile a column; nowhere else is
  // a toe filled, for the floor wave's sake above)
  const swamp = /^SW/.test(id);
  // 2. THE SWELL: value noise on two wavelengths, shaped so the ground has crests and broad hollows
  const sd = kgSeed(id);
  for (let i = 0; i < N; i++) {
    if (isNaN(out[i]) || soft[i] || isNaN(env[i])) continue;
    const xt = (i * SURF_STEP) / TILE;
    let r = kgVn(xt * KG.wave[0], sd) * 0.68 + kgVn(xt * KG.wave[1] + 17.3, sd + 11) * 0.32;
    r = Math.max(0, Math.min(1, (r - 0.18) / 0.64)); r = r * r * (3 - 2 * r);
    out[i] = out[i] + (swamp ? (env[i] - out[i]) * m[i] : 0) - KG.amp * r * m[i];
  }
}

// ---------------------------------------------------------------------------
// THE WAY UP. A small model of where she can stand and get to, in tiles, from the room's grid: walk,
// fall, and jump (up `up` rows; across fewer tiles the higher she lands). Stricter than her real body
// on purpose (her jump tops out at 6.28 tiles; this allows 5): a deck is only taken away when the
// model, being stingy, still gets everywhere without it.
// Two bodies, because one is not safe either way. The STINGY one (two tiles tall, a five-tile jump,
// short across) is how a deck is shown to be unneeded; the GENEROUS one (a tile tall, a six-tile jump,
// long across) is how a deck is shown to be needed — a stingy model alone finds a ladder "useless"
// whenever it cannot climb the ladder either. A deck goes only when NEITHER loses anything without
// it, with the plain jump or with the double jump.
const KG_MOVE = {
  plainS: { up: 5, tall: 2, dx: (r) => r >= 4 ? 3 : r >= 2 ? 4 : 6 },
  fullS: { up: 8, tall: 2, dx: (r) => r >= 7 ? 4 : r >= 4 ? 6 : 8 },
  plainG: { up: 6, tall: 1, dx: (r) => r >= 5 ? 4 : r >= 3 ? 5 : 7 },
  fullG: { up: 9, tall: 1, dx: (r) => r >= 7 ? 5 : r >= 4 ? 7 : 9 },
};
function kgSolidCh(ch) { return ch === '#' || ch === 'B'; }
function kgTargets(g, id) {
  const def = ROOMS[id], H = g.length, W = g[0].length, ex = def.exits || {}, T = [];
  if (ex.L) T.push({ k: 'L' }); if (ex.R) T.push({ k: 'R' }); if (ex.T) T.push({ k: 'T' }); if (ex.B) T.push({ k: 'B' });
  for (const e of (def.ents || [])) if (Array.isArray(e) && !KG.walkers[e[0]] && typeof e[1] === 'number' && e[0] !== 'L') T.push({ k: 'e', x: e[1] | 0, y: e[2] | 0, name: e[0] });
  return T;
}
// every standing cell she can get to from `starts`, and which exits that touches. Built on per-cell
// tables (free, floor, where a fall from here lands) made once per call, so a room is a few
// milliseconds however many decks it judges (buildRoom runs this, on the way into a room).
const KG_MODELS = ['plainS', 'fullS', 'plainG', 'fullG'];
function kgReach(g, id, model, starts) {
  const H = g.length, W = g[0].length, M = KG_MOVE[model], N = W * H;
  const solid = new Uint8Array(N), haz = new Uint8Array(N), floorA = new Uint8Array(N), free = new Uint8Array(N), land = new Int16Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = g[y][x], i = y * W + x;
    solid[i] = kgSolidCh(ch) ? 1 : 0; haz[i] = (ch === '^' || ch === 'v') ? 1 : 0;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    let f = !solid[i] && !haz[i];
    if (f && M.tall >= 2 && y > 0) f = !solid[i - W] && !haz[i - W];
    free[i] = f ? 1 : 0;
    floorA[i] = (y + 1 < H && (solid[i + W] || g[y + 1][x] === '=')) ? 1 : 0;
  }
  // where a fall from (x, y) comes to rest: its row, -1 when it is stopped, -2 out of the bottom
  for (let x = 0; x < W; x++) for (let y = H - 1; y >= 0; y--) {
    const i = y * W + x;
    land[i] = !free[i] ? -1 : floorA[i] ? y : (y + 1 >= H ? -2 : land[i + W]);
  }
  const FR = (x, y) => x >= 0 && x < W && y >= 0 && y < H && free[y * W + x] === 1;
  const seen = new Uint8Array(N), q = [];
  const hit = { L: 0, R: 0, T: 0, B: 0 };
  const fall = (x, y) => { if (x < 0 || x >= W || y < 0) return null; const l = land[y * W + x]; if (l === -2) { hit.B = 1; return null; } return l < 0 ? null : l; };
  const push = (x, y) => { if (y == null) return; const i = y * W + x; if (seen[i] || !free[i] || !floorA[i]) return; seen[i] = 1; q.push(x, y); };
  for (const s of starts) {
    if (s.pit) q.push(s.x, H - 1);                      // coming up out of a shaft in the floor
    else push(s.x, s.y != null ? fall(s.x, s.y) : null);
  }
  const roof0 = (x) => x >= 0 && x < W && !solid[x];
  while (q.length) {
    const y = q.pop(), x = q.pop();
    if (x <= 1) hit.L = 1; if (x >= W - 2) hit.R = 1;
    for (let a = y; a >= Math.max(0, y - M.up); a--) {
      if (!FR(x, a)) break;                              // the rise is blocked from here up
      if (a <= 1 && roof0(x)) hit.T = 1;
      // across at the top of the rise: as far as a jump that high carries her
      const reach = M.dx(y - a);
      for (let dir = -1; dir <= 1; dir += 2) {
        for (let d = 1; d <= reach + 2; d++) {
          const xx = x + dir * d;
          if (!FR(xx, a)) break;
          if (d <= reach) { if (a <= 1 && roof0(xx)) hit.T = 1; if (xx <= 0) hit.L = 1; if (xx >= W - 1) hit.R = 1; }
          const ly = fall(xx, a); if (ly == null) continue;
          // (falling on past the top of the rise carries her a little further)
          if (d > reach + Math.min(2, Math.max(0, ly - a) >> 1)) continue;
          push(xx, ly);
        }
      }
      if (a < y) push(x, fall(x, a));
    }
  }
  return { seen, hit, W, H, up: M.up };
}
function kgHits(g, id, R, targets) {
  const { seen, hit, W, H } = R, out = [];
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (t.k !== 'e') { if (hit[t.k]) out.push(i); continue; }
    let ok = false;
    for (let sx = t.x - 2; sx <= t.x + 2 && !ok; sx++) for (let sy = t.y - 1; sy <= t.y + Math.min(4, R.up) && !ok; sy++) {
      if (sx < 0 || sy < 0 || sx >= W || sy >= H || !seen[sy * W + sx]) continue;
      ok = true;
    }
    if (ok) out.push(i);
  }
  return out;
}
// the ways in, by where they are: each side's whole edge, the shaft, each pod, each door
function kgStarts(g, id) {
  const def = ROOMS[id], H = g.length, W = g[0].length, ex = def.exits || {}, S = [];
  const open = (x, y) => x >= 0 && x < W && y >= 0 && y < H && !kgSolidCh(g[y][x]);
  const L = [], R = [], T = [], B = [];
  if (ex.L) for (let y = 1; y < H - 1; y++) if (open(0, y)) L.push({ x: 1, y });
  if (ex.R) for (let y = 1; y < H - 1; y++) if (open(W - 1, y)) R.push({ x: W - 2, y });
  if (ex.T) for (let x = 1; x < W - 1; x++) if (open(x, 0)) T.push({ x, y: 1 });
  if (ex.B) for (let x = 1; x < W - 1; x++) if (open(x, H - 1)) B.push({ x, pit: 1 });
  for (const grp of [L, R, T, B]) if (grp.length) S.push(grp);
  for (const e of (def.ents || [])) if (Array.isArray(e) && (e[0] === 'bench' || e[0] === 'ferry')) S.push([{ x: e[1] | 0, y: (e[2] | 0) - 1 }]);
  // a depth door is a way in too
  if (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[id]) for (const d of (Array.isArray(GATE_ROOM[id]) ? GATE_ROOM[id] : [GATE_ROOM[id]])) if (d && typeof d.at === 'number') S.push([{ x: Math.floor(d.at * W), y: 1 }]);
  return S;
}
// what each way in reaches, per body: one list of target indices per [body, way in]
function kgReachSig(g, id, targets, groups) {
  const sig = [];
  for (const model of KG_MODELS) for (const grp of groups) sig.push(kgHits(g, id, kgReach(g, id, model, grp), targets));
  return sig;
}
// does this grid lose anything `before` reached? (stops at the first loss)
function kgLoses(g, id, targets, groups, before) {
  let k = 0;
  for (const model of KG_MODELS) for (const grp of groups) {
    const want = before[k++]; if (!want.length) continue;
    const got = new Set(kgHits(g, id, kgReach(g, id, model, grp), targets));
    for (const t of want) if (!got.has(t)) return true;
  }
  return false;
}
// the deck runs of a grid: [x0, x1, y]
function kgDeckRuns(g) {
  const out = [], H = g.length, W = g[0].length;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (g[y][x] !== '=' || (x > 0 && g[y][x - 1] === '=')) continue;
    let e = x; while (e + 1 < W && g[y][e + 1] === '=') e++;
    out.push([x, e, y]);
  }
  return out;
}
// why a run that stands floats, or null when it is not the way up
function kgCarries(g, id, x0, x1, y) {
  for (let x = x0; x <= x1; x++) if (y > 0 && (g[y - 1][x] === '^')) return 'teeth';
  for (const e of (ROOMS[id].ents || [])) {
    if (!Array.isArray(e) || typeof e[1] !== 'number') continue;
    // (anything placed standing on it: a chest, a turret bolted to it, and a machine posted on it too —
    // a walker set on a ledge is an encounter that was built there, and without the ledge it is a
    // body dropped down a shaft)
    if (e[0] === 'gone' || e[0] === 'boss') continue;
    if (e[1] >= x0 - 1 && e[1] <= x1 + 1 && e[2] >= y - 2 && e[2] <= y) return 'carries ' + e[0];
    // ...or whatever was placed over it and comes down on it: the first thing under its feet
    if (e[1] >= x0 && e[1] <= x1 && e[2] < y && !(KG.walkers[e[0]] && (e[0] === 'flier' || e[0] === 'bat'))) {
      let r = Math.max(0, e[2] | 0);
      while (r < y && r < g.length && !(kgSolidCh(g[r][e[1]]) || (r > e[2] && g[r][e[1]] === '='))) r++;
      if (r === y) return 'carries ' + e[0];
    }
  }
  return null;
}
function kgFight(id) { return (ROOMS[id].ents || []).some(e => Array.isArray(e) && (e[0] === 'boss' || e[0] === 'bossChime')); }
function kgOnGround(g, x0, x1, y) {
  for (let x = x0; x <= x1; x++) if (y + 1 < g.length && !kgSolidCh(g[y + 1][x])) return false;
  return true;
}
function kgDeckPrune(g, id) {
  if (!kgOn(id) || ROOMS[id].decks || kgFight(id)) return;
  const targets = kgTargets(g, id), starts = kgStarts(g, id);
  if (!starts.length) return;
  const before = kgReachSig(g, id, targets, starts);
  // from the top down: a high deck is judged with the ones under it still there
  for (const [x0, x1, y] of kgDeckRuns(g)) {
    if (kgOnGround(g, x0, x1, y) || kgCarries(g, id, x0, x1, y)) continue;
    for (let x = x0; x <= x1; x++) g[y][x] = '.';
    if (kgLoses(g, id, targets, starts, before)) for (let x = x0; x <= x1; x++) g[y][x] = '=';
  }
}
// why the run x0..x1 on row y is in this room (tests/kingdom-ground.cjs asks it of every deck)
function deckWhy(g, id, x0, x1, y) {
  const def = ROOMS[id];
  if (!def) return null;
  if (kgOnGround(g, x0, x1, y)) return 'ground';
  if (def.zone === 'A' && !def.cave) return 'meadow palm';
  if (def.decks) return 'furniture';
  if (def.cave) return 'cave shelf';
  if (def.zone === 'F') return 'hum';
  const c = kgCarries(g, id, x0, x1, y); if (c) return c;
  if (kgFight(id)) return 'the fight\'s way up';
  const targets = kgTargets(g, id), starts = kgStarts(g, id);
  if (!starts.length) return 'no way in to judge';
  const before = kgReachSig(g, id, targets, starts);
  const g2 = g.map(r => r.slice());
  for (let x = x0; x <= x1; x++) g2[y][x] = '.';
  return kgLoses(g2, id, targets, starts, before) ? 'the way up' : null;
}

// ---------------------------------------------------------------------------
// THE KINGDOMS' OWN GROUND ART, WHEN IT ARRIVES. The world pages ask the generator for, per kingdom
// (A, B, B_swamp, C, D, E, F, X, and each cave's cave_<zone>), under assets/world/<key>/:
//   ground_body.webp  a tileable painted ground body (about 1024 square, seamless on all four edges):
//                     the band under the surface, the mass the swell adds, a ledge's crown
//   wall_body.webp    a tileable rock / wall / roof mass: every other solid tile, a ledge's stem
//   fringe.webp       a strip on transparency that sits along the surface top (about 2048 x 256,
//                     tileable left-right): replaces the drawn fringe (cable, slag, frost, shard)
//   ledge_s/m/l.webp  a solid ledge object on transparency, its walkable top on its top edge: the
//                     crown of a deck that stays (drawPlatRock)
// build.cjs hands the page only the files that are on disk (window.WORLD_ART), so nothing here names
// a file that is not there; until a piece lands, the zone's existing art stands in (its rock slab,
// its drawn fringe, its deck plate or its rock).
const KG_ART = (typeof window !== 'undefined' && window.WORLD_ART) || {};
(function kgArtInstall() {
  if (typeof MEDIA_SRC === 'undefined' || !MEDIA_SRC.images) return;
  for (const k in KG_ART) if (!MEDIA_SRC.images['world_' + k]) MEDIA_SRC.images['world_' + k] = KG_ART[k];
})();
// whose art a room wears: the swamp under the Conduits is its own; a cave wears its kingdom's cave
function kgWorldKey(id) {
  const def = typeof ROOMS !== 'undefined' && ROOMS[id];
  if (!def) return null;
  if (id === 'W1') return 'wake';                     // the Sleep Storage wears its own ground (js/wakeroom.js)
  if (def.cave) return 'cave_' + ((typeof CAVE_KINGDOM !== 'undefined' && CAVE_KINGDOM[id]) || def.zone);
  if (/^SW/.test(id)) return 'B_swamp';
  return def.zone;
}
function kgArtKey(name, id) {
  if (typeof isHero === 'function' && isHero()) return null;
  const wk = kgWorldKey(id == null ? G.roomId : id), k = wk && (wk + '/' + name);
  return k && KG_ART[k] ? 'world_' + k : null;
}
function kgArtImg(name, id) {
  const key = kgArtKey(name, id); if (!key) return null;
  if (typeof mediaFetch === 'function') mediaFetch(key);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[key];
  return im && im.naturalWidth ? im : null;
}
// what the tile bake must be redone for when it lands (tileSig)
function kgArtSig(id) {
  if (typeof tileArtState !== 'function') return '';
  const def = ROOMS[id], po = def && typeof PLAT_OBJ !== 'undefined' && PLAT_OBJ[def.cave ? 'X' : def.zone];
  return ['ground_body', 'wall_body', 'fringe', 'ledge_s', 'ledge_m', 'ledge_l'].map(n => tileArtState(kgArtKey(n, id))).join('')
    + (po && po.stand ? tileArtState(po.key) : '');
}
const KG_TEX = {};
// a painted body as a canvas the tile passes pattern from (kind: 'ground' | 'wall'), or null
function kgTex(kind) {
  const a = kind === 'wall' ? 'wall_body' : 'ground_body', b = kind === 'wall' ? 'ground_body' : 'wall_body';
  let name = a, im = kgArtImg(a);
  if (!im) { name = b; im = kgArtImg(b); }
  if (!im) return null;
  const key = kgArtKey(name), had = KG_TEX[key];
  if (had && had._img === im) return had;
  // drawn at half its size: a 1024 body repeats every sixteen tiles of world
  const w = Math.max(64, Math.round((im.naturalWidth || im.width) / 2)), h = Math.max(64, Math.round((im.naturalHeight || im.height) / 2));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').drawImage(im, 0, 0, w, h);
  cv._img = im; cv._src = 'world';
  cv._final = typeof MEDIA_LOW === 'undefined' || !MEDIA_LOW[key] || MEDIA_LOW[key] === 3;
  return (KG_TEX[key] = cv);
}
// a tile top under the swamp's water grows nothing that stands (a lawn on the bed read as a green line
// drawn down through the water: SW6, SW7)
function kgUnderWater(x, y) {
  const id = G.roomId;
  if (typeof DC_WATER !== 'undefined' && DC_WATER[id]) for (const s of DC_WATER[id]) if (x >= s.x0 * TILE && x < (s.x1 + 1) * TILE && y > s.row * TILE + (s.dy != null ? s.dy : 8) + 4) return true;
  if (typeof K2_WATER !== 'undefined' && K2_WATER[id]) for (const s of K2_WATER[id]) if (x >= s[0] * TILE && x < (s[1] + 1) * TILE && y > s[2] * TILE + 4) return true;
  return false;
}
// the swamp's fringe is reeds
function kgFringeKind() {
  // the Sleep Storage's floor grows cable ends and grit, not the meadow's lawn (js/wakeroom.js)
  if (G.roomId === 'W1' && !(typeof isHero === 'function' && isHero())) return 'wake';
  if (G.roomId && /^SW/.test(G.roomId) && !(typeof isHero === 'function' && isHero())) return 'reed';
  return null;
}
// the kingdom's fringe strip along one tile of ground, when its picture is here (paintFringe asks;
// `gyAt` is the drawn ground under a world x). True when it drew.
function kgFringeStrip(x, X, Y, gyAt) {
  const im = kgArtImg('fringe'); if (!im) return false;
  const iw = im.naturalWidth, ih = im.naturalHeight, H = 30, k = ih / H, sw = 4;
  for (let cx = X; cx < X + TILE; cx += sw) {
    const gy = gyAt(cx + sw / 2);
    const sx = ((cx * k) % iw + iw) % iw, w = Math.min(sw * k, iw - sx);
    // the strip's lower third is its root, sunk into the ground under the line
    x.drawImage(im, sx, 0, w, ih, cx, gy - H * 0.68, w / k + 0.6, H);
  }
  return true;
}

// ---------------------------------------------------------------------------
// THE LEDGE THAT STAYS STANDS ON SOMETHING (the ledger: "a deck only where it is the way up, and
// solid"). The meadow's ledges became metal palms with their trunks down to the ground; in every other
// kingdom a deck that is the way up is a ledge of the kingdom's own ground grown up out of the floor
// on a stem: its crown the zone's rock (or its fired deck plate, in the Conduits and the Cache, or its
// ledge picture when it lands), its stem the same rock, flaring into the ground it stands in. Over a
// shaft with no floor in the room it is a broken spur, its stem snapped short — never a slab hung in
// the air. Drawn into the baked layer with the rest of the ground (game.js platObjFinish).
const KG_LEDGE = { crown: 26, stemMin: 24, stemMax: 60, stemK: 0.34, flare: 1.7, sink: 10 };
function kgPattern(p2, kind) {
  const tex = kgTex(kind) || (typeof rockTex === 'function' ? rockTex(G.roomDef.zone) : null);
  try { return tex ? p2.createPattern(tex, 'repeat') : null; } catch (e) { return null; }
}
// the stem under a crown: from (cx, yTop) down to the ground under it — or, over a shaft with no floor
// in the room, slanting to the nearest ground beside the shaft (a strut braced on the lip), and only
// where there is none within reach a snapped stump. Says what it drew.
function kgStem(p2, cx, yTop, ty, w) {
  let gy = typeof platGroundBelow === 'function' ? platGroundBelow(cx, ty) : null, fx = cx;
  if (gy == null && typeof platGroundBelow === 'function') {
    for (let d = 8; d <= TILE * 7 && gy == null; d += 8) for (const s of [-1, 1]) {
      const q = platGroundBelow(cx + s * d, ty);
      if (q != null && gy == null) { gy = q; fx = cx + s * (d + w * 0.6); }
    }
  }
  const P = PAL[G.roomDef.zone] || PAL.A, L = KG_LEDGE;
  const stump = gy == null, yB = stump ? yTop + TILE * 1.6 : gy + L.sink;
  const len = yB - yTop; if (len < 4) return { x0: cx, y0: yTop, x: fx, gy: stump ? null : gy, stump };
  const hw = w / 2, cxAt = (f) => cx + (fx - cx) * f;
  const wob = (y, s) => (typeof fbm1 === 'function' ? (fbm1(y * 1.7 + cx, 77 + s) - 0.5) * 5 : 0);
  const fl = (f) => stump ? 1 - f * 0.75 : 1 + Math.pow(Math.max(0, (f - 0.7) / 0.3), 2) * (L.flare - 1);
  // (a slanting strut is as thick across its own line as a straight one)
  const sl = Math.sqrt(1 + Math.pow((fx - cx) / len, 2));
  p2.save();
  p2.beginPath();
  // the left edge top to foot, then the right edge back up: a waist under the crown, a flared foot
  const n = Math.max(6, Math.round(len / 8));
  for (let i = 0; i <= n; i++) { const f = i / n, y = yTop + len * f, xl = cxAt(f) - hw * sl * fl(f) + wob(y, 0); i ? p2.lineTo(xl, y) : p2.moveTo(xl, y); }
  for (let i = n; i >= 0; i--) { const f = i / n, y = yTop + len * f; p2.lineTo(cxAt(f) + hw * sl * fl(f) + wob(y, 3), y); }
  p2.closePath();
  const pat = kgPattern(p2, 'wall');
  p2.fillStyle = pat || P.solid; p2.fill();
  // shaded round: dark at both sides, darker under the crown (the room's light comes from above)
  p2.clip();
  const x0 = Math.min(cx, fx) - hw * L.flare * sl - 8, x1 = Math.max(cx, fx) + hw * L.flare * sl + 8;
  for (let i = 0; i < n; i++) {
    const f = (i + 0.5) / n, c = cxAt(f), hwF = hw * sl * fl(f) + 2, y = yTop + len * i / n;
    const gd = p2.createLinearGradient(c - hwF, 0, c + hwF, 0);
    // (round, not dark: on the Conduits' dark wall a stem shaded to black reads as no stem at all)
    gd.addColorStop(0, 'rgba(0,0,0,0.38)'); gd.addColorStop(0.4, 'rgba(255,255,255,0.06)');
    gd.addColorStop(0.62, 'rgba(0,0,0,0.04)'); gd.addColorStop(1, 'rgba(0,0,0,0.42)');
    p2.fillStyle = gd; p2.fillRect(c - hwF - 2, y, hwF * 2 + 4, len / n + 1);
  }
  const gv = p2.createLinearGradient(0, yTop, 0, yTop + 30);
  gv.addColorStop(0, 'rgba(0,0,0,0.4)'); gv.addColorStop(1, 'rgba(0,0,0,0)');
  p2.fillStyle = gv; p2.fillRect(x0, yTop, x1 - x0, 30);
  p2.restore();
  return { x0: cx, y0: yTop, x: fx, gy: stump ? null : gy, stump, hw: hw * sl * L.flare };
}
// one deck run X..X+RW with her feet at Y (tile row ty), standing in the zone's own ground. `S` is the
// zone's deck set (game.js PLAT_OBJ): with a fired plate the plate is the crown (S.plate draws it).
function drawPlatRock(p2, S, X, Y, RW, ty) {
  const L = KG_LEDGE, P = PAL[G.roomDef.zone] || PAL.A;
  // a stem for every four tiles of crown
  const nStem = Math.max(1, Math.round(RW / (TILE * 4)));
  const sw = Math.max(L.stemMin, Math.min(L.stemMax, (RW / nStem) * L.stemK));
  const im = kgArtImg(RW <= TILE * 3 ? 'ledge_s' : RW <= TILE * 6 ? 'ledge_m' : 'ledge_l');
  if (S && S.key && typeof mediaFetch === 'function') mediaFetch(S.key);
  const plate = !im && S && S.key && typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[S.key] && MEDIA_IMG[S.key].naturalWidth;
  // (a ledge picture's stems start under its own drawn bottom: a fixed depth left the thin long ledges
  // floating a hand over their stems)
  const imH = im ? (RW + 8) * im.naturalHeight / im.naturalWidth : 0;
  const crownBot = Y + (im ? Math.max(10, imH - 4) : plate ? 22 : L.crown);
  const legs = [];
  for (let i = 0; i < nStem; i++) legs.push(kgStem(p2, X + RW * (i + 0.5) / nStem, crownBot - 8, ty, sw));
  if (im) {
    p2.drawImage(im, X - 4, Y - 2, RW + 8, imH);
  } else if (plate && S.plate) {
    S.plate(p2, X, Y, RW, ty);                          // the zone's own fired deck plate, as it was
  } else {
    // a crown of the zone's ground: a level top where her feet stand (the deck's own line), rounded
    // ends, and an underside that bellies down into the stem
    const t = Y - 1, C = L.crown, wv = (x, s, a) => (typeof fbm1 === 'function' ? (fbm1(x, s) - 0.5) * a : 0);
    p2.save();
    p2.beginPath();
    p2.moveTo(X - 6, t + 5);
    for (let x = X - 2; x <= X + RW + 2; x += 6) p2.lineTo(x, t + wv(x, 913, 2.4));
    p2.lineTo(X + RW + 6, t + 5);
    p2.quadraticCurveTo(X + RW + 9, t + C * 0.62, X + RW - 10, t + C * 0.82);
    for (let x = X + RW - 10; x >= X + 10; x -= 6) p2.lineTo(x, t + C * 0.82 + Math.sin(Math.PI * (x - X) / RW) * 9 + wv(x, 917, 6));
    p2.quadraticCurveTo(X - 9, t + C * 0.62, X - 6, t + 5);
    p2.closePath();
    const pat = kgPattern(p2, 'ground');
    p2.fillStyle = pat || P.solid; p2.fill();
    p2.clip();
    const gv = p2.createLinearGradient(0, t, 0, t + C + 12);
    gv.addColorStop(0, 'rgba(255,255,255,0.08)'); gv.addColorStop(0.3, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(0,0,0,0.55)');
    p2.fillStyle = gv; p2.fillRect(X - 12, t - 4, RW + 24, C + 18);
    p2.restore();
  }
  // (what was drawn, per room: tests/kingdom-ground.cjs follows each stem down to its ground)
  const pr = G.deckProbe || (G.deckProbe = {}), list = (pr[G.roomId] = pr[G.roomId] || []);
  const tx0 = Math.round(X / TILE), rec = { tx0, ty, X, RW, Y, legs: legs.filter(l => !l.stump && l.gy != null), stumps: legs.filter(l => l.stump).length };
  const k = list.findIndex(q => q.tx0 === tx0 && q.ty === ty);
  if (k >= 0) list[k] = rec; else list.push(rec);
  return true;
}
