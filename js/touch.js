// CLAWBYTE — mobile touch controls in side gutters OUTSIDE the game frame
// (auto-detected; the game canvas shrinks and controls live in the letterbox)
const TOUCH = {
  enabled: ('ontouchstart' in window) || (navigator.maxTouchPoints > 0),
  joy: null, held: {}, portrait: false, fsTried: false, gut: 130,
  ox: 0, oy: 0, rawW: 0, rawH: 0, vis: null,
  // custom layout: per-button {fx, fy, k} as fractions of the viewport,
  // persisted so the controller is YOURS (PUBG-style edit screen)
  layout: {}, editSel: null, editDrag: null,
};
try { TOUCH.layout = JSON.parse(localStorage.getItem('cb_touch_layout') || '{}') || {}; } catch (e) { TOUCH.layout = {}; }
function tLayoutSave() { try { localStorage.setItem('cb_touch_layout', JSON.stringify(TOUCH.layout)); } catch (e) {} }
// ---------------------------------------------------------------------------
// HAPTICS, AND WHERE THEY WERE SILENTLY DEAD. Every buzz in this game went
// through navigator.vibrate — which iOS Safari does not implement at all. Not
// "weakly", not "differently": nothing. Every rumble, every hit, every wheel
// detent has been doing nothing whatsoever on iPhone since the day it was
// written, with no error to say so.
//
// Inside the native shell there is a real Taptic Engine to talk to, so use it
// when it is there and keep the web path for the browser.
// ---------------------------------------------------------------------------
const NATIVE = typeof window !== 'undefined' && window.Capacitor && window.Capacitor.isNativePlatform
  ? !!window.Capacitor.isNativePlatform() : false;
function capPlugin(name) {
  try { return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins[name]) || null; }
  catch (e) { return null; }
}
function tBuzz(ms) {
  const d = ms || 10;
  if (NATIVE) {
    const H = capPlugin('Haptics');
    if (H) {
      try {
        // short taps read as impacts; anything sustained is a real vibration
        if (d <= 24) H.impact({ style: d <= 10 ? 'Light' : d <= 16 ? 'Medium' : 'Heavy' });
        else H.vibrate({ duration: d });
        return;
      } catch (e) {}
    }
  }
  try { if (navigator.vibrate) navigator.vibrate(d); } catch (e) {}
}
let tc = null, tcx = null;
function tcSetup() {
  tc = document.getElementById('tc');
  if (!tc) {
    tc = document.createElement('canvas'); tc.id = 'tc';
    tc.style.cssText = 'position:fixed;inset:0;z-index:5;';
    document.body.appendChild(tc);
  }
  tcx = tc.getContext('2d');
  tc.style.display = 'block'; tc.style.pointerEvents = 'auto';
  tc.style.touchAction = 'none';
  tcResize();
  addEventListener('resize', tcResize);
  addEventListener('orientationchange', tcResize);
  if (window.visualViewport) {
    visualViewport.addEventListener('resize', tcResize);
    visualViewport.addEventListener('scroll', tcResize);
  }
  // embedded viewers (e.g. the artifact pane) can cover part of the page with
  // bars that can't be scrolled away — track the sub-rect actually on screen
  //
  // STUCK ON "ROTATE" (owner, 2026-11-18: "User stuck on rotate with nothing"). The observer
  // only calls back when the visible SHARE crosses a threshold. Open the game upright and the
  // page is 100% visible at 412x839; turn the phone and it is still 100% visible — no callback
  // — so the upright rect stayed the "visible area" for ever, the frame stayed taller than
  // wide, and the rotate screen never went away. (The app can do the same: an activity that
  // starts upright for a moment before it turns.) So a measurement is kept with the viewport it
  // was taken in and is never used in another one, and the observer is re-armed on every
  // resize so it measures again.
  if (window.IntersectionObserver) {
    const th = []; for (let i = 0; i <= 50; i++) th.push(i / 50);
    TOUCH.io = new IntersectionObserver(es => {
      const e = es[es.length - 1], vv = window.visualViewport;
      TOUCH.vis = e && e.intersectionRect && e.intersectionRect.height > 60 ? e.intersectionRect : null;
      TOUCH.visAt = [Math.round(vv ? vv.width : innerWidth), Math.round(vv ? vv.height : innerHeight)];
      tcResize();
    }, { threshold: th });
    TOUCH.io.observe(document.documentElement);
  }
  tc.addEventListener('touchstart', tStart, { passive: false });
  tc.addEventListener('touchmove', tMove, { passive: false });
  tc.addEventListener('touchend', tEnd, { passive: false });
  tc.addEventListener('touchcancel', tCancel, { passive: false });
  tGestureSetup();
}
// ---------------------------------------------------------------------------
// THE ROTATE SCREEN OWNS THE GLASS, AND THE GAME WAITS BEHIND IT (playtest,
// 2026-12-03, on a phone held upright: one tap on "Rotate your phone" switched
// Music: Off on the title underneath, and turned upright mid-fight the machines
// kept walking at her). Upright, a touch reaches nothing but the browser's own
// fullscreen and orientation request; and the world stands still — no step of
// the simulation, a playing film paused where it is — until she turns the phone
// back, when everything carries on from the same frame. (A pad needs no
// rotation: with one connected there is no rotate screen, so nothing waits.)
// ---------------------------------------------------------------------------
function tUpright() {
  if (!TOUCH.enabled || !tc) return false;
  if (typeof PAD !== 'undefined' && PAD.on) return false;
  const vv = window.visualViewport;
  const w = Math.round(vv ? vv.width : innerWidth), h = Math.round(vv ? vv.height : innerHeight);
  if (w !== TOUCH.rawW || h !== TOUCH.rawH) tcResize();
  return (TOUCH.vh || h) > (TOUCH.vw || w);
}
// called once a frame by mainLoop: true while the game must not step
function tUprightStep() {
  const up = tUpright();
  if (up && !TOUCH.upHold) {
    TOUCH.upHold = { vids: [] };
    tCancelAll();
    if (typeof releaseInput === 'function') { try { releaseInput(); } catch (e) {} }
    const ct = typeof G !== 'undefined' && G && G.cut;
    for (const v of ct ? [ct.v, ct.prevV] : []) {
      if (v && !v.paused) { try { v.pause(); TOUCH.upHold.vids.push(v); } catch (e) {} }
    }
  } else if (!up && TOUCH.upHold) {
    const was = TOUCH.upHold; TOUCH.upHold = null;
    for (const v of was.vids) { try { const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  }
  return up;
}
function tcResize() {
  // no touch layer (desktop): nothing to lay out — without this guard a
  // CONNECTED GAMEPAD crashed every frame on non-touch devices
  if (!tc) return;
  // size everything from the ACTUAL visible viewport (browser bars change it)
  const vv = window.visualViewport;
  const rawW = Math.round(vv ? vv.width : innerWidth);
  const rawH = Math.round(vv ? vv.height : innerHeight);
  TOUCH.rawW = rawW; TOUCH.rawH = rawH;
  // if a host viewer's chrome covers part of the page, fit into the sub-rect
  // that is really visible (measured by the IntersectionObserver above)
  let OX = 0, OY = 0, W = rawW, H = rawH;
  // (only a measurement taken in THIS viewport, and only one that fits inside it)
  const at = TOUCH.visAt, fresh = at && Math.abs(at[0] - rawW) <= 2 && Math.abs(at[1] - rawH) <= 2;
  if (!fresh && TOUCH.vis && TOUCH.io && TOUCH.ioArmAt !== rawW + 'x' + rawH) {
    TOUCH.ioArmAt = rawW + 'x' + rawH;                       // ask once more for this viewport
    try { TOUCH.io.unobserve(document.documentElement); TOUCH.io.observe(document.documentElement); } catch (e) {}
  }
  const vis = fresh ? TOUCH.vis : null;
  if (vis && vis.width <= rawW + 2 && vis.height <= rawH + 2
      && (vis.height < rawH - 24 || vis.width < rawW - 24) && vis.height > 120 && vis.width > 200) {
    OX = Math.max(0, Math.round(vis.left)); OY = Math.max(0, Math.round(vis.top));
    W = Math.round(vis.width); H = Math.round(vis.height);
  }
  TOUCH.ox = OX; TOUCH.oy = OY; TOUCH.vw = W; TOUCH.vh = H;
  const dpr = devicePixelRatio || 1;
  tc.width = W * dpr; tc.height = H * dpr;
  tc.style.right = 'auto'; tc.style.bottom = 'auto';
  tc.style.left = OX + 'px'; tc.style.top = OY + 'px';
  tc.style.width = W + 'px'; tc.style.height = H + 'px';
  tcx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // a connected pad means nothing needs finger room: drop the gutters entirely
  // and let the frame take the whole viewport
  const padOn = (typeof PAD !== 'undefined') && PAD.on;
  // ...and wide enough for BOTH columns of the action cluster, so not one
  // default button sits over the picture (playtest, 2026-12-03, 844x390: the
  // guard and the dash were drawn across a saw pit in B2). tGutNeed is the
  // same geometry tLayout lays the buttons out with.
  TOUCH.gut = padOn ? 0 : Math.max(96, Math.min(190, W * 0.15), tGutNeed(tUnit(H)));
  // the game frame always fits fully inside the visible area, no scrolling
  const availW = Math.max(300, W - TOUCH.gut * 2 - (padOn ? 0 : 8));
  const cw = Math.min(availW, H * 16 / 9), ch = cw * 9 / 16;
  cv.style.maxWidth = 'none'; cv.style.maxHeight = 'none';
  cv.style.position = 'fixed';
  cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
  cv.style.left = OX + (W - cw) / 2 + 'px';
  cv.style.top = OY + (H - ch) / 2 + 'px';
  try { scrollTo(0, 0); } catch (e) {}
}
// ---------------------------------------------------------------------------
// THE POWER WHEEL.
//
// A phone has one thumb for actions and about four comfortable places to put
// it. This game grew six situational powers, each of which was given its own
// button as it was built, and the result climbed the right edge of the screen
// into territory a thumb cannot reach without letting go of the device.
//
// They now share one ring. Press the wheel button and the ring fans out around
// it; slide onto a wedge and release to fire it — or tap to open, then tap a
// wedge, which is the same gesture split in two for smaller hands.
//
// EACH POWER OWNS A FIXED SEAT. The ring does not close up when something is on
// cooldown or not yet unlocked — an unavailable power is drawn dim in its own
// place and simply cannot be chosen. If the seats reshuffled as things came and
// went, the muscle memory a wheel exists to build would never form.
// ---------------------------------------------------------------------------
// The ring opens INTO the screen, not around the button. The wheel button lives
// on the right gutter, where a full circle puts half its seats past the edge of
// the phone — so the seats fan across the left hemisphere instead, an arc the
// thumb sweeps rather than a circle it has to orbit.
const WHEEL_A = Math.PI, WHEEL_SPREAD = 1.25;
const wa = (slot) => WHEEL_A + (slot - 2.5) / 2.5 * WHEEL_SPREAD;
const WHEEL = [
  // (CAST fires the worn arm too, not only the EMP: with the pack and no EMP a
  // phone used to have no seat to fire it from at all — owner, 2026-11-27)
  { code: 'VCAST', icon: '◎', a: wa(0),
    on: () => !!(G.save && (G.save.abil.emp || (typeof activeArm === 'function' && activeArm()))) },
  { code: 'VSTAR', sym: 'shuriken', a: wa(1),
    tint: { fill: 'rgba(190,238,255,0.96)', ring: 'rgba(90,215,255,0.75)' },
    on: () => typeof starCount === 'function' && starCount() > 0 },
  { code: 'VDASH', icon: '≫', a: wa(2),
    on: () => !!(G.save && G.save.abil.dash) },
  { code: 'VCLAW', icon: '⁂', heroIcon: '⚡', a: wa(3),
    on: () => player && player.clawCD <= 0 && player.clawT <= 0 },
  { code: 'VSONG', icon: '♪', a: wa(4),
    on: () => player && player.volts >= (typeof SONG_COST === 'number' ? SONG_COST : 26) },
  // the suit seat wears the ARM's hue and hex (js/loadout.js), so the thumb
  // finds "change suit" by the same frame the HUD draws the suits in
  { code: 'VARM', icon: '⬡', a: wa(5),
    // (guarded: harnesses load this file alone in a VM, without js/loadout.js)
    tint: typeof LOADOUT_COL !== 'undefined' ? { fill: LOADOUT_COL.arm, ring: LOADOUT_COL.arm } : null,
    on: () => typeof armSlots === 'function' && armSlots().length > 1 },
  // THE GRAPPLING CLAW takes a NEW seat past the suit rather than reshuffling the six
  // the thumb already knows; it appears once the claw is hers (grapUnlocked).
  { code: 'VGRAPPLE', icon: '⟟', heroIcon: '⚓', a: wa(6),
    on: () => player && !player.grap && !(player.grapCD > 0) },
];
// which seats exist at all for this save — a power the player has never been
// given does not get a seat, so an early run shows a small clean ring
function wheelItems() {
  return WHEEL.filter(w => {
    if (w.code === 'VDASH') return !!(G.save && G.save.abil.dash);
    if (w.code === 'VCAST') return !!(G.save && (G.save.abil.emp || (typeof ownedArms === 'function' && ownedArms().length > 0)));
    if (w.code === 'VSTAR') return !!(G.save && (G.save.stars > 0 || (typeof starCount === 'function' && starCount() > 0)));
    if (w.code === 'VARM') return typeof armSlots === 'function' && armSlots().length > 1;
    if (w.code === 'VGRAPPLE') return typeof grapUnlocked === 'function' && grapUnlocked();
    return true;                       // the claw and the Song are hers from the start
  });
}
function wheelGeom(L) {
  const btn = L.btns.find(b => b.code === 'VWHEEL');
  const items = wheelItems();
  const rad = Math.max(74, 58 * L.u + items.length * 7);
  return { cx: btn ? btn.x : L.rgx, cy: btn ? btn.y : L.H / 2, rad, items, ir: Math.max(21, 25 * L.u) };
}
// which wedge is under a thumb at (x,y) — null if it is too close to the centre
// to have committed to anything, which is what makes releasing on the button
// itself a cancel rather than a misfire
function wheelPick(L, x, y) {
  const g = wheelGeom(L);
  const dx = x - g.cx, dy = y - g.cy, d = Math.hypot(dx, dy);
  if (d < g.rad * 0.42) return null;
  const a = Math.atan2(dy, dx);
  let best = null, bd = 1e9;
  for (const it of g.items) {
    let da = Math.abs(((a - it.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    if (da < bd) { bd = da; best = it; }
  }
  return bd < 0.42 ? best : null;
}
// THE ACTION CLUSTER, AS GEOMETRY. Two columns in the right gutter: the outer
// one (jump, attack, heal, wheel) and the inner one (dash, interact, guard) set
// between its rows. Each seat is [height above the foot, radius], in units of
// tUnit. The inner column stands as close to the outer as it can without two
// circles meeting (TOUCH_GAP apart); the gutter is then made wide enough to
// hold both, which is what keeps every default button off the picture.
const TOUCH_OUT = { VJUMP: [60, 44], VATK: [148, 33], VHEAL: [230, 27], VWHEEL: [306, 27] };
const TOUCH_IN = { VDASH: [100, 30], VINT: [196, 26], VGUARD: [268, 26] };
const TOUCH_GAP = 6, TOUCH_EDGE = 6;
function tUnit(H) { return clamp(H / 460, 0.6, 1); }
// how far the inner column stands in from the outer one
function tColDx(u) {
  let dx = 0;
  for (const k in TOUCH_IN) for (const q in TOUCH_OUT) {
    const a = TOUCH_IN[k], b = TOUCH_OUT[q];
    const reach = (a[1] + b[1]) * u + TOUCH_GAP, dy = Math.abs(a[0] - b[0]) * u;
    if (reach > dy) dx = Math.max(dx, Math.sqrt(reach * reach - dy * dy));
  }
  return dx;
}
// the gutter that holds both columns with an edge either side
function tGutNeed(u) {
  let rIn = 0; for (const k in TOUCH_IN) rIn = Math.max(rIn, TOUCH_IN[k][1]);
  return Math.ceil(TOUCH_EDGE * 2 + (rIn + TOUCH_OUT.VJUMP[1]) * u + tColDx(u));
}
function tLayout() {
  const W = TOUCH.vw || innerWidth, H = TOUCH.vh || innerHeight;
  const rb = cv.getBoundingClientRect();
  // overlay-local coordinates (the overlay may be offset inside a host viewer)
  const r = {
    left: rb.left - TOUCH.ox, right: rb.right - TOUCH.ox,
    top: rb.top - TOUCH.oy, bottom: rb.bottom - TOUCH.oy,
    width: rb.width, height: rb.height,
  };
  // compress spacing on short screens so buttons can never overlap
  const u = tUnit(H);
  // the two columns as one block, centred in the right gutter (tGutNeed made
  // the gutter at least as wide as the block plus an edge either side)
  let rIn = 0; for (const k in TOUCH_IN) rIn = Math.max(rIn, TOUCH_IN[k][1]);
  const dxCol = tColDx(u), blockW = (rIn + TOUCH_OUT.VJUMP[1]) * u + dxCol;
  const gutR = W - r.right;
  const rgx = r.right + Math.max(TOUCH_EDGE, (gutR - blockW) / 2) + rIn * u + dxCol;
  const igx = rgx - dxCol, lgx = Math.max(28, r.left / 2);
  const oy = code => H - TOUCH_OUT[code][0] * u, iy = code => H - TOUCH_IN[code][0] * u;
  const L0 = {
    r, W, H, rgx, igx, lgx, u,
    btns: [
      { code: 'VJUMP', x: rgx, y: oy('VJUMP'), r: TOUCH_OUT.VJUMP[1] * u, icon: '⤒',
        show: () => tAllow('JUMP') },
      { code: 'VATK', x: rgx, y: oy('VATK'), r: TOUCH_OUT.VATK[1] * u, sym: 'claw',
        tint: { fill: 'rgba(255,150,150,0.95)', ring: 'rgba(255,110,110,0.7)' }, show: () => tAllow('ATK') },
      { code: 'VHEAL', x: rgx, y: oy('VHEAL'), r: TOUCH_OUT.VHEAL[1] * u, icon: '✚', show: () => tAllow('HEAL') && (typeof healUnlocked !== 'function' || healUnlocked()) },
      // THE POWER WHEEL. Everything situational used to be its own button, and
      // they were added one per power as the game grew: six of them stacked up
      // the right edge, the topmost sitting in the upper fifth of a phone
      // screen where a resting thumb cannot reach, each shrunk to twenty pixels
      // to make room, and the last two overlapping. They live in one ring now.
      { code: 'VWHEEL', x: rgx, y: oy('VWHEEL'), r: TOUCH_OUT.VWHEEL[1] * u, icon: '✦',
        show: () => tAllow('WHEEL') && wheelItems().length > 0 },
      // THE DASH IS A BUTTON, NOT A WHEEL SEAT. It sat only in the wheel, and
      // the owner earned it and reported it "did not show in the controllers"
      // — which for a twitch verb the thumb needs mid-jump is the truth even
      // when the seat exists. It appears the moment the power does, inner
      // diagonal by the jump where the resting thumb already is. (The wheel
      // seat stays; a wheel throw is still a valid way to fire it.)
      { code: 'VDASH', x: igx, y: iy('VDASH'), r: TOUCH_IN.VDASH[1] * u, icon: '≫',
        show: () => tAllow('DASH') && !!(G.save && G.save.abil && G.save.abil.dash) },
      // INTERACT lives in the ACTION cluster now. Its old berth (left column,
      // H*0.28) sat exactly between the crest and skill corner buttons, and
      // the owner caught it rendering on top of the skills button. Inner
      // column, between the attack and heal rows, clear of everything.
      // (its face is Kenney's tap — a finger on glass, CC0, js/glyphs.js — not a keyboard's letter on a phone;
      // owner, 2026-12-03: "code drawn shapes instead of actual ones")
      { code: 'VINT', x: igx, y: iy('VINT'), r: TOUCH_IN.VINT[1] * u, icon: tGlyph('touch_tap', 'E'),
        show: () => (!!G.near || (typeof wrAsk === 'function' && wrAsk())) && tAllow('INT') },   // (UNPLUG, in the Cradle: js/wakeroom.js)
      // GUARD (owner sheet, 2026-09-15). Inner column, between heal and the
      // wheel — the only clear diagonal left, measured against every other
      // seat here so it cannot land inside another circle's reach.
      { code: 'VGUARD', x: igx, y: iy('VGUARD'), r: TOUCH_IN.VGUARD[1] * u, sym: 'shield',
        tint: { fill: 'rgba(150,210,255,0.95)', ring: 'rgba(120,190,255,0.7)' },
        show: () => tAllow('GUARD') && (typeof guardUnlocked !== 'function' || guardUnlocked()) },
    ],
    // menu buttons live in the LEFT column, actions in the right — no clutter
    // THE MAP BUTTON KEPT LOSING TO THE CREST BUTTON (owner, 2026-09-05:
    // "pressing on the map button is a huge pain... it keeps pressing crest").
    // Four glyphs 42 units apart with a 27-unit hit radius each overlap by a
    // third, and a thumb's contact lands below the thing it aims at, so a tap
    // on the map went to the row under it. Three changes: the crest button is
    // gone from the column (crests live one row inside Pause, where the
    // config screen already sends anything without a button), the map is the
    // biggest control in the column because it is the one used every minute,
    // and the rows are far enough apart that no two hit circles meet.
    corners: [
      { code: 'VPAUSE', x: lgx, y: 26 * u + 4, r: 16 * u + 2, icon: '▐▌', show: () => true },
      { code: 'VMAP', x: lgx, y: 92 * u + 4, r: 22 * u + 2, icon: '▦', show: () => typeof mapUnlocked !== 'function' || mapUnlocked() },
      { code: 'VSKILL', x: lgx, y: 156 * u + 4, r: 16 * u + 2, icon: '◈', show: () => tAllow('SKILL') },
      // HER SKILL TREES (js/packtree.js): shown once there is a tree to show — the pack's first rung
      { code: 'VTREE', x: lgx, y: 214 * u + 4, r: 16 * u + 2, icon: '⟁', show: () => typeof ptButtonShown === 'function' && ptButtonShown() && tAllow('SKILL') },
    ],
  };
  // the player's own arrangement wins over every default
  for (const b of L0.btns.concat(L0.corners)) {
    const o = TOUCH.layout[b.code];
    if (o) {
      if (o.fx != null) { b.x = o.fx * W; b.y = o.fy * H; }
      if (o.k) b.r *= o.k;
    }
  }
  return L0;
}
// A TAP IS A PRESS *AND A RELEASE*. tPress set keys[code]=1 and nothing ever
// cleared it — clearP() only clears keysP — so the first node tapped in a Mind
// Node stayed "held" forever, and triDir refused every other node as "a second
// direction still held". Reported exactly so: one press works, the rest are
// unclickable. Tapped codes are queued and released at end of frame (engine
// clearP), which is what a tap is.
// visibility gate shared by every button: the tutorial's sequential reveal
// (tutAllows in game.js) decides whether a control exists yet at all
function tAllow(a) { return typeof tutAllows !== 'function' || tutAllows(a); }
function tPress(code) {
  keys[code] = 1; keysP[code] = 1;
  (TOUCH.tapRel || (TOUCH.tapRel = [])).push(code);
  tBuzz(10);
}
// A BUTTON IS A PRESS *WITHOUT* A RELEASE — the finger owns the release
// (touchend, TOUCH.held). Routing the game buttons through tPress made every
// one of them a TAP: clearP released JUMP one frame after it was pressed, the
// variable-jump cut read the button as let go, and every touch jump became
// the short hop — reported as "the jump is so much shorter now". Menus tap;
// buttons hold; the two must never share a code path again.
function tHold(code) {
  keys[code] = 1; keysP[code] = 1;
  tBuzz(10);
}
function tSetK(code, on) {
  if (on && !keys[code]) { keys[code] = 1; keysP[code] = 1; }
  else if (!on) keys[code] = 0;
}
function tStateKind() {
  const s = G.state;
  if (s === 'REPAIR') return 'none';
  if (s === 'PLAY') return 'play';
  if (s === 'TCFG') return 'tcfg';
  if (s === 'MAP') return 'map';
  if (s === 'OFFER') return 'offer';
  if (s === 'MENU' || s === 'LANGSEL' || s === 'DIFF' || s === 'WHO' || s === 'PAUSE' || s === 'CREST' || s === 'SHOP' || s === 'SKILLS' || s === 'TREE' || s === 'BAG' || s === 'RELICS' || s === 'CMAP' || s === 'TRIAL' || s === 'FILMS' || s === 'PANELLIST' || s === 'LANDING') return 'menu';
  return 'tap';
}
// layout-editor chrome: fixed controls that are not part of the layout
function tEditChrome(L) {
  return [
    { code: 'EDONE', x: L.W - 150, y: 44, r: 26, icon: '✓' },
    { code: 'ERESET', x: L.W - 214, y: 44, r: 22, icon: '⟲' },
    { code: 'EPLUS', x: 150, y: 44, r: 22, icon: '＋' },
    { code: 'EMINUS', x: 214, y: 44, r: 22, icon: '－' },
  ];
}
// THE STICK HAD NO MAGNITUDE, AND THAT IS THE WHOLE OF "I CANNOT MOVE
// PRECISELY ON A PHONE". It was two comparisons against a single threshold, so
// a thumb pushed 11 px and a thumb pushed 56 px produced the identical signal:
// on touch she was ALWAYS at full sprint, and inching toward a ledge or lining
// up a drop was not something the controller could express at all. A keyboard
// at least has a walk in the fiction; the phone had one speed.
//
// TOUCH.axis carries the real push now, 0..1 past the dead zone, and the
// player scales her target speed by it (see Player.update). The digital keys
// stay exactly as they were so nothing else in the game has to know.
//
// AND THE THRESHOLD IS A SCHMITT TRIGGER. One boundary means a thumb resting
// near it toggles the key on and off as it trembles — she starts and stops
// under a stationary thumb, which reads as the game dropping inputs. ON at 14,
// OFF at 8: once committed to a direction it takes a deliberate move back to
// give it up.
const JOY_ON = 14, JOY_OFF = 8, JOY_FULL = 46;
function tHyst(prev, v, on, off) { return v > (prev ? off : on); }
function tApplyJoy() {
  const j = TOUCH.joy;
  const dx = j ? j.dx : 0, dy = j ? j.dy : 0;
  const L = tHyst(keys.VL, -dx, JOY_ON, JOY_OFF);
  const R = tHyst(keys.VR, dx, JOY_ON, JOY_OFF);
  tSetK('VL', L); tSetK('VR', R);
  tSetK('VU', tHyst(keys.VU, -dy, 26, 18));
  tSetK('VD', tHyst(keys.VD, dy, 26, 18));
  // 0 at the dead zone, 1 at a full push — a curve rather than a cliff, so the
  // first third of the throw is a genuine walk instead of a slower sprint
  const mag = Math.min(1, Math.max(0, (Math.abs(dx) - JOY_OFF) / (JOY_FULL - JOY_OFF)));
  TOUCH.axis = (L || R) ? 0.34 + mag * 0.66 : 0;
}
function tapMenu(x, y) {
  const st = G.state;
  // the character menu's medallions, and its pages drawn new (js/charmenu.js)
  if (typeof cmTap === 'function' && cmTap(x, y)) return;
  if (st === 'MENU') {
    // tap the update banner to take the newer build
    if (G.updateReady && y > 452 && y < 498 && x > 250 && x < 710) {
      if (typeof applyUpdate === 'function') applyUpdate();
      return;
    }
    // the landing points' corner (a test feature, js/landing.js)
    if (typeof lpMenuTap === 'function' && lpMenuTap(x, y)) return;
    const opts = menuOptions();
    const i = Math.round((y - 250) / 40);
    if (i >= 0 && i < opts.length && opts[i] !== 'landing' && Math.abs(y - (250 + i * 40)) <= 20) { G.menuIdx = i; tPress('VOK'); }
  } else if (st === 'LANDING') {
    if (typeof lpTap === 'function') lpTap(x, y);
  } else if (st === 'WHO') {
    if (y > 140 && y < 460) { G.whoIdx = x < 480 ? 0 : 1; tPress('VOK'); }
  } else if (st === 'LANGSEL') {
    const i = Math.round((y - 210) / 52);
    if (i >= 0 && i < LANGS.length && Math.abs(y - (210 + i * 52)) <= 24) {
      // tap a row to select it, tap the highlighted row again to confirm & close
      if (i === G.langIdx) tPress('VOK');
      else { G.langIdx = i; setLanguage(LANGS[i].id); saveMeta(); sfx('ui'); }
    }
  } else if (st === 'DIFF') {
    const i = Math.floor((y - 150) / 105);
    if (i >= 0 && i < 3 && y >= 150 && y <= 150 + 3 * 105) { G.diffIdx = i; tPress('VOK'); }
  } else if (st === 'PAUSE') {
    // the same geometry the menu is drawn with — see pauseLayout
    // (two columns when the list is long: the row is the one whose drawn
    // position is nearest the finger, in the column the finger is in)
    const PL = pauseLayout();
    let i = -1;
    for (let k = 0; k < PL.items.length; k++) {
      const P = PL.pos ? PL.pos(k) : { x: 480, y: PL.y0 + k * PL.step };
      if (Math.abs(y - P.y) <= PL.step / 2 && (PL.cols !== 2 || Math.abs(x - P.x) <= PL.colW / 2)) { i = k; break; }
    }
    if (i >= 0) {
      // moving to a different row cancels a confirm that was waiting on the old
      // one, so a tap can never confirm something the player did not aim at
      if (i !== G.pauseIdx) G.pauseConfirm = null;
      G.pauseIdx = i; tPress('VOK');
    }
  } else if (st === 'FILMS') {
    // the same geometry the gallery is drawn with — see filmsLayout()
    const L = filmsLayout();
    const i = Math.round((y - L.y0) / L.step);
    if (i >= 0 && i < L.rows.length && Math.abs(y - (L.y0 + i * L.step)) <= L.h / 2
        && Math.abs(x - 480) <= L.w / 2) { G.filmIdx = i; tPress('VOK'); }
  } else if (st === 'PANELLIST') {
    // the same geometry the list is drawn with — see panelListLayout()
    if (typeof panelListTap === 'function' && panelListTap(x, y)) tPress('VOK');
  } else if (st === 'MORE') {
    // the same geometry the screen is drawn with — see moreLayout()
    const L = moreLayout();
    const i = Math.round((y - L.y0) / L.step);
    if (i >= 0 && i < L.rows.length && Math.abs(y - (L.y0 + i * L.step)) <= L.h / 2
        && Math.abs(x - 480) <= L.w / 2) { G.moreIdx = i; tPress('VOK'); }
  } else if (st === 'CREST') {
    if (!isHero()) { gearTouch(x, y); return; }
    const i = Math.round((y - 170) / 40);
    if (G.save.crests.length && i >= 0 && i < G.save.crests.length && Math.abs(y - (170 + i * 40)) <= 20) { G.crestIdx = i; tPress('VOK'); }
  } else if (st === 'FERRY') {
    if (typeof k2FerryTap === 'function') k2FerryTap(x, y);
  } else if (st === 'SHOP') {
    // the question card first (Browse / Not now); then the shelf, where a tap
    // SELECTS a row and a second tap on that row buys it — one tap used to do
    // both, which is how a thumb bought the wrong line
    if (typeof shopAskTap === 'function' && G.shopAsk) { shopAskTap(x, y); return; }
    const R = typeof SHOP_ROW !== 'undefined' ? SHOP_ROW : { y0: 130, step: 46 };
    const i = Math.round((y - R.y0) / R.step);
    const SL = typeof shopList === 'function' ? shopList() : SHOP;
    if (i >= 0 && i < SL.length && Math.abs(y - (R.y0 + i * R.step)) <= R.step / 2) {
      if (G.shopIdx === i) tPress('VOK'); else { G.shopIdx = i; if (typeof sfx === 'function') sfx('ui'); }
    }
  } else if (st === 'TREE') {
    // the same geometry the tree is drawn with — see ptLayout (js/packtree.js)
    if (typeof ptTap === 'function') ptTap(x, y);
  } else if (st === 'SKILLS') {
    // the same geometry the tree is drawn with — see skillLayout(). This used
    // the two-column formula against SKILLS rather than the pool, so with the
    // purifier branch grown every node past the second column selected the
    // wrong skill on a phone.
    const SL = skillLayout();
    // (a tap SELECTS — the card says what it is and how it is got; a second tap on the same node learns it:
    // nothing buys by surprise)
    for (let i = 0; i < SL.pool.length; i++) {
      const p2 = SL.pos(i);
      if (Math.hypot(x - p2.x, y - p2.y) < 36) { if (G.skillIdx === i) tPress('VOK'); else { G.skillIdx = i; if (typeof sfx === 'function') sfx('ui'); } break; }
    }
  } else if (st === 'TRIAL') {
    if (TRI.st === 'menu') {
      for (let i = 0; i < 5; i++) {
        const yy = 175 + i * 52 + (i ? 14 : 0);
        if (Math.abs(y - yy) <= 24) { TRI.sel = i; tPress('VOK'); break; }
      }
    } else if (TRI.st === 'result' || TRI.st === 'pre' || TRI.st === 'between') {
      tPress('VOK');
    } else if (TRI.st === 'play') {
      // the same tiles the puzzle draws — see triTiles. Three different answer
      // layouts used to be tapped with one layout's maths, which on the
      // Balances answered with the tile NEXT to the one you touched.
      const tiles = (typeof triTiles === 'function' && triTiles()) || [];
      for (const tl of tiles)
        if (Math.abs(x - tl[0]) <= tl[2] && Math.abs(y - tl[1]) <= tl[3]) { tPress(tl[4]); break; }
    }
  }
}
function tStart(e) {
  e.preventDefault();
  if (inputSuspended) return;
  audioOn();
  try { purifyGesture(); } catch (e) {}
  if (!TOUCH.fsTried) {
    TOUCH.fsTried = true;
    try {
      const p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(() => {});
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
    } catch (err) {}
  }
  // upright, the rotate screen is all there is: nothing under it is touched
  if (tUpright()) return;
  const L = tLayout(), kind = tStateKind();
  for (const t of e.changedTouches) {
    const x = t.clientX - TOUCH.ox, y = t.clientY - TOUCH.oy;
    if (kind === 'play') {
      // an OPEN wheel owns the screen first: a tap on a wedge fires it, a tap
      // anywhere else puts it away
      if (TOUCH.wheel && TOUCH.wheel.open) {
        const pick = wheelPick(L, x, y);
        if (pick) {
          if (pick.on()) { tPress(pick.code); TOUCH.wheelFire = { code: pick.code, t: 0 }; tBuzz(14); }
          else tBuzz(4);
        }
        TOUCH.wheel = null;
        continue;
      }
      let hit = null;
      // the NEAREST corner control, not the first one whose circle the touch
      // fell in — a thumb between two buttons meant the higher one always won
      {
        let best = 1e9;
        for (const b of L.corners) {
          if (!b.show()) continue;
          const d = Math.hypot(x - b.x, y - b.y);
          if (d < b.r + 9 && d < best) { best = d; hit = b; }
        }
      }
      // ...and the same for the action cluster: its two columns stand close
      // enough that a thumb's slack round one button can reach the next, so
      // the button whose centre is nearer the thumb is the one it meant
      if (!hit) {
        let best = 1e9;
        for (const b of L.btns) {
          if (!b.show()) continue;
          const d = Math.hypot(x - b.x, y - b.y);
          if (d < b.r + 9 && d - b.r < best) { best = d - b.r; hit = b; }
        }
      }
      if (hit && hit.code === 'VWHEEL') {
        TOUCH.wheel = { id: t.identifier, sel: null, moved: false, open: false };
        tBuzz(10);
        continue;
      }
      if (hit) { TOUCH.held[t.identifier] = hit.code; tHold(hit.code); }
      else if (x < L.W * 0.46 && y > 130 && !TOUCH.joy) {
        // COD/PUBG-style floating stick: it appears UNDER the thumb, wherever
        // the thumb lands on the left half, and follows on long drags
        TOUCH.joy = { id: t.identifier, ox: x, oy: y, dx: 0, dy: 0 };
        tBuzz(8);
      }
    } else if (kind === 'tcfg') {
      // layout editor: chrome first, then grab any button to drag it
      let hit = null;
      for (const b of tEditChrome(L)) if (Math.hypot(x - b.x, y - b.y) < b.r + 10) { hit = b; break; }
      if (hit) {
        sfx('ui');
        if (hit.code === 'EDONE') { tLayoutSave(); G.state = 'PAUSE'; }
        else if (hit.code === 'ERESET') { TOUCH.layout = {}; tLayoutSave(); }
        else if ((hit.code === 'EPLUS' || hit.code === 'EMINUS') && TOUCH.editSel) {
          const o = TOUCH.layout[TOUCH.editSel] = TOUCH.layout[TOUCH.editSel] || {};
          o.k = clamp((o.k || 1) + (hit.code === 'EPLUS' ? 0.12 : -0.12), 0.6, 1.8);
        }
        continue;
      }
      for (const b of L.corners.concat(L.btns)) {
        if (Math.hypot(x - b.x, y - b.y) < Math.max(26, b.r + 12)) {
          TOUCH.editSel = b.code;
          TOUCH.editDrag = { id: t.identifier, code: b.code };
          tBuzz(12);
          break;
        }
      }
    } else if (kind === 'offer') {
      // The three doors are the only thing on screen; a tap has to be able to
      // open one. Falling through to the generic any-tap-is-OK branch is what
      // left a phone player looking at a choice they could not make.
      if (x >= L.r.left && x <= L.r.right && y >= L.r.top && y <= L.r.bottom
          && typeof offerTap === 'function') {
        const gx = (x - L.r.left) * 960 / L.r.width, gy = (y - L.r.top) * 540 / L.r.height;
        if (offerTap(gx, gy)) { tBuzz(12); continue; }
      }
    } else if (kind === 'map') {
      // THE MAP BUTTON THAT OPENED IT CLOSES IT (playtest, 2026-12-03: only the
      // ✕ inside the chart did). It stays drawn in its own place in the gutter
      // while the map is open, and a tap on it is MAP, which toggles.
      const mb = L.corners.find(b => b.code === 'VMAP');
      if (mb && Math.hypot(x - mb.x, y - mb.y) < mb.r + 9) { tPress('VMAP'); continue; }
      // the chart is driven directly: tap a control, drag the paper, pinch to
      // zoom. Nothing here presses a game button, so a stray tap can never
      // close the map by accident.
      const inR = x >= L.r.left && x <= L.r.right && y >= L.r.top && y <= L.r.bottom;
      const gx = (x - L.r.left) * 960 / L.r.width, gy = (y - L.r.top) * 540 / L.r.height;
      if (inR && typeof mapTap === 'function' && mapTap(gx, gy)) { tBuzz(8); continue; }
      TOUCH.mapT = TOUCH.mapT || {};
      TOUCH.mapT[t.identifier] = { x, y };
      const ids = Object.keys(TOUCH.mapT);
      if (ids.length === 2) {
        const a = TOUCH.mapT[ids[0]], b = TOUCH.mapT[ids[1]];
        TOUCH.mapPinch = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      }
    } else if (kind === 'menu') {
      if (tBackShown() && Math.hypot(x - L.lgx, y - 28) < 28) { tPress('VBACK'); continue; }
      if (x >= L.r.left && x <= L.r.right && y >= L.r.top && y <= L.r.bottom) {
        tapMenu((x - L.r.left) * 960 / L.r.width, (y - L.r.top) * 540 / L.r.height);
      }
    } else if (typeof G !== 'undefined' && (G.state === 'CUT' || G.state === 'PANELS')) {
      // A FILM IS SKIPPED BY HOLDING, SO THE TOUCH HAS TO ACTUALLY HOLD.
      // Everything else in this branch is a menu-ish screen where a tap means
      // "yes", and tPress is right for those: it presses and auto-releases
      // through TOUCH.tapRel. A cut is the one state that now reads inD() over
      // a real duration (updateCut, CUT_SKIP_HOLD), and an auto-released press
      // is down for a frame or two — so hold-to-skip would have worked on a
      // keyboard and been UNREACHABLE on a phone, which is the platform the
      // accidental skipping was reported on.
      //
      // So the finger owns the release here, exactly as it does for the game
      // buttons: register it in TOUCH.held and let tEnd clear it. The press
      // edge still fires, which is what buys the sound on the first touch.
      TOUCH.held[t.identifier] = 'VOK';
      keys.VOK = 1; keysP.VOK = 1;
      tBuzz(10);
    } else {
      tPress('VOK');
    }
  }
}
function tMove(e) {
  e.preventDefault();
  if (TOUCH.wheel && !TOUCH.wheel.open) {
    const L = tLayout();
    for (const t of e.changedTouches) {
      if (t.identifier !== TOUCH.wheel.id) continue;
      const x = t.clientX - TOUCH.ox, y = t.clientY - TOUCH.oy;
      const prev = TOUCH.wheel.sel;
      TOUCH.wheel.sel = wheelPick(L, x, y);
      if (TOUCH.wheel.sel) TOUCH.wheel.moved = true;
      if (TOUCH.wheel.sel !== prev && TOUCH.wheel.sel) tBuzz(6);
    }
  }
  if (tStateKind() === 'map' && TOUCH.mapT) {
    const L = tLayout();
    const k = 960 / L.r.width;
    for (const t of e.changedTouches) {
      const rec = TOUCH.mapT[t.identifier]; if (!rec) continue;
      const nx = t.clientX - TOUCH.ox, ny = t.clientY - TOUCH.oy;
      const ids = Object.keys(TOUCH.mapT);
      if (ids.length === 1 && typeof mapView !== 'undefined') {
        mapView.x += (nx - rec.x) * k; mapView.y += (ny - rec.y) * k;
      }
      rec.x = nx; rec.y = ny;
      if (ids.length === 2 && typeof mapZoomAt === 'function') {
        const a = TOUCH.mapT[ids[0]], b = TOUCH.mapT[ids[1]];
        const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const prev = TOUCH.mapPinch || d;
        const mx = ((a.x + b.x) / 2 - L.r.left) * k;
        const my = ((a.y + b.y) / 2 - L.r.top) * (540 / L.r.height);
        mapZoomAt(mx, my, d / prev);
        TOUCH.mapPinch = d;
      }
    }
    return;
  }
  for (const t of e.changedTouches) {
    if (TOUCH.joy && t.identifier === TOUCH.joy.id) {
      const j = TOUCH.joy;
      let dx = t.clientX - TOUCH.ox - j.ox, dy = t.clientY - TOUCH.oy - j.oy;
      const len = Math.hypot(dx, dy);
      // long drags pull the base along (nipplejs 'follow'): re-centering the
      // stick under the thumb is what makes big direction flips feel instant
      if (len > 56) {
        const k = (len - 56) / len;
        j.ox += dx * k; j.oy += dy * k;
        dx *= 56 / len; dy *= 56 / len;
      }
      j.dx = dx; j.dy = dy;
      tApplyJoy();
    }
    if (TOUCH.editDrag && t.identifier === TOUCH.editDrag.id) {
      const W = TOUCH.vw || innerWidth, H = TOUCH.vh || innerHeight;
      const x = clamp(t.clientX - TOUCH.ox, 20, W - 20), y = clamp(t.clientY - TOUCH.oy, 20, H - 20);
      const o = TOUCH.layout[TOUCH.editDrag.code] = TOUCH.layout[TOUCH.editDrag.code] || {};
      o.fx = x / W; o.fy = y / H;
    }
  }
}
// OS interruptions cancel ownership; they never select a wheel action.
function tCancelAll() {
  for (const k in keys) if (k[0] === 'V') { keys[k] = 0; keysP[k] = 0; }
  TOUCH.held = {}; TOUCH.joy = null; TOUCH.editDrag = null;
  TOUCH.mapT = null; TOUCH.mapPinch = 0;
  TOUCH.wheel = null; TOUCH.wheelFire = null;
  TOUCH.tapRel = [];
  tGestureRelease();
}
function tCancel(e) { e.preventDefault(); tCancelAll(); }
function tEnd(e) {
  if (TOUCH.mapT) {
    for (const t of e.changedTouches) delete TOUCH.mapT[t.identifier];
    if (!Object.keys(TOUCH.mapT).length) { TOUCH.mapT = null; TOUCH.mapPinch = 0; }
  }
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (TOUCH.wheel && !TOUCH.wheel.open && t.identifier === TOUCH.wheel.id) {
      const sel = TOUCH.wheel.sel;
      if (sel) {
        // slid onto a wedge and let go: that is the choice
        if (sel.on()) { tPress(sel.code); TOUCH.wheelFire = { code: sel.code, t: 0 }; tBuzz(14); }
        else tBuzz(4);
        TOUCH.wheel = null;
      } else if (!TOUCH.wheel.moved) {
        // a plain tap: leave the ring standing so it can be answered with a
        // second tap, which is the same gesture for a hand that cannot slide
        TOUCH.wheel.open = true;
      } else {
        TOUCH.wheel = null;
      }
    }
    if (TOUCH.joy && t.identifier === TOUCH.joy.id) { TOUCH.joy = null; tApplyJoy(); }
    if (TOUCH.editDrag && t.identifier === TOUCH.editDrag.id) TOUCH.editDrag = null;
    const code = TOUCH.held[t.identifier];
    if (code) { keys[code] = 0; delete TOUCH.held[t.identifier]; }
  }
}
// ---------------------------------------------------------------------------
// REAL BUTTON GLYPHS. The two attacks used to be a diamond and a four-pointed
// star — near-identical at thumb size. They are now DRAWN: the melee is her
// claw (three curved talons raking), the shuriken is an actual four-bladed
// ninja star with a centre hole. Each carries its own tint so the eye tells
// them apart before it reads the shape at all.
// ---------------------------------------------------------------------------
const TSYM = {
  // three tapered talons, curving as they rake — a cat's strike
  claw(x, y, s) {
    tcx.save(); tcx.translate(x, y); tcx.rotate(-0.32);
    for (let i = -1; i <= 1; i++) {
      const off = i * s * 0.34;
      tcx.beginPath();
      // outer edge down, inner edge back up: a crescent that tapers to a point
      tcx.moveTo(off - s * 0.1, -s * 0.72);
      tcx.quadraticCurveTo(off + s * 0.34, -s * 0.02, off + s * 0.02, s * 0.76);
      tcx.quadraticCurveTo(off + s * 0.12, -s * 0.02, off - s * 0.24, -s * 0.64);
      tcx.closePath();
      tcx.fill();
    }
    tcx.restore();
  },
  // a heater shield: flat top, curved sides tapering to a point — bracing
  shield(x, y, s) {
    tcx.save(); tcx.translate(x, y);
    tcx.beginPath();
    tcx.moveTo(-s * 0.62, -s * 0.6);
    tcx.lineTo(s * 0.62, -s * 0.6);
    tcx.quadraticCurveTo(s * 0.66, s * 0.28, 0, s * 0.82);
    tcx.quadraticCurveTo(-s * 0.66, s * 0.28, -s * 0.62, -s * 0.6);
    tcx.closePath();
    tcx.fill();
    tcx.restore();
  },
  // a four-bladed shuriken: concave edges between the points, hollow centre
  shuriken(x, y, s) {
    tcx.save(); tcx.translate(x, y); tcx.rotate(0.3);
    tcx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      const px = Math.cos(a), py = Math.sin(a);
      const nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
      if (i === 0) tcx.moveTo(px * s, py * s); else tcx.lineTo(px * s, py * s);
      // the blade's trailing edge scoops back toward the hub before the
      // next point — that concave sweep is what makes it read as a star
      tcx.quadraticCurveTo((px + nx) * s * 0.16, (py + ny) * s * 0.16, nx * s, ny * s);
    }
    tcx.closePath();
    tcx.fill('evenodd');
    // the centre hole, punched clean
    tcx.globalCompositeOperation = 'destination-out';
    tcx.beginPath(); tcx.arc(0, 0, s * 0.2, 0, 7); tcx.fill();
    tcx.restore();
  },
};
// a button's face as a CC0 picture (js/glyphs.js): the token its fillText draws as the glyph, the mark
// beside it only while the picture is on its way. The button's place and reach are unchanged.
function tGlyph(id, mark) { return typeof glyphTok === 'function' ? glyphTok(id, mark) : mark; }
function tCircle(x, y, r, pressed, icon, iconSize, sym, tint) {
  tcx.beginPath(); tcx.arc(x, y, r, 0, 7);
  tcx.fillStyle = pressed ? 'rgba(120,230,255,0.45)' : 'rgba(18,36,52,0.75)';
  tcx.fill();
  tcx.lineWidth = 1.8;
  tcx.strokeStyle = pressed ? 'rgba(160,240,255,0.95)'
    : (tint ? tint.ring : 'rgba(120,200,240,0.55)');
  tcx.stroke();
  if (sym && TSYM[sym]) {
    tcx.save();
    tcx.fillStyle = tint ? tint.fill : 'rgba(230,245,255,0.92)';
    tcx.shadowColor = tint ? tint.ring : 'rgba(160,240,255,0.8)';
    tcx.shadowBlur = pressed ? 10 : 5;
    TSYM[sym](x, y + 0.5, r * 0.52);
    tcx.restore();
    return;
  }
  if (icon) {
    tcx.font = '700 ' + (iconSize || Math.round(r * 0.85)) + 'px "Segoe UI", sans-serif';
    tcx.textAlign = 'center'; tcx.textBaseline = 'middle';
    tcx.fillStyle = tint ? tint.fill : 'rgba(230,245,255,0.92)';
    tcx.fillText(icon, x, y + 1);
  }
}
// The ring, drawn where the thumb already is. A dim seat is a power that
// exists but cannot be used right now — it keeps its place so the reach for it
// is always the same reach.
function drawWheel(L) {
  const g = wheelGeom(L);
  const sel = TOUCH.wheel.sel;
  tcx.save();
  // a soft plate under the ring so wedges read against whatever is behind them
  const gr = tcx.createRadialGradient(g.cx, g.cy, g.rad * 0.2, g.cx, g.cy, g.rad + g.ir + 8);
  gr.addColorStop(0, 'rgba(4,10,16,0.72)');
  gr.addColorStop(0.7, 'rgba(4,10,16,0.55)');
  gr.addColorStop(1, 'rgba(4,10,16,0)');
  tcx.fillStyle = gr;
  tcx.beginPath(); tcx.arc(g.cx, g.cy, g.rad + g.ir + 8, 0, 7); tcx.fill();
  tcx.strokeStyle = 'rgba(90,190,225,0.28)'; tcx.lineWidth = 1.5;
  tcx.beginPath();
  tcx.arc(g.cx, g.cy, g.rad, WHEEL_A - WHEEL_SPREAD - 0.25, WHEEL_A + WHEEL_SPREAD + 0.25);
  tcx.stroke();
  for (const it of g.items) {
    const x = g.cx + Math.cos(it.a) * g.rad, y = g.cy + Math.sin(it.a) * g.rad;
    const live = it.on();
    const hot = sel === it;
    if (hot) {
      tcx.save();
      tcx.strokeStyle = live ? 'rgba(120,255,220,0.9)' : 'rgba(255,120,120,0.8)';
      tcx.lineWidth = 3;
      tcx.beginPath(); tcx.arc(x, y, g.ir + 7, 0, 7); tcx.stroke();
      tcx.restore();
    }
    // THE SEAT BEING TAUGHT (js/armlesson.js): rung like the button the tutor points at
    if (TOUCH.hiSeat && it.code === TOUCH.hiSeat) {
      const pu2 = 0.5 + Math.sin(performance.now() / 240) * 0.5;
      tcx.save();
      tcx.strokeStyle = 'rgba(55,255,208,' + (0.45 + pu2 * 0.5).toFixed(2) + ')';
      tcx.lineWidth = 3; tcx.setLineDash([8, 7]); tcx.lineDashOffset = -performance.now() / 60;
      tcx.beginPath(); tcx.arc(x, y, g.ir + 9 + pu2 * 4, 0, 7); tcx.stroke();
      tcx.restore();
    }
    tcx.save();
    if (!live) tcx.globalAlpha = 0.3;
    const ic = ((it.code === 'VCLAW' || it.code === 'VGRAPPLE') && G.save && G.save.theme === 'hero') ? it.heroIcon : it.icon;
    tCircle(x, y, g.ir, hot && live, ic, null, it.sym, it.tint);
    tcx.restore();
  }
  // the centre reads as "let go here and nothing happens"
  tcx.fillStyle = 'rgba(200,230,245,0.5)';
  tcx.font = '700 10px "Segoe UI", sans-serif';
  tcx.textAlign = 'center'; tcx.textBaseline = 'middle';
  tcx.fillText(tGlyph('touch_close', '✕'), g.cx, g.cy);
  tcx.restore();
}
// where the live stick is drawn: centred in the left gutter, at the thumb's
// height clear of the corner buttons, scaled so base and knob at full push
// (56 + 27 px from the centre) fit inside the gutter
function tJoyDraw(L) {
  const j = TOUCH.joy, gw = Math.max(0, L.r.left);
  const k = Math.max(0.35, Math.min(1, (gw / 2 - 4) / 83)), reach = 83 * k;
  let top = 0;
  for (const b of L.corners) if (b.show()) top = Math.max(top, b.y + b.r);
  const lo = top + 6 + reach, hi = L.H - 4 - reach;
  const x = gw / 2, y = lo > hi ? hi : clamp(j ? j.oy : hi, lo, hi);
  const dx = j ? j.dx : 0, dy = j ? j.dy : 0;
  return { x, y, R: 50 * k, kx: x + dx * k, ky: y + dy * k, kr: 27 * k, k };
}
function drawTouchUI() {
  if (!TOUCH.enabled || !tcx) return;
  if (typeof PAD !== 'undefined' && PAD.on) { tcx.clearRect(0, 0, TOUCH.vw || innerWidth, TOUCH.vh || innerHeight); return; }
  const vv = window.visualViewport;
  const cw = Math.round(vv ? vv.width : innerWidth), ch = Math.round(vv ? vv.height : innerHeight);
  if (cw !== TOUCH.rawW || ch !== TOUCH.rawH) tcResize();
  const W = TOUCH.vw, H = TOUCH.vh;
  tcx.clearRect(0, 0, W, H);
  TOUCH.portrait = H > W;
  if (TOUCH.portrait) {
    tcx.fillStyle = 'rgba(3,6,10,0.95)'; tcx.fillRect(0, 0, W, H);
    tcx.font = '700 54px "Segoe UI", sans-serif'; tcx.textAlign = 'center'; tcx.textBaseline = 'middle';
    tcx.fillStyle = '#37ffd0'; tcx.fillText('⟳', W / 2, H * 0.36);
    tcx.font = '700 20px "Segoe UI", sans-serif'; tcx.fillStyle = '#eef3fa';
    tcx.fillText(t('rotate'), W / 2, H * 0.5);
    return;
  }
  const L = tLayout(), kind = tStateKind();
  // gutter panels — the controller frame around the game screen
  tcx.fillStyle = 'rgba(6,11,18,0.92)';
  tcx.fillRect(0, 0, L.r.left, H);
  tcx.fillRect(L.r.right, 0, W - L.r.right, H);
  tcx.strokeStyle = 'rgba(80,160,200,0.25)'; tcx.lineWidth = 1;
  tcx.beginPath(); tcx.moveTo(L.r.left, 0); tcx.lineTo(L.r.left, H);
  tcx.moveTo(L.r.right, 0); tcx.lineTo(L.r.right, H); tcx.stroke();
  if (kind === 'tcfg') {
    // LAYOUT EDITOR: every button shown, drag to move, +/- resizes selection
    for (const b of L.corners.concat(L.btns)) {
      if (b.code === TOUCH.editSel) {
        tcx.save(); tcx.globalAlpha = 0.5;
        tcx.strokeStyle = '#37ffd0'; tcx.lineWidth = 3; tcx.setLineDash([7, 6]);
        tcx.beginPath(); tcx.arc(b.x, b.y, b.r + 10, 0, 7); tcx.stroke();
        tcx.setLineDash([]); tcx.restore();
      }
      tCircle(b.x, b.y, b.r, b.code === TOUCH.editSel, b.icon, null, b.sym, b.tint);
    }
    for (const b of tEditChrome(L)) tCircle(b.x, b.y, b.r, false, b.icon, 18);
    return;
  }
  if (kind === 'play') {
    // a wedge fired from the wheel is a press with nothing holding it down —
    // give it a couple of frames so the game's own edge-detect sees it, then let go
    if (TOUCH.wheelFire) {
      TOUCH.wheelFire.t++;
      if (TOUCH.wheelFire.t > 1) { keys[TOUCH.wheelFire.code] = 0; TOUCH.wheelFire = null; }
    }
    for (const b of L.corners) if (b.show()) tCircle(b.x, b.y, b.r, !!keys[b.code], b.icon, 12);
    // the map is the one corner control worth naming: an unlabelled glyph in a
    // column of glyphs is not a button anybody finds
    const mb = L.corners.find(b => b.code === 'VMAP');
    if (mb && typeof mapUnlocked === 'function' && mapUnlocked()) {
      const nw = (G.mapBtnNew || 0) > 0;
      if (nw) {
        tcx.save();
        tcx.strokeStyle = 'rgba(120,240,255,' + (0.4 + Math.abs(Math.sin(performance.now() / 200)) * 0.6) + ')';
        tcx.lineWidth = 2.5;
        tcx.beginPath(); tcx.arc(mb.x, mb.y, mb.r + 7, 0, 7); tcx.stroke();
        tcx.restore();
      }
      tcx.save();
      tcx.font = '700 10px "Segoe UI", sans-serif';
      tcx.textAlign = 'center'; tcx.textBaseline = 'middle';
      tcx.fillStyle = nw ? '#eaffff' : 'rgba(190,220,235,0.85)';
      tcx.fillText(t('map_btn'), mb.x, mb.y + mb.r + 9);
      tcx.restore();
    }
    if (TOUCH.wheel) drawWheel(L);
    // floating stick, alive under the thumb
    // ...DRAWN IN THE GUTTER, NEVER OVER THE PICTURE (playtest, 2026-12-03:
    // the stick that rose under a thumb landing on the picture hid what was
    // there). The thumb still steers from wherever it landed; what is drawn is
    // the stick's state, in the left gutter at the thumb's height, scaled so
    // the knob at full push stays inside the gutter.
    if (TOUCH.joy) {
      const S = tJoyDraw(L);
      tCircle(S.x, S.y, S.R, false, null);
      tcx.save(); tcx.globalAlpha = 0.35;
      tcx.beginPath(); tcx.arc(S.x, S.y, S.R * 56 / 50, 0, 7);
      tcx.strokeStyle = 'rgba(120,220,255,0.8)'; tcx.lineWidth = 1.5; tcx.stroke();
      tcx.restore();
      tCircle(S.kx, S.ky, S.kr, true, null);
    } else {
      tcx.globalAlpha = 0.5;
      tCircle(L.lgx, H - 110, Math.min(42, TOUCH.gut / 2 - 10), false, tGlyph('touch_swipe_move', '✥'));
      tcx.globalAlpha = 1;
      // THE STICK BEING TAUGHT. A door that asks for UP and a walk that asks
      // for RIGHT are both taught on the stick, which has no button to ring —
      // so the way to push it is drawn on it: a pulsing chevron on the side to
      // push toward, travelling outward. Without it a phone player was told
      // "press ▲" with nothing under the thumb that said where ▲ is.
      if (TOUCH.hiDir) {
        const r0 = Math.min(42, TOUCH.gut / 2 - 10), cx0 = L.lgx, cy0 = H - 110;
        const ang = { up: -Math.PI / 2, right: 0, left: Math.PI, down: Math.PI / 2 }[TOUCH.hiDir] || 0;
        const ph = (performance.now() / 700) % 1;
        tcx.save();
        tcx.translate(cx0, cy0); tcx.rotate(ang);
        tcx.strokeStyle = 'rgba(55,255,208,' + (0.55 + Math.sin(performance.now() / 240) * 0.35).toFixed(2) + ')';
        tcx.lineWidth = 3;
        tcx.beginPath(); tcx.arc(0, 0, r0 + 8, -0.6, 0.6); tcx.stroke();
        for (let k = 0; k < 2; k++) {
          const d = r0 + 14 + ((ph + k / 2) % 1) * 22;
          tcx.globalAlpha = 1 - ((ph + k / 2) % 1);
          tcx.fillStyle = '#37ffd0';
          tcx.beginPath(); tcx.moveTo(d + 12, 0); tcx.lineTo(d - 2, -12); tcx.lineTo(d + 2, 0); tcx.lineTo(d - 2, 12); tcx.closePath(); tcx.fill();
        }
        tcx.restore();
      }
    }
    for (const b of L.btns) if (b.show()) {
      if (b.code === 'VHEAL' && typeof player !== 'undefined' && player && player.volts >= 33 && player.cores < player.maxCores()) {
        const pu = 0.5 + Math.sin(performance.now() / 250) * 0.4;
        const g = tcx.createRadialGradient(b.x, b.y, 3, b.x, b.y, b.r + 10);
        g.addColorStop(0, 'rgba(140,250,200,' + (0.5 * pu + 0.3) + ')');
        g.addColorStop(1, 'rgba(140,250,200,0)');
        tcx.fillStyle = g;
        tcx.beginPath(); tcx.arc(b.x, b.y, b.r + 10, 0, 7); tcx.fill();
      }
      // THE BUTTON BEING TAUGHT. The lesson card names the control, but on a
      // phone "ATK" is a word, not a place — so the tutor points at the actual
      // button under the player's thumb and rings it until it is pressed.
      if (TOUCH.hi && b.code === TOUCH.hi) {
        const pu2 = 0.5 + Math.sin(performance.now() / 240) * 0.5;
        tcx.save();
        tcx.strokeStyle = 'rgba(55,255,208,' + (0.45 + pu2 * 0.5).toFixed(2) + ')';
        tcx.lineWidth = 3;
        tcx.setLineDash([8, 7]); tcx.lineDashOffset = -performance.now() / 60;
        tcx.beginPath(); tcx.arc(b.x, b.y, b.r + 9 + pu2 * 4, 0, 7); tcx.stroke();
        tcx.setLineDash([]);
        const g2 = tcx.createRadialGradient(b.x, b.y, 3, b.x, b.y, b.r + 16);
        g2.addColorStop(0, 'rgba(55,255,208,' + (0.22 * pu2 + 0.12).toFixed(2) + ')');
        g2.addColorStop(1, 'rgba(55,255,208,0)');
        tcx.fillStyle = g2;
        tcx.beginPath(); tcx.arc(b.x, b.y, b.r + 16, 0, 7); tcx.fill();
        tcx.restore();
      }
      tCircle(b.x, b.y, b.r, !!keys[b.code], b.icon, null, b.sym, b.tint);
    }
  } else if (kind === 'map') {
    // the button that opened the map, lit: tapping it again closes it
    const mb = L.corners.find(b => b.code === 'VMAP');
    if (mb) {
      tCircle(mb.x, mb.y, mb.r, true, mb.icon, 12);
      tcx.save();
      tcx.font = '700 10px "Segoe UI", sans-serif';
      tcx.textAlign = 'center'; tcx.textBaseline = 'middle';
      tcx.fillStyle = '#eaffff';
      tcx.fillText(t('map_btn'), mb.x, mb.y + mb.r + 9);
      tcx.restore();
    }
  } else if (kind === 'menu') {
    if (tBackShown()) tCircle(L.lgx, 28, 18, false, tGlyph('touch_close', '✕'), 14);
  }
}
// EVERY ✕ CLOSES SOMETHING (ledger). The title screen is the floor of the
// menus: there is nothing behind it to go back to, so it shows no ✕ at all
// rather than one that does nothing (playtest, 2026-12-03).
function tBackShown() {
  return !(typeof G !== 'undefined' && G && G.state === 'MENU');
}

// ---------------------------------------------------------------------------
// THE PICTURE IS THE REST OF THE CONTROLLER (MobilePlatform, wired 2026-10-09)
//
// The controls live in the GUTTERS, outside the frame, and the floating stick
// already claims the left of the screen — so on a phone the right half of the
// PICTURE is the one part of the glass that has never done anything. That is
// where js/mobile-platform.js earns its place: tap to hop, swipe to strike,
// swipe down to dash, hold to charge. Nothing is taken away; every button, the
// wheel and the stick behave exactly as before, and a player who never touches
// the picture never knows this is here.
//
// IT WRITES THE SAME CODES AS A BUTTON. The recognizer emits semantic gestures
// and this adapter turns them into VJUMP / VATK / VDASH through tPress / tHold,
// which is the whole of the integration: the game has one input vocabulary and
// touch, keyboard and pad are three ways of speaking it. Nothing downstream
// learns that gestures exist.
//
// WHY IT IS SCOPED RATHER THAN GIVEN ITS OWN ELEMENT. The recognizer owns one
// finger at a time (its rule 2), so if it listened to the whole overlay the
// thumb resting on the stick would be the owner and the other thumb's tap would
// arrive mid-drag as a pan — every tap the player makes WHILE MOVING, which is
// nearly all of them. Putting it on its own overlay element instead would make
// that element swallow the touches underneath it, and the layout editor lets
// the owner drag any button anywhere, including over the picture. So the
// recognizer stays on the one overlay and is told, per finger, whether that
// landing point is its business. Out of scope, out of mind: the finger is not
// tracked at all and the next one starts clean.
const TGEST = { on: null, drag: null, charge: false };
// 420 ms, not the recognizer's default 600: this hold is the supercharge, and
// the player is already holding the attack button down by then on every other
// control scheme.
const TGEST_HOLD_MS = 420, TGEST_SWIPE_PX = 34;
function gestureAllowed() {
  return !!(TOUCH.enabled && typeof G !== 'undefined' && G.state === 'PLAY'
    && !inputSuspended && !TOUCH.upHold && !tUpright() && !TOUCH.wheel && !G.dialog && !G.cut && !G.wake
    && !(G.save && G.save.gestOff));
}
// Is this landing point the gesture layer's business? Inside the picture, right
// of the stick's half, and clear of every control AT ITS CURRENT LAID-OUT
// POSITION — because a custom layout can put a button anywhere, including here.
function gestureZone(at) {
  if (!at || !gestureAllowed() || !cv) return false;
  let L; try { L = tLayout(); } catch (e) { return false; }
  if (at.x < L.r.left + 8 || at.x > L.r.right - 8) return false;
  if (at.y < L.r.top + 8 || at.y > L.r.bottom - 8) return false;
  if (at.x < L.W * 0.46) return false;                   // the stick's half
  for (const b of L.corners) if (b.show() && Math.hypot(at.x - b.x, at.y - b.y) < b.r + 9) return false;
  for (const b of L.btns) if (b.show() && Math.hypot(at.x - b.x, at.y - b.y) < b.r + 9) return false;
  return true;
}
function tGestureRelease() {
  if (TGEST.charge) { TGEST.charge = false; keys.VATK = 0; }
  TGEST.drag = null;
}
function tGestureEvent(g) {
  if (g.type === 'cancel') { tGestureRelease(); return; }
  // The release of a hold is the release of the charge, wherever the finger
  // ended up — a charge that only let go inside its own zone would stay held
  // forever the moment the thumb drifted off the picture.
  if (g.type === 'longPressEnd') {
    if (TGEST.charge) { TGEST.charge = false; keys.VATK = 0; }
    return;
  }
  if (g.type === 'dragEnd') { TGEST.drag = null; return; }
  if (g.type === 'dragMove') {
    if (!TGEST.drag || TGEST.drag.fired) return;
    const dx = g.at.x - g.from.x, dy = g.at.y - g.from.y;
    if (Math.abs(dx) >= TGEST_SWIPE_PX && Math.abs(dx) > Math.abs(dy)) { tPress('VATK'); TGEST.drag.fired = 1; }
    else if (dy >= TGEST_SWIPE_PX && dy > Math.abs(dx)) { tPress('VDASH'); TGEST.drag.fired = 1; }
    return;
  }
  // tap / longPress / dragStart: judged at the point the finger LANDED, which
  // is what `from` is for — a swipe that ends over a button still belongs to
  // the picture it started on.
  const at = g.type === 'dragStart' ? g.from : g.at;
  if (!gestureZone(at)) { if (g.type === 'dragStart') TGEST.drag = null; return; }
  // A TAP IS A HOP, and that is honest rather than unfortunate: a tap carries
  // no hold, so the variable-jump cut has nothing to read. Height lives on the
  // JUMP button, which is still there, still held, still full.
  if (g.type === 'tap') tPress('VJUMP');
  else if (g.type === 'longPress') { TGEST.charge = true; tHold('VATK'); }
  else if (g.type === 'dragStart') TGEST.drag = { fired: 0 };
}
function tGestureSetup() {
  if (TGEST.on || !tc || typeof MobilePlatform === 'undefined') return;
  try {
    TGEST.on = new MobilePlatform.TouchGestures(tc, {
      longPressMs: TGEST_HOLD_MS,
      tapDeadZonePx: 10,
      onGesture: tGestureEvent,
      scope: gestureZone,
      toGameSpace: (cx, cy) => ({ x: cx - TOUCH.ox, y: cy - TOUCH.oy }),
    });
  } catch (e) { TGEST.on = null; }
}
// Rule 4: a finger that lands and does not move produces no events, so the hold
// is found by the frame loop or not at all. mainLoop calls this.
function tGestureUpdate(nowMs) {
  if (!TGEST.on) return;
  if (!gestureAllowed()) { if (TGEST.charge || TGEST.drag) { TGEST.on.reset(); tGestureRelease(); } return; }
  TGEST.on.update(nowMs);
}

if (TOUCH.enabled) tcSetup();
