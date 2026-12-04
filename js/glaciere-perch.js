// ===========================================================================
// GLACIERE ON THE ICE (owner, 2026-12-03: "The unicorn glacier was flying like a floating leaflet instead
// of actually unicorn flying, which made me think it should be a unicorn that jumps between ice platforms
// in a snowy environment ... it should lead the character to find and reach and jump after the unicorn to
// hit it ... It floated without any motions. It did not look natural.").
//
// She NEVER floats. She stands on solid ice — D3's floor or one of its perches — walks and runs along it,
// and changes height ONLY by jumping: a crouch on planted legs (the air sheet's cells 0-1), a ballistic arc
// whose landing spot is chosen before she leaves the ground (cells 2-5 by her vertical speed), the hooves
// first and the body compressing over them (cells 6-7), then a visible settle. No hover, no glide, no
// steering in the air: GLC_G pulls her down every step she is off the ice, and nothing else moves her there.
//
// THE FIGHT'S SENTENCE (docs/combat/BOSS_GLACIERE.md): she LEAPS AWAY to a perch, settles, tells, casts —
// and then she COMES DOWN TO YOU, beside you on your own ice, and holds there spent: the opening. Climbing
// after her while she settles and tells is the other window, and the one the gadgets are for: the jets
// (her double jump) take her up a tier at once, the claw (js/grapple.js) bites the unicorn herself and
// reels her up into the strike.
//
// Names here are glc/GLC_ (tests/one-scope.cjs).
// ===========================================================================
const GLC_WORLD_H = 136;            // her idle standing height, horn tip to hoof, in world px (a horse to her cat)
const GLC_G = 2400;                 // the pull on her while she is off the ice
const GLC_CROUCH = [0.28, 0.23];    // the takeoff crouch, phase 1 / 2 — cells 0-1 of the air sheet
const GLC_LAND = 0.28;              // the landing: cells 6-7, the body compressing over the hooves
const GLC_SETTLE = [0.38, 0.3];    // standing on a new perch before she may tell anything
const GLC_WALK_V = 170, GLC_RUN_V = 430;
const GLC_STRIDE = { walk: 160, run: 380 };   // world px a whole eight-cell cycle covers
const GLC_EDGE = 52;                // her feet's centre stays this far inside a perch's ends
// the states in which her BODY hurts on contact: only the charge. Standing, walking, jumping, landing,
// telling, casting and spent she is a body you can stand against (the hit is the drawn shape: her blows
// are the drawn lance, shards, ring, cage, bolt — never an invisible box round her)
const GLC_BODY_HURTS = { dash: 1 };
const GLC_STORM = { tell: 0.95, life: [4.2, 5.0], w: 420, cd: [12, 10] };

// ---- the ice: her surfaces ------------------------------------------------
let GLC_SURF = null, GLC_SURF_GRID = null;
function glcFloorY(x) {
  let y = (G.roomDef.h - 2) * TILE;
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  if (gc && gc[1] >= y - 1 && gc[0] < y && gc[0] > y - 60) y = gc[0];
  return y;
}
// the floor and every one-way deck run of the room ('='), read off the grid once per grid
function glcSurfaces() {
  if (GLC_SURF && GLC_SURF_GRID === G.grid) return GLC_SURF;
  const W = G.roomDef.w, H = G.roomDef.h;
  const out = [{ id: 'floor', floor: 1, x0: TILE, x1: (W - 1) * TILE, y: (H - 2) * TILE }];
  for (let ty = 1; ty < H - 2; ty++) {
    let run = -1;
    for (let tx = 0; tx <= W; tx++) {
      const on = tx < W && tileAt(tx, ty) === '=';
      if (on && run < 0) run = tx;
      else if (!on && run >= 0) {
        if (tx - run >= 4) out.push({ id: 'p' + run + '_' + ty, floor: 0, x0: run * TILE, x1: tx * TILE, y: ty * TILE });
        run = -1;
      }
    }
  }
  GLC_SURF = out; GLC_SURF_GRID = G.grid;
  return out;
}
function glcSurfY(s, x) { return s.floor ? glcFloorY(x) : s.y; }
function glcRange(b, s) {
  const m = s.floor ? b.w / 2 + 10 : GLC_EDGE;
  return [s.x0 + m, s.x1 - m];
}
// the surface a body's feet are on (or the first one under them)
function glcSurfUnder(x, feetY) {
  let best = null, bd = 1e9;
  for (const s of glcSurfaces()) {
    if (x < s.x0 - 6 || x > s.x1 + 6) continue;
    const d = glcSurfY(s, x) - feetY;
    if (d >= -8 && d < bd) { bd = d; best = s; }
  }
  return best || glcSurfaces()[0];
}
function glcPlayerSurf() { return glcSurfUnder(player.x + player.w / 2, player.y + player.h); }

// ---- the jump: chosen whole before she leaves the ice -----------------------
function glcArc(x0, y0, x1, y1, H) {
  const top = Math.min(y0, y1) - H;
  if (top - GLC_WORLD_H * 0.8 < TILE + 4) return null;      // her horn stays under the roof (in the air she is long, not tall)
  const vy0 = -Math.sqrt(2 * GLC_G * (y0 - top));
  const tu = -vy0 / GLC_G, td = Math.sqrt(2 * Math.max(1, y1 - top) / GLC_G), T = tu + td;
  const vx = (x1 - x0) / T;
  if (Math.abs(vx) > 760) return null;
  return { x0, y0, x1, y1, vx, vy0, T, top };
}
function glcSolidPx(x, y) { return solidAt(Math.floor(x / TILE), Math.floor(y / TILE)); }
// the arc may not pass through another perch (one-way decks are still ice she would be seen through) nor
// through rock; the first and last few px are her own takeoff and landing ice
function glcArcClear(a, from, to) {
  const N = 28;
  for (let k = 1; k < N; k++) {
    const tt = a.T * k / N;
    const x = a.x0 + a.vx * tt, y = a.y0 + a.vy0 * tt + 0.5 * GLC_G * tt * tt;
    for (const s of glcSurfaces()) {
      if (s.floor || s === from || s === to) continue;
      if (x + 48 > s.x0 && x - 48 < s.x1 && y > s.y - 2 && y - 96 < s.y + 16) return false;
    }
    if (glcSolidPx(x, y - 20) || glcSolidPx(x - 50, y - 40) || glcSolidPx(x + 50, y - 40) || glcSolidPx(x, y - 100)) {
      if (!(k > N - 3 && to.floor)) return false;
    }
  }
  return true;
}
// a takeoff point on her ice and a landing point on the target, picked so the arc is clear and short
function glcPlanJump(b, from, to, wantX) {
  const [fl, fh] = glcRange(b, from), [tl, th] = glcRange(b, to);
  if (fh < fl || th < tl) return null;
  const tx0 = clamp(wantX == null ? (tl + th) / 2 : wantX, tl, th);
  const lands = [tx0];
  for (let i = 0; i <= 8; i++) lands.push(tl + (th - tl) * i / 8);
  const offs = [clamp(b.cx(), fl, fh)];
  for (let i = 0; i <= 8; i++) offs.push(fl + (fh - fl) * i / 8);
  let best = null;
  for (const lx of lands) for (const sx of offs) for (const H of [30, 60, 100, 150]) {
    if (Math.abs(lx - sx) < 30 && from === to) continue;
    const a = glcArc(sx, glcSurfY(from, sx), lx, glcSurfY(to, lx), H);
    if (!a || !glcArcClear(a, from, to)) continue;
    const cost = Math.abs(sx - b.cx()) + Math.abs(lx - tx0) * 0.6 + H * 0.4 + Math.abs(a.vx) * 0.15;
    if (!best || cost < best.cost) best = Object.assign(a, { sx, lx, from, to, cost });
  }
  return best;
}
// start a route: walk/run to the takeoff, crouch, leap, land. `done` runs once she has landed and settled.
function glcGo(b, plan, done) {
  b.loco = { ph: 'walk', plan, t: 0, done: done || null };
}
function glcGoWalk(b, x, done) {
  b.loco = { ph: 'walk', plan: { sx: x, lx: x, to: b.surf, walkOnly: 1 }, t: 0, done: done || null };
}
function glcHoof(b, vol) {
  b.glcHoofN = 1 - (b.glcHoofN || 0);
  playBuf('glc_hoof' + b.glcHoofN, vol || 0.55);
}
// one step of the route; true while it owns her body
function glcLoco(b, dt) {
  const L = b.loco; if (!L) return false;
  const P = L.plan, p2 = b.phase === 2 ? 1 : 0;
  if (L.ph === 'walk') {
    const d = P.sx - b.cx(), v = (Math.abs(d) > 150 ? GLC_RUN_V : GLC_WALK_V) * (b.glcSpd || 1);
    b.glcGaitKind = Math.abs(d) > 150 ? 'run' : 'walk';
    if (Math.abs(d) <= v * dt + 0.5) {
      b.x = P.sx - b.w / 2; b.glcGaitKind = null;
      if (P.walkOnly) { b.loco = null; if (L.done) L.done(b); return false; }
      L.ph = 'crouch'; L.t = 0; L.dur = GLC_CROUCH[p2];
      b.face = Math.sign(P.lx - P.sx) || b.face;
    } else {
      const s = Math.sign(d); b.x += s * v * dt; b.face = s;
      const before = b.glcDist || 0;
      b.glcDist = before + v * dt;
      const stride = GLC_STRIDE[b.glcGaitKind];
      if (Math.floor(b.glcDist / (stride / 2)) !== Math.floor(before / (stride / 2))) glcHoof(b, b.glcGaitKind === 'run' ? 0.6 : 0.42);
    }
    b.y = glcSurfY(b.surf, b.cx()) - b.h; b.vx = 0; b.vy = 0;
    return true;
  }
  if (L.ph === 'crouch') {
    L.t += dt;
    b.y = glcSurfY(b.surf, b.cx()) - b.h;
    if (L.t >= L.dur) {
      // PUSH-OFF: the hind legs drive her off the ice — the only way she ever leaves it
      L.ph = 'air'; L.t = 0; b.vx = P.vx; b.vy = P.vy0; b.surf = null; b.glcAirVy0 = P.vy0;
      playBuf('glc_push', 0.75);
      for (let i = 0; i < 9; i++) addPart(b.cx() + rnd(-30, 30), b.y + b.h - 2, -Math.sign(P.vx || 1) * rnd(40, 160) + rnd(-40, 40), rnd(-160, -40), rnd(0.3, 0.5), '#e4f4ff', rnd(2, 3.4), 420, true);
    }
    return true;
  }
  if (L.ph === 'air' || L.ph === 'fall') {
    L.t += dt;
    b.vy += GLC_G * dt;
    b.x += b.vx * dt; b.y += b.vy * dt;
    const to = L.ph === 'air' ? P.to : glcSurfUnder(b.cx(), b.y + b.h - b.vy * dt - 2);
    const ty = glcSurfY(to, b.cx());
    const late = L.ph === 'air' && L.t > P.T + 0.35;
    if ((b.vy > 0 && b.y + b.h >= ty && b.cx() >= to.x0 - 8 && b.cx() <= to.x1 + 8) || late) {
      if (late || L.ph === 'air') b.x = clamp(b.cx(), to.x0 + 8, to.x1 - 8) - b.w / 2;
      b.y = glcSurfY(to, b.cx()) - b.h; b.surf = to;
      const hard = clamp(b.vy / 1100, 0.3, 1);
      b.vx = 0; b.vy = 0;
      L.ph = 'land'; L.t = 0; L.dur = GLC_LAND;
      b.glcTake = 1 - (b.glcTake || 0);
      playBuf('glc_land' + b.glcTake, 0.62 + 0.3 * hard);
      cam.shake = Math.max(cam.shake || 0, 2 + 3 * hard);
      for (let i = 0; i < 14; i++) addPart(b.cx() + rnd(-50, 50), b.y + b.h - 2, rnd(-200, 200), rnd(-170, -30), rnd(0.35, 0.6), i % 3 ? '#e4f4ff' : '#a5d8ff', rnd(2, 3.8), 460, true);
    }
    return true;
  }
  if (L.ph === 'land') {
    L.t += dt;
    b.y = glcSurfY(b.surf, b.cx()) - b.h;
    if (L.t >= L.dur) { b.loco = null; if (L.done) L.done(b); return false; }
    return true;
  }
  b.loco = null;
  return false;
}
// a body knocked off its ice (the charge running off a perch's end, the half-health stagger) falls; it lands
// on whatever is under it, hooves first, through the same landing
function glcFall(b, vx, vy) {
  b.surf = null; b.vx = vx || 0; b.vy = vy || 0;
  b.loco = { ph: 'fall', plan: {}, t: 0, done: null };
}

// ---- where she goes ----------------------------------------------------------
// A PERCH AWAY FROM HER: not the ice she stands on, not the ice the player stands on, reachable by a clear
// arc, preferring height in phase two and a perch she did not just use. Every perch D3 has is one the
// player can climb to (tests/glaciere-perch.cjs walks a real player up each).
function glcPickPerch(b) {
  const here = b.surf, ps = glcPlayerSurf(), pcx = player.x + player.w / 2, p2 = b.phase === 2;
  const opts = [];
  for (const s of glcSurfaces()) {
    if (s === here || s.floor) continue;
    if (s === ps) continue;
    const mid = (s.x0 + s.x1) / 2, dx = Math.abs(mid - pcx);
    const tier = (glcFloorY(mid) - s.y) / TILE;
    let w = 1 + Math.min(1, dx / 500) * 1.5 + (p2 ? tier * 0.18 : 0);
    if ((b.glcPerchLast || []).includes(s.id)) w *= 0.25;
    const plan = glcPlanJump(b, here, s);
    // a perch she can leap for from near where she stands, rather than one she must cross the arena for
    if (plan) opts.push([s, w / (1 + Math.abs(plan.sx - b.cx()) / 260), plan]);
  }
  if (!opts.length) return null;
  let tot = 0; for (const o of opts) tot += o[1];
  let r = rnd(0, tot);
  for (const o of opts) { r -= o[1]; if (r <= 0) return o; }
  return opts[opts.length - 1];
}
// THE OPENING'S SPOT: on the player's own ice, beside her (a body-width gap, the side Glaciere is on), or —
// if that ice is too short to stand beside her (a perch) — on the ice just under her, nearest her
function glcRecSpot(b) {
  const pcx = player.x + player.w / 2, gap = b.w / 2 + player.w / 2 + 26;
  const tryOn = (s) => {
    const [lo, hi] = glcRange(b, s);
    if (hi < lo) return null;
    const side = Math.sign(b.cx() - pcx) || -(b.face || 1);
    for (const sd of [side, -side]) {
      const x = pcx + sd * gap;
      if (x >= lo && x <= hi) return x;
    }
    return null;
  };
  const ps = glcPlayerSurf();
  let x = tryOn(ps);
  if (x != null) return { s: ps, x };
  // the ice below the player, nearest under her
  let best = null;
  for (const s of glcSurfaces()) {
    if (s === ps || glcSurfY(s, pcx) <= glcSurfY(ps, pcx)) continue;
    const [lo, hi] = glcRange(b, s); if (hi < lo) continue;
    const xx = clamp(pcx + (Math.sign(b.cx() - pcx) || 1) * gap * 0.6, lo, hi);
    const d = Math.abs(xx - pcx) + (glcSurfY(s, pcx) - glcSurfY(ps, pcx)) * 0.5;
    if (!best || d < best.d) best = { s, x: xx, d };
  }
  return best || { s: glcSurfaces()[0], x: clamp(pcx + gap, ...glcRange(b, glcSurfaces()[0])) };
}

// ---- the recovery: she comes down to you, then holds ---------------------------
function glcRecover(b, hold) {
  b.st = 'recover'; b.t = hold; b.recLow = false; b.chain = b.chain || null;
  b.recX = null; b.recY = null; b.glcRecGo = false;
}
function glcRecoverStep(b, dt) {
  if (b.recLow) {
    b.t -= dt;
    // (the hold IS the opening; the beat after it is short — she is off up the ice again)
    if (b.t <= 0) { b.st = 'idle'; b.t = glcRest(b) * 0.4; b.chain = null; b.glcPlan = 'move'; }
    return;
  }
  if (b.loco) return;                                   // on her way (glcLoco moves her)
  if ((b._gAge || 0) < 0.32 && b.glcCastArt) return;    // the release and its recoil play on planted hooves first
  if (b.glcRecGo) { b.recLow = true; return; }          // arrived: the hold starts now
  b.glcRecGo = true;
  const spot = glcRecSpot(b);
  b.recX = spot.x; b.recY = glcSurfY(spot.s, spot.x) - b.h;
  if (!b.surf) { return; }
  if (spot.s === b.surf) {
    if (Math.abs(spot.x - b.cx()) > 70) glcGoWalk(b, spot.x, null);
    return;
  }
  // the leap down to her; if no clear arc lands beside her, any clear arc down to her ice, then to the ice
  // nearest under her; and if none at all, she walks to her perch's end and steps off it — she always comes down
  let plan = glcPlanJump(b, b.surf, spot.s, spot.x);
  if (!plan) {
    const pcx = player.x + player.w / 2, here = glcSurfY(b.surf, b.cx());
    const downs = glcSurfaces().filter(s => s !== b.surf && glcSurfY(s, (s.x0 + s.x1) / 2) > here)
      .sort((a, c) => (a === spot.s ? -1 : c === spot.s ? 1 : Math.abs((a.x0 + a.x1) / 2 - pcx) - Math.abs((c.x0 + c.x1) / 2 - pcx)));
    for (const s of downs) { plan = glcPlanJump(b, b.surf, s, pcx); if (plan) break; }
  }
  if (plan) glcGo(b, plan, null);
  else if (b.surf && !b.surf.floor) {
    const dir = Math.sign(player.x + player.w / 2 - b.cx()) || 1, [lo, hi] = glcRange(b, b.surf);
    glcGoWalk(b, dir > 0 ? hi : lo, bb => glcFall(bb, dir * 140, -120));
  }
}

// ---- the cast: every power is told from planted hooves ---------------------------
// what each tell state draws: [sheet, first cell, last cell of the tell]; the release then plays the
// sheet's next cells and the recovery its last (glcCellOf in js/glaciere.js)
const GLC_TELL_ART = {
  lancewarn: ['atk1', 0, 3, 4, 5, 6, 7], shardwarn: ['atk2', 0, 3, 4, 5, 6, 7],
  dashwarn: ['atk3', 0, 3, 4, 5, 6, 7], novawarn: ['atk4', 0, 3, 4, 4, 5, 7],
  azhush: ['special1', 0, 4, 5, 5, 6, 7], prisonwarn: ['special2', 0, 2, 3, 4, 5, 7],
  orbs: ['orbs', 0, 4, 5, 5, 6, 7], dccast: ['datacorrupt', 0, 4, 5, 5, 6, 7],
  thunderwarn: ['thunderbolt', 2, 4, 5, 5, 6, 7], stormwarn: ['snowstorm', 0, 3, 4, 4, 5, 6],
};

// ---- THE SNOWSTORM (owner: "Snowstorm that slows me") ---------------------------
// A band of driven snow over the ice where she was standing when she told it: inside it her run is
// halved (player.slowT); outside it nothing. It is ONE band, never wider than GLC_STORM.w of an arena
// three times that, so a lane always stands open beside it; it is never cast over a standing cage, a
// marked bolt or the cold's columns, and while it blows neither of those is cast (glcStormFree). It
// hurts nothing. The tell is her horn rising and the plates frosting (special1) while the band's first
// gusts already blow where it will be.
function glcStormFree(b) {
  return !b.prison && !b.marks.length && !b.glcThunderAim && !(b.glcStorm && b.glcStorm.t < b.glcStorm.life);
}
function glcStormCast(b, px) {
  const W = G.roomDef.w * TILE, half = GLC_STORM.w / 2, p2 = b.phase === 2 ? 1 : 0;
  const cx = clamp(px, TILE + half, W - TILE - half);
  b.st = 'stormwarn'; b.t = GLC_STORM.tell; b.windT = 0.5;
  b.glcStorm = { x0: cx - half, x1: cx + half, t: -GLC_STORM.tell, life: GLC_STORM.life[p2], dir: Math.sign(cx - b.cx()) || b.face || 1 };
  b.glcStormCD = GLC_STORM.cd[p2];
  playBuf('glc_storm_tell', 0.85);
}
function glcStormIn(S, x) { return x > S.x0 && x < S.x1; }
function glcStormTick(b, dt) {
  const S = b.glcStorm; if (!S) return;
  S.t += dt;
  if (S.t >= S.life) { b.glcStorm = null; return; }
  if (S.t >= 0) {
    S.gustT = (S.gustT || 0) - dt;
    if (S.gustT <= 0) { S.gustT = 1.6; S.take = 1 - (S.take || 0); playBuf('glc_storm_gust' + S.take, 0.7); }
    const pcx = player.x + player.w / 2;
    if (!player.dead && glcStormIn(S, pcx)) player.slowT = Math.max(player.slowT || 0, 0.22);
  }
}
function glcStormDraw(c, b) {
  const S = b.glcStorm; if (!S || G.artProbe) return;
  const warm = S.t < 0 ? 0.35 + 0.65 * (1 + S.t / GLC_STORM.tell) * 0.4 : Math.min(1, 0.55 + S.t * 1.5) * Math.min(1, (S.life - S.t) / 0.6);
  const quiet = typeof reduceMotion === 'function' && reduceMotion();
  const a = (S.t < 0 ? 0.28 + 0.3 * (1 + S.t / GLC_STORM.tell) : warm) * (quiet ? 0.6 : 1);
  const top = TILE * 1.5, bot = (G.roomDef.h - 2) * TILE, wB = S.x1 - S.x0, tt = (G.time || 0) + (b.anim || 0);
  c.save();
  c.beginPath(); c.rect(S.x0, 0, wB, G.roomDef.h * TILE); c.clip();
  // the gusts stream across the band in its wind's direction, row over row
  const gh = 78, rows = Math.ceil((bot - top) / (gh * 0.55));
  for (let r = 0; r < rows; r++) {
    const y = top + r * gh * 0.55 + gh * 0.5;
    for (let j = 0; j < 2; j++) {
      const sp = 230 + ((r + j) % 3) * 80, off = ((tt * sp + r * 137 + j * 260) % (wB + 360)) - 180;
      const x = S.dir > 0 ? S.x0 + off : S.x1 - off;
      drawBossVfxLoop(c, 'glc_storm_gust', tt + r * 0.37 + j * 0.31, x, y + j * 18, gh, S.dir < 0, 0, a * 0.9);
    }
  }
  // the swirling flakes drift down through it
  const n = Math.max(5, Math.round(wB / 70));
  for (let i = 0; i < n; i++) {
    const fx = S.x0 + ((i + 0.5) / n) * wB + Math.sin(tt * 0.7 + i * 2.1) * 30;
    const fy = top + (((tt * (55 + i * 9) + i * 211) % (bot - top + 160)) - 80);
    drawBossVfxLoop(c, 'glc_storm_snow', tt * 0.8 + i * 0.5, fx, fy, 120 + (i % 2) * 40, false, 0, a * 0.75);
  }
  c.restore();
}

// she stands on ice from her first frame: a body found IN the ice (a spawn on the tile line where the floor's
// curve stands proud of it) is lifted onto it; one found above it (a load, a break) falls to the ice under it
function glcSeat(b) {
  if (b.loco) return;
  const x = b.cx(), feet = b.y + b.h;
  let s = null;
  for (const q of glcSurfaces()) {
    if (x < q.x0 - 6 || x > q.x1 + 6) continue;
    const d = glcSurfY(q, x) - feet;
    if (d >= -24 && (!s || d < glcSurfY(s, x) - feet)) s = q;
  }
  s = s || glcSurfaces()[0];
  const d = glcSurfY(s, x) - feet;
  if (Math.abs(d) <= 24 && d <= 6) { b.surf = s; b.y = glcSurfY(s, x) - b.h; b.vy = 0; }
  else glcFall(b, 0, 0);
}
// ---- THE FIGHT ------------------------------------------------------------------
// called from Boss.update's case 'zero' (js/entities.js)
function glcFight(b, dt, px, py, spd) {
  const p2 = b.phase === 2 ? 1 : 0;
  b.glcSpd = spd;
  b.glcStag = null;
  // how long she has been in this state, and how long it was told to last: the cell of a tell is read off
  // this (js/glaciere.js glcCellOf); the tell she left last names the release and recoil cells of the recovery
  if (b.st !== b._gSt) {
    if (GLC_TELL_ART[b._gSt]) b.glcCastArt = b._gSt;
    b._gSt = b.st; b._gT0 = Math.max(0.05, b.t || 0.5); b._gAge = 0;
  }
  b._gAge = (b._gAge || 0) + dt;
  // a body the break dropped, or one found a pixel off its ice, is put back on the ice under it
  if (b.surf && !b.loco && Math.abs(glcSurfY(b.surf, b.cx()) - (b.y + b.h)) > 6) b.surf = null;
  b.azCD = b.azCD == null ? 10 : b.azCD - dt;
  b.novaCD = Math.max(0, (b.novaCD || 0) - dt);
  b.glcThunderCD = Math.max(0, (b.glcThunderCD || 0) - dt);
  b.glcStormCD = b.glcStormCD == null ? 7 : Math.max(0, b.glcStormCD - dt);
  if (!b.surf && !b.loco) glcSeat(b);
  // the shard fan's second rank (a ripple, not a wall): queued arrows leave a couple frames after the first
  if (b.glcShardQ && b.glcShardQ.length) {
    for (let i = b.glcShardQ.length - 1; i >= 0; i--) {
      const q = b.glcShardQ[i]; q.d -= dt;
      if (q.d <= 0) {
        const o = glcChest(b);
        const pr = new Proj(o.x, o.y, Math.cos(q.a) * 350, Math.sin(q.a) * 350, false, 1, 8, '#a5d8ff', 0, 2.2);
        pr.glcFx = 'shard'; pr.frost = true; G.projs.push(pr);
        b.glcShardQ.splice(i, 1);
      }
    }
  }
  const gFloor = (G.roomDef.h - 2) * TILE;
  const adist = Math.abs(px - b.cx());
  const ps = glcPlayerSurf();
  const sameIce = ps === b.surf && Math.abs((player.y + player.h) - (b.y + b.h)) < 24;
  // she turns to face you whenever her hooves are planted and nothing is committed
  const free = !b.loco && (b.st === 'idle' || b.st === 'recover' || /warn$|^orbs$|^azhush$|^dccast$/.test(b.st));
  if (free && b.st !== 'dashwarn' && b.st !== 'thunderwarn') b.face = Math.sign(px - b.cx()) || b.face || 1;
  const moving = glcLoco(b, dt);

  if (b.st === 'leap') {
    // the leap away is its own state: walk to the takeoff, crouch, arc, land, settle — then she may tell
    if (!moving && !b.loco) { b.st = 'idle'; b.t = GLC_SETTLE[p2]; b.glcPlan = 'cast'; }
  } else if (b.st === 'idle') {
    if (!moving) {
      b.t -= dt * ((G.hudGlitchT || 0) > 0 ? 1.45 : 1);
      if (!b.dcUsed && b.hp <= b.hpMax * 0.4 && b.t <= 0) {
        b.dcUsed = true; b.st = 'dccast'; b.t = 0.9; sfx('castnull'); b.windT = 0.5;
      } else if (b.glcPlan === 'cast' && b.azCD <= 0 && b.t <= 0 && glcStormFree(b)) {
        b.st = 'azhush'; b.t = 1.1; b.azCD = rnd(13, 17); b.windT = 0.5; sfx('castice'); b.glcPlan = 'move';
      } else if (b.glcPlan === 'cast' && sameIce && adist < 150 && b.novaCD <= 0 && b.t <= 0) {
        // FROST NOVA is reactive: crowd her on her ice as she settles to cast and the cold answers
        b.st = 'novawarn'; b.t = 0.6; b.novaCD = 7; sfx('castice'); b.windT = 0.5; b.glcPlan = 'move';
      } else if (b.t <= 0) {
        if (b.glcPlan !== 'cast') {
          // LEAP AWAY, or stand and cast from here — the deck decides, and a leap is likelier the
          // closer she is to the player (a guardian that is crowded goes up the ice)
          // (its own dice, not the power deck's: a leap is not a power and must not spend its recency memory)
          const wl = (p2 ? 4 : 3) + (adist < 260 ? 2 : 0);
          const pick = rnd(0, wl + 1.2) < wl ? glcPickPerch(b) : null;
          if (pick) {
            glcChaseHint(b);
            b.st = 'leap'; b.glcPerchLast = [pick[0].id].concat(b.glcPerchLast || []).slice(0, 2);
            glcGo(b, pick[2], null);
            return glcHazards(b, dt, px, py);
          }
          b.glcPlan = 'cast'; b.t = 0;
          return glcHazards(b, dt, px, py);
        }
        glcDeckCast(b, px, py, adist, sameIce);
      }
    }
  } else if (b.st === 'thunderwarn') {
    glcThunderStep(b, dt);
  } else if (b.st === 'stormwarn') {
    b.t -= dt;
    if (b.t <= 0) { b.glcRecoil = 0.6; glcRecover(b, GLC_HOLD.az[p2]); }
  } else if (b.st === 'lancewarn') {
    b.t -= dt;
    if (b.t <= 0) {
      const n2 = p2 ? 2 : 1, o = glcHornWorld(b);
      for (let k = 0; k < n2; k++) {
        const a = Math.atan2(py + (k ? -70 : 0) - o.y, px - o.x);
        const pr = new Proj(o.x, o.y, Math.cos(a) * 185, Math.sin(a) * 185, false, 1, 13, '#d24bff', 0, 4.2);
        pr.glcFx = 'lance'; G.projs.push(pr);
      }
      sfx('lance'); cam.shake = 4; b.glcRecoil = 1;
      // "lance, then the dash": phase two, at range, on her own ice, the charge closes the lance
      if (p2 && adist >= 380 && sameIce && !b.chain) { b.chain = 'lance'; glcCast(b, 'dash', px, py); }
      else glcRecover(b, GLC_HOLD.lance[p2]);
    }
  } else if (b.st === 'shardwarn') {
    b.t -= dt;
    if (b.t <= 0) {
      const n2 = p2 ? 7 : 5, o = glcChest(b);
      const base = Math.atan2(py - o.y, px - o.x);
      b.glcShardQ = b.glcShardQ || [];
      for (let k = 0; k < n2; k++) {
        const a = base + (k - (n2 - 1) / 2) * 0.19;
        if (k % 2 === 0) {
          const pr = new Proj(o.x, o.y, Math.cos(a) * 350, Math.sin(a) * 350, false, 1, 8, '#a5d8ff', 0, 2.2);
          pr.glcFx = 'shard'; pr.frost = true; G.projs.push(pr);
        } else b.glcShardQ.push({ a, d: 0.07 });
      }
      sfx('shard'); b.glcRecoil = 0.7;
      glcRecover(b, GLC_HOLD.shard[p2]);
    }
  } else if (b.st === 'dashwarn') {
    // she squares up on her own ice and coils; the direction commits for the last 300 ms
    b.t -= dt;
    if (b.t > 0.3 || !b.glcDashDir) b.glcDashDir = Math.sign(px - b.cx()) || b.face || 1;
    b.face = b.glcDashDir;
    if (b.t <= 0) {
      b.st = 'dash'; b.t = 0.62; b.vx = b.glcDashDir * 640 * spd; b.vy = 0;
      sfx('dash'); cam.shake = 5; playBuf('glc_push', 0.8);
    }
  } else if (b.st === 'dash') {
    // THE FROST DASH runs along her ice; off a perch's end it becomes a leap down (gravity takes her, the
    // landing is the ice under her) — the trail of crystals bites where she ran
    b.t -= dt;
    if (!b.loco) {
      b.x += b.vx * dt;
      const [lo, hi] = glcRange(b, b.surf || glcSurfaces()[0]);
      if (b.surf && !b.surf.floor && (b.cx() < b.surf.x0 + 10 || b.cx() > b.surf.x1 - 10)) glcFall(b, b.vx * 0.8, -120);
      else if (b.surf) {
        if (b.cx() < lo || b.cx() > hi) { b.x = clamp(b.cx(), lo, hi) - b.w / 2; b.t = Math.min(b.t, 0.02); }
        b.y = glcSurfY(b.surf, b.cx()) - b.h;
      }
      b.glcDist = (b.glcDist || 0) + Math.abs(b.vx) * dt;
    }
    b.trailT = (b.trailT || 0) - dt;
    if (b.trailT <= 0) {
      b.trailT = 0.07;
      b.iceTrail = b.iceTrail || [];
      b.iceTrail.push({ x: b.cx() - b.vx * 0.06, y: b.y + b.h - 26 + rnd(-6, 6), t: 2.4 });
    }
    if (chance(0.8)) addPart(b.cx() - b.vx * 0.04, b.y + b.h - rnd(10, 50), -b.vx * 0.2 + rnd(-40, 40), rnd(-60, 10), 0.3, '#bfe8ff', 2.5, 0, true);
    if (b.t <= 0 && !b.loco) {
      b.vx = 0; b.glcSettle = 1;
      if (p2 && !b.chain) { b.chain = 'dash'; glcCast(b, 'shard', px, py); }
      else glcRecover(b, GLC_HOLD.dash[p2]);
    }
  } else if (b.st === 'recover') {
    glcRecoverStep(b, dt);
  } else if (b.st === 'prisonwarn') {
    b.t -= dt;
    const aim = b.prisonAim || (b.prisonAim = { x: px, y: py });
    if (chance(0.7)) {
      const aa = rnd(0, 6.28), rr2 = 44 + rnd(-8, 8);
      addPart(aim.x + Math.cos(aa) * rr2, aim.y + Math.sin(aa) * rr2, -Math.cos(aa) * 90, -Math.sin(aa) * 90, 0.3, '#c88cff', 2.2, 0, true);
    }
    if (b.t <= 0) {
      b.prison = { x: aim.x, y: aim.y, t: 0, life: p2 ? 3.4 : 2.6, held: 0 };
      b.prisonAim = null; sfx('prison');
      glcRecover(b, GLC_HOLD.prison[p2]);
    }
  } else if (b.st === 'novawarn') {
    b.t -= dt;
    if (b.t <= 0) {
      b.nova = { r: 24 };
      burst(b.cx(), b.cy(), 26, '#e0f7fa', 380, 0.6, 0, 3.5, true);
      cam.shake = 7; sfx('break'); G.flash = Math.max(G.flash, 0.18); b.glcStamp = 1;
      glcRecover(b, GLC_HOLD.nova[p2]);
    }
  } else if (b.st === 'orbs') {
    b.t -= dt;
    if (b.t <= 0) {
      b.orbs = [];
      const n2 = p2 ? 4 : 3;
      for (let k = 0; k < n2; k++) b.orbs.push({ a: k / n2 * Math.PI * 2, cd: 1.4 + k * 0.5, t: 9, x: b.cx(), y: b.cy() - 30 });
      sfx('phase');
      glcRecover(b, GLC_HOLD.orbs[p2]);
    }
  } else if (b.st === 'azhush') {
    b.t -= dt;
    b.azR = 40 + (1.1 - b.t) * 190;
    if (chance(0.8)) {
      const aa = rnd(0, 6.28);
      addPart(b.cx() + Math.cos(aa) * b.azR, b.cy() + Math.sin(aa) * b.azR, -Math.cos(aa) * 60, -Math.sin(aa) * 60, 0.35, '#bfe8ff', 2, 0, true);
    }
    if (b.t <= 0) {
      const d2 = Math.hypot(px - b.cx(), py - b.cy());
      burst(b.cx(), b.cy(), 30, '#e0f7fa', 420, 0.7, 0, 3.5, true);
      cam.shake = 8; sfx('break'); G.flash = Math.max(G.flash, 0.2);
      if (d2 < b.azR && !player.dead) { player.slowT = Math.max(player.slowT, 2.4); player.hurt(1, b.cx()); }
      // two follow-up columns while you are slowed — each on the ice under where it falls
      b.marks.push({ x: px, t: 0.55 }, { x: px + (Math.sign(player.vx) || 1) * 70, t: 0.85 });
      b.azR = 0;
      glcRecover(b, GLC_HOLD.az[p2]);
    }
  } else if (b.st === 'dccast') {
    b.t -= dt;
    if (chance(0.9)) {
      const k = rnd(0, 1);
      addPart(lerp(b.cx(), px, k), lerp(b.cy(), py, k) + rnd(-8, 8), (px - b.cx()) * 0.4, (py - b.cy()) * 0.4, 0.25, '#8ff6ff', 2, 0, true);
    }
    if (b.t <= 0) { G.hudGlitchT = 8; G.toast(t('dc_warn')); sfx('phase'); glcRecover(b, GLC_HOLD.dc[p2]); }
  }
  // planted: her hooves stay on her ice (it never moves, but a body is never left a pixel off it)
  if (b.surf && !b.loco && b.st !== 'dash') { b.y = glcSurfY(b.surf, b.cx()) - b.h; b.vy = 0; }
  if (b.surf && !b.loco && b.st !== 'dash') b.vx = 0;
  glcHazards(b, dt, px, py);
}
// THE DECK, by range, by height and by whether you share her ice — never a counter
function glcDeckCast(b, px, py, adist, sameIce) {
  const p2 = b.phase === 2 ? 1 : 0;
  const band = adist < 200 ? 0 : adist < 380 ? 1 : 2;
  const high = (player.y + player.h) < b.y + b.h - 40 ? 1 : 0;
  // the thunderbolt only where its column reaches the ice she stands on (never into a perch over her head:
  // a strike that a ledge would swallow is not cast)
  let aim = null;
  if (p2 && !b.glcThunderCD && !b.prison && !(b.orbs && b.orbs.length) && !(b.iceTrail && b.iceTrail.length)
      && !(b.glcShardQ && b.glcShardQ.length) && !b.marks.length && !G.projs.some(p => p.glcFx)
      && !(b.glcStorm && b.glcStorm.t < b.glcStorm.life) && GLC_THUNDER_FX.every(bossVfxReady)) {
    aim = glcThunderTarget(px);
    if (aim && Math.abs(aim.y - (player.on ? player.y + player.h : glcSurfY(glcPlayerSurf(), px))) > 14) aim = null;
  }
  const storm = !b.glcStormCD && glcStormFree(b) && GLC_STORM_FX.every(bossVfxReady);
  const mv = bossDraw(b, [
    ['lance', [1, 3, 2][band] + high],
    ['thunder', aim ? [2, 4, 3][band] + high : 0],
    ['shard', [4, 2, 0.5][band]],
    ['dash', sameIce ? [1, 2, 3][band] : 0],
    ['storm', storm ? [1.5, 2, 2][band] : 0],
    ['orbs', (b.orbs && b.orbs.length) ? 0 : [0.5, 1, 2][band]],
    ['prison', b.prison || (b.glcStorm && b.glcStorm.t < b.glcStorm.life) ? 0 : 1 + high],
  ]);
  b.glcBand = band; b.glcPlan = 'move';
  if (mv === 'thunder') glcThunderCast(b, px, aim);
  else if (mv === 'storm') glcStormCast(b, px);
  else glcCast(b, mv, px, py);
}
const GLC_STORM_FX = ['glc_storm_gust', 'glc_storm_snow'];
// the standing hazards every state leaves behind, stepped once a frame
function glcHazards(b, dt, px, py) {
  glcStormTick(b, dt);
  for (let i = b.marks.length - 1; i >= 0; i--) {
    const m = b.marks[i]; m.t -= dt;
    if (m.t <= 0) {
      // the column rises from the ice under it, not from the room's floor line through a perch
      const s = glcSurfUnder(m.x, py);
      const pr = new Proj(m.x, glcSurfY(s, m.x) - 6, 0, -520, false, 1, 8, '#eefcff', 0, 0.9);
      pr.frost = true; G.projs.push(pr);
      sfx('shard'); b.marks.splice(i, 1);
    }
  }
  if (b.nova) {
    const nv = b.nova; nv.r += 300 * dt;
    const d2 = Math.hypot(px - b.cx(), py - b.cy());
    if (Math.abs(d2 - nv.r) < 17 && !player.dead && player.iT <= 0) { player.hurt(DF().edmg, b.cx()); player.slowT = Math.max(player.slowT, 1.6); }
    if (nv.r > 250) b.nova = null;
  }
  if (b.orbs && b.orbs.length) {
    for (let i = b.orbs.length - 1; i >= 0; i--) {
      const ob = b.orbs[i];
      ob.a += dt * 1.7; ob.t -= dt; ob.cd -= dt;
      ob.x = b.cx() + Math.cos(ob.a) * 80;
      ob.y = b.y + b.h - 70 + Math.sin(ob.a) * 54;
      if (ob.cd <= 0) {
        ob.cd = b.phase === 2 ? 1.5 : 2.1;
        const a = Math.atan2(py - ob.y, px - ob.x);
        G.projs.push(new Proj(ob.x, ob.y, Math.cos(a) * 300, Math.sin(a) * 300, false, 1, 6, '#d24bff', 0, 2));
        sfx('orbshot');
      }
      if (ob.t <= 0) { burst(ob.x, ob.y, 8, '#d24bff', 160, 0.4, 0, 2.5, true); b.orbs.splice(i, 1); }
    }
  }
  if (b.iceTrail && b.iceTrail.length) {
    for (let i = b.iceTrail.length - 1; i >= 0; i--) {
      const tr = b.iceTrail[i]; tr.t -= dt;
      if (tr.t <= 0) { b.iceTrail.splice(i, 1); continue; }
      if (!player.dead && player.iT <= 0 && Math.abs(px - tr.x) < 20 && Math.abs(py - tr.y) < 26) {
        player.hurt(1, tr.x); player.slowT = Math.max(player.slowT, 1.2);
      }
    }
  }
}
// the half-health stagger and the hit-group break put her on the ice she can be hit on: off a perch she
// slips and falls to what is under her (stagger strip cells 0-1 falling, 2-7 down)
function glcStaggerStep(b, dt) {
  if (!b.glcStag) {
    b.glcStag = { t: 0 };
    // a leap already in the air finishes its arc (it was committed at takeoff) and she staggers where it lands
    if (b.loco && (b.loco.ph === 'air' || b.loco.ph === 'fall')) { /* keep it */ }
    else b.loco = null;
    if (b.loco) { /* landing first */ }
    else if (b.surf && !b.surf.floor) {
      const mid = (b.surf.x0 + b.surf.x1) / 2, out = Math.sign(b.cx() - mid) || 1;
      glcFall(b, out * 150, -220);
    } else if (!b.surf) glcFall(b, (b.vx || 0) * 0.5, Math.max(0, b.vy || 0));   // struck mid-leap: she falls, never hangs
  }
  b.glcStag.t += dt;
  if (b.loco) glcLoco(b, dt);
  else if (b.surf) { b.y = glcSurfY(b.surf, b.cx()) - b.h; b.vx = 0; b.vy = 0; }
}
// where the body's own parts are in the world, from the cell being drawn (js/glaciere.js glcCellOf):
// the horn tip the lance and the bolt's charge leave from, the chest the shards leave from
function glcCellNow(b) { return typeof glcCellOf === 'function' ? glcCellOf(b) : null; }
function glcArtK() { return GLC_WORLD_H / GLC_ART.bodyPx; }
function glcHornWorld(b) {
  const q = glcCellNow(b), k = glcArtK(), fv = (b.faceVis == null ? b.face : b.faceVis) < 0 ? 1 : -1;
  const cell = q && GLC_ART.moves[q[0]] && GLC_ART.moves[q[0]].cells[q[1]];
  if (!cell) return { x: b.cx() + (b.face || 1) * b.w * 0.6, y: b.y + b.h - GLC_WORLD_H * 0.8 };
  return { x: b.cx() + cell.horn[0] * k * fv, y: b.y + b.h + cell.horn[1] * k };
}
function glcChest(b) {
  const q = glcCellNow(b), k = glcArtK(), fv = (b.faceVis == null ? b.face : b.faceVis) < 0 ? 1 : -1;
  const cell = q && GLC_ART.moves[q[0]] && GLC_ART.moves[q[0]].cells[q[1]];
  if (!cell) return { x: b.cx(), y: b.cy() - 20 };
  return { x: b.cx() + cell.com[0] * k * fv, y: b.y + b.h + cell.com[1] * k };
}
// her moves' strips, fetched as the fight is entered (and from the room before, roomassets)
function glcStripKey(mv) { return 'glcStrip_' + mv; }
function glcWarm() {
  if (typeof mediaFetch === 'function') for (const mv in GLC_ART.moves) mediaFetch(glcStripKey(mv));
  bossVfxPrefetch(GLC_STORM_FX);
  for (const k of ['glc_push', 'glc_land0', 'glc_land1', 'glc_hoof0', 'glc_hoof1', 'glc_storm_tell', 'glc_storm_gust0', 'glc_storm_gust1']) mediaAudio(k);
}
// THE CHASE, SAID ONCE (ledger: "Tell the player what they have, where to go and why"): the first time she
// leaps to the ice, a line names the two gadgets that reach her there, in the player's own controls
function glcChaseHint(b) {
  if (!G.save || !G.save.flags || G.save.flags.glcChaseSaid) return;
  const a = G.save.abil || {};
  const jump = typeof ctlName === 'function' ? ctlName('JUMP') : 'JUMP';
  const claw = typeof grapUnlocked === 'function' && grapUnlocked() && typeof grapControlHint === 'function' ? grapControlHint() : null;
  let line = t(claw ? 'glc_chase_claw' : a.djump ? 'glc_chase_jets' : 'glc_chase');
  line = line.split('{JUMP}').join(jump).split('{GRAPPLE}').join(claw || '');
  G.toast(line);
  G.save.flags.glcChaseSaid = 1;
}
// PURIFIED, she keeps her nature: a unicorn that walks with the player on the floor of her arena — the
// purify strip as she rises (js/glaciere.js), then walk and run by the distance she covers, idle at rest
function glcPetStep(b, dt, settled, pd) {
  b.st = 'idle'; b.loco = null;
  const fl = glcSurfaces()[0];
  if (b.y + b.h < glcFloorY(b.cx()) - 2) {
    // a pet left on a perch by the end of the fight jumps down to the floor
    b.vy = (b.vy || 0) + GLC_G * dt; b.y += b.vy * dt;
    if (b.y + b.h >= glcFloorY(b.cx())) { b.y = glcFloorY(b.cx()) - b.h; b.vy = 0; playBuf('glc_land0', 0.5); }
    b.petWalk = false; return;
  }
  b.surf = fl; b.vy = 0;
  let mv = 0;
  if (settled && Math.abs(pd) > 150 && (b.pureT || 0) > 1.7) {
    const run = Math.abs(pd) > 360, v = run ? GLC_RUN_V * 0.8 : GLC_WALK_V * 0.8;
    mv = Math.sign(pd) * v; b.glcGaitKind = run ? 'run' : 'walk';
    const before = b.glcDist || 0; b.glcDist = before + v * dt;
    if (Math.floor(b.glcDist / 75) !== Math.floor(before / 75)) glcHoof(b, 0.35);
  }
  const [lo, hi] = glcRange(b, fl);
  b.x = clamp(b.cx() + mv * dt, lo, hi) - b.w / 2;
  b.y = glcFloorY(b.cx()) - b.h;
  b.petWalk = mv !== 0; b.vx = mv;
}
