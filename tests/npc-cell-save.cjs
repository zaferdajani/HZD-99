'use strict';
// Staged Chromium fault injection through the real board, NPC and save paths.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block', viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof opServo === 'function' && typeof updateRepair === 'function');
    const out = await page.evaluate(() => {
      const nativeSet = Storage.prototype.setItem;
      const defs = { ratchet: ['A0B', 'ratchetCell'], servo: ['A1', 'batt'] };
      const opening = id => G.statics.find(s => s.type === 'npc' && s.extra === id);
      const clear = () => {
        repairClose(); ratchetReleaseFinish(false); overlayClear(); OP.later.length = 0;
        G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.trans = null; G.flash = 0;
      };
      const seed = (id, state = 'none') => {
        const [room, item] = defs[id], sv = newSave(1);
        sv.theme = 'robo'; sv.items[item] = 1;
        Object.assign(sv.flags, { woke: 1, tut: 1 });
        if (id === 'ratchet') sv.repairRatchet = [...REPAIR_PARTS];
        if (state !== 'none') sv.quests.servo_coil = state;
        startGame(sv); loadRoom(room); clear();
        if (!opening(id) || npcLive(opening(id)) || !persist()) throw Error('seed ' + id);
      };
      const closeDialogue = () => {
        const cb = G.dialog?.onEnd;
        if (!cb) throw Error('expected a dialogue continuation');
        G.dialog = null; G.state = 'PLAY'; cb(); return cb;
      };
      const stateOf = (id, sv = G.save) => {
        const [room, item] = defs[id], f = sv.flags;
        return { cell: sv.items[item] || 0, awake: !!f['on_' + room + '|' + id],
          owed: !!(id === 'ratchet' ? f.ratchetReleasePending : f.servoIntro),
          follow: id === 'ratchet' ? !!f.ratchetRepaired : !!f.servoMet,
          quest: sv.quests.servo_coil || 'none' };
      };
      const collect = (id, reject, fn) => {
        const writes = [];
        try {
          Storage.prototype.setItem = function (key, json) {
            if (key === saveKeyFor('robo')) {
              const view = stateOf(id, JSON.parse(json)), denied = reject(view);
              writes.push({ ...view, denied });
              if (denied) throw new DOMException('simulated storage refusal', 'QuotaExceededError');
            }
            return nativeSet.call(this, key, json);
          };
          fn();
        } finally { Storage.prototype.setItem = nativeSet; }
        return { writes, memory: stateOf(id), disk: stateOf(id, loadStored('robo')),
          feedback: G.saveFeedback?.ok, flash: G.flash, screen: G.state };
      };
      const wake = id => {
        const npc = opening(id);
        if (id === 'ratchet') {
          opRatchet(npc); closeDialogue();
          if (!repairSession || repairSession.step !== 4) throw Error('expected completed board to reopen');
          repairPower(); updateRepair(1.31);
        } else { opServo(npc); closeDialogue(); }
      };
      const rows = [];
      PURIFY_VID.revive = null; // real wrist-release continuation without a film dependency
      for (const id of Object.keys(defs)) {
        seed(id);
        const denied = collect(id, s => s.awake, () => wake(id));
        // Only retry if the cell and dark NPC really survived (the parent fails here).
        if (!(denied.memory.cell && !denied.memory.awake)) { rows.push({ id, denied }); continue; }
        const disk = loadStored('robo');
        startGame(disk); loadRoom(defs[id][0]); clear();
        const retry = collect(id, () => false, () => wake(id));
        rows.push({ id, denied, retry });
        if (id === 'ratchet') {
          // The remote board fixture takes the dialogue fallback. Check that
          // the saved wrist beat also reopens from a legitimate nearby pose.
          const restored = loadStored('robo');
          startGame(restored); loadRoom('A0B'); clear();
          const npc = opening(id), at = ratchetReleaseGeometry(npc, -1);
          player.x = at.heroX; player.y = at.foot.y - player.h;
          const wrist = collect(id, () => false, () => opRatchet(npc));
          rows.push({ id: 'ratchet-wrist', wrist });
          continue;
        }
        // A reload after power returns must still offer the introduction.
        const restored = loadStored('robo');
        startGame(restored); loadRoom('A1'); clear();
        opServo(opening('servo'));
        const introDenied = collect(id, s => s.follow, closeDialogue);
        opServo(opening('servo'));
        let repeat;
        const introRetry = collect(id, () => false, () => { repeat = closeDialogue(); repeat(); });
        rows.push({ id: 'servo-intro', denied: introDenied, retry: introRetry });
        seed('servo', 'done'); wake('servo'); OP.later.length = 0;
        opServo(opening('servo'));
        const kept = collect(id, () => false, closeDialogue);
        seed('servo'); opServo(opening('servo'));
        const stale = G.dialog.onEnd, oldNpc = opening('servo');
        seed('servo');
        const oldSession = collect(id, () => false, () => { stale(); });
        opServo(oldNpc); closeDialogue();
        rows.push({ id: 'servo-preservation', kept, oldSession, oldPlacement: stateOf(id) });
      }
      return rows;
    });
    out.forEach(row => console.log(JSON.stringify(row)));
    assert.deepEqual(errors, []);
    const expect = (entry, expected, writes, ok) => {
      assert.equal(entry.writes.length, writes);
      assert.equal(entry.feedback, ok);
      assert.deepEqual(entry.memory, expected);
      assert.deepEqual(entry.disk, expected);
    };
    const dark = { cell: 1, awake: false, owed: false, follow: false, quest: 'none' };
    for (const id of ['ratchet', 'servo']) {
      const { denied, retry } = out.find(x => x.id === id);
      expect(denied, dark, 1, false);
      assert.equal(denied.writes[0].denied, true);
      assert.equal(denied.flash, 0);
      assert.equal(denied.screen, 'PLAY');
      const awake = { ...dark, cell: 0, awake: true, owed: true, follow: id === 'ratchet' };
      expect(retry, awake, 1, true);
      assert.ok(retry.flash > 0);
      if (id === 'ratchet') assert.equal(retry.screen, 'DIALOG');
    }
    const wrist = out.find(x => x.id === 'ratchet-wrist').wrist;
    expect(wrist, { ...dark, cell: 0, awake: true, owed: true, follow: true }, 1, true);
    assert.equal(wrist.screen, 'RATCHET_RELEASE');
    const intro = out.find(x => x.id === 'servo-intro');
    const servo = { ...dark, cell: 0, awake: true, owed: true };
    expect(intro.denied, servo, 1, false);
    expect(intro.retry, { ...servo, owed: false, follow: true, quest: 'active' }, 1, true);
    const other = out.find(x => x.id === 'servo-preservation');
    expect(other.kept, { ...servo, owed: false, follow: true, quest: 'done' }, 1, true);
    expect(other.oldSession, dark, 0, true);
    assert.deepEqual(other.oldPlacement, dark);
    console.log('PASS: Ratchet board and Servo retained cells on denial; one durable wake+continuation on retry; Servo intro retry/once-only/stale protection');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
