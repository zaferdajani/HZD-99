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
  snap: 0.6,         // the parted halves recoil to their anchors, curling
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
    // inside rock: come out to the face it is nearest (above, then below; a cave's roof is
    // carved at a different height in every column, so look a few rows)
    for (let k = 1; k < 9; k++) {
      if (ty - k >= 0 && !solid(ty - k, tx) && solid(ty - k + 1, tx) && ty > g.length / 2) return [x, (ty - k + 1) * TILE];
      if (g[ty + k] && !solid(ty + k, tx)) return [x, (ty + k) * TILE];
      if (ty - k >= 0 && !solid(ty - k, tx)) return [x, (ty - k + 1) * TILE];
    }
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
              onCut: opts.onCut || null, guard: opts.guard || null, grow: opts.grow || 0, age: 0, quiver: 0, side: 0, tag: opts.tag || null,
              // how it is drawn: `cable` fibres twisted into one line (a strung thread is a cable of three),
              // `nodraw` for a wall that is drawn as something else (the orb-weaver's wheel)
              cable: opts.cable || 0, nodraw: !!opts.nodraw, seed: (WEB_ID * 37) % 101 };
  G.webs.push(w);
  if (!opts.silent && typeof sfx === 'function') sfx('web_twang');
  return w;
}
// AN ORB WEB, the wheel an orb-weaver hangs across the way (js/hum-spiders.js holds its walls and
// moorings): drawn here, behind the bodies. { hx, hy, rx, ry } its hub and radii; `pull` 0..1 the
// spider drawing it taut; `fallT` once it has torn loose (it falls and becomes a web on the floor)
function webOrb(hx, hy, rx, ry, opts) {
  opts = opts || {};
  const o = { id: ++WEB_ID, kind: 'orb', hx, hy, rx, ry, owner: opts.owner || null, seed: opts.seed != null ? opts.seed : WEB_ID * 13,
              age: 0, quiver: 0, pull: 0, fallT: 0, floorY: null, tag: opts.tag || 'orb', gone: 0 };
  G.webs.push(o);
  return o;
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
      webThread(a[0], a[1], b[0], b[1], { silent: true, tag: 'room', cable: 3 });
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
    // a torn-loose wheel falls for 0.6 s and lies on the floor as a web there
    if (w.kind === 'orb' && w.fallT > 0 && !w.gone) {
      w.fallT += dt;
      if (w.fallT > 0.6) {
        w.gone = 1;
        const life = typeof HSP !== 'undefined' ? HSP.orb.fallLife : 9;
        const f = webFloor(w.hx - w.rx - 24, w.rx * 2 + 48, { life, tag: 'orbfall', owner: w.owner });
        f.fromOrb = 1;
      }
    }
  }
  G.webs = G.webs.filter(w => !(w.cut > WEB.snap) && !(w.gone > 0.6) && !(w.kind === 'orb' && w.gone));
}

// ---------------------------------------------------------------------------
// THE SILK, DRAWN (owner, 2026-11-29: "Make sure the webs are well made. They shouldn't be
// cartoonish. It's a 3D work, so they should look more like Silk from Silksong, but forming webs
// and threads"). A strand is FINE FIBRE, not a line: a slightly translucent pale body, a thin
// bright core inside it, and a soft sheen that slides along it as it sways. It hangs in a
// catenary between its anchors (sagging with gravity), sways slowly across its length and
// quivers when touched. A strung thread is a CABLE of three fibres twisted round each other;
// where a strand meets rock it fans out into an ATTACHMENT DISC; DEW sits on it in beads that
// each hold a tiny highlight. A cut strand RECOILS to its anchors and CURLS. The wheel an orb-
// weaver spins is radials and a sagging sticky spiral, torn here and there; the floor's webs are
// SHEETS of tangled silk on a milky film. All of it fills and strokes at fixed widths that read
// on a phone, and none of it is a light round a body.
// ---------------------------------------------------------------------------
const WEB_SILK = { body: '198,205,218', fibre: '221,226,235', core: '247,249,252', dew: '222,229,240' };
function webRand(seed) { let s = ((seed * 2654435761) ^ 0x5bd1e995) >>> 0; return () => ((s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9) >>> 0) % 10007) / 10007; }
// the points of a strand: a catenary's sag along gravity, a slow sway across it, a quiver
function webSilkPts(x1, y1, x2, y2, sag, q, t, seed, n) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  const N = n || Math.max(6, Math.min(34, Math.round(len / 16)));
  const sw = Math.min(1, len / 260) * (1.5 + (q || 0) * 5), ph = (seed || 0) * 0.71;
  const pts = new Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const u = i / N, b = 4 * u * (1 - u);
    const off = (Math.sin(t * 1.1 + ph + u * 2.2) * sw + Math.sin(t * 29 + u * 11 + ph) * (q || 0) * 3.2) * b;
    pts[i] = [x1 + dx * u + nx * off, y1 + dy * u + ny * off + (sag || 0) * b];
  }
  return pts;
}
function webPath(c, pts, i0, i1) {
  i0 = i0 || 0; i1 = i1 == null ? pts.length - 1 : i1;
  c.beginPath(); c.moveTo(pts[i0][0], pts[i0][1]);
  for (let i = i0 + 1; i < i1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  c.lineTo(pts[i1][0], pts[i1][1]);
}
function webAt(pts, u) {
  const f = clamp(u, 0, 1) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), k = f - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
}
// THE LAYERS OF ONE STRAND, from its points. o: { w (thickness), cable (fibres), seed, sheen, dew, t }
function webDrawPts(c, pts, alpha, o) {
  if (!(alpha > 0.01) || pts.length < 2) return;
  o = o || {};
  const w = o.w || 1, N = pts.length - 1, t = o.t || 0, seed = o.seed || 0;
  c.lineCap = 'round'; c.lineJoin = 'round';
  // the translucent body
  c.strokeStyle = 'rgba(' + WEB_SILK.body + ',' + (0.16 * alpha).toFixed(3) + ')'; c.lineWidth = 3.6 * w;
  webPath(c, pts); c.stroke();
  // the fibres: a cable is two or three twisted round each other
  const F = o.cable || 1;
  c.strokeStyle = 'rgba(' + WEB_SILK.fibre + ',' + ((F > 1 ? 0.4 : 0.5) * alpha).toFixed(3) + ')';
  if (F > 1) {
    const L = Math.hypot(pts[N][0] - pts[0][0], pts[N][1] - pts[0][1]) || 1;
    const nx = -(pts[N][1] - pts[0][1]) / L, ny = (pts[N][0] - pts[0][0]) / L, turns = L / 10;
    c.lineWidth = 0.85 * w;
    for (let k = 0; k < F; k++) {
      const ph = k * Math.PI * 2 / F, q = pts.map((p, i) => { const u = i / N, a = Math.sin(u * turns + ph + seed) * 0.5 * w * Math.min(1, 8 * u * (1 - u) + 0.15); return [p[0] + nx * a, p[1] + ny * a]; });
      webPath(c, q); c.stroke();
    }
  } else { c.lineWidth = 1.15 * w; webPath(c, pts); c.stroke(); }
  // the bright core
  c.strokeStyle = 'rgba(' + WEB_SILK.core + ',' + (0.8 * alpha).toFixed(3) + ')'; c.lineWidth = 0.5 * w;
  webPath(c, pts); c.stroke();
  // the sheen: a soft brighter run that slides along the strand
  if (o.sheen !== 0 && N >= 4) {
    const u0 = ((t * 0.17 + seed * 0.377) % 1.5) - 0.25, half = 0.1;
    const i0 = Math.max(0, Math.floor((u0 - half) * N)), i1 = Math.min(N, Math.ceil((u0 + half) * N));
    if (i1 - i0 >= 2) {
      c.strokeStyle = 'rgba(255,255,255,' + (0.26 * alpha).toFixed(3) + ')'; c.lineWidth = 1.9 * w; webPath(c, pts, i0, i1); c.stroke();
      const j0 = Math.max(i0, Math.floor(u0 * N) - 1), j1 = Math.min(i1, j0 + 2);
      if (j1 > j0) { c.strokeStyle = 'rgba(255,255,255,' + (0.5 * alpha).toFixed(3) + ')'; c.lineWidth = 1.0 * w; webPath(c, pts, j0, j1); c.stroke(); }
    }
  }
  // dew: beads at no regular pitch, each with its own pinpoint of light
  if (o.dew !== 0) {
    const R = webRand(seed * 7 + 11), L = Math.hypot(pts[N][0] - pts[0][0], pts[N][1] - pts[0][1]), n = Math.floor(L / 34);
    for (let k = 0; k < n; k++) {
      const u = 0.06 + R() * 0.88, r = (0.8 + R() * 1.1) * w, p = webAt(pts, u);
      c.fillStyle = 'rgba(' + WEB_SILK.dew + ',' + (0.42 * alpha).toFixed(3) + ')';
      c.beginPath(); c.ellipse(p[0], p[1] + r * 0.25, r, r * 1.15, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,' + (0.85 * alpha).toFixed(3) + ')';
      c.beginPath(); c.arc(p[0] - r * 0.35, p[1] - r * 0.2, Math.max(0.45, r * 0.32), 0, 7); c.fill();
    }
  }
}
// THE ATTACHMENT DISC: where a strand meets rock its fibres fan out over the surface and are
// cemented there (a little milky patch, the fibres spread like the ribs of a fan)
function webDisc(c, p, toward, w, alpha, seed) {
  const dx = p[0] - toward[0], dy = p[1] - toward[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  const px = -uy, py = ux, R = webRand(seed * 13 + 5), m = [p[0] - ux * 6 * w, p[1] - uy * 6 * w];
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(' + WEB_SILK.fibre + ',' + (0.3 * alpha).toFixed(3) + ')'; c.lineWidth = 0.6 * w;
  c.beginPath();
  for (let k = 0; k < 7; k++) {
    const o = (k / 6 - 0.5) * 2 * (3 + R() * 3.5) * w;
    c.moveTo(m[0], m[1]); c.quadraticCurveTo(m[0] + ux * 5 * w + px * o * 0.3, m[1] + uy * 5 * w + py * o * 0.3, p[0] + px * o + ux * 1.5, p[1] + py * o + uy * 1.5);
  }
  c.stroke();
  c.fillStyle = 'rgba(' + WEB_SILK.body + ',' + (0.14 * alpha).toFixed(3) + ')';
  c.beginPath(); c.ellipse(p[0] + ux * 1.2, p[1] + uy * 1.2, 7 * w, 2 * w, Math.atan2(py, px), 0, 7); c.fill();
}
// ONE STRAND between two points (the signature every caller uses; `o` optional):
//   sag  px it bellies along gravity at its middle   q  how hard it quivers (0..1)
//   o: { w, cable, seed, sheen, dew, discs: 1 both ends | 'a' the first end only }
function webStrand(c, x1, y1, x2, y2, sag, q, t, alpha, o) {
  o = o || {};
  const pts = webSilkPts(x1, y1, x2, y2, sag, q, t, o.seed || 0);
  c.save();
  webDrawPts(c, pts, alpha, { w: o.w || 1, cable: o.cable, seed: o.seed, sheen: o.sheen, dew: o.dew, t });
  if (o.discs) { webDisc(c, pts[0], pts[1], o.w || 1, alpha, o.seed || 0); if (o.discs !== 'a') webDisc(c, pts[pts.length - 1], pts[pts.length - 2], o.w || 1, alpha, (o.seed || 0) + 3); }
  c.restore();
}
// A PARTED HALF: it springs back toward its anchor, its free end curling up as it goes
function webCurl(c, ax, ay, bx, by, k, t, alpha, o) {
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, e = 1 - (1 - k) * (1 - k);
  const len = L * (1 - e * 0.82), N = Math.max(6, Math.min(18, Math.round(len / 12)));
  let a = Math.atan2(dy, dx), x = ax, y = ay;
  const turn = ((o && o.seed) || 0) % 2 ? 1 : -1, pts = [[x, y]];
  for (let i = 1; i <= N; i++) {
    const u = i / N;
    a += turn * (0.05 + e * 3.4 * u * u) / N * 2.2;
    x += Math.cos(a) * len / N; y += Math.sin(a) * len / N + u * u * 10 * e / N * 3;
    pts.push([x, y]);
  }
  webDrawPts(c, pts, alpha, { w: (o && o.w) || 1, cable: (o && o.cable) || 1, seed: o && o.seed, sheen: 0, dew: 0, t });
}
function drawWebThreads(c) {
  if (!G.webs || !G.webs.length) return;
  const t = simNow();
  c.save();
  for (const w of G.webs) {
    if (w.kind !== 'thread' || w.nodraw) continue;
    const L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
    const sag = Math.min(18, L * 0.03) * (Math.abs(w.y2 - w.y1) > Math.abs(w.x2 - w.x1) ? 0.3 : 1);
    const o = { w: w.cable >= 3 ? 0.85 : 0.8, cable: w.cable || 2, seed: w.seed || (w.id % 97), discs: 1 };
    if (!w.cut) {
      // being strung: it runs out from its first anchor
      const g = w.grow > 0 ? Math.min(1, w.age / w.grow) : 1;
      if (g < 1) o.discs = 'a';
      const ex = w.x1 + (w.x2 - w.x1) * g, ey = w.y1 + (w.y2 - w.y1) * g, al = g < 1 ? 0.8 : 1;
      // the silk from the generated strand plate laid along it (the twisted cable for a strung thread),
      // a fine bright core over it so the line that is a wall still reads on a phone
      const pts = webSilkPts(w.x1, w.y1, ex, ey, sag * g, w.quiver, t, o.seed);
      if (webArtPts(c, pts, w.cable >= 3 ? 1 : 0, w.cable >= 3 ? 7 : 4.5, al)) {
        webDrawPts(c, pts, al * 0.45, { w: 0.5, cable: 1, seed: o.seed, sheen: 1, dew: 0, t });
        webDisc(c, pts[0], pts[1], 0.6, al * 0.7, o.seed); if (g >= 1) webDisc(c, pts[pts.length - 1], pts[pts.length - 2], 0.6, al * 0.7, o.seed + 3);
      } else webStrand(c, w.x1, w.y1, ex, ey, sag * g, w.quiver, t, al, o);
      continue;
    }
    // PARTED: each half recoils to its own anchor, curling as it goes
    const k = Math.min(1, w.cut / WEB.snap);
    const cx = w.x1 + (w.x2 - w.x1) * w.cutAt, cy = w.y1 + (w.y2 - w.y1) * w.cutAt, a = 1 - k * 0.75;
    webCurl(c, w.x1, w.y1, cx, cy, k, t, a, { w: o.w, cable: o.cable, seed: o.seed });
    webCurl(c, w.x2, w.y2, cx, cy, k, t, a, { w: o.w, cable: o.cable, seed: o.seed + 1 });
    webDisc(c, [w.x1, w.y1], [cx, cy], o.w, a, o.seed); webDisc(c, [w.x2, w.y2], [cx, cy], o.w, a, o.seed + 3);
  }
  c.restore();
}
// THE GENERATED SILK (js/media.js `hsc_*`, tools/spidercave-art.cjs from the Higgsfield masters):
// once a plate is in it draws the silk; the code-drawn strands remain the fallback
function webArt(k) { if (typeof MEDIA_IMG === 'undefined') return null; const im = MEDIA_IMG['hsc_' + k]; return im && im.naturalWidth ? im : null; }
// a straightened strand of the plate (row 0 fine, 1 the twisted cable, 2 dewy) laid along points
function webArtPts(c, pts, row, thick, alpha) {
  const im = webArt('strand'); if (!im) return false;
  const rh = im.height / 3, sc = thick / rh;
  let acc = 0;
  c.save(); c.globalAlpha *= alpha;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    if (L < 0.3) continue;
    const sw = Math.min(im.width - 2, L / sc);
    const sx = (acc / sc) % Math.max(1, im.width - sw - 2);
    c.save(); c.translate(a[0], a[1]); c.rotate(Math.atan2(dy, dx));
    c.drawImage(im, sx, row * rh, sw, rh, 0, -thick / 2, L + 0.7, thick);
    c.restore(); acc += L;
  }
  c.restore();
  return true;
}
// THE WHEEL from the orb plate, fitted to its bounds (the hub of the picture on the hub); it sways,
// draws taut as the spider plucks, and torn loose it drops and crumples
const WEB_ORB_HUB = [0.48, 0.415], WEB_ORB_SPAN = [0.92, 0.9];
function webOrbArt(c, o, t, im) {
  const sway = Math.sin(t * 0.9 + (o.seed || 0)) * 1.6 + Math.sin(t * 27) * (o.quiver || 0) * 3, pull = o.pull || 0;
  const fk = o.fallT > 0 ? clamp(o.fallT / 0.6, 0, 1) : 0;
  const sx = 2 * o.rx / (im.width * WEB_ORB_SPAN[0]) * (1 - pull * 0.04), sy = 2 * o.ry / (im.height * WEB_ORB_SPAN[1]) * (1 - pull * 0.04) * (1 - fk * 0.65);
  const hy = o.hy + (fk ? fk * fk * (o.floorY - o.hy) * 0.85 : 0);
  // (the plate halved step by step to about twice the size it is drawn, once: a single 1024 -> 150
  // squeeze leaves only the dew sparkling and loses the threads between)
  const want = Math.max(64, 2 * o.ry / WEB_ORB_SPAN[1] * 2);
  if (!o._mip || o._mipFor !== im || Math.abs(o._mip.height - want) > want * 0.6) {
    let cv = im, w = im.width, h = im.height;
    while (h / 2 >= want) { const n = document.createElement('canvas'); n.width = Math.round(w / 2); n.height = Math.round(h / 2); const x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, n.width, n.height); cv = n; w = n.width; h = n.height; }
    // ...and the threads given back the body the squeeze took: a soft copy of the silk added over it
    const n = document.createElement('canvas'); n.width = w; n.height = h; const x = n.getContext('2d');
    x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'lighter';
    try { x.filter = 'blur(1px)'; } catch (e) {} x.globalAlpha = 0.9; x.drawImage(cv, 0, 0); x.drawImage(cv, 0, 0);
    o._mip = n; o._mipFor = im;
  }
  const M = o._mip, k = im.width / M.width;
  c.save(); c.globalAlpha *= 1 - fk * 0.3;
  c.translate(o.hx + sway, hy); c.scale(sx * k, sy * k);
  c.drawImage(M, -M.width * WEB_ORB_HUB[0], -M.height * WEB_ORB_HUB[1]);
  c.restore();
}
// AN ORB WEB: radials from the hub out to an irregular frame, and the sticky spiral round them,
// sagging between the radials, torn in a sector or two. Used for the orb-weaver's wheel and, faded,
// in the cave's backdrop (js/spider-cave.js). o: { hx, hy, rx, ry, seed, pull, quiver, fallT, floorY }
function webOrbDraw(c, o, t, alpha, opt) {
  opt = opt || {};
  const R = webRand(o.seed || 1), N = opt.radials || 21, K = opt.rings || 17;
  const sway = Math.sin(t * 0.9 + (o.seed || 0)) * 1.6 + Math.sin(t * 27) * (o.quiver || 0) * 3, pull = o.pull || 0;
  const hx = o.hx + sway, hy = o.hy, rx = o.rx * (1 - pull * 0.05), ry = o.ry * (1 - pull * 0.05);
  const fk = o.fallT > 0 ? clamp(o.fallT / 0.6, 0, 1) : 0, drop = fk ? (o.floorY - hy) : 0;
  const ang = [], rim = [];
  for (let i = 0; i < N; i++) { ang.push(-Math.PI / 2 + Math.PI * 2 * i / N + (R() - 0.5) * 0.2); rim.push(0.88 + R() * 0.16); }
  const P = (i, r) => {
    const fi = ((i % N) + N) % N, i0 = Math.floor(fi), fr = fi - i0, a0 = ang[i0], a1 = ang[(i0 + 1) % N] + (i0 + 1 >= N ? Math.PI * 2 : 0), a = a0 + (a1 - a0) * fr;
    let x = hx + Math.cos(a) * rx * r, y = hy + Math.sin(a) * ry * r + Math.max(0, Math.sin(a)) * r * 5 * (1 - pull);
    if (fk) { const sink = fk * fk * drop * (0.75 + 0.25 * r); y = Math.min(o.floorY - 2 - (1 - r) * 10 * (1 - fk), y + sink); x = hx + (x - hx) * (1 - fk * 0.35); }
    return [x, y];
  };
  // which sectors are torn (the spiral is gone there for its outer rings), and the broken radial
  const torn = {}; for (let i = 0; i < N; i++) if (R() < (opt.torn != null ? opt.torn : 0.16)) torn[i] = 0.3 + R() * 0.5;
  const broken = Math.floor(R() * N);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  const layer = (wid, col, a) => { c.strokeStyle = 'rgba(' + col + ',' + (a * alpha).toFixed(3) + ')'; c.lineWidth = wid; c.stroke(); };
  // the frame and the radials
  c.beginPath();
  for (let i = 0; i <= N; i++) { const p = P(i, rim[i % N]); if (i) { const q = P(i - 0.5, rim[(i - 1) % N] * 0.97); c.quadraticCurveTo(q[0], q[1], p[0], p[1]); } else c.moveTo(p[0], p[1]); }
  for (let i = 0; i < N; i++) {
    const p0 = P(i, 0.05), p1 = P(i, i === broken ? rim[i] * 0.62 : rim[i]);
    c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]);
  }
  layer(1.6 * (opt.w || 1), WEB_SILK.body, 0.12); layer(0.75 * (opt.w || 1), WEB_SILK.fibre, 0.4); layer(0.35 * (opt.w || 1), WEB_SILK.core, 0.55);
  // the broken radial's loose end, curled
  if (!fk) { const p = P(broken, rim[broken] * 0.62); webCurl(c, p[0], p[1], p[0] + Math.cos(ang[broken] + 1.2) * 18, p[1] + 16, 0.6, t, alpha * 0.8, { w: 0.6, seed: o.seed }); }
  // the sticky spiral: ring after ring, each run between two radials bellying in toward the hub
  const sheenI = ((t * 1.6 + (o.seed || 0)) % N + N) % N;
  const spiral = (filter) => {
    c.beginPath();
    for (let k = 0; k < K; k++) {
      const r0 = 0.17 + (k / (K - 1)) * 0.7;
      for (let i = 0; i < N; i++) {
        if (torn[i] != null && r0 > torn[i]) continue;
        if (filter && !filter(i)) continue;
        const rr = r0 + (i / N) * (0.7 / (K - 1));                // a spiral, not rings
        const ja = 1 + (tnoise(k * 37 + i, (o.seed || 1) + 5) - 0.5) * 0.05, jb = 1 + (tnoise(k * 37 + i + 1, (o.seed || 1) + 5) - 0.5) * 0.05;
        const a = P(i, Math.min(rr * ja, rim[i] * 0.96)), b = P(i + 1, Math.min((rr + 0.7 / (K - 1) / N) * jb, rim[(i + 1) % N] * 0.96)), m = P(i + 0.5, Math.min(rr, 0.96) * 0.93);
        c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]);
      }
    }
  };
  spiral(null); layer(1.6 * (opt.w || 1), WEB_SILK.body, 0.1); layer(0.8 * (opt.w || 1), WEB_SILK.fibre, 0.55); layer(0.3 * (opt.w || 1), WEB_SILK.core, 0.5);
  // the sheen running round the wheel as it sways
  spiral((i) => Math.abs(((i - sheenI + N * 1.5) % N) - N / 2) > N / 2 - 1.6); layer(1.3 * (opt.w || 1), '255,255,255', 0.28);
  // the hub: a small dense tangle
  c.beginPath();
  for (let k = 0; k < 4; k++) { const r = (2.5 + k * 2.2) / ry; for (let i = 0; i <= N; i += 2) { const p = P(i + k * 0.4, r * (0.8 + R() * 0.4)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } }
  layer(0.8, WEB_SILK.fibre, 0.4);
  // dew on the spiral
  if (opt.dew !== 0) {
    for (let k = 0; k < 18; k++) {
      const i = Math.floor(R() * N), r = 0.25 + R() * 0.6;
      if (torn[i] != null && r > torn[i]) continue;
      const p = P(i + 0.5, r * 0.97), d = 0.8 + R() * 1.0;
      c.fillStyle = 'rgba(' + WEB_SILK.dew + ',' + (0.4 * alpha).toFixed(3) + ')'; c.beginPath(); c.ellipse(p[0], p[1] + 0.3, d, d * 1.15, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,' + (0.8 * alpha).toFixed(3) + ')'; c.beginPath(); c.arc(p[0] - d * 0.35, p[1] - d * 0.2, Math.max(0.45, d * 0.3), 0, 7); c.fill();
    }
  }
  c.restore();
}
// A SHEET OF SILK ON THE FLOOR: a milky film rising a little at its middle and a tangle of fine
// strands through it, guyed down at its ends. Its still picture is baked once (it does not move);
// what holds her is drawn live.
function webSheetBake(w) {
  const x0 = w.x - 22, x1 = w.x + w.w + 22, gy = (x) => (typeof humGroundY === 'function' ? humGroundY(x, w.y) : w.y);
  let top = Infinity, bot = -Infinity;
  for (let x = x0; x <= x1; x += 8) { const y = gy(x); top = Math.min(top, y); bot = Math.max(bot, y); }
  const pad = 26, cv = document.createElement('canvas');
  cv.width = Math.ceil(x1 - x0); cv.height = Math.ceil(bot - top + pad + 6);
  const x = cv.getContext('2d'); x.translate(-x0, -(top - pad));
  const R = webRand(w.id * 7 + 3), ga = w.x, gb = w.x + w.w, mh = (xx) => 3 + 9 * Math.sin(Math.PI * clamp((xx - ga) / w.w, 0, 1));
  // the film
  x.fillStyle = 'rgba(' + WEB_SILK.body + ',0.11)';
  x.beginPath(); x.moveTo(ga, gy(ga));
  for (let k = 0; k <= 12; k++) { const xx = ga + w.w * k / 12; x.lineTo(xx, gy(xx) - mh(xx) * (0.8 + 0.3 * R())); }
  x.lineTo(gb, gy(gb)); x.closePath(); x.fill();
  // the tangle
  const n = Math.max(7, Math.round(w.w / 6));
  for (let i = 0; i < n; i++) {
    const xa = ga + R() * w.w, xb = clamp(xa + (R() - 0.5) * w.w * 0.8, ga, gb);
    const ya = gy(xa) - R() * mh(xa), yb = gy(xb) - R() * mh(xb);
    webDrawPts(x, webSilkPts(xa, ya, xb, yb, (R() - 0.3) * 3, 0, 0, i), 0.62, { w: 0.55, sheen: 0, dew: R() < 0.25 ? 1 : 0, seed: i });
  }
  // the guy lines at its ends, cemented to the floor
  for (const [ea, eb] of [[ga - 16, ga + 6], [gb + 16, gb - 6]]) {
    const pts = webSilkPts(ea, gy(ea), eb, gy(eb) - mh(eb) * 0.8, 0, 0, 0, 3);
    webDrawPts(x, pts, 0.7, { w: 0.7, sheen: 0, dew: 0 }); webDisc(x, pts[0], pts[1], 0.6, 0.7, w.id);
  }
  w._cv = cv; w._cx = x0; w._cy = top - pad;
}
function drawWebFloors(c) {
  if (!G.webs || !G.webs.length) return;
  const t = simNow(), H = G.webHold;
  c.save();
  // the wheels first, behind everything
  const orbIm = webArt('orb');
  for (const w of G.webs) if (w.kind === 'orb' && !w.gone) { if (orbIm) webOrbArt(c, w, t, orbIm); else webOrbDraw(c, w, t, 1); }
  for (const w of G.webs) {
    if (w.kind !== 'floor') continue;
    let a = w.gone ? Math.max(0, 1 - w.gone / 0.6) : 1;
    const falling = w.fall > 0 && w.age < w.fall;
    const held = H && H.web === w, hx = held ? player.x + player.w / 2 : 0, hy = held ? player.y + player.h - 6 : 0;
    const gy = (x) => (typeof humGroundY === 'function' ? humGroundY(x, w.y) : w.y);
    if (falling) {
      // falling: the sheet comes down from above, opening as it falls (a few long strands, live)
      const k = w.age / w.fall, y = w.y0 + (w.y - w.y0) * k * k, half = w.w / 2 * (0.45 + 0.55 * k), cx = w.x + w.w / 2;
      for (let i = 0; i < 5; i++) { const x0 = cx - half + 2 * half * i / 5, x1 = x0 + 2 * half / 5 * 1.6; webStrand(c, x0, y + (i % 2) * 6, Math.min(cx + half, x1), y + ((i + 1) % 2) * 6, 4, 0.4, t, 0.8 * a, { w: 0.7, seed: i, dew: 0, cable: 1 }); }
      continue;
    }
    const sh = webArt((w.id % 2) ? 'sheet_a' : 'sheet_b');
    if (sh) {
      // the sheet plate's tangle, baked once per web into a low mound of silk with soft edges, laid
      // on the ground across the web's width (the code tangle under it keeps its shape on the floor)
      if (!w._art || w._artFor !== sh) {
        const dw = Math.round(w.w + 40), dh = Math.round(dw * 0.3), cv = document.createElement('canvas'); cv.width = dw; cv.height = dh;
        const x = cv.getContext('2d'), y0 = sh.height * 0.4, sH = sh.height * 0.42;
        if (w.id % 3 === 0) { x.translate(dw, 0); x.scale(-1, 1); }
        x.drawImage(sh, 0, y0, sh.width, sH, 0, 0, dw, dh); x.setTransform(1, 0, 0, 1, 0, 0);
        x.globalCompositeOperation = 'destination-in';
        const g = x.createRadialGradient(dw / 2, dh, dh * 0.2, dw / 2, dh, dw * 0.55);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.save(); x.scale(1, 1); x.fillStyle = g; x.fillRect(0, 0, dw, dh); x.restore();
        w._art = cv; w._artFor = sh;
      }
      if (!w._cv) webSheetBake(w);
      c.save(); c.globalAlpha = a * 0.7; c.drawImage(w._cv, w._cx, w._cy);
      c.globalAlpha = a * 0.8; c.drawImage(w._art, w.x - 20, gy(w.x + w.w / 2) - w._art.height + 3);
      c.restore();
    } else {
      if (!w._cv) webSheetBake(w);
      if (a < 1) c.globalAlpha = a;
      c.drawImage(w._cv, w._cx, w._cy);
      c.globalAlpha = 1;
    }
    // holding her: the silk stretches up to her feet
    if (held) for (const dx of [-10, -3, 4, 11]) webStrand(c, hx + dx * 2.2, gy(hx + dx * 2.2) - 1, hx + dx * 0.5, hy, 2, 0.3 + 0.4 * Math.abs(Math.sin(t * 9)), t, 0.9, { w: 0.8, seed: dx + 20, dew: 0, cable: 1 });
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
