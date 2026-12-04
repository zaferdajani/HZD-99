// THE PUZZLES CAN BE FOLLOWED (playtest, 2026-12-03):
//   - the memory node at the monuments flashed each glyph for about a third of
//     a second, and a lit glyph barely changed from an unlit one;
//   - in Ratchet's repair, the keyboard's Left/Right walked the highlight in the
//     order the buttons were made — a part, a socket across the board, back —
//     so no key said where the light would land.
// In the real build:
//   A  every light of the memory sequence is drawn lit for at least half a
//      second, with a dark beat of at least 0.15 s between two lights, and as
//      many lights are drawn as the sequence has notes
//   B  a lit node is another thing from an unlit one: its disc is far brighter
//   C  in the repair, an arrow key always moves the highlight the way it points
//      (Right: further right, Left: further left, Down: lower, Up: higher),
//      Right then Left comes back, and the pad's / game's arrows agree with the
//      keyboard's
//
//   node tests/puzzle-read.cjs     (needs the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  console.log('── puzzle-read — the memory lights can be followed, the repair\'s arrows go where they point');
  // ---------------------------------------------------------------- memory
  {
    const p = await b.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
    await p.goto('http://127.0.0.1:' + PORT + '/index.html');
    await p.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
    const M = await p.evaluate(() => {
      const DT = 1 / 60;
      const sv = newSave(1); sv.time = 99; startGame(sv); loadRoom('A0'); G.dialog = null; G.state = 'PLAY';
      const node = G.statics.find(s => s.type === 'riddle' && (s.extra | 0) === 8) || G.statics.find(s => s.type === 'riddle');
      doInteract(node);
      let guard = 0;
      while (!(G.state === 'TRIAL' && TRI.st === 'play') && guard++ < 600) { update(DT); clearP(); }
      const out = { game: TRI.game, len: (TRI.memSeq || []).length, runs: [], gaps: [] };
      if (TRI.game !== 'mem') return out;
      // what is DRAWN lit, frame by frame, through the demonstration
      const k = cv.width / 960, pads = [[330, 250], [480, 180], [630, 250], [480, 320]];
      const ring = i => {     // mean brightness of the disc's ring (between the glyph and the rim)
        const [x, y] = pads[i]; let s = 0, n = 0;
        const d = c.getImageData(Math.round((x - 36) * k), Math.round((y - 36) * k), Math.round(72 * k), Math.round(72 * k)).data, w = Math.round(72 * k);
        for (let py = 0; py < w; py++) for (let px = 0; px < w; px++) {
          const r = Math.hypot(px / k - 36, py / k - 36);
          if (r < 24 || r > 34) continue;
          const o = (py * w + px) * 4; s += (d[o] + d[o + 1] + d[o + 2]) / 3; n++;
        }
        return n ? s / n : 0;
      };
      const seq = []; let litB = null, darkB = null;
      guard = 0;
      while (TRI.memPhase === 'show' && guard++ < 3000) {
        TRI.memLitDraw = null;
        draw(performance.now());
        const L = TRI.memLitDraw;
        seq.push(L ? L.at + ':' + L.i : null);
        if (L && litB == null) litB = { i: L.i, v: ring(L.i) };
        else if (!L && litB && darkB == null) darkB = { i: litB.i, v: ring(litB.i) };
        update(DT); clearP();
      }
      // runs of one lit note, and the dark between two of them
      let i = 0;
      while (i < seq.length) {
        let j = i; while (j < seq.length && seq[j] === seq[i]) j++;
        const dur = +((j - i) * DT).toFixed(3);
        if (seq[i] != null) out.runs.push(dur);
        else if (out.runs.length && j < seq.length) out.gaps.push(dur);
        i = j;
      }
      out.lit = litB; out.dark = darkB;
      G.state = 'PLAY';
      return out;
    });
    check('   the waking floor\'s node is the memory puzzle', M.game === 'mem' && M.len >= 2, { game: M.game, len: M.len });
    check('A  as many lights are drawn as the sequence has notes', M.runs.length === M.len, { runs: M.runs.length, len: M.len });
    check('A  every light is drawn lit for at least half a second', M.runs.length > 0 && M.runs.every(s => s >= 0.5 - 1e-6), M.runs);
    check('A  ...with a dark beat of at least 0.15 s between two lights', M.gaps.length === Math.max(0, M.runs.length - 1) && M.gaps.every(s => s >= 0.15 - 1e-6), M.gaps);
    check('B  a lit node\'s disc is far brighter than the same node dark', M.lit && M.dark && M.lit.v - M.dark.v >= 90, { lit: M.lit && Math.round(M.lit.v), dark: M.dark && Math.round(M.dark.v) });
    check('   no page errors (memory)', errs.length === 0, errs.slice(0, 2));
    await p.close();
  }
  // ---------------------------------------------------------------- the repair
  {
    const p = await b.newPage({ viewport: { width: 960, height: 640 }, serviceWorkers: 'block' });
    const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('http://127.0.0.1:' + PORT + '/index.html');
    await p.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
    await p.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      const sv = newSave(1); sv.time = 99; sv.flags.woke = sv.flags.tut = 1;
      startGame(sv); loadRoom('A0B'); G.state = 'PLAY'; G.wake = null; G.cut = null; G.dialog = null; G.trans = null; G.meet = null; G.gateWalk = null;
      if (typeof PURIFY_VID !== 'undefined') { PURIFY_VID.revive = null; PURIFY_VID.gift = null; }
      doInteract(G.statics.find(s => s.type === 'chest' && s.extra === 'it:batt')); G.dialog = null; G.state = 'PLAY';
      doInteract(G.statics.find(s => s.type === 'npc' && s.extra === 'ratchet'));
      let n = 0; while (G.state === 'DIALOG' && n++ < 40) { const cb = G.dialog.onEnd; G.dialog = null; G.state = 'PLAY'; if (cb) cb(); }
    });
    await p.waitForTimeout(100);
    const opened = await p.evaluate(() => G.state === 'REPAIR' && !!document.querySelector('#ratchet-repair'));
    check('   Ratchet\'s repair is open', opened);
    const at = () => p.evaluate(() => {
      const e = document.activeElement, r = e.getBoundingClientRect();
      return { id: e.dataset.piece || e.dataset.target || e.className || e.tagName, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
    });
    const walk = async (key, n, from) => {
      await p.evaluate(sel => document.querySelector(sel).focus(), from || '[data-piece="cell"]');
      const seq = [await at()];
      for (let i = 0; i < n; i++) { await p.keyboard.press(key); seq.push(await at()); }
      return seq;
    };
    const mono = (seq, axis, sign) => {
      // every move goes the way the key points; once there is nothing further that way, it stays
      for (let i = 1; i < seq.length; i++) {
        const d = (seq[i][axis] - seq[i - 1][axis]) * sign;
        if (seq[i].id === seq[i - 1].id && seq[i].x === seq[i - 1].x && seq[i].y === seq[i - 1].y) continue;
        if (d <= 0) return false;
      }
      return true;
    };
    const right = await walk('ArrowRight', 6);
    const left = await walk('ArrowLeft', 4, '[data-target="relay"]');
    const down = await walk('ArrowDown', 4, '[data-target="plus"]');
    const up = await walk('ArrowUp', 4, '[data-target="minus"]');
    const moved = seq => seq[1].id !== seq[0].id;
    check('C  Right always moves the highlight further right', mono(right, 'x', 1) && right[1].id !== right[0].id, right.map(q => q.id + '@' + q.x + ',' + q.y));
    check('C  Left always moves it further left (or stays at the edge)', mono(left, 'x', -1) && moved(left), left.map(q => q.id + '@' + q.x + ',' + q.y));
    check('C  Down always moves it lower (or stays at the edge)', mono(down, 'y', 1) && moved(down), down.map(q => q.id + '@' + q.x + ',' + q.y));
    check('C  Up always moves it higher (or stays at the edge)', mono(up, 'y', -1) && moved(up), up.map(q => q.id + '@' + q.x + ',' + q.y));
    const back = await p.evaluate(async () => {
      document.querySelector('[data-piece="cell"]').focus();
      const ev = code => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { code, key: code, bubbles: true }));
      ev('ArrowRight'); const a = document.activeElement.dataset.target || document.activeElement.dataset.piece;
      ev('ArrowLeft'); const bk = document.activeElement.dataset.piece || document.activeElement.dataset.target;
      // the game's arrows (a pad's d-pad, a key that reached the game) agree with the keyboard's
      document.querySelector('[data-piece="cell"]').focus();
      keys.ArrowRight = 1; keysP.ArrowRight = 1; update(1 / 60); keys.ArrowRight = 0; clearP();
      const g = document.activeElement.dataset.target || document.activeElement.dataset.piece;
      return { a, back: bk, game: g };
    });
    check('C  Right then Left comes back to where it was', back.back === 'cell' && back.a && back.a !== 'cell', back);
    check('C  the game\'s Right lands where the keyboard\'s does', back.game === back.a, back);
    check('   no page errors (repair)', errs.length === 0, errs.slice(0, 2));
    await p.close();
  }
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the lights can be followed and the arrows go where they point');
})().catch(e => { console.error(e); process.exit(1); });
