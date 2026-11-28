// ===========================================================================
// THE WEBS (owner, 2026-11-28): "a spider that has webs as special powers.
// Reaching it will require me probably cutting through threads. I will be
// seeing threads across the screen. Needs to be hit to continue and go. On the
// floor, some remaining webs I should avoid standing on because it will give me
// stuck effect for a couple of seconds."
//
// Two things, one silk:
//   A THREAD strung between two anchors is SOLID to her: she cannot walk, jump
//   or fall through it. One blow parts it — it snaps back to its anchors (a
//   recorded rubber snap) and the way is open. Rooms: ['web', tx, ty, 'thread',
//   tx2, ty2]; at run time webThread(x1, y1, x2, y2, opts).
//   A FLOOR WEB lies on the ground. Standing in it HOLDS her: her feet are
//   caught for WEB.hold seconds (struggling — every attack or jump press — frees
//   her sooner); jumping over it is the way. Rooms: ['web', tx, ty, 'floor',
//   wTiles]; at run time webFloor(x, w, opts).
//
// Drawn as fine silk that catches the light faintly — a pale strand with a
// thinner bright core, so a thread reads across the screen on a phone — and
// nothing round any body. Hooked from this file only: loadRoom builds a room's
// webs, platRide (right after her own update) holds her and walls her, the
// swing's rubble check (rubbleHit) cuts a thread a blow meets, and the world
// pass draws them (drawGlimpse for the floor, drawParryTells for the threads,
// which hang in front of the bodies behind them). tests/webs.cjs.
// ===========================================================================
const WEB = {
  thick: 5,          // half-width of a thread as a wall to her body
  hold: 2.0,         // a floor web holds her this long...
  mash: 0.2,         // ...less this much for every attack or jump press
  regrab: 0.9,       // freed, she cannot be caught again for this long (time to step out)
  snap: 0.42,        // the parted halves recoil to their anchors
  bead: 46,          // a dew bead every this many px along a strand
};
G.webs = G.webs || [];
let WEB_ID = 0;
// an anchor: a point on a tile, pulled onto the ground or the roof if it is within a tile of either
function webAnchor(x, y) {
  if (typeof G === 'undefined' || !G.grid) return [x, y];
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE), g = G.grid;
  const solid = (r, c) => g[r] && (g[r][c] === '#' || g[r][c] === 'B');
  if (solid(ty, tx)) {
    // inside rock: come out to the face it is nearest (above, then below)
    if (!solid(ty - 1, tx)) return [x, ty * TILE];
    if (!solid(ty + 1, tx)) return [x, (ty + 1) * TILE];
    return [x, y];
  }
  if (solid(ty + 1, tx) || solid(ty + 2, tx)) return [x, typeof humGroundY === 'function' ? humGroundY(x, y) : (solid(ty + 1, tx) ? ty + 1 : ty + 2) * TILE];
  if (solid(ty - 1, tx)) return [x, ty * TILE];
  return [x, y];
}
// A THREAD. opts: { owner, onCut(w), hp (blows to part it, 1), silent, grow (seconds it takes to be strung),
//   guard(x, y): true where the strand is held (a spider's legs on her own line) and a blow there does not part it }
function webThread(x1, y1, x2, y2, opts) {
  opts = opts || {};
  const w = { id: ++WEB_ID, kind: 'thread', x1, y1, x2, y2, hp: opts.hp || 1, cut: 0, cutAt: 0.5, owner: opts.owner || null,
              onCut: opts.onCut || null, guard: opts.guard || null, grow: opts.grow || 0, age: 0, quiver: 0, side: 0, tag: opts.tag || null };
  G.webs.push(w);
  if (!opts.silent && typeof sfx === 'function') sfx('web_twang');
  return w;
}
// A FLOOR WEB over [x, x + w] on the ground. opts: { owner, life (seconds; none = it stays), fall (it comes down from y0 first) }
function webFloor(x, w, opts) {
  opts = opts || {};
  const cx = x + w / 2, gy = typeof humGroundY === 'function' ? humGroundY(cx) : (G.roomDef.h - 2) * TILE;
  const f = { id: ++WEB_ID, kind: 'floor', x, w, y: gy, owner: opts.owner || null, life: opts.life || 0, age: 0, fall: opts.fall || 0,
              y0: opts.y0 != null ? opts.y0 : gy, tag: opts.tag || null, gone: 0 };
  G.webs.push(f);
  return f;
}
function webLive(w) { return w && !w.cut && !w.gone && (w.kind !== 'thread' || w.age >= w.grow) && !(w.kind === 'floor' && w.fall > 0 && w.age < w.fall); }
function webClear(pred) { G.webs = (G.webs || []).filter(w => !(pred ? pred(w) : true)); if (!pred) G.webHold = null; }
function webThreads() { return (G.webs || []).filter(w => w.kind === 'thread' && webLive(w)); }
function webHeld() { return !!(G.webHold && G.webHold.t > 0); }
// how long she has been held in the web she is held in (WIDOWLOOM wraps her if it is too long)
function webHeldFor() { return G.webHold ? G.webHold.age : 0; }

// THE ROOM'S OWN SILK
function webFromRoom(def) {
  G.webs = []; G.webHold = null;
  if (!def || !def.ents || (typeof isHero === 'function' && isHero())) return;
  for (const e of def.ents) {
    if (e[0] !== 'web') continue;
    if (e[3] === 'thread') {
      const a = webAnchor(e[1] * TILE + TILE / 2, e[2] * TILE + TILE / 2), b = webAnchor(e[4] * TILE + TILE / 2, e[5] * TILE + TILE / 2);
      webThread(a[0], a[1], b[0], b[1], { silent: true, tag: 'room' });
    } else if (e[3] === 'floor') {
      webFloor(e[1] * TILE, Math.max(1, e[4] || 2) * TILE, { tag: 'room' });
    }
  }
}

// ---------------------------------------------------------------------------
// THE SEGMENT AND HER BODY
function webXAt(w, y) {   // the thread's x at height y (clamped to its span), or null if it is level
  const dy = w.y2 - w.y1;
  if (Math.abs(dy) < 1e-3) return null;
  const k = Math.max(0, Math.min(1, (y - w.y1) / dy));
  return w.x1 + (w.x2 - w.x1) * k;
}
function webSegBox(w, b, pad) {   // does the segment touch the box (grown by pad)?
  const x0 = b.x - pad, x1 = b.x + b.w + pad, y0 = b.y - pad, y1 = b.y + b.h + pad;
  // Liang-Barsky clip of the segment against the box
  let t0 = 0, t1 = 1; const dx = w.x2 - w.x1, dy = w.y2 - w.y1;
  const P = [-dx, dx, -dy, dy], Q = [w.x1 - x0, x1 - w.x1, w.y1 - y0, y1 - w.y1];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(P[i]) < 1e-9) { if (Q[i] < 0) return false; continue; }
    const r = Q[i] / P[i];
    if (P[i] < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return true;
}
// A THREAD IS A WALL: she stays on the side of it she was on. A steep thread stops her sideways; a
// shallow one (strung across, like a tripwire or a roof) stops her up and down.
function webWall(p) {
  for (const w of G.webs) {
    if (w.kind !== 'thread' || !webLive(w)) continue;
    const steep = Math.abs(w.y2 - w.y1) >= Math.abs(w.x2 - w.x1) * 0.45;
    const pcx = p.x + p.w / 2, pcy = p.y + p.h / 2;
    if (!webSegBox(w, p, WEB.thick)) {
      // remember the side while clear of it
      if (steep) { const xt = webXAt(w, pcy); if (xt != null) w.side = Math.sign(pcx - xt) || w.side; }
      else { const k = Math.abs(w.x2 - w.x1) > 1e-3 ? Math.max(0, Math.min(1, (pcx - w.x1) / (w.x2 - w.x1))) : 0; w.side = Math.sign(pcy - (w.y1 + (w.y2 - w.y1) * k)) || w.side; }
      continue;
    }
    w.quiver = Math.min(1, w.quiver + 0.5);
    if (steep) {
      // the thread's x across her height: she is put wholly on her side of it
      const xa = webXAt(w, p.y), xb = webXAt(w, p.y + p.h);
      const side = w.side || (Math.sign(pcx - (xa + xb) / 2) || 1);
      if (side > 0) { const edge = Math.max(xa, xb) + WEB.thick; if (p.x < edge) { p.x = edge; if (p.vx < 0) p.vx = 0; } }
      else { const edge = Math.min(xa, xb) - WEB.thick; if (p.x + p.w > edge) { p.x = edge - p.w; if (p.vx > 0) p.vx = 0; } }
      w.side = side;
    } else {
      const k = Math.abs(w.x2 - w.x1) > 1e-3 ? Math.max(0, Math.min(1, (pcx - w.x1) / (w.x2 - w.x1))) : 0;
      const yt = w.y1 + (w.y2 - w.y1) * k, side = w.side || (Math.sign(pcy - yt) || -1);
      if (side < 0) { if (p.y + p.h > yt - WEB.thick) { p.y = yt - WEB.thick - p.h; if (p.vy > 0) { p.vy = 0; p.on = true; } } }
      else if (p.y < yt + WEB.thick) { p.y = yt + WEB.thick; if (p.vy < 0) p.vy = 0; }
      w.side = side;
    }
  }
}
// A FLOOR WEB HOLDS HER FEET
function webFeet(p, dt) {
  const H = G.webHold;
  if (H) {
    H.age += dt;
    // struggling frees her sooner
    if ((typeof inP === 'function') && (inP('ATK') || inP('JUMP'))) { H.t -= WEB.mash; H.pulls = (H.pulls || 0) + 1; if (typeof sfx === 'function' && H.pulls % 2) sfx('web_creak'); }
    H.t -= dt;
    if (H.t > 0 && !p.dead && !H.web.gone) {
      p.x = H.x; p.y = H.y; p.vx = 0; p.vy = 0; p.on = true;
      return;
    }
    G.webHold = null; G.webFreeT = WEB.regrab;
    if (!p.dead) { p.vy = -260; p.on = false; }
    if (typeof sfx === 'function') sfx('web_snap');
    return;
  }
  if ((G.webFreeT || 0) > 0) { G.webFreeT -= dt; return; }
  if (!p.on || p.dead || (p.iT || 0) > 0.9) return;
  const fx = p.x + p.w / 2, fy = p.y + p.h;
  for (const w of G.webs) {
    if (w.kind !== 'floor' || !webLive(w)) continue;
    if (fx < w.x + 6 || fx > w.x + w.w - 6 || Math.abs(fy - w.y) > 14) continue;
    G.webHold = { web: w, t: WEB.hold, age: 0, x: p.x, y: p.y, pulls: 0 };
    p.vx = 0; p.swing = null;
    if (typeof sfx === 'function') sfx('web_creak');
    if (typeof burst === 'function') burst(fx, fy - 4, 6, '#dfe4ee', 90, 0.35, 120, 1.6, false);
    return;
  }
}
// A BLOW PARTS A THREAD (from the swing's own check: one thread per swing, like the rock)
function webCutBox(box) {
  let any = false;
  for (const w of G.webs) {
    if (w.kind !== 'thread' || !webLive(w)) continue;
    if (!webSegBox(w, box, 2)) continue;
    w.quiver = 1;
    if (w.guard) {
      // the point of the strand nearest the blow: held there, it does not part
      const dx = w.x2 - w.x1, dy = w.y2 - w.y1, L2 = dx * dx + dy * dy || 1, bx = box.x + box.w / 2, by = box.y + box.h / 2;
      const k = Math.max(0, Math.min(1, ((bx - w.x1) * dx + (by - w.y1) * dy) / L2));
      // (the highest point of the strand inside the blow decides: a blow that reaches above the held part parts it)
      const yTop = Math.max(Math.min(w.y1, w.y2), box.y), kk = Math.abs(dy) > 1e-3 ? Math.max(0, Math.min(1, (yTop - w.y1) / dy)) : k;
      if (w.guard(w.x1 + dx * kk, w.y1 + dy * kk)) { if (typeof sfx === 'function') sfx('web_creak'); any = true; continue; }
    }
    w.hp -= 1;
    if (w.hp > 0) { if (typeof sfx === 'function') sfx('web_creak'); any = true; continue; }
    webCut(w, box.x + box.w / 2, box.y + box.h / 2);
    any = true; break;
  }
  return any;
}
function webCut(w, x, y) {
  if (!w || w.cut) return;
  // where it parts: the point on the strand nearest the blow
  const dx = w.x2 - w.x1, dy = w.y2 - w.y1, L2 = dx * dx + dy * dy || 1;
  w.cutAt = Math.max(0.04, Math.min(0.96, ((x - w.x1) * dx + (y - w.y1) * dy) / L2));
  w.cut = 1e-3;
  if (typeof sfx === 'function') sfx('web_snap');
  if (typeof burst === 'function') burst(w.x1 + dx * w.cutAt, w.y1 + dy * w.cutAt, 7, '#e8ecf4', 160, 0.3, 60, 1.4, false);
  if (typeof w.onCut === 'function') { try { w.onCut(w); } catch (e) {} }
}
function webStep(dt) {
  for (const w of G.webs) {
    w.age += dt;
    if (w.quiver > 0) w.quiver = Math.max(0, w.quiver - dt * 2.2);
    if (w.cut) w.cut += dt;
    if (w.kind === 'floor' && w.life && w.age > w.life) w.gone = (w.gone || 0) + dt;
  }
  G.webs = G.webs.filter(w => !(w.cut > WEB.snap) && !(w.gone > 0.6));
}

// ---------------------------------------------------------------------------
// THE SILK, DRAWN. A strand is a pale line with a thinner, brighter core and
// dew beads: it catches the light faintly, and it is legible at a phone's size.
// It sags a little between its anchors and quivers when it is touched.
function webStrand(c, x1, y1, x2, y2, sag, q, t, alpha) {
  const mx = (x1 + x2) / 2 + Math.sin(t * 31) * q * 4, my = (y1 + y2) / 2 + sag + Math.cos(t * 27) * q * 3;
  c.globalAlpha = 0.5 * alpha; c.strokeStyle = '#c7ccd8'; c.lineWidth = 2.6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
  c.globalAlpha = 0.85 * alpha; c.strokeStyle = '#f2f5fb'; c.lineWidth = 1.1;
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
  const len = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(len / WEB.bead);
  c.fillStyle = '#ffffff'; c.globalAlpha = 0.55 * alpha;
  for (let i = 1; i < n; i++) {
    const k = i / n, u = 1 - k;
    const bx = u * u * x1 + 2 * u * k * mx + k * k * x2, by = u * u * y1 + 2 * u * k * my + k * k * y2;
    c.beginPath(); c.arc(bx, by, 1.3, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
}
function drawWebThreads(c) {
  if (!G.webs || !G.webs.length) return;
  const t = (typeof G.time === 'number' ? G.time : performance.now() / 1000);
  c.save();
  for (const w of G.webs) {
    if (w.kind !== 'thread') continue;
    const sag = Math.min(18, Math.hypot(w.x2 - w.x1, w.y2 - w.y1) * 0.03) * (Math.abs(w.y2 - w.y1) > Math.abs(w.x2 - w.x1) ? 0.3 : 1);
    if (!w.cut) {
      // being strung: it runs out from its first anchor
      const g = w.grow > 0 ? Math.min(1, w.age / w.grow) : 1;
      webStrand(c, w.x1, w.y1, w.x1 + (w.x2 - w.x1) * g, w.y1 + (w.y2 - w.y1) * g, sag * g, w.quiver, t, g < 1 ? 0.75 : 1);
      continue;
    }
    // PARTED: each half recoils to its own anchor, curling as it goes
    const k = Math.min(1, w.cut / WEB.snap), e = 1 - (1 - k) * (1 - k);
    const cx = w.x1 + (w.x2 - w.x1) * w.cutAt, cy = w.y1 + (w.y2 - w.y1) * w.cutAt;
    const ax = cx + (w.x1 - cx) * e, ay = cy + (w.y1 - cy) * e, bx = cx + (w.x2 - cx) * e, by = cy + (w.y2 - cy) * e;
    webStrand(c, w.x1, w.y1, ax, ay + 10 * (1 - e), 6 * (1 - e), 1 - k, t, 1 - k * 0.7);
    webStrand(c, w.x2, w.y2, bx, by + 10 * (1 - e), 6 * (1 - e), 1 - k, t, 1 - k * 0.7);
  }
  c.restore();
}
function drawWebFloors(c) {
  if (!G.webs || !G.webs.length) return;
  const t = (typeof G.time === 'number' ? G.time : performance.now() / 1000), H = G.webHold;
  c.save();
  for (const w of G.webs) {
    if (w.kind !== 'floor') continue;
    let a = w.gone ? Math.max(0, 1 - w.gone / 0.6) : 1;
    // falling: the sheet comes down from above, opening as it falls
    let y = w.y, spread = 1;
    if (w.fall > 0 && w.age < w.fall) { const k = w.age / w.fall; y = w.y0 + (w.y - w.y0) * k * k; spread = 0.45 + 0.55 * k; a *= 0.85; }
    const cx = w.x + w.w / 2, half = w.w / 2 * spread;
    const held = H && H.web === w, hx = held ? player.x + player.w / 2 : 0, hy = held ? player.y + player.h - 6 : 0;
    const gy = (x) => (w.fall > 0 && w.age < w.fall) ? y : (typeof humGroundY === 'function' ? humGroundY(x, w.y) : w.y);
    // the sheet: strands criss-crossed between pegs along the ground, lifted a hair at their middles
    const n = Math.max(3, Math.round(w.w / 22));
    for (let i = 0; i < n; i++) {
      const x0 = cx - half + (2 * half) * i / n, x1 = cx - half + (2 * half) * (i + 1) / n;
      webStrand(c, x0, gy(x0) - 1, x1, gy(x1) - 1, -3, 0, t, a * 0.9);
      if (i % 2 === 0) { const xm = (x0 + x1) / 2; webStrand(c, x0, gy(x0) - 1, x1 + (x1 - x0) * 0.6, gy(x1) - 9, -2, 0, t, a * 0.6); webStrand(c, xm, gy(xm) - 8, x1, gy(x1) - 1, 1, 0, t, a * 0.55); }
    }
    // holding her: the silk stretches up to her feet
    if (held) for (const dx of [-10, -3, 4, 11]) webStrand(c, hx + dx * 2.2, gy(hx + dx * 2.2) - 1, hx + dx * 0.5, hy, 2, 0.3 + 0.4 * Math.abs(Math.sin(t * 9)), t, 0.9);
  }
  c.restore();
}

// ---------------------------------------------------------------------------
// THE HOOKS (no shared file edited: each wraps a function the game already calls)
(function webHook() {
  const lr = loadRoom;
  loadRoom = function (id) { const r = lr.apply(this, arguments); try { webFromRoom(G.roomDef || ROOMS[id]); } catch (e) {} return r; };
  // a room's ['web', ...] row is ours: never a static
  const ss = spawnStatic;
  spawnStatic = function (type) { if (type === 'web') return; return ss.apply(this, arguments); };
  const pr = platRide;
  platRide = function (p) {
    const r = pr.apply(this, arguments);
    if (p === player && G.webs && G.state === 'PLAY' && !(typeof isHero === 'function' && isHero())) {
      const dt = typeof SIM_STEP !== 'undefined' ? SIM_STEP : 1 / 60;
      webStep(G.webDt || dt); webWall(p); webFeet(p, G.webDt || dt);
    }
    return r;
  };
  const rh = rubbleHit;
  rubbleHit = function (box) { const a = rh.apply(this, arguments); const b = G.webs && G.webs.length ? webCutBox(box) : false; return a || b; };
  const dg = drawGlimpse;
  drawGlimpse = function (c) { const r = dg.apply(this, arguments); drawWebFloors(c); return r; };
  const dp = drawParryTells;
  drawParryTells = function (c) { const r = dp.apply(this, arguments); drawWebThreads(c); return r; };
  // the step's own dt: update() is called with it, and the hooks above run inside it
  const up = update;
  update = function (dt) { G.webDt = dt; return up.apply(this, arguments); };
})();

TEXT_LAYERS.push({
  en: { web_held: 'Caught in the web — struggle free' },
  ar: { web_held: 'عالقة في الشبكة — تخلّصي منها' },
  tr: { web_held: 'Ağa takıldın — çırpınıp kurtul' },
  zh: { web_held: '被网缠住了——挣脱它' },
  ru: { web_held: 'Попалась в паутину — вырывайся' },
});
