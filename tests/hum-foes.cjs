// THE HUM'S FOES AND ITS AGENT, PLAYED (js/hum-foes.js, js/smoker.js; docs/HUM_BUILD.md).
//
// The ledger's rows, each measured on the bodies themselves in a chamber made here for the test
// (the Hum's rooms are built in parallel: a tree that has them still runs this in its own arena):
//   A  THE WORKERS fly as one and send ONE at a time: it drops out of the line (the tell, >= 0.4 s)
//      before every dart, and wheels away spent after it (the opening, hit whole)
//   B  THE LANCER aims (>= 0.4 s, tracking, then locked: it stops turning) before every dive; a miss
//      sticks the sting in the floor (the opening, >= 0.9 s, hit whole); in the air its plate turns
//      half a blow
//   C  THE GRUB rears (>= 0.4 s) before every spit and sags after it; the wax that reaches her
//      SLOWS her (she runs at a fraction of her pace a moment); her blade can cut a glob down
//   D  THE NURSE mends a hurt sister, lifts a bound one back into the fight, a blow breaks the
//      mend, and it keeps away from her
//   E  THE DANGLER waits in the roof until she is under it, drops on its thread, pulls back (>= 0.4 s)
//      before every swing; a blow on the THREAD cuts it (a blow on its body does not) and it falls
//      and lies winded on its back (>= 1 s, hit whole); then it hunts on the floor
//   F  THE SPIDERLINGS come at her low and in numbers, crouch (>= 0.35 s) before every pounce, land
//      splayed (the opening), and take turns; every foot in stance is SET ON THE GROUND under it
//   G  THEY SEE HER AND COME: every kind sees her in view and says so (a recorded take); none sees
//      her through rock
//   H  ON THE GROUND, OR FLYING WITH NOTHING UNDER IT: a walker's feet are on the ground; a flier
//      draws nothing on the floor beneath it (no shadow that floats)
//   I  ALIVE OR DOWN, VISIBLY: her blow binds each one (it lies down, a lower body, its pose says
//      down), the crystal purifies it (pureGift) and it pays the scrap its peers pay; each looks
//      out through a red eye while it fights and none when it is down
//   J  HEARD: every cue of theirs is a RECORDING heard over the score on a phone (as loud as her
//      own hit, something above 400 Hz, never clipping), and a fight with all of them makes no
//      sound of its own from an oscillator
//   K  SMOKER (GF1D): his duel is his own; THE SMOKE BANK hides him (no blow lands, no wall to walk
//      into); a blow on THE CENSER as he swings puts the smoke out and bares him; he locks at 30%,
//      the crystal purifies him -> sageTame_GF1D and the CARRIER NOTE; his title is in five
//      languages; he stands one and a half to two of her height; TALLYMAN's duel is untouched
//   L  THE GAUNTLET against SMOKER: the masher, the back-bouncer and the heal-trader LOSE; the
//      player who reads him WINS
//   M  no page errors
//
//   node tests/hum-foes.cjs        (the repo served on :8220, or TEST_PORT)
const path = require('path');
const { chromium } = require('playwright');
const { fight } = require('./gauntlet/lib.cjs');
const PORT = process.env.TEST_PORT || 8220;
const BOT = n => require(path.join(__dirname, 'gauntlet', 'bots', n + '.cjs')).bot;
const SINGLE = (src) => `(() => { const inner = ${src}; return (bo, P, ctx) => { if (!ctx.__w) { ctx.__w = 1; if (G.save) G.save.weaponMode = 'single'; } return inner(bo, P, ctx); }; })()`;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };

// in the page: a chamber of the hive's shape for the test only (a cave with a roof, rolling floor)
const SETUP = `
  window.requestAnimationFrame = () => 0;
  ROOMS.HUMT = { zone: 'X', cave: 1, w: 40, h: 17, exits: {}, ents: [],
    build(g) { caveCarve(g, 'HUMT', { open: [], anchor: [{ x: 6, y: 15 }, { x: 20, y: 15, w2: 10 }, { x: 34, y: 15 }] }); } };
  if (!ROOMS.GF1D) ROOMS.GF1D = { zone: 'X', cave: 1, w: 44, h: 17, exits: {}, ents: [['sage', 33, 15]],
    build(g) { caveCarve(g, 'GF1D', { open: [], anchor: [{ x: 8, y: 15 }, { x: 33, y: 15, w2: 5 }, { x: 40, y: 15 }] }); } };
  // THE SAME FIGHT EVERY RUN: each stage seeds the game's dice (as the gauntlet does), so a check
  // that fails, fails every time and can be looked at
  window.T_seed = (n) => { let h = (n || 1) * 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000; };
  window.T_stage = (room, flags) => {
    T_seed(7);
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.weaponMode = 'single';
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, crystal: 1, pl_cshard: 1 }, flags || {});
    startGame(sv); loadRoom(room || 'HUMT'); G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.panels = G.meet = null;
    if (!room || room === 'HUMT') G.enemies = [];
  };
  window.T_floor = (x) => { const g = groundColumnAt(x); return g ? g[0] : 15 * TILE; };
  window.T_put = (e, x, air) => { e.x = x - e.w / 2; e.y = (air != null ? T_floor(x) - air : T_floor(x)) - e.h; e.sx = e.x; e.sy = e.y; return e; };
  window.T_spawn = (k, x, air) => { const e = T_put(new Enemy(k, x, 100), x, air); G.enemies.push(e); if (HUM_KINDS[k]) humEnsure(e); return e; };
  // a column of open air from the roof to the floor near tx (no ledge between): where a dangler can see down
  window.T_open = (tx0) => { for (let k = 0; k < 12; k++) for (const tx of [tx0 + k, tx0 - k]) { const fl = Math.floor(T_floor(tx * TILE + TILE / 2) / TILE); let ty = fl - 1, ok = true;
      while (ty > 0 && !solidAt(tx, ty)) ty--; for (let y = ty + 1; y < fl; y++) if (solidAt(tx, y) || solidAt(tx - 1, y) || solidAt(tx + 1, y)) ok = false;
      if (ok && fl - ty > 6) return tx * TILE + TILE / 2; } return tx0 * TILE + TILE / 2; };
  window.T_her = (x) => { player.x = x - player.w / 2; player.y = T_floor(x) - player.h; player.vx = player.vy = 0; player.on = true; player.dead = false; };
  // she is not killed by what is measured: every blow on her is counted instead
  window.T_count = () => { const hits = {}; player.hurt = function (d, x, src) { hits[src] = (hits[src] || 0) + 1; }; return hits; };
  window.T_run = (secs, each) => { for (let f = 0; f < secs * 60; f++) { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
    if (G.state !== 'PLAY') G.state = 'PLAY'; if (each) each(f); update(1 / 60); } };
  // a state timeline per body: [state, entered at, left at]
  window.T_track = (list) => { const tl = new Map(), t = { now: 0 };
    return { tl, step() { t.now += 1 / 60; for (const e of list) { const a = tl.get(e) || (tl.set(e, []), tl.get(e)); const s = e.hs || e.sSt;
      if (!a.length || a[a.length - 1][0] !== s) { if (a.length) a[a.length - 1][2] = t.now; a.push([s, t.now, null]); } } },
      spans(e, s) { return (tl.get(e) || []).filter(q => q[0] === s && q[2] != null).map(q => q[2] - q[1]); },
      before(e, s) { const a = tl.get(e) || []; return a.map((q, i) => q[0] === s && i ? a[i - 1] : null).filter(Boolean); },
      after(e, s) { const a = tl.get(e) || []; return a.map((q, i) => q[0] === s && i + 1 < a.length ? a[i + 1] : null).filter(Boolean); } };
  };
`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const errs = [];
  const open = async () => {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    page.on('pageerror', e => errs.push(String(e && e.stack || e).slice(0, 600)));
    await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function' && typeof humStep === 'function' && typeof smokerStep === 'function', { timeout: 30000 });
    await page.evaluate(SETUP);
    return page;
  };
  console.log('── hum-foes — the hive\'s six foes and SMOKER, played: tells, openings, sight, ground, down, sound, the duel');
  const page = await open();

  // ---- A: the workers -------------------------------------------------------------
  const A = await page.evaluate(() => {
    T_stage(); T_her(14 * TILE); const hits = T_count();
    const ws = [0, 1, 2].map(i => T_spawn('worker', (24 + i) * TILE, 150 + i * 6));
    const tr = T_track(ws); let both = 0, d0 = null, dMin = 1e9, wheelK = [];
    T_run(14, () => { tr.step(); const out = ws.filter(w => w.hs === 'peel' || w.hs === 'dart').length; if (out > 1) both++;
      const fl = ws[0].flight; const d = Math.hypot(fl.c.x - player.x, fl.c.y - player.y); if (d0 == null) d0 = d; dMin = Math.min(dMin, d);
      for (const w of ws) if (w.hs === 'wheel') wheelK.push(w.hideK); player.x = 14 * TILE; });
    const darts = ws.flatMap(w => tr.before(w, 'dart')), peels = ws.flatMap(w => tr.spans(w, 'peel')), wheels = ws.flatMap(w => tr.spans(w, 'wheel'));
    return { darts: darts.length, fromPeel: darts.every(q => q[0] === 'peel'), peelMin: Math.min(...peels), wheelMin: Math.min(...wheels),
      wheelHit: wheelK.every(k => k >= 1), both, oneFlight: ws.every(w => w.flight === ws[0].flight), came: [Math.round(d0), Math.round(dMin)], hits };
  });
  check('A  the workers fly as one flight and darted at her (' + A.darts + ' darts)', A.oneFlight && A.darts >= 3, A);
  check('   ...every dart came out of a peel from the line, the tell at least 0.4 s', A.fromPeel && A.peelMin >= 0.4 - 1e-6, { peelMin: A.peelMin });
  check('   ...ONE at a time: never two out of the line at once', A.both === 0, { framesTwoOut: A.both });
  check('   ...and each wheels away spent after it, 0.5 s or more, hit whole (the opening)', A.wheelMin >= 0.5 && A.wheelHit, { wheelMin: A.wheelMin });
  check('   ...the flight came for her', A.came[1] < A.came[0] - 60, A.came);

  // ---- B: the lancer ----------------------------------------------------------------
  const B = await page.evaluate(() => {
    T_stage(); T_her(15 * TILE); const hits = T_count();
    const l = T_spawn('lancer', 25 * TILE, 170); const tr = T_track([l]);
    let lockOk = true, aimX = [], hover = [], stuckK = [], miss = 0, phase = 0;
    // she stands still for the first dive (it must land) and steps out of every later one once it has locked
    T_run(16, (f) => { tr.step();
      if (l.hs === 'aim') { aimX.push(l.aimX); if (l.hAge > HUM.lancer.track + 0.05 && aimX.length > 2 && Math.abs(aimX[aimX.length - 1] - aimX[aimX.length - 2]) > 0.01) lockOk = false; }
      else aimX = [];
      if (l.hs === 'hover') hover.push(l.hideK); if (l.hs === 'stuck') stuckK.push(l.hideK);
      if (l.hs === 'dive' && l._ph !== l.hAge && l.hAge < 0.5 / 60) phase++; l._ph = l.hAge;
      if (phase >= 2 && (l.hs === 'aim' && l.hAge > HUM.lancer.track + 0.05 || l.hs === 'dive')) keys[player.x < 20 * TILE ? 'ArrowLeft' : 'ArrowRight'] = 1;
      if (l.hs === 'hover' && phase >= 2) { const want = 15 * TILE; if (Math.abs(player.x - want) > 10) keys[player.x > want ? 'ArrowLeft' : 'ArrowRight'] = 1; } });
    const dives = tr.before(l, 'dive');
    return { dives: dives.length, fromAim: dives.every(q => q[0] === 'aim'), aimMin: Math.min(...tr.spans(l, 'aim')), lockOk,
      stuck: tr.spans(l, 'stuck'), stuckHit: stuckK.length > 0 && stuckK.every(k => k >= 1), hoverArmour: Math.max(...hover), hit: hits['lancer.dive'] || 0 };
  });
  check('B  the lancer dived at her (' + B.dives + ') and every dive came out of an aim of 0.4 s or more', B.dives >= 2 && B.fromAim && B.aimMin >= 0.4 - 1e-6, { aimMin: B.aimMin });
  check('   ...the aim tracks her, then LOCKS (the head stops turning) before it goes', B.lockOk);
  check('   ...a dive that lands hurts her; a miss sticks the sting in the floor 0.9 s or more, hit whole', B.hit >= 1 && B.stuck.length >= 1 && Math.min(...B.stuck) >= 0.9 && B.stuckHit, { hit: B.hit, stuck: B.stuck });
  check('   ...and in the air its plate turns part of a blow', B.hoverArmour < 1, { hover: B.hoverArmour });

  // ---- C: the grub --------------------------------------------------------------------
  const C = await page.evaluate(() => {
    T_stage(); T_her(16 * TILE); T_count();
    const g = T_spawn('grub', 24 * TILE); const tr = T_track([g]); const seen = new Set(); let spits = 0, rearAtSpit = 0, slowed = 0;
    T_run(9, () => { tr.step(); for (const p of G.projs) if (p instanceof HumGlob && !seen.has(p)) { seen.add(p); spits++; const a = tr.tl.get(g); if (a.length > 1 && a[a.length - 2][0] === 'rear') rearAtSpit++; }
      if ((player.slowT || 0) > 0 && player.humWaxT > 0) slowed++; });
    // her pace with the wax on her, and without
    const run = (slow) => { T_her(10 * TILE); player.slowT = slow ? 1.3 : 0; const x0 = player.x; T_run(0.5, () => { keys.ArrowRight = 1; }); return player.x - x0; };
    G.enemies = []; G.projs = [];
    const free = run(false), waxed = run(true);
    // her blade cuts a glob down: a glob in front of her, a swing through it
    T_her(16 * TILE); player.face = 1; const gl = new HumGlob(player.x + player.w + 20, player.y + 14, 0, 0, null); gl.update = function () {}; G.projs.push(gl);
    T_run(0.4, (f) => { if (f === 1) keysP.KeyX = 1; });
    return { spits, rearAtSpit, rear: Math.min(...tr.spans(g, 'rear')), sag: tr.spans(g, 'sag'), slowed, free: Math.round(free), waxed: Math.round(waxed), cut: gl.dead };
  });
  check('C  the grub spat (' + C.spits + '), every spit out of a rear of 0.4 s or more', C.spits >= 2 && C.rearAtSpit === C.spits && C.rear >= 0.4 - 1e-6, C);
  check('   ...and it sags after each one (the opening, 0.6 s or more)', C.sag.length >= 1 && Math.min(...C.sag) >= 0.6, { sag: C.sag });
  check('   ...its wax reached her and STUCK: she runs slower a moment', C.slowed > 0 && C.waxed < C.free * 0.7, { free: C.free, waxed: C.waxed });
  check('   ...and her blade cuts a glob out of the air', C.cut === true);

  // ---- D: the nurse ---------------------------------------------------------------------
  const D = await page.evaluate(() => {
    T_stage(); T_her(6 * TILE); T_count();
    const n = T_spawn('nurse', 27 * TILE, 120), w = T_spawn('lancer', 24 * TILE, 160);
    humEnsure(w); w.update = function () {};          // (the sister holds still in the air: what is measured is the nurse)
    w.hp = Math.round(w.hpMax0 * 0.3); const hp0 = w.hp; w.aware = 2;
    T_run(5, () => { w.aware = 2; w.hs = 'hover'; w.atkCD = 9; player.x = 6 * TILE; });
    const mended = w.hp - hp0;
    // a bound sister, lifted back into the fight
    const s = T_spawn('spiderling', 26 * TILE); s.storyKey = 'HUMT:9:spiderling'; s.actorRole = 'infected-person'; s.die(1, -0.3);
    const bound = s.disabled; n.atkCD = 0;
    T_run(6, () => { w.aware = 2; w.hs = 'hover'; w.atkCD = 9; player.x = 6 * TILE; });
    const lifted = bound && !s.disabled && s.hp > 0;
    // a blow breaks the mend (the lifted sister is taken out of it: she went off after her)
    G.enemies = G.enemies.filter(q => q !== s); humSet(n, 'hover'); n.ward = null;
    w.hp = Math.round(w.hpMax0 * 0.3); n.atkCD = 0; let mendSeen = false, broke = false;
    T_run(6, () => { w.aware = 2; w.hs = 'hover'; w.atkCD = 9; player.x = 6 * TILE; if (n.hs === 'mend' && !mendSeen) { mendSeen = true; n.hurtT = 0.2; } else if (mendSeen && !broke && n.hs !== 'mend') broke = true; });
    // she runs at it: it flies off from her
    T_her(Math.max(2 * TILE, n.x - 120)); let away = 0, toward = 0, dMin = 1e9;
    // (measured between their middles: the distance the nurse itself judges her by)
    T_run(1.0, (f) => { keys[n.x > player.x ? 'ArrowRight' : 'ArrowLeft'] = 1; const dx = (n.x + n.w / 2) - (player.x + player.w / 2), dy = (n.y + n.h / 2) - (player.y + player.h / 2), d = Math.hypot(dx, dy);
      if (f > 12) dMin = Math.min(dMin, d); if (f > 12 && d < HUM.nurse.flee) { if (dx * n.vx + dy * n.vy > 0) away++; else toward++; } });
    // ...and caught close (she is on it before it saw her coming): it bolts at once, away from her
    T_her(20 * TILE); n.x = player.x + player.w / 2 + 70 - n.w / 2; n.y = player.y + player.h / 2 - 40 - n.h / 2; n.vx = -60; n.vy = 0; n.aware = 0; n.seen = false;
    let bolt = 0, stay = 0;
    T_run(0.5, (f) => { T_her(20 * TILE); if (f < 6) return; const dx = (n.x + n.w / 2) - (player.x + player.w / 2), dy = (n.y + n.h / 2) - (player.y + player.h / 2);
      if (dx * n.vx + dy * n.vy > 0) bolt++; else stay++; });
    return { mended, mends: G.humMends | 0, bound, lifted, mendSeen, broke, away, toward, dMin: Math.round(dMin), bolt, stay };
  });
  check('D  the nurse MENDS a hurt sister', D.mended > 0, D);
  check('   ...lifts a bound one back into the fight', D.lifted === true, { bound: D.bound, lifted: D.lifted });
  check('   ...a blow breaks the mend', D.mendSeen && D.broke, { mendSeen: D.mendSeen, broke: D.broke });
  check('   ...and it keeps away from her: run at, it flies off (never caught standing)', D.away >= D.toward * 3 && D.dMin > 30, { away: D.away, toward: D.toward, closest: D.dMin });
  check('   ...and caught close before it saw her, it bolts away at once (from the sixth frame on, every frame)', D.bolt > 20 && D.stay === 0, { bolt: D.bolt, stay: D.stay });

  // ---- E: the dangler -----------------------------------------------------------------
  const E = await page.evaluate(() => {
    T_stage(); T_her(12 * TILE); const hits = T_count();
    const d = T_spawn('dangler', T_open(22), 200); const tr = T_track([d]);
    T_run(1.5); const perched = d.hs === 'perch', roofY = d.y;
    // she walks under it
    T_run(8, () => { if (Math.abs(player.x + player.w / 2 - d.ax) > 30) keys[player.x + player.w / 2 < d.ax ? 'ArrowRight' : 'ArrowLeft'] = 1; tr.step(); });
    const swings = tr.before(d, 'swing');
    // a blow on its body while it hangs does not cut it; a blow on the thread above it does
    humSet(d, 'hang', 9); T_run(0.1);
    const body = dealDmg(d, 10, 'none', d.x + d.w / 2, d.y + d.h / 2, true, 'slash'); const afterBody = d.threaded;
    const thY = (d.ay + d.y) / 2; dealDmg(d, 10, 'none', d.ax + Math.sin(d.th) * (thY - d.ay), thY, true, 'slash');
    const cut = !d.threaded; const tr2 = T_track([d]); let flipK = [];
    T_run(3, () => { tr2.step(); if (d.hs === 'flipped') flipK.push(d.hideK); });
    return { perched, roofY: Math.round(roofY), dropped: tr.tl.get(d).some(q => q[0] === 'drop'), swings: swings.length, fromWind: swings.every(q => q[0] === 'windprep'),
      wind: Math.min(...tr.spans(d, 'windprep')), afterBody, cut, flipped: tr2.spans(d, 'flipped'), flipHit: flipK.length > 0 && flipK.every(k => k >= 1), hunting: d.hs, hit: hits['dangler.swing'] || 0, cuts: G.humCuts | 0 };
  });
  check('E  the dangler waits in the roof, and drops on its thread when she is under it', E.perched && E.dropped, { perched: E.perched, dropped: E.dropped });
  check('   ...every swing out of a pull-back of 0.4 s or more (' + E.swings + ' swings)', E.swings >= 1 && E.fromWind && E.wind >= 0.4 - 1e-6, { wind: E.wind, hit: E.hit });
  check('   ...a blow on its body does not cut it down; a blow on the THREAD does', E.afterBody === true && E.cut === true, { afterBody: E.afterBody, cut: E.cut });
  check('   ...cut down it lies on its back winded, 1 s or more, hit whole (the opening), then hunts on the floor', E.flipped.length >= 1 && E.flipped[0] >= 1 && E.flipHit && /chase|roam|crouch|pounce|recover/.test(E.hunting), { flipped: E.flipped, now: E.hunting });

  // ---- F: the spiderlings --------------------------------------------------------------
  const F = await page.evaluate(() => {
    T_stage(); T_her(16 * TILE); const hits = T_count();
    const ss = [27, 29, 31].map(x => T_spawn('spiderling', x * TILE)); ss.forEach(s => { s.dir = s.faceVis = -1; });
    const tr = T_track(ss); let d0 = Math.min(...ss.map(s => Math.abs(s.x - player.x))), dMin = d0, clash = 0, feet = { frames: 0, onGround: 0, worst: 0 };
    const starts = [];
    T_run(10, (f) => { tr.step(); player.x = 16 * TILE - player.w / 2;
      for (const s of ss) { dMin = Math.min(dMin, Math.abs(s.x - player.x)); if (s.hs === 'crouch' && s._tSeen !== s.hAge && s.hAge < 0.5 / 60) starts.push([f, s]); s._tSeen = s.hAge; }
      if (f % 6 === 0) { draw(performance.now());
        for (const s of ss) if ((s.hs === 'roam' || s.hs === 'chase') && s.on) { const p = HUM_POSE.spiderling(s); feet.frames++;
          const err = p.legs.map(L => Math.abs(L.foot[1] - T_floor(L.foot[0]))); const n = err.filter(v => v < 1.5).length; if (n >= 3) feet.onGround++;
          feet.worst = Math.max(feet.worst, Math.min(...err)); } } });
    for (let i = 1; i < starts.length; i++) if (starts[i][1] !== starts[i - 1][1] && starts[i][0] - starts[i - 1][0] < 0.3 * 60 && Math.abs(starts[i][1].x - starts[i - 1][1].x) < 240) clash++;
    const pounces = ss.flatMap(s => tr.before(s, 'pounce')), rec = ss.flatMap(s => tr.spans(s, 'recover'));
    return { came: [Math.round(d0), Math.round(dMin)], pounces: pounces.length, fromCrouch: pounces.every(q => q[0] === 'crouch'), crouch: Math.min(...ss.flatMap(s => tr.spans(s, 'crouch'))),
      rec: rec.length ? Math.min(...rec) : 0, clash, feet, hits: hits['spiderling.pounce'] || 0 };
  });
  check('F  the spiderlings came for her and pounced (' + F.pounces + '), every pounce out of a crouch of 0.35 s or more', F.came[1] < F.came[0] - 100 && F.pounces >= 2 && F.fromCrouch && F.crouch >= 0.35 - 1e-6, F);
  check('   ...each lands splayed (the opening, 0.5 s or more)', F.rec >= 0.5, { recover: F.rec });
  check('   ...they take turns: no two crouch within 0.3 s of each other', F.clash === 0, { clash: F.clash });
  check('   ...walking, its feet are SET ON THE GROUND under them (three or more in stance on it, every frame)', F.feet.frames > 10 && F.feet.onGround === F.feet.frames, F.feet);

  // ---- G: sight -------------------------------------------------------------------------
  const G1 = await page.evaluate(() => {
    const out = {};
    for (const k of Object.keys(HUM_KINDS)) {
      T_stage(); T_her(15 * TILE); T_count();
      const air = { worker: 120, lancer: 140, nurse: 120, dangler: 200 }[k];
      const e = T_spawn(k, k === 'dangler' ? T_open(21) : 21 * TILE, air); e.dir = e.faceVis = -1;
      // a wall of rock between them first: nothing is seen through it
      const tx = 18, saved = [];
      for (let ty = 0; ty < G.grid.length; ty++) { saved.push(G.grid[ty][tx]); G.grid[ty][tx] = '#'; }
      if (typeof surfaceCurveDirty === 'function') surfaceCurveDirty();
      T_run(1.5, () => { T_her(15 * TILE); });
      const wall = e.alertN | 0;
      for (let ty = 0; ty < G.grid.length; ty++) G.grid[ty][tx] = saved[ty];
      // (put back where it was, facing her, standing still: a walker may have gone off on its round)
      if (k === 'spiderling') { T_put(e, 21 * TILE); e.dir = e.faceVis = -1; e.vx = 0; e.pauseT = 5; e.roamT = 9; }
      e.lookT = 0; T_run(1.5, () => { T_her(15 * TILE); });
      out[k] = { wall, seen: e.alertN | 0, aware: e.aware | 0 };
    }
    return out;
  });
  const kinds = Object.keys(G1);
  check('G  every one of them sees her in view and says so (a recorded take)', kinds.every(k => G1[k].seen > 0), G1);
  check('   ...and none of them sees her through rock', kinds.every(k => G1[k].wall === 0), kinds.map(k => k + ':' + G1[k].wall).join(' '));

  // ---- H: ground and air ----------------------------------------------------------------
  const H = await page.evaluate(() => {
    T_stage(); T_her(6 * TILE); T_count(); const out = { walk: {}, fly: {} };
    for (const k of ['grub', 'spiderling']) { const e = T_spawn(k, 22 * TILE); T_run(1, () => { T_her(6 * TILE); }); out.walk[k] = Math.round(Math.abs(e.y + e.h - T_floor(e.x + e.w / 2)) * 10) / 10; G.enemies = []; }
    // a flier 110 px over the floor, drawn whole (not the measuring probe): nothing below its body
    for (const k of ['worker', 'lancer', 'nurse']) {
      const e = T_spawn(k, 22 * TILE, 110); humEnsure(e); e.hs = 'hover'; e.anim = 1.3;
      const cv = document.createElement('canvas'); cv.width = 300; cv.height = 300; const c = cv.getContext('2d');
      c.setTransform(1, 0, 0, 1, 150 - (e.x + e.w / 2), 150 - (e.y + e.h / 2)); G.artProbe = 0; e.draw(c);
      const d = c.getImageData(0, 0, 300, 300).data, hb = hurtBoxOf(e), y0 = Math.ceil(150 - (e.y + e.h / 2) + hb.y + hb.h + 8);
      let below = 0; for (let y = Math.max(0, y0); y < 300; y++) for (let x = 0; x < 300; x++) if (d[(y * 300 + x) * 4 + 3] > 10) below++;
      out.fly[k] = below; G.enemies = [];
    }
    return out;
  });
  check('H  the walkers stand ON the ground (body foot on the surface, within 2 px)', Object.values(H.walk).every(v => v <= 2), H.walk);
  check('   ...the fliers cast nothing that floats: no pixel drawn under them toward the floor', Object.values(H.fly).every(v => v === 0), H.fly);

  // ---- I: down, purified, paid; eyes ------------------------------------------------------
  const I = await page.evaluate(() => {
    const out = {};
    const height = (e) => { const cv = document.createElement('canvas'); cv.width = 260; cv.height = 260; const c = cv.getContext('2d');
      c.setTransform(1, 0, 0, 1, 130 - (e.x + e.w / 2), 200 - (e.y + e.h)); G.artProbe = 1; try { e.draw(c); } finally { G.artProbe = 0; }
      const d = c.getImageData(0, 0, 260, 260).data; let y0 = 260, y1 = -1; for (let y = 0; y < 260; y++) for (let x = 0; x < 260; x++) if (d[(y * 260 + x) * 4 + 3] > 40) { if (y < y0) y0 = y; if (y > y1) y1 = y; } return y1 - y0 + 1; };
    for (const k of Object.keys(HUM_KINDS)) {
      T_stage(); T_her(8 * TILE); T_count();
      const e = T_spawn(k, 20 * TILE, { worker: 100, lancer: 100, nurse: 100 }[k]); e.storyKey = 'HUMT:1:' + k; e.actorRole = STORY_ACTOR_ROLES[k];
      T_run(0.3, () => T_her(8 * TILE));
      cam.x = e.x - 400; cam.y = e.y - 300; draw(performance.now()); const eye = { n: e._eyeN | 0, cls: e._eyeCls || null };
      const alive = height(e);
      e.die(1, -0.3); T_run(2, () => T_her(8 * TILE));
      const down = height(e), poseDown = !!(HUM_POSE[k](e).down);
      // one with no story to it dies and leaves scrap on the floor
      const e2 = T_spawn(k, 24 * TILE, { worker: 100, lancer: 100, nurse: 100 }[k]); const pk0 = G.pickups.length, sc0 = G.save.scrap; e2.die(1, -0.3); T_run(2.5, () => T_her(8 * TILE));
      const wreckScrap = G.pickups.length > pk0 || G.save.scrap > sc0;
      const scrap0 = G.save.scrap, gifts0 = Object.keys(G.save.rescues || {}).filter(q => G.save.rescues[q] === 'rescued').length;
      e.finishCleanse();
      const freed = e.rescued && e.calm, scrap = G.save.scrap - scrap0;
      out[k] = { role: e.actorRole, eye, alive, down, poseDown, bound: true, freed, scrap, gift: Object.keys(G.save.rescues || {}).filter(q => G.save.rescues[q] === 'rescued').length > gifts0, wreckScrap };
    }
    return out;
  });
  const ik = Object.keys(I);
  check('I  her blow binds each one: it lies DOWN — its pose says so and it draws lower than it stood', ik.every(k => I[k].poseDown && I[k].down < I[k].alive * (k === 'grub' ? 0.95 : 0.9)), ik.map(k => k + ' ' + I[k].alive + '->' + I[k].down).join('  '));
  check('   ...the crystal PURIFIES it (pureGift) and it pays the scrap its peers pay', ik.every(k => I[k].role === 'infected-person' && I[k].freed && I[k].gift && I[k].scrap >= 14), ik.map(k => k + ' +' + I[k].scrap).join(' '));
  check('   ...one with no story to it breaks up and leaves scrap', ik.every(k => I[k].wreckScrap), ik.filter(k => !I[k].wreckScrap));
  check('   ...each looks out through a RED eye while it fights', ik.every(k => I[k].eye.n > 0 && I[k].eye.cls === 'red'), ik.map(k => k + ':' + I[k].eye.n + I[k].eye.cls).join(' '));

  // ---- J: sound ---------------------------------------------------------------------------
  const J = await page.evaluate(async () => {
    audioOn(); const real = AC; MUTED = false;
    for (const k in MEDIA_SRC.audio) if (/^(hm_|sm_|hk_|fz_)/.test(k)) mediaAudio(k);
    for (let n = 0; n < 150 && Object.keys(MEDIA_SRC.audio).some(k => /^(hm_|sm_)/.test(k) && !MBUF[k]); n++) await new Promise(r => setTimeout(r, 100));
    const missing = Object.keys(MEDIA_SRC.audio).filter(k => /^(hm_|sm_)/.test(k) && !MBUF[k]);
    const names = Object.keys(HUM_VOICE).concat(Object.keys(SMOKER_VOICE)), lv = {};
    // (the score's own scheduler runs on a timer against whatever AC is: held while AC is a render)
    const mus0 = MUSIC_ON; MUSIC_ON = false;
    for (const n of names) { const off = new OfflineAudioContext(1, 44100 * 4, 44100); AC = off; MUS_DIP_UNTIL = 0; sfx(n);
      const d = (await off.startRendering()).getChannelData(0), a = Math.exp(-2 * Math.PI * 400 / 44100), W = 4410; let pk = 0, bw = 0, bh = 0, lp = 0;
      for (let s = 0; s + W <= d.length; s += W) { let x = 0, y = 0; for (let i = s; i < s + W; i++) { const v = d[i]; lp = a * lp + (1 - a) * v; const h = v - lp; x += v * v; y += h * h; if (Math.abs(v) > pk) pk = Math.abs(v); } bw = Math.max(bw, Math.sqrt(x / W)); bh = Math.max(bh, Math.sqrt(y / W)); }
      lv[n] = { peak: +pk.toFixed(3), loud: +bw.toFixed(3), hi: +bh.toFixed(3) }; }
    AC = real; MUSIC_ON = mus0;
    // a fight with all six, listened to: which recordings played, and whether any of their sounds was an oscillator
    let cur = null; const log = {};
    const osc0 = BaseAudioContext.prototype.createOscillator; BaseAudioContext.prototype.createOscillator = function () { if (cur) cur.osc++; return osc0.apply(this, arguments); };
    const nb0 = window.noiseBuf; window.noiseBuf = function () { if (cur) cur.noise++; return nb0.apply(this, arguments); };
    const pb0 = window.playBuf; window.playBuf = function (k) { const ok = pb0.apply(this, arguments); if (cur) cur.rec[k] = 1; return ok; };
    const sp0 = window.sfxPlain; window.sfxPlain = function (n) { if (cur) return sp0.apply(this, arguments); const e = log[n] || (log[n] = { n: 0, osc: 0, noise: 0, rec: {} }); e.n++; cur = e; try { return sp0.apply(this, arguments); } finally { cur = null; } };
    T_stage(); T_her(14 * TILE); MUTED = false; T_count();
    [0, 1, 2].forEach(i => T_spawn('worker', (24 + i) * TILE, 140)); T_spawn('lancer', 27 * TILE, 170); T_spawn('grub', 22 * TILE); T_spawn('nurse', 30 * TILE, 120);
    T_spawn('dangler', 15 * TILE, 200); [26, 29].forEach(x => T_spawn('spiderling', x * TILE));
    T_run(14, () => { T_her(14 * TILE); });
    BaseAudioContext.prototype.createOscillator = osc0; window.noiseBuf = nb0; window.playBuf = pb0; window.sfxPlain = sp0;
    const ours = Object.keys(log).filter(n => /^(hum_|sm_)/.test(n));
    return { lv, missing, heard: ours, played: [...new Set(Object.keys(log).flatMap(n => Object.keys(log[n].rec)))].filter(k => /^hm_/.test(k)).sort(),
      synth: ours.filter(n => log[n].osc || log[n].noise), other: Object.keys(log).filter(n => !/^(hum_|sm_)/.test(n) && (log[n].osc || log[n].noise)) };
  });
  const herHit = 0.082, L = J.lv, cues = Object.keys(L);
  check('J  every take is on disk and loads', J.missing.length === 0, J.missing);
  check('   ...every cue of theirs is at least as loud as her own hit on a machine (' + cues.length + ' cues)', cues.every(n => L[n].loud >= herHit * 0.95), cues.filter(n => L[n].loud < herHit * 0.95).map(n => n + ' ' + L[n].loud).join(' ') || 'quietest ' + Math.min(...cues.map(n => L[n].loud)));
  check('   ...each has something a phone speaker can say (above 400 Hz), and none clips', cues.every(n => L[n].hi >= 0.02 && L[n].peak < 0.98), cues.filter(n => !(L[n].hi >= 0.02 && L[n].peak < 0.98)).map(n => n + ' ' + JSON.stringify(L[n])).join(' ') || 'ok');
  check('   ...a fight with all of them is heard as recordings: no sound of theirs from an oscillator', J.heard.length >= 6 && J.synth.length === 0 && J.played.length >= 6, { heard: J.heard, played: J.played, synth: J.synth });
  if (J.other.length) console.log('info  (the engine\'s own shared cues that used a synth in this fight: ' + J.other.join(' ') + ')');

  // ---- K: SMOKER ---------------------------------------------------------------------------
  const K = await page.evaluate(() => {
    T_stage('GF1D'); const out = {};
    const e = G.enemies.find(q => q.kind === 'sage'); if (!e) return { none: 1 };
    T_her(e.x - 220); T_count();
    out.duel = sageDuelActive(e) && !!e.smk && !e.tSt; out.hp = e.hpMax0;
    // his size against hers, drawn
    const heightOf = (draw) => { const cv = document.createElement('canvas'); cv.width = 400; cv.height = 400; const c = cv.getContext('2d'); G.artProbe = 1; try { draw(c); } finally { G.artProbe = 0; }
      const d = c.getImageData(0, 0, 400, 400).data; let y0 = 400, y1 = -1; for (let y = 0; y < 400; y++) for (let x = 0; x < 400; x++) if (d[(y * 400 + x) * 4 + 3] > 40) { if (y < y0) y0 = y; if (y > y1) y1 = y; } return y1 - y0 + 1; };
    const hx = player.x, hy = player.y; player.vx = 0; player.swing = null; player.anim = 1.2; player._motionPose = null; player._motionBlend = null;
    const her = heightOf((c) => { c.setTransform(1, 0, 0, 1, 200 - (player.x + player.w / 2), 360 - (player.y + player.h)); player.draw(c); });
    smokerSet(e, 'stand', 0); const him = heightOf((c) => { c.setTransform(1, 0, 0, 1, 200 - (e.x + e.w / 2), 360 - (e.y + e.h)); e.draw(c); });
    out.size = { her, him, k: +(him / her).toFixed(2) };
    // THE BANK: it fills half the room and he is gone in it
    e.p2done = 1; smokerSet(e, 'bankprep', SMOKER.bankprep); T_run(2.2, () => { T_her(e.x - 220); e.lashT = 9; });
    const b = e.bank; out.bank = b ? { w: Math.round(b.x1c - b.x0c), room: G.roomDef.w * TILE, dense: +b.dense.toFixed(2) } : null;
    out.hidden = smokerHidden(e); out.solid = bodySolid(e); const hp0 = e.hp;
    out.throughSmoke = dealDmg(e, 30, 'none', e.x + e.w / 2, e.y + e.h / 2, true, 'slash'); out.hpAfterSmoke = hp0 - e.hp;
    // THE CENSER struck as he lashes: the smoke goes out, he is bared, and a blow lands whole
    e.lashDir = -1; e.lashEdge = b.x0c; e.lashY = e.y + 40; e.lashTo = { x: player.x, y: player.y + 20 }; smokerSet(e, 'lashprep', SMOKER.lashprep);
    T_run(0.3, () => { T_her(e.x - 220); }); out.lashing = e.sSt;
    player.swing = null; const dz = dealDmg(e, 30, 'none', e.cen.x, e.cen.y, true, 'slash');
    out.douse = { st: e.sSt, hideK: e.hideK, dealt: dz }; T_run(0.4, () => T_her(e.x - 220));
    out.bared = { hidden: smokerHidden(e), dense: e.bank ? +e.bank.dense.toFixed(2) : 0 };
    const hp1 = e.hp; dealDmg(e, 30, 'none', e.x + e.w / 2, e.y + e.h / 2, true, 'slash'); out.baredHit = hp1 - e.hp;
    // the lock, then the crystal
    e.hp = Math.round(e.hpMax0 * 0.32); smokerSet(e, 'swingrec', 1); dealDmg(e, 60, 'none', e.x + e.w / 2, e.y + e.h / 2, true, 'slash'); out.locked = !!e.locked;
    T_run(0.3); G.save.weaponMode = 'single';
    for (let i = 0; i < 8 && !e.tame; i++) { dealDmg(e, 30, 'none', e.x + e.w / 2, e.y + e.h / 2, true, 'slash'); T_run(0.2); }
    out.tame = !!e.tame; out.flags = { sageTame_GF1D: !!G.save.flags.sageTame_GF1D, carrierNote: !!G.save.flags.carrierNote };
    // his title in the five languages
    const keep = LANG; out.title = {}; for (const L of ['en', 'ar', 'tr', 'zh', 'ru']) { LANG = L; out.title[L] = t('sg_t_GF1D') !== 'sg_t_GF1D' && t('sg_t_GF1Dd') !== 'sg_t_GF1Dd' ? t('sg_t_GF1D').split(' — ')[0] : null; } LANG = keep;
    // TALLYMAN is his own: the first agent's duel still runs on its own clock
    T_stage('GA1D'); const ta = G.enemies.find(q => q.kind === 'sage'); T_her(ta.x - 200); T_count(); T_run(1.5, () => T_her(ta.x - 200));
    out.tally = { smk: !!ta.smk, tSt: ta.tSt || null };
    return out;
  });
  check('K  SMOKER duels in GF1D on his own state machine', K.duel === true, { hp: K.hp });
  check('   ...he stands one and a half to two of her height', K.size && K.size.k >= 1.5 && K.size.k <= 2.0, K.size);
  check('   ...THE SMOKE BANK fills half the room and he is gone in it: no wall to walk into, no blow lands', K.bank && Math.abs(K.bank.w - K.bank.room / 2) < 40 && K.hidden && K.solid === false && K.hpAfterSmoke === 0, { bank: K.bank, hidden: K.hidden, solid: K.solid, lost: K.hpAfterSmoke });
  check('   ...a blow on THE CENSER as he swings it puts the smoke out and BARES him; then a blow lands whole', K.lashing === 'lashprep' && K.douse.st === 'bared' && K.douse.hideK >= 1 && !K.bared.hidden && K.baredHit > 0, { lashing: K.lashing, douse: K.douse, bared: K.bared, hit: K.baredHit });
  check('   ...he LOCKS at 30% and the crystal PURIFIES him: sageTame_GF1D and THE CARRIER NOTE', K.locked && K.tame && K.flags.sageTame_GF1D && K.flags.carrierNote, K.flags);
  check('   ...his title is written in all five languages', Object.values(K.title).every(Boolean) && new Set(Object.values(K.title)).size === 5, K.title);
  check('   ...and TALLYMAN keeps his own duel', !K.tally.smk && !!K.tally.tSt, K.tally);
  await page.close();

  // ---- L: the gauntlet ---------------------------------------------------------------------
  const SEEDS = (process.env.HUM_SEEDS || '1,2,3').split(',').map(Number);
  const run = async (bot, seeds) => { const rs = []; for (const seed of seeds) rs.push(await fight({ boss: 'smoker', seed, bot: SINGLE(BOT(bot)), secs: 150, browser })); return rs; };
  const sum = rs => ({ won: rs.filter(r => r.won).length, n: rs.length, cores: +(rs.reduce((s, r) => s + r.coresLost, 0) / rs.length).toFixed(1), secs: rs.filter(r => r.won).map(r => r.secs),
    open: +(rs.reduce((s, r) => s + r.openShare, 0) / rs.length).toFixed(2), left: rs.map(r => r.bossHp.split(' ')[0]), errs: [...new Set(rs.flatMap(r => r.pageErrors.concat(r.botError ? [r.botError] : [])))] });
  const S = { skilled: sum(await run('smoker_skilled', SEEDS)), mash: sum(await run('smoker_mash', SEEDS.slice(0, 2))), pogo: sum(await run('any_pogo', SEEDS.slice(0, 2))), heal: sum(await run('any_healtrade', SEEDS.slice(0, 2))) };
  check('L  the masher LOSES to SMOKER', S.mash.won === 0, S.mash);
  check('   ...the back-bouncer LOSES', S.pogo.won === 0, S.pogo);
  check('   ...the heal-trader LOSES', S.heal.won === 0, S.heal);
  check('   ...the player who reads him WINS (and it costs her)', S.skilled.won >= Math.ceil(S.skilled.n * 2 / 3) && S.skilled.cores >= 1, S.skilled);
  check('   ...and the fight is not long: a won fight is under two minutes', S.skilled.secs.every(s => s < 120), S.skilled.secs);
  errs.push(...Object.values(S).flatMap(s => s.errs));
  check('M  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the hive\'s foes warn before they strike, leave an opening, see her and come, stand on the ground, are heard as real things; SMOKER is beaten by reading him');
})().catch(e => { console.error(e); process.exit(1); });
