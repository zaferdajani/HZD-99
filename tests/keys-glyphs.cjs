// ONE SET OF DIRECTION KEYS, AND EVERY PROMPT A PICTURE OF THE CONTROL
// (owner, 2026-12-03, two orders):
//   "the keyboards do not need two-side direction keys. So the arrows on the right, while on the left we
//    don't need the W, S, and etc. for moving the character. We can use them as the ones as for skills or
//    menu or whatever, instead of keeping them for directions."
//   "a prompt will ask me to press a certain key, whether it's on a keyboard or controller ... improve
//    using actual graphics of keyboard key or controller button with the shape on it, such as the O or X
//    or square or triangle. What you're using is code drawn shapes instead of actual ones"
// The real build:
//   A  the arrows move her and W/A/S/D do not; W, A, S and D each do a job of their own
//   B  every action has a key; no key belongs to two of the play's actions (OK/BACK are the menus' reading)
//   C  W opens the character menu, A guards, S changes suit, D fires the claw — pressed, in play
//   D  every prompt that names a control draws the CC0 picture of it (js/glyphs.js), on a keyboard, a
//      PlayStation pad, an Xbox pad and a phone: the tutorial chip, the lesson chip, the interact label,
//      the door's key beside the arrow, the character menu's foot and bumpers, the map's foot, the
//      dialogue's "next", the controls page, the arm HUD, the phone's interact and close buttons — and no
//      key is a letter in a code-drawn box (no lone key name reaches the canvas as text)
//   E  no line in any of the five languages names a key by its letter any more: each says {ACTION}
//
//   node tests/keys-glyphs.cjs     (needs the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── keys-glyphs — the arrows walk, W A S D work, and every prompt is the picture of its control');
  const ctx = await b.newContext({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof startGame === 'function' && typeof update === 'function', { timeout: 20000 });

  // ---- A, B: the bindings themselves
  const K = await p.evaluate(() => {
    const isKey = c => /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Tab|Escape|Enter|Space|Shift(Left|Right)|Page(Up|Down))$/.test(c);
    const out = { dirs: {}, owner: {}, shared: [], noKey: [], wasd: {} };
    for (const a of ['LEFT', 'RIGHT', 'UP', 'DOWN']) out.dirs[a] = KEYB[a].filter(isKey);
    // the menus read OK and BACK off the same keys the play uses (Enter/Z/Space, Esc): theirs is a second reading
    const MENU = { OK: 1, BACK: 1 };
    for (const a in KEYB) {
      const ks = KEYB[a].filter(isKey);
      // RUN is a pad decision only (a key always asks for everything: engine.js)
      if (!ks.length && a !== 'RUN') out.noKey.push(a);
      if (MENU[a]) continue;
      for (const k of ks) {
        if (out.owner[k] && out.owner[k] !== a) out.shared.push(k + ': ' + out.owner[k] + ' + ' + a);
        out.owner[k] = a;
      }
    }
    for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) out.wasd[k] = out.owner[k] || null;
    return out;
  });
  check('A  the arrows are the only keys that walk her', ['LEFT', 'RIGHT', 'UP', 'DOWN'].every(a => K.dirs[a].length === 1 && /^Arrow/.test(K.dirs[a][0])), K.dirs);
  check('A  W, A, S and D each have a job of their own, none of them a direction', Object.values(K.wasd).every(a => a && !/^(LEFT|RIGHT|UP|DOWN)$/.test(a)), K.wasd);
  check('B  every action has a key on the keyboard', K.noKey.length === 0, K.noKey);
  check('B  no key belongs to two of the play\'s actions', K.shared.length === 0, K.shared);

  // ---- A, C: pressed, in play
  const P = await p.evaluate(() => {
    const DT = 1 / 60;
    const frame = () => { inputSuspended = false; update(DT); clearP(); };
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1, sageTame_GA1D: 1 });
    sv.abil = Object.assign(sv.abil || {}, { grapple: 1, dash: 1 });
    startGame(sv); loadRoom('A0');
    const calm = () => { G.dialog = null; G.state = 'PLAY'; G.enemies = []; G.boss = null; G.bossEntry = null; G.gateWalk = null; G.wake = null; G.toasts = []; G.tut = null; G.cut = null; G.lesson = null; G.armLesson = null; };
    calm(); for (let i = 0; i < 30; i++) { frame(); if (G.state !== 'PLAY') calm(); }
    const walk = code => {
      calm(); player.vx = 0; const x0 = player.x;
      for (let i = 0; i < 20; i++) { keys[code] = 1; frame(); }
      keys[code] = 0; for (let i = 0; i < 4; i++) frame();
      return Math.round(player.x - x0);
    };
    const out = {};
    out.arrowR = walk('ArrowRight'); out.arrowL = walk('ArrowLeft');
    out.keyD = walk('KeyD'); out.keyA = walk('KeyA');
    // S does not crouch or drop through; W does not climb or open a door: W opens the character menu
    calm(); keys.KeyW = 1; keysP.KeyW = 1; frame(); keys.KeyW = 0;
    out.wState = G.state; out.wMenu = typeof cmOn === 'function' ? cmOn() : null;
    calm(); for (let i = 0; i < 4; i++) frame();
    keys.KeyA = 1; out.aGuard = inD('GUARD'); keys.KeyA = 0;
    keys.KeyS = 1; keysP.KeyS = 1; out.sArm = inP('ARM'); out.sDown = inD('DOWN'); keys.KeyS = 0; keysP.KeyS = 0;
    keys.KeyD = 1; keysP.KeyD = 1; out.dGrapple = inP('GRAPPLE'); out.dRight = inD('RIGHT'); keys.KeyD = 0; keysP.KeyD = 0;
    keys.KeyW = 1; out.wUp = inD('UP'); keys.KeyW = 0;
    calm();
    return out;
  });
  check('A  the right arrow walks her right, the left arrow left', P.arrowR > 20 && P.arrowL < -20, { right: P.arrowR, left: P.arrowL });
  check('A  D and A no longer walk her', Math.abs(P.keyD) < 2 && Math.abs(P.keyA) < 2, { D: P.keyD, A: P.keyA });
  check('C  W opens the character menu', P.wMenu === true, { state: P.wState });
  check('C  A guards, S changes suit, D fires the claw — and none of them is a direction', P.aGuard && P.sArm && P.dGrapple && !P.sDown && !P.dRight && !P.wUp, P);

  // ---- D: every prompt, on every device, drawn as the picture
  // (the pictures arrive over the network: each scene is drawn until what it asks for has landed, then measured)
  await p.evaluate(() => {
    window.__raw = [];
    // the text that reaches the canvas AS TEXT (under the glyph layer when there is one; a build without
    // it draws every string as text, and is measured the same way)
    const RAW = typeof GLYPH_RAW !== 'undefined' ? GLYPH_RAW : null;
    if (RAW) { const f = RAW.fill; RAW.fill = function (s) { if (window.__rec) window.__raw.push(String(s)); return f.apply(this, arguments); }; }
    else { const P = CanvasRenderingContext2D.prototype, f = P.fillText; P.fillText = function (s) { if (window.__rec) window.__raw.push(String(s)); return f.apply(this, arguments); }; }
    if (typeof GLYPH_SEEN === 'undefined') window.GLYPH_SEEN = { ids: {} };
    if (typeof tutHandPic !== 'function') window.tutHandPic = h => h;
    window.__scene = (dev, kind, fn) => {
      TOUCH.enabled = dev === 'touch'; PAD.on = dev === 'ps' || dev === 'xbox'; PAD.kind = dev === 'ps' ? 'ps' : 'xbox';
      GLYPH_SEEN.ids = {}; window.__raw = []; window.__rec = true;
      try { fn(); } catch (e) { window.__err = (window.__err || '') + kind + ': ' + e + '\n'; }
      window.__rec = false;
      const pend = Object.keys(MEDIA_PEND || {}).filter(k => /^glyph_/.test(k)).length;
      return { glyphs: Object.keys(GLYPH_SEEN.ids).sort(), raw: window.__raw.slice(), pend };
    };
  });
  const DEVS = ['keys', 'ps', 'xbox', 'touch'];
  // what each scene must show, per device
  const WANT = {
    chip: { keys: ['key_z'], ps: ['ps_0'], xbox: ['xb_0'], touch: ['touch_tap'] },
    walk: { keys: ['key_right'], ps: ['ps_15'], xbox: ['xb_15'], touch: ['touch_swipe_right'] },
    lesson: { keys: ['key_c'], ps: ['ps_5'], xbox: ['xb_5'], touch: ['touch_tap'] },
    talk: { keys: ['key_e'], ps: ['ps_1'], xbox: ['xb_1'], touch: ['touch_tap'] },
    door: { keys: ['key_up'], ps: ['ps_12'], xbox: ['xb_12'], touch: ['touch_swipe_up'] },
    menu: { keys: ['key_enter', 'key_escape', 'key_q', 'key_e'], ps: ['ps_0', 'ps_9', 'ps_4', 'ps_5'], xbox: ['xb_0', 'xb_9', 'xb_4', 'xb_5'], touch: ['touch_tap', 'touch_close'] },
    map: { keys: ['key_arrows_h', 'key_z', 'key_x', 'key_e', 'key_q', 'key_tab'], ps: ['ps_stick_l', 'ps_0', 'ps_2', 'ps_1'], xbox: ['xb_stick_l', 'xb_0', 'xb_2', 'xb_1'], touch: [] },
    dialog: { keys: ['key_enter'], ps: ['ps_0'], xbox: ['xb_0'], touch: ['touch_tap'] },
    controls: { keys: ['key_arrows_h', 'key_z', 'key_x', 'key_c', 'key_e', 'key_w', 'key_a', 'key_s', 'key_d', 'key_tab', 'key_escape'], ps: ['ps_stick_l', 'ps_0', 'ps_2', 'ps_1'], xbox: ['xb_stick_l', 'xb_0', 'xb_2', 'xb_1'], touch: ['touch_swipe_h', 'touch_tap'] },
    hud: { keys: ['key_v', 'key_s'], ps: ['ps_7', 'ps_4'], xbox: ['xb_7', 'xb_4'], touch: ['touch_tap'] },
    phone: { touch: ['touch_tap', 'touch_close'] },
  };
  // a key's name reaching the canvas as text on its own is a key drawn by code (a letter in a box)
  const LONE = /^\s*(?:[A-Z]|Enter|Esc|Tab|Space|Shift|[✕○□△☝]|L1|R1|L2|R2|L3|R3|LB|RB|LT|RT|Options|Share|View|Menu|D-pad [▲▼◀▶])\s*$/;
  const FILL = /\{(?:K:)?[A-Za-z]+\}|[-]/;
  const scenes = {
    chip: `c.save(); tutCard(480, 300, tutHandPic(tutHand({ action: 'JUMP' })), t('m_djump'), '', false, 1, false); c.restore();`,
    walk: `c.save(); tutCard(480, 300, tutHandPic('→'), t('op_go') || 'go', '', false, 1, false); c.restore();`,
    lesson: `G.lesson = { id: 'dash', t: 0, hold: 0 }; G.state = 'PLAY'; G.brDelta = null; c.save(); drawLesson(); c.restore(); G.lesson = null;`,
    talk: `worldPrompt(ctlFill(t('talk')), player.x, player.y - 30, 14); c.save(); drawWorldPrompts(); c.restore();`,
    door: `c.save(); drawMechanicalTutorialArrow({ x: player.x + 40, y: player.y - 60, radius: 30, dir: 'up', key: tutHandPic(ctlName('UP')) }); c.restore();`,
    menu: `cmOpen('CREST'); draw(performance.now()); G.state = 'PLAY';`,
    map: `G.state = 'MAP'; draw(performance.now()); G.state = 'PLAY';`,
    dialog: `G.dialog = { name: 'Ratchet', lines: ['One line.'], i: 0, pg: 0, _age: 9 }; G.state = 'DIALOG'; for (let i = 0; i < 400; i++) { if (typeof dlgReveal === 'function') { const R = dlgReveal(G.dialog); if (R && typeof revealSkip === 'function') revealSkip(R); } } draw(performance.now() + 9e6); G.dialog = null; G.state = 'PLAY';`,
    controls: `G.state = 'CTRL'; G.ctrlBack = 'PAUSE'; c.save(); drawCtrl(); c.restore(); G.state = 'PLAY';`,
    hud: `G.save.arms = ['shard', 'jet']; G.save.armIdx = 1; draw(performance.now());`,
    phone: `if (!tcx) tcSetup(); G.near = (G.statics || [])[0] || { type: 'npc', x: player.x, y: player.y, w: 20, h: 20 }; G.state = 'PLAY'; drawTouchUI(); G.state = 'MENU'; G.state = 'PAUSE'; drawTouchUI(); G.state = 'PLAY'; G.near = null;`,
  };

  const results = {};
  for (const [kind, code] of Object.entries(scenes)) {
    for (const dev of DEVS) {
      if (!WANT[kind][dev]) continue;
      let r = null;
      for (let tries = 0; tries < 12; tries++) {
        r = await p.evaluate(([dev, kind, code]) => window.__scene(dev, kind, () => (0, eval)(code)), [dev, kind, code]);
        if (r.pend === 0 && WANT[kind][dev].every(g => r.glyphs.includes(g))) break;
        await p.waitForTimeout(250);
      }
      results[kind + '/' + dev] = r;
    }
  }
  await p.evaluate(() => { TOUCH.enabled = false; PAD.on = false; });
  for (const [kind, want] of Object.entries(WANT)) {
    for (const dev of DEVS) {
      if (!want[dev]) continue;
      const r = results[kind + '/' + dev];
      const missing = want[dev].filter(g => !r.glyphs.includes(g));
      const lone = r.raw.filter(s => LONE.test(s));
      const unfilled = r.raw.filter(s => FILL.test(s));
      check('D  ' + kind + ' on ' + dev + ': the control drawn as its picture' + (want[dev].length ? ' (' + want[dev].join(' ') + ')' : ''),
        missing.length === 0 && lone.length === 0 && unfilled.length === 0,
        missing.length || lone.length || unfilled.length ? { missing, lone: lone.slice(0, 6), unfilled: unfilled.slice(0, 4), drawn: r.glyphs } : r.glyphs.join(' '));
    }
  }
  const sceneErr = await p.evaluate(() => window.__err || '');
  check('D  every scene drew without an error', !sceneErr, sceneErr);

  // ---- E: five languages
  const L = await p.evaluate(() => {
    const KEYS = ['talk', 'rest', 'open', 'read', 'rd_hint', 'secret_hint', 'tt_open', 'vault_hint', 'shop_hint', 'sk_hint', 'film_hint', 'rl_close',
      'crest_hint', 'lang_hint', 'press', 'intro_skip', 'cine_nav', 'map_ctl', 'map_new', 'heal_hint', 'm_dashd', 'm_empd', 'm_grappled', 'ctl_arm',
      'claw_hint', 'ct_claw', 'pad_hint', 'pad_reset', 'br_ctl', 'repair_help'];
    // a key named by its letter or its word: "E — Talk", "Enter — buy", "(M / Tab)", "C or Shift", "hold F", "Press U"
    const OLD = /(^|[\s(（·:：])(?:[A-Z]|Enter|Esc|Tab|Shift)(?=\s*(?:—|\/|·|or\b|أو|veya|或|или|to\b|$|[)）]))|\b(?:hold|Press|press|بـ|على|按住|держи|Нажми|按)\s+[A-Z](?![A-Za-z{])/;
    const lang0 = LANG, bad = [], ctl = [];
    for (const lg of ['en', 'ar', 'tr', 'zh', 'ru']) {
      LANG = lg;
      for (const k of KEYS) { const v = t(k); if (typeof v === 'string' && OLD.test(v)) bad.push(lg + ':' + k + ' = ' + v.slice(0, 70)); }
      for (const line of (t('ctl') || [])) if (OLD.test(line.split(' — ').slice(1).join(' — ').replace(/\(.*\)/, ''))) ctl.push(lg + ': ' + line.slice(0, 60));
    }
    LANG = lang0;
    return { bad, ctl };
  });
  check('E  no line in five languages names a key by its letter', L.bad.length === 0, L.bad.slice(0, 8));
  check('E  the controls page names every control as {ACTION}, in five languages', L.ctl.length === 0, L.ctl.slice(0, 8));
  check('no page errors', errs.length === 0, errs.slice(0, 3));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the arrows walk, W A S D work, and every prompt is the picture of its control');
})().catch(e => { console.error(e); process.exit(1); });
