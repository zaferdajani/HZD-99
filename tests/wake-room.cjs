// THE WAKE, PLAYED (owner, 2026-12-02: "start the game with the character being on the chair ... short
// happens, in the wiring that produces the surge in electricity that wakes up the character ... asking the
// player to press a certain key to unplug from the mainframe and then start moving and go out"; 2026-12-03,
// the order: black, a bulb breaks, the surge into the chair, the machine starts and its gauge goes green,
// her eyes open and the black fades into light, she looks round, a key — she stands, the key again — she
// unplugs, she leaves by either edge and comes out of a door in the background of the next screen; the key
// is the picture of the player's own button; "I do not want code drawn. I prefer image generated").
// js/wakeroom.js, js/glyphs.js, docs/WAKE_ROOM.md.
//
// From a fresh save, stepping the real game:
//   A  the game opens in W1, in the dark, with her in the Cradle (her own cells); the five wake panels are
//      gone from the game and no page opens while she wakes
//   B  the beats in order — black, the bulb, the surge, the power, her eyes, the look round, STAND — the
//      bulb's break, the arc and the machine are recordings; the Cradle goes dark -> charging -> green;
//      the screen is black until her eyes open and is the room's own light a second after; her controls
//      are held throughout (right held and jump pressed move her not a pixel); asked within eight seconds
//   C  each question is ONE word beside the PICTURE of her own control: a keyboard key's glyph for the
//      bound key, the pad's own button (a PlayStation pad's Circle, an Xbox pad's B), the phone's tap — and
//      the press works from all three
//   D  STAND gets her down onto her feet on the ground; then UNPLUG, the same way; the plug pops, the
//      Cradle lets its cables hang, she stands there, the save remembers, and the next word is MOVE
//   E  on real keys: her first steps are the unsteady ones, and walking off EITHER edge takes her to the
//      road (W2), out of the door in the background, on all fours and up; then the road's own lessons
//   F  every picture and every recording the scene names is on disk, and its sounds are credited CC0
//
//   node tests/wake-room.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info != null ? '  ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); if (!ok) fails.push(name); };

(async () => {
  // F: the files (no browser)
  const media = fs.readFileSync(path.join(ROOT, 'js/media.js'), 'utf8');
  const named = [...media.matchAll(/^\s*(wr[A-Za-z_]+):\s*'([^']+)'/gm)].map(m => m[2])
    .concat([...media.matchAll(/(wk_[a-z]+):\s*'([^']+)'/g)].map(m => m[2]));
  const missing = named.filter(f => !fs.existsSync(path.join(ROOT, f)));
  check('F  every picture and recording the wake names is on disk', named.length >= 24 && !missing.length, named.length + ' named, missing ' + JSON.stringify(missing));
  for (const n of ['ground_body', 'wall_body', 'fringe']) check('F  ...its own ' + n + ' (assets/world/wake/)', fs.existsSync(path.join(ROOT, 'assets/world/wake', n + '.webp')));
  const credits = fs.readFileSync(path.join(ROOT, 'assets/CREDITS.md'), 'utf8');
  const src = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/source/audio/wake/SOURCES.json'), 'utf8'));
  check('F  ...its recordings are CC0, archived, each credited by its page', src.files.length >= 6
    && src.files.every(f => /zero\/1\.0/.test(f.licence) && credits.includes(f.page) && fs.existsSync(path.join(ROOT, 'assets/source/audio/wake', f.file))),
    src.files.map(f => f.page).filter(p => !credits.includes(p)));
  check('F  ...and the button glyphs are CC0 packs, credited', /Input Prompts/.test(credits) && /Xelu/.test(credits)
    && fs.existsSync(path.join(ROOT, 'assets/source/ui/prompts/kenney/License.txt')));

  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => {
    localStorage.setItem('cb_intro_seen', '1');
    window.requestAnimationFrame = () => 0;
    window.FAKE_PAD = null;
    navigator.getGamepads = () => [window.FAKE_PAD];
  });
  await p.goto(process.env.GAME_URL || 'http://127.0.0.1:8220/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof wrStart === 'function', null, { timeout: 30000, polling: 250 });
  const ART = ['wrSeat', 'wrUnplug', 'wrDown', 'wrSteps', 'wrHatchHer', 'wrCradleDark', 'wrCradleFull', 'wrCradleReleased', 'wrDoorOut', 'wrBulb', 'wrFxBurst', 'wrFxGauge', 'glyph_key_e', 'glyph_ps_1', 'glyph_xb_1', 'glyph_touch_tap'];
  await p.evaluate((A) => { startGame(newSave(1)); for (const k of A) mediaFetch(k, 1); }, ART);
  await p.waitForFunction((A) => A.every(k => MEDIA_IMG[k] && MEDIA_IMG[k].naturalWidth), ART, { timeout: 30000, polling: 250 });

  // ---- A, B: a new game, stepped ----------------------------------------------------------------
  const scene = await p.evaluate(() => {
    const step = (n, f) => { for (let i = 0; i < n; i++) { if (f) f(); update(1 / 60); clearP(); } };
    const said = []; const pb = playBuf; playBuf = function (k) { said.push(k); return pb.apply(this, arguments); };
    startGame(newSave(1));
    const out = { room: G.roomId, wr: !!(G.wake && G.wake.wr), ph0: G.wake && G.wake.ph, state: G.state,
      wakeSeq: typeof panelsSeq === 'function' ? !!panelsSeq('wake') : null, dark0: wrDark() };
    step(8);
    const x0 = player.x, phs = [], crs = [];
    let moved = 0, jumped = false, panels = false, darkAtEyes = null, lightAfter = null;
    for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'unplug?'; i++) {
      step(1, () => { keys.ArrowRight = 1; if (i % 20 === 0) keysP.Space = 1; keys.Space = i % 20 < 4 ? 1 : 0; });
      if (!phs.includes(G.wake.ph)) phs.push(G.wake.ph);
      const cr = wrCradleState(); if (crs[crs.length - 1] !== cr) crs.push(cr);
      moved = Math.max(moved, Math.abs(player.x - x0));
      if (!player.on || player.vy < -10) jumped = true;
      if (G.state === 'PANELS') panels = true;
      if (darkAtEyes == null && G.wake.ph === 'eyes') darkAtEyes = wrDark();
      if (lightAfter == null && G.wake.t > WR.at.light + WR.lit + 0.05) lightAfter = wrDark();
    }
    keys.ArrowRight = 0; keys.Space = 0;
    playBuf = pb;
    Object.assign(out, { phs, crs, moved, jumped, panels, darkAtEyes, lightAfter, said, at: G.wake && G.wake.ph, t: G.wake && +G.wake.t.toFixed(2) });
    draw(performance.now());
    out.drawnAsk = G.heroDrawn; out.card = G.wrCard;
    const s = wrCr(WR.cr.seat); out.seatOverFloor = Math.round(wrFloor(s.x) - s.y);
    return out;
  });
  const asleep = await p.evaluate(() => { startGame(newSave(1)); for (let i = 0; i < 60 * (WR.at.eyes + 0.2); i++) { update(1 / 60); clearP(); } draw(performance.now()); return G.heroDrawn; });
  check('A  a new game opens in the Sleep Storage, in the dark, in the scene', scene.room === 'W1' && scene.wr && scene.ph0 === 'black' && scene.dark0 === 1 && scene.state === 'PLAY', scene);
  check('A  ...her in the Cradle, her eyes coming on in her own cells', /^wake:seat:[0-3]$/.test(asleep), asleep);
  check('A  ...on its seat, above the floor', scene.seatOverFloor > 40, scene.seatOverFloor + ' px');
  check('A  the five wake panels are gone from the game, and no page opens while she wakes', scene.wakeSeq === false && !scene.panels, { seq: scene.wakeSeq, panels: scene.panels });
  check('B  the beats in order: black, the bulb, the surge, the power, her eyes, the look round, UNPLUG (asked in the chair)',
    JSON.stringify(scene.phs) === JSON.stringify(['black', 'bulb', 'surge', 'power', 'eyes', 'look', 'unplug?']), scene.phs);
  check('B  ...heard as recordings: the bulb breaking, the arc, the machine starting, her small sounds',
    ['wk_bulb', 'wk_arc', 'wk_power', 'wk_eyes', 'wk_trill'].every(k => scene.said.includes(k)), scene.said);
  check('B  ...the Cradle dark, then its gauge green', JSON.stringify(scene.crs) === JSON.stringify(['dark', 'full']), scene.crs);
  check('B  ...black until her eyes open, the room\'s own light a second after', scene.darkAtEyes === 1 && scene.lightAfter === 0, { atEyes: scene.darkAtEyes, after: scene.lightAfter });
  check('B  ...asked within eight seconds (no waiting the player out)', scene.at === 'unplug?' && scene.t < 8, scene.t + ' s');
  check('B  her controls held through it: right held and jump pressed move her not a pixel', scene.moved < 0.5 && !scene.jumped, { moved: scene.moved, jumped: scene.jumped });
  check('C  UNPLUG: one word beside the picture of her own key (keyboard: the E key\'s glyph), and the only question asked', scene.card && scene.card.glyph === 'key_e' && scene.card.ask === 'unplug?' && !/\s/.test(scene.card.word.trim()), scene.card);

  // ---- C, D: the keyboard: she unplugs IN THE CHAIR, then gets down by herself (owner, 2026-12-04: "When you say
  // unplug, there are no wires to unplug from. So the correct sequence is to unplug while I'm on the chair, create
  // artwork for hand to go up, or at least to make a sound of unplugging and removing cables, then just get down")
  await p.evaluate(() => { startGame(newSave(1)); for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'unplug?'; i++) { update(1 / 60); clearP(); } });
  const press = async () => { await p.keyboard.down('KeyE'); const r = await p.evaluate(() => { update(1 / 60); clearP(); return G.wake && G.wake.ph; }); await p.keyboard.up('KeyE'); return r; };
  check('C  the KEYBOARD answers UNPLUG (E)', (await press()) === 'pull');
  const pull = await p.evaluate(() => {
    const said = []; const pb = playBuf; playBuf = function (k) { said.push(k); return pb.apply(this, arguments); };
    const seen = [], seat = wrCr(WR.cr.seat); let poppedSeated = null, hand = false, downSeen = [];
    for (let i = 0; i < 60 * 4 && G.wake; i++) {
      update(1 / 60); clearP(); draw(performance.now());
      const d = G.heroDrawn; if (d && !seen.includes(d)) seen.push(d);
      if (G.wake && G.wake.ph === 'pull' && /^wake:unplug:[23]$/.test(d)) hand = true;
      if (poppedSeated == null && wrCradleState() === 'released') poppedSeated = { ph: G.wake && G.wake.ph, dx: Math.round(player.x + player.w / 2 - seat.x) };
      if (G.wake && G.wake.ph === 'down' && d && !downSeen.includes(d)) downSeen.push(d);
    }
    playBuf = pb;
    for (let i = 0; i < 20; i++) { update(1 / 60); clearP(); }
    draw(performance.now());
    return { seen, hand, poppedSeated, downSeen, said, done: !G.wake, woke: !!G.save.flags.woke, unplugged: !!G.save.flags.wrUnplug, cradle: wrCradleState(),
      drawn: G.heroDrawn, step: G.tut && TUT_STEPS[G.tut.i].id, on: player.on, feet: Math.round(player.y + player.h), floor: Math.round(wrFloor(player.x + player.w / 2)) };
  });
  check('D  UNPLUG in the chair: her paw goes up behind her head (her own cells) and the cables come out while she is still seated',
    pull.hand && pull.poppedSeated && pull.poppedSeated.ph === 'pull' && Math.abs(pull.poppedSeated.dx) < 4, pull);
  check('D  ...HEARD: a recorded cable pulled out, the cables rattling free, her mew', ['wk_unplug', 'wk_cables', 'wk_mew'].every(k => pull.said.includes(k)), pull.said);
  check('D  ...the Cradle lets its cables hang', pull.cradle === 'released', pull.cradle);
  // HER OWN CLIMB-DOWN (the owner's GPT sheet, 2026-12-06, wake_down: "standing up very slowly in very minimal frame
  // rates instead of smooth standing from the chair going down"): she sits up, crawls forward over the leg rest and
  // down, and stands — its cells in order, at least twelve of them, none skipped back
  const downCells = pull.downSeen.map(s => (s.match(/^wake:down:(\d+)$/) || [])[1]).filter(Boolean).map(Number);
  check('D  then she gets down by herself, no second question (her own climb-down), onto the ground',
    downCells.length >= 12 && downCells.every((v, i, a) => !i || v > a[i - 1]) && downCells[downCells.length - 1] === 15
    && pull.on && Math.abs(pull.feet - pull.floor) <= 6, { downCells, on: pull.on, feet: pull.feet, floor: pull.floor });
  check('D  ...the scene over and remembered, her standing in her own cell, and the next word is MOVE',
    pull.done && pull.woke && pull.unplugged && pull.drawn === 'wake:stand' && pull.step === 'move', pull);

  // ---- E: out, on real keys, by each edge ----------------------------------------------------------
  const walkOut = async (key) => {
    const drawn = new Set(); let room = null, guard = 0;
    await p.keyboard.down(key);
    while (guard++ < 900) {
      const s = await p.evaluate(() => { update(1 / 60); clearP(); draw(performance.now()); return { room: G.roomId, d: G.heroDrawn, ph: G.wake && G.wake.ph }; });
      if (s.d) drawn.add(String(s.d).replace(/:\d+$/, ''));
      if (s.room === 'W2' && !s.ph) { room = 'W2'; break; }
    }
    await p.keyboard.up(key);
    const end = await p.evaluate(() => { for (let i = 0; i < 60; i++) { update(1 / 60); clearP(); }
      return { room: G.roomId, step: G.tut && TUT_STEPS[G.tut.i] && TUT_STEPS[G.tut.i].id, x: Math.round(player.x), on: player.on, door: !!(typeof wrDoorBox === 'function' && wrImg('wrDoorOut')) && wrDoorCell() === 7 }; });
    return { drawn: [...drawn], room, end };
  };
  const right = await walkOut('ArrowRight');
  check('E  her first steps are the unsteady ones', right.drawn.includes('wake:steps'), right.drawn);
  check('E  off the RIGHT edge: out of the door in the background of the road, on all fours and up', right.room === 'W2' && right.drawn.includes('wake:emerge') && right.end.door && right.end.on, right);
  check('E  ...and the road\'s own lessons go on (JUMP next)', right.end.step === 'jump', right.end);
  // THE JUMP HAS A PURPOSE (owner, 2026-12-04: "jumping up for a higher terrain to continue running, and which means you
  // will have to raise the terrain upward or build a obstacle to jump and pass it"): the road rises; running into it
  // without a jump she stops at its foot, and the jump is what takes her on along it towards the gates
  const rise = await p.evaluate(() => {
    const step = (n, f) => { for (let i = 0; i < n; i++) { if (f) f(i); update(1 / 60); clearP(); } };
    const sv = newSave(1); sv.flags.woke = 1; startGame(sv); G.wake = null; loadRoom('W2'); G.state = 'PLAY';
    player.x = 4 * TILE; player.y = 15 * TILE - player.h - 1; player.vx = player.vy = 0; step(20);
    step(180, () => { keys.ArrowRight = 1; keys.Space = 0; });
    const blocked = Math.round(player.x + player.w); const ask = G.tutorialLock && G.tutorialLock.action;
    step(40, (i) => { keys.ArrowRight = 1; if (i === 0) { keysP.Space = 1; } keys.Space = i < 14 ? 1 : 0; });
    step(220, () => { keys.ArrowRight = 1; keys.Space = 0; });
    keys.ArrowRight = 0;
    return { blocked, face: 12 * TILE, ask, after: Math.round(player.x), gateAt: Math.round(G.roomDef.w * TILE * 0.5), room: G.roomId };
  });
  check('E  the jump has a purpose: the road RISES; running into it she stops at its foot (no walking up it)', rise.blocked <= rise.face + 2, rise);
  check('E  ...and the jump takes her up onto it and on along the road to the gates', rise.after > 26 * 32, rise);
  // ONE WAY OUT, the way the arrow points (owner, 2026-12-04: "there should be one direction, either left or right,
  // because the arrow is directing to the right while your video is going to the left")
  await p.evaluate(() => { const sv = newSave(1); sv.flags.woke = 1; startGame(sv); G.wake = null; player.x = 300; for (let i = 0; i < 30; i++) { update(1 / 60); clearP(); } });
  await p.keyboard.down('ArrowLeft');
  const left = await p.evaluate(() => { const r = []; for (let i = 0; i < 60 * 6; i++) { update(1 / 60); clearP(); if (G.roomId !== 'W1' || (G.wake && G.wake.ph === 'out')) return { room: G.roomId, out: true }; } return { room: G.roomId, out: false, x: Math.round(player.x) }; });
  await p.keyboard.up('ArrowLeft');
  check('E  the LEFT edge is the room\'s wall: walking into it for six seconds she stays in the room', left.room === 'W1' && !left.out && left.x >= 0, left);
  const exits = await p.evaluate(() => { loadRoom('W1'); return Object.keys(G.roomDef.exits || {}); });
  check('E  ...the room has the one exit, the right, where the lesson\'s arrow points', JSON.stringify(exits) === '["R"]', exits);

  // ---- B: the surge is SEEN (owner, 2026-12-04: "the light surge electricity was not clear enough") ---------------
  const surge = await p.evaluate(() => {
    startGame(newSave(1));
    const A = WR.at, blue = () => { draw(performance.now()); const c = cv.getContext('2d'), d = c.getImageData(0, 0, cv.width, cv.height).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 2] > 200 && d[i + 1] > 150 && d[i] < d[i + 2] - 20) n++; return n; };
    const to = (t) => { while (G.wake && G.wake.t < t) { update(1 / 60); clearP(); } };
    const T = A.power - A.surge;
    to(A.surge + T * 0.3); const leg1 = blue();
    to(A.surge + T * 0.8); const leg2 = blue();
    to(A.power + 0.6); const after = blue();
    return { T: +T.toFixed(2), leg1, leg2, after, px: cv.width * cv.height };
  });
  check('B  the surge is SEEN: it lasts at least 1.4 s, and on each leg (bulb to pod, pod to her) it lights the dark far beyond what is left after it',
    surge.T >= 1.4 && surge.leg1 > 600 && surge.leg2 > 600 && surge.leg1 > 4 * (surge.after + 50) && surge.leg2 > 4 * (surge.after + 50), surge);

  // ONE SIZE (owner, 2026-12-04: "Why is the hero in two sizes? Whenever it leaves the chair, it starts as small and
  // then suddenly it grows bigger"): her wake cells are drawn as tall on screen as her own body is
  const size = await p.evaluate(() => {
    startGame(newSave(1));
    while (G.wake && G.wake.ph !== 'unplug?') { update(1 / 60); clearP(); }
    keysP.KeyE = 1; keys.KeyE = 1; update(1 / 60); clearP(); keys.KeyE = 0;
    while (G.wake) { update(1 / 60); clearP(); }
    for (let i = 0; i < 10; i++) { update(1 / 60); clearP(); }
    const log = []; const orig = drawStripCell;
    drawStripCell = function (c, key, i, cells, x, base, h) { log.push({ key, h: h * c.getTransform().d }); return orig.apply(this, arguments); };
    draw(performance.now()); const wake = log.find(l => /^wr/.test(l.key));
    keys.ArrowRight = 1; for (let i = 0; i < 150; i++) { update(1 / 60); clearP(); } keys.ArrowRight = 0;
    for (let i = 0; i < 200; i++) { update(1 / 60); clearP(); }
    log.length = 0; draw(performance.now()); const own = log.find(l => /^hzd|^gait|^hero/.test(l.key));
    drawStripCell = orig;
    return { wake: wake && Math.round(wake.h), own: own && Math.round(own.h), ownKey: own && own.key, room: G.roomId, drawn: G.heroDrawn };
  });
  check('D  ONE SIZE: standing up out of the chair she is as tall on screen as her own body walking on (within 3%)',
    size.wake && size.own && Math.abs(size.wake / size.own - 1) <= 0.03, size);
  // ---- C: the pad and the phone --------------------------------------------------------------------
  const toAsk = () => p.evaluate(() => {
    startGame(newSave(1));
    for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'unplug?'; i++) { update(1 / 60); clearP(); }
    return G.wake && G.wake.ph;
  });
  for (const [kind, id, want] of [['ps', 'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)', 'ps_1'], ['xbox', 'Xbox 360 Controller (XInput STANDARD GAMEPAD)', 'xb_1']]) {
    check('C  (a new game reaches UNPLUG for the ' + kind + ' pad)', (await toAsk()) === 'unplug?');
    const pad = await p.evaluate((id) => {
      const set = (btns) => { const buttons = []; for (let i = 0; i < 17; i++) buttons.push({ pressed: btns.includes(i), value: btns.includes(i) ? 1 : 0 });
        window.FAKE_PAD = { id, index: 0, connected: true, timestamp: performance.now(), mapping: 'standard', axes: [0, 0, 0, 0], buttons }; };
      set([]); clearP(); pollGamepad(); pollInput(); update(1 / 60); clearP();
      draw(performance.now());
      const glyph = G.wrCard && G.wrCard.glyph, btn = PAD.map.INT;
      set([btn]); pollGamepad(); pollInput(); update(1 / 60); clearP();
      const ph = G.wake && G.wake.ph;
      set([]); pollGamepad(); pollInput(); window.FAKE_PAD = null; pollGamepad();
      return { glyph, ph, btn };
    }, id);
    check('C  a ' + kind + ' PAD: the picture of its own interact button (' + want + '), and the button answers', pad.glyph === want && pad.ph === 'pull', pad);
  }
  check('C  (a new game reaches UNPLUG for the phone)', (await toAsk()) === 'unplug?');
  const touch = await p.evaluate(() => {
    TOUCH.enabled = true; tcSetup(); tcResize();
    update(1 / 60); clearP();
    const L = tLayout(), btn = L.btns.find(q => q.code === 'VINT');
    const shown = !!(btn && btn.show()), hi = TOUCH.hi;
    draw(performance.now());
    const glyph = G.wrCard && G.wrCard.glyph;
    // a thumb on the button, as the browser hands it over (touch.js tStart / tEnd)
    const tch = { identifier: 7, clientX: btn.x + TOUCH.ox, clientY: btn.y + TOUCH.oy };
    tStart({ preventDefault() {}, changedTouches: [tch], touches: [tch] }); update(1 / 60);
    tEnd({ preventDefault() {}, changedTouches: [tch], touches: [] }); clearP();
    const ph = G.wake && G.wake.ph;
    TOUCH.enabled = false;
    return { shown, hi, glyph, ph };
  });
  check('C  on a PHONE the on-screen button is there and rung, the card shows the tap\'s picture, and a tap answers', touch.shown && touch.hi === 'VINT' && touch.glyph === 'touch_tap' && touch.ph === 'pull', touch);

  check('no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
  console.log(fails.length ? '\nFAIL — ' + fails.length + ' check(s)' : '\nOK — the dark, the bulb, the surge she can see, the gauge, her eyes; she unplugs in the chair, gets down, and walks out the one way onto the road');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
