'use strict';
// Staged browser regression for the real Ratchet doInteract/quest callback.
// State and time are staged; the chapter journey is verified separately.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => {
      window.requestAnimationFrame = () => 0;
      localStorage.setItem('cb_intro_seen', '1');
    });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof questFor === 'function' && typeof doInteract === 'function');
    const out = await page.evaluate(() => {
      const rows = [];
      PURIFY_VID.gift = null; // exercise the real no-film confirmation branch
      const seed = (active, marble, revision = 3) => {
        const sv = newSave(1);
        sv.theme = 'robo';
        sv.storyVersion = revision;
        sv.deaths = 1;
        Object.assign(sv.flags, { woke: 1, tut: 1, opPod: 1, opTold: 1, heal: 1,
          pack: 1, tutBuy: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1,
          ratchetReleased: 1, ratchetSpareGiven: 1, nfMeet: 1, opLore: 1 });
        if (active) sv.quests.ratchet_forge = 'active';
        if (marble) sv.bag.cshard = 1;
        startGame(sv); loadRoom('A0B');
        G.dialog = G.cut = G.meet = G.trans = null;
        G.state = 'PLAY'; overlayClear();
        const npc = G.statics.find(s => s.type === 'npc' && s.extra === 'ratchet');
        if (!npc || !npcLive(npc)) throw Error('expected awake workshop Ratchet');
        return npc;
      };
      const open = (mode, active, marble) => {
        const npc = seed(active, marble);
        const q = questFor(npc.extra);
        if (!q || q.id !== 'ratchet_forge') throw Error('expected forge ask');
        const expectedStanding = ratchetStandingKey(G.save.flags, 'UNEXPECTED');
        if (expectedStanding !== 'sl_ratchet_dent') throw Error('fixture did not enter contradictory milestone');
        doInteract(npc);
        const dialogue = G.dialog, lines = dialogue?.lines || [], show = key => ctlFill(t(key));
        const stale = lines.includes(show('sl_ratchet_dent'));
        const said = !!G.save.flags.said?.sl_ratchet_dent;
        const backPreamble = lines[0] === show('sl_back');
        const before = { quest: qState(q.id), marble: !!G.save.bag.cshard, blade: !!G.save.flags.crystal };
        const thanks = lines.indexOf(show('q_thanks_ratchet_forge'));
        const move = lines.indexOf(show('sl_ratchet_moving'));
        const oldIq = G.save.iq;
        let completed = false, paidOnce = false;
        if (marble && dialogue?.onEnd) {
          G.dialog = null; G.state = 'PLAY'; dialogue.onEnd();
          const disk = loadStored('robo');
          const after = disk && [disk.quests[q.id], !!disk.bag.cshard, !!disk.flags.crystal, !!disk.flags.ratchetCamp];
          completed = JSON.stringify(after) === JSON.stringify(['done', false, true, true]);
          const once = G.save.iq;
          dialogue.onEnd();
          paidOnce = once > oldIq && G.save.iq === once;
        }
        rows.push({ lang: LANG, mode, stale, said, backPreamble, before, thanks, move, completed, paidOnce, lines });
      };
      for (const { id } of LANGS) {
        LANG = id;
        open('active hand-in', true, true);
        open('empty bag', true, false);
        open('early hand-in', false, true);
      }
      return rows;
    });
    for (const x of out) console.log(JSON.stringify(x));
    const fail = out.filter(x => !x.backPreamble || x.before.blade || (x.mode === 'empty bag'
      ? !x.stale || !x.said || x.before.marble
      : x.stale || x.said || !x.before.marble || !x.completed || !x.paidOnce ||
        (x.mode === 'active hand-in' && !(x.thanks >= 0 && x.move > x.thanks))));
    assert.equal(out.length, 15);
    assert.deepEqual(errors, []);
    assert.deepEqual(fail.map(({lang,mode}) => lang + ' ' + mode), []);
    console.log('PASS: active and early hand-ins, empty-bag reminder, preamble, and durable single payout in five languages');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
