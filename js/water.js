// ===========================================================================
// THE WATER, AND EVERY OTHER LIQUID (owner, 2026-11-30, on the drowned canal
// SW7: "water that has lines in it instead of actual water texture with water
// effects, maybe some waves" — and then "Also, splashing sounds, ripple in the
// water when I walk on, or splashes, all of that. I need juice to be in the game
// for all kingdoms.").
//
// The water was a gradient with sine STROKES for its caustics, line streaks for
// its current and a two-line surface. Now every liquid in the game is drawn
// from the owner's Higgsfield plates (assets/source/logbook/water/, cut by
// tools/waterfx.py into assets/fx/water/):
//
//   THE BODY. The plate's own underwater picture, scrolled as TWO layers at
//     different speeds (the far one mirrored), tinted per room (AQ_LOOK), its
//     light shafts added from the plate and swaying; darker with depth. What is
//     in it stays visible: the fish are drawn between the layers, her legs and
//     the floats' hulls under a body that is only part clear at the top.
//   THE SURFACE. A band cut from the plate's own waves, drawn in narrow columns
//     each set on the moving line: a SUM OF TRAVELLING WAVES (aqWave) plus the
//     packets every ripple sends out both ways. Its highlights brighten where a
//     column faces the light and rides a crest — the plate's light, never a
//     stroked line. With a current (SW7) the waves, the band and both layers
//     move downstream, and flotsam (the generated plates) drifts on it.
//   RIPPLES are displacement of that surface (aqRipple) — where she wades,
//     lands on a float, falls in, climbs out; where a fish breaks it, a plank
//     comes up, a float bobs, her blade strikes it. Never a ring of light.
//   SPLASHES are the generated splash, cut into eight frames (aqSplash), with
//     the drops thrown by the particle system until a sequence is fired
//     (docs/logbook/web/waterfx.md).
//   SOUND. Every cue a CC0 recording (tools/water-audio.py, assets/CREDITS.md):
//     wading, in, out, a fish breaching, a float bobbing, a blade into water,
//     the water lapping (looped near it) and under it (looped while she is in,
//     the score stepping back): never an oscillator, never the same take twice.
//   THE FOUNDRY'S MELT. The same machine in molten iron (AQ_LOOK.melt): the
//     plates' structure gradient-mapped to hot metal until its own plate is
//     fired, the frame bent by heat above it, bubbles that pop, the sizzle and
//     fire-splash of what falls in. The baked trench tile keeps only its crust
//     (game.js asks aqMeltLive).
//
// Names: `aq`/`AQ_`. Rooms: the swamp's (SW1, SW3, SW6-SW8), the sewer's
// channels (GB*), the Foundry's '^' (zone C). tests/water.cjs.
// ===========================================================================

const AQ_ART = {
  aq_body_a: 'assets/fx/water/body_a.webp', aq_body_b: 'assets/fx/water/body_b.webp',
  aq_shafts: 'assets/fx/water/shafts.webp', aq_surf: 'assets/fx/water/surf.webp',
  aq_splash_0: 'assets/fx/water/splash_0.webp', aq_splash_1: 'assets/fx/water/splash_1.webp',
  aq_melt_body: 'assets/fx/water/melt_body.webp', aq_melt_surf: 'assets/fx/water/melt_surf.webp',
  aq_drum: 'assets/fx/water/flot_drum.webp', aq_crate: 'assets/fx/water/flot_crate.webp',
  aq_buoy: 'assets/fx/water/flot_buoy.webp', aq_lid: 'assets/fx/water/flot_lid.webp',
  aq_elbow: 'assets/fx/water/flot_elbow.webp', aq_plank: 'assets/fx/water/flot_plank.webp',
};
// each room's water: its tint over the plate, how clear its top is, the colour
// it goes to at depth, its shafts, how far it scrolls on its own
const AQ_LOOK = {
  canal:  { tint: '#e6fff6', a: 0.70, deep: [3, 26, 30], deepA: 0.9, dark: 150, shaft: 0.38, glint: 1.0, amp: 1.0, lift: 0.16 },
  run:    { tint: '#d2f4ff', a: 0.72, deep: [2, 20, 32], deepA: 0.92, dark: 130, shaft: 0.34, glint: 1.0, amp: 1.15, lift: 0.14 },
  outfall:{ tint: '#a9c4b0', a: 0.8, deep: [6, 22, 16], deepA: 0.92, dark: 70, shaft: 0.26, glint: 0.8, amp: 0.8, lift: 0.08 },
  wallow: { tint: '#a8bc98', a: 0.82, deep: [6, 18, 12], deepA: 0.94, dark: 90, shaft: 0.22, glint: 0.7, amp: 0.85, lift: 0.06 },
  sewer:  { tint: '#c6d4ae', a: 0.80, deep: [8, 16, 10], deepA: 0.9, dark: 34, shaft: 0.16, glint: 0.6, amp: 0.6, lift: 0.04 },
  melt:   { melt: 1, bodyOff: 110, a: 1, deep: [40, 8, 2], deepA: 0.85, dark: 30, shaft: 0, glint: 1.2, amp: 1.3, lift: 0 },
};
const AQ_ROOM = { SW6: 'canal', SW7: 'run', SW8: 'run', SW1: 'outfall', SW3: 'wallow' };
const AQ = {
  t: 0, rips: [], fx: [], flot: [], step: 4,
  bandH: 34,          // px the surface band stands deep on screen (the plate's waves, seen low; squashed less, its crests do not close into stripes)
  uK: 1.25,           // band px per world px (tools/waterfx.py sizes the band as it is drawn)
  bK: 0.85,           // world px per plate px in the body
  in: false, wadeT: 0, outT: 0, bobT: 0, meltT: 0, bubT: 0, strikeT: 0,
  amb: {}, ambWant: {}, meltRuns: null, meltGrid: null, room: null,
  heard: [],          // the last cues asked for (tests/water.cjs)
  drawn: [],          // the last spans drawn from the plate, and where (tests/water.cjs)
};

// ---- the takes (tools/water-audio.py) and their measured loudest 100 ms ----
// (assets/source/audio/water/cuts.json): each take's level is set off its own
// measurement, so a quiet recording is lifted to the same floor as a loud one
const AQ_SFX_DIR = 'assets/sfx/water/';
const AQ_RMS = { aq_wade1: 0.217, aq_wade2: 0.215, aq_wade3: 0.201, aq_wade4: 0.226, aq_wade5: 0.208, aq_in1: 0.248, aq_in2: 0.216, aq_in3: 0.247, aq_in4: 0.24, aq_out1: 0.174, aq_out2: 0.237, aq_out3: 0.217, aq_breach1: 0.225, aq_breach2: 0.222, aq_breach3: 0.206, aq_bob1: 0.225, aq_bob2: 0.221, aq_bob3: 0.21, aq_strike1: 0.216, aq_strike2: 0.201, aq_bubble1: 0.249, aq_bubble2: 0.297, aq_bubble3: 0.216, aq_sizzle1: 0.209, aq_sizzle2: 0.254, aq_fire1: 0.207, aq_fire2: 0.231 };
const AQ_LOOP_RMS = { amb_aqlap: 0.027, amb_aqunder: 0.139, amb_aqmelt: 0.052 };
function aqTake(k, m, rate) { return [k, Math.min(1.1, 0.15 / (AQ_RMS[k] || 0.16) * (m || 1)), rate || 1]; }
const AQ_VOICE = {
  aq_wade: [aqTake('aq_wade1', 1.0), aqTake('aq_wade2', 1.0), aqTake('aq_wade3', 1.0), aqTake('aq_wade4', 1.0), aqTake('aq_wade5', 1.0)],
  aq_in: [aqTake('aq_in1', 1.25), aqTake('aq_in2', 1.25), aqTake('aq_in3', 1.25), aqTake('aq_in4', 1.25)],
  aq_out: [aqTake('aq_out1', 1.15), aqTake('aq_out2', 1.15), aqTake('aq_out3', 1.15)],
  aq_breach: [aqTake('aq_breach1', 1.1), aqTake('aq_breach2', 1.1), aqTake('aq_breach3', 1.1)],
  aq_bob: [aqTake('aq_bob1', 1.0), aqTake('aq_bob2', 1.0), aqTake('aq_bob3', 1.0)],
  aq_strike: [aqTake('aq_strike1', 1.15), aqTake('aq_strike2', 1.15)],
  aq_bubble: [aqTake('aq_bubble1', 1.0), aqTake('aq_bubble2', 1.0), aqTake('aq_bubble3', 1.0)],
  aq_sizzle: [aqTake('aq_sizzle1', 1.15), aqTake('aq_sizzle2', 1.15)],
  aq_fire: [aqTake('aq_fire1', 1.15), aqTake('aq_fire2', 1.15)],
};
// a loop's element volume: its mean level brought to one floor (js/water.js aqAmbSet scales it)
const AQ_AMB_LV = {};
for (const k in AQ_LOOP_RMS) AQ_AMB_LV[k] = Math.min(1, 0.08 / AQ_LOOP_RMS[k]);

(function aqInstall() {
  if (typeof MEDIA_SRC === 'undefined') return;
  if (MEDIA_SRC.images) for (const k in AQ_ART) if (!MEDIA_SRC.images[k]) MEDIA_SRC.images[k] = AQ_ART[k];
  if (MEDIA_SRC.audio) for (const k in AQ_RMS) if (!MEDIA_SRC.audio[k]) MEDIA_SRC.audio[k] = AQ_SFX_DIR + k + '.ogg';
  if (MEDIA_SRC.amb) for (const k in AQ_LOOP_RMS) if (!MEDIA_SRC.amb[k]) MEDIA_SRC.amb[k] = AQ_SFX_DIR + k + '.ogg';
  if (typeof FIGHT_VOICE !== 'undefined') {
    Object.assign(FIGHT_VOICE, AQ_VOICE);
    // a fish breaking the surface is a fish, too: its recorded jump among the leap's takes
    if (FIGHT_VOICE.pir_leap) FIGHT_VOICE.pir_leap = FIGHT_VOICE.pir_leap.concat([aqTake('aq_breach1', 0.9), aqTake('aq_breach2', 0.9)]);
    if (FIGHT_VOICE.pir_back) FIGHT_VOICE.pir_back = FIGHT_VOICE.pir_back.concat([aqTake('aq_breach3', 0.85)]);
  }
})();
function aqImg(k) {
  if (typeof MEDIA_IMG === 'undefined') return null;
  const im = MEDIA_IMG[k];
  if (im && (im.naturalWidth || im.width)) return im;
  if (typeof mediaFetch === 'function') mediaFetch(k);
  return null;
}
function aqW(im) { return im.naturalWidth || im.width; }
function aqH(im) { return im.naturalHeight || im.height; }
// a plate tinted once per look (multiply, its own alpha kept) and kept
const AQ_TINTED = {};
function aqTinted(k, tint) {
  const id = k + '|' + (tint || '');
  if (AQ_TINTED[id]) return AQ_TINTED[id];
  const im = aqImg(k);
  if (!im) return null;
  if (!tint || typeof document === 'undefined') return (AQ_TINTED[id] = im);
  const cv = document.createElement('canvas'); cv.width = aqW(im); cv.height = aqH(im);
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = tint; x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0);
  return (AQ_TINTED[id] = cv);
}
// a column of the band from u, wrapping round the plate's seamless end (split in two, never clamped:
// a clamped column repeats and the band shows a seam)
function aqStrip(x2, im, u, uw, sw, sh, dx, dy, dw, dh) {
  if (u + uw <= sw) { x2.drawImage(im, u, 0, uw, sh, dx, dy, dw, dh); return; }
  const a = sw - u, k = a / uw, w1 = Math.round(dw * k);
  if (a > 0.01 && w1 > 0) x2.drawImage(im, u, 0, a, sh, dx, dy, w1, dh);
  if (dw - w1 > 0) x2.drawImage(im, 0, 0, uw - a, sh, dx + w1, dy, dw - w1, dh);
}
// one scratch canvas, grown as needed and reused (never allocated per frame)
let AQ_SCRATCH = null;
function aqScratch(w, h) {
  if (typeof document === 'undefined') return null;
  if (!AQ_SCRATCH) AQ_SCRATCH = document.createElement('canvas');
  if (AQ_SCRATCH.width < w || AQ_SCRATCH.height < h) { AQ_SCRATCH.width = Math.max(AQ_SCRATCH.width, w); AQ_SCRATCH.height = Math.max(AQ_SCRATCH.height, h); }
  return AQ_SCRATCH;
}
function aqQ() { return typeof QNAME !== 'undefined' && QNAME === 'low' ? 5 : 4; }
// the part of the world on screen (with a margin), at any zoom
function aqView() {
  const z = (typeof cam !== 'undefined' && cam.zoom) || 1;
  const L = (typeof camSX === 'function' ? camSX() : 0) + 480 * (1 - 1 / z) - 60;
  return [L, L + 960 / z + 120];
}

// ---- the surface: travelling waves, and the packets every ripple sends out ----
// `look` sets the height; `cur` carries the waves downstream
function aqWaveBase(x, t, amp, cur) {
  const u = x - (cur || 0) * t * 0.7;
  return (Math.sin(u * 0.040 - t * 1.9) * 1.5 + Math.sin(u * 0.093 + t * 2.7 + 1.3) * 0.9
        + Math.sin(u * 0.021 - t * 0.7 + 0.5) * 1.1 + Math.sin(u * 0.17 - t * 4.1 + 2.2) * 0.45) * (amp || 1);
}
function aqRippleAt(x, y) {
  let d = 0;
  for (const r of AQ.rips) {
    if (Math.abs(r.y - y) > 40) continue;
    const dx = Math.abs(x - r.x), front = r.c * r.t, e = (dx - front) / (r.L * 0.9);
    if (e > 3 || e < -3) continue;
    const fade = Math.pow(1 - r.t / r.T, 1.5);
    d += r.a * fade * Math.exp(-e * e) * Math.cos(2 * Math.PI * (dx - front) / r.L);
  }
  return d;
}
function aqWave(x, t, look, cur, surf) { return aqWaveBase(x, t, look ? look.amp : 1, cur) + aqRippleAt(x, surf != null ? surf : 0); }
// a ripple: the surface pushed down where it broke and the packet running out both ways
function aqRipple(x, y, k) {
  k = k == null ? 1 : k;
  AQ.rips.push({ x, y, t: 0, T: 0.9 + k * 0.7, a: 1.6 + 2.6 * k, L: 12 + 10 * k, c: 60 + 55 * k });
  if (AQ.rips.length > 40) AQ.rips.shift();
}
// a splash: the generated splash, in eight frames, on the line; the drops it throws
// `kind` names which generated sequence plays when it is on disk (tools/waterfx.py cuts them from the 8-frame
// sheets of docs/logbook/web/waterfx.md): 'step' (a wading foot), 'out' (climbing out), 'breach' (a fish), or the
// main fall-in splash; molten iron has its own. Owner, 2026-11-30: "The splash needs a real animation, not one
// picture growing ... multiple frames".
function aqSplash(x, y, k, melt, kind) {
  k = k == null ? 1 : k;
  AQ.fx.push({ x, y, t: 0, T: 0.42 + 0.22 * k, k, v: Math.random() < 0.5 ? 0 : 1, flip: Math.random() < 0.5, melt: !!melt, kind: kind || '' });
  if (AQ.fx.length > 24) AQ.fx.shift();
  aqRipple(x, y, Math.min(1.4, k));
  if (typeof addPart === 'function') {
    const n = Math.round(8 * k);
    for (let i = 0; i < n; i++)
      addPart(x + rnd(-12, 12) * k, y - 3, rnd(-140, 140) * k, rnd(-360, -120) * k, rnd(0.3, 0.6),
        melt ? (i % 2 ? '#ffb040' : '#ffe8a0') : (i % 3 ? '#cdf6ec' : '#f4fffc'), rnd(1.4, 2.8), 1500, !!melt);
  }
}
// ---- sound: recordings only (FIGHT_VOICE plays them, never the same take twice) ----
function aqCue(n) {
  AQ.heard.push(n); if (AQ.heard.length > 60) AQ.heard.shift();
  if (typeof sfx === 'function') sfx(n);
}

// ---- the body and its surface, one span of liquid ---------------------------
// o: { X0, X1, surf, B (the deepest it is drawn to), bed(x) -> y of its floor
//      (null: B everywhere), look, cur, under(c2) (what swims in it), hole
//      [x, y, w, h] (a thing the water must not be drawn over: Bilge's deck) }
function aqDrawBody(c2, o) {
  const look = o.look || AQ_LOOK.canal, t = AQ.t, cur = o.cur || 0;
  const [vL, vR] = aqView();
  const step = aqQ();
  const xa = Math.max(o.X0, Math.floor(vL / step) * step), xb = Math.min(o.X1, vR);
  if (xa >= xb) return false;
  const imA = look.melt ? aqImg('aq_melt_body') : aqTinted('aq_body_a', look.tint);
  const imS = look.melt ? aqImg('aq_melt_surf') : aqTinted('aq_surf', look.tint);
  if (!imA || !imS) return false;                      // not here yet: the caller keeps its old drawing
  const imB = look.melt ? null : aqTinted('aq_body_b', look.tint);
  const B = o.B;
  const bedAt = o.bed || (() => B);
  // the line and the bed, column by column
  const P = [], Q = [];
  for (let x = xa; x <= xb + step; x += step) {
    const xx = Math.min(x, o.X1);
    P.push(xx, o.surf + aqWave(xx, t, look, cur, o.surf));
    Q.push(Math.max(o.surf, bedAt(xx)));
    if (xx >= o.X1) break;
  }
  const n = P.length / 2;
  let i0 = 0, i1 = n - 1;
  while (i0 < i1 && Q[i0] <= o.surf + 1) i0++;
  while (i1 > i0 && Q[i1] <= o.surf + 1) i1--;
  i0 = Math.max(0, i0 - 1); i1 = Math.min(n - 1, i1 + 1);
  if (i1 <= i0) return false;
  const x0 = P[i0 * 2], x1 = P[i1 * 2];
  c2.save();
  c2.beginPath();
  c2.moveTo(P[i0 * 2], P[i0 * 2 + 1]);
  for (let i = i0; i <= i1; i++) c2.lineTo(P[i * 2], P[i * 2 + 1]);
  for (let i = i1; i >= i0; i--) c2.lineTo(P[i * 2], Q[i]);
  c2.closePath();
  if (o.hole) { const h = o.hole; c2.rect(h[0], h[1], h[2], h[3]); c2.clip('evenodd'); } else c2.clip();
  const top = o.surf - 8 - (look.bodyOff || 0), deepest = Math.max(...Q.slice(i0, i1 + 1));
  // ---- layer A: the near water, drifting with the current ----
  const bk = AQ.bK, TW = aqW(imA) * bk, TH = aqH(imA) * bk;
  const tile = (im, off, alpha, flip, y0, th) => {
    const tw = aqW(im) * bk;
    let sx = x0 - ((((x0 - off) % tw) + tw) % tw);
    c2.globalAlpha = alpha;
    for (; sx < x1; sx += tw) {
      if (flip) { c2.save(); c2.translate(sx + tw, y0); c2.scale(-1, 1); c2.drawImage(im, 0, 0, tw, th); c2.restore(); }
      else c2.drawImage(im, sx, y0, tw, th);
    }
  };
  tile(imA, t * (7 + cur * 0.9), look.a, false, top, TH);
  // below the plate's depth: its own darkest
  if (deepest > top + TH - 2) {
    c2.globalAlpha = look.a;
    c2.fillStyle = 'rgb(' + look.deep.join(',') + ')';
    c2.fillRect(x0, top + TH - 2, x1 - x0, deepest - (top + TH) + 6);
  }
  c2.globalAlpha = 1;
  // ---- what swims in it, between the layers ----
  if (o.under) o.under(c2);
  // ---- layer B: the far water, mirrored, the other way and slower ----
  if (imB) tile(imB, -t * (4 - cur * 0.55), 0.38, true, top + 6, aqH(imB) * bk);
  // ---- depth: it closes over what is lower ----
  const dg = c2.createLinearGradient(0, o.surf + 14, 0, o.surf + look.dark);
  const dc = look.deep.join(',');
  dg.addColorStop(0, 'rgba(' + dc + ',0)'); dg.addColorStop(1, 'rgba(' + dc + ',' + look.deepA + ')');
  c2.globalAlpha = 1; c2.fillStyle = dg;
  c2.fillRect(x0, o.surf + 14, x1 - x0, Math.max(0, deepest - o.surf));
  // ---- the plate's light shafts, swaying ----
  const sh = look.shaft && aqImg('aq_shafts');
  if (sh) {
    c2.globalCompositeOperation = 'lighter';
    tile(sh, Math.sin(t * 0.17) * 60 + t * (3 + cur * 0.4), look.shaft * (0.8 + 0.2 * Math.sin(t * 0.6)), false, top + 2, aqH(sh) * bk);
    c2.globalCompositeOperation = 'source-over';
  }
  // the melt lights itself (the room's grade would turn iron into brown paint)
  if (look.melt) {
    c2.globalCompositeOperation = 'lighter';
    tile(imA, t * 9, 0.35, false, top, TH);
    c2.globalCompositeOperation = 'source-over';
  }
  // ---- the surface: the plate's waves, column by column on the moving line ----
  // Laid into a scratch canvas first, at whole pixels, so neighbouring columns
  // meet edge to edge (drawn straight onto the scaled frame, the half-clear foot
  // of each overlapped the next and every seam showed as a tick), then put down
  // in one piece inside the water's outline.
  const sw = aqW(imS), shh = aqH(imS), uK = AQ.uK, bh = AQ.bandH * (look.melt ? 0.9 : 1);
  const scroll = t * (5 + cur * 1.0);
  const m = c2.getTransform ? c2.getTransform() : { a: 1 };
  const S = Math.abs(m.a) > 1.4 ? 2 : 1, pad = 14;
  const bx0 = P[i0 * 2], bw = Math.ceil(P[i1 * 2] - bx0) + step, by0 = o.surf - pad, bhh = Math.ceil(bh + pad * 2);
  const cv = aqScratch(bw * S, bhh * S);
  if (cv) {
    const x2 = cv.getContext('2d');
    x2.setTransform(1, 0, 0, 1, 0, 0);
    x2.globalCompositeOperation = 'copy'; x2.globalAlpha = 1; x2.fillStyle = 'rgba(0,0,0,0)'; x2.fillRect(0, 0, cv.width, cv.height);
    x2.globalCompositeOperation = 'source-over';
    const cwp = step * S, uw = step * uK;
    for (let i = i0; i < i1; i++) {
      const x = P[i * 2], y = P[i * 2 + 1];
      let u = (((x + scroll) * uK) % sw + sw) % sw;
      aqStrip(x2, imS, u, uw, sw, shh, Math.round((x - bx0) * S), (y - 1 - by0) * S, cwp, bh * S);
    }
    // its light: the plate's own highlights, brighter where a column faces the sky and rides a crest
    x2.globalCompositeOperation = 'lighter';
    for (let i = Math.max(i0, 1); i < Math.min(i1, n - 1); i++) {
      const x = P[i * 2], y = P[i * 2 + 1];
      const slope = (P[i * 2 + 3] - P[i * 2 - 1]) / (2 * step);
      const k = (0.02 + (o.surf - y) * 0.045 - slope * 0.6) * look.glint;
      if (k <= 0.02) continue;
      let u = (((x + scroll) * uK) % sw + sw) % sw;
      x2.globalAlpha = Math.min(0.35, k);
      aqStrip(x2, imS, u, uw, sw, shh * 0.55, Math.round((x - bx0) * S), (y - 1 - by0) * S, cwp, bh * 0.55 * S);
    }
    x2.globalCompositeOperation = 'source-over'; x2.globalAlpha = 1;
    c2.globalAlpha = 1;
    c2.drawImage(cv, 0, 0, bw * S, bhh * S, bx0, by0, bw, bhh);
    // molten iron is its own light: the surface added over itself once more
    if (look.melt) { c2.globalCompositeOperation = 'lighter'; c2.globalAlpha = 0.45; c2.drawImage(cv, 0, 0, bw * S, bhh * S, bx0, by0, bw, bhh); c2.globalCompositeOperation = 'source-over'; c2.globalAlpha = 1; }
  }
  // what was drawn where (tests/water.cjs reads the frame through it)
  const tm = c2.getTransform ? c2.getTransform() : null;
  AQ.drawn.push({ room: G.roomId, X0: x0, X1: x1, surf: o.surf, deep: deepest, melt: !!look.melt, m: tm ? [tm.a, tm.b, tm.c, tm.d, tm.e, tm.f] : null });
  if (AQ.drawn.length > 24) AQ.drawn.shift();
  c2.globalCompositeOperation = 'source-over';
  c2.globalAlpha = 1;
  c2.restore();
  return true;
}

// ---- splashes over the line ----------------------------------------------------
const AQ_MELT_SPLASH = {};
const AQ_FX_ON = new Set((typeof window !== 'undefined' && window.FX_WATER) || []);
(function aqSeqInstall() {
  if (typeof MEDIA_SRC === 'undefined' || !MEDIA_SRC.images) return;
  for (const n of AQ_FX_ON) if (/^(splash_(step|out|breach)|melt_splash)_\d$/.test(n)) MEDIA_SRC.images['aq_' + n] = 'assets/fx/water/' + n + '.webp';
})();
function aqSplashIm(v, melt, kind) {
  // a real sequence of its own kind first, when it has been fired and cut
  const own = melt ? 'melt_splash_' + v : kind ? 'splash_' + kind + '_' + v : '';
  if (own && AQ_FX_ON.has(own)) { const im = aqImg('aq_' + own); if (im) return im; }
  const k = 'aq_splash_' + v;
  if (!melt) return aqImg(k);
  if (AQ_MELT_SPLASH[v]) return AQ_MELT_SPLASH[v];
  const im = aqImg(k);
  if (!im || typeof document === 'undefined') return null;
  // the same splash thrown in molten iron: its own shape, hot (until its own sequence is fired)
  const cv = document.createElement('canvas'); cv.width = aqW(im); cv.height = aqH(im);
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = '#ff8a26'; x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0);
  return (AQ_MELT_SPLASH[v] = cv);
}
function aqDrawSplashes(c2, test) {
  for (const f of AQ.fx) {
    if (test && !test(f)) continue;
    const im = aqSplashIm(f.v, f.melt, f.kind);
    if (!im) continue;
    const fr = Math.min(7, Math.floor(f.t / f.T * 8)), cw = aqW(im) / 8, ch = aqH(im);
    const w = 96 * f.k, h = w * ch / cw;
    c2.save();
    if (f.melt) c2.globalCompositeOperation = 'lighter';
    c2.translate(f.x, f.y + 4);
    if (f.flip) c2.scale(-1, 1);
    c2.drawImage(im, fr * cw, 0, cw, ch, -w / 2, -h, w, h);
    c2.restore();
  }
}

// ---- per frame -------------------------------------------------------------------
function aqStep(dt) {
  AQ.t += dt;
  for (const r of AQ.rips) r.t += dt;
  if (AQ.rips.length && AQ.rips[0].t >= AQ.rips[0].T) AQ.rips = AQ.rips.filter(r => r.t < r.T);
  for (const f of AQ.fx) f.t += dt;
  if (AQ.fx.length && AQ.fx[0].t >= AQ.fx[0].T) AQ.fx = AQ.fx.filter(f => f.t < f.T);
  AQ.wadeT -= dt; AQ.outT -= dt; AQ.bobT -= dt; AQ.meltT -= dt; AQ.bubT -= dt; AQ.strikeT -= dt;
  if (G.roomId !== AQ.room) { AQ.room = G.roomId; AQ.rips = []; AQ.fx = []; AQ.flot = []; AQ.in = false; AQ.meltRuns = null; }
  const robo = !(typeof isHero === 'function' && isHero());
  if (!robo || G.state !== 'PLAY') { aqAmbSet({}); return; }
  const p = player;
  const want = {};
  // ---- HER IN THE WATER: in, wading, out ----
  const I = typeof DC !== 'undefined' ? DC.in : null;
  const nowIn = !!I;
  if (p && !p.dead) {
    const cx = p.x + p.w / 2;
    if (nowIn && !AQ.in) {
      // she broke the surface (drowned.js dcSwim threw the splash): the take for it
      aqCue('aq_in');
      AQ.wadeT = 0.3;
    }
    if (!nowIn && AQ.in && p.vy < -60 && AQ.outT <= 0) {
      // ...and climbed out of it
      const s = AQ.lastS;
      if (s) { aqSplash(cx, s.surf, 0.55, false, 'out'); aqCue('aq_out'); }
      AQ.outT = 0.5;
    }
    if (nowIn) {
      AQ.lastS = I.s;
      // every stroke a wade: the take, a ripple off her, a little water thrown
      if (Math.abs(p.vx) > 30 && AQ.wadeT <= 0) {
        AQ.wadeT = 0.34 + Math.random() * 0.06;
        aqCue('aq_wade');
        aqSplash(cx - Math.sign(p.vx) * 6, I.s.surf, 0.32, false, 'step');
        aqRipple(cx - Math.sign(p.vx) * 14, I.s.surf, 0.5);
      } else if (AQ.wadeT <= -0.6) { AQ.wadeT = 0; aqRipple(cx, I.s.surf, 0.3); }
      want.under = 0.55;
    }
    AQ.in = nowIn;
  }
  // ---- the floats and the swing: a landing slaps, a float at rest still bobs ----
  for (const pl of G.plats || []) {
    if (!pl.dc || pl.swing || pl.roof || !pl.span) continue;
    if (pl.on && !pl._wxOn) { aqRipple(pl.x + pl.w / 2, pl.span.surf, 0.8); aqCue('aq_bob'); }
    pl._wxOn = pl.on;
    pl._wxR = (pl._wxR || Math.random() * 2) - dt;
    if (pl._wxR <= 0) { pl._wxR = 1.4 + Math.random() * 1.2; aqRipple(pl.x + pl.w * (0.2 + Math.random() * 0.6), pl.span.surf, 0.35); }
  }
  // ---- the air of the water: lapping near it, the muffle under it, the melt's boil ----
  const near = aqNearLiquid(p);
  if (near.water != null) want.lap = Math.max(0, 0.5 * (1 - near.water / 520)) * (nowIn ? 0.35 : 1);
  if (near.melt != null) want.melt = Math.max(0, 0.55 * (1 - near.melt / 460));
  if (nowIn && typeof musDip === 'function') musDip(0.25, 0.62);
  aqAmbSet(want);
  // ---- THE CURRENT'S FLOTSAM (SW7) ----
  aqFlotStep(dt);
  // ---- THE MELT: it boils, and takes what falls in ----
  aqMeltStep(dt, near);
}
// how far she is from the nearest open water / melt (px), or null
function aqNearLiquid(p) {
  const out = { water: null, melt: null };
  if (!p) return out;
  const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
  const dist = (X0, X1, y) => Math.hypot(cx < X0 ? X0 - cx : cx > X1 ? cx - X1 : 0, cy - y);
  for (const w of aqSpans()) { const d = dist(w.X0, w.X1, w.surf); if (out.water == null || d < out.water) out.water = d; }
  for (const r of aqMeltRuns()) { const d = dist(r.X0, r.X1, r.surf); if (out.melt == null || d < out.melt) out.melt = d; }
  return out;
}
// every water span of the room, whoever draws it
function aqSpans() {
  const id = G.roomId, out = [];
  if (typeof dcSpans === 'function' && typeof dcOwns === 'function' && dcOwns(id)) for (const s of dcSpans()) out.push(s);
  else if (typeof k2Water === 'function' && /^SW/.test(id || '')) for (const [x0, x1, row] of k2Water(id) || []) out.push({ X0: x0 * TILE, X1: (x1 + 1) * TILE, surf: row * TILE + 6 });
  if (typeof SW_WATER !== 'undefined' && typeof swRoom === 'function' && swRoom(id)) for (const [x0, x1, row] of SW_WATER[id] || []) out.push({ X0: x0 * TILE, X1: (x1 + 1) * TILE, surf: row * TILE + 6 });
  return out;
}

// ---- the looped air: its own elements, beside the room's (ambPlay keeps one) ----
const AQ_AMB = { lap: 'amb_aqlap', under: 'amb_aqunder', melt: 'amb_aqmelt' };   // (amb_: a loop, its tail is its head — tests/tails.cjs)
function aqAmbSet(want) {
  AQ.ambWant = want;
  if (typeof MUTED !== 'undefined' && MUTED) want = {};
  for (const k in AQ_AMB) {
    const v = want[k] || 0;
    let a = AQ.amb[k];
    if (!a && v > 0.01) {
      const src = typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.amb && MEDIA_SRC.amb[AQ_AMB[k]];
      if (!src || typeof Audio === 'undefined') continue;
      try {
        const el = new Audio();
        el.src = typeof audioSrc === 'function' ? audioSrc(src) : src;
        el.loop = true; el.volume = 0; el.preload = 'auto';
        const pr = el.play(); if (pr && pr.catch) pr.catch(() => {});
        a = AQ.amb[k] = { el, v: 0 };
      } catch (e) { continue; }
    }
    if (!a) continue;
    // eased toward what is wanted (a muffle comes in over a fifth of a second)
    a.v += (v * (AQ_AMB_LV[AQ_AMB[k]] || 1) - a.v) * 0.12;
    try { a.el.volume = Math.max(0, Math.min(1, a.v)); } catch (e) {}
    if (v <= 0.01 && a.v < 0.005) { try { a.el.pause(); a.el.src = ''; } catch (e) {} delete AQ.amb[k]; }
  }
}

// ---- SW7's flotsam: the generated plates drifting on the current -------------------
const AQ_FLOT_KINDS = [['aq_elbow', 26], ['aq_plank', 34], ['aq_drum', 24], ['aq_crate', 18], ['aq_lid', 30]];
function aqFlotStep(dt) {
  const run = typeof dcSpans === 'function' && typeof dcOwns === 'function' && dcOwns(G.roomId) ? dcSpans().find(s => s.cur) : null;
  if (!run) { AQ.flot.length = 0; return; }
  const X0 = (typeof DC_PLANK !== 'undefined' ? DC_PLANK.boil : 6) * TILE, X1 = (typeof DC_PLANK !== 'undefined' ? DC_PLANK.whirl : 26) * TILE;
  if (!AQ.flot.length) for (let x = X0 + 30; x < X1; x += 150 + Math.random() * 90) AQ.flot.push(aqFlotNew(x, run));
  for (const f of AQ.flot) {
    f.x += run.cur * dt * f.sp; f.rot += dt * f.spin;
    if (f.x > X1) { f.sink += dt * 30; }
  }
  for (let i = AQ.flot.length - 1; i >= 0; i--) if (AQ.flot[i].sink > 18) AQ.flot[i] = aqFlotNew(X0 + Math.random() * 40, run);
}
function aqFlotNew(x, s) {
  const [k, w] = AQ_FLOT_KINDS[Math.floor(Math.random() * AQ_FLOT_KINDS.length)];
  return { x, k, w: w * (0.8 + Math.random() * 0.4), sp: 0.85 + Math.random() * 0.3, rot: Math.random() * 6, spin: (Math.random() - 0.5) * 0.5, sink: 0, s, ride: 0.35 + Math.random() * 0.2 };
}
// drawn before the water's body: what is under the line is under the water
function aqDrawFlot(c2) {
  for (const f of AQ.flot) {
    const im = aqImg(f.k);
    if (!im) continue;
    const y = f.s.surf + aqWave(f.x, AQ.t, AQ_LOOK.run, f.s.cur, f.s.surf);
    const h = f.w * aqH(im) / aqW(im);
    c2.save();
    c2.translate(f.x, y + h * f.ride + f.sink);
    c2.rotate(Math.sin(f.rot) * 0.18 + (aqWave(f.x + 6, AQ.t, AQ_LOOK.run, f.s.cur, f.s.surf) - aqWave(f.x - 6, AQ.t, AQ_LOOK.run, f.s.cur, f.s.surf)) / 12);
    c2.globalAlpha = 0.92;
    c2.drawImage(im, -f.w / 2, -h, f.w, h);
    c2.restore();
  }
}

// ---- THE FOUNDRY'S MELT ---------------------------------------------------------------
// every run of '^' with open air over it, in the Foundry (robot world)
function aqMeltLive() {
  return !!(G.roomDef && G.roomDef.zone === 'C' && !(typeof isHero === 'function' && isHero()) && aqImg('aq_melt_surf') && aqImg('aq_melt_body'));
}
function aqMeltRuns() {
  if (!(G.roomDef && G.roomDef.zone === 'C') || (typeof isHero === 'function' && isHero())) return [];
  if (AQ.meltRuns && AQ.meltGrid === G.grid) return AQ.meltRuns;
  AQ.meltGrid = G.grid; AQ.meltRuns = [];
  const g = G.grid;
  for (let ty = 1; ty < g.length; ty++) {
    let a = -1;
    for (let tx = 0; tx <= g[ty].length; tx++) {
      const on = tx < g[ty].length && g[ty][tx] === '^' && g[ty - 1][tx] !== '^' && g[ty - 1][tx] !== '#';
      if (on && a < 0) a = tx;
      if (!on && a >= 0) {
        let d = ty; while (d + 1 < g.length && g[d + 1][a] === '^') d++;
        AQ.meltRuns.push({ X0: a * TILE, X1: tx * TILE, surf: ty * TILE + 4, B: (d + 1) * TILE, row: ty });
        a = -1;
      }
    }
  }
  return AQ.meltRuns;
}
function aqMeltStep(dt, near) {
  const runs = aqMeltRuns();
  if (!runs.length) return;
  const p = player;
  // her feet in it: the sizzle and the iron thrown up (the '^' already hurts her)
  if (p && !p.dead) {
    const cx = p.x + p.w / 2, feet = p.y + p.h;
    for (const r of runs) {
      if (cx > r.X0 && cx < r.X1 && feet > r.surf - 2 && feet < r.B + 8 && AQ.meltT <= 0) {
        AQ.meltT = 0.7;
        aqSplash(cx, r.surf, 0.75, true);
        aqCue('aq_sizzle'); aqCue('aq_fire');
      }
    }
  }
  // a machine that falls in
  for (const e of G.enemies || []) {
    if (!e || e._wxMelt || e.dead === undefined && e.hp == null) continue;
    const cx = e.x + (e.w || 0) / 2, feet = e.y + (e.h || 0);
    for (const r of runs) if (cx > r.X0 && cx < r.X1 && feet > r.surf + 2 && feet < r.B) { e._wxMelt = 1; aqSplash(cx, r.surf, 0.9, true); aqCue('aq_fire'); }
  }
  // bubbles break on it now and then, heard when she is near
  if (AQ.bubT <= 0) {
    AQ.bubT = 0.25 + Math.random() * 0.5;
    const [vL, vR] = aqView();
    const vis = runs.filter(r => r.X1 > vL && r.X0 < vR);
    if (vis.length) {
      const r = vis[Math.floor(Math.random() * vis.length)];
      const x = r.X0 + Math.random() * (r.X1 - r.X0);
      aqRipple(x, r.surf, 0.45);
      if (typeof addPart === 'function') for (let i = 0; i < 3; i++) addPart(x + rnd(-3, 3), r.surf - 2, rnd(-30, 30), rnd(-140, -60), 0.35, i ? '#ffb040' : '#fff0c0', 1.8, 900, true);
      if (near.melt != null && near.melt < 260 && Math.random() < 0.45) aqCue('aq_bubble');
    }
  }
}
function aqDrawMelt(c2) {
  const runs = aqMeltRuns();
  if (!runs.length || !aqMeltLive()) return false;
  for (const r of runs) {
    // the heat it throws up into the air: a soft glow over the run, no edge to it
    const mid = (r.X0 + r.X1) / 2, half = (r.X1 - r.X0) / 2 + 20;
    c2.save();
    c2.globalCompositeOperation = 'lighter';
    c2.translate(mid, r.surf); c2.scale(half, 34);
    const hg = c2.createRadialGradient(0, 0, 0, 0, 0, 1);
    hg.addColorStop(0, 'rgba(255,140,40,' + (0.34 + 0.06 * Math.sin(AQ.t * 2.3 + r.X0)).toFixed(3) + ')'); hg.addColorStop(1, 'rgba(255,90,20,0)');
    c2.fillStyle = hg; c2.beginPath(); c2.arc(0, 0, 1, Math.PI, 0); c2.fill();
    c2.restore();
    // the melt lies in a bowl of its rock: shallow at its lips, a tile deep in the middle
    const bowl = (x) => { const e = Math.min(x - r.X0, r.X1 - x) / 22; const k = Math.max(0, Math.min(1, e)); return r.surf + 3 + (r.B - r.surf - 3) * k * k * (3 - 2 * k); };
    aqDrawBody(c2, { X0: r.X0, X1: r.X1, surf: r.surf, B: r.B, bed: bowl, look: AQ_LOOK.melt });
    aqHeatShimmer(c2, r);
  }
  aqDrawSplashes(c2, f => f.melt);
  return true;
}
// the air over it bends: the finished frame above the melt redrawn in thin bands,
// each pushed sideways by a slow wave rising through the heat
function aqHeatShimmer(c2, r) {
  const cv = c2.canvas;
  if (!cv || typeof c2.getTransform !== 'function') return;
  const [vL, vR] = aqView();
  const xa = Math.max(r.X0 - 8, vL), xb = Math.min(r.X1 + 8, vR);
  if (xb - xa < 4) return;
  const m = c2.getTransform(), t = AQ.t, H = 44, band = 4;
  c2.save();
  for (let y = r.surf - H; y < r.surf - 2; y += band) {
    const k = 1 - (r.surf - y) / H;                       // strongest near the melt
    const off = Math.sin(y * 0.35 - t * 7.5) * 1.6 * k + Math.sin(y * 0.13 + t * 4.1) * 0.8 * k;
    const sx = m.a * xa + m.e, sy = m.d * y + m.f, sw = m.a * (xb - xa), sh = m.d * band;
    if (sx < 0 || sy < 0 || sx + sw > cv.width || sy + sh > cv.height || sw <= 0 || sh <= 0) continue;
    c2.globalAlpha = 0.85;
    c2.drawImage(cv, sx, sy, sw, sh, xa + off, y, xb - xa, band);
  }
  c2.restore();
}

// ---- THE SPILLS (G.pools): the Foundry's slag where a pour landed, a blob's acid ----
// A low lens of the same liquid lying on the floor, its surface the plate's waves
// drifting; hot slag lights itself and loses its light across its life. It used to
// be a gradient ellipse with a stroked ring round it.
function aqDrawPool(c2, q) {
  const im = q.hot ? aqImg('aq_melt_surf') : aqTinted('aq_surf', '#b6ff6e');
  if (!im) return false;
  const a = Math.min(1, q.t / 0.8), heat = q.hot ? Math.max(0, Math.min(1, q.t / (q.t0 || 1))) : 1;
  const w = aqW(im), h = aqH(im), sw = Math.min(w * 0.5, q.r * 2 * 1.25);
  const off = (((AQ.t * (q.hot ? 14 : 8) + q.x * 3) % (w - sw)) + (w - sw)) % (w - sw);
  c2.save();
  c2.beginPath(); c2.ellipse(q.x, q.y, q.r, 5.5, 0, 0, 7); c2.clip();
  c2.globalAlpha = a * (q.hot ? 0.45 + 0.5 * heat : 0.7);
  c2.drawImage(im, off, h * 0.15, sw, h * 0.6, q.x - q.r, q.y - 6, q.r * 2, 12);
  if (q.hot) { c2.globalCompositeOperation = 'lighter'; c2.globalAlpha = a * 0.55 * heat; c2.drawImage(im, off, h * 0.15, sw, h * 0.6, q.x - q.r, q.y - 6, q.r * 2, 12); }
  c2.restore();
  // it bubbles, so it reads as alive rather than a decal
  if (typeof addPart === 'function' && Math.random() < 0.25 * a) addPart(q.x + rnd(-q.r, q.r), q.y - 2, rnd(-10, 10), rnd(-40, -12), 0.4,
    q.hot ? (Math.random() < 0.5 ? '#ffd08a' : '#ff9430') : '#c8ff96', 1.8, 60, true);
  return true;
}

// ---- the weir (SW8): the canal falling as a sheet of the same water ----------------
function aqDrawWeir(c2, edge, top, x0, H) {
  const imA = aqTinted('aq_body_b', AQ_LOOK.run.tint), sh = aqImg('aq_shafts');
  if (!imA) return false;
  const t = AQ.t;
  for (const [k, w, a] of [[1, 30, 0.75], [0.85, 18, 0.9]]) {
    c2.save();
    c2.beginPath();
    for (let y = top; y <= H; y += 8) c2.lineTo(edge(y, k) + Math.sin(y * 0.09 - t * 9) * 1.2, y);
    for (let y = H; y >= top; y -= 8) c2.lineTo(edge(y, k) + w + Math.sin(y * 0.07 - t * 8) * 1.5, y);
    c2.closePath(); c2.clip();
    // the plate turned on its side and running DOWN: its shafts become the fall's streaks
    const L = x0 - 10, R = x0 + 90;
    for (const [im, sp, al, op] of [[imA, 260, a, 'source-over'], [sh, 420, 0.55, 'lighter']]) {
      if (!im) continue;
      const th = aqW(im) * 0.5, tw = aqH(im) * 0.5;
      c2.globalCompositeOperation = op; c2.globalAlpha = al;
      let yy = top - ((t * sp) % th) - th;
      for (; yy < H; yy += th) {
        c2.save(); c2.translate(R, yy); c2.rotate(Math.PI / 2);
        c2.drawImage(im, 0, 0, th, Math.max(tw, R - L));
        c2.restore();
      }
    }
    c2.restore();
  }
  return true;
}

// ---- hooks: the front pass draws the melt and the splashes; the step runs ----
(function aqHook() {
  if (typeof k2DrawFront === 'function') {
    const kf = k2DrawFront;
    k2DrawFront = function (c2) {
      const r = kf.apply(this, arguments);
      aqDrawMelt(c2);
      return r;
    };
  }
  // her blade into the water: it throws water up and is heard
  if (typeof rubbleHit === 'function') {
    const rh = rubbleHit;
    rubbleHit = function (box) {
      const a = rh.apply(this, arguments);
      if (box && AQ.strikeT <= 0 && G.state === 'PLAY') for (const s of aqSpans()) {
        if (!(box.x + box.w > s.X0 && box.x < s.X1 && box.y + box.h > s.surf - 2 && box.y < s.surf + 16)) continue;
        const x = Math.max(s.X0 + 8, Math.min(s.X1 - 8, box.x + box.w / 2));
        if (s.cols && typeof dcDepth === 'function' && !(dcDepth(s, x) > 4)) continue;
        AQ.strikeT = 0.3; aqSplash(x, s.surf, 0.6); aqCue('aq_strike');
        break;
      }
      return a;
    };
  }
  if (typeof k2Update === 'function') {
    const ku = k2Update;
    k2Update = function (dt) { aqStep(dt); return ku.apply(this, arguments); };
  }
})();
