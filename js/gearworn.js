// THE GEAR SHE WEARS, IN PLACE OF WHAT IT COVERS, IN EVERY MOVE (owner's movement kit, 2026-11-29;
// assets/source/gear/movement_kit, START_HERE_FOR_CLAUDE.md). A PREVIEW, AND IT IS OFF.
//
// "hero should change look according to gear" (ledger: she wears what she has on), and of the first
// cut, laid over her: "Instead of wearing the boots should actually replace the parts it is covering.
// That's the only way you can fit it in the game without glitching" (owner, 2026-11-29). So each item
// REPLACES the part of her it covers. Her cell is composed afresh (one small canvas at the cell's own
// pixels, never read back):
//   the HIDE SHIRT takes the place of her torso plate (inside the measured mask it is the hide, not a
//   tint over her), the PACK takes the place of whatever of her back and cape is where it is drawn (only
//   what of her is in front of it stays on top), each BOOT takes the place of her foot from the ankle
//   down — her foot is cut out (the shape follows her leg) and the boot fills that space, the far boot
//   behind the rest of her, the near one in front.
// tools/gearfit.cjs measured, on every hero cell the game draws, where each item goes (the smallest boot
// whose solid body covers all of her foot below the ankle, its sole on her ground, its cuff on her leg)
// and every mask the composing needs; that table is assets/characters/hero/gear/anchors.json, fetched
// only when this is switched on.
//
// THE SWITCH stays off until the owner approves it in a clip: `?gear=1` in the URL, or
// G.save.opts.gearWorn === true, or G.gearWorn (harnesses). Nothing here ever writes the save. Off,
// nothing below runs and the hero is drawn exactly as before (tests/gear-worn.cjs holds that pixel
// for pixel). On, each item shows only when the save says she has it: the boots with the air jump
// (abil.djump), the pack with the dash jets (abil.dash), the shirt when the hide shell is owned and worn
// where it is worn (js/sewer.js swShellOn — its gating is untouched). A cell the fit could not place
// draws the nearest fitted cell of its strip instead (its `use`), so nothing pops; one with no fitted
// neighbour at all draws plain and is logged (GEAR_WORN.missing).
//
// The exhaust is RUNTIME VFX at the nozzle only: the pack's while a dash is under way (dashT), the
// boots' heels while an air jump is (boostT). Never painted into the art; never a light round her.
const GEAR_WORN = {
  fit: null, loading: false, failed: false,
  paths: new Map(),        // 'key:f:kind' -> Path2D, unpacked once
  missing: new Set(),      // cells drawn plain because the table has no fit for them
  shirtCell: null,         // the cell the shirt was laid on this frame (swShirtOverlay then stands down)
  drawn: null,             // what the last call drew, for the harness: { key, f, drawnCell, items }
  cv: null, x: null,       // the one composing canvas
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
// what she has on, from the save (a preview may narrow it to one item: G.gearWornOnly — 'boots', 'jets',
// 'shirt', or for the harness one boot alone, 'bootNear' / 'bootFar')
function gearWornItems() {
  const s = typeof G !== 'undefined' && G.save, a = (s && s.abil) || {};
  const it = { boots: !!a.djump, jets: !!a.dash, shirt: typeof swShellOn === 'function' && swShellOn() };
  const only = typeof G !== 'undefined' && G.gearWornOnly;
  if (only) for (const k in it) if (k !== (/^boot(Far|Near)$/.test(only) ? 'boots' : only)) it[k] = false;
  it.near = it.boots && only !== 'bootFar'; it.far = it.boots && only !== 'bootNear';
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
// a packed mask (tools/gearfit.cjs gfRle: rows of runs at the cell's own pixels, 16-bit words, base64)
// as a path; `outside` makes it everything BUT the mask (clipped 'evenodd')
function gearWornPath(id, b64, outside) {
  let p = GEAR_WORN.paths.get(id);
  if (p) return p;
  p = new Path2D();
  if (outside) p.rect(-4000, -4000, 8000, 8000);
  const s = atob(b64), n = s.length >> 1;
  const w = k => s.charCodeAt(2 * k) | (s.charCodeAt(2 * k + 1) << 8);
  for (let k = 0; k < n;) {
    const y = w(k), r = w(k + 1); k += 2;
    for (let i = 0; i < r; i++, k += 2) p.rect(w(k), y, w(k + 1), 1);
  }
  GEAR_WORN.paths.set(id, p);
  return p;
}
// one item sprite, placed in the cell's own pixels: its anchor (ax, ay) at (x, y), turned, scaled.
// (Facing left, the whole cell is mirrored on screen and the item with it: the measured view is the
// one that was fitted, so it is the one drawn.)
function gearWornSprite(c, item, P) {
  const S = GEAR_WORN.fit.sprites[item][P.yaw], im = MEDIA_RAW[S.key];
  if (!(im && im.naturalWidth)) { mediaFetch(S.key, 1); return false; }
  c.save();
  c.translate(P.x, P.y); c.rotate(P.ang); c.scale(P.s, P.s);
  c.drawImage(im, -P.ax, -P.ay, S.w, S.h);
  c.restore();
  return true;
}
function gearWornReady(F, items) {
  const sp = GEAR_WORN.fit.sprites, need = [];
  if (items.boots) for (const B of F.boots) need.push(sp.boots[B.yaw].key);
  if (items.jets && F.pack) need.push(sp.jets[F.pack.yaw].key);
  if (items.shirt) need.push('gearShirtTex');
  let ok = true;
  for (const k of need) if (!(MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth)) { mediaFetch(k, 1); ok = false; }
  return ok;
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
// THE CALL, from drawStripCell (media.js) and the pose sheet (Player.drawRoboPlate), IN PLACE of drawing
// her cell: `im` is her strip, `f` the cell, and the cell's picture occupies (x0, y0, w, h) in c's
// current space. Returns true when it drew her (with what she wears); false and the caller draws her
// plain, exactly as it always did.
function gearWornDrawCell(c, key, f, cells, im, x0, y0, w, h) {
  GEAR_WORN.drawn = null;
  if (!gearWornOn()) return false;
  if (!GEAR_WORN.fit) { gearWornLoad(); return false; }
  const items = gearWornItems();
  if (!items.boots && !items.jets && !items.shirt) return false;
  const St = GEAR_WORN.fit.strips[key];
  let F = St && St.frames[f], fi = f;
  if (F && !F.ok && F.use != null) { fi = F.use; F = St.frames[fi]; }
  if (!F || !F.ok) { GEAR_WORN.missing.add(key + ':' + f); return false; }
  if (!gearWornReady(F, items)) return false;
  const W = St.cw, H = St.ch, id = key + ':' + fi + ':';
  let cv = GEAR_WORN.cv;
  if (!cv) { cv = GEAR_WORN.cv = document.createElement('canvas'); GEAR_WORN.x = cv.getContext('2d'); }
  if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
  const o = GEAR_WORN.x, drew = [];
  o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.globalAlpha = 1;
  o.clearRect(0, 0, W, H);
  const cwSrc = (im.naturalWidth || im.width) / cells, chSrc = im.naturalHeight || im.height;
  o.drawImage(im, fi * cwSrc, 0, cwSrc, chSrc, 0, 0, W, H);
  // 1. the hide IN PLACE of her torso plate (pinned to the torso: it moves with her, never slides)
  if (items.shirt && F.torso && F.torso.rle) {
    const tex = MEDIA_RAW.gearShirtTex, pat = o.createPattern(tex, 'repeat');
    const tile = GEAR_WORN.fit.fit.shirtTile * H;
    if (pat && pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix().translate(F.torso.c[0], F.torso.c[1]).scale(tile / tex.naturalHeight));
    o.save(); o.clip(gearWornPath(id + 'torso', F.torso.rle, false));
    o.globalCompositeOperation = 'copy'; o.fillStyle = pat; o.fillRect(0, 0, W, H);
    o.restore();
    GEAR_WORN.shirtCell = key + ':' + f; drew.push('shirt');
  }
  // 2. the pack IN PLACE of what of her back and cape is where it is (what of her is in front stays)
  if (items.jets && F.pack) {
    o.save(); o.clip(gearWornPath(id + 'pack', F.pack.occ, true), 'evenodd');
    o.globalCompositeOperation = 'destination-out'; gearWornSprite(o, 'jets', F.pack);
    o.globalCompositeOperation = 'source-over'; gearWornSprite(o, 'jets', F.pack);
    o.restore(); drew.push('pack');
  }
  // 3. her feet cut out where the boots go (her leg there; behind her, the cape the far boot is in
  //    front of), and the rim of a foot a boot does not reach taken away with it
  const boots = F.boots.filter(B => B.near ? items.near : items.far);
  boots.forEach((B, k) => {
    o.save(); o.clip(gearWornPath(id + 'cut' + k + B.near, B.cut, false));
    o.globalCompositeOperation = 'destination-out'; gearWornSprite(o, 'boots', B);
    o.restore();
    if (B.drop) { o.save(); o.clip(gearWornPath(id + 'drop' + k + B.near, B.drop, false)); o.clearRect(0, 0, W, H); o.restore(); }
  });
  // 4. the far boot BEHIND the rest of her (it shows where her foot was, and past her), the near in front
  for (const B of boots) if (!B.near) { o.save(); o.globalCompositeOperation = 'destination-over'; gearWornSprite(o, 'boots', B); o.restore(); drew.push('bootFar'); }
  for (const B of boots) if (B.near) { gearWornSprite(o, 'boots', B); drew.push('bootNear'); }
  c.drawImage(cv, 0, 0, W, H, x0, y0, w, h);
  // the exhaust, over all of it, on the game's clock
  const p = typeof player !== 'undefined' ? player : null;
  const t = (typeof performance !== 'undefined' ? performance.now() : 0) / 1000;
  const k = w / W;
  c.save(); c.translate(x0, y0); c.scale(k, k);
  if (items.jets && F.pack && p && p.dashT > 0 && F.pack.nozzle) {
    gearWornFlame(c, F.pack.nozzle[0], F.pack.nozzle[1], F.pack.dirN, GEAR_WORN.exhaust.len * 1.4, GEAR_WORN.exhaust.w * 1.3, t);
    drew.push('packFlame');
  }
  if (p && p.boostT > 0) for (const B of boots) {
    gearWornFlame(c, B.nozzle[0], B.nozzle[1], B.ang + Math.PI / 2 + (B.yaw === 0 ? 0 : B.yaw > 4 ? -0.35 : 0.35), GEAR_WORN.exhaust.len, GEAR_WORN.exhaust.w, t + (B.near ? 0 : 0.37));
    drew.push('heelFlame');
  }
  c.restore();
  GEAR_WORN.drawn = { key, f, drawnCell: fi, items: drew };
  return true;
}
// js/sewer.js swShirtOverlay asks: did the measured shirt already go on this cell?
function gearWornShirtDone(pose) {
  const id = GEAR_WORN.shirtCell; GEAR_WORN.shirtCell = null;
  return !!(pose && id && id === pose.key + ':' + pose.f);
}
