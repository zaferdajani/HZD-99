// ===========================================================================
// THE PIRANHAS — schools that live in the swamp's water (owner, 2026-11-30:
// "...a watery challenge or passage or chapter in the kingdom that has
// piranha, fish inside water, so if you fall down, you get hit").
//
// A machine piranha is an enemy KIND of its own (PIR_KIND), not a row in
// EKIND: it never leaves the water, has no ground to walk and no body to wall
// her, so the Enemy class's legs, walls and purification have nothing to do.
// It lives in a SCHOOL bound to one span of water (js/drowned.js DC_WATER):
// the Outfall under Bilge's raft (SW1) and the drowned canal (SW6, SW7). The
// wallow (SW3) has none: that water is MIREJAW's fight.
//
//   IT SEES HER SHADOW. A school that sees her over its water (in range, the
//     line from the surface to her clear of rock: js/sight.js sightClear)
//     follows her along the surface, just under it, as dark shapes.
//   THE TELL: A FIN. When she is in the air LOW over its water (her jump's top
//     under PIR.low over the surface), the fish under her rises until its
//     dorsal fin cuts the surface — a V of ripples and a flick of water
//     (pir_fin) — for PIR.tell (0.42 s, zone B's floor of 0.4).
//   THE LEAP. Then it comes out at where she will be, jaws open, on a
//     ballistic arc, and falls back into its own water. It goes only at a body
//     in the AIR within its reach (PIR.reach over the surface): if she landed
//     on something it holds its fin up and circles under her (a held tell: the
//     next low hop draws it at once), and a HIGH jump is out of its reach, so
//     a high jump is always safe. Its jaws hurt; its body does not.
//   SHE CAN STRIKE IT IN THE AIR: any blow of her blade that meets a leaping
//     fish breaks it (js/drowned.js wraps rubbleHit). It drops scrap into the
//     water and another rises from the deep a few seconds later.
//   IF SHE FALLS IN, the school SWARMS: every fish rushes her legs and bites —
//     one core a bite, paced by her own flinch window (Player.hurt's iT, 1.3 s),
//     the first one a beat after she goes in. She can jump out at any moment
//     (js/drowned.js: in the water she can always jump), and if she has not,
//     the water gives her back to the bank: falling in costs one to three
//     cores, never a life on its own.
//
// HEARD: real teeth and real water (tools/piranha-audio.py, CC0 recordings
// archived in assets/source/audio/swamp/ and /fight/), through FIGHT_VOICE:
// pir_fin (the tell, a flick that rises), pir_leap, pir_back, pir_bite (three
// bites, never the same twice running), pir_chatter (the school round her,
// low-passed), and a machine coming apart (edie) when she breaks one.
//
// DRAWN IN CODE, AS A STAND-IN until fired art lands (pirPaint): a real
// piranha's deep, short body and blunt head, the UNDERBITE with its row of
// teeth, the forked tail, the red belly — in riveted machine plate, the
// infection's red eye. ART HOOK: horizontal strips in
// assets/characters/swamp/water/ named piranha_swim, piranha_leap and
// piranha_bite (.webp, square cells, facing right, the body filling the cell's
// middle) are drawn in its place, cell by the clock, the moment they are on
// disk (build.cjs -> window.SWAMP_WATER_ART, js/drowned.js dcArt).
// ===========================================================================

const PIR_KIND = { len: 72, hgt: 44, hp: 1, sight: 440, look: 0.2, memory: 2.2 };
const PIR_DRAW = 1.12;   // pirPaint is authored 64 px long: drawn at PIR_KIND.len
const PIR = {
  roamV: 70, trackV: 200, frenzyV: 520,
  low: 120,        // px over the surface: her feet under this, in the air, draw a fin
  reach: 150,      // px over the surface the jaws reach at the top of a leap
  tell: 0.42,      // s of fin before a leap (TELL_SWIPE's neighbourhood; zone B's floor is 0.4)
  hold: 1.1,       // s a fin stays up waiting for her next low hop
  rise: 0.32,      // s from the surface to her
  gF: 1900,        // the leap's gravity
  cd: [1.3, 2.3],  // s between one school's leaps
  down: 0.6,       // s it lies deep after a leap (it cannot come again at once)
  bite: 0.42,      // s between one fish's snaps round her legs
  first: 0.22,     // s after she goes in before a bite can land
  respawn: 6.5,    // s before a broken fish is replaced from the deep
};
// the takes' loudest 100 ms (tools/piranha-audio.py) — levels set off the measurement
const PIR_RMS = { pr_bite1: 0.161, pr_bite2: 0.166, pr_bite3: 0.169, pr_fin: 0.173, pr_leap: 0.154, pr_back: 0.168, pr_chatter: 0.144 };
function pirTake(k, m, rate, end) { const t = [k, Math.min(1.05, 0.14 / (PIR_RMS[k] || 0.16) * (m || 1)), rate || 1]; if (end) t.push(end); return t; }
const PIR_VOICE = {
  pir_fin: [pirTake('pr_fin', 0.95, 1, 1.18)],          // the tell: a flick that rises
  pir_leap: [pirTake('pr_leap', 1.15)],
  pir_back: [pirTake('pr_back', 0.85)],
  pir_bite: [pirTake('pr_bite1', 1.25), pirTake('pr_bite2', 1.25), pirTake('pr_bite3', 1.25)],
  pir_chatter: [pirTake('pr_chatter', 0.7, 1.05)],
};
(function pirVoiceInstall() {
  if (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.audio)
    for (const k in PIR_RMS) if (!MEDIA_SRC.audio[k]) MEDIA_SRC.audio[k] = 'assets/sfx/swamp/' + k + '.ogg';
  if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, PIR_VOICE);
})();
const PIRS = { room: null, grid: null, schools: [], t: 0 };

function pirOwns(id) { return typeof dcOwns === 'function' && dcOwns(id); }
// the schools of the room, one per span, built when the room's water is
function pirSchools() {
  if (!(typeof dcSpans === 'function')) return [];
  const spans = dcSpans();
  if (PIRS.room === G.roomId && PIRS.grid === G.grid && PIRS.spans === spans) return PIRS.schools;
  PIRS.room = G.roomId; PIRS.grid = G.grid; PIRS.spans = spans; PIRS.schools = [];
  for (const s of spans) {
    const sc = { s, fish: [], aware: 0, lookT: 0, lostT: 0, cd: 0.8, chatT: 0, respawn: [], k: s.shallow ? 0.72 : 1 };
    const deep = pirDeepRange(s, sc.k);
    for (let i = 0; i < s.fish; i++) {
      const hx = deep[0] + (deep[1] - deep[0]) * (i + 0.5) / s.fish;
      sc.fish.push(pirNew(sc, hx, i));
    }
    PIRS.schools.push(sc);
  }
  return PIRS.schools;
}
function pirNew(sc, x, i) {
  const [y0, y1] = pirDepthBand(sc, x);
  return { sc, x, y: (y0 + y1) / 2, vx: 0, vy: 0, face: i % 2 ? -1 : 1, st: 'roam', t: 0, ord: i, home: x,
    ph: i * 1.7, mouth: 0, biteT: 0, ang: 0, spin: 0, alpha: 1, bit: false };
}
// where a fish's body fits, in x: the columns deep enough to hold it
function pirDeepRange(s, k) {
  const need = s.shallow ? 4 : PIR_KIND.hgt * (k || 1) * 0.9;
  let a = -1, b = -1;
  for (let i = 0; i < s.cols.length; i++) if (s.cols[i] >= need) { if (a < 0) a = i; b = i; }
  if (a < 0) return [s.X0 + 20, s.X1 - 20];
  return [(s.x0 + a) * TILE + 18, (s.x0 + b + 1) * TILE - 18];
}
function pirColOk(s, x, k) {
  const need = s.shallow ? 4 : PIR_KIND.hgt * (k || 1) * 0.9;
  return typeof dcDepth === 'function' && dcDepth(s, x) >= need;
}
// and in y: under the line, over the bed (the Outfall is shallow: its fish
// swim in what is drawn of it, down to the room's foot)
function pirDepthBand(sc, x) {
  const s = sc.s, h = PIR_KIND.hgt * sc.k;
  const top = s.surf + h * 0.5 + 5;
  const bed = s.shallow ? s.bottom - 6 : s.surf + dcDepth(s, x);
  return [top, Math.max(top, bed - h * 0.5 - 4)];
}

// ---- seeing her ------------------------------------------------------------
function pirSees(sc, p) {
  const s = sc.s, cx = p.x + p.w / 2, cy = p.y + p.h / 2, feet = p.y + p.h;
  if (cx < s.X0 - 48 || cx > s.X1 + 48) return false;
  if (feet < s.surf - 9 * TILE || feet > s.surf + 60) return false;
  let near = Infinity, nf = null;
  for (const f of sc.fish) if (f.st !== 'dead') { const d = Math.abs(f.x - cx); if (d < near) { near = d; nf = f; } }
  if (!nf || near > PIR_KIND.sight) return false;
  const x0 = clamp(cx, s.X0 + 4, s.X1 - 4);
  return typeof sightClear !== 'function' || sightClear(x0, s.surf - 6, cx, cy);
}
// where she will be in `T` seconds if nothing steers her: her own gravity, and
// the first ground or float under her feet ends the flight (air: false)
function pirPredict(p, T) {
  let x = p.x + p.w / 2, y = p.y + p.h, vx = p.vx, vy = p.vy;
  const dt = 1 / 60;
  for (let k = 0; k < T / dt; k++) {
    let g = vy < 0 ? 2150 : 3050;
    if (Math.abs(vy) < 150) g *= 0.55;
    vy = Math.min(vy + g * dt, 1020);
    const ny = y + vy * dt;
    x += vx * dt;
    if (vy > 0) {
      if (solidAt(Math.floor(x / TILE), Math.floor(ny / TILE))) return { x, feet: Math.floor(ny / TILE) * TILE, air: false };
      for (const pl of G.plats || []) if (x > pl.x && x < pl.x + pl.w && y <= pl.y + 2 && ny >= pl.y) return { x, feet: pl.y, air: false };
    }
    y = ny;
  }
  return { x, feet: y, air: true };
}

// ---- per frame, after her update (js/drowned.js platRide wrap) -------------
function pirStep(dt) {
  const p = player;
  if (!p || !pirOwns(G.roomId)) return;
  PIRS.t += dt;
  const I = typeof dcIn === 'function' ? dcIn() : null;
  for (const sc of pirSchools()) {
    const s = sc.s;
    sc.cd -= dt;
    // the school's eyes, a few times a second
    if ((sc.lookT -= dt) <= 0) {
      sc.lookT = PIR_KIND.look;
      if (!p.dead && pirSees(sc, p)) { sc.aware = 2; sc.lostT = PIR_KIND.memory; }
    }
    if (sc.aware && (sc.lostT -= dt) <= 0) sc.aware = 0;
    const inHere = I && I.s === s;
    const cx = p.x + p.w / 2, feet = p.y + p.h;
    // THE TELL: she is in the air, low, over this water — the fish under her shows its fin
    const busy = sc.fish.some(f => f.st === 'tell' || f.st === 'hold' || f.st === 'leap');
    const over = typeof dcWaterAt === 'function' && dcWaterAt(cx) === s;
    const hAbove = s.surf - feet;
    const apex = hAbove + (p.vy < 0 ? p.vy * p.vy / (2 * 2150) : 0);
    // how high this flight of hers goes: a LOW hop is fair game all the way
    // down, a HIGH jump never (its top is out of every fish's reach)
    if (p.on || inHere || p.dead) sc.fly = -1e9; else sc.fly = Math.max(sc.fly == null ? -1e9 : sc.fly, hAbove);
    sc.lowHop = !p.on && !inHere && Math.max(sc.fly, apex) <= PIR.low + 30;
    if (sc.aware && !busy && !inHere && sc.cd <= 0 && over && !p.on && !p.dead && !G.rescue
        && hAbove > 0 && hAbove <= PIR.low && sc.lowHop) {
      let best = null, bd = Infinity;
      for (const f of sc.fish) if (f.st === 'roam' || f.st === 'track') { const d = Math.abs(f.x - cx); if (d < bd) { bd = d; best = f; } }
      if (best) {
        best.st = 'tell'; best.t = 0;
        if (typeof sfx === 'function') sfx('pir_fin');
        if (typeof dcRing === 'function') dcRing(best.x, s.surf, false);
        if (G.save && G.save.flags && !G.save.flags.pirFins) { G.save.flags.pirFins = 1; if (typeof G.toast === 'function') G.toast(t('pir_fins')); }
      }
    }
    // the replacements rise from the deep
    for (let i = sc.respawn.length - 1; i >= 0; i--) {
      if ((sc.respawn[i] -= dt) > 0) continue;
      sc.respawn.splice(i, 1);
      const [a, b] = pirDeepRange(s, sc.k);
      const f = pirNew(sc, rnd(a, b), sc.fish.length);
      f.y = pirDepthBand(sc, f.x)[1]; f.alpha = 0;
      sc.fish.push(f);
    }
    // the school round her legs grinds its teeth
    if (inHere && (sc.chatT -= dt) <= 0) { sc.chatT = 0.75; if (typeof sfx === 'function') sfx('pir_chatter'); }
    for (const f of sc.fish) pirFishStep(f, sc, p, dt, inHere ? I : null);
    sc.fish = sc.fish.filter(f => !(f.st === 'dead' && f.t > 1.4));
  }
}
function pirFishStep(f, sc, p, dt, I) {
  const s = sc.s, k = sc.k;
  f.t += dt; f.ph += dt * (f.st === 'swarm' ? 16 : f.st === 'track' ? 9 : 5);
  f.biteT -= dt; f.mouth = Math.max(0, f.mouth - dt * 4);
  f.alpha = Math.min(1, f.alpha + dt * 1.5);
  const cx = p.x + p.w / 2, feet = p.y + p.h;
  const [dA, dB] = pirDeepRange(s, k);
  // ---- the leap: ballistic, its own water under both ends ----
  if (f.st === 'leap') {
    f.vy += PIR.gF * dt; f.x += f.vx * dt; f.y += f.vy * dt;
    f.ang = Math.atan2(f.vy, Math.abs(f.vx) + 1) * 0.8; f.face = f.vx >= 0 ? 1 : -1;
    f.mouth = f.vy < 120 ? 1 : f.mouth;
    // a roof above it turns it back down
    if (solidAt(Math.floor(f.x / TILE), Math.floor((f.y - PIR_KIND.hgt * 0.4 * k) / TILE))) f.vy = Math.max(f.vy, 60);
    // its JAWS hurt (the head end of its body), its body does not
    if (!f.bit && !p.dead && !G.rescue) {
      const jx = f.x + f.face * PIR_KIND.len * 0.32 * k, jy = f.y, r = PIR_KIND.hgt * 0.42 * k;
      if (jx + r > p.x && jx - r < p.x + p.w && jy + r > p.y && jy - r < p.y + p.h) {
        f.bit = true; f.mouth = 0;
        if (p.iT <= 0) { if (typeof sfx === 'function') sfx('pir_bite'); p.hurt(1, f.x, 'piranha.leap'); }
      }
    }
    if (f.vy > 0 && f.y >= s.surf + 2) {
      f.st = 'down'; f.t = 0; f.vy *= 0.25; f.vx *= 0.3;
      sc.cd = rnd(PIR.cd[0], PIR.cd[1]);
      if (typeof dcSplash === 'function') dcSplash(f.x, s.surf, 0.75);
      if (typeof sfx === 'function') sfx('pir_back');
    }
    return;
  }
  if (f.st === 'dead') {
    // broken in the air: it falls, turning, back into its water and goes down
    f.vy += PIR.gF * dt * (f.y > s.surf ? 0.15 : 1); f.x += f.vx * dt; f.y += f.vy * dt; f.spin += dt * 9;
    if (f.y > s.surf && !f.sunk) { f.sunk = true; f.vx *= 0.2; f.vy = 40; if (typeof dcSplash === 'function') dcSplash(f.x, s.surf, 0.6); }
    f.x = clamp(f.x, s.X0 + 6, s.X1 - 6);
    f.alpha = f.sunk ? Math.max(0, 1 - f.t) : 1;
    return;
  }
  // ---- under the surface: where it wants to be ----
  let tx = f.home, ty, v = PIR.roamV;
  const [y0, y1] = pirDepthBand(sc, f.x);
  if (I && f.st !== 'down') f.st = 'swarm';
  if (!I && f.st === 'swarm') f.st = 'track';
  if (f.st === 'roam' && sc.aware) f.st = 'track';
  if (f.st === 'track' && !sc.aware) f.st = 'roam';
  if (f.st === 'roam') {
    tx = f.home + Math.sin(PIRS.t * 0.45 + f.ord * 2.1) * 80;
    ty = (y0 + y1) / 2 + Math.sin(PIRS.t * 0.8 + f.ord) * (y1 - y0) * 0.35;
  } else if (f.st === 'track') {
    const n = sc.fish.length, off = (f.ord - (n - 1) / 2) * 46 + Math.sin(PIRS.t * 1.3 + f.ord) * 16;
    tx = cx + off; ty = y0 + 4 + (f.ord % 2) * 10; v = PIR.trackV;
  } else if (f.st === 'tell' || f.st === 'hold') {
    // the fin cuts the surface under where she is going
    const pr = pirPredict(p, PIR.rise);
    // (a little to one side of her shadow, circling it, so the fin is seen beside her, not under her feet)
    if (f.side == null) f.side = f.x < pr.x ? -1 : 1;
    tx = pr.x + f.side * 34 + Math.sin(f.t * 3) * 14; ty = s.surf + PIR_KIND.hgt * 0.32 * k; v = PIR.trackV * 1.2;
    // the tell has been shown: go, the moment she is in the air and will still
    // be in its reach when it arrives — at once from a held fin
    if (f.st === 'hold' || f.t >= PIR.tell) {
      // (where she lands, if a LOW hop ends on a float before it gets there:
      // it arrives as she does; a high jump is never followed down)
      const air = !p.on && !p.dead && !G.rescue && !I && (pr.air || sc.lowHop);
      const bodyY = pr.feet - p.h / 2;
      if (air && s.surf - bodyY <= PIR.reach - 12 && s.surf - bodyY > -10 && pr.x > s.X0 && pr.x < s.X1) { pirLaunch(f, sc, p, pr); return; }
      if (f.st === 'tell') { f.st = 'hold'; f.t = 0; }
      else if (f.t >= PIR.hold || !sc.aware) { f.st = 'down'; f.t = 0; f.side = null; sc.cd = rnd(PIR.cd[0], PIR.cd[1]) * 0.6; }
    }
  } else if (f.st === 'down') {
    ty = y1; tx = f.x; v = PIR.roamV;
    if (f.t > PIR.down) f.st = sc.aware ? 'track' : 'roam';
  } else if (f.st === 'swarm') {
    const off = Math.sin(PIRS.t * 5 + f.ord * 2.4) * 20 + (f.ord - 1) * 8;
    tx = cx + off; ty = clamp(feet + 2 + (f.ord % 3) * 6, y0, y1 + 10); v = PIR.frenzyV;
    // BITE: a snap at her legs, one core a bite, paced by her own flinch window
    if (Math.abs(f.x - cx) < 34 && Math.abs(f.y - feet) < 34 && f.biteT <= 0) {
      f.biteT = PIR.bite + Math.random() * 0.2; f.mouth = 1;
      if (I.t >= PIR.first && p.iT <= 0 && !p.dead && !G.rescue) {
        I.bitten = (I.bitten | 0) + 1;
        if (typeof sfx === 'function') sfx('pir_bite');
        p.hurt(1, f.x, 'piranha.bite');
        // (in the water a bite jolts her, it does not throw her out of it)
        p.vx *= 0.3; p.vy = Math.max(p.vy, -90);
        if (typeof addPart === 'function') for (let i = 0; i < 8; i++) addPart(f.x + rnd(-8, 8), f.y - 6, rnd(-60, 60), rnd(-120, -20), 0.5, i % 2 ? '#ff4a3a' : '#c8f6ff', 2.2, 300, false);
      }
    }
  }
  if (ty == null) ty = (y0 + y1) / 2;
  // steer (a fish swims: it turns with its body, it does not slide)
  tx = clamp(tx, dA, dB);
  const wx = clamp((tx - f.x) * 3.2, -v, v), wy = clamp((ty - f.y) * 3.2, -v * 0.6, v * 0.6);
  const kk = 1 - Math.exp(-(f.st === 'swarm' ? 12 : 4) * dt);
  f.vx += (wx - f.vx) * kk; f.vy += (wy - f.vy) * kk;
  let nx = f.x + f.vx * dt;
  if (!pirColOk(s, nx, k) || nx < dA || nx > dB) { nx = clamp(f.x, dA, dB); f.vx *= -0.3; }
  f.x = nx; f.y = f.y + f.vy * dt;
  // the fin comes up at once: the tell is the fish rising to the line, not drifting to it
  if (f.st === 'tell' || f.st === 'hold') { f.y += (ty - f.y) * (1 - Math.exp(-12 * dt)); f.vy = 0; }
  // never out of its water: under the line (the fin above it is the tell's only)
  const lo = f.st === 'tell' || f.st === 'hold' ? s.surf + PIR_KIND.hgt * 0.28 * k : y0;
  f.y = clamp(f.y, lo, Math.max(lo, pirDepthBand(sc, f.x)[1] + (f.st === 'swarm' ? 10 : 0)));
  if (Math.abs(f.vx) > 12) f.face = f.vx > 0 ? 1 : -1;
  f.ang = clamp(f.vy / 400, -0.35, 0.35) * f.face;
}
function pirLaunch(f, sc, p, pr) {
  const s = sc.s, T = PIR.rise;
  const x0 = f.x, y0 = s.surf + 4;
  const tx = pr.x, ty = pr.feet - p.h * 0.5;
  let vx = clamp((tx - x0) / T, -520, 520);
  const vy = (ty - y0) / T - 0.5 * PIR.gF * T;
  // it comes down in its own water: the flight's far end is kept over the span
  const tf = Math.max(0.2, -2 * vy / PIR.gF), [a, b] = pirDeepRange(s, sc.k);
  const xl = x0 + vx * tf;
  if (xl < a) vx = (a - x0) / tf; else if (xl > b) vx = (b - x0) / tf;
  f.side = null;
  f.st = 'leap'; f.t = 0; f.vx = vx; f.vy = vy; f.x = x0; f.y = y0; f.bit = false; f.mouth = 1;
  f.face = vx >= 0 ? 1 : -1;
  if (typeof sfx === 'function') sfx('pir_leap');
  if (typeof dcSplash === 'function') dcSplash(x0, s.surf, 0.9);
}
// her blade, any blow, meets a fish in the air: it breaks
function pirStrike(box) {
  let n = 0;
  for (const sc of pirSchools()) for (const f of sc.fish) {
    if (f.st !== 'leap') continue;
    const hw = PIR_KIND.len * 0.5 * sc.k, hh = PIR_KIND.hgt * 0.5 * sc.k;
    if (f.x + hw < box.x || f.x - hw > box.x + box.w || f.y + hh < box.y || f.y - hh > box.y + box.h) continue;
    pirBreak(f, sc, Math.sign(f.x - (box.x + box.w / 2)) || 1);
    n++;
  }
  return n;
}
function pirBreak(f, sc, dir) {
  f.st = 'dead'; f.t = 0; f.vx = dir * 160; f.vy = -260; f.sunk = false;
  sc.respawn.push(PIR.respawn);
  sc.cd = Math.max(sc.cd, PIR.cd[0]);
  if (typeof sfx === 'function') { sfx('edie'); sfx('hit'); }
  G.hitStop = Math.max(G.hitStop || 0, 0.06);
  if (cam) cam.shake = Math.max(cam.shake || 0, 3);
  if (typeof burst === 'function') {
    burst(f.x, f.y, 12, '#cfd8e2', 260, 0.45, 600, 2.6, false);
    burst(f.x, f.y, 6, '#ff5a3a', 200, 0.4, 500, 2.2, false);
  }
  if (player && typeof player.gainVolts === 'function') player.gainVolts(6);
  if (typeof G.dropScrap === 'function') G.dropScrap(f.x, f.y, 4);
}

// ---- drawing ----------------------------------------------------------------
// under the line: dark bodies the water lies over (js/drowned.js dcDrawWater,
// and the Outfall's own water in conduits-road.js)
function pirDrawUnder(c2, s) {
  for (const sc of pirSchools()) {
    if (sc.s !== s) continue;
    for (const f of sc.fish) {
      if (f.st === 'leap' || (f.st === 'dead' && !f.sunk)) continue;
      const depth = (f.y - s.surf) / 70;
      c2.save();
      c2.globalAlpha = f.alpha * clamp(0.92 - depth * 0.35, 0.45, 0.92);
      c2.translate(f.x, f.y); c2.rotate(f.ang + (f.st === 'dead' ? f.spin : 0));
      c2.scale(f.face * sc.k * PIR_DRAW, sc.k * PIR_DRAW);
      pirPaint(c2, f, true);
      c2.restore();
    }
  }
}
// over the line: the fin of a tell, a leaping fish, a broken one falling
function pirDrawAbove(c2) {
  for (const sc of pirSchools()) {
    const s = sc.s;
    for (const f of sc.fish) {
      if (f.st === 'tell' || f.st === 'hold') pirDrawFin(c2, f, sc);
      if (f.st === 'leap' || (f.st === 'dead' && !f.sunk)) {
        c2.save();
        c2.translate(f.x, f.y); c2.rotate(f.ang * f.face + (f.st === 'dead' ? f.spin : 0));
        c2.scale(f.face * sc.k * PIR_DRAW, sc.k * PIR_DRAW);
        pirPaint(c2, f, false);
        c2.restore();
        // the water it carries out with it
        if (f.st === 'leap' && f.vy < 0 && typeof addPart === 'function' && Math.random() < 0.6)
          addPart(f.x - f.face * 20, f.y + 8, rnd(-30, 30), rnd(-40, 40), 0.35, '#c8f8ff', 2, 900, false);
      }
    }
  }
}
// THE FIN: the dorsal fin cuts the surface, a V of ripples behind it
function pirDrawFin(c2, f, sc) {
  const s = sc.s, k = sc.k, t = PIRS.t;
  const x = f.x, y = s.surf + (typeof dcWave === 'function' ? dcWave(s, x, typeof DC !== 'undefined' ? DC.t : t) : 0);
  const rise = f.st === 'hold' ? 1 : clamp(f.t / PIR.tell, 0.35, 1);
  const H = 36 * k * rise, dir = f.face;
  c2.save();
  // the wake: two lines opening behind it
  c2.strokeStyle = 'rgba(225,255,250,0.75)'; c2.lineWidth = 1.6;
  for (const sd of [-1, 1]) {
    c2.beginPath(); c2.moveTo(x + dir * 6, y + 1);
    c2.quadraticCurveTo(x - dir * 22, y + 2 + sd * 2, x - dir * 46, y + 2 + sd * 6); c2.stroke();
  }
  // the fin: riveted plate, notched trailing edge, a little water sheeting off it
  c2.translate(x, y);
  c2.scale(dir, 1);
  c2.beginPath();
  c2.moveTo(12 * k, 1); c2.quadraticCurveTo(4 * k, -H * 0.6, -3 * k, -H); c2.lineTo(-8 * k, -H * 0.74); c2.lineTo(-13 * k, -H * 0.56); c2.lineTo(-17 * k, -H * 0.3); c2.lineTo(-22 * k, 1); c2.closePath();
  const g = c2.createLinearGradient(0, -H, 0, 2);
  g.addColorStop(0, '#6b7c8a'); g.addColorStop(0.55, '#3e4c58'); g.addColorStop(1, '#141b22');
  c2.fillStyle = g; c2.fill();
  // its leading edge painted in the warning's own amber (TELL_COL: the hue every
  // wind-up in the game wears), on the fin itself, never a glow round it
  c2.strokeStyle = typeof TELL_COL !== 'undefined' ? TELL_COL : '#ffc24a'; c2.lineWidth = 3;
  c2.beginPath(); c2.moveTo(10 * k, -1); c2.quadraticCurveTo(3 * k, -H * 0.6, -3 * k, -H + 1); c2.stroke();
  // water sheeting up its front at the line
  c2.fillStyle = 'rgba(235,255,255,0.85)';
  c2.beginPath(); c2.moveTo(16 * k, 2); c2.quadraticCurveTo(10 * k, -6, 6 * k, -2); c2.quadraticCurveTo(10 * k, 0, 16 * k, 2); c2.fill();
  c2.fillStyle = '#e8f2f8';
  for (let i = 0; i < 3; i++) { c2.beginPath(); c2.arc(-6 * k - i * 3 * k, -5 - i * 4, 1.3, 0, 7); c2.fill(); }
  c2.restore();
  // spray off its leading edge
  if (typeof addPart === 'function' && Math.random() < 0.35) addPart(x + dir * 8, y - 2, dir * rnd(10, 60), rnd(-90, -30), 0.3, '#dffcff', 1.8, 700, false);
}
// THE BODY (a stand-in): local space, facing +x, centred on the body; `dark`
// is the same fish seen through the water — a shape, its belly a dim red, its eye lit
function pirPaint(c2, f, dark) {
  const art = typeof dcArt === 'function' && dcArt(f.st === 'leap' || f.st === 'dead' ? (f.mouth > 0.5 ? 'piranha_bite' : 'piranha_leap') : 'piranha_swim');
  if (art) {
    const n = Math.max(1, Math.round(art.naturalWidth / art.naturalHeight)), cw = art.naturalWidth / n, i = Math.floor(f.ph * 1.2) % n;
    const L = PIR_KIND.len * 1.35;
    if (dark) c2.filter = 'brightness(0.35) saturate(0.6)';
    c2.drawImage(art, i * cw, 0, cw, art.naturalHeight, -L / 2, -L / 2, L, L);
    c2.filter = 'none';
    return;
  }
  const sw = Math.sin(f.ph) * 0.22;                     // the tail's beat
  const mo = f.mouth * 0.55;                            // the lower jaw drops
  // the tail: a forked fan from the peduncle, swung about it
  c2.save(); c2.translate(-23, 0); c2.rotate(sw);
  c2.beginPath(); c2.moveTo(0, -5); c2.lineTo(-17, -18); c2.lineTo(-12, -3); c2.lineTo(-10, 0); c2.lineTo(-12, 3); c2.lineTo(-17, 18); c2.lineTo(0, 5); c2.closePath();
  c2.fillStyle = dark ? '#06141c' : '#3b4854'; c2.fill();
  if (!dark) { c2.strokeStyle = '#7d8e9c'; c2.lineWidth = 1; for (const a of [-12, -6, 6, 12]) { c2.beginPath(); c2.moveTo(-1, a * 0.3); c2.lineTo(-14, a); c2.stroke(); } }
  c2.restore();
  // the fins: dorsal over the back, anal under the tail end, a small pectoral
  c2.beginPath(); c2.moveTo(2, -18); c2.lineTo(-6, -31); c2.lineTo(-10, -27); c2.lineTo(-17, -12); c2.closePath();
  c2.fillStyle = dark ? '#071820' : '#45535f'; c2.fill();
  c2.beginPath(); c2.moveTo(-8, 16); c2.lineTo(-17, 26); c2.lineTo(-21, 8); c2.closePath();
  c2.fillStyle = dark ? '#071820' : '#c23a22'; c2.fill();
  // the body: blunt head, high back, deep belly, the upper jaw over an underbite
  c2.beginPath();
  c2.moveTo(29, -2);
  c2.bezierCurveTo(28, -11, 20, -19, 8, -19);
  c2.bezierCurveTo(-5, -20, -15, -13, -24, -5);
  c2.lineTo(-24, 5);
  c2.bezierCurveTo(-17, 12, -10, 19, 0, 19);
  c2.bezierCurveTo(9, 19, 15, 15, 17, 8);
  c2.lineTo(15, 4);
  c2.closePath();
  if (dark) {
    // seen through the water: a dark shape, the red of its belly dim under it
    const g = c2.createLinearGradient(0, -20, 0, 20);
    g.addColorStop(0, '#03101a'); g.addColorStop(0.5, '#061822'); g.addColorStop(0.72, '#3c100c'); g.addColorStop(1, '#7a1c10');
    c2.fillStyle = g;
  } else {
    const g = c2.createLinearGradient(0, -20, 0, 20);
    g.addColorStop(0, '#26323c'); g.addColorStop(0.3, '#62727f'); g.addColorStop(0.5, '#a3b1bb');
    g.addColorStop(0.62, '#d4562c'); g.addColorStop(1, '#ff7a3a');
    c2.fillStyle = g;
  }
  c2.fill();
  if (!dark) {
    // MACHINE PLATE: the gill plate, two flank seams, rivets along each
    c2.strokeStyle = '#1c252d'; c2.lineWidth = 1.6;
    c2.beginPath(); c2.moveTo(13, -16); c2.quadraticCurveTo(7, 0, 12, 14); c2.stroke();
    c2.beginPath(); c2.moveTo(-1, -19); c2.quadraticCurveTo(-6, 0, -2, 18); c2.stroke();
    c2.beginPath(); c2.moveTo(-13, -14); c2.quadraticCurveTo(-17, 0, -13, 14); c2.stroke();
    c2.fillStyle = '#e1e9ee';
    for (const [x, y] of [[11, -11], [9, -4], [9, 3], [11, 9], [-4, -12], [-6, -5], [-6, 3], [-4, 10], [-16, -8], [-16, 7]]) { c2.beginPath(); c2.arc(x, y, 1.15, 0, 7); c2.fill(); }
    c2.fillStyle = 'rgba(255,255,255,0.35)'; c2.beginPath(); c2.ellipse(4, -14, 12, 2.2, -0.15, 0, 7); c2.fill();
  }
  // the lower jaw: an UNDERBITE, hinged under the eye, past the upper jaw
  c2.save(); c2.translate(14, 5); c2.rotate(mo);
  c2.beginPath(); c2.moveTo(0, -1); c2.lineTo(20, -3); c2.quadraticCurveTo(19, 5, 10, 9); c2.lineTo(0, 7); c2.closePath();
  c2.fillStyle = dark ? '#081820' : '#c24a26'; c2.fill();
  if (!dark || f.mouth > 0.3) {
    c2.fillStyle = '#f4f2e6';
    for (let i = 0; i < 5; i++) { const x = 4 + i * 3.4; c2.beginPath(); c2.moveTo(x, -1.5); c2.lineTo(x + 1.5, -6.5); c2.lineTo(x + 3, -2); c2.closePath(); c2.fill(); }
  }
  c2.restore();
  // the upper teeth, over the gape
  if (!dark || f.mouth > 0.3) {
    c2.fillStyle = '#f4f2e6';
    for (let i = 0; i < 4; i++) { const x = 17 + i * 3.1; c2.beginPath(); c2.moveTo(x, 2.5 - i * 0.9); c2.lineTo(x + 1.5, 7.5 - i * 0.9); c2.lineTo(x + 3, 2 - i * 0.9); c2.closePath(); c2.fill(); }
  }
  // the eye: a riveted socket, the infection's red in it
  c2.beginPath(); c2.arc(19, -8, 4.6, 0, 7); c2.fillStyle = dark ? '#0b1a20' : '#1a222a'; c2.fill();
  c2.beginPath(); c2.arc(19.5, -8, 2.7, 0, 7); c2.fillStyle = dark ? '#a8221a' : '#ff3626'; c2.fill();
  c2.beginPath(); c2.arc(20, -8.4, 1.1, 0, 7); c2.fillStyle = dark ? '#ff6a4a' : '#ffe0c8'; c2.fill();
}
