// THE BOSSES' ATTACKS, IN GENERATED LIGHT.
//
// Owner, 2026-11-24, of the agent's fight: "Why is the boss attk graphics so basic? Why not apply
// vfx ... and create a well made fight? Instead of this bad one." He was right: every attack after
// the rhino was drawn in code out of circles and strokes — an ember bead was an orange dot, the
// staff's sweep a stroked arc, the ember ring an ellipse round the agent's feet.
//
// These are generated effect clips (Higgsfield, Seedance 2.0 on black: assets/source/vfx/
// boss-2026-11-24/, with their prompts), cut into strips by tools/vfxstrip.py and drawn here with
// the 'lighter' blend — black adds nothing, so a strip needs no matte and has no edge to show.
//   ember bolt, burst, fire pillar, staff slash, fire wave      the Eye's agent (amber)
//   floor shock, null bolt, claw rake, glitch burst             NULLFANG (virus violet)
//   the bite, the landing                                       the Wolf King (red)
//   ice shard, shatter                                          CHIME (ice)
// Code places them, times them and scales them; it never draws the picture (the art rule).
// Every one is an ATTACK — in the air, on the floor, where it hurts — never light round a body.
//
// Two ways to use one:
//   bossVfx(name, x, y, opts)       a one-shot: played once at (x, y) and gone (bursts, slashes,
//                                    pillars, bites, landings). opts: h (drawn height, px), flip,
//                                    rot, dur (s), a (alpha), seg (frame segments, see below)
//   drawBossVfxCell(c, name, t, x, y, h, flip, rot, a)
//                                    a LOOPING strip drawn by its owner at time t (a bolt in flight,
//                                    a wave running along the floor, a shock crawling on the ground)
// (x, y) is where the strip's HOT POINT lands (the white core, measured by the cutter), except for
// the strips that stand on the floor (`foot`), whose bottom edge sits at y. A strip that RUNS along the
// floor (`ground`) is laid along its curve (drawBossVfxCell); a pillar stands at its one point.
const BOSS_VFX = {
  glc_storm_snow:     { cells: 8, cw: 256, ch: 256, hot: [0.5, 0.5], loop: 1, fps: 10 },
  glc_storm_gust:     { cells: 8, cw: 384, ch: 228, hot: [0.5, 0.5], loop: 1, fps: 12 },
  glc_thunder_charge: { cells: 8, cw: 224, ch: 224, hot: [0.5, 0.5], dur: 0.85 },
  glc_thunder_bolt:   { cells: 8, cw: 224, ch: 224, hot: [0.5, 0.9018], dur: 0.39 },
  glc_thunder_ice:    { cells: 8, cw: 256, ch: 108, hot: [0.5, 0.78], dur: 0.52, ground: 1, fadeTail: 1 },
  agent_bolt:   { cells: 8,  cw: 323, ch: 96,  hot: [0.879, 0.517], loop: 1, fps: 14 },
  agent_burst:  { cells: 11, cw: 256, ch: 256, hot: [0.469, 0.47],  dur: 0.55 },
  agent_pillar: { cells: 16, cw: 180, ch: 320, hot: [0.522, 0.98],  foot: 1, dur: 0.9 },
  agent_slash:  { cells: 6,  cw: 266, ch: 256, hot: [0.5, 0.5],     dur: 0.3 },
  agent_wave:   { cells: 8,  cw: 442, ch: 128, hot: [0.6, 0.92],    loop: 1, fps: 12, foot: 1, ground: 1 },
  nf_shock:     { cells: 8,  cw: 399, ch: 96,  hot: [0.5, 0.5],     loop: 1, fps: 16, ground: 1 },
  nf_bolt:      { cells: 8,  cw: 222, ch: 96,  hot: [0.703, 0.449], loop: 1, fps: 16 },
  nf_claw:      { cells: 12, cw: 256, ch: 256, hot: [0.533, 0.439], dur: 0.45 },
  nf_burst:     { cells: 6,  cw: 256, ch: 256, hot: [0.489, 0.543], dur: 0.45, fadeTail: 1 },
  alpha_bite:   { cells: 13, cw: 256, ch: 256, hot: [0.493, 0.478], dur: 0.55 },
  alpha_land:   { cells: 10, cw: 338, ch: 160, hot: [0.499, 0.815], foot: 1, ground: 1, dur: 0.6 },
  chime_shard:  { cells: 8,  cw: 299, ch: 128, hot: [0.647, 0.301], loop: 1, fps: 14 },
  chime_burst:  { cells: 10, cw: 256, ch: 256, hot: [0.463, 0.552], dur: 0.5 },
  // HOARFROST'S FOUR (js/hoarfrost.js): ChatGPT's sheets keyed by tools/hoarfrost-fx.py, scaled by tools/hoarfrost-cut.py.
  // The feather is a painted object (`solid`: drawn over, not added as light); it turns end over end, frame by frame.
  hf_ice_feather: { cells: 8, cw: 181, ch: 150, hot: [0.57, 0.499], solid: 1, loop: 1, fps: 14 },
  hf_dive_impact: { cells: 8, cw: 467, ch: 224, hot: [0.547, 0.932], foot: 1, ground: 1, dur: 0.6 },
  hf_hail_gust:   { cells: 8, cw: 282, ch: 224, hot: [0.296, 0.79], dur: 1.0 },
  hf_screech:     { cells: 8, cw: 220, ch: 256, hot: [0.119, 0.364], dur: 0.85 },
  // HER SKILLS (sk_) and THE JUICE (jfx_): the same kind of strip, cut by tools/fxsheets.py from the
  // sheets of docs/logbook/web/skillfx.md and juicefx.md (assets/fx/skill/, assets/fx/juice/cuts.json)
  sk_risecut: { cells: 8, cw: 175, ch: 224, hot: [0.418, 0.634], dur: 0.42 },
  sk_plunge: { cells: 8, cw: 225, ch: 224, hot: [0.476, 0.859], dur: 0.5, foot: 1, ground: 1 },
  sk_purity: { cells: 8, cw: 318, ch: 224, hot: [0.389, 0.585], dur: 0.4 },
  sk_wave: { cells: 8, cw: 331, ch: 224, hot: [0.528, 0.467], loop: 1, fps: 14 },
  sk_reach: { cells: 8, cw: 252, ch: 224, hot: [0.658, 0.364], dur: 0.42 },
  sk_emp: { cells: 8, cw: 375, ch: 224, hot: [0.606, 0.528], loop: 1, fps: 16 },
  sk_thrust: { cells: 8, cw: 181, ch: 224, hot: [0.506, 0.041], dur: 0.42 },
  sk_reflex: { cells: 8, cw: 231, ch: 224, hot: [0.443, 0.601], dur: 0.4 },
  sk_boomer: { cells: 8, cw: 269, ch: 224, hot: [0.5, 0.5], loop: 1, fps: 18 },
  jfx_metal_impact: { cells: 8, cw: 252, ch: 192, hot: [0.251, 0.711], dur: 0.36 },
  jfx_metal_break: { cells: 8, cw: 229, ch: 224, hot: [0.458, 0.445], dur: 0.6, fadeTail: 1 },
  jfx_plate_impact: { cells: 8, cw: 234, ch: 192, hot: [0.271, 0.612], dur: 0.36 },
  jfx_plate_break: { cells: 8, cw: 239, ch: 224, hot: [0.474, 0.548], dur: 0.6, fadeTail: 1 },
  jfx_spark_impact: { cells: 8, cw: 216, ch: 192, hot: [0.313, 0.627], dur: 0.36 },
  jfx_spark_break: { cells: 8, cw: 250, ch: 224, hot: [0.526, 0.529], dur: 0.6, fadeTail: 1 },
  jfx_crystal_impact: { cells: 8, cw: 219, ch: 192, hot: [0.261, 0.688], dur: 0.36 },
  jfx_crystal_break: { cells: 8, cw: 238, ch: 224, hot: [0.506, 0.485], dur: 0.6, fadeTail: 1 },
  jfx_ice_impact: { cells: 8, cw: 201, ch: 192, hot: [0.272, 0.632], dur: 0.36 },
  jfx_ice_break: { cells: 8, cw: 234, ch: 224, hot: [0.505, 0.565], dur: 0.6, fadeTail: 1 },
  jfx_slag_impact: { cells: 8, cw: 240, ch: 192, hot: [0.29, 0.839], dur: 0.36 },
  jfx_slag_break: { cells: 8, cw: 232, ch: 224, hot: [0.481, 0.6], dur: 0.6, fadeTail: 1 },
  jfx_ichor_impact: { cells: 8, cw: 202, ch: 192, hot: [0.284, 0.634], dur: 0.36 },
  jfx_ichor_break: { cells: 8, cw: 235, ch: 224, hot: [0.493, 0.523], dur: 0.6, fadeTail: 1 },
  jfx_chitin_impact: { cells: 8, cw: 217, ch: 192, hot: [0.292, 0.629], dur: 0.36 },
  jfx_chitin_break: { cells: 8, cw: 236, ch: 224, hot: [0.478, 0.526], dur: 0.6, fadeTail: 1 },
  jfx_wax_impact: { cells: 8, cw: 216, ch: 192, hot: [0.311, 0.609], dur: 0.36 },
  jfx_wax_break: { cells: 8, cw: 235, ch: 224, hot: [0.505, 0.456], dur: 0.6, fadeTail: 1 },
  jfx_cloth_impact: { cells: 8, cw: 212, ch: 192, hot: [0.364, 0.619], dur: 0.36 },
  jfx_cloth_break: { cells: 8, cw: 214, ch: 224, hot: [0.483, 0.532], dur: 0.6, fadeTail: 1 },
  jfx_dust_grass: { cells: 8, cw: 249, ch: 128, hot: [0.507, 0.973], dur: 0.45, foot: 1 },
  jfx_dust_metal: { cells: 8, cw: 272, ch: 128, hot: [0.519, 0.955], dur: 0.45, foot: 1 },
  jfx_dust_rock: { cells: 8, cw: 292, ch: 128, hot: [0.522, 0.971], dur: 0.45, foot: 1 },
  jfx_dust_slag: { cells: 8, cw: 251, ch: 128, hot: [0.513, 0.971], dur: 0.45, foot: 1 },
  jfx_dust_ice: { cells: 8, cw: 283, ch: 128, hot: [0.505, 0.969], dur: 0.45, foot: 1 },
  jfx_dust_org: { cells: 8, cw: 289, ch: 128, hot: [0.522, 0.985], dur: 0.45, foot: 1 },
  jfx_dust_silk: { cells: 8, cw: 322, ch: 128, hot: [0.507, 0.963], dur: 0.45, foot: 1 },
  jfx_dust_sand: { cells: 8, cw: 237, ch: 128, hot: [0.527, 0.974], dur: 0.45, foot: 1 },
};
const BOSS_VFX_LIVE = [];
const bossVfxKey = n => 'bvfx_' + n;

function bossVfxReady(name) {
  const k = bossVfxKey(name);
  if (typeof mediaFetch === 'function') mediaFetch(k, 1);
  const im = typeof MEDIA_RAW !== 'undefined' ? MEDIA_RAW[k] : null;
  return im && im.naturalWidth ? im : null;
}
// ask for every strip of a fight when the fight begins: an effect that arrives after its blow
// is a blow with no picture
function bossVfxPrefetch(names) { for (const n of names) bossVfxReady(n); }

// A STRIP THAT STANDS ON THE FLOOR LIES ALONG IT (owner, 2026-11-27: "when the wolf jumps, it
// creates a straight red line underneath it instead of a red effect underneath it that goes with
// the terrain curves"; "The agent's fire after effect ... should walk on the terrain, not to the
// sides horizontally. It should follow the natural terrain"). A floor strip (`ground`) was
// one flat rectangle: on a mound its middle sank into the ground and its ends hung in the air. It
// is drawn now as columns, each set on the surface under it (fxSurfaceY, walked out from the
// centre as fxWalk does), and it ENDS where the ground ends — a drop or a wall — as the blow does.
// tests/ground-fx.cjs.
const VFX_DRAPE = { colW: 10, reach: 40 };
const VFX_DRAPE_Y = new Float32Array(256);
function drawBossVfxCell(c, name, cell, x, y, h, flip, rot, a, wk) {
  const V = BOSS_VFX[name], im = V && bossVfxReady(name);
  if (!im || !(a > 0.01) || !(h > 1)) return false;
  const n = V.cells, i = V.loop ? ((Math.floor(cell) % n) + n) % n : clamp(Math.floor(cell), 0, n - 1);
  const sw = im.naturalWidth / n, sh = im.naturalHeight, w = h * sw / sh * (wk || 1);
  c.save();
  c.globalCompositeOperation = V.solid ? 'source-over' : 'lighter'; c.globalAlpha = Math.min(1, a);
  const drape = V.ground && !rot && typeof fxSurfaceY === 'function' && typeof G !== 'undefined' && G.grid;
  let draped = false;
  if (drape) {
    // the columns, in the strip's own frame (flip mirrors them in the world); the surface read at every
    // column EDGE, walked out from the hot point both ways (so a column is only ever set on ground it
    // is joined to), and each column sheared from its left edge's height to its right edge's, so the
    // strip bends along the curve in one piece instead of stepping
    const N = Math.min(254, Math.max(3, Math.ceil(w / VFX_DRAPE.colW))), cw = w / N, x0 = -V.hot[0] * w;
    const s0 = fxSurfaceY(x, y, VFX_DRAPE.reach);
    if (!isNaN(s0)) {
      draped = true;
      const fs = flip ? -1 : 1, c0 = clamp(Math.round(-x0 / cw), 0, N), E = VFX_DRAPE_Y, step = Math.max(18, cw * 1.7);
      let prev = s0;
      for (let j = c0; j <= N; j++) { E[j] = isNaN(prev) ? NaN : fxSurfaceY(x + fs * (x0 + j * cw), prev, j === c0 ? VFX_DRAPE.reach : step); prev = E[j]; }
      prev = E[c0];
      for (let j = c0 - 1; j >= 0; j--) { E[j] = isNaN(prev) ? NaN : fxSurfaceY(x + fs * (x0 + j * cw), prev, step); prev = E[j]; }
      c.translate(x, y); if (flip) c.scale(-1, 1);
      const m = c.getTransform();
      for (let j = 0; j < N; j++) {
        if (isNaN(E[j]) || isNaN(E[j + 1])) continue;                  // past a drop or a wall: it ends
        const a0 = clamp(E[j] - s0, -80, 80), a1 = clamp(E[j + 1] - s0, -80, 80);
        c.setTransform(m); c.translate(x0 + j * cw, a0); c.transform(1, (a1 - a0) / cw, 0, 1, 0, 0);
        c.drawImage(im, i * sw + j * sw / N, 0, sw / N, sh, 0, -V.hot[1] * h, cw, h);   // (no overlap: under the additive blend an overlap is a bright seam)
      }
    }
  }
  if (!draped) {
    c.translate(x, y); if (rot) c.rotate(rot); if (flip) c.scale(-1, 1);
    c.drawImage(im, i * sw, 0, sw, sh, -V.hot[0] * w, -V.hot[1] * h, w, h);
  }
  c.restore();
  return true;
}
// a looping strip by its owner's clock
function drawBossVfxLoop(c, name, t, x, y, h, flip, rot, a, wk) {
  const V = BOSS_VFX[name]; if (!V) return false;
  return drawBossVfxCell(c, name, (t || 0) * (V.fps || 12), x, y, h, flip, rot, a == null ? 1 : a, wk);
}

// seg: [[fromCell, toCell, seconds], ...] — a strip whose beats are not evenly spaced in time
// (the pillar: a fast rise, a held column, a slower collapse)
function bossVfx(name, x, y, o) {
  const V = BOSS_VFX[name]; if (!V) return null;
  o = o || {};
  bossVfxReady(name);
  const f = { name, x, y, t: 0, h: o.h || V.ch * (o.s || 1) * 0.5, wk: o.wk || 1, flip: !!o.flip, rot: o.rot || 0,
    dur: o.dur || V.dur || 0.5, a: o.a == null ? 1 : o.a, seg: o.seg || null, follow: o.follow || null };
  if (f.seg) f.dur = f.seg.reduce((s, q) => s + q[2], 0);
  if (BOSS_VFX_LIVE.length > 48) BOSS_VFX_LIVE.shift();
  BOSS_VFX_LIVE.push(f);
  return f;
}
function bossVfxCellAt(f) {
  const V = BOSS_VFX[f.name];
  if (f.seg) {
    let t = f.t;
    for (const [a, b, d] of f.seg) { if (t <= d) return a + (b - a) * clamp(t / d, 0, 1); t -= d; }
    return f.seg[f.seg.length - 1][1];
  }
  return clamp(f.t / f.dur, 0, 0.999) * V.cells;
}
function updateBossVfx(dt) {
  for (let i = BOSS_VFX_LIVE.length - 1; i >= 0; i--) {
    const f = BOSS_VFX_LIVE[i]; f.t += dt;
    if (f.follow) { const p = f.follow(); if (p) { f.x = p[0]; f.y = p[1]; } }
    if (f.t >= f.dur) BOSS_VFX_LIVE.splice(i, 1);
  }
}
function drawBossVfx(c) {
  if (typeof G !== 'undefined' && G.artProbe) return;     // (the art probe measures bodies, not effects)
  for (const f of BOSS_VFX_LIVE) {
    const V = BOSS_VFX[f.name], k = f.t / f.dur;
    // the last fifth fades (a strip that ends on its own dark cell needs none; one that holds — the
    // glitch burst — is faded by code)
    const a = f.a * (V.fadeTail ? Math.pow(1 - clamp((k - 0.45) / 0.55, 0, 1), 1.4) : (k > 0.8 ? (1 - k) / 0.2 : 1));
    drawBossVfxCell(c, f.name, bossVfxCellAt(f), f.x, f.y, f.h, f.flip, f.rot, a, f.wk);
  }
}
function clearBossVfx() { BOSS_VFX_LIVE.length = 0; }
