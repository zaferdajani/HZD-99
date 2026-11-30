// THE SPIDER CAVE'S ART, DERIVED FROM ITS MASTERS (RULE ZERO: author at full quality, a tool
// derives every tier the game ships).
//
// The masters are Higgsfield GPT Image 2.6 takes in assets/source/logbook/cave/ (two of each; the
// better one is chosen below, by eye, 2026-11-29). The silk was asked for on pure black, so it is
// keyed here: ALPHA FROM LUMINANCE (the brightest channel, a soft ramp) and the colour un-
// premultiplied, so a strand composites over the cave as silk and never as a black box. The
// cave planes keep their paint; the middle plane's black top and bottom become transparent. The
// far spiders came transparent and are only cropped and scaled. A strand of silk is STRAIGHTENED
// into a strip (its centre found column by column) so the game can lay it along any thread.
//
// Writes assets/backgrounds/cave/*.webp (keys `hsc_*` in js/media.js, drawn by js/spider-cave.js
// and js/webs.js). Then: node tools/lowres.cjs; node tools/roomassets.cjs; node build.cjs.
//
//   node tools/spidercave-art.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'assets', 'source', 'logbook', 'cave');
const OUT = path.join(ROOT, 'assets', 'backgrounds', 'cave');

// what each shipped file is made of: master, crop [x, y, w, h] (master px), output width, how
const JOBS = [
  { out: 'depths', src: 'env_cave_far_1', w: 1600, mode: 'paint', q: 0.82 },
  { out: 'mid', src: 'env_cave_mid_0', w: 1600, mode: 'plane', q: 0.8 },
  { out: 'drape_a', src: 'env_web_drape_0', w: 1400, mode: 'silk', lo: 0.07, hi: 0.62, q: 0.8 },
  { out: 'drape_b', src: 'env_web_drape_1', w: 1400, mode: 'silk', lo: 0.08, hi: 0.66, q: 0.8 },
  // (the sheet webs each have a small spider in them: the crops keep only silk)
  { out: 'sheet_a', feather: 90, src: 'env_web_sheet_0', crop: [0, 0, 1000, 878], w: 900, mode: 'silk', lo: 0.07, hi: 0.6, q: 0.8 },
  { out: 'sheet_b', feather: 90, src: 'env_web_sheet_1', crop: [720, 0, 1328, 878], w: 1100, mode: 'silk', lo: 0.07, hi: 0.6, q: 0.8 },
  { out: 'funnel_a', feather: 90, src: 'env_web_funnel_0', w: 1200, mode: 'silk', lo: 0.16, hi: 0.62, q: 0.8 },
  { out: 'funnel_b', feather: 90, src: 'env_web_funnel_1', w: 1200, mode: 'silk', lo: 0.16, hi: 0.62, q: 0.8 },
  { out: 'orb', src: 'env_web_orb_0', w: 1024, mode: 'silk', lo: 0.06, hi: 0.5, q: 0.85 },
  // three strands, straightened: fine, the twisted cable, the dewy one (master rows, searched for the strand)
  { out: 'strand', src: 'env_web_strand_0', mode: 'strands', seeds: [175, 316, 470], half: 22, w: 2048, lo: 0.06, hi: 0.6, q: 0.85 },
  { out: 'sp_hang', src: 'env_bgspider_hang_0', mode: 'sprite', h: 220, q: 0.85 },
  { out: 'sp_climb', src: 'env_bgspider_climb_1', mode: 'sprite', h: 220, q: 0.85 },
  { out: 'sp_crawl', src: 'env_bgspider_crawl_0', mode: 'sprite', h: 120, q: 0.85 },
  { out: 'sp_cluster', src: 'env_bgspider_cluster_0', mode: 'sprites', h: 120, q: 0.85 },
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage();
  const written = [];
  for (const J of JOBS) {
    const b64 = fs.readFileSync(path.join(SRC, J.src + '.webp')).toString('base64');
    const outs = await page.evaluate(async ({ b64, J }) => {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = 'data:image/webp;base64,' + b64; });
      const mk = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d', { willReadFrequently: true })]; };
      const [x0, y0, cw, ch] = J.crop || [0, 0, im.naturalWidth, im.naturalHeight];
      const [src, sx] = mk(cw, ch); sx.drawImage(im, -x0, -y0);
      const enc = (cv) => cv.toDataURL('image/webp', J.q || 0.8);
      const scaled = (cv, w) => { const h = Math.round(cv.height * w / cv.width); const [o, ox] = mk(w, h); ox.imageSmoothingQuality = 'high'; ox.drawImage(cv, 0, 0, w, h); return o; };
      // the silk key: alpha from the brightest channel on a soft ramp, the colour un-premultiplied
      // and cooled a little toward its own grey (silk is pale, not tinted by the render)
      const key = (cv, lo, hi) => {
        const x = cv.getContext('2d', { willReadFrequently: true }), D = x.getImageData(0, 0, cv.width, cv.height), d = D.data;
        for (let i = 0; i < d.length; i += 4) {
          const m = Math.max(d[i], d[i + 1], d[i + 2]) / 255;
          let a = Math.min(1, Math.max(0, (m - lo) / (hi - lo))); a = a * a * (3 - 2 * a);
          if (a <= 0) { d[i + 3] = 0; continue; }
          const k = 1 / Math.max(m, 1e-3), l = (d[i] + d[i + 1] + d[i + 2]) / 3;
          for (let c = 0; c < 3; c++) d[i + c] = Math.min(255, Math.round((d[i + c] * 0.55 + l * 0.45) * k * 0.94));
          d[i + 3] = Math.round(a * 255);
        }
        x.putImageData(D, 0, 0); return cv;
      };
      if (J.mode === 'paint') return [{ name: J.out, url: enc(scaled(src, J.w)) }];
      if (J.mode === 'plane') {
        // the middle plane: where it falls away to black (its top and bottom thirds), it is gone
        const cv = scaled(src, J.w), x = cv.getContext('2d', { willReadFrequently: true }), D = x.getImageData(0, 0, cv.width, cv.height), d = D.data;
        for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 1], d[i + 2]); let a = Math.min(1, Math.max(0, (m - 6) / 34)); d[i + 3] = Math.round(a * a * (3 - 2 * a) * 255); }
        x.putImageData(D, 0, 0); return [{ name: J.out, url: enc(cv) }];
      }
      // a sheet cut from its master would end in a straight edge through the silk: it fades out instead
      const feather = (cv, f) => {
        const x = cv.getContext('2d'); x.save(); x.globalCompositeOperation = 'destination-in';
        const m = document.createElement('canvas'); m.width = cv.width; m.height = cv.height; const mx = m.getContext('2d');
        const gx = mx.createLinearGradient(0, 0, cv.width, 0); gx.addColorStop(0, 'rgba(0,0,0,0)'); gx.addColorStop(f / cv.width, '#000'); gx.addColorStop(1 - f / cv.width, '#000'); gx.addColorStop(1, 'rgba(0,0,0,0)');
        mx.fillStyle = gx; mx.fillRect(0, 0, cv.width, cv.height); mx.globalCompositeOperation = 'destination-in';
        const gy = mx.createLinearGradient(0, 0, 0, cv.height); gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(f / cv.height, '#000'); gy.addColorStop(1 - f / cv.height, '#000'); gy.addColorStop(1, 'rgba(0,0,0,0)');
        mx.fillStyle = gy; mx.fillRect(0, 0, cv.width, cv.height);
        x.drawImage(m, 0, 0); x.restore(); return cv;
      };
      if (J.mode === 'silk') { const cv = key(scaled(src, J.w), J.lo, J.hi); return [{ name: J.out, url: enc(J.feather ? feather(cv, J.feather) : cv) }]; }
      if (J.mode === 'strands') {
        // each strand: its centre found column by column (the brightness-weighted middle inside its band,
        // smoothed), then the column shifted so the strand runs dead straight down the middle of its row
        const W = src.width, D = sx.getImageData(0, 0, W, src.height).data, H2 = J.half;
        const [out, ox] = mk(W, J.seeds.length * H2 * 2); const O = ox.createImageData(W, out.height);
        J.seeds.forEach((seed, r) => {
          // followed from the middle outward: the bright centre near where it was a column before
          const ctr = new Float32Array(W), x0 = W >> 1;
          const near = (x, y0) => { let s = 0, sy = 0; for (let y = Math.max(0, Math.round(y0) - 7); y <= Math.min(src.height - 1, Math.round(y0) + 7); y++) { const i = (y * W + x) * 4, v = Math.max(D[i], D[i + 1], D[i + 2]); const w = v > 50 ? v * v : 0; s += w; sy += w * y; } return s > 0 ? sy / s : y0; };
          ctr[x0] = near(x0, seed);
          for (let x = x0 + 1; x < W; x++) ctr[x] = near(x, ctr[x - 1]);
          for (let x = x0 - 1; x >= 0; x--) ctr[x] = near(x, ctr[x + 1]);
          const sm = new Float32Array(W); for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let k = -12; k <= 12; k++) { const q = x + k; if (q >= 0 && q < W) { s += ctr[q]; n++; } } sm[x] = s / n; }
          for (let x = 0; x < W; x++) for (let k = -H2; k < H2; k++) {
            const y = Math.round(sm[x] + k), oi = ((r * H2 * 2 + k + H2) * W + x) * 4;
            if (y < 0 || y >= src.height) continue; const si = (y * W + x) * 4;
            O.data[oi] = D[si]; O.data[oi + 1] = D[si + 1]; O.data[oi + 2] = D[si + 2]; O.data[oi + 3] = 255;
          }
        });
        ox.putImageData(O, 0, 0);
        return [{ name: J.out, url: enc(key(out, J.lo, J.hi)) }];
      }
      // sprites: cropped to what is drawn (one, or each separate body in a group), scaled to a height
      const A = sx.getImageData(0, 0, src.width, src.height).data, W = src.width, H = src.height;
      const bbox = (x0, y0, x1, y1) => { let a = 1e9, b = 1e9, c = -1, e = -1; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (A[(y * W + x) * 4 + 3] > 24) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > e) e = y; } return c < 0 ? null : [a, b, c - a + 1, e - b + 1]; };
      const cut = (bb, name) => { const p = 6, [x, y, w, h] = [bb[0] - p, bb[1] - p, bb[2] + 2 * p, bb[3] + 2 * p]; const [cv, cx] = mk(w, h); cx.drawImage(src, -x, -y); return { name, url: enc(scaled(cv, Math.max(8, Math.round(w * J.h / h)))) }; };
      if (J.mode === 'sprite') { const bb = bbox(0, 0, W, H); return bb ? [cut(bb, J.out)] : []; }
      // a group: label the bodies on a coarse grid (8 px cells), one sprite each
      const G = 8, gw = Math.ceil(W / G), gh = Math.ceil(H / G), occ = new Uint8Array(gw * gh), lab = new Int32Array(gw * gh);
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (A[(y * W + x) * 4 + 3] > 24) occ[(y / G | 0) * gw + (x / G | 0)] = 1;
      let n = 0; const boxes = [];
      for (let i = 0; i < occ.length; i++) if (occ[i] && !lab[i]) {
        n++; const st = [i]; lab[i] = n; let a = 1e9, b = 1e9, c = -1, e = -1;
        while (st.length) { const j = st.pop(), jx = j % gw, jy = j / gw | 0; a = Math.min(a, jx); b = Math.min(b, jy); c = Math.max(c, jx); e = Math.max(e, jy);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const qx = jx + dx, qy = jy + dy; if (qx < 0 || qy < 0 || qx >= gw || qy >= gh) continue; const q = qy * gw + qx; if (occ[q] && !lab[q]) { lab[q] = n; st.push(q); } } }
        if ((c - a) * (e - b) > 30) boxes.push(bbox(a * G, b * G, Math.min(W, (c + 1) * G), Math.min(H, (e + 1) * G)));
      }
      boxes.sort((p, q) => p[0] - q[0]);
      return boxes.filter(Boolean).map((bb, k) => cut(bb, J.out + k));
    }, { b64, J });
    for (const o of outs) {
      const f = path.join(OUT, o.name + '.webp');
      fs.writeFileSync(f, Buffer.from(o.url.split(',')[1], 'base64'));
      written.push(path.relative(ROOT, f) + ' ' + (fs.statSync(f).size / 1024).toFixed(0) + ' KB');
    }
  }
  await browser.close();
  console.log(written.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
