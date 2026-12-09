// THE AERIE — TALONHOST'S ARENA (owner, 2026-12-07: "the background, the environment ... needs a different
// background, needs a wider screen, needs so much interaction"). The owner's ChatGPT painting (prompt 017,
// assets/backgrounds/talon_aerie.webp): the top of a broken relay mast above the clouds at dawn, its torn deck, the
// falcon's nest of cables and feather blades, two broken dish antennas, the cables hanging from the mast.
//
// B4 is built ON the painting, the way NULLFANG's lair is (js/lair.js): 46 tiles wide (it was 32), the painting
// mirrored so its low deck meets the doorway from B3 and its raised deck runs up to the secret wall to B5. The painted
// deck IS her floor — the tiles follow its line and the ground's surface is laid on it (aerieDeckY) — and the two
// dishes are perches she stands on (one-way decks along each dish's painted rim). The painting is drawn as the
// backdrop and again over the room's own ground, ceiling and walls, so nothing of the tile drawing shows: no square
// ground, no grass crest, no second deck. Only the breakable wall to B5 is drawn by the tiles, so it can be found.

const AERIE = Object.freeze({
  room: 'B4',
  w: 46,                     // tiles
  // painting px -> world px: the scale at which both dish rims stand within 8 px of a tile top over the deck (the
  // dishes are one-way decks, and a deck stands on its tile row: 0.88 puts the rims 0 and 7 px over row 9's top)
  s: 0.88,
  pr: 1673,                  // the painting's x at the room's west edge (its deck's broken end, 1665; the clouds past it off-room)
  y0: -136,                  // the painting's top in world px (its low deck, painted y ~700, on the floor line 480)
  // the deck's walking line, painting px, read off the painting every 50 px: the brass bands stand proud of the
  // plates, the feather blades of the nest lie over the deck in ridges, the plates dip between (never a ruler: the
  // points are joined on a curve, aerieLine)
  deck: [[0, 612], [50, 606], [100, 610], [150, 613], [200, 618], [250, 626], [300, 633], [350, 643], [400, 650],
    [450, 662], [500, 671], [550, 681], [600, 694], [650, 690], [700, 704], [750, 699], [800, 711], [850, 701],
    [900, 706], [950, 699], [1000, 690], [1050, 699], [1100, 687], [1150, 696], [1200, 690], [1250, 700],
    [1300, 690], [1350, 694], [1400, 701], [1450, 696], [1500, 690], [1550, 689], [1600, 698], [1650, 690],
    [1700, 692], [1774, 692]],
  // the dishes she stands in: painting px [x0, x1, rim y]
  dishes: [[120, 420, 482], [1245, 1540, 474]],
  // the breakable wall to B5 (tiles), above the raised deck, and the two-column way behind it (a side crossing sets
  // her 10 px in from the edge: a one-column way would stand her half inside the wall)
  wall: { c0: 42, c1: 43, r0: 11, r1: 12 },
  light: { wash: [228, 214, 238], k: 0.07, from: 0.35 },     // dawn over cloud, not the Conduits' screen-blue
});

function aerieOn() {
  return !(typeof isHero === 'function' && isHero()) && typeof G !== 'undefined' && G.roomId === AERIE.room
    && !!(G.roomDef && G.roomDef.aerie);
}
function aerieReady() { return typeof MEDIA_RAW !== 'undefined' && !!(MEDIA_RAW.talonAerie && MEDIA_RAW.talonAerie.naturalWidth); }
if (typeof MEDIA_SRC !== 'undefined' && typeof TH_ART !== 'undefined') MEDIA_SRC.images.talonAerie = TH_ART.aerie.file;

// painting px <-> world px (mirrored)
const aeriePx = (wx) => AERIE.pr - wx / AERIE.s;
const aerieWx = (px) => (AERIE.pr - px) * AERIE.s;
const aerieWy = (py) => AERIE.y0 + py * AERIE.s;
// (a Catmull-Rom curve through the read points: no straight run between them, no corner at them)
function aerieLine(pts, px) {
  if (px <= pts[0][0]) return pts[0][1];
  const n = pts.length;
  for (let i = 1; i < n; i++) if (px <= pts[i][0]) {
    const p0 = pts[Math.max(0, i - 2)][1], p1 = pts[i - 1][1], p2 = pts[i][1], p3 = pts[Math.min(n - 1, i + 1)][1];
    const u = (px - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]), u2 = u * u, u3 = u2 * u;
    return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
  }
  return pts[n - 1][1];
}
// the deck's surface under world x, world px
function aerieDeckY(wx) { return aerieWy(aerieLine(AERIE.deck, aeriePx(wx))); }
// the dish rims in world px: [x0, x1, y]
function aerieDishes() { return AERIE.dishes.map(([a, b, y]) => [aerieWx(b), aerieWx(a), aerieWy(y)]); }

// ---- THE ROOM, BUILT ON THE PAINTING (world.js B4 calls this) ----------------------------------
// Each column's ground starts at the first tile top at or below its painted deck (less 8 px: the surface may ride up
// to 46 px over its tiles and only 8 under them — game.js buildSurfaceCurve), so the tiles are the solid body under
// the painted line and the surface laid on them is the line itself.
function aerieBuild(g) {
  const W = g[0].length, H = g.length;
  for (let c = 1; c < W - 1; c++) {
    let lo = -Infinity;
    for (let x = c * TILE; x <= (c + 1) * TILE; x += 4) lo = Math.max(lo, aerieDeckY(x));
    const r = Math.max(1, Math.min(H - 2, Math.ceil((lo - 8) / TILE)));
    for (let y = 0; y < H; y++) if (y >= r) g[y][c] = '#'; else if (y > 0) g[y][c] = '.';
  }
  // the walls under the deck at each edge stand to the deck's own height (the frame's columns)
  for (const c of [0, W - 1]) {
    let lo = aerieDeckY(c === 0 ? TILE / 2 : (W - 0.5) * TILE);
    const r = Math.ceil((lo - 8) / TILE);
    for (let y = r; y < H; y++) g[y][c] = '#';
  }
  // the dishes: one-way decks along each painted rim (the row whose top is just under the rim)
  for (const [x0, x1, y] of aerieDishes()) {
    const r = Math.ceil(y / TILE - 0.01);       // (a rim exactly on a tile line is that row's top)
    for (let c = Math.ceil(x0 / TILE); c <= Math.floor(x1 / TILE) - 1; c++) if (c > 0 && c < W - 1) g[r][c] = '=';
  }
  // the way on to B5: a breakable wall above the raised deck, and the opening behind it in the east wall
  const Wl = AERIE.wall;
  for (let y = Wl.r0; y <= Wl.r1; y++) { for (let c = Wl.c0; c <= Wl.c1; c++) g[y][c] = 'B'; for (let c = Wl.c1 + 1; c < W; c++) g[y][c] = '.'; }
}

// ---- THE SURFACE IS THE PAINTED LINE -----------------------------------------------------------
(function aerieCurveHook() {
  if (typeof buildSurfaceCurve !== 'function') return;
  const B0 = buildSurfaceCurve;
  buildSurfaceCurve = function () {
    const cur = B0.apply(this, arguments);
    if (!cur || !aerieOn()) return cur;
    const dishes = aerieDishes();
    for (let i = 0; i < cur.N; i++) {
      const x = i * SURF_STEP, t = cur.raw[i];
      if (isNaN(t) || isNaN(cur.y[i])) continue;
      let want = aerieDeckY(x);
      if (cur.soft[i]) { const d = dishes.find(([a, b]) => x >= a && x <= b); if (!d) continue; want = d[2]; }
      // (the same bounds the curve keeps everywhere: up to 46 px of ground over its tiles, 14 for a deck, 8 under)
      cur.y[i] = Math.max(t - (cur.soft[i] ? 14 : 46), Math.min(want, t + 8));
    }
    return cur;
  };
})();

// ---- THE PAINTING, AS THE BACKDROP AND AS THE GROUND -------------------------------------------
function aeriePlateRect() {
  const W = TH_ART.aerie.w, H = TH_ART.aerie.h;
  return { x: aerieWx(W), y: AERIE.y0, w: W * AERIE.s, h: H * AERIE.s };
}
function aerieDrawPlateAt(cx) {
  const R = aeriePlateRect(), im = MEDIA_RAW.talonAerie;
  cx.save();
  cx.translate(R.x + R.w, R.y); cx.scale(-1, 1);              // mirrored: its west end at the room's east
  cx.drawImage(im, 0, 0, R.w, R.h);
  cx.restore();
}
// the backdrop: world-locked through the view the world is drawn in (as js/lair.js lairDrawPlate)
function aerieDrawBack() {
  if (!aerieOn()) return false;
  if (typeof mediaFetch === 'function') mediaFetch('talonAerie');
  if (!aerieReady()) return false;
  const k = (typeof WORLD_VIEW !== 'undefined' && WORLD_VIEW.k) || 1;
  c.save();
  c.fillStyle = '#b9bdd6'; c.fillRect(0, 0, 960, 540);       // (past the painting's edge, its own cloud tone)
  c.translate(480, 270); c.scale(k, k); c.translate(-480, -270);
  c.translate(-camSX(), -camSY());
  aerieDrawPlateAt(c);
  c.restore();
  G._vista = null; G._vistaRoom = G.roomId; G._vistaPainted = G.roomId; G._vistaOwn = G.roomId;
  return true;
}
// ...and over the room's own drawing: under the deck line, the ceiling row and the walls (everything the tiles
// would draw as squares), and the dishes' decks — never over the air she fights in, nor over the wall to B5
function aerieDrawGround(cx) {
  if (!aerieOn() || !aerieReady()) return false;
  const W = G.roomDef.w * TILE, H = G.roomDef.h * TILE, g = G.grid;
  const broken = (G.save && G.save.broken) || {};
  cx.save();
  cx.beginPath();
  // under the deck
  cx.moveTo(-200, H + 300);
  for (let x = -200; x <= W + 200; x += 8) cx.lineTo(x, Math.min(H + 300, aerieDeckY(Math.max(0, Math.min(W, x))) - 2));
  cx.lineTo(W + 200, H + 300); cx.closePath();
  // the ceiling row and the walls, and the dish decks (each solid cell outside the deck's band that is not the wall)
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) {
    const ch = g[y][x];
    if (ch === 'B' && !broken[G.roomId + ':' + x + ',' + y]) continue;
    if (ch === '#') cx.rect(x * TILE - 1, y * TILE - 1, TILE + 2, TILE + 2);
    // (a dish's deck, and everything the tile layer hangs under a deck — its skirt, the supports down to the ground)
    else if (ch === '=') cx.rect(x * TILE - 6, y * TILE - 8, TILE + 12, H - y * TILE + 8);
  }
  cx.rect(-400, -400, W + 800, 400);                      // over the room's top
  cx.clip('nonzero');
  aerieDrawPlateAt(cx);
  cx.restore();
  return true;
}

(function aerieHooks() {
  if (typeof drawZoneVista === 'function') {
    const V0 = drawZoneVista;
    drawZoneVista = function (P, zone, px, py) {
      if (aerieDrawBack()) { if (typeof drawGateDoors === 'function') drawGateDoors(P, 0); return true; }
      return V0.call(this, P, zone, px, py);
    };
  }
  if (typeof drawInteriorFloor === 'function') {
    const F0 = drawInteriorFloor;
    drawInteriorFloor = function () { const r = F0.apply(this, arguments); try { aerieDrawGround(c); } catch (e) { console.error(e); } return r; };
  }
  // (the dishes are painted: the zone's deck objects and their legs are not drawn under them)
  // (...nor the old nest prop: the painting has the falcon's nest in it, at its own place)
  for (const n of ['drawFringe', 'drawFlora', 'drawPlatformRuns', 'drawLair']) {
    if (typeof window[n] !== 'function') continue;
    const D0 = window[n];
    window[n] = function () { if (aerieOn() && aerieReady()) return; return D0.apply(this, arguments); };
  }
  if (typeof lightPass === 'function') {
    const lp = lightPass;
    lightPass = function () {
      if (!(aerieOn() && aerieReady()) || typeof ZONE_LIGHT === 'undefined') return lp.apply(this, arguments);
      const L0 = ZONE_LIGHT.B; ZONE_LIGHT.B = AERIE.light;
      try { return lp.apply(this, arguments); } finally { ZONE_LIGHT.B = L0; }
    };
  }
  // ONE PAINTING, ONE GRADE: the backdrop and the ground she stands on are the same picture, so the far-plane grade
  // (game.js bgPlanePass) that sits a backdrop down would put a seam along the deck line between the two
  if (typeof bgPlanePass === 'function') {
    const B0 = bgPlanePass;
    bgPlanePass = function () { if (aerieOn() && aerieReady()) return; return B0.apply(this, arguments); };
  }
  if (typeof drawWorldFrame === 'function') {
    const W0 = drawWorldFrame;
    drawWorldFrame = function () {
      if (!(aerieOn() && aerieReady())) return W0.apply(this, arguments);
      const v = WORLD_VEIL; WORLD_VEIL = 0;
      try { return W0.apply(this, arguments); } finally { WORLD_VEIL = v; }
    };
  }
})();
