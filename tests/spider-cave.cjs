// THE SPIDER CAVE (owner, 2026-11-29): "the spider arc or chapter should start with the spider cave.
// Think Lord of the Rings, Shelob's spider cave with spiders. It should be gloomy, full of threads,
// background with faded spider moving, sliding down or up or whatever. Facing all types of spiders
// until I reach Black Widow. Make sure the webs are well made. They shouldn't be cartoonish."
// js/hum-world.js (the rooms), js/hum-spiders.js (the spiders), js/webs.js (the silk),
// js/spider-cave.js (the look). Played in the real build:
//
//   A  THE ROOMS: the cave mouth F4 leads into the cave FS1 -> FS2 -> FS3 and on into WIDOWLOOM's
//      hall F5, edge to edge on the map, each the Hum (z_F) and in the silk; every room stands on
//      shaped ground (no floor step of more than one tile, no roof step of more than one tile)
//   B  EVERY KIND OF SPIDER before the widow, ONE AT A TIME and then together: each new kind is
//      first met in the order jumper -> trapdoor -> orb-weaver -> huntsman, never two new kinds in
//      one first meeting, and the last room before her holds at least four kinds at once
//   C  THE POD stands one door before WIDOWLOOM (in FS3, which opens into her hall)
//   D  THE JUMPER: it sees her and stalks; every leap comes out of a coil of 0.4 s or more (it
//      tracks, then locks), a leap that lands hurts her, and it lands spent (0.6 s or more, whole)
//   E  THE TRAPDOOR: under its lid it is no target and no wall; she comes near, the lid lifts
//      (0.4 s or more) before every burst, the burst bites, and it is OUT in the open (0.6 s or
//      more, whole) before it backs in; a blow as the lid lifts sends it back down
//   F  THE ORB-WEAVER: its wheel is across the way (she cannot walk through it, a blow on the wheel
//      does not part it); every flick comes out of a pluck of 0.4 s or more, the silk lays a web on
//      the floor or holds her, and it MENDS after (0.6 s or more, whole); cut ONE mooring and it
//      strings it again; cut both on one side and the wheel falls, the spider drops on its back
//      (1 s or more, whole) and then hunts on the floor
//   G  THE HUNTSMAN: on the roof, upside down; it runs to over her, POISES (0.4 s or more) before
//      every drop, the drop hurts her, it lands sprawled (0.6 s or more, whole), dashes off and
//      springs back up to the roof
//   H  THEY SEE HER AND COME, never through rock: each new kind notices her in view, none behind a
//      wall
//   I  THE LOOK: the cave rooms are colder and darker than the hive (the zone light swapped as the
//      room loads), the FADED SPIDERS of the backdrop are drawn every frame and move (down and up
//      their threads, along the far strands), the webs draw without an error (threads, the cut
//      strand's curl, a floor sheet, the orb), the roof's silk and the foreground curtains draw
//   J  her own body walks F4 -> FS1 -> FS2 -> FS3 -> F5, cutting what is strung across the way
//   L  A SPIDER, NOT AN ANT (owner, 2026-11-30: "Widow looks like an ant !!!!"): each kind's body is a small
//      front body joined with no waist to a bigger abdomen, eight legs all from the front body with the
//      knees standing over it, the stance wide fore and aft, the walk an alternating tetrapod
//   K  no page errors
//
//   node tests/spider-cave.cjs        (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const CAVE = ['F4', 'FS1', 'FS2', 'FS3', 'F5'];

const SETUP = `
  window.requestAnimationFrame = () => 0;
  // a chamber of the cave's own rock for the test: a roof a few rows up, a long floor
  ROOMS.SCT = { zone: 'F', hum: 1, silk: 1, w: 44, h: 17, exits: {}, ents: [],
    build(g) { hwCave(g, 'SCT', { L: HW_CAVE_TOP, R: HW_CAVE_TOP, roof: [[0, HW_CAVE_TOP, 0], [43, HW_CAVE_TOP, 0]] }); } };
  window.T_seed = (n) => { let h = (n || 1) * 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000; };
  window.T_stage = (room, flags) => {
    T_seed(11);
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.weaponMode = 'single';
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, crystal: 1, bossZero: 1, bossWaxward: 1, humSeal1: 1, wickWoke: 1 }, flags || {});
    startGame(sv); loadRoom(room || 'SCT'); G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.panels = G.meet = G.tut = G.bossEntry = null;
    if (!room || room === 'SCT') G.enemies = [];
  };
  window.T_floor = (x) => { const g = groundColumnAt(x); return g ? g[0] : 15 * TILE; };
  window.T_put = (e, x) => { e.x = x - e.w / 2; e.y = T_floor(x) - e.h; e.sx = e.x; e.sy = e.y; return e; };
  window.T_spawn = (k, x) => { const e = T_put(new Enemy(k, x, 100), x); G.enemies.push(e); humEnsure(e); return e; };
  window.T_her = (x) => { player.x = x - player.w / 2; player.y = T_floor(x) - player.h; player.vx = player.vy = 0; player.on = true; player.dead = false; };
  window.T_count = () => { const hits = {}; player.hurt = function (d, x, src) { hits[src] = (hits[src] || 0) + 1; }; return hits; };
  window.T_run = (secs, each) => { for (let f = 0; f < secs * 60; f++) { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
    if (G.state !== 'PLAY') G.state = 'PLAY'; G.dialog = null; if (each) each(f); update(1 / 60); } };
  window.T_track = (list) => { const tl = new Map(), t = { now: 0 };
    return { tl, step() { t.now += 1 / 60; for (const e of list) { const a = tl.get(e) || (tl.set(e, []), tl.get(e)); const s = e.hs;
      if (!a.length || a[a.length - 1][0] !== s) { if (a.length) a[a.length - 1][2] = t.now; a.push([s, t.now, null]); } } },
      spans(e, s) { return (tl.get(e) || []).filter(q => q[0] === s && q[2] != null).map(q => q[2] - q[1]); },
      before(e, s) { const a = tl.get(e) || []; return a.map((q, i) => q[0] === s && i ? a[i - 1] : null).filter(Boolean); },
      after(e, s) { const a = tl.get(e) || []; return a.map((q, i) => q[0] === s && i + 1 < a.length ? a[i + 1] : null).filter(Boolean); } };
  };
`;

(async () => {
  console.log('── spider-cave — the spider cave before WIDOWLOOM: its rooms, every kind of spider, its silk and its gloom');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.stack || e).slice(0, 500)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function' && typeof hspOrbStep === 'function' && typeof hscDrawBG === 'function', { timeout: 30000 });
  await page.evaluate(SETUP);

  // ---- A, B, C: the rooms, the order of the spiders, the pod ----
  const R = await page.evaluate((CAVE) => {
    const out = { exits: {}, map: {}, label: {}, silk: {}, steps: [], roofSteps: [], first: {}, kinds: {}, benches: {} };
    const dest = (v) => (v && typeof v === 'object') ? v.to : v;
    for (const id of CAVE) {
      const d = ROOMS[id]; if (!d) { out.exits[id] = null; continue; }
      out.exits[id] = [dest(d.exits.L), dest(d.exits.R)];
      out.map[id] = MAPPOS[id] ? MAPPOS[id].slice() : null;
      out.label[id] = zoneLabelKey(id); out.silk[id] = d.silk || 0;
      out.benches[id] = (d.ents || []).filter(e => e[0] === 'bench').map(e => e[1]);
      const g = buildRoom(id), H = g.length, W = g[0].length, solid = (ch) => ch === '#' || ch === 'B';
      let pf = null, pr = null;
      for (let x = 1; x < W - 1; x++) {
        let top = H - 1; for (let y = H - 1; y > 0; y--) if (!solid(g[y][x])) { top = y + 1; break; }
        let roof = 0; while (roof < H - 1 && solid(g[roof][x])) roof++;
        if (pf != null && Math.abs(top - pf) > 1) out.steps.push(id + '@' + x);
        if (pr != null && Math.abs(roof - pr) > 1) out.roofSteps.push(id + '@' + x);
        pf = top; pr = roof;
      }
    }
    // the spiders in the order she meets them (rooms in order, west to east)
    const SP = ['jumper', 'trapdoor', 'orbweaver', 'huntsman', 'dangler', 'spiderling'];
    let n = 0; const meets = [];
    for (const id of CAVE.slice(0, 4)) {
      const ents = (ROOMS[id].ents || []).filter(e => SP.includes(e[0])).slice().sort((a, b) => a[1] - b[1]);
      out.kinds[id] = [...new Set(ents.map(e => e[0]))];
      for (const e of ents) { meets.push(e[0]); if (out.first[e[0]] == null) out.first[e[0]] = { room: id, x: e[1], n: n }; n++; }
    }
    out.meets = meets;
    out.f5boss = (ROOMS.F5.ents || []).some(e => e[0] === 'boss' && e[3] === 'widowloom');
    return out;
  }, CAVE);
  const ex = R.exits;
  check('A  the cave mouth F4 leads into FS1 -> FS2 -> FS3 and into WIDOWLOOM\'s hall F5 (both ways)',
    ex.F4 && ex.F4[1] === 'FS1' && ex.FS1 && ex.FS1[0] === 'F4' && ex.FS1[1] === 'FS2' && ex.FS2 && ex.FS2[0] === 'FS1' && ex.FS2[1] === 'FS3'
    && ex.FS3 && ex.FS3[0] === 'FS2' && ex.FS3[1] === 'F5' && ex.F5 && ex.F5[0] === 'FS3' && R.f5boss, ex);
  const edge = CAVE.slice(0, -1).every((id, i) => { const a = R.map[id], b = R.map[CAVE[i + 1]]; return a && b && Math.abs(a[0] + a[2] - b[0]) < 1e-6 && a[1] === b[1]; });
  check('   ...edge to edge on the map, on one row', edge, R.map);
  check('   ...each is the Hum, and in the silk (the cave itself all the way)', CAVE.every(id => R.label[id] === 'z_F') && ['FS1', 'FS2', 'FS3'].every(id => R.silk[id] === 1) && R.silk.F4 > 0 && R.silk.F5 > 0, R.silk);
  check('   ...on shaped ground and under a shaped roof: no step of more than one tile, floor or roof', R.steps.length === 0 && R.roofSteps.length === 0, { floor: R.steps.slice(0, 5), roof: R.roofSteps.slice(0, 5) });
  const F = R.first, order = ['jumper', 'trapdoor', 'orbweaver', 'huntsman'];
  const inOrder = order.every(k => F[k]) && order.every((k, i) => i === 0 || F[k].n > F[order[i - 1]].n);
  // ONE AT A TIME: between a new kind's first meeting and the next new kind's, the new one is met before anything new
  const firstsTogether = order.some((k, i) => i && F[k] && F[order[i - 1]] && F[k].room === F[order[i - 1]].room && Math.abs(F[k].x - F[order[i - 1]].x) < 6);
  check('B  every new kind of spider is met, one at a time: jumper -> trapdoor -> orb-weaver -> huntsman', inOrder && !firstsTogether, F);
  check('   ...the hive\'s two are there too (the dangler on its thread, the spiderlings)', !!F.dangler && !!F.spiderling, { dangler: F.dangler, spiderling: F.spiderling });
  check('   ...and then together: the last room before the widow holds four kinds or more', (R.kinds.FS3 || []).length >= 4, R.kinds.FS3);
  check('C  the pod stands one door before WIDOWLOOM (FS3, which opens into her hall), none in her hall', R.benches.FS3.length === 1 && R.benches.F5.length === 0, R.benches);

  // ---- D: the jumper ----
  const D = await page.evaluate(() => {
    T_stage(); T_her(12 * TILE); const hits = T_count();
    const e = T_spawn('jumper', 22 * TILE); e.dir = e.faceVis = -1; const tr = T_track([e]); const landK = [], stalkK = [];
    let side = 1;
    // she stands for the first leap (it must land), and steps aside from the later ones once it has locked
    T_run(16, () => { tr.step(); if (e.hs === 'land') landK.push(e.hideK); if (e.hs === 'freeze' || e.hs === 'creep') stalkK.push(e.hideK);
      if (e.leapN >= 2 && e.hs === 'coil' && e.hT < HSP.jumper.lock) { keys[side > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; } if (e.hs === 'land') side = -side; });
    const leaps = tr.before(e, 'leap');
    return { aware: e.alertN | 0, leaps: leaps.length, fromCoil: leaps.every(q => q[0] === 'coil'), coilMin: Math.min(...tr.spans(e, 'coil')),
      land: tr.spans(e, 'land'), landWhole: landK.length > 0 && landK.every(k => k >= 1), stalkArm: stalkK.length ? Math.min(...stalkK) : 1, hit: hits['jumper.leap'] || 0 };
  });
  check('D  the jumper saw her and leapt (' + D.leaps + '), every leap out of a coil of 0.4 s or more', D.aware > 0 && D.leaps >= 2 && D.fromCoil && D.coilMin >= 0.4 - 1e-6, D);
  check('   ...a leap that lands hurts her, and it lands spent: 0.6 s or more, hit whole', D.hit >= 1 && D.land.length >= 1 && Math.min(...D.land) >= 0.6 - 1e-6 && D.landWhole, { hit: D.hit, land: D.land });
  check('   ...stalking, a blow only glances', D.stalkArm < 1, { stalk: D.stalkArm });

  // ---- E: the trapdoor ----
  const E = await page.evaluate(() => {
    T_stage(); T_her(10 * TILE); const hits = T_count();
    const e = T_spawn('trapdoor', 22 * TILE); const tr = T_track([e]);
    T_run(0.5, () => { tr.step(); T_her(10 * TILE); });
    const hb = hurtBoxOf(e), hidden = { hs: e.hs, solid: bodySolid(e), reach: hb.x < 0 || hb.w === 0, dmg: dealDmg(e, 20, 'none', e.x + e.w / 2, e.y + e.h / 2, true, 'slash'), hp: e.hp === e.hpMax0 };
    // she walks up to it and stands near its lid, while it bites
    const outK = [];
    T_run(12, (f) => { tr.step(); if (e.hs === 'out') outK.push(e.hideK); if (player.x + player.w / 2 < 18 * TILE) keys.ArrowRight = 1; });
    const bursts = tr.before(e, 'burst');
    // a blow as the lid lifts: back down it goes
    T_stage(); T_her(10 * TILE); T_count(); const e2 = T_spawn('trapdoor', 16 * TILE); let lifted = null;
    T_run(4, () => { if (e2.hs === 'lift' && lifted == null) { lifted = e2.hAge; e2._humHit = 1; } T_her(13 * TILE); });
    return { hidden, bursts: bursts.length, fromLift: bursts.every(q => q[0] === 'lift'), liftMin: Math.min(...tr.spans(e, 'lift')), out: tr.spans(e, 'out'),
      outWhole: outK.length > 0 && outK.every(k => k >= 1), afterOut: tr.after(e, 'out').map(q => q[0]), backIn: tr.after(e, 'back').map(q => q[0]), hit: hits['trapdoor.burst'] || 0,
      ducked: e2.hs === 'back' || e2.hs === 'lurk' ? 1 : 0, lifted };
  });
  check('E  under its lid the trapdoor is no target and no wall: no blow lands, she does not bump it', E.hidden.hs === 'lurk' && !E.hidden.solid && E.hidden.reach && E.hidden.dmg === 0 && E.hidden.hp, E.hidden);
  check('   ...she comes near: the lid lifts (0.4 s or more) before every burst (' + E.bursts + ')', E.bursts >= 2 && E.fromLift && E.liftMin >= 0.4 - 1e-6, { liftMin: E.liftMin });
  check('   ...the burst bites, and it is OUT in the open 0.6 s or more, hit whole, before it backs in under its lid', E.hit >= 1 && E.out.length >= 1 && Math.min(...E.out) >= 0.6 - 1e-6 && E.outWhole && E.afterOut.every(s => s === 'back') && E.backIn.every(s => s === 'lurk'), { hit: E.hit, out: E.out });
  check('   ...a blow as the lid lifts sends it back down', E.lifted != null && E.ducked === 1, { lifted: E.lifted });

  // ---- F: the orb-weaver ----
  const Fo = await page.evaluate(() => {
    T_stage(); T_her(12 * TILE); const hits = T_count();
    const e = T_spawn('orbweaver', 24 * TILE); const tr = T_track([e]);
    const O = e.orb, rims = G.webs.filter(w => w.owner === e && w.tag === 'orbrim'), moors = G.webs.filter(w => w.owner === e && w.tag === 'moor');
    const out = { inWeb: !!e.inWeb, rims: rims.length, moors: moors.length, orb: !!(O && O.web) };
    // she walks at the wheel: the lower mooring stops her, cut it; then the wheel itself stops her
    const mendK = [];
    T_run(10, () => { tr.step(); if (e.hs === 'mend') mendK.push(e.hideK); T_her(12 * TILE); });
    const flicks = tr.before(e, 'mend').length;
    out.flicks = e.flicks | 0; out.fromPluck = tr.after(e, 'pluck').every(q => q[0] === 'mend'); out.pluckMin = Math.min(...tr.spans(e, 'pluck'));
    out.mend = tr.spans(e, 'mend'); out.mendWhole = mendK.length > 0 && mendK.every(k => k >= 1);
    out.silk = { sheets: G.hspSheets | 0, held: G.hspSilkHits | 0 };
    // the wheel is a wall, and a blow on it does not part it
    G.webHold = null; G.webFreeT = 9;
    const wx = O.hx - O.rx;
    for (const w of G.webs.filter(w => w.owner === e && w.tag === 'moor' && w.orbSide === 'W')) w._keep = 1;
    // (the moorings on her side are walls too; put her past them, right up to the wheel)
    T_her(wx - 40); e.atkCD = 99;
    T_run(1.5, () => { keys.ArrowRight = 1; e.atkCD = 99; G.webHold = null; });
    out.wall = { her: Math.round(player.x + player.w), rim: Math.round(wx), stopped: player.x + player.w <= wx + 2 };
    const before = G.webs.filter(w => w.owner === e && w.tag === 'orbrim').length;
    webCutBox({ x: wx - 8, y: O.hy - 10, w: 16, h: 20 });
    out.blowOnWheel = G.webs.filter(w => w.owner === e && w.tag === 'orbrim' && !w.cut).length === before && !O.loose;
    // cut ONE mooring and leave the other: it goes out and strings it again
    const mW = O.moor.W.filter(Boolean);
    webCut(mW[0], (mW[0].x1 + mW[0].x2) / 2, (mW[0].y1 + mW[0].y2) / 2);
    T_run(6, () => { tr.step(); G.webHold = null; T_her(8 * TILE); });
    out.restrung = (G.hspRestrung | 0) >= 1 && O.moor.W.filter(Boolean).length === 2;
    // now BOTH on her side: the wheel falls and so does the spider, on its back
    const flipK = [];
    for (const w of O.moor.W.filter(Boolean)) webCut(w, (w.x1 + w.x2) / 2, (w.y1 + w.y2) / 2);
    T_run(5, () => { tr.step(); if (e.hs === 'flipped') flipK.push(e.hideK); G.webHold = null; T_her(8 * TILE); });
    out.loose = !!O.loose; out.walls = G.webs.filter(w => w.owner === e && w.tag === 'orbrim').length; out.fellToFloor = G.webs.some(w => w.kind === 'floor' && w.fromOrb);
    out.flipped = tr.spans(e, 'flipped'); out.flipWhole = flipK.length > 0 && flipK.every(k => k >= 1);
    out.hunts = !e.inWeb && ['chase', 'crouch', 'pounce', 'recover', 'roam'].includes(e.hs);
    out.onFloor = Math.abs(e.y + e.h - T_floor(e.x + e.w / 2)) < 4;
    return out;
  });
  check('F  the orb-weaver sits in its wheel across the way, held by its moorings', Fo.inWeb && Fo.orb && Fo.rims === 2 && Fo.moors === 4, Fo);
  check('   ...every flick (' + Fo.flicks + ') comes out of a pluck of 0.4 s or more, and it MENDS after: 0.6 s or more, hit whole', Fo.flicks >= 2 && Fo.fromPluck && Fo.pluckMin >= 0.4 - 1e-6 && Fo.mend.length >= 1 && Math.min(...Fo.mend) >= 0.6 - 1e-6 && Fo.mendWhole, { pluckMin: Fo.pluckMin, mend: Fo.mend });
  check('   ...its silk lays a web on the floor, or holds her', Fo.silk.sheets + Fo.silk.held >= 1, Fo.silk);
  check('   ...the wheel is a wall to her, and a blow on the wheel does not part it', Fo.wall.stopped && Fo.blowOnWheel, Fo.wall);
  check('   ...cut one mooring and leave the other: it strings it again', Fo.restrung);
  check('   ...cut both on her side: the wheel falls (a web on the floor) and the spider drops on its back, 1 s or more, hit whole', Fo.loose && Fo.walls === 0 && Fo.fellToFloor && Fo.flipped.length >= 1 && Math.min(...Fo.flipped) >= 1 - 1e-6 && Fo.flipWhole, { flipped: Fo.flipped, walls: Fo.walls });
  check('   ...then it hunts her on the floor, standing on it', Fo.hunts && Fo.onFloor, { onFloor: Fo.onFloor, hunts: Fo.hunts });

  // ---- G: the huntsman ----
  const Gh = await page.evaluate(() => {
    T_stage(); T_her(12 * TILE); const hits = T_count();
    const e = T_spawn('huntsman', 26 * TILE); const tr = T_track([e]); const sprK = []; let roofOk = 0, roofN = 0;
    const startInv = !!e.inv;
    T_run(18, () => { tr.step(); if (e.hs === 'sprawl') sprK.push(e.hideK);
      if (e.hs === 'roof') { roofN++; if (Math.abs(e.y - humRoofY(e.x + e.w / 2)) < 3) roofOk++; } T_her(12 * TILE); });
    const drops = tr.before(e, 'drop');
    return { startInv, drops: drops.length, fromPoise: drops.every(q => q[0] === 'poise'), poiseMin: Math.min(...tr.spans(e, 'poise')), sprawl: tr.spans(e, 'sprawl'),
      sprawlWhole: sprK.length > 0 && sprK.every(k => k >= 1), afterSprawl: tr.after(e, 'sprawl').map(q => q[0]), backUp: tr.after(e, 'spring').map(q => q[0]),
      roofOk, roofN, hit: hits['huntsman.drop'] || 0 };
  });
  check('G  the huntsman clings to the roof upside down (on the rock, every frame it is there)', Gh.startInv && Gh.roofN > 30 && Gh.roofOk === Gh.roofN, { roofN: Gh.roofN, roofOk: Gh.roofOk });
  check('   ...every drop (' + Gh.drops + ') comes out of a POISE of 0.4 s or more over her, and a drop hurts her', Gh.drops >= 2 && Gh.fromPoise && Gh.poiseMin >= 0.4 - 1e-6 && Gh.hit >= 1, { poiseMin: Gh.poiseMin, hit: Gh.hit });
  check('   ...it lands sprawled, 0.6 s or more, hit whole, then dashes off and springs back up to the roof', Gh.sprawl.length >= 1 && Math.min(...Gh.sprawl) >= 0.6 - 1e-6 && Gh.sprawlWhole && Gh.afterSprawl.every(s => s === 'dash') && Gh.backUp.some(s => s === 'roof'), { sprawl: Gh.sprawl, after: Gh.afterSprawl, up: Gh.backUp });

  // ---- H: sight ----
  const H = await page.evaluate(() => {
    const out = {};
    for (const k of ['jumper', 'trapdoor', 'orbweaver', 'huntsman']) {
      T_stage(); T_her(15 * TILE); T_count();
      const e = T_spawn(k, (k === 'trapdoor' ? 19 : 21) * TILE); e.dir = e.faceVis = -1;
      const tx = 17, saved = [];
      for (let ty = 0; ty < G.grid.length; ty++) { saved.push(G.grid[ty][tx]); G.grid[ty][tx] = '#'; }
      if (typeof surfaceCurveDirty === 'function') surfaceCurveDirty();
      T_run(1.5, () => T_her(15 * TILE));
      const wall = e.alertN | 0;
      for (let ty = 0; ty < G.grid.length; ty++) G.grid[ty][tx] = saved[ty];
      if (typeof surfaceCurveDirty === 'function') surfaceCurveDirty();
      e.lookT = 0; T_run(1.5, () => T_her(15 * TILE));
      out[k] = { wall, seen: e.alertN | 0 };
    }
    return out;
  });
  check('H  each new kind sees her in view and says so', Object.values(H).every(v => v.seen > 0), H);
  check('   ...and none sees her through rock', Object.values(H).every(v => v.wall === 0), H);

  // ---- I: the look ----
  const I = await page.evaluate(() => {
    const out = { light: {}, far: {}, draws: {}, errs: [] };
    T_stage('F3'); out.light.hive = ZONE_LIGHT.F.wash.slice();
    T_stage('FS2'); out.light.cave = ZONE_LIGHT.F.wash.slice(); out.light.fringe = FRINGE_KIND.F;
    // the faded spiders: drawn every frame, and moving
    const calls = []; const f0 = hscFarSpider; hscFarSpider = function (x, F, P) { calls.push([F, P.x, P.y]); return f0.apply(this, arguments); };
    const seen = (t) => HSC_FAR.map(F => { const P = hscFarAt(F, t, 0); return [Math.round(P.x), Math.round(P.y)]; });
    const a = seen(3), b = seen(6.5), c2 = seen(10);
    out.far.moved = HSC_FAR.filter((F, i) => a[i][0] !== b[i][0] || a[i][1] !== b[i][1] || b[i][0] !== c2[i][0] || b[i][1] !== c2[i][1]).length;
    out.far.n = HSC_FAR.length; out.far.ups = 0; out.far.downs = 0;
    for (const F of HSC_FAR) if (F.kind === 'hang') for (let t = 0; t < F.T; t += 0.25) { const P = hscFarAt(F, t, 0); if (P.mv > 0) out.far.downs++; if (P.mv < 0) out.far.ups++; }
    G.enemies = []; player.x = 20 * TILE;
    for (let i = 0; i < 3; i++) { update(1 / 60); draw(performance.now()); }
    out.far.drawn = calls.length; hscFarSpider = f0;
    // each room of the cave draws, with its silk, its spiders and its webs
    for (const id of ['F4', 'FS1', 'FS2', 'FS3', 'F5']) {
      try { T_stage(id); for (let i = 0; i < 20; i++) { player.iT = 9; update(1 / 60); } draw(performance.now()); out.draws[id] = 'ok'; }
      catch (e) { out.draws[id] = String(e).slice(0, 160); }
    }
    // the silk's own pieces, each drawn on a canvas of its own: they make pixels and throw nothing
    const px = (fn) => { const cv = document.createElement('canvas'); cv.width = 400; cv.height = 300; const x = cv.getContext('2d'); fn(x); const d = x.getImageData(0, 0, 400, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n; };
    try {
      out.pix = {
        strand: px((x) => webStrand(x, 20, 20, 380, 260, 12, 0.3, 1.2, 1, { cable: 3, discs: 1, seed: 4 })),
        curl: px((x) => webCurl(x, 200, 20, 200, 280, 0.6, 1, 1, { cable: 2 })),
        orb: px((x) => webOrbDraw(x, { hx: 200, hy: 150, rx: 70, ry: 120, seed: 9 }, 1, 1)),
        sheet: px((x) => { T_stage('SCT'); const f = webFloor(10 * TILE, 96); x.translate(-10 * TILE + 100, -f.y + 200); webSheetBake(f); x.drawImage(f._cv, f._cx, f._cy); }),
        roofSilk: (() => { T_stage('FS1'); return px((x) => { cam.x = 10 * TILE; cam.y = 0; x.translate(-cam.x, 0); hscRoofSilk(x); }); })(),
        curtains: (() => { T_stage('FS2'); return px((x) => { cam.x = 10 * TILE; cam.y = 0; x.translate(-cam.x - WORLD_VIEW.x, -WORLD_VIEW.y); hscDrawFG(x); }); })(),
      };
    } catch (e) { out.errs.push(String(e).slice(0, 200)); }
    return out;
  });
  const lum = (w) => 0.3 * w[0] + 0.59 * w[1] + 0.11 * w[2];
  check('I  the cave is colder and darker than the hive (its light swapped as the room loads), its floor matted with silk', lum(I.light.cave) < lum(I.light.hive) * 0.75 && I.light.cave[2] > I.light.cave[0] && I.light.fringe === 'silk', I.light);
  check('   ...the FADED SPIDERS of the backdrop are drawn every frame (' + I.far.drawn + ' in 3 frames) and move, down and up their threads and along the far strands', I.far.drawn >= I.far.n * 3 && I.far.moved >= Math.ceil(I.far.n * 0.75) && I.far.ups > 0 && I.far.downs > 0, I.far);
  check('   ...every room of the cave draws, and the silk draws: threads, a cut strand curling, the wheel, a floor sheet, the roof\'s silk, the curtains', Object.values(I.draws).every(v => v === 'ok') && I.pix && Object.values(I.pix).every(n => n > 200) && I.errs.length === 0, { draws: I.draws, pix: I.pix, errs: I.errs });

  // ---- J: walked ----
  const J = await page.evaluate((CAVE) => {
    const out = {};
    for (const from of CAVE.slice(0, 4)) {
      T_stage(from); G.enemies = []; G.projs = []; T_her(4 * TILE);
      let lastX = player.x, still = 0, swings = 0, to = from;
      for (let f = 0; f < 2400; f++) {
        player.iT = 9; player.hp = player.maxHp || player.hp; player.dead = false; G.enemies = []; G.projs = [];
        for (const k in keys) keys[k] = 0; keys.ArrowRight = 1;
        if (still > 30 && f % 12 === 0) { keys.KeyX = 1; keysP.KeyX = 1; swings++; }
        if (still > 90 && f % 40 === 0) { keys.KeyZ = 1; keysP.KeyZ = 1; }
        if (G.dialog) G.dialog = null; G.state = 'PLAY';
        update(1 / 60); keysP.KeyX = 0; keysP.KeyZ = 0;
        if (G.trans) { applyTransition(); G.trans = null; }
        if (G.roomId !== from) { to = G.roomId; break; }
        if (Math.abs(player.x - lastX) < 0.5) still++; else still = 0; lastX = player.x;
      }
      for (const k in keys) keys[k] = 0;
      out[from] = { to, swings };
    }
    return out;
  }, CAVE);
  check('J  her own body walks F4 -> FS1 -> FS2 -> FS3 -> F5, cutting what is strung across the way', J.F4.to === 'FS1' && J.FS1.to === 'FS2' && J.FS2.to === 'FS3' && J.FS3.to === 'F5', J);

  // ---- L: a spider, not an ant ----
  const L = await page.evaluate(() => {
    const out = {};
    const rAt = (rx, ry, th) => rx * ry / Math.hypot(ry * Math.cos(th), rx * Math.sin(th));
    for (const k of ['dangler', 'spiderling', 'jumper', 'trapdoor', 'orbweaver', 'huntsman']) {
      T_stage(); T_her(30 * TILE); T_count();
      const e = T_spawn(k, 14 * TILE);
      if (k === 'dangler') { e.threaded = false; e.y = T_floor(14 * TILE) - e.h; }
      if (k === 'orbweaver' && e.inWeb) { hspOrbLeave(e, false); e.inWeb = false; e.y = T_floor(e.x + e.w / 2) - e.h; }
      if (k === 'huntsman') { e.inv = 0; e.flip = 1; e.groundMode = 1; e.y = T_floor(e.x + e.w / 2) - e.h; }
      if (k === 'trapdoor') { humSet(e, 'out', 9); e.y = T_floor(e.x + e.w / 2) - e.h; }
      e.on = true; if (k !== 'trapdoor') humSet(e, 'roam');
      const p = HUM_POSE[k](e), [cx, cy] = p.ceph, [crx, cry] = p.cephR, [ax, ay] = p.abd, [arx, ary] = p.abdR;
      const th = Math.atan2(cy - ay, cx - ax), d = Math.hypot(cx - ax, cy - ay);
      const gap = d - rAt(crx, cry, th) - rAt(arx, ary, th);
      const hipsOn = p.legs.filter(L => ((L.hip[0] - cx) / (crx * 1.15)) ** 2 + ((L.hip[1] - cy) / (cry * 1.6)) ** 2 <= 1).length;
      const kneesUp = p.legs.filter(L => L.knee[1] < cy - cry).length;
      const fx = p.legs.map(L => (L.foot[0] - cx) * p.f), front = Math.max(...fx), rear = Math.min(...fx);
      const cephFront = crx, abdRear = (ax - cx) * p.f - arx;
      // the gait: whatever feet are off the ground at once are all of one tetrapod (L1 R2 L3 R4 | R1 L2 R3 L4)
      let mixed = 0, lifts = 0;
      for (let q = 0; q < 24; q++) {
        e.walkD = q / 24 * 2 * HSP_BODY[k].stride * (e.h / HSP_BODY[k].u);
        const pp = HUM_POSE[k](e), up = pp.legs.filter(L2 => T_floor(L2.foot[0]) - L2.foot[1] > 0.6);
        if (up.length) lifts++;
        const grp = new Set(up.map(L2 => ((L2.j + (L2.near ? 0 : 1)) % 2)));
        if (grp.size > 1) mixed++;
      }
      out[k] = { abdK: +(arx * ary / (crx * cry)).toFixed(2), gap: +gap.toFixed(1), legs: p.legs.length, hipsOn, kneesUp, front: +(front - cephFront).toFixed(1), rear: +(abdRear - rear).toFixed(1), lifts, mixed };
    }
    return out;
  });
  const LK = Object.keys(L);
  check('L  A SPIDER, NOT AN ANT ("Widow looks like an ant !!!!"): a small front body and a bigger abdomen (1.3x or more), joined with no waist between', LK.every(k => L[k].abdK >= 1.3 && L[k].gap <= 0), L);
  check('   ...EIGHT legs, all from the front body, the knees standing over it (six or more above its top)', LK.every(k => L[k].legs === 8 && L[k].hipsOn === 8 && L[k].kneesUp >= 6), Object.fromEntries(LK.map(k => [k, [L[k].legs, L[k].hipsOn, L[k].kneesUp]])));
  check('   ...the stance wide: feet out in front of the head and behind the abdomen', LK.every(k => L[k].front > 0 && L[k].rear > 0), Object.fromEntries(LK.map(k => [k, [L[k].front, L[k].rear]])));
  check('   ...and they walk an alternating tetrapod: the feet off the ground at once are always one set (L1 R2 L3 R4, or R1 L2 R3 L4)', LK.every(k => L[k].lifts >= 12 && L[k].mixed === 0), Object.fromEntries(LK.map(k => [k, [L[k].lifts, L[k].mixed]])));

  check('K  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the spider cave: every kind of spider met one at a time and then together, each with its tell, its bite and its opening, in a gloom full of silk');
})().catch(e => { console.error(e); process.exit(1); });
