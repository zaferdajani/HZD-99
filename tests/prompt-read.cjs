// EVERY WORD ON SCREEN CAN BE READ, AND SAYS THE CONTROL IN HER HANDS
// (playtest, 2026-12-03, three players, phone and desktop):
//   - the map's foot told a phone "wheel / Z·X zoom · E fit · Q recentre ·
//     M close", in 12 px of grey;
//   - two notices arriving together (the Hum's grapple and soar) were drawn
//     touching, and "press ↥" meant nothing on a phone;
//   - "Solved! +10 IQ" was printed across the lesson chip "Into the meadow";
//   - the film's "hold any key to skip" was nearly invisible, and a phone has
//     no keys;
//   - the loose rock's "stand on it, hold ↓ and strike" was half hidden by a
//     palm trunk, the pod's "Rest" by the tutorial's arrow, the marble's
//     caption cut by a palm; and the ring gate's "Strike the rock!" did not say
//     with what.
// The real build, on a phone (and the same calls with a keyboard and a pad):
//   A  the map's foot is the fingers' help on a phone, the pad's on a pad, the
//      keyboard's on a keyboard — never a {placeholder} — at a readable size
//   B  notices never touch each other, and step below a lesson chip
//   C  the film's skip line is the phone's ("hold the screen"), big and bright
//   D  the room's words are drawn after every piece of scenery (palms, the
//      near plate, the fringe, the light), and clear of the tutorial's arrow
//   E  the loose rock and the buried gate name the control as she holds it;
//      the grapple and the soar say the wheel's seat and ▲ on a phone
//   F  every new line is in all five languages
//
//   node tests/prompt-read.cjs     (needs the repo served on :8220, or TEST_PORT)
const { chromium, devices } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── prompt-read — every line readable, in front of the scenery, in her own controls');
  const ctx = await b.newContext(Object.assign({}, devices['Pixel 7'], { serviceWorkers: 'block', viewport: { width: 844, height: 390 } }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof startGame === 'function' && typeof tStart === 'function', { timeout: 20000 });
  const R = await p.evaluate(() => {
    const DT = 1 / 60;
    const frame = () => { inputSuspended = false; update(DT); clearP(); };
    const out = {};
    const boot = (room, flags) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1, sageTame_GA1D: 1 }, flags || {});
      startGame(sv); if (room) loadRoom(room);
      G.dialog = null; G.state = 'PLAY'; G.enemies = []; G.boss = null; G.bossEntry = null; G.gateWalk = null;
      G.wake = null; G.toasts = []; G.tut = null; G.cut = null;
      for (let i = 0; i < 20; i++) { frame(); if (G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; } }
    };
    const as = (dev, fn) => {
      const t0 = TOUCH.enabled, p0 = PAD.on;
      TOUCH.enabled = dev === 'touch'; PAD.on = dev === 'pad';
      try { return fn(); } finally { TOUCH.enabled = t0; PAD.on = p0; }
    };
    // ---- A: the map's foot
    boot('A0');
    G.state = 'MAP'; for (let i = 0; i < 3; i++) frame(); draw(performance.now());
    out.mapTouch = G.mapHelp ? { text: G.mapHelp.text, size: G.mapHelp.size } : null;
    out.mapWant = t('map_ctl_touch');
    out.mapPad = as('pad', () => mapCtlText());
    out.mapKeys = as('keys', () => mapCtlText());
    out.mapKeysWant = t('map_ctl');
    G.state = 'PLAY'; frame();
    // ---- B: two notices at once, then under a lesson chip
    G.toasts = [{ text: 'GRAPPLE CLAW online — press ✦ ▸ ⟟', t: 3 }, { text: soarIntroText(), t: 3 }];
    const gapOf = rs => rs.slice(1).map((r, i) => Math.round(r.y - (rs[i].y + rs[i].h)));
    const L1 = toastLayout();
    out.toastGaps = gapOf(L1);
    G.toasts = [{ text: (t('rd_reward') + '  +10 ' + t('sk_iq')).trim(), t: 3 }, { text: 'second notice', t: 3 }];
    c.save(); tutCard(300, 200, '→', t('op_go'), '', false, 1, false); c.restore();
    const chip = G.tutChip, L2 = toastLayout();
    out.chip = { y: chip.y, bottom: chip.y + chip.h, toasts: L2.map(r => [Math.round(r.y), Math.round(r.y + r.h)]), gaps: gapOf(L2) };
    G.toasts = [];
    // ---- C: the film's skip line
    out.skip = { touch: cutSkipText(), touchWant: t('cut_skip_touch'),
                 pad: as('pad', () => cutSkipText()), padWant: t('cut_skip_pad'),
                 keys: as('keys', () => cutSkipText()), keysWant: t('cut_skip') };
    {
      const said = [];
      const realF = window.ftxt;
      window.ftxt = function (msg, x, y, size, color) { if (msg === out.skip.touch) said.push({ size, color, alpha: c.globalAlpha }); return realF.apply(this, arguments); };
      G.state = 'CUT';
      G.cut = { ph: 'play', t: 3, hint: 3, held: 0, v: { videoWidth: 0, videoHeight: 0, currentTime: 1, duration: 9, readyState: 4, paused: false, pause() {}, play() { return Promise.resolve(); } } };
      try { drawCut(); } catch (e) { out.cutErr = String(e); }
      window.ftxt = realF;
      const k = cv.width / 960;
      const d = c.getImageData(Math.round(330 * k), Math.round(506 * k), Math.round(300 * k), Math.round(20 * k)).data;
      let hi = 0; for (let i = 0; i < d.length; i += 4) hi = Math.max(hi, (d[i] + d[i + 1] + d[i + 2]) / 3);
      out.skipDrawn = { said: said[0] || null, brightest: Math.round(hi) };
      G.cut = null; G.state = 'PLAY';
    }
    // ---- D: the room's words, after the scenery
    boot('A0', { taughtBreak: 1, taughtWall: 1 });
    player.x = 57 * TILE + (TILE - player.w) / 2; player.y = 13 * TILE - player.h; player.vx = player.vy = 0;
    for (let i = 0; i < 8; i++) frame();
    BREAK_LINGER.key = ''; draw(performance.now());
    BREAK_LINGER.t = BREAK_LINGER_S + 0.2; BREAK_LINGER.at = performance.now();
    const order = [], wrap = name => { const f = window[name]; if (typeof f !== 'function') return () => {}; window[name] = function () { order.push(name); return f.apply(this, arguments); }; return () => { window[name] = f; }; };
    const undo = ['drawStatics', 'drawBreakHint', 'platPalmFront', 'drawDepthPlane', 'drawFringe', 'lightPass', 'drawCaveDark', 'drawWorldPrompts'].map(wrap);
    draw(performance.now());
    undo.forEach(u => u());
    out.order = order;
    out.drawn = (G.wPromptsDrawn || []).map(q => q.text);
    out.breakTouch = ctlFill(t('break_down'));
    out.breakKeys = as('keys', () => ctlFill(t('break_down')));
    out.breakPad = as('pad', () => ctlFill(t('break_down')));
    // the pod's label against the tutorial's arrow pointing at the pod
    boot('A0B');
    const pod = (G.statics || []).find(q => q.type === 'bench');
    out.pod = !!pod;
    if (pod) {
      player.x = pod.x + pod.w / 2 - player.w / 2; player.y = pod.y + pod.h - player.h;
      for (let i = 0; i < 4; i++) frame();
      G.near = pod;
      draw(performance.now());
      c.save(); drawMechanicalTutorialArrow({ x: pod.x + pod.w / 2, y: pod.y + pod.h / 2, radius: 30, dir: 'down' }); c.restore();
      const arrow = G.tutArrowBox;
      G.near = pod;
      draw(performance.now());
      const lab = (G.wPromptsDrawn || []).find(q => /Rest|استراحة|Dinlen|休息|Отдых/.test(q.text));
      out.podLabel = lab ? { text: lab.text, bottom: Math.round(worldScreenY(lab.y) + (lab.size + 10) * worldZoom() / 2), arrowTop: Math.round(arrow.y0),
        overlapX: worldScreenX(lab.x) + 40 > arrow.x0 && worldScreenX(lab.x) - 40 < arrow.x1 } : null;
    }
    // ---- E: the gate's rock, the claw and the soar, in her own controls
    out.rub = { touch: ctlFill(t('rub_hint')), keys: as('keys', () => ctlFill(t('rub_hint'))), atkWord: t('pa_ATK'),
                atkKey: (KEYB.ATK.find(q => /^Key/.test(q)) || '').replace(/^Key/, '') };
    out.claw = { touch: grapIntroText(), soar: soarIntroText(), soarKeys: as('keys', () => soarIntroText()) };
    // ---- F: five languages
    const KEYS = ['cut_skip', 'cut_skip_touch', 'cut_skip_pad', 'map_ctl', 'map_ctl_touch', 'map_ctl_pad', 'break_down', 'break_hit', 'rub_hint', 'soar_on'];
    const lang0 = LANG, en = {}, missing = [];
    LANG = 'en'; for (const k of KEYS) en[k] = t(k);
    for (const L of ['ar', 'tr', 'zh', 'ru']) {
      LANG = L;
      for (const k of KEYS) {
        const v = t(k);
        if (!v || v === k || v === en[k]) missing.push(L + ':' + k);
        else if (/\{(DOWN|ATK|UP|GRAPPLE)\}/.test(en[k]) && (en[k].match(/\{[A-Z]+\}/g) || []).some(ph => v.indexOf(ph) < 0)) missing.push(L + ':' + k + ' (placeholder)');
      }
    }
    LANG = lang0;
    out.langMissing = missing;
    return out;
  });
  // A
  check('A  on a phone the map\'s foot is the fingers\' help', R.mapTouch && R.mapTouch.text === R.mapWant && !/wheel|Z · X|Q recentre/.test(R.mapTouch.text), R.mapTouch);
  check('A  ...at a size a phone can read (>= 13 px on the 960 frame)', R.mapTouch && R.mapTouch.size >= 13, R.mapTouch && R.mapTouch.size);
  check('A  a pad is told its own buttons, a keyboard its keys — never a {placeholder}', R.mapPad !== R.mapKeys && !/\{/.test(R.mapPad) && R.mapKeys === R.mapKeysWant, { pad: R.mapPad, keys: R.mapKeys });
  // B
  check('B  two notices at once never touch (a clear gap between plates)', R.toastGaps.length === 1 && R.toastGaps[0] >= 4, R.toastGaps);
  check('B  under a lesson chip, every notice steps below it', R.chip.toasts.every(([y0]) => y0 >= R.chip.bottom) && R.chip.gaps.every(g => g >= 4), R.chip);
  // C
  check('C  the film\'s skip line says what a phone does (and a pad, and keys)', R.skip.touch === R.skip.touchWant && R.skip.pad === R.skip.padWant && R.skip.keys === R.skip.keysWant && R.skip.touch !== R.skip.keys, R.skip);
  check('C  ...drawn big and bright enough to read', !R.cutErr && R.skipDrawn.said && R.skipDrawn.said.size >= 16 && R.skipDrawn.said.alpha >= 0.78 && R.skipDrawn.brightest >= 170, Object.assign({ err: R.cutErr }, R.skipDrawn));
  // D
  const ix = n => R.order.lastIndexOf(n), wp = R.order.indexOf('drawWorldPrompts');
  check('D  the loose rock\'s line is said, in her controls', R.drawn.includes(R.breakTouch), { drawn: R.drawn, want: R.breakTouch });
  check('D  the room\'s words are drawn after the palms, the near plate, the fringe and the light', wp > 0 && ['platPalmFront', 'drawDepthPlane', 'drawFringe', 'lightPass', 'drawCaveDark', 'drawStatics', 'drawBreakHint'].every(n => ix(n) < 0 || ix(n) < wp), R.order);
  check('D  the pod\'s label stands clear of the tutorial arrow pointing at the pod', R.pod && R.podLabel && (!R.podLabel.overlapX || R.podLabel.bottom <= R.podLabel.arrowTop), R.podLabel);
  // E
  check('E  the loose rock names ▼ (its picture: the finger swiped down, js/glyphs.js) and the attack on a phone, the keys on a keyboard, the pad\'s own on a pad', /▼|\uE000touch_swipe_down\uE002/.test(R.breakTouch) && !/\{/.test(R.breakTouch + R.breakKeys + R.breakPad) && R.breakKeys !== R.breakTouch && R.breakPad !== R.breakTouch, { touch: R.breakTouch, keys: R.breakKeys, pad: R.breakPad });
  check('E  the buried gate says with what: the attack', R.rub.touch.includes(R.rub.atkWord) && R.rub.keys.includes(R.rub.atkKey) && !/\{/.test(R.rub.touch + R.rub.keys), R.rub);
  check('E  on a phone the claw is the wheel\'s seat, and the soar says ▲ and the seat', /✦ ▸ ⟟/.test(R.claw.touch) && /▲|\uE000touch_swipe_up\uE002/.test(R.claw.soar) && /✦ ▸ ⟟/.test(R.claw.soar) && !/\{/.test(R.claw.soar + R.claw.soarKeys), R.claw);
  // F
  check('F  every new line in all five languages, placeholders kept', R.langMissing.length === 0, R.langMissing);
  check('no page errors', errs.length === 0, errs.slice(0, 2));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — every line readable, in front of the scenery, in the player\'s own controls');
})().catch(e => { console.error(e); process.exit(1); });
