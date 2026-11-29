// THE CLIP THE OWNER APPROVES THE GEAR FROM (js/gearworn.js is off until he does).
//
// The real game, two copies in lockstep from the same save, the same seed and the same keys: on the
// left she is drawn as she ships (the switch off), on the right with the kit on her. Driven through
// the game's own mainLoop (update + draw) on a held clock — performance.now advances exactly 1/30 s a
// frame, so every flicker, flame and stride is on game time, never on how busy this machine is.
// Rendered at the top detail tier and cropped round her, so 2 px of boot are 4 px of video.
//
// Sequence, each way she can face: run, turn, jump, air jump, land, dash, attack, recover. Then the
// same with each item alone (boots, pack, shirt). Writes gear_worn_preview.mp4 OUTSIDE the repo (a clip
// to judge from is sent to the owner, never archived: tests/archive-clean.cjs) — GEARCLIP_OUT picks the folder
//
//   node tools/gearclip.cjs            (serve the repo on :8220 first: node tests/serve.cjs)
//   GEARCLIP_ROOM=B2 node tools/gearclip.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const PORT = process.env.TEST_PORT || 8220;
const ROOM = process.env.GEARCLIP_ROOM || 'D1';
const OUT = process.env.GEARCLIP_OUT || require('os').tmpdir();
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'gearclip-'));
const FPS = 30, PANEL = 620, CROP = 170;          // CROP: game units round her, drawn PANEL px
// one take: [frame, key, down?]
const take = (fwd, back) => [
  [0, fwd, 1], [34, fwd, 0], [35, back, 1], [56, back, 0], [57, fwd, 1],              // run, turn, run back the first way
  [64, 'Space', 1], [70, 'Space', 0],                                                  // jump
  [80, 'Space', 1], [84, 'Space', 0],                                                  // air jump (the boots)
  [112, fwd, 0],                                                                       // land, stand
  [118, 'ShiftLeft', 1], [120, 'ShiftLeft', 0],                                        // dash (the pack)
  [138, 'KeyX', 1], [140, 'KeyX', 0], [150, 'KeyX', 1], [152, 'KeyX', 0],              // attack, twice
];
const TAKES = [
  { name: 'ALL GEAR — facing right first', keys: take('ArrowRight', 'ArrowLeft'), len: 185, only: null },
  { name: 'ALL GEAR — facing left first', keys: take('ArrowLeft', 'ArrowRight'), len: 185, only: null },
  { name: 'BOOTS ALONE (air-jump gear)', keys: take('ArrowRight', 'ArrowLeft'), len: 185, only: 'boots' },
  { name: 'PACK ALONE (dash jets)', keys: take('ArrowRight', 'ArrowLeft'), len: 185, only: 'jets' },
  { name: 'HIDE SHIRT ALONE', keys: take('ArrowRight', 'ArrowLeft'), len: 185, only: 'shirt' },
];

async function open(browser, on) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  page.on('pageerror', e => console.log('  page error (' + (on ? 'on' : 'off') + '): ' + e));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html' + (on ? '?gear=1' : '?gear=0'), { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  await page.evaluate(async ({ ROOM }) => {
    window.__clip = {};
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, shellOwned: 1, shellOn: 1 });
    sv.abil = Object.assign(sv.abil || {}, { dash: 1, djump: 1, wall: 1 });
    sv.roomId = ROOM; window.__clip.sv = sv;
    G.save = JSON.parse(JSON.stringify(sv)); startGame(G.save); loadRoom(ROOM);
    if (typeof qualSet === 'function') qualSet('ultra');
    gearWornLoad();
    const t0 = Date.now();
    while (Date.now() - t0 < 25000 && (Object.keys(MEDIA_PEND).length || !GEAR_WORN.fit || Object.keys(window.GEAR_FIT.images).some(k => !(MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth)))) await new Promise(r => setTimeout(r, 60));
    const realRAF = window.requestAnimationFrame;
    await new Promise(r => realRAF(r)); window.requestAnimationFrame = () => 0; await new Promise(r => setTimeout(r, 40));
  }, { ROOM });
  return page;
}
// start a take: the same save, room, seed and clock in both pages
const begin = (page, only) => page.evaluate(({ only }) => {
  const C = window.__clip;
  C.clk = 500000; C.seed = 11; C.f = 0;
  performance.now = () => C.clk;
  Math.random = () => { C.seed = (C.seed * 16807) % 2147483647; return (C.seed - 1) / 2147483646; };
  G.save = JSON.parse(JSON.stringify(C.sv)); startGame(G.save); loadRoom(C.sv.roomId);
  G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null; G.enemies = []; G.boss = null; G.toasts = [];
  for (const k in keys) keys[k] = 0;
  G.gearWornOnly = only;
  // settle on the floor
  for (let i = 0; i < 20; i++) { C.clk += 1000 / 30; mainLoop(C.clk); }
}, { only });
const step = (page, presses, label, CROP, PANEL) => page.evaluate(({ presses, label, CROP, PANEL }) => {
  const C = window.__clip;
  for (const [k, v] of presses) { keys[k] = v; if (v) keysP[k] = 1; }
  C.clk += 1000 / 30; mainLoop(C.clk);
  for (const k in keysP) delete keysP[k];
  C.f++;
  const cv = document.querySelector('canvas'), k = cv.width / 960;
  const px = worldScreenX(player.x + player.w / 2) * k, py = worldScreenY(player.y + player.h) * k;
  const z = typeof worldZoom === 'function' ? worldZoom() : 1, side = CROP * z * k;
  const o = document.createElement('canvas'); o.width = PANEL; o.height = PANEL; const x = o.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, PANEL, PANEL);
  // (held inside the frame: past the room's edge there is nothing drawn)
  const sx = Math.max(0, Math.min(cv.width - side, px - side / 2)), sy = Math.max(0, Math.min(cv.height - side, py - side * 0.72));
  x.drawImage(cv, sx, sy, side, side, 0, 0, PANEL, PANEL);
  x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(0, PANEL - 46, PANEL, 46);
  x.fillStyle = '#e8f2f0'; x.font = '600 19px sans-serif'; x.fillText(label, 12, PANEL - 25);
  x.font = '14px monospace'; x.fillStyle = '#9fb5b0';
  const d = typeof GEAR_WORN !== 'undefined' && GEAR_WORN.drawn;
  x.fillText((G.lastStrip || G.heroDrawn || '') + '  face ' + (player.faceVis < 0 ? 'L' : 'R') + (d && d.items && d.items.length ? '  ' + d.items.join(' ') : ''), 12, PANEL - 8);
  return o.toDataURL('image/jpeg', 0.9);
}, { presses, label, CROP, PANEL });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const [off, on] = await Promise.all([open(browser, false), open(browser, true)]);
  let n = 0;
  for (const T of TAKES) {
    await begin(off, null); await begin(on, T.only);
    for (let f = 0; f < T.len; f++) {
      const presses = T.keys.filter(s => s[0] === f).map(s => [s[1], s[2]]);
      const [a, b] = await Promise.all([step(off, presses, 'AS SHIPPED (switch off)', CROP, PANEL), step(on, presses, T.name, CROP, PANEL)]);
      const base = path.join(TMP, String(n++).padStart(5, '0'));
      fs.writeFileSync(base + '_a.jpg', Buffer.from(a.split(',')[1], 'base64'));
      fs.writeFileSync(base + '_b.jpg', Buffer.from(b.split(',')[1], 'base64'));
    }
    console.log('  take: ' + T.name);
  }
  await browser.close();
  // side by side, 1280 x 720
  const listA = path.join(TMP, 'a_%05d.jpg'), listB = path.join(TMP, 'b_%05d.jpg');
  for (const f of fs.readdirSync(TMP)) { const m = f.match(/^(\d+)_([ab])\.jpg$/); if (m) fs.renameSync(path.join(TMP, f), path.join(TMP, m[2] + '_' + m[1] + '.jpg')); }
  const out = path.join(OUT, 'gear_worn_preview.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', listA, '-framerate', String(FPS), '-i', listB,
    '-filter_complex', '[0:v][1:v]hstack=inputs=2,pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=0x0b1016[v]', '-map', '[v]',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', out]);
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('wrote ' + path.relative(ROOT, out) + ' (' + (fs.statSync(out).size / 1048576).toFixed(1) + ' MB, ' + (n / FPS).toFixed(1) + ' s)');
})();
