'use strict';
// Staged Chromium regression: use the shipped dialogue callbacks, item cards,
// save writer and reload reader. Inject only the initial states and write faults.
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof opExplain === 'function' && typeof loadStored === 'function');
    const results = await page.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      const checks = [], mark = (label, ok, data) => checks.push({ label, ok: !!ok, data });
      const ratchet = { type: 'npc', extra: 'ratchet', room: 'A0B' };
      const key = saveKeyFor('robo');
      const get = () => loadStored('robo');
      const close = () => { G.dialog = null; G.state = 'PLAY'; };
      const runEnd = () => { const cb = G.dialog && G.dialog.onEnd; close(); if (cb) cb(); return cb; };
      const cardOrder = () => {
        const order = [];
        for (let i = 0; i < 4; i++) {
          if (G.dialog && G.dialog.item) order.push(G.dialog.lines[0].split(' — ')[0]);
          close(); overlayPump();
        }
        return order;
      };
      const state = sv => ({
        told: !!sv.flags.opTold, pack: !!(sv.flags.heal && sv.flags.pack && sv.flags.tutBuy),
        spare: !!sv.flags.ratchetSpareGiven, count: sv.items.batt || 0,
        forge: sv.quests.ratchet_forge || 'none',
      });
      const fresh = (flags = {}, quests = {}, items = {}) => {
        const sv = newSave(1);
        Object.assign(sv, { theme: 'robo', scrap: 21 });
        Object.assign(sv.flags, { 'on_A0B|ratchet': 1, ratchetRepaired: 1, ratchetReleased: 1, opPod: 1, tut: 1 }, flags);
        Object.assign(sv.quests, quests);
        Object.assign(sv.items, { coil: 1 }, items);
        close(); overlayClear(); G.roomId = 'A0B'; G.toasts = []; G.save = sv;
        player = { volts: 0.25, voltMax: () => 3 };
        persist();
        return sv;
      };
      const authored = [t('i_pack'), t('op_spare')], same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      const sp0 = { told: false, pack: false, spare: false, count: 0, forge: 'none' };
      const sp1 = { told: true, pack: true, spare: true, count: 1, forge: 'active' };
      const realSet = Storage.prototype.setItem;
      let reject = null, writes = [];
      const observe = () => {
        writes = [];
        Storage.prototype.setItem = function (k, value) {
          if (k === key) {
            const candidate = state(JSON.parse(value)), accepted = !(reject && reject(candidate));
            writes.push({ ...candidate, accepted });
            if (!accepted) throw new DOMException('fixture write denied', 'QuotaExceededError');
          }
          return realSet.call(this, k, value);
        };
      };
      try {
        const sv = fresh();
        let flags = sv.flags, quests = sv.quests, items = sv.items;
        reject = x => x.spare;
        observe();
        opRatchet(ratchet); runEnd();
        const denied = { live: state(G.save), disk: state(get()), volts: player.volts, writes: writes.slice() };
        const keys = LANGS.map(({id}) => { LANG = id; return t('op_gift_retry'); }); LANG = 'en';
        const retry = G.toasts.some(entry => Object.values(entry).includes(t('op_gift_retry')));
        mark('denied complete write leaves no partial live or durable reward and shows localized retry', same(denied.live, sp0)
          && same(denied.disk, sp0) && denied.volts === 0.25 && denied.writes.length === 1 && retry
          && keys.every(k => k !== 'op_gift_retry') && new Set(keys).size === keys.length && !G.dialog && !OVERLAY_Q.length, { ...denied, retry });
        reject = null; observe();
        opRatchet(ratchet); const savedEnd = runEnd(); const given = cardOrder();
        const success = { live: state(G.save), disk: state(get()), cards: given, volts: player.volts, writes: writes.slice() };
        mark('retry commits all fields before the Pack and separate Servo card', same(success.live, sp1) && same(success.disk, sp1)
          && same(given, authored) && success.volts === 3 && writes.every(x => x.accepted && x.pack && x.spare && x.count === 1)
          && writes.length >= 1 && sv.flags === flags && sv.quests === quests && sv.items === items && sv.items.coil === 1 && sv.scrap === 21, success);
        const countBefore = writes.length;
        if (savedEnd) savedEnd();
        mark('completed callback cannot write or grant again', !!savedEnd && writes.length === countBefore && !G.dialog && !OVERLAY_Q.length,
          { additionalWrites: writes.length - countBefore });
        G.save = get(); opRatchet(ratchet);
        const revisitCards = cardOrder(), revisitWrites = writes.slice(countBefore);
        mark('reapproach after reload can save lore but cannot regrant the gifts', G.save.flags.opLore && same(state(G.save), sp1)
          && same(state(get()), sp1) && !revisitCards.length && revisitWrites.length === 1 && revisitWrites[0].count === 1,
          { live: state(G.save), cards: revisitCards, loreWrites: revisitWrites.length });

        fresh({ opTold: 1, heal: 1, pack: 1, tutBuy: 1 }, { ratchet_forge: 'active' });
        G.save = get();
        reject = x => x.spare; observe();
        opRatchet(ratchet);
        const oldDenied = { live: state(G.save), disk: state(get()), cards: cardOrder(), writes: writes.slice() };
        mark('refused spare-only recovery leaves legacy save unchanged', !oldDenied.live.spare && !oldDenied.disk.spare
          && !oldDenied.cards.length && oldDenied.writes.length === 1 && player.volts === 0.25, oldDenied);
        reject = null; observe(); G.save = get();
        opRatchet(ratchet); const spareCard = cardOrder();
        mark('old Pack-only save recovers one spare without refill or repeat Pack card', same(state(get()), sp1)
          && same(spareCard, [authored[1]]) && player.volts === 0.25, { disk: state(get()), cards: spareCard, volts: player.volts });

        fresh({ opTold: 1 }, { ratchet_forge: 'active' }); G.save = get();
        observe(); opRatchet(ratchet); runEnd(); const both = cardOrder();
        mark('old quest-only save recovers both gifts through dialogue', same(state(get()), sp1) && same(both, authored),
          { disk: state(get()), cards: both });

        const exclusions = [
          [{ 'on_A1|servo': 1 }, {}, {}], [{ servoIntro: 1 }, {}, {}], [{ servoMet: 1 }, {}, {}],
          [{ ratchetSpareGiven: 1 }, {}, {}], [{}, {}, { batt: 1 }], [{ crystal: 1 }, {}, {}], [{ pl_cshard: 1 }, {}, {}],
          [{}, { servo_coil: 'active' }, {}], [{}, { servo_swarm: 'done' }, {}], [{}, { ratchet_forge: 'done' }, {}],
          [{ ratchetRepaired: 0 }, {}, {}], [{ 'on_A0B|ratchet': 0 }, {}, {}],
        ];
        const changed = [];
        for (const [f, q, i] of exclusions) {
          fresh({ opTold: 1, heal: 1, pack: 1, tutBuy: 1, opLore: 1, ...f }, { ratchet_forge: 'active', ...q }, i);
          const before = state(G.save);
          opRatchet(ratchet);
          if (!same(state(get()), before) || !same(state(G.save), before) || cardOrder().length) changed.push([f, q, i]);
        }
        mark('does not grant on collected/spent, powered, advanced, unrepaired or inactive paths', !changed.length, { cases: exclusions.length, changed });

        fresh(); opRatchet(ratchet);
        const stale = G.dialog && G.dialog.onEnd;
        fresh({ opLore: 1 }); observe(); if (stale) stale();
        mark('old dialogue cannot award to a replaced save', stale && writes.length === 0 && same(state(get()), sp0) && !G.dialog, { writes });
      } finally {
        Storage.prototype.setItem = realSet;
      }
      return checks;
    });
    for (const c of results) console.log((c.ok ? 'ok ' : 'FAIL ') + c.label + '  ' + JSON.stringify(c.data));
    if (errors.length) console.error('page errors:', errors);
    if (!results.length || results.some(c => !c.ok) || errors.length) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
