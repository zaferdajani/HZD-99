// Review-only captures. Room, poses and positions are staged, not playthrough evidence.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const out = path.join(__dirname, 'frames');
  fs.mkdirSync(out, { recursive: true });
  try {
    for (const [label, width, height] of [['desktop', 960, 540], ['phone', 844, 390]]) {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: label === 'phone', serviceWorkers: 'block' });
      const errors = [];
      page.on('pageerror', error => errors.push(String(error)));
      await page.goto(process.env.GAME_URL || 'http://127.0.0.1:8220/index.html', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof startGame === 'function');
      for (const [room, pose] of [['A4', 'swipewarn'], ['A10', 'prowl']]) {
        const result = await page.evaluate(async ([room, pose]) => {
          window.requestAnimationFrame = () => 0;
          const save = newSave(1);
          Object.assign(save.flags, { woke: 1, tut: 1, crystal: 1, bossChime: 1, sageTame_GA1D: 1 });
          startGame(save); loadRoom(room);
          const boss = G.boss;
          if (!boss) throw Error('missing boss in ' + room);
          G.cut = G.trans = G.wake = G.dialog = G.bossEntry = null;
          G.state = 'PLAY';
          boss.st = pose; boss.t = .4; boss.meet = false; boss.face = boss.faceVis = -1;
          player.x = boss.x - 145; player.y = boss.y + boss.h - player.h;
          updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
          const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
          for (let i = 0; i < 18; i++) { draw(performance.now()); await sleep(60); }
          draw(performance.now());
          return { room: G.roomId, boss: boss.kind, pose: boss.st, eyeCount: boss._eyeN || 0,
            eyeClass: infEyeClass(boss), zoom: cam.zoom, detail: G.qual };
        }, [room, pose]);
        await page.screenshot({ path: path.join(out, `${label}-${room}.jpg`), type: 'jpeg', quality: 86 });
        console.log(label, `${width}x${height}`, JSON.stringify(result));
      }
      if (errors.length) throw Error(errors.join('\n'));
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
