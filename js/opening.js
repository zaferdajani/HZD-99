// ===========================================================================
// THE OPENING'S PEOPLE — Ratchet and Old Servo, told in the order she walks.
//
// The owner, 2026-10-09: "Rebuild the opening as a clear, forward-moving
// tutorial … Do not overlap dialogue, item cards, shop windows, tutorials,
// quest offers and cinematics." TUT_STEPS (game.js) is what the player is
// asked to DO; this file is what she is TOLD between those steps, and it
// tells it in short pages, one overlay at a time, each one opening only when
// the one before it has closed (every beat chains on onEnd — nothing here
// ever opens a window over another).
//
// The four things the old den blurred together are kept apart by name, art
// and purpose, and each is introduced before or as it is handed over:
//   RATCHET'S BATTERY   his own, in the toolbox on his den floor; the repair board installs it
//   SPARE POWER CELL    handed over after the repair, for Old Servo
//   VOLT PACK           Ratchet's permanent repair gift: healing and the Volt Burst
//   VOLT REFILL         the same counter row afterwards, a consumable
//
// Ratchet's waking explanation carries the marble (owner's order, item 4):
// the song infected, the marble slowed it, the battery pulled, the cat asleep
// for recharging, the raw deposit under the meadow, the white sword.
// ===========================================================================
const OP = { later: [], podBanner: 0, resting: false, burstVis: false, servoWake: 0, coilJoy: 0 };

function opOn() {
  return typeof isHero === 'function' && !isHero() && !!G.save && G.save.storyVersion >= 2;
}
// the walk is running and she is in one of its rooms
function opTeaching() {
  return !!(G.save && G.tut && !(G.save.flags && G.save.flags.tut) && TUT_ROOMS[G.roomId] !== undefined);
}
function opStepId() {
  if (!opTeaching()) return null;
  const s = TUT_STEPS[G.tut.i];
  return s ? s.id : null;
}
function opFill(line) { return typeof ctlFill === 'function' ? ctlFill(line) : line; }
// one dialogue window; `keys` may name arrays (a page each) or single lines
// A LINE MAY CARRY A SHOT (owner, 2026-11-19: "if there's a way to create
// small images, shots to explain what is happening with Ratchet, I would go
// there instead of typing it"). OP_SHOT names the picture each key's line is
// said over — a game picture, a comic panel, or a moving demo — drawn above
// the dialogue box (js/game.js, DIALOG). A key with no shot says its line as
// before. The pictures are the authored ones the game already has.
// KEY MOMENTS ONLY (owner, 2026-11-20: "It's not about oversaturating the
// game with images and videos. Certain key moments require videos or images,
// but that shouldn't be it for the whole [game], unless we're making it to
// look like a movie game"). Two of his lines carry a picture in all of
// chapter one: the one that sets the chapter's goal, and the one that hands
// her her first power. Every other line is just said. tests/text-budget.cjs
// counts them; a third needs the owner's word.
const OP_SHOT = {
  op_r2: PANEL_GAME('r_marble'),       // "bring me marble": the stone under the meadow becoming the blade
  op_gift1: 'demo:pack',               // "take my Volt Pack": what the pack does, moving
};
// ...and a line that names something on her own screen points at it: the
// charge ring under her cores, which her hits fill and the pack spends
const OP_POINT = { op_gift2: 'ring' };
// The same pictures, found by the line itself however its dialogue opened.
const LINE_SHOT = {
  op_r2: PANEL_GAME('r_marble'),
};
const LINE_SHOT_BY = { lang: null, map: null };
function lineShot(line) {
  if (typeof line !== 'string') return null;
  if (LINE_SHOT_BY.lang !== LANG || !LINE_SHOT_BY.map) {
    const m = new Map();
    for (const k in LINE_SHOT) for (const l of [].concat(t(k))) if (typeof l === 'string' && l.trim()) m.set(l.trim(), LINE_SHOT[k]);
    LINE_SHOT_BY.lang = LANG; LINE_SHOT_BY.map = m;
  }
  return LINE_SHOT_BY.map.get(line.trim()) || null;
}
function opSay(name, keys, npc, onEnd) {
  const lines = [], shots = [], points = [];
  for (const k of keys) for (const l of [].concat(t(k))) { lines.push(l); shots.push(OP_SHOT[k] || null); points.push(OP_POINT[k] || null); }
  G.dialog = { name, lines: lines.map(opFill), i: 0, npc: npc || undefined, onEnd: onEnd || null,
    shots: shots.some(Boolean) ? shots : undefined, points: points.some(Boolean) ? points : undefined };
  for (const sh of shots) {
    if (!sh || /^demo:/.test(sh)) continue;
    if (/^assets\//.test(sh)) { if (typeof panelsImg === 'function') panelsImg(sh); }
    else if (typeof mediaFetch === 'function') mediaFetch(sh, 1);
  }
  G.state = 'DIALOG';
  if (npc && typeof npcSay === 'function') npcSay(npc, 0); else sfx('ui');
}
// one item card — name, picture, what it is for — and what happens after it
// showItem RETURNS its card, and the card may be waiting its turn behind
// another window (js/overlay.js) — so the chain is hung on THIS card, never on
// whatever G.dialog happens to be when it is asked for
function opCard(nameKey, descKey, art, demo, onEnd) {
  const card = showItem(t(nameKey), opFill(t(descKey)), art || null, demo || null);
  if (card) card.onEnd = onEnd || null;
  else if (onEnd) onEnd();
  return card;
}
// a beat that waits for the screen to be free (no window open) and a moment
function opLater(sec, fn) { OP.later.push({ t: sec, fn }); }

// ---------------------------------------------------------------------------
// WHO SPEAKS. Called first thing from doInteract's NPC branch; returns true
// when the opening has said something, false to hand back to the ordinary
// conversation (standing line, errand, shop).
function openingTalk(s) {
  if (!opOn() || !s || s.type !== 'npc') return false;
  if (s.extra === 'ratchet' && G.roomId === 'A0B') return opRatchet(s);
  if (s.extra === 'servo') return opServo(s);
  return false;
}

// ---- RATCHET -------------------------------------------------------------
function opRatchet(s) {
  const f = G.save.flags;
  if (!npcLive(s)) {
    // THE LETTER FIRST, always — it is what says there is a battery and where
    // it is. Read on the dark body, the way the den has always told it.
    if (invCount('ratchetCell') <= 0) {
      // THE LETTER IS READ IN PAGES the first time (js/panels.js 'letter'):
      // what happened to him, shown, not typed. A second read is the short
      // reminder of where the battery is and what the board asks for.
      const S = typeof panelsState === 'function' ? panelsState() : null;
      if (!f.opNote && S && !S.seen.letter && typeof panelsStart === 'function' && panelsSeq('letter')
          && panelsStart('letter', { then: () => { if (!f.opNote) { f.opNote = 1; persist(); } } })) return true;
      // ONE PAGE (owner's order, 2026-11-14: the booth in three beats — the
      // letter, the repair, two lines from him). It says the two things she
      // needs: why he is dark, and where his battery is.
      opSay(t('op_letter'), [f.opNote ? 'op_letter3' : 'op_letter2'], null, () => {
        if (!f.opNote) { f.opNote = 1; persist(); }
      });
      return true;
    }
    // ...his battery in hand: one line, then the board (story-repair.js)
    const save = G.save;
    f.opNote = 1;
    opSay(t('n_ratchet'), ['op_seat'], null, () => {
      if (save === G.save && G.roomId === 'A0B' && G.statics.includes(s) &&
          typeof repairOpen === 'function') repairOpen(s, () => opRatchetRestored(s, save));
    });
    return true;
  }
  if(f.ratchetReleasePending&&!f.ratchetReleased&&typeof ratchetReleaseStart==='function'&&ratchetReleaseStart(s,()=>opRatchet(s)))return true;
  // Older builds could persist the forge ask (then the Pack) but not the
  // spare. Only repair that specific opening shape while Servo is still dark.
  if (opInterruptedGift(G.save)) {
    if (f.heal) opCommitGift(G.save, true);
    else opExplain(s, true);
    return true;
  }
  // The explanation is the errand's ask. Older saves that already heard it
  // are not told twice, except for the interrupted handoff above.
  if (!f.opTold && ((typeof qState === 'function' && qState('ratchet_forge') !== 'none') || f.crystal)) {
    f.opTold = 1; persist();
  }
  if (!f.opTold) { opExplain(s); return true; }
  // (a save whose walk is already behind her is not sent back to the pod)
  if (!f.opPod && !f.tut) { opSay(t('n_ratchet'), ['op_r_pod'], 'ratchet'); return true; }
  // THE PACK IS OFFERED WHEN SHE HAS A REASON TO WANT IT: after the winch has
  // bitten her (TUT_STEPS 'atk'). Before that he sends her out to try her
  // claws on it — one line, no counter.
  if (!f.heal && opStepId() === 'atk' && !f.winchBit) { opSay(t('n_ratchet'), ['op_r_try'], 'ratchet'); return true; }
  if (!f.heal) { opPackTalk(s); return true; }
  // the lessons the pack bought are still running: he points at the next one
  // and keeps his counter shut — the shop is not a place to stand mid-lesson
  if (opTeaching()) {
    const id = opStepId();
    const k = id === 'heal' ? 'op_r_heal' : id === 'node' ? 'op_r_node' : id === 'go' ? 'op_r_go' : 'op_r_winch';
    opSay(t('n_ratchet'), [k], 'ratchet');
    return true;
  }
  // THE REST OF HIS STORY IS FOR WHOEVER ASKS (same order: "move the rest of
  // his explanation to talk again"). The necklace, the battery he pulled, why
  // she alone never heard the song — two pages, once, the first time she comes
  // back to him with the lessons behind her. Then his ordinary conversation.
  // (never in front of business: a marble in her bag, a forged blade or an
  // errand to settle is what she came in for — tests/story-order.cjs)
  const busy = (G.save.bag && G.save.bag.cshard) || f.pl_cshard || f.crystal;
  if (!f.opLore && !busy) {
    f.opLore = 1; persist();
    opSay(t('n_ratchet'), ['op_r3', 'op_r4'], 'ratchet');
    return true;
  }
  return false;
}
// Commit the cell, the wake and the owed scene as one durable opening beat.
// Other NPCs and the older opening keep their existing charge paths.
function opCommitWake(save, s, room, item, follow) {
  if (save !== G.save || G.roomId !== room || !G.statics.includes(s) || npcLive(s) || invCount(item)<1) return false;
  const key = 'on_' + npcKey(s);
  const next = { ...save, items: { ...save.items }, flags: { ...save.flags, ...follow, [key]: 1 } };
  if (--next.items[item] <= 0) delete next.items[item];
  if (!persist(next)) { G.toast(t('op_wake_retry')); return false; }
  // Preserve the live containers referenced by other opening callbacks.
  if (next.items[item]) save.items[item] = next.items[item];
  else delete save.items[item];
  Object.assign(save.flags, follow, { [key]: 1 });
  npcChargeFx(s);
  return true;
}
// the repair board's power came up: his battery is in, and he wakes
function opRatchetRestored(s, save = G.save) {
  if (!opCommitWake(save, s, 'A0B', 'ratchetCell', { ratchetRepaired: 1, ratchetReleasePending: 1 })) return;
  if(typeof mediaFetch==='function')mediaFetch('ratchetWristRelease',true);
  const go = () => {
    if (save !== G.save || G.roomId !== 'A0B' || !G.statics.includes(s)) return;
    if(typeof ratchetReleaseStart==='function'&&ratchetReleaseStart(s,()=>opExplain(s)))return;
    opExplain(s);
  };
  // THE WAKING FILM (owner, 2026-10-12): the cell goes home and he comes on.
  // Skipping it skips nothing: the explanation below plays either way, so the
  // errand is never film-only.
  if (typeof PURIFY_VID !== 'undefined' && PURIFY_VID.revive && typeof startPurifyCut === 'function') {
    if (typeof purifyPreload === 'function') purifyPreload('revive');
    if (startPurifyCut('revive')) { G.cutEnd = go; return; }
  }
  go();
}
// TWO LINES, then the spare cell. It was five pages, a card and a sixth line
// about the pod, all before she had hit anything (owner's order, 2026-11-14,
// from the review of what loses a player in the first minutes: "less
// talking"). He says who he is and what he needs — the marble, the sword — and
// the card he hands her says in its own words who the cell is for. The pod is
// the lesson chip's to point at; the rest of his story waits for whoever comes
// back and asks (opRatchet, flags.opLore).
function opInterruptedGift(save) {
  const f = save.flags, q = save.quests || {};
  return opOn() && f['on_A0B|ratchet'] && f.ratchetRepaired && f.opTold
    && q.ratchet_forge === 'active' && !f.crystal && !f.pl_cshard && !(save.bag && save.bag.cshard)
    && !f.ratchetSpareGiven && !invCount('batt')
    && !f['on_A1|servo'] && !f.servoIntro && !f.servoMet && !q.servo_coil && !q.servo_swarm
    && ((f.heal && f.pack && f.tutBuy) || (!f.heal && !f.pack && !f.tutBuy));
}
function opCommitGift(save, repair = false) {
  if (G.save !== save || (repair ? !opInterruptedGift(save) : save.flags.opTold)) return;
  const next = { ...save, flags: { ...save.flags }, quests: { ...save.quests }, items: { ...save.items } };
  const f = next.flags, gift = !f.heal, spare = !f.ratchetSpareGiven;
  f.opTold = 1;
  // A fetch quest has no progress counter to snapshot (see questSnap).
  if (!next.quests.ratchet_forge || next.quests.ratchet_forge === 'none') next.quests.ratchet_forge = 'active';
  if (gift) { f.heal = 1; f.pack = 1; f.tutBuy = 1; }
  if (spare) {
    f.ratchetSpareGiven = 1;
    next.items.batt = (next.items.batt || 0) + 1;
  }
  if (!persist(next)) { G.toast(t('op_gift_retry')); return; }
  // Publish only after the whole handoff is durable; the existing card queue
  // may save again, but it can never expose a partial handoff.
  Object.assign(save.flags, next.flags);
  Object.assign(save.quests ||= {}, next.quests);
  Object.assign(save.items ||= {}, next.items);
  if (gift) {
    if (player && typeof player.voltMax === 'function') player.volts = player.voltMax();
    opPackCard();
  }
  if (spare) opCard('op_spare', 'op_spared', opArt('cell'), null, null);
}
function opExplain(s, repair = false) {
  const save = G.save;
  // HIS THANKS IS THE VOLT PACK (owner, 2026-11-20: "When I gave Ratchet his
  // battery back as a gift, he should give me the power cell instead of me
  // having to go back outside, hit the machine, coming back inside, get the
  // power volt ... one shot instead of multiple steps"). It used to be sold
  // after the winch had bitten her: out, strike, bitten, back in, pitch, shop,
  // card. Now he hands it over on waking, and says in one line what it does
  // and where its charge is: the ring under her cores, which her hits fill.
  // The lessons that were the purchase ('atk', 'pack') finish themselves.
  const gift = !save.flags.heal;
  const keys = gift ? ['op_r1', 'op_r2', 'op_gift1', 'op_gift2'] : ['op_r1', 'op_r2'];
  opSay(t('n_ratchet'), keys, 'ratchet', () => opCommitGift(save, repair));
}
// THE VOLT PACK, pitched before it is sold: what it does, why she needs it,
// what it costs — and then the scrap to pay with, handed over for the repair,
// so the purchase can never wait on grinding or lock her out.
// TWO LINES NOW: what it does, what it costs. The scrap is already in her
// hands — the winch she has just been hitting threw out twelve of it, the
// pack's own price (winch.js WINCH_KNOCKS x WINCH_KNOCK_SCRAP) — so he no
// longer has to hand it over with a third page and a card explaining money.
// If she left it lying on the road he makes up the difference, in one line,
// because the purchase must still never wait on grinding or lock her out.
function opPackTalk(s) {
  const f = G.save.flags;
  const pages = ['op_p1', 'op_p2'];
  const short = G.save.scrap < 12;
  if (short) pages.push('op_p4');
  opSay(t('n_ratchet'), pages, 'ratchet', () => {
    f.opScrap = 1; f.sawScrap = 1;
    if (G.save.scrap < 12) G.save.scrap = 12;
    persist();
    opOpenShop();
  });
}
function opOpenShop() {
  // (the lesson's own opening: he has just told her what to buy, so there is no
  // question to ask — but the press that turned his last page still buys nothing)
  if (typeof shopOpen === 'function') { shopOpen(false); G.shopIdx = Math.max(0, SHOP.findIndex(q => q.type === 'cell')); return; }
  G.state = 'SHOP';
  G.shopIdx = Math.max(0, SHOP.findIndex(q => q.type === 'cell'));
}
// the card the purchase shows: the player's own controls, and the demo of the
// two verbs (ABILITY_DEMO.pack below) in the picture column
function opPackCard() {
  if (!opOn()) return showItem(t('i_pack'), t('i_packd'));
  return showItem(t('i_pack'), opFill(t('i_packd')), null, 'pack');
}
// THE COUNTER ROW. Before the pack: the pack, permanent, marked, the one
// thing on the list she can buy. After: the refill.
function opShopRow(it, y, sel) {
  if (!opOn()) return null;
  const f = G.save.flags;
  if (it.type === 'cell') {
    if (f.heal) return { name: t('op_s_refill'), desc: t('op_s_refilld') };
    // the mark: a breathing gold frame and a tag, so the item is found by eye
    const pu = 0.5 + Math.sin(performance.now() / 260) * 0.5;
    c.save();
    c.strokeStyle = 'rgba(255,215,106,' + (0.45 + pu * 0.45).toFixed(3) + ')'; c.lineWidth = 2;
    rr(c, 158, y - 21, 644, 44, 9); c.stroke();
    c.restore();
    ftxt(t('op_s_tag'), LANG === 'ar' ? 780 : 180, y - 26, 11, '#ffd76a', LANG === 'ar' ? 'right' : 'left', null, '700');
    return { name: t('op_s_pack'), desc: t('op_s_packd') };
  }
  if (!f.heal) return { name: it.type === 'crest' ? t('c_' + it.id) : t('s_' + it.id),
    desc: t('op_s_later'), locked: true };
  return null;
}

// ---- OLD SERVO -----------------------------------------------------------
// He is a person with a job, not a prop: dark until she seats the spare cell
// Ratchet sent for him, then awake with something to say about where she is
// going and something to ask of her, and a different line every time after.
function opServo(s) {
  const save = G.save, f = save.flags;
  if (!npcLive(s)) {
    if (invCount('batt') <= 0) { opSay(t('n_servo'), ['op_sv_dark'], null); return true; }
    opSay(t('n_servo'), ['op_sv_seat'], null, () => {
      if (!opCommitWake(save, s, 'A1', 'batt', { servoIntro: 1 })) return;
      OP.servoWake = 1.6;
      // nothing lands on her while she watches him come back
      if (player) player.iT = Math.max(player.iT || 0, 1.8);
      // the waking is SEEN before he speaks: eyes, sparks, the drum lamp
      opLater(1.2, () => opServoIntro(save));
    });
    return true;
  }
  // (a Servo woken under an older opening has had his first say: from here
  // the ordinary conversation leads, standing line first)
  if (f.servoIntro) { opServoIntro(); return true; }
  if (!f.servoMet) { f.servoMet = 1; persist(); }
  return false;
}
function opServoIntro(save = G.save) {
  if (save !== G.save || G.roomId !== 'A1' || !save.flags.servoIntro) return;
  opSay(t('n_servo'), ['op_sv1', 'op_sv2', 'op_sv3'], 'servo', () => {
    if (save !== G.save || G.roomId !== 'A1' || !save.flags.servoIntro) return;
    const take = qState('servo_coil') === 'none';
    const flags = { servoIntro: 0, servoMet: 1 };
    const next = { ...save, flags: { ...save.flags, ...flags }, quests: { ...save.quests } };
    // A fetch errand has no counter to snapshot (see questSnap).
    if (take) next.quests.servo_coil = 'active';
    if (!persist(next)) { G.toast(t('op_wake_retry')); return; }
    Object.assign(save.flags, flags);
    if (take) {
      (save.quests ||= {}).servo_coil = 'active';
      G.toast(t('q_taken')); sfx('ok');
    }
  });
}

// ---------------------------------------------------------------------------
// THE TICK: scheduled beats, the pod's confirmation, the burst's payoff, and
// Servo's visible answers. Runs in PLAY, beside updateTutor.
function openingTick(dt) {
  if (!opOn() || !player) return;
  const f = G.save.flags;
  // the faces in the dialogue are fetched before anyone speaks
  if (typeof mediaFetch === 'function') {
    if (G.roomId === 'A0B') mediaFetch('bustRatchet');
    else if (G.roomId === 'A1') mediaFetch('bustServo');
  }
  // SERVO'S YARD IS HIS until he has had his say. She arrives carrying the
  // cell Ratchet sent for him, and the meadow's machines do not come into the
  // winding house's corner while she wakes him and hears him out: a waking
  // and a first conversation are not interrupted by a bite. After that the
  // meadow is the meadow again.
  if (G.roomId === 'A1' && f.ratchetSpareGiven && !f.servoMet) {
    const edge = 13 * TILE;
    for (const e of G.enemies || []) {
      // (the room's own machines — loadRoom stamps them with a storyKey — not
      // anything a script or a harness puts down beside her)
      if (!e || e.dead || e.disabled || e.rescued || !e.storyKey || !(e instanceof Enemy) || e instanceof Boss) continue;
      if (e.x < edge) { e.x = edge; if (e.vx < 0) e.vx = Math.abs(e.vx) * 0.5; }
    }
  }
  for (let i = OP.later.length - 1; i >= 0; i--) {
    const L = OP.later[i];
    L.t -= dt;
    if (L.t <= 0 && G.state === 'PLAY' && !G.dialog && !G.cut) { OP.later.splice(i, 1); L.fn(); }
  }
  // THE POD: a rest that finished in the den is a save that happened — said
  // big, in the middle of the screen, before anything else is introduced
  if (G.recharge && G.roomId === 'A0B') OP.resting = true;
  else if (OP.resting && !G.recharge) {
    OP.resting = false;
    if (G.roomId === 'A0B' && G.save.bench && G.save.bench.room === 'A0B') {
      const first = !f.opPod;
      f.opPod = 1; persist();
      OP.podBanner = first ? 2.4 : 1.5;
      G.toasts = (G.toasts || []).filter(q => q.text !== t('rested'));
    }
  }
  if (OP.podBanner > 0) OP.podBanner = Math.max(0, OP.podBanner - dt);
  // the skill nudge the monument earned, held until the walk was over
  // (and not over Old Servo's waking: after he has had his say)
  if (f.tut && G.iqNudgeLater && (f.servoMet || G.roomId !== 'A1' || !f.ratchetSpareGiven)) {
    G.iqNudgeLater = 0; opLater(2, () => { if (typeof iqNudge === 'function') iqNudge(); });
  }
  // THE BURST'S PAYOFF: the release that lands on the jammed winch stops it.
  // (It disables, never kills — the blade can cleanse it later: winch.js.)
  // The arm then lifts clear of the road (winch.js), which is what she sees.
  const vis = !!(player.swingVis && player.swingVis.charged);
  // (a release measured in reach counts even when the picture of an earlier
  // charged swing is still up, so no rising edge is seen)
  const marked = G.roomId === 'A0' && (G.enemies || []).some(e => e && e.burstNear);
  if ((vis && !OP.burstVis && G.roomId === 'A0') || marked) {
    f.opBurst = 1;
    const cx = player.x + player.w / 2, cy = player.y + player.h / 2;
    for (const e of G.enemies || []) {
      if (!e || e.dead || e.disabled || e.rescued || e.mechanism !== 'winch') continue;
      // (in reach when it was let go — measured at the release, opBurstMisses —
      // or now, a frame later)
      const near = e.burstNear;
      e.burstNear = false;
      if (!near && Math.hypot(e.x + e.w / 2 - cx, e.y + e.h / 2 - cy) > 165 + Math.max(e.w, e.h) / 2) continue;
      e.burstOK = true;
      if (typeof e.die === 'function') e.die();
      G.toast(t('op_winch_down'));
    }
    persist();
  }
  OP.burstVis = vis;
  if (OP.servoWake > 0) OP.servoWake = Math.max(0, OP.servoWake - dt);
  // SERVO'S COIL, home: the drum turns true again (drawWinchHouse reads it)
  if (G.roomId === 'A1' && typeof qState === 'function' && qState('servo_coil') === 'done' && !f.opCoilJoy) {
    f.opCoilJoy = 1; persist();
    OP.coilJoy = 3;
    sfx('powerUp');
  }
  if (OP.coilJoy > 0) OP.coilJoy = Math.max(0, OP.coilJoy - dt);
}
// THE BURST IS LEARNED AT THE WINCH. A release anywhere used to finish the
// lesson (releaseCharged sets flags.burstDone), so one let go by the booth
// passed it with the winch still jammed and its arm still down across the
// road — and the barrier (winch.js) is keyed to burstDone. During the two
// winch lessons a release out of the jammed winch's reach does not count, and
// says why; one in reach marks the winch so the payoff above lands on it.
function opBurstMisses(pl) {
  if (!opOn() || G.roomId !== 'A0' || !pl) return false;
  const id = opStepId();
  if (id !== 'atk' && id !== 'burst') return false;
  const cx = pl.x + pl.w / 2, cy = pl.y + pl.h / 2;
  let jammed = false;
  for (const e of G.enemies || []) {
    if (!e || e.dead || e.disabled || e.rescued || e.mechanism !== 'winch') continue;
    jammed = true;
    if (Math.hypot(e.x + e.w / 2 - cx, e.y + e.h / 2 - cy) <= 165 + Math.max(e.w, e.h) / 2) {
      e.burstNear = true; return false;
    }
  }
  if (jammed) G.toast(t('op_burst_far'));
  return jammed;
}
// the pod step is only finished once its confirmation has been read
function opPodSettled() { return !(OP.podBanner > 0); }

// ---------------------------------------------------------------------------
// THE GOAL LINE. One sentence, always the next thing chapter one wants from
// her, read off the story's own flags — never a list, never the backlog.
function opGoalKey() {
  if (!opOn()) return null;
  const f = G.save.flags, bag = G.save.bag || {};
  const zone = G.roomDef && G.roomDef.zone;
  if (!f.tut) {
    if (G.roomId === 'W1' || G.roomId === 'W2') return 'op_o_gate';
    if (!f.ratchetRepaired) return G.roomId === 'A0B' ? 'op_o_wake' : 'op_o_booth';
    if (!f.opPod) return 'op_o_pod';
    if (!f.heal) return 'op_o_pack';
    const id = opStepId();
    if (id === 'node') return 'op_o_node';
    if (id === 'go') return 'op_o_meadow';
    return 'op_o_lessons';
  }
  if (zone && zone !== 'A' && f.bossGlitch) return null;   // chapter one is behind her
  // GRAVEHORN stands on the marble once she has met him (js/gravehorn.js)
  if (!f.crystal && !bag.cshard && !f.pl_cshard && f.ghMet && !f.bossHorn) return 'op_o_gravehorn';
  // no hatch before the meeting (progress.js pgHubSealed): the line points east
  if (!f.crystal && !bag.cshard) return typeof pgHubSealed === 'function' && pgHubSealed() ? 'op_o_cross' : 'op_o_marble';
  if (!f.crystal) return 'op_o_return';
  // THE AGENT COMES RIGHT BEFORE NULLFANG (owner, 2026-11-25: "build the suspense about the agent ... It should be right before Nilfang"): the forge, then the bell, then the agent, then the lion.
  if (!f.bossChime) return 'op_o_chime';
  if (!f.sageTame_GA1D) return 'op_o_sage';
  if (!f.bossGlitch) return 'op_o_lion';
  return 'op_o_conduits';
}
function opGoalRect(w) {
  // top-left, under the cores, the volt ring and the purse
  let x = 14, y = 124;
  const h = 24;
  // ...and never over the suit wheel (game.js: badges at y 118, the suit's
  // name at 146), which appears with the lion's SCRAPPLATE — the goal line was
  // printed straight across "SCRAPPLATE — Shard Volley" (campaign run, 2026-10-10)
  if (typeof armSlots === 'function' && armSlots().length > 1) y = 156;
  // ...or the loadout row beside it: worn crests and relics share that line
  // even before a suit does (js/loadout.js loadoutHudRow)
  else if (typeof loadoutHudRow === 'function' && loadoutHudRow()) y = 140;
  const hit = (r) => r && x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y;
  // never under the lesson chip
  const chip = G.tutChip;
  if (chip && chip.at === (G.simClock || 0) && hit(chip)) y = chip.y + chip.h + 8;
  // ...and never under a notice: step below the stack instead
  // (the stack as game.js lays it out — toastLayout — so the two never disagree)
  if (typeof toastLayout === 'function') for (const r of toastLayout()) if (hit(r)) y = r.y + r.h + 6;
  return { x, y, w, h };
}
function drawOpeningHUD() {
  if (!opOn() || !player || G.state !== 'PLAY' || G.gateWalk || G.wake || G.bossEntry || G.meet) return;
  const k = opGoalKey();
  if (k) {
    const text = opFill(t(k));
    c.save();
    c.font = '600 13px "Segoe UI", Tahoma, sans-serif';
    const w = Math.min(420, c.measureText(text).width + 40);
    const r = opGoalRect(w);
    c.fillStyle = 'rgba(6,12,18,0.78)'; rr(c, r.x, r.y, r.w, r.h, 7); c.fill();
    c.strokeStyle = 'rgba(255,215,106,0.45)'; c.lineWidth = 1; rr(c, r.x, r.y, r.w, r.h, 7); c.stroke();
    const rtl = LANG === 'ar';
    ftxt('◆', rtl ? r.x + r.w - 14 : r.x + 14, r.y + r.h / 2 + 1, 11, '#ffd76a', 'center');
    const maxW = r.w - 36;
    const sz = Math.min(13, 13 * maxW / Math.max(1, c.measureText(text).width));
    ftxt(text, rtl ? r.x + r.w - 26 : r.x + 26, r.y + r.h / 2 + 1, sz, '#f1e7c8', rtl ? 'right' : 'left', null, '600');
    c.restore();
  }
  // THE POD'S CONFIRMATION, centre screen: it saved, and it recharged her
  if (OP.podBanner > 0) {
    const a = Math.min(1, OP.podBanner / 0.4, (2.4 - OP.podBanner) / 0.2 + 0.2);
    c.save(); c.globalAlpha = Math.max(0, Math.min(1, a));
    const t1 = t('op_saved'), t2 = t('op_saved_h');
    c.font = '700 24px "Segoe UI", Tahoma, sans-serif';
    const w = Math.max(c.measureText(t1).width, 280) + 70;
    const x = 480 - w / 2, y = 222;
    c.fillStyle = 'rgba(6,16,22,0.93)'; rr(c, x, y, w, 78, 12); c.fill();
    c.strokeStyle = '#8ff6ff'; c.lineWidth = 2; rr(c, x, y, w, 78, 12); c.stroke();
    ftxt('✓ ' + t1, 480, y + 32, 24, '#dffcff', 'center', '#37ffd0', '700');
    ftxt(t2, 480, y + 58, 14, '#9fc7d2', 'center');
    c.restore();
  }
}

// ---------------------------------------------------------------------------
// IN THE WORLD: Servo's cue and his visible answers (drawn in world space,
// from drawStatics, before the interact label).
function drawOpeningWorld() {
  if (!opOn() || G.roomId !== 'A1' || !player) return;
  const s = (G.statics || []).find(q => q.type === 'npc' && q.extra === 'servo');
  if (!s) return;
  const live = npcLive(s);
  const A = typeof atlasOf === 'function' && atlasOf('servo');
  const kk = (A && A.sub.servo && A.sub.servo.k) || 1.4;
  const headY = s.y + s.h - s.h * kk;
  const cx = s.x + s.w / 2;
  const near = Math.abs(player.x + player.w / 2 - cx) < 230;
  // INACTIVE, AND WHAT WOULD CHANGE THAT — said over him, not left to guess
  if (!live && near && G.state === 'PLAY' && G.near !== s) {
    const has = invCount('batt') > 0;
    const pu = 0.6 + Math.sin(performance.now() / 300) * 0.4;
    c.save(); c.globalAlpha = 0.75 + pu * 0.25;
    ftxt(opFill(t(has ? 'op_sv_cue_wake' : 'op_sv_cue_dark')), cx, headY - (has ? 46 : 14), 12,
      has ? '#ffe7a8' : '#c9d3dc', 'center', has ? 'rgba(255,200,90,0.8)' : 'rgba(90,110,130,0.8)', '700');
    c.restore();
  }
  // THE WAKING: power climbing him, the eyes coming up amber
  if (OP.servoWake > 0) {
    const k = OP.servoWake / 1.6;
    c.save(); c.globalCompositeOperation = 'lighter';
    const g = c.createRadialGradient(cx, s.y + s.h * 0.4, 2, cx, s.y + s.h * 0.4, 70);
    g.addColorStop(0, 'rgba(255,214,120,' + (0.45 * k).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(255,190,100,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, s.y + s.h * 0.4, 70, 0, 7); c.fill();
    c.restore();
    if (chance(0.5)) addPart(cx + rnd(-26, 26), s.y + s.h - rnd(0, s.h * kk), rnd(-20, 20), rnd(-90, -30), 0.5, '#ffd76a', 2, 60, true);
  }
  // THE COIL HOME: sparks off the drum while it spins up
  if (OP.coilJoy > 0 && chance(0.4)) {
    const wx = 3 * TILE + 16 + 2, wy = 15 * TILE - 44;
    addPart(wx + rnd(-18, 18), wy + rnd(-18, 18), rnd(-60, 60), rnd(-90, -10), 0.45, chance(0.5) ? '#ffe08a' : '#8ff6ff', 2, 200, true);
  }
}
// what pressing the interact control at this NPC will do, when it is not
// simply "talk" — read by drawStatics' interact label
function opNearLabel(s) {
  if (!opOn() || !s || s.type !== 'npc' || s.extra !== 'servo' || npcLive(s)) return null;
  return t(invCount('batt') > 0 ? 'op_sv_cue_wake' : 'op_sv_cue_dark');
}
// the drum's speed: barely turning while he is dark, turning when he is awake,
// and turning TRUE once his coil is home
function opDrumSpin(now) {
  if (!opOn()) return Math.sin(now / 2600) * 0.2;
  if (G.save.quests && G.save.quests.servo_coil === 'done') return now / 700;
  return Math.sin(now / 2600) * 0.2;
}

// ---------------------------------------------------------------------------
// THE PICTURES on the opening's cards. Ratchet's battery uses its authored
// art (repair_battery.webp, the board's own).
// THE OPENING'S OBJECTS ARE AUTHORED (Higgsfield, 2026-10-09; sources in
// assets/source/gear/): the spare cell is squat steel with a GOLD charge window
// — nothing like Ratchet's tall brass battery — and the scrap is a warm heap of
// salvage. The card names its image by key and draws it the moment it lands.
const OP_ART = { cell: 'spareCell', scrap: 'scrapPile' };
function opArt(kind) {
  const key = OP_ART[kind];
  if (!key) return null;
  if (typeof mediaFetch === 'function') mediaFetch(key, 1);
  return key;
}
// THE PACK'S CARD MOVES: hurt, mend, charge, burst — the two verbs it wires,
// in the same demo window the skill tree and the boss rewards use.
if (typeof ABILITY_DEMO !== 'undefined') {
  ABILITY_DEMO.pack = [
    ['hurt', 0.3],
    ['idle', 0.9, (c2, cx, base, h, k) => {
      demoGlow(c2, cx, base - h * 0.45, h * (0.25 + k * 0.3), '#aef7d8', (1 - k * 0.6) * 0.8);
    }],
    ['charge', 0.7, (c2, cx, base, h, k) => {
      demoRing(c2, cx, base - h * 0.45, h * (0.7 - k * 0.45), '#8ff6ff', 2, 0.8);
    }],
    ['burst', 0.8, (c2, cx, base, h, k) => {
      demoRing(c2, cx, base - h * 0.45, h * (0.2 + k * 1.1), '#ffffff', 4 * (1 - k), (1 - k) * 0.95);
    }],
  ];
}
