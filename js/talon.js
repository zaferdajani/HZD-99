// TALONHOST, THE ROBOT PEREGRINE (owner, 2026-12-07: "it needs a whole new artwork for the game, for the play, for
// the fights, for everything ... it was so bad and so basic"). The old body was a heraldic eagle seen from the
// front, hung on a ceiling cable (js/eagle.js). This draws the owner's ChatGPT sheets of 2026-12-09
// (docs/handoff/talonhost_gpt, cut by tools/talon-cut.py into TH_ART): a peregrine seen side-on, every beat of the
// fight its own drawn motion — the power-flight wingbeat while it hunts, the volley, the slanting swoop, THE STOOP
// (the climb, the turn-over, the fold into a teardrop, the dive, the talons thrown forward), the carry and the
// throw, the talons stuck in the floor, the mantle on the ground, the break, the fall and the purification.
//
// Nothing is drawn by code: only which cell, where, and which way it faces. A body on the ground stands ON the
// ground (shadowGroundY under it), never at its collider's foot in the air; a body in the air hangs from its centre
// of mass. The machine (js/entities.js case 'brood') is unchanged by this file.

const TH = {
  K: 0.9,                          // strip px -> world px (standing ~180 px tall, wings ~230-300 across)
  flap: 10,                        // the power-flight wingbeat, frames a second (8-frame loop)
  flapLow: 7,                      // labouring low after a move
  turn: 5,                         // how fast it comes round (faceVis units a second)
  fea: 40,                         // the thrown feather blade's drawn length (Proj.reach for it: 13 + r 7)
};
const TH_MOVES = ['idle', 'walk', 'run', 'air', 'awake', 'atk1', 'atk2', 'atk3', 'special1', 'bind', 'stuck', 'hide', 'hurt', 'end'];
if (typeof MEDIA_SRC !== 'undefined' && typeof TH_ART !== 'undefined') {
  for (const m of TH_MOVES) MEDIA_SRC.images['th_' + m] = TH_ART.moves[m].file;
  MEDIA_SRC.images.th_feather = TH_ART.feather.file;
}
function thReady(key) { return typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[key] && MEDIA_RAW[key].naturalWidth; }
function thFetchAll() { if (typeof mediaFetch === 'function') { for (const m of TH_MOVES) mediaFetch('th_' + m); mediaFetch('th_feather'); } }
const thLoop = (t, fps, n) => Math.floor(t * fps) % n;
const thAt = (u, a, b) => a + Math.max(0, Math.min(b - a, Math.floor(Math.max(0, Math.min(0.999, u)) * (b - a + 1))));

// WHICH CELL: [move, cell, grounded]. `grounded` puts its feet on the ground under it; otherwise the cell's centre
// of mass rides the collider's centre.
function thPose(b) {
  const t = b.anim || 0, p2 = b.phase === 2 ? 1 : 0, st = b.st;
  const T = b._th || (b._th = {});
  if (T.st !== st) { T.st = st; T.t0 = t; T.tIn = b.t; }
  const since = t - T.t0;
  const prog = (dur) => dur > 0 ? Math.max(0, Math.min(1, since / dur)) : 1;
  if (G.purification && G.purification.b === b) {
    // held down under the raised-sword ritual while the infected optic goes dark
    return ['end', 2 + (Math.floor((G.purification.clock || 0) * 1.5) % 3), 1];
  }
  // THE PURIFIED FALCON AT HOME (game.js PET_HOMES: it lives on in the aerie): standing, breathing, looking about —
  // its idle sheet, with the Eye's red gone to the calm blue of its other eye (thPure)
  if (b.dead && b.purified && b.deathFinale && !(b.deathAnimT > 0)) return ['idle', thLoop(t, 4, 8), 1, 'pure'];
  if (b.dead) {
    // (deathAnimT runs 1.6 -> 0 from the last blow)
    const u = 1 - Math.max(0, Math.min(1, (b.deathAnimT || 0) / 1.6));
    if (b.purified) return ['end', thAt(u, 5, 7), 1];
    return ['end', thAt(u, 1, 3), 1];
  }
  switch (st) {
    case 'dorm': return ['awake', 0, 1];
    case 'intro': return ['awake', thAt(prog(T.tIn || 2), 0, 7), 1];
    case 'volley': {
      // spreads and draws its wings back like a bow, then SNAPS them forward: the blades leave on the snap
      if (T.fired !== b.fired) { T.fired = b.fired; T.fireAt = t; }
      if (!b.fired) return ['atk1', thAt(prog(p2 ? 0.55 : 0.8), 0, 3), 0];
      return ['atk1', thAt((t - T.fireAt) / 0.5, 4, 7), 0];
    }
    case 'swoopwarn': return ['atk2', thAt(prog(0.55), 0, 1), 0];
    case 'swoop': return ['atk2', thAt(Math.min(1, b.t || 0), 2, 7), 0];
    case 'stoopclimb': {
      const lock = TALON_STOOP.lock[p2];
      if (b.t != null && b.t < lock) return ['atk3', thAt(1 - b.t / lock, 4, 8), 0];   // over the top, folding
      return ['atk3', thLoop(since, 9, 4), 0];                                            // the climb's deep strokes
    }
    case 'stoop': return ['atk3', 9 + thLoop(since, 9, 3), 0];                          // the teardrop, dropping
    case 'bind': {
      const lift = TALON_STOOP.lift;
      if (since < 0.1) return ['atk3', 13 + thAt(since / 0.1, 0, 2), 0];                 // the talons thrown forward
      if (b.t != null && b.t < 0.22) return ['bind', thAt(1 - b.t / 0.22, 5, 7), 0];   // the throw
      return ['bind', 1 + thLoop(since, 8, 4), 0];                                        // the heavy carry
    }
    case 'stoopland': return ['stuck', thAt(prog(T.tIn || TALON_STOOP.stuck[p2]), 0, 7), 1];
    case 'rest': {
      // spent: down out of the air, wings braking, onto the ground
      const gy = thGround(b), low = gy != null && gy - (b.y + b.h) < 70;
      return low ? ['air', thAt(prog(0.5), 4, 7), 0] : ['walk', thLoop(since, 6, 8), 0];
    }
    case 'restlow': {
      // on the ground, mantled, breathing, watching her; then the crouch and the jump before it rises
      if (since < 0.3) return ['hide', thAt(since / 0.3, 0, 2), 1];
      if (b.t != null && b.t < 0.35) return ['air', thAt(1 - b.t / 0.35, 0, 1), 1];
      return ['hide', 2 + thLoop(since, 4, 6), 1];
    }
    case 'cfcrash': return ['hurt', thAt(prog(0.5), 0, 2), 0];
    case 'cffloor': case 'daze': {
      // the break: down on its chest, wings sprawled, the eye flickering; then it struggles up
      const dur = T.tIn || 1.7;
      if (b.t != null && b.t < 0.45) return ['hurt', thAt(1 - b.t / 0.45, 5, 7), 1];
      if (since < 0.35) return ['hurt', thAt(since / 0.35, 2, 3), 1];
      return ['hurt', 3 + thLoop(since, 3, 2), 1];
    }
    case 'broodcall': return ['special1', thAt(prog(T.tIn || 1.6), 0, 7), 0];
    case 'rise': {
      const gy = thGround(b), low = gy != null && gy - (b.y + b.h) < 40;
      if (low && since < 0.3) return ['air', thAt(since / 0.3, 1, 3), 0];               // the jump and the big downstroke
      return ['run', thLoop(since, TH.flap, 8), 0];
    }
    case 'recover': return ['run', thLoop(since, TH.flapLow, 8), 0];
    default: return ['run', thLoop(t, TH.flap, 8), 0];                                     // hunting: the wingbeat
  }
}
// the ground under it (null: none within reach)
function thGround(b) {
  if (typeof shadowGroundY !== 'function') return G.roomDef ? (G.roomDef.h - 2) * TILE : null;
  // (looked for from a little above its feet: a body set down a few px into the deck — the purified falcon at home is —
  // would otherwise find the tile row under the deck)
  const gy = shadowGroundY({ x: b.x, y: b.y - 12, w: b.w, h: b.h }, 412);
  return gy == null || !Number.isFinite(gy) ? null : gy;
}
// WHICH WAY IT FACES: the way it flies when it is flying fast, otherwise at her; it comes round over a few frames
// (the wings-up frame of its wingbeat while it turns, its narrowest silhouette, never a flat mirror)
function thFace(b, dt) {
  const T = b._th || (b._th = {});
  let want = T.face || -1;
  const vx = b.vx || 0;
  if (b.st === 'stoop' || b.st === 'bind' || b.st === 'stoopland') want = T.face || -1;
  else if (Math.abs(vx) > 80 && /^(swoop|recover|rise|idle|rest)$/.test(b.st)) want = Math.sign(vx);
  else if (typeof player !== 'undefined' && player) want = Math.sign(player.x + player.w / 2 - (b.x + b.w / 2)) || want;
  T.face = want;
  if (T.fv == null) T.fv = want;
  T.fv += Math.max(-TH.turn * dt, Math.min(TH.turn * dt, want - T.fv));
  return T.fv;
}

function drawTalon(c, b) {
  if (typeof TH_ART === 'undefined') return false;
  thFetchAll();
  if (!thReady('th_run')) return false;
  const T = b._th || (b._th = {});
  const now = b.anim || 0, dt = T.last == null ? 0 : Math.max(0, Math.min(0.1, now - T.last)); T.last = now;
  let [mv, cell, grounded, pure] = thPose(b);
  const fv = thFace(b, dt);
  let key = 'th_' + mv;
  if (!thReady(key)) { key = 'th_run'; mv = 'run'; cell = thLoop(now, TH.flap, 8); grounded = 0; }
  // coming round in the air: the wingbeat's wings-up frame, narrowing through the turn
  const turning = Math.abs(fv) < 0.7;
  if (turning && !grounded && /^(run|walk)$/.test(mv)) cell = 0;
  const A = TH_ART, M = A.moves[mv], C = M.cells[Math.max(0, Math.min(M.n - 1, cell))];
  // The delivered sheets carry red infection light. TALONHOST is a guardian,
  // so the shared authority requires purple while infected and blue once
  // purified. Recolour only those hot red pixels at runtime; the source art,
  // anatomy, alpha and every non-infection pixel remain untouched.
  const raw = MEDIA_RAW[key];
  const infected = typeof infEyeClass === 'function' && infEyeClass(b) === 'purple';
  const im = pure ? thPure(raw) : (infected ? thInfected(raw) : raw), cw = (im.naturalWidth || im.width) / M.n, ch = im.naturalHeight || im.height, k = TH.K;
  const cx = b.x + b.w / 2;
  let rx, ry;
  if (grounded) {
    const gy = thGround(b);
    rx = cx; ry = gy != null ? gy : b.y + b.h;
    // the fall after the last blow: from where it was hit down onto the ground
    if (!b.dead) T.fallFrom = null;
    else if (!b.purified) {
      if (T.fallFrom == null) T.fallFrom = b.y + b.h;
      const u = Math.min(1, (1 - Math.max(0, Math.min(1, (b.deathAnimT || 0) / 1.6))) / 0.3);
      ry = T.fallFrom + (ry - T.fallFrom) * u * u;
    }
  } else {
    // the centre of mass on the collider's centre
    rx = cx - (fv > 0 ? -C.com[0] : C.com[0]) * k;
    ry = b.y + b.h / 2 - C.com[1] * k;
  }
  c.save();
  if (b.fade != null && b.fade < 1) c.globalAlpha *= Math.max(0, b.fade);
  c.translate(rx, ry);
  // the dive's slant on the swoop: it tips along its own path a little
  if (mv === 'atk2' && b.st === 'swoop') c.rotate(Math.max(-0.3, Math.min(0.3, Math.atan2(b.vy || 0, Math.abs(b.vx || 1)) * 0.35)) * (fv > 0 ? 1 : -1));
  const sx = (fv > 0 ? -1 : 1) * Math.max(0.35, Math.abs(fv));
  c.scale(sx, 1);
  c.drawImage(im, cell * cw, 0, cw, ch, -A.ax * k, -A.ay * k, A.cw * k, A.ch * k);
  if (!pure && typeof infEyeArt === 'function')
    infEyeArt(c, key, cell, -A.ax * k, -A.ay * k, A.cw * k, A.ch * k);
  c.restore();
  T.drawn = { key, cell, x: rx, y: ry, flip: fv > 0, grounded: !!grounded };
  if (typeof G !== 'undefined') G.lastStrip = key + ':' + cell;
  return true;
}

// PURIFIED: the infection's red (its eye, the cracks down its neck) turned to the calm blue its far eye already has —
// the light the owner's sheet gives it once purified (sheet.end, frames 5-8), on the sheets that move
const TH_PURE = new Map();
const TH_INFECTED = new Map();
function thInfected(im) {
  if (!im || !im.naturalWidth) return im;
  if (TH_INFECTED.has(im)) return TH_INFECTED.get(im);
  let out = im;
  try {
    const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
    const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const id = x.getImageData(0, 0, cv.width, cv.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (d[i + 3] && r > 110 && r > g * 1.7 && r > b * 1.6) {
        const v = r / 255;
        d[i] = 155 * v + 20; d[i + 1] = 62 * v + 10; d[i + 2] = 255 * v;
      }
    }
    x.putImageData(id, 0, 0);
    cv.naturalWidth = cv.width; cv.naturalHeight = cv.height;
    out = cv;
  } catch (e) { out = im; }
  TH_INFECTED.set(im, out);
  return out;
}
function thPure(im) {
  if (!im || !im.naturalWidth) return im;
  if (TH_PURE.has(im)) return TH_PURE.get(im);
  let out = im;
  try {
    const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
    const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const id = x.getImageData(0, 0, cv.width, cv.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (d[i + 3] && r > 110 && r > g * 1.7 && r > b * 1.6) {
        const v = r / 255;
        d[i] = 70 * v + 20; d[i + 1] = 165 * v + 30; d[i + 2] = 235 * v + 20;
      }
    }
    x.putImageData(id, 0, 0);
    cv.naturalWidth = cv.width; cv.naturalHeight = cv.height;
    out = cv;
  } catch (e) { out = im; }
  TH_PURE.set(im, out);
  return out;
}

// ITS THROWN FEATHER BLADE: the sheet's own blade, point first along its flight (no glow round it)
function drawFeather(c, pr) {
  if (typeof TH_ART === 'undefined') return false;
  if (typeof mediaFetch === 'function') mediaFetch('th_feather');
  if (!thReady('th_feather')) return false;
  const F = TH_ART.feather, im = MEDIA_RAW.th_feather, side = im.naturalHeight, s = TH.fea / F.len;
  c.save();
  c.translate(pr.x, pr.y);
  c.rotate(Math.atan2(pr.vy, pr.vx) + Math.PI);      // frame 0 points LEFT
  c.drawImage(im, 0, 0, side, side, -side * s / 2, -side * s / 2, side * s, side * s);
  c.restore();
  return true;
}
