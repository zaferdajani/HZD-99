// THE CAVE KEEPS ITS OWN COLOUR (owner, 2026-11-30, on a phone screenshot of the spider cave: "color
// saturation and contrast is horrible !!!!"). The cave set was painted a cold, saturated teal over deep
// blacks; the game had it reaching the screen as a flat purple-grey with lifted blacks (measured before
// the fix: FS1 saturation 0.13, its luminance spread 25 of 255, its black floor 26 and its hue 290 —
// violet). Five stages each took a little (js/spider-cave.js has the list): the grey-violet zone light,
// the far-plane pass that strips a painting of 80% of its colour, the grey rock palette and the lifts
// baked into the terrain, a black-and-violet veil over the depths, and the brightness lift. A sixth
// greyed the cave's mouth F4: a palette mixed halfway from the hive's amber to the cave's teal is grey.
//
// This photographs the finished frame of each room — the real build, the art loaded, the brightness
// setting at its default, nothing in the way (no foe, no hurt flash, no HUD) — and measures:
//   saturation  mean (max-min)/max over the pixels that are not black
//   spread      the 95th luminance percentile minus the 5th (Rec.709 luma, 0..255)
//   black       the 2nd luminance percentile: how black the frame's black is
//   hue         the chroma-weighted mean hue
// and fails if a cave room falls below the floors (set from the fixed state, with a margin) or its black
// rises over the ceiling, or its hue leaves the cold teal. The other zones are measured and printed (the
// sweep), not judged: a zone that is fine keeps its own look.
//
//   node tests/grade.cjs          (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };

// measured on the fixed state (2026-11-30): FS1 0.47 / 54 / 11, FS2 0.46 / 82 / 11, FS3 0.46 / 57 / 11,
// F5 0.47 / 48 / 6; hue 192-194. The floors leave about a fifth of headroom.
const CAVE = ['FS1', 'FS2', 'FS3', 'F5'];
const FLOOR = { sat: 0.36, spread: 38, black: 18, hue: [165, 215] };
// the mouth's hive end keeps the hive's warm colour: was 0.05-0.11 (the half-and-half palette), now 0.22
const MOUTH = { room: 'F4', sat: 0.16 };
// one room of every other zone, for the sweep (printed)
const SWEEP = ['A2', 'B2', 'C2', 'D2', 'X1', 'F2', 'E2', 'CV2'];

(async () => {
  console.log('── grade — the spider cave keeps the colour and the contrast of its painting; every zone measured');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.stack || e).slice(0, 400)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function' && typeof hscDrawBG === 'function', { timeout: 30000 });
  const shoot = (room) => page.evaluate(async (room) => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, crystal: 1, bossZero: 1, bossWaxward: 1, humSeal1: 1, wickWoke: 1 });
    sv.roomId = room; G.save = sv; startGame(sv); loadRoom(room);
    try {
      Object.defineProperty(G, 'dialog', { get: () => null, set: () => {}, configurable: true });
      Object.defineProperty(G, 'state', { get: () => 'PLAY', set: () => {}, configurable: true });
    } catch (e) {}
    G.toasts = []; G.wake = G.cut = G.panels = G.meet = G.tut = G.bossEntry = null;
    // the room's art, waited for (ROOM_ASSETS is measured by playing it; the cave's painted set besides)
    let want = []; try { want = (ROOM_ASSETS && ROOM_ASSETS[room] || []).slice(); } catch (e) {}
    if (ROOMS[room].zone === 'F' && ROOMS[room].silk) want.push(...Object.keys(MEDIA_SRC.images).filter(k => /^hsc_/.test(k)));
    for (const k of want) { try { mediaFetch(k, 1); } catch (e) {} }
    const t0 = Date.now();
    while (Date.now() - t0 < 20000) { await new Promise(r => setTimeout(r, 150)); if (want.every(k => { try { return mediaHas(k); } catch (e) { return true; } })) break; }
    // the room alone: nothing that fights, nothing that flashes, her standing a third of the way in
    const W = ROOMS[room].w * TILE, x = Math.min(W - 200, Math.max(300, W * 0.35)), g = groundColumnAt(x);
    window.drawHUD = function () {};
    const still = () => { G.enemies = []; G.projs = []; G.boss = null; G.flash = 0; G.impact = null; G.zoneToast = null; player.iT = 0; player.hurtT = 0;
      player.x = x; if (g) player.y = g[0] - player.h; player.vx = player.vy = 0; };
    still();
    // the brightness lift settles on its own looks (game.js liftProbe): give it its time, held still
    for (let i = 0; i < 16; i++) { still(); await new Promise(r => setTimeout(r, 200)); }
    await new Promise(r => requestAnimationFrame(r)); await new Promise(r => requestAnimationFrame(r));
    const cv = document.querySelector('canvas'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    const L = []; let sS = 0, nS = 0, hx = 0, hy = 0;
    for (let i = 0; i < d.length; i += 8) {
      const r = d[i], gg = d[i + 1], b = d[i + 2];
      L.push(0.2126 * r + 0.7152 * gg + 0.0722 * b);
      const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), ch = mx - mn;
      if (mx > 15) { sS += ch / mx; nS++; }
      if (ch > 6) { let h = mx === r ? ((gg - b) / ch) % 6 : mx === gg ? (b - r) / ch + 2 : (r - gg) / ch + 4; h *= Math.PI / 3; hx += Math.cos(h) * ch; hy += Math.sin(h) * ch; }
    }
    L.sort((a, b) => a - b);
    const p = (q) => L[Math.floor(q * (L.length - 1))];
    let hue = Math.atan2(hy, hx) * 180 / Math.PI; if (hue < 0) hue += 360;
    return { room, sat: +(sS / Math.max(1, nS)).toFixed(3), spread: +(p(0.95) - p(0.05)).toFixed(1), black: +p(0.02).toFixed(1), mean: +(L.reduce((a, b) => a + b, 0) / L.length).toFixed(1), hue: Math.round(hue) };
  }, room);

  const M = {};
  for (const r of CAVE.concat([MOUTH.room], SWEEP)) M[r] = await shoot(r);
  for (const r of CAVE) {
    const m = M[r];
    check('the cave room ' + r + ' keeps its painting\'s colour: saturation ' + m.sat + ' (floor ' + FLOOR.sat + '), hue ' + m.hue + ' (cold teal ' + FLOOR.hue.join('-') + ')',
      m.sat >= FLOOR.sat && m.hue >= FLOOR.hue[0] && m.hue <= FLOOR.hue[1], m);
    check('   ...and its contrast: luminance spread ' + m.spread + ' (floor ' + FLOOR.spread + '), black ' + m.black + ' (ceiling ' + FLOOR.black + ')',
      m.spread >= FLOOR.spread && m.black <= FLOOR.black, m);
  }
  check('the cave\'s mouth ' + MOUTH.room + ' is not the grey half-way between the hive and the cave: saturation ' + M[MOUTH.room].sat + ' (floor ' + MOUTH.sat + ')', M[MOUTH.room].sat >= MOUTH.sat, M[MOUTH.room]);
  console.log('info the sweep, one room a zone (saturation / spread / black / mean / hue):');
  for (const r of SWEEP) console.log('info   ' + r.padEnd(4) + ' ' + [M[r].sat, M[r].spread, M[r].black, M[r].mean, M[r].hue].join(' / '));
  check('no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the spider cave reaches the screen in its own cold teal, with real blacks and its contrast; the other zones measured');
})().catch(e => { console.error(e); process.exit(1); });
