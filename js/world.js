// CLAWBYTE — world data: palettes, rooms, map layout
const TILE = 32;

const PAL_ROBO = {
  A: { sky: ['#07161a', '#0b2b28'], far: '#0e3a38', mid: '#155049', solid: '#1d6b5e', dark: '#124238', edge: '#3adfb2', spike: '#8ff0d4', glow: '#37ffd0', acc2: '#ffb347' },
  B: { sky: ['#050a1e', '#0a1440'], far: '#0e1e5a', mid: '#14307c', solid: '#1b3f92', dark: '#122a63', edge: '#57a8ff', spike: '#a8d4ff', glow: '#4db8ff', acc2: '#ff5ec8' },
  C: { sky: ['#160a05', '#331508'], far: '#4a1f0c', mid: '#63300f', solid: '#7c4414', dark: '#552e0d', edge: '#ffab4a', spike: '#ffd08a', glow: '#ff9430', acc2: '#ffe08a' },
  D: { sky: ['#0a1218', '#14283a'], far: '#1d3a55', mid: '#2b5578', solid: '#3a719c', dark: '#28506f', edge: '#bfeaff', spike: '#eefcff', glow: '#9fe8ff', acc2: '#b48cff' },
  E: { sky: ['#120518', '#2a0a3a'], far: '#3a1055', mid: '#521a75', solid: '#6b2596', dark: '#491968', edge: '#e05aff', spike: '#ff9df5', glow: '#d94aff', acc2: '#7dff9a' },
  X: { sky: ['#180512', '#38102e'], far: '#551d44', mid: '#77295f', solid: '#993878', dark: '#6b2754', edge: '#ff7ad1', spike: '#ffc2ea', glow: '#ff5ec8', acc2: '#ffd76a' },
};
let PAL = PAL_ROBO;

// --- grid builders ---
function mk(w, h) { const g = []; for (let y = 0; y < h; y++) { const r = []; for (let x = 0; x < w; x++) r.push('.'); g.push(r); } return g; }
function put(g, x, y, c) { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = c; }
function hline(g, x0, x1, y, c) { for (let x = x0; x <= x1; x++) put(g, x, y, c); }
function vline(g, x, y0, y1, c) { for (let y = y0; y <= y1; y++) put(g, x, y, c); }
function rect(g, x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) hline(g, x0, x1, y, c); }
// standard 17-row frame: ceiling, floor(15-16), side walls; openings carved after
function frame(g) {
  const w = g[0].length, h = g.length;
  hline(g, 0, w - 1, 0, '#');
  rect(g, 0, h - 2, w - 1, h - 1, '#');
  vline(g, 0, 0, h - 1, '#'); vline(g, w - 1, 0, h - 1, '#');
}
function openL(g) { rect(g, 0, 11, 0, 14, '.'); }
function openR(g) { const w = g[0].length; rect(g, w - 1, 11, w - 1, 14, '.'); }
// ---------------------------------------------------------------------------
// THE SEAM — a boundary she WALKS THROUGH, not a door she passes.
//
// openL/openR punch a four-tile hole in a full-height wall, so every
// horizontal join in the game is a doorway with eleven tiles of rock over her
// head. Measured across kingdom 1, every one of them reads the same:
//
//     ###########....##        A1|A2, A2|A10, A10|A3, A3|A4 — all of them
//
// The camera carries through a crossing now (tests/cross.cjs) and the room
// under it keeps running — but it carries her through a DOOR, and two rooms
// joined by a door are two rooms. That is the whole of the owner's report
// (2026-08-23): "instead of one big room... it's actual world connected."
//
// A seam opens the standing space instead. The lid stays — row 0 is the
// kingdom's roof and drawCeiling hangs over it on its own parallax, tiled
// horizontally, with no relationship to this grid, so the roof runs across the
// join by itself. The ground stays — the bottom two rows reach the edge
// unbroken, which is what keeps void off the frame edge (tests/deadend.cjs).
// Everything between them is simply gone, and what is left at the boundary is
// no face at all: the only way to end a room without a right angle in it.
//
// BOTH SIDES MUST AGREE, and that is not a style rule. applyTransition keeps
// player.y across an L/R crossing, so a row open on the side she leaves and
// solid on the side she arrives puts her inside rock at head height.
// tests/seam.cjs measures every horizontal exit in the game for exactly that.
function seamL(g) { rect(g, 0, 1, 0, g.length - 3, '.'); }
function seamR(g) { const w = g[0].length; rect(g, w - 1, 1, w - 1, g.length - 3, '.'); }
// ---------------------------------------------------------------------------
// THE SKY — the roof gets the seam treatment (owner, 2026-08-24: "you need to
// do the same for roof also"). Outdoors, row 0 was a wall over her head: a
// solid band across the top of the meadow with the kingdom's ceiling plate
// hung on it, exactly the lidded version of the doorways the seams removed.
//
// skyLid runs LAST in a sky room's build. It remembers the authored ceiling
// opening first (the T exit's hole, cut with rect(...,0,...,'.') — the sky is
// about to erase the line it was cut in, and checkTransitions still needs to
// know where the way up actually is), then clears the lid everywhere the row
// below is open — so a wall, a sealed edge or the gate monument keeps its
// top, and everything between them is open air. A jump can now rise past the
// frame; gravity is the ceiling. The room def carries `sky: 1` so the
// renderer hangs no roof plate (game.js) and the seam harness knows an open
// lid here is the point, not a leak.
function skyLid(g) {
  const w = g[0].length;
  let g0 = -1, g1 = -1;
  for (let x = 1; x < w - 1; x++) if (g[0][x] === '.') { if (g0 < 0) g0 = x; g1 = x; }
  if (g0 >= 0) g.tGap = [g0, g1];
  for (let x = 0; x < w; x++) if (g[1][x] !== '#') g[0][x] = '.';
}
// ---------------------------------------------------------------------------
// THE SKY ENDS WHERE THE ROOM ABOVE BEGINS.
//
// skyLid opens the whole lid, and that was right for a sky room with nothing
// over it. But A1, A2 and A3 each have a room STACKED on them — A6, A8, B1 —
// and a T crossing keeps her x, so that room's floor sits directly over the
// lower room's first columns. From below she saw open sky there; climbing up,
// she arrived inside a rock slab that the sky had promised was not there.
// THE ROOF LAW says it outright: a room with a continuation above it has a
// load-bearing roof — "it can be one or two frames above", but it exists.
//
// So the lid is DERIVED, never authored: wherever the room above has solid
// floor, this room has rock overhead, and wherever that floor is open (its
// way down, its drop shaft) this lid is open too — so a drop from above never
// lands her inside the lid, and the climb up goes through a hole she can see
// from below. Beyond the upper room's width the sky stays open, exactly as
// before. The authored way up (g.tGap, remembered by skyLid) is untouched.
//
// NO RIGHT ANGLES: a one-row band would be a ruled line across the top of
// the meadow. Its underside hangs in lumps — the bottom of a slab, not the
// edge of a ruler — and the lumps stay clear of every opening, of the span's
// ends (the slab thins out instead of stopping in a face) and of anything
// built within three rows under them, so no climb or platform loses headroom.
function skyUnder(g, def, id) {
  let up = def.exits && def.exits.T;
  if (!up) return;
  if (typeof up === 'object') { if (up.at != null) return; up = up.to; }
  if (!ROOMS[up]) return;
  const ug = buildRoom(up), ub = ug.length - 1;
  const w = g[0].length, span = Math.min(w, ug[0].length);
  // only rock all the way through counts: the floor's bottom row is what is
  // over her head, and a 'B' there is a hatch she can cut — once cut she
  // falls through it, so the lid under it has to be open air, not rock
  const shut = (x) => ug[ub][x] === '#';
  for (let x = 0; x < span; x++) if (shut(x)) g[0][x] = '#';
  let seed = 0; for (const ch of id) seed = (seed * 31 + ch.charCodeAt(0)) | 0;
  // where a lump may hang: solid lid two columns either side, not on the
  // room's seam columns (tests/seam.cjs holds both sides of a join equal from
  // row 1 down), and nothing built in the three rows under it
  const ok = (x) => {
    if (x < 2 || x > w - 3) return false;
    for (let k = -2; k <= 2; k++) if (x + k >= span || g[0][x + k] !== '#') return false;
    for (let y = 2; y <= 4; y++) if (g[y][x] !== '.') return false;
    return true;
  };
  // lumps of two to four columns with gaps of two to five between them —
  // irregular, deterministic in the room id, never one long flat underside
  for (let x = 2 + Math.floor(tnoise(1, seed) * 3); x < span;) {
    const len = 2 + Math.floor(tnoise(x, seed + 7) * 3);
    for (let k = 0; k < len; k++) if (ok(x + k)) g[1][x + k] = '#';
    x += len + 2 + Math.floor(tnoise(x, seed + 13) * 4);
  }
  // a lone hanging column is a tooth, not a lump — drop it
  for (let x = 1; x < span - 1; x++)
    if (g[1][x] === '#' && g[1][x - 1] !== '#' && g[1][x + 1] !== '#' && g[0][x] === '#') g[1][x] = '.';
}
// ---------------------------------------------------------------------------
// THE MEADOW'S OWN FURNITURE.
//
// NO RIGHT ANGLES is global, and its second clause is what binds room
// building: elevations MIMIC OBJECTS FROM THE ROOM'S BACKGROUND. The
// scrapyard's backdrop paints stacked containers, girder frames, dish gear,
// staircases and half-buried chassis — so a rise in the meadow is one of those
// things lying where it fell, never an extruded rectangle. `rect(..., '#')` is
// not what a step is made of any more; these are.
//
// EVERY ONE OF THEM IS CLIMBABLE BY CONSTRUCTION. profile() lets a heap move
// only ONE TILE PER COLUMN and forces it back to the ground at both feet, so
// there is no vertical face to be stopped by and no lip to be trapped under —
// the property tests/climbout.cjs measures after the fact is guaranteed before
// it. It is also why these take a span and a height rather than a rectangle: a
// heap is a silhouette, not a box.
//
// Deterministic in (x, seed): the same room is always the same room, and two
// heaps from different seeds are different heaps.
function tnoise(x, seed) {
  let s = ((seed | 0) ^ 2166136261) >>> 0;
  s ^= Math.imul(x | 0, 374761393); s = Math.imul(s, 668265263) >>> 0;
  s ^= s >>> 13; s = Math.imul(s, 1274126177) >>> 0;
  return ((s >>> 8) & 0xffff) / 65536;
}
function heapProfile(n, want) {
  const p = new Array(n);
  let lv = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.max(0, Math.round(want(i)));
    lv += Math.sign(w - lv);                 // one tile per column, never more
    p[i] = lv;
  }
  // ...and it has to REACH the ground at both feet, or the heap ends in a face
  for (let i = 0, cap = 0; i < n; i++, cap++) p[i] = Math.min(p[i], cap);
  for (let i = n - 1, cap = 0; i >= 0; i--, cap++) p[i] = Math.min(p[i], cap);
  // A HEAP IS ONE OBJECT, AND THIS IS THE RULE THAT MAKES IT ONE.
  //
  // Everything above is per-column, and per-column rules cannot see a hole. A
  // low heap is mostly noise — at peak 1 the wobble is the whole signal — so
  // rounding gave 0,1,0,1,1,1,0,1: not a mound, a PICKET FENCE of one-tile
  // pillars with two-tile slots between them. It measured clean on every test
  // the generator had (no step over one tile, feet on the ground at both ends)
  // and it wedged her in the first room of the game, holding right, for four
  // hundred frames. tests/opening.cjs caught it; the dump of the tile grid is
  // what actually showed it.
  //
  // So: between the first column that rises and the last one, the heap never
  // returns to the ground. Raising an interior trough to 1 cannot break the
  // one-tile rule — both its neighbours are already at least 1 — and what
  // comes out is a silhouette with a single outline instead of a row of teeth.
  let a = 0; while (a < n && p[a] === 0) a++;
  let b = n - 1; while (b >= 0 && p[b] === 0) b--;
  for (let i = a; i <= b; i++) p[i] = Math.max(p[i], 1);
  return p;
}
// A MOUND — heaped spoil and scrap, the meadow's commonest rise. Crowns near
// the middle, shoulders that taper, and a crest that wanders a tile either way
// so nothing on top of it is level for more than a few paces.
function mound(g, x0, x1, peak, seed) {
  const base = g.length - 2, n = x1 - x0 + 1, span = Math.max(1, x1 - x0);
  const wob = Math.min(1.9, peak * 0.5);   // texture on a big heap; never the whole of a small one
  const p = heapProfile(n, i => Math.min(peak, peak * Math.sin(Math.PI * (i / span))
    + (tnoise(x0 + i, seed) - 0.5) * wob));
  for (let i = 0; i < n; i++) for (let y = base - p[i]; y < base; y++) put(g, x0 + i, y, '#');
  return p;
}
// A BANK OF THE DROWNED CANAL (SW6-SW8): column heights over the floor, written
// out, because a narrow heap cannot reach its peak through heapProfile and a
// shore has to stand AT the water's surface (row 12: three tiles) to be one.
// Every height steps one tile a column, so nothing in it is a face.
function dcBank(g, x0, hs) {
  const base = g.length - 2;
  for (let i = 0; i < hs.length; i++) for (let y = base - hs[i]; y < base; y++) put(g, x0 + i, y, '#');
}
// A HULL — one of the big dead machines the backdrop is full of, lying where it
// dropped. Flat enough on top to be walked, bitten at both ends so the
// silhouette is a hulk rather than a crate, and dented here and there.
function hull(g, x0, x1, top, seed) {
  const base = g.length - 2, n = x1 - x0 + 1, span = Math.max(1, x1 - x0);
  const p = heapProfile(n, i => Math.min(top, Math.min(i, span - i))
    - (tnoise(x0 + i, seed + 7) > 0.82 ? 1 : 0));
  for (let i = 0; i < n; i++) for (let y = base - p[i]; y < base; y++) put(g, x0 + i, y, '#');
  return p;
}
// A SPAR — the Crystal Cache's own rise, hung the other way up: seam crystal
// grown DOWN from the roof in one cluster, crest in the middle, shoulders that
// thin to nothing at both ends so the growth meets the roof it grew from
// rather than ending in a face. Same heap profile as a mound (one tile per
// column, never a picket fence), which is what keeps it an OBJECT under the
// NO RIGHT ANGLES order and not an extruded lintel. What it is FOR: a bat
// hangs from rock and dives from where it hangs, and a 17-row frame room's
// roof is nine rows too high for a dive to ever reach the floor — the crystal
// cave hangs its bats at row 6 under carved rock, and this is the same perch
// grown in a room that has no carve. Contiguous with row 0, so the surface
// curve reads it as ceiling and the ground under it stays the ground.
function spar(g, x0, x1, peak, seed) {
  const n = x1 - x0 + 1, span = Math.max(1, x1 - x0);
  const wob = Math.min(1.9, peak * 0.5);
  const p = heapProfile(n, i => Math.min(peak, peak * Math.sin(Math.PI * (i / span))
    + (tnoise(x0 + i, seed) - 0.5) * wob));
  for (let i = 0; i < n; i++) for (let y = 1; y <= p[i]; y++) put(g, x0 + i, y, '#');
  return p;
}
// A FALLEN GANTRY — the scrapyard's walkways and signage do not lie level any
// more. `drop` is how many rows it sags across its length, a row at a time, so
// the deck art slices into separate leaning spans instead of one ruled bar.
function gantry(g, x0, x1, y, drop) {
  const span = Math.max(1, x1 - x0);
  for (let x = x0; x <= x1; x++)
    put(g, x, y + Math.round(((x - x0) / span) * (drop || 0)), '=');
}
// A CHIPPED SHELF — a one-tile-thick wall-mounted ledge (grate flange, slag
// crust) whose walkable run is a flat hline like any other, because a NO
// RIGHT ANGLES fix here cannot touch the row she lands and fights on: the
// room's vent timing and jump distances are tuned to that exact y. What
// gets fixed is only what the flat rule never asked to be exact — the FREE
// end, where solid used to stop dead and present a lip. `wall` names which
// side is bolted to the room wall; the opposite end gets a broken tile one
// column further out and one row lower, so the edge reads as debris that
// sheared off rather than a ruled bar someone placed.
function chip(g, x0, x1, y, wall) {
  hline(g, x0, x1, y, '#');
  put(g, wall === 'L' ? x1 + 1 : x0 - 1, y + 1, '#');
}
// ---------------------------------------------------------------------------
// THE CAVE SHAPE RULE (owner, 2026-08-15): "you can never find caves as
// spheres or squares or perpendicular. It's always caves." So no cave room
// is ever drawn with frame() and runway platforms. Every cave is CARVED:
// solid rock first, then a cavity whose ceiling and floor breathe on two
// wavelengths with per-column jitter — no straight line survives. Ledges
// are short and staggered. And the rock keeps SECRETS: pockets sealed
// behind a breakable bite ('B'), because tunnels and hidden places are how
// the caves pay — the hiding is structural, not decorative.
//
// Deterministic per seed (the room id): the same cave is always the same
// cave, and no two caves are alike. The floor is clamped to steps of one so
// every rise is a walk or a hop; anchors flatten a guaranteed spot under
// everything that must stand somewhere (a door, a bench, a pillar).
function caveCarve(g, seedStr, o) {
  o = o || {};
  const W = g[0].length, H = g.length;
  let s = 2166136261;
  for (let i = 0; i < seedStr.length; i++) { s ^= seedStr.charCodeAt(i); s = (s * 16777619) >>> 0; }
  const R = () => (s = (s * 1103515245 + 12345) >>> 0, (s >>> 9) / (1 << 23));
  const ph = [R() * 6.28, R() * 6.28, R() * 6.28, R() * 6.28];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y][x] = '#';
  // a TUNNEL, not a hall: the ceiling hangs low enough to stay on screen, so
  // the rock above her is a presence. The surfaces follow slow waves through
  // HYSTERESIS — the level only steps when the wave has truly moved a tile —
  // which makes rolling mounds with treads of natural, varying width. Never
  // per-column jitter in the level itself: that made STAIRCASES, and the
  // owner's correction stands — "almost never in nature you would find
  // caves that have ups and downs vertical like stairs."
  let flLv = null, clLv = null, lastBump = -9;
  for (let x = 1; x < W - 1; x++) {
    const t = x / W;
    const clF = H - 12.4 + Math.sin(t * 8.3 + ph[0]) * 2.3 + Math.sin(t * 19 + ph[1]) * 1.1;
    const flF = H - 3.4 + Math.sin(t * 6.7 + ph[2]) * 1.7 + Math.sin(t * 13 + ph[3]) * 0.9;
    if (flLv == null) flLv = Math.round(flF);
    if (clLv == null) clLv = Math.round(clF);
    if (flF > flLv + 0.9) flLv++; else if (flF < flLv - 0.9) flLv--;
    if (clF > clLv + 0.9) clLv++; else if (clF < clLv - 0.9) clLv--;
    const fl = Math.min(flLv, H - 2);
    const cl = Math.max(2, Math.min(clLv, fl - 5));
    for (let y = cl; y <= fl; y++) g[y][x] = '.';
    // ceiling teeth — the rock reaches down, one tile, sometimes two
    if (R() < 0.16 && fl - cl > 6) {
      g[cl][x] = '#';
      if (R() < 0.35 && fl - cl > 7) g[cl + 1][x] = '#';
    }
    // floor knobs — a lone bump breaks a long tread; spaced, never stacked
    if (R() < 0.16 && x - lastBump > 3 && fl - cl > 6) { g[fl][x] = '#'; lastBump = x; }
  }
  // where a door or an exit meets the room, the rock steps aside: a cleared
  // approach with a flat shelf, so arrivals land and departures climb out
  for (const side of (o.open || [])) {
    // THE TUNNEL DOES NOT PINCH AT THE JOIN (o.mouth — the crystal cave opts
    // in; every other network keeps the old four-tile approach until its own
    // kingdom's session comes to it).
    //
    // The carve gives each column a cavity eight or ten tiles tall, and then
    // this loop used to flatten the last five columns to a 4-row rectangle —
    // so the one place the two rooms actually meet was the one place the rock
    // came down to a ruled slot. That is a right angle standing exactly where
    // the crossing shows it, and it is why a tunnel reads as a row of cells.
    //
    // The mouth height is derived from the SEAM'S OWN NAME instead, so both
    // rooms compute the same number without either knowing about the other —
    // 'CV1>CV2' is the same string read from CV1's right side and CV2's left.
    // Matching is not cosmetic here: applyTransition keeps her y, so a mouth
    // that is ten tiles tall on one side and four on the other lands a jumped
    // crossing inside rock.
    let top = 11;
    if (o.mouth) {
      const ex = (ROOMS[seedStr] && ROOMS[seedStr].exits) || {};
      const seam = side === 'L' ? (ex.L || '?') + '>' + seedStr : seedStr + '>' + (ex.R || '?');
      let q = 2166136261;
      for (let i = 0; i < seam.length; i++) { q ^= seam.charCodeAt(i); q = (q * 16777619) >>> 0; }
      top = 5 + (q % 4);                    // 5..8 — a mouth she can jump through
    }
    const xs = side === 'L' ? [0, 1, 2, 3, 4] : [W - 1, W - 2, W - 3, W - 4, W - 5];
    for (const x of xs) {
      for (let y = top; y <= 14; y++) g[y][x] = '.';
      if (x !== 0 && x !== W - 1) { g[15][x] = '.'; g[16] && (g[16][x] = '#'); }
    }
  }
  // anchors: a flat, open spot for everything that must stand somewhere —
  // with three rows of headroom, because a bowl she can stand in but cannot
  // JUMP out of is a trap wearing a floor
  for (const a of (o.anchor || [])) {
    const w2 = a.w2 || 1, h2 = a.h2 || 3;
    for (let x = a.x - w2; x <= a.x + w2; x++) {
      for (let y = a.y - h2; y <= a.y; y++) if (g[y]) g[y][x] = '.';
      if (g[a.y + 1]) g[a.y + 1][x] = '#';
    }
  }
  // NO SHELVES HANGING IN THE AIR OF A CAVE (owner, 2026-11-16: "in the cave,
  // these platforms are not organic, like we discussed. It looks square,
  // straight lines... do not make them small squares and big rectangles just
  // standing there in the middle of the air"). The carve used to scatter four
  // or five short '=' ledges through every cavity — ruled bars floating in a
  // room whose whole law is that nothing in it is ruled. They are not written
  // any more. A cave is its floor, its roof and what the rock keeps: what a
  // ledge used to reach (a pocket's bite, a perch) is now out of a jump's
  // reach until she comes back able to climb the air, which is what a cave's
  // high places are for. The dice are still thrown exactly as before, so every
  // cave keeps the shape it had; `ledges` stays as an option for a room that
  // asks for them by name and none does.
  const nL = o.ledges == null ? 4 : o.ledges;
  for (let i = 0; i < nL; i++) {
    const lx = 4 + Math.floor(R() * (W - 12));
    const ly = 6 + Math.floor(R() * Math.max(2, H - 12));
    const len = 3 + Math.floor(R() * 3);
    for (let k = 0; k < len; k++) {
      const yy = ly + (k > len / 2 && R() < 0.4 ? 1 : 0);
      if (o.shelves && g[yy] && g[yy][lx + k] === '.') g[yy][lx + k] = '=';
    }
  }
  // NO PIT DEEPER THAN A JUMP. Anchors dig flat bowls into a rolling floor,
  // and where the roll was high the bowl's wall could pass the three tiles a
  // jump clears (tests/climbout.cjs measured it: CV2 trapped three cells this
  // way). Walk the floor profile and shave any step taller than STEP_CAP down
  // to STEP_CAP, on both sides, until it settles. Mounds survive; traps do not.
  // ...AND NO STEP A WALKING THING CANNOT TAKE (owner, 2026-11-16, of the robed
  // one stuck in a bowl in its own chamber: "this one is trapped now because of
  // the terrain you have, while you do not allow the enemies to just walk on
  // the terrain, climb it... improve the ability for these creatures to escape
  // the trapping terrain"). The cap was three tiles — what SHE can jump — and
  // everything else in a cave walks: a crawler, a cat, a robed duelist take one
  // tile at a stride (ENEMY_STEP_UP) and a bowl two deep was a cell. One tile a
  // column is a slope once the surface curve has rounded it, and a slope is
  // ground anything with legs can leave.
  const STEP_CAP = 1;
  const ground = [];
  const groundAt = (x) => {
    for (let y = H - 2; y >= 1; y--)
      if (g[y][x] !== '#' && g[y + 1][x] === '#') return y;
    return H - 2;
  };
  for (let x = 1; x < W - 1; x++) ground[x] = groundAt(x);
  for (let pass = 0; pass < 14; pass++)
    for (let x = 2; x < W - 2; x++)
      for (const nx of [x - 1, x + 1])
        if (ground[x] - ground[nx] > STEP_CAP) {
          const ny = ground[x] - STEP_CAP;
          for (let y = ground[nx] + 1; y <= ny; y++) g[y][nx] = '.';
          ground[nx] = ny;
        }
  // pockets: hidden chambers EMBEDDED IN ROCK — the surrounding mass is
  // stamped first so the chamber is always inside something, whether that is
  // the ceiling or a hanging boulder; the way in is the breakable bite in
  // its underside. Break it from below, climb up into what the Deaf System
  // put away.
  for (const p of (o.pocket || [])) {
    for (let x = p.x - 2; x <= p.x + 2; x++)
      for (let y = p.y - 1; y <= p.y + 2; y++) if (g[y] && g[y][x] != null) g[y][x] = '#';
    for (let x = p.x - 1; x <= p.x + 1; x++)
      for (let y = p.y; y <= p.y + 1; y++) if (g[y]) g[y][x] = '.';
    if (g[p.y + 2]) g[p.y + 2][p.x] = 'B';
  }
}

// ---------------------------------------------------------------------------
// ONE ROOM, TWO STORIES. The robot story and NOSTOS (the hero world) walk the same rooms, and
// almost everywhere they agree. Where they do not, a room says so: `themed: 1` builds it once per
// world (buildRoom keys its cache by the world), and its exits are a GETTER that answers for the
// world being played — so every reader of `exits` (the crossings, the route arrow, the map, the
// preloader, the harnesses) sees the right map without knowing there are two.
//
// The first place they part (owner, 2026-11-25): the robot story no longer leaves the Meadows
// "up into the sky, into the light" over the camp — its way out is the door NULLFANG opens in
// his own arena (A4 -> A14 -> B1). NOSTOS keeps the climb it was built with.
// ---------------------------------------------------------------------------
function storyHero() { return typeof isHero === 'function' && isHero(); }
// (defined on the room AFTER the table is built: a getter spread into a literal is copied as
// its value at load, which would freeze whichever world happened to be loading)
function storyExits(id, hero) {
  const d = ROOMS[id], robo = d.exits;
  d.themed = 1;
  Object.defineProperty(d, 'exits', {
    get() { return storyHero() ? hero : robo; },
    // (the room editor writes exits back; a written room keeps what it was given)
    set(v) { Object.defineProperty(this, 'exits', { value: v, writable: true, configurable: true, enumerable: true }); },
    configurable: true, enumerable: true,
  });
}

// ents: [kind, tileX, tileYFeetOn, extra?, condFlag?]
const ROOMS = {
  // ============ THE WAKING FLOOR ============
  // Where she comes to. No enemy that can hurt her, no pit that can kill her,
  // no way to go but right — a room whose only job is to teach three verbs, in
  // the order they are needed, with the thing being taught standing in front of
  // her when the lesson starts: open ground to walk, a step to jump, and one
  // dormant machine to scratch. Every good platformer opens with a room like
  // this and it is the one room this game never had.
  // ============ THE WAKING — before the meadow, before any enemy ============
  //
  // The film ends with her opening her eyes. The GAME used to begin two rooms
  // and one dormant machine later, which meant the first thing the player did
  // after "she wakes up" was learn to punch something. So the waking is
  // playable now, and it is two rooms long:
  //
  //   W1 — she is still in the cradle. It lets her go, she stands, she walks.
  //        That is the whole room. MOVE is taught here, with nothing else on
  //        screen and nothing that can touch her.
  //   W2 — outside, in the light, with the city gates at the far end. A step
  //        and a gap teach JUMP on the way to them.
  //
  // Only then does A0 exist, with the trader, the node and the first machine —
  // and by the time she meets it she can already walk and jump, which is the
  // whole reason the order was wrong before. See TUT_ROOMS in game.js.
  W1: { zone: 'A', w: 30, h: 17, exits: { R: 'W2' },
    ents: [],                                 // nothing. That is the point.
    build(g) {
      frame(g); seamR(g); seamL(g);
      // THE SLEEP STORAGE (owner, 2026-12-03; js/wakeroom.js): one room, close up like Ratchet's den,
      // the Cradle in the middle of it. She leaves by the RIGHT edge, the way the arrow points (owner,
      // 2026-12-04: "there should be one direction"), and comes out of a door in the background of the road;
      // the left is closed (no exit there: the room's bound stops her; the seam stays open so the floor runs
      // on to the edge as it always did). wrExitCheck (game.js checkTransitions) takes the right crossing.
      // (2026-12-03: the paragraph below was the room before the wake was played)
      // THE ONLY ROOM THAT STAYS SMALL, AND THE ONLY ONE WITH NO TERRAIN IN IT.
      // She is still in the cradle and the world has not opened yet, so this is
      // widened just enough to stop the frame being the edge of it — a third of
      // a screen beyond what she can see, and nothing in that third to do.
      //
      // A heap was tried here and taken out again: this room teaches ONE verb,
      // and anything with a top is something to jump onto. The floor still is
      // not a ruled line — the surface curve rolls it, the way it rolls every
      // floor in the game — but nothing in W1 is a step.
    } },
  // THE GATES ARE THE DOOR. W2 used to also have an ordinary right-hand exit
  // into A0 — so a player holding right simply side-scrolled past the gates
  // into the city, and the whole walk-into-the-depth moment never fired.
  // Reported as "I'm just keep walking to the side". The right wall is solid
  // now; the ONLY way into the city is UP at the gates (gateEnter), and the
  // gates close behind her — the opening is one-way, like waking up is.
  W2: { zone: 'A', sky: 1, w: 60, h: 17, exits: { L: 'W1' },
    ents: [],
    build(g) {
      frame(g); seamL(g);
      // THE APPROACH IS THE ROOM NOW.
      //
      // The gates stand at mid-room, and that fraction is load-bearing rather
      // than arbitrary: drawZoneVista pans the backdrop by her PROGRESS through
      // the room, not by the camera, so the painted gates in the plate sit at
      // screen centre exactly when she is at the room's middle. Move the built
      // monument off 0.50 and the painted gates and the built ones separate
      // into two gates — which is the report that pinned it there. So the
      // fraction is kept and the ROOM is what grows: thirty tiles of road
      // before the door instead of twenty, which is a full screen of seeing
      // where she is going before she arrives at it.
      //
      // THE JUMP HAS A PURPOSE (owner, 2026-12-04: "the jump ... shouldn't be just to reach a higher platform. It
      // should be for a purpose. For example, jumping up for a higher terrain to continue running, and which means you
      // will have to raise the terrain upward or build a obstacle to jump and pass it"). The road itself climbs: at
      // tile 12 the ground rises three tiles (96 px, four times the 24 px she walks up), so the only way on is UP onto
      // it; it runs on at that height and comes back down a tile at a time towards the gates. No shelf in the air.
      rect(g, 12, 12, 24, 14, '#');
      rect(g, 25, 13, 26, 14, '#');
      rect(g, 27, 14, 28, 14, '#');
      // ...and the THRESHOLD, where the comment always said it should be: the
      // ground rises a step AS SHE REACHES THE GATES, so the approach ends on
      // a made surface rather than on more of the same dirt. Walk-up height —
      // it never asks for a jump she has not been taught yet.
      //
      // It stays ONE tile, and it is now walk-up height in the collider as
      // well as in this comment. That sentence was aspirational for as long as
      // a tile was a wall; the step-up allowance is what finally makes the two
      // heights mean the two different things the room always intended.
      hull(g, 26, 34, 1, 9);
      // PAST THE GATE: the spoil the city pushed out against its own wall.
      // Nothing is behind it and nothing needs to be — the gate is at 30 and
      // this is east of it, so it is never between her and the way on. What it
      // pays is the only currency this room has: from the crest she can see the
      // whole road back to the cradle she woke in, which is the first time the
      // game shows her where she has been.
      mound(g, 37, 53, 4, 21);
      // THE CITY WALL HAS A BODY. Sealing the side exit left the right edge a
      // single frame() column — one tile of green against the dark, which the
      // owner read as the wall having been REMOVED. A city's outer wall is the
      // biggest made thing the opening ever shows; three tiles of mass, full
      // height, so the room visibly ENDS and the gates are a door THROUGH
      // something rather than a spot beside nothing. (A wall is architecture,
      // not terrain: it is meant to present a face, and NO RIGHT ANGLES is
      // about ground she reads as landscape.)
      rect(g, 57, 0, 59, 16, '#');
    } },
  A0: { zone: 'A', sky: 1, w: 64, h: 17, exits: { R: 'A1' },
    // THE WAKING FLOOR, IN THE ORDER IT IS TAUGHT (owner, 2026-10-09: "a
    // clear, forward-moving tutorial"). She comes through the gates at the
    // west end and everything the opening asks of her stands ahead of her, in
    // order, along the one road east — nothing behind her, nothing to retrace:
    //
    //   tile 12  RATCHET'S BOOTH (GATE_ROOM.A0) — the first thing past the
    //            gates. The den behind it holds the letter, the drawer, the
    //            repair, the pod and the Volt Pack.
    //   tile 20  THE YARD WINCH, jammed across the road — the target of the
    //            strike and the Volt Burst the pack has just paid for. It is
    //            calm while the lessons run (it never swings at her before
    //            she has been taught anything) and it is never met before
    //            Ratchet: the old floor put a fight in front of the booth.
    //   tile 27  THE MIND NODE — the first puzzle monument, immediately
    //            beyond the booth on the same screen, on the way out.
    //
    // ...then the yard runs on east to the meadow. The two teaching secrets
    // stay where they were (the pocket over the arrival, the crust in the last
    // heap) for a player who comes back for them; neither is on the lesson.
    ents: [['crawler', 20, 15], ['riddle', 27, 15, 8], ['scrap', 2, 12, 20], ['scrap', 57, 15, 20],
           // THE PROMISE (below) — LAST: entity order is a save key
           ['chest', 23, 7, 'core']],
    build(g) {
      frame(g); seamR(g);
      hline(g, 4, 7, 12, '=');            // a lit shelf, for looking at
      // THE PROMISE (owner's order, 2026-11-14, hook review item 4: "plant a
      // visible, unreachable prize in the first rooms"). King's Pass shows a
      // place you cannot get to yet, so the player leaves the first room with a
      // reason to come back; this floor showed nothing it did not hand over.
      //
      // A deck over the road between the winch and the monument, eight rows up,
      // with a lit chest on it — a whole core. Her jump tops out 6.28 tiles
      // above the floor (JUMP_V): the deck is 1.7 tiles past that, in plain
      // sight from the road, and the nearest thing to jump from (the yard
      // gantry at 36) is twelve tiles east of it, farther than a running jump
      // carries. The double jump takes it. tests/prize.cjs proves both halves
      // with her real body: every jump the room allows, then the same with the
      // jets.
      hline(g, 22, 24, 7, '=');
      // THE FIRST HOLLOW WALL. The shelf's west end runs into a pocket in the
      // city wall's inner face: two tiles of air with scrap in it, a roof over
      // it and a brittle plug where it meets the shelf. Standing on the shelf
      // she faces the plug at body height; the first blow KNOCKS (hollow note,
      // grit, the crack opening), the second opens it. The roof's outer corner
      // is chipped so the wall's face is a lump, not a box.
      //   row  9  ###.        the roof, its corner broken off
      //   row 10  #..B        the pocket and the plug
      //   row 11  #..B
      //   row 12  ####====    its floor, running into the shelf
      // Clear of the gate arrival (x=40, on the floor two rows below it).
      hline(g, 0, 2, 9, '#');
      rect(g, 1, 10, 2, 11, '.'); rect(g, 3, 10, 3, 11, 'B');
      hline(g, 0, 3, 12, '#');
      // FROM THE BOOTH TO THE MONUMENT THE ROAD IS FLAT. The half-sunk chassis
      // that used to sit at 15-21 was "the step she has to jump" — but the jump
      // is taught on the road outside the gates now, and a heap under the winch
      // would put the strike lesson on a slope.
      // East of the monument the yard itself: spoil heaped where the loaders
      // left it, a hulk she walks over rather than around, and a gantry that
      // came down on one end.
      mound(g, 34, 44, 2, 29);
      gantry(g, 36, 43, 9, 1);
      // ...and the yard runs on past the booth rather than stopping at it
      mound(g, 54, 62, 2, 37);
      // THE FIRST HOLLOW FLOOR, in the last heap she crosses on the way out:
      // its crown is a brittle crust over a one-tile hold with scrap in it.
      // She walks over it either way (it is solid until cut); standing on it
      // she is told how — jump, hold DOWN, strike — which is the exact move
      // A2's floor asks of her one room later on the way to the first cave.
      // The crown is widened a tile each way (56-59) so the crust is FLUSH with
      // the ground she stands on — a crust one course above her feet is a wall
      // at body height and a side swing would take it. Still one tile per column.
      hline(g, 56, 59, 13, '#');
      rect(g, 57, 13, 58, 13, 'B'); rect(g, 57, 14, 58, 14, '.');
    } },
  // THE TRADER'S BOOTH (owner's design): she finds the booth on the meadow,
  // walks INTO it through the depth door, and inside is a den — a crafting
  // bench of a room where the disconnected unit RESTS instead of standing in
  // a field, with a spare power cell kept beside him. Wake him with hers or
  // with that one; either way the first light she gives away has a roof
  // over it.
  A0B: { zone: 'A', indoor: 1, decks: 1, w: 30, h: 17, exits: {},
    // THE DEN IS THE KINGDOM'S FIRST ROOF, so it is also its first rest.
    // The bench audit (kingdom protocol: every kingdom has at least one save
    // point, PLACED for the arc) found the only touchable bench before the
    // Alpha was… none: the save stayed on the cradle default, so losing the
    // game's first losable fight (A10) respawned her five rooms back in W1,
    // gate cutscene included. The den pod fixes the retry loop at the place
    // the story already built for shelter — she wakes Ratchet under this
    // roof, and from then on the roof is where she comes back to. A3's bench
    // keeps its job as the meadow's own breath after the pack.
    ents: [['npc', 17, 15, 'ratchet'], ['chest', 14, 15, 'it:batt'], ['bench', 28, 15]],  // pod BUILT INTO the corner facing him; chest left of him — the WORK TABLE stands to his right
    build(g) {
      frame(g);
      // THE TABLETOP IS A LEDGE, and it is the table's own top: three tiles
      // over the plate that stands at 22.6 (game.js DEN_TABLE_H), one row up.
      // It was five tiles at row 12, sized to a table drawn 150px tall.
      hline(g, 21, 23, 13, '=');
    } },
  // ============ ZONE A — Scrap Meadows ============
  A1: { zone: 'A', sky: 1, w: 56, h: 17, exits: { R: 'A2', T: 'A6', L: 'A0' },
    ents: [['npc', 6, 15, 'servo'], ['crawler', 18, 15], ['guard', 30, 15], ['scrap', 12, 15, 10],
           ['scrap', 44, 15, 12]],
    build(g) {
      // the way BACK to A0. Leaving the first room used to be permanent, which
      // quietly took the trader, the Mind Node and the tutorial's whole economy
      // out of the run the moment the player stepped right.
      frame(g); seamR(g); seamL(g);
      hline(g, 5, 8, 12, '='); hline(g, 18, 21, 10, '=');
      // the climb into the gantries — the first thing in the game that is not
      // on the way to anywhere.
      //
      // THE CLIMB DOES NOT MOVE, and neither does Servo. A room is widened for
      // the walk in it, not to rearrange what was already placed: his winding
      // house is nailed to tile 3 (ROOM_PROPS.A1) and he stands at 6, so the
      // west end of this room is his corner exactly as it was. The ceiling
      // opening stays at 19-22 for a harder reason — a T crossing keeps her x,
      // so the hole and A6's floor answer to each other, and moving one moves
      // both.
      hline(g, 24, 27, 7, '='); hline(g, 19, 22, 4, '=');
      rect(g, 19, 0, 22, 0, '.');
      // EAST OF THE CLIMB is the new ground, and what it is for is the FIGHT.
      // The crawler and the guard are the game's first real one and they used
      // to be six tiles apart in a room you could see the ends of — which is
      // two threats in one glance rather than two things met one at a time.
      // The guard stands at 30 now, past a rise that hides him until she is
      // over it, and the meadow keeps going after him.
      // ...AND THE FLOOR OF IT STAYS CLEAR, for the same reason the Alpha's den
      // and the Chime's arena do: this is the game's first real fight, and a
      // heap in the middle of it is something a committed swing catches on.
      //
      // It is also the room the run cycle is measured in (tests/gait.cjs holds
      // her at a run across it), and that harness found the general rule the
      // hard way: a heap rises ONE tile per column, and one tile is a HOP, not
      // a walk — the heightfield carries her over sub-tile roll, nothing
      // carries her over a full step. So a heap is an obstacle wherever it
      // stands, and it does not belong on ground she is meant to cross at
      // speed. A1's new space goes overhead instead: a walkway down on one end
      // and two shelves, which is a route rather than a wall.
      gantry(g, 34, 42, 9, 2);
      hline(g, 45, 50, 11, '='); hline(g, 37, 41, 6, '=');
    } },
  // ---- THE GANTRIES: a wing, not a corridor. Up, across, and back down with
  // the thing somebody asked for. Nothing here is required to finish the game.
  A6: { zone: 'A', sky: 1, w: 44, h: 21, exits: { B: 'A1', L: 'A13' },
    // Same fix as A2, and it matters more here: the gantries are a climb over
    // spikes, so being harassed from two angles while airborne is not a fight
    // you can lose well. One flier to keep you honest in the air, one crawler
    // holding a ledge you have to land on — a threat you can choose to deal
    // with, which is what makes the climb a route rather than a gauntlet.
    // THE CANNON IS BOLTED TO SOMETHING (owner, 2026-11-14: "a floating canon
    // that does not make any sense"). It stood at 22,12 — open air, directly
    // over the drop back to A1, nine rows of nothing under it. A turret has no
    // gravity, so it simply hung there. It sits on the east gantry now (the
    // deck at 26-31, row 10): the same job, covering the climb to the coil,
    // from something that could hold it. loadRoom's mountTurret is the net
    // under every other one; tests/grounded.cjs measures them all.
    ents: [['flier', 8, 8], ['crawler', 16, 12], ['turret', 29, 10], ['scrap', 4, 12, 25],
           ['item', 23, 6, 'coil'], ['plat', 10, 14, [0, -6, 3.2]], ['scrap', 37, 17, 30]],
    build(g) {
      frame(g);
      // THE WAY BACK DOWN TO A1 — and it has to go through BOTH floor rows.
      // frame() lays solid across h-2 AND h-1, and this used to clear only h-1,
      // so the hole was a cellar under an unbroken floor. A6 is the first hidden
      // wing in the game and its only exit is this drop: you could climb in and
      // never get out. The bottom of the shaft was reachable, the room read as
      // finished, and the run was over.
      rect(g, 8, 19, 11, 20, '.');
      // ...AND THE WAY UP ANSWERS A1'S OPENING. A1's climb tops out at 19-22
      // (nailed there — a T crossing keeps her x), and this floor used to be
      // solid over exactly those columns: the jump up arrived EMBEDDED in the
      // floor, hung frozen while the resolver held her, and fell back down
      // the shaft — reported as "loading eats the jump" (owner, 2026-08-24).
      // The drop at 8-11 stays; up and down are two different holes now, and
      // tests/seam.cjs measures every T pair for exactly this misalignment.
      rect(g, 19, 19, 22, 20, '.');
      // THE SECOND HOLLOW WALL (§2aj): the west seam, plugged. Behind it the
      // Deaf System kept a pocket under the vent climb — A13.
      seamL(g); rect(g, 1, 17, 2, 18, 'B');
      hline(g, 2, 6, 16, '='); hline(g, 13, 17, 13, '='); hline(g, 6, 10, 10, '=');
      hline(g, 15, 19, 8, '='); hline(g, 20, 24, 7, '#');
      // ...and the floor is not safe to fall to. A TRAP IS CUT INTO THE GROUND
      // (owner, 2026-11-14: "the trap with the blade rotating... It's floating
      // in the sky instead of actually being carved into the ground as a trap").
      // The rail lay ON the floor at row 18, columns 11-14 — and column 11 is
      // the last column of the drop to A1, so one end of it, and the wheel that
      // patrols it, hung over the hole. It is a trench in the floor row now,
      // 13-16, with rock under every tile and a tile of floor between it and
      // the drop: the meadow's spike pits (A2) are built the same way.
      hline(g, 13, 16, 19, '^');
      // THE GANTRIES RUN ON. The climb and the drop keep every tile they had —
      // the way out is this room's whole safety argument and nothing about it
      // moves — but the wing used to END four tiles after the coil, which made
      // a place you climb to and immediately leave. It carries east now, over
      // the spikes and down onto solid ground: somewhere to land that is not
      // the way you came, and scrap for having gone the length of it.
      hline(g, 27, 32, 10, '='); hline(g, 34, 39, 13, '=');
      gantry(g, 26, 33, 16, 2);
      hull(g, 33, 42, 2, 111);
    } },
  // ---- THE SHAFT: straight down, in the dark, for the errand nobody takes.
  A7: { zone: 'A', w: 40, h: 32, exits: { T: 'A5' },
    // THE SURVEY (terminal 20): the quarrymen's own chart of the white seam,
    // on the far floor past the spikes — the shaft nobody takes is where the
    // marble's road is written down, and where the chalk arrows come from.
    // READING it is what Ratchet's errand `ratchet_deep` asks for (kind
    // 'read', js/quests.js) — dropping into the shaft alone finishes nothing.
    // It is an ordinary 'term' static: the "Read" prompt over it and its warm
    // halo are the interaction cue every terminal in the game carries.
    ents: [['blob', 6, 30, 0], ['blob', 15, 30, 0], ['turret', 19, 24],
           ['scrap', 10, 30, 45], ['scrap', 3, 30, 40], ['scrap', 34, 28, 30], ['term', 26, 30, 20]],
    build(g) {
      frame(g);
      rect(g, 9, 0, 12, 0, '.');              // the drop in from A5
      // THE LADDER OUT, AT THREE TILES A RUNG.
      //
      // This was five rungs at FOUR tiles, and four tiles is not a jump she has.
      // Integrated the way the game integrates it, one jump rises about 125 px —
      // three tiles and most of a fourth — so a four-tile step is impossible by
      // about three pixels. Which made this shaft a trap: you cut the brittle
      // floor in A5 to find out there is anything under the meadow, you drop in,
      // and the only way out is a climb that needs the double jump. The double
      // jump is TALONHOST's, two kingdoms later. The room was a hole in zone A
      // that swallowed the run, and the only exit was dying.
      //
      // Seven rungs at three tiles, alternating sides, all inside one jump both
      // up and across. The climb is still the room's whole point; it is just a
      // climb she can make. See tests/climbout.cjs.
      // NINE RUNGS NOW, still three tiles apart and never more than four
      // across: this is the room the owner's "one big hole" means, so it is
      // two full screens deep instead of one and a half — and the rule that
      // made it survivable is the rule that governs how it grew. Every gap
      // below is inside one jump in BOTH axes, which is the only reason a
      // shaft is a climb rather than a grave.
      hline(g, 3, 9, 27, '='); hline(g, 13, 20, 24, '=');
      hline(g, 4, 10, 21, '='); hline(g, 14, 21, 18, '=');
      hline(g, 4, 10, 15, '='); hline(g, 14, 21, 12, '=');
      hline(g, 4, 10, 9, '='); hline(g, 13, 19, 6, '=');
      hline(g, 8, 13, 3, '=');                // the last rung, under the way out
      // the spikes REPLACE floor, they do not float over it: '^' is written on
      // the floor's own top row (h-2), the way A2's pits are. One row higher
      // and it is a hazard hanging in the air with safe ground underneath it.
      hline(g, 16, 22, 30, '^');
      // and the dark has a FAR SIDE. The shaft used to be a slot exactly as
      // wide as its ladder; there is floor east of the spikes now, with a hulk
      // half-buried in it and something on top of the hulk — the errand nobody
      // takes pays whoever crosses the bottom instead of turning straight round.
      //
      // ITS WAY OUT IS THE POINT. This room's whole history is a hole the run
      // fell into, so a pocket reached by dropping in and left by dying would
      // be the same bug wearing new geometry. The rung sits three tiles over
      // the east floor — one jump, the same measure every rung above it uses —
      // and it lands within one jump of the ladder's row-24 rung, so the
      // pocket is on the climb rather than beside it.
      hline(g, 24, 29, 27, '=');
      hull(g, 30, 38, 2, 141);
    } },
  // A SAVE POINT BEFORE EVERY BOSS (owner's order, 2026-11-14, after the review
  // of what keeps a player in a game like this: the walk back after a death is
  // where they put it down). Ten rooms led straight into a guardian or a
  // sub-boss with the nearest rest two to four rooms behind: A2 (the Alpha),
  // A8 (CHIME), CV2 (GRAVEHORN), B5 (the Prowler), B7, C2, C6, D2, D5 and E5.
  // Each now holds a pod at the end the fight is entered from.
  // tests/bossbench.cjs measures the rule for every boss in the world list.
  A2: { zone: 'A', sky: 1, w: 88, h: 17, exits: { L: 'A1', R: 'A3', B: 'A5', T: 'A8' },
    // TWO DISRUPTORS ON ONE SCREEN WAS THE GAME'S SECOND FIGHT. Fliers dive and
    // withdraw; two of them harassing from opposite angles leaves nothing to do
    // about either, which is agency removal rather than difficulty. The second
    // one is a hopper now: a vertical PRESSURE threat that asks the same
    // question the guard beside it asks — can you wait for the right moment —
    // instead of asking the player to be in two places at once.
    ents: [['crawler', 20, 15], ['flier', 30, 7], ['guard', 46, 15], ['hopper', 52, 15], ['scrap', 8, 15, 8], ['scrap', 35, 11, 12],
           ['scrap', 65, 10, 15], ['scrap', 80, 15, 20]
           // (the hub's own pod stood here, at 55, for one day. Ratchet's camp is
           // the next room and its pod is twenty-two tiles from the Wolf King's
           // door — see SAVE POINTS ARE FOR CRITICAL PLACES, below ROOMS)
          ],
    build(g) {
      frame(g); seamL(g); seamR(g);
      // ---- THE WEST THIRD IS THE JUNCTION, AND IT DOES NOT MOVE -----------
      // Four ways out of this room and two of them are vertical, which pins
      // this end of it: a T or B crossing keeps her x, so the ceiling hole and
      // A8's floor answer to each other at 11-14, and the brittle floor and
      // A5's ceiling answer to each other at 12-14. Widening a room must never
      // quietly re-aim a drop-through; these stay exactly where they were.
      rect(g, 12, 15, 14, 16, 'B');       // the secret floor down to A5 (pogo it)
      rect(g, 11, 0, 14, 0, '.');         // the way UP to A8
      hline(g, 11, 14, 6, '='); hline(g, 12, 15, 3, '=');
      hline(g, 15, 18, 9, '=');
      // ---- THE MIDDLE THIRD IS THE MEADOW ---------------------------------
      // spike pits, unchanged: a hazard is not an elevation, and these are the
      // room's existing lesson about looking before walking
      hline(g, 24, 28, 15, '^'); rect(g, 24, 15, 28, 15, '^');
      hline(g, 40, 44, 15, '^');
      hline(g, 25, 28, 11, '='); hline(g, 40, 44, 11, '=');
      hline(g, 33, 36, 12, '='); hline(g, 48, 51, 12, '=');
      // ---- THE EAST THIRD IS THE VISTA ------------------------------------
      // This is what the room was widened FOR. A2 is the kingdom's hub and the
      // last room before the Alpha, and it used to end four tiles after the
      // hopper — so the pack's den arrived with no warning that anything was
      // coming. The ground climbs here instead, over spoil and a walkway that
      // came down on one end, and from the crest the road east is visible
      // before she is on it. A rise she does not have to take: the scrap on
      // top is what it pays, and the flat floor below it is still the way on.
      mound(g, 58, 72, 4, 53);
      gantry(g, 63, 71, 8, 2);
      // and a hulk lying across the last of it, so the room ends on something
      // rather than running out.
      //
      // THE DOWN-STRIKE AS A TOOL, not a trick (plan §5 fix 1): the hulk's
      // back is a crust TWO courses deep over a hold with scrap in it. The
      // strike from above reaches both courses — the downward claw is deep —
      // and the same blow REBOUNDS her (the pogo), so the lesson is the whole
      // verb: it cuts, it throws her up, and she comes down into what it
      // opened. A0's crust taught that floors give; this one teaches that the
      // down-strike digs, one room before the floor that leads to the first
      // cave. Laid out by hand so its back is flat for a tile either side of
      // the crust (a crust one course above her feet is a wall at body height,
      // and a side swing would take it), still rising one tile per column;
      // nothing hangs over it, so the strike has clear air.
      [0, 1, 2, 3, 3, 3, 3, 3, 2, 1, 0].forEach((h, i) => {
        for (let y = 15 - h; y < 15; y++) put(g, 75 + i, y, '#');
      });
      rect(g, 80, 12, 81, 13, 'B'); rect(g, 80, 14, 81, 14, '.');
    } },
  // ---- THE DEN. The first fight in the game you can lose, and it is on the
  // way rather than off it: the pack has been in the meadow since the first
  // room, and this is where the thing that leads it has been the whole time.
  // It sits between the meadow and the save point on purpose — you meet the
  // Alpha, you take the pack, and THEN you walk into the room with the bench
  // and the trader in it, which is where the run's first breath is.
  A10: { zone: 'A', sky: 1, w: 46, h: 17, exits: {},
    ents: [['boss', 27, 15, 'alpha']],
    build(g) {
      frame(g);
      // THE ARENA STAYS CLEAN, AND THAT IS THE WHOLE CONSTRAINT HERE. The
      // Alpha's leap is the move this room is built around, and a room full of
      // geometry is a room where a committed pounce lands on a corner instead
      // of on the floor. So the twelve tiles this room gained are NOT arena:
      // 16 through 38 is flat ground with two low shelves and nothing else,
      // exactly as it was, and the fight happens there.
      hline(g, 18, 22, 11, '='); hline(g, 32, 36, 11, '=');
      // What the new width buys is a DEN rather than a box. The pack has been
      // in the meadow since the first room and this is where the thing leading
      // it has been the whole time — so its shoulders are the midden: hulks
      // dragged in and left, piled at both ends and never in the middle. She
      // walks in over one of them, which is the room telling her what lives
      // here before it shows her. The grotto door opens at 0.12 of the room
      // (tile 5) and the ground under it stays flat for it.
      hull(g, 9, 15, 2, 71);
      // (the far heap is three tiles against the wall: the ring his purifying
      // wakes stands on the flat in front of it, at the far end of his floor —
      // it stood mid-arena, in one frame with the mouth she came in by)
      hull(g, 43, 45, 2, 73);
    } },
  // THE RUN — the road to the Wolf King (owner, 2026-11-16: "As for the alpha, I
  // should be led to him with obstacles, with more wolves, with something
  // challenging to reach him. So this level where the alpha is should be more
  // fun... And the howling should start the moment I go inside this portal to
  // the alpha area, to make me anticipate... So I should find a lot of wolves
  // on the way"). The den's mouth in the meadow used to open straight onto his
  // floor. It opens onto this now: seventy tiles of the pack's own ground —
  // hulks they dragged in and left, which she climbs and they wait on; a
  // tooth-pit to clear with a wolf on the far lip; seven of them between her
  // and the inner mouth — with him calling the whole way (wolves.js alphaCall).
  // One save point, at the far end, in front of his door. His arena is untouched.
  A10R: { zone: 'A', sky: 1, w: 72, h: 17, exits: {},
    ents: [['crawler', 11, 15], ['hopper', 24, 15], ['scrap', 31, 9, 10], ['crawler', 37, 15],
           ['hopper', 38, 15], ['crawler', 46, 15], ['crawler', 51, 15], ['scrap', 48, 11, 12],
           // (the Braid thins a room's population in this country — these two keep the road CROWDED after it has)
           ['crawler', 25, 15], ['crawler', 58, 15],
           // A POD AT THE END OF THE ROAD, by the inner mouth: the fight beyond it
           // is the Wolf King's, and nobody should have to earn the Run twice to
           // try him again (tests/bossbench.cjs — a save point a door from every boss)
           // ...but not IN the mouth (owner, 2026-11-17: "some pods are existing
           // superimposed on doors which makes it hard to choose enter or rest").
           // It stood three tiles from the den door, inside the door's own reach,
           // so UP and INTERACT answered two different things on one spot. It is
           // eight tiles back now, on flat ground the last hulk was shortened to
           // leave, so the pod and the ring are two objects with air between them;
           // tests/pod-door.cjs holds every pod clear of every door.
           ['bench', 59, 15]],
    build(g) {
      frame(g);
      // hulks, piled where the pack left them and never square: each is a heap
      // (one tile a column), so she walks up it and so do they
      hull(g, 14, 22, 3, 81);
      hull(g, 27, 35, 4, 83);          // the big one: the scrap on its back is worth the climb
      hull(g, 39, 45, 3, 85);
      hull(g, 52, 57, 3, 89);          // (ends at 57: the pod stands on the flat at 59, and the inner mouth's levelled pad begins at 62)
      // NO STEP TALLER THAN A TILE: a heap's noise can leave a two-tile notch,
      // and a notch she hops is a wall to a wolf — which is how a hunter ends
      // up penned on the wrong side of its own ground. What she can walk up,
      // they can.
      const topOf = (x) => { let y = g.length - 1; while (y > 1 && g[y - 1][x] === '#') y--; return y; };   // (from the floor up: row 0 is the frame's lid)
      for (let pass = 0; pass < 8; pass++) for (let x = 2; x < 70; x++) {
        const a = topOf(x - 1), b2 = topOf(x);
        if (b2 - a > 1) put(g, x, b2 - 1, '#'); else if (a - b2 > 1) put(g, x - 1, a - 1, '#');
      }
      // the tooth-pit: broken ribs between two hulks, a jump wide
      for (let x = 47; x <= 50; x++) put(g, x, 14, '^');
    } },
  // THE FIRST KINGDOM'S ONLY WAY OUT is the climb above the camp, and it is
  // the story's gate (plan §4.2): the Conduits open once NULLFANG is free —
  // which needs the forged blade, the Meadow Sage and the silenced bell — so
  // nobody leaves the Meadows having skipped its chapter. Robot story only.
  // THE CAMP. In NOSTOS the climb above it is still the way into the Conduits; in the robot
  // story it is gone — no ledges up, no hole in the sky, no light falling through it (owner,
  // 2026-11-25: "instead of going up into the sky, into the light ... remove the light from the
  // screen before it"). Her way out of the Meadows is NULLFANG's door (A4, js/k2door.js).
  A3: { zone: 'A', sky: 1, w: 52, h: 17, exits: { L: 'A2', R: 'A4', B: 'A12' },   // (+ NOSTOS's climb: storyExits below)
    ents: [['bench', 8, 15], ['npc', 14, 15, 'ratchet'], ['scrap', 40, 15, 14]],
    build(g) {
      frame(g); seamL(g); seamR(g);
      // THE CAMP. This is the meadow's breath after the pack, so the west end
      // is a place to stop rather than a stretch of road: the bench at 8 and
      // Ratchet at 14 keep their spots, and a hulk at their backs gives the
      // camp a wall to be beside instead of standing in open ground.
      hull(g, 2, 6, 2, 81);
      // THE CELLAR (§2aj): a brittle floor between the bench and the trader —
      // two tiles of the camp's floor that ring hollow. Under it, A12: the
      // vault she can only cross once NULLFANG has given her the dash. A B
      // crossing keeps her x, so A12's ceiling opening is these two columns.
      rect(g, 10, 15, 11, 16, 'B');
      // THE CLIMB TO THE CONDUITS (NOSTOS only). B1's shaft comes down at
      // 25-28 and a T crossing keeps her x, so this ceiling opening and that
      // shaft are the same four columns, and both ends have to agree.
      if (storyHero()) {
        hline(g, 18, 21, 12, '='); hline(g, 23, 26, 9, '='); hline(g, 19, 22, 6, '='); hline(g, 25, 28, 3, '=');
        rect(g, 25, 0, 28, 0, '.'); // ceiling opening to B1
      }
      // EAST OF THE CLIMB, the road on to the Glitch — the last stretch of
      // meadow before the kingdom's own guardian, and the only thing on it is
      // the yard: a long swell she comes over, and scrap on the far side of it
      // for anyone who walks the whole way rather than cutting for the door.
      mound(g, 31, 44, 3, 83);
      hull(g, 46, 50, 1, 85);
    } },
  // THE COVER (owner, 2026-11-25, js/nfcover.js): places along the fight's floor that NULLFANG goes into
  // and bursts out of (js/nullfang-duel.js NF_AMB), across the whole floor — no stretch of it more than a
  // few strides from one. Since 2026-12-04 they are hiding places in the lair's low hedge, not the metal
  // banana clumps (owner: "remove the banana clumps"). [tile x of the node, scale, 'h', mirrored]
  // THE LION'S LAIR (owner, 2026-12-04; js/lair.js): in the robot story this is the lair's own painting,
  // world-locked to its door — the ring under the raised rock at the east end (GATE_STORY.A4) — and the
  // arena's floor runs flat to it; NOSTOS keeps its hulk at the dead end and its ring at 0.23.
  A4: { zone: 'A', sky: 1, w: 44, h: 17, exits: { L: 'A3' }, lair: 1, roll: 0.32,
    // THE HIDING PLACES ARE IN THE HEDGE (owner, 2026-12-04: "remove the banana clumps"; his references
    // show only the low hedge): six launch points along the lair's continuous band (js/lair.js), none
    // in front of the door (NOSTOS has no cover: js/nfcover.js nfCoverOn)
    cover: [[3.6, 1, 'h', 0], [9.4, 1, 'h', 1], [15.2, 1, 'h', 0], [21, 1, 'h', 1], [26.8, 1, 'h', 0], [32.4, 1, 'h', 1]],
    ents: [['boss', 24, 15, 'glitch']],
    build(g) {
      frame(g); seamL(g);
      // the same arena rule as the Alpha's den: the fight's ground is flat and
      // the room's shoulders carry the furniture. The door to Kingdom 2 stands at
      // 0.23 of the room (js/game.js GATE_ROOM A4, js/k2door.js), between the tall
      // tree and the low thicket that frame it, and the room ENDS on a hulk rather than running
      // out into a bare frame column — there is no exit that way, and a dead
      // end should look like something stopped there.
      hline(g, 14, 18, 11, '='); hline(g, 30, 34, 11, '=');   // (the west one clear of the door's ring, 2026-11-25)
      // (the robot story's door stands at the east end now, on the level: the hulk is NOSTOS's alone)
      if (storyHero()) hull(g, 36, 42, 2, 91);
    } },
  A5: { zone: 'A', w: 48, h: 17, exits: { T: 'A2', B: 'A7' },
    ents: [['chest', 20, 15, 'magnet'], ['term', 25, 15, 1], ['riddle', 15, 15, 0], ['scrap', 5, 15, 30], ['scrap', 7, 15, 25], ['scrap', 17, 15, 20]],
    build(g) {
      frame(g);
      // the climb back up to A2 and the brittle floor down to A7 both answer
      // to the room above and below them — a vertical crossing keeps her x, so
      // these four columns and A2's are the same four columns. Unmoved.
      hline(g, 2, 4, 12, '='); hline(g, 6, 8, 9, '='); hline(g, 9, 11, 6, '='); hline(g, 12, 14, 3, '=');
      rect(g, 12, 0, 14, 0, '.'); // ceiling opening back to A2
      // the brittle floor over the shaft: you have to cut it to learn there is
      // anything under the meadow at all
      rect(g, 9, 15, 12, 16, 'B');
      // THE MOUTH IS A DESTINATION NOW, NOT A WALL FIXTURE. The buried cave
      // mouth stands at 0.72 of the room, and at 32 tiles wide that was nine
      // tiles from the terminal — close enough that the room was a shelf with
      // a door on the end of it. There is a walk to the mouth now, over a
      // swell that puts it in view before she reaches it, and the ground under
      // the mouth itself stays flat so the rubble she has to break, and the
      // walk-in behind it, both meet her on the level.
      mound(g, 28, 33, 2, 101);
      hull(g, 41, 47, 2, 103);
    } },
  // ============ ZONE B — Data Conduits ============
  // THE BREAKER'S FIRST ROOM (registry §6.4: a new machine gets one room to
  // be read in — one other machine here, threat 4, same as before the swap).
  // It replaces the turret on the left tower: the kingdom's first screen now
  // asks its OWN question — the surge charges as you climb its tower, and
  // the floor is briefly not yours — instead of re-asking zone A's turret
  // question. Solution shape: wait below the tower lip through the vent,
  // then climb and punish the open vents (0.9 s, two hits); failure mode:
  // climbing during the charge meets the wave with nowhere to land.
  // (the robot story walks in from the WEST, out of the frontier road A14; NOSTOS climbs in
  // from A3 under it — storyExits above)
  B1: { zone: 'B', w: 32, h: 17, exits: { L: 'A14', R: 'B2', T: 'B6' },   // (NOSTOS's: storyExits below)
    ents: [['flier', 15, 6], ['surge', 5, 12], ['scrap', 22, 12, 10]],
    build(g) {
      frame(g);
      hull(g, 1, 10, 3, 161);               // left tower — was a flat rect,
      hull(g, 19, 28, 3, 163);              // right tower — same shape hull
                                            // gives everywhere else: a hulk
                                            // bitten at both ends, not a box
      hline(g, 11, 18, 15, '^');            // spike gap (needs dash)
      if (storyHero()) {
        rect(g, 25, 12, 28, 16, '.');       // shaft down to A3
        hline(g, 25, 28, 12, '=');
      } else seamL(g);                      // the robot story walks in from A14
      rect(g, 29, 8, 31, 11, '.');          // exit R (upper level) — carved to
                                            // the EDGE: it used to stop at col
                                            // 29, leaving the frame sealed
      rect(g, 3, 0, 6, 0, '.');             // and up, into the relay gallery
      hline(g, 2, 7, 4, '='); hline(g, 8, 11, 8, '=');   // the way to reach it
    } },
  // THE RELAY GALLERY — the Conduits' own wing.
  //
  // Zone B had two fighting rooms to zone A's five: the second kingdom was
  // thinner than the first, which is the wrong shape for a difficulty curve and
  // the wrong shape for a place. This is B's answer to A6 and A7 — a climb up
  // the cable risers to a relay that stopped answering, and the errand that
  // sends you there is the Oracle's.
  //
  // Composition (registry §4/§6): turret ZONER anchoring the bottom of the
  // climb, hopper PRESSURE on the mid ledges, one flier DISRUPTOR at the top.
  // Peak 5 in any one screen, under the measured ceiling of 9, and never two
  // disruptors. The solution shape is "kill the turret from cover before you
  // commit to the climb, because you cannot dodge on a ladder."
  B6: { zone: 'B', air: 12, w: 32, h: 24, exits: { B: 'B1' },
    // the turret moved one column off the mouth it guards: carving the
    // passage through both floor rows put its old footing over the hole
    ents: [['turret', 8, 22], ['hopper', 18, 18], ['flier', 13, 5],
           ['item', 22, 5, 'relay'], ['scrap', 3, 18, 30], ['plat', 9, 13, [0, -5, 3.4]]],
    build(g) {
      frame(g);
      // the way back down to B1 — carved through BOTH floor rows. It used to
      // open row 23 only, under a still-solid row 22: the D4/E4 fault class,
      // found by the kingdom-5 audit's two-deep probe (an edge-only count
      // calls this open). The relay gallery — the whole room, errand item
      // and all — could be neither entered nor left.
      rect(g, 3, 22, 6, 23, '.');
      // the risers: staggered, so the climb is a route and not a stack
      hline(g, 2, 7, 19, '='); hline(g, 12, 17, 19, '=');
      hline(g, 16, 22, 15, '='); hline(g, 4, 9, 11, '=');
      hline(g, 13, 19, 8, '='); hline(g, 20, 24, 6, '=');
      hline(g, 10, 15, 22, '^');              // the floor is not a place to fall
    } },
  B2: { zone: 'B', w: 60, h: 17, exits: { L: 'B1', R: 'B3', B: 'V2', T: 'B7' },
    // The hall used to ask the same turret+hopper question twice. The second
    // pair's turret is the BREAKER now (taught one room back): mid-hall the
    // hopper's leap and the surge's floor wave stack into a genuinely new
    // read — be airborne on the wave's beat WITHOUT landing under the leap.
    // Solution shape: bait the vent from the 42-45 ledge, drop in behind the
    // wave, kill the breaker in its window, then take the hopper on open
    // ground. Threat and peak unchanged (turret and surge are both 2).
    ents: [['turret', 20, 15], ['hopper', 24, 15], ['surge', 38, 15], ['hopper', 42, 15], ['guard', 50, 15], ['scrap', 14, 15, 10], ['riddle', 55, 15, 1], ['secret', 51, 10, 'collar']],
    build(g) {
      frame(g); openR(g);
      rect(g, 0, 8, 0, 11, '.');            // entry from B1 (upper left)
      hull(g, 1, 8, 3, 165);                // left ledge — was a flat rect
      hline(g, 28, 31, 15, '^');            // spike strip
      // THE BRITTLE RAIL. Stand on it and cut down. Without the Grounding
      // Crest that is simply death, which is exactly why nobody finds this
      // before they have it.
      // Row 15 is the live rail; row 16 stays a solid floor slab that has to be
      // broken separately. Making BOTH rows hazard would have handed the vault
      // to anyone with the crest for free — hazard tiles are not solid, so she
      // would simply have fallen through without ever cutting anything.
      hline(g, 43, 46, 15, 'v'); hline(g, 43, 46, 16, 'B');
      hline(g, 27, 32, 11, '=');
      hline(g, 2, 4, 4, '='); hline(g, 5, 7, 7, '='); hline(g, 2, 4, 10, '=');
      hline(g, 42, 45, 12, '='); hline(g, 50, 53, 10, '=');
      // the way UP to B7 — declared, never carved. Hole matches B7's floor
      // opening at 13-16; one more shelf bridges the left ladder to it.
      rect(g, 13, 0, 16, 0, '.');
      hline(g, 8, 11, 2, '=');
    } },
  // (TALONHOST's hall opens when the kingdom has been played: the agent UNDERTOW
  // purified — progress.js, chapter two's road; a save past the eagle keeps it)
  B3: { zone: 'B', w: 32, h: 17, exits: { L: 'B2', R: { to: 'B4', flag: 'sageTame_GB1D', or: ['bossBrood'], robo: 1, why: 'gate_brood_ward' }, B: 'C1' },
    // The Oracle no longer stands in the corridor. Her PARLOR is the depth
    // door at mid-room (GATE_ROOM B3, the A0/A0B booth pattern): walk UP into
    // the cable-shrine and she is inside, in a place of her own — the same
    // promotion Ratchet got when the meadow stopped being his shop floor.
    ents: [['bench', 9, 15], ['term', 22, 15, 2], ['trial', 25, 15]],   // the pod stands clear of the parlor door at 16 (tests/pod-door.cjs)
    // One way down, at 4-6, into C1's ceiling. There used to be a second hole
    // at col 30, cut so the seam check found the floor open over C1's two dead
    // columns — C1 was declared 32 wide and built 30, so its lid read open at
    // 30-31 and this floor was punched to "answer" it. Falling through it
    // dropped her down a void strip behind C1's east wall. C1 is 30 wide now,
    // the strip does not exist, and neither does the hole.
    build(g) { frame(g); openL(g); openR(g); rect(g, 4, 15, 6, 16, '.'); } },
  // THE ORACLE'S PARLOR (kingdom 2's own interior, the B-side of A0B): a
  // one-room den behind the cable-shrine in B3 where mono actually LIVES —
  // the CRT face on its shroud of dead cables, reading a river of data in the
  // dark. Dressing mimics the Conduits backdrop per the mimic rule (cable
  // drapery, a rack loft, junction clutter); the procedural interior is a
  // stand-in — the authored plate is queued (ART_QUEUE §2h, oracleInterior).
  B3B: { zone: 'B', indoor: 1, w: 30, h: 17, exits: {},
    ents: [['npc', 16, 15, 'mono'], ['scrap', 21, 15, 25]],
    build(g) {
      frame(g);
      hline(g, 18, 22, 12, '=');          // the rack loft over her data corner
    } },
  // THE AERIE (owner, 2026-12-07: "a different background, needs a wider screen, needs so much interaction"):
  // TALONHOST's arena, built on the owner's painting of the top of a broken relay mast (js/aerie.js) — 48 wide, the
  // painted deck her floor, the two dishes her perches, the breakable wall to B5 above the raised deck at its east end
  // (46 wide)
  B4: { zone: 'B', sky: 1, w: 46, h: 17, aerie: 1, exits: { L: 'B3', R: 'B5' },
    ents: [['boss', 23, 15, 'brood']],
    build(g) {
      frame(g); openL(g);
      if (typeof aerieBuild === 'function') aerieBuild(g);
      else { rect(g, 42, 11, 43, 14, 'B'); rect(g, 44, 11, 45, 14, '.'); }
      skyLid(g);                            // the top of the mast: open sky over it, no roof plate
    } },
  // The east side leads where the three-sigil vault leads (V1), so it opens on
  // the vault's own condition: an open side door was the way around the lock.
  // THE CACHE IS THE CONDUITS' SAGE NOW (owner, 2026-11-21): the climb to the
  // Prism Prowler is sealed by the same three seals as the vault — the
  // CARRIER's, the swamp crocodile's and UNDERTOW's (js/conduits-road.js). She
  // can break the ceiling; the seal at the top of the shaft holds until the
  // vault turns (the A3 hatch's pattern: a refused climb, said why).
  B5: { zone: 'B', w: 32, h: 17, exits: { L: 'B4', T: { to: 'X1', flag: 'vaultOpen', robo: 1, why: 'gate_cache_seal' }, R: { to: 'V1', flag: 'vaultOpen', why: 'gate_vault_side' } },
    ents: [['chest', 12, 15, 'phantom'], ['scrap', 16, 15, 25], ['riddle', 19, 15, 2], ['vault', 21, 15],
           ['bench', 26, 15]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g); openL(g); openR(g); hline(g, 8, 15, 12, '=');
      // (its west sill stands at the aerie's raised deck, two tiles up, so the join to B4 agrees on both sides: js/aerie.js)
      rect(g, 0, 13, 0, 14, '#');
      // the secret shaft up to the Crystal Cache — the kingdom's true end,
      // beyond TALONHOST, behind a breakable ceiling
      rect(g, 6, 0, 8, 0, '.'); rect(g, 6, 1, 8, 1, 'B');
      hline(g, 3, 6, 11, '='); hline(g, 5, 8, 7, '='); hline(g, 4, 7, 4, '=');
    } },
  // THE CACHE'S ANTECHAMBER — and the first room that is the kingdom's OWN.
  // Kingdom X's three moves (FOE_MOVES 'bat@X' / 'crawler@X' / 'hopper@X' in
  // js/entities.js) were filed against a roster this room did not have: the
  // four X rooms declared no machines at all, so glint / facet / refract were
  // declared and never met — the anti-pattern tests/artbible.cjs exists to
  // catch for art. The Cache's floor is level 5 (FOE_ZONE_LV.X), so anything
  // standing here lands with four points and buys its move on a fresh save.
  //
  // shapes:    the AIR LANE (glint — the bat's dive leaves splinters hanging
  //            where it passed) and the TOLD DESTINATION (refract — the
  //            hopper paints its landing spot on the floor before it leaves)
  // solution:  let the bat dive at the door and step OUT of its line, not
  //            along it; then read the paint, stand off it, and take the
  //            hopper the frame it comes down where the floor said it would
  // failure:   running the lane the bat just cut, or standing on the honest
  //            arc's landing because that is where a hopper has always come
  //            down — down here the floor is the read, not the body
  // lesson:    station 2 for both (combat-education §1): each shape live, in
  //            isolation, on its own PLANE — the bat owns the air over the
  //            ledge, the hopper the floor past it, ten tiles apart so the
  //            hopper+flier "both vertical" caution (ENEMY_MATRIX §1) never
  //            stacks them in one lane. This is the rehearsal of what PRISM
  //            examines: its slot is mixup / identification (GLOBAL_REGISTRY
  //            §4) and LIGHT SPLIT tells its destination in three glowing
  //            spots — refract is that read on a machine she already knows,
  //            with the same TELL_SWIPE crouch a plain hopper wears, so the
  //            identification is made off the paint and nothing else.
  // budget:    3 per screen in encounter-gen points (pressure 2 + the bat,
  //            which tests/threat.cjs does not price); registry value 1.
  //            Rest beat follows either way: V1B is the Kerf's home and
  //            stays enemy-free, and B5 behind her is PRISM's approach.
  //
  // The bat needs rock at dive height — a bat dives from where it hangs, and
  // from this room's roof a dive stops nine rows short of the floor — so it
  // hangs under a SPAR of seam crystal grown down from the roof over the
  // ledge (spar(): an object of the room's own backdrop, per the mimic rule,
  // never a bare step). Procedural stand-in; the plate is queued as
  // ART_QUEUE §2ca (cacheSpar). The hopper stands between the ledge's end
  // and the Kerf's door (at 0.75 → tile 24), so the door is past it and the
  // ledge behind her is the perch to read the paint from.
  V1: { zone: 'X', w: 32, h: 17, exits: { L: 'B5' },
    ents: [['chest', 12, 15, 'rl:aegis'], ['scrap', 5, 15, 60], ['scrap', 8, 15, 60], ['scrap', 16, 15, 60], ['scrap', 19, 15, 40], ['term', 9, 15, 4],
           ['bat', 10, 6], ['hopper', 20, 15]],
    build(g) { frame(g); openL(g); hline(g, 8, 15, 11, '='); spar(g, 6, 14, 5, 'cacheSpar'); } },
  // THE KERF (kingdom X's own interior, the X-side of A0B/B3B/C5B/D1B/E1B):
  // a one-room cutting shop inside a split boulder in the wall of V1, the
  // Cache's antechamber, where the last of the Deaf System's cutters LIVES.
  // She is the doorkeeper of the deepest secret in the game: the buried half
  // of the purifier is one room from her own door.
  //
  // WHY THERE IS A PERSON AT THE BOTTOM OF THE WORLD. She was stamped with
  // dead receivers at the factory, so the Song never reached her and she has
  // never once been switched off (npcLive's NPC_AWAKE in js/game.js — the
  // cell economy is closed and exact, and she is the one machine that never
  // needed one). The Deaf System quarried this seam; she cut what came out of
  // it. A whole purifier is the only thing left that can burn the Song out of
  // anything, so she split it: one end laid where a clever machine would find
  // it and forge it, the other buried next door, and she sat down at the last
  // room before it and has not moved since. The Prowler up the shaft is hers
  // too, and so is the Grounded Vault below — a lock made of live current is
  // the lock a machine that cannot be sung to would build.
  //
  // Dressing mimics the Cache backdrop per the mimic rule (crystal-veined
  // rock, cut spoil, strung signal cable); the procedural interior is a
  // stand-in — the authored plate is queued (ART_QUEUE §2aq, kerfInterior).
  // The rises are OBJECTS from this room's own backdrop and nothing else: a
  // mound of her cut spoil, and a sagging cable rack over the workface. No
  // bare step anywhere (NO RIGHT ANGLES).
  V1B: { zone: 'X', indoor: 1, w: 30, h: 17, exits: {},
    ents: [['npc', 15, 15, 'kerf'], ['scrap', 19, 11, 45]],
    build(g) {
      frame(g);
      // the tailings of everything she ever cut, heaped between the door and
      // her workface — she is standing behind her own spoil, and the walk in
      // goes OVER it. mound() is one tile per column with feet on the ground
      // at both ends, so it is a rise she strolls up rather than a step.
      mound(g, 6, 12, 2, 'kerfSpoil');
      // the cable rack over the workface: strung, sagging two rows east, so
      // the low end is a hop off the floor and the crest is the climb. The
      // scrap is at the high end, which is what the climb pays.
      gantry(g, 18, 25, 12, 2);
    } },
  // THE GROUNDED VAULT. There is no door and no key. The only way in is to
  // stand ON a live hazard rail — which is fatal without the Grounding Crest —
  // and cut through the brittle section of it. Until somebody does that, this
  // room does not exist on the map, because the map only ever draws rooms that
  // have actually been stood in.
  //
  // ...AND THE VAULT IS THE KINGDOM'S MIXED EXAM (encounter-gen §2): the two
  // GROUND shapes the Cache owns, paired, with the room's own furniture as the
  // perch to read them from. She drops in through the hole at 9..12 onto the
  // ledge or the floor beside the bench; the machines hold the empty right
  // half and come to her.
  //
  // shapes:    the TOLD DESTINATION (refract — the hopper's painted landing)
  //            and the FLOOR BEHIND IT (facet — the crawler's lunge sweeps a
  //            lance across the floor it just left)
  // solution:  hold the left under the ledge; read the paint and stand off
  //            it, punish the hopper's landing; the crawler arrives second
  //            and is taken HEAD-ON off the ledge — its lance owns the floor
  //            behind it, so the old step-behind is the one answer not to give
  // failure:   chasing the hopper right, into the crawler's lane: she lands
  //            between the lance and the next painted spot, and both are
  //            places she was told about
  // lesson:    station 3 (graded use) for refract after V1's rehearsal, and
  //            the Cache's only pairing of its two ground reads — one room,
  //            once, the way every zone gets exactly one mixed exam
  // budget:    4 in encounter-gen points (two pressure); registry value 2 per
  //            screen. The bench is the rest beat, in the room, as CV2 has it.
  // ============ THE SILT MIRE — Kingdom 2's swamp (owner, 2026-11-21) ============
  // "The crocodile should live in a swamp, watery swamp... dragonflies flying,
  // mosquitoes... just like we entered gates for the caves in the first
  // kingdom, this time we need to enter something else... Maybe I will need a
  // boat to reach it... a wooden raft that is operated by an NPC."
  //
  // UNDERTOW drowned the data canals; under the Conduits they rotted into a
  // swamp. The way in is a DRAIN CULVERT off the long conduit (B2, GATE_ROOM),
  // not a cave mouth. Everything that moves here — the raft, Bilge who poles
  // it, the water and its insects — lives in js/conduits-road.js; these are
  // only the ground. Water is open rows over a solid bed: the bed keeps a body
  // from falling out of the world, and k2Water decides that a body below the
  // surface is in the water, not standing on the bed.
  //
  // THE OUTFALL: the culvert's mouth on the left, the dock, Bilge's raft, and
  // forty-five tiles of water to the far bank. The dock's rotten planks (6-8)
  // break straight down into the spillway where his pole was lost (his errand).
  SW1: { zone: 'B', sky: 1, mus: 'swamp', w: 64, h: 17, exits: { R: { to: 'SW2', flag: 'ferryPaid', why: 'k2_ferry_need' }, B: 'SW5' },
    ents: [['ferry', 10, 15], ['scrap', 6, 15, 20]],
    build(g) {
      frame(g); openR(g);
      rect(g, 12, 15, 56, 15, '.');           // the water (k2Water SW1): open over a solid bed
      rect(g, 6, 15, 8, 16, 'B');             // the dock's rotten planks, down to the spillway
    } },
  // THE SPILLWAY: the drain under the dock, and Bilge's errand. Two runs of
  // spikes, each wider than any jump: only a jump AND the dash at its top
  // crosses (NULLFANG's gift, the kingdom's first exam of it). Every fall
  // sends her back to where she dropped in — the errand is meant to be hard.
  // The pole lies at the far end; the culvert there climbs back to the dock.
  SW5: { zone: 'B', mus: 'swamp', w: 48, h: 17, exits: { T: 'SW1' },   // the drop's way back is the culvert at the far end
    ents: [['k2pole', 42, 15]],
    build(g) {
      frame(g);
      rect(g, 6, 0, 8, 0, '.');               // the hole she broke, overhead (the culvert is the way back)
      rect(g, 10, 15, 22, 15, '.'); hline(g, 10, 22, 16, '^');  // the first run: 13 tiles of teeth
      rect(g, 27, 15, 39, 15, '.'); hline(g, 27, 39, 16, '^');  // the second: 13 more
    } },
  // THE REEDBANK: where the raft lands. A boardwalk across the reeds, and
  // east of it the bank HEAVES UP into a wooded rise; from its crest the way
  // goes on up into the high roost (40-43), and over the crest and down into
  // the drowned canal (SW6), the piranhas' water, which is the way on to the
  // wallow (owner, 2026-11-30: "there should be a watery challenge or passage
  // or chapter in the kingdom that has piranha"). The boardwalk's old rotten
  // drop into the wallow is gone with the wallow: it lies under the weir now.
  SW2: { zone: 'B', sky: 1, mus: 'swamp', w: 48, h: 17, exits: { L: 'SW1', T: 'SW4', R: 'SW6' },
    ents: [['bench', 6, 15], ['scrap', 24, 15, 20]],
    build(g) {
      frame(g); openL(g);
      // the rise: one tile a column off the reeds, ten tall at the crest
      for (let x = 27; x < 47; x++) { const h = Math.min(10, x - 26); for (let y = 15 - h; y < 15; y++) put(g, x, y, '#'); }
      rect(g, 40, 0, 43, 0, '.');             // the way up out of the crest
      rect(g, 47, 1, 47, 4, '.');             // over the crest and on: the canal's seam (SW6)
    } },
  // ============ THE DROWNED CANAL — the piranhas' water (owner, 2026-11-30) ============
  // "As for the second kingdom, where there is water, the theme is water, so
  // there should be a watery challenge or passage or chapter in the kingdom that
  // has piranha, fish inside water, so if you fall down, you get hit."
  //
  // Three rooms on the required road, between the reedbank and MIREJAW: the
  // crocodile's water is his fight, so the fish have their own before it, and
  // the wallow is reached only through them. Everything that floats, swings,
  // drifts or swims here lives in js/drowned.js (the water, her swimming, the
  // flotsam) and js/piranha.js (the schools); these are only the ground. Water
  // is open rows 12-14 over the floor's bed, surface row 12 (DC_WATER).
  //
  // SW6, THE DROWNED CANAL (open sky). The reedbank's crest runs down into it.
  // shapes:   the school under the surface (tracks her shadow); the fin and the
  //           leap from the water at a low jump; the swarm if she falls in
  // solution: hop the bobbing flotsam with FULL jumps — the fins rise and
  //           circle, nothing leaves the water at a high jump; the buoy dips
  //           deep and the rusted lid sinks: keep moving off them
  // failure:  short hops over the surface draw the leap; lingering on the lid
  //           puts her in, and the school bites until she climbs out
  // lesson:   station 1-2 (safe read from the crest, cheap rehearsal) for the
  //           piranha's fin -> leap and its swarm
  // budget:   2 (two small schools, swarm); the islet between them is the rest
  SW6: { zone: 'B', sky: 1, mus: 'swamp', w: 48, h: 17, exits: { L: 'SW2', R: 'SW7' },
    ents: [['scrap', 24, 11, 30]],
    build(g) {
      frame(g);
      rect(g, 0, 1, 0, 4, '.');               // from the reedbank's crest (row 5)
      rect(g, 47, 1, 47, 11, '.');            // into the culvert run (ground row 12)
      // the crest comes down one tile a column to the shore at the surface;
      // the islet and the far shore rise and fall the same way, and every
      // shoulder goes on under the water instead of ending in a face
      dcBank(g, 0, [10, 9, 8, 7, 6, 5, 4, 3, 3, 3, 3, 2, 1]);
      dcBank(g, 21, [1, 2, 3, 4, 4, 3, 2, 1]);            // the islet between the two waters
      dcBank(g, 40, [1, 2, 3, 3, 4, 4, 3, 3]);            // the far shore
    } },
  // SW7, THE CULVERT RUN (under the reedbank's roots). The canal runs east
  // into a vault with a CURRENT in it: waterlogged planks come up at its head,
  // drift east and go under at the whirl by the islet; one sinks under her if
  // she stands on it. The vault's roof sags low over the middle of the run.
  // Past the islet, a pipe on two chains swings over the last water.
  // shapes:   the leap at every low hop (the roof forbids a high one); planks
  //           that sink under her weight; a current that carries her and them
  // solution: hop plank to plank forward, low, and STRIKE the fish as it
  //           breaks the surface (or move before it arrives); off the front
  //           plank onto the islet before the whirl; ride the swinging pipe at
  //           the top of its swing and step off onto the far shore
  // failure:  standing on a plank sinks her into the school; a hop that waits
  //           is met in the air; missing the pipe is the water under it
  // lesson:   station 3 (graded use) of the leap, paired with the planks and the
  //           roof; MIREJAW (the exam of the water) is two rooms on
  // budget:   4 (two schools under a roof, current); the islet is the rest beat
  SW7: { zone: 'B', mus: 'swamp', w: 48, h: 17, exits: { L: 'SW6', R: 'SW8' },
    ents: [],
    build(g) {
      frame(g);
      rect(g, 0, 1, 0, 11, '.'); rect(g, 47, 1, 47, 11, '.');
      dcBank(g, 0, [3, 3, 3, 3, 2, 1]);                   // the west shore
      // the vault's roof, sagging low over the middle of the run: grown down
      // from the lid one tile a column, so it is a hanging mass, never a lintel
      const roof = [1, 2, 3, 4, 5, 6, 7, 7, 8, 8, 7, 8, 8, 7, 6, 5, 4, 3, 2, 1];
      for (let i = 0; i < roof.length; i++) for (let y = 1; y <= roof[i]; y++) put(g, 9 + i, y, '#');
      dcBank(g, 28, [1, 2, 3, 4, 4, 3, 2, 1]);            // the islet by the whirl
      dcBank(g, 44, [2, 3, 3, 3]);                        // the far shore
    } },
  // SW8, THE WEIR HEAD: the bank above the broken weir, the pod before the
  // crocodile, and the weir's sill broken through: the water pours down into
  // the wallow, and so does she (ledger: a door in a floor is a hole in broken
  // ground). No fight here — this is the rest before the exam.
  SW8: { zone: 'B', mus: 'swamp', w: 32, h: 17, exits: { L: 'SW7', B: 'SW3' },
    ents: [['bench', 7, 12], ['scrap', 26, 9, 30]],
    build(g) {
      frame(g);
      rect(g, 0, 1, 0, 11, '.');
      dcBank(g, 0, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2]);
      // past the sill, what is left of the weir: its broken shoulder heaped against the wall
      dcBank(g, 20, [4, 5, 6, 6, 5, 5, 6, 7, 7, 7, 7, 7]);
      rect(g, 16, 12, 19, 16, '.');            // the broken sill: down into the wallow
    } },
  // THE HIGH ROOST: the canopy over the reeds, where the cable-trees' crowns
  // meet. A cache of what the canal-keepers hid, and the long view.
  SW4: { zone: 'B', sky: 1, mus: 'swamp', w: 48, h: 17, exits: { B: 'SW2' },
    ents: [['chest', 20, 15, 'phantom'], ['scrap', 30, 15, 40], ['scrap', 34, 15, 30]],
    build(g) {
      frame(g);
      rect(g, 40, 15, 43, 16, '.');           // the climb in from the reedbank's crest
      mound(g, 8, 18, 3, 77);
    } },
  // THE WALLOW: MIREJAW's pool (js/mirejaw.js). Open water from wall to wall
  // with four islands in it (owner, 2026-11-21: "a swamp with water, platforms
  // on the water, like small islands. The crocodile will go inside the water
  // and come out jumping or biting"). The islands are mounds on the bed — their
  // shoulders slope under the surface, nothing stands in a square — and every
  // gap between them is a jump, so the danger is never the gap: it is what is
  // in it. She drops in through the broken weir (SW8) onto the second
  // island; the culvert on the east bank wakes when he is beaten. The camera
  // pulls back (camFit) so the whole pool is one picture. No piranhas here:
  // this water is his fight (js/piranha.js PIR_ROOMS leaves it out).
  SW3: { zone: 'B', mus: 'swamp', camFit: 1, w: 40, h: 17, exits: { T: 'SW8' },   // the drop's way out is the culvert, once woken
    ents: [['boss', 29, 12, 'mirejaw']],
    build(g) {
      frame(g);
      rect(g, 16, 0, 19, 0, '.');             // the broken weir overhead (the culvert is the way out)
      rect(g, 1, 12, 38, 14, '.');            // the pool (k2Water SW3): the bed is rows 15-16
      mound(g, 0, 9, 4, 301);                 // the west bank
      mound(g, 13, 22, 4, 302);               // the island under the boardwalk
      mound(g, 26, 32, 4, 303);               // the east island
      mound(g, 34, 39, 4, 304);               // the east bank, under the culvert
    } },
  V2: { zone: 'X', w: 32, h: 17, exits: { T: { to: 'B2', at: 44 } },
    ents: [['chest', 11, 15, 'nine'], ['scrap', 4, 15, 80], ['scrap', 17, 15, 80],
           ['scrap', 8, 11, 60], ['bench', 14, 15], ['term', 6, 15, 4],   // (stays: the vault is a pit she drops into — see SAVE POINTS ARE FOR CRITICAL PLACES)
           ['hopper', 26, 15], ['crawler', 22, 15]],
    build(g) {
      frame(g);
      rect(g, 9, 0, 12, 0, '.');            // the hole she cut, overhead
      hline(g, 6, 10, 11, '='); hline(g, 13, 17, 8, '=');
    } },
  // ============ ZONE X — Crystal Cache (secret) ============
  X1: { zone: 'X', w: 32, h: 17, exits: { B: 'B5' },
    // The second sword is discovered after the Prowler. It unlocks permanent
    // dual swords; the separate connector is recovered later in C4.
    ents: [['boss', 20, 15, 'prism'], ['chest', 24, 15, 'nine', 'bossPrism'], ['scrap', 4, 15, 20], ['riddle', 3, 15, 7],
           ['secret', 29, 15, 'crystal2']],
    build(g) {
      frame(g);
      rect(g, 6, 15, 8, 16, '.');           // floor opening back down to B5
      hline(g, 12, 17, 11, '='); hline(g, 20, 24, 8, '=');
    } },
  // ============ ZONE C — The Foundry ============
  // 30 WIDE, AS BUILT. The def said 32 while the walls stood at 0 and 29, so
  // columns 30-31 were a two-tile void strip behind the east wall that the
  // camera scrolled into and the lid and floor were open over. The room is the
  // width of its walls now; both vertical exits keep her x, and both openings
  // (4-6 up, 22-25 down) sit well inside it.
  C1: { zone: 'C', w: 30, h: 34, exits: { T: 'B3', B: 'C2' },
    // The shaft's two fliers sat ten tiles apart in Y — one screen — and the
    // audit missed it because it only slid a window sideways, which in a room
    // 30 wide and 34 tall is the whole room. Descending past two disruptors
    // with nothing to stand on is the worst version of the forbidden pair: you
    // cannot even choose which one to answer. The lower one is a hopper now,
    // holding the ledge at y=23 that the descent has to land on.
    //
    // THE KILN'S FIRST ROOM (registry §6.4: a new machine gets one room to be
    // read in — its own screen window holds it ALONE here, threat 2). It
    // replaces the last flier: the kingdom's first screen now asks its OWN
    // question — the vent on the third rung charges as you descend toward it,
    // and the air over the ledge is briefly not yours — instead of re-asking
    // zone A's flier question on the way in. Solution shape: land the rung's
    // far half through the tell, cross on the beat's quiet or punish the
    // 0.95 s of open grates; failure mode: dropping straight down the vent's
    // lane during the blow meets the column mid-fall.
    ents: [['plat', 12, 22, [0, -8, 4.6, 2]], ['mod', 26, 18, 'wall'], ['kiln', 6, 12], ['hopper', 8, 22], ['turret', 20, 27], ['scrap', 3, 23, 15], ['riddle', 6, 23, 3], ['secret', 8, 23, 'sigil3']],
    build(g) {
      hline(g, 0, 29, 0, '#'); rect(g, 0, 32, 29, 33, '#');
      vline(g, 0, 0, 33, '#'); vline(g, 29, 0, 33, '#');
      rect(g, 4, 0, 6, 0, '.');             // top opening from B3
      // the rungs: same landing rows as always (the vent's timing is tuned
      // to them), only the free end changes — chip() breaks its squared lip
      // into a fallen tile instead of leaving it a ruled bar
      chip(g, 1, 10, 5, 'L'); chip(g, 18, 28, 9, 'R');
      chip(g, 1, 12, 13, 'L'); chip(g, 16, 28, 18, 'R');
      chip(g, 1, 10, 23, 'L'); chip(g, 14, 24, 27, 'R');
      hline(g, 8, 14, 31, '^');
      rect(g, 22, 32, 25, 33, '.');         // bottom opening to C2
    } },
  // THE POUR GALLERY — the Foundry's wing, and the room that makes the Tinker's
  // errand a thing you do in his own kingdom. He asks for four gun emplacements
  // silenced; the Foundry shipped two. Two more live here, in a crossfire that
  // the registry allows only when the room provides a line that breaks one of
  // them — so the gallery is built around a central pour column you can put
  // between yourself and either gun, and the crawler is what stops you camping
  // behind it.
  // The Tinker LIVES here now (kingdom 3): the depth door at the right end of
  // the gallery (GATE_ROOM C5, the A0/A0B booth pattern) leads into his
  // workshop, C5B — and the second turret sits on the platform directly over
  // his doorway. The errand was always "silence the four guns"; now two of
  // them are the guns outside his own door, and the wing that holds his
  // errand's targets is also the wing where he hands it out.
  C5: { zone: 'C', w: 32, h: 19, exits: { R: 'C2' },
    ents: [['turret', 4, 17], ['turret', 27, 11], ['crawler', 16, 17],
           ['scrap', 15, 11, 35], ['saw', 20, 17, [5, 0, 2.6]],
           // a leaf has to PAY. This one cost a fight and a saw run and gave
           // back a handful of scrap, which is a toll, not a discovery.
           ['chest', 3, 8, 'cr:forge']],
    build(g) {
      frame(g); openR(g);
      rect(g, 14, 4, 17, 15, '#');            // the pour column: the cover
      hline(g, 2, 8, 13, '='); hline(g, 23, 30, 13, '=');
      hline(g, 9, 13, 8, '='); hline(g, 18, 22, 8, '=');
      hline(g, 9, 12, 17, '^'); hline(g, 19, 22, 17, '^');
    } },
  // THE TINKER'S FORGE (kingdom 3's own interior, the C-side of A0B/B3B): a
  // one-room smithy behind the quench-hood door in C5 where Patch-7 actually
  // WORKS — the copper-domed unit at his own hearth instead of standing in
  // the traffic of the pour hall. Dressing mimics the Foundry backdrop per
  // the mimic rule (a slag-crusted tool loft, ladle clutter, the hearth's
  // molten light); the procedural interior is a stand-in — the authored
  // plate is queued (ART_QUEUE §2k, forgeInterior). Per the kingdom bench
  // audit (see A0B) this roof is also zone C's rest: the Foundry had NO
  // touchable bench at all, so a death anywhere in the kingdom respawned
  // her a kingdom back in B3. The forge pod is the retry loop's fix, placed
  // where the story already built shelter.
  C5B: { zone: 'C', indoor: 1, w: 30, h: 17, exits: {},
    ents: [['npc', 16, 15, 'patch'], ['gone', 21, 15], ['scrap', 6, 11, 25]],
    build(g) {
      frame(g);
      hline(g, 3, 9, 12, '=');            // the slag-crusted tool loft
    } },
  // EACH SAGE NEEDS THE LAST ONE'S GIFT (owner, 2026-11-21): FURNACE CHOIR's
  // hall opens to the swords the Prowler gave back, and the Archives below
  // open once TALONHOST — whom only the Foundry's throw brings down — is purified.
  C2: { zone: 'C', w: 60, h: 17, exits: { T: 'C1', R: { to: 'C3', flag: 'bossPrism', robo: 1, why: 'gate_furnace_swords' }, B: { to: 'D1', flag: 'bossBrood', robo: 1, why: 'gate_archives_talon' }, L: 'C5' },
    // Patch-7 no longer stands in the corridor — his forge is behind the
    // depth door in C5 (the same promotion Ratchet and the Oracle got).
    // And the door to that wing WORKS now: exits.L said C5 since the wing
    // was built, but the build never carved openL, so the Pour Gallery —
    // with two of the errand's four guns in it — sat sealed behind a solid
    // frame wall. Found walking the wall, not the graph: deadend.cjs reads
    // exits, and exits lie when the wall disagrees.
    //
    // The kiln recurs here (taught one room up), replacing the first blob:
    // it sits hard against the spike run's landing, so the crossing is a
    // read — bait the blow from the spikes' far lip, cross behind the plume,
    // take the pot in its spent window before the turret's next arc. Threat
    // and peak unchanged (blob and kiln are both 2); the hall keeps its
    // second blob, so zone C's denial lesson still stands where it stood.
    ents: [['plat', 33, 12, [5, 0, 3.6]], ['kiln', 16, 15], ['turret', 22, 15], ['hopper', 42, 15], ['guard', 46, 15], ['blob', 55, 15], ['scrap', 5, 15, 12],
           ['saw', 40, 15, [6, 0, 3.0]],
           ['bench', 28, 15]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g); openR(g); openL(g);
      rect(g, 22, 0, 25, 0, '.');           // ceiling opening from C1
      hline(g, 8, 13, 15, '^'); hline(g, 33, 38, 15, '^'); hline(g, 48, 52, 15, '^');
      hline(g, 9, 12, 11, '='); hline(g, 47, 52, 11, '=');
      rect(g, 18, 15, 20, 16, 'B');         // breakable floor → D1
    } },
  C3: { zone: 'C', w: 32, h: 17, exits: { L: 'C2', R: 'C4', T: 'C6' },
    ents: [['boss', 22, 6, 'atlas'], ['plat', 7, 9, [9, 0, 4.2]]],
    build(g) {
      frame(g); openL(g);
      hline(g, 5, 8, 11, '='); hline(g, 21, 24, 11, '='); rect(g, 28, 11, 29, 14, 'B');
      rect(g, 30, 11, 31, 14, '.');       // the passage behind the secret wall
                                          // (same fault as B4's: the frame
                                          // stayed solid behind the breakable)
      hline(g, 19, 25, 6, '#');           // the dragon's roost ledge, high right
      // the way UP to C6 — declared, never carved. Hole matches C6's floor
      // opening at 11-14. The roost is the DRAGON's, not a rung — she cannot
      // reach it (5 rows from the shelves, jump clears 3) — so the climb is
      // its own ladder off the right shelf, 3-row steps like A3's.
      rect(g, 11, 0, 14, 0, '.');
      hline(g, 17, 20, 8, '='); hline(g, 13, 16, 5, '='); hline(g, 12, 15, 3, '=');
    } },
  C4: { zone: 'C', w: 32, h: 17, exits: { L: 'C3' },
    ents: [['chest', 10, 15, 'slot'], ['scrap', 14, 15, 40], ['riddle', 6, 15, 4], ['secret', 23, 15, 'connector']],
    build(g) { frame(g); openL(g); } },
  // ============ ZONE D — Frozen Archives ============
  D1: { zone: 'D', w: 32, h: 17, exits: { T: 'C2', R: 'D2' }, ice: true,
    // The Nine-Lives Sage no longer stands in the draught. Their CARREL is the
    // depth door at mid-room (GATE_ROOM D1, the A0/A0B booth pattern): walk UP
    // into the leaning shelf-stacks and the sage is inside, in a place of
    // their own — the same promotion Ratchet, the Oracle and the Tinker got.
    ents: [['gone', 6, 15], ['term', 24, 15, 3]],
    // THE WAY UP IS A WAY UP (playtest, 2026-12-03: "the route arrow says 'go up 6m' with no
    // reachable way up; she stood under it 30 s"). The one ledge stood 11 rows under the hole
    // to C2: 352 px, past her jump (208) and her double jump (321). A second ledge under the
    // hole's east lip makes it two jumps: floor -> 11 -> 6 -> through (tests/archives-climb.cjs)
    build(g) { frame(g); openR(g); rect(g, 18, 0, 20, 0, '.'); hline(g, 15, 18, 11, '='); hline(g, 20, 23, 6, '='); } },
  // THE SAGE'S CARREL (kingdom 4's own interior, the D-side of A0B/B3B/C5B):
  // a one-room reading den dug into the frozen card-index behind the leaning
  // stacks in D1, where the Nine-Lives Sage actually KEEPS its ninth life —
  // the porcelain orb turning over an open ledger instead of hovering in the
  // corridor's draught. Dressing mimics the Archives backdrop per the mimic
  // rule (shelf stacks, card drawers, a reading loft, hoarfrost); the
  // procedural interior is a stand-in — the authored plate is queued
  // (ART_QUEUE §2m, carrelInterior). No ice flag: the carrel is the one floor
  // in the kingdom the frost never reached, which is the whole reason a sage
  // could live nine lives in it.
  D1B: { zone: 'D', indoor: 1, w: 30, h: 17, exits: {},
    ents: [['npc', 15, 15, 'sage'], ['scrap', 23, 11, 30]],
    build(g) {
      frame(g);
      hline(g, 20, 26, 12, '=');          // the reading loft over the index corner
    } },
  D2: { zone: 'D', w: 60, h: 17, exits: { L: 'D1', R: 'D3', T: 'D4', B: 'D5' }, ice: true,
    // The two fliers sat at y=6 and y=7 — the same screen — and the audit read
    // the heavier ground-level window three tiles below them and called the
    // room clean. On ice, where you cannot stop, being pushed by two things at
    // once is not a fight. The second is a hopper on the ledge now: it still
    // owns the air above the spikes, and on a slippery floor a leap you have to
    // read is worth more than a dive you cannot answer.
    //
    // THE RIME'S FIRST ROOM (registry §6.4: a new machine gets one room to be
    // read in — the kingdom's first screen holds it with nothing else on the
    // ground). The last flier is gone with it: the first screen of the
    // Archives now asks its OWN question — the coil's frost ring grows to a
    // told edge and SNAPS, and on ice, leaving a circle is a commitment you
    // make EARLY — instead of re-asking zone A's flier question at the door.
    // It is GLACIERE's absolute-zero read, taught a kingdom before the
    // guardian asks it for keeps: jumping does not answer a radius; distance
    // does. Solution shape: start walking the moment the ring is born, or
    // never enter it; then spend its 1.0 s of dark-core recovery. Failure
    // mode: reading the tell late and trying to stop your slide at the edge.
    //
    // AND THE WINGS ARE OPEN NOW. exits.T has named D4 and exits.B has named
    // D5 since the wings were built, but the build never carved either — the
    // Cold Stacks (with the index the Archivist's errand wants) and the whole
    // Lattice descent sat sealed behind an unbroken frame. Found by building
    // the grid and reading the rows, not the graph: deadend.cjs reads exits,
    // and exits lie when the wall disagrees (the C5 lesson, one kingdom up).
    ents: [['rime', 6, 15], ['guard', 25, 15], ['hopper', 41, 11], ['guard', 44, 15], ['turret', 57, 15], ['plat', 30, 10, [6, 0, 3.4]], ['scrap', 41, 11, 15], ['riddle', 21, 8, 5], ['secret', 41, 12, 'coin'],
           ['saw', 19, 15, [7, 0, 3.4]],
           ['bench', 54, 15]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g); openL(g); openR(g);
      rect(g, 15, 0, 18, 0, '.');           // up into the Cold Stacks (D4's chute)
      rect(g, 12, 15, 15, 16, '.');         // the shaft down to the Lattice (D5)
      hline(g, 8, 11, 15, '^'); hline(g, 30, 37, 15, '^'); hline(g, 46, 51, 15, '^');
      hline(g, 11, 15, 11, '='); hline(g, 46, 50, 11, '=');
      hline(g, 20, 23, 8, '='); hline(g, 40, 43, 12, '=');
      hline(g, 15, 18, 4, '=');             // the last rung under the Stacks' mouth
    } },
  // THE COLD STACKS — the Archives' wing.
  //
  // Zone D shipped with ONE fighting room, which made the game's second-hardest
  // kingdom also its thinnest: rest, fight, boss. The stacks are the climb the
  // Archivist sends you on, and they are built around the one thing this zone
  // owns that no other does — you cannot stop. Every ledge is a commitment.
  //
  // Composition: a guard ANCHOR at the top of the climb, because an anchor on
  // ice is a genuinely new problem (you must arrive at a stop to use its
  // window); one flier DISRUPTOR and one crawler PRESSURE below it. Peak 6.
  // The rime recurs here (taught at the kingdom's door), replacing the flier
  // on the mid-climb shelf: the ring closes over the very rung the ascent has
  // to land on, so the climb is a read — wait below through the snap, then
  // take the rung and the coil in its 1.0 s dark-core window before the
  // guard's shelf. Threat and peak unchanged (flier and rime are both 2), and
  // the Stacks keep their one disruptor slot empty, which is what the D2
  // audit already demanded of this wing.
  // ...AND THE STACKS RISE TO THE PEAKS (2026-12-04): the shaft at the top-left corner leads up to D7,
  // HOARFROST's eyrie (js/hoarfrost.js). One deck is the way up to it: under the hole at row 3, a double jump
  // over the climb's row-9 deck (a row-6 deck between them was taken away by js/kingdom-ground.js kgDeckPrune:
  // nothing needed it) — and the shaft is the hole in the Peaks' floor she climbs out of (tests/hoarfrost.cjs A).
  D4: { zone: 'D', w: 34, h: 21, exits: { B: 'D2', T: 'D7' }, ice: true,
    ents: [['guard', 28, 7], ['rime', 12, 9], ['crawler', 7, 18],
           ['item', 30, 7, 'index'], ['scrap', 4, 12, 40], ['plat', 16, 15, [7, 0, 3.2]]],
    build(g) {
      frame(g);
      hline(g, 2, 9, 19, '='); hline(g, 24, 32, 16, '=');
      hline(g, 3, 10, 13, '='); hline(g, 20, 27, 12, '=');
      hline(g, 9, 15, 9, '='); hline(g, 24, 32, 8, '#');   // the shelf the guard holds
      hline(g, 11, 22, 20, '^');               // the floor of the stacks is not floor
      // the way back down to D2 — carved LAST, and BOTH floor rows. The old
      // build carved row 20 only, before the spike line: frame()'s row 19
      // stayed solid over the hole and the spikes then repaved the hole
      // itself, so the Stacks' one declared exit was a chute you could see
      // and never fall through (the D2 seal's little sibling, found the same
      // way — by reading the built rows, not the graph).
      rect(g, 15, 19, 18, 20, '.');
      hline(g, 2, 7, 3, '=');                             // the way up to the Peaks
      rect(g, 3, 0, 6, 0, '.');                           // ...and the shaft (D7's floor, cols 3-6)
    } },
  // GLACIERE'S ICE (owner, 2026-12-03: "a unicorn that jumps between ice platforms in a snowy environment.
  // Now, since we are able to zoom out a little bit in bosses, we can make the boss fight for this one a
  // bigger scene, a bigger space ... it should lead the character to find and reach and jump after the
  // unicorn to hit it"). Wider (44, NULLFANG's A4: the fight's frame is the arena fitted, 15% in, sliding
  // sideways — js/engine.js BOSS_FRAME_IN) and grown to the right, so the door to D2 and the floor's way
  // down to E1 (cols 15-17, sealed until she is purified) stand where they always stood. Five perches of
  // ice, each the way up to the next (terrain-doors: a deck only where it is the way up), each one the
  // player can reach with what she has by now — the low pair 4 tiles over the floor (one jump), the middle
  // pair 3 over those (one jump from a low perch, or the jets from the floor), the crown 2 over the middle
  // (one jump from either middle perch) — and each wide enough for the unicorn's hooves (6 tiles). The
  // claw (js/grapple.js) bites HER wherever she stands. tests/glaciere-perch.cjs climbs every one.
  D3: { zone: 'D', w: 44, h: 17, exits: { L: 'D2', B: { to: 'E1', flag: 'bossZero' } }, ice: true,
    ents: [['boss', 26, 15, 'zero']],
    build(g) {
      frame(g); openL(g);
      hline(g, 3, 8, 11, '='); hline(g, 35, 40, 11, '=');      // the low pair
      hline(g, 10, 15, 8, '='); hline(g, 28, 33, 8, '=');      // the middle pair
      hline(g, 19, 24, 6, '=');                                 // the crown
      rect(g, 15, 15, 17, 16, '.');
    } },
  // THE PEAKS — HOARFROST'S EYRIE (2026-12-04; docs/WORLD_CONCEPTS.md "The Peaks ... HOARFROST, the griffin";
  // docs/MYTHIC_KINGDOMS.md: the kingdom's second mini-boss beside LATTICE). A griffin's arena is the air over a
  // long floor: 44 wide like GLACIERE's (framed 15% in from whole, sliding sideways: js/engine.js BOSS_FRAME_IN),
  // no decks — nothing to stand on that the dive does not reach, no corner the feathers and the gusts do not
  // cross. She climbs into it through the hole in its floor at the left (cols 3-6, the Stacks' shaft, D4).
  D7: { zone: 'D', w: 44, h: 17, exits: { B: 'D4' },
    ents: [['boss', 30, 15, 'hoarfrost']],
    build(g) {
      frame(g);
      rect(g, 3, 15, 6, 16, '.');            // the shaft down to the Stacks
    } },
  // ============ ZONE E — The Virus Nest ============
  // Lumen no longer stands in the corridor. Her HOLLOW is the depth door at
  // mid-room (GATE_ROOM E1, the A0/A0B booth pattern, style 'hollow'): walk
  // UP into the burst cocoon-pod and the Lost Nymph is inside, in a place of
  // her own — the same promotion Ratchet, the Oracle, the Tinker and the
  // Sage got, one per kingdom.
  //
  // THE SNARE'S FIRST ROOM (registry §6.4: a new machine gets one room to be
  // read in — the kingdom's first screen holds it on a clean flat floor with
  // nothing else near it). One blob is gone for it: the first screen of the
  // Nest now asks its OWN question — the Nest does not strike you, it DRAWS
  // YOU IN, and standing your ground is a decision you make with your feet —
  // instead of re-asking zone E's old denial question at the door. It is
  // MOTHER-V's tendril-grab read ("break the line of pull by MOVING"),
  // taught a kingdom before the guardian asks it for keeps. Solution shape:
  // be outside the told reach when the tendril closes, or run against the
  // reel until the line snaps; then spend its 1.0 s limp window. Failure
  // mode: freezing — the one answer the Nest never accepts. Placed out of
  // reach of both arrivals (the drop from D3 lands at 15-17; the walk from
  // E2 enters at the right edge).
  E1: { zone: 'E', w: 32, h: 17, exits: { T: 'D3', R: 'E2' },
    // (the riddle moved out of the snare's told reach, and the blob gave it
    // the ground: nothing optional to READ may stand inside a latch radius)
    ents: [['snare', 6, 15], ['blob', 22, 15], ['hopper', 25, 15], ['riddle', 18, 15, 6]],
    build(g) { frame(g); openR(g); rect(g, 15, 0, 17, 0, '.'); hline(g, 6, 9, 11, '='); } },
  // THE NYMPH'S HOLLOW (kingdom 5's own interior, the E-side of A0B/B3B/
  // C5B/D1B): a one-room den inside a burst cocoon-pod woven of dead
  // cable-tissue behind the columns in E1, where Lumen actually LIVES — the
  // leaf-wrapped light in a nest of shed leaves, with lantern-buds strung
  // off the weave. The one pocket of the Nest her glow keeps clean: the
  // infection veins in the walls run grey where her light reaches (which is
  // the whole reason a frightened light could survive this deep). Dressing
  // mimics the Nest backdrop per the mimic rule (tissue-of-cable walls,
  // pods, veins); the procedural interior is a stand-in — the authored
  // plate is queued (ART_QUEUE §2o, hollowInterior). The loft is a sagging
  // strand of the weave, and the scrap on it is what the climb pays.
  E1B: { zone: 'E', indoor: 1, w: 30, h: 17, exits: {},
    ents: [['npc', 15, 15, 'lumen'], ['scrap', 22, 11, 35]],
    build(g) {
      frame(g);
      hline(g, 19, 25, 12, '=');          // the hammock-strand loft over the nest corner
    } },
  // THE HATCHERY — the Nest's wing, and the room that makes lumen's errand
  // possible at all.
  //
  // `lumen_light` has always asked for a beacon lens. The lens was never placed
  // anywhere in the world: the quest could be accepted and could never be
  // finished, and nothing in the game would have said so — an errand's goal is
  // checked against the bag, and an item that does not exist simply never
  // arrives. Found by listing every `item` entity and comparing it against every
  // fetch quest, which is now what `tests/quests.cjs` does on every run.
  //
  // Composition: blob DENIAL owning the floor of a chamber you have to cross
  // slowly, and the SNARE on the high shelf where the turret used to sit —
  // the recurrence room (registry §6.4): the pull closes over the ledge hops
  // the lens climb must land, so the answer she learned on E1's flat floor
  // is re-asked where losing it costs her the footing instead of the hit.
  // The turret was generic (zone A's question at zone E's depth); the snare
  // is the Nest's own. Peak 7. The solution shape is still "the blobs are
  // the room — go over them, not through" — but now the over-route argues back.
  E4: { zone: 'E', w: 32, h: 20, exits: { B: 'E2' },
    ents: [['blob', 8, 18], ['blob', 20, 18], ['snare', 26, 10], ['crawler', 14, 12],
           ['item', 4, 12, 'lens'], ['scrap', 25, 18, 40]],
    build(g) {
      frame(g);
      // the drop back to E2 — carved through BOTH floor rows. It used to open
      // row 19 only, under a still-solid row 18: the same fault D4 had (the
      // seal's little sibling — the zone-E audit, run kingdom-wide, found the
      // Hatchery could be neither entered nor left through its own declared
      // exit, lens and all).
      rect(g, 13, 18, 16, 19, '.');
      hline(g, 2, 8, 13, '='); hline(g, 12, 18, 13, '=');
      hline(g, 22, 28, 11, '='); hline(g, 5, 11, 8, '=');
      hline(g, 17, 24, 6, '=');
      // the first rung, over the mouth itself: floor to shelf was a 5-row
      // jump and she clears 3, so the lens shelf was never hers — the rung
      // both catches the climb IN from E2 and starts the climb UP
      hline(g, 12, 16, 15, '=');
    } },
  E2: { zone: 'E', w: 60, h: 17, exits: { L: 'E1', R: 'E3', T: 'E4', B: 'E5' },
    ents: [['plat', 22, 10, [5, 0, 2.8]], ['plat', 37, 12, [0, -4, 3.0]], ['turret', 31, 15], ['flier', 18, 6], ['guard', 34, 15], ['blob', 45, 15], ['hopper', 50, 15], ['bench', 52, 15], ['scrap', 11, 11, 20], ['secret', 17, 8, 'star'],
           ['saw', 43, 15, [6, 0, 2.6]], ['saw', 29, 9, [0, 4, 3.2]]],
    build(g) {
      frame(g); openL(g); openR(g);
      hline(g, 8, 14, 15, '^'); hline(g, 22, 27, 15, '^'); hline(g, 36, 41, 15, '^');
      hline(g, 9, 13, 12, '=');
      hline(g, 16, 19, 8, '=');
      // both vertical exits were declared and neither was carved. UP to E4:
      // hole matches E4's floor opening at 13-16, two shelves continue the
      // existing ladder. DOWN to E5: the drop matches E5's ceiling opening,
      // and carving it trims the first spike run to 8-12 — the hole IS the
      // safe landing in that strip now.
      rect(g, 13, 0, 16, 0, '.');
      hline(g, 13, 16, 5, '='); hline(g, 14, 17, 2, '=');
      rect(g, 13, 15, 16, 16, '.');
    } },
  E3: { zone: 'E', w: 34, h: 17, exits: { L: 'E2' },
    ents: [['boss', 17, 15, 'mother']],
    build(g) { frame(g); openL(g); hline(g, 4, 7, 11, '='); hline(g, 26, 29, 11, '='); } },

  // ==========================================================================
  // THE SPURS — five side branches, one per kingdom, each ending on one of the
  // Eye's constructs and the Power Cell it was built around.
  //
  // The game was too short, and the honest reason is that every kingdom was a
  // corridor: hub, fight, boss, next kingdom. Adding corridor would have made
  // it longer without making it bigger. A spur adds length that is ABOUT
  // something — a climb or a descent you take because you know a machine
  // person is standing dark two rooms back and this is where its cell is.
  //
  // Each spur is two rooms: a traversal room that asks one question of the
  // moveset you have by then, and an arena with the construct in it. Both are
  // built so the way back out is always inside one jump — see
  // tests/climbout.cjs, which is the harness that caught A7 being a hole the
  // run fell into.

  // ---- ZONE A: the Chime, up above the meadow ------------------------------
  // THE BELL WAITS FOR THE SAGE (owner, 2026-10-09: "cleanse the first Sage ->
  // learn about CHIME -> silence CHIME"). The climb to the bell is a gated
  // exit like the Conduits' hatch: shut until the Meadow Sage is free, a ward
  // drawn across the hole while it is (js/progress.js), and a ceiling to her
  // body — vlinkTile reads a closed gate as open air, so there is no floor
  // above to stand on and no seamless handover to slip through.
  A8: { zone: 'A', w: 44, h: 21,
    exits: { B: 'A2', T: { to: 'A9', flag: 'crystal', or: ['bossChime', 'bossGlitch'], robo: 1, why: 'gate_chime_ward' } },   // the climb opens with the blade: the bell comes BEFORE the agent (owner, 2026-11-25)
    ents: [['crawler', 8, 15], ['flier', 18, 9], ['scrap', 4, 15, 20], ['scrap', 21, 9, 25],
           ['scrap', 31, 12, 25],
           ['bench', 27, 19]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g);
      // both openings answer to the room on the other side of them — A2's
      // ceiling below, A9's floor above — and a vertical crossing keeps her x,
      // so all three rooms share these four columns. Unmoved.
      rect(g, 11, 19, 14, 20, '.');            // the way back down to A2
      rect(g, 11, 0, 14, 0, '.');              // and up to the Chime
      // a staggered climb, every rung inside one jump of the last
      hline(g, 3, 9, 15, '='); hline(g, 14, 21, 12, '=');
      hline(g, 4, 10, 9, '='); hline(g, 15, 22, 6, '=');
      hline(g, 9, 16, 3, '=');
      // THE APPROACH TO THE CHIME. The climb is a ladder and a ladder is a
      // corridor stood on its end; east of it the room opens into a floor
      // wide enough to be somewhere, so the last thing before the guardian is
      // a place rather than the top of a shaft.
      hline(g, 26, 33, 13, '='); hline(g, 30, 37, 9, '=');
      hull(g, 34, 42, 2, 121);
    } },
  A9: { zone: 'A', w: 44, h: 17, exits: { B: 'A8', L: 'A11' },
    ents: [['boss', 26, 15, 'chime']],
    build(g) {
      frame(g); seamL(g);
      // THE DROP BACK TO A8 IS A8'S OWN OPENING, COLUMN FOR COLUMN: 11-14.
      // It was 11-15, one wider than the hole it falls into, and a vertical
      // crossing keeps her x — so dropping down column 15 put her inside
      // A8's roof. A shaft is one hole cut through two rooms; both ends are
      // the same width or one of them is a trap (tests/shaftfit.cjs).
      rect(g, 11, 15, 14, 16, '.');
      // the arena rule again: the ground the fight happens on is flat and the
      // furniture lives on the shoulders. The drop home is the only way out of
      // this room and it has to line up with A8's ceiling.
      hline(g, 6, 11, 11, '='); hline(g, 31, 36, 11, '=');
      hull(g, 4, 8, 2, 133);                   // was 2-8: the west shoulder now leaves the wall clear
      hull(g, 38, 43, 2, 131);
      // THE HOLLOW WALL (docs/ART_QUEUE.md §2aj): two columns of brittle
      // rock plugging the west seam. A claw opens it — the same 'B' the
      // pogo floors use, cut sideways — and behind it is A11. The seam
      // column itself stays open (tests/seam.cjs), the plug sits inside it,
      // laid last so no shoulder overwrites it.
      rect(g, 1, 13, 2, 14, 'B');
    } },

  // ==== KINGDOM 1's SECRETS (docs/ART_QUEUE.md §2aj, 2026-09-02) ====
  // Three rooms the road does not show: two behind hollow walls, one under
  // the camp that only the dash can cross. Each pays what a dead end owes
  // (tests/deadend.cjs): a hidden relic, scrap, and in the pocket a terminal.
  //
  // shapes:    none — these are rests, not fights (encounter-gen §3: the beat
  //            after a room is a ROOM)
  // solution:  A11/A13 — hear the wall, cut it; A12 — come back with the dash
  // failure:   A12 — the pit; the spikes are the lesson, the ledge is the read
  // lesson:    the world keeps things behind what you can break, and under
  //            what you already walked on
  // budget:    0
  A11: { zone: 'A', w: 30, h: 17, exits: { R: 'A9' },
    // behind the mini-boss's wall: the coin, and the scrap the chime's
    // congregation never spent
    ents: [['secret', 6, 15, 'coin'], ['scrap', 12, 15, 30], ['scrap', 22, 11, 25]],
    build(g) {
      frame(g); seamR(g);
      // a pocket, not a corridor: the floor rises into a spoil heap at the
      // back and a fallen housing makes the shelf the scrap sits on
      mound(g, 3, 10, 2, 141);
      hull(g, 19, 25, 2, 143);
      hline(g, 14, 17, 11, '=');
    } },
  A12: { zone: 'A', w: 44, h: 17, exits: { T: 'A3' },
    // THE VAULT UNDER THE CAMP — the reason to come back. Twelve tiles of
    // spikes: a full run-up jump measures 317 px (tests/secrets.cjs), the pit
    // is 384, and the dash adds the 150 that makes it. The star sits on the
    // far shelf; the way home is the same pit the other way.
    ents: [['secret', 38, 15, 'star'], ['scrap', 34, 15, 30], ['scrap', 40, 11, 40], ['scrap', 4, 15, 20]],
    build(g) {
      frame(g);
      rect(g, 10, 0, 11, 0, '.');             // the hatch from A3 — cols 10-11 answer the brittle floor
      // the west shelf she lands on, and the climb back to the hatch
      hline(g, 3, 6, 12, '='); hline(g, 7, 10, 9, '='); hline(g, 9, 12, 6, '='); hline(g, 10, 12, 3, '=');
      // THE PIT: twelve tiles of spikes on the floor, both floor rows cut so
      // it is a drop and not a carpet
      rect(g, 17, 15, 28, 15, '.'); hline(g, 17, 28, 16, '^');
      // the far shelf: a fallen housing under the star, the scrap up on it
      hull(g, 36, 42, 2, 145);
      hline(g, 31, 34, 11, '=');
    } },
  // THE FRONTIER ROAD — out of the Meadows, into the Conduits (owner, 2026-11-25: "Going to the
  // door will give me an entrance to a place where I will have to use my dash to reach the second
  // kingdom"). Behind NULLFANG's door (A4, js/k2door.js), the last of the meadow's ground broken
  // by two pits of spikes the width of A12's — twelve tiles, 384 px, where a run-up jump carries
  // 317 (tests/secrets.cjs) — so the dash he has just given her is what crosses them, twice.
  // Open sky, no ceiling and nothing alive over the pits: the claw finds nothing to pull on.
  // Its east edge is the threshold of Kingdom 2 (B1), and the free chapter's last step:
  // js/game.js THE DEMO BOUNDARY stops a player there when the offer is on. Robot story only.
  A14: { zone: 'A', sky: 1, w: 56, h: 17, exits: { R: 'B1' },
    ents: [['scrap', 26, 13, 30], ['scrap', 50, 15, 20]],
    build(g) {
      frame(g); seamR(g);
      // the door she came out of stands on the level at the west end (0.07); a spoil heap behind it
      mound(g, 1, 2, 1, 171);
      // the first pit, a lip of spoil at its edge to leave from
      mound(g, 6, 11, 1, 173);
      rect(g, 12, 15, 23, 15, '.'); hline(g, 12, 23, 16, '^');
      // the shelf between them: a fallen hulk with scrap on its back
      hull(g, 24, 31, 2, 175);
      // the second pit, the same width
      rect(g, 32, 15, 43, 15, '.'); hline(g, 32, 43, 16, '^');
      // the far bank rises to the Conduits' threshold and levels off at its edge
      mound(g, 44, 50, 2, 177);
    } },
  A13: { zone: 'A', w: 30, h: 21, exits: { R: 'A6' },
    // THE DEAF SYSTEM'S POCKET under the vent climb (docs/DEAF_SYSTEM.md): a
    // terminal that tells the story of the deaf, a coin's worth of their
    // salvage, and nothing that hunts. A6 is 21 tall and an L crossing keeps
    // her y, so this is 21 tall too and its floor is A6's floor.
    // its own log now (terminal 21), not a second copy of the beacon's: the
    // deaf watched Servo's gantries from here, and say what became of him
    ents: [['term', 8, 19, 21], ['secret', 22, 19, 'coin'], ['scrap', 15, 19, 30], ['scrap', 24, 15, 25]],
    build(g) {
      frame(g); seamR(g);
      mound(g, 2, 7, 2, 147);
      hull(g, 20, 26, 2, 149);
      hline(g, 12, 16, 15, '='); hline(g, 4, 8, 12, '=');
    } },

  // ==== THE CRYSTAL CAVE — quest 1's wing, entered through A5's BACKDROP ====
  // The first use of the depth door outside the opening (GATE_ROOM in game.js:
  // UP at the cave mouth in A5 walks her INTO the painting; the same door in
  // CV1 walks her back out). Three big rooms, and the brief is the owner's:
  // obstacles to jump "challenging but easy", a small enemy here and there,
  // and the pillar SHINING at the end of the dark — the shine is the guide.
  // Also the first stroke of the world tripling: every room here is wider
  // than the viewport ever was.
  CV1: { zone: 'X', cave: 1, w: 56, h: 17, exits: { R: 'CV2' },
    // the entry hall: light from the mouth behind her, a CARVED cavity (the
    // cave shape rule — no straight lines), one crawler patrolling, and the
    // first hidden pocket so the cave teaches on entry that its rock keeps
    // things
    // ...and the pocket pays in HEALTH, not scrap: a spare core the
    // quarrymen stashed where only a climber would look
    ents: [['crawler', 26, 15], ['chest', 14, 7, 'core'], ['scrap', 44, 15, 10]],
    build(g) {
      caveCarve(g, 'CV1', {
        mouth: 1, open: ['R'],
        // 4 is the way back out to the meadow (0.10 of the room) and 35 is the
        // buried door into the Seam (0.62) — both are FRACTIONS of the width in
        // GATE_ROOM, so widening the room moved them and the flat ground they
        // stand on has to move with them. A depth door over a rolling cave
        // floor is a prompt she cannot reach.
        anchor: [{ x: 4, y: 15, w2: 2 }, { x: 26, y: 15, w2: 2 }, { x: 35, y: 15, w2: 2 },
                 { x: 44, y: 15 }],
        pocket: [{ x: 14, y: 6 }],
      });
    } },
  // THE SEAM — the tunnel's first BRANCH, and the first room in the game
  // reached by a room's SECOND depth door (GATE_ROOM CV1 is an array now; see
  // gateDoors in game.js). The owner asked for two things at once: "the game
  // itself should be built in a way that enables me to add levels within
  // levels" and "the tunnel system itself should be rich in experience", and
  // they are the same request — a tunnel is rich when it has somewhere ELSE
  // to be. It is buried like the mouth that led here, so the rubble the
  // entrance taught her about is the rubble that pays her for remembering.
  //
  // The SAVE POINT is a stop on an alternate route, not its destination:
  // the eastern depth mouth rejoins CV2 before the beacon. Keep the original
  // CV1 return as well, so entering the rubble gate never demands backtracking.
  // The bench audit found the last
  // rest before the pillar was A3, four rooms and a cave back; the run to the
  // crystal is the longest unbenched stretch in kingdom 1.
  // 32 wide, not 28: a room narrower than the 960x540 window shows void at its
  // edge, and tests/deadend.cjs measures exactly that (it caught this one).
  // WHAT THE SEAM IS FOR (owner, 2026-11-16: "The second one just pushes me a
  // little bit further to the third one, which is weird. It does not make any
  // sense... Create a reason for it" — and, of what a side room should be:
  // "a room that maybe needs a double jump or a wall cling... that I have to
  // go back to when I get these skills... But you have to show hints in the
  // room that suggest there is something hidden up"). It has ONE ring, the one
  // she came in by. (Its east ring ran, for a day, to the marble's side in
  // CV3; that put two rings in one frame there — "why two portals" — and is
  // withdrawn.) What the room holds is the quarrymen's:
  //   - THE SURVEY. Their station charts the quarry onto her map.
  //   - THE CACHE. A spare core on a shelf at the room's far end, 272 px above the
  //     floor: her jump rises 208 and the double jump 321 (measured), so she
  //     can see it from her first visit and cannot have it until she comes back
  //     with the skill. Nothing stands between the floor and the shelf. It glints, and dust
  //     comes down off it (js/progress.js pgSeamHints).
  CV1B: { zone: 'X', cave: 1, w: 40, h: 17, exits: {},
    ents: [['term', 20, 15, 'survey'], ['bat', 27, 6],   // the quarrymen's survey: it charts the quarry when read (it was a save pod)
           ['scrap', 30, 15, 35], ['scrap', 9, 7, 25], ['scrap', 24, 15, 20],
           ['chest', 36, 6, 'core']   // the cache — LAST: entity order is a save key
          ],
    build(g) {
      caveCarve(g, 'CV1B', {
        open: [],
        anchor: [{ x: 4, y: 15, w2: 2 }, { x: 20, y: 15, w2: 2 },
                 { x: 24, y: 15 }, { x: 30, y: 15 }, { x: 35, y: 15, w2: 3, h2: 9 }],
        pocket: [{ x: 9, y: 6 }],
      });
      hline(g, 34, 37, 7, '=');                // the shelf: out of a jump's reach, inside a double jump's
    } },
  CV2: { zone: 'X', cave: 1, w: 64, h: 17, exits: { L: 'CV1', R: 'CV3' },
    // the long dark middle: hoppers in the hollows, a crawler on the far
    // slope, two pockets for the thorough
    // THE BEACON, and the sound she has been following since the meadow.
    // The owner asked for a buried mouth that "emits a sound from within that
    // attracts me to go there" — and it did, and then the sound was scenery.
    // It has a SOURCE now: the Deaf System's own log-beacon, in the middle of
    // the long dark, still broadcasting into rock that nobody was listening
    // through. The lure is loudest here (see CAVE_BEACON in js/game.js) and
    // reading it settles the voice from a search into a carrier.
    //
    // Terminal 5 is the founding log — who the Deaf System are and why the
    // caves do not connect. docs/DEAF_SYSTEM.md says "the first terminal of
    // every network tells this story in-world"; every grotto tunnel had it
    // and the crystal cave, the first network a player ever walks, did not.
    // So the world's own explanation of itself arrived only AFTER the first
    // guardian, in a room a player can miss entirely.
    //
    // THE BEACON KEEPS ITS SPOT AT 26 while the room around it grew to 64:
    // it is the middle of the long dark, and the long dark got longer. What
    // moved out with the far wall is what was ALREADY at the far end — the
    // crawler on the far slope and the eastern pocket — so the walk from the
    // beacon to the way on is a walk now rather than four tiles.
    ents: [['hopper', 14, 15], ['hopper', 33, 15], ['crawler', 56, 15],
           ['bat', 28, 6], ['term', 26, 15, 5],
           ['scrap', 22, 7, 25], ['scrap', 48, 7, 20], ['scrap', 8, 15, 20],
           ['bench', 59, 15]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      caveCarve(g, 'CV2', {
        mouth: 1, open: ['L', 'R'], ledges: 5,
        // x:23 added (owner, 2026-09-11, terrain-bumpiness pass): the carved
        // floor drops a genuine 3-tile cliff between the x:14 and x:26
        // anchors, right under the west pocket, that the rolling-floor noise
        // (js/game.js buildSurfaceCurve) used to round into a walk before its
        // own amplitude was cut for reading as elevation rather than texture.
        // A bare anchor here gives that stretch a real flat landing instead
        // of asking the noise pass to keep disguising an authored cliff.
        anchor: [{ x: 12, y: 15, w2: 2, h2: 4 }, { x: 14, y: 15 }, { x: 23, y: 15 },
                 { x: 26, y: 15, w2: 2 }, { x: 33, y: 15 },
                 { x: 56, y: 15 }, { x: 8, y: 15 }],
        pocket: [{ x: 22, y: 6 }, { x: 48, y: 6 }],
      });
    } },
  CV3: { zone: 'X', cave: 1, w: 56, h: 17, exits: { L: 'CV2' },
    // the end of the dark: the PILLAR — which needs the supercharged claw —
    // and, standing on it, GRAVEHORN, First Soldier of the Eye (owner,
    // 2026-10-11: "the boss I will have to fight in order to get the marble").
    // The cave's own machines (the crawlers that teach the burst's volts, the
    // bats) come back only once he is gone: a soldier holding a room does not
    // share it, and a crawler underfoot in a charge arena is noise, not a read.
    // His fight pays the volts the crawlers used to.
    ents: [['crawler', 16, 15, null, 'bossHorn'], ['crawler', 36, 15, null, 'bossHorn'],
           ['bat', 24, 6, null, 'bossHorn'], ['bat', 44, 6, null, 'bossHorn'],
           ['scrap', 10, 7, 20], ['pillar', 52, 15], ['boss', 33, 16, 'horn']],
    build(g) {
      caveCarve(g, 'CV3', {
        mouth: 1, open: ['L'],
        // THE ARENA: one long rolling floor from the mouth to the back wall
        // (tiles 2-52), so a charge has a line to run and rock to end in. The
        // knobs and the half-height plateau that used to break it up were a
        // staircase under a 243 px animal — every stride a step. The surface
        // curve still rolls it (no right angles).
        //
        // THE STONE STANDS AT THE END OF HIS GROUND (owner, 2026-11-16: "since
        // there's a hill in front of him, he cannot reach beyond it. So I can
        // just simply hide where the crystal is, which I shouldn't be able to
        // reach until I defeat Rhino"). A rock shelf stood at 38-47 between
        // his floor and the stone's hollow: three tiles of wall to a body that
        // cannot climb, and behind it a bowl narrower than he is — the whole
        // fight could be sat out beside the thing he is posted to guard. The
        // shelf is carved away, the hollow is part of his floor, the stone
        // stands against the back wall with no room behind it, and the ledge
        // the carve left over that wall is rock again. There is no ground in
        // this room he cannot stand on.
        anchor: [{ x: 12, y: 15, w2: 10, h2: 5 }, { x: 30, y: 15, w2: 7, h2: 5 },
                 { x: 16, y: 15 }, { x: 36, y: 15 }, { x: 43, y: 15, w2: 5, h2: 6 },
                 { x: 50, y: 15, w2: 2, h2: 6 }],
        pocket: [{ x: 10, y: 6 }],
      });
      for (let y = 2; y <= 15; y++) { g[y][53] = '#'; g[y][54] = '#'; }
    } },

  // ---- ZONE B: the Carrier, still running its route ------------------------
  B7: { zone: 'B', w: 32, h: 22, exits: { B: 'B2', T: 'B8' },
    ents: [['turret', 6, 15], ['flier', 20, 8], ['blob', 24, 15], ['scrap', 12, 15, 30],
           ['bench', 27, 20]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g);
      rect(g, 13, 20, 16, 21, '.');
      rect(g, 13, 0, 16, 0, '.');
      // conveyor shelves: the climb is off moving-platform stops, so it reads
      // as the canals rather than as a ladder wearing a different palette
      hline(g, 2, 8, 16, '='); hline(g, 12, 19, 13, '=');
      hline(g, 3, 9, 10, '='); hline(g, 13, 20, 7, '=');
      hline(g, 4, 10, 4, '='); hline(g, 14, 21, 3, '=');
      hline(g, 22, 27, 12, '^');               // the drop you do not want
      // ...on a deck, not on the air: a rail of teeth with nothing under it is
      // a trap floating in the sky (owner, 2026-11-14). tests/grounded.cjs.
      hline(g, 22, 27, 13, '=');
    } },
  B8: { zone: 'B', w: 32, h: 17, exits: { B: 'B7' },
    ents: [['boss', 20, 15, 'carrier']],
    build(g) {
      frame(g);
      rect(g, 13, 15, 16, 16, '.');   // B7's ceiling opening, exactly (13-16)
      hline(g, 3, 9, 10, '='); hline(g, 21, 27, 10, '=');
    } },

  // ---- ZONE C: the Kiln-Moth, gone to the heat -----------------------------
  C6: { zone: 'C', w: 32, h: 22, exits: { B: 'C3', T: 'C7' },
    ents: [['hopper', 9, 15], ['turret', 20, 11], ['blob', 15, 15], ['scrap', 4, 15, 35],
           ['bench', 27, 20]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g);
      rect(g, 11, 20, 14, 21, '.');
      rect(g, 11, 0, 14, 0, '.');
      hline(g, 2, 8, 16, '='); hline(g, 13, 20, 13, '=');
      hline(g, 3, 9, 10, '='); hline(g, 14, 21, 7, '=');
      hline(g, 8, 15, 4, '=');
      hline(g, 17, 23, 17, '^');
      // on a deck, as in B7: a hazard is fixed to something (tests/grounded.cjs)
      hline(g, 17, 23, 18, '=');
    } },
  C7: { zone: 'C', w: 32, h: 18, exits: { B: 'C6' },
    ents: [['boss', 20, 16, 'moth']],
    build(g) {
      frame(g);
      rect(g, 11, 16, 14, 17, '.');   // C6's ceiling opening, exactly (11-14)
      hline(g, 3, 9, 11, '='); hline(g, 21, 27, 11, '=');
    } },

  // ---- ZONE D: the Lattice, growing under the archives ---------------------
  D5: { zone: 'D', w: 32, h: 24, exits: { T: 'D2', B: 'D6' }, ice: true,
    ents: [['blob', 8, 22, 0], ['turret', 21, 16], ['flier', 14, 8], ['scrap', 4, 22, 40],
           ['bench', 25, 22]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g);
      rect(g, 12, 0, 15, 0, '.');
      rect(g, 13, 22, 16, 23, '.');   // D6's ceiling opening, exactly (13-16)
      // a descent, and the rungs still have to work going UP, because the only
      // way home is back through here
      // THE SAME STAIR B6 WAS BUILT TO AVOID: six rungs, every gap 3 rows,
      // alternating an identical left span and an identical right span — the
      // "stack" B6's own build comment names and staggers away from. D5 and
      // E5 shipped as the one template neither kingdom session varied.
      // Gaps and spans now uneven (4,3,3,3,2 instead of 3,3,3,3,3); the top
      // and bottom rungs keep their x so the door above and the floor below
      // still meet them where they always did.
      hline(g, 3, 9, 5, '='); hline(g, 15, 20, 9, '=');
      hline(g, 4, 11, 12, '='); hline(g, 16, 22, 15, '=');
      hline(g, 3, 8, 18, '='); hline(g, 14, 21, 20, '=');
      // ...AND THE LAST RUNG IS UNDER THE DOOR. "The rungs still have to work
      // going UP" was the promise, and they did not: the top rung ends three
      // columns short of the opening, so the jump from it meets the lid at
      // col 9 and she falls back — measured, not guessed (tests/benchloop.cjs
      // jumps the real body from every footing near the hole). With the boss
      // room below and no bench in either, a drop into D5 was a one-way trip
      // with nowhere to rest. A short rung straight under the opening, five
      // rows over the rung at 15-20, closes the loop.
      hline(g, 11, 15, 4, '=');
    } },
  D6: { zone: 'D', w: 32, h: 17, exits: { T: 'D5' }, ice: true,
    ents: [['boss', 20, 15, 'lattice']],
    build(g) {
      frame(g);
      rect(g, 13, 0, 16, 0, '.');
      hline(g, 3, 9, 10, '='); hline(g, 21, 27, 10, '=');
      hline(g, 11, 18, 5, '=');                // the rung back up to the door
    } },

  // ---- ZONE E / the Eye: the Lens, watching the nest -----------------------
  E5: { zone: 'E', w: 32, h: 24, exits: { T: 'E2', B: 'E6' },
    ents: [['blob', 7, 22, 1], ['hopper', 17, 22], ['turret', 25, 15], ['scrap', 4, 22, 45],
           ['bench', 9, 22]   // the pod before the fight (tests/bossbench.cjs) — LAST: entity order is a save key
          ],
    build(g) {
      frame(g);
      rect(g, 13, 0, 16, 0, '.');
      rect(g, 13, 22, 16, 23, '.');
      // THE SAME STAIR D5 SHIPPED WITH (see its own note): six rungs at a
      // uniform 3-row gap, alternating identical spans — the copy-pasted
      // template, not a climb. Same uneven fix (4,3,3,3,2), top and bottom
      // rungs unmoved so the door above and E6's opening below still meet.
      hline(g, 3, 9, 5, '='); hline(g, 16, 21, 9, '=');
      hline(g, 4, 11, 12, '='); hline(g, 17, 23, 15, '=');
      hline(g, 3, 8, 18, '='); hline(g, 15, 22, 20, '=');
      hline(g, 20, 27, 21, '^');
      // the same broken promise as D5 (see its note) and the same repair: the
      // way home meets the lid unless there is a rung under the door
      hline(g, 12, 16, 4, '=');
    } },
  E6: { zone: 'E', w: 32, h: 17, exits: { T: 'E5' },
    ents: [['boss', 22, 15, 'lens']],
    build(g) {
      frame(g);
      rect(g, 13, 0, 16, 0, '.');
      hline(g, 3, 9, 10, '='); hline(g, 22, 29, 10, '=');
      hline(g, 11, 18, 5, '=');
    } },
};

// map screen layout: [gridX, gridY, wCells, hCells]
// THE TWO STORIES' MAPS PART HERE (storyExits above): NOSTOS climbs from the camp into B1; the
// robot story reaches B1 along the frontier road from NULLFANG's door
storyExits('A3', { L: 'A2', R: 'A4', T: { to: 'B1', flag: 'bossGlitch', blade: 1, robo: 1, why: 'gate_conduits' }, B: 'A12' });
storyExits('B1', { B: 'A3', R: 'B2', T: 'B6' });

const MAPPOS = {
  // KINGDOM 1 IS RE-LAID because its rooms are no longer one screen each. A map
  // cell used to mean "a room" and every meadow room was about 1.07 x 1.01
  // screens, so the two meant the same thing; after the widening the spine runs
  // from a 40-tile cradle to an 88-tile hub and a cell that still means "a room"
  // draws the biggest place in the kingdom the same size as the smallest. Cells
  // are SCREENS now for zone A — a room two screens wide occupies two of them —
  // which is also why the row starts at -9: the spine needs fifteen cells and it
  // has to end before col 6, where the Foundry begins. tests/mapgrid.cjs holds
  // the whole board against overlap.
  //
  // AND THE BOARD IS WHERE THE ROOMS REALLY ARE (tests/mapexits.cjs). A
  // vertical crossing keeps her x and a side crossing keeps her y, so every
  // exit fixes where its neighbour sits — the upper room of a shaft is drawn
  // so its hole and the lower room's hole are the same place on the chart,
  // and a side neighbour starts where its room ends. Positions are derived
  // from those two rules, walked out from B1; fractions of a cell are what
  // the shaft arithmetic actually gives (A2's hole lands 0.85 of a cell from
  // A8's when both are drawn on whole cells). The spine runs edge to edge to
  // A3 again — A10 left it for a depth door off A2, and its old cells were
  // a two-cell hole in the middle of the meadow.
  //
  // TWO ROOMS THE WORLD ITSELF CANNOT PLACE: V2 hangs under B2's floor at
  // tile 44, which is where A4 already stands, and D4 rises from D2 into the
  // span C2 occupies. Those are overlaps in the geometry, not in the drawing;
  // they keep a route line to the room they hang from, and the harness proves
  // each one still has no free aligned square before it lets it pass.
  W1: [-7.25, 3, 1, 1], W2: [-6.25, 3, 2, 1], A0: [-4.25, 3, 2, 1], A0B: [-4.25, 2, 1, 1], A1: [-2.25, 3, 2, 1],
  A2: [-0.25, 3, 3, 1], A10: [1, 0, 2, 1], A10R: [-1, -1, 2, 1], A3: [2.75, 3, 2, 1], A4: [4.75, 3, 1, 1],
  A5: [-0.25, 4, 2, 1], A6: [-2, 2, 1, 1], A7: [0, 5, 1, 2], A8: [0, 2, 1, 1], A9: [0, 1, 1, 1],
  A11: [-1, 1, 1, 1], A12: [3, 4, 1, 1], A13: [-3, 2, 1, 1], A14: [1, 2, 2, 1],
  CV1: [-6, 5, 2, 1], CV1B: [-6, 6, 1, 1], CV2: [-4, 5, 2, 1], CV3: [-2, 5, 1, 1],
  B1: [3, 2, 1, 1], B2: [4, 2, 2, 1], B3: [6, 2, 1, 1], B3B: [6, 1, 1, 1], B4: [7, 2, 1, 1], B5: [8, 2, 1, 1], V1: [9, 2, 1, 1], V1B: [10, 2, 1, 1], V2: [5, 4, 1, 1],
  B6: [3, 1, 1, 1], B7: [4, 1, 1, 1], B8: [4, 0, 1, 1],
  X1: [8, 1, 1, 1],
  SW1: [11, -1, 2, 1], SW5: [11, 0, 1.5, 1], SW2: [13, -1, 1.5, 1], SW4: [13, -2, 1.5, 1],
  SW6: [14.5, -1, 1.5, 1], SW7: [16, -1, 1.5, 1], SW8: [17.5, -1, 1, 1], SW3: [17.5, 0, 1.25, 1],
  C1: [6, 3, 1, 2], C2: [6, 5, 2, 1], C3: [8, 5, 1, 1], C4: [9, 5, 1, 1], C5: [5, 5, 1, 1], C5B: [4, 6, 1, 1],
  C6: [8, 4, 1, 1], C7: [8, 3, 1, 1],
  D1: [6, 6, 1, 1], D1B: [5, 7, 1, 1], D2: [7, 6, 2, 1], D3: [9, 6, 1, 1], D4: [7, 4, 1, 1],
  D5: [7, 7, 1, 1], D6: [7, 8, 1, 1], D7: [7, 3, 1, 1],
  E1: [9, 7, 1, 1], E1B: [8, 8, 1, 1], E2: [10, 7, 2, 1], E3: [12, 7, 1, 1], E4: [10, 6, 1, 1],
  E5: [10, 8, 1, 1], E6: [10, 9, 1, 1],
};

// ==== THE GUARDIAN GROTTOES — every fall or taming REVEALS A CAVE ==========
// The owner's rule, verbatim: "defeating a boss or a sage always reveals a
// cave"; and the caves ARE the story: when the corrupted song came, the
// BROKEN were the lucky ones — every unit whose ears were dead heard
// nothing, and nothing is what saved them. They went under, into rock where
// the signal dies, and rebuilt as THE DEAF SYSTEM. Each grotto is the
// doorway to one of their refuges.
//
// AND THE CAVES ARE THE WORLD-GROWTH DOCTRINE (docs/DEAF_SYSTEM.md): the
// game grows through MANY SMALL UNCONNECTED cave networks, not one giant
// connected map. This engine makes that free — rooms are procedural tile
// grids built lazily per-room (buildRoom/gridCache), the networks share the
// zone-X palette and tile deck, and a network costs nothing until she walks
// into it. Small parallel maps, cheap memory, no loading spikes: the
// owner's call, and structurally true here.
//
// Every lair grows a depth door (GATE_ROOM in game.js, gated on the boss's
// flag) into a two-room start of a network: the GROTTO (scrap and a rest —
// a reveal always pays SOMETHING) and the TUNNEL behind it, where a Deaf
// System terminal tells the story. Deeper rooms per network are added per
// cave, each its own story.
const GROTTOES = [
  // [grotto, tunnel, deep chamber, lair, flag, grotto/tunnel/deep map cells]
  // each network's three cells in a row: grotto R tunnel R deep chamber are
  // side exits, so they sit edge to edge (tests/mapexits.cjs)
  ['GA1', 'GA1T', 'GA1D', 'A4', 'bossGlitch', [1, 5], [2, 5], [3, 5]],
  ['GA2', 'GA2T', 'GA2D', 'A10', 'alpha', [-2, 0], [-1, 0], [0, 0]],
  ['GB1', 'GB1T', 'GB1D', 'B4', 'bossBrood', [5, 0], [6, 0], [7, 0]],
  ['GC1', 'GC1T', 'GC1D', 'C3', 'bossAtlas', [10, 4], [11, 4], [12, 4]],
  ['GD1', 'GD1T', 'GD1D', 'D3', 'bossZero', [11, 5], [12, 5], [13, 5]],
  ['GX1', 'GX1T', 'GX1D', 'X1', 'bossPrism', [9, 1], [10, 1], [11, 1]],
  ['GE1', 'GE1T', 'GE1D', 'E3', 'bossMother', [13, 6], [14, 6], [15, 6]],
];
for (const [gid, tid, did, lair, flag, gcell, tcell, dcell] of GROTTOES) {
  ROOMS[gid] = {
    zone: 'X', cave: 1, w: 36, h: 17, exits: { R: tid },
    ents: [['scrap', 8, 15, 40], ['scrap', 18, 7, 40], ['scrap', 28, 15, 60], ['bench', 32, 15]],
    build(g) {
      caveCarve(g, gid, {
        open: ['R'],
        anchor: [{ x: 3, y: 15, w2: 2 }, { x: 8, y: 15 }, { x: 28, y: 15 }, { x: 32, y: 15, w2: 2 }],
        pocket: [{ x: 18, y: 6 }],
      });
    },
  };
  ROOMS[tid] = {
    zone: 'X', cave: 1, w: 40, h: 17, exits: { L: gid, R: did },
    ents: [['term', 20, 15, 5], ['bat', 14, 6], ['scrap', 8, 15, 30], ['scrap', 30, 7, 40]],
    build(g) {
      caveCarve(g, tid, {
        open: ['L', 'R'],
        anchor: [{ x: 8, y: 15 }, { x: 20, y: 15, w2: 2 }],
        pocket: [{ x: 30, y: 6 }],
      });
    },
  };
  // the DEEP CHAMBER — where each network's own story will live (a tamed
  // sage's gift, a challenge, a settlement). Until that story is written it
  // is the richest dig in the network: two pockets, real scrap, and the
  // bats own the ceiling.
  // ...and the SAGE kneels at the far end of it (docs/combat/SAGE.md): the
  // duel ground is anchored flat, and the chamber's other machines thin out
  // so the duel is a duel, not a brawl
  ROOMS[did] = {
    zone: 'X', cave: 1, w: 44, h: 17, exits: { L: tid },
    ents: [['bat', 14, 5], ['sage', 33, 15],
           ['scrap', 8, 15, 30], ['scrap', 22, 7, 50], ['scrap', 40, 15, 60]],
    build(g) {
      caveCarve(g, did, {
        open: ['L'], ledges: 4,
        anchor: [{ x: 8, y: 15 }, { x: 33, y: 15, w2: 5 }, { x: 40, y: 15 }],
        pocket: [{ x: 22, y: 6 }],
      });
    },
  };
  MAPPOS[gid] = [gcell[0], gcell[1], 1, 1];
  MAPPOS[tid] = [tcell[0], tcell[1], 1, 1];
  MAPPOS[did] = [dcell[0], dcell[1], 1, 1];
}

// WHICH KINGDOM A ROOM BELONGS TO, BY NAME (campaign run, 2026-10-10). Every
// cave is built in zone 'X' for its look, and 'X' is also the Crystal Cache
// kingdom — so walking down into the marble quarry under the meadow put
// "Crystal Cache" across the screen, and a death in the Meadow Sage's chamber
// said the husk was waiting in the Crystal Cache. A kingdom runs to its sage
// and the sage's cave (CLAUDE.md, KINGDOMS ARE THE UNIT): the quarry and each
// guardian network are NAMED for the kingdom they lie under; the palette is
// untouched.
const CAVE_KINGDOM = { CV1: 'A', CV1B: 'A', CV2: 'A', CV3: 'A' };
for (const [gid, tid, did, lair] of GROTTOES) {
  const k = ROOMS[lair] && ROOMS[lair].zone;
  if (k) CAVE_KINGDOM[gid] = CAVE_KINGDOM[tid] = CAVE_KINGDOM[did] = k;
}
function zoneLabelKey(id) {
  const def = ROOMS[id];
  return 'z_' + ((def && def.cave && CAVE_KINGDOM[id]) || (def && def.zone) || 'A');
}

// WHOSE SAGE ANSWERS FOR THIS ROOM'S QUIET.
//
// The Meadow Sage's last line is a promise — "I will keep this end quiet" — and
// for as long as it was only a line, the tunnel she walked back out through was
// exactly as hostile as the one she walked in through. The parity audit had the
// same note against comic page 26: the reveal exists, the coordinated shutdown
// does not. A network is three rooms; this says which sage speaks for them, so
// the promise can be kept in all three and kept after a reload.
const SAGE_NET = {};
for (const [gid, tid, did] of GROTTOES) { SAGE_NET[gid] = did; SAGE_NET[tid] = did; SAGE_NET[did] = did; }
function sageQuietHere(roomId) {
  const did = SAGE_NET[roomId];
  return !!(did && G.save && G.save.flags && G.save.flags['sageTame_' + did]);
}

// KINGDOM 1 ENDS AT THIS SAGE, so its tunnel carries the ledger's own page
// rather than the generic Deaf System log: the meadow refuge log (t6) tells
// how the counting sage was carried under, sealed in the deep chamber, and
// kept a cell charged for whoever came with clean light — two rooms before
// she kneels in front of it, so the chamber is an arrival rather than a
// surprise. The other networks keep t5 until their kingdoms' own sessions
// write their pages.
// ===========================================================================
// SAVE POINTS ARE FOR CRITICAL PLACES (owner, 2026-11-15: "there are so many
// save points. It shouldn't be this way. Only near critical areas, not
// everywhere").
//
// The day before, a pod was put one door from every boss, because the walk
// back after a death is where a player puts the controller down. That stands —
// it is what "near a critical area" means — and it is the only reason a pod is
// in the world at all now. A pod stands:
//   - in Ratchet's den, where the game begins and resting is taught;
//   - within a short walk of every boss's door (one door away, or under forty
//     tiles through one more);
//   - in a Sage's cave, at the end of its kingdom;
//   - at the bottom of a drop she cannot climb back out of (the vault, V2:
//     tests/benchloop.cjs — a one-way route must let her out somewhere she can
//     still rest).
// Four that stood for none of those are gone, and the slot each held is kept
// as ['gone', x, y] — entity ORDER is a save key (scrap, chests and terminals
// are remembered by index), so a pod is retired in place, never spliced out:
//   A2   the meadow hub — the camp next door is 22 tiles from the Wolf King's
//        gate, 41 tiles from where this one stood
//   CV1B the seam hall — CV2's pod is at the far end of the next cave, at
//        GRAVEHORN's door. What made this one worth finding was that it charts
//        the quarry on her map; it still does, as the quarrymen's survey
//        TERMINAL in the same slot — read, not rested at
//   D1   the archive's first room, and C5B, Patch's shelter — no boss within
//        reach of either, and a pod in the hub one door away
// A save that was parked on one of them still wakes where it stood.
// tests/bossbench.cjs holds both halves: no boss without one near, and none
// that is near nothing.
// ===========================================================================
ROOMS.GA1T.ents = ROOMS.GA1T.ents.map(e => (e[0] === 'term' ? ['term', e[1], e[2], 6] : e));
// ...and the Alpha's network (chapter one's optional den) tells ITS story, not
// a third copy of the founding log: terminal 22, the wardens' route ledger —
// why the pack walked the meadow and what it was guarding (js/text-progress.js)
ROOMS.GA2T.ents = ROOMS.GA2T.ents.map(e => (e[0] === 'term' ? ['term', e[1], e[2], 22] : e));

const gridCache = {};
// ---------------------------------------------------------------------------
// THE ROOF LAW (owner, 2026-08-24): "the roof should only exist if there is a
// continuation as another room on top of this one... the environment should
// not be containing a roof until the end of the actual space. Not all of them
// needs a roof directly in the same frame. It can be one or two frames above."
//
// Two instruments carry it. OUTDOORS, `sky: 1` removes the lid entirely
// (skyLid above). INDOORS, `air: N` raises the roof N rows above the authored
// space: the def's h is grown at registration (the pass below, which also
// carries the entity rows down with the floor), and buildRoom builds the
// authored grid into the BOTTOM of the taller frame — so every coordinate a
// room was written with still means what it meant, the floor stays level with
// its neighbors, and the authored lid (T openings and all) moves to the true
// top with the walls climbing to meet it. The camera already follows tall
// rooms (A7 is 32); a side crossing into an air room compensates by exactly
// the added rows (applyTransition), so a seam stays a walk.
//
// A room with a T exit HAS a continuation — its roof is load-bearing and this
// law leaves it alone. Boss arenas resize with their own fights, not here.
for (const id in ROOMS) {
  const d = ROOMS[id];
  if (!d.air) continue;
  d.h += d.air;
  d.ents = (d.ents || []).map((e) => [e[0], e[1], e[2] + d.air].concat(e.slice(3)));
}

function gridKey(id) { const d = ROOMS[id]; return d && d.themed ? id + (storyHero() ? '|h' : '|r') : id; }
function gridDrop(id) { delete gridCache[id]; delete gridCache[id + '|h']; delete gridCache[id + '|r']; }
function buildRoom(id) {
  const key = gridKey(id);
  if (gridCache[key]) return gridCache[key];
  const def = ROOMS[id];
  const air = def.air | 0;
  const g = mk(def.w, def.h);
  if (air) {
    def.build(g.slice(air));   // the authored space, at the bottom; row refs shared
    for (let x = 0; x < def.w; x++) {
      g[0][x] = g[air][x];                                   // the lid rises
      const wall = (x === 0 || x === def.w - 1) && g[air + 1][x] === '#';
      for (let y = 1; y <= air; y++) g[y][x] = wall ? '#' : '.';
    }
  } else def.build(g);
  levelDoorPads(g, id);
  // (a room whose low deck is FURNITURE — the top of Ratchet's table, a fired
  // plate she is meant to hop onto — says so with `decks`, and keeps it)
  if (!def.decks) platformHeadroom(g);
  // A DECK ONLY WHERE IT IS THE WAY UP, in every kingdom after the meadow (js/kingdom-ground.js)
  if (typeof kgDeckPrune === 'function') kgDeckPrune(g, id);
  // sky rooms lose the lid after everything else is built, so the pass sees
  // the authored ceiling opening before erasing it — pack rooms included
  if (def.sky) { skyLid(g); skyUnder(g, def, id); }
  gridCache[key] = g;
  return g;
}
// A RING STANDS ON A LEVELLED PAD (owner, 2026-11-16, of the den ring on its
// hill: "the gates are inserted into the ground as an image, but not blending
// perfectly. If the ground is elevated, it shows out of space or out of the
// frame"). A ring is 236 px wide and a plate cannot bend: measured across the
// width of every ring's foot, the ground under it varied by up to 87 px (A2's
// den 73, the Seam 85 and 87, the meadow's cave mouth 58), so one end of the
// sill hung in the air over the low side or sank into the high one. The rooms
// had flattened two tiles either side by hand, where they had remembered to.
// It is a rule now: under every ring the floor is level for DOOR_PAD tiles
// either side of the door's own column — rock filled in under it, rock cleared
// over it — and the surface curve lies flat across it (buildSurfaceCurve reads
// the same columns). Shop fronts and the city monument keep their own ground.
// A PLATFORM IS A JUMP, NOT A LID (owner, 2026-11-16: "since we added the
// elevations in the terrain, you kept some of the platforms that I have to
// jump to, which resulted in... a place I'm standing on... and a platform
// just on top of me. So the terrain is mixed up"). The mounds came after the
// platforms and nobody took the platforms off them: a shelf two tiles over a
// floor that has since risen under it is at her head, not over it. Any
// platform tile with fewer than three tiles of air between it and the ground
// straight below is removed, and what is left of its run goes with it when
// that is a stub. A deck lying ON the ground (no air under it at all) is a
// floor and stays.
function platformHeadroom(g) {
  const H = g.length, W = g[0].length;
  const solid = (ch) => ch === '#' || ch === 'B' || ch === '=';
  // (from the floor UP: a deck is judged against what is left under it, so a
  // shelf over a shelf that goes is measured to the ground, not to the ghost)
  for (let y = H - 2; y >= 1; y--) {
    for (let x = 1; x < W - 1; x++) {
      if (g[y][x] !== '=') continue;
      let x1 = x; while (x1 + 1 < W - 1 && g[y][x1 + 1] === '=') x1++;
      const airs = [];
      for (let i = x; i <= x1; i++) {
        let air = 0; while (y + 1 + air < H && !solid(g[y + 1 + air][i])) air++;
        airs.push(air);
      }
      // A deck that sits two tiles over a LEVEL floor for its whole length is
      // an authored step — the first jump she is ever asked for, the top of
      // Ratchet's table — and stays. What goes is the deck the GROUND came up
      // under: one tile of air anywhere, or two where the rest of the same deck
      // has three or more (the floor rose beneath part of it).
      const roomy = Math.max.apply(null, airs) >= 3;
      // (a rail of teeth standing on this deck is a trap's own bed, not a shelf)
      const bad = airs.map((air, k) => (air === 1 || (air === 2 && roomy)) && g[y - 1][x + k] !== '^');
      if (bad.some(Boolean)) {
        for (let i = x; i <= x1; i++) if (bad[i - x]) g[y][i] = '.';
        // stubs: a run of one tile left hanging is not a platform
        for (let i = x; i <= x1; i++) {
          if (g[y][i] !== '=') continue;
          let j = i; while (j + 1 <= x1 && g[y][j + 1] === '=') j++;
          if (j === i) g[y][i] = '.';
          i = j;
        }
      }
      x = x1;
    }
  }
}
const DOOR_PAD = 4;
function doorPadCols(id) {
  const def = ROOMS[id];
  if (!def || typeof GATE_ROOM === 'undefined') return [];
  // (the robot story's door in the lion's lair is its own — GATE_STORY, the ring on the painted threshold
  // under the rock — and it stands on its pad there, not where NOSTOS's ring stands: js/lair.js)
  const lairDoor = def.lair && !storyHero() && typeof GATE_STORY !== 'undefined' && GATE_STORY[id];
  const row = lairDoor || GATE_ROOM[id], list = !row ? [] : (Array.isArray(row) ? row : [row]);
  const ats = list.filter(d => (!d.style || d.style === 'den' || d === lairDoor) && id !== 'W2').map(d => d.at);
  if (id === 'CV3') ats.push(36 / 56);       // the maintenance landing (gateDoorsAll)
  if (id === 'GA1T') ats.push(0.5);
  if (id === 'B6') ats.push(26 / 32);       // the relay gallery's ring to UNDERTOW (gateDoorsAll)
  return ats.map(a => Math.max(1, Math.min(def.w - 2, Math.floor(a * def.w))));
}
function levelDoorPads(g, id) {
  const H = g.length, W = g[0].length;
  const solid = (ch) => ch === '#' || ch === 'B';
  for (const c0 of doorPadCols(id)) {
    // the floor the door stands on: the lowest open cell of its own column
    let y = H - 2; while (y > 2 && solid(g[y][c0])) y--;
    if (y <= 2) continue;
    const top = y + 1;                                   // first solid row under her feet
    for (let x = Math.max(1, c0 - DOOR_PAD); x <= Math.min(W - 2, c0 + DOOR_PAD); x++) {
      // (a column open through the bottom of the room is a SHAFT — the way down
      // to the room below — and a pad is never poured into one: levelling D3's
      // door shut the Archives' shaft from E1. tests/seam.cjs, vlink, shaftfit.)
      if (!solid(g[H - 1][x])) continue;
      for (let yy = top; yy < H; yy++) if (g[yy][x] === '.') g[yy][x] = '#';
      for (let yy = Math.max(1, top - 8); yy < top; yy++) if (solid(g[yy][x])) g[yy][x] = '.';
    }
  }
}
