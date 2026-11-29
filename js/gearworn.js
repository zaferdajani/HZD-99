// THE GEAR SHE WEARS, ON HER, IN EVERY MOVE (owner's movement kit, 2026-11-29;
// assets/source/gear/movement_kit, START_HERE_FOR_CLAUDE.md). A PREVIEW, AND IT IS OFF.
//
// "hero should change look according to gear" (ledger: she wears what she has on). The kit gives the
// AIR-JUMP BOOTS, the DASH JETS (a pack) and the HIDE SHIRT as eight-yaw item art; tools/gearfit.cjs
// measured, on every hero cell the game draws, where each one goes — one boot per foot (its own
// angle, the far one behind her), the pack on her back (hidden when she faces us), the shirt as the
// hide clipped to her torso plate — and what of HER is in front of each (an occluder per cell, so
// depth is a clip, never a canvas read). That table is assets/characters/hero/gear/anchors.json,
// fetched only when this is switched on.
//
// THE SWITCH stays off until the owner approves it in a clip: `?gear=1` in the URL, or
// G.save.opts.gearWorn === true, or G.gearWorn (harnesses). Nothing here ever writes the save. Off,
// nothing below runs and the hero is drawn exactly as before (tests/gear-worn.cjs holds that pixel
// for pixel). On, each item still shows only when the save says she has it: the boots with the air
// jump (abil.djump), the pack with the dash jets (abil.dash), the shirt when the hide shell is owned
// and worn where it is worn (js/sewer.js swShellOn — its gating is untouched). A cell the table does
// not cover draws the plain hero, and is logged (GEAR_WORN.missing) — never a gap.
//
// The exhaust is RUNTIME VFX at the nozzle only: the pack's while a dash is under way (dashT), the
// boots' heels while an air jump is (boostT). Never painted into the art; never a light round her.
const GEAR_WORN = {
  fit: null, loading: false, failed: false,
  paths: new Map(),        // 'key:f:kind' -> Path2D, unpacked once
  missing: new Set(),      // cells drawn plain because the table has no fit for them
  shirtCell: null,         // the cell the shirt was laid on this frame (swShirtOverlay then stands down)
  drawn: null,             // what the last call drew, for the harness: { key, f, items, mirrored }
  exhaust: { len: 30, w: 9 },   // flame size in cell px (a 320 px cell)
};
(function gearWornRegister() {
  const F = typeof window !== 'undefined' && window.GEAR_FIT;
  if (F && typeof MEDIA_SRC !== 'undefined') for (const k in F.images) MEDIA_SRC.images[k] = F.images[k];
  try {
    const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('gear') : null;
    if (q === '1') window.GEAR_WORN_FLAG = 1; else if (q === '0') window.GEAR_WORN_FLAG = 0;
  } catch (e) { /* no query string here */ }
})();
function gearWornOn() {
  if (typeof isHero === 'function' && isHero()) return false;         // CLAWBYTE only: NOSTOS has her own body
  if (!(typeof window !== 'undefined' && window.GEAR_FIT)) return false;
  const g = typeof G !== 'undefined' ? G.gearWorn : undefined;
  if (g != null) return !!g;
  const q = typeof window !== 'undefined' ? window.GEAR_WORN_FLAG : undefined;
  if (q != null) return !!q;
  return !!(typeof G !== 'undefined' && G.save && G.save.opts && G.save.opts.gearWorn === true);
}
// what she has on, from the save (a preview may narrow it to one item: G.gearWornOnly)
function gearWornItems() {
  const s = typeof G !== 'undefined' && G.save, a = (s && s.abil) || {};
  const it = { boots: !!a.djump, jets: !!a.dash, shirt: typeof swShellOn === 'function' && swShellOn() };
  const only = typeof G !== 'undefined' && G.gearWornOnly;
  if (only) for (const k in it) if (k !== (/^boot(Far|Near)$/.test(only) ? 'boots' : only)) it[k] = false;   // ('bootFar' / 'bootNear': one boot alone, for the harness)
  return it;
}
function gearWornLoad() {
  if (GEAR_WORN.fit || GEAR_WORN.loading || GEAR_WORN.failed || typeof fetch !== 'function') return;
  GEAR_WORN.loading = true;
  // the item sprites are small: all of them now, so the first turn or dash does not wait on one
  if (typeof mediaFetch === 'function') for (const k in window.GEAR_FIT.images) mediaFetch(k, 1);
  fetch(window.GEAR_FIT.anchors).then(r => r.json()).then(j => { GEAR_WORN.fit = j; GEAR_WORN.loading = false; })
    .catch(() => { GEAR_WORN.loading = false; GEAR_WORN.failed = true; });
}
// a packed mask (tools/gearfit.cjs gfRle: rows of runs on a 2 px grid, bytes, base64) as a path
function gearWornPath(id, b64, outside) {
  let p = GEAR_WORN.paths.get(id);
  if (p) return p;
  p = new Path2D();
  if (outside) p.rect(-4000, -4000, 8000, 8000);       // everything BUT her: clipped 'evenodd'
  const s = atob(b64);
  for (let k = 0; k < s.length;) {
    const y = s.charCodeAt(k), n = s.charCodeAt(k + 1); k += 2;
    for (let r = 0; r < n; r++, k += 2) p.rect(s.charCodeAt(k) * 2, y * 2, s.charCodeAt(k + 1) * 2, 2);
  }
  GEAR_WORN.paths.set(id, p);
  return p;
}
const GEAR_MIRROR = y => (8 - y) % 8;
// one item sprite, placed: anchor (ax, ay) of the sprite at (x, y), turned by ang, scale s. Drawn in
// the cell's own pixels. Mirrored on screen, the item's OTHER side is what faces us: the authored
// opposite yaw, turned back so its art reads as painted.
function gearWornSprite(c, item, P, mirrored) {
  const fit = GEAR_WORN.fit, yaw = mirrored ? GEAR_MIRROR(P.yaw) : P.yaw, S = fit.sprites[item][yaw];
  const im = MEDIA_RAW[S.key];
  if (!(im && im.naturalWidth)) { mediaFetch(S.key, 1); return false; }
  // the anchor in the sprite actually drawn: the boot's foot, the pack's middle
  const ax = item === 'boots' ? (mirrored ? S.foot[0] : P.ax) : (S.box[0] + S.box[2]) / 2;
  const ay = item === 'boots' ? (mirrored ? S.foot[1] : P.ay) : (S.box[1] + S.box[3]) / 2;
  c.save();
  c.translate(P.x, P.y); c.rotate(P.ang); c.scale(P.s, P.s);
  if (mirrored) c.scale(-1, 1);
  c.drawImage(im, -ax, -ay, S.w, S.h);
  c.restore();
  return true;
}
// THE EXHAUST: a short tapered flame out of a nozzle, additive, flickering on the clock it is given
function gearWornFlame(c, x, y, ang, len, w, t) {
  const fl = 0.78 + 0.22 * Math.sin(t * 61) * Math.sin(t * 23 + 1.3), L = len * fl;
  c.save();
  c.translate(x, y); c.rotate(ang);
  c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, 0, L, 0);
  g.addColorStop(0, 'rgba(235,255,255,0.95)'); g.addColorStop(0.25, 'rgba(120,240,255,0.8)');
  g.addColorStop(0.7, 'rgba(60,150,255,0.35)'); g.addColorStop(1, 'rgba(40,90,255,0)');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -w / 2); c.quadraticCurveTo(L * 0.55, -w * 0.45, L, 0); c.quadraticCurveTo(L * 0.55, w * 0.45, 0, w / 2); c.closePath(); c.fill();
  c.restore();
}
// THE CALL, from inside her cell's own transform: the cell's picture occupies (x0, y0, w, h) there.
// Returns what it drew (the harness reads GEAR_WORN.drawn), or false.
function gearWornCell(c, key, f, x0, y0, w, h) {
  GEAR_WORN.drawn = null;
  if (!gearWornOn()) return false;
  if (!GEAR_WORN.fit) { gearWornLoad(); return false; }
  const items = gearWornItems();
  if (!items.boots && !items.jets && !items.shirt) return false;
  const St = GEAR_WORN.fit.strips[key], F = St && St.frames[f];
  if (!F || !F.ok) { GEAR_WORN.missing.add(key + ':' + f); return false; }
  const k = w / St.cw;
  const m = c.getTransform(), mirrored = (m.a * m.d - m.b * m.c) < 0;
  const p = typeof player !== 'undefined' ? player : null;
  const t = (typeof performance !== 'undefined' ? performance.now() : 0) / 1000;
  const drew = [];
  c.save();
  c.translate(x0, y0); c.scale(k, k);
  // (GEAR_WORN.noClip: a harness measuring a boot's own sole sees all of it, even where her near leg hides it)
  const clipped = (id, b64, fn) => { c.save(); if (b64 && !GEAR_WORN.noClip) c.clip(gearWornPath(id, b64, true), 'evenodd'); fn(); c.restore(); };
  // 1. the far boot: under whatever of her is in front of it
  if (items.boots && !(typeof G !== 'undefined' && G.gearWornOnly === 'bootNear')) for (const B of F.boots) if (!B.near)
    clipped(key + ':' + f + ':far', B.occ, () => { if (gearWornSprite(c, 'boots', B, mirrored)) drew.push('bootFar'); });
  // 2. the pack, on her back, under her body (over the cape: it is strapped over it)
  if (items.jets && F.pack) {
    clipped(key + ':' + f + ':pack', F.pack.occ, () => { if (gearWornSprite(c, 'jets', F.pack, mirrored)) drew.push('pack'); });
    // ...and its exhaust while she dashes: out of the nozzle, away from her
    if (p && p.dashT > 0 && F.pack.nozzle && drew.includes('pack')) {
      gearWornFlame(c, F.pack.nozzle[0], F.pack.nozzle[1], F.pack.dirN, GEAR_WORN.exhaust.len * 1.4, GEAR_WORN.exhaust.w * 1.3, t);
      drew.push('packFlame');
    }
  }
  // 3. the hide, on her torso plate, its pattern pinned to the torso (it moves with her, never slides)
  if (items.shirt && F.torso && F.torso.rle) {
    const tex = MEDIA_RAW.gearShirtTex;
    if (!(tex && tex.naturalWidth)) mediaFetch('gearShirtTex', 1);
    else {
      const pat = c.createPattern(tex, 'repeat');
      const tile = GEAR_WORN.fit.fit.shirtTile * St.ch;
      if (pat && pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix().translate(F.torso.c[0], F.torso.c[1]).scale(tile / tex.naturalHeight));
      c.save();
      c.globalAlpha *= (typeof SW_SHIRT !== 'undefined' ? SW_SHIRT.alpha : 0.92);
      c.fillStyle = pat; c.fill(gearWornPath(key + ':' + f + ':torso', F.torso.rle, false));
      c.restore();
      GEAR_WORN.shirtCell = key + ':' + f;
      drew.push('shirt');
    }
  }
  // 4. the near boot, over her
  const nearToo = !(typeof G !== 'undefined' && G.gearWornOnly === 'bootFar');
  if (items.boots && nearToo) for (const B of F.boots) if (B.near && gearWornSprite(c, 'boots', B, mirrored)) drew.push('bootNear');
  // ...and the heels fire while she air-jumps: down and back out of each boot's heel
  if (items.boots && p && p.boostT > 0) for (const B of F.boots) {
    gearWornFlame(c, B.nozzle[0], B.nozzle[1], B.ang + Math.PI / 2 + (B.yaw === 0 ? 0 : B.yaw > 4 ? -0.35 : 0.35), GEAR_WORN.exhaust.len, GEAR_WORN.exhaust.w, t + (B.near ? 0 : 0.37));
    drew.push('heelFlame');
  }
  c.restore();
  GEAR_WORN.drawn = { key, f, items: drew, mirrored };
  return drew.length > 0;
}
// js/sewer.js swShirtOverlay asks: did the measured shirt already go on this cell?
function gearWornShirtDone(pose) {
  const id = GEAR_WORN.shirtCell; GEAR_WORN.shirtCell = null;
  return !!(pose && id && id === pose.key + ':' + pose.f);
}
