// THE LOW TIER — a quarter-scale copy of every sheet that is safe to have one.
//
// WHAT PROBLEM THIS SOLVES. The lazy media map means a sheet is fetched the
// first time something draws it, and until it lands the renderer falls back to
// the procedural version — a different drawing, not a rougher one. On a phone
// that reads as the room changing its mind: procedural floor, then authored
// floor; grey wolf shape, then wolf. preload.js already fixed the common case
// by fetching ahead over the room graph, but "ahead" is only as good as the
// connection, and the heaviest room is 3.6 MB.
//
// So: a second copy of each sheet at 25% linear scale — about a sixteenth of
// the pixels, and with webp usually well under a twentieth of the bytes. The
// game asks for both when it needs a sheet NOW, and whichever arrives first is
// drawn. The result is that the room is RIGHT immediately (correct art, correct
// silhouettes, correct colours, just soft) and sharpens a moment later, instead
// of being a different picture that gets replaced.
//
// WHY NOT ALL OF THEM. Six sheets in this game are parts atlases addressed with
// ABSOLUTE PIXEL RECTANGLES — `c.drawImage(im, s[0], s[1], s[2], s[3], …)` in
// beast.js, eagle.js, glaciere.js, furnace.js, prism.js and mother.js, where
// the s[] tables are pixel coordinates measured against the full-size sheet.
// Hand one of those a quarter-scale image and every guardian is assembled out
// of the wrong quarter of itself. Everything else in the game slices
// PROPORTIONALLY (`im.width / cols`, `im.width / HERO_CELLS`) or draws the
// whole image, and proportional slicing does not care how big the sheet is.
//
// That rule is what SKIP encodes, and tests/lowres.cjs re-derives it from the
// source rather than trusting this list — a seventh atlas with a rect table
// would otherwise be a silent corruption six months from now.
//
//   node tools/lowres.cjs            # rebuild the whole tier
//   node tools/lowres.cjs --check    # report only, write nothing
//
// Writes assets/lowres/<key>.webp and assets/lowres/index.json, which build.cjs
// compiles into the page as window.LOWRES.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const SCALE = 0.25;
const qualityArg = process.argv.find(arg => arg.startsWith('--quality='));
// 0.5 since 2026-11-21: the world grew by the Mire (five rooms, a crocodile, a
// ferryman) and the front-loaded tier stays under its 2 MB budget by spending a
// little less on every stand-in, not by leaving the new rooms out of it
// 0.4 since 2026-11-30: the Alpha's ride strips took the tier to 2.10 MB; the same answer again
// 0.38 since 2026-12-05: FURNACE CHOIR's idle stand-in beside the lion's lair took it 12 KB over; the same answer again
const QUALITY = qualityArg ? Number(qualityArg.slice(10)) : 0.38;
if (!(QUALITY > 0 && QUALITY <= 1)) throw new Error('--quality must be in (0, 1]');
// below this there is nothing to save and a second request costs more than the
// bytes it avoids
const MIN_BYTES = 120 * 1024;

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'lowres');

// the six parts atlases, by media key. See the note above.
const SKIP = new Set(['beastParts', 'eagleParts', 'glaciereParts', 'dragonParts',
  'prismParts', 'motherParts']);

function manifest() {
  const src = fs.readFileSync(path.join(ROOT, 'js', 'media.js'), 'utf8');
  const seg = src.split('images: {')[1].split(/\n  },/)[0];
  const re = /^\s*([a-zA-Z0-9_]+):\s*'([^']+)'/gm;
  const out = {}; let m;
  while ((m = re.exec(seg))) out[m[1]] = m[2];
  return out;
}

(async () => {
  const check = process.argv.includes('--check');
  const onlyArg = process.argv.find(arg => arg.startsWith('--only='));
  const only = onlyArg ? new Set(onlyArg.slice(7).split(',')) : null;
  const IM = manifest();
  if (!check) fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage();
  const index = only && fs.existsSync(path.join(OUT,'index.json'))
    ? JSON.parse(fs.readFileSync(path.join(OUT,'index.json'),'utf8')) : {};
  let full = 0, low = 0, skipped = 0, small = 0;

  for (const key of Object.keys(IM)) {
    if (only && !only.has(key)) continue;
    if (only) delete index[key];
    const rel = IM[key];
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const size = fs.statSync(abs).size;
    if (SKIP.has(key)) { skipped++; continue; }
    // THE KINGDOMS' OWN BEASTS (js/wolves.js KBEAST_ART) take no small copy: the front-loaded tier's budget
    // (tests/lowres.cjs, 2 MB) is spent, their strips are cut small already (160 px cells, at most 150 KB),
    // and a cat-line body draws NOTHING until its own rest strip is here (groundBeastReady), never another animal
    if (/^kb_/.test(key)) { skipped++; continue; }
    // Ratchet's jobs: one is fetched per visit to his den, ~200 KB, and his plates (which have low copies) stand in
    // while it lands; five low copies would put the front-loaded tier over its budget (tests/lowres.cjs)
    if (/^ratchetJob_/.test(key)) { skipped++; continue; }
    // (...and so are his stations and his turn to talk: fetched with the job, at his door)
    if (/^(ratchetStation_\w+|ratchetTurnTalk)$/.test(key)) { skipped++; continue; }
    // GLACIERE'S STRIPS (js/glaciere.js, tools/glaciere-cut.py): nineteen 3 MB-wide moves, fetched as her fight is
    // entered and from the room before it; until her own strip is here she draws her idle strip, then her plate's
    // standing figure (never another body, never in the air). Nineteen small copies would spend the tier's 2 MB
    if (/^glcStrip_/.test(key)) { skipped++; continue; }
    // FURNACE CHOIR'S STRIPS (js/furnace.js fcStripImg, the MOTION_B sheets): fetched as his fight is entered (fcWarm);
    // until a move's own strip is here he draws his idle strip, which keeps its small copy. Sixteen copies put the tier
    // at 2.17 MB, 2026-12-05
    if (/^fcStrip_(?!idle$)/.test(key)) { skipped++; continue; }
    // (the bosses' effect strips, js/bossvfx.js: light added over the scene, fetched when a fight
    // begins. A quarter-size stand-in of a flash buys nothing, and two of them were what pushed the
    // tier over its 2 MB on 2026-11-25)
    if (/^bvfx_/.test(key)) { skipped++; continue; }
    // (the spider cave's silk and planes, js/spider-cave.js + js/webs.js: silk at quarter size is a smear
    // of fog, not a soft copy of itself, and the cave already draws its code stand-in until the art lands;
    // the 0.22 MB they would add is spent on nothing, 2026-11-30)
    if (/^hsc_/.test(key)) { skipped++; continue; }
    // (the wake room, js/wakeroom.js: the game's first room opens BLACK for four seconds while the bulb,
    // the surge and the gauge play, and asks for all of its art the moment it starts — its full sheets are
    // here before the light comes up, and a quarter-size copy would put the tier over its 2 MB, 2026-12-03)
    if (/^wr[A-Z]/.test(key)) { skipped++; continue; }
    // (the lion's lair, js/lair.js: its hedge and fronds are asked for a room early, from the camp (A3), and a
    // late band is simply not there yet — never a stand-in; his drop falls back to the filmed pounce's flight,
    // which has its small copy. Their 33 KB put the tier over its 2 MB, 2026-12-04; the perch, 19 KB, 2026-12-05: it is in
    // the bake, which is redone when it lands, and nothing stands in for it)
    if (/^(lairHedge|lairFrond|nfLairDrop|a3Passage|lairPerch)$/.test(key)) { skipped++; continue; }
    // (NULLFANG's painted turns, js/beast.js BEAST_TURN_FRONT/BACK, 2026-12-05: asked for the moment his fight is entered,
    // and until they land he turns on the filmed take, which has its small copy — their 36 KB put the tier over its 2 MB)
    if (/^beastStudioTurn(Front|Back)$/.test(key)) { skipped++; continue; }
    if (size < MIN_BYTES) { small++; continue; }
    const b64 = fs.readFileSync(abs).toString('base64');
    // MIME BY EXTENSION, AND WEBP IS ONE OF THEM NOW. The shipped art tier
    // moved from PNG to webp (tools/webptier.cjs, 79.5 MB to 13.9 MB), and
    // this line used to read "png or else jpeg" — which would have handed a
    // webp source a data: URI claiming to be a JPEG, and the decode fails
    // silently into a sheet with no low tier at all.
    const mime = /\.png$/i.test(rel) ? 'image/png'
      : /\.webp$/i.test(rel) ? 'image/webp' : 'image/jpeg';
    const r = await page.evaluate(async ({ b64, mime, SCALE, QUALITY }) => {
      const im = new Image();
      await new Promise((res, rej) => { im.onload = res; im.onerror = rej; im.src = 'data:' + mime + ';base64,' + b64; });
      const W = Math.max(1, Math.round(im.naturalWidth * SCALE));
      const H = Math.max(1, Math.round(im.naturalHeight * SCALE));
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const c = cv.getContext('2d');
      // the browser's own downscale filter, which is a proper box filter at
      // this ratio — a nearest-neighbour quarter would alias the keyed edges
      // into a dotted line, which is exactly what these plates must not do
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
      c.drawImage(im, 0, 0, W, H);
      // webp, because it is the only format here that carries ALPHA and still
      // compresses like a photo — half these sheets are keyed cut-outs and a
      // jpeg stand-in would put a black box where the transparency was
      // a long move strip (many cells, 4000 px and more at full size) is a
      // stand-in for a body in motion, seen for a second before its sheet lands:
      // it takes a little less, so a species' whole move set fits the budget
      // (2026-11-22: MIREJAW's full set, docs/SPECIES_MOVESET.md)
      // ...and so does any strip of eight cells or more (2026-11-24: the sewer's
      // hatch, her steps through doors, Rivet's loop) — the same stand-in, shorter
      const strip = (im.naturalWidth >= 4000 && im.naturalHeight <= 320) || im.naturalWidth >= 8 * im.naturalHeight;
      const q = strip ? QUALITY * 0.8 : QUALITY;
      return { url: cv.toDataURL('image/webp', q), w: W, h: H,
               fw: im.naturalWidth, fh: im.naturalHeight };
    }, { b64, mime, SCALE, QUALITY });
    if (!/^data:image\/webp/.test(r.url)) {
      console.log('  !! ' + key + ' — no webp encoder, skipping');
      continue;
    }
    const buf = Buffer.from(r.url.split(',')[1], 'base64');
    const name = key + '.webp';
    if (!check) fs.writeFileSync(path.join(OUT, name), buf);
    index[key] = 'assets/lowres/' + name;
    full += size; low += buf.length;
    console.log('  ' + key.padEnd(16) + (size / 1024).toFixed(0).padStart(6) + ' KB -> '
      + (buf.length / 1024).toFixed(0).padStart(5) + ' KB   '
      + r.fw + 'x' + r.fh + ' -> ' + r.w + 'x' + r.h);
  }
  await browser.close();
  if (!check) fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 1));
  // A FULL rebuild owns the directory: a small copy the index no longer names
  // (its sheet was deleted, or it fell under MIN_BYTES) is dead weight that the
  // packer would still ship — 137 of them had piled up by 2026-10-09.
  if (!check && !only) {
    const live = new Set(Object.values(index).map(p => path.basename(p)));
    let pruned = 0;
    for (const f of fs.readdirSync(OUT)) {
      if (f === 'index.json' || live.has(f)) continue;
      fs.unlinkSync(path.join(OUT, f)); pruned++;
    }
    if (pruned) console.log(pruned + ' stale small copies removed');
  }
  console.log('\n' + Object.keys(index).length + ' sheets:  '
    + (full / 1048576).toFixed(1) + ' MB -> ' + (low / 1048576).toFixed(2) + ' MB  ('
    + (low / full * 100).toFixed(1) + '%)');
  console.log(skipped + ' skipped (absolute-rect parts atlases), ' + small + ' already small enough');
})().catch(e => { console.error(e); process.exit(1); });
