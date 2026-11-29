// ===========================================================================
// THE HUM'S BODIES — a plated machine insect posed by code (owner, 2026-11-28:
// "once [Higgsfield] has enough credits, we can improve those characters
// graphics ... Can't you do it yourself?").
//
// These are STAND-INS. Each body is a parts rig in the sense of the
// rig-animation skill: rigid plates on hinges (head, thorax, abdomen or the
// scorpion's segments, the jointed legs, the wing plates), and every move is
// numbers, never a picture. Three layers, kept apart on purpose:
//
//   1. THE SIMULATION owns the gait (humGaitStep, run from the boss's STEP):
//      where each foot is PLANTED on the ground, which group of legs is
//      stepping and the body's height over the feet. Drawing never moves a foot.
//   2. THE POSE (humProject) turns a body's local points — x forward, y up,
//      z toward the camera — into the screen, through its yaw. A turn is the
//      body rotating about its own vertical, so the far legs come round to the
//      near side and the head passes toward the camera: never a mirrored squash.
//   3. THE PAINTER (hbPlate, humLeg, humWing) fills the plates in code. Every
//      plate is drawn through humPart, which looks for a fired PARTS SHEET first
//      (HUM_SHEET[kind] -> a MEDIA_IMG key and a rect per part): when Higgsfield
//      fires one, it is cut, its rects are written there, and the same pose draws
//      the painted parts. The fight never changes.
//
// What is never drawn: light, a rim, a halo or an outline round any body
// (CLAUDE.md, the ledger). Plates are filled, not stroked; a seam is a darker
// fill INSIDE the plate. A tell is amber that rises inside the acting part
// itself (the wax glands, the spinnerets, the stinger), as the agents' ember
// rises inside the cloth (js/agentrig.js) — never a wash behind the animal.
// ===========================================================================

// THE PARTS SHEETS, when they exist: kind -> { key: MEDIA_IMG key, rect: { part: [sx, sy, sw, sh] } }.
// Empty until Higgsfield fires them (docs/ART_QUEUE.md); the code painter stands in.
const HUM_SHEET = {};
const HUM_TELL_RGB = [255, 194, 74];
function hbMix(a, b, k) {
  k = Math.max(0, Math.min(1, k));
  return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * k) + ',' + Math.round(a[1] + (b[1] - a[1]) * k) + ',' + Math.round(a[2] + (b[2] - a[2]) * k) + ')';
}
function humRgb(a, m) { m = m == null ? 1 : m; return 'rgb(' + Math.round(Math.min(255, a[0] * m)) + ',' + Math.round(Math.min(255, a[1] * m)) + ',' + Math.round(Math.min(255, a[2] * m)) + ')'; }

// THE FLOOR UNDER A FOOT: the surface curve where it stands proud of the grid,
// else the first solid tile top below `y0`.
function humGroundY(x, y0) {
  if (typeof G === 'undefined' || !G.roomDef) return y0;
  const W = G.roomDef.w * TILE;
  x = Math.max(TILE * 1.2, Math.min(W - TILE * 1.2, x));
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  const tx = Math.floor(x / TILE), g = G.grid;
  let top = null;
  const solid = (y) => { const ch = g[y] && g[y][tx]; return ch === '#' || ch === '=' || ch === 'B'; };
  if (g && y0 == null) {
    // no height given: the floor is the top of the bottom's solid ground (a roof above is not a floor)
    let y = g.length - 1; while (y > 0 && solid(y)) y--;
    top = (y + 1) * TILE;
  } else if (g) {
    const from = Math.max(1, Math.floor((y0 - 3 * TILE) / TILE));
    for (let y = from; y < g.length; y++) if (solid(y)) { top = y * TILE; break; }
  }
  if (gc && gc.length) {
    const s = Math.min(gc[0], gc[1]);
    if (top == null || Math.abs(s - top) < 2.5 * TILE) return s;
  }
  return top != null ? top : (y0 != null ? y0 : G.roomDef.h * TILE - 2 * TILE);
}
// the roof over x: the bottom of the first open row from the top (a cave's ceiling), or the room's top
function humRoofY(x) {
  if (typeof G === 'undefined' || !G.grid) return 0;
  const tx = Math.max(1, Math.min(G.roomDef.w - 2, Math.floor(x / TILE))), g = G.grid;
  for (let y = 0; y < g.length - 1; y++) { const ch = g[y] && g[y][tx]; if (ch !== '#' && ch !== 'B') return y * TILE; }
  return 0;
}

// ---------------------------------------------------------------------------
// 1. THE GAIT. legs: [{ hx, hy, hz, reach, spread, group, l1, l2 }] in the body's
// own units (x forward from the body's root, y up, z toward the camera). Each
// leg's HOME on the ground is under its hip pushed out by `reach` forward and
// `spread` sideways. A foot stays planted until its home has left it by more
// than half a stride, and only the group whose turn it is may lift: three legs
// at a time on a six-legged body (the tripod gait), four on an eight-legged one.
// ---------------------------------------------------------------------------
function humGaitInit(R, legs, stride) {
  R.legs = legs.map(L => Object.assign({}, L, { fx: null, fz: 0, fy: 0, sx0: 0, sz0: 0, sy0: 0, tx: 0, tz: 0, k: 1 }));
  R.stride = stride; R.turnG = 0; R.stepT = 0.13;
}
function humYawVec(R) { return [Math.cos(R.yaw), Math.sin(R.yaw)]; }
// a local point (x along the body, z across it) -> world X and depth Z, at ground
function humLocalToWorld(R, x, z) { const c = Math.cos(R.yaw), s = Math.sin(R.yaw); return [R.x + x * c - z * s, x * s + z * c]; }
function humLegHome(R, L) {
  const dir = R.vx > 8 ? 1 : R.vx < -8 ? -1 : 0, c = Math.cos(R.yaw);
  // a walking body reaches its foot ahead in the direction it moves
  const lead = dir ? dir * R.stride * 0.32 * (Math.sign(c) || 1) * (Math.sign(c) || 1) : 0;
  const w = humLocalToWorld(R, L.hx + L.reach, L.hz + L.spread * Math.sign(L.hz || 1));
  return [w[0] + lead, w[1]];
}
function humGaitStep(R, dt, opts) {
  opts = opts || {};
  // the surface the feet are planted on: the ground, or (R.surf) the roof a spider walks under
  const surf = R.surf || humGroundY, up = R.inv ? -1 : 1;
  const groups = {};
  for (const L of R.legs) groups[L.group] = groups[L.group] || [];
  let stepping = null;
  for (const L of R.legs) if (L.k < 1) stepping = L.group;
  for (const L of R.legs) {
    const home = humLegHome(R, L);
    if (L.fx == null || opts.snap) { L.fx = home[0]; L.fz = home[1]; L.fy = surf(L.fx, R.gy); L.k = 1; continue; }
    if (L.k < 1) {
      L.k = Math.min(1, L.k + dt / (opts.stepT || R.stepT));
      if (L.k <= 0) continue;          // (waiting its turn in the wave: still planted)
      const e = L.k * L.k * (3 - 2 * L.k);
      L.fx = L.sx0 + (L.tx - L.sx0) * e; L.fz = L.sz0 + (L.tz - L.sz0) * e;
      const gy = surf(L.fx, R.gy);
      L.fy = L.sy0 + (gy - L.sy0) * e - up * Math.sin(Math.PI * L.k) * (opts.lift == null ? 14 : opts.lift);
      if (L.k >= 1) { L.fy = gy; if (opts.onPlant) opts.onPlant(L); }
      continue;
    }
    const d = Math.hypot(home[0] - L.fx, (home[1] - L.fz) * 0.6);
    if (d > R.stride * 0.5 && (stepping == null || stepping === L.group) && (R.turnG === L.group || stepping === L.group || d > R.stride * 1.1)) {
      stepping = L.group;
      // THE WAVE (opts.wave, the scorpion's): within a set the legs do not lift as one — the hind leg goes
      // first and the step ripples forward to the front, as an arachnid's alternating tetrapod walks
      // (a leg's L.i: 0 the front pair .. 3 the hind)
      L.k = opts.wave ? -opts.wave * (3 - (L.i || 0)) : 0; L.sx0 = L.fx; L.sz0 = L.fz; L.sy0 = L.fy;
      const dir = Math.sign(home[0] - L.fx) || 0;
      L.tx = home[0] + dir * R.stride * 0.3; L.tz = home[1];
    }
  }
  // the turn passes to the other group once this one is down
  if (stepping == null) { const gs = Object.keys(groups); if (gs.length) R.turnG = gs[(gs.indexOf(String(R.turnG)) + 1) % gs.length] | 0; }
  // the body rides over its planted feet: its height follows the ground under them
  let s = 0, n = 0, fF = 0, nF = 0, fB = 0, nB = 0;
  for (const L of R.legs) { const gy = surf(L.fx, R.gy); s += gy; n++; if (L.hx > 0) { fF += gy; nF++; } else { fB += gy; nB++; } }
  if (n) {
    const want = s / n;
    R.gy = R.gy == null ? want : R.gy + (want - R.gy) * Math.min(1, dt * 12);
    const span = Math.max(40, Math.abs(R.legSpan || 120));
    const p = nF && nB ? Math.atan2(fF / nF - fB / nB, span) : 0;
    R.pitch = (R.pitch || 0) + (Math.max(-0.4, Math.min(0.4, p)) - (R.pitch || 0)) * Math.min(1, dt * 8);
  }
}

// ---------------------------------------------------------------------------
// 2. THE POSE. A local point -> the screen. y is up from the ground line under
// the body's root; the far side is lifted a little (an oblique floor, so the far
// legs read behind the near ones and still stand on the floor's far edge).
// ---------------------------------------------------------------------------
const HUM_OBLIQUE = 0.18;
function humProject(R, x, y, z) {
  const c = Math.cos(R.yaw), s = Math.sin(R.yaw);
  // the pitch tips the body about its root, in its own forward axis
  const p = (R.pitch || 0) * c;
  const xp = x * Math.cos(R.pitch || 0) - 0, yp = y + x * Math.sin(R.pitch || 0) * Math.sign(c || 1);
  const X = R.x + xp * c - z * s, Z = xp * s + z * c;
  // (a body walking under the roof hangs from it: its up is the screen's down)
  if (R.inv) return [X, R.gy + yp + R.lift - Math.max(0, -Z) * HUM_OBLIQUE, Z, p];
  return [X, R.gy - yp - R.lift - Math.max(0, -Z) * HUM_OBLIQUE, Z, p];
}
// the screen point of a world foot (planted on the ground: its depth lifts it on the oblique only)
function humFootScreen(L) { return [L.fx, L.fy - Math.max(0, -L.fz) * HUM_OBLIQUE]; }
// TWO BONES, the knee up and out: hip and foot in screen space, the knee lifted
function humKnee(hx, hy, fx, fy, l1, l2, up) {
  const dx = fx - hx, dy = fy - hy, d = Math.max(1e-3, Math.hypot(dx, dy)), dd = Math.min(d, l1 + l2 - 0.5);
  const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))));
  const base = Math.atan2(dy, dx), s = up >= 0 ? -1 : 1;
  // pick the bend whose knee is HIGHER on screen (insect knees stand over the hip)
  const k1 = [hx + Math.cos(base + a) * l1, hy + Math.sin(base + a) * l1], k2 = [hx + Math.cos(base - a) * l1, hy + Math.sin(base - a) * l1];
  return (k1[1] < k2[1]) === (s < 0) ? k1 : k2;
}

// ---------------------------------------------------------------------------
// 3. THE PAINTER. Filled plates, no strokes round a silhouette.
// ---------------------------------------------------------------------------
// a part from the fired sheet when there is one; else the code shape
function humPart(c, kind, part, x, y, a, w, h, code) {
  const S = HUM_SHEET[kind];
  const im = S && typeof MEDIA_IMG !== 'undefined' ? MEDIA_IMG[S.key] : null;
  const r = S && S.rect && S.rect[part];
  if (im && im.naturalWidth && r) {
    c.save(); c.translate(x, y); if (a) c.rotate(a);
    c.drawImage(im, r[0], r[1], r[2], r[3], -w / 2, -h / 2, w, h);
    c.restore(); return;
  }
  code();
}
// a chitin plate: an ellipse lit from above, with `bands` darker seams across it
// and a soft sheen. cols: [base, dark, sheen] as rgb arrays; tell: 0..1 amber in it
function hbPlate(c, x, y, rx, ry, a, cols, o) {
  o = o || {};
  if (rx < 0.5 || ry < 0.5) return;
  c.save(); c.translate(x, y); if (a) c.rotate(a);
  const base = o.tell ? hbMix(cols[0], o.tellRgb || HUM_TELL_RGB, o.tell * (o.tellK || 0.85)) : humRgb(cols[0]);
  const g = c.createLinearGradient(0, -ry, 0, ry);
  g.addColorStop(0, humRgb(cols[2] || cols[0], 1));
  g.addColorStop(0.35, base);
  g.addColorStop(1, humRgb(cols[1]));
  c.fillStyle = g;
  c.beginPath();
  if (o.shape === 'tear') {           // blunt behind, pointed in front (+x)
    c.moveTo(rx, 0);
    c.bezierCurveTo(rx * 0.5, -ry * 1.05, -rx * 1.05, -ry * 1.0, -rx, 0);
    c.bezierCurveTo(-rx * 1.05, ry * 1.0, rx * 0.5, ry * 1.05, rx, 0);
  } else c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  if (o.bands) {
    c.save(); c.clip();
    c.fillStyle = humRgb(cols[1], 0.85);
    for (let i = 1; i <= o.bands; i++) {
      const bx = -rx + (2 * rx) * i / (o.bands + 1);
      c.beginPath(); c.ellipse(bx, 0, Math.max(1, rx * 0.05), ry * 1.1, 0, 0, Math.PI * 2); c.fill();
    }
    if (o.stripe) {                    // a colour band (the bee's gold, the widow's hourglass)
      c.fillStyle = typeof o.stripe === 'string' ? o.stripe : humRgb(o.stripe);
      for (const sb of (o.stripes || [])) { c.beginPath(); c.ellipse(sb * rx, 0, rx * 0.16, ry * 1.1, 0, 0, Math.PI * 2); c.fill(); }
    }
    c.restore();
  }
  // the sheen: a pale lens on the upper face, inside the plate
  if (!o.matte) {
    c.globalAlpha = 0.22; c.fillStyle = '#f4f7ff';
    c.beginPath(); c.ellipse(-rx * 0.12, -ry * 0.48, rx * 0.5, ry * 0.2, -0.1, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 1;
  }
  c.restore();
}
// a jointed leg: hip -> knee -> foot, tapering, a knob at each joint
function humLeg(c, h, k, f, w1, w2, col, joint) {
  c.fillStyle = col;
  const seg = (a, b, wa, wb) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
    c.beginPath();
    c.moveTo(a[0] + nx * wa, a[1] + ny * wa); c.lineTo(b[0] + nx * wb, b[1] + ny * wb);
    c.lineTo(b[0] - nx * wb, b[1] - ny * wb); c.lineTo(a[0] - nx * wa, a[1] - ny * wa); c.closePath(); c.fill();
  };
  seg(h, k, w1, w1 * 0.8); seg(k, f, w2, Math.max(0.8, w2 * 0.35));
  c.fillStyle = joint || col;
  c.beginPath(); c.arc(k[0], k[1], w1 * 0.95, 0, Math.PI * 2); c.fill();
}
// a wing plate: a long translucent leaf from its root. beat 0..1 is its stroke;
// a beating wing BLURS — the stroke drawn as a few faint copies across its arc
function humWing(c, x, y, len, wid, a, blur, col) {
  c.save(); c.translate(x, y);
  const n = blur > 0.05 ? 4 : 1;
  for (let i = 0; i < n; i++) {
    const aa = a + (n > 1 ? (i / (n - 1) - 0.5) * blur * 1.3 : 0);
    c.save(); c.rotate(aa);
    c.globalAlpha = n > 1 ? 0.16 : 0.42;
    c.fillStyle = col || '#c9d6e2';
    c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(len * 0.3, -wid, len * 0.9, -wid * 0.8, len, 0);
    c.bezierCurveTo(len * 0.8, wid * 0.45, len * 0.3, wid * 0.4, 0, 0); c.fill();
    // veins: darker fills inside the leaf
    c.globalAlpha *= 0.9; c.fillStyle = 'rgba(40,46,58,0.55)';
    c.fillRect(len * 0.05, -1, len * 0.85, 1.6);
    c.restore();
  }
  c.restore(); c.globalAlpha = 1;
}
// draw a list of [depth, fn] far-to-near
function humDepthDraw(items) { items.sort((a, b) => a[0] - b[0]); for (const it of items) it[1](); }
