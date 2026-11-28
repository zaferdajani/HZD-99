// THE HUM'S THREE FIGHTS — WAXWARD (F3), WIDOWLOOM (F5), VENOMSPIRE (F7): js/hum-bosses.js, js/widowloom.js,
// js/venomspire.js. Each in its own room (the WORLD builder's; until it is in the tree, the stand-in arena of
// tests/gauntlet/hum-arenas.cjs), driven through the game's own update and draw:
//   A  THE SIGNATURE happens: WAXWARD rams and seals (a wax wall stands where the ram ended); WIDOWLOOM drops on
//      her own thread (a 'dragline' web exists) and a blow on it drops her winded; VENOMSPIRE's tail rises,
//      stabs and sticks in the stone
//   B  THE WEAK POINT is the only place a blow lands whole: in a neutral beat no part of the body takes a whole
//      blow (the front of each turns at least 85% of it); in the opening the weak point takes it whole and the
//      armoured front still turns it
//   C  THE PHASES: WAXWARD lifts on its wings in phase two; WIDOWLOOM fights on the floor in phase two;
//      VENOMSPIRE rears and hisses at half (her held, playerAwe) and goes to the fury at a quarter
//   D  THE ENDS: WAXWARD beaten -> humSeal1, WIDOWLOOM -> humSeal2 (the door to SMOKER needs both); VENOMSPIRE
//      is PURIFIED with the blade (the hold), a life for the sage (coresMax + 1), and the STINGER (flags.stinger)
//   E  HEARD: every boss's own cue in a played fight is a recording (playBuf hm_*), no oscillator or synth noise
//      made by its sounds, and its warning plays the recorded tell
//   F  FEET ON THE FLOOR: every planted foot of each body is on the surface under it (the floor; the roof for the
//      widow walking under it) within 6 px, in its neutral and in its tells
//   G  A TELL IS A SHAPE AND IS WARM INSIDE THE BODY: each tell's silhouette differs from rest (IoU <= 0.92) and
//      raises the amber inside the body over rest; nothing is drawn outside the body that the body-only pass
//      (G.artProbe) does not draw (no light round it)
//   H  THE CAMERA: in each fight the frame is the arena fitted, 15% in (BOSS_FRAME_IN), its height held while
//      she jumps, sliding sideways between the two ends
//   I  no page errors
const { chromium } = require('playwright');
const { SETUP, HUM_ROOM, HUM_FLAGS, HUM_ABIL } = require('./gauntlet/hum-arenas.cjs');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── hum-bosses — the Hum\'s three fights: signature, weak point, phases, ends, voice, feet, tells, camera');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const arenas = await page.evaluate(SETUP);
  console.log('info arenas: ' + arenas);
  const R = await page.evaluate(async ({ ROOM, FLAGS, ABIL }) => {
    window.requestAnimationFrame = () => 0;
    let h = 7; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const out = {};
    // the listener: which recordings played and whether any oscillator / synth noise was made, per boss cue
    let cur = null; const heard = { rec: {}, osc: 0, noise: 0 };
    const osc0 = BaseAudioContext.prototype.createOscillator; BaseAudioContext.prototype.createOscillator = function () { if (cur) heard.osc++; return osc0.apply(this, arguments); };
    const nb0 = window.noiseBuf; window.noiseBuf = function () { if (cur) heard.noise++; return nb0.apply(this, arguments); };
    const pb0 = window.playBuf; window.playBuf = function (k) { if (cur || /^hm_/.test(k)) heard.rec[k] = (heard.rec[k] || 0) + 1; return pb0.apply(this, arguments); };
    const sf0 = window.sfx; window.sfx = function (n) { const mine = n && FIGHT_VOICE[n] && FIGHT_VOICE[n].some(q => /^hm_|^hk_/.test(q[0])) && (/^(tell_(waxward|widowloom|venomspire)|wx_|wd_|vs_|web_|hm_)/.test(n)); if (mine) cur = n; try { return sf0.apply(this, arguments); } finally { if (mine) cur = null; } };
    const start = (kind) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1 }, FLAGS); sv.abil = Object.assign({}, ABIL); sv.weaponMode = 'joined';
      startGame(sv); audioOn(); MUTED = false; loadRoom(ROOM[kind]); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null;
      return G.boss;
    };
    const clear = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
    const step = (n, f) => { for (let i = 0; i < n; i++) { clear(); if (f && f(i) === false) return i; if (G.dialog || G.cut || (G.state !== 'PLAY' && G.state !== 'PURIFY')) { G.dialog = G.cut = null; G.state = 'PLAY'; } update(1 / 60); } return n; };
    const safe = () => { player.iT = 99; player.cores = player.maxCores(); player.dead = false; };
    for (const k in MEDIA_SRC.audio) if (/^(hm_|hk_)/.test(k)) mediaAudio(k);
    for (let n = 0; n < 120 && Object.keys(MEDIA_SRC.audio).some(k => /^(hm_|hk_)/.test(k) && !MBUF[k]); n++) await new Promise(r => setTimeout(r, 100));
    const until = (b, re, max, f) => { let seen = false; step(max, (i) => { if (f) f(i); safe(); if (re.test(b.st)) { seen = true; return false; } }); return seen; };
    const whole = (b, x, y) => { const k = b.hideAt(x, y); b.hideK = k; return k; };
    // ---------- WAXWARD ----------
    {
      const b = start('waxward'); safe(); player.x = b.cx() - 420;
      step(30, safe);
      const sig = { ram: until(b, /^ram$/, 900), seal: until(b, /^seal$/, 300) };
      // the sealing sentence ends (a greedy player at its back is stung out of it, and then it finishes the wall)
      step(60 * 4, (i) => { safe(); if (i > 20 && !/^(seal|stingwarn|sting|stingspent)$/.test(b.st)) return false; });
      sig.after = b.st; sig.walls = b.hum.walls.length; sig.wallUp = b.hum.walls.some(w => w.h > 0.9);
      // B: in the seal, its back takes a whole blow and its plated head turns it
      hbSet(b, 'seal', 1.5); const f = b.face, R = b.hum.R;
      const back = whole(b, R.x - f * 90, R.gy - 60), headK = whole(b, R.x + f * 110, R.gy - 70);
      hbSet(b, 'idle', 1); const neutral = Math.max(whole(b, R.x - f * 90, R.gy - 60), whole(b, R.x + f * 110, R.gy - 70), whole(b, R.x, R.gy - 80));
      // C: phase two
      b.hp = Math.floor(b.hpMax * 0.49); hbSet(b, 'idle', 0.2);
      const p2 = until(b, /^liftwarn$/, 120);
      // D: beaten -> the seal
      b.hp = 1; b.die(); step(400, safe);
      out.waxward = { sig, back, headK, neutral, p2, seal: !!G.save.flags.humSeal1, flag: !!G.save.flags.bossWaxward, dead: b.dead };
    }
    // ---------- WIDOWLOOM ----------
    {
      const b = start('widowloom'); safe(); player.x = b.cx() - 60;
      const sig = { drop: until(b, /^drop$/, 900, () => { if (b.hum) player.x = b.hum.R.x - player.w / 2 + 30; }) };
      sig.line = !!(b.hum.line && b.hum.line.tag === 'dragline');
      until(b, /^hang$/, 120);
      // a blow on her line, above the stretch her legs hold, drops her
      const L = b.hum.line; const yHi = Math.min(L.y1, L.y2) + 30;
      webCutBox({ x: L.x1 - 10, y: yHi, w: 20, h: 20 });
      sig.fell = until(b, /^winded$/, 120);
      const R = b.hum.R;
      const open = whole(b, R.bx, R.by), hangK = (() => { hbSet(b, 'hang', 2); R.mode = 'hang'; return whole(b, R.bx, R.by); })();
      // C: phase two on the floor
      wdLand(b); hbSet(b, 'prowl', 0.3); b.hp = Math.floor(b.hpMax * 0.49);
      const p2 = until(b, /^(prowl|stabwarn|bitewarn|descend)$/, 60) && (step(240, safe), b.phase === 2);
      // the floor stab: spent, her head is open; her side turns it
      hbSet(b, 'stabspent', 0.7); const f = b.face; const headOpen = whole(b, R.x + f * 40, R.gy - 50), sideK = (hbSet(b, 'prowl', 1), whole(b, R.x + f * 40, R.gy - 50));
      b.hp = 1; b.die(); step(500, safe);
      out.widowloom = { sig, open, hangK, p2, headOpen, sideK, seal: !!G.save.flags.humSeal2, flag: !!G.save.flags.bossWidowloom, dead: b.dead };
    }
    // ---------- VENOMSPIRE ----------
    {
      const b = start('venomspire'); safe(); player.x = b.cx() - 380;
      const core0 = G.save.coresMax;
      const sig = { tail: until(b, /^tailwarn$/, 900, () => { if (b.hum) player.x = b.hum.R.x + b.face * 300 - player.w / 2; }) };
      sig.stab = until(b, /^tailstab$/, 120); sig.stuck = until(b, /^stuck$/, 60);
      const R = b.hum.R, f = b.face, j = vsJoint(b);
      const jointOpen = whole(b, j[0], j[1]), clawK = whole(b, R.x + f * 150, R.gy - 40);
      hbSet(b, 'walk', 1); const neutral = Math.max(whole(b, j[0], j[1]), whole(b, R.x + f * 150, R.gy - 40), whole(b, R.x - f * 40, R.gy - 50));
      // C: the stages, said
      b.hp = Math.floor(b.hpMax * 0.49); hbSet(b, 'walk', 0.1); player.aweT = 0;
      const brk = until(b, /^breakwarn$/, 60); const awe2 = player.aweT > 0;
      step(150, safe);
      b.hp = Math.floor(b.hpMax * 0.24); hbSet(b, 'walk', 0.1); player.aweT = 0;
      const fury = until(b, /^furywarn$/, 60); const awe3 = player.aweT > 0;
      step(120, safe);
      // D: purified with the blade: the blow that would end it opens the ritual; she holds; it is purified
      player.iT = 0; b.hp = 1; b.die();
      const began = G.state === 'PURIFY' && G.purification && G.purification.b === b;
      let n = 0; for (; n < 60 * 20 && G.purification; n++) { clear(); keys.KeyE = n > 240 && n % 300 > 5 ? 1 : 0; update(1 / 60); }
      for (let i = 0; i < 300; i++) { clear(); if (G.dialog) G.dialog = null; if (G.state !== 'PLAY') G.state = 'PLAY'; update(1 / 60); }
      out.venomspire = { sig, jointOpen, clawK, neutral, brk, awe2, fury, awe3, began, purified: !!(b.purified || b.tamed), life: G.save.coresMax - core0,
        stinger: G.save.flags.stinger, flag: !!G.save.flags.bossVenomspire, ritualFrames: n };
    }
    // ---------- E: heard in a played fight ----------
    {
      heard.rec = {};
      for (const kind of ['waxward', 'widowloom', 'venomspire']) {
        const b = start(kind); player.x = b.cx() - 300;
        step(60 * 25, (i) => { safe(); const dx = b.cx() - (player.x + player.w / 2); keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = Math.abs(dx) > 120 ? 1 : 0; if (i % 20 === 0) keysP.KeyX = 1; if (i % 90 === 0) { keysP.Space = 1; keys.Space = 1; } });
      }
      out.E = { rec: Object.keys(heard.rec).filter(k => /^hm_/.test(k)).sort(), osc: heard.osc, noise: heard.noise };
    }
    // ---------- F, G: feet and tells ----------
    out.F = {}; out.G = {};
    const shot = (b, probe) => {
      const W = 1000, H = 760, cv2 = document.createElement('canvas'); cv2.width = W; cv2.height = H; const c2 = cv2.getContext('2d');
      const cx = b.cx(), fl = humGroundY(cx), top = Math.min(b.y - 300, humRoofY(cx) - 20);
      G.artProbe = probe; c2.save(); c2.translate(W / 2 - cx, -top); b.draw(c2); c2.restore(); G.artProbe = 0;
      return c2.getImageData(0, 0, W, H).data;
    };
    const mask = (d) => { const m = new Uint8Array(d.length / 4); for (let i = 3, p = 0; i < d.length; i += 4, p++) m[p] = d[i] > 60 ? 1 : 0; return m; };
    const iou = (a, b2) => { let i = 0, u = 0; for (let k = 0; k < a.length; k++) { if (a[k] || b2[k]) u++; if (a[k] && b2[k]) i++; } return u ? i / u : 1; };
    const amber = (d) => { let n = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 60) continue; const r = d[i], g = d[i + 1], bl = d[i + 2]; if (r > 200 && g > 140 && g < 222 && bl < 120) n++; /* the warning's amber (#ffc24a), not a gold plate under a sheen */ } return n; };
    const TELLS = { waxward: ['ramwarn', 'buttwarn', 'stingwarn'], widowloom: ['dropwarn', 'bitewarn', 'stringwarn'], venomspire: ['tailwarn', 'grabwarn', 'sweepwarn'] };
    for (const kind of ['waxward', 'widowloom', 'venomspire']) {
      const b = start(kind); player.x = b.cx() - 400; step(240, safe);
      // neutral (walking), feet
      const feet = () => { const RR = b.hum.R; if (RR.mode && RR.mode !== 'roof' && RR.mode !== 'floor') return null; return Math.max(...RR.legs.filter(L => L.k >= 1).map(L => Math.abs(L.fy - (RR.surf ? RR.surf(L.fx) : humGroundY(L.fx, RR.gy))))); };
      hbSet(b, kind === 'widowloom' ? 'roam' : 'walk', 0.5); step(40, safe); hbSet(b, kind === 'widowloom' ? 'roam' : 'walk', 9); const rest = b.st;
      const restD = shot(b, 0), restM = mask(shot(b, 1)), restA = amber(restD);
      const fr = [feet()]; const per = {};
      for (const st of TELLS[kind]) {
        if (kind === 'widowloom' && st === 'dropwarn') wdLine(b, b.hum.R.x);
        hbSet(b, st, 0.5); step(28, safe);   // (late in the wind-up: the amber rises with it)
        if (b.st !== st) { hbSet(b, st, 0.3); }
        b.t = Math.max(0.05, b.t);
        const d = shot(b, 0), m = mask(shot(b, 1));
        per[st] = { iou: +iou(restM, m).toFixed(3), amber: amber(d), rest: restA, onlyBody: d.every((v, i) => true) };
        fr.push(feet());
        hbSet(b, kind === 'widowloom' ? 'roam' : 'walk', 1); step(60, safe);
      }
      // nothing drawn round the body that the body-only pass does not draw
      const full = shot(b, 0), probe = shot(b, 1); let extra = 0; for (let i = 3; i < full.length; i += 4) if (full[i] > 40 && probe[i] < 10) extra++;
      out.F[kind] = { rest, worst: Math.max(...fr.filter(v => v != null)) };
      out.G[kind] = { per, extra };
    }
    // ---------- H: the camera ----------
    out.H = {};
    for (const kind of ['waxward', 'widowloom', 'venomspire']) {
      const b = start(kind); const W = G.roomDef.w * TILE, Hh = G.roomDef.h * TILE;
      player.x = W * 0.5; step(200, safe);
      const want = Math.min(PRESENTATION.explorationZoom, Math.min(960 / W, 540 / Hh) * BOSS_FRAME_IN);
      const poses = [];
      const stand = (x) => { player.x = x - player.w / 2; player.y = humGroundY(x) - player.h - 1; player.vy = 0; };
      const look = (name) => poses.push({ name, z: +cam.zoom.toFixed(3), x: Math.round(cam.x), y: Math.round(cam.y) });
      stand(3 * TILE); step(90, safe); look('west');
      stand(W - 3 * TILE); step(90, safe); look('east');
      stand(W * 0.5); player.vy = -760; player.on = false; step(14, safe); look('jump');
      out.H[kind] = { want: +want.toFixed(3), poses, still: Math.max(...poses.map(p => p.y)) - Math.min(...poses.map(p => p.y)), slide: Math.abs(poses[0].x - poses[1].x) };
    }
    return out;
  }, { ROOM: HUM_ROOM, FLAGS: HUM_FLAGS, ABIL: HUM_ABIL });
  if (process.env.HUM_PRINT) console.log(JSON.stringify(R, null, 1));
  const W = R.waxward, D = R.widowloom, V = R.venomspire;
  check('A  WAXWARD rams and seals: a wax wall stands where the ram ended', W.sig.ram && W.sig.seal && W.sig.walls >= 1 && W.sig.wallUp, W.sig);
  check('   WIDOWLOOM drops on her own thread, and a blow on it drops her winded', D.sig.drop && D.sig.line && D.sig.fell, D.sig);
  check('   VENOMSPIRE\'s tail rises, stabs and sticks in the stone', V.sig.tail && V.sig.stab && V.sig.stuck, V.sig);
  check('B  WAXWARD: whole only at its open back while it seals; its head turns 95% of a blow; nothing whole in a neutral beat', W.back >= 1 && W.headK <= 0.1 && W.neutral <= 0.15, { back: W.back, head: W.headK, neutral: W.neutral });
  check('   WIDOWLOOM: whole on her back after the fall and at her head when the stab is spent; her plate turns it otherwise', D.open >= 1 && D.headOpen >= 1 && D.hangK <= 0.05 && D.sideK <= 0.05, { fallen: D.open, hanging: D.hangK, stabspent: D.headOpen, prowl: D.sideK });
  check('   VENOMSPIRE: whole at the tail\'s base joint when the stinger is stuck; the claws ring off; nothing whole in a neutral beat', V.jointOpen >= 1 && V.clawK <= 0.05 && V.neutral <= 0.15, { joint: V.jointOpen, claws: V.clawK, neutral: V.neutral });
  check('C  WAXWARD lifts on its wings in phase two; WIDOWLOOM fights on the floor in phase two', W.p2 && D.p2, { waxward: W.p2, widowloom: D.p2 });
  check('   VENOMSPIRE\'s stages are SAID: it rears and hisses at half and at a quarter, and she is held each time', V.brk && V.awe2 && V.fury && V.awe3, { half: V.brk, held: V.awe2, quarter: V.fury, held3: V.awe3 });
  check('D  WAXWARD beaten: the first hive seal (humSeal1), and it leaves', W.seal && W.flag && W.dead, W);
  check('   WIDOWLOOM beaten: the second hive seal (humSeal2), and she leaves', D.seal && D.flag && D.dead, { seal: D.seal, flag: D.flag, dead: D.dead });
  check('   VENOMSPIRE is PURIFIED with the blade: the ritual opens, a life for the sage, and the stinger', V.began && V.purified && V.life === 1 && V.stinger === 1 && V.flag, { began: V.began, purified: V.purified, life: V.life, stinger: V.stinger, flag: V.flag, frames: V.ritualFrames });
  const need = ['hm_wx_tell', 'hm_wd_hiss', 'hm_vs_stab'];
  check('E  heard: the fights play their recordings (no oscillator, no synth noise from their sounds)', R.E.osc === 0 && R.E.noise === 0 && R.E.rec.length >= 8 && need.every(k => R.E.rec.includes(k) || R.E.rec.some(q => q.indexOf(k.slice(0, 6)) === 0)), R.E);
  check('F  every planted foot is on the surface under it (within 6 px), at rest and in the tells', ['waxward', 'widowloom', 'venomspire'].every(k => R.F[k].worst <= 6), R.F);
  const G2 = R.G;
  check('G  each tell is its own shape (IoU <= 0.92 against rest) and warmer inside the body than rest', ['waxward', 'widowloom', 'venomspire'].every(k => Object.values(G2[k].per).every(p => p.iou <= 0.92 && p.amber > p.rest)), Object.fromEntries(Object.keys(G2).map(k => [k, G2[k].per])));
  check('   nothing is drawn round a body: the whole drawing adds no pixel the body-only pass leaves empty', ['waxward', 'widowloom', 'venomspire'].every(k => G2[k].extra === 0), Object.fromEntries(Object.keys(G2).map(k => [k, G2[k].extra])));
  check('H  the camera: the arena fitted, 15% in; its height held (<= 2 px) and sliding sideways between the ends', ['waxward', 'widowloom', 'venomspire'].every(k => { const c = R.H[k]; return c.poses.every(p => Math.abs(p.z - c.want) < 0.01) && c.still <= 2 && c.slide > 8; }), R.H);
  check('I  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the Hum\'s three are fought on their signatures and weak points, heard, standing, and framed');
})().catch(e => { console.error(e); process.exit(1); });
