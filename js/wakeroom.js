// ===========================================================================
// THE WAKE ROOM — the game's first minute, played (docs/WAKE_ROOM.md).
//
// The owner, 2026-12-02: "start the game with the character being on the chair, using the artwork of the
// comic ... short happens, in the wiring that produces the surge in electricity that wakes up the
// character from its slumber, while asking the player to press a certain key to unplug from the mainframe
// and then start moving and go out". And 2026-12-03, the order it is played in: one room, close up like
// Ratchet's den, looking like the comic's wake panel ("You have the comic reference, I like it, use it,
// match it, copy it"); the screen starts black; a light bulb breaks; the break sends a surge down the wires
// into the chair, the machine starts up and its gauge goes green; her eyes open, and the screen fades from
// black into light with them; she looks round; a key — she stands up; the key again — she unplugs herself,
// the plug popping with a spark; she goes out by either edge, and on the next screen comes out of a door
// in the background onto the road. "Instead of the code drawn, I do not want code drawn. I prefer image
// generated": every visible thing here is a generated picture (assets/source/logbook/, cut by
// tools/wakeart.py) or a CC0 glyph (js/glyphs.js); code places, times, scales, fades and blends them.
//
// THE BEATS (G.wake = { wr: 1, ph, t, pt }; her controls are held by the same G.wake every older hold
// reads — only the interact key answers, tutorial_enforce.js):
//   black   nothing but the dark
//   black   the bulb over the Cradle flickers on in the dark, burns, cracks (wake.prop.bulb)
//   bulb    it breaks (wk_bulb; its own shattering cells and wake.fx.bulb_burst)
//   surge   the surge runs the wire from the bulb into the Cradle's pod, flashes there, and runs on into her
//           (wk_arc twice; wake.fx.surge drawn as light, wake.fx.bulb_burst where it lands; 1.6 s, owner
//           2026-12-04: "the light surge electricity was not clear enough")
//   power   the Cradle starts up (wk_power): its gauge fills red, amber, green (wake gauge light, then cradle_full)
//   eyes    her eyes come on (wake_seat 1-3; wk_eyes) and the black fades into the room's light with them
//   look    she looks round (wake_seat 4-7; wk_trill)
//   unplug? the key (her own: promptGlyph) and one word, asked IN THE CHAIR (owner, 2026-12-04: "unplug while I'm
//           on the chair ... then just get down"): she sits up and reaches her paw up behind her head (wake_unplug
//           0-3), the cable comes out — the Cradle's cables fall loose (cradle_released), a recorded jack pull and
//           cable rattle (wk_unplug, wk_cables), her mew — and she gets down by herself (wake_unplug 4-7)
// After: MOVE; her first steps are the unsteady ones (wake_steps); off the right edge (out) the room goes
// dark, and on the road (W2) she comes out of the door in the background on all fours and stands up in
// the light (emerge: wake_hatch, the hatch plate) — then the game's first lesson on the road goes on.
//
// THE NAME: she is HZD-99 here and does not know her name yet (docs/STORY_CANON.md): nothing here says it.
// Names here start wr / WR_ (one shared scope: build.cjs concatenates the sources).
// ===========================================================================
const WR_ROOM = 'W1';
const WR = {
  // the Cradle, in its plates' own pixels (assets/characters/wake/cradle_*.webp, 497 x 439, one frame for
  // all four): drawn at `s` world px per plate px, its left edge at x0, its feet on the floor. seat: where
  // she sits; back: where the plug goes into her back; pod: the charge pod's glass, where the surge goes in.
  cr: { x0: 372, s: 0.38, W: 497, H: 439, seat: [318, 244], back: [262, 196], pod: [64, 150], sink: 6 },
  // the bulb that breaks (wake.prop.bulb, 8 cells of 200 x 335: dark, flicker, lit, over-bright and
  // cracking, shattering, broken and glowing, cooling, swinging dark), hung over the Cradle's pod from the
  // dark above the frame: its cell's top at `top`, `h` tall, its glass at `glass` of the cell
  bulb: { x: 412, top: 176, h: 116, glass: [0.53, 0.77] },
  // the Cradle's gauge coming on green (wake gauge light, cells of 200 x 289, on black, added as light):
  // its lamp column (x 143, y 11..270 of the cell) laid on the pod's (plate x 138, y 92..236)
  gauge: { cellLamp: [143, 11, 270], plateLamp: [138, 92, 236] },
  stand: 600,             // where she stands once she is down: in front of the leg rest
  // the beat clock (seconds into the scene)
  at: { flicker: 0.55, lit: 0.85, crack: 1.15, bulb: 1.3, surge: 1.75, power: 3.35, full: 4.7, eyes: 5.0, light: 5.2, look: 6.0, ask: 7.4 },
  // THE SURGE IS SEEN (owner, 2026-12-04: "the light surge electricity was not clear enough"): it runs the wire from the
  // bulb to the pod, flashes there, then runs on into her, 1.6 s in all, drawn as light (its strip is painted on black)
  surgeLeg: 0.6,           // of the surge's time, the share each leg takes (they overlap by 0.2)
  lit: 1.0,               // how long the black takes to lift, from at.light
  dimSeen: 0.32,          // how much of the Cradle (and her in it) the dark lets through as its gauge fills
  // getting down: 0.75 s (it was 1.3: her four climb-down cells carried slowly across the floor read as standing up
  // in slow motion — owner, 2026-12-06: "standing up very slowly in very minimal frame rates"; the 16-frame climb-down
  // is briefed, docs/logbook/web/wake_room3.md 002); the pull (seated: the paw up behind her head, the plug out at `pop`)
  // ...and now (owner's GPT sheet, 2026-12-06: wake_down, 16 cells) her own climb-down: up out of the seat, a crawl
  // forward over the leg rest, down onto the floor, up on her feet — cells 2-15 over `down` seconds
  rise: 0.75, down: 1.15, pull: 1.25,
  pop: 0.8,
  zoomIn: 1.12,           // the push in on her eyes, over the exploration camera
  room: 1.3,              // THE ROOM ITSELF IS CLOSE (owner: "single room, zoomed in, just like Ratchet's own room"):
                          // the whole of W1 is framed this much nearer than the road; the change back happens in the dark
  steps: 170, stepV: 125, // her first unsteady steps: how far, and no faster than this
  out: 0.55,              // the dark as she leaves by an edge
  // ON THE ROAD: the door in the background she comes out of (wake.prop.door_out, 8 cells of 340 x 356:
  // the Sleep Storage's hatch from outside, set in its wall, opening), `h` tall, its mouth's middle at
  // `mouth` of its width and its sill at `sill` of its height; then her coming out of it
  door: { x: 70, h: 150, mouth: 0.5, sill: 0.86, dim: 0.82, room: 'W2', open: [0.2, 1.0] },
  emerge: 2.6, crawl: [1.0, 2.1],
  wait: 40,               // the longest the scene holds its black for its pictures before it goes on without them
};
const WR_KEYS = { seat: 'wrSeat', unplug: 'wrUnplug', down: 'wrDown', steps: 'wrSteps', hatch: 'wrHatchHer' };
// HER CLIMB-DOWN (wake_down, 16 cells): which cell at k (0..1 of the getting-down), and how far from the seat to the
// floor she is in it — on the seat while she sits up (2-5), carried over the leg rest as she crawls (6-11), on the
// floor once her paws are (12-15)
const WR_DOWN0 = 2;
function wrDownCell(k) { return Math.min(15, WR_DOWN0 + Math.floor(k * (16 - WR_DOWN0))); }
function wrDownOff(i) { if (i <= 5) return 0; if (i >= 12) return 1; const u = (i - 5) / 7; return u * u * (3 - 2 * u); }
function wrDownHave() { const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG.wrDown; return !!(im && im.naturalWidth); }
function wrRise() { return wrDownHave() ? WR.down : WR.rise; }
function wrOn() { return !(typeof isHero === 'function' && isHero()) && !(typeof window !== 'undefined' && window.EDITOR); }
function wrHere() { return wrOn() && typeof G !== 'undefined' && G.roomId === WR_ROOM; }
function wrImg(k) {
  if (typeof mediaFetch === 'function') mediaFetch(k);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[k];
  return im && im.naturalWidth ? im : null;
}
// the floor under a world x (the surface curve she stands on)
function wrFloor(x) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  return gc && gc.length ? Math.min.apply(null, gc) : (G.roomDef.h - 2) * TILE;
}
// a point of the Cradle's plate, in the world
function wrCr(p) {
  const C = WR.cr, base = wrFloor(C.x0 + C.W * C.s * 0.55) + C.sink;
  return { x: C.x0 + p[0] * C.s, y: base - (C.H - p[1]) * C.s };
}
function wrBulbBox() {
  const B = WR.bulb, w = B.h * 200 / 335;
  return { x: B.x - w / 2, y: B.top, w, h: B.h, bx: B.x - w / 2 + w * B.glass[0], by: B.top + B.h * B.glass[1] };
}
// which of the bulb's cells, at scene time t
function wrBulbCell(t) {
  const A = WR.at;
  if (t < A.flicker) return 0;
  if (t < A.lit) return 1;
  if (t < A.crack) return 2;
  if (t < A.bulb) return 3;
  if (t < A.bulb + 0.18) return 4;
  if (t < A.bulb + 0.7) return 5;
  if (t < A.bulb + 1.3) return 6;
  return 7;
}
// the pictures the scene cannot be shown without (a quarter-size copy counts: it is the real picture, a beat soft)
const WR_NEED = ['wrSeat', 'wrUnplug', 'wrDown', 'wrCradleDark', 'wrCradleFull', 'wrCradleReleased', 'wrFar', 'wrMid', 'wrBulb',
  'wrFxBurst', 'wrFxSurge', 'wrFxGauge', 'world_wake/ground_body', 'world_wake/wall_body', 'world_wake/fringe'];
function wrArtReady() {
  if (typeof MEDIA_RAW === 'undefined') return true;
  let n = 0;
  for (const k of WR_NEED) { const im = MEDIA_RAW[k]; if (im && (im.naturalWidth || im.width)) n++; else if (typeof mediaFetch === 'function') mediaFetch(k, 1); }
  WR.have = n;
  return n === WR_NEED.length;
}
function wrSay(key, vol, rate) { if (typeof playBuf === 'function') playBuf(key, vol, rate); }
function wrCross(t0, t1, at) { return t0 < at && t1 >= at; }
// the two questions the scene asks
// UNPLUGGED WHERE SHE SITS (owner, 2026-12-04: "unplug while I'm on the chair ... then just get down and continue"):
// ONE question, asked in the Cradle; she gets down by herself once the cable is out
function wrAsk() { return !!(G.wake && G.wake.wr && G.wake.ph === 'unplug?'); }
function wrAskWord() { return 'wr_unplug'; }
// how dark the room is still (1 black, 0 its own light)
function wrDark() {
  const W = G.wake;
  if (!W || !W.wr) return 0;
  if (W.ph === 'out') return Math.min(1, W.pt / WR.out);
  if (W.ph === 'emerge') return Math.max(0, 1 - W.pt / 0.45);
  if (W.t < WR.at.light) return 1;
  return Math.max(0, 1 - (W.t - WR.at.light) / WR.lit);
}

// ---- the scene ------------------------------------------------------------------------------------
// game.js wakeStart hands the robot world's waking here (W1, a save that has not woken)
function wrStart() {
  G.wake = { wr: 1, ph: 'black', t: 0, pt: 0, zoom: 1 };
  wrPlace();
  for (const k of ['wrSeat', 'wrUnplug', 'wrDown', 'wrSteps', 'wrCradleDark', 'wrCradleFull', 'wrCradleReleased', 'wrBulb',
    'wrFxBurst', 'wrFxGauge', 'wrFxSurge', 'wrFar', 'wrMid'])
    if (typeof mediaFetch === 'function') mediaFetch(k, 1);
  // ...and everything the scene waits for (its ground among it), now, not at its first frame
  if (typeof mediaFetch === 'function') for (const k of WR_NEED) mediaFetch(k, 1);
  if (typeof glyphImg === 'function' && typeof promptGlyph === 'function') glyphImg(promptGlyph('INT'));   // the question's picture, ahead of it
  if (typeof mediaAudio === 'function') for (const a of ['wk_bulb', 'wk_arc', 'wk_power', 'wk_eyes', 'wk_trill', 'wk_mew', 'wk_unplug', 'wk_cables']) mediaAudio(a);
  G.wrStand = 0; G.wrSteps = null; G.wrCr = 'dark';
}
// she is where the Cradle holds her: under the seat, on the floor, facing the way she will look
function wrPlace() {
  if (!player) return;
  const s = wrCr(WR.cr.seat);
  player.x = s.x - player.w / 2; player.vx = 0;
  player.face = player.faceVis = 1;
  player.iT = Math.max(player.iT || 0, 0.2);
}
// the beats, the presses (game.js updateWake, after updateTutor and her own update)
function wrUpdate(dt) {
  const W = G.wake;
  if (!W || !W.wr) return false;
  if (W.ph === 'out' || W.ph === 'emerge') return wrStepOut(W, dt);
  // a load into another room (a harness's warp, an old save) wakes her where she is, without the scene
  if (G.roomId !== WR_ROOM || !player) { wrEnd(false); return true; }
  // THE SCENE WAITS FOR ITS PICTURES (owner, 2026-12-04, on his phone: "most of the assets are not showing in
  // the game"): on a slow line the art was still on its way while the scene ran on without it. It holds on its
  // opening black until the room, the Cradle, her and the effects are in (or WR.wait seconds have passed).
  if (!W.ready) {
    W.wait = (W.wait || 0) + dt;
    if (!(W.ready = wrArtReady() || W.wait >= WR.wait)) {
      wrPlace();
      if (typeof TOUCH !== 'undefined' && TOUCH) { TOUCH.hi = null; TOUCH.hiDir = null; }   // (nothing is asked of her yet)
      return true;
    }
  }
  const t0 = W.t; W.t += dt; W.pt += dt;
  const A = WR.at, x = (a) => wrCross(t0, W.t, a);
  if (W.ph !== 'down') wrPlace();
  if (x(A.bulb)) { W.ph = 'bulb'; W.pt = 0; wrSay('wk_bulb', 0.9); cam.shake = Math.max(cam.shake, 1.5); }
  if (x(A.surge)) { W.ph = 'surge'; W.pt = 0; wrSay('wk_arc', 0.8); cam.shake = Math.max(cam.shake, 1.2); if (typeof padRumble === 'function') padRumble(0.35, 0.5, 380); }
  // ...and the second leg, into the chair: its own crackle and a jolt as it reaches the pod
  if (x(A.surge + (A.power - A.surge) * (1 - WR.surgeLeg) + 0.1)) { wrSay('wk_arc', 0.9, 0.92); cam.shake = Math.max(cam.shake, 2.2); if (typeof padRumble === 'function') padRumble(0.5, 0.6, 220); }
  if (x(A.power)) { W.ph = 'power'; W.pt = 0; wrSay('wk_power', 0.8); }
  if (x(A.full)) { G.wrCr = 'full'; if (typeof padRumble === 'function') padRumble(0.25, 0.4, 200); }
  if (x(A.eyes)) { W.ph = 'eyes'; W.pt = 0; }
  if (x(A.eyes + 0.3)) wrSay('wk_eyes', 0.55);
  if (x(A.look)) { W.ph = 'look'; W.pt = 0; }
  if (x(A.look + 0.6)) wrSay('wk_trill', 0.5);
  if (x(A.ask) && W.ph === 'look') { W.ph = 'unplug?'; W.pt = 0; }
  const press = typeof inP === 'function' && inP('INT');
  // UNPLUG: the key, from the moment she is looking round; she pulls the cable out where she sits
  if ((W.ph === 'look' || W.ph === 'unplug?') && press) { W.ph = 'pull'; W.pt = 0; }
  else if (W.ph === 'pull') {
    if (W.pt >= WR.pop && !W.popped) {
      W.popped = 1; G.wrCr = 'released'; G.save.flags.wrUnplug = 1;          // (the Cradle's cables hang loose: its own picture)
      wrSay('wk_unplug', 0.95); wrSay('wk_cables', 0.7);
      cam.shake = Math.max(cam.shake, 3);
      if (typeof padRumble === 'function') padRumble(0.7, 0.5, 160);
    }
    if (W.popped && W.pt >= WR.pop + 0.25 && !W.mewed) { W.mewed = 1; wrSay('wk_mew', 0.5); }
    if (W.pt >= WR.pull) { W.ph = 'down'; W.pt = 0; }
  } else if (W.ph === 'down') {
    // she gets down by herself: off the seat, onto the floor in front of the leg rest
    const k = Math.min(1, W.pt / wrRise()), s = wrCr(WR.cr.seat), o = wrDownHave() ? wrDownOff(wrDownCell(k)) : k;
    player.x = s.x + (WR.stand - s.x) * o - player.w / 2; player.vx = 0;
    if (k >= 0.7 && !W.landed) { W.landed = 1; wrSay('hzd_land', 0.3); }
    if (k >= 1) { wrEnd(true); return true; }
  }

  // the push in on her eyes, eased out again as she gets down
  const zin = W.t < A.eyes ? 0 : W.ph === 'down' ? Math.max(0, 1 - W.pt / wrRise()) : 1;
  W.zoom += ((1 + (WR.zoomIn - 1) * zin) - W.zoom) * Math.min(1, dt * 2.5);
  // the phone's own button for it, rung, while it is asked
  if (typeof TOUCH !== 'undefined' && TOUCH) { TOUCH.hi = wrAsk() && TOUCH.enabled ? 'VINT' : null; TOUCH.hiDir = null; }
  return true;
}
function wrEnd(stand) {
  G.wake = null;
  if (G.save && G.save.flags) G.save.flags.woke = 1;
  if (stand && player) {
    player.x = WR.stand - player.w / 2; player.vx = 0; player.vy = 0;
    player.face = player.faceVis = 1;
    G.wrStand = 1; G.wrSteps = { d: 0 };
  }
  if (typeof TOUCH !== 'undefined' && TOUCH) TOUCH.hi = null;
  if (typeof persist === 'function') persist();
}
// OUT BY EITHER EDGE (game.js checkTransitions asks first): the dark, then the road, where she comes out
// of the door in the background. True when it took the crossing.
function wrExitCheck() {
  if (!wrHere() || G.wake || !player || player.dead || G.gateWalk) return false;
  // ONE WAY OUT, the way the arrow points (owner, 2026-12-04: "there should be one direction ... the arrow is directing
  // to the right while your video is going to the left"): the right edge; the left is the room's wall
  const W = G.roomDef.w * TILE, side = player.x + player.w >= W - 2 ? 1 : 0;
  if (!side) return false;
  G.wake = { wr: 1, ph: 'out', t: 0, pt: 0, zoom: 1, side };
  return true;
}
function wrStepOut(W, dt) {
  if (typeof mediaFetch === 'function') { mediaFetch('wrDoorOut', 1); mediaFetch(WR_KEYS.hatch, 1); }
  W.t += dt; W.pt += dt;
  if (W.ph === 'out') {
    // she walks on out of the frame while the room goes dark
    player.vx = 0; player.x += W.side * 90 * dt; player.face = player.faceVis = W.side;
    if (W.pt >= WR.out) {
      loadRoom(WR.door.room);
      const d = wrDoorBox();
      player.x = d.mx - player.w / 2; player.vx = player.vy = 0; player.face = player.faceVis = 1;
      const gc = typeof groundColumnAt === 'function' ? groundColumnAt(d.mx + 40) : null;
      if (gc && gc.length) player.y = Math.min.apply(null, gc) - player.h;
      player.on = true; player.lastSafe = { x: player.x, y: player.y };
      G.wake = { wr: 1, ph: 'emerge', t: 0, pt: 0, zoom: 1, x0: d.mx };
      if (typeof packCarryArm === 'function') packCarryArm();
    }
    return true;
  }
  // emerge: the door opens, she comes out of its mouth on all fours and forward onto the road
  const k = Math.min(1, W.pt / WR.emerge), C = WR.crawl, ck = Math.max(0, Math.min(1, (W.pt - C[0]) / (C[1] - C[0])));
  player.x = W.x0 + 46 * ck - player.w / 2; player.vx = 0; player.face = player.faceVis = 1;
  if (wrCross(W.pt - dt, W.pt, WR.door.open[0]) && typeof playBuf === 'function') playBuf('sw_creak', 0.45, 1.1);
  if (wrCross(W.pt - dt, W.pt, WR.door.open[1] - 0.1) && typeof playBuf === 'function') playBuf('sw_clang', 0.3, 1.2);
  if (k >= 1) { G.wake = null; if (typeof persist === 'function') persist(); }
  return true;
}
// the exploration camera, pushed in by the scene's own amount (engine.js updateCam reads the preset)
(function wrCamWrap() {
  if (typeof updateCam !== 'function' || typeof PRESENTATION === 'undefined') return;
  const uc = updateCam;
  updateCam = function () {
    const W = typeof G !== 'undefined' && G.wake && G.wake.wr ? G.wake : null;
    const k = (wrHere() ? WR.room : 1) * (W && W.zoom > 1.001 ? W.zoom : 1);
    const args = Array.prototype.slice.call(arguments);
    // THE BULB AND THE WIRE IN THE FRAME (owner, 2026-12-04: "the light surge electricity was not clear enough"):
    // until her eyes open the frame looks up between her and the bulb the surge comes from, then settles on her
    if (W && wrHere() && typeof wrBulbBox === 'function' && args.length > 1 && player) {
      const A = WR.at, b = W.t < A.eyes ? 0.5 : Math.max(0, 0.5 * (1 - (W.t - A.eyes) / 1.2));
      if (b > 0) { const L = wrBulbBox(); args[1] = args[1] * (1 - b) + (L.y + L.h * 0.5) * b; }
    }
    if (!(k > 1.001)) return uc.apply(this, args);
    const z0 = PRESENTATION.explorationZoom;
    PRESENTATION.explorationZoom = z0 * k;
    try { return uc.apply(this, args); } finally { PRESENTATION.explorationZoom = z0; }
  };
})();

// ---- her, drawn ------------------------------------------------------------------------------------
const WR_DH = () => HERO_DH * HERO_DELIVERY_K * playerVisK();     // her strip's cell, drawn at her own size (with her presence scale, as Player.draw does)
// which of her cells the scene is on, and where (seat: on the Cradle's seat)
function wrSceneCell() {
  const W = G.wake, A = WR.at;
  if (!W || !W.wr) return null;
  if (W.t < A.eyes) return { k: 'seat', i: 0, seat: 1 };
  if (W.ph === 'eyes') return { k: 'seat', i: Math.min(3, 1 + Math.floor((W.t - A.eyes) / 0.4)), seat: 1 };
  if (W.ph === 'look') return { k: 'seat', i: Math.min(7, 4 + Math.floor((W.t - A.look) / 0.45)), seat: 1 };
  if (W.ph === 'unplug?') return { k: 'seat', i: 4 + Math.floor(W.pt / 0.75) % 4, seat: 1 };
  // seated: up out of the recline, the paw up behind her head, the pull (hero.sheet.unplug cells 1-4)
  if (W.ph === 'pull') return { k: 'unplug', i: W.pt < 0.2 ? 0 : W.pt < 0.45 ? 1 : W.pt < WR.pop ? 2 : 3, seat: 1 };
  // getting down: its cells 5-8, carried from the seat to the floor
  // (her own climb-down when its strip is here; the unplug strip's four cells otherwise)
  if (W.ph === 'down') {
    const k = Math.min(1, W.pt / wrRise());
    if (wrDownHave()) { const i = wrDownCell(k); return { k: 'down', i, n: 16, seat: 0, off: wrDownOff(i) }; }
    return { k: 'unplug', i: 4 + Math.min(3, Math.floor(k * 4)), seat: 0, off: k };
  }
  return null;
}
// where her cell's floor line is drawn, in the scene
function wrSceneAt(sc) {
  const s = wrCr(WR.cr.seat);
  if (sc.seat) return { x: s.x, base: s.y + 2 };
  const k = sc.off, fl = wrFloor(WR.stand) + HERO_FLOOR;
  return { x: s.x + (WR.stand - s.x) * k, base: s.y + 2 + (fl - s.y - 2) * k * k - Math.sin(Math.PI * Math.min(1, k * 1.2)) * 9 };
}
// game.js draws her through here first; true when it did (in the world's own space)
function wrDrawHer(c2) {
  if (!wrOn() || !player || player.dead) return false;
  const h = WR_DH(), cx = player.x + player.w / 2, feet = player.y + player.h;
  const W = G.wake;
  // the walk out: on her own feet, the way she goes
  if (W && W.wr && W.ph === 'out') {
    const i = Math.floor(W.pt * 9) % 8;
    if (drawStripCell(c2, WR_KEYS.steps, i, 8, cx, feet + HERO_FLOOR, h, W.side < 0)) { G.heroDrawn = 'wake:steps:' + i; return true; }
    return false;
  }
  // out of the door in the background (once it is open), on all fours, small and growing, then up on her feet
  if (W && W.wr && W.ph === 'emerge') {
    const C = WR.crawl;
    if (W.pt < C[0]) { G.heroDrawn = 'wake:emerge:inside'; return true; }    // (still inside, behind the door)
    const k = Math.min(1, (W.pt - C[0]) / (WR.emerge - C[0])), crawl = (C[1] - C[0]) / (WR.emerge - C[0]);
    const i = k < crawl ? 3 + Math.min(2, Math.floor(k / crawl * 3)) : 6 + Math.min(1, Math.floor((k - crawl) / (1 - crawl) * 2));
    const sc = 0.62 + 0.38 * Math.min(1, k / crawl);
    const lift = (1 - Math.min(1, k / crawl)) * 6;
    const ok = drawStripCell(c2, WR_KEYS.hatch, i, 8, cx, feet + HERO_FLOOR - lift, h * sc, false);
    if (ok) G.heroDrawn = 'wake:emerge:' + i;
    return true;
  }
  // THE SCENE: in the Cradle, getting down, unplugging
  const sc = G.roomId === WR_ROOM ? wrSceneCell() : null;
  if (sc) {
    if (W.t < WR.at.eyes && wrDark() >= 1) { G.heroDrawn = 'wake:dark'; return true; }   // (the dark: drawn over it, wrDrawHud)
    const at = wrSceneAt(sc);
    const ok = typeof drawStripCell === 'function' && drawStripCell(c2, WR_KEYS[sc.k], sc.i, sc.n || 8, at.x, at.base, h, false);
    if (ok) G.heroDrawn = 'wake:' + sc.k + ':' + sc.i;
    return true;      // (never her standing body in the chair while a strip is in flight)
  }
  if (!player.on || player.dashT > 0 || player.swing || player.hurtPoseT > 0) { G.wrStand = 0; if (G.wrSteps) G.wrSteps.d = WR.steps; return false; }
  if (G.roomId !== WR_ROOM) { G.wrStand = 0; return false; }
  // HER FIRST STEPS, unsteady, turned over by the distance she walks
  const S = G.wrSteps;
  if (S && S.d < WR.steps) {
    if (Math.abs(player.vx) > 12) G.wrStand = 0;
    if (!G.wrStand) {
      const i = Math.min(7, Math.floor(S.d / WR.steps * 8));
      if (drawStripCell(c2, WR_KEYS.steps, i, 8, cx, feet + HERO_FLOOR, h, (player.face || 1) < 0)) { G.heroDrawn = 'wake:steps:' + i; return true; }
      return false;
    }
  }
  // standing where she got down, in her own standing cell, until she moves
  if (G.wrStand && Math.abs(player.vx) <= 12) {
    if (drawStripCell(c2, WR_KEYS.unplug, 7, 8, cx, feet + HERO_FLOOR, h, (player.face || 1) < 0)) { G.heroDrawn = 'wake:stand'; return true; }
  }
  G.wrStand = 0;
  return false;
}
// her first steps' distance, and the room's own art once it lands (game.js update, after her own)
function wrTick(dt) {
  if (!wrOn() || !player) return;
  const S = G.wrSteps;
  if (S && G.roomId === WR_ROOM && player.on && S.d < WR.steps) {
    if (Math.abs(player.vx) > WR.stepV) player.vx = Math.sign(player.vx) * WR.stepV;
    S.d += Math.abs(player.vx) * dt;
  }
  if (S && G.roomId !== WR_ROOM) G.wrSteps = null;
  // THE ROOM'S OWN GROUND, ONCE IT HAS LANDED: the first room is baked the frame the game starts, often
  // before its painted ground, wall and edging arrive; the bake is redone when they do (tileSig)
  if (G.roomId === WR_ROOM && (G.wrSigT = (G.wrSigT || 0) - dt) <= 0) {
    G.wrSigT = 0.5;
    // ...and the ROAD's painted ground, fetched while she is still in here: this room wears its own, so the
    // meadow's is not on its way the way it was when the first room wore the meadow's too, and a road or a
    // meadow room baked before it lands is baked bare (tests/seam-look.cjs, 2026-12-04)
    if (typeof kgArtImg === 'function') for (const n of ['ground_body', 'wall_body', 'fringe']) kgArtImg(n, WR.door.room);
    const e = typeof tileStore !== 'undefined' && tileStore.get(G.roomId);
    if (e && e.ready && typeof tileSig === 'function' && e.sig !== tileSig(G.roomId)) tileDirty = true;
    // ...and its edging, which is its own layer (game.js buildFringe)
    const fr = typeof kgArtImg === 'function' && !!kgArtImg('fringe');
    if (fr && G.wrFringe !== G.roomDef) { G.wrFringe = G.roomDef; if (typeof fringeMark === 'function') fringeMark(); }
  } else if (G.roomId !== WR_ROOM) G.wrFringe = null;
}

// ---- the effects (generated strips: placed, timed, scaled) -----------------------------------------
function wrFx(c2, key, i, x, y, h, rot, flip) {
  const im = wrImg(key); if (!im) return false;
  const cw = im.naturalWidth / 8, ch = im.naturalHeight, w = h * cw / ch;
  c2.save(); c2.translate(x, y); if (rot) c2.rotate(rot); if (flip) c2.scale(-1, 1);
  c2.drawImage(im, i * cw, 0, cw, ch, -w / 2, -h / 2, w, h);
  c2.restore();
  return true;
}
// the surge strip laid along a line from (ax, ay) to (bx, by), cell i
function wrSurge(c2, i, ax, ay, bx, by, a) {
  const im = wrImg('wrFxSurge'); if (!im) return;
  const len = Math.hypot(bx - ax, by - ay), cw = im.naturalWidth / 8, ch = im.naturalHeight;
  // as LIGHT, twice over (its strip is painted on black): the room is dark, and a wire that is only drawn on it is not seen
  c2.save(); c2.translate((ax + bx) / 2, (ay + by) / 2); c2.rotate(Math.atan2(by - ay, bx - ax));
  c2.globalCompositeOperation = 'lighter'; c2.globalAlpha *= (a == null ? 1 : a);
  const th = 1.5 * len * ch / cw;     // (half again as thick as the strip's own proportion: a wire seen across the room)
  for (let n = 0; n < 2; n++) c2.drawImage(im, i * cw, 0, cw, ch, -len / 2, -th / 2, len, th);
  c2.restore();
}
// a generated effect painted on black, added to the frame as light ('lighter': its black adds nothing)
function wrFxLight(c2, key, i, x, y, h, a) {
  c2.save(); c2.globalCompositeOperation = 'lighter'; if (a != null) c2.globalAlpha *= a;
  const ok = wrFx(c2, key, i, x, y, h, 0, false);
  c2.restore(); return ok;
}
// the bulb (its own picture, whole to broken), its burst and the surge, over the dark (they are what
// lights it); and the Cradle's gauge coming on, as light on the pod
function wrDrawFxRoom(c2) {
  const W = G.wake; if (!W || !W.wr || G.roomId !== WR_ROOM) return;
  const A = WR.at, L = wrBulbBox(), bim = wrImg('wrBulb');
  if (bim) {
    const i = wrBulbCell(W.t), cw = bim.naturalWidth / 8;
    // (its swing as it settles, in the last cell: about the cord's top)
    const sw = i === 7 ? Math.sin((W.t - A.bulb - 1.3) * 3.2) * 0.05 * Math.max(0, 1 - (W.t - A.bulb - 1.3) / 4) : 0;
    c2.save(); c2.translate(L.x + L.w / 2, L.y); c2.rotate(sw);
    c2.drawImage(bim, i * cw, 0, cw, bim.naturalHeight, -L.w / 2, 0, L.w, L.h); c2.restore();
  }
  if (W.t >= A.bulb && W.t < A.bulb + 0.9) {
    const i = Math.min(7, Math.floor((W.t - A.bulb) / (0.9 / 8)));
    wrFxLight(c2, 'wrFxBurst', i, L.bx, L.by + 30, 120);
  }
  // the gauge, filling from the bottom: red, amber, green
  if (W.t >= A.power && W.t < A.full + 0.5) {
    const gim = wrImg('wrFxGauge');
    if (gim) {
      const G2 = WR.gauge, i = Math.min(7, Math.floor((W.t - A.power) / ((A.full - A.power) / 8)));
      const k = (G2.plateLamp[2] - G2.plateLamp[1]) / (G2.cellLamp[2] - G2.cellLamp[1]) * WR.cr.s;
      const top = wrCr([G2.plateLamp[0], G2.plateLamp[1]]), cw = gim.naturalWidth / 8, ch = gim.naturalHeight;
      const a = W.t > A.full ? Math.max(0, 1 - (W.t - A.full) / 0.5) : 1;
      c2.save(); c2.globalCompositeOperation = 'lighter'; c2.globalAlpha *= a;
      c2.drawImage(gim, i * cw, 0, cw, ch, top.x - G2.cellLamp[0] * k, top.y - G2.cellLamp[1] * k, cw * k, ch * k);
      c2.restore();
    }
  }
  if (W.t >= A.surge && W.t < A.power + 0.3) {
    const T = A.power - A.surge, u = (W.t - A.surge) / T, leg = WR.surgeLeg;
    const pod = wrCr(WR.cr.pod), back = wrCr(WR.cr.back);
    const legs = [[0, L.bx, L.by + 20, pod.x, pod.y], [1 - leg, pod.x, pod.y, back.x, back.y]];
    for (const [u0, ax, ay, bx, by] of legs) {
      const k = (u - u0) / leg; if (k < 0 || k > 1.25) continue;
      const i = Math.min(7, Math.floor(Math.min(1, k) * 8)), a = k > 1 ? Math.max(0, 1 - (k - 1) / 0.25) : 1;
      wrSurge(c2, i, ax, ay, bx, by, a);
      if (k >= 0.55 && k < 1.15) wrFxLight(c2, 'wrFxBurst', Math.min(7, Math.floor((k - 0.55) / 0.6 * 8)), bx, by, 70, 0.9);   // it lands
    }
  }
}

// ---- the room ---------------------------------------------------------------------------------------
// THE HALL, AS ONE PAINTING WITH DEPTH (owner: "zoomed in like Ratchet's den ... better visuals and good
// perspective"): the far plane (wake.world.far: the vault, the rows of chairs, the shaft of light) laid
// over the whole frame and drifting a little with her, the middle plane (wake.world.mid: the nearer
// arches and chairs) nearer and drifting more — screen space, in place of the meadow's skyline
function wrDrawBG(px, py) {
  const far = wrImg('wrFar'), mid = wrImg('wrMid');
  c.fillStyle = '#000'; c.fillRect(0, 0, 960, 540);
  const fl = typeof worldScreenY === 'function' ? worldScreenY(wrFloor(480)) : 470;
  const W = G.roomDef.w * TILE, prog = player ? Math.max(0, Math.min(1, (player.x + player.w / 2) / W)) : 0.5;
  if (far) {
    const h = 600, w = far.naturalWidth * h / far.naturalHeight;
    c.drawImage(far, 480 - w / 2 - (prog - 0.5) * 60, fl - h * 0.86, w, h);
  }
  if (mid) {
    const h = 520, w = mid.naturalWidth * h / mid.naturalHeight;
    c.drawImage(mid, 480 - w / 2 - (prog - 0.5) * 150, fl - h * 0.93, w, h);
  }
  return true;
}
// the empty chairs of the rows behind hers and the stores: behind the play plane (before the tiles)
const WR_BACK = [['wrProp_chair', 120, 96, 0.6], ['wrProp_coil', 230, 36, 0.66], ['wrProp_chair2', 790, 92, 0.6], ['wrProp_crate', 895, 42, 0.7]];
function wrDrawBack(c2) {
  for (const [k, x, h, br] of WR_BACK) {
    const im = wrImg(k); if (!im) continue;
    const w = h * im.naturalWidth / im.naturalHeight, base = wrFloor(x) + 6;
    c2.save(); try { c2.filter = 'brightness(' + br + ')'; } catch (e) {}
    c2.drawImage(im, x - w / 2, base - h, w, h);
    c2.restore();
  }
  // the roof's own edging, hung along the ceiling across the hall
  const roof = wrImg('wrRoof');
  if (roof) {
    const h = 84, w = roof.naturalWidth * h / roof.naturalHeight, W = G.roomDef.w * TILE;
    for (let x = -40, n = 0; x < W + 40; x += w - 2, n++) {
      if (n % 2) { c2.save(); c2.translate(x + w, TILE - 30); c2.scale(-1, 1); c2.drawImage(roof, 0, 0, w, h); c2.restore(); }
      else c2.drawImage(roof, x, TILE - 30, w, h);
    }
  }
}
// THE CRADLE in its state (dark, its gauge green, its cables let go), crossfaded from the last
const WR_CRADLE = { dark: 'wrCradleDark', full: 'wrCradleFull', released: 'wrCradleReleased' };
function wrCradleState() { return G.wrCr || (G.save && G.save.flags && G.save.flags.woke ? 'released' : 'dark'); }
function wrDrawCradle(c2, alpha) {
  const C = WR.cr, tl = wrCr([0, 0]), w = C.W * C.s, h = C.H * C.s;
  const now = wrCradleState();
  if (G.wrCrShown !== now) { G.wrCrFrom = G.wrCrShown || now; G.wrCrShown = now; G.wrCrT = 0; }
  G.wrCrT = Math.min(1, (G.wrCrT || 0) + 1 / 20);
  const from = wrImg(WR_CRADLE[G.wrCrFrom]), to = wrImg(WR_CRADLE[now]) || from;
  if (!to) return;
  c2.save();
  if (from && from !== to && G.wrCrT < 1) { c2.globalAlpha = alpha; c2.drawImage(from, tl.x, tl.y, w, h); c2.globalAlpha = alpha * G.wrCrT; }
  else c2.globalAlpha = alpha;
  c2.drawImage(to, tl.x, tl.y, w, h);
  c2.restore();
}
// the Cradle, its gauge, the bulb: in the cast's plane, after the tiles (in the dark the HUD pass draws
// them over the black, wrDrawHud)
function wrDrawMid(c2) {
  if (!wrHere()) return;
  wrDrawCradle(c2, 1);
  if (!(G.wake && G.wake.wr)) {
    const L = wrBulbBox(), bim = wrImg('wrBulb');
    if (bim) { const cw = bim.naturalWidth / 8; c2.drawImage(bim, 7 * cw, 0, cw, bim.naturalHeight, L.x, L.y, L.w, L.h); }
  } else if (wrDark() <= 0) wrDrawFxRoom(c2);
}
// THE DOOR IN THE BACKGROUND on the road (W2) she comes out of: the Sleep Storage's hatch from outside
function wrDoorBox() {
  const D = WR.door, w = D.h * 340 / 356, x = D.x - w * D.mouth, sill = wrFloor(D.x + 30) - 2;
  return { x, y: sill - D.h * D.sill, w, h: D.h, mx: D.x };
}
// which of its cells: shut until she comes, opening as she comes out, and open after
function wrDoorCell() {
  const W = G.wake, D = WR.door;
  if (W && W.wr && W.ph === 'emerge') return Math.max(0, Math.min(7, Math.floor((W.pt - D.open[0]) / (D.open[1] - D.open[0]) * 8)));
  return G.save && G.save.flags && G.save.flags.woke ? 7 : 0;
}
function wrDrawDoor(c2) {
  if (!wrOn() || G.roomId !== WR.door.room) return;
  const d = wrDoorBox(), im = wrImg('wrDoorOut'); if (!im) return;
  const cw = im.naturalWidth / 8;
  c2.save(); try { c2.filter = 'brightness(' + WR.door.dim + ')'; } catch (e) {}
  c2.drawImage(im, wrDoorCell() * cw, 0, cw, im.naturalHeight, d.x, d.y, d.w, d.h);
  c2.restore();
}
// the dark, the effects that light it, and the question (HUD pass, screen space)
function wrDrawHud() {
  const W = G.wake;
  if (!W || !W.wr || G.state !== 'PLAY') return;
  const dk = wrDark();
  if (dk > 0) {
    c.save(); c.globalAlpha = dk; c.fillStyle = '#000'; c.fillRect(0, 0, 960, 540); c.restore();
  }
  if (!W.ready && G.roomId === WR_ROOM) {
    c.save(); c.globalAlpha = 0.55 + 0.25 * Math.sin(performance.now() / 300);
    c.font = '600 14px "Segoe UI", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#9fb9c4';
    c.fillText((typeof t === 'function' ? t('wr_loading') : 'Loading') + '  ' + (WR.have || 0) + ' / ' + WR_NEED.length, 480, 300);
    c.restore();
    return;
  }
  if (G.roomId === WR_ROOM && W.ph !== 'out') {
    // over the dark, in the world's own projection: the bulb and the surge, and the Cradle as its own
    // gauge lights it, with her asleep in it — the only things the dark lets through
    const z = typeof worldZoom === 'function' ? worldZoom() : 1;
    c.save();
    c.translate(480 - (cam.x + 480) * z, 270 - (cam.y + 270) * z); c.scale(z, z);
    if (dk > 0.02 && W.t >= WR.at.lit) {
      // (lit by the bulb while it burns, then by its own gauge)
      const byBulb = W.t < WR.at.bulb + 0.3 ? 0.55 : 0, byGauge = W.t >= WR.at.power ? Math.min(1, (W.t - WR.at.power) / 1.2) : 0;
      const seen = Math.max(byBulb, byGauge) * WR.dimSeen * dk;
      wrDrawCradle(c, seen);
      const sc = wrSceneCell(), at = sc && wrSceneAt(sc);
      if (at) { c.globalAlpha = seen; drawStripCell(c, WR_KEYS[sc.k], sc.i, 8, at.x, at.base, WR_DH(), false); c.globalAlpha = 1; }
    }
    if (dk > 0) wrDrawFxRoom(c);
    c.restore();
  }
  if (!wrAsk()) return;
  // THE QUESTION: her own control's picture (js/glyphs.js) and one word
  const px = typeof worldScreenX === 'function' ? worldScreenX(player.x + player.w / 2) : 480;
  const word = t(wrAskWord()), gid = typeof promptGlyph === 'function' ? promptGlyph('INT') : null;
  const y = 448, size = 46;
  c.save();
  c.font = '700 26px "Segoe UI", Tahoma, sans-serif';
  const tw = c.measureText(word).width, w = size + 12 + tw, x0 = 480 - w / 2;
  const drew = typeof drawPromptGlyph === 'function' && drawPromptGlyph(c, 'INT', x0 + size / 2, y, size);
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillText(word, x0 + size + 13, y + 2);
  c.fillStyle = '#f2efe6'; c.fillText(word, x0 + size + 12, y);
  c.restore();
  G.wrCard = { glyph: drew ? gid : null, word, ask: W.ph, px };
}

// ---- what the meadow would otherwise put in a sleep storage -------------------------------------------
(function wrWraps() {
  if (typeof drawMachineBG === 'function') {
    const bg = drawMachineBG;
    drawMachineBG = function (P, px, py) { if (wrHere() && wrImg('wrFar')) return wrDrawBG(px, py); return bg.apply(this, arguments); };
  }
  // the planes are a painting: not graded a second time (the ledger: never washed grey)
  if (typeof bgPlanePass === 'function') {
    const bp = bgPlanePass;
    bgPlanePass = function () { if (wrHere() && wrImg('wrFar')) return; return bp.apply(this, arguments); };
  }
  // its roof is its own edging (wrDrawBack), not the meadow's gantry
  if (typeof drawCeiling === 'function') {
    const dc = drawCeiling;
    drawCeiling = function () { if (wrHere()) return; return dc.apply(this, arguments); };
  }
  // no garden grows in it, and no meadow weather falls in it
  if (typeof floraPlan === 'function') {
    const fp = floraPlan;
    floraPlan = function (id) { if (id === WR_ROOM && wrOn()) return []; return fp.apply(this, arguments); };
  }
  if (typeof ceilWeather === 'function') {
    const cw = ceilWeather;
    ceilWeather = function () { if (wrHere()) return; return cw.apply(this, arguments); };
  }
  // a moth in the dark, never the meadow's butterflies
  if (typeof insectSet === 'function') {
    const is = insectSet;
    insectSet = function (id) { if (id === WR_ROOM && wrOn()) return [['moth', 1]]; return is.apply(this, arguments); };
  }
})();
