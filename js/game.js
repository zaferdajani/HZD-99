// CLAWBYTE — main loop, states, HUD, menus, save
const cv = document.getElementById('cv');
let c = cv.getContext('2d');
const mainCtx = c;
const SAVE_KEY = 'clawbyte_save', META_KEY = 'clawbyte_meta';
const GAME_VERSION = 'CLAWBYTE v4.5';
// THE STUDIO (owner, 2026-09-10): "VibeSolutions ... the name using to become
// my creating company name. I will add all the projects all the released and
// published projects to be from this name."
//
// ONE CONSTANT, EVERY SURFACE. The name goes on the screens the player can
// stop and read — the title and the pause card — and on the pages themselves
// (build.cjs puts it in the author meta and the structured data). It is a
// proper noun, so it is NOT an i18n key: the company is called the same thing
// in Arabic as it is in English, and routing it through t() would invite a
// translation of a trademark.
const STUDIO = 'VibeSolutions';
// ---- update checker ----
// The page re-fetches its own source bypassing the cache and compares the
// build stamp, so a stale home-screen copy is told a newer one exists.
function checkForUpdate() {
  if (G.updateReady) return;
  try {
    fetch(location.href.split('?')[0], { cache: 'reload' })
      .then(r => r.ok ? r.text() : null)
      .then(txt => {
        if (!txt) return;
        // the build id is injected by build.cjs on every build; dev.html has
        // none, so the dev page never self-refreshes
        const m = txt.match(/BUILD_ID\s*=\s*["']([^"']+)["']/);
        const mine = (typeof window !== 'undefined' && window.BUILD_ID) || null;
        if (m && mine && m[1] !== mine) {
          G.updateReady = (txt.match(/GAME_VERSION\s*=\s*'([^']+)'/) || [0, 'update'])[1];
          G.updateStamp = Date.now();
        }
      })
      .catch(() => {});
  } catch (e) {}
}
// The home-screen copy updates itself: re-check when the app is resumed from the
// home screen and every ten minutes while open; when an update exists and you
// are on the title screen — nothing to lose — it applies on its own.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkForUpdate();
  });
  setInterval(checkForUpdate, 10 * 60 * 1000);
  setTimeout(checkForUpdate, 4000);
}
function applyUpdate() {
  try {
    const base = location.href.split('#')[0].replace(/[?&]_v=\d+/, '');
    location.replace(base + (base.indexOf('?') >= 0 ? '&' : '?') + '_v=' + (G.updateStamp || 1));
  } catch (e) { location.reload(); }
}

const CRESTS = { claws: 2, over: 2, plate: 2, magnet: 1, siphon: 1, phantom: 2, sprint: 1, ground: 2, nine: 3 };
// ===========================================================================
// CRESTS THAT CHANGE HOW SHE FIGHTS (handoff Part 2 C1; owner, 2026-10-12:
// "expensive crests should change how she fights, give her something tangible
// that helps in the game... applicable for all weapons, whether it's claw,
// sword, double sword, etc.").
//
// A seal is a dead unit's certified rating (docs/CRESTS.md), and a rating is a
// way of moving. Every seal that takes TWO OR MORE units of port width carries
// an ATTACK BLOCK as well as its passive: a set of multipliers laid over her
// swing at ONE place, so the same block shapes the bare claws, the single
// sword, the twin blades and the joined blade identically, and NOSTOS's hero
// through the same Player code. The one-socket seals (magnet, siphon, sprint)
// stay passives: a courier's sprint was rated to run, not to fight.
//
//   t       the swing's ACTIVE window (0.15 s) and its drawn clock (0.24 s)
//   cd      her RECOVERY after each beat (0.26 / 0.23 / 0.33 s). Overclock's
//           own passive x0.7 still applies on top: the passive is kept
//   R       REACH: how far in front of her the cut's FAR EDGE lands (Player.hitbox)
//   half    WIDTH: the cut's half-height across the aim (Player.hitbox)
//   kb      knockback of the swing rows (ATTACKS.slash / .finisher, crest: 1)
//   freeze  hit-stop of the swing rows
//   step    how far each grounded beat carries her in (96 / 230 px/s)
//   recoil  how hard her own blow pushes her back (62 / 130 px/s)
//   chain   3: jab, jab, finisher. 2: every second beat is the finisher
//   down    'diag': the air down-strike goes down-forward at 45 degrees and
//           its pogo carries her on over what it struck
//   shape   which authored hit shape (js/hitshape.js) each beat uses
//   tint    the colour of the cut she draws on the slash layer. Measured
//           against every reserved hue in docs/combat/GLOBAL_REGISTRY.md §2
//           (ΔE > 30) by tests/crestfight.cjs
//
// Every block is a TRADE, never a pure upgrade: whatever it gives (reach,
// width, push, speed, ground) it pays for in recovery, reach or push. A fixed
// blow (ATTACKS rows with `flat`: the parry counter, Volt Soar) and the charged
// moves (burst, swirl, the thrown blade) are their own moves and stay fixed.
//
// ONE STYLE AT A TIME. If she wears several, the seal taking the most port
// width sets it; between equals, the one she seated first (crestStyle). Gear
// marks that row "sets your fighting style". tests/crestfight.cjs swings every
// block with every weapon form through real input and measures all of it.
// ===========================================================================
const CREST_ATTACK = {
  // the cutter's rating: the edge goes further and pays in width and recovery
  claws:   { t: 1,   cd: 1.15, R: 1.25, half: 0.9,  kb: 1,    freeze: 1,   step: 1,   recoil: 1, chain: 3, down: 'straight',
             shape: { slash: 'reach', finisher: 'reach' }, tint: '#2dff1e' },
  // the wall-walker's rating: a slower, wider, heavier slam and a diagonal pogo
  plate:   { t: 1.2, cd: 1.25, R: 1,    half: 1.35, kb: 1.4,  freeze: 1.3, step: 1,   recoil: 1, chain: 3, down: 'diag',
             shape: { slash: 'slam', finisher: 'slam' }, tint: '#5c7aa8' },
  // the actuator's rating: quicker, shorter, lighter swipes
  over:    { t: 0.8, cd: 1,    R: 0.85, half: 1,    kb: 0.75, freeze: 0.6, step: 1,   recoil: 1, chain: 3, down: 'straight',
             shape: null, tint: '#ff9be0' },
  // the phase-dasher's rating: every cut lunges, a little shorter
  phantom: { t: 1,   cd: 1.1,  R: 0.9,  half: 1,    kb: 1,    freeze: 1,   step: 2.5, recoil: 1, chain: 3, down: 'straight',
             shape: null, tint: '#b8a0ff' },
  // the insulated unit's rating: planted feet, no step and no recoil, a
  // heavier shove from a stance that recovers slower
  ground:  { t: 1,   cd: 1.1,  R: 1,    half: 1.15, kb: 1.3,  freeze: 1,   step: 0,   recoil: 0, chain: 3, down: 'straight',
             shape: null, tint: '#16a596' },
  // the prototype's rating: a two-beat string — every second cut is the finisher
  nine:    { t: 1,   cd: 1,    R: 1,    half: 1,    kb: 1,    freeze: 1,   step: 1,   recoil: 1, chain: 2, down: 'straight',
             shape: null, tint: '#69872d' },
};
// Which worn seal sets her fighting style: the one taking the most port
// width; between equals, the one seated first. null: her own, uncertified.
function crestStyle(save) {
  const eq = (save || (typeof G !== 'undefined' && G.save) || {}).equip || [];
  let best = null;
  for (const id of eq) if (CREST_ATTACK[id] && (!best || CRESTS[id] > CRESTS[best])) best = id;
  return best;
}
function crestAttackOf(id) { return (id && CREST_ATTACK[id]) || null; }
// the plain-words line a crest's card adds about her attacks ('' for a seal
// that does not change them)
function crestFightText(id) { return CREST_ATTACK[id] ? t('cf_' + id) : ''; }
// a seal's whole card: what it does to her body, then what it does to her attacks
function crestCardText(id) { const f = crestFightText(id); return t('c_' + id + 'd') + (f ? ' ' + f : ''); }
// the seal's name as the screen she is on calls it (Gear names the coil)
function crestNameKey(id) { return id === 'phantom' && !isHero() ? 'gear_phase' : 'c_' + id; }
// For a WORN seal with an attack block: does it set her style, or which seal
// does? '' for anything else. The one-style rule, said where it applies.
function crestStyleNote(id, save) {
  const s = save || G.save;
  if (!CREST_ATTACK[id] || !s || (s.equip || []).indexOf(id) < 0) return '';
  const on = crestStyle(s);
  return on === id ? t('cf_active') : t('cf_held').replace('%s', t(crestNameKey(on)));
}
// wrapText breaks at spaces, and Chinese has none: a line that is still too
// wide is broken between characters, so a panel never runs out of its frame
function wrapCrest(str, maxW, size) {
  const out = [];
  for (const ln of wrapText(str, maxW, size)) {
    if (c.measureText(ln).width <= maxW) { out.push(ln); continue; }
    let cur = '';
    for (const ch of Array.from(ln)) {
      if (cur && c.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; } else cur += ch;
    }
    if (cur) out.push(cur);
  }
  return out;
}
const SHOP = [
  // SOMETHING SHE CAN ACTUALLY AFFORD. Every other line on this list costs more
  // than a whole kingdom's scrap, which meant a new player met the shop, read
  // seven prices they could not pay, and learned that money is a number that
  // goes up. The cell is deliberately cheap, deliberately repeatable, and
  // deliberately the thing HEALING runs on — so one purchase teaches the whole
  // economy: scratch a machine, take its scrap, turn it into volts, spend the
  // volts on a core.
  { id: 'cell', type: 'cell', cost: 12 },
  // PRICED TO BE CHOSEN BETWEEN (owner, 2026-11-16, with 632 scrap in the first
  // kingdom: "most of the things he has is affordable for now... I purchased
  // everything"). A shelf she can clear is not a shop, it is a pickup. Every
  // permanent line costs about half again what it did: one kingdom's scrap now
  // buys one or two of these, and which one is a decision.
  // ...AND DEARER AGAIN (owner, 2026-11-20: "things need to be more expensive
  // because it is easy to get shards in the game"): chapter one pays about 700,
  // and every line is about 1.6x what it was — one crest a kingdom, if that.
  { id: 'claws', type: 'crest', cost: 540 }, { id: 'over', type: 'crest', cost: 580 },
  { id: 'plate', type: 'crest', cost: 740 }, { id: 'siphon', type: 'crest', cost: 520 },
  { id: 'sprint', type: 'crest', cost: 450 },
  { id: 'slot', type: 'slot', cost: 990 }, { id: 'core', type: 'core', cost: 1600 },
  // ONE MORE HORN-STAR (owner, 2026-11-20: "shooting one ... can be upgraded at
  // the shop into becoming shooting 2 and 3 and 4. Until it reaches the
  // maximum"). GRAVEHORN's suit fires one; each upgrade adds one, up to four.
  { id: 'volley', type: 'volley', get cost() { return SHOP_VOLLEY[Math.min(SHOP_VOLLEY.length - 1, shardLevel() - 1)]; } },
  // THE PACK LADDER (owner, 2026-11-25: "Improving this skill by spending shards at certain NPCs";
  // 2026-11-26: the stronger wolf, then the Alpha himself). ONE row: always the next rung Ratchet
  // sells — A STRONGER WOLF, CALL THE ALPHA, THE ALPHA'S HOWL (js/packtree.js ptNextRatchet; prices
  // measured: docs/OWNER_ORDERS.md, tests/pack-prices.cjs). The ride is on the Tinker's shelf.
  { id: 'packup', type: 'packup', get cost() { return typeof ptShelfCost === 'function' ? ptShelfCost() : 700; } },
];
const BENCH_ROOMS = ['A3', 'B3', 'D2', 'E2'];   // (D2: the archive's pod is at ZERO's door now — world.js, SAVE POINTS ARE FOR CRITICAL PLACES)

const G = {
  state: 'MENU', save: null, grid: null, roomId: '', roomDef: null,
  enemies: [], projs: [], pickups: [], statics: [], boss: null,
  trans: null, fade: 0, toasts: [], noticeQ: [], zoneToast: null, lastZone: '',
  menuIdx: 0, diffIdx: 1, pauseIdx: 0, crestIdx: 0, shopIdx: 0,
  dialog: null, deadT: 0, winT: 0, near: null, time: 0,
  hitStop: 0, flash: 0, rings: [], wrecks: [],
  recharge: null, coreFlash: null, coresFullT: 0, healToasted: false, bolt: null,
  updateReady: null, updateStamp: 0,
  // a0 is the birth alpha drawRings normalises against; col is an optional tint
  // for the halo (default: the room's own glow); seed salts the rim sparks so
  // two rings born in one frame do not spin in lockstep. Position-derived, so
  // it costs no randomness and a replayed frame draws the same ring.
  // NO RING ROUND ANY BODY (the ledger, 4x; owner 2026-11-21 on the purify scene, the
  // teal circle round NULLFANG). Sixteen callers fired an expanding ring of light centred
  // on a body — a blow, a parry, a roar, a death. The call stays so they need not change;
  // it draws nothing. The impact is carried by the ripple, the cracks, the shake and sound.
  addRing() {},
  // nothing speaks over the first meeting (manga-direction §6: the silence IS the beat)
  // A STORY LINE IS NOT A TOAST (js/overlay.js storyToast): the sentences the
  // story turns on become cards she acknowledges; the rest live long enough to
  // be read, and inside a menu they are said where the menu can show them.
  toast(text) {
    // AN EMPTY LINE IS NO TOAST (js/text-lite.js): a narration the screen
    // already shows was shortened to nothing, and a toast with a leftover
    // number ("  +10 IQ") is trimmed rather than drawn with its gap
    text = String(text == null ? '' : text).trim();
    if (!text) return;
    if (this.meet) return;
    if (typeof storyToast === 'function' && storyToast(text)) return;
    if (typeof menuMsgSet === 'function') menuMsgSet(text);
    // ...and it waits its turn behind a reward that is being said (G.notice): a line arriving while the
    // reward's lines are going by joins the end of them instead of stacking a second plate under one
    if ((this.noticeQ && this.noticeQ.length) || this.toasts.some(q => q.notice)) { this.noticeQ.push(text); return; }
    // ONE PLATE AT A TIME, every line (the lair's reward lines were the first; "Saved" stacked over "The
    // passage is open." was the same pile). A line already on screen or waiting is not said twice; a new one
    // waits for the plate to clear, and at most three wait — a fourth pushes out the stalest.
    if (this.toasts.some(q => q.text === text) || (this.toastWait || []).indexOf(text) >= 0) return;
    if (this.toasts.length) {
      const W = this.toastWait || (this.toastWait = []);
      W.push(text); if (W.length > 3) W.shift();
      return;
    }
    this.toasts.push({ text, t: typeof toastLife === 'function' ? toastLife(text) : 3 });
  },
  // A REWARD IS SAID ONE LINE AT A TIME (owner, 2026-12-06, of NULLFANG purified: a pile of reward lines
  // on the screen at once — "minimize all the text that we see"). What a guardian's purification pays out
  // in words is queued here and shown alone, each on its own plate for its reading time, after the cards
  // and the world's readout (noticePump): never two plates together, never over a card or a spoken line.
  // tests/k1-lair.cjs K measures every drawn frame of it.
  notice(text) {
    text = String(text == null ? '' : text).trim();
    if (!text) return;
    if (this.meet) return;
    (this.noticeQ || (this.noticeQ = [])).push(text);
  },
  breakTile(tx, ty) {
    // The hub's hatch (A2, 12-14) is not handled here any more. It used to be
    // refused at this point until the NULLFANG meeting — while the light, the
    // caption, the goal line and the strike prompt all told the player to dig.
    // The owner's ruling (2026-11-14): "if it's supposed to go inside and dig
    // after Nullfang, then why are you showing it before?" So before the meeting
    // it is not a hatch at all: tileAt reports it as rock (pgHubSealed), which
    // is what every system that draws it, knocks on it or prompts for it reads.
    this.save.broken[this.roomId + ':' + tx + ',' + ty] = 1;
    // THE GROUND CURVE IS RE-READ. The heightfield she stands on is built
    // from the grid once per room and cached by room id, so a floor she cut
    // out still held her up 19 px above the hole (measured, tests/secrets.cjs:
    // the camp's cellar hatch broke and she stood on the air where it was).
    if (typeof surfRoom !== 'undefined') surfRoom = null;
    looseCutSet = null;                      // a fracture world's '#' may be the cut
    // THE LESSON IS LEARNED THE FIRST TIME IT WORKS — and there are two of
    // them. A wall gives to an ordinary swing; a floor only to a strike from
    // above, which is the one players do not find on their own. One shared
    // flag let the first hollow WALL she opened (A6's, off the critical path)
    // silence the floor's hint for good, and the floor is the way to the first
    // cave. So each kind of hint has its own 'seen': taughtWall, taughtFloor.
    // taughtBreak stays the any-break flag the loose-rock drawing reads.
    const fl = this.save.flags, wasFloor = player && ty * TILE >= player.y + player.h - 6;
    const lesson = wasFloor ? 'taughtFloor' : 'taughtWall';
    if (!fl.taughtBreak || !fl[lesson]) { fl.taughtBreak = 1; fl[lesson] = 1; persist(); }
    tileDirty = true;
    sfx('break'); cam.shake = Math.max(cam.shake, 4);
    burst(tx * TILE + 16, ty * TILE + 16, 14, PAL[this.roomDef.zone].solid, 220, 0.6, 600, 4);
    burst(tx * TILE + 16, ty * TILE + 16, 6, PAL[this.roomDef.zone].glow, 160, 0.4, 300, 3, true);
    return true;
  },
  // A BLOW THAT DOES NOT BREAK IT. The secret's tell is a SOUND as much as a
  // crack: a hollow knock, grit puffing out of the seam, the crack opening
  // wider (drawKnocks) — so a wall that looks like every other wall can be
  // tested by hitting it, and the first time it answers, she is told what the
  // answer means (the hint_secret line, once per save). `crack` counts the
  // blow toward breaking (side and ceiling secrets take two); a floor struck
  // from the side only rings. Returns the blows this tile has taken.
  knockTile(tx, ty, crack) {
    // a crack belongs to the run it was struck in; a new game starts uncracked
    if (this.knockSave !== this.save) { this.knocks = {}; this.knockSave = this.save; }
    const room = this.knocks[this.roomId] || (this.knocks[this.roomId] = {}), k = tx + ty * 4096;
    const n = crack ? (room[k] = (room[k] | 0) + 1) : (room[k] | 0);
    // ...and every tile that has answered a blow at all, cracked or not: the
    // hint (drawBreakHint) speaks at once to somebody who has already tried
    (room.rang || (room.rang = {}))[k] = 1;
    // one note per swing, however many tiles of the plug the blade crossed
    if (this.knockAt !== this.save.time) { this.knockAt = this.save.time; sfx('hollow'); cam.shake = Math.max(cam.shake, 2); }
    const P = PAL[this.roomDef.zone];
    burst(tx * TILE + 16, ty * TILE + 16, 5, P.solid, 90, 0.45, 260, 2);
    burst(tx * TILE + 16, ty * TILE + 22, 3, P.edge, 60, 0.35, 120, 1.6);
    // the first time each kind answers, say what the answer means — a wall
    // that rings will give to another blow; a floor that rings wants one from above
    const heard = crack ? 'heardHollow' : 'heardHollowFloor';
    if (!this.save.flags[heard]) { this.save.flags[heard] = 1; this.toast(t(crack ? 'hint_secret' : 'hint_hollow_floor')); persist(); }
    return n;
  },
  knocks: {}, knockAt: -1, knockSave: null,
  dropScrap(x, y, total) {
    let left = total;
    while (left > 0) { const v = Math.min(left, irnd(2, 5)); left -= v; this.pickups.push(new Scrap(x, y, v)); }
  },
  onPlayerDeath() {
    this.save.deaths++;
    // DEFEAT IS A BEAT, NOT A RELOAD (underdog-arc §2.5): one line under the
    // toll, rotating with the count, and the Braid keeps where it happened so
    // the trader can say he passed the husk.
    this.deathLine = t('death_' + (1 + (this.save.deaths % 3)));
    if (typeof brDeath === 'function') brDeath(this.roomId);
    if (this.save.diff === 2) this.save.lives++;
    if (this.save.scrap > 0 || player.volts > 8) {
      this.save.pouch = { room: this.roomId, x: clamp(player.x, 40, this.roomDef.w * TILE - 60), y: Math.min(player.y, 13 * TILE), amount: this.save.scrap };
      this.save.pouchVolts = Math.round(player.volts);   // the charge stays with it too
      this.save.scrap = 0;
    }
    persist();
    stopMusic(); sfx('dieSting');
    this.state = 'DEAD'; this.deadT = 1.8;
  },
  grantRelic(id, stored) {
    if (!this.save.relics) this.save.relics = [];
    const had = this.save.relics.indexOf(id) >= 0;
    if (had && !stored) return;
    if (stored && !had) return;
    if (!had) this.save.relics.push(id);
    if (!stored) persist();
    sfx('win');
    loadoutTagCard(showItem(t('rl_' + id), t('rl_' + id + 'd')), 'relic', id);
  },
  maybeDropRelic(x, y) {
    const pool = RELIC_DROPS.filter(id => !(this.save.relics || []).includes(id));
    if (!pool.length) return;
    if (Math.random() < 0.04 * (this.save.relics && this.save.relics.includes('star') ? 2 : 1))
      this.pickups.push(new RelicPickup(x - 10, y - 10, pool[Math.floor(Math.random() * pool.length)]));
  },
  onBossDead(kind) {
    if (kind === 'alpha' && this.save.flags.alpha) return;
    const cap = kind.charAt(0).toUpperCase() + kind.slice(1);
    this.save.flags['boss' + cap] = 1;
    if (typeof checkEvo === 'function') checkEvo();   // the card the victory frame held back
    // THE RULE: every guardian resolved — felled or tamed — REVEALS A CAVE.
    // The lair grows a depth door (GATE_ROOM `need` flags), the map grows the
    // cave sign, and the player is told the ground moved so the reveal is an
    // event, not a secret. What waits inside each grotto is its own story.
    {
      const opened = kind === 'alpha' ? 'alpha' : 'boss' + cap;
      // (NULLFANG's door is named by the goal line the moment he is purified, "Through the lion's door",
      // and his roar tears its vines in view: a line saying a door opened is one line too many. Owner,
      // 2026-12-06: the purification's words came as a pile; each now waits its turn, G.notice)
      const named = kind === 'glitch' && typeof revisedStory === 'function' && revisedStory();
      for (const rid in (typeof GATE_ROOM !== 'undefined' ? GATE_ROOM : {})) {
        if (!gateDoorsAll(rid).some(d => d.need === opened || d.lock === opened)) continue;
        if (!named) G.notice(t('cave_open'));
        sfx('chargeReady');
        break;
      }
    }
    // THE EYE'S CONSTRUCTS pay a cell and nothing else. No ability, no arm, no
    // trophy relic — they were built around the cell and there is nothing else
    // in them. Returning here keeps the guardians' whole reward chain (which
    // assumes a creature that had a life before the Song) off a thing that
    // never did.
    // THE ALPHA. It is not a guardian and it is not one of the Eye's things, so
    // it pays in the one currency neither of them can: THE PACK CHANGES SIDES.
    // Every wolf in the game, in every room, from this moment — including the
    // ones standing in rooms she cleared an hour ago, because the flag is read
    // at draw time rather than baked into a spawn.
    if (kind === 'alpha') {
      this.save.flags.alpha = 1;
      this.save.quests = this.save.quests || {}; this.save.quests.alpha_pack = 'done';
      invAdd('batt');
      // THE PACK ANSWERS HER (owner, 2026-11-20): the yield gives her the arm
      // that calls one of its wolves (js/packcall.js) — one card says both
      this.save.arms = this.save.arms || [];
      if (!isHero() && !this.save.arms.includes('pack')) { this.save.arms.push('pack'); armWear('pack'); if (typeof armLessonStart === 'function') armLessonStart('pack'); }
      {
        const card = showItem(t('alpha_won'), t('alpha_wond') + (isHero() ? '' : '  —  ' + t('arm_how')));
        if (card && !isHero() && typeof loadoutTagCard === 'function') loadoutTagCard(card, 'arm', 'pack');
      }
      this.save.scrap += 60;
      // its own cue, and it is the only one in the game that resolves major
      if (typeof setMusic === 'function') setMusic('alphaTame');
      persist();
      return;
    }
    if ((typeof MINIS !== 'undefined' && MINIS[kind]) || kind === 'mirejaw') {
      invAdd('batt');
      // the crocodile's card is his shed skin, for the pipe-smith (js/sewer.js)
      if (!(kind === 'mirejaw' && typeof swSkinDrop === 'function' && swSkinDrop())) showItem(t('i_batt'), t('i_battd'));
      this.save.scrap += 40;
      // A MINI-BOSS GIVES A PIECE OF WHAT THE SAGE NEEDS (owner, 2026-11-21:
      // "This mini boss will give you a piece of the puzzle"). In the Conduits
      // the pieces are the vault's three seals: the CARRIER's, the swamp
      // crocodile's (swallowed), and the agent UNDERTOW's (SAGE_GIFT GB1D).
      // The vault is the way to the kingdom's sage (js/conduits-road.js).
      if (typeof K2_MINI_SIGIL !== 'undefined' && K2_MINI_SIGIL[kind] && !isHero()) this.grantRelic(K2_MINI_SIGIL[kind]);
      // THE BELL'S LAST NOTE NAMES ITS KEEPER (owner, 2026-11-25: "build the suspense about the agent,
      // hint about the agent from all of the mini bosses"): GRAVEHORN warned of the Eye's hand in this
      // kingdom; the bell, falling silent, says whose it is and where — and the ring beside the quarry wakes
      if (kind === 'chime' && typeof revisedStory === 'function' && revisedStory() && !this.save.flags.sageTame_GA1D) G.toast(t('chime_keeper'));
      // 'room' was never a real track key — resolve to the zone's own theme,
      // which is exactly what loadRoom plays for a non-boss room
      if (typeof setMusic === 'function') setMusic(G.roomDef ? (G.roomDef.mus || G.roomDef.zone) : 'A');
      return;
    }
    const grants = { glitch: 'dash', brood: 'djump', atlas: 'emp', zero: 'key' };
    if (grants[kind]) grantMod(grants[kind]);
    // WHO POINTS HER ON. The lion was the Meadows' gate (world.js A3's climb):
    // the moment it is free, the world says where the road now goes: the goal line, "Through the lion's
    // door" (js/opening.js op_o_conduits), and his roar tearing the vines off it (js/k2door.js). The
    // pop-up that said it a third time ('conduits_open') is not raised: few lines, one at a time (owner,
    // 2026-12-06, the pile of reward lines after his purification).
    // THE CELL. Every guardian was built around one, and it comes out when the
    // guardian stops. NULLFANG's is the one that opens the shop — which is why
    // the trader is standing in the room next door and why he has been dark
    // since you walked past him.
    invAdd('batt');
    showItem(t('i_batt'), t('i_battd'));
    // …and the suit it was wearing. This is the Mega Man X loop: the thing that
    // beat you becomes the thing that beats the next one.
    // (the robot world: the volley is GRAVEHORN's now — owner, 2026-11-20,
    // "shooting ninja stars ... that's an extra skill that I should not be
    // getting from Nelfang ... Maybe the rhino" — ghGone gives it; NULLFANG
    // teaches the dash and only the dash)
    const arm = (kind === 'glitch' && !isHero()) ? null : ARM_BY_BOSS[kind];
    if (arm) {
      if (!this.save.arms) this.save.arms = [];
      if (!this.save.arms.includes(arm)) {
        this.save.arms.push(arm);
        armWear(arm);                                // wear it immediately (its own seat on the wheel)
        loadoutTagCard(showItem(t('arm_' + arm), t('arm_' + arm + 'd') + '  —  ' + t('arm_how')), 'arm', arm);
        if (typeof armLessonStart === 'function') armLessonStart(arm);   // ...and once the card is closed, a lesson (js/armlesson.js)
      }
    }
    const tr = RELIC_TROPHY[kind];
    if (tr && !(this.save.relics || []).includes(tr)) {
      if (!this.save.relics) this.save.relics = [];
      this.save.relics.push(tr);
      this.notice(t('rl_' + tr) + ' — ' + t('rl_' + tr + 'd'));
    }
    // THE SECOND SWORD IS THE SECOND SAGE'S GIFT (owner, 2026-11-21: "getting
    // the second sword should probably happen while beating the second sage").
    // The Prowler kept Kerf's second edge clean; purified, it hands it over.
    // The hero's world keeps its old road (the seal, then the blade up the shaft).
    if (kind === 'prism' && isHero()) this.grantRelic('sigil1');
    if (kind === 'prism' && !isHero() && typeof k2GiveSecondSword === 'function') k2GiveSecondSword();
    if (kind === 'prism') {
      const def = ROOMS.X1.ents.find(e => e[0] === 'chest');
      spawnStatic('chest', def[1], def[2], def[3], 'ch_X1_' + ROOMS.X1.ents.indexOf(def));
    }
    if (kind === 'mother') { this.save.won = true; this.winT = 2.6; }
    persist();
  },
};
let player = null;

// ---------- persistence ----------
// one save slot PER character, so the robo-cat and the hero playthroughs coexist
function saveKeyFor(theme) { return SAVE_KEY + '_' + (theme || 'robo'); }
function persist() {
  if (!G.save) return false;
  persistPending = false;          // whatever was waiting is written by this one
  // The toast's deadline is on the SAME clock the frame is drawn on. It used to
  // be Date.now(), which draw then sampled directly — so a frame boundary that
  // happened to fall on the 1.7s expiry rendered the toast once and not the
  // next time, and the meadow harness (which freezes performance.now and draws
  // one frame twice expecting them identical) failed a couple of runs in four
  // on a 2629px box in the corner where the toast lives. Draw must not read a
  // clock nothing can freeze.
  const nowMs = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  try {
    localStorage.setItem(saveKeyFor(G.save.theme), JSON.stringify(G.save));
    G.saveFeedback = { ok:true, until:nowMs+1700 };
    return true;
  } catch (e) {
    G.saveFeedback = { ok:false, until:nowMs+12000 };
    console.warn('CLAWBYTE: progress could not be saved', e && e.name);
    return false;
  }
}
// THE CROSSING DOES NOT WAIT FOR THE DISK. loadRoom used to persist() on the
// frame of every room change — a JSON.stringify of the whole save and a
// synchronous localStorage write, in the one frame the game is asking to feel
// continuous. Nothing about a doorway needs the write to happen THEN: the save
// object in memory is already the truth, and the disk only has to catch up
// before anything could lose it. So the crossing asks for a write and the next
// quiet moment does it — and the moments that could lose it (the tab hidden,
// the page torn down, the app backgrounded) flush whatever is still waiting.
// Any ordinary persist() in between satisfies the request as well.
let persistPending = false, persistTimer = 0;
function persistSoon() {
  if (!G.save) return;
  persistPending = true;
  if (persistTimer) return;
  const go = () => { persistTimer = 0; if (persistPending) persist(); };
  try {
    if (typeof requestIdleCallback === 'function') { persistTimer = requestIdleCallback(go, { timeout: 900 }); return; }
  } catch (e) {}
  persistTimer = setTimeout(go, 250);
}
function persistFlush() { if (persistPending) persist(); }
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('pagehide', persistFlush);
  window.addEventListener('beforeunload', persistFlush);
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persistFlush();
  });
}
function loadStored(theme) {
  try {
    const v = localStorage.getItem(saveKeyFor(theme));
    // every save read from disk is brought onto the current story first
    if (v) { const sv = JSON.parse(v); return typeof migrateStory === 'function' ? migrateStory(sv) : sv; }
  } catch (e) {}
  return null;
}
function anySave() { return !!(loadStored('robo') || loadStored('hero')); }
function wipeSave(theme) { try { localStorage.removeItem(saveKeyFor(theme)); localStorage.removeItem(SAVE_KEY); } catch (e) {} }
function saveMeta() { try { localStorage.setItem(META_KEY, JSON.stringify({ lang: LANG, muted: MUTED, music: MUSIC_ON, bright: BRIGHT_SET })); } catch (e) {} }
function loadMeta() {
  try {
    const m = JSON.parse(localStorage.getItem(META_KEY));
    if (m) {
      LANG = m.lang || 'en'; MUTED = !!m.muted; MUSIC_ON = m.music !== false;
      // a screen setting belongs to the SCREEN, so it rides in meta with the
      // language and the mute rather than in the save — it must survive a new
      // game, and it must not travel to a different device with one
      if (typeof m.bright === 'number') BRIGHT_SET = m.bright;
      return true;
    }
  } catch (e) {}
  return false;
}
// THE STORY VERSION. 2 was Draft 2 (new games only); 3 is Draft 2 for EVERY
// save — migrateStory (js/story-opening.js) brings an older save onto it once,
// on load, so nobody testing on an old save plays the old storyline.
const STORY_VERSION = 3;
function newSave(diff) {
  return {
    v: 1, weaponVersion: 1, weaponMode: 'claws', diff, scrap: 0, coresMax: DIFFS[diff].cores, abil: {}, crests: [], equip: [], arms: [], armIdx: 0, stars: 6,
    slots: 3, iq: 0, skills: [], relics: [], flags: {}, broken: {}, visited: {}, shop: {},
    // SHE STARTS IN THE CRADLE, not on the meadow floor. W1 is the room the
    // opening film hands her to; A0 is where the game's economy starts, two
    // rooms and two learned verbs later.
    bench: { room: 'W1', x: 96, y: 412 }, deaths: 0, lives: 0, time: 0,
    pouch: null, usedNine: false, won: false, evo: 0, pace: 0, quests: {}, culls: {}, bag: {},
    // Draft 2: Ratchet's own battery must be found in his workshop.
    // Existing saves are migrated (migrateStory); NOSTOS keeps its own rules.
    storyVersion: STORY_VERSION,
    items: isHero() ? { batt: 1 } : {},
  };
}
// ===========================================================================
// THE INVENTORY, and the arc it exists for.
//
// The story the world never told: every NPC in the Depths was POWERED DOWN on
// the night the Song went out. That is why they are still themselves — the
// broadcast could not reach a machine that was not listening. It is also why
// they are standing there dark: nobody has charged them since.
//
// So a Power Cell is the game's real currency of progress. She starts with one.
// NULLFANG carries one. Every mini-boss the Eye made is sitting on another. The
// supply is exactly the demand — there is no cell to waste and none to hoard,
// which is what makes "who do I wake first" a question rather than a formality.
//
// `bag` already existed for quest fetch-items and is boolean; this is counted,
// and the inventory screen shows both.
const INV = {
  ratchetCell: { icon: '⚡', col: '#ffd76a' },
  batt: { icon: '⚡', col: '#ffd76a' },
  kit:  { icon: '✚', col: '#7dff9a' },
  coil: { icon: '◎', col: '#57a8ff' },
  cshard: { icon: '◆', col: '#dff2ff' },
};
function invCount(id) { return (G.save.items && G.save.items[id]) || 0; }
function npcCellItem(s) {
  return !isHero() && G.save.storyVersion >= 2 && npcKey(s) === 'A0B|ratchet'
    ? 'ratchetCell' : 'batt';
}
function invAdd(id, n) {
  G.save.items = G.save.items || {};
  G.save.items[id] = invCount(id) + (n == null ? 1 : n);
  persist();
}
function invTake(id, n) {
  const need = n == null ? 1 : n;
  if (invCount(id) < need) return false;
  G.save.items[id] -= need;
  if (G.save.items[id] <= 0) delete G.save.items[id];
  persist();
  return true;
}
// A PLACEMENT, NOT A SUBJECT. `ratchet` stands in two rooms — the waking floor
// and the camp by NULLFANG's door — and they are two different meetings with
// the same trader. Keying the charge on the subject alone would wake both at
// once and hand you the shop before you had earned it, so the key is the room
// as well.
//
// ...EXCEPT RATCHET, who is one machine (js/story-opening.js npcPlaced): he
// stands in his den or at the camp, never both, and one waking is his flag
// wherever he stands — so his key is always his home.
function npcKey(s) {
  if (s.extra === 'ratchet' && typeof revisedStory === 'function' && revisedStory()) return 'A0B|ratchet';
  return (s.room || G.roomId) + '|' + s.extra;
}

// ---------------------------------------------------------------------------
// RATCHET, THE ONE WHO NEVER FINISHED (owner, 2026-08-21: "give it a
// character... give it, like, uncontrollable tick... keeps happening while
// working or while talking. And maybe smoke coming out of it... just keep it
// busy until I talk to it").
//
// THE CHARACTER, because the animation is only legible if the story under it
// is. He was mid-reach for a tool when the Song fell. That instruction never
// completed — and it still fires: the arm goes out, the fingers open, there is
// nothing there. That is the tic, and it is not a twitch bolted on for
// flavour, it is the one thing that broke and never got repaired. His coolant
// regulator did not come back either, so he runs hot and blows it off through
// the canister rack on his back. And what he is building, endlessly, out of
// salvage that does not fit, is a replacement regulator — which is why he is
// always busy, always hot, never finished, and why he wants her scrap.
//
// WHY THIS IS NOT AN ATLAS ROW. Class D (ART_BIBLE §1) is one 6-yaw sheet and
// a breathe cycle: it can turn and it can bob, and that is the whole
// vocabulary. None of the above fits in it. So Ratchet changes class — he is a
// PLATE SET now, seven authored poses of one body, and the code's job is to
// choose which one and when.
//
// THE SMOKE IS CODE, DELIBERATELY. art-prompts §0: additive glow handed to a
// generator comes back as a beautifully lit SOLID OBJECT, because the model
// renders a thing and the compositor wanted light. So the plates were fired
// with "no smoke, no steam, no vapour" in every negative, and the vent is
// particles drawn over them — which also means it can react to the beat
// instead of being baked into one frame of it.
const TINKER_PLATE = {
  work1: 'ratchetWork1', work2: 'ratchetWork2', tic: 'ratchetTic',
  notice: 'ratchetNotice', talk1: 'ratchetTalk1', talk2: 'ratchetTalk2',
  vent: 'ratchetVent',
};
// how long each beat holds, in seconds. The tic is SHORT — a spasm the length
// of a real one — and the work beats are uneven so the loop does not tick like
// a metronome.
const TINKER_HOLD = {
  work1: 1.15, work2: 1.55, tic: 0.42, notice: 1.0,
  talk1: 1.6, talk2: 1.35, vent: 1.1,
};
// HIS JOBS (owner, 2026-12-03: "give it multiple tasks to be doing in the background as if it's actually doing
// something until I talk to it ... every time I go inside, it should be doing something different"). Six loops of
// him at a real piece on his stand (ChatGPT's sheets, cut by tools/ratchet-work.py; work.json): one is picked per
// visit, never the one he was at last time. On a strike frame the blow lands: a generated spark burst where the
// tool meets the piece (bossvfx jfx_ strips) and a recorded strike (HIT_BANK). bodyX / bodyFrac: where his body
// stands across the cell and how tall it is, so his feet sit where he stands and he is his plates' size.
// (the shield's sheet is not here: its eight frames came back 94-99% the same picture, a loop that would stand
// still; it is drawn again — docs/logbook/web/npc_work.md)
// ts / tdx: the turn strip's height as a share of the job's, and where its cell centre sits from the job cell's, in
// job heights — the best silhouette overlap of his turn's working frame on his job's frames, scale and place both
// searched (the turn sheet draws him a little bulkier than the boot and axe sheets: at their height he grew as he
// turned). tools/ratchet-station-cut.py cuts the station; tools/sheet16-cut.py the turn.
const TINKER_JOBS = {
  boot: { cells: 8, bodyX: 0.517, bodyFrac: 0.857, ts: 0.92, tdx: -0.09, strikes: {2: [0.7, 0.55], 4: [0.7, 0.55]}, sound: 'tink_strike' },
  axe: { cells: 8, bodyX: 0.519, bodyFrac: 0.852, ts: 0.92, tdx: -0.12, strikes: {2: [0.62, 0.65], 5: [0.62, 0.65]}, sound: 'tink_strike' },
  gauntlet: { cells: 8, bodyX: 0.498, bodyFrac: 0.965, ts: 0.98, tdx: -0.14, strikes: {1: [0.6, 0.52], 2: [0.6, 0.52], 6: [0.6, 0.52]}, sound: 'tink_screw' },
  blade: { cells: 8, bodyX: 0.516, bodyFrac: 0.967, ts: 1.0, tdx: -0.17, strikes: {1: [0.61, 0.56], 2: [0.61, 0.56], 4: [0.61, 0.56]}, sound: 'tink_grind' },
  helmet: { cells: 8, bodyX: 0.534, bodyFrac: 0.94, ts: 1.02, tdx: -0.04, strikes: {1: [0.77, 0.48], 3: [0.77, 0.48], 5: [0.77, 0.48]}, sound: 'tink_tap' },
};
// HE TURNS FROM HIS BENCH TO TALK (the owner's GPT sheet, 2026-12-06: turn_talk, 16 cells of his approved body):
// 0-2 at work facing his bench, 3-7 the hammer lowered as he turns, 8 to the front, 9 facing her, 10-14 talking (an
// open palm, pointing, a hand on his belly), 15 facing her. His station stays where it stands, drawn on its own
// (work/<job>_station.webp), so the bench never goes when he turns from it.
const TINKER_TURN = { cells: 16, from: 3, face: 9, talk: [9, 14], fps: 10, talkFps: 4.5 };
// the turn and the talk; false when he is back at his work (the job's own loop draws him)
function tinkerTurnDraw(c, r, J, ccx, base, h, want, talking, dt) {
  const T = TINKER_TURN;
  if (!(r.tf >= 0)) { if (!want) return false; r.tf = T.from; r.tt = 0; }
  if (want) {
    if (r.tf < T.face && !(r.tt > 0)) r.tf = Math.min(T.face, r.tf + dt * T.fps);
    else if (talking) {                                    // his hands as he talks, there and back
      r.tt = (r.tt || 0) + dt * T.talkFps;
      const span = T.talk[1] - T.talk[0], p = r.tt % (2 * span);
      r.tf = T.talk[0] + (p < span ? p : 2 * span - p);
    } else { r.tt = 0; r.tf = Math.max(T.face, r.tf - dt * T.fps); }   // done talking: facing her, listening
  } else {
    r.tt = 0;
    r.tf -= dt * T.fps;                                    // back round to his bench
    if (r.tf < T.from) { r.tf = -1; return false; }
  }
  const ok = drawStripCell(c, 'ratchetStation_' + r.job2, 0, 1, ccx, base, h, false);
  const f = Math.max(0, Math.min(T.cells - 1, Math.floor(r.tf)));
  const drew = drawStripCell(c, 'ratchetTurnTalk', f, T.cells, ccx + J.tdx * h, base, h * J.ts, false);
  if (drew) G.tinkerFrame = 'turn:' + r.job2 + ':' + f + (ok ? ':station' : '');
  return drew;
}
let TINKER_LAST_JOB = null;
function tinkerPickJob() {
  const ks = Object.keys(TINKER_JOBS).filter(k => k !== TINKER_LAST_JOB && (typeof G === 'undefined' || !G.save || G.save.tinkerJob !== k));
  const k = ks[Math.floor(Math.random() * ks.length)] || 'boot';
  TINKER_LAST_JOB = k;
  if (typeof G !== 'undefined' && G.save) G.save.tinkerJob = k;
  return k;
}
function tinkerRig(s) {
  if (!s._tk) {
    s._tk = { pose: 'work1', t: 0.6, last: 0, tic: rnd(3, 7), vent: rnd(9, 16), blew: false,
              // the task machine — see tinkerTask()
              job: 'shape', jt: rnd(5, 8), ph: rnd(0, 12),
              play: 0, hold: 0, fps: 10, dir: 1 };
    // his den is the only room that plays the whole set; at the booth he is
    // standing and talking, so the three work plates are never asked for and
    // must not be fetched.
    const all = npcKey(s) === 'A0B|ratchet';
    if (all) {
      const pre = G.denJob; G.denJob = null;
      Object.assign(s._tk, { job2: pre || tinkerPickJob(), jc: 0, jlast: -1, jloops: 0, jmax: Math.floor(rnd(3, 6)), jrun: 0, jhold: 0, jfps: 7 });
      mediaFetch('ratchetJob_' + s._tk.job2);
    }
    for (const k in TINKER_PLATE) {
      if (all || k === 'talk1' || k === 'talk2' || k === 'notice' || k === 'tic') mediaFetch(TINKER_PLATE[k]);
    }
  }
  return s._tk;
}
// ---------------------------------------------------------------------------
// AND THE REST OF THE FOLK HAVE JOBS TOO (owner, 2026-08-22, on Ratchet: "some
// work that does not look repeated... doing something instead").
//
// The same complaint applies to every other machine-person in the game, and
// they had it worse: Ratchet was at least looping, they were a standing
// turnaround cell with a 1.8 Hz breath on it. Furniture that says a line.
//
// They have more vocabulary than anyone used. The turntable is SIX authored
// angles, `drawAtlas` cross-fades between the two nearest, and facing only ever
// asks for 0..4 — so column 5, the one where the body is turned away into its
// own work, has never been drawn in this game. Its own comment says so: "a
// turntable renderer that cannot be asked for a specific angle is a turntable
// renderer with a hole in it."
//
// So each of them gets a JOB in the same shape as the tinker's: a short list of
// beats, each a place to be looking and a spread of how long to look there,
// with the TURN BETWEEN THEM EASED so the turn is itself the motion. The order
// is walked with a skip, the holds are re-rolled every beat, and the arc is
// nobody's multiple of anybody else's — so no two of them fall into step, which
// is the failure mode a shared idle always has.
//
// It stops the moment she is near or talking: then they face her, exactly as
// before. Turning your back on someone who is standing in front of you is worse
// than standing still, and being interrupted at work is the read that made the
// tinker's den feel like a room somebody lives in.
const NPC_JOB = {
  // Old Servo runs the winding house: he is turned INTO the winch most of the
  // time, and what he turns back for is to look at what came off it
  servo: [{ col: 5, t: [3.0, 5.5], work: 1 }, { col: 1, t: [1.6, 2.8] },
          { col: 4, t: [2.2, 4.0], work: 1 }, { col: 0, t: [1.2, 2.2] }],
  // the Oracle hangs from her cables in front of a wall of dead monitors. She
  // does not work; she WATCHES, and the beats are which screen still has
  // something on it. Long holds — she is patient in a way the others are not.
  mono:  [{ col: 2, t: [3.5, 6.5], work: 1 }, { col: 4, t: [3.0, 5.0] },
          { col: 1, t: [2.5, 4.5], work: 1 }],
  // Patch-7 at the quench: quick, fussy, always turning between the fire and
  // the bench. The shortest holds of anyone here.
  patch: [{ col: 5, t: [1.4, 2.6], work: 1 }, { col: 2, t: [0.9, 1.8] },
          { col: 4, t: [1.3, 2.4], work: 1 }, { col: 0, t: [0.8, 1.6] }],
  // the Nymph drifts. Her beats are barely a job at all — she turns the way
  // something growing turns, slowly and without a reason you can see.
  lumen: [{ col: 1, t: [4.0, 7.0], work: 1 }, { col: 3, t: [3.5, 6.0] },
          { col: 5, t: [3.0, 5.5], work: 1 }],
  // the Sage is the still one, and stillness has to be AUTHORED or it reads as a
  // bug. The first pass gave him two angles one step apart and he measured as
  // frozen — which is the difference between a person being still and a picture
  // being still. A person at rest shifts: three angles, long holds, and one of
  // them further round than the others so the shift is occasionally visible.
  sage:  [{ col: 2, t: [6.0, 10.0], work: 1 }, { col: 3, t: [5.0, 9.0] }, { col: 1, t: [4.0, 7.5] }],
  // Ratchet AT THE BOOTH — not in the den, where drawTinker owns him. A
  // shopkeeper turns to his stock and back to the road.
  // (owner, 2026-11-16: "his movement is looking more like a tick, like
  // someone who has ADHD. It should look more natural, standing, being elegant,
  // or being a robot or something, doing something meaningful with his stand."
  // He turned to a new angle every two or three seconds and did nothing at any
  // of them. He WORKS now — the hammer loop he was filmed with, a few strokes
  // at a time and a long stillness after (NPC_LOOP / NPC_WORK below) — and when
  // he does look round he takes his time over it.)
  // (...and between NEIGHBOURING angles only. His old beats went 0 -> 5 -> 1,
  // and on a six-angle turntable the way from 0 to 5 is through 1, 2, 3 and 4:
  // every "glance" was a whole pirouette.)
  // (...three neighbouring angles, there and back: a body that only ever shows
  // two reads as a picture being flipped — tests/folk.cjs wants every one of
  // them to actually turn — and each step is still one angle, taken slowly.)
  ratchet: [{ col: 0, t: [8.0, 13.0], work: 1 }, { col: 1, t: [4.5, 7.0] }, { col: 2, t: [4.0, 6.0] }, { col: 1, t: [4.5, 7.0] }],
  // THE CUTTER BARELY LOOKS UP. Every other body here has beats that alternate
  // work and attention; hers are almost all work, because the story is that she
  // sat down at the bottom of the world and has not moved since. The one
  // non-work beat is long and small — she checks the cut, not the room. She
  // also cannot hear anyone arrive, so nothing in her rhythm is a reaction to
  // company: the visitor rings a wire she can feel, and until then the saw is
  // the only thing happening.
  //
  // SHE STILL HAS TO TURN, THOUGH, and the first cut of these beats did not:
  // two of the three were the same column and the third was the only angle the
  // ATLAS ever drew, because a work beat plays the side-on strip instead. She
  // measured at 1.0 angles in tests/folk.cjs — the exact failure the Sage's own
  // note two entries up warns about, that stillness has to be AUTHORED or it
  // reads as a frozen picture. So: three non-work angles now, long and
  // unhurried, one of them further round than the others so the shift is
  // occasionally visible. She is still the least mobile body in the cast; she
  // is no longer a statue.
  kerf:  [{ col: 1, t: [7.0, 12.0], work: 1 }, { col: 2, t: [2.5, 4.5] },
          { col: 1, t: [6.0, 11.0], work: 1 }, { col: 4, t: [1.6, 3.2] },
          { col: 3, t: [2.2, 4.0] }],
};
// She is standing over them: the same radius the tinker uses, so the whole cast
// reacts to being approached on one rule rather than five.
function nearNpc(s) {
  return !!(player && Math.abs((player.x + player.w / 2) - (s.x + s.w / 2)) < 140);
}
// Per-body wall clock. The draw path has no dt of its own, and this is
// presentation, so it takes one from the frame — clamped, because a tabbed-out
// page must not hand it four seconds and spin the whole cast round.
function npcDt(s) {
  const now = performance.now() / 1000;
  const dt = s._jt ? Math.min(0.1, now - s._jt) : 0;
  s._jt = now;
  return dt;
}
// THE WORK STRIPS, fired by the art session against the §2v brief. Each is
// twelve frames of that machine doing its own job, and each is wired the way
// the tinker's is: a `work` beat PLAYS it, in bursts, at a tempo re-rolled per
// burst, with the phase carried across beats — while every other beat is the
// turntable angle. media.js's entry says "wired through NPC_LOOP in
// js/game.js", which is this; the keys landed a commit before the wiring did,
// and declared-but-never-drawn is the exact failure ART_BIBLE §7 exists for.
const NPC_LOOP = {
  servo: 'servoLoop', mono: 'monoLoop', patch: 'patchLoop',
  sage: 'sageLoop', lumen: 'lumenLoop',
  // KERF (§2aq, 2026-09-29). Eight drawn cells rather than the five filmed
  // clips' twenty-four: THE CUT is a push and a wait, and a held pause does not
  // want in-between frames — it wants to be held.
  kerf: 'kerfLoop',
  // RATCHET, wherever he stands outside his den: the six cells of him at work
  ratchet: 'ratchetLoop',
};
// how long a work beat plays for and how fast, per body — the same shape as
// the tinker's TINKER_JOB, and per-character for the same reason: the warden
// reading a console and the tinker welding do not move at one speed.
// HOW MANY CELLS EACH BODY'S STRIP ACTUALLY HOLDS.
//
// It was the literal 12 at the draw site, which was true of every strip when it
// was written and stopped being true the moment one was re-cut. The five job
// clips are 5.04 seconds at 24 fps — 121 filmed frames — and twelve of them
// were reaching the screen. Re-cut at 24, from the same clips, at no credit
// cost (owner: "maximizing frames for each move").
//
// This does NOT contradict the cadence note below. That note is right: more
// frames never stops a cycle reading as a cycle, and the fix for loopiness was
// bursts, varying tempo and holds. Frame count is the other axis entirely —
// whether the motion inside a burst is smooth or steps. Both were wrong; the
// cadence was fixed then, this is the other half.
//
// Ratchet's loop was cut in an earlier pass and its clip is not in the
// scratchpad any more, so he keeps his twelve until he is re-fired — which is
// exactly why this is a table and not a constant.
// ...and each number is what tools/framedupe.cjs measured that take to CONTAIN,
// not what was asked for. servo, sage and lumen really do hold 24 different
// pictures; patch's whole five seconds holds ten and mono's holds nine, and
// padding them to 24 put the same drawing on screen twice in a row nineteen
// times and twelve times. Those two takes need re-firing — they are on THE
// FIRING LIST — and until then they carry their real frames and nothing else.
// THE ORACLE STANDS LIKE SOMEBODY (owner, 2026-11-16, standing beside it: "the
// npc needs a lot of improvement to be like [Ratchet]"). It had two pictures:
// its filmed body — a CRT head over a shroud of cable, reading a tape — which
// drew only on a work beat while she was far away, and its row on the old
// turntable atlas, a pale wisp half her height, which drew whenever she was
// near enough to see it. So the one she met was always the wisp. Ratchet's
// answer (drawTinker) is this one's: the filmed body, everywhere it is awake,
// at a merchant's stature. `h` is the cell's drawn height in px; `read` the
// cells where the tape is in its hands; `fps` near her, and speaking.
// `sink` seats the frayed hem on the floor (the strands thin out before the cell's foot).
// PLATES OF ITS OWN (fired 2026-11-17, ART_QUEUE §2bv): powered down it is its
// RESTING plate — screen dead, shroud slack, one standby lamp — which IS the
// dark read, so it is not put through the dead-machine grey; spoken to, it is
// a TALKING pair (a scan-line face, a hand raised) alternating on `beat`
// seconds. `plateH` draws a plate's cell so its body is the strip's size.
const NPC_TALL = { mono: { h: 188, read: [8, 14], fps: [4, 7], sink: 9,
  rest: 'monoResting', talk: ['monoTalk1', 'monoTalk2'], beat: 0.55, plateH: 190 } };
const NPC_LOOP_CELLS = { servo: 16, mono: 15, patch: 13, sage: 11, lumen: 10, kerf: 8, ratchet: 6 };
function npcLoopCells(id) { return NPC_LOOP_CELLS[id] || 12; }
// ...and the tempo doubles with the cell count, or the same job plays at half
// speed: fps is COLUMNS a second and run is a burst measured in COLUMNS, so
// twice as many columns for the same movement needs twice as many of both to
// take the same time. The holds are seconds and do not move.
// ...and the tempo scales with each body's OWN cell count, or the same job
// plays at the wrong speed: fps is columns a second and run is a burst measured
// in columns, so a strip with twice the columns needs twice the rate to cover
// the same movement in the same time — and one with three quarters of them
// needs three quarters. Every pair below is the original twelve-cell number
// times cells/12. The holds are seconds and do not move.
const NPC_WORK = {
  servo: { fps: [12, 18], run: [20, 60], hold: [0.30, 0.90] },
  mono:  { fps: [3, 5],   run: [5, 14],  hold: [0.60, 1.60] },
  patch: { fps: [8, 12],  run: [12, 33], hold: [0.18, 0.55] },
  sage:  { fps: [6, 10],  run: [10, 28], hold: [1.00, 2.40] },
  lumen: { fps: [8, 14],  run: [16, 40], hold: [0.50, 1.40] },
  // THE SLOWEST HAND IN THE CAST, and deliberately. A wire saw through
  // crystal is one push and a long wait; the strip's own last three cells
  // are the pause, so the clip is played slowly and then held for longer
  // than anyone else's. She has sat in that room a very long time.
  kerf:  { fps: [4, 7],   run: [8, 22],  hold: [1.40, 3.20] },
  // a smith's hand: two or three unhurried strokes, then he looks at the piece
  ratchet: { fps: [4.5, 6.5], run: [6, 18], hold: [1.60, 3.60] },
};
// how fast a body turns, in authored columns per second. Slow enough to be a
// turn and not a cut; the cross-fade in drawAtlas does the rest.
const NPC_TURN = 1.6;
function npcJobCol(s, dt) {
  const list = NPC_JOB[s.extra];
  if (!list) return null;
  let j = s._job;
  if (!j) {
    // start each of them on a different beat and a different part of it, so a
    // room with two people in it does not have them moving together
    const i = Math.floor(rnd(0, list.length));
    // play/hold/ph/fps/dir must exist as NUMBERS from the first frame: the
    // burst test is `j.play <= 0`, and `undefined <= 0` is false, so an
    // uninitialised body never starts a burst, never sets an fps, and drives
    // its phase to NaN on the first work beat. It measured as a strip that
    // played and never moved.
    j = s._job = { i, t: rnd(list[i].t[0], list[i].t[1]) * rnd(0.2, 1), col: list[i].col,
                   work: false, ph: rnd(0, 12), play: 0, hold: 0, fps: 8, dir: 1 };
  }
  j.t -= dt;
  if (j.t <= 0) {
    // walk the list with an occasional skip: a fixed cycle of four beats is a
    // four-beat loop, which is the thing this exists to not be
    j.i = (j.i + (chance(0.28) ? 2 : 1)) % list.length;
    const b = list[j.i];
    j.t = rnd(b.t[0], b.t[1]);
    // what he decided to do and for how long — tests/folk.cjs reads the BEATS,
    // because a body holding one angle for eight seconds autocorrelates at 89%
    // by standing still, and standing still is not a loop
    j.beat = b.col + '@' + j.t.toFixed(1);
    j.beats = (j.beats || 0) + 1;
  }
  const want = list[j.i].col;
  // ease toward the beat's angle rather than snapping to it — the TURN is the
  // motion, and on a six-angle turntable it is most of the motion available
  const d = want - j.col;
  const step = NPC_TURN * dt;
  j.col += Math.abs(d) <= step ? d : Math.sign(d) * step;
  // ...and if this beat is WORK and this body has a strip, run it: the same
  // bursts, tempo and holds the tinker gets, because the reason his stopped
  // reading as a loop was the cadence and not the frame count
  j.work = !!(list[j.i].work && NPC_LOOP[s.extra]);
  if (j.work) {
    const W = NPC_WORK[s.extra] || NPC_WORK.servo;
    if (j.hold > 0) j.hold -= dt;
    else {
      if (j.play <= 0) {
        j.play = rnd(W.run[0], W.run[1]);
        j.fps = rnd(W.fps[0], W.fps[1]);
        j.dir = chance(0.3) ? -1 : 1;
      }
      const st = j.fps * dt;
      j.ph = (j.ph || 0) + st * j.dir;
      j.play -= st;
      if (j.play <= 0) j.hold = rnd(W.hold[0], W.hold[1]);
    }
  }
  return j.col;
}

// ---------------------------------------------------------------------------
// THE TASK, NOT THE LOOP (owner, 2026-08-22: "the loop where I see the NPC
// working is somewhat short... make it not repeat, doing something instead of
// actually naturally doing something").
//
// He was right and the number says why: twelve cells at a fixed 10 fps is a
// 1.2-SECOND CYCLE, played continuously, forever. Nothing about that is a
// craftsman — it is a spinning gear. And the fix is not more frames, because
// any fixed-rate cycle of any length eventually reads as a cycle; a 3-second
// loop is a loop you notice four seconds later instead of two.
//
// What stops reading as a loop is that a person at a bench is not performing a
// motion, they are DOING A JOB, and a job has shape:
//
//   SHAPE   he works the part — bursts of strokes, 2 to 5 at a time, then a
//           beat with the hammer up while he looks at what he did
//   CHECK   he folds over it and turns it in his hands (the work_2 plate, a
//           genuinely different silhouette, held — an ACT wants a held frame)
//   FIT     he offers it up to the rack — slower, fewer strokes, longer pauses
//   REJECT  it does not fit. He goes still. Then he runs hot, or he starts again
//
// ...and then he starts over, which is his whole character (§2t): he is building
// a replacement regulator out of salvage that does not fit, so the job is MEANT
// to fail and restart. The loop the player sees is the story.
//
// FIVE THINGS BREAK THE PERIOD, and they compound:
//   1. BURSTS, not a continuous cycle. The single loudest tell is a motion that
//      never stops; irregular pauses destroy the beat by themselves.
//   2. TEMPO PER BURST. 8-13 fps while shaping, 5-7 while fitting. The eye
//      reads cadence long before it reads pose, and a fixed rate is metronomic.
//   3. THE PHASE NEVER RESETS and each burst starts wherever the last one
//      stopped, so a given cell never lands on the same beat twice.
//   4. PING-PONG. Some bursts run the strip forward and back — a stroke and a
//      return — which also doubles what twelve cells can say.
//   5. THE ARC IS 14-26 SECONDS and re-rolled every time, and the tic and the
//      vent interrupt it on their own unrelated timers, so the compound period
//      is not a period at all.
//
// Measured rather than asserted: tests/tinker.cjs autocorrelates the sequence of
// frames he actually draws over half a minute and fails if any lag under five
// seconds is a strong match — the same test grammar.cjs runs on tile repeats.
const TINKER_JOB = {
  //        how long the stage runs   fps range    burst length, in cells
  shape:  { t: [4.5, 8.0],  fps: [8, 13], run: [14, 60], hold: [0.22, 0.70] },
  fit:    { t: [2.5, 4.5],  fps: [5, 7],  run: [8, 22],  hold: [0.45, 1.10] },
  check:  { t: [1.1, 2.1] },                       // a held plate, no strip
  reject: { t: [0.5, 1.0] },                       // one frozen cell
};
// the order is fixed because a JOB has an order — what varies is how long each
// stage lasts, how it is played, and whether the reject vents
const TINKER_NEXT = { shape: 'check', check: 'fit', fit: 'reject', reject: 'shape' };
function tinkerTask(r, dt) {
  const R = (a) => rnd(a[0], a[1]);
  r.jt -= dt;
  if (r.jt <= 0) {
    r.job = TINKER_NEXT[r.job] || 'shape';
    r.jt = R(TINKER_JOB[r.job].t);
    r.play = 0; r.hold = 0;                        // a new stage starts fresh
    // the reject is where he runs hot: half the time it goes straight into the
    // vent rather than waiting for the vent's own timer to come round
    if (r.job === 'reject' && chance(0.5)) r.vent = 0;
  }
  const J = TINKER_JOB[r.job];
  if (!J.fps) return;                              // check / reject hold a frame
  if (r.hold > 0) { r.hold -= dt; return; }        // frozen mid-stroke
  if (r.play <= 0) {                               // start a burst
    r.play = R(J.run);
    r.fps = R(J.fps);
    r.dir = chance(0.35) ? -1 : 1;                 // some strokes run back
  }
  const step = r.fps * dt;
  r.ph += step * r.dir;
  r.play -= step;
  if (r.play <= 0) r.hold = R(J.hold);             // ...and rest on this frame
}

// Returns true once it has drawn him — false means the plates are not here yet
// and the caller should fall through to the atlas, exactly as every other
// authored renderer in this file degrades.
function drawTinker(c, s, talking) {
  if(typeof drawRatchetRelease==='function'&&drawRatchetRelease(c,s))return true;
  if (typeof isHero === 'function' && isHero()) return false;   // NOSTOS has its own trader
  const r = tinkerRig(s);
  const now = performance.now() / 1000;
  const dt = r.last ? Math.min(0.1, now - r.last) : 0;   // clamped: a tabbed-out
  r.last = now;                                          // page must not fire ten tics at once
  const inDen = npcKey(s) === 'A0B|ratchet';
  const near = player && Math.abs((player.x + player.w / 2) - (s.x + s.w / 2)) < 140;
  // he works while she is not standing over him. The moment she is close he
  // has looked up — which is what makes walking into the den feel like
  // interrupting somebody rather than approaching a shop fixture.
  // ...AND AT THE CAMP TOO, AND SLOWER (owner, 2026-11-20, seeing him the
  // second time: "his movement is so fast. It looks like glitching instead of
  // actually moving. It needs to be smooth, slow, chill, doing his thing
  // outside of his room"). Outside the den he used to stand cutting between
  // held plates every second, with a twitch every few: now he works his loop
  // at a gentler pace, and the twitch belongs to the den alone.
  const camp = !inDen;
  const working = !talking && !near;
  if (camp && !r.campReady) { r.campReady = 1; mediaFetch('ratchetLoop'); }
  // NO TIC (owner, 2026-12-03, of the den: "just like repeated [tics] ... instead of actually standing next
  // to its working station and working on something"): the twitch is never scheduled any more; he works.
  r.t -= dt;
  // the job's own clock, and it only runs while he is working: a task that
  // keeps advancing behind a tic comes back mid-stroke in the wrong stage
  if (working) tinkerTask(r, camp ? dt * 0.55 : dt);
  if (working) r.vent -= dt;                             // he only cooks while he works
  const locked = r.pose === 'tic' || r.pose === 'vent';  // these two run to the end
  if (locked) {
    if (r.t <= 0) { r.pose = talking ? 'talk1' : (working ? 'work1' : 'notice'); r.t = TINKER_HOLD[r.pose]; }
  } else if (r.tic <= 0) {
    r.pose = 'tic'; r.t = TINKER_HOLD.tic; r.tic = rnd(5.5, 11);
  } else if (r.vent <= 0 && working) {
    r.pose = 'vent'; r.t = TINKER_HOLD.vent; r.vent = rnd(14, 24); r.blew = false;
  } else if (r.t <= 0) {
    if (talking) r.pose = (r.pose === 'talk1') ? 'talk2' : 'talk1';
    else if (working) r.pose = 'work1';   // the JOB decides what shows — see tinkerTask
    else r.pose = near ? 'notice' : 'talk1';             // at the booth, talk1 IS his standing idle
    r.t = TINKER_HOLD[r.pose];
  }
  // ONE SCALE FOR THE WHOLE SET (see drawSetPlate). work_1 is the reference:
  // it is sized to the room, and every other pose is registered to it by
  // silhouette area, so the crouch stays a crouch instead of being stretched
  // up to standing heig