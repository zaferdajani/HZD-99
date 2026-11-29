// THE GEAR SHE WEARS, MEASURED ON HER OWN CELLS (owner's movement kit, 2026-11-29).
//
// The kit (assets/source/gear/movement_kit, START_HERE_FOR_CLAUDE.md) gives three wearable things
// as eight-yaw item sprites: the AIR-JUMP BOOTS, the DASH JETS (a pack) and the HIDE SHIRT (worn as
// its painted hide). Its motion proof placed them by hand on 38 cells; this tool places them on EVERY
// hero cell the game draws in the families below, from the cell's own pixels:
//
//   - her feet: the two lowest extremities of her body (the cape left out), each a sole line fitted to
//     the bottom edge of that leg's own plate (the art's outlines separate the plates), its angle, its
//     length, and which is NEAR (the brighter plate: the art shades the far leg down);
//   - her torso: the plate under her head, cut to the box a torso can be in — the mask the shirt is
//     clipped to, its centroid the origin the hide's pattern is pinned to (so it never slides);
//   - her back: the torso's back edge at the shoulder blades, where the pack is strapped;
//   - which way she faces: where her visor sits in her head (front, three-quarter, profile).
//
// Then, per cell, where each item goes (centre, angle, scale, which yaw sprite, near or far) and what
// of HER is in front of the far boot and of the pack (an occluder, row runs in cell pixels), so the
// page draws them in the right depth with a clip and never reads a pixel. Written to
// assets/characters/hero/gear/anchors.json (build.cjs compiles it in as window.GEAR_ANCHORS), with
// the item sprites it measured, shipped as webp beside it.
//
// It checks itself against the kit's hand-placed proof (motion/motion_anchors.json, 160 px review
// cells, x2 for ours) and prints the error. Nothing here is typed by eye except the four sizes in
// FIT, which are calibrated against that proof and printed.
//
//   node tools/gearfit.cjs            measure, write anchors.json + sprites, print the kit error
//   node tools/gearfit.cjs --debug D  also write an overlay contact sheet per strip into D
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const KIT = path.join(ROOT, 'assets/source/gear/movement_kit');
const OUT = path.join(ROOT, 'assets/characters/hero/gear');
const DEBUG = (() => { const i = process.argv.indexOf('--debug'); return i > 0 ? process.argv[i + 1] : null; })();

// The strips, in the kit's coverage order. family: a = idle/walk/run, b = air, dash, skid, wall,
// the pose sheet (the air jump is its cell 12), c = attacks, guard, hit, heal and the rest.
// stance: a front-facing strip where the feet stand side by side (boots at the 3/4 yaw, no pack).
const STRIPS = [
  ['hzdIdle', 8, 'a', 1], ['gaitWalk', 8, 'a'], ['gaitRun', 16, 'a'],
  ['transTakeoff', 4, 'b'], ['transAir', 8, 'b'], ['transLand', 4, 'b'], ['transDash', 6, 'b'],
  ['transSkid', 4, 'b'], ['transWall', 4, 'b'], ['heroStates', 24, 'b'],
  ['swingClawJab', 5, 'c'], ['swingClaw1', 6, 'c'], ['swingUppercut', 6, 'c'], ['swingAir', 6, 'c'],
  ['swingDown', 8, 'c'], ['swingClawCharge', 12, 'c'], ['swingClawChargeAlt', 12, 'c'],
  ['swingSingle', 8, 'c'], ['swingDual', 8, 'c'], ['swingJoined', 8, 'c'],
  ['swingSingleCharge', 10, 'c'], ['swingDualCharge', 10, 'c'],
  ['swingDownSingle', 8, 'c'], ['swingDownDual', 8, 'c'], ['swingDownJoined', 8, 'c'],
  ['heroJoinedThrow', 6, 'c'], ['heroRecharge', 8, 'c'],
  ['hzdHurt', 4, 'c'], ['hzdHeal', 5, 'c', 1], ['hzdGuard', 1, 'c'],
  ['heroFidget', 8, 'c', 1], ['heroImpatient', 8, 'c', 1], ['hzdDeath', 6, 'c'],
];
// the kit's proof cells, by our key
const KIT_KEYS = { run: 'gaitRun', trans_takeoff: 'transTakeoff', trans_air: 'transAir', trans_land: 'transLand', trans_dash: 'transDash' };
// sizes, in the 320 px cell (calibrated against the kit's proof: see the printout)
const FIT = {
  bootK: 1.0,        // where the search for the smallest covering boot starts: her measured foot length
  packH: 64,          // the pack's drawn height
  packDX: 0.42,       // its centre behind her back edge, as a share of its own width
  packDY: 0.10,       // ...and below the attach point, as a share of its height
  shirtTile: 0.18,    // the hide's repeat, as a share of the cell height (js/sewer.js uses the same)
};
const ITEMS = { boots: 'boots', jets: 'jets' };
const YAW_FILE = ['0_front', '1_front_right', '2_side_right', '3_back_right', '4_back', '5_back_left', '6_side_left', '7_front_left'];

function mediaPath(key) {
  const src = fs.readFileSync(path.join(ROOT, 'js/media.js'), 'utf8');
  const m = src.match(new RegExp('\\b' + key + ":\\s*'([^']+)'"));
  if (!m) throw new Error('no media path for ' + key);
  return m[1];
}

// ---- everything below runs in the page ---------------------------------------
const PAGE = String.raw`
window.gfLoad = async (b64, type) => { const im = new Image(); im.src = 'data:' + type + ';base64,' + b64; await im.decode(); return im; };
window.gfPixels = (im, sx, sy, w, h, W, H) => {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, sx, sy, w, h, 0, 0, W, H); return x.getImageData(0, 0, W, H).data;
};
const LUM = (r, g, b) => (r * 2 + g * 5 + b) / 8;
// 0 clear, 1 her plate (warm white), 2 outline/dark, 3 cape red, 4 cyan light, 5 gold, 6 other
window.gfClass = (d, W, H) => {
  const cls = new Uint8Array(W * H), L = new Float32Array(W * H);
  for (let j = 0; j < W * H; j++) {
    const r = d[j * 4], g = d[j * 4 + 1], b = d[j * 4 + 2], a = d[j * 4 + 3];
    if (a < 100) continue;
    const l = LUM(r, g, b); L[j] = l;
    if (r > g * 1.35 && r > b * 1.35 && r > 50) cls[j] = 3;
    else if (b > 140 && g > 120 && r < b * 0.75) cls[j] = 4;
    else if (r > 140 && g > 90 && b < g * 0.7 && r > b * 1.6) cls[j] = 5;
    else if (l < 95) cls[j] = 2;
    else if (l >= 115 && r >= g - 6 && g >= b * 0.82) cls[j] = 1;
    else cls[j] = b > r + 10 ? 7 : 6;   // (7: cold — a crystal blade, a light's spill — never her plate)
  }
  return { cls, L };
};
window.gfComps = (mask, W, H, conn8) => {
  const lab = new Int32Array(W * H), st = new Int32Array(W * H), comps = [null];
  const nb = conn8 ? [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]] : [[1,0],[-1,0],[0,1],[0,-1]];
  for (let j = 0; j < W * H; j++) {
    if (!mask[j] || lab[j]) continue;
    const n = comps.length, C = { n, a: 0, sx: 0, sy: 0, x0: W, x1: 0, y0: H, y1: 0 };
    let sp = 0; st[sp++] = j; lab[j] = n;
    while (sp) {
      const q = st[--sp], qx = q % W, qy = (q / W) | 0;
      C.a++; C.sx += qx; C.sy += qy;
      if (qx < C.x0) C.x0 = qx; if (qx > C.x1) C.x1 = qx; if (qy < C.y0) C.y0 = qy; if (qy > C.y1) C.y1 = qy;
      for (const [dx, dy] of nb) { const nx = qx + dx, ny = qy + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const k = ny * W + nx; if (mask[k] && !lab[k]) { lab[k] = n; st[sp++] = k; } }
    }
    C.cx = C.sx / C.a; C.cy = C.sy / C.a; comps.push(C);
  }
  return { lab, comps };
};
// A MASK, PACKED, AT THE CELL'S OWN PIXELS: rows of runs [y, n, x0, len, x0, len, ...] as 16-bit
// little-endian words, base64. js/gearworn.js unpacks it into a clip path once per cell. (Full
// resolution: a replaced part must leave not one pixel of what it replaced, nor a hole.)
window.gfRle = (on, W, H, box) => {
  const out = []; let [bx0, by0, bx1, by1] = box || [0, 0, W - 1, H - 1];
  bx0 = Math.max(0, Math.floor(bx0)); by0 = Math.max(0, Math.floor(by0)); bx1 = Math.min(W - 1, Math.ceil(bx1)); by1 = Math.min(H - 1, Math.ceil(by1));
  for (let y = by0; y <= by1; y++) {
    const runs = []; let x = bx0;
    while (x <= bx1) { if (on(x, y)) { const s = x; while (x <= bx1 && on(x, y)) x++; runs.push(s, x - s); } else x++; }
    if (runs.length) out.push(y, runs.length / 2, ...runs);
  }
  const u8 = new Uint8Array(new Uint16Array(out).buffer); let s = '';
  for (let k = 0; k < u8.length; k++) s += String.fromCharCode(u8[k]);
  return btoa(s);
};
window.gfUnrle = (b64, W, H) => {
  const s = atob(b64), u8 = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) u8[k] = s.charCodeAt(k);
  const v = new Uint16Array(u8.buffer), m = new Uint8Array(W * H);
  for (let k = 0; k < v.length;) { const y = v[k], n = v[k + 1]; k += 2; for (let r = 0; r < n; r++, k += 2) for (let x = v[k]; x < v[k] + v[k + 1]; x++) m[y * W + x] = 1; }
  return m;
};
// ---- HER LEG, as one region: the foot's plate and the outline and shading drawn round it (up to 14 px
// from the plate, never into another plate, never the cape), at any alpha she has there ----
window.gfLeg = (M, W, H, comp, seed, lim) => {
  const far = lim ? (x, y) => (x - lim.c[0]) ** 2 + (y - lim.c[1]) ** 2 > lim.r * lim.r : () => false;   // (a leg that is one plate with her torso: only its end)
  const own = comp instanceof Set ? comp : new Set([comp]);
  const cls = M._cls, lab = M._lab, A = M._a;
  const dist = new Int16Array(W * H).fill(-1), q = [];
  for (let j = 0; j < W * H; j++) if (own.has(lab[j]) && !far(j % W, (j / W) | 0)) { dist[j] = 0; q.push(j); }
  // (and from her lowest point there: a foot in shade is not drawn in her warm white, but it is her foot)
  if (seed) for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const x = seed[0] + dx, y = seed[1] + dy; if (x < 0 || y < 0 || x >= W || y >= H) continue; const k = y * W + x; if (dist[k] < 0 && A[k] > 16 && cls[k] !== 3 && !(cls[k] === 1 && !own.has(lab[k]))) { dist[k] = 0; q.push(k); } }
  for (let h = 0; h < q.length; h++) {
    const j = q[h], x = j % W, y = (j / W) | 0; if (dist[j] >= 24) continue;
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const k = ny * W + nx;
      if (dist[k] >= 0 || far(nx, ny) || A[k] <= 16 || cls[k] === 3 || (cls[k] === 1 && !own.has(lab[k]))) continue;
      // (an outline shared with another plate is that plate's edge too: left to it)
      let other = false;
      for (let ey = -2; ey <= 2 && !other; ey++) for (let ex = -2; ex <= 2 && !other; ex++) { const xx = nx + ex, yy = ny + ey; if (xx >= 0 && yy >= 0 && xx < W && yy < H) { const o = yy * W + xx; if (cls[o] === 1 && !own.has(lab[o]) && lab[o] && M._comps[lab[o]].a > 40) other = true; } }
      if (other) continue;
      dist[k] = dist[j] + 1; q.push(k);
    }
  }
  const L = new Uint8Array(W * H); for (const j of q) L[j] = 1;
  return L;
};
// ---- A BOOT THAT REPLACES HER FOOT: the smallest boot, turned and placed, whose solid body covers
// every pixel of her foot below the ankle (her leg region within reach of the foot, past a line across
// the leg at the ankle), whose cuff sits on her (it never floats off the leg), and whose sole is on her
// ground when the foot is planted. Searched, not guessed: scale up from the measured foot, angle round
// the foot's axis, position round the foot. ----
window.gfBootFit = (M, W, H, ft, Sp, cov, s0, ang0, Hf, lockAng, avoid, maxK) => {
  maxK = maxK || 2.2;
  const lim = ft.comp === M._torsoN ? { c: ft.c, r: Hf * 0.3 } : null;
  let L = gfLeg(M, W, H, ft.comp, ft.P, lim);
  const C = ft.c, R = Hf * 0.17;
  // the ankle: up the leg from the foot's middle (toward where the leg region goes, past the foot)
  let ux = 0, uy = 0, n = 0;
  for (let y = Math.max(0, Math.floor(C[1] - Hf * 0.22)); y <= Math.min(H - 1, Math.ceil(C[1] + Hf * 0.22)); y++) for (let x = Math.max(0, Math.floor(C[0] - Hf * 0.22)); x <= Math.min(W - 1, Math.ceil(C[0] + Hf * 0.22)); x++) {
    if (!L[y * W + x]) continue; const d = Math.hypot(x - C[0], y - C[1]); if (d < Hf * 0.09 || d > Hf * 0.22) continue;
    if (y > C[1] + 2) continue;                                    // the leg goes UP out of a foot
    ux += x - C[0]; uy += y - C[1]; n++;
  }
  if (n < 10 || Math.hypot(ux, uy) < 1e-3) { ux = 0; uy = -1; } else { const l = Math.hypot(ux, uy); ux /= l; uy /= l; }
  // (a foot standing on the ground: its ankle is a level line a foot's height over the ground — her leg
  // above it, however it leans, is leg)
  if (ft.planted) { ux = 0; uy = -1; }
  const Ax = C[0] + ux * Hf * 0.07, Ay = ft.planted ? ft.low - Hf * 0.11 : C[1] + uy * Hf * 0.07;
  // HER FOOT CAN BE MORE THAN ONE PLATE (a toe cap drawn apart from the heel): every other small plate
  // whose middle is in reach of the foot and past the ankle is foot too (never the other foot, head, torso)
  { const own = new Set([ft.comp]);
    for (let k = 1; k < M._comps.length; k++) { const Q = M._comps[k]; if (k === ft.comp || (avoid || []).includes(k) || Q.a < 20 || Q.a > 2500 * (H / 320) ** 2) continue;
      if ((Q.cx - C[0]) ** 2 + (Q.cy - C[1]) ** 2 > (Hf * 0.17) ** 2) continue; if ((Q.cx - Ax) * ux + (Q.cy - Ay) * uy >= 0) continue; own.add(k); }
    if (own.size > 1) L = gfLeg(M, W, H, own, ft.P, lim); }
  const req = [];
  for (let y = Math.max(0, Math.floor(C[1] - R)); y <= Math.min(H - 1, Math.ceil(C[1] + R)); y++) for (let x = Math.max(0, Math.floor(C[0] - R)); x <= Math.min(W - 1, Math.ceil(C[0] + R)); x++)
    if (L[y * W + x] && M._a[y * W + x] > 100 && (x - C[0]) ** 2 + (y - C[1]) ** 2 <= R * R && ((x - Ax) * ux + (y - Ay) * uy) < 0) {
      // (her foot's rim — within 2 px of the clear outside her — need not be covered: where the boot does
      // not reach it, it is taken away with the foot and the boot's edge is her edge there; no hole is left)
      let rim = false; for (let ey = -2; ey <= 2 && !rim; ey++) for (let ex = -2; ex <= 2 && !rim; ex++) { const xx = x + ex, yy = y + ey; if (xx < 0 || yy < 0 || xx >= W || yy >= H || M._a[yy * W + xx] <= 16) rim = true; }
      if (!rim) req.push(x, y);
    }
  // the boot's solid body (alpha over 128, eroded so a cell pixel inside it is inside all the way)
  const SW = Sp.w, SH = Sp.h;
  const inBoot = (x, y, tx, ty, a, s) => { const dx = x - tx, dy = y - ty, c = Math.cos(a), si = Math.sin(a);
    const u = (dx * c + dy * si) / s + Sp.foot[0], v = (-dx * si + dy * c) / s + Sp.foot[1];
    const ui = Math.round(u), vi = Math.round(v); return ui >= 0 && vi >= 0 && ui < SW && vi < SH && cov[vi * SW + ui]; };
  const toCell = (p, tx, ty, a, s) => { const c = Math.cos(a), si = Math.sin(a), dx = (p[0] - Sp.foot[0]) * s, dy = (p[1] - Sp.foot[1]) * s; return [tx + dx * c - dy * si, ty + dx * si + dy * c]; };
  const cuff = [(Sp.box[0] + Sp.box[2]) / 2, Sp.box[1] + (Sp.box[3] - Sp.box[1]) * 0.1];
  const onHer = (p) => { for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { const x = Math.round(p[0]) + dx, y = Math.round(p[1]) + dy; if (x >= 0 && y >= 0 && x < W && y < H && M._cls[y * W + x] && M._cls[y * W + x] !== 3) return true; } return false; };
  const bottom = []; for (let k = 0; k < Sp.bottom.length; k += 2) bottom.push([Sp.bottom[k], Sp.bottom[k + 1]]);
  const miss = (tx, ty, a, s, step) => { let m = 0; for (let k = 0; k < req.length; k += 2 * step) if (!inBoot(req[k], req[k + 1], tx, ty, a, s)) { m++; if (step > 1) return 1; } return m; };
  const angs = []; if (lockAng) angs.push(ang0); else for (let k = 0; k <= 8; k++) { for (const sg of k ? [1, -1] : [1]) angs.push(ang0 + sg * k * 0.07); }
  const offs = []; for (let r = 0; r <= 24; r += 2) for (let dy = -r; dy <= r; dy += 2) for (let dx = -r; dx <= r; dx += 2) if (Math.max(Math.abs(dx), Math.abs(dy)) === r) offs.push([dx, dy]);
  let best = null;
  for (let sk = maxK < 2 ? 1 : 0.9; sk <= maxK + 1e-4 && !(best && best.m === 0); sk += 0.05) {
    const s = s0 * sk;
    for (const a of angs) {
      // planted: the sole stands on her ground; it moves only along it
      const lo = ft.planted ? Math.max(...bottom.map(p => toCell(p, 0, 0, a, s)[1])) : 0;
      for (const [dx, dy] of offs) {
        if (ft.planted && dy !== 0) continue;
        const tx = C[0] + dx, ty = ft.planted ? ft.low + 1.5 - lo : C[1] + dy;
        if (!onHer(toCell(cuff, tx, ty, a, s))) continue;
        if (miss(tx, ty, a, s, 3)) { continue; }
        const m = miss(tx, ty, a, s, 1);
        if (!best || m < best.m) best = { tx, ty, a, s, m };
        if (m === 0) break;
      }
      if (best && best.m === 0) break;
    }
  }
  if (!best) {
    // nothing covered it: the least-bad at the largest size, for the log
    const s = s0 * maxK; let b = null;
    for (const a of angs) for (const [dx, dy] of offs) { const lo = ft.planted ? Math.max(...bottom.map(p => toCell(p, 0, 0, a, s)[1])) : 0; if (ft.planted && dy) continue; const tx = C[0] + dx, ty = ft.planted ? ft.low + 1.5 - lo : C[1] + dy; const m = miss(tx, ty, a, s, 1); if (!b || m < b.m) b = { tx, ty, a, s, m }; }
    best = b;
  }
  best.req = req.length / 2; best.L = L; best.ankle = [Ax, Ay]; best.up = [ux, uy];
  return best;
};
// ---- an item sprite: its alpha box, sole, nozzle ----
window.gfSprite = (d, W, H, kind, yaw) => {
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  const A = (x, y) => d[(y * W + x) * 4 + 3] > 128;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (A(x, y)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const S = { w: W, h: H, box: [x0, y0, x1, y1] };
  if (kind === 'boots') {
    // the sole: the columns whose lowest opaque pixel is within 5% of the boot's height of its bottom
    const lim = y1 - (y1 - y0) * 0.05; let sx0 = W, sx1 = 0;
    for (let x = x0; x <= x1; x++) { let yb = -1; for (let y = y1; y >= y0; y--) if (A(x, y)) { yb = y; break; } if (yb >= lim) { if (x < sx0) sx0 = x; if (x > sx1) sx1 = x; } }
    S.sole = [sx0, sx1, y1];
    // its bottom edge, column by column (where a tilted boot actually meets a floor)
    S.bottom = []; for (let x = x0; x <= x1; x += 2) { for (let y = y1; y >= y0; y--) if (d[(y * W + x) * 4 + 3] > 100) { S.bottom.push(x, y); break; } }
    // the foot of the boot (its lower 45%): where her foot goes in, and how long it is
    let n = 0, mx = 0, my = 0, fx0 = W, fx1 = 0; const fy = y1 - (y1 - y0) * 0.45;
    for (let y = Math.ceil(fy); y <= y1; y++) for (let x = x0; x <= x1; x++) if (A(x, y)) { n++; mx += x; my += y; fx0 = Math.min(fx0, x); fx1 = Math.max(fx1, x); }
    S.foot = [+(mx / n).toFixed(1), +(my / n).toFixed(1)]; S.footLen = fx1 - fx0 + 1;
    // its SOLID body: alpha over 128, eroded 3 px (a cell pixel inside it is inside all the way)
    const cov = new Uint8Array(W * H);
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) { let ok = 1; for (let dy = -3; dy <= 3 && ok; dy++) for (let dx = -3; dx <= 3 && ok; dx++) if (d[((y + dy) * W + x + dx) * 4 + 3] <= 128) ok = 0; cov[y * W + x] = ok; }
    (window._gfCov = window._gfCov || {})[yaw] = cov;
    const al = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) al[j] = d[j * 4 + 3]; (window._gfAl = window._gfAl || {})[yaw] = al;
  }
  // the nozzle: the darkest round hole on the item's back side (heel of a boot, the pack's exhaust)
  {
    const back = yaw >= 1 && yaw <= 3 ? -1 : yaw >= 5 && yaw <= 7 ? 1 : 0;   // the back of an item faced right is at its left
    let sx = 0, sy = 0, n = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const j = (y * W + x) * 4; if (d[j + 3] < 200) continue;
      const u = (x - x0) / (x1 - x0 + 1), v = (y - y0) / (y1 - y0 + 1);
      if (back < 0 && u > 0.38) continue; if (back > 0 && u < 0.62) continue; if (!back && (u < 0.3 || u > 0.7)) continue;
      if (kind === 'boots' && v < 0.5) continue;
      if (LUM(d[j], d[j + 1], d[j + 2]) < 42) { sx += x; sy += y; n++; }
    }
    S.nozzle = n > 12 ? [Math.round(sx / n), Math.round(sy / n)] : null;
  }
  return S;
};
// ---- one hero cell, measured ----
window.gfMeasure = (d, W, H, stance, scale, tExp) => {
  const { cls, L } = gfClass(d, W, H);
  const cream = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) cream[j] = cls[j] === 1;
  const { lab, comps } = gfComps(cream, W, H, false);
  const big = comps.slice(1).filter(C => C.a > 40 * scale * scale);
  const M = { ok: false, why: [] };
  if (!big.length) { M.why.push('no plate'); return M; }
  const head = big.reduce((a, c) => c.a > a.a ? c : a);
  if (head.a < 1500 * scale * scale) { M.why.push('no head'); return M; }
  const hw = head.x1 - head.x0 + 1, hh = head.y1 - head.y0 + 1, hcx = (head.x0 + head.x1) / 2;
  // the visor: the largest dark body inside the head's box, its middle rows
  const dark = new Uint8Array(W * H);
  for (let y = Math.round(head.y0 + hh * 0.2); y <= Math.round(head.y0 + hh * 0.85); y++) for (let x = head.x0; x <= head.x1; x++) if (cls[y * W + x] === 2 || cls[y * W + x] === 4) dark[y * W + x] = 1;
  const V = gfComps(dark, W, H, true).comps.slice(1).reduce((a, c) => (!a || c.a > a.a) ? c : a, null);
  const visorA = V ? V.a / (hw * hh) : 0;
  const rel = V && visorA > 0.04 ? (V.cx - hcx) / hw : null;
  M.head = [Math.round(hcx), head.y0, hw, hh, +(rel == null ? 9 : rel).toFixed(3)];
  M.view = rel == null ? 'back' : Math.abs(rel) < 0.075 ? 'front' : Math.abs(rel) < 0.2 ? '3q' : 'profile';
  M.dir = rel == null || Math.abs(rel) < 0.075 ? 1 : Math.sign(rel);
  // her silhouette without the cape
  const S = (x, y) => x >= 0 && y >= 0 && x < W && y < H && cls[y * W + x] && cls[y * W + x] !== 3;
  let fy1 = 0; for (let j = 0; j < W * H; j++) if ((cls[j] === 1 || cls[j] === 2) && ((j / W) | 0) > fy1) fy1 = (j / W) | 0;
  const Hf = fy1 - head.y0; M.Hf = Hf;
  // ---- the torso: the plate under the head, in the box a torso can be in ----
  const tb = [hcx - hw * 0.4, head.y1 - hh * 0.14, hcx + hw * 0.4, head.y1 + hh * 0.42];
  let torso = null, best = 0;
  for (const C of big) {
    if (C === head || C.cy < head.cy) continue;
    // (the plate MOST at the middle under her head: an arm swung across the box has pixels there too,
    // but off to the side — scored by how many are in the box and how near their middle is to the box's)
    let n = 0, sx = 0, sy = 0;
    for (let y = Math.max(C.y0, Math.round(tb[1])); y <= Math.min(C.y1, Math.round(tb[3])); y++) for (let x = Math.max(C.x0, Math.round(tb[0])); x <= Math.min(C.x1, Math.round(tb[2])); x++) if (lab[y * W + x] === C.n) { n++; sx += x; sy += y; }
    if (!n) continue;
    // (where the torso is expected: under the head, or — on the second pass — where it is in most of this strip's cells)
    const ex = tExp ? hcx + tExp[0] * hw * M.dir : hcx, ey = tExp ? head.y1 + tExp[1] * hh : head.y1 + hh * 0.18, sg = tExp ? 0.12 : 0.22;
    const d2 = (sx / n - ex) ** 2 + (sy / n - ey) ** 2, sc2 = n * Math.exp(-d2 / (2 * (hw * sg) ** 2));
    if (sc2 > best) { best = sc2; torso = C; torso._n = n; }
  }
  if (torso && torso._n > 250 * scale * scale) {
    const inT = (x, y) => x >= tb[0] && x <= tb[2] && y >= tb[1] && y <= tb[3] && lab[y * W + x] === torso.n;
    let n = 0, sx = 0, sy = 0, x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = Math.round(tb[1]); y <= Math.round(tb[3]); y++) for (let x = Math.round(tb[0]); x <= Math.round(tb[2]); x++) if (inT(x, y)) { n++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    M.torso = { c: [Math.round(sx / n), Math.round(sy / n)], box: [x0, y0, x1, y1], a: n, rle: gfRle(inT, W, H, [x0, y0, x1, y1]) };
    // the back: the torso's back edge at the shoulder blades
    const ay = Math.round(y0 + (y1 - y0) * 0.35); let bx = M.dir > 0 ? W : -1;
    for (let y = y0; y <= Math.round(y0 + (y1 - y0) * 0.6); y++) for (let x = x0; x <= x1; x++) if (inT(x, y)) { if (M.dir > 0 ? x < bx : x > bx) bx = x; }
    M.back = [bx, ay];
    // her lean: head over torso
    M.lean = +Math.atan2(head.cx - M.torso.c[0], M.torso.c[1] - head.cy).toFixed(3);
  } else M.why.push('no torso');
  // ---- the feet: the two lowest extremities ----
  const lowY = head.y0 + Hf * 0.6, yb = new Int32Array(W).fill(-1);
  for (let x = 0; x < W; x++) for (let y = fy1; y > lowY; y--) { const c = cls[y * W + x]; if (c === 1 || c === 2) { yb[x] = y; break; } }
  const cluster = (skip) => {
    let bx = -1; for (let x = 0; x < W; x++) if (yb[x] >= 0 && !(skip && x >= skip[0] - 6 && x <= skip[1] + 6) && (bx < 0 || yb[x] > yb[bx])) bx = x;
    if (bx < 0) return null;
    const tol = Hf * 0.09; let a = bx, b = bx;
    while (a > 0 && yb[a - 1] >= 0 && yb[a - 1] >= yb[bx] - tol && !(skip && a - 1 <= skip[1] + 6 && a - 1 >= skip[0] - 6)) a--;
    while (b < W - 1 && yb[b + 1] >= 0 && yb[b + 1] >= yb[bx] - tol && !(skip && b + 1 >= skip[0] - 6 && b + 1 <= skip[1] + 6)) b++;
    return { x: bx, y: yb[bx], span: [a, b] };
  };
  const foot = (P) => {
    if (!P) return null;
    // the plate the lowest point belongs to (the sole's outline is under it)
    let comp = 0; for (let y = P.y; y > P.y - 14 * scale && !comp; y--) for (let dx = 0; dx <= 4 && !comp; dx++) for (const s of [1, -1]) { const x = P.x + dx * s; if (x >= 0 && x < W && lab[y * W + x] && comps[lab[y * W + x]].a > 40 * scale * scale && lab[y * W + x] !== head.n) { comp = lab[y * W + x]; break; } }
    if (!comp) { M.why.push('low point ' + P.x + ',' + P.y + ': no plate'); return null; }   // (her torso and a leg can be one plate: the foot is its far end all the same)
    // the foot is the END of that leg's plate, the part farthest from her hip (a leg is often one plate
    // from thigh to toe): a disc there, re-centred once on what it holds
    const hip = M.torso ? [M.torso.c[0], M.torso.box[3]] : [hcx, head.y1];
    const reach = Hf * 0.25, R = Hf * 0.12, C0 = comps[comp];
    let E = null, ed = -1;
    for (let y = C0.y0; y <= C0.y1; y++) for (let x = C0.x0; x <= C0.x1; x++) {
      if (lab[y * W + x] !== comp || (x - P.x) ** 2 + (y - P.y) ** 2 > reach * reach) continue;
      const dd = (x - hip[0]) ** 2 + (y - hip[1]) ** 2; if (dd > ed) { ed = dd; E = [x, y]; }
    }
    if (!E) { M.why.push('low point ' + P.x + ',' + P.y + ': no end'); return null; }
    const blob = (c) => { let n = 0, sx = 0, sy = 0, ls = 0; const ps = [];
      for (let y = Math.max(0, Math.floor(c[1] - R)); y <= Math.min(H - 1, Math.ceil(c[1] + R)); y++) for (let x = Math.max(0, Math.floor(c[0] - R)); x <= Math.min(W - 1, Math.ceil(c[0] + R)); x++)
        if (lab[y * W + x] === comp && (x - c[0]) ** 2 + (y - c[1]) ** 2 <= R * R) { n++; sx += x; sy += y; ls += L[y * W + x]; ps.push(x, y); }
      return { n, c: [sx / n, sy / n], lum: ls / n, ps }; };
    let B0 = blob(E); if (B0.n < 60 * scale * scale) { M.why.push('low point ' + P.x + ',' + P.y + ': end too small'); return null; }
    const B = blob(B0.c);
    if (B.n < 80 * scale * scale) { M.why.push('low point ' + P.x + ',' + P.y + ': foot too small'); return null; }
    // its long axis (second moments), turned to point the way she faces
    let sxx = 0, syy = 0, sxy = 0, fx0 = W, fx1 = 0, fy0 = H;
    for (let k = 0; k < B.ps.length; k += 2) { const dx = B.ps[k] - B.c[0], dy = B.ps[k + 1] - B.c[1]; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; fx0 = Math.min(fx0, B.ps[k]); fx1 = Math.max(fx1, B.ps[k]); fy0 = Math.min(fy0, B.ps[k + 1]); }
    let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);                 // (-90, 90]
    const elong = Math.sqrt(((sxx + syy) / 2 + Math.sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy)) / Math.max(1, ((sxx + syy) / 2 - Math.sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy))));
    if (elong < 1.15) ang = 0;                                         // a round blob has no axis: level
    if (Math.cos(ang) * M.dir < 0) ang += Math.PI;                       // the toe leads
    if (M.dir < 0) ang -= Math.PI;                                       // ...measured from the facing side
    while (ang > Math.PI) ang -= 2 * Math.PI; while (ang < -Math.PI) ang += 2 * Math.PI;
    ang = Math.max(-1.2, Math.min(1.2, ang));
    // its extent along that axis, and the lowest point of her sole under it
    const ux = Math.cos(ang) * M.dir, uy = Math.sin(ang);
    let a0 = 1e9, a1 = -1e9; for (let k = 0; k < B.ps.length; k += 2) { const t = (B.ps[k] - B.c[0]) * ux + (B.ps[k + 1] - B.c[1]) * uy; a0 = Math.min(a0, t); a1 = Math.max(a1, t); }
    let low = 0; for (let k = 0; k < B.ps.length; k += 2) low = Math.max(low, B.ps[k + 1]);
    let e = low; const bot = [];
    for (let xx = fx0; xx <= fx1; xx++) { let y = 0; for (let yy = low; yy >= fy0; yy--) if (lab[yy * W + xx] === comp) { y = yy; break; } while (y && y + 1 < H && cls[(y + 1) * W + xx] === 2) y++; if (y) bot.push([xx, y]); if (y > e) e = y; }
    // A PLANTED foot is a sole on the floor: its angle is the flat of its bottom edge (the bottom hull's
    // longest edge), not the long axis of a disc that also holds the shin standing on it
    if (e >= fy1 - 3 && bot.length > 6) {
      const hull = [];
      for (const p of bot) { while (hull.length >= 2) { const a = hull[hull.length - 2], o = hull[hull.length - 1]; if ((o[0] - a[0]) * (p[1] - a[1]) - (o[1] - a[1]) * (p[0] - a[0]) >= 0) hull.pop(); else break; } hull.push(p); }
      let best = null; for (let k = 1; k < hull.length; k++) { const a = hull[k - 1], c = hull[k], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (!best || l > best.l) best = { a, c, l }; }
      if (best) ang = Math.max(-0.6, Math.min(0.6, Math.atan2(best.c[1] - best.a[1], best.c[0] - best.a[0])));   // (the sprite turns about its own level: the same angle for either facing)
    }
    // a HAND is not a foot: her fingers are tipped with cyan, her soles are not
    let cy = 0; for (let y = Math.max(0, fy0 - 4); y <= Math.min(H - 1, e + 4); y++) for (let x = Math.max(0, fx0 - 4); x <= Math.min(W - 1, fx1 + 4); x++) if (cls[y * W + x] === 4) cy++;
    // a PLANTED sole stands on the ground she stands on: the lowest of any of her (the cape aside) under it, the
    // baked contact line included, so the boot never floats over the floor her own foot touched
    const planted = e >= fy1 - 3;
    if (planted) for (let xx = fx0; xx <= fx1; xx++) for (let yy = H - 1; yy > e; yy--) { const c = cls[yy * W + xx]; if (c && c !== 3) { e = yy; break; } }
    return { P: [P.x, P.y], cyan: +(cy / B.n).toFixed(3), comp, c: [+B.c[0].toFixed(1), +B.c[1].toFixed(1)], ang: +ang.toFixed(3), len: +(a1 - a0 + 1).toFixed(1), lum: +B.lum.toFixed(1), low: e, box: [fx0, fy0, fx1, e], planted };
  };
  const P1 = cluster(null), F1 = foot(P1);
  const P2 = P1 ? cluster(P1.span) : null;
  let F2 = P2 && P2.y > lowY + Hf * 0.08 ? foot(P2) : null;
  if (!F2) M.why.push(!P2 ? "no second low point" : P2.y <= lowY + Hf * 0.08 ? "second low point too high (" + P2.x + "," + P2.y + ")" : "second low point is no foot (" + P2.x + "," + P2.y + ")");
  // the same plate twice is one foot found twice — unless the two ends are a stride apart (her legs drawn
  // overlapping with no outline between them make ONE plate of two legs)
  if (F2 && F1 && (F2.comp === F1.comp ? Math.hypot(F2.c[0] - F1.c[0], F2.c[1] - F1.c[1]) < Hf * 0.16 : false)) F2 = null;
  if (F2 && F2.cyan > 0.3) { F2 = null; M.why.push("a hand, not a foot"); }
  // (a plate that reaches up past the middle of her torso, fingertips at its end, is an arm and its hand)
  if (F2 && M.torso && comps[F2.comp].y0 < M.torso.c[1] && F2.comp !== (torso && torso.n) && F2.cyan > 0.04) { F2 = null; M.why.push("an arm, not a leg"); }
  if (F2 && M.torso && F2.low < M.torso.c[1] + Hf * 0.05 && F2.cyan > 0.04) { F2 = null; M.why.push("above her hip, not a foot"); }   // (a fist swung low, a hanging hand)
  // A FOOT KICKED UP BEHIND is not low: it is the end of a leg farthest from her hip. Looked for when
  // the low points gave only one foot — her own plate (not the torso, the head, the first foot's end),
  // below her torso's middle, a stride from the first foot, not cyan-tipped (a hand)
  if (!F2 && F1 && M.torso) {
    const hip = [M.torso.c[0], M.torso.box[3]]; let best = null, bd = -1;
    for (let y = Math.round(M.torso.c[1]); y < H; y++) for (let x = 0; x < W; x++) {
      const l = lab[y * W + x]; if (!l || l === head.n || l === torso.n || comps[l].a < 120 * scale * scale) continue;
      if (Math.hypot(x - F1.c[0], y - F1.c[1]) < Hf * 0.22) continue;
      const dd = (x - hip[0]) ** 2 + (y - hip[1]) ** 2; if (dd > bd) { bd = dd; best = { x, y }; }
    }
    if (best && Math.sqrt(bd) > Hf * 0.18) {
      const G2 = foot(best);
      if (G2 && G2.cyan <= 0.06 && Math.hypot(G2.c[0] - F1.c[0], G2.c[1] - F1.c[1]) >= Hf * 0.16 && G2.low >= M.torso.box[3] + Hf * 0.05 && comps[G2.comp].y0 >= M.torso.c[1]) { F2 = G2; M.why.push('second foot: the far end of a leg'); }   // (below her hip, no fingertips, a plate that does not reach up to her shoulder: not a hand)
    }
  }
  const feet = [F1, F2].filter(Boolean);
  if (!feet.length) M.why.push('no foot');
  feet.sort((a, b) => b.lum - a.lum);                       // brighter plate = near
  feet.forEach((F, i) => { F.near = i === 0; });
  M.feet = feet; M.floor = fy1;
  M.ok = !!(M.torso && feet.length);
  M._cls = cls; M._lab = lab; M._comps = comps; M._headN = head.n; M._torsoN = torso ? torso.n : 0; M._a = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) M._a[j] = d[j * 4 + 3];
  return M;
};
// ---- the occluder: what of HER is in front of an item inside a box ----
window.gfOcc = (M, W, H, box, keepComp) => {
  const cls = M._cls, lab = M._lab;
  const near = (x, y, test) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && test(yy * W + xx)) return true; } return false; };
  const on = (x, y) => {
    const j = y * W + x, c = cls[j];
    if (!c || c === 3) return false;                                   // clear, or the cape (it hangs behind)
    if (keepComp && lab[j] === keepComp) return false;                 // the far leg's own plate is under its boot
    if (c === 2) {
      const mine = keepComp && near(x, y, k => lab[k] === keepComp);
      const other = near(x, y, k => (cls[k] === 1 && lab[k] !== keepComp) || cls[k] === 5 || cls[k] === 4);
      if (mine && !other) return false;                                // the far leg's own outline
      if (!keepComp && !other && near(x, y, k => cls[k] === 3)) return false;   // the cape's outline
    }
    return true;
  };
  return gfRle(on, W, H, box.map(Math.round));
};
`;

(async () => {
  const kitA = JSON.parse(fs.readFileSync(path.join(KIT, 'motion/motion_anchors.json'), 'utf8')).states;
  fs.mkdirSync(OUT, { recursive: true });
  if (DEBUG) fs.mkdirSync(DEBUG, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await b.newPage();
  page.on('console', m => { if (/^probe/.test(m.text())) console.log(m.text()); });
  await page.addScriptTag({ content: PAGE });
  if (process.env.GF_BARE) await page.evaluate(v => { window.GF_BARE = v; }, process.env.GF_BARE);
  if (process.env.GF_PROBE) { const [k, i, ...pts] = process.env.GF_PROBE.split(':'); await page.evaluate(p => { window.GF_PROBE = p; }, { k, i: +i, pts: pts.map(s => s.split(',').map(Number)) }); }
  const result = { kit: 'assets/source/gear/movement_kit', measured: 'tools/gearfit.cjs', fit: FIT, sprites: {}, strips: {}, log: [] };

  // ---- the item sprites: shipped as webp, measured ----
  for (const item of Object.keys(ITEMS)) {
    result.sprites[item] = [];
    for (let yaw = 0; yaw < 8; yaw++) {
      const src = path.join(KIT, 'yaw', item, YAW_FILE[yaw] + '.png');
      const r = await page.evaluate(async ({ b64, item, yaw }) => {
        const im = await gfLoad(b64, 'image/png');
        const d = gfPixels(im, 0, 0, im.width, im.height, im.width, im.height);
        const S = gfSprite(d, im.width, im.height, item, yaw);
        const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; cv.getContext('2d').drawImage(im, 0, 0);
        S.webp = cv.toDataURL('image/webp', 0.92);
        return S;
      }, { b64: fs.readFileSync(src).toString('base64'), item, yaw });
      const file = 'assets/characters/hero/gear/' + item + '_' + yaw + '.webp';
      fs.writeFileSync(path.join(ROOT, file), Buffer.from(r.webp.split(',')[1], 'base64'));
      delete r.webp; r.file = file; r.key = 'gear' + item[0].toUpperCase() + item.slice(1) + yaw;
      result.sprites[item].push(r);
    }
  }
  // the worn hide: the painted tile, shipped at 512
  {
    const r = await page.evaluate(async (b64) => {
      const im = await gfLoad(b64, 'image/png'); const cv = document.createElement('canvas'); cv.width = cv.height = 512;
      cv.getContext('2d').drawImage(im, 0, 0, 512, 512); return cv.toDataURL('image/webp', 0.9);
    }, fs.readFileSync(path.join(KIT, 'original/hide_shirt_tex.png')).toString('base64'));
    fs.writeFileSync(path.join(OUT, 'shirt_tex.webp'), Buffer.from(r.split(',')[1], 'base64'));
    result.shirtTex = { key: 'gearShirtTex', file: 'assets/characters/hero/gear/shirt_tex.webp' };
  }

  // ---- pass 1: every cell measured ----
  const raw = {};
  for (const [key, cells, family, stance] of STRIPS) {
    const file = mediaPath(key);
    const ms = await page.evaluate(async ({ b64, cells, stance }) => {
      const im = await gfLoad(b64, 'image/webp');
      const cw = im.width / cells, ch = im.height, sc = ch / 320;
      window._gfIm = im; window._gfM = [];
      const out = [];
      for (let i = 0; i < cells; i++) {
        const d = gfPixels(im, i * cw, 0, cw, ch, Math.round(cw), ch);
        const M = gfMeasure(d, Math.round(cw), ch, stance, sc);
        window._gfM.push(M);
        const o = Object.assign({}, M); delete o._cls; delete o._lab; delete o._a; delete o._comps;
        out.push(o);
      }
      return { cw: Math.round(cw), ch, out };
    }, { b64: fs.readFileSync(path.join(ROOT, file)).toString('base64'), cells, stance: !!stance });
    raw[key] = { file, cells, family, stance: !!stance, ...ms };
    // pass 2 needs the classes again: keep the page's copy for this strip by re-running below
  }
  // the foot length per view, measured over every cell of that view: the boot's size is ONE number
  // per view (a boot that changed size with the stride would pop)
  const lens = { profile: [], '3q': [], front: [] };
  for (const k in raw) for (const M of raw[k].out) if (M.ok) for (const F of M.feet) if (lens[M.view] && F.planted && Math.abs(F.ang) < 0.35) lens[M.view].push(F.len * 320 / raw[k].ch);
  const med = a => { const s = a.slice().sort((p, q) => p - q); return s.length ? s[s.length >> 1] : null; };
  const footLen = { profile: med(lens.profile), '3q': med(lens['3q']) || med(lens.profile), front: med(lens.front) || med(lens['3q']) };
  result.footLen = footLen;

  // ---- pass 2: where each item goes, and what of her is in front of it ----
  const spr = result.sprites;
  const soleLen = S => S.sole[1] - S.sole[0] + 1;
  const mirror = y => (8 - y) % 8;
  const placeAll = async (SV) => { result.log = []; for (const [key, cells, family, stance] of STRIPS) {
    const R = raw[key], sc = R.ch / 320;
    // HER VIEW, held steady: a standing strip faces one way for all of it (the strip's majority), and
    // a single cell that disagrees with both neighbours is the measurement flickering, not her turning
    // (the boots would swap yaw and the pack would blink for one frame)
    const VD = R.out.map(M => [M.view, M.dir]);
    // HER TORSO WHERE IT IS IN MOST OF THIS STRIP: an arm swung across her chest is not her chest
    const rels = R.out.filter(M => M.torso && M.head).map(M => [(M.torso.c[0] - M.head[0]) / M.head[2] * M.dir, (M.torso.c[1] - (M.head[1] + M.head[3] - 1)) / M.head[3]]);
    const md = (a) => { const s = a.slice().sort((p, q) => p - q); return s[s.length >> 1]; };
    const TE = rels.length ? [md(rels.map(r => r[0])), md(rels.map(r => r[1]))] : null;
    if (stance) {
      const n = {}; for (const v of VD) n[v[0]] = (n[v[0]] || 0) + 1;
      const top = Object.keys(n).sort((p, q) => n[q] - n[p])[0];
      VD.forEach(v => { v[0] = top; if (top === 'front') v[1] = 1; });
    } else for (let i = 0; i < VD.length; i++) {
      const p = VD[i - 1], q = VD[i + 1];
      if (p && q && p[0] === q[0] && p[1] === q[1] && (VD[i][0] !== p[0] || VD[i][1] !== p[1])) VD[i] = [p[0], p[1]];
    }
    // re-measure in the page (the class planes stay there) and build occluders there
    const placed = await page.evaluate(async ({ b64, cells, stance, R, footLen, FIT, spr, VD, SV, TE }) => {
      const im = await gfLoad(b64, 'image/webp');
      const cw = R.cw, ch = R.ch, sc = ch / 320;
      const soleLen = S => S.sole[1] - S.sole[0] + 1;
      const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
      const res = [];
      for (let i = 0; i < cells; i++) {
        const d = gfPixels(im, i * (im.width / cells), 0, im.width / cells, ch, cw, ch);
        const M = gfMeasure(d, cw, ch, stance, sc, TE);
        const F = { ok: M.ok, why: M.why, view: M.view, dir: M.dir, head: M.head, floor: M.floor };
        if (!M.ok) { res.push(F); continue; }
        const dir = VD[i] ? VD[i][1] : M.dir, view = VD[i] ? VD[i][0] : M.view;
        F.view = view; F.dir = dir;
        // ---- boots ----
        const bootYaw = view === 'front' ? 0 : (view === '3q' && stance) ? (dir > 0 ? 1 : 7) : (dir > 0 ? 2 : 6);
        // ONE boot size for every view: the object does not change size as she turns (her profile foot sets it)
        const S = spr.boots[bootYaw], L = footLen.profile * sc * FIT.bootK;
        const s = L / spr.boots[2].footLen;
        const aux = [];
        F.boots = M.feet.map(ft => {
          // THE BOOT REPLACES HER FOOT (owner, 2026-11-29: "the boots should actually replace the parts it
          // is covering"): the smallest boot at this view's size (or larger, if her foot needs it) whose solid
          // body covers every pixel of her foot below the ankle, its cuff on her leg, its sole on her ground
          const front = view === 'front' || (view === '3q' && stance);
          const ang0 = front ? 0 : ft.ang;
          const sStart = (SV && SV[view]) ? SV[view] * sc : s;
          const fit = gfBootFit(M, cw, ch, ft, S, window._gfCov[bootYaw], sStart, ang0, M.Hf, front, [M._headN, M._torsoN].concat(M.feet.filter(o => o !== ft).map(o => o.comp)), SV ? 1.3 : 2.2);
          const P = (p) => rot([(p[0] - S.foot[0]) * fit.s, (p[1] - S.foot[1]) * fit.s], fit.a);
          const corners = [[S.box[0], S.box[1]], [S.box[2], S.box[1]], [S.box[0], S.box[3]], [S.box[2], S.box[3]]].map(P).map(p => [p[0] + fit.tx, p[1] + fit.ty]);
          const box = [Math.min(...corners.map(p => p[0])) - 2, Math.min(...corners.map(p => p[1])) - 2, Math.max(...corners.map(p => p[0])) + 2, Math.max(...corners.map(p => p[1])) + 2].map(Math.round);
          const ctr = P([(S.box[0] + S.box[2]) / 2, (S.box[3] - S.box[1]) * 0.56 + S.box[1]]);
          // (seen from the front her two feet stand side by side: both boots are in front of her, neither behind)
          const near = front ? true : ft.near;
          const B = { near, x: +fit.tx.toFixed(2), y: +fit.ty.toFixed(2), ang: +fit.a.toFixed(4), s: +fit.s.toFixed(5), yaw: bootYaw, ax: S.foot[0], ay: S.foot[1], box,
            ctr: [+(ctr[0] + fit.tx).toFixed(1), +(ctr[1] + fit.ty).toFixed(1)], low: ft.low, planted: ft.planted, lum: ft.lum, cyan: ft.cyan, len: ft.len, fbox: ft.box,
            miss: fit.m, req: fit.req, sMin: fit.s / sc };
          const nz = S.nozzle ? P(S.nozzle) : P([(S.sole[0] + S.sole[1]) / 2, S.sole[2]]);
          B.nozzle = [+(nz[0] + fit.tx).toFixed(1), +(nz[1] + fit.ty).toFixed(1)];
          // what the boot takes the place of: her leg there (and, behind her, the cape it is in front of)
          const L = fit.L, cls = M._cls;
          if (window.GF_PROBE && window.GF_PROBE.k === R.key && window.GF_PROBE.i === i) for (const [px, py] of window.GF_PROBE.pts) { const j = py * cw + px; console.log('probe', ft.near, 'c', ft.c, 'P', ft.P, 'comp', ft.comp, 'at', px, py, 'cls', cls[j], 'lab', M._lab[j], 'area', M._lab[j] ? M._comps[M._lab[j]].a : 0, 'L', L[j], 'a', M._a[j], 'ankle', fit.ankle.map(Math.round), 'up', fit.up.map(v => v.toFixed(2))); }
          B.cut = gfRle((x, y) => L[y * cw + x] === 1 || (!near && cls[y * cw + x] === 3), cw, ch, box);
          // the part of her foot it must cover (the harness checks it is all boot): her leg below the ankle
          const Rf = M.Hf * 0.17, fbx = [Math.min(box[0], ft.c[0] - Rf), Math.min(box[1], ft.c[1] - Rf), Math.max(box[2], ft.c[0] + Rf), Math.max(box[3], ft.c[1] + Rf)].map(Math.round);
          const isFoot = (x, y) => { if (!L[y * cw + x] || M._a[y * cw + x] <= 100) return false; if ((x - ft.c[0]) ** 2 + (y - ft.c[1]) ** 2 > Rf * Rf) return false; return ((x - fit.ankle[0]) * fit.up[0] + (y - fit.ankle[1]) * fit.up[1]) < 0; };
          B.foot = gfRle(isFoot, cw, ch, fbx);
          // ...and what of her foot the boot does not reach (only ever its rim): taken away with it
          const al = window._gfAl[bootYaw], cA = Math.cos(fit.a), sA = Math.sin(fit.a);
          // (conservatively: a pixel the drawn boot might cover at under 2/3 strength, sampled round it, goes too)
          const inRaw = (x, y) => { const dx = x - fit.tx, dy = y - fit.ty, u = (dx * cA + dy * sA) / fit.s + S.foot[0], v = (-dx * sA + dy * cA) / fit.s + S.foot[1], r = 0.5 / fit.s;
            for (const [eu, ev] of [[0, 0], [-r, -r], [r, -r], [-r, r], [r, r]]) { const ui = Math.round(u + eu), vi = Math.round(v + ev); if (!(ui >= 0 && vi >= 0 && ui < S.w && vi < S.h && al[vi * S.w + ui] > 170)) return false; } return true; };
          B.drop = gfRle((x, y) => isFoot(x, y) && !inRaw(x, y), cw, ch, fbx);
          aux.push({ near, L, inRaw, isFoot });
          B.fbox2 = fbx;
          return B;
        });
        if (F.boots.some(B => B.miss > 0)) { F.ok = false; F.why = F.why.concat(F.boots.filter(B => B.miss > 0).map(B => 'the boot cannot cover her ' + (B.near ? 'near' : 'far') + ' foot (' + B.miss + ' of ' + B.req + ' px)')); }
        // NO FOOT OF HERS LEFT BARE: where she stands, of her own pixels in the lowest band of her figure (a
        // foot's height over her ground) hardly any may stay as they were — covered by a near boot, or her
        // leg taken by a boot, or taken away with a foot. A foot the search never found would be all there.
        if (F.boots.some(B => B.planted)) {
          let floor = 0; for (let j = 0; j < cw * ch; j++) if (M._a[j] > 100 && M._cls[j] !== 3 && M._cls[j]) floor = Math.max(floor, (j / cw) | 0);
          let bare = 0;
          for (let y = Math.max(0, floor - Math.round(18 * ch / 320)); y <= floor; y++) for (let x = 0; x < cw; x++) {
            const j = y * cw + x; if (M._a[j] <= 200 || (M._cls[j] !== 1 && M._cls[j] !== 6)) continue;   // (her plates: not an outline, the contact shadow, a light)
            let gone = false;
            for (const X of aux) if ((X.near && X.inRaw(x, y)) || (X.L[j] && X.inRaw(x, y)) || X.isFoot(x, y)) { gone = true; break; }
            if (!gone) bare++;
          }
          F.bare = bare;
          if (bare > +(window.GF_BARE || 60)) { F.ok = false; F.why = F.why.concat(['a foot of hers would stay bare (' + bare + ' px)']); }
        }
        // a second low point that IS her foot but could not be fitted would show bare: not this cell, then
        if (F.boots.length < 2 && F.why.some(w => /second low point is no foot|: no plate|too small|no end/.test(w))) { F.ok = false; F.why = F.why.concat(['a second foot she has could not be fitted']); }
        // ---- the pack: on her back; not at a front view (she hides it), not standing three-quarter ----
        const packYaw = view === 'front' || stance ? -1 : (dir > 0 ? 2 : 6);
        if (packYaw >= 0 && M.back) {
          const J = spr.jets[packYaw], jh = J.box[3] - J.box[1] + 1, jw = J.box[2] - J.box[0] + 1, ps = FIT.packH * sc / jh;
          const cx = M.back[0] - dir * jw * ps * FIT.packDX, cy = M.back[1] + jh * ps * FIT.packDY;
          const ax = (J.box[0] + J.box[2]) / 2, ay = (J.box[1] + J.box[3]) / 2, ang = M.lean || 0;
          const corners = [[J.box[0], J.box[1]], [J.box[2], J.box[1]], [J.box[0], J.box[3]], [J.box[2], J.box[3]]].map(p => rot([(p[0] - ax) * ps, (p[1] - ay) * ps], ang)).map(p => [p[0] + cx, p[1] + cy]);
          const box = [Math.min(...corners.map(p => p[0])) - 2, Math.min(...corners.map(p => p[1])) - 2, Math.max(...corners.map(p => p[0])) + 2, Math.max(...corners.map(p => p[1])) + 2];
          F.pack = { x: +cx.toFixed(1), y: +cy.toFixed(1), ang: +ang.toFixed(3), s: +ps.toFixed(4), yaw: packYaw, ax, ay, box: box.map(Math.round), occ: gfOcc(M, cw, ch, box, 0) };
          if (J.nozzle) { const n = rot([(J.nozzle[0] - ax) * ps, (J.nozzle[1] - ay) * ps], ang); F.pack.nozzle = [+(n[0] + cx).toFixed(1), +(n[1] + cy).toFixed(1)]; F.pack.dirN = +Math.atan2(n[1], n[0]).toFixed(3); }
        }
        F.back = M.back; F.lean = M.lean;
        F.torso = { c: M.torso.c, box: M.torso.box, rle: M.torso.rle };
        res.push(F);
      }
      return res;
    }, { b64: fs.readFileSync(path.join(ROOT, R.file)).toString('base64'), cells, stance: !!stance, R: { cw: R.cw, ch: R.ch, key }, footLen, FIT, spr, VD, SV, TE });
    result.strips[key] = { cells, cw: R.cw, ch: R.ch, family, frames: placed };
    const bad = placed.map((f, i) => f.ok ? null : i + ':' + f.why.join('/')).filter(Boolean);
    if (bad.length) result.log.push(key + ' falls back to the plain hero on cell ' + bad.join(', '));
    const oneFoot = placed.map((f, i) => f.ok && f.boots.length < 2 ? i : null).filter(v => v != null);
    if (oneFoot.length) result.log.push(key + ': one foot found (the other hidden behind her) on cell ' + oneFoot.join(','));
  } };
  // first the smallest boot every foot needs; then ONE size per view — the size most of her feet need
  // (85th percentile), so a boot does not change size with the stride — and every foot fitted again from
  // it (a foot that needs more grows it, and that is logged)
  await placeAll(null);
  const sizes = { profile: [], '3q': [], front: [] };
  for (const k in result.strips) for (const F of result.strips[k].frames) if (F.boots && sizes[F.view]) for (const B of F.boots) if (B.miss === 0) sizes[F.view].push(B.sMin);
  const pct = (a, q) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * q))] : null; };
  const SV = {}; for (const v in sizes) SV[v] = pct(sizes[v], +(process.env.GF_PCT || 0.85));
  result.bootScale = SV;
  await placeAll(SV);
  for (const k in result.strips) { const grew = []; result.strips[k].frames.forEach((F, i) => { for (const B of F.boots || []) if (SV[F.view] && B.sMin > SV[F.view] * 1.01) grew.push(i + (B.near ? 'n' : 'f') + ' x' + (B.sMin / SV[F.view]).toFixed(2)); }); if (grew.length) result.log.push(k + ': a boot grows past its view\'s size to cover her foot on cell ' + grew.join(', ')); }
  // A CELL WITH NO FIT DOES NOT POP: it draws the nearest fitted cell of the same strip, gear and all
  // (its picture held a frame), and says so
  let carried = 0;
  for (const k in result.strips) {
    const fr = result.strips[k].frames, used = [];
    fr.forEach((F, i) => {
      if (F.ok) return;
      let j = -1; for (let d = 1; d < fr.length && j < 0; d++) { if (fr[i - d] && fr[i - d].ok) j = i - d; else if (fr[i + d] && fr[i + d].ok) j = i + d; }
      if (j >= 0) { F.use = j; used.push(i + '->' + j); carried++; }
    });
    if (used.length) result.log.push(k + ': no fit, the nearest fitted cell is drawn instead on cell ' + used.join(', '));
  }
  result.carried = carried;

  // ---- the kit's hand-placed proof: how far are we from it ----
  const err = { near: [], far: [], swap: 0, back: [], torso: [], n: 0 };
  for (const [kk, key] of Object.entries(KIT_KEYS)) {
    kitA[kk].forEach((A, i) => {
      const F = result.strips[key].frames[i]; if (!F || !F.ok) return;
      err.n++;
      const kn = [A[2][0] * 2, (A[2][1] - 1) * 2], kf = [A[3][0] * 2, (A[3][1] - 1) * 2];
      const nb = F.boots.find(B => B.near), fb = F.boots.find(B => !B.near);
      const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (nb) {
        // which kit foot is it nearest: a different one is a near/far disagreement
        const dn = dist(nb.ctr, kn), dfar = dist(nb.ctr, kf);
        if (dfar < dn) err.swap++;
        err.near.push(Math.min(dn, dfar)); if (Math.min(dn, dfar) > 25) (err.worst = err.worst || []).push(key + ':' + i + ' near ' + Math.min(dn, dfar).toFixed(0));
        if (dfar < dn) (err.swaps = err.swaps || []).push(key + ':' + i);
      }
      if (fb) err.far.push(Math.min(dist(fb.ctr, kf), dist(fb.ctr, kn)));
      if (F.back) err.back.push(dist(F.back, [A[0][0] * 2, A[0][1] * 2]));
      if (F.torso) err.torso.push(dist(F.torso.c, [A[1][0] * 2, A[1][1] * 2]));
    });
  }
  const stat = a => a.length ? { median: +med(a).toFixed(1), mean: +(a.reduce((p, q) => p + q, 0) / a.length).toFixed(1), max: +Math.max(...a).toFixed(1), n: a.length } : null;
  result.kitError = { units: 'px in the 320 px cell', cells: err.n, nearFoot: stat(err.near), farFoot: stat(err.far), nearFarDisagree: err.swap, swapped: err.swaps || [], worstNear: err.worst || [], backAttach: stat(err.back), torsoCentre: stat(err.torso) };

  // ---- coverage ----
  const cov = {};
  for (const [key, cells, family] of STRIPS) { const fr = result.strips[key].frames; cov[key] = { family, cells, fitted: fr.filter(f => f.ok).length }; }
  result.coverage = cov;
  // (what the page needs, not what the measuring needed)
  const ship = JSON.parse(JSON.stringify(result));
  for (const k in ship.strips) for (const F of ship.strips[k].frames) {
    delete F.head; delete F.back; delete F.lean;
    if (!F.ok) { delete F.boots; delete F.pack; delete F.torso; }          // (a cell with no fit draws its `use`)
    for (const it of ['boots', 'jets']) for (const sp of ship.sprites[it]) delete sp.bottom;
    for (const B of F.boots || []) for (const q of ['fbox', 'lum', 'cyan', 'len', 'ctr', 'sMin']) delete B[q];
  }
  fs.writeFileSync(path.join(OUT, 'anchors.json'), JSON.stringify(ship));
  console.log('foot length per view (320 px cell):', JSON.stringify(footLen));
  console.log('against the kit\'s hand-placed proof:', JSON.stringify(result.kitError, null, 1));
  for (const k in cov) console.log('  ' + k.padEnd(20) + ' ' + cov[k].family + '  ' + cov[k].fitted + '/' + cov[k].cells);
  for (const l of result.log) console.log('  LOG ' + l);
  console.log('wrote assets/characters/hero/gear/anchors.json (' + (fs.statSync(path.join(OUT, 'anchors.json')).size / 1024).toFixed(0) + ' KB)');

  // ---- the overlay contact sheets ----
  if (DEBUG) {
    // each cell composed the way js/gearworn.js composes it (her cell, what each item replaces cut out,
    // the items in), and beside it: her foot below the ankle in green where a boot covers it, MAGENTA
    // where it does not
    const only = process.env.GF_ONLY ? process.env.GF_ONLY.split(',') : null;
    for (const [key, cells] of STRIPS) {
      if (only && !only.includes(key)) continue;
      const R = result.strips[key];
      const png = await page.evaluate(async ({ b64, cells, R, spr, sprB64, tex }) => {
        const im = await gfLoad(b64, 'image/webp');
        const sp = {}; for (const k in sprB64) sp[k] = await gfLoad(sprB64[k], 'image/png');
        const tx = await gfLoad(tex, 'image/png');
        const cw = R.cw, ch = R.ch, per = Math.min(cells, 4), rows = Math.ceil(cells / 4);
        const cv = document.createElement('canvas'); cv.width = per * cw * 2; cv.height = rows * ch; const c = cv.getContext('2d');
        c.fillStyle = '#56606a'; c.fillRect(0, 0, cv.width, cv.height);
        const path = (b64, outside) => { const s = atob(b64), u8 = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) u8[k] = s.charCodeAt(k); const v = new Uint16Array(u8.buffer), p = new Path2D(); if (outside) p.rect(-1e4, -1e4, 2e4, 2e4); for (let k = 0; k < v.length;) { const y = v[k], n = v[k + 1]; k += 2; for (let r = 0; r < n; r++, k += 2) p.rect(v[k], y, v[k + 1], 1); } return p; };
        const O = document.createElement('canvas'); O.width = cw; O.height = ch; const o = O.getContext('2d');
        const place = (x, img, B) => { x.translate(B.x, B.y); x.rotate(B.ang); x.scale(B.s, B.s); x.drawImage(img, -B.ax, -B.ay); };
        R.frames.forEach((F0, i) => {
          const F = F0.ok ? F0 : (F0.use != null ? R.frames[F0.use] : F0), fi = F0.ok ? i : (F0.use != null ? F0.use : i);
          const ox = (i % 4) * cw * 2, oy = Math.floor(i / 4) * ch;
          o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, cw, ch);
          o.drawImage(im, fi * (im.width / cells), 0, im.width / cells, ch, 0, 0, cw, ch);
          if (F.ok) {
            o.save(); o.clip(path(F.torso.rle)); o.fillStyle = o.createPattern(tx, 'repeat'); o.fillRect(0, 0, cw, ch); o.restore();
            if (F.pack) { o.save(); o.clip(path(F.pack.occ, true), 'evenodd'); o.globalCompositeOperation = 'destination-out'; place(o, sp['jets' + F.pack.yaw], F.pack); o.restore(); o.save(); o.clip(path(F.pack.occ, true), 'evenodd'); place(o, sp['jets' + F.pack.yaw], F.pack); o.restore(); }
            for (const B of F.boots) { o.save(); o.clip(path(B.cut)); o.globalCompositeOperation = 'destination-out'; place(o, sp['boots' + B.yaw], B); o.restore(); }
            for (const B of F.boots) if (!B.near) { o.save(); o.globalCompositeOperation = 'destination-over'; place(o, sp['boots' + B.yaw], B); o.restore(); }
            for (const B of F.boots) if (B.near) { o.save(); place(o, sp['boots' + B.yaw], B); o.restore(); }
          }
          c.drawImage(O, ox, oy);
          // the check panel: her plain cell faint, the foot she must lose in green, uncovered in magenta
          c.save(); c.translate(ox + cw, oy); c.globalAlpha = 0.35; c.drawImage(im, fi * (im.width / cells), 0, im.width / cells, ch, 0, 0, cw, ch); c.globalAlpha = 1;
          if (F.ok || F.boots) for (const B of F.boots || []) {
            const m = gfUnrle(B.foot, cw, ch);
            const t = document.createElement('canvas'); t.width = cw; t.height = ch; const tc = t.getContext('2d'); place(tc, sp['boots' + B.yaw], B);
            const bd = tc.getImageData(0, 0, cw, ch).data;
            for (let j = 0; j < cw * ch; j++) if (m[j]) { c.fillStyle = bd[j * 4 + 3] > 200 ? 'rgba(0,255,80,0.8)' : '#f0f'; c.fillRect(j % cw, (j / cw) | 0, 1, 1); }
          }
          c.restore();
          c.fillStyle = F0.ok ? '#fff' : '#f44'; c.font = '13px sans-serif'; c.fillText(i + (F0.ok ? '' : F0.use != null ? ' -> ' + F0.use : ' plain') + ' ' + F0.view + ' ' + (F0.ok ? '' : (F0.why || []).join('/').slice(0, 90)), ox + 4, oy + 14);
        });
        return cv.toDataURL('image/png');
      }, { b64: fs.readFileSync(path.join(ROOT, raw[key].file)).toString('base64'), cells, R, spr: result.sprites,
           sprB64: Object.fromEntries([].concat(...['boots', 'jets'].map(it => [0, 1, 2, 6, 7].map(y => [it + y, fs.readFileSync(path.join(KIT, 'yaw', it, YAW_FILE[y] + '.png')).toString('base64')])))),
           tex: fs.readFileSync(path.join(KIT, 'original/hide_shirt_tex.png')).toString('base64') });
      fs.writeFileSync(path.join(DEBUG, key + '.png'), Buffer.from(png.split(',')[1], 'base64'));
    }
  }
  await b.close();
})();
