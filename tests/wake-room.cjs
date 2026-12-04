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
  const ART = ['wrSeat', 'wrRise', 'wrUnplug', 'wrSteps', 'wrHatchHer', 'wrCradleDark', 'wrCradleFull', 'wrCradleReleased', 'wrDoorOut', 'wrBulb', 'wrFxBurst', 'wrFxGauge', 'glyph_key_e', 'glyph_ps_1', 'glyph_xb_1', 'glyph_touch_tap'];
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
    for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'stand?'; i++) {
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
  const asleep = await p.evaluate(() => { startGame(newSave(1)); for (let i = 0; i < 60 * 4.6; i++) { update(1 / 60); clearP(); } draw(performance.now()); return G.heroDrawn; });
  check('A  a new game opens in the Sleep Storage, in the dark, in the scene', scene.room === 'W1' && scene.wr && scene.ph0 === 'black' && scene.dark0 === 1 && scene.state === 'PLAY', scene);
  check('A  ...her in the Cradle, her eyes coming on in her own cells', /^wake:seat:[0-3]$/.test(asleep), asleep);
  check('A  ...on its seat, above the floor', scene.seatOverFloor > 40, scene.seatOverFloor + ' px');
  check('A  the five wake panels are gone from the game, and no page opens while she wakes', scene.wakeSeq === false && !scene.panels, { seq: scene.wakeSeq, panels: scene.panels });
  check('B  the beats in order: black, the bulb, the surge, the power, her eyes, the look round, STAND',
    JSON.stringify(scene.phs) === JSON.stringify(['black', 'bulb', 'surge', 'power', 'eyes', 'look', 'stand?']), scene.phs);
  check('B  ...heard as recordings: the bulb breaking, the arc, the machine starting, her small sounds',
    ['wk_bulb', 'wk_arc', 'wk_power', 'wk_eyes', 'wk_trill'].every(k => scene.said.includes(k)), scene.said);
  check('B  ...the Cradle dark, then its gauge green', JSON.stringify(scene.crs) === JSON.stringify(['dark', 'full']), scene.crs);
  check('B  ...black until her eyes open, the room\'s own light a second after', scene.darkAtEyes === 1 && scene.lightAfter === 0, { atEyes: scene.darkAtEyes, after: scene.lightAfter });
  check('B  ...asked within eight seconds (no waiting the player out)', scene.at === 'stand?' && scene.t < 8, scene.t + ' s');
  check('B  her controls held through it: right held and jump pressed move her not a pixel', scene.moved < 0.5 && !scene.jumped, { moved: scene.moved, jumped: scene.jumped });
  check('C  STAND: one word beside the picture of her own key (keyboard: the E key\'s glyph)', scene.card && scene.card.glyph === 'key_e' && !/\s/.test(scene.card.word.trim()), scene.card);

  // ---- C, D: the keyboard, then the stand -------------------------------------------------------
  await p.evaluate(() => { startGame(newSave(1)); for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'stand?'; i++) { update(1 / 60); clearP(); } });
  const press = async () => { await p.keyboard.down('KeyE'); const r = await p.evaluate(() => { update(1 / 60); clearP(); return G.wake && G.wake.ph; }); await p.keyboard.up('KeyE'); return r; };
  check('C  the KEYBOARD answers STAND (E)', (await press()) === 'rise');
  const mid = await p.evaluate(() => {
    const seen = [];
    for (let i = 0; i < 60 * 3 && G.wake && G.wake.ph !== 'unplug?'; i++) { update(1 / 60); clearP(); draw(performance.now()); if (G.heroDrawn && !seen.includes(G.heroDrawn)) seen.push(G.heroDrawn); }
    for (let i = 0; i < 6; i++) { update(1 / 60); clearP(); }
    draw(performance.now());
    return { ph: G.wake && G.wake.ph, seen, card: G.wrCard, on: player.on, feet: Math.round(player.y + player.h), floor: Math.round(wrFloor(player.x + player.w / 2)) };
  });
  check('D  STAND: she sits forward and gets down onto her feet (her own cells)', mid.ph === 'unplug?' && mid.seen.some(s => /^wake:rise:[0-3]$/.test(s)) && mid.seen.some(s => /^wake:unplug:[4-7]$/.test(s)), mid.seen);
  check('D  ...on the ground', mid.on && Math.abs(mid.feet - mid.floor) <= 6, mid);
  check('C  UNPLUG: asked again, the same way', mid.card && mid.card.glyph === 'key_e' && mid.card.ask === 'unplug?', mid.card);
  check('C  the KEYBOARD answers UNPLUG (E)', (await press()) === 'pull');
  const stand = await p.evaluate(() => {
    const said = []; const pb = playBuf; playBuf = function (k) { said.push(k); return pb.apply(this, arguments); };
    const seen = [];
    for (let i = 0; i < 60 * 3 && G.wake; i++) { update(1 / 60); clearP(); draw(performance.now()); if (G.heroDrawn && !seen.includes(G.heroDrawn)) seen.push(G.heroDrawn); }
    playBuf = pb;
    for (let i = 0; i < 20; i++) { update(1 / 60); clearP(); }
    draw(performance.now());
    return { done: !G.wake, woke: !!G.save.flags.woke, unplugged: !!G.save.flags.wrUnplug, cradle: wrCradleState(), said, seen, drawn: G.heroDrawn, step: G.tut && TUT_STEPS[G.tut.i].id };
  });
  check('D  UNPLUG: her hand goes up, the plug pops with its spark and her mew, the Cradle lets its cables hang',
    stand.seen.some(s => /^wake:rise:6$/.test(s)) && stand.said.includes('wk_mew') && stand.cradle === 'released', stand);
  check('D  ...the scene over and remembered, her standing in her own cell, and the next word is MOVE',
    stand.done && stand.woke && stand.unplugged && stand.drawn === 'wake:stand' && stand.step === 'move', stand);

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
  await p.evaluate(() => { const sv = newSave(1); sv.flags.woke = 1; startGame(sv); G.wake = null; player.x = 300; for (let i = 0; i < 30; i++) { update(1 / 60); clearP(); } });
  const left = await walkOut('ArrowLeft');
  check('E  off the LEFT edge the same', left.room === 'W2' && left.drawn.includes('wake:emerge'), left);

  // ---- C: the pad and the phone --------------------------------------------------------------------
  const toAsk = () => p.evaluate(() => {
    startGame(newSave(1));
    for (let i = 0; i < 60 * 10 && G.wake && G.wake.ph !== 'stand?'; i++) { update(1 / 60); clearP(); }
    return G.wake && G.wake.ph;
  });
  for (const [kind, id, want] of [['ps', 'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)', 'ps_1'], ['xbox', 'Xbox 360 Controller (XInput STANDARD GAMEPAD)', 'xb_1']]) {
    check('C  (a new game reaches STAND for the ' + kind + ' pad)', (await toAsk()) === 'stand?');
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
    check('C  a ' + kind + ' PAD: the picture of its own interact button (' + want + '), and the button answers', pad.glyph === want && pad.ph === 'rise', pad);
  }
  check('C  (a new game reaches STAND for the phone)', (await toAsk()) === 'stand?');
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
  check('C  on a PHONE the on-screen button is there and rung, the card shows the tap\'s picture, and a tap answers', touch.shown && touch.hi === 'VINT' && touch.glyph === 'touch_tap' && touch.ph === 'rise', touch);

  check('no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
  console.log(fails.length ? '\nFAIL — ' + fails.length + ' check(s)' : '\nOK — the dark, the bulb, the surge, the gauge, her eyes; she stands, she unplugs, she walks out onto the road');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
