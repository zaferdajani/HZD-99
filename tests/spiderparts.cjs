// THE SPIDERS' PARTS SHEETS CUT THEMSELVES (owner, 2026-11-30: "Widow looks like an ant !!!!"). The
// code-drawn spiders stand in until each kind's parts sheet comes back (docs/logbook/web/spiderparts.md);
// tools/spiderparts.cjs must turn such a sheet into the plates and rig.json the game reads, with no code
// change. This makes a SYNTHETIC sheet out of the approved dangler picture (its own plate pixels in six
// shapes: two body plates, three straight leg pieces, a fang — never shipped: it is written to a temp dir)
// and checks the cut:
//
//   A  six pieces, named in the brief's order left to right, each the size it was drawn (within 6 px)
//   B  the field is keyed out (the sheet's corners and the gaps clear) and no green spill is left on a piece
//   C  every leg piece: its long axis found, `a` at its THICK end and `b` at its thin end (within 8 px of
//      where they were drawn, whichever way round it lay), its length within 8 px
//   D  the same on a TRANSPARENT sheet; and a sheet with a piece missing is refused, never half-cut
//   E  rig.json says the sheet faces left, and every part it names has its webp beside it
//
//   node tests/spiderparts.cjs        (no server needed)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const { cut, PARTS } = require('../tools/spiderparts.cjs');
const ROOT = path.join(__dirname, '..');
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };

(async () => {
  console.log('── spiderparts — a spider\'s parts sheet cut into the plates and rig the game reads');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'spiderparts-'));
  const plate = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'assets/source/logbook/dangler/approve_plate_0.webp')).toString('base64');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  // the synthetic sheet: each piece a shape cut out of the plate's own painted body, in a row on the field
  const mk = await page.evaluate(async ({ plate }) => {
    const im = new Image(); im.src = plate; await im.decode();
    // the plate's painted abdomen (its right half), as a texture for every piece
    const tex = document.createElement('canvas'); tex.width = 400; tex.height = 400;
    { const t = tex.getContext('2d'); t.fillStyle = '#3a3840'; t.fillRect(0, 0, 400, 400); }
    tex.getContext('2d').drawImage(im, im.naturalWidth * 0.55, im.naturalHeight * 0.05, im.naturalWidth * 0.35, im.naturalHeight * 0.45, 0, 0, 400, 400);
    const sheets = {};
    const truth = [];
    for (const field of ['green', 'clear']) {
      const W = 2048, H = 600, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d');
      if (field === 'green') { x.fillStyle = '#00ff00'; x.fillRect(0, 0, W, H); }
      // (each shape's own box, measured off it alone: the truth is drawn, never typed)
      const box = (path) => { const m = document.createElement('canvas'); m.width = W; m.height = H; const mx = m.getContext('2d'); mx.fillStyle = '#fff'; path.call(null, mx); mx.fill();
        const d = mx.getImageData(0, 0, W, H).data; let a = 1e9, b = 1e9, c2 = -1, e = -1; for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (d[(yy * W + xx) * 4 + 3] > 128) { a = Math.min(a, xx); c2 = Math.max(c2, xx); b = Math.min(b, yy); e = Math.max(e, yy); } return { x0: a, x1: c2, w: c2 - a + 1, h: e - b + 1 }; };
      const shape = (path, bx, by, bw, bh) => { x.save(); path(x); x.clip(); x.drawImage(tex, bx, by, bw, bh); x.restore(); return box(path); };
      const T = [];
      // 1 cephalothorax, 2 abdomen: ellipses
      T.push(shape((q) => { q.beginPath(); q.ellipse(150, 300, 110, 75, 0, 0, 7); }, 40, 225, 220, 150));
      T.push(shape((q) => { q.beginPath(); q.ellipse(470, 290, 160, 140, 0, 0, 7); }, 310, 150, 320, 280));
      // 3-5 leg pieces: tapered capsules, the thick end of each where `a` should be found
      const leg = (x0, y0, x1, y1, w0, w1) => {
        const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
        shape((q) => { q.beginPath(); q.moveTo(x0 + nx * w0, y0 + ny * w0); q.lineTo(x1 + nx * w1, y1 + ny * w1); q.arc(x1, y1, w1, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
          q.lineTo(x0 - nx * w0, y0 - ny * w0); q.arc(x0, y0, w0, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true); q.closePath(); },
          Math.min(x0, x1) - 40, Math.min(y0, y1) - 40, Math.abs(dx) + 80, Math.abs(dy) + 80);
        return { a: [x0, y0], b: [x1, y1], wa: w0, wb: w1, len: d + w0 + w1 };
      };
      T.push(Object.assign(leg(700, 300, 1000, 300, 26, 16), { name: 'femur' }));            // thick on the left
      T.push(Object.assign(leg(1330, 260, 1080, 330, 22, 12), { name: 'tibia' }));          // thick on the RIGHT, and tilted
      T.push(Object.assign(leg(1400, 300, 1680, 300, 15, 4), { name: 'tarsus' }));          // the claw tip thin
      // 6 the fang: a curved blade
      T.push(shape((q) => { q.beginPath(); q.moveTo(1780, 220); q.quadraticCurveTo(1900, 260, 1850, 420); q.quadraticCurveTo(1830, 300, 1760, 270); q.closePath(); }, 1740, 200, 180, 240));
      // a speck of glint beside the abdomen (it must be folded into it, not become a seventh piece)
      x.fillStyle = '#e8e2d0'; x.fillRect(634, 280, 3, 3);
      T[1].w = 637 - T[1].x0;
      sheets[field] = cv.toDataURL('image/png');
      if (!truth.length) truth.push(...T);
    }
    // ...and one with the fang left off
    const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 600; const x = cv.getContext('2d');
    x.fillStyle = '#00ff00'; x.fillRect(0, 0, 2048, 600);
    const im2 = new Image(); im2.src = sheets.green; await im2.decode(); x.drawImage(im2, 0, 0); x.fillStyle = '#00ff00'; x.fillRect(1720, 150, 300, 330);
    sheets.short = cv.toDataURL('image/png');
    return { sheets, truth };
  }, { plate });
  const files = {};
  for (const k of Object.keys(mk.sheets)) { files[k] = path.join(tmp, 'sheet_' + k + '.png'); fs.writeFileSync(files[k], Buffer.from(mk.sheets[k].split(',')[1], 'base64')); }

  // measure a cut piece: its opaque size, its green spill, and the sheet corners
  const probe = async (dir) => page.evaluate(async ({ pieces }) => {
    const out = {};
    for (const [name, b64] of Object.entries(pieces)) {
      const im = new Image(); im.src = 'data:image/webp;base64,' + b64; await im.decode();
      const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
      const x = cv.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, cv.width, cv.height).data;
      let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, spill = 0;
      for (let y = 0; y < cv.height; y++) for (let xx = 0; xx < cv.width; xx++) {
        const i = (y * cv.width + xx) * 4; if (d[i + 3] < 128) continue;
        x0 = Math.min(x0, xx); x1 = Math.max(x1, xx); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        if (d[i + 1] > Math.max(d[i], d[i + 2]) + 40) spill++;
      }
      out[name] = { w: x1 - x0 + 1, h: y1 - y0 + 1, spill, corner: d[3] };
    }
    return out;
  }, { pieces: Object.fromEntries(fs.readdirSync(dir).filter(f => f.endsWith('.webp')).map(f => [f.replace('.webp', ''), fs.readFileSync(path.join(dir, f)).toString('base64')])) });

  const T = mk.truth;
  for (const field of ['green', 'clear']) {
    const out = path.join(tmp, field);
    let res = null, err = null;
    try { res = await cut(files[field], 'dangler', out); } catch (e) { err = String(e.message || e); }
    if (!res) { check((field === 'green' ? 'A' : 'D') + '  the ' + field + ' sheet is cut', false, err); continue; }
    const rig = JSON.parse(fs.readFileSync(path.join(out, 'rig.json'), 'utf8'));
    const P = await probe(out);
    const names = Object.keys(rig.parts);
    const sizes = PARTS.map((n, i) => ({ n, got: P[n] && [P[n].w, P[n].h], want: T[i].a ? null : [T[i].w, T[i].h] }));
    const sizeOk = sizes.every(s => !s.want || (s.got && Math.abs(s.got[0] - s.want[0]) <= 6 && Math.abs(s.got[1] - s.want[1]) <= 6));
    const tag = field === 'green' ? '' : ' (transparent sheet)';
    check((field === 'green' ? 'A' : 'D') + '  six pieces, in the brief\'s order, each its drawn size' + tag, names.join() === PARTS.join() && sizeOk, sizes);
    if (field === 'green') check('B  the field is keyed out and no green is left on a piece', Object.values(P).every(p => p.spill === 0 && p.corner === 0) && rig.sheet.field && rig.sheet.field[1] > 200, Object.fromEntries(Object.entries(P).map(([k, v]) => [k, v.spill])));
    // C: anchors back in sheet pixels
    const legs = ['femur', 'tibia', 'tarsus'].map((n) => {
      const R = rig.parts[n], t = T[PARTS.indexOf(n)], sh = (q) => [q[0] + R.at[0], q[1] + R.at[1]];
      const a = sh(R.a), b = sh(R.b);
      // the drawn end is the cap's far edge along the axis: the joint centre is where the cut measures to
      const ux = (t.b[0] - t.a[0]) / Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1]), uy = (t.b[1] - t.a[1]) / Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1]);
      const ea = [t.a[0] - ux * t.wa, t.a[1] - uy * t.wa], eb = [t.b[0] + ux * t.wb, t.b[1] + uy * t.wb];
      const da = Math.hypot(a[0] - ea[0], a[1] - ea[1]), db = Math.hypot(b[0] - eb[0], b[1] - eb[1]);
      return { n, da: +da.toFixed(1), db: +db.toFixed(1), len: R.len, want: +t.len.toFixed(1) };
    });
    check('C  every leg piece: `a` at its thick end, `b` at its thin end, its length' + tag, legs.every(l => l.da <= 8 && l.db <= 8 && Math.abs(l.len - l.want) <= 8), legs);
    if (field === 'green') check('E  rig.json faces left, and every part it names is on disk', rig.faces === -1 && names.every(n => fs.existsSync(path.join(out, n + '.webp'))), { faces: rig.faces, names });
  }
  let refused = null;
  try { await cut(files.short, 'dangler', path.join(tmp, 'short')); refused = false; } catch (e) { refused = /found 5 pieces/.test(String(e.message)); }
  check('D  a sheet with a piece missing is refused, never half-cut', refused === true && !fs.existsSync(path.join(tmp, 'short', 'rig.json')), { refused });
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — a parts sheet cuts into six named plates with their joints measured; the rig switches over with no code change');
})().catch(e => { console.error(e); process.exit(1); });
