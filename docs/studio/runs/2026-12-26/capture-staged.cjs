// Assembled Canvas evidence. Injected rooms, poses, settings and devices; not a campaign.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const url = process.env.GAME_URL || 'http://127.0.0.1:8220/index.html';
  const response = await fetch(url);
  assert.equal(response.status, 200);
  const sha = data => createHash('sha256').update(data).digest('hex');
  const served = sha(Buffer.from(await response.arrayBuffer()));
  assert.equal(served, sha(fs.readFileSync(path.join(__dirname, '../../../../index.html'))));
  console.log('served index sha256', served);
  const out = process.env.CAPTURE_OUT || path.join(__dirname, 'frames');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const failures = [];
  try {
    for (const [label, width, height] of [['desktop', 960, 540], ['phone', 844, 390]]) {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: label === 'phone', serviceWorkers: 'block' });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof startGame === 'function');
      for (const [room, pose] of [['A10', 'prowl'], ['A4', 'swipewarn']]) {
        const evidence = await page.evaluate(async ([room, pose]) => {
          requestAnimationFrame = () => 0;
          const save = newSave(1);
          Object.assign(save.flags, { woke: 1, tut: 1, crystal: 1, bossChime: 1, sageTame_GA1D: 1 });
          startGame(save); loadRoom(room);
          const b = G.boss;
          G.cut = G.trans = G.wake = G.dialog = G.bossEntry = null;
          G.state = 'PLAY';
          b.st = pose; b.t = .4; b.meet = false; b.face = b.faceVis = -1;
          player.x = b.x - 145; player.y = b.y + b.h - player.h;
          updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
          for (let i = 0; i < 20; i++) { draw(performance.now()); await new Promise(r => setTimeout(r, 60)); }
          draw(performance.now());
          return { kind: b.kind, pose: b.st, color: infEyeClass(b), anchors: b._eyeN || 0 };
        }, [room, pose]);
        assert.equal(evidence.color, 'purple');
        assert.ok(evidence.anchors > 0);
        console.log(label, width, height, room, evidence);
        await page.screenshot({ path: path.join(out, `${label}-${room}.jpg`), type: 'jpeg', quality: 86 });
      }
      const result = await page.evaluate(async label => {
        const b = G.boss;
        // The body draw precedes the trail draw, and this switch has no sim tick.
        const pref = G.save.opts || (G.save.opts = {});
        const tier = QUAL.name;
        QUAL.name = 'ultra';
        for (let i = 0; i < 320; i++) infEyeSpawn(b, b.x + (i % 90), b.y + 14, true, i < 230 ? .9 : 0);
        const ultra = infEyeStats().live;
        QUAL.name = 'low'; draw(performance.now());
        const low = infEyeStats().live;
        pref.reduceMotion = true; draw(performance.now());
        const reduced = { live: infEyeStats().live, anchors: b._eyeN, cls: infEyeClass(b) };
        pref.reduceMotion = false; draw(performance.now());
        const restored = infEyeStats().live;
        QUAL.name = tier;

        // Verify the underlying renderer, not what ftxt receives before glyph substitution.
        purificationEnsureButton();
        G.purification = { phase: 'hold', hold: 0, b };
        const raw = [];
        const fill = GLYPH_RAW.fill, text = ftxt;
        let recording = false;
        GLYPH_RAW.fill = function (s) { if (recording) raw.push(String(s)); return fill.apply(this, arguments); };
        ftxt = function (s, x, y) {
          recording = x === 480 && y === 24;
          try { return text.apply(this, arguments); } finally { recording = false; }
        };
        const tests = [];
        const devices = label === 'phone' ? [['touch', 'touch_tap']] : [['keys', 'key_j'], ['xbox', 'xb_5'], ['ps', 'ps_4']];
        KEYB.INT = ['KeyJ'];
        try {
          for (const [device, expected] of devices) {
            TOUCH.enabled = device === 'touch';
            PAD.on = device === 'xbox' || device === 'ps'; PAD.kind = device;
            PAD.map.INT = device === 'ps' ? 4 : 5;
            for (const lang of ['ar', 'tr', 'zh', 'ru', 'en']) {
              LANG = lang;
              for (let i = 0; i < 40; i++) {
                GLYPH_SEEN.ids = {}; raw.length = 0;
                drawPurification();
                if (device === 'touch' || GLYPH_SEEN.ids[expected]) break;
                await new Promise(r => setTimeout(r, 60));
              }
              const hint = document.querySelector('#purification-hold');
              tests.push({ device, lang, expected, drawn: !!GLYPH_SEEN.ids[expected], raw: raw.slice(), aria: hint.getAttribute('aria-label') });
            }
          }
          if (label === 'desktop') { PAD.on = false; drawPurification(); }
        } finally { GLYPH_RAW.fill = fill; ftxt = text; }
        return { ultra, low, reduced, restored, tests };
      }, label);
      console.log(label, JSON.stringify(result));
      if (result.ultra !== 320 || result.low !== 90 || result.reduced.live !== 0 || result.restored !== 0)
        failures.push(`${label}: expected 320 → 90 → 0 → 0 wisps`);
      assert.equal(result.reduced.cls, 'purple');
      assert.ok(result.reduced.anchors > 0);
      for (const row of result.tests) {
        if (row.device !== 'touch' && !row.drawn) failures.push(`${row.device}/${row.lang}: remapped glyph not drawn`);
        assert.ok(row.raw.length && row.raw.every(s => !s.includes('{INT}')), JSON.stringify(row));
        assert.ok(row.aria && !row.aria.includes('{INT}'), JSON.stringify(row));
        if (row.device === 'touch' && (row.raw.join('') !== row.aria || (row.lang === 'en' && row.aria !== 'Release, then hold this button')))
          failures.push(`${row.device}/${row.lang}: not one accessible hold instruction: ${row.aria}`);
      }
      await page.screenshot({ path: path.join(out, `${label}-ritual.jpg`), type: 'jpeg', quality: 86 });
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); }
  assert.deepEqual(failures, []);
})().catch(err => { console.error(err); process.exitCode = 1; });
