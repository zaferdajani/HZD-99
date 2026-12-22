// ===========================================================================
// THE HUM — KINGDOM 6, ZONE F: its rooms, its doors, its place in the world
// and its look (the WORLD builder, 2026-11-28; the contract is docs/HUM_BUILD.md,
// the design docs/INSECT_KINGDOMS.md).
//
// Owner, 2026-11-28: "add insect kingdoms" — on top of the six, after the
// kingdom before the Nest and before the Nest. Later the same day he swapped
// the swarm for a black widow (WIDOWLOOM, F5) and the hornet queen for a
// scorpion (VENOMSPIRE, F7: a GROUND fight), and the halls to the widow are
// strung with her threads.
//
// THE WAY THROUGH (tests/story-order.cjs walks it, tests/hum-world.cjs plays it):
//
//   GD1 (GLACIERE's grotto) --ring, wakes once GLACIERE is purified--> F1
//   F1 the overhang road -> F2 the comb gallery (WICK, a pod) -> F3 WAXWARD's
//   hall -> F4 the cave mouth (vat v1, a pod, the first threads) -> the SPIDER CAVE
//   FS1 -> FS2 -> FS3 (every kind of spider, one at a time and then together; a pod
//   one door before the widow; js/hum-spiders.js, js/spider-cave.js) -> F5
//   WIDOWLOOM's hall --ring, dark until BOTH hive seals--> GF1 -> GF1T (a trial,
//   vat v3) -> GF1D (SMOKER). SMOKER purified lifts the smoke off F5's far side
//   -> F7 VENOMSPIRE's floor, whose east wall is hollow -> F6 the jelly gallery
//   (vat v2, a pod). The far ring in F7 to the Underleaf stays dark.
//
//   The Nest's floor in D3 stays shut until VENOMSPIRE is purified as well as
//   GLACIERE (hwNestShut). The Hum's ring needs only GLACIERE, so there is no
//   circle; the way back out of the Hum is the road she came in by.
//
// Everything the Hum's people and fights DO lives in their builders' files
// (js/hum-road.js: WICK, the vats, the seals, the venom; js/hum-bosses.js,
// js/webs.js, js/hum-foes.js). Until those files are in the build this one
// keeps every room loading: a boss kind with no BSTAT row is left out of the
// room, and a static or a machine nobody has defined yet is skipped (hwGuard).
//
// Robot world only: NOSTOS never sees the Hum (its ring is withdrawn there).
// All of this file's globals start `hw`/`HW_` so nothing here can collide with
// the other Hum builders' names in the concatenated script.
// ===========================================================================

const HW = { skipped: {}, nestSaid: -99 };

// ---- the zone's palette, the tables that key on a zone ---------------------
// warm wax over dark stone: the stone is the mountain the hive hangs in, the
// wax is what the hive built on it
const HW_PAL = { sky: ['#0d0905', '#26170a'], far: '#3a2712', mid: '#57391a', solid: '#3e3128', dark: '#221a14',
  edge: '#f0b450', spike: '#ffd88a', glow: '#ffb83e', acc2: '#e8c27a' };
PAL_ROBO.F = HW_PAL;
// (a NOSTOS harness that loads every room of the build must not find a hole in its palette)
if (typeof PAL_HERO !== 'undefined' && !PAL_HERO.F) PAL_HERO.F = HW_PAL;
// the kingdom sits between the Archives and the Nest, so its machines are a step under the Nest's
ZONE_K.F = 2.0;
ZONE_ATK.F = 1.9;
FOE_ZONE_LV.F = 5;
ZONE_LIGHT.F = { wash: [255, 184, 104], k: 0.24, from: 0.5 };
// what its edges are made of: wax crust on the crest, a seam of amber, cooled drips under the lip
TERRAIN_THEME.F = { rough: 8, lip: 5, skirt: 16, crack: 0.22, edge: 'molten', hang: 'slag' };
FRINGE_KIND.F = 'slag';
TRAP_SKIN.F = { dark: '#1c1510', mid: '#5e4630', lit: '#b88d5c', hazA: '#ffb83e', hazB: '#21180f', dress: null };
// THE SCORE NEVER DIES: until the hive's own theme exists it plays under the
// swamp's (the nearest thing the game has to air full of living wings), and
// behind that the Cache's
RECORDED_TRACKS.F = [['mus_swamp', 0.55], ['mus_cache', 0.55]];

// ---- the rooms ---------------------------------------------------------------
// THE HOLLOW WALL between VENOMSPIRE's floor and the jelly gallery: the arena's
// east wall is three tiles thick, the far room's side a hole at the foot of
// its own wall, and a plug of loose wax-stone two tiles thick in between. Both
// sides of the join agree row for row (tests/seam.cjs): rock to row 11, the
// passage 12-14, the ground under it.
const HW_HOLLOW = { y0: 12, y1: 14 };
function hwHollowEast(g) {
  const W = g[0].length;
  rect(g, W - 3, 1, W - 1, HW_HOLLOW.y1, '#');
  rect(g, W - 1, HW_HOLLOW.y0, W - 1, HW_HOLLOW.y1, '.');
  rect(g, W - 3, HW_HOLLOW.y0, W - 2, HW_HOLLOW.y1, 'B');
}
function hwHollowWest(g) { rect(g, 0, HW_HOLLOW.y0, 2, HW_HOLLOW.y1, '.'); }
// the plug cannot be cut while VENOMSPIRE is fighting: a tunnel at the arena's
// edge would be a place to hide (the ledger). entities.js tileAt asks this.
function hwPlugShut(tx, ty) {
  const W = ROOMS.F7.w;
  return (tx === W - 3 || tx === W - 2) && ty >= HW_HOLLOW.y0 && ty <= HW_HOLLOW.y1
    && !(G.save && G.save.flags && G.save.flags.bossVenomspire);
}

// THE SPIDER CAVE'S ROCK (owner, 2026-11-29). A cave is carved, never framed: solid rock, then a
// cavity whose roof follows control points [x, first open row, roughness] with two slow waves and
// a little noise on top, quantised with hysteresis so it moves at most ONE tile a column (a
// slope, never a wall: the ledger's no-90-degree rule) and hung with short rock teeth that widen
// into cones for the same reason. The floor is the frame's (rows 15-16) and its rolls are
// mound()s laid on after. At each edge the mouth is level for four columns and open from `L` /
// `R` down to row 14, so the two rooms of a seam agree row for row (tests/seam.cjs): the cave's
// own joins use HW_CAVE_TOP, the hive's frame rooms open from row 1.
const HW_CAVE_TOP = 5;
const HW_HEAD = 6;           // never less than this many rows between the roof and the floor
function hwCave(g, seed, o) {
  const W = g[0].length, H = g.length, pts = o.roof;
  let sd = 0; for (let i = 0; i < seed.length; i++) sd = (sd * 31 + seed.charCodeAt(i)) >>> 0;
  const ph = (sd % 997) / 97;
  const raw = [];
  for (let x = 0; x < W; x++) {
    let k = 0; while (k < pts.length - 2 && x > pts[k + 1][0]) k++;
    const a = pts[k], b = pts[k + 1] || a;
    const u = b[0] > a[0] ? clamp((x - a[0]) / (b[0] - a[0]), 0, 1) : 0, s = u * u * (3 - 2 * u);
    const row = a[1] + (b[1] - a[1]) * s, r = (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * s;
    raw.push(row + r * (0.55 * Math.sin(x * 0.41 + ph) + 0.35 * Math.sin(x * 1.13 + ph * 2.3)) + r * (tnoise(x, sd + 3) - 0.5) * 0.7);
  }
  const roof = []; let lv = Math.round(raw[0]);
  for (let x = 0; x < W; x++) { if (raw[x] > lv + 0.7) lv++; else if (raw[x] < lv - 0.7) lv--; roof.push(lv); }
  // the rock's teeth: a point two rows down with a row either side of it (a cone, not a block)
  for (let x = 6; x < W - 6; x++) {
    let rr = 0; for (let k = pts.length - 1; k >= 0; k--) if (x >= pts[k][0]) { rr = pts[k][2] || 0; break; }
    if (rr > 0.5 && tnoise(x, sd + 11) < 0.11 && tnoise(x - 1, sd + 11) >= 0.11) { roof[x - 1] += 1; roof[x] += 2; roof[x + 1] += 1; x += 3; }
  }
  const fixed = (x) => x < 4 || x > W - 5;
  for (let x = 0; x < 4; x++) roof[x] = o.L;
  for (let x = W - 4; x < W; x++) roof[x] = o.R;
  for (let x = 0; x < W; x++) roof[x] = clamp(roof[x], 1, H - 2 - HW_HEAD);
  // ONE TILE A COLUMN: the higher roof wins (headroom is never taken away), except at a mouth
  for (let pass = 0; pass < 24; pass++) {
    let moved = false;
    for (let x = 0; x < W - 1; x++) {
      const a = roof[x], b = roof[x + 1];
      if (Math.abs(a - b) <= 1) continue;
      moved = true;
      const hiX = a > b ? x : x + 1, loX = a > b ? x + 1 : x;
      if (!fixed(hiX)) roof[hiX] = roof[loX] + 1;
      else roof[loX] = roof[hiX] - 1;
    }
    if (!moved) break;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y][x] = '#';
  for (let x = 0; x < W; x++) for (let y = roof[x]; y <= H - 3; y++) g[y][x] = '.';
  g.hwRoof = roof;
  return roof;
}

Object.assign(ROOMS, {
  // THE OVERHANG ROAD — the arrival. Open to the stone overhang the hive hangs
  // under (sky), the ring from the Archives at its west end, the road rolling
  // east to the comb. Workers fly in threes here: the kingdom's first question.
  F1: { zone: 'F', hum: 1, sky: 1, w: 48, h: 17, exits: { R: 'F2' },
    ents: [['worker', 21, 9], ['worker', 23, 8], ['worker', 25, 9],
           ['scrap', 13, 15, 20], ['scrap', 42, 15, 25]],
    build(g) {
      frame(g); seamR(g);
      mound(g, 15, 27, 3, 601);
      mound(g, 32, 40, 2, 602);
    } },
  // THE COMB GALLERY — WICK's sealed cell, the pod one door before WAXWARD.
  F2: { zone: 'F', hum: 1, w: 40, h: 17, exits: { L: 'F1', R: 'F3' },
    ents: [['bench', 7, 15], ['wick', 22, 15],
           ['worker', 13, 8], ['worker', 15, 7], ['worker', 17, 8],
           ['grub', 31, 15], ['nurse', 34, 9], ['scrap', 37, 15, 25]],
    build(g) {
      frame(g); seamL(g); seamR(g);
      mound(g, 10, 18, 2, 611);
    } },
  // WAXWARD'S HALL — one long floor and nothing on it: the guard bee's walls
  // are what shape this room, each pass shutting part of it (its fight).
  F3: { zone: 'F', hum: 1, w: 48, h: 17, exits: { L: 'F2', R: 'F4' },
    ents: [['boss', 24, 15, 'waxward']],
    build(g) { frame(g); seamL(g); seamR(g); } },
  // THE CAVE MOUTH (it was the nectar channels; owner, 2026-11-29: "the spider arc or chapter
  // should start with the spider cave. Think Lord of the Rings, Shelob's spider cave"). Its west
  // end is still the hive (the first royal vat, a wasp), then the roof comes down into the
  // mountain and the silk begins: her threads strung roof to floor across the way (cut to go
  // on), her old webs on the ground (stand in one and it holds), a spider down on its thread.
  // The pod stands at the mouth: the last rest under the hive's light (its meaning unchanged).
  F4: { zone: 'F', hum: 1, silk: 0.55, silkFrom: 28, silkTo: 44, w: 56, h: 17, exits: { L: 'F3', R: 'FS1' },
    ents: [['nectar', 7, 15, 'v1'], ['lancer', 10, 8],
           ['web', 13, 1, 'thread', 13, 15], ['web', 29, 1, 'thread', 30, 15], ['web', 44, 4, 'thread', 44, 15],
           ['web', 16, 15, 'floor', 2], ['web', 27, 15, 'floor', 2], ['web', 47, 15, 'floor', 2],
           ['dangler', 21, 3], ['dangler', 37, 5],
           ['spiderling', 28, 15], ['spiderling', 31, 15],
           ['scrap', 36, 12, 30],
           ['bench', 52, 15]],
    build(g) {
      hwCave(g, 'F4', { L: 1, R: HW_CAVE_TOP, roof: [[0, 1, 0], [27, 1, 0], [33, 2, 0.6], [39, 4, 1.1], [47, 5, 1], [55, HW_CAVE_TOP, 0.3]] });
      mound(g, 18, 25, 2, 621);
      mound(g, 33, 40, 3, 622);
    } },
  // THE SPIDER CAVE: the mountain's throat between the mouth and the widow's hall, gloomy and
  // strung with old silk. Every kind of spider is met here ONE AT A TIME and then together,
  // before the black widow (tests/spider-cave.cjs):
  //   FS1 the silk throat: the JUMPING SPIDER alone, then a TRAPDOOR's lid alone, then the two
  //   FS2 the orb hall: the ORB-WEAVER in her wheel across the way (cut its moorings and it
  //       drops), then the HUNTSMAN on the low roof
  //   FS3 the widow's throat: all of them at once, a second wheel across the way, and the pod
  //       one door before WIDOWLOOM, where the roof lifts into her hall
  FS1: { zone: 'F', hum: 1, silk: 1, mus: 'silk', w: 48, h: 17, exits: { L: 'F4', R: 'FS2' },
    ents: [['jumper', 13, 15],
           ['web', 19, 4, 'thread', 20, 15], ['web', 22, 15, 'floor', 2],
           ['trapdoor', 28, 15],
           ['dangler', 33, 6], ['web', 31, 14, 'floor', 2],
           ['trapdoor', 37, 15], ['jumper', 43, 15],
           ['web', 40, 5, 'thread', 40, 15],
           ['scrap', 25, 15, 30], ['scrap', 45, 15, 30]],
    build(g) {
      hwCave(g, 'FS1', { L: HW_CAVE_TOP, R: HW_CAVE_TOP, roof: [[0, HW_CAVE_TOP, 0.3], [9, 4, 1.1], [17, 5, 1.2], [26, 3, 1.2], [34, 5, 1], [42, 4, 1.1], [47, HW_CAVE_TOP, 0.3]] });
      mound(g, 6, 10, 1, 651);
      mound(g, 30, 35, 1, 652);
    } },
  FS2: { zone: 'F', hum: 1, silk: 1, mus: 'silk', w: 52, h: 17, exits: { L: 'FS1', R: 'FS3' },
    ents: [['spiderling', 12, 15],
           ['orbweaver', 22, 9],
           ['web', 16, 15, 'floor', 2],
           ['huntsman', 37, 6],
           ['trapdoor', 45, 15],
           ['web', 48, 5, 'thread', 48, 15],
           ['scrap', 30, 15, 30], ['scrap', 41, 14, 30]],
    build(g) {
      hwCave(g, 'FS2', { L: HW_CAVE_TOP, R: HW_CAVE_TOP, roof: [[0, HW_CAVE_TOP, 0.3], [8, 4, 1], [15, 2, 0.7], [28, 2, 0.7], [33, 5, 0.6], [36, 8, 0.7], [45, 8, 0.7], [51, HW_CAVE_TOP, 0.3]] });
      mound(g, 6, 10, 1, 661);
      mound(g, 39, 43, 1, 662);
    } },
  FS3: { zone: 'F', hum: 1, silk: 1, mus: 'silk', w: 44, h: 17, exits: { L: 'FS2', R: 'F5' },
    ents: [['huntsman', 8, 6], ['jumper', 13, 15], ['trapdoor', 18, 15],
           ['dangler', 22, 5], ['spiderling', 24, 15], ['spiderling', 26, 15],
           ['web', 20, 15, 'floor', 2],
           ['orbweaver', 31, 9],
           ['bench', 38, 15],
           ['scrap', 10, 15, 30], ['scrap', 27, 15, 40]],
    build(g) {
      hwCave(g, 'FS3', { L: HW_CAVE_TOP, R: 1, roof: [[0, HW_CAVE_TOP, 0.3], [4, 7, 0.2], [7, 8, 0.7], [13, 8, 0.7], [17, 5, 1], [22, 4, 1.1], [27, 3, 1], [33, 2, 0.5], [38, 1, 0.2], [43, 1, 0]] });
      mound(g, 14, 17, 1, 671);
    } },
  // WIDOWLOOM'S HALL — a broad floor under a high roof for her to hang from.
  // At its east end the ring into SMOKER's network stands dark until both hive
  // seals are hers; past it the smoke holds the way to VENOMSPIRE until SMOKER
  // is purified. (The spider cave's gloom goes on into it: `silk`.)
  F5: { zone: 'F', hum: 1, silk: 0.8, w: 48, h: 17,
    exits: { L: 'FS3', R: { to: 'F7', flag: 'sageTame_GF1D', why: 'hum_smoke_door' } },
    ents: [['boss', 22, 15, 'widowloom']],
    build(g) { frame(g); seamL(g); seamR(g); } },
  // VENOMSPIRE'S FLOOR — a ground fight: broad sand-and-stone, two low swells
  // she can circle over and no ledge to hide on. The far ring (to the
  // Underleaf) stands dark at the far end; the east wall is hollow (the jelly gallery).
  F7: { zone: 'F', hum: 1, grotto: 1, w: 56, h: 17, exits: { L: 'F5', R: 'F6' },
    ents: [['boss', 38, 15, 'venomspire']],
    build(g) {
      frame(g); seamL(g);
      mound(g, 6, 15, 1, 631);
      mound(g, 40, 49, 1, 632);
      hwHollowEast(g);
    } },
  // THE JELLY GALLERY — hidden behind the hollow wall: the second royal vat,
  // and a pod one door from the sage.
  F6: { zone: 'F', hum: 1, w: 32, h: 17, exits: { L: 'F7' },
    ents: [['nectar', 15, 15, 'v2'], ['bench', 25, 15], ['grub', 9, 15], ['nurse', 20, 8], ['scrap', 28, 15, 40]],
    build(g) {
      frame(g); hwHollowWest(g);
      mound(g, 4, 11, 1, 641);
    } },
});

// SMOKER'S NETWORK — a GROTTOES row like every agent's (lair F7, the sage's
// flag). The rows were turned into rooms by world.js before this file runs, so
// the three rooms are built here in the same shape: the grotto (scrap, a
// rest), the tunnel (a trial and the third vat), the deep chamber (the agent).
const HW_GROTTO = ['GF1', 'GF1T', 'GF1D', 'F7', 'bossVenomspire', [26, 3], [27, 3], [28, 3]];
GROTTOES.push(HW_GROTTO);
ROOMS.GF1 = { zone: 'X', cave: 1, hum: 1, mus: 'F', w: 36, h: 17, exits: { R: 'GF1T' },
  ents: [['scrap', 8, 15, 40], ['scrap', 18, 7, 40], ['scrap', 28, 15, 60], ['bench', 32, 15]],
  build(g) {
    caveCarve(g, 'GF1', { open: ['R'], anchor: [{ x: 3, y: 15, w2: 2 }, { x: 8, y: 15 }, { x: 28, y: 15 }, { x: 32, y: 15, w2: 2 }],
      pocket: [{ x: 18, y: 6 }] });
  } };
ROOMS.GF1T = { zone: 'X', cave: 1, hum: 1, mus: 'F', w: 40, h: 17, exits: { L: 'GF1', R: 'GF1D' },
  ents: [['trial', 10, 15], ['term', 20, 15, 5], ['nectar', 30, 15, 'v3'], ['worker', 15, 6], ['scrap', 34, 7, 40]],
  build(g) {
    caveCarve(g, 'GF1T', { open: ['L', 'R'], anchor: [{ x: 10, y: 15, w2: 2 }, { x: 20, y: 15, w2: 2 }, { x: 30, y: 15, w2: 2 }],
      pocket: [{ x: 34, y: 6 }] });
  } };
ROOMS.GF1D = { zone: 'X', cave: 1, hum: 1, mus: 'F', w: 44, h: 17, exits: { L: 'GF1T' },
  ents: [['worker', 14, 5], ['sage', 33, 15], ['scrap', 8, 15, 30], ['scrap', 22, 7, 50], ['scrap', 40, 15, 60]],
  build(g) {
    caveCarve(g, 'GF1D', { open: ['L'], ledges: 4, anchor: [{ x: 8, y: 15 }, { x: 33, y: 15, w2: 5 }, { x: 40, y: 15 }],
      pocket: [{ x: 22, y: 6 }] });
  } };
for (const id of ['GF1', 'GF1T', 'GF1D']) { CAVE_KINGDOM[id] = 'F'; SAGE_NET[id] = 'GF1D'; }

// ---- the map: the Hum is its own island east of the board ----------------------
// side exits edge to edge, every floor on one row (tests/mapexits.cjs); the
// network a row under the widow's hall, whose ring leads into it
Object.assign(MAPPOS, {
  F1: [16, 2, 1.5, 1], F2: [17.5, 2, 1.25, 1], F3: [18.75, 2, 1.5, 1], F4: [20.25, 2, 1.75, 1],
  FS1: [22, 2, 1.5, 1], FS2: [23.5, 2, 1.625, 1], FS3: [25.125, 2, 1.375, 1],
  F5: [26.5, 2, 1.5, 1], F7: [28, 2, 1.75, 1], F6: [29.75, 2, 1, 1],
  GF1: [HW_GROTTO[5][0], HW_GROTTO[5][1], 1, 1], GF1T: [HW_GROTTO[6][0], HW_GROTTO[6][1], 1, 1], GF1D: [HW_GROTTO[7][0], HW_GROTTO[7][1], 1, 1],
});

// ---- the doors -----------------------------------------------------------------
// THE DOOR IN. The robot world's last sage before the Nest is GLACIERE
// (BOSS_ORDER.robo: ... zero, mother). Her own arena is one screen wide and
// already holds the ring to her grotto, and two rings never share a frame
// (tests/ring-pads.cjs), so the ring to the Hum stands in that grotto — the
// cave her purification opens — at its far end. It is a `lock` ring: it stands
// dark (GLACIERE unpurified), and the first time she comes near it awake it is
// WOKEN in front of her (ringWakeStep).
const HW_RING_IN = { at: 0.70, to: 'F1', ax: 0.12, lock: 'bossZero', lockLine: 'hum_ring_dormant' };
GATE_ROOM.GD1 = [].concat(GATE_ROOM.GD1 || [], [HW_RING_IN]);
GATE_ROOM.F1 = { at: 0.12, to: 'GD1', ax: 0.70 };
// THE DOOR TO SMOKER: one ring, dark until BOTH hive seals (WAXWARD's and
// WIDOWLOOM's) are hers. `lock` is the later seal, so the ring-wake and the
// route read it as every other lock; `lockAll` is the whole condition (gateLocked below).
const HW_RING_SEALS = { at: 0.83, to: 'GF1', ax: 0.06, lock: 'humSeal2', lockAll: ['humSeal1', 'humSeal2'], lockLine: 'hum_seals_shut' };
GATE_ROOM.F5 = HW_RING_SEALS;
GATE_ROOM.GF1 = { at: 0.06, to: 'F5', ax: 0.83 };
// THE FAR RING, to the Underleaf (kingdom 7, not built). It stands dark and
// says so; nothing sets its lock yet. (F7 is `grotto`, so its door is a ring.)
// It stands at the FAR end of the floor, past where the fight is fought: mid-floor
// it stood in the middle of VENOMSPIRE's fight and the scorpion was drawn over it.
GATE_ROOM.F7 = { at: 0.87, to: 'G1', ax: 0.5, lock: 'underleafOpen', lockLine: 'hum_underleaf' };
// (a grid built before these rows existed would have no pad under the ring)
if (typeof gridDrop === 'function') for (const id of ['GD1', 'F1', 'F5', 'GF1', 'F7']) gridDrop(id);

// a ring with `lockAll` is shut until every flag it names is set
const hwGateLocked0 = gateLocked;
gateLocked = function (def) {
  if (def && def.lockAll) {
    const f = (G.save && G.save.flags) || {};
    if (!def.lockAll.every(k => f[k])) return true;
  }
  return hwGateLocked0.apply(this, arguments);
};
// NOSTOS NEVER SEES THE HUM: in the hero's world GLACIERE's grotto has no ring to it
function hwHumDest(to) { const d = ROOMS[to]; return to === 'G1' || !!(d && d.hum); }
const hwGateDoorsAll0 = gateDoorsAll;
gateDoorsAll = function (id) {
  const doors = hwGateDoorsAll0.apply(this, arguments);
  if (typeof isHero === 'function' && isHero()) return doors.filter(d => !(d && hwHumDest(d.to)));
  return doors;
};

// THE NEST WAITS FOR THE HUM. In the robot world the Nest's way in (GLACIERE's
// floor, D3 -> E1) also needs VENOMSPIRE purified. A save already past it — one
// that has walked into the Nest or purified MOTHER — keeps its road (nothing
// earned is stripped). entities.js tileAt and the D3 seal's other readers ask
// this through d3KernelShut(); the crossing asks it here.
function hwNestShut() {
  if (typeof isHero === 'function' && isHero()) return false;
  const sv = typeof G !== 'undefined' && G.save; if (!sv) return false;
  const f = sv.flags || {};
  if (f.bossVenomspire || f.bossMother) return false;
  if (sv.visited && sv.visited.E1) return false;
  return true;
}
if (ROOMS.D3 && ROOMS.D3.exits && typeof ROOMS.D3.exits.B === 'object') {
  ROOMS.D3.exits.B.hwNest = 1;
  ROOMS.D3.exits.B.why = 'hum_nest_shut';
}
const hwExitOpen0 = exitOpen;
exitOpen = function (d) {
  if (d && d.hwNest && !(G.save.visited && G.save.visited[d.to]) && !(d.robo && isHero()) && hwNestShut()) return false;
  return hwExitOpen0.apply(this, arguments);
};
// ...and the floor says why, the first time she stands on it after GLACIERE
const hwCheckTransitions0 = checkTransitions;
checkTransitions = function () {
  if (G.roomId === 'D3' && G.save && G.save.flags && G.save.flags.bossZero && player && player.on && !G.trans
      && G.state === 'PLAY' && hwNestShut()) {
    const cx = player.x + player.w / 2, now = G.time || 0;
    if (cx > 14 * TILE && cx < 19 * TILE && now - HW.nestSaid > 6) { HW.nestSaid = now; G.toast(t('hum_nest_shut')); }
  }
  return hwCheckTransitions0.apply(this, arguments);
};

// ---- the guard: a Hum room loads and plays before its builders' files land ----
// A boss kind with no BSTAT row is left out of the room for this load (its
// slot kept: entity order is a save key), and a static or a machine kind that
// nothing has defined yet is skipped instead of throwing in spawnStatic.
const hwLoadRoom0 = loadRoom;
loadRoom = function (id) {
  const def = ROOMS[id];
  if (!def || !def.hum) return hwLoadRoom0.apply(this, arguments);
  const keep = def.ents;
  def.ents = keep.map(e => (e[0] === 'boss' && !(typeof BSTAT !== 'undefined' && BSTAT[e[3]])) ? ['gone', e[1], e[2]] : e);
  try { return hwLoadRoom0.apply(this, arguments); }
  finally { def.ents = keep; }
};
const hwSpawnStatic0 = spawnStatic;
spawnStatic = function (type) {
  try { return hwSpawnStatic0.apply(this, arguments); }
  catch (e) {
    if (G.roomDef && G.roomDef.hum) { HW.skipped[type] = 1; return; }
    throw e;
  }
};

// ---- THE LOOK: a code-drawn stand-in until Higgsfield's plates land ------------
// (the owner allowed this, 2026-11-28.) Honeycomb lives in the BACKDROP only;
// the ground is the zone's rock, dark stone, with warm wax run over it. No
// light round any body: what glows here is wax and honey in the far plane.
function hwHexPath(x, cx, cy, r) {
  x.beginPath();
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a); k ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.closePath();
}
// a sheet of comb, tileable across its width (W a multiple of 3r)
function hwCombBake(W, H, r, tone, seed) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  x.fillStyle = tone.wall; x.fillRect(0, 0, W, H);
  const dx = 1.5 * r, dy = Math.sqrt(3) * r, cols = Math.round(W / dx);
  for (let i = 0; i < cols; i++) for (let j = -1; j * dy < H + dy; j++) {
    const cy = j * dy + (i & 1 ? dy / 2 : 0), k = tnoise(i * 131 + (j + 7) * 977, seed);
    for (const ox of [0, -W, W]) {
      const cx = i * dx + ox;
      if (cx < -r || cx > W + r) continue;
      hwHexPath(x, cx, cy, r * 0.84);
      if (k < 0.55) {                       // open: a dark well
        const g = x.createRadialGradient(cx, cy + r * 0.15, r * 0.1, cx, cy, r * 0.9);
        g.addColorStop(0, tone.deep); g.addColorStop(1, tone.open); x.fillStyle = g;
      } else if (k < 0.86) {                // capped: a dull dome of wax
        const g = x.createLinearGradient(cx, cy - r, cx, cy + r);
        g.addColorStop(0, tone.capLit); g.addColorStop(1, tone.cap); x.fillStyle = g;
      } else {                              // full of honey
        const g = x.createRadialGradient(cx - r * 0.2, cy - r * 0.25, r * 0.1, cx, cy, r);
        g.addColorStop(0, tone.honeyLit); g.addColorStop(1, tone.honey); x.fillStyle = g;
      }
      x.fill();
    }
  }
  return cv;
}
// a comb hanging from the overhang: a tongue of cells with a lobed foot
function hwSheetBake(w, h, seed) {
  const comb = hwCombBake(Math.round(w / 42) * 42 || 42, h, 14, HW_TONE.near, seed);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const x = cv.getContext('2d');
  x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0);
  const lobes = 3;
  x.bezierCurveTo(w * 1.02, h * 0.45, w * 0.95, h * 0.72, w * 0.86, h * 0.84);
  for (let i = lobes; i > 0; i--) {
    const x0 = w * (i / lobes) * 0.86 + w * 0.07, x1 = w * ((i - 1) / lobes) * 0.86 + w * 0.07;
    const deep = h * (0.9 + tnoise(i, seed) * 0.1);
    x.quadraticCurveTo((x0 + x1) / 2, deep + h * 0.06, x1, h * (0.8 + tnoise(i + 9, seed) * 0.08));
  }
  x.bezierCurveTo(w * 0.02, h * 0.7, -w * 0.02, h * 0.4, 0, 0);
  x.closePath(); x.save(); x.clip();
  x.drawImage(comb, 0, 0);
  // rounder at the sides: shade the flanks, the light comes from above
  const sg = x.createLinearGradient(0, 0, w, 0);
  sg.addColorStop(0, 'rgba(12,8,4,0.6)'); sg.addColorStop(0.3, 'rgba(12,8,4,0)');
  sg.addColorStop(0.7, 'rgba(12,8,4,0)'); sg.addColorStop(1, 'rgba(12,8,4,0.65)');
  x.fillStyle = sg; x.fillRect(0, 0, w, h);
  const vg = x.createLinearGradient(0, 0, 0, h);
  vg.addColorStop(0, 'rgba(10,6,3,0.55)'); vg.addColorStop(0.25, 'rgba(10,6,3,0)'); vg.addColorStop(1, 'rgba(10,6,3,0.35)');
  x.fillStyle = vg; x.fillRect(0, 0, w, h);
  x.restore();
  return cv;
}
// the stone the hive hangs under: a dark band, tileable, with a ragged underside and wax run off it
function hwOverhangBake(W, H, seed) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const foot = (px) => {
    const u = px / W * Math.PI * 2;
    return H * (0.55 + 0.16 * Math.sin(u * 3 + 1.3) + 0.09 * Math.sin(u * 7 + 0.4) + 0.05 * Math.sin(u * 17));
  };
  x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0);
  for (let px = W; px >= 0; px -= 8) x.lineTo(px, foot(px));
  x.closePath();
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b0805'); g.addColorStop(0.7, '#1d1610'); g.addColorStop(1, '#2a2017');
  x.fillStyle = g; x.fill();
  // the wax the hive ran down its underside, cooled in tongues
  for (let i = 0; i < 26; i++) {
    const px = tnoise(i, seed) * W, len = 6 + tnoise(i + 40, seed) * 22, fy = foot(px) - 2;
    x.fillStyle = i % 3 ? '#6b4720' : '#8a5c26'; x.globalAlpha = 0.8;
    x.beginPath(); x.moveTo(px - 4, fy - 6);
    x.quadraticCurveTo(px - 3, fy + len * 0.7, px, fy + len);
    x.quadraticCurveTo(px + 3, fy + len * 0.7, px + 4, fy - 6); x.closePath(); x.fill();
  }
  x.globalAlpha = 1;
  return cv;
}
const HW_TONE = {
  far: { wall: '#2a1b0c', open: '#1a1007', deep: '#0b0703', cap: '#3d2912', capLit: '#4d3517', honey: '#5a3410', honeyLit: '#8a5418' },
  near: { wall: '#4a3216', open: '#2b1b0a', deep: '#100a04', cap: '#6a4a20', capLit: '#8c6630', honey: '#9a5c16', honeyLit: '#d8902c' },
};
let HW_ART = null;
function hwArt() {
  if (HW_ART) return HW_ART;
  HW_ART = {
    far: hwCombBake(594, 540, 22, HW_TONE.far, 701),
    sheets: [hwSheetBake(220, 360, 711), hwSheetBake(170, 280, 712), hwSheetBake(260, 420, 713)],
    over: hwOverhangBake(1200, 150, 721),
  };
  return HW_ART;
}
function hwDrawBG(P, px, py, horizon) {
  const A = hwArt(), now = performance.now();
  const rep = (span, speed, fn) => { const off = ((px * speed) % span + span) % span; for (let i = -1; i < 3; i++) fn(i * span - off, i); };
  const sky = c.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, P.sky[0]); sky.addColorStop(0.5, P.sky[1]); sky.addColorStop(1, P.far);
  c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
  // the far comb: the hive's inner wall, the size of a mountain, barely moving
  const fy = 40 - py * 0.03;
  c.globalAlpha = 0.85;
  rep(A.far.width, 0.04, (x) => c.drawImage(A.far, x, fy));
  c.globalAlpha = 1;
  // honey still in the far cells, breathing very slowly (the wax's own light, in the far plane)
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const hx = ((i * 211 - px * 0.04) % 1100 + 1100) % 1100 - 70, hy = 130 + tnoise(i, 733) * 220 - py * 0.03;
    const k = 0.05 + 0.03 * Math.sin(now / 1900 + i * 1.7);
    const g = c.createRadialGradient(hx, hy, 4, hx, hy, 120);
    g.addColorStop(0, 'rgba(255,170,70,' + k.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,150,50,0)');
    c.fillStyle = g; c.fillRect(hx - 120, hy - 120, 240, 240);
  }
  c.restore();
  // haze between the far wall and the hanging comb
  c.fillStyle = 'rgba(20,12,5,0.35)'; c.fillRect(0, 0, 960, 540);
  // the hanging comb, two distances
  rep(760, 0.1, (x, i) => {
    const s = A.sheets[(i + 4) % 3];
    c.globalAlpha = 0.7; c.drawImage(s, x + 80, 60 - py * 0.06, s.width * 0.8, s.height * 0.8);
    c.drawImage(A.sheets[(i + 5) % 3], x + 460, 70 - py * 0.06, s.width * 0.6, s.height * 0.6);
  });
  c.globalAlpha = 1;
  rep(980, 0.17, (x, i) => {
    const s = A.sheets[(i + 6) % 3];
    c.drawImage(s, x + 260, 70 - py * 0.1, s.width, s.height);
  });
  // the overhang over all of it, and the honey that falls off its lip
  rep(A.over.width, 0.08, (x) => c.drawImage(A.over, x, -18 - py * 0.05));
  for (let i = 0; i < 7; i++) {
    const dx = ((i * 157 - px * 0.08) % 1000 + 1000) % 1000 - 20;
    const dy = ((now / 9 + i * 300) % 900) - 40;
    if (dy < 60 || dy > 520) continue;
    c.fillStyle = '#c98a2e'; c.globalAlpha = 0.55;
    c.beginPath(); c.ellipse(dx, dy, 2.2, 3.6, 0, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  // pollen in the air
  for (let i = 0; i < 22; i++) {
    const mx = ((i * 97 - px * 0.12 + Math.sin(now / 1800 + i) * 18) % 1000 + 1000) % 1000;
    const my = ((i * 61 + now / 40) % 560) - 10;
    c.globalAlpha = 0.25; c.fillStyle = '#f2cf86'; c.fillRect(mx, 540 - my, 2, 2);
  }
  c.globalAlpha = 1;
  const haze = c.createLinearGradient(0, horizon - 40, 0, 540);
  haze.addColorStop(0, 'rgba(0,0,0,0)'); haze.addColorStop(1, P.dark);
  c.globalAlpha = 0.45; c.fillStyle = haze; c.fillRect(0, horizon - 40, 960, 540 - horizon + 40);
  c.globalAlpha = 1;
}
const hwDrawMachineBG0 = drawMachineBG;
drawMachineBG = function (P, px, py, horizon) {
  if (G.roomDef && G.roomDef.zone === 'F') return hwDrawBG(P, px, py, horizon);
  return hwDrawMachineBG0.apply(this, arguments);
};
// THE GROUND: the zone's rock, dark stone, with wax run through it — flows and
// pools, never a cell pattern (the hex is the backdrop's alone). Painted once
// onto the rock the engine bakes for the zone, wrapped on both axes so the
// slab still joins itself.
function hwWax(cv) {
  const x = cv.getContext('2d'), W = cv.width, H = cv.height;
  const wrap = (fn) => { for (const oy of [-H, 0, H]) for (const ox of [-W, 0, W]) { x.save(); x.translate(ox, oy); fn(); x.restore(); } };
  for (let i = 0; i < 9; i++) {
    const pts = [[tnoise(i, 751) * W, tnoise(i, 752) * H]];
    let ang = (tnoise(i, 753) - 0.5) * 0.8;
    for (let k = 0; k < 6; k++) { ang += (tnoise(i * 9 + k, 754) - 0.5) * 0.9; const p0 = pts[pts.length - 1]; pts.push([p0[0] + Math.cos(ang) * 22, p0[1] + Math.sin(ang) * 9]); }
    wrap(() => {
      x.lineCap = 'round'; x.lineJoin = 'round';
      x.strokeStyle = '#7a5022'; x.globalAlpha = 0.32; x.lineWidth = 3 + tnoise(i, 755) * 3;
      x.beginPath(); pts.forEach((p, j) => j ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke();
      x.strokeStyle = '#c08a3e'; x.globalAlpha = 0.18; x.lineWidth = 1.2;
      x.beginPath(); pts.forEach((p, j) => j ? x.lineTo(p[0], p[1] - 1) : x.moveTo(p[0], p[1] - 1)); x.stroke();
    });
  }
  for (let i = 0; i < 14; i++) {
    const ex = tnoise(i, 761) * W, ey = tnoise(i, 762) * H, er = 3 + tnoise(i, 763) * 7;
    wrap(() => {
      x.fillStyle = '#8a5c28'; x.globalAlpha = 0.26;
      x.beginPath(); x.ellipse(ex, ey, er * 1.6, er * 0.7, 0, 0, 7); x.fill();
      x.fillStyle = '#d29a48'; x.globalAlpha = 0.14;
      x.beginPath(); x.ellipse(ex - er * 0.3, ey - er * 0.25, er * 0.8, er * 0.25, 0, 0, 7); x.fill();
    });
  }
  x.globalAlpha = 1;
}
const hwRockTex0 = rockTex;
rockTex = function (zone) {
  const r = hwRockTex0.apply(this, arguments);
  if (zone === 'F' && r && !r._hw) { r._hw = 1; hwWax(r); }
  return r;
};

// ---- its words, in the five languages -------------------------------------------
TEXT_LAYERS.push({
  robo: true,
  en: { z_F: 'The Hum', hum_ring_dormant: 'Dormant. It wakes when GLACIERE is purified.',
    hum_seals_shut: 'Sealed. Two hive seals open it.', hum_smoke_door: "Smoke holds this way. Find the Eye's agent SMOKER.",
    hum_underleaf: 'Dormant. The Underleaf is not open yet.', hum_nest_shut: 'Sealed by the Hum. Take the ring.' },
  ar: { z_F: 'الطنين', hum_ring_dormant: 'خامدة. تستيقظ حين تُطهَّر GLACIERE.',
    hum_seals_shut: 'مختومة. يفتحها ختما الخلية.', hum_smoke_door: 'الدخان يسدّ الطريق. جِد عميل العين SMOKER.',
    hum_underleaf: 'خامدة. ما تحت الورق لم يُفتح بعد.', hum_nest_shut: 'ختمها الطنين. خذ الحلقة.' },
  tr: { z_F: 'Uğultu', hum_ring_dormant: 'Uykuda. GLACIERE arınınca uyanır.',
    hum_seals_shut: 'Mühürlü. İki kovan mührü açar.', hum_smoke_door: "Duman bu yolu tutuyor. Göz'ün ajanı SMOKER'ı bul.",
    hum_underleaf: 'Uykuda. Yaprakaltı henüz açık değil.', hum_nest_shut: 'Uğultu mühürledi. Halkadan geç.' },
  zh: { z_F: '嗡鸣之巢', hum_ring_dormant: '沉睡中。GLACIERE 被净化后苏醒。',
    hum_seals_shut: '已封印。两枚蜂巢之印可开启。', hum_smoke_door: '浓烟封住去路。找到「眼」的特工 SMOKER。',
    hum_underleaf: '沉睡中。叶下之地尚未开放。', hum_nest_shut: '被嗡鸣封住。走那道环门。' },
  ru: { z_F: 'Гул', hum_ring_dormant: 'Спит. Проснётся, когда GLACIERE очистится.',
    hum_seals_shut: 'Запечатано. Откроют две печати улья.', hum_smoke_door: 'Дым держит путь. Найди агента Ока SMOKER.',
    hum_underleaf: 'Спит. Подлистье ещё закрыто.', hum_nest_shut: 'Запечатано Гулом. Иди через кольцо.' },
});
