// Catalog assembled rooms and progression variants without crediting a payout.
// Synthetic saves and direct room loads: not a route, reward, or reload test.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

(async () => {
  const repo = path.join(__dirname, '../../../..');
  const ctx = vm.createContext({ G: { save: { broken: {} } } });
  vm.runInContext(fs.readFileSync(path.join(repo, 'js/world.js'), 'utf8'), ctx);
  const generated = vm.runInContext('Object.keys(ROOMS).filter(id => ROOMS[id].cave)', ctx);
  const adjacent = ['A5', 'A7', 'A10', 'A11', 'A12', 'A13', 'FS1', 'FS2', 'FS3', 'SW6', 'SW7', 'SW8'];
  const url = process.env.GAME_URL || 'http://127.0.0.1:8220/index.html';
  const response = await fetch(url);
  assert.equal(response.status, 200);
  const sha = b => createHash('sha256').update(b).digest('hex');
  const html = sha(Buffer.from(await response.arrayBuffer()));
  assert.equal(html, sha(fs.readFileSync(path.join(repo, 'index.html'))));
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function');
    const rooms = await page.evaluate(({ generated, adjacent }) => {
      requestAnimationFrame = () => 0;
      const base = { woke: 1, tut: 1, heal: 1, rubbleA5: 1, rubbleCV1B: 1 };
      const rows = [];
      for (const [state, flags] of [
        ['pre-forge', base],
        ['forged-only', { ...base, bossHorn: 1, pl_cshard: 1, crystal: 1 }],
        ['after-CHIME', { ...base, bossHorn: 1, pl_cshard: 1, crystal: 1, bossChime: 1 }],
        ['after-NULLFANG', { ...base, bossHorn: 1, pl_cshard: 1, crystal: 1, bossChime: 1, sageTame_GA1D: 1, bossGlitch: 1 }],
      ]) {
        for (const id of state === 'pre-forge' ? [...generated, ...adjacent] : ['CV3', 'GA1', 'A10', 'GB1']) {
          if (!ROOMS[id]) { rows.push({ state, id, missing: true }); continue; }
          const sv = newSave(1); sv.time = 99;
          Object.assign(sv.flags, flags);
          startGame(sv); loadRoom(id);
          G.wake = G.cut = G.dialog = G.meet = G.trans = G.bossEntry = null;
          G.state = 'PLAY';
          const unique = a => [...new Set(a)].sort();
          const logs = [];
          if (state === 'pre-forge') for (const s of G.statics.filter(s => s.type === 'term')) {
            doInteract(s);
            logs.push({ id: s.extra, lines: G.dialog?.lines || [], recorded: !!G.save.flags.termRead?.[s.extra],
              beacon: !!G.save.flags.beacon, charted: Object.keys(G.save.charted || {}).sort() });
            G.dialog = null; G.state = 'PLAY';
          }
          rows.push({ state, id, actual: G.roomId, kind: swRoom(id) ? 'sewer override' : G.roomDef.cave ? 'cave' : 'adjacent',
            statics: unique(G.statics.map(s => s.type + (s.extra == null ? '' : ':' + s.extra))),
            logs,
            enemies: unique(G.enemies.map(e => e.kind === 'sage' ? t('sg_t_' + id) : e.kind)), count: G.enemies.length,
            boss: G.boss?.kind || null, exits: G.roomDef.exits || {},
            rings: gateDoors().map(d => ({ to: d.to, blocked: !!gateLocked(d) })),
            looseScrap: G.pickups.reduce((sum, p) => sum + (p.kind === 'scrap' || p.type === 'scrap' ? p.amount || p.val || 0 : 0), 0),
          });
        }
      }
      return rows;
    }, { generated, adjacent });
    assert.deepEqual(errors, []);
    assert.equal(rooms.filter(r => generated.includes(r.id) && r.state === 'pre-forge' && r.actual === r.id).length, generated.length);
    console.log(JSON.stringify({ html, note: 'Staged room loads and direct terminal interactions. No payout by static/exit presence.', generated, adjacent, rooms }, null, 2));
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
