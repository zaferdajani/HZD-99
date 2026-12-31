'use strict';
// Diagnostic for the *remaining* split debit / wake path. Uses a fresh,
// disposable Chromium profile and the real save/NPC functions.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
    await page.waitForFunction(() => typeof opServo === 'function' && typeof opRatchetRestored === 'function');
    const outcomes = await page.evaluate(() => {
      const out = [], nativeSet = Storage.prototype.setItem;
      const newNpc = (room, id, item) => {
        const sv = newSave(1);
        sv.theme = 'robo';
        Object.assign(sv.flags, { woke: 1, tut: 1 });
        sv.items[item] = 1;
        startGame(sv); loadRoom(room);
        G.state = 'PLAY'; G.cut = G.dialog = G.meet = G.trans = null; overlayClear();
        if (!persist()) throw Error('could not seed staged session');
        const actor = G.statics.find(s => s.type === 'npc' && s.extra === id);
        if (!actor || npcLive(actor)) throw Error('expected dark ' + id);
        return actor;
      };
      const state = (sv, item, room, id) => ({
        cell: sv.items?.[item] || 0,
        awake: !!sv.flags['on_' + room + '|' + id],
        next: !!(id === 'ratchet' ? sv.flags.ratchetReleasePending : sv.flags.servoIntro),
      });
      for (const [room, id, item] of [['A0B', 'ratchet', 'ratchetCell'], ['A1', 'servo', 'batt']]) {
        const actor = newNpc(room, id, item);
        const before = state(loadStored('robo'), item, room, id), writes = [];
        try {
          Storage.prototype.setItem = function (k, expected) {
            if (k === saveKeyFor('robo')) {
              const next = state(JSON.parse(expected), item, room, id);
              const reject = next.awake;
              writes.push({ ...next, reject });
              if (reject) throw new DOMException('simulated write refusal after debit', 'QuotaExceededError');
            }
            return nativeSet.call(this, k, expected);
          };
          if (id === 'ratchet') opRatchetRestored(actor); // post-board continuation
          else {
            opServo(actor);
            const cb = G.dialog?.onEnd;
            if (!cb) throw Error('servo action did not start');
            G.dialog = null; G.state = 'PLAY'; cb();
          }
        } finally { Storage.prototype.setItem = nativeSet; }
        out.push({ id, before, writes, live: state(G.save, item, room, id),
          reloaded: state(loadStored('robo'), item, room, id) });
      }
      return out;
    });
    outcomes.forEach(x => console.log(JSON.stringify(x)));
    assert.deepEqual(errors, []);
    assert.equal(outcomes.length, 2);
    for (const { before, writes, live, reloaded } of outcomes) {
      assert.deepEqual(before, { cell: 1, awake: false, next: false });
      assert.ok(writes.some(x => x.cell === 0 && !x.awake && !x.reject));
      assert.ok(writes.some(x => x.awake && x.reject));
      assert.deepEqual(live, { cell: 0, awake: true, next: true });
      assert.deepEqual(reloaded, { cell: 0, awake: false, next: false });
    }
    console.log('Reproduced both split-debit cases. Staged fault injection, not routine gameplay.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
