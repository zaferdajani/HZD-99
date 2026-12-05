// ===========================================================================
// NULLFANG'S COVER — the metal banana clumps of his arena (A4).
//
// The owner, 2026-11-25: "create structures like green structure, leaves, or maybe banana
// leaves ... converted into metallic ... a place where the lion goes inside and hide and then
// comes attacking. These banana leaves can be distributed in the background but not faded as
// objects in the room of the fight. The lion can go inside, and the indication of the place it
// comes from is by watching the leaves moves."
//
// The art is generated (Higgsfield, 2026-11-25; masters in assets/source/nfcover/, cut by
// tools/nfcover.py): one clump plate per variant and six single leaves. A clump IN the room is
// the plate plus four of the leaves hung in front of its trunks, and every one of them is on a
// spring — the leaves are bent along their length band by band (a chain, so a leaf CURVES and
// whips back, it never turns as a stiff card), and the plate sways from its foot, more at its
// crown than at its roots. What moves them:
//   - the meadow's air, always, a little, never two leaves in step;
//   - whoever walks through: she brushes them aside, and so does he;
//   - HIS ENTRY: they part round him as he goes in and close behind him, swinging;
//   - THE TELL (js/nullfang-duel.js lurkwarn): the clump he is in thrashes, harder as it builds;
//   - HIS BURST: thrown open, the way he came out.
// The clumps in the room are drawn after the frame's grade, at full strength, between the
// bodies and her: he goes INTO them and she walks in front of them. They stand on the ground
// under their foot. A few more stand behind the level, on parallax, as the meadow beyond.
// No light, rim or outline round any of it (ledger); the plates passed tools/defringe.cjs.
// The springs are stepped where they are drawn, on the frame clock, like the grass
// (js/grass.js): nothing in the fight reads them — the fight's state (which clump, when) is
// the boss's, and this only draws it.
// ===========================================================================
const NF_COVER = Object.freeze({
  W: 290,                                        // a clump's width at scale 1, world px
  // each plate: [media key, height/width, width at scale 1 (else W), the leaves hung in front (else slots)]
  // c, d, e (owner, 2026-11-25: "more different shapes of trees ... that covers the whole space"):
  // the tall weeping tree, the low wide thicket, the bent and broken clump
  plate: { a: ['coverClumpA', 539 / 760], b: ['coverClumpB', 522 / 760],
           c: ['coverClumpC', 800 / 371, 140, [[1, -0.12, 0.05, -0.38, 0.4, 0], [4, 0.13, 0.04, 0.34, 0.38, 1]]],
           d: ['coverClumpD', 339 / 640, 320, [[0, -0.26, 0.1, -0.75, 0.8, 0], [5, 0.04, 0.12, 0.08, 0.9, 0], [3, 0.27, 0.1, 0.7, 0.82, 1]]],
           e: ['coverClumpE', 767 / 640, 230, [[2, -0.06, 0.14, -0.32, 0.55, 0], [5, 0.16, 0.12, 0.42, 0.5, 1]]] },
  // the six cut leaves: the stalk foot as a fraction of the cut's width, and its aspect
  leaf: [{ key: 'coverLeaf0', fx: 0.5065, ar: 102 / 360 }, { key: 'coverLeaf1', fx: 0.4789, ar: 91 / 360 },
         { key: 'coverLeaf2', fx: 0.1992, ar: 146 / 360 }, { key: 'coverLeaf3', fx: 0.1607, ar: 211 / 360 },
         { key: 'coverLeaf4', fx: 0.351, ar: 80 / 360 }, { key: 'coverLeaf5', fx: 0.4697, ar: 132 / 360 }],
  // the leaves hung in front of a clump's trunks, back to front: which leaf, its foot (x as a
  // fraction of the width from the centre, y as a fraction of the height above the foot), its
  // lean (rad, + = toward +x), its length (fraction of the height), mirrored or not
  slots: [[0, -0.03, 0.30, 0.28, 0.80, 0], [5, 0.02, 0.22, -0.12, 0.74, 0],
          [3, -0.06, 0.34, -0.62, 0.92, 1], [2, 0.07, 0.31, 0.56, 0.88, 0]],
  bands: 14, leafBands: 8,
  // springs: angle and bend of a leaf, the plate's sway (px at the crown)
  kA: 55, dA: 5.5, kB: 40, dB: 4.2, kS: 30, dS: 4,
});
const NFC = { room: null, list: [], back: [], last: 0, t: 0, rustleSnd: 0, torn: [], cv: null };
// the scenery's own dice (the boss ladder seeds Math.random: a torn leaf must not change his next move)
let NFC_SEED = 0x2545f491;
function nfcRnd(a, b) { NFC_SEED = (NFC_SEED * 1664525 + 1013904223) >>> 0; return a + (NFC_SEED / 4294967296) * (b - a); }
function nfCoverOn() { return !(typeof isHero === 'function' && isHero()) && !!(G.roomDef && G.roomDef.cover); }
function nfCoverGround(x) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  if (gc) return Math.min(gc[0], gc[1]);
  return (G.roomDef.h - 2) * TILE;
}
function nfCoverBuild() {
  NFC.room = G.roomId; NFC.list = []; NFC.back = []; NFC.torn.length = 0;
  if (!nfCoverOn()) return;
  const mk = (row, back) => {
    // A HIDING PLACE IN THE HEDGE (the lion's lair, owner 2026-12-04: "remove the banana clumps"): no
    // plate and no leaves of its own — the lair's continuous hedge band is what hides him (js/lair.js),
    // and its fronds are the launch point's tell. Its box is the band's, on the ground under it.
    if (row[2] === 'h' && typeof LAIR_HEDGE !== 'undefined') {
      const x = row[0] * TILE, w = 150 * (row[1] || 1);
      let gy = -1e9;
      for (let q = -0.3; q <= 0.3001; q += 0.05) gy = Math.max(gy, nfCoverGround(x + q * w));
      return { x, gy, s: row[1] || 1, w, h: LAIR_HEDGE.h, key: null, hedge: true, flip: !!row[3], par: 1, ph: row[0] * 1.37,
               sw: 0, sv: 0, rust: 0, rustT: 0, rust0: 0, way: 0, leaves: [] };
    }
    const [tx, s, pk, flip, par] = row, P = NF_COVER.plate[pk] || NF_COVER.plate.a, x = tx * TILE, w = (P[2] || NF_COVER.W) * s, h = w * P[1];
    // its foot is the ground under it — the lowest of its middle, so no part of the heap floats
    let gy = -1e9;
    for (let q = -0.3; q <= 0.3001; q += 0.05) gy = Math.max(gy, nfCoverGround(x + q * w));
    return { x, gy, s, w, h, key: P[0], flip: !!flip, par: par || 1, ph: tx * 1.37,
             sw: 0, sv: 0, rust: 0, rustT: 0, rust0: 0, way: 0,
             leaves: back ? [] : (P[3] || NF_COVER.slots).map((q, i) => ({ q, th: 0, tv: 0, be: 0, bv: 0, ph: tx + i * 2.1 })) };
  };
  for (const row of G.roomDef.cover || []) NFC.list.push(mk(row, false));
  for (const row of G.roomDef.coverBack || []) NFC.back.push(mk(row, true));
  // the clumps that made way for NULLFANG's door stay out of its way (js/k2door.js)
  if (typeof k2DoorOpen === 'function' && G.roomId === 'A4' && k2DoorOpen() && typeof k2DoorDef === 'function')
    nfCoverMakeWay(gateWorldX(k2DoorDef()), 300, 1, false);
  // (only the plates this room stands: the lair's hedge nodes have none)
  if (typeof mediaFetch === 'function' && NFC.list.concat(NFC.back).some(cl => cl.key)) {
    for (const k of new Set(NFC.list.concat(NFC.back).map(cl => cl.key).filter(Boolean))) mediaFetch(k, true);
    for (const L of NF_COVER.leaf) mediaFetch(L.key, true);
  }
}
// the clumps standing in this room (rebuilt when the room changes)
function nfCoverList() {
  if (typeof G === 'undefined' || !G.roomDef) return [];
  if (NFC.room !== G.roomId) nfCoverBuild();
  return NFC.list;
}
// ---- what the fight asks of them (js/nullfang-duel.js) ------------------------------------
// the leaves give round a body going in: outward from where it enters, k of a full part
function nfCoverPart(cl, dir, k, delay) {
  for (const L of cl.leaves) {
    const side = Math.sign(L.q[3] + L.q[1] * 2) || 1;
    L.tv += side * 4.2 * k; L.bv += side * 5 * k - dir * 1.5 * k;
  }
  cl.sv += dir * 160 * k;
}
// MAKING WAY (owner, 2026-11-25: "the trees will just respond and create an opening for it"):
// the clumps within `r` of x bend away from it and STAY bent — the rest their springs come back
// to leans out of the way; `kick` throws them there (the lion's roar), without it they are
// simply found that way (a later visit)
function nfCoverMakeWay(x, r, k, kick) {
  for (const cl of nfCoverList()) {
    const d = cl.x - x; if (Math.abs(d) > r) continue;
    const dir = Math.sign(d) || 1;
    cl.way = dir * k;
    if (kick) { cl.sv += dir * 520 * k; for (const L of cl.leaves) { L.tv += dir * 6 * k; L.bv += dir * 7 * k; } }
    else { cl.sw = dir * 30 * k; for (const L of cl.leaves) { L.th = dir * 0.3 * k; L.be = dir * 0.25 * k; } }
  }
}
// THE TELL: thrash for `secs`, harder as it builds
function nfCoverRustle(cl, secs) { cl.rustT = secs; cl.rust0 = secs; }
// HIS BURST: thrown open, the way he went
function nfCoverBurst(cl, dir) {
  cl.rustT = 0;
  for (const L of cl.leaves) {
    const side = Math.sign(L.q[3] + L.q[1] * 2) || 1;
    L.tv += side * 6.5 + dir * 3; L.bv += side * 7 + dir * 4;
  }
  cl.sv += dir * 420;
  if (!cl.hedge) nfCoverTear(cl, dir);       // (a hedge node has no metal leaves to tear)
  nfCoverRustleSound(1);
}
// ---- HIS BURST, IN METAL -------------------------------------------------------------------
// ART_QUEUE asked for a filmed take of him bursting out of the leaves (~30 credits the account did
// not have). The owner, 2026-11-25: "Try to use whatever art we have to create whatever missing
// from Nilfang. Burst art." So it is built from art already in the game: his body is the leap's
// flight (js/beast.js, the filmed take), and what he breaks is the clump's own six cut leaves —
//   - the fronds in front of his forequarters OPEN round them as he goes through (a soft-edged
//     opening in the clump that travels with his head, nfCoverDrawFront), so his head and paws come
//     out through the leaves while his haunches are still behind them;
//   - the leaf tips his claws went through are TORN OFF and thrown the way he went: a crop of the
//     tip of a real leaf, turning end over end and edge-on and back (a flat sheet of metal falling),
//     slowed by the air, and settling into the grass, where it sinks out of sight.
// No light, rim or outline on any of it (ledger); drawn at full strength with the clumps.
const NF_TEAR = Object.freeze({ n: 11, g: 980, fall: 210, life: 2.6 });
function nfCoverTear(cl, dir) {
  const C = NF_COVER;
  for (let i = 0; i < NF_TEAR.n; i++) {
    const li = (i * 5 + 3) % C.leaf.length, a = nfcRnd(0.45, 0.7);
    const len = cl.h * nfcRnd(0.14, 0.26);
    NFC.torn.push({
      li, a, b: Math.min(1, a + nfcRnd(0.22, 0.34)), len, wd: len * C.leaf[li].ar * nfcRnd(1.6, 2.4),
      x: cl.x + dir * cl.w * nfcRnd(-0.05, 0.3), y: cl.gy - nfcRnd(30, 150),
      vx: dir * nfcRnd(180, 560), vy: nfcRnd(-380, -60), rot: nfcRnd(-1.2, 1.2), vr: dir * nfcRnd(4, 11),
      tum: nfcRnd(0, 6.3), vt: nfcRnd(7, 15), sway: nfcRnd(0, 6.3), flip: nfcRnd(0, 1) < 0.5 ? -1 : 1,
      t: 0, down: 0, teeth: [0, 1, 2, 3, 4, 5, 6].map(() => nfcRnd(0.04, 0.3)),
    });
  }
  if (NFC.torn.length > 40) NFC.torn.splice(0, NFC.torn.length - 40);
}
function nfCoverTornStep(dt) {
  for (let i = NFC.torn.length - 1; i >= 0; i--) {
    const q = NFC.torn[i]; q.t += dt;
    if (q.down > 0) { q.down += dt; if (q.down > 0.9) NFC.torn.splice(i, 1); continue; }
    q.vy += NF_TEAR.g * dt;
    if (q.vy > NF_TEAR.fall) q.vy += (NF_TEAR.fall - q.vy) * Math.min(1, 5 * dt);    // a sheet falls slowly
    q.vx *= Math.max(0, 1 - 1.6 * dt);
    q.sway += dt * 5;
    q.x += (q.vx + Math.sin(q.sway) * 40 * Math.min(1, q.t)) * dt; q.y += q.vy * dt;
    q.rot += q.vr * dt; q.vr *= Math.max(0, 1 - 0.8 * dt); q.tum += q.vt * dt;
    const gy = nfCoverGround(q.x) - 3;
    if (q.y >= gy && q.vy > 0) { q.y = gy; q.down = 0.001; q.vy = 0; q.vx = 0; }
    if (q.t > NF_TEAR.life) NFC.torn.splice(i, 1);
  }
}
function nfCoverTornDraw(c) {
  const C = NF_COVER;
  for (const q of NFC.torn) {
    const im = MEDIA_IMG[C.leaf[q.li].key]; if (!im || !im.naturalWidth) continue;
    const iw = im.naturalWidth, ih = im.naturalHeight, sy = ih * (1 - q.b), sh = ih * (q.b - q.a);
    // settled: it lies flat in the grass and sinks into it
    const lie = q.down > 0, sink = lie ? Math.min(1, q.down / 0.9) : 0;
    c.save(); c.translate(q.x, q.y + sink * 6);
    c.rotate(lie ? (q.rot > 0 ? 1.45 : -1.45) : q.rot);
    c.scale(q.flip, lie ? 0.35 * (1 - sink) + 0.02 : Math.max(0.14, Math.abs(Math.cos(q.tum))));
    // where the claws went through, the metal is torn, not cut: a ragged edge across its root
    const hw = q.wd / 2, hl = q.len / 2, n = q.teeth.length;
    c.beginPath(); c.moveTo(-hw - 2, -hl - 2); c.lineTo(hw + 2, -hl - 2);
    for (let k = 0; k < n; k++) c.lineTo(hw - (2 * hw) * k / (n - 1), hl - q.teeth[k] * q.len);
    c.closePath(); c.clip();
    c.drawImage(im, 0, sy, iw, sh, -hw, -hl, q.wd, q.len);
    c.restore();
  }
}
// the clump he is breaking out of, with the fronds in front of his head and paws opened round them
function nfCoverDrawOpen(c, im, cl, b) {
  const pad = 24, w = Math.ceil(cl.w + pad * 2), h = Math.ceil(cl.h + pad * 2), ox = cl.x - cl.w / 2 - pad, oy = cl.gy - cl.h - pad;
  const cv = NFC.cv || (NFC.cv = document.createElement('canvas'));
  if (cv.width < w || cv.height < h) { cv.width = Math.max(cv.width, w); cv.height = Math.max(cv.height, h); }
  const q = cv.getContext('2d');
  q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1;
  q.clearRect(0, 0, w, h);
  q.translate(-ox, -oy);
  nfCoverPlate(q, im, cl, cl.rust);
  for (const L of cl.leaves) nfCoverLeaf(q, cl, L);
  // the opening: round his forequarters, soft at its edge (leaves bent aside, not cut)
  const f = b.face || 1, box = typeof nfBurstBox === 'function' ? nfBurstBox(b) : { x: b.x, y: b.y, w: b.w, h: b.h };
  const hx = box.x + box.w * (f > 0 ? 0.7 : 0.3), hy = box.y + box.h * 0.5, rx = box.w * 0.42, ry = box.h * 0.85;
  q.globalCompositeOperation = 'destination-out';
  q.translate(hx, hy); q.scale(1, ry / rx);
  const g = q.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.62, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, rx, 0, Math.PI * 2); q.fill();
  q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over';
  c.drawImage(cv, 0, 0, w, h, ox, oy, w, h);
}
// the meadow's own recordings, scraped fast and layered: a clump of metal leaves shaking
function nfCoverRustleSound(v) {
  if (typeof playBuf !== 'function') return;
  playBuf(Math.random() < 0.5 ? 'hz_stepgrass1' : 'hz_stepgrass2', 0.42 * v, 0.85 + Math.random() * 0.5);
}
// ---- the springs, stepped on the frame clock ---------------------------------------------
function nfCoverStep(dt) {
  const C = NF_COVER, t = (NFC.t += dt);
  const b = G.boss && !G.boss.dead ? G.boss : null;
  // the bodies that brush through: hers, and his while he is drawn
  const bodies = [];
  if (typeof player !== 'undefined' && player && !player.dead) bodies.push(player);
  if (b && b.kind === 'glitch' && !(typeof nfHidden === 'function' && nfHidden(b))) bodies.push(b);
  for (const cl of NFC.list) {
    // the tell, read off the fight: the clump he is in, while he winds it up
    const telling = b && b.st === 'lurkwarn' && b.coverAt != null && NFC.list[b.coverAt] === cl;
    if (!telling) cl.rustT = 0;
    const amp = telling ? 0.55 + 0.45 * (1 - Math.max(0, b.t) / (cl.rust0 || 0.5)) : 0;
    cl.rust = amp;
    const wind = 0.6 * Math.sin(t * 0.7 + cl.ph) + 0.4 * Math.sin(t * 1.9 + cl.ph * 1.7);
    cl.sv += (-(cl.sw - wind * 4 - (cl.way || 0) * 30) * C.kS - cl.sv * C.dS) * dt;
    cl.sw += cl.sv * dt;
    if (amp > 0) cl.sv += (Math.random() - 0.5) * 1400 * amp * dt * 6;
    for (const L of cl.leaves) {
      const w = 0.035 * Math.sin(t * 0.8 + L.ph) + 0.02 * Math.sin(t * 2.3 + L.ph * 1.3);
      const lw = (cl.way || 0) * (cl.flip ? -1 : 1);         // (a clump made way: its leaves rest leaning out)
      L.tv += (-(L.th - w - lw * 0.3) * C.kA - L.tv * C.dA) * dt;
      L.bv += (-(L.be - w * 0.8 - lw * 0.25) * C.kB - L.bv * C.dB) * dt;
      if (amp > 0) { L.tv += (Math.random() - 0.5) * 55 * amp * dt * 4; L.bv += (Math.random() - 0.5) * 70 * amp * dt * 4; }
      // a body in the leaves pushes them aside, harder the faster it goes
      const lx = cl.x + L.q[1] * cl.w;
      for (const e of bodies) {
        const ex = e.x + e.w / 2;
        if (Math.abs(ex - cl.x) > cl.w * 0.5 || e.y > cl.gy || e.y + e.h < cl.gy - cl.h * 0.9) continue;
        const sp = Math.min(1, Math.abs(e.vx || 0) / 300) + 0.15;
        L.tv += Math.sign(lx - ex || 1) * sp * 9 * dt; L.bv += Math.sign(lx - ex || 1) * sp * 7 * dt;
      }
      L.th += L.tv * dt; L.be += L.bv * dt;
      L.th = clamp(L.th, -0.9, 0.9); L.be = clamp(L.be, -1.2, 1.2);
    }
    if (telling) {
      NFC.rustleSnd -= dt;
      if (NFC.rustleSnd <= 0) { NFC.rustleSnd = 0.11 - 0.05 * amp; nfCoverRustleSound(0.5 + 0.5 * amp); }
    }
  }
}
// ---- drawing ------------------------------------------------------------------------------
// the plate, in bands: each band shifted by the sway at its height (the roots stay put)
function nfCoverPlate(c, im, cl, jitter) {
  const C = NF_COVER, n = C.bands, iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
  const x0 = cl.x - cl.w / 2, y0 = cl.gy - cl.h, bh = cl.h / n, sh = ih / n, t = NFC.t;
  c.save();
  if (cl.flip) { c.translate(cl.x * 2, 0); c.scale(-1, 1); }
  const sgn = cl.flip ? -1 : 1;
  for (let i = 0; i < n; i++) {
    const u = 1 - (i + 0.5) / n;                       // height above the foot, 0..1
    let off = cl.sw * Math.pow(u, 1.6);
    // the shake is the whole crown at once, a little later the higher it is (a bend running
    // up the stems) — never each band on its own, which tears the picture
    if (jitter > 0) off += Math.sin(t * 34 - i * 0.22 + cl.ph) * 6 * jitter * Math.pow(u, 1.2);
    c.drawImage(im, 0, i * sh, iw, sh + 0.5, x0 + off * sgn, y0 + i * bh, cl.w, bh + 0.8);
  }
  c.restore();
}
// one leaf, as a chain of bands from its foot to its tip, each turned a little more (the bend)
function nfCoverLeaf(c, cl, L) {
  const C = NF_COVER, [li, fxr, fyr, lean, lenr, flip] = L.q, D = C.leaf[li];
  const im = typeof MEDIA_IMG !== 'undefined' ? MEDIA_IMG[D.key] : null;
  if (!im || !im.naturalWidth) return;
  const n = C.leafBands, iw = im.naturalWidth, ih = im.naturalHeight;
  const len = lenr * cl.h, wd = len * D.ar, seg = len / n, sh = ih / n;
  const sx = (flip ? -1 : 1) * (cl.flip ? -1 : 1);
  const crown = Math.pow(fyr, 1) * cl.sw * 0.8;                // the plate's sway carries its foot
  c.save();
  c.translate(cl.x + fxr * cl.w * (cl.flip ? -1 : 1) + crown * (cl.flip ? -1 : 1), cl.gy - fyr * cl.h);
  c.scale(sx, 1);
  // in the mirrored frame a lean to world +x is a lean to local -x
  let th = (lean * (cl.flip ? -1 : 1) + L.th) * sx;
  const db = L.be * sx / n;
  for (let i = 0; i < n; i++) {
    c.save(); c.rotate(th);
    c.drawImage(im, 0, ih - (i + 1) * sh, iw, sh + 0.5, -D.fx * wd, -seg - 0.9, wd, seg + 1.8);
    c.restore();
    c.translate(Math.sin(th) * seg, -Math.cos(th) * seg);
    th += db;
  }
  c.restore();
}
function nfCoverClock() {
  const now = performance.now() / 1000;
  const dt = Math.min(0.05, Math.max(0, now - (NFC.last || now))); NFC.last = now;
  return dt;
}
// the clumps IN the room: after the grade, before her (js/game.js drawWorldFrame)
function nfCoverDrawFront(c) {
  if (!nfCoverList().length) return;
  const dt = nfCoverClock();
  nfCoverStep(dt); nfCoverTornStep(dt);
  // he is breaking out of one of them (the first half-second of the burst)
  const b = G.boss && !G.boss.dead && G.boss.kind === 'glitch' && G.boss.st === 'lurkpounce' && (G.boss.ambT || 0) < 0.5 ? G.boss : null;
  const out = b && b.coverAt != null ? NFC.list[b.coverAt] : null;
  // out of his leaves and standing in a clump, the leaves are cut away in his exact shape, so the
  // body under them is the one the world pass drew — lit, its pigment kept, a blow's flash on it
  const fb = nfFightFront(G.boss) ? G.boss : null;
  let dc = c, cut = null;
  if (fb) {
    const W = c.canvas.width, H = c.canvas.height;
    if (!NFC.cut || NFC.cut.width !== W || NFC.cut.height !== H) { NFC.cut = document.createElement('canvas'); NFC.cut.width = W; NFC.cut.height = H; NFC.cutB = document.createElement('canvas'); NFC.cutB.width = W; NFC.cutB.height = H; }
    cut = NFC.cut; dc = cut.getContext('2d');
    dc.setTransform(1, 0, 0, 1, 0, 0); dc.globalAlpha = 1; dc.globalCompositeOperation = 'source-over'; dc.clearRect(0, 0, W, H);
    dc.setTransform(c.getTransform());
  }
  // THE LAIR'S CONTINUOUS COVER (js/lair.js): the hedge band is drawn behind the bodies (nfCoverDrawBack),
  // and in front of him only while he is going into the leaves, hidden in them or bursting out (never in the
  // gather before it: that tell is seen whole) — so the
  // way he goes between the clumps is never seen, and nothing he throws in the open is ever behind it
  const lb = G.boss && !G.boss.dead && G.boss.kind === 'glitch' ? G.boss : null;
  // — and only the stretch of it round him: the rest of the band stays behind her, his throws and
  // every hazard on the floor (owner, 2026-12-04: the hedge never hides the hero or an active hazard)
  if (lb && typeof lairHedgeTiles === 'function' && (/^(coverin|lurk|lurkwarn)$/.test(lb.st) || (lb.st === 'lurkpounce' && (lb.ambT || 0) < 0.5)))
    for (const T of lairHedgeTiles()) if (T.x + T.w / 2 > lb.x - 24 && T.x - T.w / 2 < lb.x + lb.w + 24) lairDrawHedge(c, T, NFC.t);
  if (typeof lairDrawDebris === 'function') lairDrawDebris(c, dt);
  for (const cl of NFC.list) {
    // a hiding place in the lair's hedge: its fronds only (the band itself is lairDrawHedge's)
    if (cl.hedge) { if (typeof lairDrawFronds === 'function') lairDrawFronds(c, cl, cl.rust, NFC.t); continue; }
    const im = MEDIA_IMG[cl.key];
    if (!im || !im.naturalWidth) continue;
    const q = fb && nfCoverOver(cl, fb) ? dc : c;      // only a clump standing over him goes through the cut
    if (cl === out) { nfCoverDrawOpen(q, im, cl, b); continue; }
    nfCoverPlate(q, im, cl, cl.rust);
    for (const L of cl.leaves) nfCoverLeaf(q, cl, L);
    // the lair's fronds at the node, in front of it: only the launch point's bend (js/lair.js)
    if (typeof lairDrawFronds === 'function' && typeof lairOn === 'function' && lairOn()) lairDrawFronds(q, cl, cl.rust, NFC.t);
  }
  if (fb) {
    const W = cut.width, H = cut.height, bc = NFC.cutB.getContext('2d');
    bc.setTransform(1, 0, 0, 1, 0, 0); bc.globalAlpha = 1; bc.globalCompositeOperation = 'source-over'; bc.clearRect(0, 0, W, H);
    bc.setTransform(c.getTransform());
    const keep = typeof FOE_PIG !== 'undefined' ? FOE_PIG.on : null;
    if (keep != null) FOE_PIG.on = false;
    try { foeDraw(bc, fb); } finally { if (keep != null) FOE_PIG.on = keep; }
    dc.setTransform(1, 0, 0, 1, 0, 0); dc.globalCompositeOperation = 'destination-out'; dc.drawImage(NFC.cutB, 0, 0);
    dc.globalCompositeOperation = 'source-over';
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.drawImage(cut, 0, 0); c.restore();
  }
  nfCoverTornDraw(c);
  // FREED, HE IS NO LONGER HIDING: the purified lion stands in front of the leaves, wherever he
  // walks — his walk to his door and his roar at it are SEEN (owner's ledger: a character looks
  // like itself). The pigment stencil is left alone: the stencil pass is over by now.
  const pet = G.boss;
  if (nfPetFront(pet)) {
    const keep = typeof FOE_PIG !== 'undefined' ? FOE_PIG.on : null;
    if (keep != null) FOE_PIG.on = false;
    try { foeDraw(c, pet); } finally { if (keep != null) FOE_PIG.on = keep; }
  }
}
// the freed lion in his own arena, among the clumps: drawn with them, in front of them
function nfPetFront(b) {
  return !!(b && b.kind === 'glitch' && b.purified && b.dead && !(typeof isHero === 'function' && isHero())
    && NFC.room === G.roomId && NFC.list.length);
}
// FIGHTING, HE IS SEEN: out of his leaves the live lion is not covered by them (nfCoverDrawFront
// cuts them away in his shape). Only going in,
// hiding and the first half-second of the burst (the clump opening round him) keep him behind
// them — a lion swiping at her from behind a bush she cannot see through was a hit from nowhere
// (tests/nf-ambush.cjs). His world-pass draw stays as it was (lit, pigment kept, effects on him:
// tests/solid-bodies.cjs); only where a clump stands over him is there anything to cut.
function nfFightFront(b) {
  if (!(b && b.kind === 'glitch' && !b.dead && !b.purified && !(typeof isHero === 'function' && isHero())
    && NFC.room === G.roomId && NFC.list.length)) return false;
  if (/^(coverwarn|coverin|lurk|lurkwarn)$/.test(b.st)) return false;
  if (b.st === 'lurkpounce' && (b.ambT || 0) < 0.5) return false;
  if (typeof nfHidden === 'function' && nfHidden(b)) return false;
  // only where a clump stands over him: in the open his one world-pass draw is all there is
  return NFC.list.some(cl => !cl.hedge && nfCoverOver(cl, b));
}
function nfCoverOver(cl, b) {
  return b.x + b.w > cl.x - cl.w / 2 && b.x < cl.x + cl.w / 2 && b.y + b.h > cl.gy - cl.h && b.y < cl.gy;
}
// ...and the meadow beyond, behind the level on parallax (js/game.js, after the flora)
function nfCoverDrawBack(c) {
  if (!nfCoverList().length && !NFC.back.length) return;
  const far = (typeof PAL !== 'undefined' && PAL[G.roomDef.zone] && PAL[G.roomDef.zone].far) || '#0b0d11';
  for (const cl of NFC.back) {
    const im0 = MEDIA_IMG[cl.key];
    if (!im0 || !im0.naturalWidth) continue;
    const im = typeof sceneryTint === 'function' ? sceneryTint(im0, far, 0.16) : im0;
    cl.sw = 3 * Math.sin(NFC.t * 0.6 + cl.ph);
    c.save();
    c.translate(camSX() * (1 - cl.par), camSY() * (1 - cl.par));
    nfCoverPlate(c, im, cl, 0);
    c.restore();
  }
  // the lair's hedge, one continuous band along the arena's floor in front of the meadow beyond and
  // behind every body (js/lair.js)
  // (the lair's band is drawn with the lair's painted ground, over the tile layer: js/lair.js lairGroundHook)
  if (typeof lairHedgeTiles === 'function' && !(typeof lairOn === 'function' && lairOn())) for (const T of lairHedgeTiles()) lairDrawHedge(c, T, NFC.t);
}
// ---- THE CAMERA: his fight, like every boss fight, is framed as the whole arena and held still
// (js/engine.js updateCam, owner 2026-11-25) — the leaves, the palms and both of them in one picture.
