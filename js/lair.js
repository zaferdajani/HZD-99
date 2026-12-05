// ===========================================================================
// THE LION'S LAIR — NULLFANG's arena (A4), robot story.
//
// The owner, 2026-12-04 (pasted from GPT): "Use the darker distant city and the warm lair beyond the
// cave. Keep A2 as the one pre-fight appearance with the original comic and forward retreat. At A4,
// Nullfang wakes on the higher rock, lands, and starts the real fight without replaying the comic. Use
// continuous foliage cover, with only the chosen exit leaves shaking before the ambush. Move the
// existing exit under the same rock. ... Match the painted ground to the real collision surface."
//
// The art is the owner's GPT handoff (tools/k1lair-cut.py; private record CLAWBYTE-Art
// handoff/kingdom1-nullfang-lair-20261204 and handoff/stage-art-20261204). What this file does:
//
//   THE ROOM PLATE. The lair's own painting (lairPlate: the warm meadow, the raised rock, and under it
//     the gate socket with no arch painted in it) is the room's backdrop, WORLD-LOCKED: its socket's
//     walkable threshold (the path at the cave mouth) is registered on the door's world x and the
//     room's floor line, at one scale, so the painted ground the plate shows meets the collision
//     floor at the door and the painted rock is where he sleeps. The live ring stands in the socket.
//     (The far "darker city" layer is in the START HERE pack that has not arrived: BLOCKED, not drawn.)
//   THE WAKE. He is not standing on the arena floor waiting: he sleeps on the raised rock — a staged
//     support, no collision, no fighting box, no perch — wakes in eight poses (lair-wake), turns on the
//     filmed turn if she is behind him, loads and drops (lair-drop: load, push, flight, FORE paws, then
//     HIND paws, settle), and the fight starts on its own contract: the native intro roar on the
//     ground and the hand-off grace (entities.js Boss.update 'intro', BOSS_HAND_GRACE). No comic.
//     The debris at each paw's contact is the handoff's eight poses, on the ground, harmless.
//   THE THRESHOLD. The socket's right jamb, the plate's own pixels, drawn over her while she walks into
//     the mountain (the gate walk) — the handoff's lip (02) does not register on this plate.
//   THE CURTAIN is js/k2door.js's (its art and box asked of lairCurtainBox): the oblique vine curtain
//     over the entrance, torn off by his roar after the purification (k2VinesTear, unchanged).
//   THE COVER is js/nfcover.js's, with a continuous hedge band (lairHedge) laid along the floor in
//     front of where he stalks and behind her lane, and at every cover node a frond group (lairFrond)
//     rooted in the ground; only the chosen launch point's fronds bend before the ambush.
// Nothing here is drawn in code: every pixel is the handoff's art, placed and bent in bands.
// Names: `lair`/`LAIR_`/`K1LAIR` (game.js owns `LAIR`, the guardian lairs' plates).
// ===========================================================================
const K1LAIR = Object.freeze({
  room: 'A4',
  // the plate (1671 x 941 px): the threshold at the cave mouth's path, and the scale it is laid at
  // (0.75: the rock's top and the lion on it stand inside the fight's frame, under the HUD's row; the
  // room's margins past the painting are the painting mirrored at its edge)
  sock: [1440, 705], scale: 0.75,
  // where he sleeps: the rock's grass top over the socket, toward its lip (plate px, his paws' line)
  rest: [1100, 172],
  // THE ONE GATE (START HERE pack, 2026-12-05: 03 the oblique Conduits gate cutout, set in the socket as 02 shows
  // it): its scale on the plate (s, registered on 02's arch: 0.38 of its 1254 px), the foot of its steps (the
  // threshold she stands on, 03 px) laid on the plate's threshold `sock`, the tunnel's vanishing point (03 px:
  // the walk in goes toward it), and the near jamb's inner edge (03 px: the ring's left side and pillar drawn
  // again over her while she walks in)
  // (foot x 802, the middle of its steps: so the ring stands in the socket's mouth as 02 has it — 22 plate px right
  // of where 860 put it, its left cables over the socket's rock face instead of the cliff's open edge)
  // (the jamb is the pillar's inner face only, 414..520: the whole left side, drawn over everything in front of
  // it, cut the purified lion's head off where he stood beside the steps waiting for her)
  gate: Object.freeze({ s: 0.38, foot: [802, 1097], vp: [575, 607], near: 520, nearFrom: 414 }),
  // the arch's opening the curtain closes (plate px: 03's arch, 337..1121, at that scale and place)
  mouth: [1263, 1561],
  wake: 1.4,                       // s, the eight poses from asleep to standing
  turnRate: 3.85,                  // faceVis per second: the fight's own turn (Boss.update)
  load: 0.3, air: 0.72, fore: 0.13, hind: 0.15, settle: 0.26,   // the drop's beats, s
  apex: 46,                        // px the push lifts him over the rock before the fall
  near: 170, far: 560, keep: 230,  // the landing: at least near from the rock, at most far, keep off her
  wait: 0.4,                       // s after she has the room before he wakes (her controls are hers throughout)
  artWait: 2.5,                    // s the wake waits for its strips before it goes on the filmed takes
  debrisT: 0.62, debrisW: 150,     // the contact debris: its eight poses' time and world width
  line: 1.5,                       // s his line stands before the roar
});
const LAIR_KEYS = ['lairPlate', 'lairCurtain', 'lairHedge', 'lairFrond', 'nfLairWake', 'nfLairDrop', 'nfImpactDebris', 'lairGate', 'lairPerch'];
const LAIR_FX = [];          // the debris playing: { x, y, t, w, flip }

function lairOn() {
  return !(typeof isHero === 'function' && isHero()) && typeof G !== 'undefined' && G.roomId === K1LAIR.room
    && !!(G.roomDef && G.roomDef.lair);
}
function lairReady(k) { return typeof MEDIA_RAW !== 'undefined' && !!(MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); }
// ---- the plate's place in the world -------------------------------------------------------
function lairDoorX() {
  const d = typeof GATE_STORY !== 'undefined' ? GATE_STORY.A4 : null;
  return d ? G.roomDef.w * TILE * d.at : G.roomDef.w * TILE * 0.886;
}
// the threshold's ground: what the ring stands on (the lowest ground under its sill's middle third, as
// game.js drawGateDoor seats it) — the plate's painted path is laid on THIS, so the painting, the ring and
// her feet meet on one line
function lairFloorY() {
  const fl = (G.roomDef.h - 2) * TILE, x = lairDoorX();
  if (typeof groundColumnAt !== 'function') return fl;
  let low = -Infinity;
  for (const ox of [-34, 0, 34]) { const col = groundColumnAt(x + ox); if (col && col.length) low = Math.max(low, Math.min.apply(null, col)); }
  return low > -Infinity ? low : fl;
}
// plate px -> world px
function lairW(px, py) {
  const s = K1LAIR.scale;
  return [lairDoorX() + (px - K1LAIR.sock[0]) * s, lairFloorY() + (py - K1LAIR.sock[1]) * s];
}
// (the plate is the 01 painting WIDER — the owner's GPT art, 2026-12-05: its new west and top strips, tools/k1lair-cut.py
// wide_plate — and every plate px above is the 01 painting's own: the picture starts `off` px west of and above it)
function lairPlateRect() {
  const o = LAIR_ART.plate.off || [0, 0], [x0, y0] = lairW(-o[0], -o[1]), s = K1LAIR.scale;
  return { x: x0, y: y0, w: LAIR_ART.plate.w * s, h: LAIR_ART.plate.h * s };
}
// THE FIGHT'S FRAME STARTS UNDER THE ADDED SKY (owner, 2026-12-05: blue notches at the very top of the screen). The
// wide plate's top strip (the owner's 35 added rows, 57 plate px here) carries vertical streaks and blue blocks from
// its extension; the fight's frame reached 23 px into it. Held 22 px lower in the lair, its top edge sits on the
// 01 painting's own top and its foot still on the painting (tests/k1-lair.cjs J: both, at both aspects).
const LAIR_FRAME_DROP = 22;
function fightFrameDrop() { return lairOn() && lairReady('lairPlate') ? LAIR_FRAME_DROP : 0; }
// the rock he sleeps on: his paws' line, in the world
function lairRest() { return lairW(K1LAIR.rest[0], K1LAIR.rest[1]); }

// ---- THE BACKDROP: the plate, world-locked -------------------------------------------------
// drawZoneVista draws on the canvas (worldOnScreen), outside the world's transform: the plate is laid
// through the same view the world is drawn in (WORLD_VIEW's scale about the frame's centre, then the
// camera), so the socket stays on the door and the floor at every zoom the fight's frame takes.
function lairDrawPlate() {
  if (!lairOn() || !lairReady('lairPlate')) return false;
  const im = (typeof bgLift === 'function' && bgLift('lairPlate', MEDIA_RAW.lairPlate, 1)) || MEDIA_RAW.lairPlate;
  const R = lairPlateRect(), k = (typeof WORLD_VIEW !== 'undefined' && WORLD_VIEW.k) || 1;
  c.save();
  c.translate(480, 270); c.scale(k, k); c.translate(-480, -270);
  c.translate(-camSX(), -camSY());
  // THE PAINTING COVERS THE ROOM, ONCE (owner, 2026-12-05: "the wider backdrop: no mirroring, no second sun or
  // cart wheel"): the wide plate reaches past the room's west edge and over the top of the fight's frame at every
  // camera limit (tests/k1-lair.cjs J) — nothing is mirrored and nothing is stretched
  c.drawImage(im, R.x, R.y, R.w, R.h);
  c.restore();
  G._vista = null; G._vistaRoom = G.roomId; G._vistaPainted = G.roomId; G._vistaOwn = G.roomId;
  return true;
}

// ---- THE PAINTED GROUND IS THE FLOOR ---------------------------------------------------------
// (owner's ledger: "instead of these green lines"): the plate paints the lair's ground — the near grass,
// the stone lip of the meadow — so the room's own ground body and its grass crest are not drawn over it.
// The plate is laid again below its threshold line, in the world, after the tile layer: the same pixels as
// the backdrop above that line, so there is no seam; the bodies stand on it (their feet on the collision
// surface, which runs within a few px of the painted line: roll 0.32 — still a swell of 10+ px, the ledger: never straight ground — tests/k1-lair.cjs B).

function lairDrawGround(c2) {
  if (!lairOn() || !lairReady('lairPlate')) return false;
  const R = lairPlateRect(), top = lairFloorY() - 2;
  c2.save();
  c2.beginPath(); c2.rect(R.x, top, R.w, R.h * 2);
  // ...and over the room's closing frame column at the east end: the plate's own rock runs on past the
  // socket there, where the tile layer drew a straight wall with a lit edge down the whole height
  // (the ledger: "No 90-degree elevation or walls")
  const wx = ((G.roomDef && G.roomDef.w) || 44) * TILE - TILE - 6;
  c2.rect(wx, R.y, R.x + R.w - wx, R.h);
  c2.clip();
  c2.drawImage(MEDIA_RAW.lairPlate, R.x, R.y, R.w, R.h);
  c2.restore();
  return true;
}
// ---- THE ONE GATE, IN THE ROCK UNDER HIS PERCH ------------------------------------------------
// (START HERE pack, 2026-12-05: "Raise the same right-edge rock shelf; put the single gate inside its foot
// directly under the platform ... An elliptical oblique opening, thick near jamb, darker then farther
// interior, hard threshold grounded in the arena") The gate is 03's cutout, set in the plate's socket where 02
// shows it: the foot of its steps on the room's threshold line at the door's x, at one scale with the plate.
// It is the door's picture in place of the ring (game.js drawGateDoor): no ring, no field, nothing drawn in
// code. Its own boulder is matted off (tools/k1lair-cut.py gate_matte): only the metal ring, its steps and its
// tunnel are drawn, so the socket's rock in the plate under it frames it and comes over its outer edge — the
// gate cut into his rock, not a boulder ring stood on the meadow (review, 2026-12-05). Its metal takes the
// plate's warm light (a multiply of the lair's own wash, cached once) — light placed on the art, never paint.
let LAIR_GATE_LIT = null;
function lairGateImg() {
  const im = typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW.lairGate;
  if (!im || !im.naturalWidth) return null;
  if (LAIR_GATE_LIT && LAIR_GATE_LIT.src === im) return LAIR_GATE_LIT.cv;
  const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = LAIR_GATE_TINT.k;
  x.fillStyle = 'rgb(' + LAIR_GATE_TINT.rgb.join(',') + ')';
  x.fillRect(0, 0, cv.width, cv.height);
  // (multiply leaves the transparency as it was: the art's own alpha, put back)
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(im, 0, 0);
  LAIR_GATE_LIT = { src: im, cv };
  return cv;
}
const LAIR_GATE_TINT = Object.freeze({ rgb: [255, 214, 178], k: 0.55 });
// the gate's rect in the world (its full 1254 px cutout, at the shipped scale)
function lairGateRect() {
  const G0 = K1LAIR.gate, s = G0.s;
  const [x0, y0] = lairW(K1LAIR.sock[0] - G0.foot[0] * s, K1LAIR.sock[1] - G0.foot[1] * s);
  const w = 1254 * s * K1LAIR.scale;
  return { x: x0, y: y0, w, h: w, k: w / 1254 };
}
function lairDrawGate(c2) {
  if (!lairOn()) return false;
  const im = lairGateImg(); if (!im) return false;
  const R = lairGateRect();
  c2.drawImage(im, R.x, R.y, R.w, R.h);
  if (G.ringGates) { G.ringGates.n++; (G.ringGates.at || (G.ringGates.at = [])).push({ to: 'A14', key: 'lairGate', x: R.x, y: R.y, w: R.w, h: R.h, buried: false, goal: false }); }
  return true;
}
// the arch's opening in the world (03 px 337..1121 across, 157 its crown, 1097 the foot of the steps): what the
// curtain closes
function lairGateArch() {
  const R = lairGateRect();
  return { x0: R.x + 337 * R.k, y0: R.y + 157 * R.k, w: (1121 - 337) * R.k, h: (1097 - 157) * R.k };
}
// the walk in goes toward the tunnel's vanishing point (GATE_STORY.A4.depth is read from here)
function lairGateDepth() {
  const G0 = K1LAIR.gate, k = G0.s * K1LAIR.scale;
  return [Math.round((G0.vp[0] - G0.foot[0]) * k), Math.round((G0.vp[1] - G0.foot[1]) * k)];
}
// THE NEAR JAMB: the ring's own left side and pillar, drawn again over her while she walks in — the
// same pixels as the gate, so nothing changes but that she goes behind the rock
function lairDrawJamb(c2) {
  if (!lairOn()) return;
  const im = lairGateImg(); if (!im) return;
  const R = lairGateRect(), n = K1LAIR.gate.near, n0 = K1LAIR.gate.nearFrom || 0, q = im.width / 1254;
  c2.drawImage(im, n0 * q, 0, (n - n0) * q, im.height, R.x + n0 * R.k, R.y, (n - n0) * R.k, R.h);
}
// the curtain's box over the mouth (js/k2door.js asks it), its foot on the threshold
function lairCurtainBox(gy) {
  if (!lairOn()) return null;
  const C = LAIR_ART.curtain, s = K1LAIR.scale;
  const [x0] = lairW(K1LAIR.mouth[0], 0), [x1] = lairW(K1LAIR.mouth[1], 0);
  const w = (x1 - x0) * 1.22, h = w * C.h / C.w;
  return { x0: (x0 + x1) / 2 - w / 2, y0: gy - h + 10, w, h };
}

// ---- THE WAKE ON THE ROCK ------------------------------------------------------------------
// (marked here, as the room loads; set on the rock by his first step — so whatever takes him over
// between the load and that step, a harness or a warp, finds him where the room spawned him)
function lairStart(b) {
  b.lair = { on: true, ph: 'rest', t: 0, room: 0, wait: 0, cell: 0, key: 'nfLairWake', air: false, placed: false, home: { x: b.x, y: b.y } };
}
function lairPlace(b) {
  const [rx, ry] = lairRest();
  b.x = rx - b.w / 2; b.y = ry - b.h; b.vx = 0; b.vy = 0;
  b.face = b.faceVis = -1;                       // asleep facing the way she comes in
  b.st = 'dorm'; b.lair.placed = true;
}
function lairActive(b) {
  if (!(b && b.lair && b.lair.on && b.kind === 'glitch')) return false;
  // anything that puts him in another state (a harness, a warp, the fight's own code) ends the staging:
  // on the rock he is 'dorm', from the wake to the settle 'intro', and nothing else
  // — and if that leaves him standing on the painted rock (which holds nothing up but the staging), he is
  // put back where the room spawned him, on the arena's floor (never in play: only a takeover does this)
  if (b.st !== (b.lair.ph === 'rest' ? 'dorm' : 'intro') || b.dead || b.purified) {
    const onRock = b.lair.placed && Math.abs(b.y + b.h - lairRest()[1]) < 2;
    b.lair.on = false; b.lair.air = false;
    if (onRock && !b.dead && b.lair.home) { b.x = b.lair.home.x; b.y = b.lair.home.y; b.vx = b.vy = 0; }
    return false;
  }
  return true;
}
// the ground under a point: the collision surface (the heightfield's top)
function lairGround(x) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  return gc && gc.length ? Math.min.apply(null, gc) : lairFloorY();
}
// where he comes down: toward her, never on her, near..far from the rock, inside the arena
function lairLanding(b, dir) {
  const pcx = player.x + player.w / 2, x0 = b.cx();
  const dx = Math.abs(pcx - x0);
  let run = clamp(dx - K1LAIR.keep, K1LAIR.near, K1LAIR.far);
  // she is under the rock: he comes down past her, not on her (and turns to her on the ground, filmed)
  if (dx - K1LAIR.keep < K1LAIR.near && dx < K1LAIR.near + 80) run = Math.min(K1LAIR.far, dx + K1LAIR.keep * 0.8);
  const W = G.roomDef.w * TILE, m = 3 * TILE + b.w / 2;
  return clamp(x0 + dir * run, m, W - m);
}
function lairDebris(x, y, w, flip) {
  if (LAIR_FX.length > 6) LAIR_FX.shift();
  LAIR_FX.push({ x, y, t: 0, w, flip: !!flip, room: G.roomId });
}
function lairStep(b, dt) {
  const L = b.lair;
  if (!L.placed) lairPlace(b);
  b.anim += dt; b.hurtT -= dt;
  if (typeof beastMotionBegin === 'function') beastMotionBegin(b);
  L.t += dt;
  const pcx = player ? player.x + player.w / 2 : b.cx();
  if (L.ph === 'rest') {
    // he sleeps until she has the room: the dark hold of the chamber is over, nothing else staged
    const free = G.state === 'PLAY' && !G.bossEntry && !G.dialog && !G.cut && !G.gateWalk && !G.trans && player && !player.dead;
    if (free) L.room += dt;
    const arts = lairReady('nfLairWake') && lairReady('nfLairDrop');
    if (L.room >= K1LAIR.wait && (arts || L.room >= K1LAIR.wait + K1LAIR.artWait)) {
      L.ph = 'wake'; L.t = 0; L.film = !arts;
      b.st = 'intro'; b.t = 9; b.roared = false;      // (not hittable, not a blow: Boss.update's own wake state; his roar is on the ground)
      if (typeof setMusic === 'function') setMusic('boss_' + b.kind);
      if (G.save && G.save.flags && G.save.flags.nfMeet) {
        G.toast(t('nf_rematch'));
        if (typeof brMark === 'function') brMark('rematch', G.roomId);
      }
    }
  } else if (L.ph === 'wake') {
    L.cell = Math.min(7, Math.floor(L.t / K1LAIR.wake * 8));
    if (L.t >= K1LAIR.wake) {
      L.dir = Math.sign(pcx - b.cx()) || -1;
      L.ph = L.dir === (Math.sign(b.faceVis) || -1) ? 'load' : 'turn'; L.t = 0;
      b.face = L.dir;
    }
  } else if (L.ph === 'turn') {
    // the filmed turn, on the spot: the face changes before anything moves
    const fv = b.faceVis == null ? -L.dir : b.faceVis;
    b.faceVis = fv + clamp(L.dir - fv, -dt * K1LAIR.turnRate, dt * K1LAIR.turnRate);
    if (Math.abs(b.faceVis - L.dir) <= 0.02) { b.faceVis = L.dir; L.ph = 'load'; L.t = 0; }
  } else if (L.ph === 'load') {
    b.face = b.faceVis = L.dir;
    L.cell = Math.min(1, Math.floor(L.t / K1LAIR.load * 2));
    if (L.t >= K1LAIR.load) {
      L.ph = 'air'; L.t = 0; L.air = true;
      L.x0 = b.cx(); L.y0 = b.y + b.h;
      L.x1 = lairLanding(b, L.dir); L.y1 = lairGround(L.x1);
      if (typeof beastSound === 'function') beastSound('leap');
    }
  } else if (L.ph === 'air') {
    // a true arc: up off the rock and down onto the floor, forward at an even pace with the nose
    const u = clamp(L.t / K1LAIR.air, 0, 1);
    const x = L.x0 + (L.x1 - L.x0) * u;
    const y = L.y0 + (L.y1 - L.y0) * u * u - K1LAIR.apex * 4 * u * (1 - u) * (1 - u);
    const ox = b.cx(), oy = b.y + b.h;
    b.x = x - b.w / 2; b.y = y - b.h;
    b.vx = (b.cx() - ox) / Math.max(dt, 1e-4); b.vy = (b.y + b.h - oy) / Math.max(dt, 1e-4);
    L.cell = 2 + Math.min(2, Math.floor(u * 3));
    if (u >= 1) {
      // FORE PAWS DOWN on the floor she stands on, then the hind
      b.y = lairGround(b.cx()) - b.h; b.vx = 0; b.vy = 0; L.air = false;
      L.ph = 'fore'; L.t = 0; L.cell = 5;
      const sk = (b.h * 2.35 / BEAST_H) * BEAST_STRIP_PX, cl = LAIR_ART.moves.drop.cells[5];
      const fx = b.cx() + (cl ? cl.fore : -90) * sk * (L.dir < 0 ? 1 : -1);
      lairDebris(fx, lairGround(fx), K1LAIR.debrisW, L.dir > 0);
      if (typeof beastSound === 'function') beastSound('land');
      if (typeof padRumble === 'function') padRumble(0.7, 0.5, 260);
      cam.shake = Math.max(cam.shake, 4);
    }
  } else if (L.ph === 'fore') {
    b.y = lairGround(b.cx()) - b.h;
    if (L.t >= K1LAIR.fore) {
      L.ph = 'hind'; L.t = 0; L.cell = 6;
      const sk = (b.h * 2.35 / BEAST_H) * BEAST_STRIP_PX, cl = LAIR_ART.moves.drop.cells[6];
      const hx = b.cx() + (cl ? cl.hind : 90) * sk * (L.dir < 0 ? 1 : -1);
      lairDebris(hx, lairGround(hx), K1LAIR.debrisW * 0.7, L.dir > 0);
      if (typeof beastSound === 'function') beastSound('step');
    }
  } else if (L.ph === 'hind') {
    b.y = lairGround(b.cx()) - b.h;
    if (L.t >= K1LAIR.hind) { L.ph = 'settle'; L.t = 0; L.cell = 7; }
  } else if (L.ph === 'settle') {
    b.y = lairGround(b.cx()) - b.h;
    if (L.t >= K1LAIR.settle) {
      // THE FIGHT, ON ITS OWN CONTRACT: the native wake's last beat — the roar on the ground that holds
      // her (playerAwe), then idle with the hand-off grace (Boss.update 'intro'). No comic, no retreat.
      // ...and before the roar, his one line (START HERE reference "03 LINE, THEN ROAR": "I've been waiting
      // for you."): one short caption, no comic, in her language; the roar waits K1LAIR.line for it
      L.on = false; L.ph = 'done';
      b.st = 'intro'; b.t = 1.0 + K1LAIR.line; b.roared = false;
      if (typeof G.toast === 'function' && typeof t === 'function') G.toast(t('nf_lair_line'));
      // (still facing the way he came down: if she is behind him now the fight turns him on the filmed
      // turn, never a one-frame flip)
      b.face = Math.sign(pcx - b.cx()) || L.dir; b.faceVis = L.dir;
      G.lairWoke = (G.lairWoke || 0) + 1;
    }
  }
  if (typeof beastMotionEnd === 'function') beastMotionEnd(b, dt);
}
// what beast.js draws for him while the lair holds him: { key, cell, cells, dy } or null
function lairStripOf(b) {
  if (!lairActive(b)) return null;
  const L = b.lair;
  if (L.ph === 'turn') return null;                       // the filmed turn (beastTurnState)
  const wake = L.ph === 'rest' || L.ph === 'wake';
  const key = wake ? 'nfLairWake' : 'nfLairDrop';
  if (!lairReady(key)) return { fallback: true };
  return { key, cell: L.ph === 'rest' ? 0 : L.cell, cells: 8, dy: LAIR_ART.padb };
}
function lairBeastDraw(c2, b) {
  const S = lairStripOf(b);
  if (!S) return false;
  if (S.fallback) {
    // his filmed takes stand in until the lair's strips land: standing on the rock, then the pounce's
    // flight the way he faces — never a backwards slide
    const L = b.lair;
    if (L.ph === 'air') return drawStripCell(c2, 'beastStudioLeap', 11 + Math.min(12, Math.floor(clamp(L.t / K1LAIR.air, 0, 0.999) * 13)), 30,
      -BEAST_STRIP.pounce.ax * BEAST_STRIP_PX, 0, 256 * BEAST_STRIP_PX, false, beastLook(b));
    return drawStripCell(c2, 'beastStudioIdle', 0, 24, -BEAST_STRIP.idle.ax * BEAST_STRIP_PX, 0, 256 * BEAST_STRIP_PX, false, beastLook(b));
  }
  const px = BEAST_STRIP_PX, h = LAIR_ART.ch * px;
  const drew = drawStripCell(c2, S.key, S.cell, S.cells, 0, S.dy * px, h, false, beastLook(b));
  b._stripPose = drew ? { key: S.key, cell: S.cell, cells: S.cells, height: h, ox: 0 } : null;
  return drew;
}
// (the smear, the ground seat and the shadow on the curve are the fight's; on the rock and in the drop
// he is placed, not simulated)
function lairPlaced(b) { return lairActive(b); }

// ---- THE DEBRIS AT HIS PAWS ---------------------------------------------------------------
function lairDrawDebris(c2, dt) {
  if (!LAIR_FX.length || G.artProbe || !lairReady('nfImpactDebris')) return;
  const D = LAIR_ART.debris, im = MEDIA_RAW.nfImpactDebris;
  for (let i = LAIR_FX.length - 1; i >= 0; i--) {
    const f = LAIR_FX[i];
    if (f.room !== G.roomId) { LAIR_FX.splice(i, 1); continue; }
    f.t += dt;
    const k = f.t / K1LAIR.debrisT;
    if (k >= 1) { LAIR_FX.splice(i, 1); continue; }
    // (sliced by proportion, never by the full sheet's pixels: the low tier is a quarter of it)
    const cell = Math.min(7, Math.floor(k * 8)), h = f.w * D.ch / D.cw, cw = im.naturalWidth / 8, ch = im.naturalHeight;
    c2.save(); c2.translate(f.x, f.y + 3); if (f.flip) c2.scale(-1, 1);
    c2.drawImage(im, cell * cw, 0, cw, ch, -f.w * D.cx / D.cw, -h, f.w, h);
    c2.restore();
  }
}

// ---- THE CONTINUOUS COVER AND THE FRONDS (drawn by js/nfcover.js) ---------------------------
// ONE MASS (owner, 2026-12-05: "one continuous broad-leaf hedge ... keep all six hiding spots"): the owner's GPT
// strip (A4_Continuous_Broadleaf_Hedge.png, its foliage 2048 x 277 on one straight stem line), laid ONCE along the
// arena floor from the west wall to short of the threshold — never tiled, never mirrored, never stretched: one
// scale for both axes, the band's length over the strip's width (1200 / 2048: 162 px tall). At 122 px tall (the
// old band) the strip is only 902 px long and would have to repeat to reach the door, so it is not. Its foot
// follows the floor column by column (sunk `sink` px into the painted grass), baked once into a canvas; the frame
// draws that canvas in bands, the crown carried by one slow air. Its small end leaves are tapers, not hiding places.
const LAIR_HEDGE = { len: 1200, sink: 16, col: 4, bands: 8 };
Object.defineProperty(LAIR_HEDGE, 'h', { get() { return LAIR_ART.hedge ? Math.round(this.len * LAIR_ART.hedge.h / LAIR_ART.hedge.w) : 122; } });
let LAIR_HEDGE_BAND = null;
// the band's world span: it ends 110 px short of the door (the gate's own rock stands in front of its end)
function lairHedgeSpan() { const x1 = lairDoorX() - 110; return [x1 - LAIR_HEDGE.len, x1]; }
// the drawn foot of the band at a world x (the floor under it, sunk)
function lairHedgeFoot(x) { return lairGround(x) + LAIR_HEDGE.sink; }
function lairHedgeBand() {
  const im = typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW.lairHedge;
  if (!lairOn() || !LAIR_ART.hedge || !im || !im.naturalWidth) return null;
  const surf = typeof surfRoom !== 'undefined' ? surfRoom : 0, B0 = LAIR_HEDGE_BAND;
  if (B0 && B0.g === G.roomDef && B0.surf === surf && B0.src === im) return B0;
  const [x0, x1] = lairHedgeSpan(), L = x1 - x0, H = LAIR_HEDGE.h, step = LAIR_HEDGE.col;
  let top = 1e9, bot = -1e9;
  for (let x = x0; x <= x1; x += step) { const f = lairHedgeFoot(x); top = Math.min(top, f - H); bot = Math.max(bot, f); }
  top = Math.floor(top) - 2; bot = Math.ceil(bot) + 2;
  // (the cache holds the strip at its own resolution: 2048 px over the band's 1200)
  const ck = Math.max(1, im.naturalWidth / L);
  const cv = document.createElement('canvas'); cv.width = Math.ceil(L * ck); cv.height = Math.ceil((bot - top) * ck);
  const x = cv.getContext('2d'), iw = im.naturalWidth, ih = im.naturalHeight;
  for (let wx = x0; wx < x1; wx += step) {
    const w = Math.min(step, x1 - wx), sx = (wx - x0) / L * iw, sw = w / L * iw, f = lairHedgeFoot(wx + w / 2);
    x.drawImage(im, sx, 0, Math.min(sw + 0.5, iw - sx), ih, (wx - x0) * ck, (f - H - top) * ck, (w + 0.25) * ck, H * ck);
  }
  return (LAIR_HEDGE_BAND = { g: G.roomDef, surf, src: im, cv, x0, x1, top, bot, ck });
}
// the band as spans of the one strip, for the passes that draw only a stretch of it (js/nfcover.js: in front of
// him only round where he hides); they abut, and together they are the whole band
function lairHedgeTiles() {
  if (!lairOn() || !LAIR_ART.hedge) return [];
  const [x0, x1] = lairHedgeSpan(), n = 12, w = (x1 - x0) / n, out = [];
  for (let i = 0; i < n; i++) {
    const cx = x0 + (i + 0.5) * w;
    let gy = -1e9; for (let q = -0.4; q <= 0.4001; q += 0.1) gy = Math.max(gy, lairGround(cx + q * w));
    out.push({ x: cx, w, h: LAIR_HEDGE.h, gy: gy + LAIR_HEDGE.sink });
  }
  return out;
}
// one stretch of the band (a span from lairHedgeTiles): the baked strip in bands from its foot, the crown carried by
// a slow air that is the same along the whole band (no ripple travelling between spans, no crack between them)
function lairDrawHedge(c2, T, t) {
  const B = lairHedgeBand(); if (!B) return;
  const xa = Math.max(B.x0, T.x - T.w / 2), xb = Math.min(B.x1, T.x + T.w / 2); if (xb <= xa) return;
  const n = LAIR_HEDGE.bands, Hc = B.cv.height, bh = (B.bot - B.top) / n, sh = Hc / n;
  const air = Math.sin(t * 0.6) * 1.6;
  for (let i = 0; i < n; i++) {
    const u = 1 - (i + 0.5) / n;
    c2.drawImage(B.cv, (xa - B.x0) * B.ck, i * sh, (xb - xa) * B.ck, sh, xa + air * u * u, B.top + i * bh, xb - xa, bh + 0.6);
  }
}
// THE FRONDS: three to a cover node, rooted in the ground in front of its clump, of different widths
// and leans; still but for the air — and at the launch point he chose, bent hard along their length
// for the whole tell (js/nullfang-duel.js lurkwarn), harder as it builds
const LAIR_FROND = [[-0.18, 0.95, 1, 0], [0.04, 0.78, -1, 0.7], [0.2, 0.62, 1, 1.9]];   // [x of the clump's width, size, mirror, phase]
function lairDrawFronds(c2, cl, tell, t) {
  const im = MEDIA_RAW.lairFrond; if (!im || !im.naturalWidth || !LAIR_ART.frond) return;
  const F = LAIR_ART.frond, n = 10, iw = im.naturalWidth, ih = im.naturalHeight, sh = ih / n;
  const rootU = 0.77;                                       // the brass foot's x in the plate (its root)
  for (const [ox, sz, m, ph] of LAIR_FROND) {
    const H = cl.h * 0.42 * sz, W = H * F.w / F.h, bh = H / n;
    const rx = cl.x + ox * cl.w * (cl.flip ? -1 : 1), ry = cl.gy + 4;
    c2.save(); c2.translate(rx, ry); c2.scale(m, 1);
    for (let i = 0; i < n; i++) {
      const u = 1 - (i + 0.5) / n;                          // 0 at the root, 1 at the tips
      let off = Math.sin(t * 0.8 + ph + cl.ph) * 1.2 * u * u;
      if (tell > 0) off += Math.sin(t * 26 - u * 2.2 + ph) * 15 * tell * Math.pow(u, 1.3);
      c2.drawImage(im, 0, i * sh, iw, sh + 0.5, -W * rootU + off, -H + i * bh, W, bh + 0.8);
    }
    c2.restore();
  }
}

// ---- WIRING -------------------------------------------------------------------------------
(function lairInstall() {
  if (typeof Boss === 'undefined' || Boss.prototype.__lair) return;
  Boss.prototype.__lair = true;
  const U = Boss.prototype.update;
  const update = function (dt) { if (lairActive(this)) return lairStep(this, dt); return U.call(this, dt); };
  update.toString = () => U.toString() + '\n' + lairStep.toString();
  Boss.prototype.update = update;
})();
// a freshly spawned lion in the lair sleeps on the rock; the lair's art is asked for a room early
(function lairRoomHook() {
  if (typeof loadRoom !== 'function') return;
  const L0 = loadRoom;
  loadRoom = function (id, ...rest) {
    const out = L0.call(this, id, ...rest);
    try {
      LAIR_FX.length = 0;
      if (typeof mediaFetch === 'function' && !(typeof isHero === 'function' && isHero()) && (id === 'A3' || id === K1LAIR.room)) {
        for (const k of LAIR_KEYS) mediaFetch(k, id === K1LAIR.room ? 1 : 0);
        // (the palm ledges' own art with it: until it lands the room draws its decks as bare teal
        // planks, which the wake beat caught over the hedge)
        if (typeof PLAT_OBJ !== 'undefined' && PLAT_OBJ.A && PLAT_OBJ.A.key) mediaFetch(PLAT_OBJ.A.key, id === K1LAIR.room ? 1 : 0);
      }
      if (lairOn() && G.boss && G.boss.kind === 'glitch' && !G.boss.dead && G.boss.st === 'dorm' && !G.boss.lair) lairStart(G.boss);
    } catch (e) { console.error(e); }
    return out;
  };
})();
// THE PAINTING IS NOT GRADED AGAIN (as the spider cave's, js/spider-cave.js): the far-plane pass takes
// the warm lair's colour and sits it down into the meadow's teal murk (the ledger: never washed grey)
(function lairGradeHook() {
  if (typeof bgPlanePass !== 'function') return;     // (BG_DESAT is game.js's, not yet declared here: not asked)
  const bp = bgPlanePass;
  bgPlanePass = function () {
    if (!(lairOn() && G._vistaOwn === G.roomId && lairReady('lairPlate'))) return bp.apply(this, arguments);
  };
})();
// THE WARM LAIR (owner, 2026-12-04: "the warm lair beyond the cave"): the meadow's light is dead daylight,
// teal, multiplied over the whole frame; in the lair the light is the painting's own sunset, warm
const LAIR_LIGHT = Object.freeze({ wash: [255, 214, 172], k: 0.1, from: 0.18 });
(function lairLightHook() {
  if (typeof lightPass !== 'function') return;
  const lp = lightPass;
  lightPass = function () {
    if (!(lairOn() && lairReady('lairPlate')) || typeof ZONE_LIGHT === 'undefined') return lp.apply(this, arguments);
    const L0 = ZONE_LIGHT.A; ZONE_LIGHT.A = LAIR_LIGHT;
    try { return lp.apply(this, arguments); } finally { ZONE_LIGHT.A = L0; }
  };
})();
(function lairGroundHook() {
  if (typeof drawInteriorFloor === 'function') {
    const F0 = drawInteriorFloor;
    // ...and the hedge band ON it: its foot in the painted grass, over the tile layer's own top (drawn before the tiles,
    // the rolled collision top showed as a strip under its foot wherever it stood above the painting's level line)
    drawInteriorFloor = function () { const r = F0.apply(this, arguments); try { if (lairDrawGround(c)) { for (const T of lairHedgeTiles()) lairDrawHedge(c, T, NFC.t); lairDrawPerches(c); } } catch (e) { console.error(e); } return r; };
  }
  // ...and no grass crest over it (the fringe band and the bending grass are the room's own drawing of a
  // ground the plate has already painted)
  if (typeof drawFringe === 'function') {
    const D0 = drawFringe;
    drawFringe = function () { if (lairOn() && lairReady('lairPlate')) return; return D0.apply(this, arguments); };
  }
  // ...nor the meadow's scattered flora: his lair is the plate's own grass and the one low hedge
  // band (owner, 2026-12-04: "remove the banana clumps"; the references show nothing else growing
  // on the floor), and the flora's yellow fern tufts stood in front of the hedge as a second row
  if (typeof drawFlora === 'function') {
    const F1 = drawFlora;
    drawFlora = function () { if (lairOn() && lairReady('lairPlate')) return; return F1.apply(this, arguments); };
  }
})();
// THE GRADE OVER THE LAIR (owner, 2026-12-04: "fix those four" — the frames were darker and cooler
// than his references). The screen's scan overlay carries a second vignette, 42% black at the
// corners, on top of the cinematic vignette before it: two dark frames round one picture. Over the
// lair the scanlines stay and the second vignette goes; measured in tests/k1-lair.cjs (G).
let LAIR_SCAN = null;
// ...and no flat night veil over his painting (owner, 2026-12-05: the meadow read greyer than his picture). The
// world's veil (game.js WORLD_VEIL, 6% of near-black over the whole view) is atmosphere for rooms built of tiles;
// the lair is lit by its own painted sunset, and the veil only took light out of it.
(function lairVeilHook() {
  if (typeof drawWorldFrame !== 'function') return;     // (WORLD_VEIL is game.js's, declared after this file: read only at draw time)
  const W0 = drawWorldFrame;
  drawWorldFrame = function () {
    if (!(lairOn() && lairReady('lairPlate'))) return W0.apply(this, arguments);
    const v = WORLD_VEIL; WORLD_VEIL = 0;
    try { return W0.apply(this, arguments); } finally { WORLD_VEIL = v; }
  };
})();
(function lairScanHook() {
  if (typeof scanOverlay !== 'function') return;
  const S0 = scanOverlay;
  scanOverlay = function () {
    if (!(lairOn() && lairReady('lairPlate'))) return S0.apply(this, arguments);
    if (!LAIR_SCAN) {
      LAIR_SCAN = document.createElement('canvas'); LAIR_SCAN.width = 960; LAIR_SCAN.height = 540;
      const s2 = LAIR_SCAN.getContext('2d');
      s2.fillStyle = 'rgba(0,0,0,0.05)';
      for (let y = 0; y < 540; y += 4) s2.fillRect(0, y, 960, 1);
    }
    c.drawImage(LAIR_SCAN, 0, 0);
  };
})();
(function lairVistaHook() {
  if (typeof drawZoneVista !== 'function') return;
  const V0 = drawZoneVista;
  drawZoneVista = function (P, zone, px, py) {
    if (lairDrawPlate()) { if (typeof drawGateDoors === 'function') drawGateDoors(P, 0); return true; }
    return V0.call(this, P, zone, px, py);
  };
})();
// the near rock in front of her only while she walks in under it — in the same light as the room behind it: the
// walk dims the world as she leaves it (game.js drawGateWalk's last fill), and the jamb, drawn after that fill,
// dims with it (it stood lit over the black at the end of the walk)
(function lairWalkHook() {
  if (typeof drawGateWalk !== 'function') return;
  const W0 = drawGateWalk;
  drawGateWalk = function (...a) {
    const out = W0.apply(this, a);
    try {
      const g = G.gateWalk;
      if (g && lairOn() && g.def === (typeof GATE_STORY !== 'undefined' && GATE_STORY.A4) && lairReady('lairPlate')) {
        const k = g.align >= 1 && typeof gateWalkDur === 'function' ? Math.max(0, Math.min(1, (g.t || 0) / gateWalkDur(g))) : 0;
        const wd = Math.max(0, Math.min(1, (k - 0.62) / 0.38)), dim = wd * wd * (3 - 2 * wd) * 0.97;
        c.save(); c.translate(-camSX(), -camSY());
        if (dim > 0) { if (typeof c.filter === 'string') c.filter = 'brightness(' + (1 - dim).toFixed(3) + ')'; else c.globalAlpha = 1 - dim; }
        lairDrawJamb(c);
        c.restore();
      }
    } catch (e) { console.error(e); }
    return out;
  };
})();
// THE PERCHES ARE ROCK (owner, 2026-12-05: "keep the perch collisions, but paint over the silver palm ledges so they
// read as natural rock or roots"). Each ledge he dives from is the owner's GPT perch (A4_Natural_Rooted_Rock_Perch.png:
// one pillar of mossy stone with roots round it, its level grass line measured by tools/k1lair-cut.py): the grass
// line laid on the deck's walkable top (the line her feet stand on), its width on the deck's standable span, the
// rest of the rock and its roots below it down into the painted floor. It replaces the code-shaped stem entirely:
// nothing of the perch is drawn in code, and while its picture loads nothing stands in for it. The collision is the
// room's, unchanged; the roots and the overhang are picture, not ground.
// IN FRONT OF THE HEDGE: the perch stands in the arena he fights in, the hedge behind her lane — and at the one strip's
// height (162 px) the band drawn after the floor hid the whole 128-px pillar, leaving him standing on air. So the
// room's bake draws nothing for a perch (its slab is still cleared there, platObjFinish), and the perches are drawn
// with the painted floor, after the hedge (lairDrawPerches, the floor hook below).
const LAIR_PERCH_SET = Object.freeze({ rock: 1, lairPerch: 1 });
let LAIR_PERCH_RUNS = null;
// the perches of the room: each deck run, its stand line (the curve's over it, as platObjFinish lays a deck) and width
function lairPerchRuns() {
  const surf = typeof surfRoom !== 'undefined' ? surfRoom : 0;
  if (LAIR_PERCH_RUNS && LAIR_PERCH_RUNS.g === G.roomDef && LAIR_PERCH_RUNS.surf === surf) return LAIR_PERCH_RUNS.list;
  const g = G.grid, out = [];
  if (g && g[0]) for (let ty = 0; ty < g.length; ty++) {
    let tx = 0;
    while (tx < g[0].length) {
      if (g[ty][tx] !== '=') { tx++; continue; }
      let e = tx; while (e + 1 < g[0].length && g[ty][e + 1] === '=') e++;
      const X = tx * TILE, RW = (e - tx + 1) * TILE, Y = ty * TILE;
      let ys = [];
      if (typeof groundColumnAt === 'function') for (let px = X + 6; px < X + RW; px += 12) { const gc = groundColumnAt(px); if (gc) ys.push(Math.min(gc[0], gc[1])); }
      ys = ys.filter(v => v > Y - 20 && v <= Y + 2).sort((a, b) => a - b);
      out.push({ X, Y: ys.length ? ys[ys.length >> 1] : Y, RW, ty });
      tx = e + 1;
    }
  }
  LAIR_PERCH_RUNS = { g: G.roomDef, surf, list: out };
  return out;
}
function lairDrawPerches(c2) {
  if (!lairOn()) return 0;
  if (typeof mediaFetch === 'function') mediaFetch('lairPerch');
  if (!lairReady('lairPerch')) return 0;
  const im = MEDIA_IMG.lairPerch || MEDIA_RAW.lairPerch;
  let n = 0;
  for (const r of lairPerchRuns()) { const q = lairPerchRect(r.X, r.Y, r.RW); if (q) { c2.drawImage(im, q.x, q.y, q.w, q.h); n++; } }
  return n;
}
// where the picture of a perch goes for a deck run (X, its stand line Y, its width RW): { x, y, w, h, k }
function lairPerchRect(X, Y, RW) {
  const P = LAIR_ART.perch; if (!P) return null;
  const k = RW / (P.lineX[1] - P.lineX[0]);
  return { x: X - P.lineX[0] * k, y: Y - P.line * k, w: P.w * k, h: P.h * k, k };
}
(function lairPerchHook() {
  if (typeof platObjSet === 'function') {
    const P0 = platObjSet;
    platObjSet = function () { if (lairOn()) return LAIR_PERCH_SET; return P0.apply(this, arguments); };
  }
  if (typeof drawPlatObj === 'function') {
    const D0 = drawPlatObj;
    // (the bake draws nothing for a perch: it is drawn with the floor, in front of the hedge)
    drawPlatObj = function (p2, S) { if (S !== LAIR_PERCH_SET) return D0.apply(this, arguments); };
  }
})();
// ---- THE APPROACH: A3, FROM THE DARK CITY INTO THE LAIR ------------------------------------------
// (START HERE pack, 2026-12-05, 06 "dark-city to bright-lair approach: same laid-out path with updated distant
// city palette; no new trigger"; owner, 2026-12-05: "include the grey A3 approach in the visual pass") The far
// plane of the kingdom is the gloom city (01, ZONE_VISTA.A); at A3's east end, where she walks out of the city
// into the lion's quarter, the passage painting stands world-locked: its cave on the room's last stretch, the
// warm lair beyond it at the seam into A4, its own floor line on the room's floor. Its west edge thins into
// the city behind it (a fade of its own pixels, cached once). Drawn with the far plane (the backdrop's
// grade over both). Backdrop only: no collider, no trigger, the route is the room's.
const A3_PASSAGE = Object.freeze({
  room: 'A3', scale: 0.6,
  reveal: [1130, 627],     // 06 px: where the cave opens onto the bright lair, on its painted floor line
  at: 1600,                // world x of that point in A3 (the seam into A4 is at 1664)
  fade: 300,               // 06 px over which its west edge thins into the city
});
let A3_PASSAGE_CV = null;
function a3PassageOn() {
  return !(typeof isHero === 'function' && isHero()) && typeof G !== 'undefined' && G.roomId === A3_PASSAGE.room;
}
function a3PassageImg() {
  const im = typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW.a3Passage;
  if (!im || !im.naturalWidth) return null;
  if (A3_PASSAGE_CV && A3_PASSAGE_CV.src === im) return A3_PASSAGE_CV.cv;
  const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0);
  // (over the whole picture: destination-in clears whatever the fill does not cover)
  const g = x.createLinearGradient(0, 0, cv.width, 0), f = A3_PASSAGE.fade / cv.width;
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(f, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
  A3_PASSAGE_CV = { src: im, cv };
  return cv;
}
function a3DrawPassage(px, py) {
  if (!a3PassageOn()) return false;
  const im = a3PassageImg(); if (!im) return false;
  const s = A3_PASSAGE.scale, fl = (G.roomDef.h - 2) * TILE;
  const x0 = A3_PASSAGE.at - A3_PASSAGE.reveal[0] * s, y0 = fl - A3_PASSAGE.reveal[1] * s;
  const k = (typeof WORLD_VIEW !== 'undefined' && WORLD_VIEW.k) || 1;
  c.save();
  c.translate(480, 270); c.scale(k, k); c.translate(-480, -270);
  c.translate(-Math.round(px), -Math.round(py));
  c.drawImage(im, x0, y0, im.width * s, im.height * s);
  c.restore();
  return true;
}
(function a3PassageHook() {
  if (typeof drawZoneVista !== 'function') return;
  const V0 = drawZoneVista;
  drawZoneVista = function (P, zone, px, py) {
    const out = V0.call(this, P, zone, px, py);
    try {
      if (a3PassageOn()) {
        if (typeof mediaFetch === 'function') mediaFetch('a3Passage');
        a3DrawPassage(px == null ? camSX() : px, py == null ? camSY() : py);
      }
    } catch (e) { console.error(e); }
    return out;
  };
})();
