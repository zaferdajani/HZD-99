// THE SKILL REELS (owner, 2026-11-29, of the Neural Tree: "The graphics does not
// show the actual special move or skill ... still using the linear circles and
// linear attacks. It does not show any flashy effect that encourages the player
// to unlock it").
//
// The tree's window used to draw her standing in one still cell with a circle
// of code light beside it — a promise drawn by hand. This films the PROMISE
// KEPT: the shipped build boots, she is given the skill, the real update()
// plays the move through her real input, and the real draw() paints it with
// her fired strips, the slash sheet and the game's own effects. A crop around
// her, a frame every fifth step, packed into one sheet per skill:
//
//   assets/ui/skills/<id>.webp     6 columns x 3 rows of FWxFH, 12 frames a second (1.5 s)
//
// The window plays the sheet; the node shows its PEAK frame. What the tree
// shows is therefore exactly what the move looks like in play — if the move
// itself looks thin, the reel says so, and the fix belongs in the game, not in
// the tree (RULE ZERO: authored once, every other tier derived by a tool).
//
//   node tools/skillreel.cjs [--only=reach,wave] [--out=assets/ui/skills]
//
// Serve the repo first (tests/serve.cjs; TEST_PORT picks the port).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PORT = +(process.env.TEST_PORT || 8220);
const arg = (k, d) => { const a = process.argv.find(s => s.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const OUT = path.resolve(arg('out', path.join(__dirname, '..', 'assets', 'ui', 'skills')));
const ONLY = arg('only', '');
// the card's window is 228 x 176 (charmenu.js skillLayout().demo); filmed at 1.5x
const FW = 342, FH = 264, COLS = 6, N = 18, EVERY = 5;   // 60 Hz / 5 = 12 frames a second

// ---------------------------------------------------------------------------
// The programme. Each runs page-side with R (below). `zoom` is world units
// across the frame; `lead` pushes the crop ahead of her facing.
// ---------------------------------------------------------------------------
const REELS = {
  // THE LONG RAKE: the three-hit chain, the finisher opening into the full arc
  reach: { weapon: 'claws', zoom: 200, foe: 105, script: async (R) => {
    for (let i = 0; i < 3; i++) { R.press('ATK'); await R.run(0.3); R.release('ATK'); await R.run(0.06); }
  } },
  // QUANTUM CLAW: every cut throws a wave off the claws
  wave: { weapon: 'claws', zoom: 260, foe: 140, script: async (R) => {
    for (let i = 0; i < 3; i++) { R.press('ATK'); await R.run(0.3); R.release('ATK'); await R.run(0.06); }
  } },
  // PREDICTIVE REFLEX: she is struck, and the guard holds longer
  reflex: { weapon: 'claws', zoom: 180, lead: 0, hurtable: 1, script: async (R) => {
    await R.run(0.2);
    player.iT = 0; player.hurt(1, player.x + 90, 'reel');
    await R.run(1.8);
  } },
  // OVERVOLT ROUTER: the EMP bolt, for less charge
  router: { weapon: 'claws', zoom: 280, foe: 190, volts: 1, script: async (R) => {
    await R.run(0.15);
    R.press('CAST'); await R.run(0.6); R.release('CAST');
    player.castCD = 0; R.press('CAST'); await R.run(0.7); R.release('CAST');
  } },
  // TRIPLE THRUSTER: up, up, and up again
  triple: { weapon: 'claws', zoom: 260, lead: 0, follow: 2, script: async (R) => {
    for (let i = 0; i < 3; i++) { R.press('JUMP'); R.hold('JUMP', 1); await R.run(0.3); R.hold('JUMP', 0); await R.run(0.06); }
    await R.run(0.9);
  } },
  // PURITY EDGE: the crystal's cut on a corrupted machine
  purity: { weapon: 'single', zoom: 200, foe: 100, script: async (R) => {
    for (let i = 0; i < 3; i++) { R.press('ATK'); await R.run(0.3); R.release('ATK'); await R.run(0.06); }
  } },
  // RISING CUT: the up-slash launches what it hits, and lifts her with it
  risecut: { weapon: 'single', zoom: 240, foe: 40, foeKind: 'flier', foeUp: 46, follow: 2, script: async (R) => {
    R.hold('UP', 1); await R.run(0.1);
    R.press('ATK'); await R.run(0.25); R.release('ATK'); R.hold('UP', 0);
    await R.run(1.2);
  } },
  // PURIFIER PLUNGE: the down-strike rings the floor where it lands
  plunge: { weapon: 'single', zoom: 330, foe: 0.001, script: async (R) => {
    // she is in the air over its back (a ledge's height), and drives straight down onto it
    player.x = R.foe.x + R.foe.w / 2 - player.w / 2; player.y = R.floor - player.h - 120;
    player.vx = 0; player.vy = 0; player.on = false;
    await R.run(0.12);
    R.hold('DOWN', 1); R.press('ATK'); await R.run(0.5); R.release('ATK');
    await R.run(0.5); R.hold('DOWN', 0); await R.run(0.3);
  } },
  // THE POWERS A GUARDIAN HANDS OVER (grantMod's card plays the same window): the dash, the jets' second
  // jump. (The wall is not filmed yet: no room has a clear wall with open floor
  // before it that a crop can frame without the HUD; its card keeps the drawn demo.)
  dash: { weapon: 'claws', zoom: 330, lead: 70, script: async (R) => {
    await R.run(0.15); R.hold('RIGHT', 1); R.press('DASH'); await R.run(0.6); R.hold('RIGHT', 0); await R.run(0.5);
  } },
  djump: { weapon: 'claws', zoom: 300, lead: 0, follow: 2, script: async (R) => {
    R.press('JUMP'); R.hold('JUMP', 1); await R.run(0.32); R.hold('JUMP', 0); await R.run(0.06);
    R.press('JUMP'); R.hold('JUMP', 1); await R.run(0.32); R.hold('JUMP', 0); await R.run(0.8);
  } },
  // THE RETURNING BLADE: the joined blade thrown, and caught
  boomer: { weapon: 'joined', zoom: 300, foe: 230, script: async (R) => {
    R.hold('ATK', 1); await R.run(0.7); R.hold('ATK', 0);
    await R.run(1.3);
  } },
};

function installReel(cfg) {
  const R = window.REEL = { t: 0, frames: [], errors: [] };
  window.addEventListener('error', e => R.errors.push(String(e.message)));
  const _now = performance.now.bind(performance);
  window.requestAnimationFrame = () => 0;                    // the reel drives the loop
  const base = _now(), dbase = Date.now();
  performance.now = () => base + R.t * 1000;
  Date.now = () => dbase + Math.round(R.t * 1000);
  sfx = () => {}; if (typeof playBuf === 'function') playBuf = () => {};
  // the card shows HER move: the stand-in foe's infection smoke drifting over it hid the effect (2026-12-01)
  if (typeof infEyeSpawn === 'function') infEyeSpawn = () => null;
  const DT = 1 / 60;
  const K = a => KEYB[a][0];
  R.tap = [];
  R.hold = (a, on) => { keys[K(a)] = on ? 1 : 0; };
  R.press = (a) => { keysP[K(a)] = 1; keys[K(a)] = 1; R.tap.push(K(a)); };
  R.release = (a) => { keys[K(a)] = 0; };
  R.clearKeys = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
  const ST = document.createElement('canvas'); ST.width = cfg.FW; ST.height = cfg.FH;
  const S = ST.getContext('2d');
  R.focus = null; R.spec = null; R.step_i = 0;
  R.grab = () => {
    try { draw(R.t * 1000); } catch (e) { R.errors.push('draw: ' + e); }
    const sp = R.spec, rs = cv.width / 960;
    const cw = sp.zoom, ch = cw * cfg.FH / cfg.FW;
    // she is the subject; the crop sits a little ahead of her, along her facing
    let fx = player.x + player.w / 2 + (player.face || 1) * (sp.lead != null ? sp.lead : (sp.foe || 0) / 2);
    // her FEET sit a fifth of the way up the frame: she stands on something
    const feet = sp.follow ? Math.min(R.floor, player.y + player.h + (sp.follow > 1 ? ch * 0.25 : 0)) : R.floor;
    let fy = feet - ch * 0.3;
    if (!R.focus) R.focus = { x: fx, y: fy };
    R.focus.x += (fx - R.focus.x) * 0.25; R.focus.y += (fy - R.focus.y) * 0.25;
    // the game's own world-to-screen: the camera's zoom is about the frame's middle
    const z = cam.zoom || 1, ox = camSX() + 480 * (1 - 1 / z), oy = camSY() + 270 * (1 - 1 / z);
    const W = cw * z, H = ch * z;
    const sx = Math.max(0, Math.min(960 - W, (R.focus.x - ox) * z - W / 2));
    const sy = Math.max(0, Math.min(540 - H, (R.focus.y - oy) * z - H / 2));
    S.clearRect(0, 0, cfg.FW, cfg.FH);
    S.drawImage(cv, sx * rs, sy * rs, W * rs, H * rs, 0, 0, cfg.FW, cfg.FH);
    R.frames.push(ST.toDataURL('image/png'));
  };
  R.step = () => {
    update(DT); clearP();
    for (const k of R.tap) keys[k] = 0;
    R.tap.length = 0;
    R.t += DT;
    player.hp = player.hpMax || player.hp;
    G.toasts = []; G.dialog = null; G.zoneToast = null;   // no lesson, toast or room title over the move
    // the foe holds its ground until her blow lands; then the blow moves it, as it would in play
    if (R.foe && R.foe.hp < 999) R.hit = 1;
    if (R.foe && !R.hit) { R.foe.x = R.foeX; if (R.spec.foeUp) { R.foe.y = R.foeY; R.foe.vy = 0; } }
    if (R.foe) { if (R.foe.hp < 5) R.foe.hp = 999; R.foe.dead = false; }
    if ((R.step_i++ % cfg.EVERY) === 0 && R.frames.length < cfg.N) R.grab();
  };
  R.run = async (sec) => { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) R.step(); };
  R.warm = async (ms) => {
    const t0 = _now();
    while (_now() - t0 < ms) {
      try { draw(R.t * 1000); } catch (e) {}
      await new Promise(r => setTimeout(r, 50));
      const pend = Object.keys(MEDIA_PEND).filter(k => MEDIA_PEND[k] && !(MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth)).length;
      if (_now() - t0 > 900 && pend === 0) break;
    }
  };
  // one reel: a fresh save holding the skill and the weapon it needs, the arena, the move
  R.film = async (id, sp) => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, sawScrap: 1, glideHint: 1 });
    if (sp.weapon !== 'claws') Object.assign(sv.flags, { crystal: 1 });
    if (sp.weapon === 'joined') Object.assign(sv.flags, { crystal2: 1, connector: 1 });
    sv.weaponMode = sp.weapon;
    sv.abil = { dash: 1, djump: 1, wall: 1, emp: 1, key: 1 };
    if (typeof MOD_LESSON !== 'undefined') for (const k in MOD_LESSON) sv.flags['les_' + k] = 1;
    sv.skills = ['mind', id];
    startGame(sv); G.dialog = null; G.state = 'PLAY';
    loadRoom(sp.room || cfg.ROOM); G.bossEntry = null;
    if (typeof beastPreload === 'function') try { beastPreload(G.roomDef.zone); } catch (e) {} G.boss = null; G.enemies = []; G.dialog = null; G.state = 'PLAY';
    R.floor = cfg.FLOOR_Y;
    player.x = sp.x || cfg.X; player.y = R.floor - player.h; player.vx = player.vy = 0; player.on = true; player.face = 1;
    if (sp.volts) player.volts = 100;
    // she is not struck in a reel unless being struck is the skill (Predictive Reflex)
    if (!sp.hurtable) player.hurt = function () { return false; };
    R.foe = null; R.hit = 0;
    R.clearKeys();
    for (let i = 0; i < 40; i++) { update(DT); clearP(); G.dialog = null; G.state = 'PLAY'; player.iT = 0; }
    player.face = 1; R.floor = player.y + player.h;
    // the foe stands on the ground she stands on, facing her
    if (sp.foe) {
      const kind = sp.foeKind || cfg.FOE;
      const e = new Enemy(kind, player.x + player.w / 2 + sp.foe - EKIND[kind].w / 2, R.floor - EKIND[kind].h - (sp.foeUp || 0));
      e.hp = 999; e.face = -1; G.enemies.push(e); R.foe = e; R.foeX = e.x;
      for (let i = 0; i < 10; i++) { update(DT); clearP(); }
      R.foe.x = R.foeX; R.foeY = R.foe.y;
    }
    await R.warm(3000);
    // a half second of the world running, unfilmed: the foe has noticed her and stands its ground
    R.frames = []; R.focus = null; R.step_i = 1;
    for (let i = 0; i < 30; i++) { update(DT); clearP(); G.toasts = []; if (R.foe) R.foe.x = R.foeX; }
    R.step_i = 0;
    await sp.script(R);
    while (R.frames.length < cfg.N) R.step();      // the tail: she settles
    if (R.foe) R.errors.push('foe ' + id + ': ' + [G.enemies.indexOf(R.foe), Math.round(R.foe.x - player.x), Math.round(R.foe.y), R.foe.dead, R.foe.hp].join(','));
    return R.frames.splice(0);
  };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof draw === 'function', { timeout: 60000 });
  await p.evaluate(() => { const L = document.getElementById('cbload'); if (L) L.remove(); });
  const cfg = { FW, FH, N, EVERY, ROOM: arg('room', 'A3'), X: +arg('x', 560), FLOOR_Y: +arg('floor', 15 * 32), FOE: arg('foe', 'crawler') };
  await p.evaluate(`(${installReel.toString()})(${JSON.stringify(cfg)})`);
  const want = ONLY ? ONLY.split(',') : Object.keys(REELS);
  const report = {};
  for (const id of want) {
    const sp = REELS[id]; if (!sp) { console.log('no reel for ' + id); continue; }
    const spec = { ...sp, script: undefined };
    const frames = await p.evaluate(async ({ id, spec, src }) => {
      const sp = { ...spec, script: eval('(' + src + ')') };
      REEL.spec = sp;
      return REEL.film(id, sp);
    }, { id, spec, src: sp.script.toString() });
    // the sheet, packed in the page (its encoder) from the frames it grabbed
    const webp = await p.evaluate(async ({ frames, FW, FH, COLS }) => {
      const rows = Math.ceil(frames.length / COLS);
      const sh = document.createElement('canvas'); sh.width = FW * COLS; sh.height = FH * rows;
      const g = sh.getContext('2d');
      for (let i = 0; i < frames.length; i++) {
        const im = new Image(); im.src = frames[i]; await im.decode();
        g.drawImage(im, (i % COLS) * FW, Math.floor(i / COLS) * FH);
      }
      return sh.toDataURL('image/webp', 0.8);
    }, { frames, FW, FH, COLS });
    const buf = Buffer.from(webp.split(',')[1], 'base64');
    fs.writeFileSync(path.join(OUT, id + '.webp'), buf);
    report[id] = { frames: frames.length, bytes: buf.length };
    console.log(id.padEnd(8), frames.length + ' frames', (buf.length / 1024).toFixed(0) + ' KB');
  }
  const pe = await p.evaluate(() => REEL.errors.slice(0, 5));
  if (pe.length || errs.length) console.log('errors', pe.concat(errs.slice(0, 5)));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
