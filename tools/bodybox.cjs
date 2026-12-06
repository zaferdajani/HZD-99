// WHERE A BODY IS, AS DRAWN.
//
// The engine's boxes (x, y, w, h) are HURT boxes: where a claw has to land.
// They are deliberately smaller than the animal — NULLFANG's is 84 px of a lion
// drawn 208 px long — and that is right for combat and wrong for "can I walk
// through it" (owner, 2026-11-14: "I shouldn't be able to walk through
// enemies"). A wall the size of the hurt box lets her wade 60 px into a mane
// before anything stops her.
//
// This measures each hostile kind's standing silhouette in the running game
// (anatomy only: G.artProbe) and writes its extent relative to its own hurt
// box: how far the drawing reaches left and right of the box's middle, and how
// far above its feet. js/solid.js turns that into the SOLID box — the hurt box
// widened three quarters of the way out to the drawing, never by more than her
// shortest strike can still reach across. tests/solid-enemies.cjs re-measures
// and fails if a body's art has moved away from its row.
//
//   node tools/bodybox.cjs            # writes assets/bodybox.json
//   node tools/bodybox.cjs --print    # measure and print, write nothing
//   node tools/bodybox.cjs --refresh  # re-measure only the rows already in the table, add none
//
// THE TABLE IS CHOSEN, NOT EVERY KIND MEASURED. A kind with no row is a wall
// the size of its hurt box, and some are kept that way on purpose: a merge
// that regenerated the whole table gave MIREJAW a box production never had and
// a reader lost his fight (a5758f3c). When a body's art moves, --refresh
// brings its row back to the drawing without adding the kinds left out.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const PRINT = process.argv.includes('--print'), REFRESH = process.argv.includes('--refresh');
async function measure(url) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function');
    return await page.evaluate(async () => {
      window.requestAnimationFrame = () => 0;
      // THE SAME ANSWER EVERY TIME. Bodies flicker on Math.random and breathe on
      // performance.now(); measured on the real clock, a frost flare caught or
      // missed moved RIME's row 24 px between two runs of this tool. The dice
      // are seeded and the draw's clock is a fixed ten-frame second.
      let seed = 0x0b0d1e5; Math.random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
      const realNow = performance.now.bind(performance); let fakeNow = null;
      performance.now = () => fakeNow == null ? realNow() : fakeNow;
      const sv = newSave(1); sv.time = 99; sv.flags.tut = sv.flags.woke = 1; sv.flags.nfMeet = 1;
      startGame(sv);
      const W = 640, H = 520, cvs = document.createElement('canvas'); cvs.width = W; cvs.height = H;
      const x = cvs.getContext('2d', { willReadFrequently: true });
      const seen = {}, want = [];
      // (the whole save is put back afterwards: a room loaded with the blade may write flags of its own)
      const withBlade = (fn) => { const was = JSON.stringify(G.save); const f = G.save.flags;
        f.crystal = f.crystal2 = f.connector = 1; try { fn(); } finally { const w = JSON.parse(was); for (const k of Object.keys(G.save)) delete G.save[k]; Object.assign(G.save, w); } };
      for (const id of Object.keys(ROOMS)) {
        try { loadRoom(id); } catch (e) { continue; }
        // a guardian not home until something is hers (TALONHOST waits for the joined blade,
        // js/conduits-road.js k2BossAway) is measured as she will meet it: with the blade
        let blade = 0;
        if (!G.boss && (ROOMS[id].ents || []).some(e => e[0] === 'boss')) {
          blade = 1; withBlade(() => { try { loadRoom(id); } catch (e) {} });
        }
        G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.trans = G.meet = G.gateWalk = G.bossEntry = null;
        for (const e of [...G.enemies, G.boss].filter(Boolean)) {
          const key = (e === G.boss ? 'boss:' : '') + e.kind;
          if (seen[key]) continue; seen[key] = 1; want.push({ key, id, boss: e === G.boss, blade });
        }
      }
      const out = {};
      for (const w of want) {
        if (w.blade) withBlade(() => loadRoom(w.id)); else loadRoom(w.id);
        G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.trans = G.meet = G.gateWalk = G.bossEntry = null;
        const e = w.boss ? G.boss : G.enemies.find(q => q.kind === w.key);
        if (!e) continue;
        // at rest, awake, facing left, and with its art resident
        if (w.boss) { e.st = 'idle'; e.t = 9; e.meet = null; e.face = e.faceVis = -1; }
        const shot = () => {
          x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
          x.setTransform(1, 0, 0, 1, W / 2 - (e.x + e.w / 2), H - 120 - (e.y + e.h));
          const pr = G.artProbe; G.artProbe = 1; try { e.draw(x); } catch (er) {} G.artProbe = pr;
          return x.getImageData(0, 0, W, H).data;
        };
        let d = shot(), last = -1, same = 0;
        const t0 = Date.now();
        while (Date.now() - t0 < 12000 && same < 6) {             // until the picture stops changing (art arriving)
          await new Promise(r => setTimeout(r, 120)); d = shot();
          let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) n++;
          same = n === last && n > 40 ? same + 1 : 0; last = n;
        }
        // several of these bodies bob, flare and wave: the row is the furthest the
        // drawing reaches over a second of that, not one frame caught mid-motion
        let al = W, ar = -1, at = H, n = 0;
        for (let k = 0; k < 10; k++) {
          seed = 0x0b0d1e5 + k; fakeNow = 60000 + k * 100; e.anim = k * 0.1; d = shot(); fakeNow = null;
          let m = 0;
          for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) if (d[(py * W + px) * 4 + 3] > 128) { m++; if (px < al) al = px; if (px > ar) ar = px; if (py < at) at = py; }
          n = Math.max(n, m);
        }
        if (n < 40) { out[w.key] = null; continue; }
        const cx = W / 2, floor = H - 120;
        out[w.key] = { hurt: [e.w, e.h], l: Math.round(cx - al), r: Math.round(ar - cx), top: Math.round(floor - at), px: n, room: w.id };
      }
      return out;
    });
  } finally { await browser.close(); }
}
module.exports = { measure };
if (require.main === module) (async () => {
  const R = await measure(process.env.GAME_URL || 'http://127.0.0.1:8220/index.html');
  const table = {}, file = path.join(__dirname, '..', 'assets', 'bodybox.json');
  let had = null; if (REFRESH) { had = JSON.parse(fs.readFileSync(file, 'utf8')); }
  for (const k of Object.keys(R).sort()) {
    if (had && !had[k]) continue;
    const m = R[k]; if (!m) { console.log(k.padEnd(14), 'no art measured'); if (had) table[k] = had[k]; continue; }
    console.log(k.padEnd(14), 'hurt', m.hurt.join('x').padEnd(8), 'art reaches', String(m.l).padStart(4), 'left', String(m.r).padStart(4), 'right', String(m.top).padStart(4), 'up   (' + m.px + ' px, ' + m.room + ')');
    table[k] = { l: m.l, r: m.r, top: m.top, w: m.hurt[0], h: m.hurt[1] };
  }
  if (had) for (const k of Object.keys(had)) if (!table[k]) { table[k] = had[k]; console.log(k.padEnd(14), 'not met in any room: its row kept'); }
  if (!PRINT) { fs.writeFileSync(file, JSON.stringify(table) + '\n'); console.log('wrote assets/bodybox.json (' + Object.keys(table).length + ' bodies)'); }
})().catch(e => { console.error(e); process.exit(1); });
