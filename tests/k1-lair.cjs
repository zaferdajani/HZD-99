// THE LION'S LAIR (owner, 2026-12-04, js/lair.js): "At A4, Nullfang wakes on the higher rock, lands, and
// starts the real fight without replaying the comic. Use continuous foliage cover, with only the chosen
// exit leaves shaking before the ambush. Move the existing exit under the same rock. Test the oblique
// threshold, vine reveal after purification, old saves, and both return anchors ... Match the painted
// ground to the real collision surface and check near, middle, and far landings."
//
// Played on the real build, not read off a table:
//   A. THE WAKE: asleep ON the painted rock (his paws on its top, not on the floor, not in the air),
//      eight poses, the drop on a real arc with his nose, velocity and drawn facing agreeing on every
//      airborne sample, FORE paws down before HIND, the debris at each contact on the collision ground,
//      then the native fight (the roar on the ground, idle with the hand-off grace) — and no comic.
//      Once per entry; a reload mid-wake does not trap her.
//   B. NEAR / MIDDLE / FAR: three entries with her at three distances — he lands toward her, inside
//      near..far of the rock, never on her, his feet exactly on the collision surface; and the
//      painted plate's ground line meets the collision floor at the threshold and along the arena.
//   C. SLOW MEDIA: with his lair takes missing he still wakes (after the wait) on his filmed takes and
//      the drop is drawn with the pounce flight facing the way he travels — never a backwards slide.
//   D. THE EXIT UNDER THE SAME ROCK: the door stands in the plate's socket under the rock he sleeps on,
//      its trigger only on the floor (not from the air over it), the walk in goes down the socket's
//      oblique depth path with the threshold rock drawn in front of her; covered by the oblique curtain
//      until purified (k2-door.cjs plays the roar that tears it).
//   E. OLD SAVES AND RETURN ANCHORS: a save from before this (door open, nfGlimpse set) opens on the
//      open door with no curtain and no wake; arrivals from the frontier road (A14) and from the keeper's
//      grotto (GA1, an old robot save) both stand at the door on the floor; A3 -> A4 lands on the floor.
//   F. THE COVER: one continuous hedge along the floor (tiles overlap, feet on the ground), and in the
//      tell only the chosen launch point's fronds bend; hidden in it nothing of him is drawn, she is never
//      under it, only the stretch round him is in front of the bodies, and it ends short of the ring.
//   G. THE GRADE: the wake beat keeps the plate's light and warmth (owner, 2026-12-04: "fix those four").
//   H. THE START HERE CHECKLIST: a painted stair is not climbable; every perch's crown on its deck; reduced effects
//      draw the lair's pictures; with the door's pictures missing nothing is drawn in their place.
//   I. THE ROUND-3 REVIEW: A3's grass graded into the gloom (not a lit green line); the gate's boulder matted off so
//      it is cut into his rock; the jamb only the pillar's face, dimming with the room; the purified lion whole in
//      the frame at his stop; his line a large spoken caption, one page in five tongues.
//   J. THE WIDE PLATE (the owner's GPT art): it covers the view at both camera limits, at 844x390 and 16:9, in the
//      fight's frame and after it; drawn once, never mirrored; one sun and one cart wheel at the west limit.
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof lairStep === 'function', { timeout: 30000 });
  await p.evaluate(async () => {
    window.__fresh = (more) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, nfMeet: 1, sageTame_GA1D: 1, bossChime: 1, nfBreak: 1, mapSeen: 1 }, more || {});
      startGame(sv); G.rescue = null;
    };
    window.__clear = () => { if (G.dialog || G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; } G.toasts = []; G.card = null; G.zoneToast = null; };
    window.__stand = (x) => { player.x = x - player.w / 2; const f = groundColumnAt(x); player.y = Math.min.apply(null, f) - player.h; player.vx = player.vy = 0; player.on = true; player.iT = 99; };
    __fresh();
    for (const k of LAIR_KEYS.concat(BEAST_STRIPS)) mediaFetch(k, true);
    for (const k of ['coverClumpA', 'coverClumpB', 'coverClumpC', 'coverClumpD', 'coverClumpE']) mediaFetch(k, true);
    for (let i = 0; i < 400 && !LAIR_KEYS.concat(['beastStudioLeap', 'beastStudioIdle', 'beastStudioTurn', 'coverClumpA', 'coverClumpB', 'coverClumpC', 'coverClumpD', 'coverClumpE']).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
  });

  // ---- A. THE WAKE ------------------------------------------------------------------------------
  const A = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY';
    __stand(3 * TILE);
    update(1 / 60);                         // (his first step sets him on the rock: js/lair.js lairPlace)
    const bo = G.boss, rest = lairRest();
    const out = { st0: bo && bo.st, lair0: !!(bo && bo.lair), feet0: bo ? [bo.cx() - rest[0], bo.y + bo.h - rest[1]] : null,
      floorY: lairFloorY(), restH: Math.round(lairFloorY() - rest[1]), phases: [], air: [], bad: 0, debris: [], comic: 0, sounds: [], hittable: 0, held: 0, frames: 0 };
    const ps = panelsStart; panelsStart = function () { out.comic++; return ps.apply(this, arguments); };
    const bs = beastSound; beastSound = (q) => { out.sounds.push(q); };
    const scratch = document.createElement('canvas'); scratch.width = 64; scratch.height = 64; const sc = scratch.getContext('2d');
    for (let i = 0; i < 60 * 12; i++) {
      __clear(); player.iT = 99;
      update(1 / 60); out.frames++;
      const L = bo.lair;
      const ph = L && L.on ? L.ph : bo.st;
      if (out.phases[out.phases.length - 1] !== ph) out.phases.push(ph);
      if (L && L.on && (L.ph === 'wake' || L.ph === 'air' || L.ph === 'rest') && G.enemies.concat([]).length >= 0) {
        // nothing can hit him on the rock or in the drop: no target list takes a dorm/intro body
        if (bo.st !== 'dorm' && bo.st !== 'intro') out.hittable++;
      }
      if (L && L.on && L.ph === 'air') {
        G.lastStrip = ''; foeDraw(sc, bo);
        const f = Math.sign(bo.face), fv = Math.sign(bo.faceVis), v = Math.sign(bo.vx);
        out.air.push([Math.round(bo.vx), f, fv, String(G.lastStrip).split(':')[0]]);
        if (v && (v !== f || v !== fv)) out.bad++;
      }
      for (const fx of LAIR_FX) if (!fx._seen) { fx._seen = 1; out.debris.push({ x: Math.round(fx.x), y: Math.round(fx.y), g: Math.round(lairGround(fx.x)), w: fx.w }); }
      if (bo.st === 'idle' && out.idleAt == null) { out.idleAt = i; out.hand = bo.handT; out.feet = Math.round(bo.y + bo.h); out.ground = Math.round(lairGround(bo.cx())); out.dir = bo.lair && bo.lair.dir; }
      if (out.idleAt != null && i > out.idleAt + 30) break;
    }
    out.woke = G.lairWoke || 0;
    out.awe = (player.aweT || 0);
    panelsStart = ps; beastSound = bs;
    return out;
  });
  check('A4 opens with him asleep ON the rock: dorm, the lair holding him, his paws on the rock\'s top',
    A.st0 === 'dorm' && A.lair0 && A.feet0 && Math.abs(A.feet0[0]) < 1 && Math.abs(A.feet0[1]) < 1, JSON.stringify({ st: A.st0, feet: A.feet0 }));
  check('...the rock is HIGH over the floor (the higher rock): higher than any jump of hers, not a ledge she stands on',
    A.restH >= 300, A.restH + ' px over the floor');
  check('the wake runs rest > wake > load > air > fore > hind > settle, then the fight\'s own roar and idle',
    A.phases.join('>').startsWith('rest>wake>load>air>fore>hind>settle>intro>idle'), A.phases.join('>'));
  check('...no comic in the lair (the A2 pages are not replayed)', A.comic === 0, 'panelsStart x' + A.comic);
  check('...nothing can hit him on the rock or in the drop', A.hittable === 0, A.hittable + ' frames');
  check('...in the air his nose, his velocity and the drawn facing agree on every sample', A.air.length >= 20 && A.bad === 0,
    A.air.length + ' samples, ' + A.bad + ' bad; ' + JSON.stringify(A.air.slice(0, 2)));
  check('...the drop is drawn from his lair take (lair-drop), not a stand-in', A.air.every(s => s[3] === 'nfLairDrop'), [...new Set(A.air.map(s => s[3]))].join(','));
  check('...FORE paws down first, then HIND: two contacts, the first further along his travel',
    A.debris.length === 2 && (A.debris[0].x - A.debris[1].x) * (A.dir || -1) > 20, JSON.stringify(A.debris));
  check('...each contact\'s debris lies on the collision ground', A.debris.every(d => Math.abs(d.y - d.g) <= 1), JSON.stringify(A.debris.map(d => [d.y, d.g])));
  check('...he stands on the collision ground when the fight starts', A.feet === A.ground, A.feet + ' vs ' + A.ground);
  check('...the fight starts on its own contract: idle with the hand-off grace, once', A.idleAt != null && A.hand > 0 && A.woke === 1, JSON.stringify({ hand: A.hand, woke: A.woke }));
  check('...heard: the leap, the fore paws\' thud, the softer hind, the roar on the ground',
    ['leap', 'land', 'step', 'roar'].every(q => A.sounds.includes(q)) && A.sounds.indexOf('land') < A.sounds.indexOf('step') && A.sounds.indexOf('step') < A.sounds.lastIndexOf('roar'), A.sounds.join(','));

  // ---- A2. reload mid-wake -----------------------------------------------------------------------
  const R = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(3 * TILE);
    for (let i = 0; i < 60 * 3.6; i++) { __clear(); update(1 / 60); }
    const mid = G.boss.lair && G.boss.lair.ph;
    // the save is written and read back as a reload would (the run's flags only: the wake is not saved)
    const sv = JSON.parse(JSON.stringify(G.save)); startGame(sv); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(3 * TILE);
    const ph0 = G.boss.lair && G.boss.lair.ph;
    let moved = 0; keys.ArrowRight = 1;
    for (let i = 0; i < 60 * 4; i++) { __clear(); const x0 = player.x; update(1 / 60); if (!G.bossEntry) moved += player.x - x0; }
    keys.ArrowRight = 0;
    return { mid, ph0, moved: Math.round(moved), st: G.boss.st, comic: typeof panelsCovering === 'function' ? panelsCovering() : false };
  });
  check('a reload mid-wake starts him asleep on the rock again and does not hold her: she walks', R.mid && R.mid !== 'rest' && R.ph0 === 'rest' && R.moved > 60 && !R.comic,
    JSON.stringify(R));

  // ---- B. NEAR / MIDDLE / FAR, and the painted ground --------------------------------------------
  const B = await p.evaluate(() => {
    const runs = [];
    for (const [name, tx] of [['near', 27], ['middle', 18], ['far', 5]]) {
      __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(tx * TILE);
      const bo = G.boss, x0 = lairRest()[0];
      let x1 = null, pcx = null, minGap = 1e9;
      for (let i = 0; i < 60 * 12; i++) {
        __clear(); player.iT = 99; player.vx = 0; update(1 / 60);
        if (bo.lair && bo.lair.ph === 'air' && x1 == null) { x1 = bo.lair.x1; pcx = player.x + player.w / 2; }
        if (bo.st === 'idle') break;
        if (bo.lair && !bo.lair.on) minGap = Math.min(minGap, Math.abs(bo.cx() - (player.x + player.w / 2)));
      }
      runs.push({ name, her: Math.round(pcx), x0: Math.round(x0), x1: Math.round(x1), run: Math.round(Math.abs(x1 - x0)),
        feet: Math.round(bo.y + bo.h), col: Math.round(lairGround(bo.cx())), gap: Math.round(Math.abs(bo.cx() - pcx)), toward: Math.sign(x1 - x0) === Math.sign(pcx - x0) });
    }
    // the painted plate's ground: its threshold (the path at the socket) is laid on the door and the floor
    const sockW = lairW(K1LAIR.sock[0], K1LAIR.sock[1]);
    const ground = [];
    for (const tx of [4, 12, 20, 28, 36, 39]) ground.push([tx, Math.round(lairGround(tx * TILE + 16) - lairFloorY())]);
    return { runs, sock: [Math.round(sockW[0] - lairDoorX()), Math.round(sockW[1] - lairFloorY())], ground, near: K1LAIR.near, far: K1LAIR.far };
  });
  for (const r of B.runs)
    check('the ' + r.name + ' landing: toward her, inside near..far of the rock, clear of her, feet on the collision surface',
      r.toward && r.run >= B.near - 1 && r.run <= B.far + 1 && r.gap >= 60 && r.feet === r.col, JSON.stringify(r));
  // near: she is under the rock, and he comes down past her; middle and far: in front of her, further as she is
  const past = (r) => Math.sign(r.x1 - r.her) === Math.sign(r.her - r.x0);
  check('...three different landings: near comes down past her, middle and far in front of her (far the longer)',
    past(B.runs[0]) && !past(B.runs[1]) && !past(B.runs[2]) && B.runs[1].run < B.runs[2].run, B.runs.map(r => r.name + ' ' + r.run + (past(r) ? ' past' : ' before')).join(', '));
  check('the painted threshold is registered on the door and the collision floor', B.sock[0] === 0 && B.sock[1] === 0, JSON.stringify(B.sock));
  check('...and the collision floor under the painted meadow is the plate\'s level ground (within 6 px) along the arena', B.ground.every(g => Math.abs(g[1]) <= 6), JSON.stringify(B.ground));

  // ---- C. SLOW MEDIA ---------------------------------------------------------------------------------
  const C = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(3 * TILE);
    const keep = { w: MEDIA_RAW.nfLairWake, d: MEDIA_RAW.nfLairDrop };
    MEDIA_RAW.nfLairWake = { naturalWidth: 0 }; MEDIA_RAW.nfLairDrop = { naturalWidth: 0 };
    const fm = mediaFetch; mediaFetch = (k, u) => (k === 'nfLairWake' || k === 'nfLairDrop') ? null : fm(k, u);
    const bo = G.boss, sc = document.createElement('canvas').getContext('2d');
    let wokeAt = null, enteredAt = null, keysDrawn = new Set(), bad = 0, frames = 0;
    for (let i = 0; i < 60 * 14; i++) {
      __clear(); update(1 / 60);
      if (!G.bossEntry && enteredAt == null) enteredAt = i;
      if (bo.lair && bo.lair.ph === 'wake' && wokeAt == null) wokeAt = i;
      if (bo.lair && bo.lair.on && bo.lair.ph === 'air') {
        G.lastStrip = ''; foeDraw(sc, bo); keysDrawn.add(String(G.lastStrip).split(':')[0]); frames++;
        if (bo.vx && Math.sign(bo.vx) !== Math.sign(bo.faceVis)) bad++;
      }
      if (bo.st === 'idle') break;
    }
    mediaFetch = fm; MEDIA_RAW.nfLairWake = keep.w; MEDIA_RAW.nfLairDrop = keep.d;
    return { wait: wokeAt != null && enteredAt != null ? +((wokeAt - enteredAt) / 60).toFixed(2) : null, keys: [...keysDrawn], bad, frames, fought: bo.st };
  });
  check('slow media: without his lair takes he still wakes (after the wait) and drops on the filmed pounce, facing his travel',
    C.wait != null && C.wait >= 0.4 && C.wait <= 3.4 && C.keys.join() === 'beastStudioLeap' && C.bad === 0 && C.fought === 'idle', JSON.stringify(C));

  // ---- D. THE EXIT UNDER THE SAME ROCK ----------------------------------------------------------------
  const D = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY';
    const d = gateDoors()[0], gx = gateWorldX(d);
    const mouth = [lairW(K1LAIR.mouth[0], 0)[0], lairW(K1LAIR.mouth[1], 0)[0]];
    const rock = [lairW(1000, 0)[0], lairW(1671, 0)[0]], rest = lairRest();
    // the trigger: on the floor at the door, yes; in the air over it, no
    __stand(gx); const onFloor = gateHere() === d;
    player.y -= 120; player.on = false; const inAir = gateHere() === d;
    // the curtain, before he is purified
    // (since 2026-12-05 the door is the gate cut into his rock, START HERE 03: the curtain closes its arch)
    const box = k2VinesBox(gx, lairFloorY()), ring = lairGateArch();
    return { to: d.to, gx: Math.round(gx), mouth: mouth.map(Math.round), rock: rock.map(Math.round), rest: rest.map(Math.round), onFloor, inAir,
      key: k2VinesKey(), vines: k2VinesOn(d), locked: gateLocked(d),
      covers: !!(box && ring && box.x0 <= ring.x0 && box.x0 + box.w >= ring.x0 + ring.w && box.y0 <= ring.y0 + ring.h * 0.15),
      depth: gateTarget(d).x - (gx - camSX()), depthY: gateTarget(d).y - ((G.roomDef.h - 2) * TILE - camSY() - 46), want: lairGateDepth() };
  });
  check('the exit stands in the plate\'s socket, under the same rock he sleeps on', D.to === 'A14' && D.gx > D.mouth[0] && D.gx < D.mouth[1] && D.rest[0] > D.rock[0] && D.gx > D.rock[0] && D.rest[1] < 200,
    JSON.stringify(D));
  check('...its trigger is on the floor only (not from the air over it, never from the raised rock)', D.onFloor && !D.inAir, JSON.stringify({ floor: D.onFloor, air: D.inAir }));
  check('...before he is purified it is shut under the oblique curtain, which covers the whole ring', D.locked && D.vines && D.key === 'lairCurtain' && D.covers, JSON.stringify({ locked: D.locked, vines: D.vines, key: D.key, covers: D.covers }));
  // (START HERE pack, 2026-12-05: the gate is 03's oblique cutout; its tunnel recedes up its steps and to the left)
  check('...the walk in goes down the gate\'s own tunnel, toward its painted vanishing point (up the steps, into the mountain)',
    Math.abs(D.depth - D.want[0]) <= 1 && Math.abs(D.depthY - D.want[1]) <= 1 && D.want[1] < -60 && Math.abs(D.want[0]) > 30,
    'vanishing point ' + Math.round(D.depth) + ',' + Math.round(D.depthY) + ' px from the threshold (the gate\'s ' + D.want + ')');

  const W = await p.evaluate(() => {
    __fresh({ bossGlitch: 1, 'rw_A4>A14': 1 }); loadRoom('A4'); __clear(); G.state = 'PLAY';
    const d = gateDoors()[0], gx = gateWorldX(d); __stand(gx);
    let lip = 0, T = performance.now(); const dl = lairDrawJamb; lairDrawJamb = function (c2) { if (G.gateWalk) lip++; return dl.apply(this, arguments); };
    const went = gateEnter(); const ys = [], xs = [];
    for (let i = 0; i < 60 * 5 && G.roomId === 'A4'; i++) { __clear(); T += 1000 / 60; mainLoop(T); }
    lairDrawJamb = dl;
    return { went, lip, room: G.roomId, feet: Math.round(player.y + player.h), ground: Math.round(Math.min.apply(null, groundColumnAt(player.x + player.w / 2))), x: Math.round(player.x + player.w / 2), want: Math.round(G.roomDef.w * TILE * 0.07) };
  });
  check('...open, she walks in under the threshold rock (drawn in front of her) and comes out on the frontier road on its floor',
    W.went && W.lip > 10 && W.room === 'A14' && W.feet === W.ground && Math.abs(W.x - W.want) < 24, JSON.stringify(W));

  // ---- E. OLD SAVES AND RETURN ANCHORS ----------------------------------------------------------------
  const E = await p.evaluate(() => {
    const out = {};
    // a save from before the lair: the door open, the glimpse flag set — no curtain, no wake, the door at its new place
    __fresh({ bossGlitch: 1, 'rw_A4>A14': 1, nfGlimpse: 1 }); loadRoom('A4'); __clear(); G.state = 'PLAY';
    const d = gateDoors()[0];
    out.old = { vines: k2VinesOn(d), locked: gateLocked(d), asleep: ringAsleep(d), lair: !!(G.boss && G.boss.lair && G.boss.lair.on), at: d.at };
    // the frontier road's ring back into the lair
    const arrive = (from, fromDef) => {
      __fresh({ bossGlitch: 1, 'rw_A4>A14': 1 }); loadRoom(from); __clear(); G.state = 'PLAY';
      G.gateWalk = { def: fromDef, to: 'A4', t: 0 };
      // the walk's own end: through the ring into the far room (game.js gate arrival)
      const g = G.gateWalk; G.gateWalk = null; loadRoom(g.to);
      const rw = G.roomDef.w * TILE, axK = (fromDef.ax != null && !isHero()) ? GATE_STORY.A4.at : fromDef.ax;
      player.x = clamp(Math.round(rw * axK - player.w / 2), TILE + 4, rw - TILE - 4 - player.w); player.vx = player.vy = 0;
      gateSetDown();
      return { x: Math.round(player.x + player.w / 2), door: Math.round(gateWorldX(GATE_STORY.A4)), feet: Math.round(player.y + player.h), ground: Math.round(Math.min.apply(null, groundColumnAt(player.x + player.w / 2))) };
    };
    out.fromA14 = arrive('A14', GATE_STORY.A14);
    out.fromGA1 = arrive('GA1', GATE_ROOM.GA1);
    // the real walk from A14, end to end
    __fresh({ bossGlitch: 1, 'rw_A4>A14': 1 }); loadRoom('A14'); __clear(); G.state = 'PLAY';
    const d14 = gateDoors()[0]; __stand(gateWorldX(d14));
    let T = performance.now(); const went = gateEnter();
    for (let i = 0; i < 60 * 5 && G.roomId === 'A14'; i++) { __clear(); T += 1000 / 60; mainLoop(T); }
    for (let i = 0; i < 30; i++) { __clear(); T += 1000 / 60; mainLoop(T); }
    out.walk = { went, room: G.roomId, x: Math.round(player.x + player.w / 2), door: Math.round(gateWorldX(GATE_STORY.A4)), on: player.on,
      feet: Math.round(player.y + player.h), ground: Math.round(Math.min.apply(null, groundColumnAt(player.x + player.w / 2))) };
    // A3 -> A4 across the west edge (the threshold into the lair), walking and in a jump
    const cross = (vy) => {
      __fresh(); loadRoom('A3'); __clear(); G.state = 'PLAY';
      __stand(G.roomDef.w * TILE - 40); player.vy = vy; if (vy) player.on = false;
      let T2 = performance.now(); keys.ArrowRight = 1;
      for (let i = 0; i < 60 * 4 && G.roomId === 'A3'; i++) { __clear(); T2 += 1000 / 60; mainLoop(T2); }
      keys.ArrowRight = 0;
      for (let i = 0; i < 60 * 1.5; i++) { __clear(); T2 += 1000 / 60; mainLoop(T2); }
      return { room: G.roomId, on: player.on, feet: Math.round(player.y + player.h), ground: Math.round(Math.min.apply(null, groundColumnAt(player.x + player.w / 2))), x: Math.round(player.x) };
    };
    out.walkIn = cross(0); out.jumpIn = cross(-520);
    return out;
  });
  check('an old save (door open, nfGlimpse set) opens on the open door at its new place: no curtain, no wake',
    !E.old.vines && !E.old.locked && !E.old.asleep && !E.old.lair && Math.abs(E.old.at - 39 / 44) < 1e-6, JSON.stringify(E.old));
  check('return anchor 1: from the frontier road (A14) she stands at the lair\'s door, on the floor',
    Math.abs(E.fromA14.x - E.fromA14.door) < 24 && E.fromA14.feet === E.fromA14.ground, JSON.stringify(E.fromA14));
  check('return anchor 2: from the keeper\'s grotto (GA1, an old robot save) she stands at the same door, on the floor',
    Math.abs(E.fromGA1.x - E.fromGA1.door) < 24 && E.fromGA1.feet === E.fromGA1.ground, JSON.stringify(E.fromGA1));
  check('...and the real walk back from A14 through the ring ends at the lair\'s door, standing', E.walk.went && E.walk.room === 'A4' && Math.abs(E.walk.x - E.walk.door) < 30 && E.walk.on && E.walk.feet === E.walk.ground,
    JSON.stringify(E.walk));
  check('the threshold from the camp (A3 -> A4) lands her on the lair\'s floor, walking or jumping in', E.walkIn.room === 'A4' && E.walkIn.on && E.walkIn.feet === E.walkIn.ground && E.jumpIn.room === 'A4' && E.jumpIn.on && E.jumpIn.feet === E.jumpIn.ground,
    JSON.stringify({ walk: E.walkIn, jump: E.jumpIn }));

  // ---- F. THE COVER ------------------------------------------------------------------------------------
  const F = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(3 * TILE);
    const tiles = lairHedgeTiles();
    // ONE STRIP, LAID ONCE (the owner's GPT hedge, 2026-12-05): the band's length over its height is the strip's own
    // (no stretch), and the baked band is the strip's width in source px (no repeat); its drawn foot — the lowest leaf
    // or stem in each column of the bake — is on the floor under it, sunk the band's small depth
    const B = lairHedgeBand(), im = MEDIA_RAW.lairHedge;
    const once = { aspect: +(((B.x1 - B.x0) / LAIR_HEDGE.h) / (LAIR_ART.hedge.w / LAIR_ART.hedge.h)).toFixed(3), bakeW: B.cv.width, srcW: im.naturalWidth, len: Math.round(B.x1 - B.x0), h: LAIR_HEDGE.h };
    const bx = B.cv.getContext('2d').getImageData(0, 0, B.cv.width, B.cv.height).data, footOff = [];
    for (let wx = B.x0 + 30; wx < B.x1 - 30; wx += 97) {
      const cx = Math.round((wx - B.x0) * B.ck); let low = -1;
      for (let y = B.cv.height - 1; y >= 0; y--) if (bx[(y * B.cv.width + cx) * 4 + 3] > 128) { low = y; break; }
      footOff.push(Math.round(B.top + low / B.ck - lairGround(wx)));
    }
    let gap = -1e9; for (let i = 1; i < tiles.length; i++) gap = Math.max(gap, (tiles[i].x - tiles[i].w / 2) - (tiles[i - 1].x + tiles[i - 1].w / 2));
    const feet = tiles.map(T => { let g = -1e9; for (let q = -0.4; q <= 0.4001; q += 0.1) g = Math.max(g, lairGround(T.x + q * T.w)); return Math.round(T.gy - g); });
    // the tell at one launch point: only its fronds bend
    const cl = nfCoverList(), bo = G.boss;
    // ...and over each of the six hiding places the strip's leaves stand taller than he does (the band's tapers at its
    // two ends are not hiding places): the least height of leaf over his body's width at each, above the ground
    const spots = cl.map(q => { let mn = 1e9; for (let wx = q.x - bo.w / 2; wx <= q.x + bo.w / 2; wx += 6) { const cx = Math.round((wx - B.x0) * B.ck); let top = -1;
      for (let y = 0; y < B.cv.height; y++) if (bx[(y * B.cv.width + cx) * 4 + 3] > 128) { top = y; break; } mn = Math.min(mn, top < 0 ? 0 : lairGround(wx) - (B.top + top / B.ck)); } return Math.round(mn); });
    bo.lair.on = false; bo.st = 'lurkwarn'; bo.t = 0.4; bo.coverAt = 2; nfCoverRustle(cl[2], 0.6);
    const tells = {}; const lf = lairDrawFronds; lairDrawFronds = function (c2, q, tell, t) { tells[cl.indexOf(q)] = tell; return lf.apply(this, arguments); };
    c.save(); nfCoverDrawFront(c); c.restore();
    lairDrawFronds = lf;
    // HIDDEN IN IT, NOTHING OF HIM SHOWS, AND SHE IS NEVER UNDER IT: the whole frame drawn with him
    // lurking at launch point 2 and her standing in the hedge beside it, then again with him moved
    // far below the room — not one pixel differs (no body, no shadow, no glow); and the frame drawn
    // with the cover's front pass off — her box does not change by one pixel (the hedge is never over her)
    // (one instant for every shot: the air in the leaves and her breathing are on the clock)
    const shot = () => { draw(__T0); const x = cv.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); const d = x.getImageData(0, 0, cv.width, cv.height).data; x.restore(); return d; };
    const sx = cv.width / 960, sy = cv.height / 540;
    const node = cl[2];
    bo.st = 'lurk'; bo.t = 0.3; bo.coverAt = 2; bo.coverFade = 0; bo.x = node.x - bo.w / 2; bo.y = node.gy - bo.h;
    __stand(node.x + 90); G.toasts = []; G.boltT = 0;
    { const u = bo.update; bo.update = function () {}; let T = performance.now(); for (let i = 0; i < 40; i++) { T += 1000 / 60; mainLoop(T); __clear(); player.vx = 0; } bo.update = u; }
    const r0 = Math.random; Math.random = () => 0.5;
    const pn = performance.now; window.__T0 = pn.call(performance); performance.now = () => __T0;
    player.iT = 0;                          // (her hurt flicker would let anything behind her show through)
    // (two shots of the same instant differ by a few dozen pixels of leaf sway: that is the noise floor)
    // (her shadow, as it is drawn: the band it covers above her feet is a shade on the ground, behind the hedge by design)
    let shTop = Infinity; { const C0 = contactShadow; window.contactShadow = function (c2, cx, y, w) { if (Math.abs(cx - (player.x + player.w / 2)) < player.w * 1.5) shTop = Math.min(shTop, y - w * 0.32); return C0.apply(this, arguments); };
      shot(); window.contactShadow = C0; }
    const a = shot(), a0 = shot(); const y0 = bo.y; bo.y += 4000; const a2 = shot(); bo.y = y0;
    // (over the stretch of the room round his launch point: the screen's edge marks and the HUD are not his body)
    const bx0 = Math.floor(worldScreenX(node.x - 220) * sx), bx1 = Math.ceil(worldScreenX(node.x + 220) * sx), by0 = Math.floor(worldScreenY(node.gy - 260) * sy), by1 = Math.ceil(worldScreenY(node.gy + 30) * sy);
    const dpx = (u, v, i) => Math.abs(u[i] - v[i]) + Math.abs(u[i + 1] - v[i + 1]) + Math.abs(u[i + 2] - v[i + 2]) > 6;
    // (a pixel of HIM is a visible one: the frame's own light and bloom move the whole band a few levels with any
    // body in the room — measured 43 px at 7 levels across the full width, none of it where he lies)
    const vis = (u, v, i) => Math.abs(u[i] - v[i]) + Math.abs(u[i + 1] - v[i + 1]) + Math.abs(u[i + 2] - v[i + 2]) > 24;
    let hidDiff = 0, hidPx = 0, noise = 0;
    for (let y = Math.max(0, by0); y < Math.min(cv.height, by1); y++) for (let x = Math.max(0, bx0); x < Math.min(cv.width, bx1); x++) { const i = (y * cv.width + x) * 4; hidPx++; if (vis(a, a2, i)) hidDiff++; if (vis(a, a0, i)) noise++; }
    const fd = nfCoverDrawFront; nfCoverDrawFront = function () {}; const b2 = shot(); nfCoverDrawFront = fd;
    // (her own pixels: where the frame changes when she is not in it)
    const px0 = player.x; player.x += 4000; const nh = shot(); player.x = px0;
    const hx0 = Math.floor(worldScreenX(player.x) * sx), hx1 = Math.ceil(worldScreenX(player.x + player.w) * sx), hy0 = Math.floor(worldScreenY(player.y) * sy), hy1 = Math.ceil(worldScreenY(player.y + player.h) * sy);
    // (inside her outline, above her feet — the shadow she casts between them is a shade on the ground behind
    // her, by design: a pixel of hers two pixels in from her edge — her anti-aliased edge
    // is a blend with whatever stands behind her, by design)
    const mine = (x, y) => x >= 0 && y >= 0 && x < cv.width && y < cv.height && dpx(a, nh, (y * cv.width + x) * 4);
    let herDiff = 0, herPx = 0, herNoise = 0;
    const hyS = Number.isFinite(shTop) ? Math.floor(worldScreenY(shTop) * sy) - 1 : Infinity;
    for (let y = Math.max(0, hy0); y < Math.min(cv.height, hy1 - 4 * sy, hyS); y++) for (let x = Math.max(0, hx0); x < Math.min(cv.width, hx1); x++) {
      let inner = true; for (let dy = -2; dy <= 2 && inner; dy++) for (let dx = -2; dx <= 2; dx++) if (!mine(x + dx, y + dy)) { inner = false; break; }
      if (!inner) continue;
      const i = (y * cv.width + x) * 4; herPx++; if (dpx(a, b2, i)) herDiff++; if (dpx(a, a0, i)) herNoise++; }
    // ...and while he hides, the band in FRONT of the bodies is only the stretch round him
    let frontTiles = 0; const dh = lairDrawHedge; lairDrawHedge = function () { frontTiles++; return dh.apply(this, arguments); };
    c.save(); nfCoverDrawFront(c); c.restore(); lairDrawHedge = dh;
    Math.random = r0; performance.now = pn;
    const ringL = lairDoorX() - 100;
    return { once, footOff, spots, bodyH: Math.round(bo.h), n: tiles.length, gap: Math.round(gap), from: Math.round(tiles[0].x - tiles[0].w / 2), to: Math.round(tiles[tiles.length - 1].x + tiles[tiles.length - 1].w / 2), mouth: Math.round(lairW(K1LAIR.mouth[0], 0)[0]), feet, tells,
      hidDiff, hidPx, noise, herDiff, herPx, herNoise, frontTiles, allTiles: tiles.length, ringL: Math.round(ringL), hidden: nfHidden(bo) };
  });
  check('one continuous hedge along the floor: the one strip, its spans abutting, from the west wall to the threshold', F.n >= 4 && F.gap <= 0 && F.from <= 0 && F.to >= F.mouth - 120, JSON.stringify({ n: F.n, gap: F.gap, from: F.from, to: F.to, mouth: F.mouth }));
  check('...laid ONCE at one scale: no repeat (the bake is the strip\'s own width) and no stretch (its length over its height is the strip\'s, within 1%)', Math.abs(F.once.aspect - 1) <= 0.01 && F.once.bakeW === F.once.srcW, JSON.stringify(F.once));
  check('...and its drawn foot is on the floor along its whole length (the lowest leaf of each sampled column 12..20 px into the ground: the band\'s sink)', F.footOff.length >= 10 && F.footOff.every(v => v >= 12 && v <= 20), F.footOff.join(','));
  check('...every tile stands in the ground (its foot sunk the same small depth below the highest ground under it)', F.feet.every(v => v === F.feet[0] && v > 0 && v <= 16), F.feet.join(','));
  check('...over each of the six hiding places its leaves stand taller than his body (none of them in the tapers at its ends)', F.spots.length === 6 && F.spots.every(h => h > F.bodyH), JSON.stringify({ leaves: F.spots, body: F.bodyH }));
  check('in the tell only the chosen launch point\'s fronds bend', Object.keys(F.tells).length >= 5 && Object.entries(F.tells).every(([i, v]) => (+i === 2) === (v > 0)), JSON.stringify(F.tells));
  check('hidden in the hedge, nothing of him is drawn, not even his light (the frame is the same with him gone)', F.hidden && F.hidPx > 5000 && F.hidDiff <= F.noise + 12, JSON.stringify({ hidden: F.hidden, region: F.hidPx, px: F.hidDiff, noise: F.noise }));
  check('...and she, standing in the hedge beside him, is never under it (her own pixels unchanged with the cover pass off)', F.herPx > 150 && F.herDiff <= F.herNoise + 4, JSON.stringify({ px: F.herPx, diff: F.herDiff, noise: F.herNoise }));
  check('...in front of the bodies only the stretch of hedge round him, never the whole band', F.frontTiles >= 1 && F.frontTiles * 2 <= F.allTiles, JSON.stringify({ front: F.frontTiles, all: F.allTiles }));
  check('the hedge ends short of the ring: the door stands clear, nothing of it behind the door\'s surface', F.to <= F.ringL, JSON.stringify({ hedgeEnd: F.to, ringLeft: F.ringL }));

  // ---- G. THE GRADE ------------------------------------------------------------------------------------
  // (owner, 2026-12-04, of the lair beside his references: darker and cooler — "fix those four"). The wake
  // beat, in a STARLESS world (an empty fight trail hashes to one), measured on the canvas: the frame keeps
  // most of the plate's own light and its warmth. His reference frames measure luminance 134, warm share
  // 0.42 (scratchpad measure); before this the game's wake frame measured 74 and 0.39.
  const G2 = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(4 * TILE);
    let T = performance.now();
    for (let i = 0; i < 150; i++) { T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
    const U = universe();
    G.toasts = []; draw(T);
    const x = cv.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
    const d = x.getImageData(0, Math.round(cv.height * 0.12), cv.width, Math.round(cv.height * 0.76)).data; x.restore();
    let s = 0, n = 0, warm = 0;
    for (let i = 0; i < d.length; i += 16) { const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      s += 0.2126 * r + 0.7152 * g + 0.0722 * b; n++; if (r > b + 12 && mx > 0 && (mx - mn) / mx > 0.15) warm++; }
    return { starless: U.darkK, lum: +(s / n).toFixed(1), warm: +(warm / n).toFixed(3) };
  });
  check('the lair is graded as his references: not under the starless sheet or the rot\'s violet, luminance >= 115 and warm share >= 0.40 on the wake beat',
    G2.lum >= 115 && G2.warm >= 0.40, JSON.stringify(G2));

  // ---- H. THE START HERE CHECKLIST (2026-12-05) --------------------------------------------------------
  // "a painted stair is not climbable; every real support sits on its painted top; reduced effects; no primitive
  // fallback anywhere" (CLAUDE_REVISED_SAME_MOUNTAIN.md, the coordinator's checklist)
  const H = await p.evaluate(async () => {
    const out = {};
    // H1: the passage painting at A3's east end (06: the dark city's stairs, the cave) holds nothing up: a body
    // dropped over it lands on the room's own ground
    __fresh(); loadRoom('A3'); __clear(); G.state = 'PLAY';
    out.stairs = [];
    for (const x of [1000, 1180, 1360, 1540]) {
      const top = Math.min.apply(null, groundColumnAt(x));
      player.x = x - player.w / 2; player.y = top - player.h - 140; player.vx = player.vy = 0; player.on = false;
      for (let i = 0; i < 90; i++) { update(1 / 60); player.x = x - player.w / 2; player.iT = 99; __clear(); }
      out.stairs.push([x, Math.round(player.y + player.h - top), player.on]);
    }
    // H2: the perches: each one the owner's perch picture (round 5), its grass line on the deck's walkable top and the
    // line's width the deck's standable span; no stem is shaped in code
    const L = MEDIA_IMG.lairPerch || MEDIA_RAW.lairPerch, PA = LAIR_ART.perch, seen = [], wid = [], D0 = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im, ...a) { if (im === L && a.length === 4) { const k = a[2] / PA.w; seen.push(Math.round(a[1] + PA.line * k)); wid.push(Math.round((PA.lineX[1] - PA.lineX[0]) * k)); } return D0.call(this, im, ...a); };
    let stems = 0; const KS = kgStem; kgStem = function () { stems++; return KS.apply(this, arguments); };
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(3 * TILE);
    // (each deck run: the room's bake draws nothing for it — drawPlatObj, the lair's set — and the perch pictures are
    // drawn with the floor, in front of the hedge, lairDrawPerches)
    const tops = [], S = platObjSet(), q = document.createElement('canvas').getContext('2d');
    let baked = 0; const BK = CanvasRenderingContext2D.prototype.drawImage, bq = document.createElement('canvas').getContext('2d');
    for (let ty = 0; ty < G.grid.length; ty++) for (let tx = 0; tx < G.grid[0].length; tx++) if (G.grid[ty][tx] === '=' && (tx === 0 || G.grid[ty][tx - 1] !== '=')) {
      let e = tx; while (G.grid[ty][e + 1] === '=') e++;
      tops.push(ty * TILE);
      const n0 = seen.length; drawPlatObj(bq, S, tx * TILE, ty * TILE, (e - tx + 1) * TILE, ty); baked += seen.length - n0;
    }
    lairDrawPerches(q);
    CanvasRenderingContext2D.prototype.drawImage = D0; kgStem = KS;
    let T = performance.now();
    out.perch = { tops, crowns: seen.slice(0, 8), widths: wid.slice(0, 8), stems, baked, rock: !!(S && S.rock) };
    // H3: reduced effects (the low tier, the default, and reduced motion): the lair draws its own pictures
    const rm0 = G.save.opts && G.save.opts.reduceMotion; G.save.opts = G.save.opts || {}; G.save.opts.reduceMotion = true;
    const drew = { plate: 0, gate: 0, hedge: 0 }, P0 = lairDrawPlate, G0 = lairDrawGate, H0 = lairDrawHedge;
    lairDrawPlate = function () { const r = P0.apply(this, arguments); if (r) drew.plate++; return r; };
    lairDrawGate = function () { const r = G0.apply(this, arguments); if (r) drew.gate++; return r; };
    lairDrawHedge = function () { drew.hedge++; return H0.apply(this, arguments); };
    __stand(30 * TILE); for (let i = 0; i < 30; i++) { T += 16.7; mainLoop(T); __clear(); }
    lairDrawPlate = P0; lairDrawGate = G0; lairDrawHedge = H0; G.save.opts.reduceMotion = rm0;
    out.reduced = { tier: QNAME, drew };
    // H4: no primitive stands in for missing art: with the gate's picture and the curtain's away, the door draws
    // no arc, no ellipse, no radial light
    const keep = { g: MEDIA_RAW.lairGate, gi: MEDIA_IMG.lairGate, c: MEDIA_RAW.lairCurtain, ci: MEDIA_IMG.lairCurtain };
    delete MEDIA_RAW.lairGate; delete MEDIA_IMG.lairGate; delete MEDIA_RAW.lairCurtain; delete MEDIA_IMG.lairCurtain; LAIR_GATE_LIT = null;
    const mf = mediaFetch; mediaFetch = () => null;
    const prim = { arc: 0, ellipse: 0, radial: 0 }, X = c;
    const a0 = X.arc, e0 = X.ellipse, r0 = X.createRadialGradient;
    X.arc = function () { prim.arc++; return a0.apply(this, arguments); }; X.ellipse = function () { prim.ellipse++; return e0.apply(this, arguments); };
    X.createRadialGradient = function () { prim.radial++; return r0.apply(this, arguments); };
    __stand(gateWorldX(GATE_STORY.A4) - 120);
    X.save(); X.translate(-camSX(), -camSY()); drawGateDoors(PAL.A, 1); X.restore();
    X.arc = a0; X.ellipse = e0; X.createRadialGradient = r0; mediaFetch = mf;
    MEDIA_RAW.lairGate = keep.g; MEDIA_IMG.lairGate = keep.gi; MEDIA_RAW.lairCurtain = keep.c; MEDIA_IMG.lairCurtain = keep.ci;
    out.fallback = prim;
    return out;
  });
  check('H1 a painted stair is not climbable: dropped over the passage painting she lands on the room\'s own ground', H.stairs.every(([, d, on]) => Math.abs(d) <= 1 && on), JSON.stringify(H.stairs));
  check('H2 every real support sits on its painted top: each perch picture\'s grass line on its deck (within 2 px), as wide as the deck (160 px, within 1), no stem shaped in code', H.perch.rock && H.perch.tops.length >= 2 && H.perch.crowns.length >= 2 && H.perch.crowns.every(y => H.perch.tops.some(t => Math.abs(y - t) <= 2)) && H.perch.widths.every(w => Math.abs(w - 160) <= 1) && H.perch.stems === 0 && H.perch.baked === 0, JSON.stringify(H.perch));
  check('H3 reduced effects (the low tier and reduced motion): the plate, the gate and the hedge are drawn as they are', H.reduced.tier === 'low' && H.reduced.drew.plate > 0 && H.reduced.drew.gate > 0 && H.reduced.drew.hedge > 0, JSON.stringify(H.reduced));
  check('H4 no primitive fallback: with the gate\'s and the curtain\'s pictures missing the door draws no arc, ellipse or radial light', H.fallback.arc + H.fallback.ellipse + H.fallback.radial === 0, JSON.stringify(H.fallback));

  // ---- I. THE ROUND-3 REVIEW (2026-12-05), four things the side-by-sides showed -------------------------------
  // "A3 east end: the ground still reads as a bright green wavy line over dark rock" · "the gate stands on the meadow
  // as a separate boulder ring ... In 02 it is recessed into the cliff under the shelf" · "the purified lion is cut
  // off at the left edge. Frame him whole." · "His line ... is ghosted and barely readable"
  const I = await p.evaluate(async () => {
    const out = {};
    const L = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // I1: A3's grass card is the colour of 06's dark-side grass (measured 58,90,61: luminance 81), not the meadow's
    // sunlit card (luminance 152); its thin roots are not tinted toward any fill (no violet); A2 keeps the meadow's
    const card = (room) => {
      __fresh(); loadRoom(room); __clear(); G.state = 'PLAY';
      const im = MEDIA_IMG.grassMeadow; if (!im || !im.naturalWidth) return null;
      const cv2 = grassCard('grassMeadow', im), x = cv2.getContext ? cv2.getContext('2d') : null; if (!x) return null;
      const d = x.getImageData(0, 0, cv2.width, cv2.height).data;
      let s = 0, n = 0, violet = 0, thin = 0;
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3]; if (a > 200) { s += L(d[i], d[i + 1], d[i + 2]); n++; }
        else if (a > 8 && a < 128) { thin++; if (d[i + 2] > d[i + 1] + 20 && d[i] > d[i + 1]) violet++; }
      }
      return { lum: +(s / Math.max(1, n)).toFixed(1), violet: +(violet / Math.max(1, thin)).toFixed(3) };
    };
    mediaFetch('grassMeadow', true);
    for (let i = 0; i < 100 && !(MEDIA_IMG.grassMeadow && MEDIA_IMG.grassMeadow.naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
    out.grass = { A3: card('A3'), A2: card('A2') };
    // I2: the gate's own boulder is matted off — transparent where 03 has its boulder, the ring kept (03 px samples)
    const g = MEDIA_RAW.lairGate, k = g.naturalWidth / 1254, q = document.createElement('canvas');
    q.width = g.naturalWidth; q.height = g.naturalHeight; const qx = q.getContext('2d'); qx.drawImage(g, 0, 0);
    const al = (x, y) => qx.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data[3];
    out.matte = { boulder: [[120, 600], [600, 60], [1200, 700], [200, 300]].map(([x, y]) => al(x, y)),
      ring: [[372, 640], [680, 215], [1060, 640], [700, 1120]].map(([x, y]) => al(x, y)) };
    // I3: the near jamb is the pillar's inner face only (it cut off the lion standing beside the steps)
    const seen = []; const D0 = CanvasRenderingContext2D.prototype.drawImage, LIT = lairGateImg();
    CanvasRenderingContext2D.prototype.drawImage = function (im, ...a) { if (im === LIT && a.length === 8) seen.push([Math.round(a[0] / LIT.width * 1254), this.filter]); return D0.call(this, im, ...a); };
    // I4: and it darkens with the room at the end of the walk in (it stood lit over the black)
    __fresh({ bossGlitch: 1, sageTame_A4: 1, 'rw_A4>A14': 1 }); loadRoom('A4'); __clear(); G.state = 'PLAY';
    const gx = gateWorldX(GATE_STORY.A4); __stand(gx);
    keysP.ArrowUp = 1; let T = performance.now(); let started = false;
    const dims = [];
    for (let i = 0; i < 400 && G.roomId === 'A4'; i++) {
      T += 1000 / 60; seen.length = 0; mainLoop(T); keysP.ArrowUp = 0; player.iT = 99; __clear();
      if (G.gateWalk) { started = true; const kk = G.gateWalk.align >= 1 ? G.gateWalk.t / gateWalkDur(G.gateWalk) : 0;
        if (seen.length) dims.push([+kk.toFixed(2), seen[0][1], seen[0][0]]); }
    }
    CanvasRenderingContext2D.prototype.drawImage = D0;
    out.walk = { started, room: G.roomId, from: Math.min.apply(null, dims.map(d => d[2]).concat([9999])), late: dims.filter(d => d[0] > 0.9).map(d => d[1]).slice(-2), tail: dims.slice(-4).map(d => d[0] + ":" + d[1]) };
    // I5: the purified lion, walking to his stop at the door, is whole in the frame when he roars
    __fresh({ bossGlitch: 1, sageTame_A4: 1 }); loadRoom('A4'); __clear(); G.state = 'PLAY';
    __stand(gateWorldX(GATE_STORY.A4) - 420);
    for (let i = 0; i < 1200 && !(G.ringWake && G.ringWake.roared); i++) { T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
    const bo = G.boss, z = cam.zoom || 1, sx = camSX();
    out.frame = bo && G.ringWake ? { atStop: !!G.ringWake.atStop, b: [Math.round(bo.x), Math.round(bo.x + bo.w)], view: [Math.round(sx + 480 * (1 - 1 / z)), Math.round(sx + 960 - 480 * (1 - 1 / z))] } : null;
    // I6: his line is a spoken caption — large, on a solid band — and one page in every tongue
    const L0 = LANG; out.line = {};
    for (const lg of ['en', 'ar', 'tr', 'zh', 'ru']) {
      LANG = lg; G.sceneCaps = null; storyToast(t('nf_lair_line'));
      const cr = (G.sceneCaps || [])[0];
      out.line[lg] = cr ? { px: cr.st && cr.st.px, band: cr.st && cr.st.band, pages: cr.pages.length, lines: cr.pages[0].length } : null;
    }
    LANG = L0; G.sceneCaps = null;
    return out;
  });
  check('I1 A3\'s grass is graded into the gloom (luminance 65..100, 06\'s dark side 81; the meadow card 152) with no violet roots; A2 keeps the meadow\'s',
    I.grass.A3 && I.grass.A3.lum >= 65 && I.grass.A3.lum <= 100 && I.grass.A3.violet < 0.02 && I.grass.A2 && I.grass.A2.lum > 120, JSON.stringify(I.grass));
  check('I2 the gate is cut into his rock: 03\'s boulder is matted off (transparent) and its ring, boxes and steps kept',
    I.matte.boulder.every(a => a === 0) && I.matte.ring.every(a => a > 200), JSON.stringify(I.matte));
  check('I3 the near jamb is only the pillar\'s inner face (from 03 px 414), so nothing standing beside the steps is cut',
    I.walk.started && I.walk.from >= 414 && I.walk.from < 9999, JSON.stringify(I.walk));
  check('I4 ...and it darkens with the room at the end of the walk in', I.walk.late.length > 0 && I.walk.late.every(f => /brightness\(0\.[0-4]/.test(f)), JSON.stringify(I.walk.tail));
  check('I5 the purified lion is whole in the frame when he roars at his stop by the door (his drawn body, 160 px either side of his middle)',
    I.frame && I.frame.atStop && (I.frame.b[0] + I.frame.b[1]) / 2 - 160 >= I.frame.view[0] && (I.frame.b[0] + I.frame.b[1]) / 2 + 160 <= I.frame.view[1], JSON.stringify(I.frame));
  check('I6 his line is a spoken caption (31 px, a 0.9 band), one page in all five tongues',
    ['en', 'ar', 'tr', 'zh', 'ru'].every(l => I.line[l] && I.line[l].px >= 31 && I.line[l].band >= 0.85 && I.line[l].pages === 1), JSON.stringify(I.line));

  // ---- K. AFTER HIS PURIFICATION, ONE LINE AT A TIME (owner, 2026-12-06: a pile of reward lines on the screen at once;
  // the ledger: "minimize all the text that we see") ------------------------------------------------------------------
  // The real fight is woken and fought until his line has gone, then the blow that ends it opens the purification; the
  // film is let run out, every card is read and closed, and every drawn frame after is measured until the last word is
  // gone: never two notices on screen together, none over a card or beside the world's readout, the readout never
  // drawn under a card, and the lines said are few: his purification, the trophy, the claw — not the door twice over
  // (the goal line names it).
  const K = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(14 * TILE);
    let T = performance.now();
    const step = () => { G.toastDrawn = []; G.capDrawn = []; T += 1000 / 60; mainLoop(T); player.iT = 99; };
    for (let i = 0; i < 60 * 14 && !(G.boss && G.boss.st === 'idle'); i++) step();
    for (let i = 0; i < 60 * 6; i++) step();
    const out = { capsAtBlow: (G.sceneCaps || []).length, frames: 0, multi: 0, overCard: 0, withReadout: 0, readoutUnderCard: 0, overCap: 0, lines: [], cards: [], done: false };
    const F0 = window.ftxt;
    window.ftxt = function (s) { if (G.brDelta && s === G.brDelta.id && G.state !== 'PLAY') out.readoutUnderCard++; return F0.apply(this, arguments); };
    const bo = G.boss; bo.hp = 0; purificationBegin(bo);
    const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    for (let i = 0; i < 60 * 60; i++) {
      if (G.purification && G.purification.phase === 'hold') { G.purification.armed = true; purificationPointer = true; }
      if (G.state === 'CUT' && G.cut) { G.cut.ran = true; endPurifyCut(); }
      if (G.state === 'DIALOG' && G.dialog && G.dialog._age > 1.2) { const d = G.dialog; out.cards.push(dlgLineText(d)); revealSkip(dlgReveal(d)); dialogAdvance(d); }
      step(); out.frames++;
      const D = G.toastDrawn || [];
      if (D.length > 1) out.multi++;
      if (D.length && G.state !== 'PLAY') out.overCard++;
      if (D.length && G.brDelta && G.state === 'PLAY') out.withReadout++;
      for (const r of D) { if (!out.lines.includes(r.text)) out.lines.push(r.text); for (const cp of (G.capDrawn || [])) if (hit(r, cp)) out.overCap++; }
      if (i > 300 && G.state === 'PLAY' && !G.toasts.length && !(G.noticeQ || []).length && !G.brDelta && !G.dialog && !OVERLAY_Q.length && !G.spoilQ && !G.cut && !G.purification) { out.done = true; break; }
    }
    window.ftxt = F0;
    out.want = { pure: t('pure_beast'), trophy: t('rl_fang') + ' — ' + t('rl_fangd'), claw: grapIntroText(), cave: t('cave_open'), door: t('conduits_open') };
    out.lesson = G.lesson && G.lesson.id;
    return out;
  });
  check('K1 after his purification every word is read and gone, and never two notices on screen at once (every drawn frame)',
    K.done && K.multi === 0 && K.lines.length >= 1, JSON.stringify({ done: K.done, frames: K.frames, multi: K.multi, lines: K.lines }));
  check('K2 ...no notice drawn over a card, beside the world\'s readout, or across a spoken line; the readout never drawn under a card',
    K.overCard === 0 && K.withReadout === 0 && K.overCap === 0 && K.readoutUnderCard === 0, JSON.stringify({ overCard: K.overCard, withReadout: K.withReadout, overCap: K.overCap, readoutUnderCard: K.readoutUnderCard }));
  check('K3 ...few lines: his purification and what he gave (at most three, each said once), never the door twice over (the goal line names it)',
    K.lines.length <= 3 && K.lines.includes(K.want.pure) && K.lines.includes(K.want.trophy) && !K.lines.includes(K.want.cave) && !K.lines.includes(K.want.door),
    JSON.stringify({ lines: K.lines, cards: K.cards }));

  // ---- L. THE DASH JETS CHIP STAYS IN ITS ROOM (owner, 2026-12-06: it kept showing after she left into the tunnel) ----
  // Given in the lair and not yet done, it is drawn there; it is not drawn over her walk through the door, and on the
  // other side the lesson is gone. Done in its room, it ticks and goes, as before.
  const L = await p.evaluate(() => {
    const out = { inRoom: 0, walk: 0, after: 0, room: null, lessonAfter: null, walked: false, done: null };
    const chips = [];
    const TC = window.tutCard;
    window.tutCard = function (x, y, hand, label) { if (label === t('m_dash')) chips.push(1); return TC.apply(this, arguments); };
    const run = (more, fn) => { __fresh(more); loadRoom('A4'); __clear(); G.state = 'PLAY'; G.save.abil = G.save.abil || {}; G.save.abil.dash = 1; G.save.flags.les_dash = 0; G.brDelta = null; fn(); };
    run({ bossGlitch: 1, sageTame_A4: 1, 'rw_A4>A14': 1 }, () => {
      const gx = gateWorldX(GATE_STORY.A4); __stand(gx);
      lessonStart('dash');
      let T = performance.now();
      for (let i = 0; i < 20; i++) { chips.length = 0; T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; out.inRoom += chips.length ? 1 : 0; }
      keysP.ArrowUp = 1;
      for (let i = 0; i < 600 && G.roomId === 'A4'; i++) {
        chips.length = 0; T += 1000 / 60; mainLoop(T); keysP.ArrowUp = 0; __clear(); player.iT = 99;
        if (G.gateWalk) { out.walked = true; out.walk += chips.length ? 1 : 0; }
      }
      out.room = G.roomId;
      for (let i = 0; i < 60; i++) { chips.length = 0; T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; out.after += chips.length ? 1 : 0; }
      out.lessonAfter = G.lesson && G.lesson.id;
    });
    // done in its room: it ticks and goes
    run({ bossGlitch: 1, sageTame_A4: 1, 'rw_A4>A14': 1 }, () => {
      __stand(10 * TILE); lessonStart('dash');
      let T = performance.now();
      for (let i = 0; i < 30; i++) { T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
      for (let i = 0; i < 120 && G.lesson; i++) { player.dashT = 0.2; T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
      out.done = { lesson: G.lesson && G.lesson.id, flag: !!G.save.flags.les_dash };
    });
    window.tutCard = TC;
    return out;
  });
  check('L1 the Dash Jets chip is drawn in the lair where it was given', L.inRoom > 0, JSON.stringify(L));
  check('L2 ...not over her walk through the door into the tunnel, and gone on the other side (no chip, no lesson)',
    L.walked && L.walk === 0 && L.room !== 'A4' && L.after === 0 && !L.lessonAfter, JSON.stringify(L));
  check('L3 ...and done in its room, it ticks and goes, remembered', L.done && !L.done.lesson && L.done.flag, JSON.stringify(L.done));

  // ---- M. "HOLD TO REPAIR" NEVER ON HIS LINE (owner, 2026-12-06: the repair prompt was printed across "I've been
  // waiting for you.") ----------------------------------------------------------------------------------------------
  // She enters hurt and charged; the prompt is raised on the very frame his line appears. Every drawn frame: the
  // prompt's plate and the line's band never intersect; the prompt is shown, whole, once the line has gone.
  const M = await p.evaluate(() => {
    __fresh(); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(14 * TILE);
    G.healToasted = true;
    const out = { capFrames: 0, both: 0, over: 0, shownAfter: false, raised: false, text: ctlFill(t('heal_hint')) };
    const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    let T = performance.now();
    for (let i = 0; i < 60 * 20; i++) {
      G.toastDrawn = []; G.capDrawn = [];
      T += 1000 / 60; mainLoop(T); player.iT = 99;
      if (!out.raised && (G.sceneCaps || []).length) { out.raised = true; G.toasts = []; G.healToasted = false; player.cores = 2; player.volts = player.voltMax(); }
      const D = G.toastDrawn || [], C = G.capDrawn || [];
      if (C.length) out.capFrames++;
      if (C.length && D.length) out.both++;
      for (const r of D) for (const cp of C) if (hit(r, cp)) out.over++;
      if (out.raised && !C.length && D.some(r => r.text === out.text)) { out.shownAfter = true; break; }
    }
    return out;
  });
  check('M1 the repair prompt and his line never overlap: their drawn boxes do not intersect on any frame', M.raised && M.capFrames > 0 && M.over === 0, JSON.stringify(M));
  check('M2 ...the prompt waits for the line and is shown whole once it has gone', M.shownAfter && M.both === 0, JSON.stringify(M));

  // ---- J. THE WIDE PLATE (the owner's GPT art, 2026-12-05: "the wider backdrop: no mirroring, no second sun or cart
  // wheel") ---------------------------------------------------------------------------------------------------------
  // At both ends of the room, in the fight's frame and after it, on the phone (844x390) and at the widest view (16:9):
  // the painting covers the view (nothing uncovered west, east or above), it is drawn once per pass at its own place,
  // never mirrored; at the west limit one sun is on screen (counted on the frame) and the one cart wheel (its painted
  // place inside the view, the painting drawn once).
  const J = {};
  for (const [vw, vh, tag] of [[844, 390, 'phone'], [960, 540, '16:9']]) {
    await p.setViewportSize({ width: vw, height: vh });
    await p.evaluate(() => { window.dispatchEvent(new Event('resize')); });
    J[tag] = await p.evaluate(() => {
      const out = [];
      for (const [state, more] of [['fight', {}], ['calm', { bossGlitch: 1, sageTame_A4: 1, 'rw_A4>A14': 1 }]]) {
        __fresh(more); loadRoom('A4'); __clear(); G.state = 'PLAY'; __stand(4 * TILE);
        let T = performance.now();
        if (state === 'fight') for (let i = 0; i < 1500 && !(G.boss && G.boss.st === 'idle' && !(G.boss.lair && G.boss.lair.on)); i++) { T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
        if (G.boss) G.boss.update = function () {};
        for (const [end, x] of [['west', 10], ['east', gateWorldX(GATE_STORY.A4) + 90]]) {
          for (let i = 0; i < 150; i++) { __stand(x); T += 1000 / 60; mainLoop(T); __clear(); player.iT = 99; }
          const R = lairPlateRect(), k = (WORLD_VIEW.k || 1) * worldZoom(), sx = camSX(), sy = camSY();   // (the view: the world zoom and the world view's scale about the frame's centre)
          const L = sx + 480 - 480 / k, Rr = sx + 480 + 480 / k, Tp = sy + 270 - 270 / k;
          // every draw of the painting in one frame: its rect and its transform
          const draws = []; const D0 = CanvasRenderingContext2D.prototype.drawImage;
          CanvasRenderingContext2D.prototype.drawImage = function (im, ...a) {
            if (a.length === 4 && Math.abs(a[2] - R.w) < 1 && Math.abs(a[3] - R.h) < 1) { const m = this.getTransform(); draws.push([Math.round(a[0] - R.x), Math.round(a[1] - R.y), m.a > 0 && m.d > 0]); }
            return D0.call(this, im, ...a);
          };
          T += 1000 / 60; mainLoop(T); __clear();
          CanvasRenderingContext2D.prototype.drawImage = D0;
          // (the added sky strip — the owner's 35 rows over the 01 painting, with streaks and blue blocks from its extension —
          // is never in view: the frame's top at or under the 01 painting's own top, its foot on the painting)
          const Bt = sy + 270 + 270 / k, top01 = lairW(0, 0)[1];
          const row = { state, end, west: +Math.max(0, R.x - L).toFixed(1), east: +Math.max(0, Rr - (R.x + R.w)).toFixed(1), top: +Math.max(0, R.y - Tp).toFixed(1),
            intoStrip: +Math.max(0, top01 - Tp).toFixed(1), below: +Math.max(0, Bt - (R.y + R.h)).toFixed(1),
            draws: draws.length, mirrored: draws.filter(d => !d[2] || d[0] !== 0 || d[1] !== 0).length };
          if (end === 'west') {
            // the sun: warm pale blobs in the sky (the painting's own sun, its colour as the game grades it)
            G.toasts = []; draw(T);
            const x2 = cv.getContext('2d'); x2.save(); x2.setTransform(1, 0, 0, 1, 0, 0);
            const W2 = cv.width, H2 = Math.round(cv.height * 0.62), d = x2.getImageData(0, 0, W2, H2).data; x2.restore();
            const S = 2, gw = Math.ceil(W2 / S), gh = Math.ceil(H2 / S), m = new Uint8Array(gw * gh);
            for (let y = 0; y < gh; y++) for (let xx = 0; xx < gw; xx++) { const i = ((y * S) * W2 + xx * S) * 4, r = d[i], g = d[i + 1], b = d[i + 2]; m[y * gw + xx] = r > 185 && g > 0.92 * r && b > 115 && b < g - 25 ? 1 : 0; }
            const seen = new Uint8Array(gw * gh), blobs = [];
            for (let i0 = 0; i0 < m.length; i0++) if (m[i0] && !seen[i0]) {
              let n = 0; const st = [i0]; seen[i0] = 1;
              while (st.length) { const i = st.pop(); n++; const y = (i / gw) | 0, xx = i % gw; for (const j of [i - 1, i + 1, i - gw, i + gw]) if (j >= 0 && j < m.length && m[j] && !seen[j] && Math.abs((j % gw) - xx) <= 1) { seen[j] = 1; st.push(j); } }
              if (n * S * S >= 600 * (W2 / 1132) * (W2 / 1132)) blobs.push(n * S * S);
            }
            row.suns = blobs.length;
            // the cart wheel: its painted place (01 px 91, 834) is in the view
            const [wx, wy] = lairW(91, 834);
            row.wheelIn = wx > L && wx < Rr && wy > Tp;
          }
          out.push(row);
        }
      }
      return out;
    });
  }
  await p.setViewportSize({ width: 844, height: 390 });
  await p.evaluate(() => { window.dispatchEvent(new Event('resize')); });
  const Jall = J.phone.concat(J['16:9']);
  check('J1 the wide painting covers the view at both camera limits, in the fight\'s frame and after it, at 844x390 and 16:9: nothing uncovered west, east or above',
    Jall.length === 8 && Jall.every(r => r.west === 0 && r.east === 0 && r.top === 0), JSON.stringify(J));
  check('J4 the added sky strip (streaks and blue blocks along its top) is never in view: the frame\'s top at or under the 01 painting\'s top, its foot on the painting',
    Jall.every(r => r.intoStrip === 0 && r.below === 0), JSON.stringify(Jall.map(r => r.state + '/' + r.end + ' strip ' + r.intoStrip + ' below ' + r.below)));
  check('J2 ...drawn at its own place, never mirrored and never a second copy (each pass draws it once, with a positive transform)',
    Jall.every(r => r.draws >= 1 && r.draws <= 2 && r.mirrored === 0), JSON.stringify(Jall.map(r => r.draws + '/' + r.mirrored)));
  check('J3 at the west limit there is ONE sun on screen and the ONE cart wheel in view', Jall.filter(r => r.end === 'west').every(r => r.suns === 1 && r.wheelIn),
    JSON.stringify(Jall.filter(r => r.end === 'west').map(r => ({ state: r.state, suns: r.suns, wheel: r.wheelIn }))));

  check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — he wakes on his rock, lands on her ground and fights; the door is under the same rock');
})().catch(e => { console.error(e); process.exit(1); });
