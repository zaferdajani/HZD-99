// A SPIDER'S PARTS SHEET -> ITS RIG (owner, 2026-11-30: "Widow looks like an ant !!!!"; the code-drawn
// spiders stand in until the parts sheets come back from Higgsfield — docs/logbook/web/spiderparts.md is
// the brief: ONE row, left to right CEPHALOTHORAX, ABDOMEN, FEMUR, TIBIA, TARSUS, FANG, wide gaps, every
// limb straight, side view facing LEFT, on one flat field (pure #00FF00) or transparent).
//
// This cuts the sheet BY ITS PIXELS, never by eye, and writes what the game reads with no code change:
//   assets/characters/hum/<kind>/<part>.webp     each piece trimmed to itself (RGBA, the field keyed out)
//   assets/characters/hum/<kind>/rig.json        { parts: { <part>: { w, h, a, b, len, wid } }, faces: -1 }
// build.cjs hands every rig.json to the page (window.HUM_RIGS); js/hum-spiders.js registers each part
// that is on disk as MEDIA 'hsp_<kind>_<part>' and paints the kind from its plates once all are in
// (hspArtPaint: a body plate centred on its plate and scaled to its radii; a leg piece laid along its
// bone, `a` on the joint nearer the body, `b` on the far one). WIDOWLOOM's pieces drive her too
// (js/widowloom.js wdArtReady).
//
// How:
//   THE FIELD   a sheet with real transparency is used as it is; otherwise the field is the median colour
//               of the border, and a pixel is field by its distance from it (a soft ramp, so an edge keeps
//               its antialiasing) — and on a green field, the green spill on an edge is taken back to grey.
//   THE PIECES  the connected regions of what is left (8-neighbour), small specks given to the piece they
//               sit beside; the six largest, read left to right, named in the brief's order.
//   THE ANCHORS a leg piece's long axis is its pixels' principal axis; its two ends are where that axis
//               leaves the piece; `a` is the THICKER end (the joint nearer the body: a femur's hip, a
//               tarsus's ankle — the claw tip is the thin end), `b` the other. In piece pixels, so a
//               quarter-size copy is still the same piece if the numbers are read as fractions.
//
//   node tools/spiderparts.cjs <sheet.(png|webp|jpg)> <kind> [outDir]
//     outDir defaults to assets/characters/hum/<kind>. Then: node tools/lowres.cjs; node build.cjs.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PARTS = ['cephalothorax', 'abdomen', 'femur', 'tibia', 'tarsus', 'fang'];
const BONES = { femur: 1, tibia: 1, tarsus: 1, fang: 1 };
const KINDS = ['dangler', 'spiderling', 'jumper', 'trapdoor', 'orbweaver', 'huntsman', 'widowloom'];

async function cut(sheet, kind, outDir) {
  if (!fs.existsSync(sheet)) throw new Error('no sheet at ' + sheet);
  if (!KINDS.includes(kind)) throw new Error('unknown kind ' + kind + ' (one of ' + KINDS.join(', ') + ')');
  const out = outDir || path.join(ROOT, 'assets', 'characters', 'hum', kind);
  const ext = path.extname(sheet).slice(1).toLowerCase().replace('jpg', 'jpeg');
  const b64 = fs.readFileSync(sheet).toString('base64');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    const r = await page.evaluate(async ({ b64, ext, PARTS, BONES }) => {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = 'data:image/' + ext + ';base64,' + b64; });
      const W = im.naturalWidth, H = im.naturalHeight;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
      const D = x.getImageData(0, 0, W, H), d = D.data, N = W * H;
      // ---- THE FIELD ----
      let clear = 0; for (let i = 3; i < d.length; i += 16) if (d[i] < 16) clear++;
      const transparent = clear > N / 4 * 0.05;
      let field = null;
      if (!transparent) {
        const rs = [], gs = [], bs = [];
        const take = (px, py) => { const i = (py * W + px) * 4; rs.push(d[i]); gs.push(d[i + 1]); bs.push(d[i + 2]); };
        for (let px = 0; px < W; px += 2) { take(px, 0); take(px, 1); take(px, H - 1); take(px, H - 2); }
        for (let py = 0; py < H; py += 2) { take(0, py); take(1, py); take(W - 1, py); take(W - 2, py); }
        const med = (a) => a.sort((p, q) => p - q)[a.length >> 1];
        field = [med(rs), med(gs), med(bs)];
        const green = field[1] > 150 && field[1] > field[0] * 1.6 && field[1] > field[2] * 1.6;
        const lo = 40, hi = 110;
        for (let i = 0; i < d.length; i += 4) {
          const dist = Math.hypot(d[i] - field[0], d[i + 1] - field[1], d[i + 2] - field[2]);
          let a = Math.min(1, Math.max(0, (dist - lo) / (hi - lo)));
          if (green) {
            // a pixel greener than its own red and blue by a field's margin is the field showing through
            const spill = d[i + 1] - Math.max(d[i], d[i + 2]);
            if (spill > 60) a = Math.min(a, Math.max(0, 1 - (spill - 60) / 80));
            if (a > 0 && spill > 0) d[i + 1] = Math.max(d[i], d[i + 2]) + Math.min(spill, 6);   // despill to grey
          }
          d[i + 3] = Math.round(a * 255);
        }
        x.putImageData(D, 0, 0);
      }
      // ---- THE PIECES ----
      const solid = new Uint8Array(N);
      for (let i = 0; i < N; i++) solid[i] = d[i * 4 + 3] > 96 ? 1 : 0;
      const lab = new Int32Array(N).fill(-1), comps = [];
      const st = new Int32Array(N);
      for (let s0 = 0; s0 < N; s0++) {
        if (!solid[s0] || lab[s0] >= 0) continue;
        const id = comps.length, C = { id, n: 0, x0: W, y0: H, x1: 0, y1: 0, sx: 0, sy: 0 };
        let sp = 0; st[sp++] = s0; lab[s0] = id;
        while (sp) {
          const p = st[--sp], px = p % W, py = (p - px) / W;
          C.n++; C.sx += px; C.sy += py;
          if (px < C.x0) C.x0 = px; if (px > C.x1) C.x1 = px; if (py < C.y0) C.y0 = py; if (py > C.y1) C.y1 = py;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const qx = px + dx, qy = py + dy; if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
            const q = qy * W + qx; if (solid[q] && lab[q] < 0) { lab[q] = id; st[sp++] = q; }
          }
        }
        comps.push(C);
      }
      comps.sort((p, q) => q.n - p.n);
      // a PIECE is a region of some size (a fang is a few percent of an abdomen; a glint is a few pixels)
      const big = comps.length ? comps[0].n : 0, pieceN = comps.filter(C => C.n >= Math.max(120, big * 0.004)).length;
      if (pieceN < PARTS.length) return { err: 'found ' + pieceN + ' pieces, the sheet must hold ' + PARTS.length + ' (' + PARTS.join(', ') + '), apart' };
      const keep = comps.slice(0, PARTS.length);
      // a speck is given to the kept piece whose box it sits in or nearest beside (a glint cut off by its key)
      const owner = new Int32Array(comps.length).fill(-1);
      for (const k of keep) owner[k.id] = k.id;
      for (const C of comps.slice(PARTS.length)) {
        let best = null, bd = 1e9;
        for (const k of keep) {
          const gx = Math.max(0, k.x0 - C.x1, C.x0 - k.x1), gy = Math.max(0, k.y0 - C.y1, C.y0 - k.y1), g = Math.hypot(gx, gy);
          if (g < bd) { bd = g; best = k; }
        }
        if (best && bd <= 12 && C.n < best.n * 0.2) { owner[C.id] = best.id; best.x0 = Math.min(best.x0, C.x0); best.y0 = Math.min(best.y0, C.y0); best.x1 = Math.max(best.x1, C.x1); best.y1 = Math.max(best.y1, C.y1); }
      }
      // read left to right
      keep.sort((p, q) => (p.x0 + p.x1) - (q.x0 + q.x1));
      const pieces = [];
      for (let k = 0; k < keep.length; k++) {
        const K = keep[k], name = PARTS[k], pad = 3;
        const x0 = Math.max(0, K.x0 - pad), y0 = Math.max(0, K.y0 - pad), x1 = Math.min(W - 1, K.x1 + pad), y1 = Math.min(H - 1, K.y1 + pad);
        const w = x1 - x0 + 1, h = y1 - y0 + 1;
        const o = document.createElement('canvas'); o.width = w; o.height = h;
        const ox = o.getContext('2d'), OD = ox.createImageData(w, h), od = OD.data;
        let sx = 0, sy = 0, n = 0;
        for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
          const gi = (py + y0) * W + (px + x0), L = lab[gi];
          // only this piece's own pixels (and its specks, and the soft edge round it that the solid test left out)
          let mine = L >= 0 ? owner[L] === K.id : false;
          if (L < 0 && d[gi * 4 + 3] > 0) {
            for (let dy = -2; dy <= 2 && !mine; dy++) for (let dx = -2; dx <= 2 && !mine; dx++) {
              const qx = px + x0 + dx, qy = py + y0 + dy; if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
              const q = qy * W + qx; if (lab[q] >= 0 && owner[lab[q]] === K.id) mine = true;
            }
          }
          if (!mine) continue;
          const si = gi * 4, oi = (py * w + px) * 4;
          od[oi] = d[si]; od[oi + 1] = d[si + 1]; od[oi + 2] = d[si + 2]; od[oi + 3] = d[si + 3];
          if (d[si + 3] > 96) { sx += px; sy += py; n++; }
        }
        ox.putImageData(OD, 0, 0);
        const P = { name, w, h, at: [x0, y0] };
        if (BONES[name] && n) {
          // the long axis: the principal axis of the opaque pixels
          const mx = sx / n, my = sy / n; let cxx = 0, cyy = 0, cxy = 0;
          const pts = [];
          for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) if (od[(py * w + px) * 4 + 3] > 96) { const ux = px - mx, uy = py - my; cxx += ux * ux; cyy += uy * uy; cxy += ux * uy; pts.push(ux, uy); }
          const th = 0.5 * Math.atan2(2 * cxy, cxx - cyy), ax = Math.cos(th), ay = Math.sin(th);
          let lo = 1e9, hi = -1e9;
          for (let i = 0; i < pts.length; i += 2) { const t = pts[i] * ax + pts[i + 1] * ay; if (t < lo) lo = t; if (t > hi) hi = t; }
          // how thick each end is: the spread across the axis of the pixels in the end fifth
          const span = hi - lo, cut = span * 0.2, wid = (from, to) => { let a = 1e9, b = -1e9; for (let i = 0; i < pts.length; i += 2) { const t = pts[i] * ax + pts[i + 1] * ay; if (t < from || t > to) continue; const s = -pts[i] * ay + pts[i + 1] * ax; if (s < a) a = s; if (s > b) b = s; } return b > a ? b - a : 0; };
          const wLo = wid(lo, lo + cut), wHi = wid(hi - cut, hi);
          const end = (t) => [+(mx + ax * t).toFixed(1), +(my + ay * t).toFixed(1)];
          const thickLo = wLo >= wHi;
          P.a = end(thickLo ? lo : hi); P.b = end(thickLo ? hi : lo);
          P.len = +span.toFixed(1); P.wid = +Math.max(wLo, wHi).toFixed(1);
        }
        P.webp = o.toDataURL('image/webp', 0.9);
        pieces.push(P);
      }
      return { W, H, transparent, field, pieces, specks: comps.length - PARTS.length };
    }, { b64, ext, PARTS, BONES });
    if (r.err) throw new Error(r.err);
    fs.mkdirSync(out, { recursive: true });
    const rig = { source: path.relative(ROOT, path.resolve(sheet)), cut: 'tools/spiderparts.cjs', faces: -1, sheet: { w: r.W, h: r.H, field: r.transparent ? 'transparent' : r.field }, parts: {} };
    for (const P of r.pieces) {
      fs.writeFileSync(path.join(out, P.name + '.webp'), Buffer.from(P.webp.split(',')[1], 'base64'));
      const row = { w: P.w, h: P.h, at: P.at };
      if (P.a) Object.assign(row, { a: P.a, b: P.b, len: P.len, wid: P.wid });
      rig.parts[P.name] = row;
    }
    fs.writeFileSync(path.join(out, 'rig.json'), JSON.stringify(rig, null, 1) + '\n');
    return { out, rig, specks: r.specks };
  } finally { await browser.close(); }
}
module.exports = { cut, PARTS, KINDS };

if (require.main === module) {
  const [sheet, kind, outDir] = process.argv.slice(2);
  if (!sheet || !kind) { console.error('usage: node tools/spiderparts.cjs <sheet.(png|webp|jpg)> <kind> [outDir]'); process.exit(2); }
  cut(sheet, kind, outDir).then(({ out, rig, specks }) => {
    for (const [k, v] of Object.entries(rig.parts)) console.log(k.padEnd(14), JSON.stringify(v));
    console.log('-> ' + out + '  (' + Object.keys(rig.parts).length + ' pieces' + (specks ? ', ' + specks + ' specks folded in' : '') + ')');
  }).catch(e => { console.error(String(e && e.message || e)); process.exit(1); });
}
