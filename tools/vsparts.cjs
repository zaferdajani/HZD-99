// VENOMSPIRE'S PARTS: the owner's articulated kit (assets/source/hum/venomspire_kit/parts, twelve RGBA
// plates, 2026-11-29) -> the twelve rig plates the scorpion is drawn from, and the row each needs.
//
// The rig (js/venomspire.js, vsArt) lays a plate ALONG A BONE: its bronze ball on the joint the bone
// starts from, its open end on the joint it reaches. Every plate in the kit is drawn the same way — the
// ball on the right, the open (capped) end on the left — so the ball is the PROXIMAL joint and the child
// plate's ball sits on its parent's capped end (the kit's START_HERE: "fit each bronze center to its
// partner's capped end"). This finds, on each plate, from its pixels — never typed by eye:
//   ball  the bronze ball's centre: the copper pixels in the plate's right part, their centroid
//   end   the capped end: on the ball's row, the first opaque pixel from the left (rods, links); for a
//         curved blade or the telson, the opaque pixel farthest from the ball (its point)
//   r     the ball's radius (its copper area, as a disc)
// and three that are not a bone: the foot's ankle (the top of its socket) and sole, the head's eyes (its
// violet lights), and the palm's two jaw hinges — the kit leaves those to the rig ("place the palm's jaw
// pivots separately"); they are the two corners of the palm's open mouth, measured as the top and bottom
// of its opaque left column.
//
//   node tools/vsparts.cjs [kitParts] [outDir]
//     kitParts  assets/source/hum/venomspire_kit/parts
//     outDir    assets/characters/hum/venomspire      (<part>.webp + rig.json, which build.cjs compiles in)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = process.argv[2] || path.join(ROOT, 'assets', 'source', 'hum', 'venomspire_kit', 'parts');
const OUT = process.argv[3] || path.join(ROOT, 'assets', 'characters', 'hum', 'venomspire');
const PARTS = ['head', 'back', 'tail_link', 'telson', 'claw_upper_arm', 'claw_forearm', 'claw_palm',
  'claw_upper_jaw', 'claw_lower_jaw', 'leg_upper', 'leg_lower', 'foot'];
const POINTED = { telson: 1, claw_upper_jaw: 1, claw_lower_jaw: 1 };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage();
  const rig = { source: 'assets/source/hum/venomspire_kit/parts', parts: {} };
  for (const name of PARTS) {
    const b64 = fs.readFileSync(path.join(SRC, name + '.png')).toString('base64');
    const r = await page.evaluate(async ({ b64, name, pointed }) => {
      const im = new Image(); await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = 'data:image/png;base64,' + b64; });
      const W0 = im.naturalWidth, H0 = im.naturalHeight, cv = document.createElement('canvas'); cv.width = W0; cv.height = H0;
      const c = cv.getContext('2d'); c.drawImage(im, 0, 0); const d = c.getImageData(0, 0, W0, H0).data;
      const A = (x, y) => d[(y * W0 + x) * 4 + 3];
      // trim to the opaque part, two pixels of air round it
      let x0 = W0, y0 = H0, x1 = 0, y1 = 0;
      for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) if (A(x, y) > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(W0 - 1, x1 + 2); y1 = Math.min(H0 - 1, y1 + 2);
      const W = x1 - x0 + 1, H = y1 - y0 + 1;
      const px = (x, y) => { const i = ((y + y0) * W0 + (x + x0)) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; };
      const out = { w: W, h: H };
      // the bronze ball: copper pixels in the right 45%
      if (name !== 'foot' && name !== 'head' && name !== 'back') {
        let sx = 0, sy = 0, n = 0;
        for (let y = 0; y < H; y++) for (let x = Math.floor(W * 0.55); x < W; x++) {
          const [R, G, B, a] = px(x, y);
          if (a > 200 && R > 110 && G / R > 0.6 && G / R < 0.85 && B / R > 0.28 && B / R < 0.62) { sx += x; sy += y; n++; }
        }
        // THE BALL IS THE RIGHT EDGE'S CIRCLE. It is the rightmost thing on every plate, and on the telson
        // the bulb hides most of it, so its copper is no measure of its centre. Its outline is: the
        // rightmost opaque pixel of each row, over the rows where that edge is within 12 px of the plate's
        // right end, is an arc of the ball, and a circle is fitted to it (least squares, Kasa). The
        // copper's row only says which arc.
        const cy = Math.round(sy / n), edge = [];
        let right = 0; for (let x = W - 1; x >= 0; x--) if (px(x, cy)[3] > 128) { right = x; break; }
        for (let y = 0; y < H; y++) { let e = -1; for (let x = W - 1; x >= 0; x--) if (px(x, y)[3] > 128) { e = x; break; } if (e >= right - 12) edge.push([e + 0.5, y]); }
        // Kasa: minimise sum (x^2 + y^2 + D x + E y + F)^2
        let Sx = 0, Sy = 0, Sxx = 0, Syy = 0, Sxy = 0, Sz = 0, Sxz = 0, Syz = 0; const m = edge.length;
        for (const [x, y] of edge) { const z = x * x + y * y; Sx += x; Sy += y; Sxx += x * x; Syy += y * y; Sxy += x * y; Sz += z; Sxz += x * z; Syz += y * z; }
        const M = [[Sxx, Sxy, Sx], [Sxy, Syy, Sy], [Sx, Sy, m]], v = [-Sxz, -Syz, -Sz];
        const det3 = (q) => q[0][0] * (q[1][1] * q[2][2] - q[1][2] * q[2][1]) - q[0][1] * (q[1][0] * q[2][2] - q[1][2] * q[2][0]) + q[0][2] * (q[1][0] * q[2][1] - q[1][1] * q[2][0]);
        const dm = det3(M), sol = [0, 1, 2].map(i => det3(M.map((row, r) => row.map((val, cI) => cI === i ? v[r] : val))) / dm);
        const bx = -sol[0] / 2, byy = -sol[1] / 2, R = Math.sqrt(bx * bx + byy * byy - sol[2]);
        out.ball = [+bx.toFixed(1), +byy.toFixed(1)]; out.r = +R.toFixed(1);
        const by = Math.round(out.ball[1]);
        if (pointed) {
          let best = 0, e = null;
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px(x, y)[3] > 128) { const dd = Math.hypot(x - out.ball[0], y - out.ball[1]); if (dd > best) { best = dd; e = [x, y]; } }
          out.end = e;
        } else {
          let left = 0; for (let x = 0; x < W; x++) if (px(x, by)[3] > 128) { left = x; break; }
          out.end = [left, +out.ball[1].toFixed(1)];
        }
      }
      if (name === 'claw_palm') {
        // the open mouth's two corners: the opaque run in the leftmost solid column, its top and bottom
        let col = 0; for (let x = 0; x < W; x++) { let k = 0; for (let y = 0; y < H; y++) if (px(x, y)[3] > 128) k++; if (k > H * 0.45) { col = x; break; } }
        let t = -1, bt = -1; for (let y = 0; y < H; y++) if (px(col, y)[3] > 128) { if (t < 0) t = y; bt = y; }
        out.jawU = [col + 4, t + (bt - t) * 0.22]; out.jawL = [col + 4, t + (bt - t) * 0.8];
      }
      if (name === 'foot') {
        // the socket on top: the opaque run on the highest rows; the sole: the lowest opaque row
        let top = -1, sole = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px(x, y)[3] > 128) { if (top < 0) top = y; sole = y; }
        let sx = 0, n = 0; for (let y = top; y < top + 6; y++) for (let x = 0; x < W; x++) if (px(x, y)[3] > 128) { sx += x; n++; }
        out.ankle = [+(sx / n).toFixed(1), top + 4]; out.sole = sole;
      }
      if (name === 'head' || name === 'back' || name === 'telson' || name === 'claw_palm' || name === 'tail_link') {
        // the violet lights (the head's eyes): their centroid and extent
        let sx = 0, sy = 0, n = 0, lx = 1e9, hx = -1;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [R, G, B, a] = px(x, y); if (a > 200 && B > 150 && R > 90 && G < 0.6 * B && B > R) { sx += x; sy += y; n++; lx = Math.min(lx, x); hx = Math.max(hx, x); } }
        if (n) out.violet = [+(sx / n).toFixed(1), +(sy / n).toFixed(1), lx, hx, n];
      }
      // the cut, as webp at the kit's own size (RULE ZERO: the master is the plate; nothing is upscaled)
      const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').drawImage(cv, x0, y0, W, H, 0, 0, W, H);
      out.webp = o.toDataURL('image/webp', 0.92);
      return out;
    }, { b64, name, pointed: !!POINTED[name] });
    fs.writeFileSync(path.join(OUT, name + '.webp'), Buffer.from(r.webp.split(',')[1], 'base64'));
    delete r.webp;
    rig.parts[name] = r;
    console.log(name.padEnd(16), JSON.stringify(r));
  }
  fs.writeFileSync(path.join(OUT, 'rig.json'), JSON.stringify(rig, null, 1) + '\n');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
