// Dec 31 studio diagnostic: stage positions and move states, then execute the
// shipped Boss.update and Proj.update paths. Not continuous gameplay.
// TEST_PORT=8244 node tests/serve.cjs
// GAME_URL=http://127.0.0.1:8244/index.html CHROMIUM_PATH=/path/to/chromium node /tmp/hzd31-chime-staged.cjs
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.GAME_URL || 'http://127.0.0.1:8220/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function');
    const hits = await page.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      const sv = newSave(1);
      sv.time = 100;
      sv.flags.tut = sv.flags.woke = sv.flags.crystal = 1;
      startGame(sv);
      loadRoom('A9');
      G.state = 'PLAY';
      G.wake = G.dialog = G.cut = G.trans = G.meet = G.gateWalk = G.bossEntry = null;
      G.enemies = [];
      const boss = G.boss;
      if (boss?.kind !== 'chime') throw Error('A9 did not load CHIME');

      const reset = (state, dx = 0, duration = 0.4, above = 20) => {
        boss.x = 750;
        boss.y = 15 * TILE - boss.h - above;
        boss.vx = boss.vy = 0;
        boss.st = state;
        boss.t = duration;
        boss.underT = boss.miniGreed = boss.handT = boss.stagT = 0;
        player.x = boss.cx() + dx - player.w / 2;
        player.y = state === 'toll' || state === 'tollrest' ? 15 * TILE - player.h : boss.y + 3;
        player.vx = player.vy = player.healT = 0;
        player.cores = 9;
        player.iT = 0;
        player.dead = false;
        G.projs = [];
        G.dmgLog = {};
        G.hitStop = 0;
        G.artProbe = true;
      };
      const snapshot = () => ({ lost: 9 - player.cores, state: boss.st, logged: G.dmgLog });
      const cases = {};
      for (const state of ['idle', 'rest', 'notewarn', 'ringwarn', 'tollwarn', 'tollrest']) {
        reset(state);
        boss.update(1 / 60);
        cases[state] = snapshot();
      }
      for (const dx of [0, 63, 65]) {
        reset('toll', dx, 0.2, 1);
        boss.vy = CHIME_TOLL.v;
        boss.update(1 / 60);
        cases['land-' + dx] = snapshot();
      }
      reset('note', 220);
      miniFire(boss, 'note', MINI_KIT.chime);
      const shards = G.projs.slice();
      if (shards.length !== 3) throw Error('Expected CHIME aimed note to spawn three shards');
      const projectile = shards[1];
      projectile.x = player.x + player.w / 2;
      projectile.y = player.y + player.h / 2;
      projectile.vx = projectile.vy = 0;
      projectile.update(1 / 60);
      cases.noteImpact = { ...snapshot(), shardSrc: shards.map(q => q.src ?? null), shards: shards.length };
      return { build: window.BUILD_ID || null, cases };
    });
    console.log(JSON.stringify({ fixture: 'STAGED_CHIME_CONTACT_AND_NOTE', hits, errors }, null, 2));
    if (errors.length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
