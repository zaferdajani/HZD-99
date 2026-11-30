// ===========================================================================
// THE DROWNED CANAL — Kingdom 2's water chapter (owner, 2026-11-30).
//
// "As for the second kingdom, where there is water, the theme is water, so
// there should be a watery challenge or passage or chapter in the kingdom that
// has piranha, fish inside water, so if you fall down, you get hit."
//
// Three rooms on the required road between the reedbank (SW2) and MIREJAW's
// wallow (SW3), whose ground is in js/world.js: SW6 the drowned canal (open
// sky), SW7 the culvert run (a vault with a current), SW8 the weir head (the
// pod, and the broken sill she drops through into the wallow). The fish are
// js/piranha.js; this file is the WATER and what is in it:
//
//   THE WATER. Open rows over the floor's bed (DC_WATER). Under the surface she
//     SWIMS: she floats with her head out, moves at a little over half her
//     speed, the current carries her, and a jump takes her out (four tiles, not
//     six: there is nothing to push off). The school bites her while she is in
//     (js/piranha.js); if she has not climbed out after `out` seconds the water
//     gives her back to the last bank (hazardRescue), so it is never a pit.
//   WHAT FLOATS. Drums and crates that bob and dip a little under her weight; a
//     machine buoy that dips deep; a rusted hatch lid that shudders and SINKS
//     under her; waterlogged planks that come up at the culvert's boil, drift
//     on the current, settle lower the longer she stands on one, and go under
//     at the whirl; a pipe on two chains that swings across the last water.
//     Every one is a platform like Bilge's raft: the same x/y/w/h and per-frame
//     delta the player's carry reads (entities.js platRide).
//   THE LOOK. A surface that moves (two wave trains and the rings of whatever
//     broke it), the light caught on it, the floats' reflections under it, the
//     current's streaks, the whirl, the boil, a splash for everything that goes
//     in; the colour deep and saturated (owner, 2026-11-29: "color saturation and
//     contrast is horrible" — no grey). The fish are drawn into it, as dark
//     bodies under the line.
//
// Every float and the swing are code-drawn stand-ins until fired art lands:
// a plate named for its kind in assets/characters/swamp/water/ (drum, crate,
// buoy, lid, plank, pipe .webp) is drawn in its place (build.cjs hands the page
// the files on disk as window.SWAMP_WATER_ART; DC_ART here).
// ===========================================================================

// spans: [x0 tile, x1 tile] of open water, surface row, and what lives in it.
// `fish` is the school (js/piranha.js), `cur` the current (px/s, +east), `out`
// the seconds the water holds her before it gives her back to the bank.
const DC_WATER = {
  SW6: [{ x0: 11, x1: 21, row: 12, fish: 3 }, { x0: 27, x1: 40, row: 12, fish: 3 }],
  SW7: [{ x0: 4, x1: 28, row: 12, fish: 4, cur: 62 }, { x0: 35, x1: 44, row: 12, fish: 3 }],
  // THE OUTFALL (k2Water SW1): one tile deep over the frame's bed; the fish are
  // smaller there and it lets her go sooner — it is the raft's water, not a run
  SW1: [{ x0: 12, x1: 56, row: 15, dy: 6, fish: 6, out: 1.4, shallow: 1 }],
};
const DC = {
  out: 3.4,              // s in the water before it gives her back (≈ three bites at her flinch window)
  swimK: 0.45,           // the share of her own speed the water takes off her
  tread: 0.62,           // of her height under the surface while she floats
  jumpK: 0.8,            // a jump out of the water: no ground to push off
  t: 0, dt: 1 / 60, room: null, spans: null, in: null, rings: [], fx: [], told: 0,
};
// a fired plate in place of a stand-in (none yet: build.cjs lists what is on disk)
const DC_ART = (typeof window !== 'undefined' && window.SWAMP_WATER_ART) || {};
(function dcArtInstall() {
  if (typeof MEDIA_SRC === 'undefined' || !MEDIA_SRC.images) return;
  for (const k in DC_ART) if (!MEDIA_SRC.images['swampWater_' + k]) MEDIA_SRC.images['swampWater_' + k] = DC_ART[k];
})();
function dcArt(kind) {
  if (!DC_ART[kind]) return null;
  const key = 'swampWater_' + kind;
  if (typeof mediaFetch === 'function') mediaFetch(key);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[key];
  return im && im.naturalWidth ? im : null;
}

function dcRobo() { return !(typeof isHero === 'function' && isHero()); }
function dcOwns(id) { return !!DC_WATER[id] && dcRobo(); }
// the spans of the room she is in, measured off its grid once per load: for
// every tile column the depth of open water under the surface (<= 0: a bank)
function dcSpans() {
  const id = G.roomId;
  if (DC.room === id && DC.grid === G.grid) return DC.spans;
  DC.room = id; DC.grid = G.grid; DC.spans = [];
  DC.in = null; DC.wet = null; DC.rings = []; DC.fx = [];
  const def = dcOwns(id) ? DC_WATER[id] : null;
  if (!def) return DC.spans;
  const g = G.grid, H = g.length;
  for (const d of def) {
    const s = Object.assign({}, d);
    s.X0 = d.x0 * TILE; s.X1 = (d.x1 + 1) * TILE;
    s.surf = d.row * TILE + (d.dy != null ? d.dy : 8);
    s.cols = [];
    for (let tx = d.x0; tx <= d.x1; tx++) {
      let r = d.row; while (r < H && !(g[r][tx] === '#' || g[r][tx] === 'B')) r++;
      s.cols.push(r * TILE - s.surf);
    }
    s.bottom = H * TILE;
    s.out = d.out || DC.out;
    DC.spans.push(s);
  }
  return DC.spans;
}
// the depth of open water under the surface at x (px), or 0 for a bank / dry
function dcDepth(s, x) {
  const i = Math.floor(x / TILE) - s.x0;
  return i >= 0 && i < s.cols.length ? Math.max(0, s.cols[i]) : 0;
}
// the water at a point of the surface: the span, if the column there is water
function dcWaterAt(x) {
  for (const s of dcSpans()) if (x >= s.X0 && x < s.X1 && dcDepth(s, x) > 4) return s;
  return null;
}
// the moving line itself (two wave trains), used by the drawing and the floats
function dcWave(s, x, t) {
  return Math.sin(x * 0.045 + t * 2.1) * 1.6 + Math.sin(x * 0.11 - t * 3.3) * 0.9 + Math.sin(x * 0.019 - t * 0.8) * 1.2;
}
function dcRing(x, y, big) { DC.rings.push({ x, y, t: 0, T: big ? 1.1 : 0.8, r: big ? 46 : 26 }); if (DC.rings.length > 24) DC.rings.shift(); }
// a splash: drops thrown up and out, a ring on the surface, foam where it went in
function dcSplash(x, y, size) {
  const k = size || 1;
  dcRing(x, y, k > 0.9);
  if (typeof addPart === 'function') {
    const n = Math.round(10 * k);
    for (let i = 0; i < n; i++)
      addPart(x + rnd(-10, 10) * k, y - 2, rnd(-150, 150) * k, rnd(-380, -140) * k, rnd(0.35, 0.7), i % 3 ? '#bff6ff' : '#ffffff', rnd(1.6, 3.2), 1500, false);
  }
  DC.fx.push({ kind: 'foam', x, y, t: 0, T: 0.9, k });
  if (DC.fx.length > 40) DC.fx.shift();
}

// ---- what floats ---------------------------------------------------------
// kind -> its body: w (px), how far its deck stands over the line, how much it
// rides up and down, how far her weight presses it, and whether it SINKS
const DC_FLOAT = {
  drum: { w: 64, top: 9, bob: 1.8, dip: 5 },
  crate: { w: 64, top: 10, bob: 1.3, dip: 4 },
  buoy: { w: 48, top: 9, bob: 3.2, dip: 12 },          // a machine buoy: it rides deep under her
  lid: { w: 64, top: 7, bob: 1.2, dip: 4, sinks: 1 },  // a rusted hatch lid: it shudders, then goes under
  plank: { w: 84, top: 7, bob: 1.6, dip: 4, logs: 1 }, // waterlogged: the longer she stands, the lower
};
const DC_LID = { warn: 0.55, sink: 70, down: 2.2, rise: 0.8, floor: 46 };
const DC_PLANK = { log: 7.5, spawn: 2.3, boil: 6.2, whirl: 26.6, rise: 0.6, under: 0.6 };
// the floats each room keeps: [kind, tile x of its left edge, span index]
const DC_FLOATS = {
  SW6: [['drum', 13.5, 0], ['crate', 17.5, 0], ['buoy', 29.5, 1], ['lid', 33, 1], ['crate', 37, 1]],
};
// the swing over SW7's last water: a pipe on two chains from a pivot under the
// lid, at the top of its swing over the islet's crest and the far shore
const DC_SWING = { SW7: { px: 39.85, py: 1, L: 336, A: 0.414, T: 3.6, w: 96 } };

class DcFloat {
  constructor(kind, x, s) {
    const K = DC_FLOAT[kind];
    this.kind = kind; this.K = K; this.span = s;
    this.w = K.w; this.h = 12; this.x = x; this.dc = true;
    this.ph = (x * 0.013) % 6.28; this.press = 0; this.log = 0;
    this.st = 'float'; this.t = 0; this.sinkY = 0; this.rise = kind === 'plank' ? 0 : 1;
    this.y = this.rest(); this.fdx = 0; this.fdy = 0; this.on = 0; this.tilt = 0;
  }
  rest() { return this.span.surf - this.K.top; }
  her() {
    if (!player || player.dead) return false;
    const feet = player.y + player.h, cx = player.x + player.w / 2;
    return cx > this.x + 2 && cx < this.x + this.w - 2 && Math.abs(feet - this.y) < 7 && player.vy >= -1;
  }
  update(dt) {
    const K = this.K, s = this.span;
    this.t += dt; this.ph += dt;
    const on = this.her() && this.rise >= 1 && this.st !== 'down';
    if (on && !this.on && player.vy > 260) dcRing(this.x + this.w / 2, s.surf, false);   // she lands: it slaps the water
    this.on = on;
    let nx = this.x;
    // the current carries it (a plank only: the drums are snagged)
    if (s.cur && K.logs) nx += s.cur * dt;
    // her weight presses it, eased; a log takes on water while she stands
    this.press += ((on ? K.dip : 0) - this.press) * (1 - Math.exp(-(on ? 14 : 5) * dt));
    if (K.logs) this.log = on ? this.log + DC_PLANK.log * dt : Math.max(0, this.log - 3 * dt);
    if (K.sinks) {
      if (this.st === 'float' && on) { this.st = 'warn'; this.t = 0; if (typeof playBuf === 'function') playBuf('sw_creak', 0.45, 1.35); }
      if (this.st === 'warn' && this.t > DC_LID.warn) { this.st = 'sink'; this.t = 0; dcSplash(this.x + this.w / 2, s.surf, 0.6); }
      if (this.st === 'sink') { this.sinkY = Math.min(DC_LID.floor, this.sinkY + DC_LID.sink * dt); if (this.sinkY >= DC_LID.floor && !on && this.t > DC_LID.down) { this.st = 'rise'; this.t = 0; } }
      if (this.st === 'rise') { this.sinkY = Math.max(0, this.sinkY - DC_LID.floor / DC_LID.rise * dt); if (this.sinkY <= 0) this.st = 'float'; }
    }
    // a plank comes up at the boil and goes under at the whirl
    if (K.logs) {
      if (this.rise < 1) this.rise = Math.min(1, this.rise + dt / DC_PLANK.rise);
      if (this.st === 'float' && nx + this.w / 2 > DC_PLANK.whirl * TILE) { this.st = 'down'; this.t = 0; dcSplash(nx + this.w / 2, s.surf, 0.7); }
      if (this.st === 'down') this.sinkY += 90 * dt;
    }
    const shake = this.st === 'warn' ? Math.sin(this.t * 60) * 1.6 : 0;
    const bob = Math.sin(this.ph * 1.9) * K.bob + dcWave(s, nx + this.w / 2, DC.t) * 0.5;
    const ny = this.rest() + bob + this.press + this.log + this.sinkY + (1 - this.rise) * 40 + shake;
    this.tilt = Math.sin(this.ph * 1.3) * 0.03 + (this.st === 'warn' ? Math.sin(this.t * 40) * 0.05 : 0);
    this.fdx = nx - this.x; this.fdy = ny - this.y;
    this.x = nx; this.y = ny;
  }
  gone() { return this.st === 'down' && this.t > DC_PLANK.under; }
  draw(c) {
    const im = dcArt(this.kind);
    const cx = this.x + this.w / 2, top = this.y;
    c.save();
    c.translate(cx, top); c.rotate(this.tilt);
    if (im) { const dw = this.w * 1.1, dh = dw * im.naturalHeight / im.naturalWidth; c.drawImage(im, -dw / 2, -dh * 0.25, dw, dh); c.restore(); return; }
    dcPaintFloat(c, this.kind, this.w, this.st === 'warn' ? this.t : 0);
    c.restore();
  }
}
// code stand-ins, drawn about the middle of the deck line (y = 0), deck up
function dcPaintFloat(c, kind, w, warn) {
  const h2 = w / 2;
  if (kind === 'drum') {
    // an oil drum lying on its side: a cylinder, hoops, a bung, rust
    const r = 15;
    const g = c.createLinearGradient(0, -2, 0, r * 2 - 2);
    g.addColorStop(0, '#e0702e'); g.addColorStop(0.35, '#b8481c'); g.addColorStop(1, '#4a1a0c');
    c.fillStyle = g; rr(c, -h2, -2, w, r * 2, r); c.fill();
    c.fillStyle = '#7c2c12'; for (const k of [-0.32, 0.32]) c.fillRect(k * w - 3, -2, 6, r * 2);
    c.fillStyle = 'rgba(255,214,150,0.55)'; c.fillRect(-h2 + 10, 1, w - 20, 3);
    c.fillStyle = '#3a140a'; c.beginPath(); c.ellipse(h2 - 4, r - 2, 5, r - 2, 0, 0, 7); c.fill();
    c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(-6, 6, 2.2, 0, 7); c.fill();
  } else if (kind === 'crate') {
    // a machine crate: riveted plate, cross-braced, its lid the deck
    const g = c.createLinearGradient(0, -2, 0, 26);
    g.addColorStop(0, '#4fb3c9'); g.addColorStop(0.5, '#1f6f86'); g.addColorStop(1, '#0b2d3a');
    c.fillStyle = g; rr(c, -h2, -2, w, 28, 4); c.fill();
    c.strokeStyle = '#0a2430'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-h2 + 6, 2); c.lineTo(h2 - 6, 22); c.moveTo(h2 - 6, 2); c.lineTo(-h2 + 6, 22); c.stroke();
    c.fillStyle = '#a8ecff'; c.fillRect(-h2 + 3, -2, w - 6, 3);
    c.fillStyle = '#d8f6ff'; for (const x of [-h2 + 6, h2 - 6]) for (const y of [4, 20]) { c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); }
  } else if (kind === 'buoy') {
    // a channel buoy: a drum float with a red-and-white mast
    const g = c.createLinearGradient(-h2, 0, h2, 0);
    g.addColorStop(0, '#7a0f16'); g.addColorStop(0.4, '#e2333b'); g.addColorStop(1, '#5a0a10');
    c.fillStyle = g; rr(c, -h2, -2, w, 22, 9); c.fill();
    c.fillStyle = '#f4f4f0'; c.fillRect(-h2 + 2, 6, w - 4, 6);
    c.fillStyle = '#c7212a'; c.fillRect(-4, -26, 8, 24);
    c.fillStyle = '#f4f4f0'; c.fillRect(-4, -18, 8, 6);
    c.fillStyle = '#ffe28a'; c.beginPath(); c.arc(0, -29, 4, 0, 7); c.fill();
  } else if (kind === 'lid') {
    // a rusted round hatch lid, floating on the air under it: bolts, a wheel
    const g = c.createLinearGradient(0, -2, 0, 14);
    g.addColorStop(0, warn ? '#d9772f' : '#a8642e'); g.addColorStop(1, '#3c1c0c');
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 4, h2, 9, 0, 0, 7); c.fill();
    c.strokeStyle = '#2a1206'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 2, h2 - 9, 5, 0, 0, 7); c.stroke();
    c.fillStyle = '#e7b07a'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; c.beginPath(); c.arc(Math.cos(a) * (h2 - 4), 3 + Math.sin(a) * 6, 1.7, 0, 7); c.fill(); }
    c.strokeStyle = '#ffcf95'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-h2 + 6, -1); c.lineTo(h2 - 6, -1); c.stroke();
    if (warn) for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(210,250,255,0.8)'; c.beginPath(); c.arc(-h2 + 8 + i * (w - 16) / 3 + Math.sin(warn * 30 + i) * 3, 10 + ((warn * 60 + i * 7) % 10), 2, 0, 7); c.fill(); }
  } else if (kind === 'plank') {
    // a waterlogged plank: dark wet wood, grain, moss on its back, a nail
    const g = c.createLinearGradient(0, -2, 0, 12);
    g.addColorStop(0, '#9a6a3c'); g.addColorStop(0.5, '#6a4222'); g.addColorStop(1, '#2c1a0c');
    c.fillStyle = g; rr(c, -h2, -2, w, 14, 5); c.fill();
    c.strokeStyle = 'rgba(30,16,6,0.7)'; c.lineWidth = 1;
    for (const y of [2, 6]) { c.beginPath(); c.moveTo(-h2 + 6, y); c.bezierCurveTo(-10, y - 2, 10, y + 2, h2 - 6, y); c.stroke(); }
    c.fillStyle = '#4fae4a'; for (let i = 0; i < 5; i++) c.fillRect(-h2 + 8 + i * 16, -3, 8, 2);
    c.fillStyle = '#d9e2e8'; c.beginPath(); c.arc(h2 - 10, 3, 1.6, 0, 7); c.fill();
  }
}
// THE SWING: a length of conduit pipe hung on two chains from a pivot under the
// vault; driven, not left to settle, so its timing is the same every crossing
class DcSwing {
  constructor(d) {
    this.px = d.px * TILE; this.py = d.py * TILE; this.L = d.L; this.A = d.A; this.T = d.T;
    this.w = d.w; this.h = 12; this.dc = true; this.swing = true; this.t = d.T * 0.25;
    this.th = 0; this.place(); this.fdx = 0; this.fdy = 0;
  }
  place() {
    this.th = this.A * Math.sin(this.t / this.T * Math.PI * 2);
    const cx = this.px + Math.sin(this.th) * this.L;
    this.x = cx - this.w / 2; this.y = this.py + Math.cos(this.th) * this.L;
  }
  update(dt) {
    const ox = this.x, oy = this.y;
    this.t += dt; this.place();
    this.fdx = this.x - ox; this.fdy = this.y - oy;
  }
  draw(c) {
    const cx = this.x + this.w / 2, y = this.y;
    // the chains: from the pivot's crossbar to each end of the pipe
    c.save();
    c.strokeStyle = '#2a3340'; c.lineWidth = 3;
    const ends = [cx - this.w / 2 + 10, cx + this.w / 2 - 10];
    for (const ex of ends) {
      const x0 = this.px + (ex - cx) * 0.25, y0 = this.py;
      // links: rings seen alternately face-on and edge-on, down the chain's line
      const dx = ex - x0, dy = y - 6 - y0, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), n = Math.floor(len / 9);
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) / n, lx = x0 + dx * a, ly = y0 + dy * a;
        c.save(); c.translate(lx, ly); c.rotate(ang);
        if (i % 2) { c.strokeStyle = '#1e252d'; c.lineWidth = 3; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.stroke(); }
        else { c.strokeStyle = '#6d7a88'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, 6, 3.2, 0, 0, 7); c.stroke();
          c.strokeStyle = 'rgba(210,225,235,0.5)'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, -0.8, 5, 2, 0, 3.6, 5.8); c.stroke(); }
        c.restore();
      }
    }
    c.fillStyle = '#3c4654'; rr(c, this.px - 26, this.py - 6, 52, 10, 4); c.fill();
    c.translate(cx, y); c.rotate(this.th * 0.6);
    const im = dcArt('pipe');
    if (im) { const dw = this.w * 1.1, dh = dw * im.naturalHeight / im.naturalWidth; c.drawImage(im, -dw / 2, -dh * 0.3, dw, dh); }
    else {
      // a length of rusted conduit: round, flanged at both ends, moss on top
      const g = c.createLinearGradient(0, -3, 0, 22);
      g.addColorStop(0, '#d48a4a'); g.addColorStop(0.3, '#9a5428'); g.addColorStop(1, '#3a1a0a');
      c.fillStyle = g; rr(c, -this.w / 2, -3, this.w, 24, 11); c.fill();
      c.fillStyle = '#5c2c12'; c.fillRect(-this.w / 2 - 2, -5, 8, 28); c.fillRect(this.w / 2 - 6, -5, 8, 28);
      c.fillStyle = 'rgba(255,220,170,0.5)'; c.fillRect(-this.w / 2 + 8, 0, this.w - 16, 3);
      c.fillStyle = '#3f9a44'; for (let i = 0; i < 6; i++) c.fillRect(-this.w / 2 + 10 + i * 12, -5, 7, 3);
    }
    c.restore();
  }
}

// THE VAULT'S ROOF (SW7): the culvert's sagging roof over the middle of the
// run, the reedbank's roots grown through it. Its collision is the room's
// tiles (world.js); this is the body drawn over them — one mass with a smooth
// underside, never the tiles' steps — wet stone, hanging roots and moss, the
// water's light thrown up on it from below, and drips falling into the run.
// It rides in the platform list (drawn after the ground and before her) as a
// thing with no width, so nothing can stand on it or cast a shadow onto it.
const DC_ROOF = { SW7: [8, 29] };
class DcRoof {
  constructor(a, b) {
    this.x = -1e6; this.y = -1e6; this.w = 0; this.h = 0; this.fdx = 0; this.fdy = 0; this.roof = true;
    this.a = a; this.b = b; this.pts = null; this.drips = []; this.dripT = 0;
  }
  under(tx) {
    const g = G.grid;
    if (tx < 0 || tx >= g[0].length) return 0;
    let r = 1; while (r < g.length && g[r][tx] === '#') r++;
    return r * TILE;
  }
  profile() {
    if (this.pts) return this.pts;
    // the tiles' underside, then its upper envelope: dilated over ±R and
    // averaged over ±R, which is smooth and never above the rock it covers
    const raw = [], R = 4;
    for (let x = this.a * TILE; x <= (this.b + 1) * TILE; x += 8) raw.push([x, this.under(Math.floor(x / TILE))]);
    const dil = raw.map((q, i) => { let m = 0; for (let k = -R; k <= R; k++) m = Math.max(m, (raw[i + k] || q)[1]); return m; });
    this.pts = raw.map((q, i) => { let a = 0, n = 0; for (let k = -R; k <= R; k++) { a += dil[clamp(i + k, 0, dil.length - 1)]; n++; } return [q[0], a / n + 3]; });
    return this.pts;
  }
  update(dt) {
    // a drip from a root's tip now and then, down into the water
    if ((this.dripT -= dt) <= 0) {
      this.dripT = 0.25 + Math.random() * 0.45;
      const P = this.profile(), q = P[2 + Math.floor(Math.random() * (P.length - 4))];
      if (q[1] > 2 * TILE) this.drips.push({ x: q[0], y: q[1] + 10, vy: 0 });
    }
    const s = dcSpans()[0];
    for (const d of this.drips) {
      d.vy += 1400 * dt; d.y += d.vy * dt;
      if (s && d.y >= s.surf) { d.dead = true; if (d.x > s.X0 && d.x < s.X1) dcRing(d.x, s.surf, false); }
    }
    this.drips = this.drips.filter(d => !d.dead);
  }
  draw(c) {
    const P = this.profile(), t = DC.t;
    c.save();
    c.beginPath(); c.moveTo(P[0][0], 0);
    for (const q of P) c.lineTo(q[0], q[1]);
    c.lineTo(P[P.length - 1][0], 0); c.closePath();
    const g = c.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#05090d'); g.addColorStop(0.55, '#0d1b20'); g.addColorStop(1, '#163036');
    c.fillStyle = g; c.fill();
    c.save(); c.clip();
    // strata: courses of the old vault following its sag, and a few stones
    for (let k = 1; k <= 4; k++) {
      c.strokeStyle = 'rgba(4,8,12,' + (0.55 - k * 0.08).toFixed(2) + ')'; c.lineWidth = 2;
      c.beginPath(); P.forEach((q, i) => { const y = q[1] - k * 22 + Math.sin(q[0] * 0.05 + k) * 3; i ? c.lineTo(q[0], y) : c.moveTo(q[0], y); }); c.stroke();
    }
    for (let i = 0; i < P.length; i += 3) {
      const q = P[i], h = hash2(q[0], 7);
      c.fillStyle = 'rgba(70,96,104,' + (0.25 + h * 0.25).toFixed(2) + ')';
      c.beginPath(); c.ellipse(q[0] + h * 10, q[1] - 14 - h * 40, 7 + h * 8, 4 + h * 3, 0, 0, 7); c.fill();
    }
    // the water's light on its underside, thrown up from the run below
    c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = 'rgba(60,220,200,' + (0.16 - k * 0.04).toFixed(3) + ')'; c.lineWidth = 3;
      c.beginPath();
      P.forEach((q, i) => { const y = q[1] - 6 - k * 7 + Math.sin(q[0] * 0.04 + t * (1.8 + k * 0.5)) * 3; i ? c.lineTo(q[0], y) : c.moveTo(q[0], y); });
      c.stroke();
    }
    c.restore();
    // moss along the underside and roots hanging from it, swaying
    for (let i = 1; i < P.length - 1; i++) {
      const q = P[i], h = hash2(q[0], 3);
      // moss in clumps, not a band; roots in tangles of two or three, thin and
      // dark, each its own length — the reedbank's roots come through the vault
      const h2 = hash2(q[0], 11);
      if (h > 0.62) { c.fillStyle = h > 0.8 ? '#3f8a34' : '#2a5e28'; c.beginPath(); c.ellipse(q[0] + (h2 - 0.5) * 10, q[1] - 1, 3 + h2 * 6, 2 + h2 * 2, (h2 - 0.5) * 0.4, 0, 7); c.fill(); }
      if (h > 0.5 && q[1] > 2 * TILE) {
        const n = 1 + Math.floor(h2 * 3);
        for (let r = 0; r < n; r++) {
          const L = 10 + hash2(q[0] + r, 5) * 40, sw = Math.sin(t * 1.3 + q[0] * 0.1 + r) * 3, ox = (r - (n - 1) / 2) * 3;
          c.strokeStyle = r % 2 ? '#2a2416' : '#3b311c'; c.lineWidth = 1.4 - r * 0.2;
          c.beginPath(); c.moveTo(q[0] + ox, q[1] - 2); c.quadraticCurveTo(q[0] + ox + sw, q[1] + L * 0.6, q[0] + ox + sw * 1.6 + (r - 1) * 3, q[1] + L); c.stroke();
        }
      }
    }
    // the drips
    c.fillStyle = 'rgba(200,255,250,0.85)';
    for (const d of this.drips) { c.beginPath(); c.ellipse(d.x, d.y, 1.4, 3, 0, 0, 7); c.fill(); }
    c.restore();
  }
}

// ---- per frame, before her update (from k2Update) -------------------------
function dcStep(dt) {
  if (!dcRobo()) return;
  DC.dt = dt; DC.t += dt;
  const id = G.roomId, spans = dcSpans();
  // the room's floats are launched on its first frame (loadRoom clears the
  // platform list after the room hooks have run)
  if (G.plats && !G.plats.dcBuilt) {
    G.plats.dcBuilt = true;
    for (const [kind, tx, si] of DC_FLOATS[id] || []) if (spans[si]) G.plats.push(new DcFloat(kind, tx * TILE, spans[si]));
    if (DC_SWING[id]) G.plats.push(new DcSwing(DC_SWING[id]));
    if (DC_ROOF[id]) G.plats.unshift(new DcRoof(DC_ROOF[id][0], DC_ROOF[id][1]));
    // the run's planks are already on the current when she arrives
    const s = spans.find(q => q.cur);
    if (s) { DC.boilT = DC_PLANK.spawn; for (let x = DC_PLANK.boil + 1.5; x < DC_PLANK.whirl - 2.5; x += DC_PLANK.spawn * s.cur / TILE) dcPlank(s, x * TILE); }
  }
  // the current's head: a plank comes up at the boil every few seconds
  const run = spans.find(q => q.cur);
  if (run && G.plats) {
    if ((DC.boilT -= dt) <= 0) { DC.boilT = DC_PLANK.spawn; dcPlank(run, DC_PLANK.boil * TILE, true); }
    for (let i = G.plats.length - 1; i >= 0; i--) if (G.plats[i].dc && G.plats[i].gone && G.plats[i].gone()) G.plats.splice(i, 1);
  }
  for (const r of DC.rings) r.t += dt;
  DC.rings = DC.rings.filter(r => r.t < r.T);
  for (const f of DC.fx) f.t += dt;
  DC.fx = DC.fx.filter(f => f.t < f.T);
}
function dcPlank(s, x, fresh) {
  const p = new DcFloat('plank', x - DC_FLOAT.plank.w / 2, s);
  if (!fresh) p.rise = 1; else dcSplash(x, s.surf, 0.5);
  G.plats.push(p);
  return p;
}

// ---- her in the water, after her update (platRide, wrapped below) ----------
function dcSwim(p, dt) {
  const was = DC.in;
  if (p.dead || G.rescue || G.state !== 'PLAY' || !dcSpans().length) { DC.in = null; DC.wet = null; return; }
  if (typeof mjHoldsHer === 'function' && mjHoldsHer()) { DC.in = null; return; }
  const cx = p.x + p.w / 2, feet = p.y + p.h, s = dcWaterAt(cx);
  if (!s || feet <= s.surf + 6) {
    // out of it — but a bite's jolt that lifts her a moment is not getting
    // out: until she stands on something, the time she has been in is kept
    if (was) DC.wet = { t: was.t, bitten: was.bitten, s: was.s };
    if (p.on) DC.wet = null;
    DC.in = null; return;
  }
  if (!was) {
    const w = DC.wet;
    DC.in = w && w.s === s ? { t: w.t, s, bitten: w.bitten } : { t: 0, s, bitten: 0 };
    DC.wet = null;
    if (!w) {
      dcSplash(cx, s.surf, Math.min(1.3, 0.6 + Math.abs(p.vy) / 900));
      if (typeof playBuf === 'function') playBuf('k2_splash', 0.6, 0.95 + Math.random() * 0.1);
    }
  }
  const I = DC.in; I.t += dt; I.s = s;
  // she floats with her head out: a spring toward treading depth, unless she
  // is leaving it by a jump (which the water takes some of)
  const tread = s.surf + p.h * DC.tread, bed = s.surf + dcDepth(s, cx);
  if (p.vy < -700 && !I.jumped) { p.vy *= DC.jumpK; I.jumped = true; }
  if (p.vy > -260) {
    I.jumped = false;
    const want = (tread - feet) * 7;
    p.vy += (want - p.vy) * (1 - Math.exp(-12 * dt));
    p.vy = clamp(p.vy, -240, 160);
    const lowest = Math.min(bed - 1, s.surf + p.h * 0.92);
    if (p.y + p.h > lowest) p.y = lowest - p.h;
  }
  // she swims slower than she runs, and the current carries her
  let dx = -p.vx * dt * DC.swimK + (s.cur || 0) * dt;
  if (dx) {
    const nx = p.x + dx, tx = Math.floor((dx > 0 ? nx + p.w : nx) / TILE);
    let open = true;
    for (let ty = Math.floor((p.y + 2) / TILE); ty <= Math.floor((p.y + p.h - 2) / TILE); ty++) if (solidAt(tx, ty)) open = false;
    if (open) p.x = nx;
  }
  // in the water she can always jump: the jump is how she gets out
  p.coyote = 0.12;
  p.airJumps = typeof hasMod === 'function' && hasMod('djump') ? (typeof hasSkill === 'function' && hasSkill('triple') ? 2 : 1) : 0;
  if (Math.random() < dt * 9) dcRing(cx + rnd(-10, 10), s.surf, false);
  // FIRST TIME: say it, few words
  if (!(G.save.flags.pirIn)) { G.save.flags.pirIn = 1; if (typeof G.toast === 'function') G.toast(t('pir_in')); }
  // the water gives her back to the bank before it is a pit
  if (I.t > s.out && typeof hazardRescue === 'function') { hazardRescue(p); DC.in = null; }
}
function dcIn() { return DC.in; }

// ---- drawing --------------------------------------------------------------
// the water of the room, in front of everything standing in it (k2DrawFront)
function dcDrawFront(c2) {
  const spans = dcSpans();
  if (!spans.length) return false;
  if (G.roomId === 'SW1') return false;          // the Outfall keeps its own water (conduits-road.js), with the fish in it
  const t = DC.t;
  for (const s of spans) dcDrawWater(c2, s, t);
  if (typeof pirDrawAbove === 'function') pirDrawAbove(c2);
  return true;
}
function dcDrawWater(c2, s, t) {
  // the line, sampled every 8 px; the body under it reaches down to the bed
  // of each column (a shoulder of the bank is under a little water, the open
  // run down to the frame's foot), so the water meets its banks on a slope
  const pts = [], bed = [];
  const B = s.bottom;
  const H2 = (G.grid.length - 2) * TILE;
  const bedAt = (x) => {
    const d = dcDepth(s, x);
    if (d <= 0) return s.surf;
    return s.surf + d >= H2 - 1 ? B : s.surf + d;
  };
  for (let x = s.X0; x <= s.X1; x += 8) {
    pts.push([x, s.surf + dcWave(s, x, t) + dcRingLift(x, t)]);
    // the bed, eased between columns so the edge is a slope, not a face
    const a = bedAt(x - 12), b = bedAt(x + 12);
    bed.push([x, Math.max(s.surf, (a + b) / 2)]);
  }
  // where the line meets a bank it stops (no water drawn over the dry ground)
  let i0 = 0, i1 = pts.length - 1;
  while (i0 < i1 && bed[i0][1] <= s.surf + 1) i0++;
  while (i1 > i0 && bed[i1][1] <= s.surf + 1) i1--;
  i0 = Math.max(0, i0 - 1); i1 = Math.min(pts.length - 1, i1 + 1);
  const P = pts.slice(i0, i1 + 1), Q = bed.slice(i0, i1 + 1);
  c2.save();
  // the body: deep, green-blue and saturated, darkening fast with depth; what
  // is in it is IN it (her legs, the floats' hulls, the fish)
  c2.beginPath();
  c2.moveTo(P[0][0], P[0][1]);
  for (const q of P) c2.lineTo(q[0], q[1]);
  for (let k = Q.length - 1; k >= 0; k--) c2.lineTo(Q[k][0], Q[k][1]);
  c2.closePath();
  c2.save(); c2.clip();
  const g = c2.createLinearGradient(0, s.surf - 4, 0, Math.min(B, s.surf + 110));
  g.addColorStop(0, 'rgba(18,150,148,0.62)');
  g.addColorStop(0.18, 'rgba(8,96,110,0.78)');
  g.addColorStop(0.6, 'rgba(4,44,70,0.92)');
  g.addColorStop(1, 'rgba(2,16,34,0.97)');
  c2.fillStyle = g; c2.fillRect(s.X0, s.surf - 8, s.X1 - s.X0, B - s.surf + 8);
  // the fish under the line: dark bodies the water lies over
  if (typeof pirDrawUnder === 'function') pirDrawUnder(c2, s);
  // the light: slow caustic bands near the top, added
  c2.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const y0 = s.surf + 10 + i * 9;
    c2.strokeStyle = 'rgba(70,230,210,' + (0.10 - i * 0.013).toFixed(3) + ')'; c2.lineWidth = 3 - i * 0.3;
    c2.beginPath();
    for (let x = s.X0; x <= s.X1; x += 16) {
      const y = y0 + Math.sin(x * 0.03 + t * (1.2 + i * 0.2) + i) * 4 + Math.sin(x * 0.071 - t * 1.7) * 2;
      if (x === s.X0) c2.moveTo(x, y); else c2.lineTo(x, y);
    }
    c2.stroke();
  }
  // the floats' reflections, broken by the waves: their colour under the line
  for (const pl of G.plats || []) {
    if (!pl.dc || pl.x + pl.w < s.X0 || pl.x > s.X1) continue;
    const ry = s.surf + 4;
    for (let k = 0; k < 4; k++) {
      const w = pl.w * (0.9 - k * 0.15), sx = Math.sin(t * 3 + k * 1.7 + pl.x * 0.05) * 3;
      c2.fillStyle = pl.kind === 'buoy' ? 'rgba(255,70,80,0.16)' : pl.kind === 'crate' ? 'rgba(90,220,255,0.14)' : 'rgba(255,150,70,0.14)';
      c2.fillRect(pl.x + pl.w / 2 - w / 2 + sx, ry + k * 4, w, 2);
    }
  }
  // the current: streaks drifting with it
  if (s.cur) {
    c2.strokeStyle = 'rgba(190,255,250,0.22)'; c2.lineWidth = 1.4;
    for (let i = 0; i < 14; i++) {
      const L = s.X1 - s.X0, x = s.X0 + ((i * 97 + t * s.cur * 1.3) % L), y = s.surf + 6 + (i * 13) % 34;
      c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x + 18 + (i % 3) * 8, y + Math.sin(t * 2 + i)); c2.stroke();
    }
  }
  c2.restore();   // (the clip)
  // the surface: a dark line under a bright one, and the sky caught on it
  c2.strokeStyle = 'rgba(2,40,52,0.85)'; c2.lineWidth = 3;
  c2.beginPath(); P.forEach((q, i) => i ? c2.lineTo(q[0], q[1] + 2.5) : c2.moveTo(q[0], q[1] + 2.5)); c2.stroke();
  c2.strokeStyle = 'rgba(160,255,240,0.85)'; c2.lineWidth = 1.6;
  c2.beginPath(); P.forEach((q, i) => i ? c2.lineTo(q[0], q[1]) : c2.moveTo(q[0], q[1])); c2.stroke();
  // glints: short bright dashes riding the crests
  c2.globalCompositeOperation = 'lighter';
  for (let i = 0; i < P.length; i += 3) {
    const [x, y] = P[i], k = Math.sin(x * 0.07 + t * 2.6) * Math.sin(x * 0.013 - t * 0.9);
    if (k < 0.45) continue;
    c2.fillStyle = 'rgba(255,255,240,' + (0.65 * (k - 0.45) / 0.55).toFixed(3) + ')';
    c2.fillRect(x - 5, y - 1, 10, 1.6);
  }
  c2.globalCompositeOperation = 'source-over';
  dcDrawRings(c2, s);
  // the culvert run's head and foot: the boil where the planks come up, the whirl where they go under
  if (s.cur) {
    const bx = DC_PLANK.boil * TILE, wx = DC_PLANK.whirl * TILE + 18;
    for (let i = 0; i < 7; i++) {
      const ph = (t * 1.4 + i / 7) % 1;
      c2.fillStyle = 'rgba(220,255,250,' + (0.55 * (1 - ph)).toFixed(3) + ')';
      c2.beginPath(); c2.arc(bx + Math.sin(i * 2.3) * 22, s.surf + 2 - ph * 3, 2 + ph * 3, 0, 7); c2.fill();
    }
    c2.save(); c2.translate(wx, s.surf + 2);
    for (let i = 0; i < 4; i++) {
      c2.strokeStyle = 'rgba(200,255,250,' + (0.5 - i * 0.1).toFixed(3) + ')'; c2.lineWidth = 2;
      c2.beginPath(); c2.ellipse(0, 0, 34 - i * 8, 5 - i, 0, t * (3 + i) % 6.283, (t * (3 + i) % 6.283) + 4.2); c2.stroke();
    }
    c2.restore();
  }
  c2.restore();
}
// rings where something broke the surface, foam where it went in
function dcDrawRings(c2, s) {
  // rings: where something broke the surface
  for (const r of DC.rings) {
    if (r.x < s.X0 - 40 || r.x > s.X1 + 40) continue;
    const k = r.t / r.T;
    c2.strokeStyle = 'rgba(220,255,250,' + (0.6 * (1 - k)).toFixed(3) + ')'; c2.lineWidth = 1.6;
    c2.beginPath(); c2.ellipse(r.x, s.surf + 1, 6 + k * r.r, 1.5 + k * 4, 0, 0, 7); c2.stroke();
  }
  // foam where something went in
  for (const f of DC.fx) {
    if (f.kind !== 'foam' || f.x < s.X0 - 40 || f.x > s.X1 + 40) continue;
    const k = f.t / f.T;
    c2.fillStyle = 'rgba(240,255,255,' + (0.7 * (1 - k)).toFixed(3) + ')';
    for (let i = 0; i < 6; i++) { c2.beginPath(); c2.ellipse(f.x + (i - 2.5) * 7 * f.k * (1 + k), s.surf + 1, 5 * f.k, 2.2, 0, 0, 7); c2.fill(); }
  }
}
// a ring lifts the line a little where it passes
function dcRingLift(x, t) {
  let y = 0;
  for (const r of DC.rings) {
    const d = Math.abs(x - r.x), front = 6 + (r.t / r.T) * r.r;
    if (Math.abs(d - front) < 10) y -= (1 - r.t / r.T) * 2.2 * Math.cos((d - front) / 10 * 1.57);
  }
  return y;
}
// THE WEIR HEAD: the canal runs on under the bank and pours out of its broken
// face into the wallow below (SW8): a falling sheet, curving out as it drops,
// its streaks moving down, white where it leaves the stone, mist off it
function dcDrawWeir(c2) {
  if (G.roomId !== 'SW8') return;
  const t = DC.t, top = 12 * TILE + 10, x0 = 16 * TILE, H = G.grid.length * TILE;
  c2.save();
  const edge = (y, k) => x0 + 2 + Math.pow(Math.max(0, y - top) / (H - top), 0.6) * 46 * k;
  for (const [k, w, a] of [[1, 30, 0.55], [0.85, 18, 0.75]]) {
    c2.beginPath();
    for (let y = top; y <= H; y += 8) c2.lineTo(edge(y, k) + Math.sin(y * 0.09 - t * 9) * 1.2, y);
    for (let y = H; y >= top; y -= 8) c2.lineTo(edge(y, k) + w + Math.sin(y * 0.07 - t * 8) * 1.5, y);
    c2.closePath();
    const g = c2.createLinearGradient(0, top, 0, H);
    g.addColorStop(0, 'rgba(120,240,230,' + a + ')'); g.addColorStop(1, 'rgba(20,120,140,' + (a * 0.6).toFixed(2) + ')');
    c2.fillStyle = g; c2.fill();
  }
  c2.strokeStyle = 'rgba(235,255,255,0.6)'; c2.lineWidth = 1.6;
  for (let i = 0; i < 10; i++) {
    const y = top + ((t * 380 + i * 41) % (H - top)), x = edge(y, 0.95) + 3 + (i % 5) * 5;
    c2.beginPath(); c2.moveTo(x, y); c2.lineTo(edge(y + 24, 0.95) + 3 + (i % 5) * 5, y + 24); c2.stroke();
  }
  // white where it leaves the stone
  c2.fillStyle = 'rgba(245,255,255,0.85)';
  for (let i = 0; i < 7; i++) { c2.beginPath(); c2.arc(x0 + 5 + i * 4.5, top + 2 + Math.sin(t * 11 + i * 1.7) * 2.5, 3.2, 0, 7); c2.fill(); }
  // mist off the fall
  if (typeof addPart === 'function' && Math.random() < 0.3) addPart(edge(H - 30, 1) + rnd(0, 30), H - 20, rnd(-20, 20), rnd(-60, -20), 0.9, 'rgba(210,250,250,0.5)', 4, -20, false);
  c2.restore();
}

// ---- hooks -------------------------------------------------------------------
(function dcHook() {
  // a room loaded is a room fresh: its water, its floats and its schools are
  // measured and stocked again (coming back finds the fish home, not where she left them)
  const lr = loadRoom;
  loadRoom = function () { const r = lr.apply(this, arguments); DC.room = null; DC.in = null; DC.wet = null; if (typeof PIRS !== 'undefined') PIRS.room = null; return r; };
  // after her own update (and the carry): her body in the water, then the fish
  const pr = platRide;
  platRide = function (p) {
    const r = pr.apply(this, arguments);
    if (p === player && G.state === 'PLAY' && dcRobo() && DC_WATER[G.roomId]) {
      dcSwim(p, DC.dt);
      if (typeof pirStep === 'function') pirStep(DC.dt);
    }
    return r;
  };
  // her blade meets a fish in the air (js/piranha.js); the rubble's answer stands
  const rh = rubbleHit;
  rubbleHit = function (box) {
    const a = rh.apply(this, arguments);
    if (typeof pirStrike === 'function' && DC_WATER[G.roomId]) pirStrike(box);
    return a;
  };
})();

// ---- words: five languages, few ------------------------------------------------
TEXT_LAYERS.push({
  en: { pir_in: 'Piranhas! Jump out!', pir_fins: 'Fins: strike it as it leaps, or jump high.' },
  ar: { pir_in: 'أسماك البيرانا! اقفز خارج الماء!', pir_fins: 'زعانف: اضربها حين تقفز، أو اقفز عاليًا.' },
  tr: { pir_in: 'Pirana! Sudan zıpla!', pir_fins: 'Yüzgeç: sıçrarken vur ya da yüksek zıpla.' },
  zh: { pir_in: '食人鱼！快跳出来！', pir_fins: '鱼鳍：趁它跃起时攻击，或者跳高。' },
  ru: { pir_in: 'Пираньи! Выпрыгивай!', pir_fins: 'Плавник: бей, когда прыгнет, или прыгай выше.' },
});
