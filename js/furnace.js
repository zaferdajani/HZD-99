let DRG_DRAW_TIME = 0;
function drgDrawRange(a,b,salt=1){return a+(b-a)*bossPoseNoise(DRG_DRAW_TIME,salt);}
// ===========================================================================
// FURNACE CHOIR, THE ATLAS — the owner's CORRUPTED MECHA DRAGON.
// Every pixel here is the owner's sheet: three authored full poses (IDLE,
// WALK, FLY), the large flying hero figure (the dramatic states — the Forge
// Roar, the orb summoning, the meltdown), the parts column (which he BREAKS
// INTO when he dies, staggered — wings first, then the head, then the body
// drops), the glow core (the molten orb art) and the lava ring (his ground
// presence). Nothing is guessed; the sheet is ground truth.
// NOTE: this art faces RIGHT (GLACIERE's faces left — signs flip here).
// ===========================================================================
const DRG_P = {
  hero: [6, 6, 608, 541],       // large flying figure
  ring: [620, 6, 512, 96],      // molten lava ring (ground effect)
  idle: [1138, 6, 170, 165],    // grounded stand
  walk: [6, 553, 196, 168],     // grounded stride
  fly: [208, 553, 230, 168],    // airborne
  head: [444, 553, 140, 84], neck: [590, 553, 132, 107], body: [728, 553, 261, 125],
  flegR: [995, 553, 85, 118], flegL: [1086, 553, 79, 117],
  hlegR: [1171, 553, 86, 113], hlegL: [1263, 553, 70, 116],
  tail: [6, 727, 299, 75],
  wingR: [311, 727, 298, 239], wingL: [615, 727, 292, 238],
  core: [913, 727, 48, 60],     // glow core — the molten orb
};
const DRG_CACHE = {};
function drgImg() {
  if (typeof MEDIA_IMG === 'undefined') return null;
  return (typeof softArt === 'function' && softArt('dragonParts')) || MEDIA_IMG.dragonParts;
}

// white-hot copy of the atlas for the meltdown: the sheet's own pixels pushed
// toward #FFF5E0, crossfaded in by whiteHot/slag — never a painted-over glow
function drgHot() {
  if (DRG_CACHE.hot) return DRG_CACHE.hot;
  const im = drgImg(); if (!im || !im.naturalWidth) return null;
  const cv = document.createElement('canvas');
  cv.width = im.naturalWidth; cv.height = im.naturalHeight;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(255,245,224,0.85)'; x.fillRect(0, 0, cv.width, cv.height);
  DRG_CACHE.hot = cv;
  return cv;
}

// one authored figure, bottom-anchored at the origin (art faces RIGHT).
// wk crossfades the white-hot copy over it.
function drgFig(c, key, wk, shake, rot, cool) {
  const im = drgImg(); const s = DRG_P[key];
  c.save();
  if (shake) c.translate(drgDrawRange(-shake, shake), drgDrawRange(-shake, shake) * 0.5);
  if (rot) { c.translate(0, -s[3] * 0.45); c.rotate(rot); c.translate(0, s[3] * 0.45); }
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] / 2, -s[3], s[2], s[3]);
  // COOLED: the sheet's own pixels under the warm-shadow copy (drgDark) — the
  // light gone out of the furnace, which is how every opening reads
  if (cool > 0) {
    const dk = drgDark();
    if (dk) {
      c.save(); c.globalAlpha *= Math.min(1, cool);
      c.drawImage(dk, s[0], s[1], s[2], s[3], -s[2] / 2, -s[3], s[2], s[3]);
      c.restore();
    }
  }
  infEyeArt(c, 'dragonParts:' + key, 0, -s[2] / 2, -s[3], s[2], s[3]);
  if (wk > 0) {
    // capped crossfade: white-hot must READ as him glowing, never erase him
    const h = drgHot();
    if (h) {
      c.save(); c.globalAlpha *= Math.min(1, wk) * 0.5;
      c.drawImage(h, s[0], s[1], s[2], s[3], -s[2] / 2, -s[3], s[2], s[3]);
      c.restore();
    }
  }
  c.restore();
}

// ---------------------------------------------------------------------------
// THE STEPPING RIG — no more sliding stride pose. The walk figure keeps his
// body, wings, head and tail, but the baked legs are lifted out and the
// sheet's own four leg pieces are hung back on nested hip/knee pivots, so
// the walk is REAL steps: reach, plant, drive, fold. The gait clock is
// NULLFANG's rotary gallop — hind pair drives, front pair catches off-beat.
// ---------------------------------------------------------------------------
// per-piece skeleton, measured off the sheet: hip ball and knee ball centres
// in part-local px. Each piece is split at its knee so the shank folds.
const DRG_LEG = {
  flegR: { hip: [46, 20], knee: [70, 42] },
  flegL: { hip: [30, 20], knee: [56, 46] },
  hlegR: { hip: [20, 20], knee: [60, 44] },
  hlegL: { hip: [17, 18], knee: [46, 44] },
};
// hip anchors in walk-pose local space (origin feet-centre, art faces RIGHT):
// [f near, h near, f far, h far] — far pair sits deeper and darker
const DRG_HIPS = [[60, -70, 'flegR'], [-26, -68, 'hlegR'], [44, -72, 'flegL'], [-8, -70, 'hlegL']];
const DRG_LEGSC = 0.64;                          // leg pieces vs walk-pose art
// warm-shadowed atlas copy for the far pair, so depth reads
function drgDark() {
  if (DRG_CACHE.dark) return DRG_CACHE.dark;
  const im = drgImg(); if (!im || !im.naturalWidth) return null;
  const cv = document.createElement('canvas');
  cv.width = im.naturalWidth; cv.height = im.naturalHeight;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(24,7,4,0.45)'; x.fillRect(0, 0, cv.width, cv.height);
  DRG_CACHE.dark = cv;
  return cv;
}
// the walk figure with its baked legs erased — the tail band survives whole.
// The rig legs hang over the cut, their hip balls tucked up into the belly.
function drgWalkCut(hot) {
  const slot = hot ? 'walkCutHot' : 'walkCut';
  if (DRG_CACHE[slot]) return DRG_CACHE[slot];
  const im = hot ? drgHot() : drgImg();
  if (!im || (im.naturalWidth === 0 && !im.getContext)) return null;
  const s = DRG_P.walk;
  const cv = document.createElement('canvas');
  cv.width = s[2]; cv.height = s[3];
  const x = cv.getContext('2d');
  x.drawImage(im, s[0], s[1], s[2], s[3], 0, 0, s[2], s[3]);
  x.globalCompositeOperation = 'destination-out';
  x.fillRect(80, 96, 116, 72);                  // the leg block right of the tail
  x.fillRect(35, 148, 45, 20);                  // the feet strip under the tail
  DRG_CACHE[slot] = cv;
  return cv;
}
// one authored leg split at its knee ball: the upper drives from the hip,
// the shank folds about the knee — both halves are the sheet's own pixels,
// overlapped 14 rows through the ball so the seam never shows mid-flex
function drgLegDraw(c, key, ax, ay, a1, a2, dark) {
  const im = dark ? drgDark() : drgImg();
  if (!im || !(im.naturalWidth || im.width)) return;
  const s = DRG_P[key], L = DRG_LEG[key], sc = DRG_LEGSC;
  const cutUp = Math.min(s[3], L.knee[1] + 7), cutLo = Math.max(0, L.knee[1] - 7);
  c.save();
  c.translate(ax, ay); c.rotate(a1);
  c.drawImage(im, s[0], s[1], s[2], cutUp,
    -L.hip[0] * sc, -L.hip[1] * sc, s[2] * sc, cutUp * sc);
  c.translate((L.knee[0] - L.hip[0]) * sc, (L.knee[1] - L.hip[1]) * sc);
  c.rotate(a2);
  c.drawImage(im, s[0], s[1] + cutLo, s[2], s[3] - cutLo,
    -L.knee[0] * sc, (cutLo - L.knee[1]) * sc, s[2] * sc, (s[3] - cutLo) * sc);
  c.restore();
}
// the assembled stepping walk: far pair, cut body, near pair — one gait beat
function drgWalkRig(c, ph, wk, shake, rot) {
  const cut = drgWalkCut(false);
  if (!cut) { drgFig(c, 'walk', wk, shake, rot); return; }
  const s = DRG_P.walk;
  c.save();
  if (shake) c.translate(drgDrawRange(-shake, shake), drgDrawRange(-shake, shake) * 0.5);
  if (rot) { c.translate(0, -s[3] * 0.45); c.rotate(rot); c.translate(0, s[3] * 0.45); }
  // ROTARY GALLOP timing, straight off NULLFANG: hind pair near-together,
  // front pair staggered, front vs hind NOT a clean half-cycle — the
  // off-beat is what reads as an animal instead of a wind-up toy
  const PH = [0, 1.18 * Math.PI, 0.42 * Math.PI, 1.46 * Math.PI];
  const legs = PH.map((p, i) => {
    const w = ph + p;
    // the hind pair carries the mass — it steps shallower and never folds
    // both feet off the ground at once; the front pair does the reaching
    const hind = i === 1 || i === 3 ? 0.72 : 1;
    return {
      // second harmonic: the reach snaps forward, drags back slower
      a1: (Math.sin(w) + 0.22 * Math.sin(w * 2 + 0.6)) * 0.26 * hind,
      // the knee folds hard on the swing-through, stays long in stance
      a2: (Math.sin(w + 1.25) * 0.55 + Math.max(0, Math.sin(w + 2.1)) * 0.5) * 0.42 * hind,
    };
  });
  drgLegDraw(c, DRG_HIPS[2][2], DRG_HIPS[2][0], DRG_HIPS[2][1], legs[2].a1, legs[2].a2, true);
  drgLegDraw(c, DRG_HIPS[3][2], DRG_HIPS[3][0], DRG_HIPS[3][1], legs[3].a1, legs[3].a2, true);
  c.drawImage(cut, -s[2] / 2, -s[3]);
  // the cut is the walk figure minus its legs, in the walk figure's frame:
  // its eye is the walk figure's (the stepping rig drew none —
  // tests/infection-roster found ATLAS walking with no eye at all)
  infEyeArt(c, 'dragonParts:walk', 0, -s[2] / 2, -s[3], s[2], s[3]);
  if (wk > 0) {
    const hcut = drgWalkCut(true);
    if (hcut) {
      c.save(); c.globalAlpha *= Math.min(1, wk) * 0.5;
      c.drawImage(hcut, -s[2] / 2, -s[3]);
      c.restore();
    }
  }
  drgLegDraw(c, DRG_HIPS[1][2], DRG_HIPS[1][0], DRG_HIPS[1][1], legs[1].a1, legs[1].a2, false);
  drgLegDraw(c, DRG_HIPS[0][2], DRG_HIPS[0][0], DRG_HIPS[0][1], legs[0].a1, legs[0].a2, false);
  c.restore();
}

// one death piece, centre-anchored
function drgPiece(c, key, sc) {
  const im = drgImg(); const s = DRG_P[key];
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] * sc / 2, -s[3] * sc / 2, s[2] * sc, s[3] * sc);
}

// a soft molten glow puddle (mouth ember, core flare)
function drgGlow(c, x, y, r, a, lit) {
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, 'rgba(255,' + (lit ? '245,224,' : '215,106,') + a + ')');
  g.addColorStop(0.5, 'rgba(255,123,58,' + a * 0.6 + ')');
  g.addColorStop(1, 'rgba(255,123,58,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.restore();
}

// mouth position per grounded pose, in art-local units (origin feet-centre)
const DRG_MOUTH = { idle: [62, -112], walk: [72, -116], fly: [92, -128] };

// his roost: a nest of slag and bent girders packed onto the high ledge.
// World-space and anchored — it stays where he built it after he leaves.
function drgNest(c, x, y, t) {
  c.save();
  c.translate(x, y);
  // heat shimmer banked in the bowl
  c.save(); c.globalCompositeOperation = 'lighter';
  const eg = c.createRadialGradient(0, -8, 2, 0, -8, 46);
  const ea = 0.14 + Math.max(0, Math.sin(t * 0.9)) * 0.08;
  eg.addColorStop(0, 'rgba(255,160,80,' + ea + ')'); eg.addColorStop(1, 'rgba(255,120,50,0)');
  c.fillStyle = eg; c.beginPath(); c.ellipse(0, -8, 70, 26, 0, 0, 7); c.fill();
  c.restore();
  // the bowl: three packed arcs of scrap, darkest deepest
  c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    c.strokeStyle = ['#241a12', '#3a2a20', '#4a382a'][i];
    c.lineWidth = 13 - i * 3;
    c.beginPath();
    c.ellipse(0, -4 - i * 5, 74 - i * 10, 20 - i * 4, 0, 0.15 + i * 0.06, Math.PI - 0.15 - i * 0.06);
    c.stroke();
  }
  // bent girder ends poking from the weave
  c.strokeStyle = '#57453a'; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const a = 0.4 + i * 0.45, r0 = 58 - (i % 2) * 12;
    c.beginPath();
    c.moveTo(Math.cos(a) * r0 * (i % 2 ? -1 : 1), -8 - Math.sin(a) * 12);
    c.lineTo(Math.cos(a) * (r0 + 16) * (i % 2 ? -1 : 1), -16 - Math.sin(a) * 20);
    c.stroke();
  }
  // a few live embers in the weave
  for (let i = 0; i < 4; i++) {
    const px = Math.sin(i * 2.7) * 40, ph = t * 1.4 + i * 1.9;
    c.fillStyle = 'rgba(255,' + (150 + i * 20) + ',80,' + (0.3 + Math.max(0, Math.sin(ph)) * 0.4) + ')';
    c.fillRect(px, -10 - (i % 2) * 6, 3, 3);
  }
  c.restore();
}

// THE SLEEPING DRAGON — composed from his own authored parts the way a
// dragon actually sleeps: body flat on the ground, tail wrapped around the
// front, wings folded over the back like a tent, head down on a tucked
// forepaw. lift 0..1 is the stir: head and chest come off the ground first.
// Local space: ground at y=0, art faces RIGHT, caller has scaled/mirrored.
function drgSleep(c, t, lift) {
  const im = drgImg(); if (!im || (im.naturalWidth === 0 && !im.getContext)) return;
  const dk = drgDark();
  const pc = (key, x, y, rot, sc, sqx, sqy, dark) => {
    const s = DRG_P[key];
    c.save(); c.translate(x, y); if (rot) c.rotate(rot);
    c.scale(sqx || 1, sqy || 1);
    c.drawImage(dark && dk ? dk : im, s[0], s[1], s[2], s[3],
      -s[2] * sc / 2, -s[3] * sc / 2, s[2] * sc, s[3] * sc);
    c.restore();
  };
  const P2 = 0.42;
  const br = Math.sin(t * 0.75);                   // the slow sleeping breath
  c.save();
  c.translate(0, br * 1.3 * (1 - lift));
  // far wing: folded flat along the back, darkened for depth
  pc('wingL', -14, -58, 0.9, 0.2, 1, 0.55, true);
  // tail wrapped around the front of the body, lying on the ground
  pc('tail', -26, -13, 0.1, P2);
  // the body, belly on the ground
  pc('body', 0, -27, -0.02, P2, 1, 1 - br * 0.012);
  // near wing folded over it — the tent
  pc('wingR', 2, -54 - lift * 6, 1.0 - lift * 0.15, 0.24, 1, 0.5);
  // tucked forepaw, lying flat — the pillow
  pc('flegR', 46, -11, 1.35, P2 * 0.85);
  // neck and head: resting on the paw; the stir lifts them first
  pc('neck', 34, -30 - lift * 30, 0.55 - lift * 0.75, P2);
  pc('head', 58 - lift * 8, -15 - lift * 52, 0.6 - lift * 0.85, P2);
  // the banked chest ember, breathing under the plating
  drgGlow(c, 2, -26, 7 + lift * 16, 0.06 + Math.max(0, br) * 0.06 + lift * 0.35, false);
  c.restore();
}

// the marks his machine puts on the world (js/furnace-fight.js fcDrawFx: the
// drop's landing, the lock, the backdraft's cone) are gameplay, so they are
// drawn whether or not the sheet is in yet — under him and over him
function drawFurnace(c, b) {
  DRG_DRAW_TIME = b.anim || 0;
  if (typeof fcDrawFx === 'function') fcDrawFx(c, b, 'under');
  const ok = drawFurnaceBody(c, b);
  if (typeof fcDrawFx === 'function') fcDrawFx(c, b, 'over');
  return ok;
}
// ---------------------------------------------------------------------------
// HIS BODY IS ITS SHEETS (owner, 2026-12-04: "I am rebuilding Glacier and the dragon artwork. The ones we had was
// basic for a boss"). Every pose is a frame of the MOTION_B sheets (tools/furnace-cut.py -> assets/characters/
// furnace/fc_<move>.webp, measured in FC_ART), eight frames to a move, and which frame is read off his LIVE state
// (fcCellOf): how far into a tell, which strike of the bell, how long since the release, how far he has walked.
// The old parts atlas (DRG_P) is no longer his body; it stays only for the molten orb.
// ---------------------------------------------------------------------------
function fcStripImg(mv) {
  if (typeof MEDIA_IMG === 'undefined') return null;
  const key = 'fcStrip_' + mv, im = MEDIA_IMG[key];
  if (im && (im.naturalWidth || im.width)) return im;
  if (typeof mediaFetch === 'function') mediaFetch(key);
  return null;
}
function fcWarm() {
  if (typeof mediaFetch === 'function' && typeof FC_ART !== 'undefined') for (const mv in FC_ART.moves) mediaFetch('fcStrip_' + mv);
  // his effects too, the moment the fight is entered, so a front never waits on the wire (and the circle is never shown)
  if (typeof bossVfxPrefetch === 'function' && typeof BOSS_VFX !== 'undefined')
    bossVfxPrefetch(['fc_hymn_front', 'fc_hymn_haze', 'fc_hymn_break', 'fc_breath_gather', 'fc_breath_beam', 'fc_breath_fork'].filter(k => BOSS_VFX[k]));
}
// the sheet's own pixels, pushed hot (meltdown) or cooled (an opening): a tinted copy of the strip, never a glow
function fcTint(mv, im, hot) {
  const k = mv + ':' + (hot === 'stoke' ? 'stoke' : hot ? 'hot' : 'cool');
  if (DRG_CACHE[k]) return DRG_CACHE[k];
  const cv = document.createElement('canvas');
  cv.width = im.naturalWidth || im.width; cv.height = im.naturalHeight || im.height;
  const x = cv.getContext('2d');
  if (hot === 'stoke') {
    // the STOKE keeps his shading: his own pixels as light and dark (grey), coloured amber by multiply, so a lit
    // plate heats toward the warning amber and a shadow stays a shadow (a flat amber fill made him a gold statue)
    x.filter = 'grayscale(1) contrast(1.25)'; x.drawImage(im, 0, 0); x.filter = 'none';
    x.globalCompositeOperation = 'multiply'; x.fillStyle = '#ffc24a'; x.fillRect(0, 0, cv.width, cv.height);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0);
    return (DRG_CACHE[k] = cv);
  }
  x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop';
  x.fillStyle = hot ? 'rgba(255,245,224,0.85)' : 'rgba(24,7,4,0.45)'; x.fillRect(0, 0, cv.width, cv.height);
  return (DRG_CACHE[k] = cv);
}
// THE CORE, BLAZING (owner, 2026-12-04: "You already have a bright chest. Make it brighter when the firing is
// happening. Shinier, glowing. Just before it shoots the fire."): the hottest pixels of the frame itself — the lit
// chest core and throat seams, bright yellow-orange, in front of the body's middle (the tail's flame and the wing
// membranes are left out) — lifted out once per strip, sharp and as a soft bloom of the same pixels, and added back
// as light while a fire move winds up. His own art, brighter; no circle or painted glow.
function fcCore(mv, im) {
  const k = mv + ':core';
  if (DRG_CACHE[k] !== undefined) return DRG_CACHE[k];
  const A = FC_ART, M = A.moves[mv]; if (!M) return (DRG_CACHE[k] = null);
  const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
  const src = document.createElement('canvas'); src.width = w; src.height = h;
  const sx = src.getContext('2d', { willReadFrequently: true }); sx.drawImage(im, 0, 0);
  let d; try { d = sx.getImageData(0, 0, w, h); } catch (e) { return (DRG_CACHE[k] = null); }
  const px = d.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, cell = Math.floor(x / A.cw), C = M.cells[cell];
    const lx = x - cell * A.cw - A.ax, back = C ? C.com[0] - A.cw * 0.06 : -9999;
    const r = px[i], g = px[i + 1], b = px[i + 2], a = px[i + 3];
    const hot = a > 120 && r > 205 && g > 95 && b < 120 && r - b > 120 && lx > back;
    if (!hot) { px[i + 3] = 0; continue; }
    px[i + 3] = Math.min(255, (g - 80) * 2.4); px[i] = 255; px[i + 1] = Math.min(255, g + 60); px[i + 2] = Math.min(255, b + 40);
  }
  sx.putImageData(d, 0, 0);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const x2 = cv.getContext('2d');
  x2.filter = 'blur(10px)'; x2.drawImage(src, 0, 0); x2.drawImage(src, 0, 0); x2.filter = 'blur(4px)'; x2.drawImage(src, 0, 0); x2.filter = 'none';
  x2.drawImage(src, 0, 0);
  return (DRG_CACHE[k] = cv);
}
const FC_FIRE = { lobwarn: 1, breathwarn: 1, ventwarn: 1, hymn: 1, meltwarn: 1 };
const fcSpan = (a, b2, k) => Math.min(b2, a + Math.floor(clamp(k, 0, 0.999) * (b2 - a + 1)));
function fcPing(a, b2, t, fps) { const n = b2 - a; if (n <= 0) return a; const k = Math.floor(t * fps) % (2 * n); return a + (k <= n ? k : 2 * n - k); }
const FC_TURN_S = 0.5;
// the clocks the cells are read from: how long he has been in this state, and the move he just released
function fcClock(b) {
  const now = b.anim || 0;
  if (b._fcSt !== b.st) {
    const was = b._fcSt;
    b._fcSt = b.st; b._fcT0 = now;
    const rel = { lobwarn: 'lob', forgebell: 'bell', hymn: 'hymn', meltwarn: 'melt', slamwarn: 'slam', vent: 'vent', dive: 'drop' }[was];
    if (rel) b._fcRel = { mv: rel, t0: now };
  }
  // THE TURN (ledger: "rotating as a simple paper leaf"): a change of facing on his feet plays his yaw sheet
  const f = (b.face || 1) >= 0 ? 1 : -1;
  if (b._fcFace == null) b._fcFace = f;
  else if (f !== b._fcFace) {
    b._fcFace = f;
    const planted = !b.dead && Math.abs(b.vy || 0) < 120 && !FC_AIR[b.st] && (b.st === 'idle' || b.st === 'recover');
    b._fcTurn = planted ? { t0: now, to: f } : null;
  }
  return now - (b._fcT0 || 0);
}
// how far into his wind-up he is, 0..1, read off the fight's own clock (b.t counts the tell down)
const FC_TELLS = { breathwarn: 'breathTell', lobwarn: 'lobTell', slamwarn: 'slamTell', hymn: 'hymnTell', meltwarn: 'meltTell', dropcrouch: 'dropTell', forgebell: 'bellTell' };
function fcTellK(b) {
  if (b.st === 'ventwarn') return clamp(1 - (b.t || 0) / (b.phase === 2 ? FC.ventTell2 : FC.ventTell), 0, 1);
  const d = FC_TELLS[b.st] && FC[FC_TELLS[b.st]];
  return d ? clamp(1 - (b.t || 0) / d, 0, 1) : 0;
}
// [move, cell] for the body as it is this frame
function fcCellOf(b) {
  const age = fcClock(b), now = b.anim || 0, fc = b.fc || {};
  const R = b._fcRel, rAge = R ? now - R.t0 : 9;
  if (b.dead && !b.purified) return ['collapse', Math.min(7, Math.floor((fc.deadT || 0) / 0.22))];
  if (b.purified) {
    const pt = b.pureT || 0;
    if (pt < 1.8) return ['purify', Math.min(7, Math.floor(pt / 0.22))];
    return Math.abs(b.vx || 0) > 20 ? ['walk', Math.floor((fc.gait || 0) / (Math.PI * 2) * 8) % 8] : ['idle', Math.floor(now * 5) % 8];
  }
  // ASLEEP IN THE NEST: no sleeping sheet was drawn; he lies as his collapse's settled frame (a gap, asked for)
  if (b.st === 'dorm') return ['collapse', 4];
  if (b.st === 'intro') {
    const wake = clamp(1 - (b.t || 0) / 2, 0, 1);
    if (b.nestLanded) {
      if (b._fcLand == null) b._fcLand = now;
      return ['land', Math.min(7, 2 + Math.floor((now - b._fcLand) / 0.09))];
    }
    if (wake < 0.45) return wake < 0.25 ? ['collapse', 4] : ['stagger', wake < 0.35 ? 6 : 7];
    if ((b.t || 0) <= 0.6) return ['wing', Math.floor(now * 14) % 8];
    return ['hymn', fcSpan(1, 4, (wake - 0.45) / 0.3)];               // the ignition: he rears and roars
  }
  if (b.stagT > 0 || b.st === 'daze' || b.st === 'stagger') {
    if (age < 0.3) return ['stagger', age < 0.15 ? 1 : 2];             // the sharp recoil
    if ((b.t || 0) < 0.25 && b.st === 'stagger') return ['stagger', 6];
    return ['stagger', fcPing(3, 5, age, 4)];                          // low, cooled, open
  }
  switch (b.st) {
    case 'lobwarn': return ['lob', fcSpan(0, 3, fcTellK(b))];
    case 'slamwarn': return ['slam', fcSpan(1, 3, fcTellK(b))];
    case 'ventwarn': return ['vent', fcSpan(1, 3, fcTellK(b))];
    case 'vent': return ['vent', (b.t || 0) > FC.vent / 2 ? 4 : 5];
    // the breath has its OWN pack (fc_breath, GPT's sheet): plant and draw in 0-3, the sustained jet 4-6, 7 spent
    case 'breathwarn': return ['breath', fcSpan(0, 3, fcTellK(b))];
    case 'breath': return ['breath', (b.t || 0) < 0.12 ? 7 : fcPing(4, 6, FC.breath - (b.t || 0), 8)];
    case 'hymn': return ['hymn', fcSpan(1, 3, fcTellK(b))];
    case 'meltwarn': return ['melt', fcSpan(0, 3, fcTellK(b))];
    case 'forgebell': {
      // 0 wind-up; 1, 3, 5 the three chest strikes; 2, 4 re-arming; 6 descending
      const n = b.fbStruck || 0;
      if (!n) return ['bell', 0];
      if ((fc.pulseT || 0) > 0.06) return ['bell', 2 * n - 1];
      if (n < 3) return ['bell', 2 * n];
      return ['bell', (b.t || 0) < 0.15 ? 6 : 5];
    }
    case 'dropcrouch': return ['drop', fcTellK(b) < 0.6 ? 0 : 1];
    case 'rise': return ['wing', Math.floor(now * 14) % 8];            // the approved powered wingbeat, tracking her
    case 'droplock': return ['drop', 3];                               // the visible lock, held
    case 'dive': return ['drop', (b.t || 0) > 0.9 ? 4 : 5];
    case 'recover': {
      const left = b.t || 0, mv = b.recMv;
      if (mv === 'slam') return ['slam', rAge < 0.08 ? 4 : rAge < 0.16 ? 5 : left < 0.18 ? 7 : 6];
      if (mv === 'hymn') return ['hymn', rAge < 0.15 ? 4 : rAge < 0.3 ? 5 : left < 0.2 ? 7 : 6];
      if (mv === 'melt') return ['melt', left < 0.25 ? 7 : 6];
      if (mv === 'vent') return ['vent', left < 0.25 ? 7 : 6];
      if (mv === 'breath') return ['breath', 7];
      if (mv === 'drop') return rAge < 0.12 ? ['drop', 6] : left < 0.22 ? ['land', 7] : ['drop', 7];
      return ['stagger', 7];
    }
  }
  if (!FC_AIR[b.st] && Math.abs(b.vy || 0) >= 120) return ['wing', Math.floor(now * 14) % 8];
  if (b._fcTurn) {
    const k = (now - b._fcTurn.t0) / FC_TURN_S;
    if (k >= 0 && k < 1) return ['turn', Math.round((b._fcTurn.to < 0 ? k : 1 - k) * 7)];
    b._fcTurn = null;
  }
  // the moment after a release that hands back to the walk: the lob's recoil and walk-in, the bell's descent
  if (R && R.mv === 'lob' && rAge < 0.45) return ['lob', rAge < 0.1 ? 4 : rAge < 0.25 ? 5 : 6 + (rAge > 0.35 ? 1 : 0)];
  if (R && R.mv === 'bell' && rAge < 0.3) return ['bell', rAge < 0.15 ? 6 : 7];
  if ((b.hurtT || 0) > 0) return ['hurt', clamp(3 + Math.floor((0.2 - b.hurtT) / 0.07), 3, 5)];
  if (Math.abs(b.vx || 0) > 20) {
    const cell = Math.floor((fc.gait || 0) / (Math.PI * 2) * 8) % 8;
    return b.slag ? ['melt', 4 + (Math.floor((fc.gait || 0) / Math.PI) % 2)] : ['walk', cell];   // pouring: the heavy slow strides
  }
  return ['idle', Math.floor(now * 5) % 8];
}

function drawFurnaceBody(c, b) {
  if (typeof FC_ART === 'undefined') return false;
  // the roost is part of the room, not of him — drawn at its own anchor
  if (b.nestX != null && !b.dead && typeof drgNest === 'function') drgNest(c, b.nestX, b.nestFootY, b.anim);
  let q = fcCellOf(b), im = fcStripImg(q[0]);
  if (!im) { const idle = fcStripImg('idle'); if (!idle) return false; q = ['idle', Math.floor((b.anim || 0) * 5) % 8]; im = idle; }
  const A = FC_ART, fc = b.fc || {};
  const S = (b.h * 1.9) / A.bodyPx;
  const cx = b.x + b.w / 2, footY = b.y + b.h;
  const sgn = (b.faceVis == null ? (b.face || 1) : b.faceVis) >= 0 ? 1 : -1;   // authored art faces RIGHT
  const wk = b.slag ? 1 : (b.whiteHot || 0);
  const slumped = b.st === 'daze' || b.st === 'stagger' || b.stagT > 0 || (b.st === 'recover' && (b.recMv === 'vent' || b.recMv === 'drop'));
  c.save();
  try {
    c.translate(cx, footY);
    if (b.dead && !b.purified) c.globalAlpha *= clamp(1 - ((fc.deadT || 0) - 2.0) / 0.9, 0, 1);
    c.scale(q[0] === 'turn' ? S : sgn * S, S);      // the turn's own cells already face where he is turning
    // Low-tier art has the same frames at a quarter of the source size.
    // Sample in image pixels; keep the authored world geometry and eye fixed.
    const cells = A.moves[q[0]].cells.length;
    const sw = (im.naturalWidth || im.width) / cells, sh = im.naturalHeight || im.height;
    const sx = q[1] * sw, dx = -A.ax, dy = -A.ay;
    const full = sw === A.cw && sh === A.ch;
    c.drawImage(im, sx, 0, sw, sh, dx, dy, A.cw, A.ch);
    // Derived masks are cached per move and use full-size metadata. Do not
    // cache a preview-sized mask that would outlive the actual preview.
    // an opening reads COOLED (the light gone out of the furnace); the meltdown reads white-hot — his own pixels
    if (full && slumped && !b.dead) { c.save(); c.globalAlpha *= 0.85; c.drawImage(fcTint(q[0], im, false), sx, 0, A.cw, A.ch, dx, dy, A.cw, A.ch); c.restore(); }
    if (full && wk > 0) { c.save(); c.globalAlpha *= Math.min(1, wk) * 0.5; c.drawImage(fcTint(q[0], im, true), sx, 0, A.cw, A.ch, dx, dy, A.cw, A.ch); c.restore(); }
    // THE STOKING (ART_BIBLE §3.5): through every wind-up his own plates heat toward the warning amber, the
    // furnace drawn up before it is spent — his pixels pushed, nothing painted round him (ledger: no light round a body)
    const tk = full && !b.dead ? fcTellK(b) : 0;
    if (tk > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= Math.pow(tk, 0.6) * 0.3; c.drawImage(fcTint(q[0], im, 'stoke'), sx, 0, A.cw, A.ch, dx, dy, A.cw, A.ch); c.restore(); }
    // ...and as the fire comes due, the core blazes: rising through the wind-up, brightest in its last instant
    if (FC_FIRE[b.st] && tk > 0) {
      const core = fcCore(q[0], im);
      if (core) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= Math.min(1, Math.pow(tk, 1.6) * 1.25); c.drawImage(core, sx, 0, A.cw, A.ch, dx, dy, A.cw, A.ch); if (tk > 0.75) c.drawImage(core, sx, 0, A.cw, A.ch, dx, dy, A.cw, A.ch); c.restore(); }
    }
    const cell = A.moves[q[0]] && A.moves[q[0]].cells[q[1]];
    if (cell && cell.eye && !b.dead && typeof infEyeMark === 'function' && typeof INF_CUR !== 'undefined' && INF_CUR
        && !((INF_CUR._blinkK || 0) > 0.5)) infEyeMark(c, cell.eye[0], cell.eye[1], null, null);
    // (no glow is drawn at his mouth or tail: the project's VFX rule, 2026-12-04 — no primitive circles or glows as
    // combat effects. The wind-up is his own heated plates, the stoke above, and the breath's gather is GPT's art.)
    c.restore();
    return true;
  } catch (e) { c.restore(); return false; }
}

// the authored GLOW CORE as the summoned molten orb (forgebell reskin):
// falls, then hovers strobing until it bursts — timers and hitchecks are the
// AI's own, untouched
function drawFurnaceOrb(c, w, t) {
  const im = drgImg(); if (!im || !im.naturalWidth) return false;
  const s = DRG_P.core;
  const bob = w.landed ? Math.sin(t * 5 + w.x * 0.1) * 3 : 0;
  const urgent = w.landed && w.t < 1;
  const k = 1.15 + (urgent ? Math.sin(t * 22) * 0.12 : Math.sin(t * 6) * 0.05);
  c.save();
  c.translate(w.x, w.y + 8 + bob);
  drgGlow(c, 0, 0, 26 + (urgent ? Math.sin(t * 22) * 8 : 0), urgent ? 0.75 : 0.45, urgent);
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] * k / 2, -s[3] * k / 2, s[2] * k, s[3] * k);
  c.restore();
  return true;
}
