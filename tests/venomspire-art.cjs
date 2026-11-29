// VENOMSPIRE FROM THE OWNER'S PARTS (2026-11-29: his articulated kit, assets/source/hum/venomspire_kit —
// twelve plates, forty-three placed every frame; cut and measured by tools/vsparts.cjs, laid on the rig by
// js/venomspire.js vsDrawArt). The fight is the one tests/hum-bosses.cjs holds; this holds the drawing:
//   A  every plate in rig.json is on disk, registered, loaded — and the scorpion is drawn FROM them (not the
//      stand-in), forty-three placed: head, back, six links and the telson, two claws of five, eight legs of three
//   B  WHAT LOOKS SHARP CUTS: the telson's drawn point is the point the stab strikes, in the wind-up, the stab
//      and stuck (within 2 px), and there is ink there
//   C  its feet stand ON the ground: under each planted foot the drawing's lowest ink is the floor (+-5 px)
//   D  the tells are amber INSIDE the acting part: the tail strike's at the telson, the grab's and the sweep's
//      at the claws, and nothing is drawn round the body that the body-only pass leaves empty
//   E  the jaws open and close on their own hinges (the grab's wind-up opens them wide, the bite shuts them)
//   F  the weak point shows: stuck, the tail's base link goes the pale membrane; walking it is plated
//   G  purified, the corruption's violet lights go out and the plates come clean
//   H  until the plates land the stand-in draws (never a gap); no page errors
//   I  IT LOOKS LIKE HIS PLATE (owner, 2026-11-29, of the first assembly: "you have the parts, but you are
//      failing at actually putting them together in a natural way"): at rest, facing left as the plate does, its
//      silhouette and the plate's (assets/source/hum/gpt/venomspire_plate.png, keyed) are fitted to one box and
//      overlap by 0.62 or more, and are the same shape of box (long and low, not a tall curl); the first assembly
//      measured 0.45 and 1.72 against the plate's 2.79 — its BODY, below the top of its back: the tail is J
//   K  ITS BODY IS CURVED (2026-11-29: "your error is that the body is not curved and so strait !"): its back is
//      laid as its seven bands along a spine that humps over the middle and, arched, rises into the tail's root;
//      I measures the plate's placements with that curve flattened
//   J  ITS TAIL AS HE DESCRIBED IT (2026-11-29, of the plate's tail: "It's oval instead of rounded bend ... more
//      of a round thing, lifted upward, elegant", "the base of the tail is wider ... until it reaches the venom
//      gland", "we can stretch the tail further to the front, as these connectors hide metallic thread"): at
//      rest one round arc (every joint turns it by the same angle), lifted well over the back, the links
//      narrowing from the root, strung out on their cable
//   node tests/venomspire-art.cjs     (needs the repo served on :8220)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { SETUP, HUM_ROOM, HUM_FLAGS, HUM_ABIL } = require('./gauntlet/hum-arenas.cjs');
const PORT = process.env.TEST_PORT || 8220, ROOT = path.join(__dirname, '..');
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── venomspire-art — the scorpion drawn from the owner\'s parts: plates, the sting\'s point, feet, tells, jaws, weak point');
  const rig = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/characters/hum/venomspire/rig.json'), 'utf8'));
  const missing = Object.keys(rig.parts).filter(p => !fs.existsSync(path.join(ROOT, 'assets/characters/hum/venomspire', p + '.webp')));
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  await page.evaluate(SETUP);
  // H first: before a plate is in, the stand-in draws
  const pre = await page.evaluate(({ ROOM, FLAGS, ABIL }) => {
    window.requestAnimationFrame = () => 0;
    let h = 7; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1 }, FLAGS); sv.abil = Object.assign({}, ABIL); sv.weaponMode = 'joined';
    startGame(sv); loadRoom(ROOM.venomspire); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null;
    window.__b = G.boss;
    window.VS_STANDIN = 1;
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 760; const c = cv.getContext('2d');
    const b = G.boss; c.translate(500 - b.cx(), -(b.y - 380)); let threw = null; try { b.draw(c); } catch (e) { threw = String(e); }
    const d = c.getImageData(0, 0, 1000, 760).data; let ink = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) ink++;
    window.VS_STANDIN = 0;
    return { ink, threw, registered: Object.keys(MEDIA_SRC.images).filter(k => /^vs_/.test(k)).sort() };
  }, { ROOM: HUM_ROOM, FLAGS: HUM_FLAGS, ABIL: HUM_ABIL });
  for (let i = 0; i < 150 && !(await page.evaluate(() => { vsArt(); return !!vsArt(); })); i++) await new Promise(r => setTimeout(r, 100));
  const plateB64 = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets/source/hum/gpt/venomspire_plate.png')).toString('base64');
  const R = await page.evaluate(async (plateSrc) => {
    const b = window.__b, H = b.hum, out = {};
    const clear = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
    const safe = () => { player.iT = 99; player.cores = player.maxCores(); player.dead = false; };
    const step = (n) => { for (let i = 0; i < n; i++) { clear(); safe(); if (G.dialog || G.cut || G.state !== 'PLAY') { G.dialog = G.cut = null; G.state = 'PLAY'; } update(1 / 60); } };
    const W = 1000, Hh = 760;
    let org = [0, 0];
    const shot = (probe) => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const c = cv.getContext('2d');
      org = [W / 2 - b.cx(), -(b.y - 380)];
      G.artProbe = probe; c.translate(org[0], org[1]); b.draw(c); G.artProbe = 0;
      return c.getImageData(0, 0, W, Hh).data;
    };
    const A = (d, x, y) => { x = Math.round(x + org[0]); y = Math.round(y + org[1]); if (x < 0 || y < 0 || x >= W || y >= Hh) return 0; return d[(y * W + x) * 4 + 3]; };
    const isAmber = (d, i) => d[i + 3] > 60 && d[i] > 200 && d[i + 1] > 140 && d[i + 1] < 222 && d[i + 2] < 120;
    const amberAt = (d) => { let n = 0, sx = 0; for (let i = 0, p = 0; i < d.length; i += 4, p++) if (isAmber(d, i)) { n++; sx += p % W; } return { n, x: n ? sx / n - org[0] : null }; };
    player.x = H.R.x + b.face * 330; step(40);
    // A: drawn from the plates — count the plates' own images drawn in one frame
    const parts = vsArt(); const byIm = new Map(); for (const p in parts) { byIm.set(parts[p].im, p); byIm.set(parts[p].far, p); }
    const cnt = {}; const di = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im) { const p = byIm.get(im); if (p) cnt[p] = (cnt[p] || 0) + 1; return di.apply(this, arguments); };
    hbSet(b, 'walk', 9); step(30); shot(0);
    CanvasRenderingContext2D.prototype.drawImage = di;
    out.A = { art: !!parts, cnt, total: Object.values(cnt).reduce((a, v) => a + v, 0) };
    // C: feet on the floor (walking)
    const feetGap = () => {
      const d = shot(1); let worst = 0; const per = [];
      // (a far foot is set higher on the screen than its near twin at the same x — depth on the oblique — so
      // the ink under it is its twin's: the near feet are measured by their ink, every foot by its drawn sole)
      let soleWorst = 0;
      H.R.legs.forEach((L, i) => { const f = H.artFeet[i]; if (L.k >= 1 && f) soleWorst = Math.max(soleWorst, Math.abs(f.sole[1] - humFootScreen(L)[1]), Math.abs(f.sole[0] - humFootScreen(L)[0])); });
      for (const L of H.R.legs) {
        if (L.k < 1 || humProject(H.R, L.hx, 0, L.hz)[2] < 0) continue;
        const f = humFootScreen(L); let low = null;
        for (let y = f[1] + 20; y > f[1] - 40; y--) { let any = false; for (let x = f[0] - 6; x <= f[0] + 6; x++) if (A(d, x, y) > 60) { any = true; break; } if (any) { low = y; break; } }
        const gap = low == null ? 99 : Math.abs(low - f[1]); per.push(Math.round(gap)); worst = Math.max(worst, gap);
      }
      return { worst, per, soleWorst: +soleWorst.toFixed(2) };
    };
    out.C = feetGap();
    // F (walking first): the base link's colour near the joint
    const pale = (d) => { const j = vsJoint(b); let n = 0, L = 0; for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) { const X = Math.round(j[0] + x + org[0]), Y = Math.round(j[1] + y + org[1]); if (X < 0 || Y < 0 || X >= W || Y >= Hh) continue; const i = (Y * W + X) * 4; if (d[i + 3] > 200) { n++; L += (d[i] + d[i + 1] + d[i + 2]) / 3; } } return n ? Math.round(L / n) : 0; };
    out.F = { walk: pale(shot(0)) };
    // B and D: the tail strike — the drawn point against the strike point, through the wind-up, the stab and stuck
    const tipNow = () => { const T = vsTailPts(b), q = T[T.length - 1], q0 = T[T.length - 2]; return vsW(b, q[0] + (q[0] - q0[0]) * 0.2, q[1] + (q[1] - q0[1]) * 0.2); };
    const B = { worst: 0, frames: 0, ink: 0, states: {} };
    hbSet(b, 'tailwarn', VS.tailWarn);
    let restAmber = null;
    for (let i = 0; i < 200 && B.frames < 120; i++) {
      step(1);
      if (!/^(tailwarn|tailstab|stuck)$/.test(b.st)) break;
      const d = shot(0), t = tipNow(), a = H.artTip;
      const e = Math.hypot(a[0] - t[0], a[1] - t[1]); B.worst = Math.max(B.worst, e); B.frames++; B.states[b.st] = (B.states[b.st] || 0) + 1;
      let ink = 0; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (A(d, a[0] + x, a[1] + y) > 60) ink++;
      if (ink) B.ink++;
      if (b.st === 'tailwarn' && b.t < 0.15 && !out.Dtail) { const am = amberAt(d); out.Dtail = { n: am.n, x: am.x, telson: a[0], body: H.R.x, stingL: +(H.artStingL || 0).toFixed(1) }; }
      if (b.st === 'stuck' && out.F.stuck == null) out.F.stuck = pale(d);
    }
    out.B = B;
    // D: the grab and the sweep — the amber at the claws (ahead of the body, on the side it faces)
    for (const st of ['grabwarn', 'sweepwarn']) {
      hbSet(b, 'walk', 1); step(40); hbSet(b, st, 0.5); step(26);
      const am = amberAt(shot(0)); out['D' + st] = { n: am.n, ahead: am.x == null ? null : (am.x - H.R.x) * b.face };
    }
    // D: nothing drawn round the body
    hbSet(b, 'walk', 9); step(20);
    { const full = shot(0), probe = shot(1); let extra = 0; for (let i = 3; i < full.length; i += 4) if (full[i] > 40 && probe[i] < 10) extra++; out.Dextra = extra; }
    // E: the jaws: wide in the grab's wind-up, shut in the bite
    const gap = () => { const t = H.artJaws.near; return Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]); };
    hbSet(b, 'grabwarn', 0.6); step(30); shot(0); const open = gap();
    hbSet(b, 'grab', 0.2); step(8); shot(0); const shut = gap();
    out.E = { open: +open.toFixed(1), shut: +shut.toFixed(1) };
    // G: purified, the violet goes out
    const violet = (d) => { let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 120 && d[i + 2] > 150 && d[i + 2] > d[i] && d[i + 1] < 0.6 * d[i + 2]) n++; return n; };
    hbSet(b, 'walk', 9); step(30); const v0 = violet(shot(0));
    H.pure = 1; const v1 = violet(shot(0)); H.pure = 0;
    out.G = { before: v0, after: v1 };
    // I: the silhouette at rest against his plate
    {
      // (standing: she is where it wants her, so it holds still and its feet settle home)
      H.R.yaw = Math.PI; player.x = H.R.x - 250 - player.w / 2; hbSet(b, 'idle', 99); step(120); b.t = 99; player.x = H.R.x - 250 - player.w / 2; step(60);
      // K first, as it stands: THE BODY IS CURVED (owner: "your error is that the body is not curved and so strait !")
      // — at rest the back humps above the chord from its front to its root; arched (the strike's warning) its
      // root rises well above its front
      { const cv0 = document.createElement('canvas'); cv0.width = 1000; cv0.height = 600; const c0 = cv0.getContext('2d');
        c0.translate(500 - H.R.x, 500 - H.R.gy); b.draw(c0); const P0 = H.artSpinePts;
        const hump = (P0[0][1] + P0[4][1]) / 2 - P0[2][1];
        const a0 = H.arch; H.arch = 0.8; b.draw(c0); const P1 = H.artSpinePts; H.arch = a0;
        out.K = { hump: +hump.toFixed(1), rise: +(P1[0][1] - P1[4][1]).toFixed(1), bodyH: +(VS_PLATE.back.h * VS_PLATE.g * VS.S / 1.8).toFixed(1) }; }
      // ...then I against his plate, the body laid FLAT (no hump, no arch): every part placed where his plate has it
      const hump0 = VS_ARCH.hump, arch0 = H.arch; VS_ARCH.hump = 0; H.arch = 0;
      const N = [240, 90];
      const norm = (d, Wd, Hd, keep) => { let x0 = Wd, y0 = Hd, x1 = 0, y1 = 0; for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) if (keep(d, (y * Wd + x) * 4)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const m = new Uint8Array(N[0] * N[1]); for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) { const x = Math.round(x0 + (i + 0.5) / N[0] * (x1 - x0)), y = Math.round(y0 + (j + 0.5) / N[1] * (y1 - y0)); m[j * N[0] + i] = keep(d, (y * Wd + x) * 4) ? 1 : 0; } return { m, aspect: (x1 - x0) / Math.max(1, y1 - y0) }; };
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = plateSrc; });
      const pc = document.createElement('canvas'); pc.width = im.naturalWidth; pc.height = im.naturalHeight; const px = pc.getContext('2d'); px.drawImage(im, 0, 0);
      // (the plate keyed: not the magenta field, not the green venom drop)
      // THE BODY is his plate; THE TAIL is his later word (2026-11-29: "It's oval instead of rounded bend ...
      // more of a round thing, lifted upward, elegant" — and stretched further to the front), so the plate is
      // compared BELOW the top of its back (plate y 345, the floor at 740), the tail's arc held by J below
      const cutP = VS_PLATE.back.c[1] - VS_PLATE.back.h / 2;
      const Pm = norm(px.getImageData(0, 0, pc.width, pc.height).data, pc.width, pc.height, (d, i) => (i / 4 / pc.width) >= cutP && !(d[i] > 180 && d[i + 2] > 180 && d[i + 1] < 110) && !(d[i + 1] > 150 && d[i] < 170 && d[i + 2] < 120));
      const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 600; const c = cv.getContext('2d');
      c.translate(500 - H.R.x, 500 - H.R.gy); G.artProbe = 1; b.draw(c); G.artProbe = 0;
      const cutG = 500 - (VS_PLATE.floor - cutP) * VS_PLATE.g * VS.S / 1.8;
      const Gm = norm(c.getImageData(0, 0, 1000, 600).data, 1000, 600, (d, i) => (i / 4 / 1000) >= cutG && d[i + 3] > 100);
      let I = 0, U = 0; for (let k = 0; k < Pm.m.length; k++) { if (Pm.m[k] || Gm.m[k]) U++; if (Pm.m[k] && Gm.m[k]) I++; }
      out.I = { iou: +(I / U).toFixed(3), aspect: +Gm.aspect.toFixed(2), plate: +Pm.aspect.toFixed(2) };
      VS_ARCH.hump = hump0; H.arch = arch0;
      // J: the tail at rest, as he described it — one ROUND arc (every joint turns it by the same angle),
      // lifted over the back (its bulb high above the body), tapering from a wide root, strung out on its cable
      const T = H.tail.map(a => a * 180 / Math.PI), turns = T.slice(1, -1).map((a, i) => T[i] - a);
      const mean = turns.reduce((x, y) => x + y, 0) / turns.length, spread = Math.max(...turns.map(t => Math.abs(t - mean)));
      const pts = vsTailPts(b), top = Math.max(...pts.map(q => q[1]));
      out.J = { turns: turns.map(t => +t.toFixed(1)), spread: +spread.toFixed(1), lift: +(top / (52 * VS.S)).toFixed(2), taper: VS_TAPER, K: +(H.tailK || 1).toFixed(2) };
    }
    return out;
  }, plateB64);
  const want = { head: 1, back: 7, tail_link: 6, telson: 1, claw_upper_arm: 2, claw_forearm: 2, claw_palm: 2, claw_upper_jaw: 2, claw_lower_jaw: 2, leg_upper: 8, leg_lower: 8, foot: 8 };
  check('A  every plate is on disk and registered', missing.length === 0 && Object.keys(rig.parts).every(p => pre.registered.includes('vs_' + p)), { missing, registered: pre.registered.length });
  // (the back is laid as its seven painted bands along the curved spine: one plate, seven placements)
  check('   ...and the scorpion is drawn FROM them: 43 placed (head, back as its 7 bands, six links + telson, 2 claws x 5, 8 legs x 3)', R.A.art && Object.keys(want).every(p => R.A.cnt[p] === want[p]) && R.A.total === 49, R.A);
  check('B  what looks sharp cuts: the drawn stinger point IS the stab\'s strike point (<= 2 px), wind-up, stab and stuck', R.B.frames > 30 && R.B.worst <= 2 && R.B.states.tailstab && R.B.states.stuck, { worst: +R.B.worst.toFixed(2), frames: R.B.frames, states: R.B.states });
  check('   ...and there is ink at that point in every frame', R.B.ink === R.B.frames, { inked: R.B.ink, of: R.B.frames });
  check('C  its feet stand on the ground: under each near planted foot the lowest ink is the floor (+-5 px)', R.C.worst <= 5 && R.C.per.length >= 2, R.C);
  check('   ...and every planted foot\'s sole is drawn on its planted point (<= 1 px)', R.C.soleWorst <= 1, R.C.soleWorst);
  // (the bulb is drawn big — owner: "the stinger is huge" — so its centre lies further from its point: "in the
  //  telson" is within three quarters of the bulb's own drawn length of the point, and never less than 60 px)
  check('D  the tail strike\'s amber is IN THE TELSON (its centre within the bulb\'s length of the drawn point)', R.Dtail && R.Dtail.n > 40 && Math.abs(R.Dtail.x - R.Dtail.telson) < Math.max(60, 0.75 * R.Dtail.stingL), R.Dtail);
  check('   ...the grab\'s and the sweep\'s amber is in the claws, ahead of the body', ['Dgrabwarn', 'Dsweepwarn'].every(k => R[k].n > 40 && R[k].ahead > 60), { grab: R.Dgrabwarn, sweep: R.Dsweepwarn });
  check('   ...and nothing is drawn round the body that the body-only pass leaves empty', R.Dextra === 0, R.Dextra);
  check('E  the jaws open wide in the grab\'s wind-up and shut in the bite (tip gap)', R.E.open > R.E.shut + 12, R.E);
  check('F  stuck, the tail\'s base link goes the pale membrane (the weak point shows); walking it is plated', R.F.stuck - R.F.walk >= 25, R.F);
  check('G  purified, the violet lights go out', R.G.before > 200 && R.G.after < R.G.before * 0.05, R.G);
  check('I  it looks like his plate: at rest its body\'s silhouette and the plate\'s overlap >= 0.62, the same long low box (aspect within 15%)', R.I.iou >= 0.62 && Math.abs(R.I.aspect / R.I.plate - 1) <= 0.15, R.I);
  check('K  its body is curved: at rest the back humps over its middle, arched its root rises into the tail', R.K && R.K.hump >= 0.15 * R.K.bodyH && R.K.rise >= 0.5 * R.K.bodyH, R.K);
  check('J  its tail at rest is one round arc lifted over its back, tapering from a wide root, strung out on its cable', R.J.spread <= 6 && R.J.turns.every(t => t > 15) && R.J.lift >= 2.2 && R.J.taper.every((w, i) => !i || w < R.J.taper[i - 1]) && R.J.K > 1.2, R.J);
  check('H  before the plates land the stand-in draws: never a gap', pre.ink > 5000 && !pre.threw, { ink: pre.ink, threw: pre.threw });
  check('   no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — VENOMSPIRE is drawn from his parts: its point cuts where it is drawn, it stands, its tells and weak point read');
})().catch(e => { console.error(e); process.exit(1); });
