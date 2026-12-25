// Same-build composition check only. Rooms and poses are deliberately staged.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const out = path.join(__dirname, 'frames');
  fs.mkdirSync(out, { recursive: true });
  try {
    for (const [label, width, height] of [['desktop', 960, 540], ['phone', 844, 390]]) {
      const p = await browser.newPage({ viewport: { width, height }, hasTouch: label === 'phone', serviceWorkers: 'block' });
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.goto(process.env.GAME_URL || 'http://127.0.0.1:8220/index.html', { waitUntil: 'domcontentloaded' });
      await p.waitForFunction(() => typeof startGame === 'function');
      for (const [room, pose] of [['A4', 'swipewarn'], ['A10', 'prowl']]) {
        const info = await p.evaluate(async ([room, pose]) => {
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
          for (let i = 0; i < 20; i++) { draw(performance.now()); await new Promise(r => setTimeout(r, 60)); }
          draw(performance.now());
          const afterChime = panelsList(panelsSeq('sage')).map(q => q.cap);
          delete G.save.flags.bossChime;
          const beforeChime = panelsList(panelsSeq('sage')).map(q => q.cap);
          G.save.flags.bossChime = 1;
          return { boss: boss.kind, pose: boss.st, eye: infEyeClass(boss), anchors: boss._eyeN || 0, afterChime, beforeChime };
        }, [room, pose]);
        if (info.eye !== 'purple' || !info.anchors) throw Error(JSON.stringify(info));
        if (info.afterChime.length !== 4 || info.afterChime.includes('pc_s_point')
          || info.afterChime.includes('pc_s_bell') || !info.beforeChime.includes('pc_s_point')
          || !info.beforeChime.includes('pc_s_bell')) throw Error(JSON.stringify(info));
        await p.screenshot({ path: path.join(out, label + '-' + room + '.jpg'), type: 'jpeg', quality: 86 });
        console.log(label, width, height, room, JSON.stringify(info));
      }
      if (errors.length) throw Error(errors.join('\n'));
      await p.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
