// THE WAKING, MEASURED.
//
// The game used to begin on the meadow floor with a machine already walking at
// her, which meant the first thing a player did after "she wakes up" was learn
// to punch. The opening is playable now and it is two rooms long — the cradle
// that lets her go, and the road to the city gates — and the whole point of it
// is an ORDER: walk, then jump, then arrive, and only then meet anything.
//
// Order is exactly the sort of thing that rots silently. A step whose `done()`
// can fire in the wrong room, an exit wired the wrong way, a save that still
// starts on the old floor, a hold that never releases and leaves the player
// looking at a game that will not accept input — none of those throw, and all
// of them ship. So:
//
//   the run STARTS in the cradle room, not on the meadow;
//   the chain W1 -> W2 -> A0 is walkable in that direction and back;
//   nothing that can hurt her exists in either room;
//   the cradle holds her controls, and then gives them back;
//   the lesson order is move -> out -> jump -> gate -> and only then a machine;
//   and no verb can be completed in a room that cannot teach it.
//
//   node tests/opening.cjs
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:8220/index.html');
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 20000 });

  const fails = [];
  const check = (name, ok, detail) => {
    console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (detail == null ? '' : '  ' + detail));
    if (!ok) fails.push(name + (detail == null ? '' : ' — ' + detail));
  };
  console.log('── opening — she wakes, she walks, she arrives, and only then does anything move');

  // ---- 1. THE SHAPE OF THE WALK ------------------------------------------
  const shape = await page.evaluate(() => {
    const sv = newSave(1);
    const chain = ['W1', 'W2', 'A0'];
    const missing = chain.filter(id => !ROOMS[id]);
    // W1 <-> W2 is an ordinary walk both ways. W2 -> A0 is NOT: the only way
    // into the city is UP at the gates (gateEnter), and the gates close behind
    // her — a right-hand side exit here is exactly the bug that let a player
    // side-scroll past the gates without ever entering them.
    const fwd = [(ROOMS.W1.exits || {}).R === 'W2', !!GATE_ROOM.W2 && GATE_ROOM.W2.to === 'A0'];
    const back = [(ROOMS.W2.exits || {}).L === 'W1', (ROOMS.W2.exits || {}).R === undefined];
    // nothing in either waking room may be able to touch her
    const HOSTILE = ['crawler', 'guard', 'flier', 'turret', 'hopper', 'blob', 'surge', 'kiln', 'rime', 'snare', 'boss', 'saw'];
    const danger = {};
    for (const id of ['W1', 'W2'])
      danger[id] = (ROOMS[id].ents || []).filter(e => HOSTILE.indexOf(e[0]) >= 0).map(e => e[0]);
    // ...and no spikes underfoot either
    const spikes = {};
    for (const id of ['W1', 'W2']) {
      const g = buildRoom(id);
      spikes[id] = g.some(row => row.indexOf('^') >= 0);
    }
    return { missing, fwd, back, danger, spikes,
             start: sv.bench && sv.bench.room,
             onMap: chain.every(id => !!MAPPOS[id]) };
  });
  check('both waking rooms exist', !shape.missing.length, shape.missing.join(',') || 'W1, W2');
  check('the run STARTS in the cradle, not on the meadow',
    shape.start === 'W1', 'newSave starts at ' + shape.start);
  check('W1 walks to W2, and the GATES are the only way into the city',
    shape.fwd.every(Boolean), JSON.stringify(shape.fwd));
  check('...she can walk back to the cradle, and there is NO side door past the gates',
    shape.back.every(Boolean), JSON.stringify(shape.back));
  check('both rooms are on the map', shape.onMap);
  check('nothing in either room can hurt her',
    !shape.danger.W1.length && !shape.danger.W2.length,
    'W1 [' + shape.danger.W1 + '] W2 [' + shape.danger.W2 + ']');
  check('...and neither floor has spikes in it',
    !shape.spikes.W1 && !shape.spikes.W2);

  // ---- 2. THE HOLD, AND THE RELEASE --------------------------------------
  // A release the player can walk out of halfway through is a loading screen
  // with a picture on it. A release that never ends is a soft lock, and the
  // second is far worse than the first — so both ends are measured.
  // (the waking room's own pictures first, as a real page has them while the title is up: the scene holds its black
  // until they are in — js/wakeroom.js WR_NEED — and this loop steps faster than any picture can land)
  await page.evaluate(() => { if (typeof WR_NEED !== 'undefined') for (const k of WR_NEED) mediaFetch(k, 1); });
  await page.waitForFunction(() => typeof WR_NEED === 'undefined' || WR_NEED.every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth), null, { timeout: 30000, polling: 250 });
  const wake = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99;
    startGame(sv); loadRoom('W1');
    await new Promise(r => requestAnimationFrame(r));
    const started = !!G.wake;
    // NO WAKE PAGES (owner, 2026-11-19: "When there is a video no need for
    // comic"): the opening film's last shot is her waking, so nothing holds
    // the waking for pages any more
    const pagesFirst = !(G.wake && G.wake.pend);
    if (G.panels) panelsEnd();
    if (G.wake) G.wake.pend = false;
    // she is holding right through the whole thing
    keys.ArrowRight = 1;
    const x0 = player.x;
    let moved = 0;
    for (let f = 0; f < 30; f++) { player.update(1 / 60); updateWake(1 / 60); }
    moved = Math.abs(player.x - x0);
    // ...and it ends — once she is up and unplugged: the card asks for the interact key twice
    // (js/wakeroom.js), and the player presses it when asked, as a player does
    for (let f = 0; f < 60 * 16 && G.wake; f++) {
      if (typeof wrAsk === 'function' && wrAsk() && G.wake.asked !== G.wake.ph) { keysP.KeyE = 1; G.wake.asked = G.wake.ph; }
      player.update(1 / 60); updateWake(1 / 60); keysP.KeyE = 0;
    }
    const stillHeld = !!G.wake;
    const x1 = player.x;
    for (let f = 0; f < 30; f++) player.update(1 / 60);
    const movedAfter = Math.abs(player.x - x1);
    keys.ArrowRight = 0;
    return { started, pagesFirst, moved, stillHeld, movedAfter, flag: !!(G.save.flags && G.save.flags.woke) };
  });
  check('the cradle takes hold of her when she arrives', wake.started);
  check('...and no comic holds it: the opening film already showed her waking', wake.pagesFirst);
  check('...and she cannot walk out of the release',
    wake.moved < 1, wake.moved.toFixed(2) + ' px');
  check('...it ENDS, and gives her back',
    !wake.stillHeld && wake.movedAfter > 20,
    'held ' + wake.stillHeld + ', then moved ' + wake.movedAfter.toFixed(0) + ' px');
  check('...and it happens exactly once per save', wake.flag);

  // ---- 3. THE ORDER ------------------------------------------------------
  const order = await page.evaluate(() => {
    const ids = TUT_STEPS.map(s => s.id);
    return { ids, rooms: TUT_ROOMS, last: TUT_LAST };
  });
  console.log('\n    lesson order: ' + order.ids.join(' -> ') + '\n');
  // (owner, 2026-10-09) ...and past the gates the first thing is Ratchet's
  // booth: the machine on the waking floor is met only after the Volt Pack.
  // (owner, 2026-11-14, after the hook review) ...and now the first fight is on
  // the road, BEFORE the gates and before anyone speaks; the winch is struck —
  // and bites — before the Volt Pack is offered, so the pack is bought for a
  // reason, and the heal mends a real wound.
  const want = ['move', 'out', 'jump', 'claw', 'gate', 'booth'];
  const at = id => order.ids.indexOf(id);
  check('the verbs come in the right order: a fight before the gates, the winch before the pack, the heal after it',
    JSON.stringify(order.ids.slice(0, 6)) === JSON.stringify(want)
      && at('pod') < at('atk') && at('atk') < at('pack') && at('pack') < at('heal') && at('heal') < at('burst'),
    order.ids.join(' -> '));
  check('the lesson knows all three of its rooms',
    order.rooms.W1 === 0 && order.rooms.W2 === 1 && order.rooms.A0 === 2,
    JSON.stringify(order.rooms));

  // NO VERB MAY BE COMPLETED IN A ROOM THAT CANNOT TEACH IT. This is the one
  // that would have shipped: `kill` completes when no enemy is alive, and the
  // two waking rooms have no enemies at all — so without the room gates in
  // front of it, walking into W1 would tick the kill lesson off instantly and
  // the player would never be taught to swing.
  const gate = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99;
    startGame(sv); loadRoom('W1');
    await new Promise(r => requestAnimationFrame(r));
    if (G.wake) G.wake = null;                 // past the release
    G.tut = { i: 0, t: 0, hold: 0, doneT: 0 };
    // stand still in W1 for five seconds and see how far the lesson gets on
    // its own. It must stop dead at the step that needs the next room.
    for (let f = 0; f < 60 * 5; f++) { player.vx = 0; updateTutor(1 / 60); }
    return { i: G.tut ? G.tut.i : -1, id: G.tut ? TUT_STEPS[G.tut.i].id : 'gone' };
  });
  check('standing still in the cradle room cannot skip the lesson',
    gate.id === 'move' || gate.id === 'out', 'stalled at ' + gate.id);

  // ---- 4. THE PROPS ------------------------------------------------------
  const props = await page.evaluate(async () => {
    // (the Cradle she wakes in is js/wakeroom.js's, in the cast's plane: 2026-12-02)
    const keys = ['wrCradleDark', 'wrCradleFull', 'gateCity'];
    const out = [];
    for (const k of keys) {
      const src = MEDIA_SRC.images[k];
      if (!src) { out.push({ k, err: 'not in the manifest' }); continue; }
      const im = new Image();
      const ok = await new Promise(r => { im.onload = () => r(1); im.onerror = () => r(0); im.src = src; });
      out.push({ k, ok: !!ok, w: im.naturalWidth });
    }
    // W1's cradle is a PROP standing in the room; W2's gates are the room's own
    // BACKDROP. Two different jobs, checked as two different things — a
    // full-frame painting drawn as a prop is the rectangle-with-a-seam bug.
    return { out, placed: { W1: typeof wrDrawMid === 'function' && !ROOM_PROP.W1, W2: ROOM_VISTA.W2 === 'gateCity' } };
  });
  const bad = props.out.filter(o => o.err || !o.ok);
  check('the cradle and the gates exist and decode', !bad.length,
    bad.map(o => o.k + ' ' + (o.err || 'failed')).join(', '));
  check('...the cradle stands in its room and the gates ARE their room\'s horizon',
    props.placed.W1 && props.placed.W2, JSON.stringify(props.placed));

  // ---- 5. AND THE WALK ITSELF --------------------------------------------
  // Driven, not asserted from the room table: hold right and see whether the
  // player actually arrives on the meadow. A step she cannot clear or a gap
  // she falls into forever is invisible to every check above.
  const walk = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99;
    startGame(sv); loadRoom('W1');
    await new Promise(r => requestAnimationFrame(r));
    G.wake = null;
    const seen = ['W1'];
    let pressed = false;
    for (let f = 0; f < 60 * 45 && G.roomId !== 'A0'; f++) {
      keys.ArrowRight = 1;
      // at the gates, she does what the chip says: press UP
      if (!pressed && G.roomId === 'W2' && player.on && typeof gateHere === 'function' && gateHere()) {
        keys.ArrowRight = 0; pressed = gateEnter();
      }
      // HOLD the jump, do not tap it. Her jump is variable-height: a one-frame
      // press is a hop of about thirty pixels, which is a hair under the step
      // she is being taught on — so a tapping harness walks into a one-tile
      // block forever and reports the room as broken when it is not. A player
      // presses for a tenth of a second; so does this.
      //
      // ...BUT NOT ACROSS THE GATES. Pressing UP needs her on the ground inside
      // ~90px of the gap, and a jump arc is far longer than this 26-frame
      // cadence — so whether she was GROUNDED during the thirty-odd frames she
      // spends in that window came down to phase alignment, which drifts with
      // how much the one rAF above let settle. Instrumented under load: she ran
      // clean past the gap and stood at x=1800 against W2's far wall for the
      // remaining forty seconds, 840px beyond a gate at 960. A player stops
      // hopping when she reaches the doors; so does this.
      const gateNear = G.roomId === 'W2' && typeof gateWorldX === 'function'
        && Math.abs(player.x + player.w / 2 - gateWorldX(gateDoorsAll('W2')[0])) < 160;
      const phase = f % 26;
      if (!gateNear && phase < 10) { keys.KeyZ = 1; if (phase === 0) keysP.KeyZ = 1; }
      else { keys.KeyZ = 0; keysP.KeyZ = 0; }
      // ...and coming down at the doors she lets go of right until her feet are on the ground there, as
      // a player does: which hop happened to carry her over the gap was the same phase luck (the walk
      // through the wake room, 2026-12-02, shifted the phase and she flew past the doors in the air)
      if (gateNear && !player.on) keys.ArrowRight = 0;
      update(1 / 60);
      if (seen[seen.length - 1] !== G.roomId) seen.push(G.roomId);
    }
    keys.ArrowRight = 0; keys.KeyZ = 0; keysP.KeyZ = 0;
    return { seen, end: G.roomId, dead: player.dead };
  });
  check('the walk arrives: right to the gates, UP through them',
    walk.end === 'A0' && !walk.dead, walk.seen.join(' -> ') + (walk.dead ? ' (died)' : ''));

  // ---- 6. THE GATES ARE A DOOR, NOT A PICTURE ----------------------------
  const doorway = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.flags.tut = 1; sv.flags.woke = 1;
    startGame(sv); loadRoom('W2');
    await new Promise(r => requestAnimationFrame(r));
    // the backdrop, not a prop: a full-frame painting drawn in-world is a
    // rectangle with a seam down the room, which is what it was
    const asBackdrop = ROOM_VISTA.W2 === 'gateCity' && !ROOM_PROP.W2;
    // pressing UP anywhere else must NOT open them
    player.x = 200; player.y = 444; player.on = true;
    const farAway = !gateEnter();
    // ...and at the gates it must — read the spot from the table, not a
    // hardcoded fraction that goes stale when the gate moves
    player.x = G.roomDef.w * TILE * GATE_ROOM.W2.at - 12;
    const opened = gateEnter();
    let drewBack = false;
    // SHE TURNS HER BACK. The old check only asked whether the shot had been
    // running for a fifth of a second, which is not a claim about anything —
    // and underneath it the unarmed path was drawing her SIDE view scaled down,
    // reported by the owner as "going in background looks fake". So measure the
    // plate: every frame of the walk must draw one of her four back plates, and
    // an unarmed run must reach for the BARE pair (no sword she does not own).
    const keys = {};
    let sideFrames = 0;
    // The loop below is synchronous, so nothing in it ever yields to the event
    // loop and no <img> can finish loading inside it. The game gets frames; this
    // has to ask for them. Bounded, and its own assertion: if her back never
    // decodes here it never decodes anywhere.
    let backWait = 0;
    while (!gateBackReady() && backWait++ < 180) {
      await new Promise(r => requestAnimationFrame(r));
    }
    const backDecoded = gateBackReady();
    // 340 sim-frames covers the plate hold (<=0.75s) plus the run in (GATE_WALK)
    for (let f = 0; f < 340 && G.gateWalk; f++) {
      if (G.gateWalk.t > 0.2) {
        drewBack = true;
        drawGateWalk();
        if (G.gateBackKey) keys[G.gateBackKey] = 1; else sideFrames++;
      }
      update(1 / 60);
    }
    return { asBackdrop, farAway, opened, drewBack, end: G.roomId, x: Math.round(player.x),
      keys: Object.keys(keys).sort(), sideFrames, backDecoded };
  });
  check('the gates are the room\'s backdrop, not a rectangle pasted into it',
    doorway.asBackdrop);
  check('pressing up away from the gates does nothing', doorway.farAway);
  check('pressing up AT the gates walks her in', doorway.opened && doorway.drewBack);
  check('...and she arrives inside the city, not past the far side of it',
    doorway.end === 'A0' && doorway.x < 200, doorway.end + ' at x=' + doorway.x);
  check('her back plates decode', doorway.backDecoded);
  check('she walks away with her BACK to us, never her side view',
    doorway.sideFrames === 0 && doorway.keys.length > 0,
    doorway.keys.join(',') + ' / ' + doorway.sideFrames + ' side frames');
  // heroGateWalk is the authored walk-away and is drawn with nothing on her
  // back, so it is a bare costume by construction; drawGateWalk only reaches for
  // it when she is unarmed. The plate pair remains the armed path and the
  // fallback, so both spellings of "bare" have to pass here.
  check('...and unarmed she wears the BARE back pair, not the sword she lacks',
    doorway.keys.length > 0
      && doorway.keys.every(k => k.indexOf('BareBack') > 0 || k === 'heroGateWalk' || k === 'heroGateRun' || k === 'heroDeparture'),
    doorway.keys.join(','));

  // ---- 7. NOTHING GLIDES -------------------------------------------------
  // The wolves were one still plate on an entity that slides, so they skated
  // with their legs locked. The cycle is driven by ground travelled, which is
  // the only version that cannot moonwalk: a paw plants once per stride of
  // floor at any speed, on any framerate.
  const gait = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.flags.tut = 1; sv.flags.woke = 1;
    startGame(sv); loadRoom('A1');
    await new Promise(r => requestAnimationFrame(r));
    const e = G.enemies.find(x => isWolf(x));
    if (!e) return { err: 'no wolf in A1' };
    const walked = [];
    for (let f = 0; f < 120; f++) { e.x += 4; e.vx = 240; walked.push(wolfPose(e)); }
    const still = [];
    e.vx = 0;
    for (let f = 0; f < 10; f++) still.push(wolfPose(e));
    // ...and at HALF the speed it must take twice as long per step, because the
    // cycle answers to the floor and not to a clock
    const slow = [];
    e.vx = 120;
    for (let f = 0; f < 120; f++) { e.x += 2; slow.push(wolfPose(e)); }
    const flips = (a2) => { let n = 0; for (let i = 1; i < a2.length; i++) if (a2[i] !== a2[i - 1]) n++; return n; };
    return { poses: [...new Set(walked)], flipsFast: flips(walked), flipsSlow: flips(slow),
             still: [...new Set(still)] };
  });
  if (gait.err) check('the wolves walk', false, gait.err);
  else {
    // a fast wolf now RUNS (the gait split, js/wolves.js): runA/runB are real
    // cycling frames — they resolve to the walk plates until §2q's run pair
    // lands, and to the run plates after. Either gait satisfies the intent
    // here, which is "it cycles two frames, it is not one plate sliding".
    check('a moving wolf cycles real gait frames',
      gait.poses.length >= 2 && gait.poses.every(p2 => /^(walk|run)/.test(p2)),
      gait.poses.join(','));
    check('a standing wolf stands still',
      gait.still.length === 1 && gait.still[0] === 'rest', gait.still.join(','));
    check('the gait answers to the FLOOR, not to a clock (half speed = half the steps)',
      gait.flipsSlow > 0 && Math.abs(gait.flipsFast / gait.flipsSlow - 2) < 0.45,
      gait.flipsFast + ' steps fast vs ' + gait.flipsSlow + ' slow');
  }

  if (errs.length) { console.log('  PAGE ERRORS: ' + errs.slice(0, 3).join(' | ')); fails.push('page errors'); }
  await browser.close();
  if (fails.length) { console.log('\nFAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
  console.log('\nOK — she wakes, she is let go, she walks, she arrives, and nothing touched her on the way');
})().catch(e => { console.error(e); process.exit(1); });
