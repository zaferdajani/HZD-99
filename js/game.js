// CLAWBYTE â€” main loop, states, HUD, menus, save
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
// stop and read â€” the title and the pause card â€” and on the pages themselves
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
// are on the title screen â€” nothing to lose â€” it applies on its own.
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
//           against every reserved hue in docs/combat/GLOBAL_REGISTRY.md Â§2
//           (Î”E > 30) by tests/crestfight.cjs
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
  // the prototype's rating: a two-beat string â€” every second cut is the finisher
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
  // deliberately the thing HEALING runs on â€” so one purchase teaches the whole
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
  // and every line is about 1.6x what it was â€” one crest a kingdom, if that.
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
  // sells â€” A STRONGER WOLF, CALL THE ALPHA, THE ALPHA'S HOWL (js/packtree.js ptNextRatchet; prices
  // measured: docs/OWNER_ORDERS.md, tests/pack-prices.cjs). The ride is on the Tinker's shelf.
  { id: 'packup', type: 'packup', get cost() { return typeof ptShelfCost === 'function' ? ptShelfCost() : 700; } },
];
const BENCH_ROOMS = ['A3', 'B3', 'D2', 'E2'];   // (D2: the archive's pod is at ZERO's door now â€” world.js, SAVE POINTS ARE FOR CRITICAL PLACES)

const G = {
  state: 'MENU', save: null, grid: null, roomId: '', roomDef: null,
  enemies: [], projs: [], pickups: [], statics: [], boss: null,
  trans: null, fade: 0, toasts: [], zoneToast: null, lastZone: '',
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
  // on a body â€” a blow, a parry, a roar, a death. The call stays so they need not change;
  // it draws nothing. The impact is carried by the ripple, the cracks, the shake and sound.
  addRing() {},
  // nothing speaks over the first meeting (manga-direction Â§6: the silence IS the beat)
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
    this.toasts.push({ text, t: typeof toastLife === 'function' ? toastLife(text) : 3 });
  },
  breakTile(tx, ty) {
    // The hub's hatch (A2, 12-14) is not handled here any more. It used to be
    // refused at this point until the NULLFANG meeting â€” while the light, the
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
    // THE LESSON IS LEARNED THE FIRST TIME IT WORKS â€” and there are two of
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
  // wider (drawKnocks) â€” so a wall that looks like every other wall can be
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
    // the first time each kind answers, say what the answer means â€” a wall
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
    // DEFEAT IS A BEAT, NOT A RELOAD (underdog-arc Â§2.5): one line under the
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
    // THE RULE: every guardian resolved â€” felled or tamed â€” REVEALS A CAVE.
    // The lair grows a depth door (GATE_ROOM `need` flags), the map grows the
    // cave sign, and the player is told the ground moved so the reveal is an
    // event, not a secret. What waits inside each grotto is its own story.
    {
      const opened = kind === 'alpha' ? 'alpha' : 'boss' + cap;
      for (const rid in (typeof GATE_ROOM !== 'undefined' ? GATE_ROOM : {})) {
        if (!gateDoorsAll(rid).some(d => d.need === opened || d.lock === opened)) continue;
        G.toast(t('cave_open'));
        sfx('chargeReady');
        break;
      }
    }
    // THE EYE'S CONSTRUCTS pay a cell and nothing else. No ability, no arm, no
    // trophy relic â€” they were built around the cell and there is nothing else
    // in them. Returning here keeps the guardians' whole reward chain (which
    // assumes a creature that had a life before the Song) off a thing that
    // never did.
    // THE ALPHA. It is not a guardian and it is not one of the Eye's things, so
    // it pays in the one currency neither of them can: THE PACK CHANGES SIDES.
    // Every wolf in the game, in every room, from this moment â€” including the
    // ones standing in rooms she cleared an hour ago, because the flag is read
    // at draw time rather than baked into a spawn.
    if (kind === 'alpha') {
      this.save.flags.alpha = 1;
      this.save.quests = this.save.quests || {}; this.save.quests.alpha_pack = 'done';
      invAdd('batt');
      // THE PACK ANSWERS HER (owner, 2026-11-20): the yield gives her the arm
      // that calls one of its wolves (js/packcall.js) â€” one card says both
      this.save.arms = this.save.arms || [];
      if (!isHero() && !this.save.arms.includes('pack')) { this.save.arms.push('pack'); armWear('pack'); if (typeof armLessonStart === 'function') armLessonStart('pack'); }
      {
        const card = showItem(t('alpha_won'), t('alpha_wond') + (isHero() ? '' : '  â€”  ' + t('arm_how')));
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
      // kingdom; the bell, falling silent, says whose it is and where â€” and the ring beside the quarry wakes
      if (kind === 'chime' && typeof revisedStory === 'function' && revisedStory() && !this.save.flags.sageTame_GA1D) G.toast(t('chime_keeper'));
      // 'room' was never a real track key â€” resolve to the zone's own theme,
      // which is exactly what loadRoom plays for a non-boss room
      if (typeof setMusic === 'function') setMusic(G.roomDef ? (G.roomDef.mus || G.roomDef.zone) : 'A');
      return;
    }
    const grants = { glitch: 'dash', brood: 'djump', atlas: 'emp', zero: 'key' };
    if (grants[kind]) grantMod(grants[kind]);
    // WHO POINTS HER ON. The lion was the Meadows' gate (world.js A3's climb):
    // the moment it is free, the world says where the road now goes.
    if (kind === 'glitch' && typeof revisedStory === 'function' && revisedStory()) G.toast(t('conduits_open'));
    // THE CELL. Every guardian was built around one, and it comes out when the
    // guardian stops. NULLFANG's is the one that opens the shop â€” which is why
    // the trader is standing in the room next door and why he has been dark
    // since you walked past him.
    invAdd('batt');
    showItem(t('i_batt'), t('i_battd'));
    // â€¦and the suit it was wearing. This is the Mega Man X loop: the thing that
    // beat you becomes the thing that beats the next one.
    // (the robot world: the volley is GRAVEHORN's now â€” owner, 2026-11-20,
    // "shooting ninja stars ... that's an extra skill that I should not be
    // getting from Nelfang ... Maybe the rhino" â€” ghGone gives it; NULLFANG
    // teaches the dash and only the dash)
    const arm = (kind === 'glitch' && !isHero()) ? null : ARM_BY_BOSS[kind];
    if (arm) {
      if (!this.save.arms) this.save.arms = [];
      if (!this.save.arms.includes(arm)) {
        this.save.arms.push(arm);
        armWear(arm);                                // wear it immediately (its own seat on the wheel)
        loadoutTagCard(showItem(t('arm_' + arm), t('arm_' + arm + 'd') + '  â€”  ' + t('arm_how')), 'arm', arm);
        if (typeof armLessonStart === 'function') armLessonStart(arm);   // ...and once the card is closed, a lesson (js/armlesson.js)
      }
    }
    const tr = RELIC_TROPHY[kind];
    if (tr && !(this.save.relics || []).includes(tr)) {
      if (!this.save.relics) this.save.relics = [];
      this.save.relics.push(tr);
      this.toast(t('rl_' + tr) + ' â€” ' + t('rl_' + tr + 'd'));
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
  // be Date.now(), which draw then sampled directly â€” so a frame boundary that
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
// frame of every room change â€” a JSON.stringify of the whole save and a
// synchronous localStorage write, in the one frame the game is asking to feel
// continuous. Nothing about a doorway needs the write to happen THEN: the save
// object in memory is already the truth, and the disk only has to catch up
// before anything could lose it. So the crossing asks for a write and the next
// quiet moment does it â€” and the moments that could lose it (the tab hidden,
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
      // language and the mute rather than in the save â€” it must survive a new
      // game, and it must not travel to a different device with one
      if (typeof m.bright === 'number') BRIGHT_SET = m.bright;
      return true;
    }
  } catch (e) {}
  return false;
}
// THE STORY VERSION. 2 was Draft 2 (new games only); 3 is Draft 2 for EVERY
// save â€” migrateStory (js/story-opening.js) brings an older save onto it once,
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
// the night the Song went out. That is why they are still themselves â€” the
// broadcast could not reach a machine that was not listening. It is also why
// they are standing there dark: nobody has charged them since.
//
// So a Power Cell is the game's real currency of progress. She starts with one.
// NULLFANG carries one. Every mini-boss the Eye made is sitting on another. The
// supply is exactly the demand â€” there is no cell to waste and none to hoard,
// which is what makes "who do I wake first" a question rather than a formality.
//
// `bag` already existed for quest fetch-items and is boolean; this is counted,
// and the inventory screen shows both.
const INV = {
  ratchetCell: { icon: 'âš¡', col: '#ffd76a' },
  batt: { icon: 'âš¡', col: '#ffd76a' },
  kit:  { icon: 'âœš', col: '#7dff9a' },
  coil: { icon: 'â—Ž', col: '#57a8ff' },
  cshard: { icon: 'â—†', col: '#dff2ff' },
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
// A PLACEMENT, NOT A SUBJECT. `ratchet` stands in two rooms â€” the waking floor
// and the camp by NULLFANG's door â€” and they are two different meetings with
// the same trader. Keying the charge on the subject alone would wake both at
// once and hand you the shop before you had earned it, so the key is the room
// as well.
//
// ...EXCEPT RATCHET, who is one machine (js/story-opening.js npcPlaced): he
// stands in his den or at the camp, never both, and one waking is his flag
// wherever he stands â€” so his key is always his home.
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
// completed â€” and it still fires: the arm goes out, the fingers open, there is
// nothing there. That is the tic, and it is not a twitch bolted on for
// flavour, it is the one thing that broke and never got repaired. His coolant
// regulator did not come back either, so he runs hot and blows it off through
// the canister rack on his back. And what he is building, endlessly, out of
// salvage that does not fit, is a replacement regulator â€” which is why he is
// always busy, always hot, never finished, and why he wants her scrap.
//
// WHY THIS IS NOT AN ATLAS ROW. Class D (ART_BIBLE Â§1) is one 6-yaw sheet and
// a breathe cycle: it can turn and it can bob, and that is the whole
// vocabulary. None of the above fits in it. So Ratchet changes class â€” he is a
// PLATE SET now, seven authored poses of one body, and the code's job is to
// choose which one and when.
//
// THE SMOKE IS CODE, DELIBERATELY. art-prompts Â§0: additive glow handed to a
// generator comes back as a beautifully lit SOLID OBJECT, because the model
// renders a thing and the compositor wanted light. So the plates were fired
// with "no smoke, no steam, no vapour" in every negative, and the vent is
// particles drawn over them â€” which also means it can react to the beat
// instead of being baked into one frame of it.
const TINKER_PLATE = {
  work1: 'ratchetWork1', work2: 'ratchetWork2', tic: 'ratchetTic',
  notice: 'ratchetNotice', talk1: 'ratchetTalk1', talk2: 'ratchetTalk2',
  vent: 'ratchetVent',
};
// how long each beat holds, in seconds. The tic is SHORT â€” a spasm the length
// of a real one â€” and the work beats are uneven so the loop does not tick like
// a metronome.
const TINKER_HOLD = {
  work1: 1.15, work2: 1.55, tic: 0.42, notice: 1.0,
  talk1: 1.6, talk2: 1.35, vent: 1.1,
};
function tinkerRig(s) {
  if (!s._tk) {
    s._tk = { pose: 'work1', t: 0.6, last: 0, tic: rnd(3, 7), vent: rnd(9, 16), blew: false,
              // the task machine â€” see tinkerTask()
              job: 'shape', jt: rnd(5, 8), ph: rnd(0, 12),
              play: 0, hold: 0, fps: 10, dir: 1 };
    // his den is the only room that plays the whole set; at the booth he is
    // standing and talking, so the three work plates are never asked for and
    // must not be fetched.
    const all = npcKey(s) === 'A0B|ratchet';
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
// asks for 0..4 â€” so column 5, the one where the body is turned away into its
// own work, has never been drawn in this game. Its own comment says so: "a
// turntable renderer that cannot be asked for a specific angle is a turntable
// renderer with a hole in it."
//
// So each of them gets a JOB in the same shape as the tinker's: a short list of
// beats, each a place to be looking and a spread of how long to look there,
// with the TURN BETWEEN THEM EASED so the turn is itself the motion. The order
// is walked with a skip, the holds are re-rolled every beat, and the arc is
// nobody's multiple of anybody else's â€” so no two of them fall into step, which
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
  // something on it. Long holds â€” she is patient in a way the others are not.
  mono:  [{ col: 2, t: [3.5, 6.5], work: 1 }, { col: 4, t: [3.0, 5.0] },
          { col: 1, t: [2.5, 4.5], work: 1 }],
  // Patch-7 at the quench: quick, fussy, always turning between the fire and
  // the bench. The shortest holds of anyone here.
  patch: [{ col: 5, t: [1.4, 2.6], work: 1 }, { col: 2, t: [0.9, 1.8] },
          { col: 4, t: [1.3, 2.4], work: 1 }, { col: 0, t: [0.8, 1.6] }],
  // the Nymph drifts. Her beats are barely a job at all â€” she turns the way
  // something growing turns, slowly and without a reason you can see.
  lumen: [{ col: 1, t: [4.0, 7.0], work: 1 }, { col: 3, t: [3.5, 6.0] },
          { col: 5, t: [3.0, 5.5], work: 1 }],
  // the Sage is the still one, and stillness has to be AUTHORED or it reads as a
  // bug. The first pass gave him two angles one step apart and he measured as
  // frozen â€” which is the difference between a person being still and a picture
  // being still. A person at rest shifts: three angles, long holds, and one of
  // them further round than the others so the shift is occasionally visible.
  sage:  [{ col: 2, t: [6.0, 10.0], work: 1 }, { col: 3, t: [5.0, 9.0] }, { col: 1, t: [4.0, 7.5] }],
  // Ratchet AT THE BOOTH â€” not in the den, where drawTinker owns him. A
  // shopkeeper turns to his stock and back to the road.
  // (owner, 2026-11-16: "his movement is looking more like a tick, like
  // someone who has ADHD. It should look more natural, standing, being elegant,
  // or being a robot or something, doing something meaningful with his stand."
  // He turned to a new angle every two or three seconds and did nothing at any
  // of them. He WORKS now â€” the hammer loop he was filmed with, a few strokes
  // at a time and a long stillness after (NPC_LOOP / NPC_WORK below) â€” and when
  // he does look round he takes his time over it.)
  // (...and between NEIGHBOURING angles only. His old beats went 0 -> 5 -> 1,
  // and on a six-angle turntable the way from 0 to 5 is through 1, 2, 3 and 4:
  // every "glance" was a whole pirouette.)
  // (...three neighbouring angles, there and back: a body that only ever shows
  // two reads as a picture being flipped â€” tests/folk.cjs wants every one of
  // them to actually turn â€” and each step is still one angle, taken slowly.)
  ratchet: [{ col: 0, t: [8.0, 13.0], work: 1 }, { col: 1, t: [4.5, 7.0] }, { col: 2, t: [4.0, 6.0] }, { col: 1, t: [4.5, 7.0] }],
  // THE CUTTER BARELY LOOKS UP. Every other body here has beats that alternate
  // work and attention; hers are almost all work, because the story is that she
  // sat down at the bottom of the world and has not moved since. The one
  // non-work beat is long and small â€” she checks the cut, not the room. She
  // also cannot hear anyone arrive, so nothing in her rhythm is a reaction to
  // company: the visitor rings a wire she can feel, and until then the saw is
  // the only thing happening.
  //
  // SHE STILL HAS TO TURN, THOUGH, and the first cut of these beats did not:
  // two of the three were the same column and the third was the only angle the
  // ATLAS ever drew, because a work beat plays the side-on strip instead. She
  // measured at 1.0 angles in tests/folk.cjs â€” the exact failure the Sage's own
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
// presentation, so it takes one from the frame â€” clamped, because a tabbed-out
// page must not hand it four seconds and spin the whole cast round.
function npcDt(s) {
  const now = performance.now() / 1000;
  const dt = s._jt ? Math.min(0.1, now - s._jt) : 0;
  s._jt = now;
  return dt;
}
// THE WORK STRIPS, fired by the art session against the Â§2v brief. Each is
// twelve frames of that machine doing its own job, and each is wired the way
// the tinker's is: a `work` beat PLAYS it, in bursts, at a tempo re-rolled per
// burst, with the phase carried across beats â€” while every other beat is the
// turntable angle. media.js's entry says "wired through NPC_LOOP in
// js/game.js", which is this; the keys landed a commit before the wiring did,
// and declared-but-never-drawn is the exact failure ART_BIBLE Â§7 exists for.
const NPC_LOOP = {
  servo: 'servoLoop', mono: 'monoLoop', patch: 'patchLoop',
  sage: 'sageLoop', lumen: 'lumenLoop',
  // KERF (Â§2aq, 2026-09-29). Eight drawn cells rather than the five filmed
  // clips' twenty-four: THE CUT is a push and a wait, and a held pause does not
  // want in-between frames â€” it wants to be held.
  kerf: 'kerfLoop',
  // RATCHET, wherever he stands outside his den: the six cells of him at work
  ratchet: 'ratchetLoop',
};
// how long a work beat plays for and how fast, per body â€” the same shape as
// the tinker's TINKER_JOB, and per-character for the same reason: the warden
// reading a console and the tinker welding do not move at one speed.
// HOW MANY CELLS EACH BODY'S STRIP ACTUALLY HOLDS.
//
// It was the literal 12 at the draw site, which was true of every strip when it
// was written and stopped being true the moment one was re-cut. The five job
// clips are 5.04 seconds at 24 fps â€” 121 filmed frames â€” and twelve of them
// were reaching the screen. Re-cut at 24, from the same clips, at no credit
// cost (owner: "maximizing frames for each move").
//
// This does NOT contradict the cadence note below. That note is right: more
// frames never stops a cycle reading as a cycle, and the fix for loopiness was
// bursts, varying tempo and holds. Frame count is the other axis entirely â€”
// whether the motion inside a burst is smooth or steps. Both were wrong; the
// cadence was fixed then, this is the other half.
//
// Ratchet's loop was cut in an earlier pass and its clip is not in the
// scratchpad any more, so he keeps his twelve until he is re-fired â€” which is
// exactly why this is a table and not a constant.
// ...and each number is what tools/framedupe.cjs measured that take to CONTAIN,
// not what was asked for. servo, sage and lumen really do hold 24 different
// pictures; patch's whole five seconds holds ten and mono's holds nine, and
// padding them to 24 put the same drawing on screen twice in a row nineteen
// times and twelve times. Those two takes need re-firing â€” they are on THE
// FIRING LIST â€” and until then they carry their real frames and nothing else.
// THE ORACLE STANDS LIKE SOMEBODY (owner, 2026-11-16, standing beside it: "the
// npc needs a lot of improvement to be like [Ratchet]"). It had two pictures:
// its filmed body â€” a CRT head over a shroud of cable, reading a tape â€” which
// drew only on a work beat while she was far away, and its row on the old
// turntable atlas, a pale wisp half her height, which drew whenever she was
// near enough to see it. So the one she met was always the wisp. Ratchet's
// answer (drawTinker) is this one's: the filmed body, everywhere it is awake,
// at a merchant's stature. `h` is the cell's drawn height in px; `read` the
// cells where the tape is in its hands; `fps` near her, and speaking.
// `sink` seats the frayed hem on the floor (the strands thin out before the cell's foot).
// PLATES OF ITS OWN (fired 2026-11-17, ART_QUEUE Â§2bv): powered down it is its
// RESTING plate â€” screen dead, shroud slack, one standby lamp â€” which IS the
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
// the same movement in the same time â€” and one with three quarters of them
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
    // what he decided to do and for how long â€” tests/folk.cjs reads the BEATS,
    // because a body holding one angle for eight seconds autocorrelates at 89%
    // by standing still, and standing still is not a loop
    j.beat = b.col + '@' + j.t.toFixed(1);
    j.beats = (j.beats || 0) + 1;
  }
  const want = list[j.i].col;
  // ease toward the beat's angle rather than snapping to it â€” the TURN is the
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
// craftsman â€” it is a spinning gear. And the fix is not more frames, because
// any fixed-rate cycle of any length eventually reads as a cycle; a 3-second
// loop is a loop you notice four seconds later instead of two.
//
// What stops reading as a loop is that a person at a bench is not performing a
// motion, they are DOING A JOB, and a job has shape:
//
//   SHAPE   he works the part â€” bursts of strokes, 2 to 5 at a time, then a
//           beat with the hammer up while he looks at what he did
//   CHECK   he folds over it and turns it in his hands (the work_2 plate, a
//           genuinely different silhouette, held â€” an ACT wants a held frame)
//   FIT     he offers it up to the rack â€” slower, fewer strokes, longer pauses
//   REJECT  it does not fit. He goes still. Then he runs hot, or he starts again
//
// ...and then he starts over, which is his whole character (Â§2t): he is building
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
//   4. PING-PONG. Some bursts run the strip forward and back â€” a stroke and a
//      return â€” which also doubles what twelve cells can say.
//   5. THE ARC IS 14-26 SECONDS and re-rolled every time, and the tic and the
//      vent interrupt it on their own unrelated timers, so the compound period
//      is not a period at all.
//
// Measured rather than asserted: tests/tinker.cjs autocorrelates the sequence of
// frames he actually draws over half a minute and fails if any lag under five
// seconds is a strong match â€” the same test grammar.cjs runs on tile repeats.
const TINKER_JOB = {
  //        how long the stage runs   fps range    burst length, in cells
  shape:  { t: [4.5, 8.0],  fps: [8, 13], run: [14, 60], hold: [0.22, 0.70] },
  fit:    { t: [2.5, 4.5],  fps: [5, 7],  run: [8, 22],  hold: [0.45, 1.10] },
  check:  { t: [1.1, 2.1] },                       // a held plate, no strip
  reject: { t: [0.5, 1.0] },                       // one frozen cell
};
// the order is fixed because a JOB has an order â€” what varies is how long each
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

// Returns true once it has drawn him â€” false means the plates are not here yet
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
  // has looked up â€” which is what makes walking into the den feel like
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
  r.t -= dt; if (!camp) r.tic -= dt;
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
    else if (working) r.pose = 'work1';   // the JOB decides what shows â€” see tinkerTask
    else r.pose = near ? 'notice' : 'talk1';             // at the booth, talk1 IS his standing idle
    r.t = TINKER_HOLD[r.pose];
  }
  // ONE SCALE FOR THE WHOLE SET (see drawSetPlate). work_1 is the reference:
  // it is sized to the room, and every other pose is registered to it by
  // silhouette area, so the crouch stays a crouch instead of being stretched
  // up to standing height and the tic does not grow an arm's worth of body.
  const bodyH = s.h * 2.6;                               // the owner's den ruling, unchanged
  const box = (typeof plateBox === 'function') && plateBox('ratchetWork1');
  const frameH = (box && box.h) ? bodyH / box.h : bodyH * 1.12;
  const cx = s.x + s.w / 2, base = s.y + s.h;
  // the plates were fired facing frame-right, which is the way he faces his
  // bench. Turning is therefore only for the talking poses.
  const face = working ? 1 : ((player && player.x + 12 < s.x) ? -1 : 1);
  // THE WORK BEATS ARE A LOOP, NOT TWO STILLS. work1 and work2 were two plates
  // held 1.15 s and 1.55 s â€” a cut every second and a bit, which is what the
  // owner read as a slide show. They are replaced by twelve frames of a clip of
  // this same body working, run at 10 fps off one clock so the phase does not
  // reset when the pose does. The other four beats keep their plates: the tic,
  // the vent, the notice and the talk are ACTS, and an act wants a held frame.
  //
  // Falls back to the stills whenever the strip has not landed, which is the
  // same deal every other sheet in this file has.
  let drew = false;
  if (working && (r.pose === 'work1' || r.pose === 'work2')) {
    // CHECK is the one stage that is a PLATE: he folds over the piece and turns
    // it, which is a different silhouette rather than a different frame of the
    // same swing, and an act wants a held frame (Â§3.3 is the same law).
    if (r.job === 'check') {
      drew = drawSetPlate(c, TINKER_PLATE.work2, cx, base, frameH, face < 0, 'ratchetWork1');
      if (drew) G.tinkerFrame = 'check';
    }
    if (!drew) {
      const cell = ((Math.floor(r.ph || 0) % 6) + 6) % 6;
      drew = drawStripCell(c, 'ratchetLoop', cell, 6, cx, base + 2, s.h * 3.3, face < 0);
      // what he actually drew, for tests/tinker.cjs â€” "it does not repeat" is
      // only a claim if the frames it draws can be read from outside
      if (drew) G.tinkerFrame = r.job + ':' + cell;
    }
  }
  if (!drew) {
    drew = drawSetPlate(c, TINKER_PLATE[r.pose], cx, base, frameH, face < 0, 'ratchetWork1');
    if (drew) G.tinkerFrame = r.pose;
  }
  if (!drew) return false;
  // THE STACK, in the frame he was just drawn at: up over the far shoulder.
  // Measured off the plate rather than guessed â€” the rack tops out at about
  // 0.72 of the drawn height and sits a fifth of it behind his centre line.
  const vx = cx - face * frameH * 0.20, vy = base - frameH * 0.72;
  if (r.pose === 'vent' && !r.blew) {
    r.blew = true;
    for (let i = 0; i < 16; i++) {
      addPart(vx + rnd(-7, 7), vy + rnd(-5, 5), rnd(-45, 45) - face * 24, rnd(-80, -30),
              rnd(0.9, 1.8), 'rgba(152,154,164,0.55)', rnd(4, 8), -20);
    }
    if (typeof sfx === 'function') sfx('vent');
  } else if (working && chance(0.10)) {
    // the idle curl: one wisp every few frames, so the rack is never quite
    // still even in the frames where his body is
    addPart(vx + rnd(-3, 3), vy, rnd(-9, 9) - face * 7, rnd(-27, -14),
            1.5, 'rgba(142,144,154,0.38)', rnd(3, 5), -13);
  }
  return true;
}
// ONE ENGINE, TWO WORLDS. The cells are a CLAWBYTE story â€” machines that were
// switched off when the broadcast went out. NOSTOS's people are people; they
// are not waiting for a battery, and gating a Greek elder behind one would be
// the theme bleed this codebase has had to fix twice already.
// HEALING IS EARNED, NOT INNATE (owner's design): Ratchet's first gift for
// the battery. NOSTOS's hero keeps it from the start â€” people are people.
// SCRAP, EXPLAINED THE FIRST TIME SHE HOLDS SOME.
//
// The tutorial said "Take the scrap / walk over it", which teaches the verb and
// not the noun â€” the owner's report, in full, was "I have no idea what the
// scrap is". A currency has to introduce itself, and the moment it can is the
// moment it is first picked up: she has the thing in hand, the number in the
// HUD has just moved, and the sentence has somewhere to point.
//
// Once per save, and never during a cutscene or a fight's own dialogue â€” the
// card takes the screen, and taking the screen mid-swing is its own bug.
function bankScrap(v) {
  G.save.scrap += v;
  if (G.save.flags.sawScrap) return;
  if (G.state !== 'PLAY' || G.dialog || G.cut || G.bossEntry || (G.boss && !G.boss.dead)) return;
  G.save.flags.sawScrap = 1;
  // ...BUT NOT IN RATCHET'S STORY (owner's order, 2026-11-14, hook review item
  // 6: fewer words after the first lessons). There her first scrap falls out of
  // the machine she has just broken on the road, the counter appears in the HUD
  // as it lands, and a minute later Ratchet names his price in it â€” the
  // currency introduces itself by being spent. The sentence stays for NOSTOS,
  // which has no such scene.
  if (typeof opOn === 'function' && opOn()) return;
  // A TOAST, NOT A CARD. The first version of this called showItem, which sets
  // G.state = 'DIALOG' â€” and a pickup happens while she is WALKING. Measured
  // on the meadow: she left A1 at 96, touched the first scrap at 323, and the
  // card took the screen with her still holding right at 340 px/s. update()
  // simulates the player only in PLAY, so she stopped there; nine harnesses
  // went red on one line, and every one of them was reporting the same thing
  // the player would have felt â€” the game stopping to talk in the middle of a
  // stride. A currency can introduce itself without taking the controls away.
  G.toast(t('i_scrap') + ' â€” ' + t('i_scraph'));
}
function healUnlocked() {
  if (typeof isHero === 'function' && isHero()) return true;
  return !!(G.save && G.save.flags && G.save.flags.heal);
}
// THE VOLT BURST IS BOUGHT, NOT INNATE (owner, 2026-09-19): "supercharge
// should be gained when the character purchases the battery pack from the
// shop â€” the first item the character purchases is what gives it the charging
// power, a means to use the shards it finds after hitting enemies... this
// would give it two things: the ability to heal using the charges, or using
// the charges to do a super attack." So the pack is ONE purchase that wires
// BOTH verbs: the same flag gates them (`flags.heal`, historical name), set
// by the first volt cell bought in updateShop and nowhere else. Before it,
// holding ATTACK is an ordinary attack: no build, no ticks, no storm.
//
// Legacy saves used tutorial completion as evidence of the purchase. Draft 2
// records the actual purchase, so skipping a lesson never grants equipment.
function burstUnlocked() {
  if (typeof isHero === 'function' && isHero()) return true;
  const f = G.save && G.save.flags;
  return !!(f && (f.heal || (!(G.save.storyVersion >= 2) && f.tut)));
}
// THE ONE MACHINE THAT WAS NEVER SWITCHED OFF.
//
// Every machine person in the Depths pulled its cell or had it pulled when the
// Song went out â€” that is why they were never infected, why they have been
// standing in the dark ever since, and why the cell economy is CLOSED: one
// start cell, one out of NULLFANG, one out of each of the Eye's constructs,
// and exactly that many dark bodies (tests/battery.cjs counts it off the world
// and refuses a surplus of more than two).
//
// Kerf is outside that arithmetic, and being outside it IS her character. Her
// receivers were stamped dead at the factory; she has never heard a sound, so
// the Song never reached her and she never had to go quiet to survive it. She
// has been awake at the bottom of the world the whole time, which is the only
// answer to "why is there a person down here" that does not need a cell
// somebody would have to carry past a guardian to reach her.
//
// It is a KEY, not a name: a body is awake because of where it stands and who
// it is, and another Kerf placed elsewhere would be a different machine.
const NPC_AWAKE = new Set(['V1B|kerf']);
function npcLive(s) {
  if (typeof isHero === 'function' && isHero()) return true;
  if (NPC_AWAKE.has(npcKey(s))) return true;
  return !!G.save.flags['on_' + npcKey(s)];
}
function npcCharge(s) {
  G.save.flags['on_' + npcKey(s)] = 1;
  persist();
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  sfx('powerUp'); sfx('chargeReady');
  G.flash = Math.max(G.flash || 0, 0.22);
  cam.shake = Math.max(cam.shake, 5);
  if (typeof padRumble === 'function') padRumble(0.6, 0.5, 260);
  burst(cx, cy, 26, '#ffd76a', 260, 0.7, 60, 3, true);
  burst(cx, cy, 14, '#ffffff', 150, 0.5, -40, 2, true);
  if (typeof roarWave === 'function') roarWave(cx, s.y + s.h, '#ffd76a');
}
// evolution fanfare: when a power milestone pushes the tier up, the character
// visibly grows and gains gear (drawn in entities.js) â€” announce it
// `extra` counts a guardian falling on this very frame (its flag lands after
// the cut); `quiet` fires the sting, the flash and the new silhouette but holds
// the card, which a purify film would otherwise be interrupted by â€” onBossDead
// shows it once the cut has handed back.
function checkEvo(extra, quiet) {
  const tv = evoTier(extra || 0);
  if (G.save.evo == null) { G.save.evo = tv; return; } // old saves: adopt silently
  if (tv > G.save.evo) {
    G.save.evo = tv;
    sfx('chargeReady');
    sfx('evoSting');   // her motif, over the fanfare - she grew
    G.flash = Math.max(G.flash, 0.35);
    G.impact = { t: 0.22, t0: 0.22, x: player.x + player.w / 2, y: player.y + player.h / 2 };
    burst(player.x + player.w / 2, player.y + player.h / 2, 30, '#ffd76a', 280, 0.8, 40, 3, true);
    burst(player.x + player.w / 2, player.y + player.h / 2, 18, '#ffffff', 160, 0.6, -60, 2, true);
    if (quiet) G.save.evoCard = tv; else showItem(t('evo' + tv), t('evo' + tv + 'd'));
  } else if (!quiet && G.save.evoCard) {
    const cv = G.save.evoCard; G.save.evoCard = 0;
    showItem(t('evo' + cv), t('evo' + cv + 'd'));
  }
}
// THE GEAR HAS A PICTURE OF ITSELF. Two cold plates were fired for the hardware
// that explains her movement â€” jetpack.png for the double jump, boots_idle.png
// for the dash â€” and both were keyed in media.js and drawn by NOTHING. They are
// not rig parts: they are the object, square-on, lit, with no exhaust and no
// motion. There is exactly one moment in the game that wants that picture, and
// it is the moment she is HANDED the thing. Until now that moment was a line of
// text. (bootsFire is the other half and is already worn â€” drawThrustBoots
// aligns it to the dash vector; this is its portrait, not its rig.)
const MOD_ART = { djump: 'jetpack', dash: 'bootsIdle' };
// The powered-down look, as ONE named string. It is a constant rather than a
// literal at the draw site because tests/battery.cjs measures it: this exact
// filter has now been got wrong twice, and a test that repeats the string in
// its own source would keep passing while the game changed underneath it.
const NPC_DARK_FILTER = 'grayscale(0.8) brightness(0.8) contrast(1.25)';
function grantMod(id) {
  G.save.abil[id] = 1;
  if (MOD_ART[id] && typeof mediaFetch === 'function') mediaFetch(MOD_ART[id], 1);
  showItem(t('m_' + id), t('m_' + id + 'd') + '  ' + t('gear_seeit').replace('%k', howToOpen('CREST', t('crest_title'))), MOD_ART[id], id);
  lessonStart(id);                                  // and then teach it
}
// THE FIRST CREST EXPLAINS ITSELF. The owner, on the crest button: "I have no
// idea what's the point of crest so far. Nobody does. So why was it created?
// How would it work? And what is the background story of it?" The system
// existed â€” sockets, seals, a shop that sells port width â€” and the story did
// not, so a player met a screen of nouns. docs/CRESTS.md is the story; the
// first seal she seats tells it, once, in the card that hands it over.
function grantCrest(id) {
  if (G.save.crests.indexOf(id) < 0) G.save.crests.push(id);
  // ...and a seal that changes how she fights says how, in plain words (C1)
  const card = loadoutTagCard(showItem(t('c_' + id), crestCardText(id)), 'crest', id);
  if (card && !(G.save.flags && G.save.flags.crestTold)) {
    if (!G.save.flags) G.save.flags = {};
    G.save.flags.crestTold = 1;
    card.lines.push(t('crest_first'), t('crest_first2'));
  }
}
// THE CARD WAITS ITS TURN (owner, 2026-10-09: nothing overlaps). It used to
// overwrite whatever dialogue was open â€” the conversation simply vanished. Now
// it queues behind anything on screen (js/overlay.js), opens in place of a menu
// it was bought from and hands back to it, and RETURNS the card object, so a
// caller that adds an onEnd or a line adds it to this card and not to whatever
// happens to be G.dialog at the time.
function showItem(name, desc, art, demo) {
  // a card that names a control names THIS player's ({CAST}, {ARM}: ctlFill)
  if (typeof ctlFill === 'function') desc = ctlFill(desc);
  const card = { name: t('got'), lines: [name + ' â€” ' + desc], i: 0, onEnd: null,
                 art: art || null, demo: demo || null, item: true };
  persist();
  const open = () => { sfx('win'); G.dialog = card; G.state = 'DIALOG'; };
  if (typeof overlayRequest !== 'function') open();
  else if (!G.dialog && typeof CARD_RETURN !== 'undefined' && CARD_RETURN[G.state]) { card.ret = G.state; open(); }
  else overlayRequest(open, 'item');
  return card;
}

// THE MARBLE CATCHES THE EYE (owner, 2026-11-27: "the marble should give a sparkle or something to
// show that it's important â€” to shine, to glow â€” to direct the player to it"). It was a grey stone in
// a grey quarry. Now light lives ON it: a soft glow that breathes inside the stone, a glint that runs
// across its face every few seconds, a twinkle where the light catches, and motes that rise off it.
// All of it is clipped to the stone's own shape (MARBLE_GLINT's layer, cut by the plate's alpha):
// nothing is drawn round it â€” no halo, no rim, no ring (the ledger) â€” so the stone shines, not the air.
// tests/marble-glint.cjs: the stone changes from a screen away; nothing changes outside it.
const MARBLE_GLINT = { period: 2.8, sweep: 0.95, band: 0.07, peak: 0.9, glow: 0.1, breathe: 0.22, res: 2,
  twinkle: [[0.34, 0.3, 0.55], [0.64, 0.5, 0.15]], motes: 2.4 };
let marbleMask = null, marbleLayer = null;
// the rectangle the plate's visible stone covers, drawn as drawPlateAnchored draws it
function marbleRect(cx, base, H) {
  const im = typeof softArt === 'function' ? softArt('rawMarble') : null, box = typeof plateBox === 'function' ? plateBox('rawMarble') : null;
  if (!im || !im.naturalWidth || !box) return null;
  const sc = H / (box.h * im.naturalHeight), dw = im.naturalWidth * sc;
  const w = box.w * dw;
  return { im, box, x: cx - w / 2, y: base - H, w, h: H };
}
function marbleGlint(c, cx, base, H) {
  const R = marbleRect(cx, base, H); if (!R) return;
  const K = MARBLE_GLINT, W = Math.max(8, Math.round(R.w * K.res)), Hh = Math.max(8, Math.round(R.h * K.res));
  // the stone's shape, once per size
  if (!marbleMask || marbleMask.width !== W || marbleMask.height !== Hh || marbleMask._im !== R.im) {
    marbleMask = marbleMask || document.createElement('canvas'); marbleMask.width = W; marbleMask.height = Hh; marbleMask._im = R.im;
    const m = marbleMask.getContext('2d'); m.clearRect(0, 0, W, Hh);
    const iw = R.im.naturalWidth, ih = R.im.naturalHeight;
    m.drawImage(R.im, R.box.x * iw, R.box.y * ih, R.box.w * iw, R.box.h * ih, 0, 0, W, Hh);
  }
  if (!marbleLayer) marbleLayer = document.createElement('canvas');
  if (marbleLayer.width !== W || marbleLayer.height !== Hh) { marbleLayer.width = W; marbleLayer.height = Hh; }
  const L = marbleLayer.getContext('2d');
  L.globalCompositeOperation = 'source-over'; L.clearRect(0, 0, W, Hh);
  const now = performance.now() / 1000;
  // the glow that breathes inside the stone, brightest where its top catches the light
  const br = 0.5 + 0.5 * Math.sin(now * Math.PI * 2 / 1.7);
  const gl = K.glow + K.breathe * br;
  const rg = L.createRadialGradient(W * 0.42, Hh * 0.36, 2, W * 0.46, Hh * 0.5, Math.max(W, Hh) * 0.62);
  rg.addColorStop(0, 'rgba(236,250,255,' + gl.toFixed(3) + ')');
  rg.addColorStop(0.55, 'rgba(190,232,255,' + (gl * 0.45).toFixed(3) + ')');
  rg.addColorStop(1, 'rgba(190,232,255,0)');
  L.fillStyle = rg; L.fillRect(0, 0, W, Hh);
  L.globalCompositeOperation = 'lighter';
  // the glint: a band of light that runs across the stone's face, top-left to bottom-right
  const ph = (now % K.period) / K.sweep;
  if (ph < 1) {
    const u = -0.25 + ph * 1.5, D = W + Hh;               // along the diagonal, from before the stone to past it
    const px = u * D * 0.5, py = u * D * 0.5, bw = K.band * D * 0.5;
    const lg = L.createLinearGradient(px - bw, py - bw, px + bw, py + bw);
    const a = K.peak * Math.sin(Math.PI * ph);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.5, 'rgba(255,255,255,' + a.toFixed(3) + ')');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    L.fillStyle = lg; L.fillRect(0, 0, W, Hh);
  }
  // the twinkles, where the light catches: a four-point star that flares and goes
  for (const [fx, fy, off] of K.twinkle) {
    const q = ((now / K.period + off) % 1) * 5;          // one flare in five of its slots
    if (q > 1) continue;
    const a = Math.sin(Math.PI * q), sz = Math.min(W, Hh) * (0.1 + 0.08 * a), x = W * fx, y = Hh * fy;
    L.fillStyle = 'rgba(255,255,255,' + (0.95 * a).toFixed(3) + ')';
    L.beginPath(); L.moveTo(x - sz, y); L.lineTo(x, y - sz * 0.09); L.lineTo(x + sz, y); L.lineTo(x, y + sz * 0.09); L.closePath(); L.fill();
    L.beginPath(); L.moveTo(x, y - sz); L.lineTo(x + sz * 0.09, y); L.lineTo(x, y + sz); L.lineTo(x - sz * 0.09, y); L.closePath(); L.fill();
    const sg = L.createRadialGradient(x, y, 0, x, y, sz * 0.45);
    sg.addColorStop(0, 'rgba(255,255,255,' + (0.8 * a).toFixed(3) + ')'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    L.fillStyle = sg; L.fillRect(x - sz, y - sz, sz * 2, sz * 2);
  }
  // all of it inside the stone, and nowhere else
  L.globalCompositeOperation = 'destination-in';
  L.drawImage(marbleMask, 0, 0);
  L.globalCompositeOperation = 'source-over';
  c.save(); c.globalCompositeOperation = 'lighter';
  c.drawImage(marbleLayer, R.x, R.y, R.w, R.h);
  c.restore();
}
// light motes rising OFF the stone (from inside its upper half, never a ring of them round it)
function marbleMotes(cx, base, H) {
  if (G.artProbe || G.state !== 'PLAY') return;
  const R = marbleRect(cx, base, H); if (!R) return;
  if (!chance(MARBLE_GLINT.motes / 60)) return;
  addPart(R.x + R.w * rnd(0.3, 0.7), R.y + R.h * rnd(0.25, 0.55), rnd(-6, 6), rnd(-34, -18), 1.4, '#e6f7ff', 1.7, -14, true);
}


// ---------- room loading ----------
// THE MARBLE STANDS ON THE GROUND SHE STANDS ON (owner, 2026-11-15: "I just
// found a marble. It's located above the ground. The ground is tilted down
// beneath it, so I can't actually stand on top of it or next to it. I'm
// standing underneath it, which is a glitch"). Measured in the quarry: the
// pillar was spawned on tile row 15 and the cave is carved a row deeper there,
// a bowl whose surface runs 498-503 â€” so the stone hung 18 to 23 px in the air
// over the hollow she walks into. The same correction the rubble pile and the
// ring gates needed: a thing that stands on the floor is seated on the
// heightfield, at the LOWEST ground under its base, sunk a little so it is in
// the ground rather than on it.
function seatPillars() {
  if (typeof groundColumnAt !== 'function' || !G.statics) return;
  for (const s of G.statics) {
    if (s.type !== 'pillar') continue;
    let low = -Infinity;
    for (const ox of [0.15, 0.5, 0.85]) { const col = groundColumnAt(s.x + s.w * ox); if (col && col.length) low = Math.max(low, Math.min.apply(null, col)); }
    if (low > -Infinity && Math.abs(low - (s.y + s.h)) < 90) { s.seat0 = s.y + s.h; s.y = low - s.h + 5; }
  }
}
function spawnStatic(type, tx, ty, extra, flagKey) {
  // npc was 32x40 â€” a head shorter than the player's own 60px plate, and the
  // owner's read of the first one he ever met was "very small, easy to miss".
  // The machine folk stand at her scale now.
  const sizes = { wick: [44, 60], nectar: [34, 40], swsmith: [56, 72], ferry: [56, 64], k2pole: [30, 30], item: [26, 26], bench: [44, 52], chest: [30, 24], mod: [24, 24], term: [26, 32], npc: [40, 56], riddle: [26, 36], secret: [24, 24], trial: [34, 44], vault: [40, 52], pillar: [46, 96] };
  const [w, h] = sizes[type];
  // `room` is stamped at spawn rather than read from G.roomId at use time,
  // because npcKey() must stay stable for a static that outlives a room change
  // (the pet follows, the reward queue drains a room late) â€” and because a key
  // that depends on when you ask it is not a key.
  const actor = { type, room: G.roomId, x: tx * TILE + (TILE - w) / 2, y: ty * TILE - h, w, h, extra, flagKey, opened: !!(flagKey && G.save.flags[flagKey]), t: rnd(0, 9) };
  if (type === 'npc') Object.assign(actor, {hp:100, hpMax:100, defense:100, attackPower:0, attackSpeed:0, friendly:true});
  G.statics.push(actor);
}
function settlePendingBossReward() {
  if (G.boss && G.boss.dead && G.boss.rewardPend) {
    G.boss.rewardPend = false; G.onBossDead(G.boss.kind);
  }
}
function loadRoom(id) {
  if(typeof ratchetReleaseFinish==='function')ratchetReleaseFinish(false);
  if (typeof purificationCancel === 'function') purificationCancel();
  infEyeClearAll();                 // no smoke follows her through a door, a respawn or a load
  // (a door's wake belongs to its room: it does not follow her out, nor does the camera's hold on it)
  if (G.ringWake) G.ringWake = null;
  if (typeof cam !== 'undefined' && cam) cam.peek = null;
  repairClose(false);
  settlePendingBossReward();
  if (typeof npcVoxStopAll === 'function') npcVoxStopAll();   // voices stay in their rooms
  // A ROOM CROSSING EATS A STILL-HELD "UP". Touch's stick and a gamepad's
  // button/axis both derive their edge from ONE poll of "was this already
  // down" (touch.js tSetK checks keys[code]; pollGamepad checks GP_PREV) â€”
  // so a player who never lets the stick re-centre between walking INTO a
  // booth and walking back OUT of it gets exactly one edge, spent entering,
  // and pressing UP at the very same door a moment later does nothing: not
  // because the door is broken, but because the game still thinks that
  // thumb never came up. Reported 2026-09-12 ("when I get out of shop I
  // can't get back in, pressing up doesn't work") on a phone, where holding
  // a direction through a whole walk is the ordinary way to move, not an
  // edge case. Keyboard does not need this: engine.js's keydown handler
  // filters e.repeat, so a real key release always sits between two presses
  // there. Clearing the two continuously-DERIVED tracking values forces the
  // very next poll of each to read the current physical state as fresh,
  // without asking the player to actually let go first.
  keys.VU = 0; GP_PREV.GP_U = false;
  G.roomId = id; G.roomDef = ROOMS[id]; G.grid = buildRoom(id);
  surfCurve = null; surfRoom = null;   // the surface curve belongs to the room
  // re-aim the prefetcher: the art for the rooms she can now REACH
  if (typeof preloadRoom === 'function') { try { preloadRoom(id); } catch (e) {} }
  if (typeof k2RoomLoaded === 'function') k2RoomLoaded(id);   // the swamp's raft and its insects (conduits-road.js)
  if (typeof swRoomLoaded === 'function') swRoomLoaded(id);   // the sewer's lift and its air (sewer.js)
  G.enemies = []; G.projs = []; G.pickups = []; G.statics = []; G.boss = null; G.crescents = [];
  // a called wolf comes through with her (js/packcall.js packCarryOut: what is left of its stay is
  // held until the crossing has placed her, then packCarryArm brings it in beside her) â€” and a ridden
  // Alpha simply goes where she does (js/wolfmount.js)
  if (!(G.mount && G.mount.w && G.mount.w === G.packWolf)) {
    if (typeof packCarryOut === 'function') packCarryOut(); else G.packCarry = null;
    G.packWolf = null; G.mount = null;
  }
  G.boomer = null;   // a thrown blade never crosses a room line â€” it is back in her paw
  // An attack belongs to the room where it began. Do not carry a damaging
  // hurricane, buffered strike or half-charged release through a doorway.
  if (typeof player !== 'undefined' && player) {
    player.swirlT = 0; player.swirlTick = 0; player.chargeT = 0;
    player.chargeVoxed = false; player.swing = null; player.swingVis = null;
    player.atkBuf = 0;
    if (typeof hzdRelease === 'function') hzdRelease(0.025);
  }
  G.wrecks = []; G.recharge = null; G.plats = []; G.saws = []; G.pools = []; G.x1Bridge = false; G.x1T = 0;
  ceilReset();                       // the roof of the last room does not follow you
  fringeMark();                      // and neither does what grew on its edges
  // a scripted finishing blow belongs to the room it was swung in; carrying one
  // across a door would leave her driven by a boss that no longer exists
  G.finish = null; G.offer = null; G.forkBoss = null;
  // stream the room's guardian the moment the room exists, so its body is ready
  // long before it stirs â€” the silhouette is a safety net, not a plan
  setTimeout(() => {
    if (G.boss && typeof BOSS_ART !== 'undefined' && BOSS_ART[G.boss.kind]
        && typeof mediaFetch === 'function') mediaFetch(BOSS_ART[G.boss.kind]);
    // ...and the lion's filmed moves, so the first swipe is the take and not
    // the rig popping into the take a second later
    if (G.boss && G.boss.kind === 'glitch' && typeof BEAST_STRIPS !== 'undefined'
        && typeof mediaFetch === 'function') for (const k of BEAST_STRIPS) mediaFetch(k);
    // ...and his voice: the recorded lion is asked for with his art, so the first roar of the
    // fight is the real one and not the stand-in a not-yet-loaded sound falls back to
    if (G.boss && G.boss.kind === 'glitch' && typeof NF_LION !== 'undefined' && typeof mediaAudio === 'function')
      for (const bank of Object.values(NF_LION)) for (const k of bank) mediaAudio(k);
  }, 0);
  parts.length = 0;
  const def = ROOMS[id];
  // a save that already holds the marble met a quarry GRAVEHORN had left
  if (typeof ghMigrate === 'function') ghMigrate(G.save);
  def.ents.forEach((d, i) => {
    let [kind, tx, ty, extra, cond] = d;
    // a retired entity: its slot is kept because the ORDER of a room's entities
    // is a save key (world.js, SAVE POINTS ARE FOR CRITICAL PLACES)
    if (kind === 'gone') return;
    // The first target is an automatic scrap-yard defence, not a person.
    if (!isHero() && G.save.storyVersion >= 2 && id === 'A0' && kind === 'crawler') kind = 'turret';
    if (cond && !G.save.flags[cond]) return;
    // one Ratchet: he stands in his den until the blade is forged, then at the camp
    if (kind === 'npc' && typeof npcPlaced === 'function' && !npcPlaced(id, extra)) return;
    if (EKIND[kind]) {
      const k = EKIND[kind];
      const storyKey = !isHero() && G.save.storyVersion >= 2 ? id + ':' + i + ':' + kind : null;
      const rescueState = storyKey && G.save.rescues && G.save.rescues[storyKey];
      // THE BRAID decides who is even here. A kingdom you have cured wakes fewer
      // machines and wakes some of them calm; a HOLLOW world barely wakes at all.
      const U = typeof universe === 'function' ? universe() : null;
      if (U) {
        const zi = U.inf[def.zone] != null ? U.inf[def.zone] : 1;
        // Infection feeds the population, but only somewhat â€” a cured kingdom
        // should read as PEACEFUL, not as empty. Most of what survives mercy is
        // still there; it has simply stopped wanting to kill her.
        const keep = clamp((0.66 + zi * 0.34) * U.foeK, 0.2, 1.6);
        // a SAGE is never culled by the Braid â€” it is a story, not population
        if (!rescueState && kind !== 'sage' && keep < 1 && ((i * 2654435761) % 1000) / 1000 > keep) return;
      }
      const en = !isHero() && G.save.storyVersion >= 2 && id === 'A0' && kind === 'turret'
        ? new YardWinch(tx * TILE + (TILE - k.w) / 2, ty * TILE - k.h)
        : new Enemy(kind, tx * TILE + (TILE - k.w) / 2, ty * TILE - k.h);
      if (kind === 'turret' && typeof mountTurret === 'function') mountTurret(en);
      en.actorRole = STORY_ACTOR_ROLES[kind]; en.storyKey = storyKey;
      if (rescueState === 'disabled') { en.disabled = true; en.hp = 1; }
      if (rescueState === 'rescued') { en.rescued = true; en.calm = true; en.hypnoT = 1e9; }
      // a purified sage STAYS purified: the tame is a save fact, re-applied
      // at spawn, so leaving the chamber never re-infects it
      if (kind === 'sage' && G.save.flags['sageTame_' + id]) { en.tame = 1; en.calm = true; en.pureM = 1; }
      // ...and so does the quiet it promised. "I will keep this end quiet" was a
      // line with nothing behind it: the tunnel she walked back out through was
      // as hostile as the one she walked in through, which is the audit's note
      // against comic page 26. A purified sage's own network wakes calm â€” they
      // potter, their sensors burn cyan, and they will not touch her. Re-applied
      // at spawn from the save fact, exactly like the sage's own tame, so it
      // survives leaving the cave and loading it again a week later.
      if (kind !== 'sage' && typeof sageQuietHere === 'function' && sageQuietHere(id)) {
        en.calm = true; en.hypnoT = 1e9;
        // ...and the ones that were people wear the cure's circle: freed, not
        // merely quiet, and no stray swing can undo that (storyProtected)
        if (en.actorRole === 'infected-person') { en.rescued = true; en.disabled = false; }
      }
      if (U) {
        const zi = U.inf[def.zone] != null ? U.inf[def.zone] : 1;
        en.spd *= U.spdK * (0.82 + zi * 0.32);
        // CURED GROUND. Below a quarter infection the machines start coming back
        // to themselves: they wake calm, wander, and will not hurt her. This is
        // the reward for mercy that the player can actually see.
        const calmC = clamp((0.28 - zi) * 2.4 + U.calmK, 0, 0.9);
        if (calmC > 0 && ((i * 40503 + 17) % 1000) / 1000 < calmC) { en.calm = true; en.hypnoT = 1e9; }
      }
      G.enemies.push(en);
    } else if (kind === 'scrap') {
      const fk = 'sc_' + id + '_' + i;
      if (!G.save.flags[fk]) {
        const uL = typeof universe === 'function' ? universe().lootK : 1;
        const s = new Scrap(tx * TILE + 10, ty * TILE - 20, Math.round((extra || 10) * uL));
        s.vx = 0; s.vy = 0; s.flagKey = fk;
        G.pickups.push(s);
      }
    } else if (kind === 'plat') {
      G.plats.push(new MovingPlat(tx, ty, extra));
    } else if (kind === 'saw') {
      // the same call the rail grinders make: the hero's world runs on stone
      // and rope, and a powered blade on a rail does not belong in it
      if (!(typeof isHero === 'function' && isHero())) G.saws.push(new SawRig(tx, ty, extra));
    } else if (kind === 'boss') {
      // TALONHOST IS NOT HOME until she can throw (js/conduits-road.js): the
      // eagle's hall in the Conduits stands empty on the way to the vault
      if (typeof k2BossAway === 'function' && k2BossAway(extra)) return;
      if (!G.save.flags['boss' + extra.charAt(0).toUpperCase() + extra.slice(1)])
        G.boss = new Boss(extra, tx * TILE, ty * TILE);
    } else if (kind === 'chest') {
      spawnStatic('chest', tx, ty, extra, 'ch_' + id + '_' + i);
    } else if (kind === 'mod') {
      if (!G.save.abil[extra]) spawnStatic('mod', tx, ty, extra);
    } else if (kind === 'item') {
      // an errand's object. It exists in exactly one place in the world, and
      // once it is in the bag it does not come back.
      // ...and only while an errand is waiting for it (questItemLive)
      if (typeof questItemLive === 'function' ? questItemLive(extra) : !(G.save.bag && G.save.bag[extra]))
        spawnStatic('item', tx, ty, extra, null);
    } else if (kind === 'riddle') {
      spawnStatic('riddle', tx, ty, extra, nodeKey(extra));
    } else if (kind === 'secret') {
      // (the Foundry's hidden seal belongs to the hero's road; in the robot
      // world the Conduits' own fights carry all three â€” js/conduits-road.js)
      if (extra === 'sigil3' && !isHero()) return;
      if (!(extra === 'connector' && isHero()) && !G.save.flags['sr_' + extra]) spawnStatic('secret', tx, ty, extra);
    } else if (kind === 'pillar') {
      // the crystal pillar is quarried once per save â€” the shard in the bag
      // IS the pillar now, and a pillar that regrew would un-tell the story
      if (!G.save.flags['pl_' + (extra || 'cshard')]) spawnStatic('pillar', tx, ty, extra || 'cshard');
    } else {
      if (kind === 'k2pole' && typeof k2PoleLive === 'function' && !k2PoleLive()) return;
      spawnStatic(kind, tx, ty, extra, kind === 'term' ? null : null);
    }
  });
  // THE FIRST THING SHE FIGHTS (TUT_STEPS 'claw'): one small empty construct on
  // the road between the jump and the gates â€” a slag mite, the little half a
  // blob bursts into, which is the smallest hostile body the game has art for.
  // Not a person (STORY_ACTOR_ROLES: an empty construct, so it breaks and stays
  // broken and nothing waits to be cleansed), two swipes of hp, and it does not
  // drip: it crawls at her and it stings, which is all a first enemy should
  // know how to do. Once per save (flags.firstKill), and only in Ratchet's
  // story â€” the hero's world wakes differently.
  if (id === 'W2' && typeof opOn === 'function' && opOn() && !G.save.flags.firstKill
      && !G.save.flags.gateOpened && !G.save.flags.ratchetRepaired && !G.save.flags.tut) {
    // ON LEVEL GROUND (owner, 2026-11-15: "the enemy is set up on the top of a
    // hill, which is a very bad location to start with"). It stood at tile 23,
    // which is the far slope of the mound the jump lesson climbs â€” her first
    // fight was a small body above or below her on a ramp (the floor 40 px
    // either side of it was 35 px off its feet). The road past that mound
    // rolls the whole way to the gates; its one level stretch is the low
    // terrace at x 928-1040 â€” 110 px of floor that varies by 3 px â€” so that is
    // where it waits, in the middle, and it is LEASHED there (tutStep): it
    // shuffles at her and never leaves the flat. She walks up to it and fights
    // it standing on the same level it is.
    const m = new Enemy('blob', 30 * TILE + 14, (def.h - 2) * TILE - 16);
    m.w = 20; m.h = 15; m.hp = 12; m.mini = true; m.firstFoe = true;
    m.homeX = m.x;
    m.dir = -1; m.dripT = 1e9;               // it never pools the floor
    m.moves = []; m.traits = [];
    m.actorRole = 'empty-construct';
    G.enemies.push(m);
  }
  // THE MACHINE FOLK STAND ON THE GROUND SHE STANDS ON. A static is placed on
  // the tile grid, but the floor she walks is the heightfield (groundColumnAt),
  // which rides up to a couple of dozen px above the grid in the meadow â€” so
  // Old Servo's treads were buried 18 px under the grass she stood on beside
  // him. Lift each person onto the curve where it has added material over the
  // very floor they were placed on; never down, and never onto a ledge.
  for (const s of G.statics) {
    if (s.type !== 'npc') continue;
    const gc = groundColumnAt(s.x + s.w / 2);
    if (gc && Math.abs(gc[1] - (s.y + s.h)) < 1 && gc[0] < gc[1] && gc[1] - gc[0] <= 28) s.y -= gc[1] - gc[0];
  }
  // the freed guardians stay home: every purified boss lives on in its
  // old arena as her pet, forever
  const PET_HOMES = { A4: ['glitch', 20], B4: ['brood', 15], C3: ['atlas', 15], D3: ['zero', 15], X1: ['prism', 20],
                      A10: ['alpha', 20] };
  const ph2 = PET_HOMES[id];
  if (ph2 && G.save.flags['boss' + ph2[0].charAt(0).toUpperCase() + ph2[0].slice(1)] && !G.boss
      && !(G.save.flags.killed && G.save.flags.killed[ph2[0]])) {
    const pb = new Boss(ph2[0], ph2[1] * TILE, 15 * TILE);
    pb.dead = true; pb.purified = true; pb.pureT = 5;
    pb.deathFxT = 0; pb.deathFinale = true; pb.rewardPend = false; pb.hp = 0;
    pb.st = ph2[0] === 'brood' ? 'restlow' : ph2[0] === 'prism' ? 'dorm' : 'idle';
    if (ph2[0] === 'brood') pb.y = 15 * TILE - pb.h + 4;
    G.boss = pb;
  }
  if (G.save.pouch && G.save.pouch.room === id) {
    const p = new Pouch(G.save.pouch.x, G.save.pouch.y, G.save.pouch.amount);
    G.pickups.push(p);
  }
  // THE GRINDERS. Every horizontal run of hazard rail long enough to patrol
  // gets a wheel. The Foundry is the exception: down there the hazard is not a
  // machine at all, it is the melt, and nothing rolls on it.
  // NOT cleared here: the list already holds any rig this room placed by hand,
  // and clearing it after the entity pass is what silently deleted them.
  if (typeof SawWheel === 'function' && def.zone !== 'C' && !(typeof isHero === 'function' && isHero())) {
    const gg = G.grid;
    for (let ty = 0; ty < gg.length; ty++) {
      let run = -1;
      for (let tx = 0; tx <= gg[0].length; tx++) {
        const isH = tx < gg[0].length && tileAt(tx, ty) === '^';
        if (isH && run < 0) run = tx;
        else if (!isH && run >= 0) {
          if (tx - run >= 3) G.saws.push(new SawWheel(run * TILE, tx * TILE, ty));
          run = -1;
        }
      }
    }
  }
  if (typeof purifyPreloadNear === 'function') purifyPreloadNear(id);
  // the kingdom's own flora, fetched on arrival rather than at boot â€” twelve
  // plates nobody in zone A will ever look at is twelve plates a phone should
  // not be downloading to get to the first room
  if (typeof floraPreload === 'function') floraPreload(ROOMS[id] && ROOMS[id].zone);
  if (typeof beastPreload === 'function') beastPreload(ROOMS[id] && ROOMS[id].zone, ROOMS[id]);
  // the machine lets go of her the first time she stands in the room it kept
  // her in, and never again
  if (id === 'W1' && typeof wakeStart === 'function') wakeStart();
  if (player) player.oathUsed = false;      // the lion owes her once per room
  G.save.visited[id] = 1;
  if (typeof questVisit === 'function') questVisit(id);
  rubbleInit();          // the buried mouth, if this room has one
  ringGateWant();        // ...and the ring at every door this room has, built yet or not
  seatPillars();         // ...and the marble on the ground under it, not on its tile row
  // THE BAKED FLOOR COMES FROM THE ROOM'S OWN CACHE. Rebuilding it on every
  // crossing â€” even into the room she just left â€” was most of the hitch at a
  // doorway (see TILE CACHE below); a room baked ahead of her arrives baked.
  tileUse(id);
  G.vlink = vlinkFor(id);  // the rooms directly above and below, as solid ground
  G.climb = null;          // a ledge arc belongs to the room it was planned in
  // ---- WALKING INTO A GUARDIAN'S CHAMBER --------------------------------
  // It used to be a doorway like any other: full brightness, the kingdom's
  // theme still playing, and a boss-sized shape asleep in the corner. The room
  // is held DARK for a beat and brought up â€” she is standing in a chamber where
  // something has been sleeping, and the light finds it â€” while the theme
  // cross-fades underneath. Her controls are hers again the moment the lights
  // are up; the hold is short enough to read as staging, not as a cutscene.
  G.bossEntry = null; G.ghHold = null; G.ghCard = null;
  if (G.boss && !G.boss.dead && G.boss.st === 'dorm') {
    G.bossEntry = { t: 0, dur: 2.3 };
    setMusic('boss_' + G.boss.kind);
  } else {
    setMusic(def.mus || def.zone);
  }
  // named for the kingdom the room lies in, not its palette (world.js zoneLabelKey)
  { const zk = typeof zoneLabelKey === 'function' ? zoneLabelKey(id) : 'z_' + def.zone;
    if (zk !== G.lastZone) { G.zoneToast = { text: t(zk), t: 2.6 }; G.lastZone = zk; } }
  cam.x = 0; cam.y = 0; cam.room = null; cam.extUp = 0; cam.extDn = 0; cam.soft = 0;
  persistSoon();           // the next quiet moment writes it; see persistSoon
}
// ---------------------------------------------------------------------------
// WHAT THE POINTS ARE FOR. IQ is earned in the Trials and spent on skills, and
// nothing in the game ever said so â€” a player could finish every trial, watch a
// number climb, and never learn it buys anything. The moment they can actually
// afford something, they are told once, by name: what is affordable, and which
// button opens the place to spend it. Once per skill, so it is a nudge and not
// a nag.
// ---------------------------------------------------------------------------
// The cheapest thing she could learn RIGHT NOW, or null. One answer, read by
// the one-off toast and by the standing HUD prompt, so the two can never
// disagree about whether there is anything to spend on.
function skillAffordable() {
  if (!G.save || typeof SKILLS === 'undefined') return null;
  const own = G.save.skills || [];
  const unlocked = own.length;
  let best = null;
  for (const sk of skillPool()) {
    if (own.indexOf(sk.id) >= 0) continue;
    if (typeof skillOpen === 'function' && !skillOpen(sk.id)) continue;
    if ((G.save.iq || 0) < sk.cost) continue;
    if (!best || sk.cost < best.cost) best = sk;
  }
  return best;
}
// The cheapest thing she is SAVING for â€” reachable in the tree, not yet
// affordable. The standing prompt shows its price, so the counter has a target
// instead of being a number that goes up.
function skillNext() {
  if (!G.save || typeof SKILLS === 'undefined') return null;
  const own = G.save.skills || [], unlocked = own.length;
  let best = null;
  for (const sk of skillPool()) {
    if (own.indexOf(sk.id) >= 0) continue;
    if (typeof skillOpen === 'function' && !skillOpen(sk.id)) continue;
    if (!best || sk.cost < best.cost) best = sk;
  }
  return best;
}
function iqNudge() {
  const best = skillAffordable();
  if (!best) return;
  // the opening teaches one thing at a time, and SKILLS is not one of them:
  // the nudge waits until the walk is behind her (js/opening.js sends it)
  if (G.tut && G.save && G.save.flags && !G.save.flags.tut) { G.iqNudgeLater = 1; return; }
  G.save.iqTold = G.save.iqTold || {};
  if (G.save.iqTold[best.id]) return;
  G.save.iqTold[best.id] = 1;
  // "open SKILLS" is not an instruction, it is a noun. Say the button AND the
  // door â€” the bare key on its own was the reported failure.
  G.toast(t('tt_iq_ready').replace('%s', howToOpenNamed('SKILL', t('pm_skills')))
    + ': ' + t('sk_' + best.id));
  sfx('chargeReady');
}
function applyTheme() {
  PAL = (typeof THEMES !== 'undefined' && THEMES[themeId()].pal) || PAL_ROBO;
  for (const k in miniCache) delete miniCache[k];
  for (const k in bgTintCache) delete bgTintCache[k];
  for (const k in silCache) delete silCache[k];
  tileDirty = true;
}
function startGame(save) {
  if(typeof ratchetReleaseFinish==='function')ratchetReleaseFinish(false);
  repairClose(false);
  // A run's pending reward belongs to THAT save, never the next one. Keep
  // same-object resumes legitimate; menu Quit settles before its saved copy
  // is reloaded. Ordinary room changes retain loadRoom's reward safety net.
  if (save === G.save) settlePendingBossReward();
  G.boss = null;
  // Reset before loadRoom so its NEW arrival wake/tutorial is not erased.
  // Previously a paused reward's impact panel and dash lesson followed a
  // restart into the cradle, even though the new cat owned no dash.
  G.impact = null; G.flash = 0; G.hitStop = 0; G.rings = []; if (typeof clearBossVfx === 'function') clearBossVfx();
  if (typeof FXGL !== 'undefined') FXGL.list.length = 0;
  G.lesson = null; G.armLesson = null; G.brDelta = null; G.elemPop = null; G.songWave = null;
  G.dialog = null; G.toasts = []; G.zoneToast = null; G.lastZone = ''; G.menuMsg = null; G.sceneCaps = null;
  if (typeof overlayClear === 'function') overlayClear();
  G.tut = null; G.wake = null; G.meet = null; G.break = null; G.trans = null; G.gateWalk = null;
  G.coreFlash = null; G.coresFullT = 0; G.bolt = null;
  cam.shake = 0;
  migrateWeapons(save);
  if (typeof migrateSkills === 'function') migrateSkills(save);
  if (typeof questMigrate === 'function') questMigrate(save);   // MIS-01: the survey errand's old visit residue
  save.iq = save.iq || 0; save.skills = save.skills || []; save.relics = save.relics || [];
  G.save = save;
  if (typeof qualRestore === 'function') qualRestore();  // the player's own call outranks the guess
  applyTheme();
  if (typeof bossOrderApply === 'function') bossOrderApply();     // the world's own sage order (types.js)
  if (typeof k2Migrate === 'function') k2Migrate(save);           // the Conduits' new road (conduits-road.js)
  if (typeof sewerApply === 'function') sewerApply(save);         // UNDERTOW's caves are a sewer in this world (sewer.js)
  // no saved bench may stand inside a place the story has not opened yet
  // (js/progress.js) â€” a hand-edited or pre-gate save wakes at the camp
  if (typeof progressBenchGuard === 'function') progressBenchGuard(save);
  loadRoom(save.bench.room);
  G.packCarry = null;                // a load is not a crossing: no wolf comes with her
  player = new Player(save.bench.x, save.bench.y);
  player.cores = player.maxCores(); player.volts = 33;
  updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
  // No card, no crawl. The film has just told this story; repeating it in text
  // is asking the player to read the thing they were watching a second ago.
  G.state = 'PLAY';
}
function respawn() {
  if (G.save.diff === 2 && G.save.lives >= 9) { G.state = 'GAMEOVER'; return; }
  if (typeof progressBenchGuard === 'function') progressBenchGuard(G.save);
  loadRoom(G.save.bench.room);
  G.packCarry = null;                // nor is waking at the bench
  player = new Player(G.save.bench.x, G.save.bench.y);
  player.cores = player.maxCores(); player.volts = 33;
  updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
  // SHE COMES BACK SAD, and only if she actually lost something. Waking at the
  // bench with your scrap lying somewhere else in the world is the one moment
  // the game is unkind to her, so it is the one moment her eyes are â€” for two
  // seconds, then she is herself again. Without the pouch test she would mope
  // after a death that cost her nothing, which is sulking, not grief.
  if (G.save.pouch && player.moodSet) player.moodSet('sad', 2.0);
  if (G.save.pouch) G.toast(t('pouch') + '  (' + t(typeof zoneLabelKey === 'function' ? zoneLabelKey(G.save.pouch.room) : 'z_' + ROOMS[G.save.pouch.room].zone) + ')');
  G.state = 'PLAY';
}
function bossActive() { return G.boss && !G.boss.dead && G.boss.st !== 'dorm' && !G.boss.meet; }
// THE NAME OVER THE BAR. The six guardians have a `b_<kind>` line; the Alpha
// and the Eye's five constructs never did, and t() hands back the key when it
// has nothing â€” so the bar over the Alpha read "b_alpha" and the one over the
// chime read "b_chime". Found by tools/castreel.cjs, the first time every boss
// was filmed in one sitting. The Alpha has its own name line; a construct's
// name is the head of its meeting toast ("CHIME â€” it is singing at you").
// the agent she is fighting in this chamber, if any: hostile, not yet purified (game.js drawHUD)
function hudAgent() {
  for (const e of G.enemies || []) {
    if (!e || e.kind !== 'sage' || e.dead || e.tame || e.calm || e.disabled || e.friendly || e.rescued || !e.hpMax0) continue;
    if (e.purified || e.meet) continue;
    return e;
  }
  return null;
}
// its name: the head of its chamber's title ("TALLYMAN â€” THE FIRST FRAGMENT: THE MAP")
function agentBarName() {
  const k = 'sg_t_' + G.roomId, s = t(k);
  return s !== k ? s.split(' â€” ')[0] : '';
}
function bossBarName(b) {
  const k = 'b_' + b.kind, s = t(k);
  if (s !== k) return s;
  if (b.kind === 'alpha') return t('alpha_name');
  const mk = 'mini_' + b.kind, m = t(mk);
  return m !== mk ? m.split(' â€” ')[0] : b.kind.toUpperCase();
}

// A CANNON IS BOLTED TO SOMETHING (owner, 2026-11-14: "a floating canon that
// does not make any sense"). A turret has no gravity â€” it fires from where the
// room list put it â€” so one authored a row or two off its ledge, or over open
// air, hangs there for the rest of the game. Six did (A6, B7, C5, C6, D5, E5).
// At spawn, a turret with nothing solid under its feet is moved to the nearest
// surface that could carry it: a solid tile with open air above it (never a
// hazard rail), within eight columns, dropping preferred over climbing so it
// lands on the ledge it was written above rather than the one over its head.
// A turret already standing on something is not touched.
function mountTurret(en) {
  if (!G.grid || !en) return;
  const sol = (tx, ty) => { const ch = tileAt(tx, ty); return ch === '#' || ch === '=' || ch === 'B'; };
  const H = G.grid.length, W = G.grid[0].length;
  const tx0 = Math.floor((en.x + en.w / 2) / TILE), ty0 = Math.round((en.y + en.h) / TILE);
  if (sol(tx0, ty0)) return;
  let best = null, bd = 1e9;
  for (let dx = -8; dx <= 8; dx++) {
    const tx = tx0 + dx;
    if (tx < 1 || tx >= W - 1) continue;
    for (let ty = 1; ty < H; ty++) {
      if (!sol(tx, ty)) continue;
      const up = tileAt(tx, ty - 1);
      if (up === '#' || up === '=' || up === 'B' || up === '^') continue;   // buried, or a trap's own bed
      const dy = ty - ty0;
      const d = Math.abs(dx) + (dy >= 0 ? dy * 0.6 : -dy * 1.4);
      if (d < bd) { bd = d; best = { tx, ty }; }
    }
  }
  if (!best) return;
  en.x = best.tx * TILE + (TILE - en.w) / 2;
  en.y = best.ty * TILE - en.h;
}
// ---------------------------------------------------------------------------
// THE FIRST MEETING (.claude/skills/underdog-arc Â§2.1): early in the Meadows
// she meets the thing she will have to come back for, and it is not a fight â€”
// A4 is the rematch. It costs one room and one flag.
//
// THE FIRST MEETING, IN THE OWNER'S ORDER (2026-11-30: "It should, whenever he
// appears, it should be the moment I enter the room, he appears. He roars, he
// jumps back. Not when I reach the point where he lands ... jumping backward
// instead of an actual retreat jump ... show it once it appears and roars.
// Shows the comic and then he retreats. That's the proper order.")
//
// It used to wait for her centre to pass tile 60 â€” the crest of the mound â€”
// and drop him just ahead of her there, so it happened "whenever I reach the
// hill". Now it is the room: the first frame she has A2 to herself (the
// crossing finished, nothing else on), he comes down AT ONCE, in view, on the
// side of her that is deeper into the room, and:
//   fall    he drops onto the ground there, facing her
//   settle  a beat of looking at her
//   roar    the inhale, then the roar that holds her (playerAwe â€” no white-out)
//   comic   the 'meet' pages, right after the roar (js/panels.js; the world waits)
//   turn    he turns AWAY from her on the filmed lion turn (faceVis on his own
//           clock, never a one-frame flip)
//   coil    crouched facing away
//   leave   and springs away the way he faces, off the far side; landed, he
//           runs on. His body faces where it goes the whole way out.
// No swipe, no walk-up, no throw: nothing in it touches her (Player.hurt
// refuses a blow while G.meet stands). nfMeet is set as it begins.
// ---------------------------------------------------------------------------
const MEET_ROOM = 'A2';
const MEET = {
  gap: 7 * TILE,       // his centre from hers: the frame holds both, he is not on top of her
  edge: 220,           // never nearer a wall than this
  turnRate: 3.85,      // faceVis per second: Boss.update's own rate for NULLFANG's filmed turn (0.52 s)
  turnWait: 1.5,       // at most this long standing for the turn's take to arrive
  coil: 0.45,          // the crouch before the spring
  leapVX: 1000, leapVY: -640, leapG: 900,
  run: 640,            // landed, he runs on out
  maxLeave: 4,
};
function meetCheck() {
  if (G.meet || G.roomId !== MEET_ROOM || !G.save || G.save.flags.nfMeet) return;
  if (G.state !== 'PLAY' || !player || player.dead) return;
  // WITH CONTROL: the crossing over, nothing else staged or on the screen
  if (G.trans || G.cut || G.dialog || G.gateWalk || G.bossEntry || G.wake || G.break || G.boss) return;
  if (typeof panelsCovering === 'function' && panelsCovering()) return;
  const W = G.roomDef.w * TILE, pcx = player.x + player.w / 2;
  // deeper into the room than she is: whichever way she came in
  const side = pcx < W / 2 ? 1 : -1;
  const gx = clamp(pcx + side * MEET.gap, MEET.edge, W - MEET.edge);
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(gx) : null;
  const floor = gc && gc.length ? Math.min.apply(null, gc) : (G.roomDef.h - 2) * TILE;
  // he comes in from just over the top of the frame, so he is in it at once
  const z = cam.zoom || 1, viewTop = cam.y + 270 * (1 - 1 / z);
  const feet0 = clamp(viewTop - 6, -60, floor - 200);
  const b = new Boss('glitch', gx, feet0);      // x is the centre, y the feet
  b.meet = true; b.st = 'pounce'; b.vx = 0; b.vy = 520; b.t = 9;
  b.face = b.faceVis = pcx < b.cx() ? -1 : 1;
  b.leapT0 = b.anim; b.leapDuration = 0.5;
  G.boss = b;
  G.meet = { t: 0, ph: 'fall', interactive: false, dir: 0 };
  G.save.flags.nfMeet = 1;                    // set as it begins: a reload mid-beat never replays it
  // ...and the hub's floor stops being rock: the hatch, its fracture and its
  // light exist from this moment (pgHubSealed), so the tile layer and the
  // ground curve are re-read
  tileDirty = true; if (typeof surfRoom !== 'undefined') surfRoom = null;
  if (typeof brMark === 'function') brMark('meet', G.roomId);
  if (typeof filmSee === 'function' && PURIFY_VID.meet) filmSee('meet');
  // his takes (the turn and the spring above all) and the pages, asked for now
  if (typeof mediaFetch === 'function' && typeof BEAST_STRIPS !== 'undefined') for (const k of BEAST_STRIPS) mediaFetch(k, true);
  if (typeof panelsSeq === 'function' && panelsSeq('meet')) panelsLoad(panelsSeq('meet'));
  persist();
  // THE SCORE PLAYS UNDER HIS ROAR (owner, 2026-11-30: "keep the music playing under the roar"): the room's
  // music is not stopped for the meeting; he is heard over it (ledger: the score never dies)
  player.vx = 0;
}
// the ground under his centre, or the room's floor
function meetGround(b) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(b.cx()) : null;
  return gc && gc.length ? Math.min.apply(null, gc) : (G.roomDef.h - 2) * TILE;
}
// the comic, or straight on when it has been seen (or this world has none)
function meetComic(M) {
  M.ph = 'comic'; M.t = 0;
  const go = () => { if (G.meet === M && M.ph === 'comic') { M.ph = 'turn'; M.t = 0; } };
  const S = typeof panelsState === 'function' ? panelsState() : null;
  const can = S && !(typeof isHero === 'function' && isHero()) && panelsSeq('meet') && !S.seen.meet && !S.past.meet;
  if (!(can && panelsStart('meet', { then: go }))) go();
}
function meetStep(dt) {
  const M = G.meet, b = G.boss;
  if (!M || !b || !b.meet) { G.meet = null; return; }
  beastMotionBegin(b);
  M.t += dt;
  const pcx = player.x + player.w / 2;
  const W = G.roomDef.w * TILE;
  const dust = (n, spread) => { for (let i = 0; i < n; i++)
    addPart(b.cx() + rnd(-spread, spread), b.y + b.h - 4, rnd(-180, 180), rnd(-200, -50), 0.45, '#b9a888', 3, 300, true); };
  const stand = () => { b.y = meetGround(b) - b.h; b.vy = 0; b.vx = 0; };
  const look = () => { b.face = b.faceVis = pcx < b.cx() ? -1 : 1; };
  if (M.ph === 'fall') {
    look();
    b.vy += 1700 * dt; b.y += b.vy * dt;
    if (b.y + b.h >= meetGround(b)) {
      stand(); b.st = 'stalk'; M.ph = 'settle'; M.t = 0;
      cam.shake = Math.max(cam.shake, 6); beastSound('arrive'); dust(14, b.w * 0.6);
      if (typeof padRumble === 'function') padRumble(0.8, 0.6, 400);
    }
  } else if (M.ph === 'settle') {
    // IT LOOKS AT HER, AND THEN IT ROARS (owner, 2026-11-16: "First time
    // Nullfang shows he should actually roar and stun me with it. Make it
    // intimidating"): a quarter second of simply looking, then the inhale
    look(); stand();
    if (M.t > 0.25) { b.st = 'roar'; b.t = 1.25; b.roared = false; M.ph = 'roar'; M.t = 0; sfx('tellbig'); }
  } else if (M.ph === 'roar') {
    look(); stand(); b.t -= dt;
    if (!b.roared) {
      // the inhale: the ground's loose grit lifts toward it, light gathers in the throat
      if (chance(0.7)) addPart(b.cx() + rnd(-110, 110), b.y + b.h - 4, rnd(-15, 15), rnd(-90, -30), 0.5, '#8a8a96', 2, -60);
      if (chance(0.8)) { const oa = rnd(0, 6.28), or2 = rnd(28, 54);
        addPart(b.cx() + b.face * 30 + Math.cos(oa) * or2, b.cy() - 6 + Math.sin(oa) * or2, -Math.cos(oa) * 100, -Math.sin(oa) * 100, 0.3, '#b06aff', 2.5, 0, true); }
      if (b.t <= 0.75) {
        b.roared = true;
        // THE ROAR. She is HELD where she stands (owner, 2026-11-27: "screen
        // should freeze, I should freeze instead of glitching. That might make
        // me fall down"). One beat of stopped time as it leaves his throat, no
        // shaking camera, no bent picture, no white-out â€” only the pad shakes.
        G.hitStop = Math.max(G.hitStop, 0.22);
        beastSound('roar'); if (typeof padRumble === 'function') padRumble(1, 0.9, 900);
        if (typeof fx === 'function') for (const sd of [1, -1])
          fx('cone', b.cx() + sd * 30, b.cy() - 12, { rx: 420, ry: 260, dur: 0.9, flip: sd < 0, col: '#b48cff', hot: '#ffffff', power: sd === b.face ? 1.5 : 0.8 });
        dust(18, b.w * 0.8);
        if (!player.dead && typeof playerAwe === 'function') playerAwe(1.15);
      }
    }
    // the roar has left his throat: the pages, then the retreat
    if (b.t <= 0) { b.st = 'idle'; meetComic(M); }
  } else if (M.ph === 'comic') {
    // (stepping here at all means the pages are closed: on with it)
    M.ph = 'turn'; M.t = 0;
  } else if (M.ph === 'turn') {
    // HE TURNS AWAY FROM HER, as the lion turns (js/beast.js BEAST_TURN, the
    // filmed take: the head goes first, the paws step round, the tail follows),
    // on his own clock â€” the same rate the fight turns him at
    stand(); b.st = 'idle';
    if (!M.dir) M.dir = Math.sign(b.cx() - pcx) || (b.cx() < W / 2 ? -1 : 1);
    const ready = typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW.beastStudioTurn && MEDIA_RAW.beastStudioTurn.naturalWidth;
    if (!ready && M.t < MEET.turnWait) look();
    else {
      M.interactive = true;                      // he is done with her: she is hers again
      b.face = M.dir;
      const fv = b.faceVis == null ? -M.dir : b.faceVis, pv = Math.sign(fv) || 1;
      b.faceVis = fv + clamp(M.dir - fv, -dt * MEET.turnRate, dt * MEET.turnRate);
      if ((Math.sign(b.faceVis) || 1) !== pv) dust(8, b.w * 0.4);
      if (Math.abs(b.faceVis - M.dir) <= 0.02) {
        b.faceVis = M.dir; b.st = 'crouch'; b.t = MEET.coil; b.coilTick = 0; b.coilFlashed = false; M.ph = 'coil'; M.t = 0;
      }
    }
  } else if (M.ph === 'coil') {
    // crouched FACING AWAY: the weight goes back over the haunches
    stand(); b.face = b.faceVis = M.dir; b.t -= dt; b.coilK = 1 - clamp(b.t / MEET.coil, 0, 1);
    if (b.t <= 0) {
      b.st = 'pounce'; b.vx = M.dir * MEET.leapVX; b.vy = MEET.leapVY; M.ph = 'leave'; M.t = 0;
      b.leapT0 = b.anim; b.leapDuration = 2 * -MEET.leapVY / MEET.leapG;
      beastSound('leap'); cam.shake = Math.max(cam.shake, 4); dust(10, b.w * 0.5);
    }
  } else if (M.ph === 'leave') {
    // away, the way he faces, the whole way out: no walls for him in the air
    // (he is leaving the room, not bouncing off it), and landed he runs on
    b.face = b.faceVis = M.dir;
    if (b.st === 'pounce') {
      b.x += b.vx * dt; b.y += b.vy * dt; b.vy += MEET.leapG * dt;
      if (b.vy > 0 && b.y + b.h >= meetGround(b)) { stand(); b.st = 'run'; b.vx = M.dir * MEET.run; dust(8, b.w * 0.5); }
    } else {
      b.x += b.vx * dt; b.y = meetGround(b) - b.h; b.vy = 0;
    }
    // gone once he is out of the room, or out of her frame for good
    const z = cam.zoom || 1, vl = cam.x + 480 * (1 - 1 / z), vr = vl + 960 / z;
    const out = b.x > W + 40 || b.x + b.w < -40 || (M.dir > 0 ? b.x > vr + 140 : b.x + b.w < vl - 140);
    if (out || M.t > MEET.maxLeave) {
      G.boss = null; G.meet = null;
      persist();
      // the hatch has just come into being (progress.js pgHubSealed): say where,
      // once â€” east of her when she came in from the west, as she does
      if (typeof pgRobo === 'function' && pgRobo() && !G.save.flags.crystal && typeof pgHubBroken === 'function' && !pgHubBroken())
        G.toast(t((PG_HUB.tx0 + PG_HUB.tx1 + 1) / 2 * TILE > player.x + player.w / 2 ? 'pg_hub_wakes_e' : 'pg_hub_wakes'));
    }
  }
  beastMotionEnd(b, dt);
}


// ===========================================================================
// THE DEMO BOUNDARY â€” where the free version stops, and says so properly.
//
// THE WEB IS NEVER STOPPED (owner, 2026-11-25): "as long as we're on the web app, all people
// who access the web are actually testers. So even if it shows it's a paid version or buy it or
// whatever, which will direct users later on for the full version, depending on their platform,
// still users on the link can access the second kingdom and all other kingdoms freely." So the
// boundary can only ever close on a STORE build â€” the packaged phone app or the desktop shell â€”
// whose save has no entitlement. The web page, http or https, walks on through every kingdom,
// whatever DEMO_OFFER says. (Until 2026-11-25 this was the other way round: the web was the demo
// and a package was the bought copy.)
//
// When it does close, the end has to feel like a chapter closing rather than the game breaking.
//
// WHERE IT ENDS is derived, never listed. Any exit that leaves DEMO_ZONE is the
// boundary â€” which today is exactly one edge, the frontier road's east edge (A14 -> B1), past
// NULLFANG's door â€” and which stays correct if the world is ever re-plumbed. A hard-coded room
// id would be a second copy of the map that somebody has to remember to update.
//
// The player gets the whole first kingdom to that point: waking in the cradle,
// the walk to the gates, the first machine folk, the purifier, the Alpha and
// its pack, and NULLFANG. Two boss fights and an ending, which is what makes
// this a chapter and not a wall. Stopping mid-corridor would read as a fault.
//
// ONE BUILD STILL, and that is deliberate (RULE ONE). This is not a demo BUILD;
// it is the same file everywhere, deciding at run time (demoStore: Capacitor, file:, capacitor:,
// or the desktop shell's app:).
//
// `G.save.full` is the hook each store's entitlement will hang off later: whatever proves a
// purchase on that platform sets that flag and the same package becomes the whole game.
//
// AND IT IS OFF UNTIL THE OWNER SWITCHES IT ON. Flipping DEMO_OFFER to true is
// a product decision with a store page behind it, not a code change, so the
// default cannot be the one that quietly truncates a game that is already live.
const DEMO_ZONE = 'A';
// (a `let` so a harness can throw the switch both ways; nothing in the game assigns it)
let DEMO_OFFER = false;
// Where the full game is sold. Empty until there is a page to point at â€” the
// screen then says the game continues without offering a link that 404s.
const DEMO_URL = '';
// a store build: the packaged phone app, or the desktop shell
function demoStore() {
  return (typeof window !== 'undefined') &&
    (!!window.Capacitor || location.protocol === 'file:' || location.protocol === 'capacitor:' || location.protocol === 'app:');
}
// stop at the threshold: ONLY a store build, with the offer on and no entitlement on the save
function demoOn() {
  if (!DEMO_OFFER) return false;
  if (!demoStore()) return false;                     // the web: everyone on the link is a tester
  if (G.save && G.save.full) return false;            // bought on that platform
  return true;
}
// Does stepping through this door leave the free chapter?
function demoWall(destId) {
  if (!demoOn()) return false;
  const a = ROOMS[G.roomId], b = ROOMS[destId];
  return !!(a && b && a.zone === DEMO_ZONE && b.zone !== DEMO_ZONE);
}
// She is standing in the doorway when this fires, which means she is OUTSIDE
// the room bounds â€” put her back inside first or the moment the screen closes
// the same door fires again and she is stuck in a loop of her own ending.
function demoStop(side) {
  const W = G.roomDef.w * TILE, H = G.roomDef.h * TILE;
  if (side === 'T') { player.y = 6; player.vy = 90; }
  else if (side === 'B') { player.y = H - player.h - 8; player.vy = 0; }
  else if (side === 'L') { player.x = 8; player.vx = 40; }
  else { player.x = W - player.w - 8; player.vx = -40; }
  player.lastSafe = { x: player.x, y: player.y };
  G.state = 'MORE'; G.moreIdx = 0;
  sfx('ui');
}
// THE END OF THE FIRST KINGDOM (owner, 2026-11-25: "You can show it as end of, okay, or
// something catchy for the first kingdom. And moving on to the next one. The quest is still
// going. And then it shows the payment or whatever gate or the message."). The first time she
// reaches the threshold out of the free kingdom (the frontier road's east edge, A14 -> B1; in
// NOSTOS its own climb), once per save: a card on the dimmed world, the demo end screen's look â€”
// the kingdom is purified, the quest goes on. Few words, no comic, nothing drawn round anything;
// any button after half a second skips it and it closes itself at K1_END.T. THEN the gate: on a
// store build without the game, with the offer on, the end-of-chapter screen (demoStop: get the
// game / stay); anywhere else she walks on through the edge she was crossing. On the web with the
// offer on, the card carries one more line, once: the game goes on here, free for testers.
const K1_END = Object.freeze({ min: 0.5, T: 3.6 });
function k1EndDue(dest) {
  const a = ROOMS[G.roomId], b = ROOMS[dest];
  return !!(a && b && G.save && G.save.flags && a.zone === DEMO_ZONE && b.zone !== DEMO_ZONE && !G.save.flags.k1End
    && !(G.save.visited && G.save.visited[dest]));       // (a save already past it is not told again)
}
function k1EndShow(side, dest) {
  G.k1End = { t: 0, side, dest, tester: !!DEMO_OFFER && !demoStore() };
  G.state = 'KEND';
  sfx('ok');
}
function updateK1End(dt) {
  const k = G.k1End;
  if (!k) { G.state = 'PLAY'; return; }
  k.t += dt;
  const skip = k.t > K1_END.min && (inP('OK') || inP('ATK') || inP('JUMP') || inP('BACK'));
  if (!skip && k.t < K1_END.T) return;
  G.save.flags.k1End = 1; persist();
  G.k1End = null; G.state = 'PLAY';
  // ...then the gate, on a store build without the game; anywhere else she is still in the
  // doorway she was crossing, and the next frame carries her through it
  if (demoWall(k.dest)) demoStop(k.side);
}
function drawK1End() {
  const k = G.k1End; if (!k) return;
  drawWorldFrame();
  const a = Math.min(1, k.t / 0.35);
  c.fillStyle = 'rgba(3,7,12,' + (0.86 * a).toFixed(3) + ')'; c.fillRect(0, 0, 960, 540);
  c.save(); c.globalAlpha = a;
  ftxt(t('k1_end1'), 480, 228, 40, '#aef7d8');
  c.globalAlpha = Math.max(0, Math.min(1, (k.t - 0.6) / 0.4));
  ftxt(t('k1_end2'), 480, 290, 21, '#cfe3ef');
  if (k.tester) ftxt(t('k1_end_web'), 480, 336, 16, '#8aa2b5');
  c.restore();
}
// ONE GEOMETRY, used by the drawing AND by touch. Written out separately they
// drift, and a screen whose buttons are somewhere other than where they are
// painted is the exact failure tests/tap.cjs exists for.
function moreLayout() {
  const rows = [DEMO_URL ? 'demo_get' : 'demo_soon', 'demo_stay'];
  return { rows, y0: 372, step: 54, w: 420, h: 44 };
}

// ---------- the way back from a hazard ----------
// SHOWN, NOT DONE TO HER (owner, 2026-11-16: "there was a glitch here. When I
// dropped down, I actually went up. So dropping down here, or dropping down at
// the lowest cave, lifted me back up like a loop... We are in a closed
// universe"). It was not a loop: the spikes at the bottom of the shaft cost her
// a core and put her back on the last safe ground she stood on â€” the ledge she
// had dropped FROM â€” in one frame, with nothing between the two pictures. A
// fall that ends above where it started, with no cut, is exactly what a wrapped
// world looks like. So it is a beat now: the frame goes dark, she is set down,
// it comes back, and the first time it is said in words what happened.
function hazardRescue(p) {
  if (!p || p.dead || G.rescue) return;
  G.rescue = { t: 0, T: 0.7, at: 0.24, done: false, x: p.lastSafe.x, y: p.lastSafe.y, hx: p.x, hy: p.y };
  p.vx = 0; p.vy = 0; p.stunT = Math.max(p.stunT || 0, 0.7); p.iT = Math.max(p.iT || 0, 1.6);
  if (G.save && G.save.flags && !G.save.flags.hzTold) { G.save.flags.hzTold = 1; G.toast(t('hz_back')); }
}
function hazardRescueStep(dt) {
  const r = G.rescue; if (!r) return;
  r.t += dt;
  if (!r.done) {
    player.x = r.hx; player.y = r.hy; player.vx = 0; player.vy = 0;       // held where it caught her, in the dark
    if (r.t >= r.at) {
      r.done = true; player.x = r.x; player.y = r.y; player.on = true;
      if (typeof updateCam === 'function') updateCam(player.x, player.y, G.roomDef.w * TILE, G.grid.length * TILE, 1);
      sfx('land');
    }
  }
  if (r.t >= r.T || player.dead) G.rescue = null;
}
function drawHazardRescue() {
  const r = G.rescue; if (!r) return;
  const a = r.t < r.at ? r.t / r.at : 1 - (r.t - r.at) / (r.T - r.at);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = clamp(a, 0, 1); c.fillStyle = '#05060a';
  c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
}
// ---------- transitions ----------
function checkTransitions() {
  if (G.trans) return;
  const W = G.roomDef.w * TILE, H = G.roomDef.h * TILE;
  const ex = G.roomDef.exits || {};
  // The out-of-bounds rescue has to run even mid-boss. It used to sit behind an
  // early `if (bossActive()) return`, so falling into an arena pit during a boss
  // fight dropped you out of the world with nothing to catch you â€” no floor, no
  // reset, no death. That is the softlock.
  const inBoss = bossActive();
  if (player.y > H + 40 && (inBoss || !ex.B)) {
    if (!G.rescue) { player.hurt(1, player.x); if (!player.dead) hazardRescue(player); }
    player.vx = 0; player.vy = 0; player.y = Math.min(player.y, H + 60);
    return;
  }
  if (inBoss) {
    // and keep you inside the arena while it lives, or you can walk off the edge
    // into the same void sideways
    player.x = clamp(player.x, 2, W - player.w - 2);
    if (player.y + player.h < -200) { player.y = 0; player.vy = 0; }
    return;
  }
  let side = null;
  // THE SHAFT IS ONE PLACE (VERTICAL LINKS, below): where the room above or
  // below can take her without a cut, the line is crossed when her CENTRE
  // crosses it â€” she is already standing in the neighbour's geometry by then â€”
  // and the room changes underneath an unbroken camera.
  const cyc = player.y + player.h / 2;
  let seam = null;
  if (cyc < 0 && ex.T && vlinkSeamless('T') && vlinkOpenAt('T', player.x + player.w / 2, cyc)) seam = 'T';
  else if (cyc > H && ex.B && vlinkSeamless('B')) seam = 'B';
  if (seam) side = seam;
  else if (player.x + player.w < -2 && ex.L) side = 'L';
  else if (player.x > W + 2 && ex.R) side = 'R';
  else if (player.y + player.h < -2 && ex.T) side = 'T';
  else if (player.y > H + 40 && ex.B) side = 'B';
  // THE SKY IS NOT A DOOR. With the lid open (js/world.js skyLid) a jump can
  // rise past the frame anywhere, but the way UP is still the authored
  // opening the sky remembered â€” a T crossing keeps her x, so triggering it
  // from the wrong column would land her inside A6's geometry. And no side
  // crossing happens above the roofline: the next room may still wear a lid,
  // and arriving on top of it is a walk on a roof no camera will follow.
  if (G.roomDef.sky) {
    if (side === 'T' && G.grid.tGap) {
      const cx = player.x + player.w / 2;
      if (cx < G.grid.tGap[0] * TILE - 8 || cx > (G.grid.tGap[1] + 1) * TILE + 8) side = null;
    }
    if ((side === 'L' || side === 'R') && player.y < 0) side = null;
  }
  if (!side) {
    player.x = clamp(player.x, ex.L ? -60 : 2, ex.R ? W + 60 : W - player.w - 2);
    if (player.y > H + 40 && !ex.B) { if (!G.rescue) { player.hurt(1, player.x); if (!player.dead) hazardRescue(player); } player.vy = 0; player.y = Math.min(player.y, H + 60); }
    return;
  }
  let dest = ex[side], at = null;
  if (typeof dest === 'object') {
    // {flag, to} gates a door behind a power; {to, at} carries an ARRIVAL
    // COLUMN for a vertical pair whose rooms cannot align by width â€” V2's
    // way up arrives through the hole she cut in B2's floor, not at her
    // own x in a hall twice as wide as the vault
    if (!exitOpen(dest)) { refuseCrossing(side, dest.why); return; }
    at = dest.at != null ? dest.at : null;
    dest = dest.to;
  }
  // The cleansing material and Ratchet's forge are the first sage's story
  // prerequisites. Keep the tunnel/return route open, not an invisible edge
  // that lets the player drift offscreen while missing the quest.
  if (!isHero() && dest === 'GA1D' && !weaponOwned('single')) {
    player.x = clamp(player.x, 2, W - player.w - 2);
    player.vx = 0;
    if (!G.sageForgeHintAt || G.time - G.sageForgeHintAt > 4) {
      G.toast(t('sage_need_forge')); G.sageForgeHintAt = G.time || 0.001;
    }
    return;
  }
  const storyHint = typeof openingGateHint === 'function' ? openingGateHint(dest) : '';
  if (storyHint) {
    player.x = clamp(player.x, 2, W - player.w - 2); player.vx = 0;
    if (!G.storyGateAt || G.save.time - G.storyGateAt > 4) {G.toast(storyHint);G.storyGateAt=G.save.time||0.001;}
    return;
  }
  if (k1EndDue(dest)) { k1EndShow(side, dest); return; }
  if (demoWall(dest)) { demoStop(side); return; }
  // THE WAY UP ENDS ON A LEDGE OR IT DOES NOT HAPPEN (owner's rule). Rising
  // into the room above, she is carried onto the nearest floor she can stand
  // on beside the hole; if the room above offers none â€” an unbroken hatch, a
  // sealed kernel â€” the opening is a ceiling, not a door that drops her back.
  // X1's live Prowler places her on its own bridge and keeps that staging.
  if (side === 'T' && !(dest === 'X1' && roomHasLiveBoss('X1'))) {
    const arr = seam ? vlinkArrival('T', player.x, player.y)
                     : topArrival(dest, at, player.x);
    if (!topLedge(dest, arr.x, arr.y, Math.sign(player.vx) || player.face)) {
      player.y = Math.max(player.y, -player.h / 2 + 1);
      if (player.vy < 0) player.vy = 0;
      return;
    }
  }
  if (seam) { vlinkHandover(seam, dest); return; }
  G.trans = { t: TRANS_DUR, to: dest, side, at, half: false };
  // HOLD THE PICTURE NOW, not at draw time. The loop runs a fixed step and may
  // call update() several times in one frame (SIM_STEP/SIM_MAX), so the frame
  // that creates a crossing is often the same frame that applies it â€” by the
  // time the renderer looked, the old room was already gone and the slide had
  // nothing to slide. The canvas still holds the last frame drawn, and the
  // last frame drawn is the room she is leaving.
  transSnap = transHeld ? transCv : null;
}
// A GATED CROSSING. `flag` names what opens it, `blade` asks for the forged
// sword as well, `robo` keeps it to the robot story (NOSTOS has its own
// route), and `why` is the line she is told when it refuses â€” a door that
// silently ignores her is a dead input. A gate she has already been through
// stays open: the only way into the room beyond was this door, so a save that
// has stood there earned it (an older save that crossed before the gate
// existed keeps its road home).
function exitOpen(d) {
  if (d.robo && isHero()) return true;
  if (G.save.visited && G.save.visited[d.to]) return true;
  // `or`: other flags that mean the same thing was already earned â€” a save
  // that has silenced the bell has been past the bell's gate
  if (d.flag && !G.save.flags[d.flag] && !(d.or && d.or.some(f => G.save.flags[f]))) return false;
  if (d.blade && !isHero() && !weaponOwned('single')) return false;
  return true;
}
function refuseCrossing(side, why) {
  const W = G.roomDef.w * TILE;
  if (side === 'L' || side === 'R') { player.x = clamp(player.x, 2, W - player.w - 2); player.vx = 0; }
  else if (side === 'B') { player.x = player.lastSafe.x; player.y = player.lastSafe.y; player.vy = 0; }
  // a refused climb needs nothing: she is above the frame and gravity returns her
  if (why && (!G.gateWhyAt || G.time - G.gateWhyAt > 4)) { G.toast(t(why)); G.gateWhyAt = G.time || 0.001; }
}
function applyTransition() {
  const tr = G.trans, from = { x: player.x, y: player.y, vx: player.vx, vy: player.vy };
  const fromAir = (G.roomDef.air | 0) * TILE;
  loadRoom(tr.to);
  const W = G.roomDef.w * TILE, H = G.roomDef.h * TILE;
  // an `air` room (THE ROOF LAW, js/world.js) holds its authored space at the
  // BOTTOM of a taller frame, so a side crossing shifts by exactly the added
  // rows and the floor stays under her feet; between two ordinary rooms the
  // delta is zero and this is the same keep-your-y it has always been
  const dAir = (G.roomDef.air | 0) * TILE - fromAir;
  if (tr.side === 'L') { player.x = W - player.w - 10; player.y = from.y + dAir; }
  else if (tr.side === 'R') { player.x = 10; player.y = from.y + dAir; }
  else if (tr.side === 'T') {
    const arr = topArrival(G.roomId, tr.at, from.x);
    player.x = arr.x;
    player.y = arr.y;
    player.vy = Math.min(from.vy, -680);
    // THE CLIMB CANNOT STALL. She arrives at the bottom of the room above,
    // still inside the floor shaft she jumped through â€” and if the room's
    // first-visit art decode janks the next few frames, a time-based carry
    // dies in the shaft and she falls straight back down the hole (owner,
    // 2026-08-24: "loose momentum in jump and fall down"). So the carry is
    // STATE-based: Player.update re-asserts the rise until her feet have
    // actually cleared the destination floor, however long the loader takes.
    player.tCarry = 1.0;
  }
  else { player.x = clamp(from.x, 40, W - 60); player.y = 4; player.vy = Math.max(from.vy, 80); }
  player.vx = from.vx; player.lastSafe = { x: player.x, y: player.y };
  // ...and the carry is now the FALLBACK: where the room above has a ledge
  // beside the hole she is lifted onto it (climbStart), the way the owner
  // asked for, and the state-based carry only runs where it does not.
  if (tr.side === 'T') {
    const led = topLedge(G.roomId, player.x, player.y, Math.sign(from.vx) || player.face);
    if (led) climbStart(led);
  }
  // THE CACHE MOUTH: she climbs up through the opening, and the hardlight
  // bridge closes beneath her the instant she is through â€” so the way in is
  // never a pit that spits her straight back down the shaft she came up.
  if (G.roomId === 'X1' && tr.side === 'T' && G.boss && !G.boss.dead) {
    G.x1Bridge = true;
    G.climb = null;              // the bridge places her, not a ledge arc
    player.tCarry = 0;           // the bridge places her; no shaft to climb
    player.y = 15 * TILE - player.h; player.vy = 0;
    player.lastSafe = { x: player.x, y: player.y };
    sfx('cast'); cam.shake = Math.max(cam.shake, 3);
    for (let i = 0; i < 12; i++)
      addPart(6 * TILE + rnd(0, 3 * TILE), 15 * TILE + rnd(-3, 3),
        rnd(-50, 50), rnd(-60, 20), 0.5, '#37ffd0', 2.4, 200, true);
  }
  updateCam(player.x, player.y, W, H, 1);
  if (typeof packCarryArm === 'function') packCarryArm();   // her called wolf comes through beside her
}

// ===========================================================================
// VERTICAL LINKS â€” the 24 up/down pairs as one continuous shaft.
//
// A side crossing keeps her height and slides the old picture off; that reads
// as travel because the eye follows her sideways. Vertically it never did: the
// camera snapped, the room above appeared as a still being pushed away, and she
// was dropped into a hole in its floor with a forced upward shove (plan Â§2).
// Hollow Knight's answer is a scripted lift onto the ledge; ours is that plus
// letting the two rooms be one place while she is between them:
//
//   COLLISION continues into the neighbour (tileAt's tileLinkOn, for her body
//     only), so the jump up through the hole is real physics against the real
//     floor above, and a fall lands on what is really below.
//   THE PICTURE continues: the neighbour's baked floor (the tile cache) is
//     drawn directly above or below, and the camera is allowed past the room's
//     edge toward it, so it keeps going across the line.
//   THE HANDOVER is silent: when her centre crosses the line the room changes,
//     her position and the camera are translated by exactly the offset between
//     the two rooms, and nothing on screen moves.
//
// The offsets come from the exits themselves â€” a pair keeps her x, and an
// `at` arrival column (V2 -> B2) shifts the room above so its column sits over
// the opening she rose through. Whatever the shaft columns are, the two grids
// are simply laid one over the other: a mismatch shows up as rock she bumps,
// never as a body teleported inside a roof.
// ===========================================================================
function ceilingOpenStart(id) {
  const g = buildRoom(id), w = ROOMS[id].w;
  if (g.tGap) return g.tGap[0];
  for (let x = 1; x < w - 1; x++) if (g[0][x] === '.') return x;
  return 0;
}
// An `at` exit names the column she arrives at in the room above, not how the
// two openings line up. The hole she rises into is the run of not-rock in the
// upper room's floor that holds that column (V2's way up is B2's cut vent,
// 43-46, named by its column 44), so the lower opening is laid under the START
// of that run: the hole over the hole, column for column.
function atShift(lowerId, upperId, at) {
  const U = buildRoom(upperId), row = U[U.length - 1], w = row.length;
  let a = Math.max(0, Math.min(w - 1, at | 0));
  if (row[a] === '#') return ceilingOpenStart(lowerId) - at;
  while (a > 0 && row[a - 1] !== '#') a--;
  return ceilingOpenStart(lowerId) - a;
}
function vlinkFor(id) {
  const def = ROOMS[id], ex = (def && def.exits) || {}, out = { T: null, B: null };
  for (const side of ['T', 'B']) {
    let to = ex[side], at = null, flag = null, gate = null;
    if (!to) continue;
    if (typeof to === 'object') { at = to.at != null ? to.at : null; flag = to.flag || null; gate = to; to = to.to; }
    if (!to || !ROOMS[to]) continue;
    let otx = 0, oty;
    if (side === 'T') {
      oty = -ROOMS[to].h;
      if (at != null) otx = atShift(id, to, at);
    } else {
      oty = def.h;
      // the room below may arrive through an `at` column of THIS room: lay it
      // under that column, the inverse of its own way up
      let back = (ROOMS[to].exits || {}).T;
      if (back && typeof back === 'object' && back.to === id && back.at != null)
        otx = -atShift(to, id, back.at);
    }
    out[side] = { id: to, grid: buildRoom(to), otx, oty, ox: otx * TILE, oy: oty * TILE,
      w: ROOMS[to].w, h: ROOMS[to].h, flag, gate };
  }
  return out;
}
// tileAt's view past the top or bottom edge, for her body (see tileLinkOn)
function vlinkTile(tx, ty) {
  const V = G.vlink;
  const L = V && (ty < 0 ? V.T : V.B);
  if (!L) return '.';
  // A CLOSED GATE HAS NO FLOOR BEYOND IT. The story gates (exitOpen: the
  // Conduits wait on NULLFANG and the blade) are enforced at the old cut
  // crossing; if the room above stayed solid to her here she could rise
  // through the hole and stand on its floor while still officially below â€”
  // outside both rooms. Closed, it is open air, as it always was.
  if (L.gate && !exitOpen(L.gate)) return '.';
  const nx = tx - L.otx, ny = ty - L.oty, g = L.grid;
  if (ny < 0 || ny >= g.length || nx < 0 || nx >= g[0].length) return '.';
  if (L.id === 'D3' && ny >= 15 && nx >= 15 && nx <= 17 && d3KernelShut()) return '#';
  const ch = g[ny][nx];
  if ((ch === 'B' || ch === 'v') && G.save.broken[L.id + ':' + nx + ',' + ny]) return '.';
  return ch;
}
function roomHasLiveBoss(id) {
  const d = ROOMS[id];
  for (const e of (d && d.ents) || []) {
    if (e[0] !== 'boss' || !e[3]) continue;
    if (!G.save.flags['boss' + e[3].charAt(0).toUpperCase() + e[3].slice(1)]) return true;
  }
  return false;
}
// Can this edge be crossed without a cut? A gated exit, and a guardian's
// chamber (it stages its own entrance: the dark hold, X1's bridge), keep the
// old crossing.
function vlinkSeamless(side) {
  return vlinkLive(G.vlink && G.vlink[side]);
}
// the same question about ANY link, not only the live room's â€” the fringe asks
// it about a neighbour's own lid while that neighbour is being drawn
function vlinkLive(L) {
  if (!L) return null;
  if (L.flag && !G.save.flags[L.flag] && !(L.gate && L.gate.or && L.gate.or.some(f => G.save.flags[f]))) return null;
  // every rule exitOpen knows (blade, hero exemption, a door already walked)
  // â€” a gate the cut crossing refuses must not be walked through seamlessly
  if (L.gate && !exitOpen(L.gate)) return null;
  if (roomHasLiveBoss(L.id)) return null;
  return L;
}
// she can only be handed up where the room above is open at her centre â€” in a
// sky room the lid is gone and the body can rise anywhere, but the way up is
// still the hole in the floor above, never its underside
function vlinkOpenAt(side, cx, cy) {
  const L = G.vlink && G.vlink[side];
  if (!L) return false;
  const nx = Math.floor(cx / TILE) - L.otx, ny = Math.floor(cy / TILE) - L.oty;
  if (nx < 0 || nx >= L.w || ny < 0 || ny >= L.h) return false;
  if (G.roomDef.sky && side === 'T' && G.grid.tGap) {
    if (cx < G.grid.tGap[0] * TILE - 8 || cx > (G.grid.tGap[1] + 1) * TILE + 8) return false;
  }
  const prev = tileLinkOn; tileLinkOn = true;
  const ch = tileAt(Math.floor(cx / TILE), Math.floor(cy / TILE));
  tileLinkOn = prev;
  return ch !== '#' && ch !== 'B';
}
function vlinkArrival(side, x, y) {
  const L = G.vlink[side];
  return { x: x - L.ox, y: y - L.oy };
}
// where the old crossing puts her in the room above (kept for the cut path)
function topArrival(id, at, fromX) {
  const W = ROOMS[id].w * TILE, H = ROOMS[id].h * TILE;
  return { x: clamp(at != null ? at * TILE : fromX, 40, W - 60), y: H - (player ? player.h : 36) - 6 };
}
// THE SILENT HANDOVER. Same room change as ever (loadRoom), then every
// coordinate that was in the old room's space is moved into the new one's by
// the offset between them â€” her body and the camera together â€” so the frame
// after looks exactly like the frame before.
function vlinkHandover(side, dest) {
  const L = G.vlink[side];
  const ox = L.ox, oy = L.oy;
  const px = player.x, py = player.y, cx = cam.x, cy = cam.y, look = cam.look || 0, lead = cam.lead || 0;
  const zoom = cam.zoom, ld = cam.lookDir, lh = cam.lookHold;
  vlinkFadeArm(ox, oy);                             // the last frame of this room, kept to ease out of
  loadRoom(dest);
  player.x = px - ox; player.y = py - oy;
  player.lastSafe = { x: player.x, y: Math.max(0, Math.min(player.y, G.roomDef.h * TILE - player.h - 4)) };
  cam.x = cx - ox; cam.y = cy - oy; cam.look = look; cam.lead = lead; cam.zoom = zoom;
  cam.lookDir = ld; cam.lookHold = lh;
  cam.room = G.roomId;                              // no snap: updateCam keeps lerping
  // the camera is past the new room's edge, looking back at the one she left;
  // let it stay there and come home at its own pace (vlinkCam)
  const z = cam.zoom || 1, oyz = 270 * (1 - 1 / z), H = G.roomDef.h * TILE;
  cam.extUp = Math.max(0, -oyz - cam.y);
  cam.extDn = Math.max(0, cam.y - (H - 540 + oyz));
  cam.soft = 0.4;
  G.vlinkLast = { side, from: L, at: G.time || 0, clk: simNow() };
  // A SEAMLESS SHAFT IS ONE PLACE, SO SHE LANDS WHERE SHE CHOOSES (owner,
  // 2026-10-13: "when I jump up and I'm not changing the screen or the rooms
  // ... the system should not push me to the left or right of the opening ...
  // I will be choosing the direction I land in. The only reason to be pushed
  // ... is if I'm leaving one room to another"). Nothing on screen changes
  // here, so the scripted ledge arc (climbStart) is not used: only the rise is
  // held until her feet clear the floor line, so the hole never swallows a
  // jump that reached it, and her own left/right takes her onto either side
  // â€” or, with no direction held, back down the way she came. The arc is
  // kept for the CUT crossing (applyTransition), which is a real change of room.
  if (side === 'T') player.tCarry = 1.0;
  if (typeof packCarryArm === 'function') packCarryArm();   // ...and her wolf with her, once she stands
}
// How far past its top and bottom the camera may look. Only toward a link
// whose neighbour is baked (there is a picture to show), and only while she is
// near that edge â€” away from it the room's own bounds come back, eased so the
// frame is drawn home rather than snapped.
function vlinkCam(dt) {
  const V = G.vlink, H = G.roomDef.h * TILE;
  const cyp = player.y + player.h / 2;
  const reach = 540;
  const near = (side) => {
    const L = V && V[side];
    if (!L || !vlinkSeamless(side)) return false;
    const e = tileStore.get(L.id);
    if (!e || !e.ready) return false;
    if (side === 'T' ? cyp > 7 * TILE : cyp < H - 7 * TILE) return false;
    // ...and horizontally over the neighbour, not beside it
    const cx = player.x + player.w / 2;
    return cx > L.ox - 2 * TILE && cx < L.ox + L.w * TILE + 2 * TILE;
  };
  const k = 1 - Math.exp(-Math.min(dt, 0.1) * 3.5);
  const ease = (cur, want) => (want >= cur ? want : cur + (want - cur) * k);
  cam.extUp = ease(cam.extUp || 0, near('T') ? reach : 0);
  cam.extDn = ease(cam.extDn || 0, near('B') ? reach : 0);
  if (cam.extUp < 0.5) cam.extUp = 0;
  if (cam.extDn < 0.5) cam.extDn = 0;
}
// The neighbour's baked floor, drawn where it really is. Only the slice the
// camera can see is copied, so a tall room above costs a strip, not a room.
// ...AND SO DOES THE BACKDROP. The floor crossed the seam and what was behind
// it did not: the whole frame wore the CURRENT room's background, so the
// instant her centre crossed the line the meadow's skyline was replaced, in one
// frame, by the room below's wall â€” and where the camera looked past a room's
// own edge its backdrop showed whatever it had never been asked to paint (a
// pale block, in the first room under the meadow). Filmed, that is the glitch
// he was seeing. Each side of the line keeps its OWN room's background now:
// beyond the seam the neighbour's is drawn, in the neighbour's clothes (the
// swap tileJobSlice and vlinkFringe make), from her position and the camera's
// as that room would see them â€” so which room is "current" changes nothing
// about the picture, and the handover has nothing left to show.
function drawVLinkBG() {
  const V = G.vlink;
  if (!V || (typeof isHero === 'function' && isHero())) return;
  const z = cam.zoom || 1, ozy = 270 * (1 - 1 / z), H = G.roomDef.h * TILE;
  const vy0 = camSY() + ozy, vy1 = camSY() + 540 - ozy;
  for (const side of ['T', 'B']) {
    const L = V[side];
    if (!L || !ROOMS[L.id] || !vlinkSeamless(side)) continue;
    if (side === 'T' ? vy0 >= 0 : vy1 <= H) continue;
    const e = tileStore.get(L.id);
    if (!e || !e.ready) continue;
    const seam = Math.round((side === 'T' ? 0 : H) - camSY());
    const sv = { id: G.roomId, def: G.roomDef, grid: G.grid, vr: G._vistaRoom, px: player.x, py: player.y };
    c.save();
    c.beginPath();
    if (side === 'T') c.rect(0, 0, 960, seam); else c.rect(0, seam, 960, 540 - seam);
    c.clip();
    G.roomId = L.id; G.roomDef = ROOMS[L.id]; G.grid = L.grid; player.x = sv.px - L.ox; player.y = sv.py - L.oy;
    try {
      drawBG(PAL[G.roomDef.zone], cam.x - L.ox, cam.y - L.oy);
      bgPlanePass();
    } catch (err) {
    } finally {
      G.roomId = sv.id; G.roomDef = sv.def; G.grid = sv.grid; G._vistaRoom = sv.vr; player.x = sv.px; player.y = sv.py;
      c.restore();
    }
    G.vlinkBG = (G.vlinkBG | 0) + 1;
  }
}
// ...AND WHAT WAS THE OLD ROOM'S ALONE EASES OUT. The floor and the backdrop
// are the same on both sides of the handover now; what is not is everything
// that belongs to a room and is only drawn while she is in it â€” the light
// falling through the hatch, its props and machines, the way the room is lit.
// Those still ended on one frame. So the last frame of the room she left (the
// presentation buffer still holds it, unzoomed, without the HUD) is kept, she
// is cut out of it â€” and so is the column she is about to travel, so the new
// frame is never dimmed where SHE is â€” and for a third of a second it is laid
// over the new room's finished frame, world-locked, and let go. Finished frame
// over finished frame: laid in under the lighting instead, it was lit twice
// (measured: 44% of the picture changed on the crossing frame, worse than the
// cut it replaced).
const VFADE = { cv: null, t: 0, T: 0.3, cx: 0, cy: 0, at: 0 };
function simNow() { return (G.save && G.save.time) || 0; }
function vlinkFadeArm(ox, oy) {
  VFADE.t = 0;
  const b = typeof PRESENTATION !== 'undefined' && PRESENTATION.buffer;
  if (!b || !b.width || (cam.zoom || 1) <= 1.001 || (G.save && G.save.opts && G.save.opts.reduceMotion)) return;
  try {
    if (!VFADE.cv) VFADE.cv = document.createElement('canvas');
    if (VFADE.cv.width !== b.width || VFADE.cv.height !== b.height) { VFADE.cv.width = b.width; VFADE.cv.height = b.height; }
    const x = VFADE.cv.getContext('2d'), k = b.width / 960;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = 'copy'; x.drawImage(b, 0, 0);
    // she is not in the picture that fades: a ghost of her falling behind herself
    const sx = (player.x + player.w / 2 - camSX()) * k, sy = (player.y + player.h / 2 - camSY()) * k, r = 84 * k;
    const tx = clamp(player.vx || 0, -500, 500) * VFADE.T * k, ty = clamp(player.vy || 0, -900, 900) * VFADE.T * k;
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i <= 6; i++) {
      const hx = sx + tx * i / 6, hy = sy + ty * i / 6;
      const g = x.createRadialGradient(hx, hy, r * 0.5, hx, hy, r);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(hx - r, hy - r, r * 2, r * 2);
    }
    x.globalCompositeOperation = 'source-over';
    VFADE.cx = camSX() - ox; VFADE.cy = camSY() - oy; VFADE.t = VFADE.T; VFADE.at = simNow();
  } catch (e) { VFADE.t = 0; }
}
function drawVLinkFade() {
  if (VFADE.t <= 0 || !VFADE.cv) return;
  // on the GAME's clock (simNow: the save's play time, which only update() advances), not the wall's: a fade that kept going while the
  // simulation was stepped or paused would be a picture of a room she left
  // some time ago, laid over wherever the camera has got to since
  const left = VFADE.T - (simNow() - VFADE.at);
  if (!(left > 0) || left > VFADE.T + 0.001) { VFADE.t = 0; return; }
  const a = left / VFADE.T, k = c.canvas.width / 960;
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = a * a * (3 - 2 * a);
  c.drawImage(VFADE.cv, Math.round((VFADE.cx - camSX()) * k), Math.round((VFADE.cy - camSY()) * k));
  c.restore();
  G.vlinkFades = (G.vlinkFades | 0) + 1;
}
function drawVLinkArt() {
  const V = G.vlink;
  if (!V) return;
  const z = cam.zoom || 1, ozx = 480 * (1 - 1 / z), ozy = 270 * (1 - 1 / z);
  const vx0 = camSX() + ozx, vy0 = camSY() + ozy, vx1 = camSX() + 960 - ozx, vy1 = camSY() + 540 - ozy;
  for (const side of ['T', 'B']) {
    const L = V[side];
    if (!L) continue;
    if (side === 'T' ? vy0 >= 0 : vy1 <= G.roomDef.h * TILE) continue;
    const e = tileStore.get(L.id);
    if (!e || !e.ready || !vlinkSeamless(side)) continue;
    const sx0 = Math.max(0, Math.floor(vx0 - L.ox) - 2), sy0 = Math.max(0, Math.floor(vy0 - L.oy) - 2);
    const sx1 = Math.min(e.cv.width, Math.ceil(vx1 - L.ox) + 2), sy1 = Math.min(e.cv.height, Math.ceil(vy1 - L.oy) + 2);
    if (sx1 <= sx0 || sy1 <= sy0) continue;
    c.drawImage(e.cv, sx0, sy0, sx1 - sx0, sy1 - sy0, L.ox + sx0, L.oy + sy0, sx1 - sx0, sy1 - sy0);
    // ...AND WHAT GROWS ON IT. The fringe is not in the baked layer (the live
    // room draws its own over her feet), so a neighbour seen across the seam
    // used to show its floor bare â€” and then grassed the moment she stood on
    // it. Its blades come with it now, from the same deterministic plan.
    const fr = vlinkFringe(L, e);
    if (fr) c.drawImage(fr, sx0, sy0, sx1 - sx0, sy1 - sy0, L.ox + sx0, L.oy + sy0, sx1 - sx0, sy1 - sy0);
  }
}
// The neighbour's fringe, painted once in the neighbour's own clothes (the
// same swap tileJobSlice makes) and kept on its tile entry beside the bake it
// grows on, so it is rebuilt exactly when that bake is.
function vlinkFringe(L, e) {
  if (G.fringeProbe || (typeof QUAL !== 'undefined' && QUAL.ceil <= 0)) return null;
  if (e.fringe && e.fringeSig === e.sig) return e.fringe;
  const W = e.cv.width, H = e.cv.height;
  let f = e.fringe;
  if (!f || f.width !== W || f.height !== H) {
    if (!f) e.bytes += W * H * 4;
    f = document.createElement('canvas'); f.width = W; f.height = H;
  }
  const sv = { id: G.roomId, def: G.roomDef, grid: G.grid, sc: surfCurve, sr: surfRoom };
  G.roomId = L.id; G.roomDef = ROOMS[L.id]; G.grid = L.grid;
  surfCurve = e.curve || null; surfRoom = e.curve ? L.id : null;
  try { paintFringe(f.getContext('2d'), W, H); }
  finally {
    if (surfRoom === L.id && surfCurve) e.curve = surfCurve;
    G.roomId = sv.id; G.roomDef = sv.def; G.grid = sv.grid; surfCurve = sv.sc; surfRoom = sv.sr;
  }
  e.fringe = f; e.fringeSig = e.sig;
  return f;
}
// ---------------------------------------------------------------------------
// THE LEDGE â€” the owner's rule for the way up: "jump up and you are carried
// onto the floor beside the hole", in a short scripted arc with the controls
// held, instead of arriving inside a shaft and being shoved. SUPERSEDED for
// the seamless shaft (owner, 2026-10-13): where nothing on screen changes she
// steers her own landing (vlinkHandover); the arc now runs only on a CUT
// crossing, which is a real change of room. Pure geometry
// against the destination's grid, so the harness asks exactly the question the
// game does (tests/vlink.cjs walks all 24 ways up through it).
//
// A ledge is a tile top she can stand on: solid or a deck, open above for her
// whole body, no hazard on it, within seven tiles of where she arrives, and
// reachable on an arc that never passes through rock. Nearest wins, and a
// floor beside the hole beats a deck far overhead â€” height costs more than
// width, because a lift reads as a hop and a hoist reads as a cutscene.
// `assumeBroken` reads breakable tiles as open (a hatch is a designed way
// through once it has been cut; the harness asks about the route, the game
// asks about this save).
// ---------------------------------------------------------------------------
function topLedge(id, x0, y0, pref, assumeBroken) {
  const def = ROOMS[id];
  if (!def) return null;
  const g = buildRoom(id), Ht = g.length, Wt = g[0].length;
  const PW = player ? player.w : 24, PH = player ? player.h : 36;
  const br = (G.save && G.save.broken) || {};
  const plug = id === 'D3' && d3KernelShut();
  const cell = (tx, ty) => {
    if (tx < 0 || tx >= Wt) return '#';            // the room's sides are walls
    if (ty < 0 || ty >= Ht) return '.';            // under it is the shaft she came up
    if (plug && ty >= 15 && tx >= 15 && tx <= 17) return '#';
    const ch = g[ty][tx];
    if ((ch === 'B' || ch === 'v') && (assumeBroken || br[id + ':' + tx + ',' + ty])) return '.';
    return ch;
  };
  const blocks = (ch) => ch === '#' || ch === 'B' || ch === '^' || ch === 'v';
  const boxFree = (x, y) => {
    const a0 = Math.floor(x / TILE), a1 = Math.floor((x + PW - 1) / TILE);
    const b0 = Math.floor(y / TILE), b1 = Math.floor((y + PH - 1) / TILE);
    for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) if (blocks(cell(a, b))) return false;
    return true;
  };
  if (!boxFree(x0, y0)) return null;               // she would arrive inside rock
  const feet0 = y0 + PH, c0 = Math.floor((x0 + PW / 2) / TILE);
  const cands = [];
  for (let tx = c0 - 7; tx <= c0 + 7; tx++) {
    if (tx < 0 || tx >= Wt) continue;
    for (let ty = Ht - 1; ty >= 1; ty--) {
      const top = ty * TILE, rise = feet0 - top;
      if (rise < TILE * 0.5) continue;
      if (rise > 7 * TILE) break;
      const ch = cell(tx, ty);
      if (!(ch === '#' || ch === 'B' || ch === '=')) continue;
      const up = cell(tx, ty - 1);
      if (up === '#' || up === 'B' || up === '=') continue;   // buried: not a top
      const x1 = tx * TILE + (TILE - PW) / 2, y1 = top - PH;
      if (!boxFree(x1, y1)) continue;
      const dx = x1 - x0;
      cands.push({ x: x1, y: y1, tx, ty, score: Math.abs(dx) + rise * 1.5 - (Math.sign(dx) === pref ? 10 : 0) });
    }
  }
  cands.sort((a, b) => a.score - b.score);
  for (const cd of cands.slice(0, 12)) {
    for (const bump of [12, 28, 48, 72, 100]) {
      const k = { x0, y0, x1: cd.x, y1: cd.y, bump };
      let ok = true;
      for (let i = 1; i <= 24 && ok; i++) {
        const p = climbPos(k, i / 24);
        if (!boxFree(p[0], p[1])) ok = false;
      }
      if (ok) {
        const dist = Math.hypot(cd.x - x0, cd.y - y0);
        return { x0, y0, x1: cd.x, y1: cd.y, bump, tx: cd.tx, ty: cd.ty, dur: clamp(0.35 * dist / 150, 0.35, 0.5) };
      }
    }
  }
  return null;
}
// Up first, then over: the body clears the lip before it travels across it,
// and the sideways ease starts late enough that it never scrapes the shaft.
function climbPos(k, u) {
  const ux = u < 0.3 ? 0 : (u - 0.3) / 0.7, ex = ux * ux * (3 - 2 * ux);
  const ey = 1 - (1 - u) * (1 - u);
  return [k.x0 + (k.x1 - k.x0) * ex, k.y0 + (k.y1 - k.y0) * ey - k.bump * Math.sin(Math.PI * u)];
}
function climbStart(led) {
  // the grid says where the tile top is; the heightfield may have built the
  // ground a few px above it there, and she lands on the ground, not the grid
  let y1 = led.y1;
  const PH = player.h, gc = (typeof groundColumnAt === 'function') ? groundColumnAt(led.x1 + player.w / 2) : null;
  if (gc && gc[0] < gc[1] && Math.abs(gc[1] - (led.y1 + PH)) < 2) y1 = gc[0] - PH;
  G.climb = { x0: led.x0, y0: led.y0, x1: led.x1, y1, bump: led.bump, t: 0, dur: led.dur || 0.35 };
  player.tCarry = 0;
  player.on = false;
  if (led.x1 !== led.x0) player.face = Math.sign(led.x1 - led.x0);
}
// The arc, driven: the controls are held for its length (update() runs this
// INSTEAD of Player.update, the same arrangement as a finishing blow), and her
// velocity is the arc's own derivative so every pose that reads vy â€” the rise,
// the hang, the landing â€” reads a real jump.
function climbStep(dt) {
  const k = G.climb;
  if (!k || !player) { G.climb = null; return; }
  k.t += dt;
  const u = clamp(k.t / k.dur, 0, 1);
  const p = climbPos(k, u);
  const ddt = Math.max(dt, 1e-3);
  player.vx = (p[0] - player.x) / ddt; player.vy = (p[1] - player.y) / ddt;
  player.x = p[0]; player.y = p[1];
  player.on = false; player.tCarry = 0;
  if (k.x1 !== k.x0) { player.face = Math.sign(k.x1 - k.x0); }
  if (u >= 1) {
    // set down a hair above the ledge, falling: the next physics step LANDS
    // her, so the landing squash, dust and sound are the ordinary ones
    player.x = k.x1; player.y = k.y1 - 0.5;
    player.vy = 90; player.vx *= 0.25;
    player.lastSafe = { x: player.x, y: k.y1 };
    G.climb = null;
  }
}
// ---------- interaction ----------
// A CONVERSATION HAS TWO PEOPLE IN IT, SIDE BY SIDE. The reach used to be 46 px
// from the NPC's FEET BOX (40 wide) â€” but the machine folk are drawn at their
// atlas scale, Old Servo 75 px across, so the prompt arrived only once her
// body was already inside his, and the talk was held with the cat painted over
// the face she was talking to (the audit's phone capture, 2026-10-10). The
// stand-off is measured from the body that is DRAWN: his half-width, plus
// hers, plus a hand's gap. The prompt comes up before she reaches it, and if
// she has walked into him anyway, the talk steps her back out to it, facing
// him. (The cell aspect is the npc sheet's own; 0.77 is that sheet until it
// has decoded, so the number does not jump when the art lands.)
const TALK_HERO_HALF = 26, TALK_GAP = 4, TALK_MAX = 76;
function npcStandOff(s) {
  const A = typeof atlasOf === 'function' && atlasOf(s.extra);
  const S = A && A.sub && A.sub[s.extra];
  if (!S) return Math.max(s.w / 2 + TALK_HERO_HALF, 34);
  let asp = 0.77;
  const im = A.key && typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[A.key];
  if (im && im.naturalWidth && im.naturalHeight) asp = (im.naturalWidth / A.cols) / (im.naturalHeight / A.rows);
  const half = s.h * S.k * asp / 2;
  return Math.min(TALK_MAX, half + TALK_HERO_HALF + TALK_GAP);
}
function npcReach(s) { return Math.max(46, Math.min(TALK_MAX + 8, npcStandOff(s) + 10)); }
// can she stand at world x (her centre) at her current height: nothing solid
// in her body's rows, and something under her feet
function talkSpotFree(x) {
  if (!player || !G.grid) return false;
  const l = Math.floor((x - player.w / 2) / TILE), r = Math.floor((x + player.w / 2 - 1) / TILE);
  if (l < 1 || r > G.grid[0].length - 2) return false;
  const top = Math.floor(player.y / TILE), bot = Math.floor((player.y + player.h - 1) / TILE);
  for (let tx = l; tx <= r; tx++) for (let ty = top; ty <= bot; ty++) if (solidAt(tx, ty)) return false;
  const under = tileAt(Math.floor(x / TILE), bot + 1);
  return under === '#' || under === 'B' || under === '=';
}
// pick her spot beside this NPC: her own side first, the other if hers is a
// wall or a drop; nowhere (null) when she is already clear of him
function npcTalkSpot(s) {
  if (!player || !s || s.type !== 'npc' || !player.on) return null;
  const ncx = s.x + s.w / 2, hcx = player.x + player.w / 2;
  const want = npcStandOff(s), dx = hcx - ncx;
  player.face = ncx >= hcx ? 1 : -1;               // she turns to him either way
  if (Math.abs(dx) >= want - 1) return (G.talkSpot = null);
  const side = dx !== 0 ? Math.sign(dx) : -(player.face || 1);
  let x = null;
  for (const sd of [side, -side]) {
    const cand = ncx + sd * want;
    // every step of the way there must be standable, not just the end of it
    let ok = true;
    for (let k = 1; k <= 4 && ok; k++) ok = talkSpotFree(hcx + (cand - hcx) * k / 4);
    if (ok) { x = cand; break; }
  }
  if (x == null) return (G.talkSpot = null);
  G.talkSpot = { x: x - player.w / 2, npcX: ncx, room: G.roomId };
  return G.talkSpot;
}
// the step itself: a short walk, a fifth of a second, while the box opens
function talkSpotStep(dt) {
  const k = G.talkSpot;
  if (!k || !player) return;
  if (k.room !== G.roomId) { G.talkSpot = null; return; }
  const d = k.x - player.x, v = 260 * dt;
  if (Math.abs(d) <= v) { player.x = k.x; G.talkSpot = null; }
  else player.x += Math.sign(d) * v;
  player.vx = 0;
  player.face = k.npcX >= player.x + player.w / 2 ? 1 : -1;
}
function findNear() {
  if (!player || player.dead) return null;
  let best = null, bestD = 1e9;
  for (const s of G.statics) {
    if ((s.type === 'chest' || s.type === 'riddle') && s.opened) continue;
    const dx = (player.x + player.w / 2) - (s.x + s.w / 2);
    const dy = (player.y + player.h / 2) - (s.y + s.h / 2);
    const reach = s.type === 'npc' ? npcReach(s) : 46;
    if (Math.abs(dx) < reach && Math.abs(dy) < 60) {
      const d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = s; }
    }
  }
  for (const e of G.enemies) {
    if (!e.disabled || !e.storyKey) continue;
    const dx = player.x + player.w / 2 - e.x - e.w / 2;
    const dy = player.y + player.h / 2 - e.y - e.h / 2;
    const d = dx * dx + dy * dy;
    if (Math.abs(dx) < rescueReach(e) && Math.abs(dy) < 60 && d < bestD) {
      bestD = d; best = { type: 'rescue', target: e, x: e.x, y: e.y, w: e.w, h: e.h };
    }
  }
  return best || (typeof monoNearTarget === 'function' ? monoNearTarget() : null);
}
// ---------------------------------------------------------------------------
// HOW THE WORLD SEES HER, AND WHETHER IT SAYS SO.
//
// The machinery for an underdog run was almost all here â€” a chassis that
// evolves, a tree, a Braid that remembers, guardians that can be spared â€” and
// one thing was missing that no mechanic can supply: nobody's opinion of her
// ever changed. Servo called her "little frame" in the first hour and called
// her "little frame" in the fifth, after she had put five guardians on their
// knees. Growth you can measure is a number; growth somebody REMARKS ON is a
// story, and it costs eighteen strings.
//
// Three tiers, because the shift has to be legible: nobody / one or two / most
// of them. And the line has to be SPECIFIC, never flattering â€” "you are still
// alive" carries the arc, "you are amazing" kills it.
function guardiansFelled() {
  const f = (G.save && G.save.flags) || {};
  return ['Glitch', 'Brood', 'Atlas', 'Zero', 'Prism', 'Mother']
    .filter(b => f['boss' + b]).length;
}
function standingTier() { const n = guardiansFelled(); return n >= 3 ? 2 : n >= 1 ? 1 : 0; }
// WHAT EACH ONE REPAYS THE CELL WITH, by placement. Keyed on room|subject for
// the reason npcKey exists: the trader on the waking floor and the trader at
// the camp are two meetings, and only the second one opens a shop.
const NPC_GIFT = {
  // the first unit she ever wakes, on the waking floor: a repair kit. The
  // crystal is NOT handed over any more â€” the owner's story is that Ratchet
  // FORGES it, and forging needs raw crystal she has to quarry herself (the
  // ratchet_forge errand in quests.js; forgeCrystal below is the payoff).
  // What Ratchet gives on waking is the practical thing and his story: he
  // survived the corrupted song because the small crystal on his chest burned
  // it out of him â€” too small, so it faded, and he pulled his own plug before
  // the song could creep back. Her cell is what woke him. All of that is the
  // errand's ASK text, delivered in dialogue where lore belongs.
  // THE FIRST WAKING PAYS WITH THE KIT AND HIS STORY. Healing used to be
  // granted here too â€” "Ratchet's first gift for the battery" â€” and it moved
  // (owner, 2026-09-19): the HEAL PROTOCOL and the VOLT BURST are both wired
  // by the first pack she BUYS from him, one purchase, two verbs (see
  // burstUnlocked and the cell branch of updateShop). He wakes, he hands her
  // the kit, he opens the shop; the shop is where she becomes a machine that
  // can spend what she knocks out of other machines.
  'A0B|ratchet': () => {
    invAdd('kit');
    // His own cell stays installed. This separately stored spare is for Servo.
    if (!isHero() && G.save.storyVersion >= 2 && !G.save.flags.ratchetSpareGiven) {
      G.save.flags.ratchetSpareGiven = 1;
      invAdd('batt');
    }
    showItem(t('i_kit'), t('i_kitd'));
  },
  // and the trader at the camp by NULLFANG's door â€” this is the shop, and it
  // does not exist until the lion's cell has paid for it
  'A3|ratchet': () => { G.toast(t('npc_shop_open')); },
  'A1|servo':  () => { invAdd('kit'); showItem(t('i_kit'), t('i_kitd')); },
  '*': () => { G.save.scrap += 25; G.toast(t('npc_thanks_scrap')); },
};
// THE FORGING â€” the payoff of the game's first quest. She brings the pillar
// shard back to Ratchet; he makes the PURIFIER out of it. The cartoonish
// forging cinematic is queued in ART_QUEUE (Â§1d, Higgsfield); this function
// is its code hook â€” when the film asset lands it plays from here, and until
// then the moment is the flash, the sting and the card. The grant itself
// never waits on the art.
function forgeCrystal(stored) {
  if (!stored && !grantWeapon('single')) return;
  if (stored && !(G.save && G.save.flags && G.save.flags.crystal)) return;
  // ...and the trader packs his tools for the camp by the lion's door: the
  // next time a room is loaded he stands there, not here (npcPlaced). He says
  // so as he hands the job over (sl_ratchet_moving), never silently.
  if (typeof revisedStory === 'function' && revisedStory()) G.save.flags.ratchetCamp = 1;
  if (!stored) persist();
  sfx('chargeReady');
  G.flash = Math.max(G.flash, 0.6);
  if (typeof cam !== 'undefined') cam.shake = Math.max(cam.shake, 6);
  if (player) {
    burst(player.x + player.w / 2, player.y + player.h / 2, 30, '#ffffff', 320, 0.9, 60, 3, true);
    burst(player.x + player.w / 2, player.y + player.h / 2, 16, '#bfe9ff', 240, 1.1, 20, 2.6, true);
  }
  // THE FORGING CINEMATIC â€” Â§1d, fired by the sister session against the
  // canon element. It plays through the purify-cut player; the card is the
  // fallback when the clip cannot run, so the grant never waits on a codec.
  if (PURIFY_VID.gift) {
    purifyPreload('gift');
    if (startPurifyCut('gift')) { G.cutEnd = () => alphaQuestOffer(); return; }
  }
  const card = showItem(t('i_crystal'), t('i_crystald'));
  if (card) card.onEnd = () => alphaQuestOffer();
  else if (G.dialog) G.dialog.onEnd = () => alphaQuestOffer();
}
function doInteract(s) {
  if (!s && typeof monoNearTarget === 'function') s = monoNearTarget();
  if (!s) return;
  if (typeof k2Interact === 'function' && k2Interact(s)) return;   // Bilge's ferry (conduits-road.js)
  if (typeof swInteract === 'function' && swInteract(s)) return;   // Rivet the pipe-smith (sewer.js)
  if (typeof humInteract === 'function' && humInteract(s)) return;   // Wick and the nectar vats (hum-road.js)
  if (s.type === 'rescue') {
    const e = s.target;
    if (!e || !e.disabled || e.cleanseT > 0) return;
    if (!G.save.flags.crystal) { G.toast(t('story_need_blade')); return; }
    e.cleanseT = 0.65; e.cleanseHP = player.cores;
    return;
  }
  if (s.type === 'npc') {
    // THE OPENING'S TWO PEOPLE speak through js/opening.js while their story
    // is being told: Ratchet's letter, repair, explanation, pod and pack, and
    // Old Servo's waking and errand. It hands back to everything below once
    // there is nothing scripted left to say.
    // she steps to his side and turns to him before a word is said
    if (typeof npcTalkSpot === 'function') npcTalkSpot(s);
    if (typeof openingTalk === 'function' && openingTalk(s)) return;
    // THEY WANT SOMETHING NOW. Talking twice used to give you the same three
    // lines forever; a character who cannot ask you for anything is scenery
    // with a mouth. The errand comes first when there is one, and what they
    // say depends on whether you have done it yet.
    // ---- DARK, AND WHY -------------------------------------------------
    // Nothing here works until it has been charged. A dark unit has no quest,
    // no shop and no trial: it is a body standing in a room. That is the whole
    // point of the arc â€” the world is full of people who are not gone, just
    // switched off, and you are the one carrying the cells.
    if (!npcLive(s)) {
      const key = npcKey(s);
      // THE NOTE (owner, 2026-08-16). Ratchet is not like the other dark
      // units: nothing drained him and nothing infected him. He pulled his
      // OWN cell when the broadcast took the city â€” the one sane move left â€”
      // and he left a note on his chest for whoever came after. So in the
      // den she does not stare at a silent body wondering; she READS, and
      // the note itself is the ask: put the cell back when it is safe. (It
      // even tells her where he hid it â€” the chest across the room.)
      const note = key === 'A0B|ratchet'
        ? [t('sl_note1'), t('sl_note2'), t('sl_note3')] : null;
      if (invCount(npcCellItem(s)) <= 0) {
        // no cell: it says nothing, because it cannot. The line is HERS â€”
        // unless there is a note, in which case the note speaks for him.
        G.dialog = {
          name: t('n_' + s.extra),
          lines: note ? note.concat([t('npc_need')]) : [t('npc_dark'), t('npc_need')],
          i: 0, npc: s.extra, onEnd: null,
        };
        G.state = 'DIALOG'; sfx('ui');
        return;
      }
      G.dialog = {
        name: t('n_' + s.extra),
        lines: note ? note.concat([t('npc_give')]) : [t('npc_dark'), t('npc_give')],
        i: 0, npc: s.extra,
        onEnd: () => {
          const restore = () => {
          if (!invTake(npcCellItem(s))) return;
          npcCharge(s);
          if (key === 'A0B|ratchet') { G.save.flags.ratchetRepaired = 1; persist(); }
          G.toast(t('npc_woke').replace('%s', t('n_' + s.extra)));
          // WHAT IT GIVES BACK. Every unit repays the cell, because a hand-off
          // that buys nothing is a fetch quest wearing a story. The first one
          // she ever wakes gives her a repair kit â€” the thing she needs most,
          // from the person who needed her most, which is the whole game in
          // one exchange.
          const gift = NPC_GIFT[key] || NPC_GIFT['*'];
          if (gift) gift();
          // THE STORY RIDES THE WAKING. A unit that just came back has the
          // most to say of its whole life, and making the player guess to
          // press E a second time is how the first story beat got missed
          // ("it doesn't have a story"). When the gift card closes, the
          // conversation reopens itself â€” straight into the errand ask,
          // which for Ratchet IS the backstory: the song, the chest
          // crystal, the sword he can forge.
          //
          // ...and in the DEN, the waking teaches the two survival systems
          // first (owner's design): the pod in the corner â€” how saving and
          // recharging work â€” and the heal protocol he just handed over,
          // including that the volt ring starts empty. THEN the errand talk.
          if (G.dialog && !G.dialog.onEnd) {
            if (key === 'A0B|ratchet') {
              G.dialog.onEnd = () => {
                const lesson = () => {
                  G.dialog = {
                    name: t('n_' + s.extra),
                    lines: [t('sl_pod_lesson'), t('sl_heal_gift'), t('sl_heal_how')],
                    i: 0, npc: s.extra,
                    onEnd: () => doInteract(s),
                  };
                  G.state = 'DIALOG'; sfx('ui'); npcSay(s.extra, 0);
                };
                // THE WAKING (owner, 2026-10-12): his cell goes in and he
                // comes on â€” filmed, not told. When the clip is not on disk
                // the wake flows straight on to the lessons.
                if (PURIFY_VID.revive) {
                  purifyPreload('revive');
                  if (startPurifyCut('revive')) { G.cutEnd = lesson; return; }
                }
                lesson();
              };
            } else G.dialog.onEnd = () => doInteract(s);
          }
          };
          if (key === 'A0B|ratchet' && !isHero() && G.save.storyVersion >= 2) repairOpen(s, restore);
          else restore();
        },
      };
      G.state = 'DIALOG'; sfx('ui'); npcSay(s.extra, 0);
      return;
    }
    const q = typeof questFor === 'function' ? questFor(s.extra) : null;
    let lines = t('d_' + s.extra).slice();
    if (s.extra === 'ratchet' && !isHero() && G.save.flags.crystal && G.save.flags.bossGlitch && !G.save.flags.alphaLead && !G.save.flags.alpha) {
      G.save.flags.alphaLead = 1; qSet('alpha_pack', 'active'); lines = lines.concat(t('q_ask_alpha_pack')); persist();
    }
    // WHAT THIS PERSON IS FOR. The trader trades; the Oracle opens the Trials.
    // That is their job and an errand does not replace it â€” which is exactly
    // what the errand system did when it landed: the moment the trader had a
    // job outstanding, `after` was overwritten and talking to him did NOTHING,
    // forever, until you finished it. He stopped being a shop because he had
    // asked you for a favour. Worse in the tutorial, where the trader IS the
    // shop lesson and his errand hid it.
    const base = s.extra === 'ratchet' ? () => shopOpen(true)
      : s.extra === 'mono' ? () => trialOpen()
      : s.extra === 'patch' && typeof ptTinkerSells === 'function' && ptTinkerSells() ? () => shopOpen(true, 'patch') : null;
    let after = base;
    if (q) {
      const st = qState(q.id);
      let qAct = null;
      // WHO POINTS YOU THERE (docs/STORY_SHEET.md). An errand may carry the
      // way to its goal; it is said with the ask and again while she is still
      // looking, because a direction heard once and forgotten is no direction.
      const wk = 'q_where_' + q.id, wl = t(wk);
      const where = wl && wl !== wk ? [wl] : [];
      if (st === 'none' && typeof questFoundEarly === 'function' && questFoundEarly(q)) {
        // FOUND BEFORE IT WAS ASKED (owner: "remember discoveries and adapt
        // later quest dialogue"). The thing is already in her bag, or she has
        // already stood where they wanted her to stand: they say so, and pay.
        lines = questEarlyLines(q);
        qAct = () => { qSet(q.id, 'active'); questPay(q); };
      } else if (st === 'none') {
        // AN ASK MAY BE SEVERAL SHORT BEATS. It used to be one string, so the
        // only way to tell a story here was to write a paragraph into a speech
        // bubble â€” and the owner read one: 'npc words are long and repeated'.
        // concat takes either, so a line stays a line and a story is a list.
        lines = [].concat(t('q_ask_' + q.id) || t('q_ask'), qText(q), where);
        qAct = () => { qSet(q.id, 'active'); G.toast(t('q_taken')); sfx('ok'); };
      } else if (qDone(q)) {
        lines = [t('q_thanks_' + q.id) || t('q_thanks')];
        // the forge is also where he leaves for the camp, and he says so
        if (q.id === 'ratchet_forge' && typeof revisedStory === 'function' && revisedStory())
          lines.push(t('sl_ratchet_moving'));
        qAct = () => questPay(q);
      } else {
        lines = [qText(q)].concat(where, t('q_wait'));
      }
      after = () => {
        if (qAct) qAct();
        // ...and then they go back to being themselves. Guarded on the state
        // still being PLAY, because a hand-in can hand over a relic, and that
        // opens a card the shop must not slam shut.
        // A card or a note that the errand raised goes first; the shop then
        // opens behind it rather than not at all (js/overlay.js queue).
        if (base) {
          if (G.state === 'PLAY' && !(typeof overlayBusy === 'function' && overlayBusy())) base();
          else if (typeof overlayRequest === 'function') overlayRequest(() => { if (G.state === 'PLAY') base(); }, 'shop');
        }
      };
    }
    // ...and the first thing out of their mouth is what they make of her NOW.
    // AFTER the errand branch, not before it: an NPC with a job outstanding
    // replaces `lines` wholesale, so a greeting written above it is thrown away
    // â€” which is every conversation in zone A, where all six have errands.
    // It leads rather than trails, because it is the line the greeting used to
    // be, and because a player who skips the rest still hears it.
    {
      // THE KINGDOM'S OWN MILESTONES OUTRANK THE WAR'S. The tier lines count
      // fallen guardians â€” the whole game's arc â€” but the trader's opinion of
      // her should move on HIS arc first: the sword he forged, and what it
      // did in the deep chamber under this kingdom. Two overrides, in story
      // order, both specific per the standing-line law (what changed, never
      // how great she is): the forge line points the blade at the sage it
      // was made for, and the sage line is the kingdom's ending heard from
      // the mouth of the machine that made it possible.
      let k = 'sl_' + s.extra + '_' + standingTier();
      let backLine = null;               // "you came back" leads even the standing line
      if (s.extra === 'ratchet') {
        // forged â†’ sage â†’ bell â†’ lion, in the story's order (and the corridor's
        // dent only becomes "go and put one in it" once the lion is winnable):
        // ratchetStandingKey in js/story-opening.js
        if (typeof ratchetStandingKey === 'function') k = ratchetStandingKey(G.save.flags, k);
        // "YOU CAME BACK" â€” the underdog sentence, said by the one who passed
        // the husk. Once per death, keyed on the count so it never repeats
        // for the same fall.
        const dn = G.save.deaths || 0, seen = G.save.flags.deathsSeen || 0;
        if (dn > seen) {
          G.save.flags.deathsSeen = dn;
          const bl = t('sl_back');
          if (bl && bl !== 'sl_back') backLine = bl;
        }
      }
      // ...AND HE SAYS IT ONCE. This line is what the NPC makes of her now, so
      // it leads every conversation â€” which meant that between two guardians
      // falling, every single approach opened with the same sentence, and the
      // player learned to skip past the top of the dialog to reach the part
      // that changes. Skipping the top is how the errand gets missed.
      //
      // It is keyed on the LINE, not on the NPC: when the tier moves, or the
      // trader's own arc moves, the key changes and he says the new one.
      const sl = t(k);
      const said = G.save.flags.said || (G.save.flags.said = {});
      if (sl && sl !== k && !said[k]) {
        said[k] = 1;
        if (typeof persist === 'function') persist();
        lines = [sl].concat(lines);
      }
      if (backLine) lines = [backLine].concat(lines);
    }
    // THE STORY COMES IN FRAGMENTS (owner: "give us fragments of the story
    // with every advancement"). The memory film is the whole of what happened
    // to the city; these are the shards he can only say out loud once she has
    // proven she can carry them â€” one new fragment each time a guardian's
    // fork has been answered, told the next time she comes home to the den.
    if (s.extra === 'ratchet') {
      const forks = ((typeof braid === 'function' && braid()) || {}).forks || 0;
      const told = G.save.flags.rfrag || 0;
      if (forks > told && told < 5) {
        const fl = t('sl_rfrag' + (told + 1));
        if (fl && fl.indexOf('sl_rfrag') !== 0) {
          lines = [fl].concat(lines);
          G.save.flags.rfrag = told + 1;
          if (typeof persist === 'function') persist();
        }
      }
    }
    if (typeof survivorStory === 'function') lines = survivorStory(s, lines);
    if (typeof ctlFill === 'function') lines = lines.map(ctlFill);   // {JUMP} -> her own bound control
    G.dialog = { name: t('n_' + s.extra), lines, i: 0, npc: s.extra, onEnd: after };
    G.state = 'DIALOG'; npcSay(s.extra, 0);
  } else if (s.type === 'term') {
    G.dialog = { name: 'â€¦', lines: t('t' + s.extra).slice(), i: 0, onEnd: null, rs: RS_TERM[s.extra] };
    G.state = 'DIALOG'; sfx('ui');
    // a read is remembered per terminal; an errand may be waiting on it (questRead)
    if (typeof questRead === 'function') questRead(G.roomId, s.extra);
    // ...and a few terminals DO something when read (the quarry survey, js/progress.js)
    if (typeof pgTermRead === 'function') pgTermRead(G.roomId, s.extra);
    // THE CALL IS ANSWERED. This is the thing that has been sounding through
    // the rock since the meadow (CAVE_BEACON), and reading it is the first
    // time anything in the world has spoken to her rather than at her. The
    // voice settles from a search into a carrier from here on.
    if (CAVE_BEACON[G.roomId] && CAVE_BEACON[G.roomId].far === 0 &&
        !(G.save.flags && G.save.flags.beacon)) {
      G.save.flags = G.save.flags || {}; G.save.flags.beacon = 1;
      if (typeof persist === 'function') persist();
      G.toast(t('beacon_found'));
    }
  } else if (s.type === 'bench') {
    G.save.bench = { room: G.roomId, x: s.x, y: s.y + s.h - 38 };
    G.save.usedNine = false; G.save.usedAegis = false;
    starRestock(); persist(); sfx('bench');
    // A rest used to raise the fork too. It is a checkpoint â€” the place you go
    // to stop thinking for a moment â€” and putting the game's heaviest question
    // there, every single time, is what turned it into furniture.
    const dur = Math.max(1.4, (player.maxCores() - player.cores) * 0.2 + 1.4);
    const dock = 0.55;
    // dock phase: walk to the centre, then charge (robot: cables+surge / hero: drink)
    G.recharge = {
      t: dur, dur: dur, tick: 0.4, x: s.x + s.w / 2, y: s.y + 14,
      podTop: s.y, podH: s.h, phase: 'dock', dockT: dock, dock0: dock,
    };
    if(typeof mediaFetch==='function')mediaFetch('heroRecharge',1);
    player.rechargeT = dur + dock;
    player.face = 1;
    player.volts = 99;
    burst(s.x + s.w / 2, s.y + 8, 14, '#8ff6ff', 180, 0.6, 100, 3, true);
  } else if (s.type === 'chest') {
    if (s.opened) return;
    s.opened = true;
    if (s.flagKey) G.save.flags[s.flagKey] = 1;
    sfx('chest');
    if (s.extra === 'slot') { G.save.slots++; showItem(t('s_slot'), t('s_slotd')); }
    else if (s.extra === 'core') {
      // a cache in a quarry pocket: scrap now, not a life (owner, 2026-11-20:
      // "Getting extra lives should be only rewarded when you defeat a sage")
      G.save.scrap = (G.save.scrap || 0) + 80;
      showItem(t('sp_cache'), t('sp_cache_d').replace('%s', '80'));
    }
    else if (s.extra.indexOf('rl:') === 0) G.grantRelic(s.extra.slice(3));
    else if (s.extra.indexOf('it:') === 0) {
      // an inventory item kept in a chest â€” the booth's spare power cell
      // ...his own cell while he is dark; once he is awake (an older save
      // woke him with another cell) the toolbox holds an ordinary spare
      const it = !isHero() && G.save.storyVersion >= 2 && G.roomId === 'A0B' && s.extra === 'it:batt'
        && !G.save.flags['on_A0B|ratchet'] ? 'ratchetCell' : s.extra.slice(3);
      invAdd(it);
      // HIS battery is a thing she has to recognise on the repair board, so
      // the card shows the board's own battery art (repair_battery.webp)
      showItem(t('i_' + it), t('i_' + it + 'd'), it === 'ratchetCell' ? 'repairBattery' : null);
    }
    else grantCrest(s.extra);
  } else if (s.type === 'mod') {
    G.statics.splice(G.statics.indexOf(s), 1);
    grantMod(s.extra);
  } else if (s.type === 'item') {
    G.statics.splice(G.statics.indexOf(s), 1);
    questTake(s.extra);
    burst(s.x + 13, s.y + 13, 22, '#ffd76a', 260, 0.8, 100, 4, true);
  } else if (s.type === 'riddle') {
    // a MIND NODE is one interactive puzzle now â€” see NODES in trials.js
    triStartNode(s.extra | 0, s);
  } else if (s.type === 'secret') {
    // Story rewards remain in the world until prerequisites are earned.
    // Visiting the Cache or Foundry early must never consume a locked item.
    if (!isHero() && s.extra === 'crystal2' && (!G.save.flags.crystal || !G.save.flags.bossPrism)) {
      G.toast(t('weapon_secondlock')); sfx('no'); return;
    }
    if (s.extra === 'connector' && (!weaponOwned('dual') || !G.save.flags.bossAtlas)) {
      G.toast(t('weapon_connectorlock')); sfx('no'); return;
    }
    G.save.flags['sr_' + s.extra] = 1;
    G.statics.splice(G.statics.indexOf(s), 1);
    burst(s.x + 12, s.y + 12, 26, '#ffd76a', 280, 0.8, 100, 4, true);
    if (s.extra === 'crystal2' || s.extra === 'connector') {
      const joined = s.extra === 'connector';
      if (isHero() && !joined) { G.save.flags.crystal = 1; G.save.flags.crystal2 = 1; grantWeapon('joined'); }
      else grantWeapon(joined ? 'joined' : 'dual');
      persist();
      sfx(joined || isHero() ? 'crystalJoin' : 'chargeReady');
      G.flash = Math.max(G.flash, 0.5);
      burst(s.x + 12, s.y + 12, 34, '#ffffff', 320, 1.0, 40, 4, true);
      showItem(t(joined ? 'i_connector' : 'i_crystal2'), t(joined ? 'i_connectord' : 'i_crystal2d'));
      return;
    }
    G.grantRelic(s.extra);
  } else if (s.type === 'trial') {
    trialOpen();
  } else if (s.type === 'vault') {
    const have = ['sigil1', 'sigil2', 'sigil3'].filter(id => relicHas(id)).length;
    if (G.save.flags.vaultOpen || have >= 3) {
      if (!G.save.flags.vaultOpen) {
        G.save.flags.vaultOpen = 1; persist();
        sfx('chest'); G.toast(t('vault_open'));
        burst(s.x + s.w / 2, s.y + 20, 30, '#ffd76a', 300, 0.9, 100, 4, true);
      }
      G.trans = { t: TRANS_DUR, to: 'V1', side: 'R', half: false };
      transSnap = transHeld ? transCv : null;
    } else {
      // the third seal is the one a player can walk past â€” it is the only one
      // not handed over by a fight or a puzzle â€” so the door says where it lies
      // (robot world: the goal arrow names the fight that still holds a seal)
      G.toast(t('vault_locked') + '  ' + have + '/3' + (relicHas('sigil3') || !isHero() ? '' : '  ' + t('vault_where3')));
      sfx('no');
    }
  }
}

// ---------- update ----------
function fxDecay(dt) {
  for (const key of ['songWave','elemPop']) if (G[key]) {
    G[key].t-=dt; if (G[key].t<=0) G[key]=null;
  }
  G.flash = Math.max(0, G.flash - dt * 2.4);
  G.lowGravT = Math.max(0, (G.lowGravT || 0) - dt);   // NULL GRAVITY field
  G.iceT = Math.max(0, (G.iceT || 0) - dt);           // COOLANT FREEZE floor
  G.hudGlitchT = Math.max(0, (G.hudGlitchT || 0) - dt); // DATA CORRUPTION
  G.revT = Math.max(0, (G.revT || 0) - dt);           // MOTHER'S SONG reversal
  G.songLockT = Math.max(0, (G.songLockT || 0) - dt); // Song jammed
  G.darkT = Math.max(0, (G.darkT || 0) - dt);         // TOTAL NULL darkness
  G.revealT = Math.max(0, (G.revealT || 0) - dt);     // Song reveal in the dark
  // the wave leaves fast and slows as it dies â€” an ease-out reads as a blast,
  // a constant speed reads as a hoop being inflated. Same ~250px reach as the
  // old flat 560/s, spent differently.
  for (const r of G.rings) { r.r += (260 + 700 * clamp(r.a / (r.a0 || 0.85), 0, 1)) * dt; r.a -= dt * 2; }
  G.rings = G.rings.filter(r => r.a > 0);
  if (G.coreFlash) { G.coreFlash.t -= dt; if (G.coreFlash.t <= 0) G.coreFlash = null; }
  G.coresFullT = Math.max(0, G.coresFullT - dt);
  if (G.impact) { G.impact.t -= dt; if (G.impact.t <= 0) G.impact = null; }
  if (G.bolt) { G.bolt.t -= dt; if (G.bolt.t <= 0) G.bolt = null; }
}
// How loud a machine's voice loop gets when she is standing right beside it.
const NPC_VOX_CEIL = 0.20;
function tickNPCVox() {
  // proximity mixing: each NPC's voice swells as she draws near, and blooms
  // while it is actually speaking with her
  if (typeof npcVoxTick !== 'function' || !G.statics) return;
  for (const s of G.statics) {
    if (s.type !== 'npc') continue;
    // A DARK UNIT MAKES NO SOUND. The owner: "why is my npc talking even while
    // still deactivated". Every other system in the game knows the difference â€”
    // a unit with no cell reads a note instead of speaking, and its dialogue is
    // HER line rather than its own â€” but the voice loop was mixed purely by
    // distance, so a body that has not been woken yet hummed at you as you
    // walked past it. A machine with its cell pulled is silent; that is the
    // whole point of the errand.
    if (typeof npcLive === 'function' && !npcLive(s)) { npcVoxTick(s.extra, 0); continue; }
    const d = Math.hypot(player.x + player.w / 2 - (s.x + s.w / 2),
                         player.y + player.h / 2 - (s.y + s.h / 2));
    const talking = G.state === 'DIALOG' && G.dialog && G.dialog.npc === s.extra;
    const k = clamp(1 - d / 320, 0, 1);
    // ...AND IT DUCKS UNDER ITS OWN SPEECH RATHER THAN SWELLING INTO IT. The
    // loop used to bloom to 0.85 exactly while this character was talking to
    // her â€” a drone at full gain under the recorded line AND under the text
    // she is trying to read. "its lyrics is too long and destracting from
    // reading the story" is that drone: it is the voice you cannot finish,
    // because it never ends. A voice belongs to a body standing in a room; the
    // moment it has something to SAY, the room's sound gets out of the way.
    //
    // AND THE CEILING COMES DOWN. A voice loop at 0.6 beside a body is not a
    // presence, it is a second piece of music â€” and this game already has one.
    // A machine you are standing next to should be something you notice when
    // you stop, not something you have to talk over.
    npcVoxTick(s.extra, (talking ? 0.12 : k * k) * NPC_VOX_CEIL);
  }
}
function update(dt) {
  // THE INPUT CONTRACT IS FILLED ONCE PER SIMULATION STEP, here rather than in
  // mainLoop, because every harness in tests/ calls update() directly and a
  // struct that only existed inside the real loop would be a contract the game
  // keeps and the tests do not. It goes FIRST, above every early return, so a
  // state that exits before the rest of the body still reads fresh input.
  // See PI / pollInput in js/engine.js.
  if (typeof pollInput === 'function') pollInput();
  if (G.state === 'PURIFY') { updatePurification(dt); return; }
  if (G.purificationReturn > 0) G.purificationReturn = Math.max(0,G.purificationReturn-dt);
  if (G.state === 'REPAIR') { updateRepair(dt); narrativeAudioTick(); return; }
  if(typeof ratchetReleaseUpdate==='function'&&ratchetReleaseUpdate(dt)){narrativeAudioTick();return;}
  if (typeof ComicRewards !== 'undefined' && ComicRewards.tick(dt)) return;
  // THE STORY PANELS (js/panels.js): a story beat's manhwa crops take over at
  // the first safe moment after it â€” never mid-fight, mid-dialogue or mid-crossing
  if (typeof panelsTick === 'function' && panelsTick(dt)) return;
  if (typeof heroMotionGate === 'function' && heroMotionGate(dt)) return;
  if (typeof tutorialTick === 'function') tutorialTick();
  narrativeAudioTick();
  if (typeof menuMsgTick === 'function') menuMsgTick(dt);
  if (G.state === 'PLAY' && typeof sceneCaptionTick === 'function') sceneCaptionTick(dt);
  // the next queued card / note / dialogue opens on the first free PLAY frame
  if (G.state === 'PLAY' && typeof overlayPump === 'function') overlayPump();
  if (G.state === 'PLAY' || G.state === 'DIALOG') { tickNPCVox(); tickCaveLure(); }
  else if (typeof npcVoxQuietAll === 'function') npcVoxQuietAll();
  if (G.state === 'PLAY') {
    G.save.time += dt;
    // a talk spot belongs to the conversation that asked for it; one left by
    // a talk that opened a shop instead must not move her in a later one
    G.talkSpot = null;
    fxDecay(dt);
    rubbleTick(dt);
    if (G.hitStop > 0) {
      if (inP('ATK') && player) player.atkBuf = Math.max(player.atkBuf || 0, 0.2);
      if (inP('JUMP') && player) player.jbuf = Math.max(player.jbuf || 0, 0.12);
      if (inP('PAUSE') || inP('BACK')) { G.state = 'PAUSE'; G.pauseIdx = 0; sfx('ui'); }
      G.hitStop = Math.max(0, G.hitStop - dt); updateParts(dt * 0.25); infEyeUpdate(dt * 0.25); return;
    }
    meetCheck(); if (G.meet) meetStep(dt);
    if (typeof glimpseTick === 'function') glimpseTick(dt);   // NULLFANG seen down the road, once (js/glimpse.js)
    // THE BREAK (js/story-opening.js): the one moment NULLFANG lets go of the
    // order, staged between the sage and the bell. Same shape as the meeting â€”
    // a check that may open it, a step that drives the body by hand.
    if (typeof breakCheck === 'function') { breakCheck(); if (G.break) breakStep(dt); }
    // THE CROSSING IS A MOVE, NOT A CUT (owner, 2026-08-23: "the map... becomes
    // cubicles of rooms connected... instead, it's actual world connected").
    // Every screen edge used to fade the picture to solid black over 0.28s,
    // swap the room at the halfway point, and fade back â€” and the world was
    // frozen for the whole of it. Two rooms joined by a blackout are two
    // rooms; the same two joined by the camera carrying through are a place.
    // The room now swaps on the FIRST frame of the crossing and the outgoing
    // picture is PUSHED off the side she left by (see transSnap in the draw),
    // while the world underneath keeps running â€” so her walk never stops.
    if (G.trans) {
      G.trans.t -= dt;
      if (!G.trans.half) {
        G.trans.half = true; applyTransition();
        // Arrival panels own the same simulation step as the room swap. The
        // old early tick saw the departing room and leaked one playable frame.
        if (typeof panelsTick === 'function' && panelsTick(dt)) return;
      }
      if (G.trans.t <= 0) G.trans = null;
    }
    {
      // the chamber hold: the world keeps breathing, she does not move
      if (G.bossEntry) {
        G.bossEntry.t += dt;
        if (G.bossEntry.t >= G.bossEntry.dur || !G.boss || G.boss.st !== 'dorm') G.bossEntry = null;
        else if (player) player.vx = 0;
      }
      if (typeof updateRoarFX === 'function') updateRoarFX(dt);
      if (typeof updateBossVfx === 'function') updateBossVfx(dt);
      if (typeof updateInsects === 'function') updateInsects(dt);   // the small life of the place (js/insects.js)
      // THE CACHE GATE: the floor entrance stays open until she is truly
      // inside â€” on her feet, clear of the hole â€” and only then does the
      // hardlight bridge snap across behind her and seal the arena
      if (G.roomId === 'X1' && !G.x1Bridge && G.boss && !G.boss.dead) {
        const hx0 = 6 * TILE;
        // backstop: any other way in seals the moment she clears the floor
        if (!player.dead && player.y + player.h <= 15 * TILE - 2) {
          G.x1Bridge = true;
          sfx('cast'); cam.shake = Math.max(cam.shake, 3);
          for (let i = 0; i < 10; i++)
            addPart(hx0 + rnd(0, 3 * TILE), 15 * TILE + rnd(-3, 3),
              rnd(-40, 40), rnd(-50, 20), 0.5, '#37ffd0', 2.4, 200, true);
        }
      }
      // WHAT THE BLOB LEAVES BEHIND. It spreads for a moment, sits, and dries
      // â€” and standing in it costs a core. It is the only thing in the game
      // that makes NOT moving the mistake.
      if (G.pools && G.pools.length) {
        for (let i = G.pools.length - 1; i >= 0; i--) {
          const q = G.pools[i];
          q.t -= dt;
          if (q.t <= 0) { G.pools.splice(i, 1); continue; }
          // ...and what the FOUNDRY leaves behind uses the same list (kingdom
          // C's moves, js/entities.js: cinder / slagsplash / pour). A poured
          // runnel is not a drip: it RUNS, fast, to the width its own spill
          // had and no further â€” so the spread rate and the ceiling are per
          // pool now instead of one pair of constants for the only thing that
          // ever made one. An old-style pool passes neither and is unchanged.
          q.r = Math.min(q.rMax || 26, q.r + (q.hot ? SLAG_SPREAD : 34) * dt);
          if (!player.dead && player.iT <= 0 && player.on
              && Math.abs(player.x + player.w / 2 - q.x) < q.r
              && Math.abs(player.y + player.h - q.y) < 16)
            player.hurt(DF().edmg, q.x, q.hot ? 'foundry.slag' : 'blob.pool');
        }
      }
      if (G.plats) for (const pl of G.plats) pl.update(dt);
      if (typeof k2Update === 'function') k2Update(dt);   // the swamp: raft, water, insects (conduits-road.js)
      if (typeof swUpdate === 'function') swUpdate(dt);   // the sewer: lift, channels (sewer.js)
      if (typeof humUpdate === 'function') humUpdate(dt);   // the Hum: the venom's clock, the forge (hum-road.js)
      if (!(typeof isHero === 'function' && isHero())) ceilWeather(dt, G.roomDef.zone);
      sawHum(dt);
      updateTutor(dt);
      if (typeof openingTick === 'function') openingTick(dt);
      updateLesson(dt);
      if (typeof updateArmLesson === 'function') updateArmLesson(dt);   // a new arm teaches itself (js/armlesson.js)
      // during a finishing blow she is driven, not steered â€” the choice was the
      // input, and nothing the player does now can fumble it
      if (G.finish && typeof updateFinisher === 'function') updateFinisher(dt);
      else if (G.climb) climbStep(dt);          // the ledge arc: driven, controls held
      else player.update(dt);
      if (typeof platRide === 'function') platRide(player);
      checkEvo();
      // shuriken regen: the suit condenses static into a fresh star over time,
      // so running dry is a lull, never a dead end
      if (starCount() < starMax()) {
        G.starRegenT = (G.starRegenT || 0) + dt;
        if (G.starRegenT >= STAR_REGEN_T) {
          G.starRegenT = 0; starSet(starCount() + 1);
          sfx('pick');
          burst(player.x + player.w / 2, player.y + 10, 8, ELEM.zizt.glow, 160, 0.35, 60, 2, true);
        }
      } else G.starRegenT = 0;
      if (bossActive()) player.x = clamp(player.x, 4, G.roomDef.w * TILE - player.w - 4);
      for (const e of G.enemies) if (!e.dead) e.update(dt);
      if (G.saws) for (const sw of G.saws) sw.update(dt);
      if (typeof updatePets === 'function') updatePets(dt);
      if (typeof updateBrDelta === 'function') updateBrDelta(dt);
      if (typeof updateSpoilQ === 'function') updateSpoilQ(dt);
      if (typeof updateWake === 'function') updateWake(dt);
      if (typeof updateGateWalk === 'function') updateGateWalk(dt);
      G.enemies = G.enemies.filter(e => !e.dead);
      if (G.boss) G.boss.update(dt);
      if (typeof packStep === 'function') packStep(dt);       // her called wolf (js/packcall.js)
      for (const p of G.projs) if (!p.dead) p.update(dt);
      G.projs = G.projs.filter(p => !p.dead);
      if (typeof crescentStep === 'function') crescentStep(dt);
      for (const w of G.wrecks) if (!w.dead) w.update(dt);
      G.wrecks = G.wrecks.filter(w => !w.dead);
      // recharge-pod sequence: robot slides in, cables hook on, cores refill
      if (G.recharge) {
        const rc = G.recharge;
        if (rc.phase === 'dock') {
          // slide the robot to the pod centre and settle it in
          rc.dockT -= dt;
          player.x = lerp(player.x, rc.x - player.w / 2, Math.min(1, dt * 13));
          if (chance(0.3)) addPart(rc.x + rnd(-14, 14), rc.y + rnd(-4, 26), rnd(-10, 10), rnd(-30, 10), 0.3, '#8ff6ff', 2, 0, true);
          if (rc.dockT <= 0) {
            // clamp in, cables snap on, surge begins
            rc.phase = 'charge';
            player.x = rc.x - player.w / 2;
            sfx('cast'); G.flash = Math.max(G.flash, 0.16);
            burst(rc.x, rc.y + 8, 16, '#8ff6ff', 220, 0.5, 60, 3, true);
          }
        } else {
          rc.t -= dt; rc.tick -= dt;
          player.x = rc.x - player.w / 2;
          if (rc.tick <= 0 && player.cores < player.maxCores()) {
            rc.tick = 0.18;
            player.cores++;
            G.coreFlash = { i: player.cores - 1, t: 0.5 };
            G.flash = Math.max(G.flash, 0.12);
            sfx('heal');
            burst(player.x + 12, player.y + 18, 10, '#aef7d8', 180, 0.4, 100, 3, true);
          }
          if (chance(0.6)) addPart(rc.x + rnd(-16, 16), rc.y + rnd(-36, 4), rnd(-30, 30), rnd(-70, 20), 0.3, '#8ff6ff', 2.5, 0, true);
          if (rc.t <= 0) {
            G.recharge = null;
            if (player.cores >= player.maxCores()) G.coresFullT = 0.9;
            G.toast(t('rested'));
          }
        }
      }
      for (const p of G.pickups) if (!p.dead) p.update(dt);
      for (const p of G.pickups) if (p.dead && p.flagKey) G.save.flags[p.flagKey] = 1;
      G.pickups = G.pickups.filter(p => !p.dead);
      G.near = findNear();
      // UP AT THE GATES WALKS HER IN. Checked before the ordinary interact, and
      // only when she is standing on the ground in front of them â€” pressing up
      // anywhere else in the room does what it always did.
      if (player.on && inP('UP') && typeof gateEnter === 'function' && gateEnter()) { /* she is going */ }
      // (not while the pod holds her: a second press used to restart the rest
      // from the top, so a player who pressed twice never finished resting)
      else if (G.near && !G.recharge && (inP('INT') || (inP('UP') && player.on))) doInteract(G.near);
      hazardRescueStep(dt);
      ringWakeStep(dt);
      if (typeof alphaCall === 'function') alphaCall(dt);
      checkTransitions();
      // chapter one's road: the wards' faces, the quarry's return, the bound
      // machines waiting, the cleansing light (js/progress.js)
      if (typeof progressTick === 'function') progressTick(dt);
      if (G.winT > 0) {
        G.winT -= dt;
        // the reel plays in the gap the win screen was already waiting through
        if (G.winT <= 0 && !(typeof startEndingReel === 'function' && startEndingReel())) {
          G.state = 'WIN'; setMusic('winTheme');
        }
      }
      if (G.state === 'PLAY') {
        if (inP('MAP')) { if (mapUnlocked()) { G.state = 'MAP'; sfx('ui'); } else { sfx('no'); if (!(G.mapNoT > 0)) { G.mapNoT = 4; G.toast(t('map_locked')); } } }
        if (G.mapNoT > 0) G.mapNoT -= dt;
        if (inP('BRAID')) { G.state = 'BRAID'; braidView.ready = false; sfx('ui'); }
        else if (inP('CREST')) { G.state = 'CREST'; G.crestIdx = 0; sfx('ui'); }
        else if (inP('SKILL')) { G.state = 'SKILLS'; G.skillIdx = 0; sfx('ui'); }
        else if (inP('TREE') && typeof ptOpen === 'function') ptOpen('PLAY');
        // OPTIONS / START OPENS HER CHARACTER MENU (js/charmenu.js, owner 2026-11-28), on the page she
        // last had open; the hero's world keeps its pause list
        else if (inP('PAUSE')) { if (typeof cmOpen === 'function' && !isHero()) cmOpen(); else { G.state = 'PAUSE'; G.pauseIdx = 0; sfx('ui'); } }
      }
    }
    if (player && G.roomDef) vlinkCam(dt);
    updateCam(player.x + player.w / 2, player.y + player.h / 2, G.roomDef.w * TILE, G.roomDef.h * TILE, dt);
    updateParts(dt);
    infEyeUpdate(dt);
    for (const tt of G.toasts) tt.t -= dt;
    G.toasts = G.toasts.filter(tt => tt.t > 0);
    if (G.zoneToast) { G.zoneToast.t -= dt; if (G.zoneToast.t <= 0) G.zoneToast = null; }
  }
  else if (G.state === 'DEAD') {
    updateParts(dt); fxDecay(dt); infEyeUpdate(dt);
    G.deadT -= dt;
    if (G.deadT <= 0) respawn();
  }
  else if (G.state === 'DIALOG') {
    // a conversation that opened on its own (Servo's first say comes a beat
    // after his waking) still puts her beside him, not inside him
    const dd = G.dialog;
    if (dd && dd.npc && !dd._spotted) {
      dd._spotted = 1;
      const sp = !G.talkSpot && (G.statics || []).find(q => q.type === 'npc' && q.extra === dd.npc);
      if (sp) npcTalkSpot(sp);
    }
    talkSpotStep(dt);
    dialogUpdate(dt);   // paged, typed, mash-proof: js/overlay.js
  }
  else if (G.state === 'OFFER') updateOffer(dt);
  else if (G.state === 'BRAID') {
    if (inP('BRAID') || inP('BACK') || inP('PAUSE')) { G.state = 'PLAY'; braidView.ready = false; sfx('ui'); }
    else updateBraidView(dt);
  }
  // the character menu's pages turn on the bumpers before a page reads its own keys (js/charmenu.js)
  else if (typeof cmUpdate === 'function' && cmUpdate(dt)) {}
  else if (G.state === 'MAP') {
    if (G.mapBtnNew > 0) G.mapBtnNew = 0;
    if (inP('MAP') || inP('BACK') || inP('PAUSE')) { G.state = 'PLAY'; mapView.ready = false; sfx('ui'); }
    else updateMap(dt);
  }
  else if (G.state === 'BAG') updateBag();
  else if (G.state === 'CREST') updateCrest();
  else if (G.state === 'FILMS') updateFilms();
  else if (G.state === 'SHOP') updateShop();
  else if (G.state === 'FERRY') k2FerryUpdate();
  else if (G.state === 'SKILLS') updateSkills();
  else if (G.state === 'TREE') updateTree();
  else if (G.state === 'RELICS') updateRelics();
  else if (G.state === 'TRIAL') updateTrial(dt);
  else if (G.state === 'PAUSE') updatePause();
  else if (G.state === 'TCFG') updateTouchCfg();
  else if (G.state === 'CINE') updateCine(dt);
  else if (G.state === 'CUT') updateCut(dt);
  else if (G.state === 'PANELS') updatePanels(dt);
  else if (G.state === 'PANELLIST') updatePanelList();
  else if (G.state === 'MENU') updateMenu();
  else if (G.state === 'LANGSEL') updateLangSel();
  else if (G.state === 'DIFF') updateDiff();
  else if (G.state === 'WHO') updateWho();
  else if (G.state === 'CTRL') updateCtrl();
  else if (G.state === 'INTRO') {
    G.introT += dt;
    if (inP('OK') || inP('ATK') || inP('BACK') || G.introT > 12.4) { G.state = 'PLAY'; sfx('ok'); }
  }
  else if (G.state === 'MORE') updateMore();
  else if (G.state === 'KEND') updateK1End(dt);
  else if (G.state === 'WIN') { if (inP('OK')) { G.state = 'MENU'; G.menuIdx = 0; setMusic('title'); } }
  else if (G.state === 'GAMEOVER') {
    if (inP('OK')) { wipeSave(G.save && G.save.theme); G.save = null; G.state = 'MENU'; G.menuIdx = 0; setMusic('title'); }
  }
}
function updateMore() {
  const L = moreLayout();
  if (inP('UP')) { G.moreIdx = (G.moreIdx + L.rows.length - 1) % L.rows.length; sfx('ui'); }
  if (inP('DOWN')) { G.moreIdx = (G.moreIdx + 1) % L.rows.length; sfx('ui'); }
  // BACK always just returns her to the room. A player who wants to keep
  // playing the part they have must never have to go through the sales pitch
  // to get there, and the pad's cancel button is where they will look first.
  if (inP('BACK') || inP('PAUSE')) { G.state = 'PLAY'; sfx('ui'); return; }
  if (inP('OK') || inP('ATK') || inP('JUMP')) {
    if (L.rows[G.moreIdx] === 'demo_get' && DEMO_URL) {
      try { window.open(DEMO_URL, '_blank', 'noopener'); } catch (e) {}
    }
    G.state = 'PLAY'; sfx('ok');
  }
}
function menuOptions() {
  // "Play" always leads to the Who-are-you chooser (per-character saves) â€”
  // unless this build is LOCKED to one game, where the menu speaks plainly:
  // Continue (if that game has a save) and New Game (story from the top)
  const lk = gameLock();
  if (lk) {
    const opts = [];
    if (loadStored(lk)) opts.push('continue');
    opts.push('newgame');
    // THE OPENING, ON DEMAND. It played once, on the first boot ever, and after
    // that a returning player never saw it again â€” which is most boots, for the
    // person who has been testing the game all week. It is a piece of the game,
    // not a one-time gate: it belongs on the menu like everything else.
    if (lk !== 'hero') opts.push('film');
    return opts.concat(['controls', 'lang', 'bright', 'sound', 'music']);
  }
  return ['play', 'controls', 'lang', 'bright', 'sound', 'music'];
}
// ---------------------------------------------------------------------------
// SCREEN BRIGHTNESS â€” a real setting, because a game this dark cannot be
// mastered on one screen and shipped to another.
//
// MEASURED, over eight rooms: mean frame luminance 13-22 out of 255, and in
// SEVEN of the eight the MEDIAN PIXEL IS ZERO â€” between 62% and 80% of every
// screen is within a hair of black. On a desktop monitor in a dim room that is
// atmosphere. On a phone, which is where this game is actually played and often
// in daylight, it is a black rectangle with a cat in it. The owner's word for
// it, three times: "all so dark".
//
// The lift is a SCREEN composite, not a brightness multiply, and that choice is
// the whole point: multiplying a black pixel by anything leaves it black, which
// is why a CSS brightness filter does nothing for a frame that is 70% black.
// screen(dst, g) = 1-(1-dst)(1-g) raises the floor to g and leaves a white
// highlight white â€” it lifts exactly the region that is missing and nothing
// else. One fillRect a frame, so it costs nothing on the phone it is for.
//
// It is a SETTING and not a new constant because I cannot see his screen, and
// the last three attempts to guess a number from here were all still too dark.
const BRIGHT_STEPS = [0, 16, 30, 46, 66];      // the black floor each step lifts to
const BRIGHT_NAMES = ['bright_0', 'bright_1', 'bright_2', 'bright_3', 'bright_4'];
function brightIdx() {
  const v = (typeof BRIGHT_SET === 'number') ? BRIGHT_SET : 2;
  return Math.max(0, Math.min(BRIGHT_STEPS.length - 1, v));
}
// Default 3, not the middle. The middle is a compromise between a screen I can
// see and one I cannot, and the one I cannot is the one being played on.
let BRIGHT_SET = 3;
// THE LIFT IS ADAPTIVE NOW (2026-08-30). It was written for frames whose
// median pixel was zero, and it fixed them. Then the painted plates were freed
// from the grade and the lit rooms arrived on screen at a mean of 60-70 RAW â€”
// and the same constant 46 was still being screened over them, which is the
// grey film the critic's pass photographed in every room: out = 46 + 0.82*raw
// turns a warm workshop into milk. So the floor is now a function of how dark
// the frame actually is: a cave at raw 10 keeps the full lift (cavedark's
// numbers are unchanged), a lit room at raw 66 gets almost none, and the
// setting still scales the ceiling. Measured every half second off a 24x14
// downsample of the world â€” one small readback, not one per frame â€” and
// eased so a room change never pops.
let LIFT_K = 1, LIFT_NEXT = 0, LIFT_CV = null, LIFT_MID = null, LIFT_ROOM = null, LIFT_N = 0;
const LIFT_LIT = 72, LIFT_SPAN = 48;   // raw mean >= 72: no lift; <= 24: full
// THE LOOK IS RARE, AND IT IS SMALL (owner, 2026-11-15, on the APK: "the
// screen was not very smooth when it moved"). Reading a canvas back is the one
// thing in this file a phone's GPU cannot do in passing: everything it has been
// asked to draw must be finished first, and then the pixels are copied out to
// the CPU, with the frame waiting. This did that twice a second for as long as
// the game ran â€” and it did it to the WHOLE frame, because drawing a GPU canvas
// into a CPU one copies all of it out before the 24x14 is made.
//   - how dark a room is changes when the room does. So: three looks in the
//     first second and a half of a room, as before, then one every three
//     seconds â€” a sixth of the readbacks while she is simply playing;
//   - the frame is shrunk on the GPU first, into a canvas large enough to stay
//     on it (a small canvas is a CPU canvas), and only that is copied out:
//     a twelfth of the bytes or less.
// The number it produces is the same mean it always was.
function liftProbe() {
  const now = performance.now();
  // NOT WHILE THE CAMERA IS STILL ARRIVING (owner, 2026-11-15: "the screen
  // still glitches when I transition from one room to another... when the
  // camera moves, it glitches a little bit"). The first look at a new room was
  // 120 ms in â€” the fourth to eighth frame of the crossing, with the camera
  // mid-travel â€” and a look is a readback: measured 17 ms on a desk, several
  // times that on a phone's GPU, in exactly the frames the eye is following
  // the picture. It waits 0.7 s now, until the frame has come to rest; the
  // lift it carries in from the last room holds for that long, eased.
  // ...and a SEAMLESS shaft is one place: crossing its line starts no new
  // settling at all â€” the cadence it was on simply continues.
  if (G.roomId !== LIFT_ROOM) {
    const seamless = !!(G.vlinkLast && G.vlinkLast.clk != null && simNow() - G.vlinkLast.clk < 0.5 && simNow() >= G.vlinkLast.clk);
    LIFT_ROOM = G.roomId;
    if (!seamless) { LIFT_N = 0; LIFT_NEXT = now + 700; } else LIFT_NEXT = Math.max(LIFT_NEXT, now + 700);
  }
  if (now < LIFT_NEXT) return;
  const settling = LIFT_N < 3;
  LIFT_NEXT = now + (settling ? 500 : 3000); LIFT_N++;
  try {
    if (!LIFT_CV) { LIFT_CV = document.createElement('canvas'); LIFT_CV.width = 24; LIFT_CV.height = 14; }
    if (!LIFT_MID) { LIFT_MID = document.createElement('canvas'); LIFT_MID.width = 288; LIFT_MID.height = 168; }
    const m = LIFT_MID.getContext('2d');
    m.drawImage(c.canvas, 0, 0, 288, 168);
    const x = LIFT_CV.getContext('2d', { willReadFrequently: true });
    x.drawImage(LIFT_MID, 0, 0, 24, 14);
    const d = x.getImageData(0, 0, 24, 14).data;
    let L = 0;
    for (let i = 0; i < d.length; i += 4) L += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    L /= 24 * 14;
    const want = clamp((LIFT_LIT - L) / LIFT_SPAN, 0, 1);
    // the sparse looks carry more each, so the lift follows her out of a lit
    // corner in about the time it used to
    LIFT_K += (want - LIFT_K) * (settling ? 0.35 : 0.7);
    G.liftLooks = (G.liftLooks | 0) + 1;
  } catch (e) { LIFT_K = 1; }             // a tainted canvas keeps the old behaviour
}
// THE LIFT KEEPS BLACK BLACK IN A LIT ROOM (owner, 2026-11-30, of the spider cave: "color
// saturation and contrast is horrible !!!!"). A flat floor is the right tool for the frame it
// was written for â€” a cave at raw 10, where without it there is nothing â€” and the wrong one for
// the half-lit rooms in between, where it was still screening grey 15-25 over every pixel:
// measured, the darkest 2% of the Meadows, the Foundry, the Conduits, the Nest and the hive sat at
// 41-50 out of 255, half of that the lift's, and their colour went with it. So the floor now falls
// off as the SQUARE of how dark the frame is (a dark cave keeps all of it, tests/cavedark.cjs's
// silhouette floor is unchanged), and the light the setting asks for in between comes from the
// frame screened over ITSELF: a pixel rises in proportion to its own value, so a dark one gets
// brighter, black stays black and a colour stays the colour it was. The frame's mean is about
// where it was; its blacks and its colour are back.
const LIFT_SELF = 0.9;
function drawScreenLift() {
  const g0 = BRIGHT_STEPS[brightIdx()];
  if (!g0) return;
  liftProbe();
  const K = LIFT_K, g = Math.round(g0 * K * K), a = Math.min(1, (g0 / 46) * K * (1 - K) * LIFT_SELF);
  if (g < 2 && a < 0.02) return;
  c.save();
  c.globalCompositeOperation = 'screen';
  if (a >= 0.02) { c.globalAlpha = a; c.drawImage(c.canvas, 0, 0, 960, 540); c.globalAlpha = 1; }
  if (g >= 2) { c.fillStyle = 'rgb(' + g + ',' + g + ',' + g + ')'; c.fillRect(0, 0, 960, 540); }
  c.restore();
}
function gameLock() { return (typeof window !== 'undefined' && window.GAME_LOCK) || null; }
function updateMenu() {
  const opts = menuOptions();
  // U (or the on-screen banner) takes the newer build
  if (G.updateReady && inP('CLAW')) { sfx('ok'); applyUpdate(); return; }
  if (G.updateReady) {
    // on the title screen there is nothing to lose: count down and refresh
    G.autoUpdT = (G.autoUpdT == null ? 3.5 : G.autoUpdT - 1 / 60);
    if (G.autoUpdT <= 0) { applyUpdate(); return; }
  }
  if (inP('DOWN')) { G.menuIdx = (G.menuIdx + 1) % opts.length; sfx('ui'); }
  if (inP('UP')) { G.menuIdx = (G.menuIdx + opts.length - 1) % opts.length; sfx('ui'); }
  if (inP('OK')) {
    const o = opts[G.menuIdx]; sfx('ok');
    if (o === 'play') { G.whoIdx = 0; G.state = 'WHO'; }
    else if (o === 'continue') {
      const s2 = loadStored(gameLock());
      if (s2) { G.pendTheme = gameLock(); startGame(s2); }
    } else if (o === 'newgame') {
      // a truly new game: the old save goes, the story plays again, and
      // only then does the difficulty screen hand over the controls
      const lk2 = gameLock();
      G.pendTheme = lk2; wipeSave(lk2); G.diffIdx = 1;
      if (lk2 !== 'hero') {
        try { localStorage.removeItem('cb_intro_seen'); } catch (e) {}
        G.afterCine = 'DIFF'; startCine();
      } else G.state = 'DIFF';
    }
    else if (o === 'film') { G.afterCine = null; startCine(); }
    else if (o === 'controls') { G.ctrlBack = 'MENU'; G.state = 'CTRL'; }
    else if (o === 'lang') { openLangSel('MENU'); }
    else if (o === 'bright') {
      // steps round, like every other toggle on this menu â€” and it applies the
      // moment it changes, with the menu itself lit by it, so the choice is
      // made by LOOKING rather than by reading a number
      BRIGHT_SET = (brightIdx() + 1) % BRIGHT_STEPS.length; saveMeta();
    }
    else if (o === 'sound') { MUTED = !MUTED; saveMeta(); }
    else if (o === 'music') {
      MUSIC_ON = !MUSIC_ON; saveMeta();
      const nm = MUS.name;
      if (!MUSIC_ON) stopRecorded();
      else if (nm) { MUS.name = null; setMusic(nm); }
    }
  }
}
// language picker â€” a clear list, live preview, easy to change back (works like a toggle)
function openLangSel(back) {
  G.langBack = back || 'MENU';
  G.langIdx = Math.max(0, LANGS.findIndex(l => l.id === LANG));
  G.state = 'LANGSEL';
}
function updateLangSel() {
  if (inP('DOWN')) { G.langIdx = (G.langIdx + 1) % LANGS.length; LANG = LANGS[G.langIdx].id; saveMeta(); sfx('ui'); }
  if (inP('UP')) { G.langIdx = (G.langIdx + LANGS.length - 1) % LANGS.length; LANG = LANGS[G.langIdx].id; saveMeta(); sfx('ui'); }
  if (inP('OK') || inP('BACK')) { sfx('ok'); saveMeta(); G.state = G.langBack || 'MENU'; }
}
function updateDiff() {
  if (inP('DOWN')) { G.diffIdx = (G.diffIdx + 1) % 3; sfx('ui'); }
  if (inP('UP')) { G.diffIdx = (G.diffIdx + 2) % 3; sfx('ui'); }
  if (inP('BACK')) { G.state = gameLock() ? 'MENU' : 'WHO'; sfx('ui'); return; }
  if (inP('OK')) {
    sfx('ok');
    const s = newSave(G.diffIdx);
    s.theme = G.pendTheme || 'robo';
    startGame(s);
  }
}
function updateWho() {
  if (inP('LEFT') || inP('RIGHT')) { G.whoIdx = 1 - G.whoIdx; sfx('ui'); }
  if (inP('BACK')) { G.state = 'MENU'; sfx('ui'); return; }
  if (inP('OK')) {
    sfx('ok');
    G.pendTheme = G.whoIdx ? 'hero' : 'robo';
    const stored = loadStored(G.pendTheme);
    if (stored) startGame(stored);            // continue this character's voyage
    else { G.diffIdx = 1; G.state = 'DIFF'; }  // fresh voyage â†’ pick difficulty
  }
}
function pauseHasTouch() { return typeof TOUCH !== 'undefined' && TOUCH.enabled; }
// ===========================================================================
// THE PACE DIAL. The one assist that matters most for the player this game is
// actually for, and the cheapest: one multiplier on dt slows every telegraph
// in the game at once â€” including the ones nobody has tuned yet â€” without
// touching a single enemy constant or making anybody invincible.
//
// It is SEPARATE from the difficulty presets on purpose. Kitten bundles seven
// cores, weak enemies and a quarter of the damage into one switch, so a child
// who needs nothing but more time to react has to accept being nearly
// unkillable, and loses the achievement along with the challenge. Celeste's
// designer found the assists that matter are the in-between ones â€” 20% slower,
// one extra dash â€” the ones that let a player tune rather than trivialise.
//
// It is worded without judgement, it says what it does, and it is reachable
// mid-fight from the pause menu rather than buried in a new-game choice.
// ===========================================================================
const PACE_STEPS = [1, 0.9, 0.8, 0.7];
function paceK() {
  const i = (G.save && G.save.pace) | 0;
  return PACE_STEPS[clamp(i, 0, PACE_STEPS.length - 1)] || 1;
}
function paceLabel() { return Math.round(paceK() * 100) + '%'; }
// ONE LIST, READ BY BOTH THE DRAWING AND THE KEYS.
//
// It used to be two: a literal array in the draw and a chain of index
// comparisons in the update, plus the row count written down a third time as
// `pauseHasTouch() ? 10 : 9`. Adding a row meant editing eight numbers in three
// places and getting all of them right â€” which is why no row was ever added,
// and why there was no way to restart a run.
function pauseItems() {
  const it = [
    { id: 'resume', label: t('resume') },
    { id: 'map', label: t('pm_map') },
    { id: 'bag', label: t('pm_bag') },
    { id: 'crests', label: t('pm_crests'), lo: 'crest' },
    { id: 'skills', label: t('pm_skills') },
    // HER SKILL TREES (js/packtree.js): the Pack's ladder, and room for the trees that join it
    { id: 'tree', label: t('pk_menu') },
    { id: 'relics', label: t('pm_relics'), lo: 'relic' },
    { id: 'ctrl', label: t('ctl_title') },
    { id: 'pace', label: t('pace') + ':  ' + paceLabel() + '   â—‚ â–¸', arrows: 1, hint: t('pace_d') },
    { id: 'qual', label: t('qual') + ':  ' + qualLabel() + '   â—‚ â–¸', arrows: 1, hint: t('qual_d').replace('%s', DEVICE.form) },
  ];
  // READING (js/reveal.js): how fast words type out, and the switch that
  // stops every drift and typewriter at once. Same row shape as the dials.
  if (typeof textSpeedId === 'function') {
    it.push({ id: 'tspd', label: t('tx_speed') + ':  ' + t('tx_' + textSpeedId()) + '   â—‚ â–¸', arrows: 1, hint: t('tx_speed_d') });
    it.push({ id: 'rmot', label: t('tx_motion') + ':  ' + (reduceMotion() ? t('on') : t('off')) + '   â—‚ â–¸', arrows: 1, hint: t('tx_motion_d') });
  }
  it.push({ id: 'films', label: t('film_title') });
  if (!isHero()) it.push({ id: 'comics', label: LANG === 'ar' ? 'Ø°ÙƒØ±ÙŠØ§Øª Ø§Ù„Ù…Ø§Ù†Ù‡ÙˆØ§' : 'Manhwa memories' });
  // the approved manhwa's panels, replayable once seen (js/panels.js)
  if (!isHero() && typeof panelsSeenList === 'function' && panelsSeenList().length) it.push({ id: 'panels', label: t('pn_menu') });
  if (pauseHasTouch()) it.push({ id: 'touch', label: t('tl_title') });
  // THE PICTURE'S GESTURES, AND THE WAY OUT OF THEM. A control the player
  // cannot see is a control the player must be able to switch off: the picture
  // answers taps and swipes now (js/touch.js, THE PICTURE IS THE REST OF THE
  // CONTROLLER), and a thumb that rests on the glass should not have to learn
  // to hover. Same row shape as the pace and quality dials, so the pause menu's
  // one geometry keeps covering its tap target.
  if (pauseHasTouch()) it.push({ id: 'gest', label: t('gest') + ':  ' + (G.save && G.save.gestOff ? t('off') : t('on')) + '   â—‚ â–¸', arrows: 1, hint: t('gest_d') });
  it.push({ id: 'restart', label: t('pm_restart'), icon: 'â†»', warn: 1, hint: t('pm_restart_d') });
  it.push({ id: 'quit', label: t('to_menu'), icon: 'â»', warn: 1, out: 1 });
  return it;
}
// ...and one geometry, read by the drawing AND by the tap targets. They used to
// be written out separately, which is how the touch hit-boxes ended up testing
// for seven rows at a 40 px pitch against a menu that had ten at a different
// one: on a phone the pause menu selected the wrong line.
// one line: WORLD <id> Â· <lean> Â· <laws>. A run with no fork yet leans nowhere.
function pauseWorldLine() {
  const u = (typeof universe === 'function' && universe()) || null;
  if (!u) return '';
  const lean = u.depth === 0 ? 'â€”'
    : (u.mercy >= u.sever && u.mercy >= u.red) ? t('br_mercy')
    : (u.sever >= u.red) ? t('br_sever') : t('br_red');
  const laws = (u.anom || []).map(a => (typeof BR_ANOM !== 'undefined' && BR_ANOM[a]) ? BR_ANOM[a].n : a).join(' Â· ');
  return t('pm_world') + ' ' + u.id + '   Â·   ' + lean + (laws ? '   Â·   ' + laws : '');
}
// TWO COLUMNS ONCE ONE IS TOO TALL. With the reading options the list reached
// seventeen rows on a phone: an 18 px pitch, 10 px type, and every row's hint
// written over the row below it. Past PAUSE_ONE_COL rows the menu splits â€”
// going places on the left, how the game behaves on the right â€” and the
// selected row's hint gets a line of its own under both. `items` is in
// navigation order (left column, then right), so UP/DOWN, the touch hit-test
// and the drawing all walk the same list; pos(i) is the one geometry.
const PAUSE_ONE_COL = 12;
const PAUSE_SETTING = { ctrl: 1, touch: 1 };
function pauseLayout() {
  const all = pauseItems();
  if (all.length <= PAUSE_ONE_COL) {
    const step = Math.min(40, Math.floor(322 / all.length)), y0 = 322 - (all.length - 1) * step / 2;
    return { items: all, step, y0, cols: 1, colW: 360, split: all.length, pos: i => ({ x: 480, y: y0 + i * step }) };
  }
  const left = all.filter(it => !(it.arrows || PAUSE_SETTING[it.id]));
  const right = all.filter(it => it.arrows || PAUSE_SETTING[it.id]);
  const items = left.concat(right), rows = Math.max(left.length, right.length);
  const step = Math.min(40, Math.floor(296 / rows)), y0 = 188 + step / 2;
  const rtl = typeof isRTL === 'function' && isRTL();
  // reading order: the first column is the one a reader starts from
  const xa = rtl ? 662 : 298, xb = rtl ? 298 : 662;
  return { items, step, y0, cols: 2, colW: 340, split: left.length,
    pos: i => i < left.length ? { x: xa, y: y0 + i * step } : { x: xb, y: y0 + (i - left.length) * step } };
}
function updatePause() {
  const PL = pauseLayout(), pm = PL.items, n = pm.length;
  if (inP('DOWN')) { G.pauseIdx = (G.pauseIdx + 1) % n; G.pauseConfirm = null; sfx('ui'); }
  if (inP('UP')) { G.pauseIdx = (G.pauseIdx + n - 1) % n; G.pauseConfirm = null; sfx('ui'); }
  if (inP('PAUSE')) { G.pauseConfirm = null; G.state = 'PLAY'; return; }
  // BACK CLOSES IT TOO (owner, 2026-11-29, on a phone: "Can't close"). The
  // round âœ• a phone shows over every menu presses BACK, and this was the one
  // screen that answered only PAUSE â€” Esc is both on a keyboard, so it never
  // showed at a desk. A waiting Restart/Quit confirm is cancelled first.
  if (inP('BACK')) {
    if (G.pauseConfirm) { G.pauseConfirm = null; sfx('ui'); return; }
    if (typeof cmClose === 'function') cmClose(); else G.state = 'PLAY';
    return;
  }
  // in two columns, LEFT/RIGHT on a plain row crosses to the other column (a
  // dial row keeps them for its value)
  const cur0 = pm[G.pauseIdx] || pm[0];
  if (PL.cols === 2 && !cur0.arrows && (inP('LEFT') || inP('RIGHT'))) {
    const inLeft = G.pauseIdx < PL.split, row = inLeft ? G.pauseIdx : G.pauseIdx - PL.split;
    const other = inLeft ? [PL.split, n - 1] : [0, PL.split - 1];
    G.pauseIdx = Math.min(other[1], other[0] + row); G.pauseConfirm = null; sfx('ui');
    return;
  }
  const cur = pm[G.pauseIdx] || pm[0];
  if (cur.id === 'pace' && (inP('LEFT') || inP('RIGHT'))) {
    const d = inP('RIGHT') ? 1 : -1, n2 = PACE_STEPS.length;
    G.save.pace = ((((G.save.pace | 0) + d) % n2) + n2) % n2;
    sfx('ui'); persist();
  }
  if (cur.id === 'qual' && (inP('LEFT') || inP('RIGHT'))) { qualCycle(); sfx('ui'); }
  if (cur.id === 'tspd' && (inP('LEFT') || inP('RIGHT') || inP('OK'))) {
    textSpeedCycle(inP('LEFT') ? -1 : 1); sfx('ui'); persist();
    return;                           // the row cycles; it does not also fire
  }
  if (cur.id === 'rmot' && (inP('LEFT') || inP('RIGHT') || inP('OK'))) {
    reduceMotionToggle(); sfx('ui'); persist();
    return;
  }
  if (cur.id === 'gest' && (inP('LEFT') || inP('RIGHT') || inP('OK'))) {
    G.save.gestOff = G.save.gestOff ? 0 : 1;
    if (G.save.gestOff && typeof tGestureRelease === 'function') tGestureRelease();
    sfx('ui'); persist();
    if (inP('OK')) return;            // the row toggles; it does not also fire
  }
  if (inP('OK')) {
    // THROWING A RUN AWAY TAKES TWO PRESSES. Restart and Quit sit at the bottom
    // of a list the player scrolls through with the same key that confirms, and
    // one of them cannot be undone.
    if (cur.warn && G.pauseConfirm !== cur.id) { G.pauseConfirm = cur.id; sfx('ui'); return; }
    G.pauseConfirm = null;
    sfx('ok');
    if (cur.id === 'resume') G.state = 'PLAY';
    else if (cur.id === 'map') { if (mapUnlocked()) G.state = 'MAP'; else { sfx('no'); G.toast(t('map_locked')); } }
    else if (cur.id === 'bag') { G.state = 'BAG'; G.bagIdx = 0; }
    else if (cur.id === 'crests') { G.state = 'CREST'; G.crestIdx = 0; }
    else if (cur.id === 'skills') { G.state = 'SKILLS'; G.skillIdx = 0; }
    else if (cur.id === 'tree') ptOpen('PAUSE');
    else if (cur.id === 'relics') G.state = 'RELICS';
    else if (cur.id === 'ctrl') { G.ctrlBack = 'PAUSE'; G.state = 'CTRL'; }
    else if (cur.id === 'pace') {
      G.save.pace = (((G.save.pace | 0) + 1) % PACE_STEPS.length);
      G.toast(t('pace') + '  ' + paceLabel()); persist();
    }
    else if (cur.id === 'qual') { qualCycle(); G.toast(t('qual') + '  ' + qualLabel()); }
    else if (cur.id === 'films') { G.state = 'FILMS'; G.filmIdx = 0; }
    else if (cur.id === 'comics') ComicRewards.library();
    else if (cur.id === 'panels') { G.state = 'PANELLIST'; G.panelIdx = 0; }
    else if (cur.id === 'touch') G.state = 'TCFG';
    else if (cur.id === 'restart') {
      // same difficulty, same world, nothing carried â€” the run starts over
      const d = G.save && G.save.diff != null ? G.save.diff : 1;
      const fresh = newSave(d);
      fresh.theme = gameLock() || (G.save && G.save.theme) || 'robo';
      startGame(fresh);
    }
    else if (cur.id === 'quit') {
      // Continue reloads a stored object. Preserve a finishing guardian's
      // earned reward in that object before leaving this run behind.
      settlePendingBossReward(); persist(); setMusic('title'); G.state = 'MENU'; G.menuIdx = 0;
    }
  }
}
function updateTouchCfg() {
  if (inP('BACK') || inP('PAUSE') || inP('OK')) {
    if (typeof tLayoutSave === 'function') tLayoutSave();
    G.state = 'PAUSE'; sfx('ui');
  }
}
function updateRelics() {
  if (inP('OK') || inP('BACK')) { G.state = 'PLAY'; sfx('ui'); }
}
// ONE GEOMETRY for the relic case, read by the drawing and tests/loadout.cjs.
// Two columns in reading order: in Arabic the first relic is top-RIGHT and the
// seal sits on the right of its name, the way the line is read.
function relicsLayout() {
  const owned = (G.save && G.save.relics) || [];
  const rtl = typeof isRTL === 'function' ? isRTL() : LANG === 'ar';
  // the robot's relics are a page of the character menu (js/charmenu.js): five seals to a row,
  // read from the right in Arabic
  if (typeof isHero === 'function' && !isHero()) return { owned, rtl, r: 26, pos: i => {
    const col = i % 5, k = rtl ? 4 - col : col;
    return { x: 110 + k * 96, y: 168 + Math.floor(i / 5) * 104 };
  } };
  return { owned, rtl, r: 17, pos: i => {
    const col = i % 2;
    return { x: rtl ? 710 - col * 400 : 250 + col * 400, y: 120 + Math.floor(i / 2) * 62 };
  } };
}
function drawRelics() {
  c.fillStyle = 'rgba(4,7,12,0.88)'; c.fillRect(0, 0, 960, 540);
  ftxt(t('rl_title'), 480, 46, 28, '#eef3fa', 'center', LOADOUT_COL.relic);
  const L = relicsLayout(), owned = L.owned;
  if (!owned.length) {
    wrapText(t('rl_none'), 620, 17).forEach((ln, i) => ftxt(ln, 480, 250 + i * 26, 17, '#8aa2b5'));
  } else {
    owned.forEach((id, i) => {
      const P = L.pos(i), x = P.x, y = P.y;
      // the relic's seal (js/loadout.js): carried, so filled
      drawLoadoutFrame(c, 'relic', x, y, L.r, 'filled', RELIC_ICONS[id] || 'â—†', '#eef3fa');
      const tx = L.rtl ? x - 30 : x + 30, al = L.rtl ? 'right' : 'left';
      ftxt(t('rl_' + id), tx, y - 9, 16, '#eef3fa', al);
      // wrapped to its column: a long line used to run off the screen's edge
      // (Glitch Fang in English, most of them in Arabic)
      wrapText(t('rl_' + id + 'd'), 256, 12).slice(0, 2)
        .forEach((ln, k) => ftxt(ln, tx, y + 11 + k * 15, 12, '#8aa2b5', al, null, '600'));
    });
  }
  ftxt(t('rl_close'), 480, 516, 12, '#7d93a8');
}
// ===========================================================================
// THE BAG. Asked for by name: "there should be an inventory for the hero so we
// can check it out."
//
// It lists two things that were previously invisible â€” the counted items the
// battery arc runs on, and the quest fetch-items that `bag` has silently held
// since errands landed. A player carrying a Power Cell had no way to know it,
// which made the one decision the arc is built around unreadable.
//
// Usable items are used from here. The kit is the only one so far, and it is
// deliberately not bound to a key: a heal you can fire by reflex is a heal that
// gets wasted, and this one is rare.
function bagList() {
  const out = [];
  for (const id in (G.save.items || {})) {
    if (invCount(id) > 0) out.push({ id, n: invCount(id), use: id === 'kit' });
  }
  for (const id in (G.save.bag || {})) if (G.save.bag[id]) out.push({ id, n: 1, quest: 1 });
  return out;
}
function updateBag() {
  const list = bagList();
  // (her blades, her powers and the keys that use them are the GEAR screen:
  // from the bag the same key that opens it anywhere opens it here, and with
  // nothing in the bag OK goes there too â€” the bag used to answer "what do I
  // have?" with "nothing but scrap and nerve" while she carried a sword)
  if (inP('CREST') || (!list.length && inP('OK'))) { G.state = 'CREST'; G.crestIdx = 0; sfx('ui'); return; }
  if (inP('BACK')) { G.state = 'PLAY'; sfx('ui'); return; }
  if (!list.length) return;
  G.bagIdx = Math.min(G.bagIdx || 0, list.length - 1);
  if (inP('DOWN')) { G.bagIdx = (G.bagIdx + 1) % list.length; sfx('ui'); }
  if (inP('UP')) { G.bagIdx = (G.bagIdx + list.length - 1) % list.length; sfx('ui'); }
  if (inP('OK')) {
    const it = list[G.bagIdx];
    if (it && it.use && player && player.cores < player.maxCores()) {
      invTake(it.id);
      player.cores = Math.min(player.maxCores(), player.cores + 2);
      sfx('heal'); G.toast(t('i_kit_used'));
      G.state = 'PLAY';
    } else sfx('no');
  }
}
function drawBag() {
  c.fillStyle = 'rgba(4,7,12,0.85)'; c.fillRect(0, 0, 960, 540);
  ftxt(t('bag_title'), 480, 50, 28, '#eef3fa', 'center', '#ffd76a');
  ftxt(t('bag_sub'), 480, 82, 13, '#8aa2b5');
  const list = bagList();
  const toGear = t('bag_gear').replace('%k', howToOpen('CREST', t('crest_title')));
  if (!list.length) { ftxt(t('bag_none'), 480, 250, 17, '#7d93a8'); ftxt(toGear, 480, 300, 15, '#ffd76a'); ftxt(t('rl_close'), 480, 516, 12, '#7d93a8'); return; }
  ftxt(toGear, 480, 106, 13, '#ffd76a');
  const rtl = LANG === 'ar';
  list.forEach((it, i) => {
    const sel = i === (G.bagIdx || 0);
    const y = 140 + i * 44;
    if (sel) { c.fillStyle = 'rgba(255,215,106,0.09)'; rr(c, 170, y - 19, 620, 38, 8); c.fill(); }
    const meta = INV[it.id] || { icon: 'â—†', col: '#8aa2b5' };
    const x0 = rtl ? 770 : 190, al = rtl ? 'right' : 'left';
    ftxt(meta.icon, rtl ? 782 : 178, y + 1, 19, meta.col, 'center');
    const nm = t('i_' + it.id);
    ftxt(nm + (it.n > 1 ? '  Ã—' + it.n : ''), x0 + (rtl ? -22 : 22), y - 6, 17,
         sel ? '#eef3fa' : '#a9bccd', al);
    ftxt(t('i_' + it.id + 'd'), x0 + (rtl ? -22 : 22), y + 12, 12, '#7d93a8', al);
    if (it.use) ftxt(t('i_use'), rtl ? 190 : 770, y, 12, sel ? '#7dff9a' : '#5d7a8f', rtl ? 'left' : 'right');
  });
  ftxt(t('rl_close'), 480, 516, 12, '#7d93a8');
}
function updateCrest() {
  if (!isHero()) return updateGear();
  const list = G.save.crests;
  if (inP('CREST') || inP('BACK')) { G.state = 'PLAY'; sfx('ui'); return; }
  if (!list.length) return;
  if (inP('DOWN')) { G.crestIdx = (G.crestIdx + 1) % list.length; sfx('ui'); }
  if (inP('UP')) { G.crestIdx = (G.crestIdx + list.length - 1) % list.length; sfx('ui'); }
  if (inP('OK')) {
    const id = list[G.crestIdx];
    const eq = G.save.equip;
    const used = eq.reduce((s, x) => s + CRESTS[x], 0);
    if (eq.indexOf(id) >= 0) { eq.splice(eq.indexOf(id), 1); sfx('ui'); }
    else if (used + CRESTS[id] <= effSlots()) { eq.push(id); sfx('ok'); }
    else { G.toast(t('crest_full')); sfx('no'); }
    player.cores = Math.min(player.cores, player.maxCores());
    persist();
  }
}
// ---------------------------------------------------------------------------
// THE EMPORIUM SAYS WHY IT OPENED, AND WHAT IT WOULD BUY (owner, 2026-11-16:
// "when you open the Ratchet's Emporium... I have no idea what to get. I don't
// know why you opened it. You should mark the thing they want me to buy" â€” and
// again: "I wasn't paying attention, and suddenly the window opened... I did
// not know what to do and what to purchase, so I purchased everything").
//
// Three things were wrong at once. The shop opened by itself on the last line
// of a conversation; the key that turns a page of talk is the key that buys,
// so a player still pressing it bought the row the cursor was on; and nothing
// on the shelf said which line was the one worth her scrap.
//   - It opens on a QUESTION when a conversation led to it: Ratchet's one line
//     of why, and "Browse" or "Not now". Nothing can be bought from that card.
//   - A press that was already down when the shelf appears buys nothing: the
//     first purchase needs a press made AFTER it opened, half a second in.
//   - One row is RATCHET'S PICK, marked, with the reason said under the title,
//     and the cursor starts on it. The pick is what she lacks most: the pack if
//     she has none, a refill if she is low, else the cheapest seal she can
//     afford â€” or, if she can afford nothing, the one to save for and how far
//     off it is.
// ---------------------------------------------------------------------------
const SHOP_PICK_ORDER = ['sprint', 'siphon', 'claws', 'over', 'plate'];
// the shelf's rows: the drawing and the touch layer read the same two numbers. TEN ROWS since the
// pack's rung (2026-11-25): at 41 apart the last row's line sat on the key hint at 512 (reviewed in
// the pack-ladder clip, 2026-11-26) â€” at 37 from 132 the last row's lines end at 484, each row's
// text clears its neighbours', and tests/shop-ask.cjs measures every drawn line against the others
const SHOP_ROW = { y0: 132, step: 37, h: 35 };
function shopCost(it) { return Math.floor(it.cost * (relicHas('coin') ? 0.9 : 1)); }
function shopPick() {
  if (!G.save) return null;
  if (G.shopWho === 'patch') {
    const it = shopList().find(q => !shopSold(q)); if (!it) return null;
    return G.save.scrap >= shopCost(it) ? { it, why: 'shop_why_buy' } : { it, why: 'shop_why_save', need: shopCost(it) - G.save.scrap };
  }
  const f = G.save.flags || {}, cell = SHOP.find(q => q.type === 'cell');
  if (cell && !f.heal) return { it: cell, why: 'shop_why_pack' };
  if (cell && player && player.volts < player.voltMax() * 0.5 && G.save.scrap >= shopCost(cell)) return { it: cell, why: 'shop_why_cell' };
  const open = SHOP.filter(q => q.type !== 'cell' && !shopSold(q) && (q.type !== 'core' || shopCoreOpen()) && (q.type !== 'volley' || shopVolleyOpen()) && (q.type !== 'packup' || shopPackOpen()));
  if (!open.length) return null;
  const rank = (q) => { const i = SHOP_PICK_ORDER.indexOf(q.id); return i < 0 ? 99 : i; };
  const can = open.filter(q => G.save.scrap >= shopCost(q)).sort((a, b) => rank(a) - rank(b) || a.cost - b.cost);
  if (can.length) return { it: can[0], why: 'shop_why_buy' };
  const next = open.slice().sort((a, b) => a.cost - b.cost)[0];
  return { it: next, why: 'shop_why_save', need: shopCost(next) - G.save.scrap };
}
// WHOSE SHELF: Ratchet's (SHOP) or the Tinker's (TINKER_SHOP, js/packtree.js: the ride)
function shopList() { return G.shopWho === 'patch' && typeof TINKER_SHOP !== 'undefined' ? TINKER_SHOP : SHOP; }
function shopOpen(ask, who) {
  G.state = 'SHOP';
  G.shopWho = who || 'ratchet';
  const pk = shopPick();
  G.shopIdx = pk ? Math.max(0, shopList().indexOf(pk.it)) : 0;
  G.shopAsk = !!ask; G.shopAskIdx = 0;
  G.shopGuard = 0.5;                        // s: no purchase before this, whatever is held
  G.shopArmed = false;                      // ...and not until OK has been seen UP once
}
function updateShop() {
  G.shopGuard = Math.max(0, (G.shopGuard || 0) - 1 / 60);
  if (!inD('OK')) G.shopArmed = true;
  if (G.shopAsk) {
    if (inP('BACK')) { G.state = 'PLAY'; G.shopAsk = false; sfx('ui'); return; }
    if (inP('LEFT') || inP('RIGHT') || inP('UP') || inP('DOWN')) { G.shopAskIdx = G.shopAskIdx ? 0 : 1; sfx('ui'); }
    if (inP('OK') && G.shopArmed && G.shopGuard <= 0) {
      sfx('ui');
      if (G.shopAskIdx === 1) { G.state = 'PLAY'; G.shopAsk = false; return; }
      G.shopAsk = false; G.shopGuard = 0.35; G.shopArmed = false;
    }
    return;
  }
  if (inP('BACK')) { G.state = 'PLAY'; sfx('ui'); return; }
  const SL = shopList();
  if (inP('DOWN')) { G.shopIdx = (G.shopIdx + 1) % SL.length; sfx('ui'); }
  if (inP('UP')) { G.shopIdx = (G.shopIdx + SL.length - 1) % SL.length; sfx('ui'); }
  if (inP('OK') && G.shopArmed && G.shopGuard <= 0) {
    const it = SL[G.shopIdx];
    if (!it) return;
    if (!isHero() && G.save.storyVersion >= 2 && !G.save.flags.heal && it.type !== 'cell') {
      G.toast(t('story_pack_first')); sfx('no'); return;
    }
    if (shopSold(it)) { sfx('no'); return; }
    // ONE DEAR LIFE, AND NOT ALWAYS (owner, 2026-11-20: "You might be able to
    // purchase one life from Ratchet with a higher price, like a very high
    // price, but shouldn't be available all the time"): on his shelf only once
    // a sage has fallen, once, at 1200
    if (it.type === 'core' && !shopCoreOpen()) { G.toast(t('s_core_wait')); sfx('no'); return; }
    if (it.type === 'volley' && !shopVolleyOpen()) { G.toast(t('s_volley_wait')); sfx('no'); return; }
    if (it.type === 'packup' && !shopPackOpen()) { G.toast(t('s_packup_wait')); sfx('no'); return; }
    if (it.type === 'alride' && !ptRideOpen()) { G.toast(ptHarness() && !ptHas('alcall') ? t('pk_first').replace('%s', t('pk_n_alcall')) : t('pk_harness')); sfx('no'); return; }
    const cost = Math.floor(it.cost * (relicHas('coin') ? 0.9 : 1));
    if (G.save.scrap < cost) { G.toast(t('poor')); sfx('no'); return; }
    G.save.scrap -= cost; sfx('buy');
    if (it.type === 'cell') {
      // consumable, so it never leaves the list and never stops being useful
      player.volts = player.voltMax();
      G.save.flags.tutBuy = 1;
      burst(player.x + player.w / 2, player.y + 6, 16, '#ffd76a', 200, 0.6, 120, 3, true);
      // THE FIRST ONE IS THE PACK. It wires the HEAL PROTOCOL and the VOLT
      // BURST into her â€” the two things the volts are FOR â€” and says so once,
      // on the card, because a verb nobody announced is a verb nobody finds
      // (see burstUnlocked). Every cell after it is a refill.
      if (!G.save.flags.heal) {
        G.save.flags.heal = 1; G.save.flags.pack = 1;
        // the card says what it does with HER controls, and shows it working â€”
        // and it hands back to the world, not the shop: the next lesson (heal)
        // happens in-world (js/npc_shop_exit_fix.js leaves the shop after the
        // tutorial purchase for the same reason)
        const pk = typeof opPackCard === 'function' ? opPackCard() : showItem(t('i_pack'), t('i_packd'));
        if (pk && pk.ret === 'SHOP') pk.ret = null;
        return;
      }
      G.toast(t('s_cell') + '  âš¡ ' + player.volts);
      persist();
      return;
    }
    if (it.type === 'crest') grantCrest(it.id);
    else if (it.type === 'slot') { G.save.slots++; G.save.shop[it.id] = 1; showItem(t('s_slot'), t('s_slotd')); }
    else if (it.type === 'packup') ptBuy(ptNextRatchet());
    else if (it.type === 'alride') ptBuy(ptNode('alride'));
    else if (it.type === 'volley') { G.save.shardLv = shardLevel() + 1; showItem(t('s_volley'), t('s_volley_now').replace('%n', String(G.save.shardLv))); }
    else { G.save.coresMax++; player.cores++; G.save.shop[it.id] = 1; showItem(t('s_core'), t('s_cored')); }
  }
}
const SHOP_VOLLEY = [600, 900, 1300];          // to 2, to 3, to 4 stars
function shardLevel() { return Math.max(1, Math.min(4, (G.save && G.save.shardLv) | 0 || 1)); }
function shopVolleyOpen() { return !isHero() && !!(G.save && G.save.arms && G.save.arms.includes('shard')); }
function shopPackOpen() { return !isHero() && !!(G.save && G.save.arms && G.save.arms.includes('pack')); }
function shopCoreOpen() { return !!(G.save && G.save.flags && (G.save.flags.sageLives | 0) > 0); }
function shopSold(it) {
  if (it.type === 'cell') return false;          // a consumable is never sold out
  if (it.type === 'volley') return shardLevel() >= 4;
  if (it.type === 'packup') return typeof ptNextRatchet === 'function' ? !ptNextRatchet() : !!G.save.shop[it.id];
  if (it.type === 'alride') return typeof ptHas === 'function' && ptHas('alride');
  return it.type === 'crest' ? G.save.crests.indexOf(it.id) >= 0 : !!G.save.shop[it.id];
}
function effSlots() { return G.save.slots + (G.save.skills && G.save.skills.indexOf('mind') >= 0 ? 1 : 0); }
function updateSkills() {
  // its own keys close it (the pack's, O, too: it opens on the pack's branch); opened from the System
  // page's pack row, it goes back there
  if (inP('SKILL') || inP('BACK') || inP('TREE')) { G.state = G.skillBack === 'PAUSE' ? 'PAUSE' : 'PLAY'; G.skillBack = null; sfx('ui'); return; }
  const L = skillLayout(), N = L.pool, n = N.length;
  let i = Math.max(0, Math.min(G.skillIdx | 0, n - 1));
  const cur = N[i];
  // THE KEYS WALK THE TREE AS IT IS DRAWN, ONE CELL AT A TIME (owner, 2026-11-30: "going up and down takes me
  // to the end of the table instead of one cell down, one cell up"): up and down stay in the column she is in,
  // one rung; from a column's top, up is the root; from the root, down goes back into the column she came up
  // from (the nearest one under the root the first time), never to the table's far end. Left and right go to
  // the nearest node of the next branch.
  const pick = (j) => { if (j >= 0 && j !== i) { G.skillIdx = j; sfx('ui'); } };
  const vert = (s) => {
    let best = -1, bd = 1e9;
    N.forEach((q, j) => { const dy = (q.y - cur.y) * s; if (dy <= 8 || Math.abs(q.x - cur.x) > 60) return; if (dy < bd) { bd = dy; best = j; } });
    return best;
  };
  if (inP('UP')) {
    let j = vert(-1);
    if (j < 0 && cur.branch) { j = N.findIndex(q => !q.branch); G.skillCol = cur.branch; }
    pick(j);
  } else if (inP('DOWN')) {
    let j = vert(1);
    if (j < 0 && !cur.branch) {
      j = N.findIndex(q => q.branch === G.skillCol && q.depth === 0);
      if (j < 0) { let bd = 1e9; N.forEach((q, k) => { if (!q.branch || q.y <= cur.y) return; const d = Math.abs(q.x - cur.x) + (q.y - cur.y); if (d < bd) { bd = d; j = k; } }); }
    }
    pick(j);
  } else if (inP('LEFT') || inP('RIGHT')) {
    const s2 = inP('RIGHT') ? 1 : -1; let best = -1, bd = 1e9;
    N.forEach((q, j) => { const dx = (q.x - cur.x) * s2; if (dx <= 8) return; const d = dx + Math.abs(q.y - cur.y) * 2.2; if (d < bd) { bd = d; best = j; } });
    pick(best);
  }
  if (inP('OK')) {
    const node = N[G.skillIdx | 0];
    // the pack's rungs are bought where they are sold (nothing buys by surprise): OK says where
    if (node.kind === 'pack') { const st = typeof ptState === 'function' ? ptState(ptNode(node.id)) : null; if (st) G.toast(st.why || st.line); sfx(st && st.k === 'own' ? 'ui' : 'no'); return; }
    const sk = skillSk(node.id);
    if (G.save.skills.indexOf(sk.id) >= 0) { sfx('no'); return; }
    if (!skillOpen(sk.id)) { G.toast(t('sk_first').replace('%s', t('sk_' + skillParent(sk.id)))); sfx('no'); return; }
    if (G.save.iq < sk.cost) { G.toast(t('sk_poor')); sfx('no'); return; }
    G.save.iq -= sk.cost; G.save.skills.push(sk.id);
    sfx('win'); persist();
    showItem(t('sk_' + sk.id), t('sk_' + sk.id + 'd'));
  }
}
// ONE GEOMETRY FOR THE TREE, read by the drawing AND by the tap targets â€” the
// pause menu's lesson, and this screen needed it for the same reason: the touch
// hit-test was written against the TWO-column layout and never learned about
// the three-column one the purifier branch grows, so on a phone with the sword
// every node past the second column selected the wrong skill.
//
// It also makes room. The preview window is a column of its own now, and the
// tree slides left to give it one rather than being drawn over.
function skillLayout() {
  const nodes = skillNodes();
  const brs = []; nodes.forEach(q => { if (q.branch && brs.indexOf(q.branch) < 0) brs.push(q.branch); });
  // four columns hang from the root; a branch's rungs go down it 72 apart; a FORK at a branch's end
  // keeps one tine straight down and lays the other beside it (slot > 0), so the pack's last rung reads
  // as a choice between the Alpha's howl and riding him
  const X0 = 100, X1 = 540, nb = brs.length;
  const colX = k => nb <= 1 ? (X0 + X1) / 2 : X0 + (X1 - X0) * k / (nb - 1);
  const root = { x: 320, y: 168 };
  for (const q of nodes) {
    if (!q.branch) { q.x = root.x; q.y = root.y; q.parent = null; continue; }
    q.x = colX(brs.indexOf(q.branch)) + (q.slot > 0 ? 100 : 0);
    q.y = 246 + q.depth * 72;
    q.parent = skillParent(q.id);
  }
  // (pool[i] is a node: { id, kind, branch, depth, x, y, parent }; pos(i) its point)
  return { pool: nodes, pos: i => nodes[i], branches: brs.map(b => ({ id: b, x: colX(brs.indexOf(b)) })), root, demo: { x: 706, y: 148, w: 228, h: 176 } };
}
function drawSkills() {
  // (outside her character menu â€” the hero build â€” the same tree, drawn by the one painter: js/charmenu.js)
  c.fillStyle = 'rgba(4,7,12,0.88)'; c.fillRect(0, 0, 960, 540);
  ftxt(t('sk_title'), 480, 46, 28, '#eef3fa', 'center', '#b48cff');
  if (typeof cmDrawSkills === 'function') cmDrawSkills(performance.now());
}

// ---------- drawing ----------
let scanCv = null;
function scanOverlay() {
  if (!scanCv) {
    scanCv = document.createElement('canvas'); scanCv.width = 960; scanCv.height = 540;
    const s = scanCv.getContext('2d');
    s.fillStyle = 'rgba(0,0,0,0.05)';
    for (let y = 0; y < 540; y += 4) s.fillRect(0, y, 960, 1);
    const v = s.createRadialGradient(480, 270, 240, 480, 270, 620);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.42)');
    s.fillStyle = v; s.fillRect(0, 0, 960, 540);
  }
  c.drawImage(scanCv, 0, 0);
}
// EVERY STRING IN THE GAME COMES THROUGH HERE, so this is where the writing
// direction belongs. Canvas defaults to a left-to-right paragraph: an Arabic
// string still SHAPES and joins correctly inside it, which is why the intro
// looked broadly right â€” but the base direction governs where neutral
// characters land, so full stops, dashes and digits were being placed at the
// wrong end of the sentence. The language knows which way it reads; the canvas
// simply was never told.
// THE FOOTER. Studio on the left, build stamp on the right, drawn by one
// function so a screen can never carry the version and lose the name.
function drawFooter(y, dim) {
  ftxt(STUDIO, 30, y, dim ? 12 : 13, dim ? '#44586b' : '#6c8296', 'left');
  ftxt(GAME_VERSION, 930, y, dim ? 12 : 13, dim ? '#44586b' : '#6c8296', 'right');
}
function ftxt(str, x, y, size, color, align, glow, weight) {
  c.font = (weight || '700') + ' ' + size + 'px "Segoe UI", Tahoma, sans-serif';
  c.textAlign = align || 'center'; c.textBaseline = 'middle';
  const rtl = typeof isRTL === 'function' && isRTL();
  if (rtl) c.direction = 'rtl';
  if (glow) { c.shadowColor = glow; c.shadowBlur = 14; }
  c.fillStyle = color; c.fillText(str, x, y); c.shadowBlur = 0;
  if (rtl) c.direction = 'ltr';
}
function wrapText(str, maxW, size) {
  c.font = '600 ' + size + 'px "Segoe UI", Tahoma, sans-serif';
  const words = String(str).split(' '), lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (c.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}
// CC0 industrial parallax skylines (ansimuz, CC0) â€” colourised per zone so the
// same art fits all 6 zones + both worlds. see assets/CREDITS.md
const silCache = {};
function silTint(key, zone, mode) {
  const ck = key + zone + (mode || '');
  if (silCache[ck]) return silCache[ck];
  if (typeof MEDIA_IMG === 'undefined' || !MEDIA_IMG[key]) return null;
  const im = MEDIA_IMG[key];
  const cv2 = document.createElement('canvas');
  cv2.width = im.width; cv2.height = im.height;
  const x = cv2.getContext('2d');
  x.drawImage(im, 0, 0);
  const P = PAL[zone];
  if (mode === 'atop') {
    // keep the lit-window detail, just shift the hue toward the zone
    x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.5;
    x.fillStyle = P.mid; x.fillRect(0, 0, im.width, im.height);
    x.globalAlpha = 0.25; x.fillStyle = P.glow;
    x.fillRect(0, im.height * 0.55, im.width, im.height * 0.45);
  } else {
    // pure silhouette â†’ vertical zone gradient
    x.globalCompositeOperation = 'source-in';
    const g = x.createLinearGradient(0, 0, 0, im.height);
    g.addColorStop(0, P.far); g.addColorStop(1, P.mid);
    x.fillStyle = g; x.fillRect(0, 0, im.width, im.height);
  }
  silCache[ck] = cv2;
  return cv2;
}
function drawParallaxArt(key, zone, px, speed, targetH, baseY, alpha, mode) {
  const cv2 = silTint(key, zone, mode); if (!cv2) return;
  const scale = targetH / cv2.height, w = cv2.width * scale;
  const off = ((px * speed) % w + w) % w;
  c.globalAlpha = alpha;
  for (let x = -off; x < 960 + w; x += w) c.drawImage(cv2, x, baseY - targetH, w, targetH);
  c.globalAlpha = 1;
}
const bgTintCache = {};
function tintedBG(zone) {
  if (bgTintCache[zone]) return bgTintCache[zone];
  if (typeof MEDIA_IMG === 'undefined' || !MEDIA_IMG.bgFar) return null;
  const cv3 = document.createElement('canvas');
  cv3.width = 960; cv3.height = 580;
  const x = cv3.getContext('2d');
  x.drawImage(MEDIA_IMG.bgFar, 0, 0, 960, 580);
  x.globalCompositeOperation = 'multiply';
  x.globalAlpha = 0.85;
  x.fillStyle = PAL[zone].sky[1];
  x.fillRect(0, 0, 960, 580);
  bgTintCache[zone] = cv3;
  return cv3;
}
// ======================= THE ODYSSEY: GREEK SCENERY =======================
// Hand-built layered vistas â€” marble temples, sailing ships, the underworld â€”
// each drawn at its own parallax depth so the world slides past in 3D.
function gkTemple(x, base, w, h, front, back, roof, cols) {
  const n = cols || 6, cw = w / (n + 1);
  // stepped stylobate
  c.fillStyle = back; c.fillRect(x - 5, base - 6, w + 10, 6);
  c.fillStyle = front; c.fillRect(x - 2, base - 10, w + 4, 5);
  // fluted columns, lit face + shaded side
  for (let i = 0; i < n; i++) {
    const cx2 = x + cw * (i + 0.5) + cw * 0.25;
    c.fillStyle = front; c.fillRect(cx2, base - 10 - h, cw * 0.5, h);
    c.fillStyle = back; c.fillRect(cx2 + cw * 0.34, base - 10 - h, cw * 0.16, h);
    c.fillStyle = front; c.fillRect(cx2 - 1.5, base - 12 - h, cw * 0.5 + 3, 4);   // capital
  }
  // architrave + pediment
  c.fillStyle = front; c.fillRect(x - 4, base - 18 - h, w + 8, 8);
  c.fillStyle = roof;
  c.beginPath(); c.moveTo(x - 8, base - 18 - h);
  c.lineTo(x + w / 2, base - 18 - h - h * 0.42);
  c.lineTo(x + w + 8, base - 18 - h); c.closePath(); c.fill();
  c.fillStyle = back;
  c.beginPath(); c.moveTo(x + w / 2, base - 18 - h - h * 0.42);
  c.lineTo(x + w + 8, base - 18 - h); c.lineTo(x + w / 2, base - 18 - h); c.closePath(); c.fill();
}
function gkShip(x, y, s, hull, sail, sailSh) {
  c.save(); c.translate(x, y + Math.sin(performance.now() / 1400 + x) * 2.2 * s); c.scale(s, s);
  c.fillStyle = hull;                                  // curved black hull
  c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, 13, 26, 0);
  c.quadraticCurveTo(20, 5, -26, 0); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-26, 0); c.lineTo(-31, -9); c.lineTo(-23, -2); c.closePath(); c.fill(); // stern post
  c.strokeStyle = hull; c.lineWidth = 2.4;             // mast
  c.beginPath(); c.moveTo(0, 1); c.lineTo(0, -30); c.stroke();
  const bl = Math.sin(performance.now() / 900 + x) * 2;
  c.fillStyle = sail;                                  // billowing square sail
  c.beginPath(); c.moveTo(-1, -28); c.quadraticCurveTo(19 + bl, -19, -1, -6);
  c.closePath(); c.fill();
  c.fillStyle = sailSh;
  c.beginPath(); c.moveTo(-1, -28); c.quadraticCurveTo(9 + bl, -20, -1, -6); c.closePath(); c.fill();
  c.strokeStyle = hull; c.lineWidth = 1.4;             // oars
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 6, 2); c.lineTo(i * 6 - 3, 9); c.stroke(); }
  c.restore();
}
function gkMountain(x, base, w, h, col, snow) {
  c.fillStyle = col;
  c.beginPath(); c.moveTo(x, base);
  c.lineTo(x + w * 0.32, base - h * 0.82); c.lineTo(x + w * 0.5, base - h);
  c.lineTo(x + w * 0.68, base - h * 0.78); c.lineTo(x + w, base); c.closePath(); c.fill();
  if (snow) {
    c.fillStyle = snow;
    c.beginPath(); c.moveTo(x + w * 0.5, base - h);
    c.lineTo(x + w * 0.62, base - h * 0.8); c.lineTo(x + w * 0.55, base - h * 0.82);
    c.lineTo(x + w * 0.47, base - h * 0.86); c.lineTo(x + w * 0.4, base - h * 0.79); c.closePath(); c.fill();
  }
}
function drawGreekBG(P, px, py, horizon) {
  const zone = G.roomDef.zone, now = performance.now();
  const rep = (span, speed, fn) => {            // repeat a layer across the sky
    const off = ((px * speed) % span + span) % span;
    for (let i = -1; i < 3; i++) fn(i * span - off, i);
  };
  const sea = (yTop, c1, c2, glint) => {
    const sg = c.createLinearGradient(0, yTop, 0, 540);
    sg.addColorStop(0, c1); sg.addColorStop(1, c2);
    c.fillStyle = sg; c.fillRect(0, yTop, 960, 540 - yTop);
    c.strokeStyle = glint; c.lineWidth = 1.6;
    for (let r = 0; r < 9; r++) {
      const yy = yTop + 8 + r * ((540 - yTop) / 9);
      const ph2 = now / 1100 + r * 0.9;
      c.globalAlpha = 0.06 + r * 0.02;
      c.beginPath();
      for (let x = -40; x < 1000; x += 40)
        c.lineTo(x, yy + Math.sin((x + px * (0.1 + r * 0.03)) / 60 + ph2) * (1.4 + r * 0.35));
      c.stroke();
    }
    c.globalAlpha = 1;
  };
  if (zone === 'A' || zone === 'E') {
    // ---- SHORES OF ITHACA / STRAIT OF THE SIRENS: sea, islands, ships ----
    const dusk = zone === 'E';
    const sky = c.createLinearGradient(0, 0, 0, 540);
    if (dusk) { sky.addColorStop(0, '#1a1436'); sky.addColorStop(0.45, '#4a2a5e'); sky.addColorStop(0.75, '#a8577a'); sky.addColorStop(1, '#2a2350'); }
    else { sky.addColorStop(0, '#12325e'); sky.addColorStop(0.4, '#4b86b4'); sky.addColorStop(0.72, '#f0c07a'); sky.addColorStop(1, '#7fb3c8'); }
    c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
    // sun / moon low over the water
    const sunX = 700 - px * 0.02, sunY = horizon - 46;
    c.save(); c.globalCompositeOperation = 'lighter';
    const sg2 = c.createRadialGradient(sunX, sunY, 4, sunX, sunY, 120);
    sg2.addColorStop(0, dusk ? 'rgba(255,235,220,0.9)' : 'rgba(255,240,190,0.95)');
    sg2.addColorStop(0.25, dusk ? 'rgba(255,170,190,0.35)' : 'rgba(255,190,110,0.4)');
    sg2.addColorStop(1, 'rgba(255,180,120,0)');
    c.fillStyle = sg2; c.beginPath(); c.arc(sunX, sunY, 120, 0, 7); c.fill();
    c.fillStyle = dusk ? '#f6e6ee' : '#fff3c8';
    c.beginPath(); c.arc(sunX, sunY, dusk ? 16 : 22, 0, 7); c.fill();
    c.restore();
    // far islands
    rep(620, 0.05, (x) => {
      gkMountain(x + 40, horizon + 6, 300, 92, dusk ? '#2e2450' : '#5c7fa0', null);
      gkMountain(x + 300, horizon + 6, 220, 62, dusk ? '#392c5e' : '#6d90ad', null);
    });
    // headland temple, catching the light
    rep(880, 0.11, (x) => {
      const b = horizon + 10;
      c.fillStyle = dusk ? '#3b2f5f' : '#6f8b6a';
      c.beginPath(); c.moveTo(x + 90, b); c.lineTo(x + 150, b - 46); c.lineTo(x + 250, b - 40); c.lineTo(x + 320, b); c.closePath(); c.fill();
      gkTemple(x + 160, b - 40, 96, 44, dusk ? '#c8b7d8' : '#f2e7cf', dusk ? '#8d7ba8' : '#c9b48c', dusk ? '#e8d9f0' : '#fff6e2', 6);
    });
    sea(horizon + 8, dusk ? '#2b2a63' : '#2f6f96', dusk ? '#140f33' : '#0d3a55',
        dusk ? 'rgba(255,200,220,0.5)' : 'rgba(255,240,200,0.55)');
    // ships sailing the strait
    rep(700, 0.19, (x, i) => {
      gkShip(x + 120, horizon + 54 + (i % 2) * 26, 0.85 + (i % 2) * 0.25,
             dusk ? '#160f2a' : '#2a1c12', dusk ? '#d8c2e8' : '#fdf3dd', dusk ? '#a98cc4' : '#dcc79c');
    });
    rep(520, 0.32, (x) => gkShip(x + 260, horizon + 118, 1.35, dusk ? '#0d0820' : '#1d130c', dusk ? '#c3a8db' : '#f6e6c6', dusk ? '#8f72ad' : '#cbb188'));
  } else if (zone === 'D') {
    // ---- HALLS OF THE DEAD: Hades, the Styx, drifting souls ----
    const sky = c.createLinearGradient(0, 0, 0, 540);
    sky.addColorStop(0, '#05060b'); sky.addColorStop(0.5, '#101828'); sky.addColorStop(1, '#1b2b3a');
    c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
    // vast cavern columns receding into the dark
    rep(760, 0.04, (x) => {
      c.fillStyle = '#141d2c';
      for (let k = 0; k < 4; k++) c.fillRect(x + 60 + k * 180, 0, 46, horizon + 40);
    });
    // the gates of the underworld
    rep(1100, 0.1, (x) => {
      const b = horizon + 20;
      c.fillStyle = '#1d2a3b'; c.fillRect(x + 240, b - 200, 34, 200); c.fillRect(x + 470, b - 200, 34, 200);
      c.fillStyle = '#26374d'; c.fillRect(x + 232, b - 214, 50, 16); c.fillRect(x + 462, b - 214, 50, 16);
      c.fillStyle = '#16212f'; c.fillRect(x + 274, b - 196, 196, 14);
      c.strokeStyle = 'rgba(120,220,190,0.35)'; c.lineWidth = 2;   // cold underworld glow
      c.beginPath(); c.moveTo(x + 274, b - 182); c.lineTo(x + 470, b - 182); c.stroke();
      gkTemple(x + 620, b, 130, 74, '#2c3d52', '#1a2634', '#38506b', 7);
    });
    // the river Styx
    sea(horizon + 30, '#123033', '#050d12', 'rgba(120,255,210,0.4)');
    // souls drifting up out of the water
    for (let i = 0; i < 14; i++) {
      const sx = ((i * 137 - px * 0.16) % 1000 + 1000) % 1000 - 20;
      const sy = horizon + 60 + ((now / 22 + i * 90) % 220);
      const a = 0.5 - ((sy - horizon - 60) / 220) * 0.45;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.max(0, a);
      const sg3 = c.createRadialGradient(sx, sy, 0, sx, sy, 12);
      sg3.addColorStop(0, '#b7ffe6'); sg3.addColorStop(1, 'rgba(120,255,210,0)');
      c.fillStyle = sg3; c.beginPath(); c.arc(sx, sy, 12, 0, 7); c.fill();
      c.restore();
    }
    c.globalAlpha = 1;
  } else if (zone === 'C') {
    // ---- FORGE OF THE CYCLOPES: volcano, lava, the great anvils ----
    const sky = c.createLinearGradient(0, 0, 0, 540);
    sky.addColorStop(0, '#1b0a06'); sky.addColorStop(0.45, '#4a1608'); sky.addColorStop(0.8, '#a8390d'); sky.addColorStop(1, '#5e1c07');
    c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
    rep(700, 0.05, (x) => { gkMountain(x + 30, horizon + 10, 380, 150, '#2a1008', null); });
    // erupting cone with a glowing throat
    rep(1000, 0.08, (x) => {
      gkMountain(x + 420, horizon + 10, 300, 190, '#33130a', null);
      c.save(); c.globalCompositeOperation = 'lighter';
      const lg = c.createRadialGradient(x + 570, horizon - 172, 3, x + 570, horizon - 172, 90);
      lg.addColorStop(0, 'rgba(255,220,140,0.85)'); lg.addColorStop(0.4, 'rgba(255,110,30,0.4)');
      lg.addColorStop(1, 'rgba(255,90,20,0)');
      c.fillStyle = lg; c.beginPath(); c.arc(x + 570, horizon - 172, 90, 0, 7); c.fill();
      c.restore();
    });
    // colossal forge pillars + anvil silhouettes
    rep(620, 0.16, (x) => {
      c.fillStyle = '#3d1a0c';
      c.fillRect(x + 80, horizon - 120, 40, 160); c.fillRect(x + 380, horizon - 150, 46, 190);
      c.fillStyle = '#5a2a12';
      c.fillRect(x + 70, horizon - 132, 60, 14); c.fillRect(x + 368, horizon - 162, 70, 14);
      c.fillStyle = '#2a1109';
      c.beginPath(); c.moveTo(x + 210, horizon + 20); c.lineTo(x + 226, horizon - 22);
      c.lineTo(x + 300, horizon - 22); c.lineTo(x + 316, horizon + 20); c.closePath(); c.fill();
    });
    // rivers of lava
    sea(horizon + 26, '#e8571a', '#5c1403', 'rgba(255,220,140,0.6)');
    for (let i = 0; i < 12; i++) {
      const ex = ((i * 151 - px * 0.2) % 1010 + 1010) % 1010 - 20;
      const ey = horizon + 30 - ((now / 14 + i * 120) % 300);
      c.save(); c.globalCompositeOperation = 'lighter';
      c.globalAlpha = Math.max(0, 0.5 - (horizon + 30 - ey) / 300 * 0.5);
      c.fillStyle = '#ffca6a'; c.beginPath(); c.arc(ex, ey, 2.4, 0, 7); c.fill();
      c.restore();
    }
    c.globalAlpha = 1;
  } else {
    // ---- GROTTO OF CURRENTS / TREASURY OF THE GODS: marble halls ----
    const gold = zone === 'X';
    const sky = c.createLinearGradient(0, 0, 0, 540);
    if (gold) { sky.addColorStop(0, '#241a05'); sky.addColorStop(0.5, '#5c440f'); sky.addColorStop(1, '#8a6a1c'); }
    else { sky.addColorStop(0, '#061426'); sky.addColorStop(0.5, '#0e2f4c'); sky.addColorStop(1, '#155070'); }
    c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
    // deep colonnade receding â€” three ranks at different depths
    const rank = (span, speed, colF, colB, hgt, yb) => rep(span, speed, (x) => {
      for (let k = 0; k < 5; k++) {
        const cx2 = x + k * (span / 5);
        c.fillStyle = colF; c.fillRect(cx2, yb - hgt, 26, hgt);
        c.fillStyle = colB; c.fillRect(cx2 + 18, yb - hgt, 8, hgt);
        c.fillStyle = colF; c.fillRect(cx2 - 4, yb - hgt - 8, 34, 8);
        c.fillRect(cx2 - 4, yb - 8, 34, 8);
      }
    });
    rank(560, 0.05, gold ? '#6b5316' : '#173d59', gold ? '#4a390e' : '#102b40', 210, horizon + 60);
    rank(460, 0.12, gold ? '#8f6f1e' : '#1f5075', gold ? '#66500f' : '#163a56', 250, horizon + 90);
    rep(700, 0.2, (x) => gkTemple(x + 150, horizon + 110, 190, 120,
        gold ? '#e8c56a' : '#3d7ea8', gold ? '#a8842e' : '#255a80', gold ? '#fff0b8' : '#5aa0c8', 7));
    // shafts of light through the roof
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const bx = ((i * 300 - px * 0.14) % 1300 + 1300) % 1300 - 200;
      const g2 = c.createLinearGradient(bx, 0, bx + 120, 540);
      g2.addColorStop(0, gold ? 'rgba(255,225,140,0.5)' : 'rgba(150,220,255,0.4)');
      g2.addColorStop(1, 'rgba(255,255,255,0)');
      c.globalAlpha = 0.1 + 0.04 * Math.sin(now / 1800 + i);
      c.fillStyle = g2;
      c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx + 80, 0);
      c.lineTo(bx + 210, 540); c.lineTo(bx + 60, 540); c.closePath(); c.fill();
    }
    c.restore(); c.globalAlpha = 1;
  }
  // unified haze so the near playfield separates from the vista
  const haze = c.createLinearGradient(0, horizon - 30, 0, 540);
  haze.addColorStop(0, 'rgba(0,0,0,0)');
  haze.addColorStop(1, P.dark);
  c.globalAlpha = 0.35; c.fillStyle = haze; c.fillRect(0, horizon - 30, 960, 540 - horizon + 30);
  c.globalAlpha = 1;
}
// ================= THE MACHINE DEPTHS: story-built scenery =================
// Every zone shows its own history (see STORY.md): the yards where dead units
// were stripped, the network the virus travelled, the foundry still building
// bodies, the cold archive, the Core's overgrown nest.
function mchCrane(x, base, s, col, dark, swing) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = dark; c.fillRect(-6, -150, 12, 150);                 // tower
  c.strokeStyle = col; c.lineWidth = 2;
  for (let y = -146; y < -6; y += 18) {                              // lattice
    c.beginPath(); c.moveTo(-6, y); c.lineTo(6, y + 12); c.moveTo(6, y); c.lineTo(-6, y + 12); c.stroke();
  }
  c.save(); c.translate(0, -150); c.rotate(Math.sin(swing) * 0.09);
  c.fillStyle = col; c.fillRect(-20, -6, 96, 7);                     // jib
  c.fillStyle = dark; c.fillRect(-34, -6, 16, 7);                    // counterweight
  c.strokeStyle = dark; c.lineWidth = 1.6;
  const hook = 40 + Math.sin(swing * 0.7) * 16;
  c.beginPath(); c.moveTo(62, 1); c.lineTo(62, hook); c.stroke();
  c.fillStyle = dark; c.fillRect(57, hook, 11, 9);                   // a hull, still being sorted
  c.restore(); c.restore();
}
function mchHull(x, base, s, body, dark, eye) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = dark;                                                // half-buried torso
  c.beginPath(); c.moveTo(-24, 0); c.quadraticCurveTo(-20, -22, 0, -24);
  c.quadraticCurveTo(22, -22, 26, 0); c.closePath(); c.fill();
  c.fillStyle = body; c.fillRect(-14, -34, 26, 14);                  // head block
  c.fillStyle = dark; c.fillRect(-30, -14, 12, 6); c.fillRect(20, -18, 14, 6); // broken limbs
  if (eye) { c.fillStyle = eye; c.shadowColor = eye; c.shadowBlur = 8; c.fillRect(-6, -30, 10, 4); c.shadowBlur = 0; }
  c.restore();
}
// zone -> cell in the rendered vista atlas (2 cols x 3 rows)
const ZONE_CELL = { A: [0, 0], B: [1, 0], C: [0, 1], D: [1, 1], E: [0, 2], X: [1, 2] };
// zones with a dedicated full-frame vista use it; the gloomy atlas cells stay
// wired underneath for the later stages
const ZONE_VISTA = { A: 'vistaCity', B: 'vistaCrystal' };
// ...and a few rooms own the whole horizon rather than borrowing the kingdom's.
//
// THE GATES WERE A RECTANGLE. They were drawn as a PROP â€” a full-frame 16:9
// render pasted into the room â€” so the room had a hard vertical seam down it
// and the backdrop stopped a third of the way from the right, which is exactly
// what it looked like: a photograph laid on the scene rather than the scene
// continuing. A full-frame painting is a BACKDROP. It goes where the backdrop
// goes: behind everything, full bleed, panning with the camera, with no edges.
const ROOM_VISTA = {
  W2: 'gateCity',
  // the crystal cave (quest 1): the mouth in the kingdom's rock, and the view
  // back out of the dark. Both paintings are queued in ART_QUEUE Â§2c; until
  // they land the rooms borrow their zone's atlas cell, and the depth doors
  // work either way â€” the walk aims at whatever backdrop is actually there.
  A5: 'caveMouth',
  CV1: 'caveExit',
  // the trader's den (Â§2g): the one-room workshop painting. Until it lands
  // the room borrows the zone atlas cell like every other unfired vista.
  A0B: 'denInterior',
  // the Oracle's parlor (Â§2h): mono's data-den behind the cable shrine in B3.
  // Unfired â€” the room borrows the zone-B atlas cell until the plate lands.
  B3B: 'oracleInterior',
  // the Tinker's forge (Â§2k): Patch-7's smithy behind the quench hood in C5.
  // Unfired â€” the room borrows the zone-C atlas cell until the plate lands.
  C5B: 'forgeInterior',
  // the Sage's carrel (Â§2m): the Nine-Lives Sage's reading den behind the
  // leaning shelf-stacks in D1. Unfired â€” the room borrows the zone-D atlas
  // cell until the plate lands.
  D1B: 'carrelInterior',
  // the Nymph's hollow (Â§2o): Lumen's den inside the burst cocoon-pod in E1.
  // Unfired â€” the room borrows the zone-E atlas cell until the plate lands.
  E1B: 'hollowInterior',
  // the Cutter's kerf (Â§2aq): the split-stone shop in the wall of the Cache.
  // Unfired â€” the room borrows the zone-X atlas cell until the plate lands.
  V1B: 'kerfInterior',
};

// ===========================================================================
// THE POUR â€” the Foundry's molten iron, running continuously behind the play.
// Not a looping video and not a neon stripe: three ladles tip somewhere up in
// the dark and the metal FALLS. Each stream necks and swells the way a real
// pour does, its skin scrolls downward, drips tear loose at the lip and
// stretch as they accelerate, and the whole thing lands in a churning pool
// that throws light back up the walls. Every phase is a modulo of the clock,
// so it never restarts and never repeats visibly.
// ===========================================================================
const POURS = [
  { x: 160, w: 9, top: -30, len: 296, rate: 0.62, hue: 0 },
  { x: 620, w: 13, top: -30, len: 344, rate: 0.44, hue: 1 },
  { x: 1080, w: 7, top: -30, len: 268, rate: 0.78, hue: 0 },
  { x: 1520, w: 11, top: -30, len: 318, rate: 0.53, hue: 1 },
];
// layered sines: smooth, endlessly varying, and perfectly periodic
function pourWob(a) {
  return Math.sin(a) * 0.55 + Math.sin(a * 2.27 + 1.7) * 0.28 + Math.sin(a * 4.13 + 0.4) * 0.17;
}
function drawLavaFalls(px, py) {
  const t = performance.now() / 1000;
  const PARA = 0.24;                                  // sits deep, behind everything
  c.save();
  // it is FAR AWAY: the pour lights the hall, it does not compete with the
  // fight happening in front of it
  c.globalAlpha = 0.5;
  for (const p of POURS) {
    const sx = p.x - px * PARA;
    if (sx < -140 || sx > 1100) continue;
    const y0 = p.top - py * 0.04, y1 = y0 + p.len;
    // ---- the ladle lip it pours from: a dark spout against the dark ----
    c.fillStyle = 'rgba(14,9,7,0.85)';
    rr(c, sx - p.w * 1.9, y0 - 16, p.w * 3.8, 20, 5); c.fill();
    c.fillStyle = 'rgba(60,32,20,0.7)';
    rr(c, sx - p.w * 1.9, y0 - 16, p.w * 3.8, 5, 3); c.fill();

    // ---- the falling column ----
    // width follows the fall: metal NECKS as it speeds up, then the stream
    // swells again where a fresh surge catches up with it
    const N = 26;
    const L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const q = i / N, yy = y0 + p.len * q;
      const surge = 1 + 0.34 * pourWob(t * 1.15 * p.rate * 6 - q * 5.2 + p.hue * 2.1);
      const neck = 1 / (1 + q * 1.55);                // gravity thins the ribbon
      const w = p.w * neck * surge;
      const cx2 = sx + pourWob(t * 0.5 + q * 2.4 + p.hue) * (5 + q * 13);
      L.push([cx2 - w, yy]); R.push([cx2 + w, yy]);
    }
    const ribbon = () => {
      c.beginPath();
      c.moveTo(L[0][0], L[0][1]);
      for (let i = 1; i <= N; i++) c.lineTo(L[i][0], L[i][1]);
      for (let i = N; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
      c.closePath();
    };
    // dark crust first â€” the skin that cools on the outside of the stream
    c.globalCompositeOperation = 'source-over';
    ribbon();
    const cg = c.createLinearGradient(0, y0, 0, y1);
    cg.addColorStop(0, 'rgba(120,44,14,0.95)');
    cg.addColorStop(0.5, 'rgba(96,30,10,0.9)');
    cg.addColorStop(1, 'rgba(70,20,8,0.85)');
    c.fillStyle = cg; c.fill();
    // the glowing body, inset so the crust survives at the edges
    c.globalCompositeOperation = 'lighter';
    c.save();
    ribbon(); c.clip();
    const bg2 = c.createLinearGradient(0, y0, 0, y1);
    bg2.addColorStop(0, 'rgba(255,238,190,0.95)');
    bg2.addColorStop(0.28, 'rgba(255,168,60,0.85)');
    bg2.addColorStop(0.72, 'rgba(255,104,26,0.7)');
    bg2.addColorStop(1, 'rgba(206,54,14,0.55)');
    c.fillStyle = bg2;
    c.fillRect(sx - 90, y0, 180, p.len);
    // the skin SCROLLS: bright striations running down the column forever
    c.globalAlpha = 0.5;
    for (let s = 0; s < 9; s++) {
      const ph = ((t * (150 + s * 11) * p.rate + s * 97) % (p.len + 90)) - 45;
      const q = clamp(ph / p.len, 0, 1);
      const w2 = p.w * (1 / (1 + q * 1.55)) * 1.5;
      c.fillStyle = 'rgba(255,246,214,' + (0.16 + 0.2 * (1 - q)) + ')';
      const cx2 = sx + pourWob(t * 0.5 + q * 2.4 + p.hue) * (5 + q * 13);
      rr(c, cx2 - w2 * 0.42, y0 + ph, w2 * 0.84, 12 + q * 26, 6); c.fill();
    }
    c.globalAlpha = 0.5;
    c.restore();

    // ---- drips: they tear off the lip, stretch as they accelerate, and
    // hit the pool. Three staggered so there is always one in the air.
    for (let k = 0; k < 3; k++) {
      const ph = ((t * p.rate * 0.85 + k * 0.37 + p.hue * 0.19) % 1);
      const q = ph * ph;                              // acceleration
      const dy = y0 + 26 + q * (p.len - 26);
      const dx = sx + pourWob(t * 0.5 + q * 2.4 + p.hue) * (5 + q * 13);
      const stretch = 1 + q * 3.6, rad = p.w * 0.42 * (1 - q * 0.35);
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = 'rgba(255,190,90,0.7)';
      c.beginPath(); c.ellipse(dx, dy, rad, rad * stretch, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,246,214,0.75)';
      c.beginPath(); c.ellipse(dx, dy - rad * stretch * 0.25, rad * 0.45, rad * stretch * 0.5, 0, 0, 7); c.fill();
    }

    // ---- the pool it lands in, and the light it throws back ----
    const pw = p.w * 4.2;
    c.globalCompositeOperation = 'lighter';
    const pg2 = c.createRadialGradient(sx, y1, 3, sx, y1, pw);
    pg2.addColorStop(0, 'rgba(255,244,206,0.5)');
    pg2.addColorStop(0.35, 'rgba(255,140,40,0.24)');
    pg2.addColorStop(1, 'rgba(180,40,10,0)');
    c.fillStyle = pg2;
    c.beginPath(); c.ellipse(sx, y1, pw, pw * 0.4, 0, 0, 7); c.fill();
    // ripples rolling out of the impact, endlessly
    for (let r2 = 0; r2 < 3; r2++) {
      const rp = ((t * 0.75 * p.rate + r2 / 3) % 1);
      c.globalAlpha = (1 - rp) * 0.26;
      c.strokeStyle = 'rgba(255,196,110,0.9)'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(sx, y1 + 3, 10 + rp * pw, (10 + rp * pw) * 0.32, 0, 0, 7); c.stroke();
    }
    c.globalAlpha = 0.5;
    // spatter: a few embers kicked up on every impact beat
    for (let s = 0; s < 5; s++) {
      const sp = ((t * 1.5 * p.rate + s * 0.21) % 1);
      const a = -Math.PI / 2 + (s - 2) * 0.42;
      const dist = sp * pw * 0.85;
      c.globalAlpha = (1 - sp) * 0.5;
      c.fillStyle = 'rgba(255,214,140,1)';
      c.fillRect(sx + Math.cos(a) * dist, y1 + Math.sin(a) * dist * 0.7 + sp * sp * 26, 2.5, 2.5);
    }
    c.globalAlpha = 0.5;
    // heat haze standing over the pool â€” the air itself bending
    c.globalCompositeOperation = 'lighter';
    for (let h = 0; h < 4; h++) {
      const hp = ((t * 0.42 + h * 0.25) % 1);
      c.globalAlpha = (1 - hp) * 0.07;
      const hx = sx + pourWob(t * 1.3 + h * 2) * 22;
      c.fillStyle = 'rgba(255,170,90,1)';
      c.beginPath();
      c.ellipse(hx, y1 - hp * 120, pw * 0.4 * (1 - hp * 0.4), 26 + hp * 40, 0, 0, 7);
      c.fill();
    }
    c.globalAlpha = 0.5;
  }
  c.restore();
  c.globalCompositeOperation = 'source-over';
}
// ---------------------------------------------------------------------------
// THE STRATA BAND â€” the owner's painted scene strips, hung as a mid-depth
// layer between the vista and the playfield so the kingdoms read as built
// places with real material behind them instead of a flat wash.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// GROUND STRATA. The kingdoms' floors and walls were flat palette fills â€” one
// colour, one line, all the way across. They are now cut from the owner's
// painted scenes: forge rubble and cooling slag underfoot in the Foundry,
// rimed ice and frozen racks in the Archives. The texture is baked into a
// tile-aligned sheet once, then sampled by WORLD position, so seams never
// show and the same wall never repeats where the eye can catch it.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// THE ROCK. Every solid tile in the game â€” floor, wall, ceiling â€” is cut from
// one baked slab per kingdom. Before this, only three zones had any surface at
// all: the other three (including the two you start in) fell through to a flat
// colour with a little noise on it, which is why the ground read as a painted
// rectangle you happened to be standing on.
//
// It is built the way stone actually looks: broken into masses that catch the
// light on their upper faces and fall into shadow underneath, with aggregate,
// fissures and pitting over the top. Baked once per zone, tiled on both axes.
//
// It also gives the hidden blocks somewhere to hide. A secret has to be made of
// the same material as the wall around it or it is not a secret â€” so the
// breakables below are cut from this same slab, and carry only a hairline tell.
// ---------------------------------------------------------------------------
const ROCK_TW = 256, ROCK_TH = 128;     // both multiples of TILE
const rockCache = {};
const rkHx = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function rkMix(a, b, t2) {
  const A = rkHx(a), B = rkHx(b);
  const p = (i) => Math.round(A[i] + (B[i] - A[i]) * t2).toString(16).padStart(2, '0');
  return '#' + p(0) + p(1) + p(2);
}
// THE DRAWN ROCK. One slab per kingdom, and because every solid tile is cut
// from it, six files change the floor, the walls and the ceiling of the whole
// game at once. The bake below stays exactly where it is: art is lazy, so the
// procedural slab is what is on screen until the plate lands, and it is what
// stays on screen if the plate never does (RULE ZERO â€” the engine never assumes
// it has the good version).
const ROCK_ART = { A: 'rockA', B: 'rockB', C: 'rockC', D: 'rockD', E: 'rockE', X: 'rockX' };

// ---------------------------------------------------------------------------
// A ROOM WITH A ROOF IS NOT THE FIELD OUTSIDE IT (owner, 2026-08-21: "why is
// the terrain inside tent same as outside!").
//
// It was, exactly, and for a reason worth writing down: EVERY ground decision
// in this engine was keyed on the room's ZONE, and an interior room keeps its
// kingdom's zone because it belongs to that kingdom. So Ratchet's workshop â€”
// walls, roof, bench, hanging lamp â€” was floored with Scrap Meadows: the
// zone's rock slab, the zone's strata plate, and wire-grass tufts sprouting
// along the boards in the kingdom's own teal. Alien flora was planted in it
// too, by the same rule. Three separate systems all asking the zone and none
// of them asking whether the room has a roof.
//
// The floor is now a property of the ROOM. `indoor` on the room def (js/world.js)
// switches the material to that interior's own â€” which is the mimic rule the
// owner already set for elevations, applied to the ground they stand on: a
// workshop floor is the workshop's boards, a data-den's is deck plate.
//
// THE PLATES ARE HIGGSFIELD'S. Every key below is queued in ART_QUEUE Â§2u and
// UNFIRED; floorBake() underneath is the wiring stand-in, and it is deliberately
// a plain worn floor rather than an attempt at art. The keys light up the moment
// the plates are keyed into media.js â€” nothing else has to change.
const INDOOR_ART = {
  A0B: 'floorDen',        // the Tinker's workshop: oiled boards, swarf, burn marks
  B3B: 'floorParlor',     // the Oracle's data-den: deck plate, cable gutters
  C5B: 'floorForge',      // Patch-7's smithy: slag-crusted plate, quench stains
  D1B: 'floorCarrel',     // the Sage's carrel: dry boards, drifted paper dust
  E1B: 'floorHollow',     // Lumen's hollow: grown chitin, soft and shell-like
  V1B: 'floorKerf',       // the Cutter's kerf: cut rock, crystal grit, saw-scored
};
// The interior's palette, in the same three roles the zone palettes use. Named
// here rather than derived from the zone, because the whole point is that the
// room is not its zone.
// ...and the LIGHT, which turned out to be the loudest half of the complaint.
// The tile layer is finished with a screen wash in ZONE_LIGHT â€” aerial
// perspective, Â§9.1, and correct outdoors. Zone A's is [120,190,175]: dead
// teal daylight. Sprayed over the den it neutralised the boards to the same
// grey-green as the meadow AND lit the crest along the whole floor in mint,
// which is the glowing ribbon in the owner's screenshot. A room with a roof is
// not lit by the sky over the kingdom; it is lit by whatever is burning in the
// room, and in Ratchet's case that is one hanging lamp.
const INDOOR_PAL = {
  floorDen:    { base: '#3b3128', join: '#241d16', lit: '#6d5c46', wash: [210, 155, 90],  k: 0.10 },
  floorParlor: { base: '#26303a', join: '#161d25', lit: '#4a5c6e', wash: [110, 150, 210], k: 0.12 },
  floorForge:  { base: '#3a2f2a', join: '#211913', lit: '#6b4f38', wash: [255, 150, 70],  k: 0.14 },
  floorCarrel: { base: '#37312a', join: '#201c17', lit: '#645846', wash: [205, 175, 125], k: 0.10 },
  floorHollow: { base: '#2f3a30', join: '#1a221b', lit: '#586b56', wash: [150, 210, 150], k: 0.12 },
  // the Cache's own rock, cut flat and never swept: cold stone with the
  // seam's magenta still in it, and the white of the crystal she works
  floorKerf:   { base: '#33262f', join: '#1c1419', lit: '#6a5464', wash: [225, 220, 235], k: 0.11 },
};
function indoorKey() {
  return (G.roomDef && G.roomDef.indoor) ? (INDOOR_ART[G.roomId] || 'floorDen') : null;
}
const floorCache = {};
function floorTex(key) {
  const had = floorCache[key];
  if (had && had._final) return had;
  // the authored plate, IF it has been keyed â€” asking for a key that media.js
  // does not carry would name a file that is not on disk, which is the one
  // thing the manifest rule forbids
  const named = (typeof MEDIA_SRC !== 'undefined') && MEDIA_SRC.images && MEDIA_SRC.images[key];
  if (named && typeof mediaHas === 'function') {
    if (!mediaHas(key)) { if (typeof mediaFetch === 'function') mediaFetch(key); }
    else {
      const im = MEDIA_IMG[key];
      if (im && (im.naturalWidth || im.width)) {
        if (had && had._img === im) return had;
        const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
        const pv = document.createElement('canvas');
        pv.width = w; pv.height = h;
        pv.getContext('2d').drawImage(im, 0, 0);
        pv._img = im;
        pv._final = (typeof MEDIA_LOW !== 'undefined' && MEDIA_LOW[key] === 3);
        return (floorCache[key] = pv);
      }
    }
  }
  if (had) return had;
  return (floorCache[key] = floorBake(key));
}
// THE STAND-IN. Boards, not rock: bands that run with the floor, joins that
// wander rather than rule (the no-right-angles order holds indoors too), and
// wear pooled where feet and work would put it. One bake per interior, cached.
function floorBake(key) {
  const P = INDOOR_PAL[key] || INDOOR_PAL.floorDen;
  const cv = document.createElement('canvas');
  cv.width = ROCK_TW; cv.height = ROCK_TH;
  const x = cv.getContext('2d');
  let s = 0;
  for (let i = 0; i < key.length; i++) s = (s * 31 + key.charCodeAt(i)) % 99991;
  const rr2 = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  x.fillStyle = P.base; x.fillRect(0, 0, ROCK_TW, ROCK_TH);
  // the boards: horizontal courses of slightly different tone, so the floor
  // reads as laid rather than poured
  const courses = 4;
  for (let i = 0; i < courses; i++) {
    const y = (i * ROCK_TH) / courses;
    x.globalAlpha = 0.10 + rr2() * 0.16;
    x.fillStyle = rr2() > 0.5 ? P.lit : P.join;
    x.fillRect(0, y, ROCK_TW, ROCK_TH / courses);
    // the join between courses WANDERS â€” a ruled line across a room is the
    // thing the grammar harness keeps finding and the owner keeps seeing
    x.globalAlpha = 0.5;
    x.strokeStyle = P.join; x.lineWidth = 1.2;
    x.beginPath();
    for (let px = 0; px <= ROCK_TW; px += 8) {
      const wy = y + (typeof fbm1 === 'function' ? (fbm1(px * 0.9 + i * 40, 91) - 0.5) * 3 : 0);
      if (px === 0) x.moveTo(px, wy); else x.lineTo(px, wy);
    }
    x.stroke();
  }
  // wear and spills: soft dark pools, then a few bright scratches across them
  x.globalAlpha = 1;
  for (let i = 0; i < 14; i++) {
    const cx2 = rr2() * ROCK_TW, cy2 = rr2() * ROCK_TH, r = 6 + rr2() * 26;
    const gd = x.createRadialGradient(cx2, cy2, 1, cx2, cy2, r);
    gd.addColorStop(0, 'rgba(0,0,0,0.30)');
    gd.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gd;
    x.beginPath(); x.arc(cx2, cy2, r, 0, 7); x.fill();
  }
  for (let i = 0; i < 22; i++) {
    const sx2 = rr2() * ROCK_TW, sy2 = rr2() * ROCK_TH, len = 4 + rr2() * 22;
    x.globalAlpha = 0.10 + rr2() * 0.18;
    x.strokeStyle = P.lit; x.lineWidth = 0.8 + rr2();
    x.beginPath(); x.moveTo(sx2, sy2);
    x.lineTo(sx2 + len, sy2 + (rr2() - 0.5) * 3);
    x.stroke();
  }
  x.globalAlpha = 1;
  cv._final = true;                                   // a bake never improves
  return cv;
}
function rockPlate(zone) {
  const k = ROCK_ART[zone];
  if (!k || typeof mediaHas !== 'function') return null;
  // asking must not be what fetches â€” see mediaHas in media.js â€” so the request
  // is made explicitly, once, and the answer is "not yet" until it lands
  if (!mediaHas(k)) { if (typeof mediaFetch === 'function') mediaFetch(k); return null; }
  // NOT through softArt: that pass exists to feather the edge of a CUTOUT so
  // it does not read as a sticker, and a slab has no edge â€” it is a texture
  // that must join itself. Running it here bought a full extra copy of every
  // slab and 22 ms of work for no visible difference.
  const im = MEDIA_IMG[k];
  return (im && (im.naturalWidth || im.width)) ? im : null;
}

function rockTex(zone) {
  // the kingdom's own painted wall body, once it has been fired (js/kingdom-ground.js kgTex)
  if (typeof kgTex === 'function' && G.roomDef && G.roomDef.zone === zone && !G.roomDef.indoor) { const wb = kgTex('wall'); if (wb) return wb; }
  // THE CACHE IS CHECKED FIRST, and that is a hot path, not tidiness: this is
  // called once per solid tile inside drawTiles, so several hundred times per
  // bake. Reaching rockPlate() first meant a mediaHas â€” and, before the plate
  // landed, a mediaFetch â€” on every one of them.
  //
  // `_final` means the cache was built from the FULL-SIZE plate, after which
  // nothing can change and the question never has to be asked again.
  const had = rockCache[zone];
  if (had && had._final) return had;
  const plate = rockPlate(zone);
  // Otherwise the cache remembers WHICH IMAGE made it, not merely that an image
  // did: the low-resolution tier lands first and is a real image, so a cache
  // keyed on "art or not" would hold the 128px stand-in for the rest of the
  // session and the full slab would never be drawn.
  if (had && had._img === plate) return had;
  if (plate) {
    const w = plate.naturalWidth || plate.width, h = plate.naturalHeight || plate.height;
    const pv = document.createElement('canvas');
    pv.width = w; pv.height = h;
    pv.getContext('2d').drawImage(plate, 0, 0);
    pv._src = 'art'; pv._img = plate;
    pv._final = (typeof MEDIA_LOW !== 'undefined' && MEDIA_LOW[ROCK_ART[zone]] === 3);
    rockCache[zone] = pv;
    return pv;
  }
  const P = PAL[zone]; if (!P) return null;
  const cv = document.createElement('canvas');
  cv.width = ROCK_TW; cv.height = ROCK_TH;
  const x = cv.getContext('2d');
  let s = zone.charCodeAt(0) * 7919 + 13;
  const R = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  // wrap on BOTH axes: walls repeat vertically, and a mass clipped at the top
  // edge has to come back round at the bottom or the repeat shows up as a hard
  // line across every wall in the game
  const wrap = (fn) => {
    for (const oy of [-ROCK_TH, 0, ROCK_TH]) for (const ox of [-ROCK_TW, 0, ROCK_TW]) {
      x.save(); x.translate(ox, oy); fn(); x.restore();
    }
  };
  const deep = rkMix(P.dark, '#000000', 0.55);      // the shadow it sits in
  const lit = rkMix(P.solid, P.edge, 0.22);         // a face turned to the light
  x.fillStyle = deep; x.fillRect(0, 0, ROCK_TW, ROCK_TH);

  // hewn masses, from a jittered grid so the joints never line up into brick
  const COLS = 6, ROWS = 4, CWx = ROCK_TW / COLS, CHy = ROCK_TH / ROWS;
  const blocks = [];
  for (let r = 0; r < ROWS; r++) for (let ci = 0; ci < COLS; ci++) {
    const bx = (ci + 0.5) * CWx + (R() - 0.5) * CWx * 0.5;
    const by = (r + 0.5) * CHy + (R() - 0.5) * CHy * 0.45;
    const n = 6 + Math.floor(R() * 3), pts = [];
    for (let a = 0; a < n; a++) {
      const ang = (a / n) * Math.PI * 2 + R() * 0.35, rad = 0.56 + R() * 0.5;
      pts.push([bx + Math.cos(ang) * CWx * rad * 1.15, by + Math.sin(ang) * CHy * rad * 1.2]);
    }
    blocks.push({ pts, cy: by, tone: R() });
  }
  for (const b of blocks) {
    const top = Math.min(...b.pts.map(p => p[1])), bot = Math.max(...b.pts.map(p => p[1]));
    wrap(() => {
      x.beginPath();
      b.pts.forEach((p, j) => j ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]));
      x.closePath();
      const g = x.createLinearGradient(0, top, 0, bot);
      const base = b.tone > 0.66 ? P.solid : b.tone > 0.33 ? P.mid : P.dark;
      g.addColorStop(0, rkMix(base, lit, 0.5));
      g.addColorStop(0.45, base);
      g.addColorStop(1, rkMix(base, deep, 0.72));
      x.fillStyle = g; x.fill();
      x.strokeStyle = deep; x.globalAlpha = 0.6; x.lineWidth = 1.3; x.stroke();
      x.globalAlpha = 1;
    });
  }
  for (const b of blocks) wrap(() => {          // the lit lip along each upper face
    x.strokeStyle = rkMix(P.edge, '#ffffff', 0.15); x.globalAlpha = 0.16; x.lineWidth = 1.1;
    x.beginPath();
    b.pts.filter(p => p[1] < b.cy).forEach((p, j) => j ? x.lineTo(p[0], p[1] + 1) : x.moveTo(p[0], p[1] + 1));
    x.stroke(); x.globalAlpha = 1;
  });
  for (let i = 0; i < 520; i++) {               // aggregate
    const gx = R() * ROCK_TW, gy = R() * ROCK_TH, gr = 0.9 + R() * 3.1, k = R();
    x.fillStyle = k > 0.86 ? rkMix(P.edge, '#ffffff', 0.3) : k > 0.58 ? rkMix(P.mid, lit, 0.4) : deep;
    x.globalAlpha = k > 0.86 ? 0.16 + R() * 0.2 : 0.2 + R() * 0.38;
    wrap(() => {
      x.beginPath();
      const n = 3 + (i % 3);
      for (let a = 0; a < n; a++) {
        const ang = (a / n) * Math.PI * 2 + i, rad = gr * (0.55 + ((i * 7 + a * 13) % 10) / 13);
        const px = gx + Math.cos(ang) * rad, py = gy + Math.sin(ang) * rad * 0.8;
        a ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.closePath(); x.fill();
    });
  }
  x.globalAlpha = 1;
  for (let i = 0; i < 7; i++) {                 // fissures
    const pts = [[R() * ROCK_TW, R() * ROCK_TH]];
    let ang = (R() - 0.5) + (R() > 0.5 ? 0 : Math.PI);
    for (let k = 0; k < 5 + R() * 4; k++) {
      ang += (R() - 0.5) * 1.25;
      const L = 6 + R() * 17, p0 = pts[pts.length - 1];
      pts.push([p0[0] + Math.cos(ang) * L, p0[1] + Math.sin(ang) * L * 0.6]);
    }
    wrap(() => {
      x.strokeStyle = deep; x.globalAlpha = 0.8; x.lineWidth = 1.1 + R() * 1.7;
      x.beginPath(); pts.forEach((p, j) => j ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke();
      x.strokeStyle = rkMix(P.mid, lit, 0.5); x.globalAlpha = 0.24; x.lineWidth = 0.9;
      x.beginPath(); pts.forEach((p, j) => j ? x.lineTo(p[0] + 1, p[1] - 1.3) : x.moveTo(p[0] + 1, p[1] - 1.3)); x.stroke();
    });
  }
  x.globalAlpha = 1;
  for (let i = 0; i < 110; i++) {               // pitting
    const px = R() * ROCK_TW, py = R() * ROCK_TH, pr = 1.5 + R() * 4.6;
    wrap(() => {
      x.fillStyle = deep; x.globalAlpha = 0.26 + R() * 0.26;
      x.beginPath(); x.ellipse(px, py, pr, pr * 0.74, R() * 3, 0, 7); x.fill();
      x.fillStyle = rkMix(P.mid, lit, 0.55); x.globalAlpha = 0.2;
      x.beginPath(); x.ellipse(px, py - pr * 0.55, pr * 0.72, pr * 0.32, 0, 0, 7); x.fill();
    });
  }
  // Ground should sit UNDER the cast, not compete with it. The kingdom palettes
  // are saturated by design â€” the Cache is hot magenta, the Foundry is orange â€”
  // and at full strength the floor read as a bright band rather than as stone.
  // One quiet pass down, so the colour still says which kingdom you are in
  // while the value says "this is rock, the character is what matters".
  x.globalAlpha = 0.14; x.fillStyle = '#000'; x.fillRect(0, 0, ROCK_TW, ROCK_TH);
  x.globalAlpha = 1;
  cv._src = 'proc'; cv._img = null;
  rockCache[zone] = cv;
  return cv;
}

// ===========================================================================
// THE CEILING. The floors have been authored for a while; above her head there
// was nothing at all â€” the top of every room was the same flat tile as the
// walls, in every kingdom, which is why the rooms read as cross-sections
// rather than as places. A room you are INSIDE has something over you, and it
// is doing something.
//
// Two halves, deliberately:
//
//   THE PLATE   an authored strip per kingdom, hung from the top, drawn at two
//               depths â€” a dark far layer that barely moves and a near layer on
//               full parallax â€” so the ceiling has thickness rather than being
//               a sticker.
//   THE WEATHER what that ceiling DOES, drawn procedurally over it and
//               different in every kingdom: the Foundry beads and drips molten
//               metal that falls and cools on the floor, the Archives grow
//               icicles and shed snow, the Conduits arc and flicker, the
//               Meadows drip condensation and their little service robots twitch
//               on their clamps, the Nest breathes spores. It is the same
//               principle as the enemy tells â€” a place is alive if it is
//               DOING something on its own clock, not if it is merely detailed.
// ===========================================================================
const CEIL = { A: 'ceilA', B: 'ceilB', C: 'ceilC', D: 'ceilD', E: 'ceilE', X: 'ceilX' };
const CEIL_TW = 512, CEIL_TH = 152;
const ceilCache = {};
function ceilTex(zone) {
  const key = CEIL[zone];
  if (!key) return null;
  if (ceilCache[zone] !== undefined) return ceilCache[zone];
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[key];
  if (!im || !im.naturalWidth) return null;         // retry next frame
  const cv = document.createElement('canvas');
  cv.width = CEIL_TW; cv.height = CEIL_TH;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight, 0, 0, CEIL_TW, CEIL_TH);
  // mirror-blend the right edge into the left so the horizontal wrap is seamless
  x.save();
  x.globalCompositeOperation = 'source-over';
  const gx = x.createLinearGradient(CEIL_TW - 90, 0, CEIL_TW, 0);
  gx.addColorStop(0, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out';
  x.fillStyle = gx; x.fillRect(CEIL_TW - 90, 0, 90, CEIL_TH);
  x.globalCompositeOperation = 'source-over';
  x.save(); x.scale(-1, 1);
  x.drawImage(cv, 0, 0, 90, CEIL_TH, -CEIL_TW, 0, 90, CEIL_TH);
  x.restore();
  // and fade the underside so it sits into the room instead of ending in a line
  x.globalCompositeOperation = 'destination-out';
  const gy = x.createLinearGradient(0, CEIL_TH - 54, 0, CEIL_TH);
  gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(1, 'rgba(0,0,0,1)');
  x.fillStyle = gy; x.fillRect(0, CEIL_TH - 54, CEIL_TW, 54);
  x.restore();
  ceilCache[zone] = cv;
  return cv;
}
function drawCeiling(zone) {
  const tex = ceilTex(zone);
  if (!tex) return;
  const P = PAL[zone];
  const tier = typeof QUAL !== 'undefined' ? QUAL.ceil : 2;
  if (tier <= 0) return;
  // THE PLATE IS NAILED TO THE ROOM. Both layers used to ride their own
  // parallax â€” the far one at 0.35 across and 0.22 down, the near one at 0.92
  // â€” so in any room taller or wider than the screen the roof slid against the
  // rock it hangs from: 8% of a 34-row shaft's scroll is 64 px of plate
  // drifting down into the room, and it could never meet the floor art of the
  // room stacked above, which IS world-locked. A roof is part of the building,
  // so both layers now move exactly with the grid: the near plate hangs from
  // world y -8 (just over row 0's top edge, where the room above's floor ends)
  // and the far plate behind it from -26, offset half a plate across so the two
  // never print the same stamp in the same place. The depth the far layer was
  // for comes from its darkness and its offset, not from sliding.
  // the same rounded offset the tile layer is translated by, so plate and
  // rock never shimmer half a pixel apart
  const sx = Math.round(camSX()), sy = Math.round(camSY());
  const wrapX = (v) => -(((v % CEIL_TW) + CEIL_TW) % CEIL_TW);
  // across the whole view: wider than 960 when the world is drawn zoomed out (WORLD_VIEW)
  const V = WORLD_VIEW, vx0 = V.x, vx1 = V.x + V.w, back = (x) => x - Math.ceil(Math.max(0, x - vx0) / CEIL_TW) * CEIL_TW;
  // FAR: dark, wide â€” the thickness of the roof
  if (tier >= 2) {
    const fy = -sy - 26, fh = CEIL_TH * 1.18;
    if (fy + fh > 0) {
      c.save();
      c.globalAlpha = 0.55;
      const fx = back(wrapX(sx + CEIL_TW / 2));
      for (let x0 = fx; x0 < vx1 + CEIL_TW; x0 += CEIL_TW)
        c.drawImage(tex, x0, fy, CEIL_TW, fh);
      c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(vx0, V.y, V.w, fh + fy - V.y);
      c.restore();
    }
  }
  // NEAR: on the room's own grid, so it belongs to the geometry
  const ny = -sy - 8;
  if (ny + CEIL_TH + 40 <= 0) return;           // scrolled out of sight above
  c.save();
  const nx = back(wrapX(sx));
  for (let x0 = nx; x0 < vx1 + CEIL_TW; x0 += CEIL_TW)
    c.drawImage(tex, x0, ny, CEIL_TW, CEIL_TH);
  // the kingdom's own light spilling down off it
  c.globalCompositeOperation = 'lighter';
  const g2 = c.createLinearGradient(0, ny + CEIL_TH * 0.55, 0, ny + CEIL_TH + 40);
  g2.addColorStop(0, 'rgba(0,0,0,0)');
  g2.addColorStop(0.6, (P && P.glow ? P.glow : '#37ffd0') + '22');
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g2; c.fillRect(vx0, ny + CEIL_TH * 0.55, V.w, CEIL_TH * 0.5 + 40);
  c.restore();
}
// ---------------------------------------------------------------------------
// WHAT THE ROOF IS DOING. One list per room, refilled as things land, drawn
// under the near ceiling plate so drips emerge from inside it. Everything here
// is cosmetic on purpose â€” a place that can kill you from above is a hazard,
// and hazards are designed, placed and telegraphed. This is weather.
// ---------------------------------------------------------------------------
let CEILFX = [], ceilT = 0, ceilRobot = 0;
function ceilReset() { CEILFX = []; ceilT = 0; }
function ceilWeather(dt, zone) {
  if (!PAL[zone]) return;
  ceilT += dt; ceilRobot += dt;
  const W = G.roomDef.w * TILE;
  const cap = typeof QUAL !== 'undefined' ? QUAL.weather : 90;
  if (cap <= 0) return;
  const push = (o) => { if (CEILFX.length < cap) CEILFX.push(o); };
  const spawnX = () => cam.x + rnd(-80, 1040);
  // ---- each kingdom sheds something different ----
  if (zone === 'C' && chance(dt * 2.2)) {
    // the Foundry beads, hangs, stretches, and lets go
    push({ k: 'melt', x: spawnX(), y: 0, vy: 0, t: 0, hang: rnd(0.5, 1.4), r: rnd(2.4, 4.2) });
  } else if (zone === 'D' && chance(dt * 3.2)) {
    // the Archives shed: snow that drifts, and once in a while a whole icicle
    push(chance(0.12)
      ? { k: 'icicle', x: spawnX(), y: 0, vy: 0, t: 0, hang: rnd(0.8, 2.2), len: rnd(14, 30) }
      : { k: 'snow', x: spawnX(), y: rnd(-20, 40), vy: rnd(26, 54), vx: rnd(-16, 16), t: 0, r: rnd(1.2, 2.6) });
  } else if (zone === 'B' && chance(dt * 1.6)) {
    // the Conduits arc between cable bundles
    push({ k: 'arc', x: spawnX(), y: rnd(10, 46), t: 0, life: rnd(0.12, 0.26), w: rnd(30, 90) });
  } else if (zone === 'A' && chance(dt * 1.5)) {
    // the Meadows drip condensation off the vines â€” and where the sky is open
    // there is no vine overhead to hang from, so the same water arrives the
    // way meadow water does: already falling. Under a sky room's derived lid
    // (js/world.js skyUnder) there IS rock overhead, and water beads on it.
    const dx = spawnX(), lidRow = G.grid && G.grid[0];
    const open = G.roomDef.sky && !(lidRow && lidRow[Math.floor(dx / TILE)] === '#');
    push(open
      ? { k: 'drip', x: dx, y: -10, vy: rnd(70, 120), t: 0, hang: 0, r: rnd(1.4, 2.2) }
      : { k: 'drip', x: dx, y: 0, vy: 0, t: 0, hang: rnd(0.4, 1.6), r: rnd(1.6, 2.6) });
  } else if (zone === 'E' && chance(dt * 2.6)) {
    // the Nest breathes
    push({ k: 'spore', x: spawnX(), y: rnd(20, 70), vy: rnd(-6, 16), vx: rnd(-10, 10), t: 0, r: rnd(1.6, 3.4) });
  } else if (zone === 'X' && chance(dt * 1.1)) {
    push({ k: 'glint', x: spawnX(), y: rnd(14, 60), t: 0, life: rnd(0.5, 1.1) });
  }
  const floorY = (G.roomDef.h - 2) * TILE;
  for (let i = CEILFX.length - 1; i >= 0; i--) {
    const o = CEILFX[i];
    o.t += dt;
    if (o.k === 'melt' || o.k === 'drip' || o.k === 'icicle') {
      if (o.hang > 0) { o.hang -= dt; }            // gathering, still attached
      else { o.vy += 1500 * dt; o.y += o.vy * dt; }
      if (o.y > floorY - CEIL_TH + 40) {
        // it lands, and what it does when it lands is the point
        if (o.k === 'melt') {
          for (let q = 0; q < 5; q++)
            addPart(o.x + rnd(-6, 6), o.y + CEIL_TH - 20, rnd(-70, 70), rnd(-120, -30), 0.4, '#ff9a4a', 2.2, 900, true);
        } else if (o.k === 'icicle') {
          for (let q = 0; q < 7; q++)
            addPart(o.x + rnd(-8, 8), o.y + CEIL_TH - 20, rnd(-110, 110), rnd(-90, -20), 0.45, '#dff4ff', 2.4, 800, true);
          if (typeof sfx === 'function' && Math.abs(o.x - (player ? player.x : 0)) < 420) sfx('edie');
        } else {
          for (let q = 0; q < 3; q++)
            addPart(o.x + rnd(-3, 3), o.y + CEIL_TH - 20, rnd(-40, 40), rnd(-60, -10), 0.3, '#9fe8ff', 1.6, 700, true);
        }
        CEILFX.splice(i, 1); continue;
      }
    } else if (o.k === 'snow' || o.k === 'spore') {
      o.y += o.vy * dt; o.x += o.vx * dt + Math.sin(ceilT * 1.4 + o.x) * 6 * dt;
      if (o.y > 300 || o.t > 9) { CEILFX.splice(i, 1); continue; }
    } else if (o.t > (o.life || 1)) { CEILFX.splice(i, 1); continue; }
  }
}
function drawCeilWeather(zone) {
  if (!CEILFX.length) return;
  c.save();
  for (const o of CEILFX) {
    const x = o.x - cam.x, yTop = -cam.y * 0.92 - 8;
    if (o.k === 'melt' || o.k === 'drip') {
      const hot = o.k === 'melt';
      const y = yTop + CEIL_TH - 34 + (o.hang > 0 ? 0 : o.y);
      const stretch = o.hang > 0 ? 1 + (1 - clamp(o.hang, 0, 1)) * 2.2 : 2.6;
      c.fillStyle = hot ? '#ffb257' : '#9fe8ff';
      c.shadowColor = hot ? '#ff7a2a' : '#6fd0ff'; c.shadowBlur = hot ? 10 : 5;
      c.beginPath(); c.ellipse(x, y, o.r, o.r * stretch, 0, 0, 7); c.fill();
      c.shadowBlur = 0;
    } else if (o.k === 'icicle') {
      const y = yTop + CEIL_TH - 40 + (o.hang > 0 ? 0 : o.y);
      c.fillStyle = 'rgba(223,244,255,0.85)';
      c.beginPath(); c.moveTo(x - 3.5, y); c.lineTo(x + 3.5, y); c.lineTo(x, y + o.len); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.8; c.stroke();
    } else if (o.k === 'snow') {
      c.globalAlpha = 0.75; c.fillStyle = '#eaf6ff';
      c.beginPath(); c.arc(x, yTop + CEIL_TH - 30 + o.y, o.r, 0, 7); c.fill();
      c.globalAlpha = 1;
    } else if (o.k === 'spore') {
      c.globalAlpha = 0.55 + Math.sin(ceilT * 3 + o.x) * 0.25;
      c.fillStyle = '#e08aff'; c.shadowColor = '#d94aff'; c.shadowBlur = 8;
      c.beginPath(); c.arc(x, yTop + CEIL_TH - 30 + o.y, o.r, 0, 7); c.fill();
      c.shadowBlur = 0; c.globalAlpha = 1;
    } else if (o.k === 'arc') {
      const a = 1 - o.t / (o.life || 1);
      c.globalAlpha = a; c.strokeStyle = '#9fd8ff'; c.lineWidth = 1.6;
      c.shadowColor = '#4db8ff'; c.shadowBlur = 12;
      c.beginPath();
      let px2 = x, py2 = yTop + o.y;
      c.moveTo(px2, py2);
      for (let k = 0; k < 4; k++) { px2 += o.w / 4; py2 += rnd(-9, 9); c.lineTo(px2, py2); }
      c.stroke(); c.shadowBlur = 0; c.globalAlpha = 1;
    } else if (o.k === 'glint') {
      const a = Math.sin(o.t / (o.life || 1) * Math.PI);
      c.globalAlpha = a * 0.9; c.fillStyle = '#ffd0ee';
      c.shadowColor = '#ff5ec8'; c.shadowBlur = 14;
      c.beginPath(); c.arc(x, yTop + o.y + 30, 2.2, 0, 7); c.fill();
      c.shadowBlur = 0; c.globalAlpha = 1;
    }
  }
  c.restore();
}
// ===========================================================================
// THE FRINGE â€” what grows on the edge of the world, and why it is drawn LAST.
//
// A tile grid ends in perfectly straight lines: every floor is a ruler, every
// ledge a machined step, and the eye reads the whole room as a diagram of
// rectangles because that is exactly what it is. No amount of texture INSIDE a
// tile fixes that, because the giveaway is not the surface, it is the boundary.
//
// So the boundary gets something growing out of it â€” grass and vine on the
// Meadows, cable ends in the Conduits, slag crust in the Foundry, frost teeth
// in the Archives, fronds in the Nest, shards in the Crystal. Deterministic
// per tile (hash2 on the tile coordinate), so it is stable across frames and
// across visits, and built once per room into an offscreen layer that is then
// a single blit.
//
// AND IT IS DRAWN OVER THE CHARACTER. That is the whole trick and it is worth
// being explicit about: the fringe rises above the floor line, she stands ON
// the floor line, so the last few pixels of her feet pass BEHIND it. Nothing
// about her movement changes â€” she is not standing in anything, there is no
// collision here at all â€” but the eye stops reading her as a sticker laid on
// top of a diagram and starts reading the floor as having a near edge and a
// far one. Depth for the price of a draw order.
//
// It is deliberately kept off hazards: a spike whose tip is dressed in grass is
// a spike that killed you unfairly.
// ===========================================================================
const FRINGE_UP = 13;                    // how far above a tile top it may reach
const FRINGE_KIND = { A: 'grass', B: 'cable', C: 'slag', D: 'frost', E: 'frond', X: 'shard' };
// ===========================================================================
// EVERY KINGDOM OWNS ITS OWN ROCK (owner's terrain spec, 2026-08-17).
//
// The Â§10 grammar shipped as ONE grammar: the same wave, the same crest, the
// same hang, in all six kingdoms. That is the defect the spec names â€” the
// silhouette stopped being straight everywhere at once, and in doing so it
// became uniform, which is its own kind of flat. A kingdom is told by what
// its edges are MADE of, so the numbers and the decoration are per zone:
//
//   rough  how far the fBm wave sinks the silhouette (Â§10.1's "4-12px")
//   lip    crest depth in px (Â§10.3 wants irregular, not thin)
//   skirt  under-hang reach (Â§10.3's 8-24)
//   crack  fracture density on exposed faces
//   edge   what grows ON the crest      â€” the kingdom's signature at eye level
//   hang   what the under-hang is MADE of
//
// Values are the spec's, with two deliberate departures recorded where they
// are made: the crack test is hashed rather than Math.random (a per-frame
// random would flicker the cached layer on every re-render â€” the exact bug
// the seed exists to prevent), and the decoration is painted into the cached
// tile canvas rather than per frame, so none of it costs anything at 60fps.
// ===========================================================================
const TERRAIN_THEME = {
  A: { rough: 6,  lip: 4, skirt: 12, crack: 0.30, edge: 'glow',    hang: 'plates'   },
  B: { rough: 8,  lip: 5, skirt: 18, crack: 0.50, edge: 'crystal', hang: 'roots'    },
  C: { rough: 10, lip: 6, skirt: 20, crack: 0.40, edge: 'molten',  hang: 'slag'     },
  D: { rough: 7,  lip: 5, skirt: 16, crack: 0.20, edge: 'ice',     hang: 'frost'    },
  // E AND X WERE SWAPPED, inherited from a brief written without this repo in
  // front of it. That brief's zone list belongs to another game â€” it has E as a
  // prism facility and X as a void. Here E is THE VIRUS NEST (ZONE_LIGHT:
  // "infection red") and X is the CRYSTAL CACHE ("prism glow"), so the table
  // was giving the Nest cracked glass panels and the Cache hanging flesh.
  // The owner's own standing instruction is to preserve existing lore, names
  // and zone themes; these two now match the world they are drawing.
  E: { rough: 12, lip: 4, skirt: 24, crack: 0.80, edge: 'flesh',   hang: 'tendrils' },
  X: { rough: 5,  lip: 3, skirt: 10, crack: 0.15, edge: 'prism',   hang: 'glass'    },
};
// AN INTERIOR IS NOT A LANDSCAPE (owner, 2026-08-21: "why is the terrain inside
// tent same as outside!"). The material was already the painting's own floor â€”
// drawInteriorFloor lays the den's boards over the tile layer â€” so what he was
// reading as "the same" is the SHAPE, and the shape came from this table.
//
// Every number here is per ZONE, and an interior room keeps its kingdom's zone
// because it belongs to that kingdom. So Ratchet's workshop got the Scrap
// Meadows' terrain grammar: a 6px eroded ridge, a 4px scalloped crest, and 12px
// of material hanging off the underside â€” a rock outcrop, drawn under a roof,
// beside a workbench. The floor of a room is not weathered by anything. It is
// swept, it is worn where feet fall, and its edge is a skirting rather than a
// crest, so all four numbers go down and nothing grows on it.
//
// It does NOT go to zero: the no-right-angles order is global, and a floor
// ruled straight across a room is exactly what that order forbids. Two pixels
// of wander is a laid floor; six is a cliff.
const TERRAIN_INDOOR = {
  rough: 2, lip: 2, skirt: 0, crack: 0.10, edge: 'none', hang: 'plates',
  // ...and the lip does not GLOW. Outdoors that two-pixel fringe into the air
  // above the crest is doing real work â€” it is how the walk line reads at a
  // glance in the dark rooms without the light pass having to shout. Indoors it
  // is a strip light buried in the floorboards, and it traced the workshop's
  // ground in the kingdom's own teal, following the terrain contour: the single
  // loudest reason the den read as the meadow with a roof on it.
  noGlow: 1,
};
function terrainTheme() {
  if (G.roomDef && G.roomDef.indoor) return TERRAIN_INDOOR;
  return TERRAIN_THEME[G.roomDef && G.roomDef.zone] || TERRAIN_THEME.A;
}
let fringeCv = null, fringeDirty = true;
function fringeMark() { fringeDirty = true; }
function buildFringe() {
  const g = G.grid; if (!g || !g[0]) return;
  const W = g[0].length * TILE, H = g.length * TILE;
  // (NOT borrowed from the canvas the room was drawn with across a seam
  // (vlinkFringe), though it is the same plan: painted from next door it has
  // no LID â€” the room above is not "there" to it â€” and blades grow inside the
  // slab between the two rooms. tests/seam-look.cjs caught that in an hour.)
  if (!fringeCv || fringeCv.width !== W || fringeCv.height !== H) {
    fringeCv = document.createElement('canvas'); fringeCv.width = W; fringeCv.height = H;
  }
  if (typeof grassBegin === 'function') grassBegin();
  try { paintFringe(fringeCv.getContext('2d'), W, H); }
  finally { if (typeof grassEnd === 'function') grassEnd(); }
  fringeDirty = false;
}
// THE LID A ROOM'S TOP ROW WEARS. Past the top edge the grid says nothing, so
// tileAt reads air there and every blade along row 0 grew â€” including under a
// room above whose floor sits right on top of that row. Seen from below, that
// was a band of grass growing INSIDE the slab between two rooms (A2's ceiling
// under A8's floor), which from A8 is plain rock: the same seam wearing two
// faces. The room above, when it is drawn there (vlinkLive), is the lid.
const FRINGE_LINK = {};
function fringeLid(tx) {
  const id = G.roomId;
  if (!(id in FRINGE_LINK)) FRINGE_LINK[id] = ROOMS[id] ? vlinkFor(id).T : null;
  const L = vlinkLive(FRINGE_LINK[id]);
  if (!L) return '.';
  const nx = tx - L.otx, g = L.grid;
  if (nx < 0 || nx >= g[0].length) return '.';
  const ch = g[g.length - 1][nx];
  if ((ch === 'B' || ch === 'v') && G.save.broken[L.id + ':' + nx + ',' + (g.length - 1)]) return '.';
  return ch;
}
function paintFringe(x, W, H) {
  const g = G.grid; if (!g || !g[0]) return;
  x.clearRect(0, 0, W, H);
  const zone = G.roomDef.zone, P = PAL[zone] || PAL.A;
  // no lawn indoors (owner, 2026-08-16): a workshop floor grows shavings and
  // dropped scrap, not grass â€” the interior rooms swap to the scrap kind
  // (the swamp under the Conduits grows reeds and moss on its wet stone, not the Conduits' cable:
  // the same painted card as the meadow's grass, in its own olive â€” js/kingdom-ground.js kgFringeKind)
  const kind = (typeof interiorVista === 'function' && interiorVista())
    ? 'scrap' : ((typeof kgFringeKind === 'function' && kgFringeKind()) || FRINGE_KIND[zone] || 'grass');
  // fewer blades on a machine that is already struggling; the silhouette break
  // survives at three, the lushness does not
  const per = (typeof QUAL !== 'undefined' && !QUAL.glow) ? 3 : 5;
  // THE COASTLINE THE BLADES GROW ON IS THE ONE THAT IS DRAWN. The surface
  // curve lifts the painted silhouette as much as 46px above the tile line;
  // rooting the fringe on the tile line instead put every snow crust and every
  // blade on a second horizon BELOW the visible one, so the picture had two
  // ground lines â€” a rolling one made of rock and a ruled one made of snow.
  // The straight one is the one the eye finds. Reading the curve here costs
  // nothing: it is cached per room and this canvas is cached too.
  const cur = (typeof surfaceCurve === 'function') ? surfaceCurve() : null;
  const curveY = (wx) => {
    if (!cur) return null;
    const i = Math.round(wx / SURF_STEP);
    if (i < 0 || i >= cur.N) return null;
    const v = cur.y[i];
    return isNaN(v) ? null : v;
  };
  const solid = ch => ch === '#' || ch === '=' || ch === 'B';
  // a ledge that is a palm's crown grows no lawn on top (js/game.js drawPlatPalm): a strip of grass
  // along it was the straight line again
  const PS = typeof platObjSet === 'function' ? platObjSet() : null, palmDecks = !!(PS && PS.palm);
  for (let ty = 0; ty < g.length; ty++) for (let tx = 0; tx < g[0].length; tx++) {
    const ch = tileAt(tx, ty);
    if (!solid(ch)) continue;
    if (ch === '=' && palmDecks) continue;
    const up = ty === 0 ? fringeLid(tx) : tileAt(tx, ty - 1);
    if (solid(up) || up === '^' || up === 'v') continue;   // buried, or wearing a hazard
    const X = tx * TILE, Y = ty * TILE;
    // THE GRASS IS A PAINTED CARD NOW, AND IT BENDS (owner, 2026-11-25: "find free library for the
    // grass instead of these green lines ... grass that can move with the characters"): js/grass.js.
    // The blades below stay as what grows until its picture has arrived.
    // ON THE CURVE WHEREVER THIS TILE IS THE CURVE'S GROUND (owner, 2026-11-26: "patches of
    // square-shaped grasses stuck together ... especially when it's up and down"). The test was
    // "within a tile and a half of this tile's top", and beside a two-tile step the ramped curve
    // stands further over the tile than that: those columns fell back to the tile line, and a block
    // of grass sank into the hill a tile below its neighbours. The curve knows which tile it stands
    // on; a tile that is not it (a deck in the air) keeps the tile line.
    // (the swamp's reeds stop at the waterline: js/kingdom-ground.js kgUnderWater)
    if (kind === 'reed' && typeof kgUnderWater === 'function') { const cm = curveY(X + TILE / 2); if (kgUnderWater(X + TILE / 2, cm != null ? cm : Y)) continue; }
    const ci0 = cur ? Math.min(cur.N - 1, Math.round((X + TILE / 2) / SURF_STEP)) : -1;
    const onCurve = ci0 >= 0 && cur.top[ci0] === Y && !isNaN(cur.y[ci0]);
    if ((kind === 'grass' || kind === 'frond' || kind === 'reed') && typeof grassTile === 'function' && grassTile(x, X, Y, tx, ty, kind, (wx) => {
      if (onCurve) {
        let i = Math.max(0, Math.min(cur.N - 1, Math.round(wx / SURF_STEP)));
        // a sample past this tile's edge is the next tile's ground: the same surface on a ramp,
        // another one at a cliff (then the edge of this one is its own last sample)
        const iIn = Math.max(Math.ceil(X / SURF_STEP), Math.min(Math.floor((X + TILE - 1) / SURF_STEP), i));
        if (i !== iIn && (isNaN(cur.y[i]) || Math.abs(cur.y[i] - cur.y[iIn]) > TILE / 2)) i = iIn;
        // ...and over a few px of it, so the surface's small fractures (a slab dropped a few px
        // against its neighbour, buildSurfaceCurve) are a fold in the turf, not a cut through it:
        // the stems' faded foot covers the drop, and the ground itself keeps its shape
        const y0 = cur.y[i];
        if (!isNaN(y0)) {
          let s = 0, n = 0;
          for (let d = -2; d <= 2; d++) { const v = cur.y[i + d]; if (v !== undefined && !isNaN(v) && Math.abs(v - y0) <= TILE / 2) { s += v; n++; } }
          return s / n + 2;
        }
      }
      const cy = curveY(wx);
      return (cy != null && Math.abs(cy - Y) < TILE * 1.5) ? cy + 2 : Y + (typeof fbm1 === 'function' ? Math.round(fbm1(wx, 641) * 10) : 0);
    })) continue;
    // the kingdom's own painted fringe strip, once it has been fired (js/kingdom-ground.js)
    if (kind !== 'scrap' && typeof kgFringeStrip === 'function' && kgFringeStrip(x, X, Y, (wx) => {
      const cy = curveY(wx); return (cy != null && Math.abs(cy - Y) < TILE * 1.5) ? cy + 2 : Y;
    })) continue;
    for (let i = 0; i < per; i++) {
      const r1 = hash2(tx * 7 + i, ty * 13 + 1), r2 = hash2(tx * 3 + i, ty * 11 + 5);
      const bx = X + (i + 0.5) * (TILE / per) + (r1 - 0.5) * (TILE / per) * 0.8;
      const hgt = 4 + r2 * (FRINGE_UP - 4);
      const lean = (r1 - 0.5) * 6;
      // the fringe grows out of the ERODED surface, not the tile line: the
      // same wave the erosion pass sinks the silhouette with (seed 641), so
      // every blade root and crust pool rides the terrain's actual coastline.
      // A shared flat baseline was the last ruler the floor had â€” hundreds of
      // crust bottoms all sitting on Y+3 add up to one straight line.
      // the curve owns the ground; a floating deck is nowhere near it, so a
      // sample that lands more than a tile and a half away is not this tile's
      // surface and the tile line stays the fallback.
      const cy = curveY(bx);
      const gY = (cy != null && Math.abs(cy - Y) < TILE * 1.5) ? cy + 2
        : Y + (typeof fbm1 === 'function' ? Math.round(fbm1(bx, 641) * 10) : 0);
      // NOT A LAWN. One species at one height on even spacing reads as a comb,
      // and the eye flags a perfect fringe as fake in well under a second â€” the
      // same failure the tile repeats had, one scale down. A verge is clumps
      // and gaps, so a sixth of the blades simply never grew here.
      const r3 = hash2(tx * 5 + i * 3, ty * 7 + 2);
      if (r3 < 0.16) continue;
      x.save();
      if (kind === 'grass' || kind === 'frond') {
        // a few greens, not one: the hue walks blade to blade, and a rare tuft
        // stands half again as tall as its neighbours
        // THE MEADOW IS ALIVE, AND IT HAS TO LOOK IT (owner, 2026-08-23: "this
        // greenery background is giving me very pale blue vibe instead of
        // vibrant one... it shouldn't be so electronic. It needs to be, even
        // though electronic, but vibrant, even though all the machines are
        // dead right now").
        //
        // He was reading the composite, not the paint. Measured: the fringe
        // canvas ALONE is 49.7 saturation at hue 100 â€” a true yellow-green,
        // exactly as authored â€” and on screen it was 27.8 at hue 113. The
        // cinematic grade was innocent (turning it off changed nothing); the
        // loss was HERE, in a per-blade alpha that started at 0.55. A blade at
        // 55% over dark teal rock is 45% rock: half the chroma gone and the
        // hue dragged toward the ground it is standing on.
        //
        // The alpha still varies â€” blades at different depths must â€” but from
        // 0.78, not 0.55, so a blade is a blade and not a stain. And the
        // greens go up a step in chroma and down a step toward yellow: still
        // wire-grass, still a machine meadow, but growing rather than glowing.
        const greens = ['#4f8b32', '#5da33c', '#71bf49'];
        x.strokeStyle = kind === 'frond' ? (r3 < 0.5 ? '#9a4fc4' : '#8544b4')
          : greens[Math.floor(r3 * 5.9) % 3];
        x.globalAlpha = 0.86 + r2 * 0.14;
        x.lineWidth = 1.9 + r1 * 1.3; x.lineCap = 'round';
        const hgt2 = hgt * (r2 > 0.86 ? 1.5 : 1);
        const blade = () => {
          x.beginPath(); x.moveTo(bx, gY + 3);
          x.quadraticCurveTo(bx + lean * 0.5, gY - hgt2 * 0.6, bx + lean, gY - hgt2);
          x.stroke();
        };
        blade();
        // A BLADE NEEDS A CORE. A 2px stroke is nearly all antialiased edge,
        // and an antialiased edge is half the rock behind it â€” which is why
        // the paint measured 63 saturation and the screen measured 34. The
        // second pass is thinner, opaque and a step brighter: a lit filament
        // down the middle of the leaf. It is also the story â€” in a kingdom
        // where every machine is dead, the grass is the thing still running.
        if (kind !== 'frond') {
          x.globalAlpha = 1;
          x.lineWidth = Math.max(0.9, (1.9 + r1 * 1.3) * 0.45);
          x.strokeStyle = r2 > 0.5 ? '#8fe05c' : '#7ccf4e';
          blade();
        }
        if (r1 > 0.72) {                       // a seed head / spore pod
          // the seed head is the brightest thing at ankle height, and it is
          // what makes a field read as a FIELD rather than as texture
          x.globalAlpha = Math.min(1, x.globalAlpha + 0.15);
          x.fillStyle = kind === 'frond' ? '#f09dff' : '#cbef72';
          x.beginPath(); x.arc(bx + lean, gY - hgt2, 1.6 + r2, 0, 7); x.fill();
        }
      } else if (kind === 'cable') {
        x.strokeStyle = '#1a2b38'; x.globalAlpha = 0.85;
        x.lineWidth = 2 + r1 * 1.6; x.lineCap = 'round';
        x.beginPath(); x.moveTo(bx, gY + 4);
        x.quadraticCurveTo(bx + lean, gY - hgt * 0.5, bx + lean * 1.6, gY - hgt * 0.7);
        x.stroke();
        if (r2 > 0.66) {                       // a live end, still lit
          x.fillStyle = P.glow; x.globalAlpha = 0.7;
          x.beginPath(); x.arc(bx + lean * 1.6, gY - hgt * 0.7, 1.4, 0, 7); x.fill();
        }
      } else if (kind === 'slag') {
        x.fillStyle = r2 > 0.8 ? '#ff8a3a' : '#3a2418';
        x.globalAlpha = 0.8;
        x.beginPath();                          // a crust lump, not a blade
        x.moveTo(bx - 3 - r1 * 3, gY + 2);
        x.quadraticCurveTo(bx, gY - hgt * 0.7, bx + 3 + r2 * 3, gY + 2);
        x.closePath(); x.fill();
      } else if (kind === 'silk') {
        // THE SPIDER CAVE'S FLOOR (js/spider-cave.js): old silk matted on the crest â€” a few fine
        // pale fibres slung low from one root to the next, pooled where the ground dips, never a lawn
        if (typeof fbm1 === 'function' && fbm1(bx, 653) < 0.4) { x.restore(); continue; }
        x.strokeStyle = '#c9cfdb'; x.lineCap = 'round';
        for (let k = 0; k < 2; k++) {
          const ex = bx + (k ? -1 : 1) * (5 + r2 * 9), hh = 2 + r1 * Math.min(hgt, 7);
          x.globalAlpha = 0.22 + r2 * 0.18; x.lineWidth = 0.6 + r1 * 0.4;
          x.beginPath(); x.moveTo(bx, gY + 1); x.quadraticCurveTo((bx + ex) / 2, gY - hh, ex, gY + 2); x.stroke();
        }
        if (r1 > 0.85) { x.globalAlpha = 0.5; x.fillStyle = '#e3e8f0'; x.beginPath(); x.arc(bx + lean * 0.3, gY - 1, 0.9, 0, 7); x.fill(); }
      } else if (kind === 'frost') {
        // NOT TEETH. The first version drew rime as upward triangles in almost
        // exactly the spike palette, on a floor that elsewhere carries real
        // spike strips â€” a decoration that impersonates a hazard, which is the
        // one thing scenery must never do. Rime is a rounded crust that pools
        // and sags; it is drawn as such, and low.
        // rime POOLS â€” it does not carpet. A crust drawn at every blade slot
        // merges into one continuous bright mass whose coastline the grammar
        // harness (and the eye) reads as a line; real rime collects where the
        // surface dips and leaves bare rock between. The same wave that sinks
        // the silhouette decides where it pools, so the gaps land in the
        // hollows' shoulders.
        if (typeof fbm1 === 'function' && fbm1(bx, 651) < 0.35) { x.restore(); continue; }
        const hh = Math.min(hgt, 8);
        x.fillStyle = '#dff0fb'; x.globalAlpha = 0.5 + r2 * 0.3;
        x.beginPath();
        x.moveTo(bx - 4 - r1 * 3, gY + 3);
        x.quadraticCurveTo(bx + lean * 0.3, gY - hh, bx + 4 + r2 * 3, gY + 3);
        x.closePath(); x.fill();
        if (r1 > 0.8) {                         // and a bead of melt hanging off
          x.globalAlpha = 0.4;
          x.beginPath(); x.ellipse(bx + lean * 0.3, gY + 5, 1.4, 2.6, 0, 0, 7); x.fill();
        }
      } else if (kind === 'scrap') {
        // indoors: shavings and dropped bits, sparse and low â€” floor clutter
        // a tinker actually makes, not vegetation
        if (r2 < 0.55) { x.restore(); continue; }
        const hh = Math.min(hgt * 0.5, 5);
        x.fillStyle = r1 > 0.85 ? '#8a6a3a' : '#241c14';
        x.globalAlpha = 0.55 + r2 * 0.3;
        x.beginPath();                          // a curl of swarf / a dropped nut
        x.moveTo(bx - 2 - r1 * 2.5, gY + 2);
        x.quadraticCurveTo(bx + lean * 0.4, gY - hh, bx + 2 + r2 * 2.5, gY + 2);
        x.closePath(); x.fill();
        if (r1 > 0.9) {                         // one glint of brass in the dark
          x.fillStyle = '#c8a04a'; x.globalAlpha = 0.5;
          x.beginPath(); x.arc(bx + lean * 0.4, gY - 1, 1.1, 0, 7); x.fill();
        }
      } else {                                  // shard â€” same rule: never a spike
        const hh = Math.min(hgt, 9);
        x.fillStyle = '#ffb0e6'; x.globalAlpha = 0.28 + r2 * 0.3;
        x.beginPath();                          // a leaning splinter, not a cone
        x.moveTo(bx - 2.6, gY + 2);
        x.lineTo(bx + lean * 1.4 - 1, gY - hh);
        x.lineTo(bx + lean * 1.4 + 1.6, gY - hh * 0.72);
        x.lineTo(bx + 2.2, gY + 2);
        x.closePath(); x.fill();
      }
      x.restore();
    }
    // and the horizontal line itself, chipped: a few pixels of the tile's own
    // top edge bitten away so the ruler stops being a ruler
    x.save();
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 3; i++) {
      const r = hash2(tx * 5 + i, ty * 17 + 3);
      if (r < 0.45) continue;
      x.beginPath(); x.arc(X + r * TILE, Y + 1, 1.2 + r * 1.6, 0, 7); x.fill();
    }
    x.restore();
  }
}
function drawFringe() {
  // the measurement hook, the same shape as G.artProbe: with it set the fringe
  // is not drawn, so a harness can photograph the room with and without its
  // greenery and measure exactly the pixels the grass owns
  if (G.fringeProbe) return;
  if (typeof QUAL !== 'undefined' && QUAL.ceil <= 0) return;
  if (typeof grassWants === 'function' && grassWants()) fringeDirty = true;   // its picture has just arrived
  if (fringeDirty) buildFringe();
  if (fringeCv) c.drawImage(fringeCv, 0, 0);
  if (typeof drawGrass === 'function') drawGrass(c);    // the grass that bends (js/grass.js)
}
const STRATA = { C: 'strataLava', D: 'strataIceB', E: 'strataRubble' };
const STRATA_TW = 512, STRATA_TH = 160;         // both multiples of TILE
const strataCache = {};
function strataTex(zone) {
  const key = STRATA[zone];
  if (!key) return null;
  if (strataCache[zone] !== undefined) return strataCache[zone];
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[key];
  if (!im || !im.naturalWidth) return null;       // retry next frame
  const cv = document.createElement('canvas');
  cv.width = STRATA_TW; cv.height = STRATA_TH;
  const x = cv.getContext('2d');
  x.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight, 0, 0, STRATA_TW, STRATA_TH);
  // mirror-blend the right edge into the left so the horizontal wrap is seamless
  x.save();
  const g2 = x.createLinearGradient(STRATA_TW - 96, 0, STRATA_TW, 0);
  g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out';
  x.fillStyle = g2; x.fillRect(STRATA_TW - 96, 0, 96, STRATA_TH);
  x.globalCompositeOperation = 'destination-over';
  x.translate(STRATA_TW, 0); x.scale(-1, 1);
  x.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight, 0, 0, STRATA_TW, STRATA_TH);
  x.restore();
  strataCache[zone] = cv;
  return cv;
}


// ===========================================================================
// PURIFICATION CUTSCENES. Some guardians do not blow apart when they lose â€”
// they get an authored film instead. The final blow freezes the room, the
// clip plays, and when it fades the creature is standing there freed, moving
// around as your pet. No smoke, no wreckage: the film IS the death.
// A hard timeout and an error path guarantee this can never trap the player.
// ===========================================================================
const PURIFY_VID = {
  // THE FORGING â€” Â§1d's film: Ratchet at his anvil, the shard, the chest
  // crystal, ending on the same white flare the grant flashes. It supersedes
  // sword_gift.mp4 (the tight handover close-up), which stays on disk as good
  // work but is no longer the moment the quest pays off on.
  // THE WAKING (owner, 2026-10-12) â€” she pushes his cell home, the light
  // runs up through him, his visor comes on and he looks down at her. It
  // replaced memory.mp4 (his own hands pulling the cable), which told the
  // story backwards once the letter's comic pages had already told it.
  revive: 'assets/video/ratchet_wake.mp4',
  // THE CORRIDOR â€” the first meeting (underdog-arc Â§2.1) as the gallery keeps
  // it: the crest, the lion dropping in, the swat, her thrown and still alive.
  // Unlocked by the meeting itself (meetCheck); the live sequence is the beat,
  // this is the reward view of it.
  meet: 'assets/video/meet.mp4',
  gift: 'assets/video/sword_forge.mp4',
  glitch: 'assets/video/purify_glitch.mp4', // NULLFANG      - the lion
  brood: 'assets/video/purify_brood.mp4',   // TALONHOST     - the eagle
  zero: 'assets/video/purify_zero.mp4',     // GLACIERE      - the unicorn
  atlas: 'assets/video/purify_atlas.mp4',   // FURNACE CHOIR - the dragon
  prism: 'assets/video/purify_prism.mp4',   // PRISM PROWLER - the cat
};
// ---------------------------------------------------------------------------
// THE TRUE ENDING, CUT TO WHAT THE PLAYER ACTUALLY DID.
//
// One wide shot of everybody happy is a lie in a game where you were asked,
// five times, whether a creature gets to live. So the ending is not a film â€”
// it is a REEL. An opener and a closer that always play, and one short solo
// vignette per guardian that plays only if that guardian is still alive.
//
// Every vignette is the same meadow at the same hour, shot as a slow left-to-
// right dolly at the same height and speed, with no other guardian and no HZD-99
// in frame. That is what makes them cuttable: any subset, in order, joins into
// one continuous travelling move. A player who spared nobody gets the same
// sunrise and the same last frame over an emptier field â€” which is the honest
// version of what they chose, not a punishment.
// ---------------------------------------------------------------------------
// The order they cut in. Only the clips actually present in assets/video/ get
// registered â€” the build scans the directory and hands the list over â€” so a
// reel can never name a file that is not there and park the ending on black
// while a watchdog counts down.
// end_mother opens the reel: she is the last thing the player fights, and her
// switching off is what turns the lights back on across the whole world â€” so
// the ending starts on her and travels outward from there.
const END_ORDER = ['end_mother', 'end_open', 'end_folk', 'end_glitch', 'end_brood',
  'end_zero', 'end_atlas', 'end_prism', 'end_close'];
const ENDING_VID = {};
{
  const have = (typeof window !== 'undefined' && window.VID_FILES) || null;
  for (const k of END_ORDER) {
    const src = have ? have[k] : 'assets/video/' + k + '.mp4';
    if (src) ENDING_VID[k] = src;
  }
}
Object.assign(PURIFY_VID, ENDING_VID);
// The opening film's shots go in the same table â€” it is what every film in the
// game is played through, so a clip the build found on disk but never
// registered here is a clip that silently does not exist.
{
  const have = (typeof window !== 'undefined' && window.VID_FILES) || null;
  if (have) for (const k in have) if (k.indexOf('intro') === 0) PURIFY_VID[k] = have[k];
}
function endingReel() {
  const killed = (G.save && G.save.flags && G.save.flags.killed) || {};
  const out = [];
  for (const k of END_ORDER) {
    if (!PURIFY_VID[k]) continue;                 // no such clip in this build
    const guardian = k.slice(4);
    // open, folk and close are unconditional; a guardian shows up iff it lives
    if (guardian !== 'open' && guardian !== 'folk' && guardian !== 'close'
      && guardian !== 'mother' && killed[guardian]) continue;
    out.push(k);
  }
  return out;
}
const purifyPre = {};
// Start pulling the film down long before it is needed, and â€” critically â€”
// PRIME it inside a real user gesture: browsers will not hand you a decoded
// first frame until the element has been allowed to play once. Priming is
// play-then-pause-then-rewind, which unlocks the element and decodes frame 0,
// so the final blow starts it instantly instead of stuttering.
// The second copy of every clip, in the codec the first one is not. Offering
// both is the difference between a film that plays everywhere and a film that
// plays on the machine it was tested on.
const PURIFY_ALT = (typeof window !== 'undefined' && window.VID_ALT) || {};
const PURIFY_LIGHT = (typeof window !== 'undefined' && window.VID_LIGHT) || {};
// WHO GETS THE LIGHT FILMS. The same shape of decision preloadPolicy() makes
// about art, and for the same reason: a data plan is somebody's money.
//
// A packaged app never takes it â€” the files are already on the device, so a
// smaller copy buys nothing and costs picture. Everywhere else it is the
// connection that decides, and Save-Data is an explicit yes.
function videoLight() {
  if (!PURIFY_LIGHT || !Object.keys(PURIFY_LIGHT).length) return false;
  const packaged = (typeof window !== 'undefined') &&
    (!!window.Capacitor || location.protocol === 'file:' || location.protocol === 'capacitor:' || location.protocol === 'app:');
  if (packaged) return false;
  const c = (typeof navigator !== 'undefined') &&
    (navigator.connection || navigator.mozConnection || navigator.webkitConnection);
  if (!c) return false;                       // unknown: assume a desk, give it the master
  if (c.saveData) return true;
  const t = c.effectiveType || '4g';
  return t === 'slow-2g' || t === '2g' || t === '3g';
}
function purifyPreload(kind) {
  const s = PURIFY_VID[kind];
  if (!s || purifyPre[kind]) return;
  const v = document.createElement('video');
  v.preload = 'auto'; v.muted = true; v.defaultMuted = true; v.playsInline = true;
  v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  v.setAttribute('webkit-playsinline', '');
  v.crossOrigin = 'anonymous';
  // Mobile WebKit needs a connected inline media element. Canvas presents it.
  v.setAttribute('aria-hidden', 'true');
  v.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none';
  document.body.appendChild(v);
  // sources rather than a src: the browser picks the first one it can decode,
  // and only reports an error once it has failed at ALL of them
  const add = (url, type) => {
    if (!url) return;
    const so = document.createElement('source');
    so.src = url; so.type = type;
    v.appendChild(so);
  };
  // THE LIGHT TIER FIRST, WHERE IT IS WORTH IT. Browsers that take webm already
  // have a cheap option â€” the webm set is 13.4 MB against the mp4 set's 33 â€”
  // so it is iOS Safari, which takes mp4 and nothing else, that pays full price
  // for every film. On a metered or slow connection it gets the light mp4
  // instead: the same 960x540 picture, encoded at about half the bytes, which
  // frame-for-frame comparison could not tell from the master.
  //
  // Ordered rather than switched: the browser walks the <source> list and takes
  // the FIRST one it can decode, so putting the light copy in front costs a
  // device that cannot play it nothing at all.
  // the manifests are keyed by file basename (sword_forge, purify_glitchâ€¦),
  // not by the cut's kind (gift, glitchâ€¦) â€” looking up by kind alone made the
  // light and webm tiers silently never attach
  const vb = (s.split('/').pop() || '').replace(/\.\w+$/, '');
  if (videoLight()) add(PURIFY_LIGHT[kind] || PURIFY_LIGHT[vb], 'video/mp4');
  add(s, /\.webm$/i.test(s) ? 'video/webm' : 'video/mp4');
  add(PURIFY_ALT[kind] || PURIFY_ALT[vb], 'video/webm');
  try { v.load(); } catch (e) {}
  purifyPre[kind] = v;
  if (VID_GESTURE) purifyPrime(v);
}
// THE ROLLING WINDOW, and why a reel must not be fetched as a reel.
//
// The opening is eight shots. Preloading all eight put 4.4 MB of webm â€” or
// 13.1 MB of mp4, which is what iOS Safari takes â€” on the wire 900 ms after the
// page loaded, every session, INCLUDING the sessions where the player presses
// Continue and never sees a frame of it. On mobile data that was the single
// most expensive thing the boot did, and it was competing with the room art the
// player was actually about to need.
//
// A reel is a QUEUE. Each shot runs about fifteen seconds, so shot n+1 has a
// quarter of a minute to arrive while shot n is on screen â€” an eternity on any
// connection that can play video at all. Two ahead is the whole cushion needed,
// and it makes the boot cost one clip (0.93 MB) instead of eight.
const FILM_AHEAD = 2;
function filmAhead(list, n) {
  if (!list) return;
  for (let i = 0; i < Math.min(n == null ? FILM_AHEAD : n, list.length); i++) purifyPreload(list[i]);
}
function purifyPrime(v) {
  if (!v || v._primed) return;
  v._primed = true;
  const pr = v.play();
  // THE PRIME MUST NOT PAUSE THE FILM THAT IS ACTUALLY PLAYING.
  //
  // Priming is a play() followed by a pause() â€” the only way to unlock a video
  // element for later. play() returns a PROMISE, so the pause lands a beat
  // after the call, and the opening primes all eight clips on the same tap
  // that then starts the first one. The settle for clip one therefore arrived
  // AFTER it had begun: pause, rewind to zero. On screen that is a glimpse of
  // the film and then a stall, and a stalled clip is dropped â€” which is how
  // pressing New Game showed a moment of video and went straight to the
  // difficulty screen.
  const settle = () => {
    if (G.cut && G.cut.v === v) return;      // it is the live cut. Leave it alone.
    try { v.pause(); v.currentTime = 0; } catch (e) {}
  };
  if (pr && pr.then) pr.then(settle, () => { v._primed = false; });
  else settle();
}
// ready enough that play() will not stall: the browser says it can run to
// the end, or at least has future frames buffered
function purifyReady(kind) {
  const v = purifyPre[kind];
  return !!(v && (v.readyState >= 4 || (v.readyState >= 3 && v._primed)));
}
// every film in the game gets unlocked by the first real input
let VID_GESTURE = false;
function purifyGesture() {
  if (VID_GESTURE) return;
  VID_GESTURE = true;
  for (const k in purifyPre) purifyPrime(purifyPre[k]);
}
// preload the whole neighbourhood: any boss room one door away is fetched
// now, so a fight is never the first time the file is touched
function purifyPreloadNear(id) {
  const seen = {};
  const scan = (rid) => {
    const r = ROOMS[rid];
    if (!r || seen[rid]) return; seen[rid] = 1;
    for (const e of r.ents || [])
      if (e[0] === 'boss' && PURIFY_VID[e[3]]) purifyPreload(e[3]);
  };
  scan(id);
  const ex = (ROOMS[id] && ROOMS[id].exits) || {};
  for (const k in ex) {
    const d = ex[k];
    scan(typeof d === 'object' ? d.to : d);
  }
}
// ---------------------------------------------------------------------------
// THE FILM GALLERY â€” a story you earned should be a thing you own.
//
// Every film in this game was seen ONCE and then gone. That is the wrong shape
// for the thing they are: the owner's word for them is REWARD, and a reward
// you cannot go back and look at is closer to an interruption you got through.
// It is also what makes the two halves of the game work on each other â€” the
// better the playing gets, the more a film is worth earning, and a film you can
// return to is what makes it worth having earned.
//
// Only the SINGLE CLIPS are listed. The opening and the ending are REELS â€”
// eight shots cut to what the player did â€” and a reel is played by a different
// path (G.reel) that hands its ending to the comic or the win screen; putting
// one behind a menu row would need that path to learn where it came from. They
// are noted here so the omission is a decision rather than an oversight.
const FILM_GALLERY = ['revive', 'meet', 'gift', 'glitch', 'brood', 'zero', 'atlas', 'prism'];
// SEEN IS RECORDED WHERE THE FILM ACTUALLY STARTS, not where it is triggered
// from â€” every path into a film goes through startPurifyCut, including the
// gallery itself, so there is exactly one place this can be missed.
function filmSee(kind) {
  if (!G.save) return;
  if (!G.save.films) G.save.films = {};
  if (G.save.films[kind]) return;
  G.save.films[kind] = 1;
  if (typeof persist === 'function') persist();
}
function filmHas(kind) { return !!(G.save && G.save.films && G.save.films[kind]); }
// A GUARDIAN'S FILM IS CALLED WHAT THE GUARDIAN IS CALLED, and those names are
// already written in all five languages (b_glitch and friends) â€” so the gallery
// borrows them rather than adding a second set to keep in sync, which is how
// two names for one creature drift apart.
const FILM_BOSS = { glitch: 1, brood: 1, zero: 1, atlas: 1, prism: 1 };
function filmTitle(k) { return t(FILM_BOSS[k] ? 'b_' + k : 'film_' + k); }
// one geometry, read by the drawing AND by the tap targets â€” the pause menu's
// lesson, which cost a release in which the phone selected the wrong row
function filmsLayout() {
  const rows = FILM_GALLERY.filter(k => PURIFY_VID[k]);
  return { rows, step: 44, y0: 300 - (rows.length - 1) * 22, w: 560, h: 38 };
}
function updateFilms() {
  const L = filmsLayout(), n = L.rows.length;
  if (inP('BACK') || inP('PAUSE')) { G.state = 'PAUSE'; sfx('ui'); return; }
  if (!n) return;
  if (inP('DOWN')) { G.filmIdx = (G.filmIdx + 1) % n; sfx('ui'); }
  if (inP('UP')) { G.filmIdx = (G.filmIdx + n - 1) % n; sfx('ui'); }
  if (inP('OK')) {
    const k = L.rows[G.filmIdx];
    if (!filmHas(k)) { sfx('no'); return; }
    sfx('ok');
    // ...and it comes back HERE rather than to the room. G.cutEnd is the
    // one-shot the memory film already uses to hand back to the conversation
    // that started it; a film opened from a menu owes the menu the same.
    if (startPurifyCut(k)) G.cutEnd = () => { G.state = 'FILMS'; };
    else G.toast(t('film_wait'));
  }
}
function drawFilms() {
  c.fillStyle = 'rgba(4,7,12,0.88)'; c.fillRect(0, 0, 960, 540);
  ftxt(t('film_title'), 480, 62, 28, '#eef3fa', 'center', '#8ff6ff');
  const L = filmsLayout();
  const got = L.rows.filter(filmHas).length;
  ftxt(got + ' / ' + L.rows.length, 480, 100, 15, '#8aa2b5');
  L.rows.forEach((k, i) => {
    const sel = i === G.filmIdx, have = filmHas(k);
    const y = L.y0 + i * L.step;
    if (sel) { c.fillStyle = 'rgba(143,246,255,0.09)'; rr(c, 480 - L.w / 2, y - L.h / 2, L.w, L.h, 9); c.fill(); }
    // A LOCKED ROW IS NOT A TITLE THE PLAYER HAS NOT EARNED YET â€” naming the
    // films still to come spoils the count of guardians left and which of them
    // there are. It is a shape with nothing in it, which is what an unseen
    // story looks like.
    const label = have ? filmTitle(k) : 'â€” â€” â€”';
    ftxt((have ? 'â–¸ ' : 'Â· ') + label, LANG === 'ar' ? 480 + L.w / 2 - 20 : 480 - L.w / 2 + 20, y + 6,
      18, have ? (sel ? '#eef3fa' : '#9fb8c8') : '#4a5a68', LANG === 'ar' ? 'right' : 'left');
  });
  ftxt(t('film_hint'), 480, 500, 13, '#7d93a8');
}
function startPurifyCut(kind) {
  if (!PURIFY_VID[kind]) return false;
  let v = purifyPre[kind];
  if (!v) { purifyPreload(kind); v = purifyPre[kind]; }
  if (!v) return false;
  // freeze the last live frame so the room can dim away under the film
  let snap = null;
  try {
    snap = document.createElement('canvas');
    snap.width = cv.width; snap.height = cv.height;
    snap.getContext('2d').drawImage(cv, 0, 0);
  } catch (e) { snap = null; }
  G.cut = { kind, v, snap, t: 0, ph: 'in', hint: 0, failed: false, held: 0,
    authoredOutro: PURIFY_VID[kind] === 'assets/video/purify_glitch_ritual.mp4' };
  // (a clip already at its start is not sought again: a seek drops it out of "ready" for a beat,
  // and mid-reel that beat turned the dissolve between two moving shots into a hold on a still)
  try { if (v.currentTime > 0.01) v.currentTime = 0; } catch (e) {}
  G.state = 'CUT';
  filmSee(kind);
  return true;
}
// Start the ending reel. Returns false when there is nothing to play â€” no
// clips shipped yet, or none of them decodable â€” so the caller can fall
// straight through to the win screen instead of staring at black.
function startEndingReel() {
  const reel = endingReel();
  while (reel.length) {
    const k = reel.shift();
    purifyPreload(k);
    if (startPurifyCut(k)) { G.reel = reel; return true; }
  }
  G.reel = null;
  return false;
}
function endPurifyCut() {
  const ct = G.cut;
  if (!ct) { G.state = 'PLAY'; return; }
  // (handing over mid-reel, the outgoing shot keeps playing under the dissolve: drawCut, ct.prevV)
  if (!ct.handover) { try { ct.v.pause(); } catch (e) {} }
  if (ct.prevV) { try { ct.prevV.pause(); } catch (e) {} }
  G.cut = null;
  if(ct.purificationRitual && !ct.ran && !ct.skipped && G.boss){
    G.purification={b:G.boss,room:G.roomId,phase:'film',hold:1.6,t:0,clock:0,armed:false,committed:false,recovery:true};
    G.state='PURIFY';return;
  }
  // MID-REEL: hand straight to the next clip rather than back to the game, so
  // the vignettes read as one move instead of eight separate cutscenes.
  if (G.reel) {
    // One skip skips the ending. And if a clip never ran a single frame, this
    // browser cannot decode the reel at all â€” trying the other seven would be
    // fifty seconds of black, so the first failure ends it.
    if (ct.skipped || !ct.ran) { G.reel = []; G.reelCap = null; }
    // A CAPTION STILL BEING READ RIDES INTO THE NEXT SHOT instead of holding
    // the film on its last frame (owner, 2026-10-12: "between each scene there
    // is a pause instead of being continuous" â€” measured: every shot froze for
    // up to 3.6 s waiting on its sentence). The words are never cut short; they
    // finish over the moving picture, and the next shot's line follows them.
    const carry = (ct.cr && !ct.skipped && typeof capRead === 'function' && !capRead(ct.cr)) ? ct.cr : null;
    while (G.reel.length) {
      const k = G.reel.shift();
      const cap = G.reelCap ? G.reelCap.shift() : null;
      if (startPurifyCut(k)) {
        if (cap) { G.cut.cap = cap; G.cut.patient = true; }
        if (carry) { G.cut.cr = carry; G.cut.capNext = cap; G.cut.patient = true; }
        // ONE LINE OVER TWO SHOTS: a shot that carries the same line as the one before keeps that line on
        // screen as it stands â€” it is not typed out a second time
        if (cap && cap === ct.cap && ct.cr && !ct.skipped) { G.cut.cr = ct.cr; G.cut.capNext = null; }
        // and top the window back up: this shot is playing, the next two are
        // arriving behind it
        filmAhead(G.reel);
        // straight into the next shot, over the frame the last one ended on â€”
        // and mid-reel "ready" means frames are buffered ahead (readyState 3):
        // waiting for "can play through" put a fade and a black hold between
        // every pair of shots that were already loaded
        const pv = purifyPre[k];
        if (purifyReady(k) || (pv && pv.readyState >= 3)) {
          G.cut.ph = 'play'; G.cut.t = 0; G.cut.diss = CUT_XF;
          if (ct.handover) G.cut.prevV = ct.v;              // still moving: dissolved under the new shot
          const pr = G.cut.v.play();
          if (pr && pr.catch) pr.catch(() => { if (G.cut) G.cut.failed = true; });
        } else {
          // not buffered yet: no fade to black and no dark hold â€” the last
          // shot's final frame stays up (drawCut, ct.keep) until this one can
          // play, then dissolves over it
          G.cut.ph = 'hold'; G.cut.t = 0; G.cut.keep = true;
          if (ct.handover) G.cut.prevV = ct.v;              // the outgoing shot keeps moving while this one readies
        }
        return;
      }
    }
    G.reel = null; G.reelCap = null;
    // the opening film hands over to the comic's own ending â€” the title card
    // and whatever was waiting behind it â€” rather than to the win screen
    if (G.reelEnd === 'CINE') {
      G.reelEnd = null;
      // Only a film that COULD NOT PLAY falls back to the comic. Someone who
      // skipped it is telling us they do not want the opening at all â€” handing
      // them the comic version to skip a second time is not a fallback, it is
      // a second obstacle.
      if (!ct.ran && !ct.skipped) { G.state = 'CINE'; return; }
      cineEnd();
      return;
    }
    G.state = 'WIN';
    if (typeof setMusic === 'function') setMusic('winTheme');
    return;
  }
  G.state = 'PLAY';
  if (ct.purificationRitual) G.purificationReturn = .65;
  const b = G.boss;
  if (b && b.purified) {
    // the film already showed the rise, so he is simply awake and friendly
    b.pureT = Math.max(b.pureT || 0, 1.2);
    // ...and the room shows the end of the infection the film began: the
    // last of it rising off him, and the word, so the light reads as a rescue
    if (b.tamed && typeof cleanseBegin === 'function' && !isHero()) cleanseBegin(b.x, b.y, b.w, b.h, 'pg_freed');
    if (b.rewardPend) { b.rewardPend = false; G.onBossDead(b.kind); }
  }
  if(ct.purificationRitual) purificationRestoreStage();
  // a film chained out of a conversation hands BACK to it (the memory film
  // plays inside the wake sequence): one-shot, cleared before it runs so a
  // callback that starts another cut cannot re-fire itself.
  const chain = G.cutEnd;
  if (chain) { G.cutEnd = null; chain(); }
}
// THE FIRST TAP BUYS SOUND, NOT A SKIP. The badge asks the player to touch the
// screen so the score can start; if that same touch also skipped the opening,
// the game would answer "yes, music please" by throwing the film away. So while
// the sound is still locked, the first press is spent unlocking it and nothing
// else. Every press after that means what it says.
function introSoundTap() {
  if (G.introTapped) return false;
  if (typeof soundLocked !== 'function' || !soundLocked()) return false;
  G.introTapped = true;
  try { audioOn(); } catch (e) {}
  try { musKick(); } catch (e) {}
  return true;
}
// How long a deliberate skip takes. Long enough that a stray touch cannot
// spend the story, short enough that a player who has seen it twice is not
// held hostage by it.
const CUT_SKIP_HOLD = 0.8;
// THE SHOTS FADE INTO EACH OTHER (owner, 2026-11-25: "at the beginning in the story, the scenes are
// cut one after the other instead of fading into each other, which is what's supposed to happen").
// The next shot starts while this one still has CUT_XF seconds to run, and the two are dissolved
// with BOTH moving â€” the outgoing picture is never a frozen still and there is never black between.
const CUT_XF = 1.1;
function updateCut(dt) {
  const ct = G.cut;
  if (!ct) { G.state = 'PLAY'; return; }
  ct.t += dt; ct.hint += dt;
  const v = ct.v;
  // SKIPPING IS A HOLD, NOT A TAP (owner, 2026-08-23): "we should prevent
  // skipping the videos by single tap. It should be holding a certain button to
  // skip it instead of accidental skipping the story."
  //
  // He is right about the failure mode and it is worse on a phone than anywhere
  // else: the screen IS the button, the film asks to be touched to start its
  // sound, and every one of those touches used to be a live skip. The story is
  // the one thing in this game a player cannot get back by trying again.
  //
  // The press still does two things it always did â€” it buys sound while the
  // sound is locked, and it is what the hold is measured from â€” but throwing
  // the film away now costs CUT_SKIP_HOLD seconds of deliberate contact, drawn
  // as a filling bar so the player can see the cost before paying it.
  const pressed = inP('OK') || inP('JUMP') || inP('ATK') || inP('PAUSE') || inP('BACK');
  const holding = inD('OK') || inD('JUMP') || inD('ATK') || inD('PAUSE') || inD('BACK');
  if (pressed && ct.patient && introSoundTap()) { ct.skipHold = 0; return; }
  // the bar only fills once the film is actually on screen; holding through the
  // fade-in would skip a story the player has not been shown yet
  if (holding && ct.ph === 'play') ct.skipHold = (ct.skipHold || 0) + dt;
  else ct.skipHold = 0;
  if (ct.skipHold >= CUT_SKIP_HOLD && ct.ph !== 'out') {
    ct.ph = 'out'; ct.t = 0; ct.skipped = true; return;
  }
  if (ct.ph === 'in') {
    if (ct.t >= 0.34) { ct.ph = 'hold'; ct.t = 0; }
    return;
  }
  if (ct.ph === 'hold') {
    // black. If the film still is not ready, we simply wait here â€” the dark
    // reads as the moment before a memory surfaces, never as a stall.
    ct.held += dt;
    if (purifyReady(ct.kind) || (ct.keep && v.readyState >= 3) || ct.held > (ct.patient ? 14 : 4)) {
      // WAIT FOR THE REWIND TO LAND. Asking for currentTime = 0 and calling
      // play() on the same frame is a RACE, and it is the one the owner kept
      // losing: "the first story glitches most of the time, I need to replay it
      // multiple times to force it to show from the beginning."
      //
      // The opening is where it bites hardest, because the very tap that starts
      // it is also the gesture that primes every clip in the game, and priming
      // IS a play(). purifyPrime's settle deliberately leaves the live cut
      // alone â€” correct, or it would pause the film it just started â€” so clip
      // one arrives here already running, at whatever position the prime
      // reached. A seek is asynchronous: request it, call play() immediately,
      // and the browser resumes from the OLD position. On screen that is the
      // film starting somewhere in its middle.
      //
      // So the rewind is now a state, not a statement. Ask once, stay in the
      // dark until the clip is actually at the start, and only then play. The
      // hold timeout above still bounds it, so a browser that will not seek
      // falls through exactly as it did before instead of hanging.
      if (v.currentTime > 0.05) {
        if (!ct.rewound) { ct.rewound = true; try { v.pause(); v.currentTime = 0; } catch (e) {} }
        return;                                  // still seeking â€” hold the black
      }
      const pr = v.play();
      if (pr && pr.catch) pr.catch(() => { if (G.cut === ct) ct.failed = true; });
      ct.ph = 'play'; ct.t = 0;
      if (ct.keep) { ct.diss = CUT_XF; ct.keep = false; }
    }
    return;
  }
  if (ct.ph === 'play') {
    if (ct.prevV && ct.t >= (ct.diss || CUT_XF)) { try { ct.prevV.pause(); } catch (e) {} ct.prevV = null; }
    // THE CAPTION RIDES THE CLIP, AND HOLDS ITS LAST FRAME UNTIL READ. A clip
    // shorter than its sentence used to take the sentence with it; now a page
    // that has had its reading time turns by itself, a tap reveals or turns,
    // and the clip's end waits on the last page (js/overlay.js capRead).
    if (ct.cap && typeof capReader === 'function') {
      // the line carried in from the shot before hands over once it is read
      if (ct.capNext && ct.cr && typeof capRead === 'function' && capRead(ct.cr)) { ct.cr = capReader(t(ct.capNext)); ct.capNext = null; }
      if (!ct.cr) ct.cr = capReader(t(ct.cap));
      capTick(ct.cr, dt);
      if (pressed) capPress(ct.cr);
      capAutoTurn(ct.cr);
    }
    // stall watch: if the frame clock has not moved after a beat and a half,
    // this browser cannot decode the film. Bail immediately rather than make
    // her stand in the dark â€” the fight resumes as if the memory never came.
    if (v.currentTime > (ct.lastCT || 0) + 0.01) { ct.lastCT = v.currentTime; ct.stall = 0; ct.ran = true; }
    else ct.stall = (ct.stall || 0) + dt;
    // A CLIP CANNOT BE OVER IN ITS FIRST QUARTER SECOND. `ended` and the
    // duration check are both true for a video element parked at the end of a
    // previous playthrough, and both are read on the frame play() was called â€”
    // before the rewind has necessarily taken effect. Giving the clip a beat to
    // actually start costs nothing and removes a whole class of "the film
    // played for one frame".
    // the next shot comes in under the last second of this one, if it is ready to move
    if (G.reel && G.reel.length && ct.patient && !ct.skipped && ct.ran && !ct.handover
        && v.duration && isFinite(v.duration) && ct.t > CUT_XF + 0.3 && v.currentTime >= v.duration - CUT_XF) {
      const nk = G.reel[0], nv = purifyPre[nk];
      if (nv && (purifyReady(nk) || nv.readyState >= 3)) { ct.handover = true; endPurifyCut(); return; }
    }
    const started = ct.t > 0.25;
    const dead = ct.failed || (v.error != null)
      || (started && v.ended === true)
      || (started && v.duration && v.currentTime >= v.duration - 0.05);
    // hard ceiling: a film that never loads or never ends still hands back
    const cap = (v.duration && isFinite(v.duration)) ? v.duration + 2.5 : 12;
    // A STALL IS NOT A VERDICT during the opening. Mid-fight, a film that will
    // not decode has to get out of the way fast. The opening has nothing to get
    // out of the way of â€” and on a phone on mobile data the first seconds of the
    // first clip stall routinely, which used to throw away all eight of them and
    // hand the player the fallback. Here we go back to waiting instead.
    // Patience is not infinite: a browser that truly cannot decode this file
    // would wait forever, so three returns to the dark is the limit, and a clip
    // that has never shown one frame only gets one.
    if (!dead && ct.patient && ct.stall > 1.5 && ct.t < cap
        && (ct.waits || 0) < (ct.ran ? 3 : 1)) {
      ct.waits = (ct.waits || 0) + 1;
      ct.ph = 'hold'; ct.t = 0; ct.stall = 0; ct.held = Math.max(0, (ct.held || 0) - 4);
      return;
    }
    // only the LAST shot holds its frame for an unread line; mid-reel the
    // line rides on (endPurifyCut carries it into the next shot)
    if ((dead || ct.t > cap) && ct.cr && !ct.skipped && typeof capRead === 'function'
        && (!capRead(ct.cr) || ct.capNext) && !(G.reel && G.reel.length)
        && (ct.capHold = (ct.capHold || 0) + dt) < 45) return;
    if (dead || ct.stall > 1.5 || ct.t > cap) {
      ct.ph = 'out'; ct.t = 0;
      // mid-reel the outgoing shot barely dips: the next one is already coming
      ct.quick = !!(G.reel && G.reel.length);
    }
    return;
  }
  // mid-reel there is no dip at all: the next shot dissolves in over this one
  // The lion asset now resolves picture AND soundtrack before EOF. Do not
  // hold another full fade on its already-black tail. Skips/errors retain
  // the normal fade; mid-reel dissolves are unchanged.
  if (ct.t >= (ct.quick ? 0 : ct.authoredOutro && !ct.skipped && !ct.failed && ct.ran ? 0.15 : 0.65)) endPurifyCut();
}
function drawCut() {
  const ct = G.cut;
  if (!ct) return;
  c.fillStyle = '#000'; c.fillRect(0, 0, 960, 540);
  if (ct.ph === 'in') {
    if (ct.snap) {
      c.save(); c.globalAlpha = 1 - clamp(ct.t / 0.34, 0, 1);
      c.drawImage(ct.snap, 0, 0, 960, 540);
      c.restore();
    }
    return;
  }
  if (ct.ph === 'hold' && ct.keep && (ct.snap || ct.prevV)) {
    // mid-reel, the next shot still buffering: the last one plays on (or holds the frame it ended
    // on) rather than going dark between two shots of one film
    const pv = ct.prevV;
    if (pv && pv.videoWidth) {
      const k0 = Math.min(960 / pv.videoWidth, 540 / pv.videoHeight), w0 = pv.videoWidth * k0, h0 = pv.videoHeight * k0;
      try { c.drawImage(pv, (960 - w0) / 2, (540 - h0) / 2, w0, h0); } catch (e) {}
    } else { try { c.drawImage(ct.snap, 0, 0, 960, 540); } catch (e) {} }
    return;
  }
  if (ct.ph === 'hold') {
    // the dark before a memory: one slow breath of light in the middle of
    // the frame, so the wait never reads as the game having stopped
    const pu = 0.5 + Math.sin(ct.held * 2.4) * 0.5;
    c.save(); c.globalCompositeOperation = 'lighter';
    const g = c.createRadialGradient(480, 270, 4, 480, 270, 240);
    g.addColorStop(0, 'rgba(55,255,208,' + (0.05 + pu * 0.05) + ')');
    g.addColorStop(1, 'rgba(55,255,208,0)');
    c.fillStyle = g; c.fillRect(0, 0, 960, 540);
    c.restore();
    return;
  }
  const fadeIn = ct.diss ? ct.diss : 0.45;
  const a = ct.ph === 'out' ? 1 - clamp(ct.t / (ct.quick ? 0.16 : 0.65), 0, 1) : clamp(ct.t / fadeIn, 0, 1);
  // THE SHOT BEFORE THIS ONE, still there, going out as this one comes in.
  // Without it the reel fades to black between every shot, and eight shots
  // separated by black is a slideshow no matter how good the shots are.
  // (Mid-reel the outgoing shot stays at full strength, STILL MOVING (ct.prevV), and the new one
  // comes up over it: a dissolve that never dips. Out of the game into a film, the frozen frame
  // the room ended on goes out as the film comes in, as before.)
  const pv = ct.prevV;
  if (pv && pv.videoWidth && ct.ph === 'play' && ct.t < fadeIn) {
    const k0 = Math.min(960 / pv.videoWidth, 540 / pv.videoHeight), w0 = pv.videoWidth * k0, h0 = pv.videoHeight * k0;
    try { c.drawImage(pv, (960 - w0) / 2, (540 - h0) / 2, w0, h0); } catch (e) {}
  } else if (ct.snap && ct.ph === 'play' && ct.t < fadeIn) {
    c.save(); c.globalAlpha = ct.diss ? 1 : 1 - ct.t / fadeIn;
    try { c.drawImage(ct.snap, 0, 0, 960, 540); } catch (e) {}
    c.restore();
  }
  const v = ct.v;
  if (v && v.videoWidth) {
    // letterbox the film inside the frame â€” never crop the authored art
    const k = Math.min(960 / v.videoWidth, 540 / v.videoHeight);
    const w = v.videoWidth * k, h = v.videoHeight * k;
    const x0 = (960 - w) / 2, y0 = (540 - h) / 2;
    c.save(); c.globalAlpha = a;
    try { c.drawImage(v, x0, y0, w, h); } catch (e) {}
    c.restore();
    // THE MEMORY REVEAL: it does not cut in, it surfaces â€” a bloom of its own
    // light over the first half second, then a soft vignette holds it there
    if (ct.ph === 'play' && ct.t < 0.5 && !ct.diss) {    // (not on a shot dissolving in: a flash there reads as the cut)
      const b = 1 - ct.t / 0.5;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = b * 0.5;
      try { c.drawImage(v, x0 - w * 0.012 * b, y0 - h * 0.012 * b, w * (1 + 0.024 * b), h * (1 + 0.024 * b)); } catch (e) {}
      c.restore();
    }
    c.save();
    const vg = c.createRadialGradient(480, 270, 200, 480, 270, 560);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    c.fillStyle = vg; c.fillRect(0, 0, 960, 540);
    c.restore();
  }
  // THE CAPTION. The opening film carries the same lines the comic's panels
  // carried, one per shot â€” without them the footage is atmosphere and the
  // story is gone. Fades in over the first beat and sits on a soft plate so it
  // stays readable over whatever the shot happens to be doing underneath.
  if (ct.cap && ct.ph === 'play' && ct.cr && typeof drawCaption === 'function') {
    drawCaption(ct.cr, clamp(ct.t / 0.6, 0, 1));
  } else if (ct.cap && ct.ph === 'play') {
    const a = clamp(ct.t / 0.6, 0, 1) * clamp((ct.dur ? ct.dur - ct.t : 9) / 0.5, 0, 1);
    if (a > 0.01) {
      c.save();
      c.globalAlpha = a;
      const txt = t(ct.cap);
      c.font = '600 22px "Segoe UI", Tahoma, sans-serif';
      const w2 = Math.min(900, c.measureText(txt).width + 40);
      const g2 = c.createLinearGradient(0, 432, 0, 500);
      g2.addColorStop(0, 'rgba(4,8,12,0)'); g2.addColorStop(0.5, 'rgba(4,8,12,0.72)');
      g2.addColorStop(1, 'rgba(4,8,12,0)');
      c.fillStyle = g2; c.fillRect(480 - w2 / 2 - 30, 432, w2 + 60, 68);
      ftxt(txt, 480, 468, Math.min(22, 22 * 860 / Math.max(1, c.measureText(txt).width)), '#eaf4ff', 'center', 'rgba(0,0,0,0.85)', '600');
      c.restore();
      c.globalAlpha = 1;
    }
  }
  if (ct.ph === 'play' && ct.hint > 1.6) {
    c.save();
    const k = clamp((ct.skipHold || 0) / CUT_SKIP_HOLD, 0, 1);
    // A HOLD THE PLAYER CANNOT SEE IS JUST A BUTTON THAT DOES NOT WORK. The
    // prompt brightens the moment contact starts and a bar fills under it, so
    // the second of deliberate pressure reads as progress rather than as the
    // game ignoring them â€” and letting go visibly costs nothing.
    c.globalAlpha = k > 0 ? 1 : 0.35 + Math.sin(performance.now() / 420) * 0.12;
    ftxt(t('cut_skip'), 480, 516, 15, k > 0 ? '#eaf4ff' : '#9fb8c8', 'center');
    if (k > 0) {
      const W = 96, H = 3, X = 480 - W / 2, Y = 524;
      c.fillStyle = 'rgba(160,190,210,0.28)';
      rr(c, X, Y, W, H, 1.5); c.fill();
      c.fillStyle = '#eaf4ff';
      rr(c, X, Y, Math.max(2, W * k), H, 1.5); c.fill();
    }
    c.restore();
  }
  if (typeof drawSoundChip === 'function') drawSoundChip(performance.now() / 1000);
}

// One reused offscreen layer for the near depth plate, and one gradient built
// once. Both are allocated on first use and never again â€” a depth pass that
// allocated per frame would cost more than the depth is worth.
const VNEAR_Y = 196, VNEAR_H = 344;      // the band the near depth lives in
const VNEAR_K = 0.5;                     // and the resolution it is drawn at
let _vsc = null, _vmask = null;
function vistaScratch() {
  if (_vsc === null) {
    try {
      const cv4 = document.createElement('canvas');
      // Only as tall as the band it feeds â€” a full-frame scratch spent a third
      // of its fill rate on rows the mask throws away â€” and only half as wide
      // and tall again. The near depth is the layer the eye is NOT focused on;
      // rendering it soft costs a quarter of the pixels and reads as the
      // shallow focus a real camera would have there anyway.
      cv4.width = 960 * VNEAR_K; cv4.height = VNEAR_H * VNEAR_K;
      _vsc = cv4.getContext('2d');
      _vsc.setTransform(VNEAR_K, 0, 0, VNEAR_K, 0, 0);   // author in full-frame units
    } catch (e) { _vsc = false; }
  }
  return _vsc || null;
}
function vistaMask(x2) {
  if (!_vmask) {
    _vmask = x2.createLinearGradient(0, 0, 0, VNEAR_H * 0.68);
    _vmask.addColorStop(0, 'rgba(0,0,0,0)');
    _vmask.addColorStop(0.55, 'rgba(0,0,0,0.72)');
    _vmask.addColorStop(1, 'rgba(0,0,0,1)');
  }
  return _vmask;
}
// Airborne particulate at two depths. Nothing in a still painting tells you
// the air between you and it has volume; a little of it drifting at two
// different rates does, for almost nothing.
const MOTES = [];
for (let i = 0; i < 26; i++) {
  MOTES.push({
    x: hash2(i, 71) * 1400, y: hash2(i, 72) * 460 + 40,
    d: 0.3 + hash2(i, 73) * 0.8,               // depth: drift rate and size
    r: 0.5 + hash2(i, 74) * 1.5,
    ph: hash2(i, 75) * 7,
  });
}
function drawMotes(px, py, t3) {
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (const m of MOTES) {
    const sx = ((m.x - px * m.d * 0.5 + Math.sin(t3 * 0.23 + m.ph) * 16) % 1400 + 1400) % 1400 - 220;
    if (sx < -20 || sx > 980) continue;
    const sy = m.y - py * m.d * 0.08 + Math.sin(t3 * 0.4 + m.ph * 2) * 9;
    c.globalAlpha = 0.05 + m.d * 0.07;
    c.fillStyle = '#cfe6f5';
    c.beginPath(); c.arc(sx, sy, m.r * (0.6 + m.d), 0, 7); c.fill();
  }
  c.restore();
  c.globalAlpha = 1;
}
// THE INTERIOR FIT (owner, in the den: "make room smaller in a fade into
// black surrounding until npc looks like sitting next to table"). An interior
// painting stretched to fill the screen makes its workbench a building; drawn
// SMALLER â€” bottom on the floor line, feathered edges dying into darkness â€”
// the same painting becomes a lamplit room whose table stands beside the
// sitting npc. The number is the fraction of the full-bleed cover scale.
// HOW MUCH OF THE FRAME THE ROOM'S OWN PAINTING FILLS.
//
// DO NOT RAISE THIS TO FILL THE FRAME. It has now been tried twice and reverted
// twice, and the second time is on me: 0.62 -> 0.88 made the room bigger and
// every complaint about it worse, because the den's painting is composed at
// photographic wide-angle. Its camera stands at eye level in the room, so a
// person in it would fill most of the frame â€” the play plane runs at roughly
// 70px to the metre (a 32px tile, a 36px character) and the painting runs at
// roughly 180. It is about two and a half times overscale BY COMPOSITION, and
// scaling a picture cannot change what is inside it: zooming a painting whose
// workbench already towers over the cat only makes the workbench taller.
//
// The fix is the re-fire in docs/ART_QUEUE.md Â§2g ADDENDUM â€” THE INTERIOR SCALE
// CONTRACT, which was written for exactly this report on 2026-08-16 and has not
// been fired yet. Until that plate lands, this value keeps the painted furniture
// as close to character scale as a single number can, and everything else that
// can be fixed in code â€” the exposure, the surround, the light â€” is fixed
// around it rather than by moving it.
const INTERIOR_FIT = { denInterior: 0.62, oracleInterior: 0.68 };
// which rooms ARE a painting: their vista key names an interior plate
function interiorVista() {
  const own = G.roomId && ROOM_VISTA[G.roomId];
  return own && /Interior$/.test(own) ? own : null;
}
// ===========================================================================
// THE INTERIOR FLOOR (owner, 2026-08-16: "the table on the floor looks very
// bad â€” it's all because you refuse to create floor texture instead of the
// straight line"). In a room that IS a painting, the walkable strip cannot be
// the zone's soil band wearing a ruler edge and a lawn: it has to be the
// painting's OWN ground, carried forward to where she walks. So the band
// from the walk surface down is re-surfaced with the plate's bottom strip â€”
// its actual floor â€” and the seam where it meets the room is eaten into an
// irregular edge (bites in, lumps of its own texture pushed up past the
// line), per NO RIGHT ANGLES. Built once per room into an offscreen layer.
// ===========================================================================
let INT_FLOOR = null;                       // { key, cv, top[] }
// WHICH PART OF AN INTERIOR PLATE IS ACTUALLY ITS FLOOR. Per plate, because it
// is a fact about a painting and not a rule: these are paintings of rooms, and
// where the bare ground is depends entirely on where the artist put the
// furniture. x0/x1 bound the window horizontally, y/h the band. The default is
// the old full-width bottom strip, which is right for any plate whose floor
// really does run edge to edge.
const INTERIOR_FLOOR_SRC = {
  default:     { x0: 0,    x1: 1,    y: 0.86, h: 0.14 },
  // the den: crates and the cabinet own both edges at every height, and the
  // swept boards in front of the work table are the only real ground in it
  denInterior: { x0: 0.32, x1: 0.68, y: 0.80, h: 0.14 },
};
function interiorFloorCv() {
  const own = interiorVista();
  if (!own) return null;
  const ck = own + ':' + G.roomId;
  if (INT_FLOOR && INT_FLOOR.key === ck) return INT_FLOOR.cv;
  if (typeof mediaFetch === 'function') mediaFetch(own);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[own];
  if (!im || !im.naturalWidth) return null;
  const g = G.grid; if (!g || !g[0]) return null;
  const W = g[0].length * TILE, H = g.length * TILE;
  const solid = ch => ch === '#' || ch === 'B';
  // the walk surface, per column â€” interiors are flat but nothing here
  // assumes it: the strip follows whatever the room actually built
  let floorY = H;
  for (let ty = g.length - 1; ty >= 0; ty--) {
    const ch = g[ty][Math.floor(g[0].length / 2)];
    if (solid(ch) && ty > 0 && !solid(g[ty - 1][Math.floor(g[0].length / 2)])) { floorY = ty * TILE; break; }
  }
  if (floorY >= H) return null;
  const UP = 9;                             // how far the lumps may rise
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = (H - floorY) + UP;
  const x = cv.getContext('2d');
  // THE PAINTING'S OWN FLOOR â€” and the word that matters is FLOOR.
  //
  // This took the plate's full-width bottom strip and stretched it across the
  // room. On den_interior that strip is not ground: it is the crates, the
  // cabinet and the coil rack standing at the FRONT of the picture, and
  // stretching them over a thirty-tile room laid a row of black towers across
  // the workshop. The owner drew a line round them and asked what the point of
  // them was; there was none. They were furniture, smeared.
  //
  // No height fixes it, which is the part worth recording: sampled at 0.60,
  // 0.66, 0.72, 0.78 or 0.86 this plate has furniture down BOTH SIDES every
  // time. Its floor exists only in the middle. So the sample is a WINDOW, not
  // a band â€” a horizontal slice of real floor, per plate, stretched from there.
  const F = INTERIOR_FLOOR_SRC[own] || INTERIOR_FLOOR_SRC.default;
  const sx = im.naturalWidth * F.x0, sw = im.naturalWidth * (F.x1 - F.x0);
  const sy = im.naturalHeight * F.y, sh = im.naturalHeight * F.h;
  x.drawImage(im, sx, sy, sw, sh, 0, UP, W, cv.height - UP);
  // settle it into the room's dark: a touch of shade toward the bottom
  const shade = x.createLinearGradient(0, UP, 0, cv.height);
  shade.addColorStop(0, 'rgba(3,6,8,0)'); shade.addColorStop(1, 'rgba(3,6,8,0.55)');
  x.fillStyle = shade; x.fillRect(0, UP, W, cv.height - UP);
  // the seam: lumps of the floor's own texture pushed UP past the line first
  // (they copy clean pixels), then bites eaten INTO the edge â€” same grammar
  // as erodeCaveEdges, so the line stops being a line
  for (let bx = 0; bx < W; bx += 7) {
    const r = hash2(bx * 3 + 1, floorY), r2 = hash2(bx, floorY * 7 + 5);
    if (r > 0.4) {
      const lw = 4 + r2 * 8, lh = 2 + r * (UP - 2);
      x.drawImage(cv, bx, UP + 1, lw, lh, bx - 1, UP - lh + 2, lw + 2, lh);
    }
  }
  x.globalCompositeOperation = 'destination-out';
  for (let bx = 0; bx < W; bx += 5) {
    const r = hash2(bx * 5 + 3, floorY + 11);
    if (r < 0.35) continue;
    x.beginPath(); x.arc(bx + r * 5, UP + (r - 0.5) * 3, 1.2 + r * 3.4, 0, 7); x.fill();
  }
  x.globalCompositeOperation = 'source-over';
  INT_FLOOR = { key: ck, cv, y: floorY - UP };
  return cv;
}
function drawInteriorFloor() {
  const cv = interiorFloorCv();
  if (cv) c.drawImage(cv, 0, INT_FLOOR.y);
}
// How hard the painting is sat down so the playfield reads in front of it.
// Named for the same reason the far-plane knobs are: these were guessed, and
// the guess was measured wrong. See the note inside drawZoneVista.
// 2026-08-25, measured with tools/â€¦ gradegrid: with every one of these knobs at
// its old value the city-gate painting lands on screen at chroma 6 against the
// 44 it carries in the file â€” the grade was eating 88% of the art's colour and
// the screen lift was putting grey back on top, which is "dark AND faded" as a
// mechanism. The plates are painted with their own staged depth now (ART_QUEUE
// Â§2ac), so the compensation is double-counting. These are the D values from
// the five-step grid: the painting nearly raw, the seat kept only where the
// playfield needs it.
let VISTA_SEAT = 0.10;    // was 0.34, was 0.62 â€” the bottom of the seating gradient
let VISTA_VEIL = 0.0;     // was 0.06, was 0.14 â€” a flat black wash over the entire frame
let VISTA_GAMMA = 0.92;   // the mid-tone lift on the painting itself (1 = none)
let WORLD_VEIL = 0.06;    // was 0.16 â€” the flat wash over the whole view
// Architecture stays rigid. Only progress through the room and camera height
// move a vista; ambient animation belongs to motes, foliage and light.
function vistaPlacement(CW, CH, scale, progress, travel, cameraY, vertical, yOffset) {
  const w = CW * scale, h = CH * scale;
  return { x: -(w - 960) * (0.5 + (progress - 0.5) * travel),
    y: -(h - 540) * 0.6 - cameraY * vertical - (yOffset || 0), w, h };
}
function drawZoneVista(P, zone, px, py) {
  const own = ROOM_VISTA[G.roomId];
  if (own && typeof mediaFetch === 'function') mediaFetch(own);
  if (own && INTERIOR_FIT[own] && typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[own]
      && typeof scenePlate === 'function') {
    const fim = scenePlate(own);            // the feathered copy â€” edges fade out
    if (fim) {
      // THE ROOM DOES NOT END AT THE EDGE OF THE PICTURE.
      //
      // This used to fill the frame with #030608 and feather the plate into it,
      // which is precisely how you draw A PICTURE HANGING ON A WALL: a
      // rectangle of workshop, dissolving at its border into black that is not
      // part of any room. The owner's words â€” "as if I'm looking at a framed
      // image instead of an actual background of the actual shop".
      //
      // The surround is sampled FROM THE PLATE instead â€” its own ceiling colour
      // at the top, its own wall at the middle, its own floor at the bottom â€”
      // so what the plate feathers into is more of the same room, a little
      // darker and without detail, the way the far corners of a workshop
      // actually look. Same feather, same plate, no frame: the picture stops
      // having an outside.
      const wash = plateWash(own);
      if (wash) { c.fillStyle = wash; c.fillRect(0, 0, 960, 540); }
      else { c.fillStyle = '#0d0a08'; c.fillRect(0, 0, 960, 540); }
      const im0 = MEDIA_IMG[own];
      const cover = Math.max(540 / im0.naturalHeight, 960 / im0.naturalWidth) * 1.12;
      const dh2 = im0.naturalHeight * cover * INTERIOR_FIT[own];
      const dw2 = dh2 * (fim.naturalWidth / fim.naturalHeight);
      // bottom on the play floor, drifting gently with her progress
      const roomW2 = G.roomDef.w * TILE;
      const pcx2 = (typeof player !== 'undefined' && player) ? player.x + player.w / 2 : 480;
      const fxp = clamp(pcx2 / Math.max(1, roomW2), 0, 1);
      const x0 = 480 - dw2 / 2 - (fxp - 0.5) * Math.max(0, dw2 - 960) * 0.5;
      const y0 = G.roomDef.h * TILE - 20 - (py || 0) - dh2;
      c.drawImage(fim, x0, y0, dw2, dh2);
      // a breath of the lamp's warmth bleeding past the plate edge
      c.save(); c.globalCompositeOperation = 'lighter';
      const wg = c.createRadialGradient(480, y0 + dh2 * 0.4, 40, 480, y0 + dh2 * 0.4, dw2 * 0.62);
      wg.addColorStop(0, 'rgba(120,100,60,0.06)'); wg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = wg; c.fillRect(0, 0, 960, 540);
      c.restore();
      G._vista = { x: x0, y: y0, w: dw2, h: dh2 }; G._vistaRoom = G.roomId;
      G._vistaPainted = G.roomId; G._vistaOwn = G.roomId;
      return true;
    }
  }
  const solo = (own && typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[own])
    || (ZONE_VISTA[zone] && typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG[ZONE_VISTA[zone]]);
  const im0 = solo || (typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG.zones);
  const cell = solo ? [0, 0] : ZONE_CELL[zone];
  if (!im0 || !cell) return false;
  // THIS ROOM IS A PAINTING, AND SAYING SO IS ITS OWN JOB. bgPlanePass grades a
  // plate far more gently than it grades procedural ground, and it used to ask
  // `G._vistaRoom === G.roomId` â€” a rect recorded as a SIDE EFFECT inside the
  // far-copy draw, and only when that copy is drawn at full parallax. A room
  // wide enough to earn its second plate never set it, so exactly the wide
  // rooms â€” the Foundry among them â€” took the procedural grade over a painting
  // and none of the gentle knobs moved them at all. Recorded here, where the
  // question is actually answered.
  G._vistaPainted = G.roomId;
  // THE PAINTING IS LIFTED BEFORE ANYTHING IS DONE TO IT. These plates are dark
  // in themselves â€” the city gate painting measures 16% mean luminance with a
  // third of its pixels already crushed â€” and four passes then sit on top. A
  // gamma lift raises what is in the shadows and leaves the highlights where
  // the painter put them, which is what makes the architecture in the plate
  // visible instead of merely brighter. Cached per plate; see media.js bgLift.
  // (filed under the name of the picture actually drawn: while the room's own painting is still on
  // its way, the zone's backdrop stands in, and is not to be filed under the room's painting)
  const ownUp = !!(own && typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[own] && solo === MEDIA_RAW[own]);
  G._vistaOwn = ownUp ? G.roomId : null;
  const im = (typeof bgLift === 'function'
    && bgLift((solo ? (ownUp ? own : ZONE_VISTA[zone]) : 'zones'), im0, VISTA_GAMMA)) || im0;
  const CW = solo ? im.naturalWidth : im.naturalWidth / 2;
  const CH = solo ? im.naturalHeight : im.naturalHeight / 3;
  // scale the painting past the screen and pan across the excess as the camera
  // crosses the room â€” a single painting, so it pans rather than tiles. Wide
  // solo paintings are width-bound so there is always horizontal travel.
  // NO per-room zoom (tried and reverted the same day): zooming a painting
  // whose furniture is already too big makes the furniture BIGGER. When an
  // interior's furniture towers over the characters ("the table in the
  // background is bigger than the npc") the fault is the painting's own
  // composition, and the fix is a re-fire with the scale contract in
  // ART_QUEUE Â§2g â€” a standing character reaches 40% of frame height, a
  // workbench top meets that character's waist, nothing on a table is
  // bigger than their head.
  const sc = Math.max((540 / CH) * 1.12, (960 / CW) * 1.16);
  const dw = CW * sc, dh = CH * sc;
  const roomW = G.roomDef.w * TILE;
  // THE PAINTING FOLLOWS HER, NOT THE CAMERA (owner: "it stays still, and it
  // moves when the character passes the middle... instead of smoothly
  // following"). The camera clamps at the room edges and cannot move at all
  // in a one-screen room, so a vista panned by the camera holds still and
  // then lurches. Panned by her PROGRESS through the room instead, the
  // backdrop drifts continuously from the first step to the last, in every
  // room, at every width.
  const pcx = (typeof player !== 'undefined' && player) ? player.x + player.w / 2 : px + 480;
  const fx = clamp(pcx / Math.max(1, roomW), 0, 1);
  // ---- DEPTH. One painting, drawn twice, at two different distances. ----
  // A single plate panned as one plane is a backdrop: everything in it, the
  // far skyline and the wreck ten metres away, slides at exactly one rate,
  // which is the giveaway that there is no space behind the player. The plate
  // is now drawn again, larger and travelling faster, feathered in over the
  // lower half where the near ground actually is. Both copies are the same
  // art â€” nothing is redrawn, nothing is restyled, the scene is identical â€”
  // but the bottom of the frame now moves past faster than the top, which is
  // the whole of what the eye uses to judge distance.
  const t3 = performance.now() / 1000;
  // An opening painted into this room is architecture, not a distant vista.
  // Lock its painted threshold to the same world anchor as its interaction.
  const entrance = own && !INTERIOR_FIT[own] && gateDoors().find(d => d.gx != null && d.gy != null);
  const plate = (x2, mul, travel, vert, yOff) => {
    const rect = entrance
      ? {x:gateWorldX(entrance)-camSX()-dw*entrance.gx,
         y:(G.roomDef.h-2)*TILE-camSY()-dh*entrance.gy,w:dw,h:dh}
      : vistaPlacement(CW, CH, sc * mul, fx, travel, py, vert, yOff);
    const { x: cx2, y: cy2, w: w2, h: h2 } = rect;
    // WHERE THE PAINTING ACTUALLY LANDED ON SCREEN. Anything that has to line
    // up with something IN the backdrop â€” the gap between the city gates, for
    // one â€” cannot guess: the plate is scaled to overfill and panned by the
    // camera, so its rect is only known here. Recorded from the FAR copy,
    // which is the one the architecture belongs to. Stamped with the room, so
    // a stale rect from the previous room can never place this room's door.
    if (mul <= 1.001) { G._vista = { x: cx2, y: cy2, w: w2, h: h2 }; G._vistaRoom = G.roomId; }
    if (entrance) {
      // Continue edge material beyond the painting without repeating its door.
      if(cx2>0)x2.drawImage(im,0,0,1,CH,0,cy2,cx2,h2);
      if(cx2+w2<960)x2.drawImage(im,CW-1,0,1,CH,cx2+w2,cy2,960-cx2-w2,h2);
      if(cy2>0)x2.drawImage(im,0,0,CW,1,cx2,0,w2,cy2);
      if(cy2+h2<540)x2.drawImage(im,0,CH-1,CW,1,cx2,cy2+h2,w2,540-cy2-h2);
    }
    x2.drawImage(im, cç]´ë†òµë(š+myÖ×2Fò&Æ6²6–Æ†÷VWGFR†'&–v‡FæW72À¢òò6Öö÷F‡7FWVB6òF†RfÆÆöfb—26ögBB&÷F‚VæG2’ÂæBöæÇ’†W"Æ7BfWp¢òò7FW2F—76öÇfR–çFòF†RF&²BÆÂà¢òòöÆFW"6f&’†2æò6çf2f–ÇFW"(	BF†W&R6†R¶VW2F†RöÆBÇ†&×À¢òòv†–6‚—2v÷'6R'WB—2æ÷Bæ÷F†–ærà¢6öç7Bf–ÇFW$ô²ÒG—Vöb2æf–ÇFW"ÓÓÒw7G&–ærs°¢6öç7BF&´²Ò–çFô6fP¢ò6Æ×‚†²ÒãR’òãcRÂÂ’òòF†RF&²F¶W2†W"V&Ç’æB7FVF–Ç¢¢6Æ×‚†²ÒãSR’òãCÂÂ“²òò6ÖÆÂæBFVW&Vf÷&RF†RÆ–v‡BF–W0¢6öç7BF&´RÒF&´²¢F&´²¢ƒ2Ò"¢F&´²“°¢–b†f–ÇFW$ô²’°¢2æf–ÇFW"Òv'&–v‡FæW72‚r²ƒÒF&´R’çFôf—†VBƒ2’²r’s°¢2ævÆö&ÄÇ†ÒÒ6Æ×‚†²Òã“2’òãrÂÂ“°¢ÒVÇ6R°¢2ævÆö&ÄÇ†Ò–çFô6fP¢òÒ6Æ×‚†²Òã‚’òãcbÂÂ¢¢Ò6Æ×‚†²ÒãsB’òã#bÂÂ“°¢Ð¢òò„U"UD„õ$TB$4²âvVæW&FVBg&öÒ†W"÷vâ&öG’‡6VR76WG2÷6÷W&6R÷&Vbòæ@¢òò%EõTUTR*s’(	BF†Rf—'7BF–ÖRF†RvÖR6†÷w2†W"g&öÒ&V†–æBv—F‚&VÀ¢òò'B&F†W"F†â6–FRf–Wr66ÆVBF÷vââGvò7G&–FRg&ÖW27vöâF†P¢òòF—7Fæ6R6†R†26÷fW&VBF÷v&BF†RvÂF†R6ÖRw&÷VæBÖG&—fVâ'VÆRF†P¢òòvöÇfW2vÆ²'’Â6òF†RvÆ²6ææ÷BÖööçvÆ²†÷vWfW"ÆöærF†R6†÷B'Vç2à¢òð¢òòt„”4‚$4²FWVæG2öâF†R7v÷&C¢F†R&ÖVB—"6'&–W2F†RW&–f–W"7&÷70¢òò†W"6†÷VÆFW'2ÂF†R&&R—"FöW2æ÷BÂæB6†÷v–ærF†Rw&öæröæR†æG2F†P¢òò÷væW"7v÷&B–âF†R÷Væ–ærF†B†R†2æ÷B&VVâv—fVâ–WBâv†BF†RvFP¢òò—2äõBÆÆ÷vVBFòFò(	BF†R÷væW"w2–ç7G'V7F–öâÂ##bÓ‚Ó#(	B—2fÆÂ&6²Fð¢òò†W"6–FRf–Ws¢&—B6†÷VÆBGW&â—G2&6²Âæ÷B2–b—Bw2'Vææ–ærFò¢òòF—&V7F–öââ—Bw2§W7BGW&æ–ær&6²ÂvÆ¶–ær–ç6–FRF†R&6¶w&÷VæBâ"6òF†P¢òòw&öær×7v÷&B&6²&VG2F†R&–v‡B×7v÷&B6–FRÂæBF†RÆ—fR&öG’—2F†RÆ7@¢òò&W6÷'Böb'&÷w6W"F†BÆöFVBæV—F†W"à¢6öç7B&ÖVBÒ„rç6fRbbrç6fRæfÆw2bbrç6fRæfÆw2æ7'—7FÂ“°¢6öç7BG&bÒÖF‚æ‡—÷B‡‚Ò7ƒÂ’Ò7“’²R¢c²òòFWF‚6÷VçG227G&–FP¢6öç7B"Ò„ÖF‚æfÆö÷"‡G&bò#b’R"’ò¢°¢òòôäR4õ5ETÔRdõ"D„Rt„ôÄRtÄ²âF†—2–6¶VB—G2ÆFRW"g&ÖRv—F‚F†P¢òò÷F†W"—"2W"Ög&ÖRfÆÆ&6²Â6ò'Vâv†W&RF‡&VRöbF†Rf÷W"†@¢òòFV6öFVBG&Wr†W"7G&–FR2&&RÔÂ&ÖVBÔ"Â&&RÔ(	B6†R6†ævVB6÷7GVÖP¢òòGv–6R6V6öæBöâ†W"v’F‡&÷Vv‚F†RvFRâF†R—"—26†÷6Vâôä4RÂöâF†P¢òòf—'7BG&vâg&ÖRÂæB—B—2v†–6†WfW"—"—2v†öÆS¢F†R&–v‡BöæR–b—@¢òò—2†W&RÂF†R7V'7F—GWFR–b—B—2æ÷BÂæB–bæV—F†W"—26†R¶VW2†W"6–FP¢òòf–Wrf÷"F†Bg&ÖRæBF†R6†ö–6R—2ÆVgB÷Vâf÷"F†RæW‡BöæRà¢–b‚rç—"’°¢6öç7BvçBÒvFT&6µ—"†&ÖVB’ÂÇGÒvFT&6µ—"‚&ÖVB“°¢–b†vFT&6´–Ör‡vçE³Ò’bbvFT&6´–Ör‡vçE³Ò’’rç—"ÒvçC°¢VÇ6R–b†vFT&6´–Ör†ÇG³Ò’bbvFT&6´–Ör†ÇG³Ò’’rç—"ÒÇG°¢Ð¢òòF†RWF†÷&VB6Æ—f—'7C²F†RÆFR—"—2v†B'Vç2v†Vâ—B—2æ÷B†W&Rà¢òòv†–6‚6Æ——2F†RFW7F–æF–öâw2VW7F–öâÂæ÷B†W'3¢6fRF¶W2†W"B'Vâà¢òð¢òòââääBôäÅ’t„Tâ4„R•2Tä$ÔTBâF†R6Æ——2G&vâv—F‚æ÷F†–æröâ†W"&6²À¢òò6ò—B•2F†R&&R6÷7GVÖRæB—2&–v‡Bf÷"F†R÷Væ–ærÂv†W&R6†R†2æ÷@¢òò&VVâv—fVâF†R7'—7FÂ–WBâÆ––ær—B&ÖVBv÷VÆBF¶R†W"7v÷&Böfb†W ¢òò&6²f÷"F†RÆVæwF‚öbF†RvÆ²(	BF†R6ÖR6Æ72öbW'&÷"2F†RW"Ög&ÖP¢òò6÷7GVÖRfÆ–6¶W"F†R—"Æöv–2&VÆ÷rv2w&—GFVâFò7F÷ââ&ÖVB6Æ——0¢òòöâF†RÆ—7B–âFö72ô%Eô„äDôdbæÖB*s“²VçF–Â—BW†—7G2Â&ÖVB¶VW2F†P¢òòÆFW2à¢òò†W"vVöâ–6·2F†R6Æ—f—'7BÂF†RFW7F–æF–öâ6V6öæC¢â&ÖVBF–W"†0¢òòöæR6Æ—æB—B—2vÆ²Â&V6W6RöæÇ’F†RVæ&ÖVB6WB†2'VâG&vâf÷ ¢òò—BâVæ&ÖVBÂF†R6fRF¶W2†W"B'VâæBF†RvFRBvÆ²à¢6öç7BvÖöFRÒG—VöbvVöäÖöFRÓÓÒvgVæ7F–öâròvVöäÖöFR„rç6fR’¢v6Æw2s°¢6öç7B&ÖVD6Æ—ÒtDUô4Ä•ô$ÔTE·vÖöFUÒÇÂçVÆÃ°¢òòVæ&ÖVB6†R%Tå2F‡&÷Vv‚WfW'’Fö÷"æ÷rÂvFR÷"6fR†÷væW"Â##bÓÓB’à¢6öç7B4Ä•Ò&ÖVD6Æ—ÇÂtDUô4Ä•õ%Tã°¢òòfÆÂ&6²FòF†RVæ&ÖVBvÆ²–bF†—2F–W"w26Æ—†2æ÷BFV6öFVB(	B6fP¢òòVçFW&VBBvÆ²—26ÖÆÆW"w&öærF†â†W"6–FRf–Wr6Æ–F–ær–çFò&ö6²À¢òòæBÖ—76–ær7v÷&B—26ÖÆÆW"w&öærF†âæò6†&7FW"BÆÀ¢6öç7B6Æ—–ÒÒvFT&6´–Ör„4Ä•æ¶W’’ÇÂvFT&6´–Ör„tDUô4Ä•æ¶W’“°¢6öç7B4Ä•RÒvFT&6´–Ör„4Ä•æ¶W’’ò4Ä•¢tDUô4Ä•°¢6öç7BvçBÒrç—"òrç—%¶%Ò¢rs°¢6öç7B–ÒÒ6Æ—–ÒòçVÆÂ¢‡vçBòvFT&6´–Ör‡vçB’¢çVÆÂ“°¢òòF†R7WÆ–VBFW'GW&R—2tÄ²Öv“¢—B7F–ÆÂGW&ç2†W"BF†RFö÷"‡F†P¢òòGW&â&VB&÷fR’ÂæB&V6VFW2öæÇ’–bF†R'Vâ7G&—†2æ÷BFV6öFV@¢6öç7BFW'GW&SÒ&ÖVBbbvFT&6´–Ör„tDUô4Ä•õ%Tâæ¶W’’bbvFT&6´–Ör‚v†W&ôFW'GW&Rr“°¢–b†FW'GW&R’°¢6öç7B6öÃÓ2´ÖF‚æÖ–âƒBÄÖF‚æfÆö÷"†²£R’’Æ7sÖFW'GW&RææGW&Åv–GF‚óƒ°¢òò6÷W&6RÇ&VG’&V6VFW2â6ö×Vç6FR—G2W'7V7F—fR&Vf÷&RÇ––ærF†P¢òòW†—7F–ær6öçF–çV÷W2v÷&ÆBÖFWF‚66ÆRÂ6ò—BæWfW"6‡&–æ·2Gv–6Rà¢6öç7B&F–óÕ³C‚Ã3“BÃ3s2Ã3S’Ã33BÃ#“Ã#CÃ“Õ¶6öÅÒóCƒ°¢6öç7BFƒÓ“"§62÷&F–ó°¢2æG&t–ÖvR†FW'GW&RÆ6öÂ¦7rÃÆ7rÆFW'GW&RææGW&Ä†V–v‡BÇ‚ÖF‚ó"Ç’ÖF‚ÆF‚ÆF‚“°¢rævFT&6´¶W“Òv†W&ôFW'GW&Rs°¢ÒVÇ6R–b‡7FW–Ò’°¢òò†W"vÆ²6Æ—w2÷vâGW&â6VÆÇ2f—'7B‡VæÆW72F†RFö÷'v’Ç&VG’GW&æV@¢òò†W"’ÂF†VâF†R7FWÂF†Vâ†W"7G&–FRöâF÷öb—@¢6öç7BGW&æVBÒ&ÖVBbbvFT&6´–Ör‚v†W&ôFW'GW&Rr“°¢6öç7BFbÒ†6Æ—–ÒbbGW&æVB’ò4Ä•RçGW&äg&2¢ãb¢°¢ÆWB7&2Ò7FW–ÒÂâÒtDUõ5DUô4TÄÅ2Â6VÆÃ°¢–b†²ÂFb’²7&2Ò6Æ—–Ó²âÒ4Ä•Ræ6VÆÇ3²6VÆÂÒÖF‚æÖ–â„4Ä•RçGW&âÒÂÖF‚æfÆö÷"†²òFb¢4Ä•RçGW&â’“²Ð¢VÇ6R–b†²ÂtDUõ5DUôTäB’6VÆÂÒÖF‚æÖ–âƒRÂÖF‚æfÆö÷"‚†²ÒFb’ò„tDUõ5DUôTäBÒFb’¢b’“°¢VÇ6R6VÆÂÒb²„ÖF‚æfÆö÷"‡G&bò#b’R"“°¢6öç7B7rÒ7&2ææGW&Åv–GF‚òã°¢6öç7BF‚Ò“"¢62ÂGrÒF‚¢†7rò7&2ææGW&Ä†V–v‡B“°¢2æG&t–ÖvR‡7&2Â6VÆÂ¢7rÂÂ7rÂ7&2ææGW&Ä†V–v‡BÂ‚ÒGrò"Â’ÒF‚ÂGrÂF‚“°¢rævFT&6´¶W’Ò7&2ÓÓÒ7FW–Òòrç7FW¶W’¢4Ä•Ræ¶W“°¢rævFU7FW6VÆÂÒ7&2ÓÓÒ7FW–Òò6VÆÂ¢Ó°¢ÒVÇ6R–b†6Æ—–Ò’°¢6öç7Bä&6²Ò4Ä•Ræ6VÆÇ2Ò4Ä•RçGW&ã°¢òòF†R'VâGW&ç2—G2ÆVw2÷fW"f7FW"Â6ò—G27G&–FR6÷VçFW"—26†÷'FW ¢6öç7B7FWÒ4Ä•RÓÓÒtDUô4Ä•õ%Tâò’¢#c°¢òòVæ&ÖVBÂF†RFW'GW&RÆFRÇ&VG’GW&æVB†W"–âF†RFö÷'v’(	BF†R'Và¢òò7F'G2öâ†W"&6²Âæ÷Bv—F‚6V6öæBGW&à¢6öç7BGW&æVBÒ&ÖVBbbvFT&6´–Ör‚v†W&ôFW'GW&Rr“°¢6öç7B6VÆÂÒ†²Â4Ä•RçGW&äg&2bbGW&æVB¢òÖF‚æÖ–â„4Ä•RçGW&âÒÂÖF‚æfÆö÷"†²ò4Ä•RçGW&äg&2¢4Ä•RçGW&â’¢¢4Ä•RçGW&â²„ÖF‚æfÆö÷"‡G&bò7FW’Rä&6²“°¢6öç7B7rÒ6Æ—–ÒææGW&Åv–GF‚ò4Ä•Ræ6VÆÇ3°¢6öç7BF‚Ò“"¢62ÂGrÒF‚¢†7rò6Æ—–ÒææGW&Ä†V–v‡B“°¢2æG&t–ÖvR†6Æ—–ÒÂ6VÆÂ¢7rÂÂ7rÂ6Æ—–ÒææGW&Ä†V–v‡BÂ‚ÒGrò"Â’ÒF‚ÂGrÂF‚“°¢rævFT&6´¶W’Ò4Ä•Ræ¶W“°¢Ð¢òòv†BF†R6†÷B7GVÆÇ’G&Wr†W"2Âf÷"FW7G2ö÷Væ–æræ6§2(	B'6†RGW&æVB†W ¢òò&6²"—2F†Rv†öÆRö–çBöbF†—2gVæ7F–öâæB—B—2æ÷B&VF&ÆRg&öÒF†P¢òò÷WG6–FR÷F†W'v—6P¢–b‚6Æ—–ÒbbFW'GW&Rbb7FW–Ò’rævFT&6´¶W’Ò–ÒòvçB¢rs°¢–b†–ÒbbFW'GW&Rbb7FW–Ò’°¢6öç7BF‚Ò“"¢62ÂGrÒF‚¢†–ÒææGW&Åv–GF‚ò–ÒææGW&Ä†V–v‡B“°¢òòF†Rv—Bw2fW'F–6ÂÂöfbF†R6ÖR7G&–FR6÷VçFW"2F†Rg&ÖW2âF†R6Æ— ¢òòFöW2äõBvWBF†—3¢—B6'&–W2—G2÷vâfW'F–6ÂÂæB6V6öæB7–çF†WF–2&ö ¢òò÷fW"âWF†÷&VB7–6ÆR—2F†RF†–ærFW7G2öv—Bæ6§2f÷&&–G2f÷"F†R'Vâà¢6öç7B&—6RÒÔÖF‚æ'2„ÖF‚ç6–â‚‡G&bò#b’¢ÖF‚å’’’¢"ã"¢63°¢2æG&t–ÖvR†–ÒÂ‚ÒGrò"Â’ÒF‚²&—6RÂGrÂF‚“°¢ÒVÇ6R–b‚6Æ—–ÒbbFW'GW&Rbb7FW–ÒbbÆ–W"’°¢òòæV—F†W"&6²ÆFRFV6öFVBâ†W"Æ—fR&öG’—2ÆÂF†B—2ÆVgB(	B'WB—B—0¢òòG&—fVâBtÄ²7VVBÂæ÷BF†RöÆB#Â6òF†BBv÷'7BF†R6†÷B&VG20¢òò6öÖVöæRvÆ¶–æröfb&F†W"F†â7&–çF–ær6–FWv—2–çFòvÆÂà¢6öç7BF—"ÒÖF‚ç6–vâ‡G‚Ò7ƒ’ÇÂ°¢6öç7BgƒÒÆ–W"çg‚ÂcÒÆ–W"æf6RÂgcÒÆ–W"æf6Uf—3°¢Æ–W"çg‚ÒF—"¢“c²Æ–W"æf6RÒF—#²Æ–W"æf6Uf—2ÒF—#°¢2çG&ç6ÆFR‡‚Â’“°¢2ç66ÆR‡62Â62“°¢2çG&ç6ÆFR‚Ò‡Æ–W"ç‚²Æ–W"çrò"’ÂÒ‡Æ–W"ç’²Æ–W"æ‚’“°¢Æ–W"æG&r†2“°¢Æ–W"çg‚Ògƒ²Æ–W"æf6RÒc²Æ–W"æf6Uf—2Ògc°¢Ð¢2ç&W7F÷&R‚“°¢òòæBF†RÆ–v‡Bg&öÒ–ç6–FRF†RvFR&V6†W2÷WBf÷"†W ¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ævÆö&ÄÇ†Òã²R¢ã3°¢6öç7BvrÒ2æ7&VFU&F–Äw&F–VçB‡G‚ÂG’ÒcÂ‚ÂG‚ÂG’ÒcÂ#c“°¢vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#BÃ3‚Ãã’’r“²vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ“Ã“Ã’r“°¢2æf–ÆÅ7G–ÆRÒvs²2æ&Vv–åF‚‚“²2æ&2‡G‚ÂG’ÒcÂ#cÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òòââææBF†Rv÷&ÆBF–×2&V†–æB†W"26†RÆVfW2—B(	BÆFRæB6Æ÷rÂ6ð¢òòF†R6ÖÆÂf–wW&RvÆ¶–ærv’—2F†R6†÷BÂæ÷BF†R&Æ6¶÷W@¢6öç7BtF–ÒÒ6Æ×‚†²Òãc"’òã3‚ÂÂ’ÂtF–ÔRÒtF–Ò¢tF–Ò¢ƒ2Ò"¢tF–Ò“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒÃÃÂr²‡tF–ÔR¢ã“r’çFôf—†VBƒ2’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„Rt´”ärâGvò6V6öæG2–âv†–6‚6†R6ææ÷BFòç—F†–ærÂöâW'÷6Rà¢òð¢òòF†R÷Væ–ærf–ÆÒVæG2öâ†W"W–W2÷Væ–æs²F†—2—2F†RÖ6†–æRÆWGF–ærvòö`¢òò†W"â†W"6öçG&öÇ2&R†VÆBf÷"—B(	BF†R6ÖR†öÆBF†RwV&F–â6†Ö&W'2W6R(	@¢òò&V6W6R&VÆV6R–÷R6âvÆ²÷WBöb†Ægv’F‡&÷Vv‚—2æ÷B&VÆV6RÂ—B—0¢òòÆöF–ær67&VVâv—F‚–7GW&Röâ—Bâ—B†Vç2W†7FÇ’öæ6RW"6fRà¦gVæ7F–öâv¶U7F'B‚’°¢–b‚rç6fRÇÂ„rç6fRæfÆw2bbrç6fRæfÆw2çvö¶R’’&WGW&ã°¢6öç7BfVÇBÒ—4†W&ò‚“°¢rçv¶RÒ²C¢fVÇBòBã"¢"ÂF÷FÃ¢fVÇBòBã"¢"ÂfVÇBÓ°¢òòD„Rt´Ru2tU2d•%5B†÷væW"Â##bÓÓ¢'F†RvW2f÷"v†VâF†R†W&ð¢òòVçÇVw2æBv¶W2W6†÷VÆB&RBF†R&Vv–ææ–ærÂ&–v‡BgFW"6†ö÷6–æp¢òòâââ&Vf÷&RF†RvÖRÆ—2"’â6†R—2†VÆB†W&S²æVÇ5F–6²÷Vç2F†VÒöà¢òòF†Rf—'7BÆ––ærg&ÖRæBÆWG2F†Rv¶–ær'Vâv†VâF†W’6Æ÷6Rà¢òò†æWfW"–âF†Rf÷&vS¢F†R÷væW"w2VF—F÷"÷Vç27G&–v‡B–çFòF†Rv÷&ÆB¢–b†fVÇBbb‡G—Vöbv–æF÷rÓÒwVæFVf–æVBrbbv–æF÷räTD•Dõ"’bbG—VöbæVÇ56WÓÓÒvgVæ7F–öârbbæVÇ56W‚wv¶Rr’bbæVÇ56W‚wv¶Rr’æf–ÆÒ’°¢6öç7B2ÒG—VöbæVÇ57FFRÓÓÒvgVæ7F–öâròæVÇ57FFR‚’¢çVÆÃ°¢–b…2bb2ç6VVâçv¶Rbb2ç7Bçv¶R’²rçv¶RçVæBÒG'VS²&WGW&ã²Ð¢Ð¢æ'&F—fTVF–õF–6²‚“°¢–b‡G—Vöb6g‚ÓÓÒvgVæ7F–öâr’6g‚†fVÇBòvÖWFÂr¢w÷vW%Wr“°¢–b‡G—Vöb6ÒÓÒwVæFVf–æVBr’6Òç6†¶RÒÖF‚æÖ‚†6Òç6†¶RÂB“°¢–b‡G—VöbE'VÖ&ÆRÓÓÒvgVæ7F–öâr’E'VÖ&ÆRƒãRÂãBÂs“°§Ð¦gVæ7F–öâWFFUv¶R†GB’°¢–b‚rçv¶R’&WGW&ã°¢òòF†Rv¶Rw2vW2&R7F–ÆÂFò6öÖR(	B–âF†R7&FÆR&ööÒöæÇ“¢6fRF†@¢òò7F'G26öÖWv†W&RVÇ6R†ÆöB7G&–v‡B–çFòæ÷F†W"&ööÒ’v¶W22—@¢òòÇv—2F–BÂv—F†÷WBF†VÐ¢–b„rçv¶RçVæBbbrç&ööÔ–BÓÓÒusr’&WGW&ã°¢–b„rçv¶RçVæB’rçv¶RçVæBÒfÇ6S°¢–b„rçv¶RçVæBÓÓÒfÇ6Rbbrçv¶Rævò’°¢rçv¶RævòÒ°¢–b‡G—Vöb6g‚ÓÓÒvgVæ7F–öâr’6g‚‚vÖWFÂr“°¢–b‡G—Vöb6ÒÓÒwVæFVf–æVBr’6Òç6†¶RÒÖF‚æÖ‚†6Òç6†¶RÂB“°¢Ð¢6öç7B&Vf÷&RÒrçv¶RçC°¢rçv¶RçBÓÒGC°¢–b„rçv¶RæfVÇB’°¢–b†&Vf÷&Râ2ã#Rbbrçv¶RçBÃÒ2ã#R’²6g‚‚w6†÷'Br“²ræfÆ6ƒÔÖF‚æÖ‚„ræfÆ6‚Âãb“¶6Òç6†¶SÔÖF‚æÖ‚†6Òç6†¶RÃ"“²Ð¢–b†&Vf÷&Râ"ãbbrçv¶RçBÃÒ"ã’²6g‚‚w÷vW%Wr“²rçFö7B‡B‚wv¶UöfVÇBr’“²Ð¢Ð¢òòF†R6ÇVæ²öbF†RÆ7BVÖ&–Æ–6Â6öÖ–æröfbÂ†Æb6V6öæB–à¢–b†&Vf÷&RâãCRbbrçv¶RçBÃÒãCR’²6g‚‚vÖWFÂr“²6Òç6†¶RÒÖF‚æÖ‚†6Òç6†¶RÂb“²Ð¢–b„rçv¶RçBÃÒ’°¢rçv¶RÒçVÆÃ°¢–b„rç6fRæfÆw2’rç6fRæfÆw2çvö¶RÒ°¢–b‡G—VöbW'6—7BÓÓÒvgVæ7F–öâr’W'6—7B‚“°¢Ð§Ð¦gVæ7F–öâG&tfÆ÷&‚’°¢–b‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’&WGW&ã²òòF†RöG—76W’†2—G2÷vâv÷&Æ@¢6öç7BÆâÒfÆ÷&Æâ„rç&ööÔ–B“°¢–b‚ÆâæÆVæwF‚’&WGW&ã°¢6öç7B¦öæRÒrç&ööÔFVbç¦öæRÂf#Ò…Å·¦öæUÒÇÂ·Ò’æf"ÇÂr3#Cs°¢òòU$”ÂU%5T5D•dRÔ’D´RD„RÄ”t…Bâ•BÔ’äõBD´RD„RÄ”dRà¢òòF†RW6‚Ö&6²&VÆ÷r–çG2F†R¶–ævFöÒw2d"6öÆ÷W"÷fW"WfW'’ÆçBÂæ@¢òò–âF†RÖVF÷rF†B6öÆ÷W"—26öÆBFVÂ(	B6òF†RÆçG26ÖR÷WBF†R6ÖP¢òòÆR&ÇVR2F†R6·’&V†–æBF†VÒÂv†–6‚—2v†BF†R÷væW"&W÷'FVC¢'fW'¢òòÆR&ÇVRf–&R–ç7FVBöbf–'&çBâââ—B6†÷VÆFâwB&R6òVÆV7G&öæ–2â ¢òòF—7Fæ6RFöW2G&–â6öÆ÷W"Â6òF†RF–çB7F—3²—B—2Ö—†VB†Ægv’Fò—G0¢òò÷vâw&W’f—'7BÂ6òv†B—BF¶W2—2dÅTRæBöæÇ’†Æb2×V6‚…TRà¢6öç7Bf"Ò‚‚’Óâ°¢6öç7BÒÒõâ2…³Ó–Öe×³gÒ’Bö’æW†V2†f#“°¢–b‚Ò’&WGW&âf#°¢6öç7BbÒ'6T–çB†Õ³ÒÂb’Â"Òbãâbb#SRÂs"Òbãâ‚b#SRÂ"Òbb#SS°¢6öç7B’ÒÖF‚ç&÷VæB‚‡"²s"²"’ò2“°¢6öç7BÖ—‚Ò†Â#"’ÓâÖF‚ç&÷VæB‚†²#"’ò"“°¢&WGW&âw&v"‚r²Ö—‚‡"Â’’²rÂr²Ö—‚†s"Â’’²rÂr²Ö—‚†"Â’’²r’s°¢Ò’‚“°¢6öç7Bæ÷rÒW&f÷&Öæ6Rææ÷r‚’ò°¢f÷"†6öç7BöbÆâ’°¢6öç7B–ÒÒÔTD”ô”Ôu·ç2æ¶W•Ó°¢–b‚–ÒÇÂ–ÒææGW&Åv–GF‚’6öçF–çVS°¢6öç7B‚Òç2æ²¢D”ÄR¢ç62ÂrÒ‚¢†–ÒææGW&Åv–GF‚ò–ÒææGW&Ä†V–v‡B“°¢2ç6fR‚“°¢2çG&ç6ÆFR†6Õ5‚‚’¢ƒÒç2ç"’Â6Õ5’‚’¢ƒÒç2ç"’“°¢òò6Æ÷r7v’Â†6RÖöfg6WBW"ÆçBâF–ç’(	Bã"&B(	B&V6W6Rv&FVà¢òòv†W&RWfW'’7FÆ²7v–æw2–â7FW&VG2267&VVç6fW"à¢2çG&ç6ÆFR‡ç‚Âç’“°¢òòäòEt”å2âGvòöbF†R6ÖRÆçBBF†R6ÖR6—¦RæBF†R6ÖR÷7GW&R–à¢òòöæRg&ÖR&VB26÷’×7FR†÷vWfW"vööBF†R76WB—2Â6òV6‚6'&–W0¢òò—G2÷vâÆVâöâF÷öbF†R6†&VB7v’(	B†6†VBöfbF†R&ööÒÆ–¶P¢òòWfW'—F†–ærVÇ6R†W&RÂv†–6‚¶VW2—BF†R6ÖRv&FVâöâWfW'’f—6—Bæ@¢òòöâWfW'’ÆFf÷&Ò…%TÄRôäR’à¢2ç&÷FFR‚‡æÆVâÇÂ’²ÖF‚ç6–â†æ÷r¢ãR²ç‚’¢ã"“°¢–b‡æfÆ—’2ç66ÆR‚ÓÂ“°¢2ævÆö&ÄÇ†ÒÒç2æF–Ó°¢2æG&t–ÖvR‡66VæW'•F–çB†–ÒÂf"Âç2æF–Ò¢ã3‚’Â×rò"ÂÖ‚ÂrÂ‚“°¢2ç&W7F÷&R‚“°¢Ð§Ð¢òòöæÇ’fWF6‚¶–ævFöÒw2fÆ÷&v†Vâ6†R—27FæF–ær–â—@¦gVæ7F–öâfÆ÷&&VÆöB‡¦öæR’°¢6öç7B6WBÒdÄõ$·¦öæUÓ°¢–b‚6WBÇÂG—VöbÖVF–fWF6‚ÓÒvgVæ7F–öâr’&WGW&ã°¢f÷"†6öç7B2öb6WB’ÖVF–fWF6‚‡2æ¶W’“°§Ð¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòD„RD…%U5B$ôõE2(	BF†R†&Gv&RF†BW‡Æ–ç2F†RF6‚à¢òð¢òò6†R—2Ô4„”äRÂæBÖ6†–æRFöW2æ÷BöæRF’F—66÷fW"—B6â7&÷72v ¢òò–â7G&–v‡BÆ–æRBæ–æR‡VæG&VB—†VÇ26V6öæBâ—BvWG2f—GFVBf÷"—Bà¢òòF†RF6‚†2Çv—2&VVâåTÄÄdärw2w&çC²F†W6R&RF†RF†–ærF†Bw&ç@¢òò7GVÆÇ’—2ÂæBVçF–Âæ÷rF†RvÖR6†÷vVBF†RW††W7Böb—"öb&ö÷G0¢òòF†BF–Bæ÷BW†—7Bà¢òð¢òòF†W’&RG&vâGW&–ærF†RD4‚æBöæÇ’GW&–ærF†RF6‚Âv†–6‚—2æ÷B¢òò6ö×&öÖ—6R(	B—B—2v†W&RF†RvV"—2Fö–ær6öÖWF†–ærâ†W"ÆVw2&R”²×6öÇfV@¢òòæB†W"'Vâ7–6ÆR—2&ö6VGW&ÂÂ6ò7FF–2&ö÷BÆFR7FÆVBFòÖ÷f–æp¢òòfö÷B&VG227F–6¶W#²&ö÷BÆFRÆ–væVBFòF†RF6‚dT5Dõ"ÂBF†P¢òòÖöÖVçB&÷F‚fVWB&RÆö6¶VBFövWF†W"æBö–çF–ærF†R6ÖRv’Â&VG22F†P¢òòÖ6†–æR—B—2âF†RWF†÷&VBÆFR6'&–W2—G2÷vâW††W7BÂ6ò—B6—G2÷fW ¢òòF†R&ö6VGW&Â6öæR&F†W"F†â&WÆ6–ær—C¢F†R6öæR—2F†RÆ–v‡B–âF†P¢òò&ööÒÂF†RÆFR—2F†R†&Gv&RÖ¶–ær—Bà¦gVæ7F–öâG&uF‡'W7D&ö÷G2†2Â’°¢–b‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’&WGW&ã°¢6öç7B–ÒÒÔTD”ô”Ôræ&ö÷G4f—&S°¢–b‚–ÒÇÂ–ÒææGW&Åv–GF‚’²–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚‚v&ö÷G4f—&Rr“²&WGW&ã²Ð¢6öç7BGg‚ÒæF6…e‚ÇÂæf6R¢“ÂGg’ÒæF6…e’ÇÂ°¢6öç7BFâÒÖF‚æ‡—÷B†Gg‚ÂGg’’ÇÂ°¢òòF†RÆFR—2WF†÷&VBö–çF–ærÄTeBv—F‚—G2W††W7BG&–Æ–ær&–v‡BÂ6òF†P¢òòævÆR—2F¶Vâg&öÒF†RF6‚F—&V7F–öâæBÖ—'&÷&VBf÷"&–v‡Gv&BF6‚(	@¢òòæWfW"&÷FFVB†ÆbGW&âÂv†–6‚v÷VÆBWBF†RfÆÖW2÷WB–âg&öçBöb†W ¢6öç7B&–v‡Gv&BÒGg‚ãÒ°¢6öç7BærÒÖF‚æFã"†Gg’ÂGg‚’²‡&–v‡Gv&BòÖF‚å’¢“°¢6öç7B‚Ò#bÂrÒ‚¢†–ÒææGW&Åv–GF‚ò–ÒææGW&Ä†V–v‡B“°¢2ç6fR‚“°¢2çG&ç6ÆFR‡ç‚²çrò"Âç’²æ‚Ò‚“°¢2ç&÷FFR†ær“°¢–b‡&–v‡Gv&B’2ç66ÆR‚ÓÂ“°¢òòF†R&ö÷G26—B6Æ–v‡FÇ’dõ%t$Böb†W"6VçG&R(	BF†RfVWBÆVBF6€¢2ævÆö&ÄÇ†Òã“S°¢2æG&t–ÖvR†–ÒÂ×r¢ã#bÂÖ‚ò"ÂrÂ‚“°¢2ç&W7F÷&R‚“°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò$ôôÒeU$ä•EU$R(	BÆ6VB6WB–V6W2F†B&R66VæW'’Âæ÷B7FF–73¢æ÷F†–æp¢òò†W&R6â&R–çFW&7FVBv—F‚Â6ò—BæWfW"VçFW'2rç7FF–72†f–æDæV"v÷VÆ@¢òòöffW"&ö×Bf÷"—B’æBæWfW"6÷7G26fRfÆrâv÷&ÆB6ö÷&F–æFW2À¢òòG&vâv—F‚F†R7FF–726ò—B6—G2–âF†R6ÖRÆ–v‡Bà¢òð¢òò4U%dòu2t”äD”är„õU4R†¶–ævFöÒ&÷Fö6öÃ¢WfW'’å2†2Æ6RÂ÷"¢òò&V6öâ’âöÆB6W'fò'V–ÇBF†RvçG&–W2÷fW"F†RÖVF÷r(	B†—2÷vâÆ–æR(	Bæ@¢òò†—26ö–ÂW'&æB6—2v‡’†R7FæG2BF†V—"fö÷C¢$’6ææ÷B6Æ–Ö"ç¢òòÖ÷&Râ"v†Bv2Ö—76–ærv2F†RÄ4RF†B6VçFVæ6R–×Æ–W2âF†—2—2—C ¢òòF†Rv–æ6‚†R&—6VBF†RvçG&–W2v—F‚ÂG'VÒæBg&ÖRæB6vv–ær6çf2À¢òò7FæF–ær&V†–æB†–Òv—F‚—G26&ÆR7F–ÆÂÖFRöfbF÷v&BF†R6Æ–Ö"âF†P¢òòG&v–ær—2$ô4TEU$Â5DäBÔ”âv—F–ær—G2f—&VBÆFR„%EõTUTR*s&‚’À¢òò6ÖRÆr2G&t&ö÷Fƒ²æ÷F†–ær–â—B&W6VçG2&–v‡BævÆRà¦6öç7B$ôôÕõ$õ2Ò²¢·²¶–æC¢wv–æ6‚rÂGƒ¢2ÂG“¢RÕÒÓ°¦gVæ7F–öâG&uv–æ6„†÷W6R‡w‚Âw’’°¢2ç6fR‚“°¢òòF†R&6²6†VÆÃ¢ÆVâ×Fòöb67&ÆFRÂF—VBF†Rv’F†R&ö÷F‚F—0¢2æf–ÆÅ7G–ÆRÒr3ƒ#s°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡w‚ÒS"Âw’“°¢2æÆ–æUFò‡w‚ÒCÂw’Òs‚“°¢2æÆ–æUFò‡w‚²CbÂw’Òƒ‚“°¢2æÆ–æUFò‡w‚²SBÂw’“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òòGvòFW&VBöÆW27&÷76–ærBF†R†VB(	BâÖg&ÖRÂæ÷BFö÷'v¢2æf–ÆÅ7G–ÆRÒr3#’s°¢f÷"†6öç7B2öb²ÓÂÒ’°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡w‚²2¢CBÂw’“°¢2æÆ–æUFò‡w‚²2¢‚Âw’Ò“b“°¢2æÆ–æUFò‡w‚²2¢"Âw’Ò“"“°¢2æÆ–æUFò‡w‚²2¢3bÂw’“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢Ð¢òòF†R6vv–ær6çf2F‡&÷vâ÷fW"F†R†VBÂ66ÆÆ÷Ö†VÖÖVBÆ–¶RF†R&ö÷F‚w0¢2æf–ÆÅ7G–ÆRÒr33#ƒ3bs°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡w‚ÒS‚Âw’ÒsB“°¢2çVG&F–47W'fUFò‡w‚ÒBÂw’Ò"Âw‚²SbÂw’Òƒ“°¢2æÆ–æUFò‡w‚²SÂw’Òc"“°¢f÷"†ÆWB’Ò3²’ãÒ²’ÒÒ’°¢6öç7B‡‚Òw‚ÒS²†’²ãR’¢#s°¢2çVG&F–47W'fUFò†‡‚²‚Âw’ÒSÂ‡‚Ò‚Âw’Òc"“°¢Ð¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òòD„RE%TÒ(	BF†Rv–æF–ærvV"—G6VÆbÂ‡Vær6Æ–v‡FÇ’6¶Wr–âF†Rg&ÖP¢6öç7BG‚Òw‚²"ÂG’Òw’ÒCBÂG"Ò#°¢òò—B7F–ÆÂGW&ç2Â&&VÇ’(	BæBGW&ç2E%TRöæ6R6W'fòw26ö–Â—2†öÖP¢6öç7B7–âÒG—Vöb÷G'VÕ7–âÓÓÒvgVæ7F–öârò÷G'VÕ7–â‡W&f÷&Öæ6Rææ÷r‚’’¢ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#c’¢ã#°¢2ç6fR‚“°¢2çG&ç6ÆFR†G‚ÂG’“²2ç&÷FFRƒã"²7–â¢ãB“°¢2æf–ÆÅ7G–ÆRÒr3CS&s°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÂG"ÂÂr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr3&6F2s²2æÆ–æUv–GF‚Ò3°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÂG"Ò2ÂÂr“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3#’s²2æÆ–æUv–GF‚Ò"ãC°¢f÷"†ÆWB’Ò²’Â3²’²²’°¢6öç7BÒ7–â²’ò2¢ÖF‚å“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„ÖF‚æ6÷2†’¢†G"ÒB’ÂÖF‚ç6–â†’¢†G"ÒB’“°¢2æÆ–æUFò‚ÔÖF‚æ6÷2†’¢†G"ÒB’ÂÔÖF‚ç6–â†’¢†G"ÒB’“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“°¢òòF†R6&ÆS¢öfbF†RG'VÒÂWæBv’F÷v&BF†RvçG'’6Æ–Ö"Â6vv–æp¢òòVæFW"—G2÷vâvV–v‡BæBfF–ær&Vf÷&R—B6â6Æ–ÒFW7F–æF–öà¢6öç7B6rÒ2æ7&VFTÆ–æV$w&F–VçB†G‚ÂG’ÂG‚²#SÂG’Òs“°¢6ræFD6öÆ÷%7F÷ƒÂw&v&ƒ“ÃÃ3"Ãã‚’r“²6ræFD6öÆ÷%7F÷ƒÂw&v&ƒ“ÃÃ3"Ã’r“°¢2ç7G&ö¶U7G–ÆRÒ6s²2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò†G‚²G"Ò2ÂG’Òb“°¢2çVG&F–47W'fUFò†G‚²#ÂG’Ò3ÂG‚²#SÂG’Òs“°¢2ç7G&ö¶R‚“°¢òò6ö–Âöb7&RÆ–æRæBöæRÖÆVvvVB7FööÂBF†R&6S¢6öÖV&öG’tõ$µ2†W&P¢2ç7G&ö¶U7G–ÆRÒr3#3&3Rs²2æÆ–æUv–GF‚Ò3°¢2æ&Vv–åF‚‚“²2æ&2‡w‚Ò3Âw’ÒrÂrÂã2ÂRãb“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æ&2‡w‚Ò3Âw’ÒrÂBÂãbÂRã"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3CS&s°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡w‚²3Âw’ÒB“²2çVG&F–47W'fUFò‡w‚²CÂw’ÒrÂw‚²CbÂw’Ò"“°¢2æÆ–æUFò‡w‚²C"Âw’“²2æÆ–æUFò‡w‚²3bÂw’“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òòöæR6ÖÆÂv÷&²Æ×‡VæröfbF†Rg&ÖRÂv&ÒæBF—&V@¢6öç7BÇ‚Òw‚ÒBÂÇ’Òw’ÒƒC°¢2æf–ÆÅ7G–ÆRÒr3CCBs°¢2æ&Vv–åF‚‚“²2æ&2†Ç‚ÂÇ’ÂRÂÂr“²2æf–ÆÂ‚“°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BÆrÒ2æ7&VFU&F–Äw&F–VçB†Ç‚ÂÇ’²2ÂÂÇ‚ÂÇ’²2Â#b“°¢ÆræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#BÃ#Ãã3’r“²ÆræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ“ÃÃ’r“°¢2æf–ÆÅ7G–ÆRÒÆs²2æ&Vv–åF‚‚“²2æ&2†Ç‚ÂÇ’²2Â#bÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢2ç&W7F÷&R‚“°§Ð¢òòD„RDTâD$ÄRu2„T”t…BÂ–âv÷&ÆB‚†÷væW"Â##bÓÓC¢&—BÆöö·2Æ–¶R’vÐ¢òòâââ6ÖÆÆW"F†âF&ÆRÂv†–6‚—2æöç6Vç6R"’â—Bv2S(	B2FÆÂ2F†P¢òòF–æ¶W"†–×6VÆbæBæV&Ç’Gv–6R†W"G&vâ†V–v‡Bƒ“"’âF†RÆFRw2v÷&°¢òò7W&f6R—2s’ãBRöb—G2†V–v‡Bg&öÒF†RfVWB†ÖV7W&VC¢F†Rf—'7B&÷röbF†P¢òòf÷&vUF&ÆRÆFRF†B—2ƒRöb—G2gVÆÂv–GF‚’Â6òsrWG2F†B7W&f6Rc€¢òò&÷fRF†RfÆö÷"(	BöâF†RÆVFvRB&÷r26†R6â§V×öçFò‡v÷&ÆBæ§2"’À¢òòB†W"6†W7BæBF†RF–æ¶W"w2F†–v‚âF†RF÷6†RÆæG2öâ—2F†RF÷G&vâà¦6öç7BDTåõD$ÄUô‚ÒsrÂDTåõD$ÄUõ5U$bÒãs“C°¦gVæ7F–öâG&u7FF–72…’°¢f÷"†6öç7B"öb…$ôôÕõ$õ5´rç&ööÔ–EÒÇÂµÒ’¢–b‡"æ¶–æBÓÓÒwv–æ6‚r’G&uv–æ6„†÷W6R‡"çG‚¢D”ÄR²bÂ"çG’¢D”ÄR“°¢f÷"†6öç7B2öbrç7FF–72’°¢–b‡G—Vöb³$G&u7FF–2ÓÓÒvgVæ7F–öârbb³$G&u7FF–2‡2’’6öçF–çVS²òò&–ÆvRæB†—2öÆR†6öæGV—G2×&öBæ§2¢–b‡G—Vöb7tG&u7FF–2ÓÓÒvgVæ7F–öârbb7tG&u7FF–2‡2’’6öçF–çVS²òò&—fWB‡6WvW"æ§2¢–b‡G—Vöb‡VÔG&u7FF–2ÓÓÒvgVæ7F–öârbb‡VÔG&u7FF–2‡2’’6öçF–çVS²òòv–6²ÂF†RfG2†‡VÒ×&öBæ§2¢6öç7B&ö"ÒÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òS²2çB’¢3°¢–b‡2çG—RÓÓÒv&Væ6‚rbbG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’°¢òòdõTåD”âôbÄ”dR††W&òv÷&ÆB’(	BÖ&&ÆR7&–æröbvÆ÷v–ærVÆ—†— ¢6öç7B×‚Ò2ç‚²2çrò"Âæ÷rÒW&f÷&Öæ6Rææ÷r‚“°¢6öç7B6†&v–ærÒrç&V6†&vRbbÖF‚æ'2„rç&V6†&vRç‚Ò×‚’ÂCC°¢6öç7B'’Ò2ç’²#²òò&6–âvFW"Æ–æP¢òò7FWVB7FöæR&6P¢2æf–ÆÅ7G–ÆRÒr6#vC“Rs²'"†2Â2ç‚Ò‚Â2ç’²2æ‚Ò"Â2çr²bÂ"ÂB“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr66&fbs²'"†2Â2ç‚Ò2Â2ç’²2æ‚Ò#Â2çr²bÂ’Â2“²2æf–ÆÂ‚“°¢òò6VçG&ÂVFW7FÂv—F‚6ögBfW'F–6ÂÖ&&ÆRw&F–Vç@¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçB†×‚Â'’Â×‚Â2ç’²2æ‚“°¢ræFD6öÆ÷%7F÷ƒÂr6SfFF3‚r“²ræFD6öÆ÷%7F÷ƒÂr3–3“#vr“°¢2æf–ÆÅ7G–ÆRÒs²'"†2Â×‚Ò‚Â'’ÂbÂ2æ‚Ò#"Â2“²2æf–ÆÂ‚“°¢òò&6–â&÷vÂ‡7FöæR&–Ò¢2æf–ÆÅ7G–ÆRÒr6C†6f&s²2æ&Vv–åF‚‚“²2æVÆÆ—6R†×‚Â'’Â2çrò"ÂÂÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6#c†Rs²2æ&Vv–åF‚‚“²2æVÆÆ—6R†×‚Â'’Â2çrò"Ò2Â‚ÂÂÂr“²2æf–ÆÂ‚“°¢òòvÆ÷v–ærVÆ—†—"vFW"7W&f6R†vöÆN(i'GW'Vö—6R’Âæ–ÖFVB6†–ÖÖW ¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BvrÒ2æ7&VFU&F–Äw&F–VçB†×‚Â'’Â"Â×‚Â'’Â2çrò"“°¢vræFD6öÆ÷%7F÷ƒÂ6†&v–æròr6ffc63r¢r6ffS†r“°¢vræFD6öÆ÷%7F÷ƒãbÂr3vfCF3‚r“²vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#Ã#ÃƒÃ’r“°¢2ævÆö&ÄÇ†Ò6†&v–æròã’¢ãs²2æf–ÆÅ7G–ÆRÒvs°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†×‚Â'’Â2çrò"ÒBÂrÂÂÂr“²2æf–ÆÂ‚“°¢òò6öæ6VçG&–2&—ÆW0¢2ç7G&ö¶U7G–ÆRÒr6ffS†s²2æÆ–æUv–GF‚Ò°¢f÷"†ÆWB"Ò²"Â3²"²²’°¢6öç7B'Ò‚†æ÷rò“²"ò2’R“°¢2ævÆö&ÄÇ†ÒƒÒ'’¢†6†&v–æròãb¢ã3R“°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†×‚Â'’Â‡2çrò"Òb’¢'²2ÂƒR’¢'²"ÂÂÂr“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢òò&—6–ær7&–ær¦WBöbÆ–v‡Bg&öÒF†R6VçG&P¢6öç7B¦‚Ò6†&v–ærò#"¢"²ÖF‚ç6–â†æ÷rò#c²2çB’¢3°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B¦rÒ2æ7&VFTÆ–æV$w&F–VçB†×‚Â'’Â×‚Â'’Ò¦‚Òb“°¢¦ræFD6öÆ÷%7F÷ƒÂ6†&v–æròw&v&ƒ#SRÃ#CÃƒÃã’’r¢w&v&ƒ#SRÃ##BÃ3‚Ããb’r“°¢¦ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#rÃ#"Ã#Ã’r“°¢2æf–ÆÅ7G–ÆRÒ¦s°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†×‚Ò2Â'’“²2çVG&F–47W'fUFò†×‚ÒÂ'’Ò¦‚Â×‚Â'’Ò¦‚Òb“°¢2çVG&F–47W'fUFò†×‚²Â'’Ò¦‚Â×‚²2Â'’“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òòÖ&–VçBvöÆFVâÖ÷FW2G&–gF–ærW ¢–b†6†æ6R†6†&v–æròãR¢ã"’’FE'B†×‚²&æB‚×2çrò"Â2çrò"’Â'’²&æB‚ÓBÂ"’Â&æB‚Ó‚Â‚’Â&æB‚ÓCRÂÓ‚’ÂãrÂ6†æ6RƒãR’òr6ffS†r¢r3vfCF3‚rÂ"ÂÓ3ÂG'VR“°¢ÒVÇ6R–b‡2çG—RÓÓÒv&Væ6‚r’°¢òò&V6†&vRöB(	B7FæF–ær6†&vR67VÆRF†R&ö&÷B7FW2”åDò†&6²†Æb†W&R¢6öç7B×‚Ò2ç‚²2çrò#°¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òc²2çB’¢ã3°¢6öç7B6†&v–ærÒrç&V6†&vRbbÖF‚æ'2„rç&V6†&vRç‚Ò×‚’ÂCC°¢òòD„RôB•2UD„õ$TBäõrÂæB—B—2F†R6—¦RF†RF†–ærFW6W'fW2Fò&Rà¢òð¢òòF†R6fRö–çB—2v†W&R'VâvWG2—G2'&VF‚&6²(	B—B—2F†RöæP¢òòö&¦V7B–âF†Rv÷&ÆBF†RÆ–W"—2„’Fò6VR(	BæB—Bv2F†—'G¢òò—†VÇ2öb&ö6VGW&ÂGV&Râ—B—2&VæFW&VBÖ6†–æS¢†÷'6W6†öP¢òò7&FÆRöâçF’×f–'&F–öâfVWBv—F‚&V6öâÖ7BÂ6W'f–6–ær&×2æ@¢òò&W77W&RFæ·2Â7FæF–ærF‡&VRF–ÖW2†W"†V–v‡BâGvòÆFW2ÂF÷&Öç@¢òòæBv¶RÂ6ò7FW–ær–çFò—B—27FFR6†ævR&F†W"F†âF–çBà¢òð¢òòF†R&ö6VGW&ÂöB7F—2TäDU$äTD‚2F†RfÆÆ&6³¢F†RÆFR—0¢òòÆ§’ÖÆöFVBÂæB6fRö–çBF†B—2–çf—6–&ÆRf÷"F†R†Æb6V6öæ@¢òò&Vf÷&R—G2'B'&—fW2—2F†RöæRö&¦V7BF†B×W7BæWfW"&RÖ—76&ÆRà¢°¢6öç7B¶W’Ò6†&v–æròwöDöâr¢wöBs°¢–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’²ÖVF–fWF6‚‚wöBr“²ÖVF–fWF6‚‚wöDöâr“²Ð¢6öç7B–ÒÒÔTD”ô”Ôu¶¶W•Ó°¢–b†–Òbb–ÒææGW&Åv–GF‚’°¢òò7FööBöâF†RfÆö÷"Æ–æRæB66ÆVBöfbF†R&ööÒw2F–ÆRw&–B&F†W ¢òòF†âöfb2æ†(	BF†R7FF–2w2&÷‚—2F†R”åDU$5D”ôâföÇVÖRÂæ@¢òòF†RÖ6†–æR—2FVÆ–&W&FVÇ’×V6‚&–vvW"F†âF†RF†–ær–÷RF÷V6€¢6öç7B‚ÒD”ÄR¢Bã"ÂrÒ‚¢†–ÒææGW&Åv–GF‚ò–ÒææGW&Ä†V–v‡B“°¢6öç7Bg’Ò2ç’²2æƒ°¢2ç6fR‚“°¢òò6Æ÷r'&VF‚v†–ÆR—B–FÆW2Â'&–v‡FW"7FVF–W"öæRv†–ÆR—Bv÷&·0¢2ævÆö&ÄÇ†Ò6†&v–ærò¢ã“C°¢òòD„RôBd4U2D„RU%4ôâ•B$TÄôäu2t•D‚†÷væW#¢&Ö¶RF†Rö@¢òòf6–ærF†Rå2–ç7FVBöbF†R÷F†W"6–FR"“¢–bF†R&ööÒ†2à¢òòç2ÂF†R7&FÆR÷Vç2F÷v&BF†VÐ¢6öç7Bç52Òrç7FF–72æf–æB‡ÓâçG—RÓÓÒvç2r“°¢6öç7BfBÒç52bbç52ç‚²ç52çrò"Â×‚òÓ¢°¢2ç6fR‚“²2çG&ç6ÆFR†×‚Â“²2ç66ÆR‡fBÂ“°¢2æG&t–ÖvR†–ÒÂÕrò"Âg’Ò‚ÂrÂ‚“°¢2ç&W7F÷&R‚“°¢–b†6†&v–ær’°¢òò—B—2Fö–ær6öÖWF†–ærFò†W"Â6ò—BF‡&÷w2Æ–v‡B–çFòF†R&ööÐ¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ævÆö&ÄÇ†Òã‚²R¢ã#°¢6öç7BsBÒ2æ7&VFU&F–Äw&F–VçB†×‚Âg’Ò‚¢ãCRÂbÂ×‚Âg’Ò‚¢ãCRÂr¢ãsR“°¢sBæFD6öÆ÷%7F÷ƒÂr6ffSf#‚r“²sBæFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#BÃ#Ã’r“°¢2æf–ÆÅ7G–ÆRÒsC°¢2æ&Vv–åF‚‚“²2æ&2†×‚Âg’Ò‚¢ãCRÂr¢ãsRÂÂr“²2æf–ÆÂ‚“°¢Ð¢2ç&W7F÷&R‚“°¢òòÖ÷FW2&—6–ær÷WBöbF†R7&FÆRÂ6ò—B—2æWfW"7F–ÆÂ–7GW&P¢–b†6†æ6R†6†&v–æròãSR¢ã’¢FE'B†×‚²&æB‚ÓBÂB’Âg’Ò&æBƒ‚Â‚¢ãR’Â&æB‚ÓbÂb’Â&æB‚ÓCÂÓB’À¢ã‚Â6†&v–æròr6ffSf#‚r¢r3†6cffbrÂ"ÂÓ#bÂG'VR“°¢6öçF–çVS°¢Ð¢Ð¢6öç7BGV&U’Ò2ç’²bÂGV&T‚Ò2æ‚Òc°¢òò&6R@¢2æf–ÆÅ7G–ÆRÒr3&33SC"s²'"†2Â2ç‚ÒbÂ2ç’²2æ‚Ò‚Â2çr²"Â’Â2“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr36CcSRs²'"†2Â2ç‚ÒÂ2ç’²2æ‚ÒBÂ2çr²"Â‚Â"“²2æf–ÆÂ‚“°¢òòÆ—B–çFW&–÷"GV&R‡&ö&÷B7FæG2v–ç7BF†—2¢6öç7B–rÒ2æ7&VFTÆ–æV$w&F–VçB†×‚ÂGV&U’Â×‚ÂGV&U’²GV&T‚“°¢–ræFD6öÆ÷%7F÷ƒÂw&v&ƒCÃ#CbÃ#SRÂr²†6†&v–æròãC"¢ãb¢R²ãR’²r’r“°¢–ræFD6öÆ÷%7F÷ƒÂw&v&ƒsÃcÃ#Âr²†6†&v–æròã#b¢ãR’²r’r“°¢2æf–ÆÅ7G–ÆRÒ–s²'"†2Â×‚ÒrÂGV&U’Â3BÂGV&T‚Â"“²2æf–ÆÂ‚“°¢òò6–FR&–Ç0¢2æf–ÆÅ7G–ÆRÒr36CF3VRs²'"†2Â2ç‚Â2ç’²BÂRÂ2æ‚Ò"Â"“²2æf–ÆÂ‚“°¢'"†2Â2ç‚²2çrÒRÂ2ç’²BÂRÂ2æ‚Ò"Â"“²2æf–ÆÂ‚“°¢òòF÷VÖ—GFW"6²6ö–À¢2æf–ÆÅ7G–ÆRÒr3FCV3ss²'"†2Â×‚ÒRÂ2ç’ÒBÂ3Â"ÂB“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr3VfCƒBs²2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“²2æ&2†×‚Â2ç’²"Â’ÂÖF‚å’ÂÖF‚å’¢"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒ6†&v–æròr6fffffbr¢r3†fcffbs²2ç6†F÷t6öÆ÷"Òr3†fcffbs²2ç6†F÷t&ÇW"Ò6†&v–ærò‚¢ƒ°¢2æf–ÆÅ&V7B†×‚ÒBÂ2ç’ÒÂ‚ÂR“²2ç6†F÷t&ÇW"Ò°¢òò6&ÆR7ööÇ26ö–ÆVBöâF†R&–Ç2†–FÆR’(	B&V6‚÷WBv†Vâ6†&v–ær†G&vâÆFW"¢2ç7G&ö¶U7G–ÆRÒr3#3&3Rs²2æÆ–æUv–GF‚Ò"ãC°¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²"Â2ç’²2æ‚Ò‚ÂBÂÂr“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²2çrÒ"Â2ç’²2æ‚Ò‚ÂBÂÂr“²2ç7G&ö¶R‚“°¢–b†6†æ6R†6†&v–æròãB¢ãB’’FE'B†×‚²&æB‚ÓRÂR’Â2ç’²&æBƒbÂ3B’Â&æB‚Ó#Â#’Â&æB‚Ó3RÂR’Âã#RÂr3†fcffbrÂ"ÂÂG'VR“°¢ÒVÇ6R–b‡2çG—RÓÓÒv6†W7BrbbG—VöbG&tFVåFööÆ&÷‚ÓÓÒvgVæ7F–öârbbG&tFVåFööÆ&÷‚†2Â2’’°¢òòF†RFVâw2FööÆ&÷ƒ¢—G2÷vâÆFRæB—G2÷vâÆ–v‡B†G&tFVåFööÆ&÷‚¢ÒVÇ6R–b‡2çG—RÓÓÒv6†W7Br’°¢2æf–ÆÅ7G–ÆRÒr3F6##"s²'"†2Â2ç‚Â2ç’²‚Â2çrÂ2æ‚Ò‚ÂB“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒ2æ÷VæVBòr3&3#Crr¢r3f#Sc3s°¢'"†2Â2ç‚Â2ç’²‡2æ÷VæVBò"¢B’Â2çrÂ’ÂB“²2æf–ÆÂ‚“°¢–b‚2æ÷VæVB’°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Ò²&ö"¢#°¢2æf–ÆÅ&V7B‡2ç‚²2çrò"Ò2Â2ç’²ÂbÂr“²2ç6†F÷t&ÇW"Ò°¢Ð¢ÒVÇ6R–b‡2çG—RÓÓÒvÖöBr’°¢2ç6fR‚“²2çG&ç6ÆFR‡2ç‚²"Â2ç’²"²&ö"“°¢2ç&÷FFR‡W&f÷&Öæ6Rææ÷r‚’ò““°¢2æf–ÆÅ7G–ÆRÒævÆ÷s²2ç6†F÷t6öÆ÷"ÒævÆ÷s²2ç6†F÷t&ÇW"Òc°¢2æf–ÆÅ&V7B‚Ó’ÂÓ’Â‚Â‚“°¢2æf–ÆÅ7G–ÆRÒr3C#s²2æf–ÆÅ&V7B‚ÓBÂÓBÂ‚Â‚“°¢2ç&W7F÷&R‚“²2ç6†F÷t&ÇW"Ò°¢ÒVÇ6R–b‡2çG—RÓÓÒv—FVÒr’°¢òòâU%$äBu2ô$¤T5Bâ—BGW&ç2Â—B—2Æ—Bg&öÒ–ç6–FRÂæB—B—2vöÆB(	@¢òòF†R6öÆ÷W"F†—2vÖRÇ&VG’&W6W'fW2f÷"6öÖWF†–ær–÷RvWBFò¶VWà¢6öç7BS"ÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òC#²2ç‚’¢ãS°¢2ç6fR‚“²2çG&ç6ÆFR‡2ç‚²2Â2ç’²2²&ö"“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BwÒ2æ7&VFU&F–Äw&F–VçBƒÂÂÂÂÂ#b“°¢wæFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#RÃbÂr²ƒã‚²S"¢ãb’çFôf—†VBƒ"’²r’r“°¢wæFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#RÃbÃ’r“°¢2æf–ÆÅ7G–ÆRÒw²2æ&Vv–åF‚‚“²2æ&2ƒÂÂ#bÂÂr“²2æf–ÆÂ‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢2ç&÷FFR‡W&f÷&Öæ6Rææ÷r‚’ò“°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2ç7G&ö¶U7G–ÆRÒr6ffc63‚s²2æÆ–æUv–GF‚ÒãC°¢2æ&Vv–åF‚‚“°¢f÷"†ÆWB’Ò²’Âc²’²²’°¢6öç7BÒ’òb¢ÖF‚å’¢"Â#"Ò’R"òR¢“°¢’ò2æÆ–æUFò„ÖF‚æ6÷2†’¢#"ÂÖF‚ç6–â†’¢#"’¢2æÖ÷fUFò‡#"Â“°¢Ð¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢ÒVÇ6R–b‡2çG—RÓÓÒw&–FFÆRr’°¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òS²2çB’¢ã3S°¢òòD„RÔ”äBäôDR•2âô$TÄ•4²âF†Rf—&VBÆFR†Ö–æFæöFUöö&VÆ—6²çær’v0¢òò¶W–VB–âÖVF–æ§2æBG&vâ'’æ÷F†–ærÂ6òW§¦ÆRF†RvÖR6·2F†P¢òòÆ–W"Fò6VV²÷WBÆöö¶VBÆ–¶R&¶–ærÖWFW"(	B#gƒ3bÂF†R6ÖR&÷‚0¢òòvÆÂFW&Ö–æÂâ—B7FæG26WfW&ÂF–ÖW2†W"†V–v‡Bæ÷rÂv†–6‚—2v†@¢òòÖ¶W2—BÄäDÔ$³¢6öÖWF†–ær–÷R6VR7&÷72&ööÒæBvÆ²F÷v&BÀ¢òò&F†W"F†âgW&æ—GW&R–÷Ræ÷F–6Rv†Vâ–÷R'V×–çFò—Bà¢òð¢òòF†R–çFW&7B&÷‚—2Væ6†ævVBöâW'÷6RâF†R&ö×B&VÆöæw2B—G0¢òòdôõBÂv†W&R6†R7FæG2Âæ÷BfÆöF–ærBF†RF÷öbÖöæöÆ—F‚à¢6öç7BÖâÒÔTD”ô”ÔræÖ–æDæöFS°¢–b†ÖâbbÖâææGW&Åv–GF‚’°¢6öç7Bö‚Òc‚Â÷rÒö‚¢†ÖâææGW&Åv–GF‚òÖâææGW&Ä†V–v‡B“°¢6öç7B÷‚Ò2ç‚²2çrò"Ò÷rò"Â÷’Ò2ç’²2æ‚Òöƒ°¢–b‚2æ÷VæVB’°¢òòF†RÆ–v‡B—Bv÷&·2'’ÂF‡&÷vâöâF†Rw&÷VæB&Vf÷&RF†R7FöæP¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BörÒ2æ7&VFU&F–Äw&F–VçB‡2ç‚²2çrò"Â2ç’²2æ‚Ò‚ÂBÀ¢2ç‚²2çrò"Â2ç’²2æ‚Ò‚Â÷r¢ãƒR“°¢öræFD6öÆ÷%7F÷ƒÂw&v&ƒƒÃCÃ#SRÂr²ƒã²R¢ã’çFôf—†VBƒ2’²r’r“°¢öræFD6öÆ÷%7F÷ƒÂw&v&ƒƒÃCÃ#SRÃ’r“°¢2æf–ÆÅ7G–ÆRÒös°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡2ç‚²2çrò"Â2ç’²2æ‚Ò‚Â÷r¢ãƒRÂö‚¢ã3BÂÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢Ð¢òò6öÇfVBÂ—B7F÷26ÆÆ–æs¢F†Rf–öÆWBG&–ç2÷WBæB—B7FæG2V–W@¢–b‡2æ÷VæVB’²2ç6fR‚“²–b‡G—Vöb2æf–ÇFW"ÓÓÒw7G&–ærr’2æf–ÇFW"Òvw&—66ÆRƒãr’'&–v‡FæW72ƒãs"’s²Ð¢2æG&t–ÖvR†ÖâÂ÷‚Â÷’Â÷rÂö‚“°¢–b‡2æ÷VæVB’2ç&W7F÷&R‚“°¢–b‡2æ÷VæVB’gG‡B‚~)É2rÂ2ç‚²2çrò"Â2ç’²2æ‚Ò#Â2Âr3vFS†r“°¢VÇ6R–b†6†æ6Rƒãb’’FE'B‡2ç‚²2çrò"²&æB‚Ö÷r¢ã2Â÷r¢ã2’À¢2ç’²2æ‚Ò&æBƒbÂö‚¢ã‚’Â&æB‚Ó"Â"’Â&æB‚Ó3BÂÓb’ÂãBÂr6#C†6fbrÂ"ÂÂG'VR“°¢ÒVÇ6R°¢2æf–ÆÅ7G–ÆRÒr3&33SC"s²2æf–ÆÅ&V7B‡2ç‚²‚Â2ç’²#bÂÂ“°¢2æf–ÆÅ7G–ÆRÒr3#3&3Rs²'"†2Â2ç‚Â2ç’Â2çrÂ#bÂb“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒ2æ÷VæVBòw&v&ƒ#RÃ#3"ÃcÃã‚’r¢r6#C†6fbs°¢–b‚2æ÷VæVB’²2ç6†F÷t6öÆ÷"Òr6#C†6fbs²2ç6†F÷t&ÇW"Ò‚²R¢“²Ð¢2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²2Â2ç’²2Â‚ÂÂr“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡2ç‚²’Â2ç’²2“²2çVG&F–47W'fUFò‡2ç‚²2Â2ç’²rÂ2ç‚²rÂ2ç’²2“²2ç7G&ö¶R‚“°¢2ç6†F÷t&ÇW"Ò°¢–b‡2æ÷VæVB’gG‡B‚~)É2rÂ2ç‚²2Â2ç’²BÂÂr3vFS†r“°¢VÇ6R–b†6†æ6RƒãR’’FE'B‡2ç‚²2²&æB‚Ó‚Â‚’Â2ç’²&æBƒ"Â#’Â&æB‚ÓRÂR’Â&æB‚Ó3Â’Âã2Âr6#C†6fbrÂ"ÂÂG'VR“°¢Ð¢ÒVÇ6R–b‡2çG—RÓÓÒwfVÇBr’°¢6öç7B†fRÒ²w6–v–ÃrÂw6–v–Ã"rÂw6–v–Ã2uÒæf–ÇFW"†–BÓâ&VÆ–4†2†–B’’æÆVæwFƒ°¢6öç7B÷VâÒrç6fRæfÆw2çfVÇD÷Vã°¢2æf–ÆÅ7G–ÆRÒr3#3&3Rs²'"†2Â2ç‚ÒBÂ2ç’ÒBÂ2çr²‚Â2æ‚²bÂb“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒ÷Vâòr3ƒ#r¢r33“C#Fbs°¢'"†2Â2ç‚Â2ç’Â2çrÂ2æ‚ÂR“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr3V3ccs‚s²2æÆ–æUv–GF‚Ò#°¢'"†2Â2ç‚Â2ç’Â2çrÂ2æ‚ÂR“²2ç7G&ö¶R‚“°¢–b‚÷Vâ’°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡2ç‚Â2ç’²r“²2æÆ–æUFò‡2ç‚²2çrÂ2ç’²r“°¢2æÖ÷fUFò‡2ç‚Â2ç’²3R“²2æÆ–æUFò‡2ç‚²2çrÂ2ç’²3R“²2ç7G&ö¶R‚“°¢Ð¢f÷"†ÆWB’Ò²’Â3²’²²’°¢6öç7BÆ—BÒ÷VâÇÂ’Â†fS°¢2æf–ÆÅ7G–ÆRÒÆ—Bòr6ffCsfr¢r3#&"s°¢–b†Æ—B’²2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Ò“²Ð¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²2çrò"Â2ç’²²’¢bÂBãRÂÂr“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò°¢Ð¢ÒVÇ6R–b‡2çG—RÓÓÒwG&–Âr’°¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òSS²2çB’¢ã3S°¢2æf–ÆÅ7G–ÆRÒr3#3&3Rs²2æf–ÆÅ&V7B‡2ç‚²Â2ç’²3Â"ÂB“°¢2æf–ÆÅ7G–ÆRÒr3&33SC"s²'"†2Â2ç‚Â2ç’Â2çrÂ3"Âb“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr6#C†6fbs²2æÆ–æUv–GF‚Ò#°¢2ç6†F÷t6öÆ÷"Òr6#C†6fbs²2ç6†F÷t&ÇW"Òb²R¢°¢'"†2Â2ç‚²BÂ2ç’²BÂ2çrÒ‚Â#BÂB“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²rÂ2ç’²bÂrÂÂr“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡2ç‚²2Â2ç’²b“²2çVG&F–47W'fUFò‡2ç‚²rÂ2ç’²Â2ç‚²#Â2ç’²b“²2ç7G&ö¶R‚“°¢2ç6†F÷t&ÇW"Ò°¢ÒVÇ6R–b‡2çG—RÓÓÒwFW&Òr’°¢2æf–ÆÅ7G–ÆRÒr3#3&3Rs²2æf–ÆÅ&V7B‡2ç‚²’Â2ç’²#Â‚Â"“°¢2æf–ÆÅ7G–ÆRÒr3&33SC"s²'"†2Â2ç‚Â2ç’Â2çrÂ#Â2“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒævÆ÷s²2ævÆö&ÄÇ†Òãs°¢f÷"†ÆWB²Ò²²Â3²²²²’2æf–ÆÅ&V7B‡2ç‚²BÂ2ç’²B²²¢RÂ2çrÒ‚Ò²¢RÂ"“°¢2ævÆö&ÄÇ†Ò°¢ÒVÇ6R–b‡2çG—RÓÓÒw–ÆÆ"r’°¢òòD„R”ÄÄ"(	BW&R7'—7FÂÂ6†–æ–ærBF†RVæBöbF†RF&²6fRâF†P¢òòWF†÷&VBÆFRŒ*s&2“¢F‡&VRv†—FR7V'2÷WBöb¦vvVBW&öFVB&ö6°¢òò6ÇV×ÂÆ—Bg&öÒ–ç6–FRâVçF–Â—B'&—fW2ÂF†R&ö6VGW&ÂÆ–v‡B7V'0¢òò&VÆ÷rG&rF†R6ÖRÆæFÖ&²âF†R'&VF†–ær†Æò&–FW2&÷F‚fW'6–öç3 ¢òòF†RÆFR—27F–ÆÂÂæBF†RVÇ6R—2v†BÖ¶W2—BÆ—fRà¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òs²2çB’¢ãS°¢–b‚—4†W&ò‚’bbrç6fRç7F÷'•fW'6–öâãÒ"’°¢òò&÷VæFVB&rÖFW&–ÂÂ6†&VBv—F‚F†R6öÖ–2w2V''’&VfW&Væ6Rà¢òòÆöF–ær×W7BæWfW"fÆ6‚F†RÆVv7’ö–çFVB7'—7FÂ–çFòF†—266VæRà¢–b‚G&uÆFTæ6†÷&VB†2Âw&tÖ&&ÆRrÂ2ç‚²2çrò"Â2ç’²2æ‚Â2æ‚¢ã‚ÂfÇ6R’’°¢2ç6fR‚“²2æf–ÆÅ7G–ÆRÒr6#–3†6"s°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡2ç‚²2çró"Â2ç’²2æ‚¢ãSrÂ2çr¢ãcbÂ2æ‚¢ãC2ÂÂÂÖF‚å’£"“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢ÒVÇ6R°¢Ö&&ÆTvÆ–çB†2Â2ç‚²2çrò"Â2ç’²2æ‚Â2æ‚¢ã‚“°¢Ö&&ÆTÖ÷FW2‡2ç‚²2çrò"Â2ç’²2æ‚Â2æ‚¢ã‚“°¢Ð¢6öçF–çVS°¢Ð¢–b‡G—VöbG&uÆFTæ6†÷&VBÓÓÒvgVæ7F–öârb`¢G&uÆFTæ6†÷&VB†2Âw–ÆÆ%ÆFRrÂ2ç‚²2çrò"Â2ç’²2æ‚Â2æ‚¢ã‚ÂfÇ6R’’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B†rÒ2æ7&VFU&F–Äw&F–VçB‡2ç‚²2çrò"Â2ç’²2æ‚¢ãCRÂbÀ¢2ç‚²2çrò"Â2ç’²2æ‚¢ãCRÂ2æ‚¢ã’“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ##Ã#CÃ#SRÂr²ƒãb²R¢ã"’²r’r“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ##Ã#CÃ#SRÃ’r“°¢2æf–ÆÅ7G–ÆRÒ†s°¢2æf–ÆÅ&V7B‡2ç‚Ò2æ‚Â2ç’Ò2æ‚¢ãBÂ2çr²2æ‚¢"Â2æ‚¢ãb“°¢2ç&W7F÷&R‚“°¢–b†6†æ6Rƒã"’’FE'B‡2ç‚²&æBƒÂ2çr’Â2ç’²&æBƒÂ2æ‚¢ãr’À¢&æB‚Ó‚Â‚’Â&æB‚Ó#bÂÓb’ÂãbÂr6Ffc&fbrÂãrÂÓ3ÂG'VR“°¢6öçF–çVS°¢Ð¢2æf–ÆÅ7G–ÆRÒr3##&2s°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡2ç‚ÒbÂ2ç’²2æ‚“²2æÆ–æUFò‡2ç‚²BÂ2ç’²2æ‚ÒB“°¢2æÆ–æUFò‡2ç‚²2çrÒBÂ2ç’²2æ‚ÒB“²2æÆ–æUFò‡2ç‚²2çr²bÂ2ç’²2æ‚“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B7V'2Òµ³ãRÂãÂÒÂ³ã#BÂãc"ÂãEÒÂ³ãs‚ÂãrÂã•ÕÓ°¢f÷"†6öç7B¶gƒ"Âf‚Â…Òöb7V'2’°¢6öç7B'‚Ò2ç‚²2çr¢gƒ"ÂF—’Ò2ç’²2æ‚¢ƒÒf‚“°¢6öç7Bs2Ò2æ7&VFTÆ–æV$w&F–VçB†'‚Â2ç’²2æ‚Â'‚ÂF—’“°¢s2æFD6öÆ÷%7F÷ƒÂw&v&ƒSÃ#Ã#SRÃã"’r“°¢s2æFD6öÆ÷%7F÷ƒãcRÂw&v&ƒ##Ã#CÃ#SRÂr²ƒãR²R¢ã#R’²r’r“°¢s2æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#SRÃ#SRÂr²ƒãƒR²R¢ãR’²r’r“°¢2æf–ÆÅ7G–ÆRÒs3°¢2ç6†F÷t6öÆ÷"Òr66fS†fbs²2ç6†F÷t&ÇW"ÒB²R¢²ÖF‚ç6–â‡‚¢r’¢#°¢6öç7B‡rÒr¢f‚²3°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò†'‚Ò‡rÂ2ç’²2æ‚Ò"“°¢2æÆ–æUFò†'‚Ò‡r¢ã3RÂF—’²b“²2æÆ–æUFò†'‚ÂF—’“°¢2æÆ–æUFò†'‚²‡r¢ã3RÂF—’²b“²2æÆ–æUFò†'‚²‡rÂ2ç’²2æ‚Ò"“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢Ð¢2ç6†F÷t&ÇW"Ò°¢2ç&W7F÷&R‚“°¢–b†6†æ6Rƒã"’’FE'B‡2ç‚²&æBƒÂ2çr’Â2ç’²&æBƒÂ2æ‚¢ãr’À¢&æB‚Ó‚Â‚’Â&æB‚Ó#bÂÓb’ÂãbÂr6Ffc&fbrÂãrÂÓ3ÂG'VR“°¢ÒVÇ6R–b‡2çG—RÓÓÒw6V7&WBr’°¢6öç7BBÒÆ–W"òÖF‚æ‡—÷B‡Æ–W"ç‚Ò2ç‚ÂÆ–W"ç’Ò2ç’’¢“““°¢–b†6†æ6Rƒã‚’’FE'B‡2ç‚²&æBƒÂ#B’Â2ç’²&æBƒÂ#B’Â&æB‚ÓÂ’Â&æB‚Ó3ÂÓR’ÂãRÂr6ffCsfrÂã‚ÂÓ#ÂG'VR“°¢–b†BÂs’°¢2ævÆö&ÄÇ†Ò6Æ×ƒÒBòsÂÂãr“°¢2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Ò#°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs°¢2æ&Vv–åF‚‚“²2æ&2‡2ç‚²"Â2ç’²"Â2²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3²2çB’¢ãRÂÂr“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò²2ævÆö&ÄÇ†Ò°¢Ð¢ÒVÇ6R–b‡2çG—RÓÓÒvç2r’°¢–b‡G—VöbG&tÖöæõv÷&ÆD66VçBÓÓÒvgVæ7F–öâr’G&tÖöæõv÷&ÆD66VçB†2Â2“°¢6öç7BFÆ¶–ærÒrç7FFRÓÓÒtD”ÄôrrbbræF–ÆörbbræF–Æöræç2ÓÓÒ2æW‡G&°¢òòD$²Tä•BDôU2äõB%$TD„Râæò&ö"ÂæòÖ&–VçB7&·2ÂæòGW&âFð¢òòf6R†W"(	B—B—2&öG’7FæF–ærv†W&R—Bv27FæF–ærv†VâF†R÷vW ¢òòvVçBâF†R&VB†2Fò&R–ç7FçBg&öÒ7&÷72&ööÒÂ÷"F†RÆ–W ¢òòvÆ·27B6—‚öbF†VÒvöæFW&–ærv‡’æö&öG’FÆ·2à¢6öç7BÆ—fRÒç4Æ—fR‡2“°¢6öç7B&ö#"ÒÆ—fRò‡FÆ¶–ærò&ö"¢ã’¢&ö"’¢°¢òòD„R$U5D”ärÄDRŒ*s&r“¢–â†—2FVâÂF&²&F6†WB—2æ÷BF†R7FæF–æp¢òòGW&æ&÷VæBw&–VB÷WB(	B†R—2†—2WF†÷&VB÷vW&VBÖF÷vâ&öG’Â6ÇV×VBÀ¢òòW–RÖÆ–v‡G2÷WBÂF†R6†W7B7'—7FÂF†RöæÇ’Æ–v‡B–âF†R–7GW&RâF†P¢òòÆFR•2F†RF&²&VBÂ6ò—B×W7Bæ÷BvòF‡&÷Vv‚F†Rw&—66ÆR&VÆ÷s ¢òòF†Bf–ÇFW"v÷VÆB¶–ÆÂF†RöæRvÆ÷rF†R–ÖvR—2&÷WBà¢ÆWBÆFTG&WrÒfÇ6S°¢–b‚Æ—fRbbç4¶W’‡2’ÓÓÒt'Ç&F6†WBr’°¢–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚‚w&F6†WE&W7F–ærr“°¢6öç7B$–ÒÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôrç&F6†WE&W7F–æs°¢–b‡$–Òbb$–ÒææGW&Åv–GF‚’°¢òò"ãl9s¢F†R÷væW"w2'VÆ–ær–âF†RFVâ(	BwF†Rç2—2Föò6ÖÆÂÂ—@¢òò6†÷VÆB&RF÷V&ÆR×’6—¦Rr(	BæB6†R&VG2ã'‚F†Rç2†—F&÷‚Â6ð¢òòF†R&W7F–ær&öG’æVVG2ã"ãb†—F&÷‚Ö†V–v‡G2Fò7FæBF÷V&ÆR†W ¢6öç7BF‚Ò2æ‚¢"ãbÂGrÒF‚¢‡$–ÒææGW&Åv–GF‚ò$–ÒææGW&Ä†V–v‡B“°¢2æG&t–ÖvR‡$–ÒÂ2ç‚²2çrò"ÒGrò"Â2ç’²2æ‚ÒF‚ÂGrÂF‚“°¢ÆFTG&WrÒG'VS°¢Ð¢Ð¢6öç7BFÆÅ&W7BÒÆ—fRbbå5õDÄÅ·2æW‡G&Òbbå5õDÄÅ·2æW‡G&Òç&W7Bbb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’¢bbG—VöbÖVF–†2ÓÓÒvgVæ7F–öârbb†ÖVF–†2„å5õDÄÅ·2æW‡G&Òç&W7B’ÇÂ†ÖVF–fWF6‚„å5õDÄÅ·2æW‡G&Òç&W7BÂ’ÂfÇ6R’“°¢6öç7BF–ÖÖVBÒÆ—fRbbÆFTG&WrbbFÆÅ&W7C°¢–b†F–ÖÖVB’°¢2ç6fR‚“°¢òòDTBÔ4„”äR•2D$²ÂäõBE$å5$TåB(	BæB—B—27F–ÆÂÔ4„”äP¢òò”õR4â4TRâF†Rf—'7BfW'6–öâöbF†—2G&÷VBvÆö&ÄÇ†Fò&÷WB¢òòF†—&BæBÆWBF†R&ööÒ6†÷rF‡&÷Vv‚F†R&öG“¢v†÷7Bâ—Bv0¢òò&WÆ6VB'’w&—66ÆRƒ’'&–v‡FæW72ƒãR’Âv†–6‚f—†VBF†P¢òòG&ç7&Væ7’æBF†Vâ&öGV6VBF†R6ÖR6ö×Æ–çBv–â(	B'v‡’Föâw@¢òò’6VRç’fVGW&RöbF†Rå2Â—Bw2Æ–¶Rv†÷7B"(	B&V6W6R—B—2¢òòÅTÔ”ää4Rv†÷7B–ç7FVBöbâÇ†öæRà¢òð¢òòÖV7W&VBÂöâF†R6†VWBF†W6Rå727GVÆÇ’G&rg&öÓ¢F†R'BVçFW'0¢òòF†—2f–ÇFW"BÖ–BRòv†—FRƒò6GW&F–öâã3æBÆVfW2@¢òòÖ–BSròv†—FR“ò6GW&F–öâãÂv–ç7BFVâ&6¶G&÷v†÷6R÷và¢òòÇVÖ–ææ6R—2&÷WBrâ†Çf–ærF†R'&–v‡FæW72öb'Bv†÷6Rv†—FP¢òòö–çB—2Ç&VG’ƒÆVfW2æò†–v†Æ–v‡Bf÷"f÷&ÒFò&VB'’Âæ@¢òòw&—66ÆRƒ’&VÖ÷fW2F†RöæÇ’F†–ær6W&F–ærv&Ò'&öç¦Rg&öÒ¢òò6öÆBvÆÂâf÷'G’ÆWfVÇ2öbfÆBw&W’÷fW"F†R&ööÒ—26×VFvRà¢òð¢òò6ó¢7F–ÆÂF&²Â7F–ÆÂFW6GW&FVB(	B÷vW&VBF÷vâ†2FòÄôô²÷vW&V@¢òòF÷vâ(	B'WBF†R6öçG&7B—2W6†VB&6²W6òF†RÆFW2Â—W2ÂÆ× ¢òòæB†VÆÖWB7W'f—fRâF†—2ÆæG2BÖ–B“òv†—FRs‚ò6GW&F–öà¢òòã(	BæBF†VâF†Rv†öÆRå2w&FRv2Æ–gFVBVæFW"—B†FÆ2æ§2À¢òòãc‚ÓâãCR’&V6W6RF†R÷væW"w2æW‡Bv÷&Böâ†öæRv2&ÆÂ6ð¢òòF&²"Âv†–6‚v2G'VRöbF†R4„$tTBVæ—B2vVÆÂâ—Bæ÷rÆæG2@¢òòÖ–B‚v–ç7B6†&vVBS¢F†—&B'&–v‡FW"F†â—Bv2Â7F–ÆÂ¢òò6ÆV"F†—'G’ÆWfVÇ2&VÆ÷rv¶RÂæB7F–ÆÂG&–æVBöb6öÆ÷W"âF†P¢òò&VB—2FVÆ–&W&FVÇ’6Æ÷6RFòF†Böb&F6†WE÷&W7F–ærçærÀ¢òòF†RWF†÷&VB÷vW&VBÖF÷vâÆFR–âF†RFVã¢F†B'B—2F†RvÖRw0¢òò÷vâç7vW"Fò'v†BFöW2F&²Ö6†–æRÆöö²Æ–¶R"ÂæB—B¶VW2FVW ¢òò&Æ6·2äB&VÂ†–v†Æ–v‡G2&F†W"F†â7'W6†–ærWfW'—F†–ærFòÖ–FFÆP¢òòw&W’âF†RÆ—BW–W2æBF†Rv&Ò6†W7BÆ×&RG&vâ6W&FVÇ’&VÆ÷p¢òòæB&VÖ–âF†R6–væÂF†B6—26†&vVC²6öÆ÷W"æBÆ–v‡BÆWfVÂ6¢òòF†R&W7Bà¢2æf–ÇFW"Òå5ôD$µôd”ÅDU#°¢–b‡G—Vöb2æf–ÇFW"ÓÒw7G&–ærr’2ævÆö&ÄÇ†Òãƒƒ²òòöÆB6f&“¢F–ÒÂæWfW"v†÷7@¢Ð¢òòD„REU$ââ&VÆ÷rÂâå2f6W2F†R6B'’&V–ærÔ•%$õ$TB(	Bv†–6‚fÆ—0¢òò—G2Æ—B6–FRöçFò—G26†F÷r6–FRæB&RÖfÆGFVç2—B–çFò–7GW&RF†P¢òò–ç7FçB—BGW&ç2âF†RÖ6†–æRföÆ²&R&VæFW&VBæ÷rÂ6òF†W’GW&âF†P¢òòv’WfW'—F†–ærVÇ6R–âF†—2vÖRGW&ç3¢'’6VÆV7F–ærâWF†÷&VBævÆP¢òòöfbGW&çF&ÆRÆ—Bg&öÒf—†VBö–çB–âF†Rv÷&ÆBâG&vâ÷WB†W&R–à¢òòv÷&ÆB76RÂ&Vf÷&RF†RÖ—'&÷&–ærG&ç6f÷&ÒF†B—BW†—7G2Fò&WÆ6Rà¢òòD„RU”RÕU5Bd”äB„”Òd•%5B†÷væW#¢$å2—2fFVB(	Bæ÷Bf—6–&ÆR@¢òòÆÂ"’âÆ—fRÖ6†–æR×W'6öâ—2'W7G’'&öç¦R7FæF–ærv–ç7@¢òògW&æ—GW&RF†R6ÖR6öÆ÷W"–âF†RF&¶W7B&öö×2–âF†RvÖRÂ6ò&Vf÷&P¢òòF†R&öG’G&w2Âv&Òv÷&²ÖÆ–v‡B†ÆòvöW2öâ$T„”äB—C¢F†R6VçG&P¢òò—26÷fW&VB'’F†R7&—FRÂæBv†B7W'f—fW2—2Æ—B&–ÒF†B7WG0¢òòF†R6–Æ†÷VWGFRg&VRöbF†R&6¶G&÷à¢–b†Æ—fR’°¢6öç7B²ÒG—VöbFÆ4öbÓÓÒvgVæ7F–öârbbFÆ4öb‡2æW‡G&“°¢6öç7B¶²Ò„²bb²ç7V%·2æW‡G&Òbb²ç7V%·2æW‡G&Òæ²’ÇÂãC°¢6öç7B&‚Ò2æ‚¢¶³°¢6öç7B‡‚Ò2ç‚²2çrò"Â†7’Ò2ç’²2æ‚Ò&‚¢ãS°¢òòdÅTR4U$D”ôâd•%5BÂD„TâD„R$”Òâv&Ò†ÆòÆöæR6ææ÷Bg&VP¢òò6–Æ†÷VWGFRF†BÖF6†W2—G2&6¶G&÷–âdÅTRÂæBF†RF–æ¶W"—0¢òò'&öç¦R7FæF–ærv–ç7B'&öç¦RvÆÂBF†R6ÖR'&–v‡FæW72â6ög@¢òòF&²F—62¶æö6·2F†RvÆÂ&V†–æB†–ÒF÷vâ7FW²F†Rv&Ò†ÆòF†Và¢òòÆ–v‡G2†—2VFvRv–ç7BF†BF&²–ç7FVBöbv–ç7B†—2÷vâ6öÆ÷W"à¢òò7V–çBBF†RFVâæ÷ræB†R7W'f—fW2—Bà¢6öç7BFrÒ2æ7&VFU&F–Äw&F–VçB†‡‚Â†7’ÂBÂ‡‚Â†7’Â&‚¢ã“R“°¢FræFD6öÆ÷%7F÷ƒÂw&v&ƒBÃbÃÃãC’r“°¢FræFD6öÆ÷%7F÷ƒãrÂw&v&ƒBÃbÃÃã#"’r“°¢FræFD6öÆ÷%7F÷ƒÂw&v&ƒBÃbÃÃ’r“°¢2æf–ÆÅ7G–ÆRÒFs°¢2æ&Vv–åF‚‚“²2æ&2†‡‚Â†7’Â&‚¢ã“RÂÂr“²2æf–ÆÂ‚“°¢6öç7B†rÒ2æ7&VFU&F–Äw&F–VçB†‡‚Â†7’ÂBÂ‡‚Â†7’Â&‚¢ã‚“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#bÃSÃã3B’r“°¢†ræFD6öÆ÷%7F÷ƒãbÂw&v&ƒ#SRÃ#Ã#ÃãB’r“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#Ã#Ã’r“°¢2æf–ÆÅ7G–ÆRÒ†s°¢2æ&Vv–åF‚‚“²2æ&2†‡‚Â†7’Â&‚¢ã‚ÂÂr“²2æf–ÆÂ‚“°¢Ð¢òòu$õTäDTBÂäõB5D”4´U$TBâF†R6BÂWfW'’vÆ¶–ærVæV×’æBWfW'’&÷70¢òòÇ&VG’67B6öçF7B6†F÷s²F†R7FæF–ærå72vW&RF†RöæR6Æ70¢òòF†BF–Bæ÷BÂv†–6‚—2v‡’F†W’&VB27WBÖ÷WG27FVB–âg&öçBöb¢òò–çFVBfÆö÷"&F†W"F†âV÷ÆR7FæF–æröâ—Bâ6ÖR†VÇW"Â6òF†W¢òò&RÆ—B'’F†R6ÖR'VÆRâF†R÷&6ÆR†æw2g&öÒ—G26&ÆW2æB†2æð¢òòfVWBFò7FæBöâÂ6ò—BvWG2æöæR(	BF†R6ÖRW†6WF–öâw&÷VæFVF ¢òòÇ&VG’Ö¶W2f÷"—BGvòÆ–æW2F÷vâà¢–b‚‡2æW‡G&ÓÒvÖöæòrÇÂ„å5õDÄÂæÖöæòbb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’’’bbG—Vöb6öçF7E6†F÷rÓÓÒvgVæ7F–öâp¢bb‡G—VöbrÓÒwVæFVf–æVBrbbræ'E&ö&R’’°¢6öçF7E6†F÷r†2Â2ç‚²2çrò"Â2ç’²2æ‚Â2çr¢„å5õDÄÅ·2æW‡G&ÒòãR¢ãs"’Âã3B“°¢Ð¢òòF†Rvö¶VâF–æ¶W"—2Btõ$²†÷væW#¢'7F'Bv÷&¶–æröâF†RF&ÆR"’(	@¢òò–â†—2FVâ†Rf6W2†—2&Væ6‚öâF†R&–v‡BÂæBöæÇ’GW&ç2g&öÒ—@¢òòv†Vâ6†R7GVÆÇ’FÆ·2Fò†–ÒâWfW'’÷F†W"å2f6W2F†R6Bà¢6öç7BD&Væ6‚ÒÆ—fRbbç4¶W’‡2’ÓÓÒt'Ç&F6†WBrbbFÆ¶–æs°¢6öç7BfF—"ÒD&Væ6‚ò¢‚‡Æ–W"bbÆ–W"ç‚²"Â2ç‚’òÓ¢“°¢òòD„RD”ä´U"•2ÄDR4UBÂäõB$õrâG&uF–æ¶W"÷vç2†—2÷6W2Â†—0¢òòF–2æB†—2fVçB‡6VRF†R&Æö6²&÷fRç4¶W’“²—B&WGW&ç2fÇ6RVçF–À¢òòF†RÆFW2ÆæBæBF†RFÆ26÷fW'2F†÷6Rg&ÖW22—BÇv—2F–Bà¢òò—B&WÆ6W2F†RFÆ2UdU%•t„U$R†R—2v¶RÂæ÷BöæÇ’–â†—2FVã ¢òò†—2&÷röâç5óg–r—2F†RöæRF†R¶W–W"Væ6†VBCRãbRöbF†R&öG¢òò÷WBöbÂ6òF†R&ö÷F‚v26†÷v–ærF†R&ööÒF‡&÷Vv‚†—26†W7Bà¢òòD„R¤ô"Âf÷"WfW'–öæRF†RF–æ¶W"w2&VæFW&W"FöW2æ÷B÷vâ(	B6VRå5ô¤ô"à¢òò—B'Vç2öæÇ’v†–ÆR6†R—2æ÷B7FæF–ær÷fW"F†VÒæBæ÷BFÆ¶–ærÂæ@¢òò—BG&—fW2F†RGW&çF&ÆRätÄRÂv†–6‚—2F†RöæR–V6Röbfö6'VÆ'¢òòF†W6R&öF–W2†fRF†Bæ÷F†–ærv2W6–ærà¢6öç7Bç4'W7’ÒÆ—fRbbFÆ¶–ærbbæV$ç2‡2“°¢6öç7B¦ö$6öÂÒç4'W7’òç4¦ö$6öÂ‡2Âç4GB‡2’’¢‡2åö¦ö"ÒçVÆÂÂçVÆÂ“°¢òòtõ$²$TB•2D„R5E$•âGvVÇfRg&ÖW2öbF†—2Ö6†–æRFö–ær—G2÷và¢òò¦ö"&VBç’ævÆRöb—B7FæF–ær7F–ÆÂÂ6òv†VâF†R&VB6—2v÷&²æ@¢òòF†R7G&—†2ÆæFVBÂF†B—2v†BG&w3²F†RGW&çF&ÆR6÷fW'2WfW'¢òò÷F†W"&VBæBWfW'’g&ÖR&Vf÷&RF†R'B'&—fW2à¢òòÔUDÂÂäõB45$(	B6VRå5ôÄôô²òç56†VVâ–âÖVF–æ§2â&÷VæBF†R&öG¢òòöæÇ“¢F†Rf–ÇFW"—26WB†W&RæBF¶VâöfbF†RÖöÖVçB—B†2G&vâà¢6öç7BÖWFÂÒÆ—fRbb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’bbræ'E&ö&P¢bbG—Vöb2æf–ÇFW"ÓÓÒw7G&–ærrbbG—Vöbå5ôÄôô²ÓÓÒw7G&–ærs°¢6öç7Bf–ÇFW#ÒÖWFÂò2æf–ÇFW"¢çVÆÃ°¢–b†ÖWFÂ’°¢2æf–ÇFW"ÒG—Vöbç4Æöö²ÓÓÒvgVæ7F–öâròç4Æöö²‡2æW‡G&’¢å5ôÄôô³°¢å5õ4„TTâæ²Òå5ôÄôôµõ”åDTE·2æW‡G&Òòå5õ4„TTåôµõ”åDTB¢å5õ4„TTåô³°¢å5õ4„TTâæöâÒ‡G—Vöb&–6„²ÓÓÒvçVÖ&W"rò&–6„²¢’âã3°¢å5õ4„TTâçBÒW&f÷&Öæ6Rææ÷r‚’ò²‡2ç‚R“r’¢ã3°¢Ð¢ÆWB7G&—G&WrÒfÇ6S°¢6öç7BFÆÂÒå5õDÄÅ·2æW‡G&Òbb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’òå5õDÄÅ·2æW‡G&Ò¢çVÆÃ°¢–b†ç4'W7’bb2åö¦ö"bb2åö¦ö"çv÷&²bb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’’°¢6öç7BÒG—VöbFÆ4öbÓÓÒvgVæ7F–öârbbFÆ4öb‡2æW‡G&“°¢6öç7B¶²Ò„bbç7V%·2æW‡G&Òbbç7V%·2æW‡G&Òæ²’ÇÂãC°¢6öç7Bæ2Òç4Æö÷6VÆÇ2‡2æW‡G&“°¢7G&—G&WrÒG&u7G&—6VÆÂ†2Âå5ôÄôõ·2æW‡G&ÒÀ¢ÖF‚æfÆö÷"‡2åö¦ö"ç‚ÇÂ’Âæ2À¢2ç‚²2çrò"Â2ç’²2æ‚²&ö#"¢ãB²‡FÆÂòFÆÂç6–æ²¢’ÂFÆÂòFÆÂæ‚¢2æ‚¢¶²À¢fF—"Â“°¢–b‡7G&—G&Wr’ræç4g&ÖRÒ2æW‡G&²s¢r²‚‚„ÖF‚æfÆö÷"‡2åö¦ö"ç‚ÇÂ’Ræ2’²æ2’Ræ2“°¢Ð¢òòââææBöæRv†÷6Rf–ÆÖVB&öG’—2F†RôäÅ’vööB–7GW&Röb—BvV'2F†@¢òò&öG’F†R&W7BöbF†RF–ÖRFöò„å5õDÄÂ“¢&VF–ærÂv†–ÆR6†R7FæG2'¢òò÷"7V·2Fò—BÂg&öÒF†R†ÆböbF†RF¶Rv†W&RF†Rv÷&²—2–â†æBà¢òò—G2÷vâÆFW2f—'7C¢&W7F–ærv†–ÆRVç÷vW&VBÂF†RFÆ¶–ær—"v†–ÆP¢òò6†R7V·2Fò—BâVçF–ÂöæR†2ÆæFVBF†RF¶R7FæG2–â‡Vç÷vW&VBÀ¢òò—G2f—'7B6VÆÃ¢†æG2F÷vâÂF†R67&VVâfÆBÆ–æR’à¢–b‚7G&—G&WrbbFÆÂbb‡FÆÂç&W7BÇÂFÆÂçFÆ²’’°¢6öç7B²ÒÆ—fRòFÆÂç&W7B¢FÆ¶–ærbbFÆÂçFÆ²òFÆÂçFÆµ´ÖF‚æfÆö÷"‡W&f÷&Öæ6Rææ÷r‚’òòFÆÂæ&VB’RFÆÂçFÆ²æÆVæwF…Ò¢çVÆÃ°¢–b‡²’°¢7G&—G&WrÒG&u7G&—6VÆÂ†2Â²ÂÂÂ2ç‚²2çrò"Â2ç’²2æ‚²&ö#"¢ãB²FÆÂç6–æ²ÂFÆÂçÆFT‚ÂfF—"Â“°¢–b‡7G&—G&Wr’ræç4g&ÖRÒ2æW‡G&²s¢r²³°¢–b‡FÆ¶–ærbbFÆÂçFÆ²’f÷"†6öç7B²öbFÆÂçFÆ²’ÖVF–fWF6‚†²Â“²òò&÷F‚Â6òF†R—"æWfW"6†÷w2†Æ`¢Ð¢Ð¢–b‚7G&—G&WrbbFÆÂ’°¢6öç7Bæ2Òç4Æö÷6VÆÇ2‡2æW‡G&’Â7âÒFÆÂç&VE³ÒÒFÆÂç&VE³Ó°¢6öç7BRÒÖF‚æfÆö÷"‡W&f÷&Öæ6Rææ÷r‚’ò¢‡FÆ¶–æròFÆÂæg5³Ò¢FÆÂæg5³Ò’’R‡7â¢"“°¢6öç7B6VÆÂÒÆ—fRòFÆÂç&VE³Ò²‡RÃÒ7âòR¢7â¢"ÒR’¢°¢7G&—G&WrÒG&u7G&—6VÆÂ†2Âå5ôÄôõ·2æW‡G&ÒÂ6VÆÂÂæ2À¢2ç‚²2çrò"Â2ç’²2æ‚²&ö#"¢ãB²FÆÂç6–æ²ÂFÆÂæ‚ÂfF—"Â“°¢–b‡7G&—G&Wr’ræç4g&ÖRÒ2æW‡G&²s¢r²6VÆÃ°¢Ð¢6öç7B6†VWDG&WrÒÆFTG&WrÇÂ7G&—G&WrÇÀ¢†Æ—fRbb2æW‡G&ÓÓÒw&F6†WBrbbG&uF–æ¶W"†2Â2ÂFÆ¶–ær’’ÇÀ¢‚‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’b`¢G&tFÆ2†2Â2æW‡G&ÂfF—"À¢2ç‚²2çrò"Â2ç’²2æ‚²&ö#"¢ãBÂ2æ‚Â°¢C¢W&f÷&Öæ6Rææ÷r‚’ò²‡2çBÇÂ’¢ãrÀ¢òòF†R÷&6ÆR†æw2g&öÒ—G26&ÆW2æB†2æòfVWBFò7FæBöà¢ÖöFS¢2æW‡G&ÓÓÒvÖöæòròw7v’r¢v'&VF†RrÀ¢w&÷VæFVC¢2æW‡G&ÓÒvÖöæòrÀ¢6öÃ¢¦ö$6öÂÀ¢Ò’“°¢–b†ÖWFÂ’²2æf–ÇFW"Òf–ÇFW#²å5õ4„TTâæöâÒfÇ6S²Ð¢2ç6fR‚“²2çG&ç6ÆFR‡2ç‚²2çrò"Â2ç’²2æ‚²&ö#"¢ãB“°¢–b†fF—"Â’2ç66ÆR‚ÓÂ“²òòf6RF†R6B†÷"F†R&Væ6‚(	B6VRfF—"¢–b‡FÆ¶–ær’°¢6öç7BGÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òC’¢ãS°¢2ç6fR‚“²2ç66ÆR‡Æ–W"bbÆ–W"ç‚²"Â2ç‚òÓ¢Â“°¢gG‡B‚~(
brÂÂ×2æ‚ÒBÂRÂw&v&ƒ#3Ã#CRÃ#SRÂr²ƒãB²G¢ãR’²r’r“°¢2ç&W7F÷&R‚“°¢Ð¢6öç7B–BÒ2æW‡G&°¢òòÖ&–VçB6†&7FW"Ö÷F–öà¢–b†–BÓÓÒw6W'fòrbb6†æ6RƒãR’’FE'B‡2ç‚²2çrò"²bÂ2ç’²"Â&æB‚ÓRÂR’Â&æB‚ÓCÂÓ#’ÂãrÂw&v&ƒ#Ã#Ã#ÃãR’rÂ2ÂÓ3“°¢–b†–BÓÓÒw&F6†WBrbb6†æ6Rƒã"’’FE'B‡2ç‚²2çrò"ÒBÂ2ç’²BÂ&æB‚ÓÂ’Â&æB‚ÓcÂÓ3’ÂãRÂr6ffCsfrÂ"Â3ÂG'VR“°¢–b†–BÓÓÒvÖöæòrbb6†æ6RƒãR’’FE'B‡2ç‚²2çrò"²&æB‚Ó‚Â‚’Â2ç’²2æ‚ÒBÂÂ&æB‚ÓCRÂÓ#R’ÂãbÂr3Sv†fbrÂãbÂÂG'VR“°¢–b†–BÓÓÒw6vRrbb6†æ6Rƒã2’’FE'B‡2ç‚²2çrò"²&æB‚ÓbÂb’Â2ç’²&æBƒÂ#’Â&æB‚Ó‚Â‚’Â&æB‚ÓBÂÓB’Âã’Âr3–fS†fbrÂãbÂÂG'VR“°¢–b†–BÓÓÒwF6‚rbb6†æ6RƒãR’’FE'B‡2ç‚²2çrò"²&æB‚ÓbÂ’Â2ç’²2æ‚Ò‚Â&æB‚ÓCÂC’Â&æB‚ÓsÂÓ#’Âã2Âr6ffC†rÂ"ÂSÂG'VR“°¢–b†–BÓÓÒvÇVÖVârbb6†æ6Rƒãb’’FE'B‡2ç‚²2çrò"Â2ç’²"Â&æB‚ÓBÂB’Â&æB‚Ó#ÂÓb’ÂãrÂr3vFfc–rÂã‚ÂÓ‚ÂG'VR“°¢òòF†R7WGFW"w2w&—BdÄÅ3¢WfW'—F†–ærVÇ6R–âF†R67B6†VG2Wv&@¢òò††VBÂÆ–v‡BÂ7FF–2’æB†W'2—27FöæRGW7B6öÖ–æröfb7W@¢–b†–BÓÓÒv¶W&brbb6†æ6Rƒãb’’FE'B‡2ç‚²2çrò"Ò"Â2ç’²2Â&æB‚ÓBÂb’Â&æB‚Ó#bÂÓB’ÂãSRÂr6VcffbrÂãRÂÂG'VR“°¢–b‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’bbG&t†W&ôå2†2Â–BÂ2’’°¢òòF†RöG—76W’†2—G2÷vâV÷ÆR(	B&ö&VBÂ‡VÖâÂw&VV²âF†RÖ6†–æP¢òòföÆ²&VÆ÷r&VÆöærFòF†RFWF‡2æB7F’F†W&Rà¢ÒVÇ6R–b‚6†VWDG&Wr’°¢òòF†R†æBÖG&vâ÷&–v–æÇ2Â7F–ÆÂ†W&RæB7F–ÆÂ6÷'&V7C¢F†W’&Rv†@¢òòF†RvÖR6†÷w2v†–ÆRF†R6†VWB—2ÆöF–ærÂæBöâç—F†–ærF†@¢òò6ææ÷BFV6öFR—BBÆÀ¢G&tå4&öG’†2Â–BÂW&f÷&Öæ6Rææ÷r‚’ò²‡2çBÇÂ’¢ãrÂFÆ¶–ær“°¢Ð¢2ç&W7F÷&R‚“°¢–b‚Æ—fR’°¢–b†F–ÖÖVB’°¢2ç&W7F÷&R‚“²òò6Æ÷6RF†Rw&—66ÆR6fP¢2æf–ÇFW"ÒvæöæRs°¢òòD„RE””är5DEU2ÄÕâ—BW6VBFò$RF†R&öG’w2Ç†VÇ6–ær(	@¢òòv†–6‚—2v†BÖFRF†Rv†öÆRÖ6†–æR&VB2v†÷7Bâæ÷rF†R&öG¢òò7F—26öÆ–BæBF†RÆ×—26ÖÆÂÖ&W"VÖ&W"BF†R6†W7BÀ¢òò'&VF†–ær6Æ÷vÇ’ÂG&vâFF—F—fVÇ’÷fW"F†RF&²à¢6öç7BÆ×²ÒãR²ãR¢ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò“²‡2çBÇÂ’“°¢6öç7BÆ×‚Ò2ç‚²2çrò"ÂÆ×’Ò2ç’²2æ‚¢ãC#°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BÆ×rÒ2æ7&VFU&F–Äw&F–VçB†Æ×‚ÂÆ×’ÂÂÆ×‚ÂÆ×’Â“°¢Æ×ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#ÃÂr²ƒã#‚²Æ×²¢ã#B’çFôf—†VBƒ2’²r’r“°¢Æ×ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃƒÃcÃ’r“°¢2æf–ÆÅ7G–ÆRÒÆ×s²2æ&Vv–åF‚‚“²2æ&2†Æ×‚ÂÆ×’ÂÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#3ÃsÂr²ƒãCR²Æ×²¢ã3R’çFôf—†VBƒ2’²r’s°¢2æ&Vv–åF‚‚“²2æ&2†Æ×‚ÂÆ×’ÂãrÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢Ð¢òòæBF†R&ö×BF†BF†—2öæR6â&Rf—†VB(	BâÖ&W"—÷fW"F†P¢òò†VBÂöæÇ’v†–ÆR6†R7GVÆÇ’†26VÆÂFò7VæBâv—F†÷WBF†P¢òò6öæF—F–öâ—B—2VW7BÖ&¶W#²v—F‚—BÂ—B—2âç7vW"à¢–b†–çd6÷VçB†ç46VÆÄ—FVÒ‡2’’â’°¢òòF†R÷væW"vÆ¶VB7G&–v‡B7BF†—2BW‚âF&²Væ—B6†R6à¢òòf—‚—2F†RÖ÷7B–×÷'FçBF†–ær–âF†R&ööÓ¢F†R——2$T4ôà¢òòæ÷r(	BÆ–v‡B6†gBWg&öÒF†R&öG’Â'&VF†–ær&–ær&÷VæB—BÀ¢òòæBF†R&öÇB&–F–ærF†RF÷â7F–ÆÂ6öæF—F–öæÂöâF†R6VÆÂÂ6ò—@¢òò7F—2âç7vW"æBæWfW"&V6öÖW2VW7BÖ&¶W"à¢òòÔ$´U"õdU"„”ÒÂäUdU"t4‚5$õ52„”Ò†÷væW"Â##bÓ‚Ó#“ ¢òò'F†R6†&7FW'2vW&R§W7B&ÇW''’æBgVÆÂöbÆ–v‡Bâââæ÷F†–ær—0¢òò6†÷v–ær"’âF†R&V6öâv2âDD•D•dR6öÇVÖâG&vâg&öÒ&÷fR†—0¢òò†VBF÷vâF‡&÷Vv‚†—2VçF—&R&öG’ÂãG‚†—2v–GF‚(	BæBFF—F—fP¢òòÆ–v‡B†2æòVFvR„%Eô$”$ÄR*s2’Â6ò—BF–Bæ÷BÆ–v‡B†–ÒÂ—@¢òòF—76öÇfVB†–ÒâÖV7W&VB–âF†RFVã¢ÆVv–&ÆR&Ö÷W&VBf–wW&Rv—F€¢òò†VÆÖWBÂ6†÷VÆFW"Æ–æRæBÆ—B6†W7BvVçBFòfVGW&VÆW70¢òòvöÆBÆ÷¦VævRÂæBF†R6B7FæF–ær&W6–FR†–ÒvVçBv—F‚—Bà¢òð¢òòF†R¦ö"—2Væ6†ævVB(	BF†—2Væ—B6â&Rf—†VBæB6†R—2†öÆF–æp¢òòF†R6VÆÂ(	B6ò—B—27F–ÆÂ&VÒÂ&–æræB&öÇBÂæB—B7F–ÆÀ¢òò†2Fò&Rf–æF&ÆRB&Òw2ÆVæwF‚öâ†öæRâ—B6–×Ç’5Dõ2@¢òò„•2„TBâF†R&VÒ7FæG2&÷fR†–ÒÂ'&–v‡FW7B§W7B÷fW"F†P¢òò†VÆÖWC²F†R&–ær—2öâF†RfÆö÷"†R—27FæF–æröã²F†R&öÇB&–FW0¢òòF†RF÷âWfW'—F†–ærF†BF÷V6†W2F†R&öG’—2vöæRÂæB&V6öà¢òò÷fW"6†&7FW"ç–öæR6â6VR&VG22Ö&¶W"&F†W"F†â2¢òòÆ–v‡F–ærfVÇBà¢òð¢òòäB•B•2ä4„õ$TBDòD„R$ôE’D„B•2E$tâÂäõBD„R$õ‚D„@¢òò4ôÄÄ”DU2âF†—2—2v‡’F†Rv6‚ÆæFVBv†W&R—BF–BÂæB—Bv0¢òòæWfW"GVæ–ær&ö&ÆVÓ¢âå2w2VçF—G’&÷‚—2—G2dTUBÂæBF†P¢òòf–wW&R—2G&vâg&öÒâFÆ26VÆÂ66ÆVB'’F†B6†&7FW"w2÷và¢òò²â&F6†WBw2&÷‚—2Sb‚FÆÂæB†—2²—2"ãbÂ6ò†R7FæG0¢òòCb‚†–v‚æB†—2†VB—2cb‚$õdR2ç’âWfW'’öfg6WB†W&P¢òòv2ÖV7W&VBF÷vâg&öÒ2ç’(	B6ò#‚‚÷fW"†—2†VB"v2Gvð¢òòF†—&G2öbF†Rv’F÷vâ†—26†W7BÂæB6†gBF†B&âg&öÐ¢òò2ç’ÒcFò†—2fVWB7F'FVBB†—27FW&çVÒâ6ÖR&—F†ÖWF–2F†P¢òò&–Ò†Æò&÷fRÇ&VG’FöW3²—B—2FöæR†W&RFöò&F†W"F†à¢òò77VÖVBÂ&V6W6RF†R²F–ffW'2W"6†&7FW"æBÖ&¶W"F†B—0¢òò&–v‡Bf÷"öæRæBw&öærf÷"F†RæW‡B—2F†R6ÖR'Vrv–âà¢6öç7B³"ÒG—VöbFÆ4öbÓÓÒvgVæ7F–öârbbFÆ4öb‡2æW‡G&“°¢6öç7B¶³"Ò„³"bb³"ç7V%·2æW‡G&Òbb³"ç7V%·2æW‡G&Òæ²’ÇÂãC°¢6öç7B†VE’Ò2ç’²2æ‚Ò2æ‚¢¶³#°¢6öç7B‚Ò2ç‚²2çrò"Â’Ò†VE’Ò#"²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3#’¢3°¢6öç7BS"ÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3’¢ãS°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B6†gBÒ2æ7&VFTÆ–æV$w&F–VçBƒÂ†VE’Òs‚ÂÂ†VE’²"“°¢6†gBæFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#ÃÃ’r“°¢6†gBæFD6öÆ÷%7F÷ƒãsBÂw&v&ƒ#SRÃ#BÃ#Âr²ƒãB²S"¢ã’²r’r“°¢6†gBæFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#BÃ#Ã’r“°¢2æf–ÆÅ7G–ÆRÒ6†gC°¢2æf–ÆÅ&V7B‡‚Ò2çr¢ãC"Â†VE’Òs‚Â2çr¢ãƒBÂƒ“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#BÃ#Âr²ƒã#R²S"¢ã3R’²r’s°¢2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡‚Â2ç’²2æ‚Â2çr¢ã’²S"¢bÂrÂÂÂr“²2ç7G&ö¶R‚“°¢6öç7BvrÒ2æ7&VFU&F–Äw&F–VçB‡‚Â’ÂÂ‚Â’Â#“°¢vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#3bÃc‚Ããƒ"’r“°¢vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃƒÃcÃ’r“°¢2æf–ÆÅ7G–ÆRÒvs²2æ&Vv–åF‚‚“²2æ&2‡‚Â’Â#ÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢gG‡B‚~)ªrÂ‚Â’²RÂRÂr3&#br“°¢Ð¢Ð¢Ð¢Ð¢òòD„Rtõ$²D$ÄR†÷væW#¢'F†RF&ÆR&V†–æB—BÂWfVâF†÷Vv‚—Bw2'BöbF†P¢òò–ÖvRÂ–÷R6†÷VÆB7&VFRâö&¦V7B–âF†R6ÖR6†RÂF†R6ÖR6—¦RÂW@¢òò—B–âg&öçBöb—B2âW‡FVç6–öâ(	BF†—2—2v†W&RF†Rå2v–ÆÂ7F'@¢òòv÷&¶–æröâF†R7v÷&BÂg&öÒF†R7'—7FÂ"’âF†Rö&¦V7B•2F†R–çF–ærw0¢òò÷vâ&Væ6ƒ¢F†RÆ×Æ—Bv÷&¶&Væ6‚&Vv–öâöbFVä–çFW&–÷"Â7&÷VBæB7Föö@¢òòöâF†RFVâfÆö÷"B&F6†WBw2&–v‡B†æB(	B6ÖR6†RæB6—¦R'¢òò6öç7G'V7F–öâÂG&vâgFW"F†R7FF–726ò—B7FæG2–âg&öçBöb†–ÒâF†P¢òòf÷&v–æröbF†R7'—7FÂ†Vç2†W&RâFVF–6FVBf—&VBö&¦V7BÆFR—0¢òò*s'"öâD„Rd•$”ärÄ•5C²F†—27&÷—2—G27FæBÖ–âæB—G2&VfW&Væ6Rà¢–b„rç&ööÔ–BÓÓÒt"r’°¢òòôâD„RdÄôõ"4„R5DäE2ôâ†÷væW"Â##bÓÓC¢'F†RF&ÆRÂF†Rå2æ@¢òòÖRÂvR&RÆÂöâF–ffW&VçBÆWfVÇ2âââ—BÆöö·2Æ–¶R’vÒ7FæF–æröâF†P¢òòÆVröbF†RF&ÆR"’âF†—2&VB†‚Ò’¢D”ÄR²b(	BF†R&÷GFöÒ&÷röbF†P¢òòg&ÖRÂv†–6‚—2'W&–VB&ö6²âg&ÖR‚’Ö¶W2F†RfÆö÷"Etò&÷w2FVWÂ6ð¢òò&öF–W27FæBöâF†RF÷öb&÷r‚Ò"ÂÆ–gFVBv–â'’F†R7W&f6R7W'fP¢òò†w&÷VæD6öÇVÖäB“¢6†RÖV7W&VBS‚&÷fRF†RF&ÆRw2fVWBâF†RF&ÆP¢òòæ÷rF¶W2—G2Æ–æRg&öÒF†R6ÖR†V–v‡Ff–VÆBF†R&öF–W2&RWBöâà¢6öç7BgF÷Ò„rç&ööÔFVbæ‚Ò"’¢D”ÄS°¢òòââçVæFW"$õD‚ÆVw2ÂæB—B7FæG2öâF†RÆ÷vW"öbF†RGvó¢ÆVrÖ’6–æ²¢òò—†VÂ÷"Gvò–çFòF†R7W'fRÂ'WBæV—F†W"—2WfW"ÆVgB–âF†R— ¢ÆWBF"ÒgF÷°¢–b‡G—Vöbw&÷VæD6öÇVÖäBÓÓÒvgVæ7F–öâr’°¢6öç7B†ÆbÒDTåõD$ÄUô‚¢ƒBò2’¢ãC°¢6öç7BvÂÒw&÷VæD6öÇVÖäBƒ#"ãb¢D”ÄRÒ†Æb’Âw"Òw&÷VæD6öÇVÖäBƒ#"ãb¢D”ÄR²†Æb“°¢òò6öÇVÖâv†÷6R7W&f6R—2F†RF&ÆWF÷ÆVFvR—G6VÆb‡F–ÆRF÷&÷fRF†P¢òòfÆö÷"’†2fÆBfÆö÷"VæFW"—C¢F†R7W'fRF†W&R&VÆöæw2FòF†RÆVFvP¢6öç7BfÂÒÓâÇÂ³ÒÂgF÷ÒògF÷¢ÖF‚æÖ–â†gF÷Â³Ò“°¢F"ÒÖF‚æÖ‚†fÂ†vÂ’ÂfÂ†w"’’²°¢Ð¢òò*s'"d•$TC¢F†R&VÂf÷&vR×F&ÆRÆFR7FæG2–âF†RÖöÖVçB—BFV6öFW3°¢òòF†R–çF–ærÖ7&÷7FæBÖ–â&VÆ÷r¶VW2F†R&ööÒv†öÆRVçF–ÂF†Vâà¢–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚‚vf÷&vUF&ÆRr“°¢6öç7Bd–ÒÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôræf÷&vUF&ÆS°¢–b†d–Òbbd–ÒææGW&Åv–GF‚bbG—VöbG&uÆFTæ6†÷&VBÓÓÒvgVæ7F–öâr’°¢–b‡G—Vöb6öçF7E6†F÷rÓÓÒvgVæ7F–öâr’6öçF7E6†F÷r†2Â#"ãb¢D”ÄRÂF"Â“RÂãR“°¢G&uÆFTæ6†÷&VB†2Âvf÷&vUF&ÆRrÂ#"ãb¢D”ÄRÂF"ÂDTåõD$ÄUô‚ÂfÇ6R“°¢ÒVÇ6R–b‡G—Vöbv÷&µF&ÆUÆFRÓÓÒvgVæ7F–öâr’°¢6öç7BD–ÒÒv÷&µF&ÆUÆFR‚“°¢–b‡D–Ò’°¢6öç7BD‚ÒDTåõD$ÄUô‚ÂErÒD‚¢‡D–ÒææGW&Åv–GF‚òD–ÒææGW&Ä†V–v‡B“°¢6öç7BG‚Ò‚ãb¢D”ÄS°¢òò6†F÷rf—'7C¢F†RfVF†W&VBÆVw2ÆWB—B6†÷rF‡&÷Vv‚Âv†–6‚—2v†@¢òò&ö÷G2F†R&Væ6‚öâF†RFVâfÆö÷"–ç7FVBöbfÆöF–ær÷fW"—@¢–b‡G—Vöb6öçF7E6†F÷rÓÓÒvgVæ7F–öâr’6öçF7E6†F÷r†2ÂG‚²Er¢ãRÂF"ÂEr¢ã3bÂãR“°¢2æG&t–ÖvR‡D–ÒÂG‚ÂF"ÒD‚ÂErÂD‚“°¢Ð¢Ð¢Ð¢òòF†R÷Væ–ærw2V÷ÆRæB&÷2–âF†Rv÷&ÆC¢6W'fòw27VRÂF†RöBw2&–æp¢–b‡G—VöbG&t÷Væ–æuv÷&ÆBÓÓÒvgVæ7F–öâr’G&t÷Væ–æuv÷&ÆB‚“°¢òò–çFW&7B†–çB(	Bæ÷Bv†–ÆRÆW76öâ—26¶–ærf÷"6öÖWF†–ærVÇ6S¢¢òò%FÆ²"Æ&VÂ÷fW"&F6†WBv†–ÆRF†R6†—6—2&†öÆB„TÂ"—26V6öæ@¢òò–ç7G'V7F–öâÂæBF†R&W72—BæÖW2v÷VÆB&R&VgW6VBç—v¢–b„rææV"bbrç7FFRÓÓÒuÄ’rbbrç&V6†&vRbb‡G—VöbGWDÆÆ÷w2ÓÒvgVæ7F–öârÇÂGWDÆÆ÷w2‚t”åBr’’’°¢6öç7B2ÒrææV#°¢6öç7BÆ&VÂÒ2çG—RÓÓÒw&W67VRròB„rç6fRæfÆw2æ7'—7FÂòw7F÷'•ö6ÆVç6Rr¢w7F÷'•ö&–æF–ærr’¢2çG—RÓÓÒvç2ròB‚wFÆ²r’¢2çG—RÓÓÒv&Væ6‚ròB‚w&W7Br’¢2çG—RÓÓÒwFW&ÒròB‚w&VBr’¢2çG—RÓÓÒw&–FFÆRròB‚w&Eö†–çBr’¢2çG—RÓÓÒw6V7&WBròB‚w6V7&WEö†–çBr’¢2çG—RÓÓÒwG&–ÂròB‚wGEö÷Vâr’¢2çG—RÓÓÒwfVÇBròB‚wfVÇEö†–çBr’¢‡G—Vöb³$æV$Æ&VÂÓÓÒvgVæ7F–öârbb³$æV$Æ&VÂ‡2’’ÇÂ‡G—Vöb7tæV$Æ&VÂÓÓÒvgVæ7F–öârbb7tæV$Æ&VÂ‡2’’ÇÂ‡G—Vöb‡VÔæV$Æ&VÂÓÓÒvgVæ7F–öârbb‡VÔæV$Æ&VÂ‡2’’ÇÂB‚v÷Vâr“°¢òò'´”åGÒ(	BFÆ²#¢F†RÆ&VÂæÖW2F†—2Æ–W"w2÷vâ–çFW&7B6öçG&öÂ(	@¢òòæBv†BF†R&W72v–ÆÂ7GVÆÇ’Dò†7v—F6†VBÖöfb6W'fò—2vö¶Vâ¢6öç7BöÂÒG—Vöb÷æV$Æ&VÂÓÓÒvgVæ7F–öârò÷æV$Æ&VÂ‡2’¢çVÆÃ°¢òòââæ÷fW"F†R„TBF†B—2G&vâÂæ÷BF†RfVWB&÷ƒ¢Ö6†–æR×W'6öâ—0¢òòG&vâB—G2FÆ266ÆRÂæBÆ&VÂBF†R&÷‚F÷6BöâF†R6@¢ÆWBÇ’Ò2ç’Òƒ°¢–b‡2çG—RÓÓÒvç2rbbG—VöbFÆ4öbÓÓÒvgVæ7F–öâr’°¢6öç7BÒFÆ4öb‡2æW‡G&’Â¶²Òbbç7V%·2æW‡G&Òòç7V%·2æW‡G&Òæ²¢°¢Ç’ÒÖF‚æÖ–â†Ç’Â2ç’²2æ‚Ò2æ‚¢¶²Ò“°¢òò‚ââææB÷fW"F†R†VBöb&öG’G&vâFÆÆW"F†â—G2FÆ2&÷r(	Bå5õDÄÂ¢–b„å5õDÄÅ·2æW‡G&Òbb‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’’Ç’ÒÖF‚æÖ–â†Ç’Â2ç’²2æ‚Òå5õDÄÅ·2æW‡G&Òæ‚Ò‚“°¢Ð¢6öç7BÇBÒöÂÇÂÆ&VÃ°¢gG‡B‡G—Vöb7FÄf–ÆÂÓÓÒvgVæ7F–öârò7FÄf–ÆÂ†ÇB’¢ÇBÂ2ç‚²2çrò"ÂÇ’Â2Âr6VVc6frÂv6VçFW"rÂw&v&ƒ#Ã##Ã#SRÃã‚’r“°¢Ð§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòDT4„”ärD„RDTÄÂ(	Böæ6RÂæBF†VâæWfW"v–ââF†Rf—'7BÆö÷6R&ö6²Æ–W ¢òò7FæG2æW‡BFò6—2÷WBÆ÷VBv†BFòFò&÷WB—BâF†RÖöÖVçBöæR—2'&ö¶VâÀ¢òòç—v†W&RÂF†—27F÷2f—&–ærf÷"F†R&W7BöbF†R6fS¢g&öÒF†VâöâF†R6VÐ¢òò—G6VÆb—2F†RöæÇ’F†–ærF†BFVÆÇ2–÷RÂv†–6‚—2v†BÖ¶W2F†R&W7BöbF†P¢òòf7F÷'’v÷'F‚Æöö¶–ærBà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„Rt$ä”ärâF†RFVWF‚F†V×6VÇfW2&R&¶VB–çFòF†RF–ÆRÆ–W"Â6òF†R'@¢òòF†B†2FòÔõdRÆ—fW2†W&S¢26†R6öÖW2æV"Â†VB&—6W2öfbF†R&–Âæ@¢òòF†Rö–çG26F6‚F†RÆ–v‡Bâ†¦&BF†B&V7G2Fò–÷R&V–ær6Æ÷6R&VG20¢òòv&Röb–÷RÂæBF†B—2Ö÷7Böbv†BÖ¶W2öæR–çF–Ö–FF–ærà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦gVæ7F–öâG&u7–¶TÖVæ6R‚’°¢–b‚Æ–W"ÇÂÆ–W"æFVBÇÂræw&–B’&WGW&ã°¢6öç7B7‚ÒÆ–W"ç‚²Æ–W"çrò"Â7’ÒÆ–W"ç’²Æ–W"æ‚ò#°¢6öç7BCÒÖF‚æfÆö÷"‡7‚òD”ÄR’ÂCÒÖF‚æfÆö÷"‡7’òD”ÄR“°¢6öç7Bæ÷rÒW&f÷&Öæ6Rææ÷r‚“°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢f÷"†ÆWBG’ÒCÒ3²G’ÃÒC²C²G’²²’f÷"†ÆWBG‚ÒCÒS²G‚ÃÒC²S²G‚²²’°¢–b‡F–ÆTB‡G‚ÂG’’ÓÒuâr’6öçF–çVS°¢6öç7B‚ÒG‚¢D”ÄRÂ’ÒG’¢D”ÄS°¢6öç7BBÒÖF‚æ‡—÷B…‚²bÒ7‚Â’²bÒ7’“°¢6öç7B²Ò6Æ×ƒÒBòsÂÂ“°¢–b†²ÃÒã’6öçF–çVS°¢òò†VBöfbF†R&–ÂÂ'&VF†–æp¢6öç7BRÒãSR²ÖF‚ç6–â†æ÷rò#c²G‚¢ãr’¢ãCS°¢2ævÆö&ÄÇ†Ò²¢²¢ƒãb²R¢ãb“°¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçBƒÂ’²D”ÄRÂÂ’Ò"“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃSÃƒÃã’’r“²ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃSÃƒÃ’r“°¢2æf–ÆÅ7G–ÆRÒs²2æf–ÆÅ&V7B…‚Ò"Â’Ò"ÂD”ÄR²BÂD”ÄR²"“°¢òòF†RÖVÇB'&VF†W2Æ–v‡BWv&C²F†RG&Væ6‚vÆ÷w2Æöær—G2&–À¢2ævÆö&ÄÇ†Ò²¢ƒã"²R¢ã2“°¢2æf–ÆÅ7G–ÆRÒrç&ööÔFVbç¦öæRÓÓÒt2ròr6ffC†r¢r6ffCCbs°¢2æf–ÆÅ&V7B…‚²"Â’²D”ÄRÒÂD”ÄRÒBÂ"“°¢Ð¢2ç&W7F÷&R‚“°§Ð¦gVæ7F–öâG&t'&V´†–çB‚’°¢–b‚Æ–W"ÇÂÆ–W"æFVBÇÂræw&–B’&WGW&ã°¢G&t¶æö6·2‚“°¢òòEtòÄU54ôå2ÂEtòu4TTârdÄu2‡6VR'&VµF–ÆR“¢F†RvÆÂw2&ö×B&WF—&W0¢òòv†Vâ6†R†2÷VæVBvÆÂÂF†RfÆö÷"w2v†Vâ6†R†27WBfÆö÷"(	B6ò¢òò†öÆÆ÷rvÆÂf÷VæBf—'7B6âæòÆöævW"6–ÆVæ6RF†RöæR&ö×BF†Rv’Fð¢òòF†Rf—'7B6fRFWVæG2öâà¢6öç7BfÂÒ„rç6fRbbrç6fRæfÆw2’ÇÂ·Ó°¢–b†fÂçFVv‡EvÆÂbbfÂçFVv‡DfÆö÷"’&WGW&ã°¢òòäõBEU$”ärD„RõTä”äru2ÄU54ôå2â$Æö÷6R&ö6²(	B7G&–¶R—B"÷fW"F†P¢òòvFR'&—fÂv2F†Rf—'7B–ç7G'V7F–öâæWrÆ–W"&VBÂf÷"fW&"æ÷@¢òò–WBFVv‡BÂ&W6–FRö6¶WBF†B—2æ÷BöâF†RÆW76öââöæR–ç7G'V7F–öâ@¢òòF–ÖS¢F†RFVÆÂv—G2VçF–ÂF†RvÆ²—2&V†–æB†W"à¢–b„rçGWBbbfÂçGWBbbEUEõ$ôôÕ5´rç&ööÔ–EÒÓÒVæFVf–æVB’&WGW&ã°¢6öç7Bg&7GW&RÒG—Vöb'$†2ÓÓÒvgVæ7F–öârbb'$†2‚vg&7GW&Rr“°¢6öç7B'&—GFÆRÒ‡G‚ÂG’’Óâ°¢6öç7BÒF–ÆTB‡G‚ÂG’“°¢&WGW&âÓÓÒt"rÇÂ†g&7GW&RbbÓÓÒr2rbb'$Æö÷6R‡G‚ÂG’’“°¢Ó°¢6öç7B7‚ÒÆ–W"ç‚²Æ–W"çrò"Â7’ÒÆ–W"ç’²Æ–W"æ‚ò#°¢6öç7BCÒÖF‚æfÆö÷"‡7‚òD”ÄR’ÂCÒÖF‚æfÆö÷"‡7’òD”ÄR“°¢ÆWB&W7BÒçVÆÂÂ&BÒS’Â&W7EF÷ÒÂ&W7D&VÆ÷rÒfÇ6S°¢f÷"†ÆWBG’ÒCÒ3²G’ÃÒC²3²G’²²’f÷"†ÆWBG‚ÒCÒC²G‚ÃÒC²C²G‚²²’°¢–b‚'&—GFÆR‡G‚ÂG’’’6öçF–çVS°¢6öç7BBÒÖF‚æ‡—÷B‡G‚¢D”ÄR²bÒ7‚ÂG’¢D”ÄR²bÒ7’“°¢–b†BãÒ&B’6öçF–çVS°¢òòf–æBF†RF÷öbF†—2&Æö6²6òF†R&ö×B6—G2&÷fRF†Rv†öÆR6ÇW7FW ¢ÆWBF÷ÒG“°¢v†–ÆR†'&—GFÆR‡G‚ÂF÷Ò’’F÷ÒÓ°¢òò&Æö6²B÷"&VÆ÷r†W"fVWB†2Fò&R†—Bg&öÒ&÷fS²ç—F†–ær&W6–FR÷ ¢òò÷fW"†W"†VBF¶W2â÷&F–æ'’7v–æp¢6öç7B&VÆ÷rÒF÷¢D”ÄRãÒÆ–W"ç’²Æ–W"æ‚Òc°¢–b†&VÆ÷ròfÂçFVv‡DfÆö÷"¢fÂçFVv‡EvÆÂ’6öçF–çVS°¢&BÒC²&W7BÒ²G‚ÂG’Ó²&W7EF÷ÒF÷²&W7D&VÆ÷rÒ&VÆ÷s°¢Ð¢–b‚&W7BÇÂ&Bâ3"’²%$TµôÄ”ätU"æ¶W’Òrs²%$TµôÄ”ätU"çBÒ²%$TµôÄ”ätU"æBÒW&f÷&Öæ6Rææ÷r‚“²&WGW&ã²Ð¢6öç7BF÷Ò&W7EF÷Â&VÆ÷rÒ&W7D&VÆ÷s°¢òòD„R$ô4²DTÄÅ2d•%5C²D„Rtõ$E2ôäÅ’”b4„RäTTE2D„TÒ†÷væW"w2÷&FW"À¢òò##bÓÓBÂ†öö²&Wf–Wr—FVÒc¢'FV6‚F†RF÷vâ×7G&–¶RæBvÆÂÖ'&V²v—F€¢òòÆ–÷WB"(	BFVÒ6†W''’w2'VÆRÂ'–÷R6âwV–FRF†VÒÆ—GFÆR&—BÂæBF†Bw0¢òòVæ÷Vv‚"’âF†R6VçFVæ6RW6VBFò&R–âF†R—"F†RÖöÖVçB6†R6ÖRv—F†–à¢òòf÷W"F–ÆW2öbç’Æö÷6R&ö6²Â&Vf÷&R6†R†BÆöö¶VBB—Bâæ÷rF†R7FöæP¢òòvÆ÷w2†&VÆ÷r’æB—G2g&7GW&R—2G&vâÂæBF†RÆ–æRv—G3¢—BV'0¢òòöæÇ’öæ6R6†R†27FööB'’F†R6ÖR&ö6²f÷"fWr6V6öæG2v—F†÷WB÷Væ–æp¢òò—BÂ÷"7G&–v‡Bv’–b6†R†27G'V6²—BF†Rw&öærv’æB—BöæÇ’&ærà¢6öç7Bæ÷rÒW&f÷&Öæ6Rææ÷r‚’Â†²Òrç&ööÔ–B²s¢r²&W7BçG‚²rÂr²F÷°¢–b„%$TµôÄ”ätU"æ¶W’ÓÒ†²’²%$TµôÄ”ätU"æ¶W’Ò†³²%$TµôÄ”ätU"çBÒ²Ð¢%$TµôÄ”ätU"çB³ÒÖF‚æÖ–âƒãÂÖF‚æÖ‚ƒÂ†æ÷rÒ%$TµôÄ”ätU"æB’ò’“°¢%$TµôÄ”ätU"æBÒæ÷s°¢6öç7B&ætÖÒræ¶æö6µ6fRÓÓÒrç6fRbbræ¶æö6·5´rç&ööÔ–EÒbbræ¶æö6·5´rç&ööÔ–EÒç&æs°¢ÆWB&ærÒfÇ6S°¢–b‡&ætÖ’f÷"†6öç7B³"–â&ætÖ’²6öç7BGƒ"Ò‚¶³"’RC“bÂG“"Ò‚‚¶³"’ÒGƒ"’òC“c²–b„ÖF‚æ'2‡Gƒ"Ò&W7BçG‚’ÃÒ"bbÖF‚æ'2‡G“"ÒF÷’ÃÒ"’²&ærÒG'VS²'&V³²ÒÐ¢6öç7B6’Ò&ærÇÂ%$TµôÄ”ätU"çBãÒ%$TµôÄ”ätU%õ3°¢6öç7B×6rÒB†&VÆ÷ròv'&VµöF÷vâr¢v'&Vµö†—Br“°¢òòfÆö÷"&Æö6²6—G2B†W"fVWBÂ6òF†RÆ–æR†2Fò6ÆV"†W"†V@¢6öç7B'‚Ò&W7BçG‚¢D”ÄR²bÂ'’ÒF÷¢D”ÄRÒ†&VÆ÷ròCb¢b“°¢6öç7BRÒãSR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#c’¢ãCS°¢òò6ögB&–æröâF†R7FöæR—G6VÆbÂ6òF†RW–RvöW2FòF†R&ö6²Âæ÷BF†RFW‡@¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²2ævÆö&ÄÇ†Òã²R¢ã3°¢6öç7Bw"Ò2æ7&VFU&F–Äw&F–VçB†'‚ÂF÷¢D”ÄR²bÂ"Â'‚ÂF÷¢D”ÄR²bÂ3B“°¢w"æFD6öÆ÷%7F÷ƒÂÅ´rç&ööÔFVbç¦öæUÒæVFvR“²w"æFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢2æf–ÆÅ7G–ÆRÒw#²2æ&Vv–åF‚‚“²2æ&2†'‚ÂF÷¢D”ÄR²bÂ3BÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢–b‡6’’gG‡B†×6rÂ'‚Â'’Â"Âr6VVc6frÂv6VçFW"rÂw&v&ƒ#Ã##Ã#SRÃãƒR’r“°§Ð¢òò†÷rÆöær6†RÖ’7FæB'’âVæ÷VæVB&ö6²&Vf÷&RF†Rv÷&G26öÖRÂæBF†P¢òò6Æö6²F†B6÷VçG2—B‡W"&ö6³¢vÆ¶–ærFòæ÷F†W"öæR7F'G2—Bv–â¦6öç7B%$TµôÄ”ätU%õ2ÒC°¦6öç7B%$TµôÄ”ätU"Ò²¶W“¢rrÂC¢ÂC¢Ó°¢òòD„R5$4²´äô4²ÄTdU2âF†R&¶VBF–ÆRÆ–W"G&w2F†R†—&Æ–æRWfW'¢òò6V7&WBvV'3²&Æ÷rF†BF–Bæ÷B'&V²—B÷Vç2F†B†—&Æ–æR–çFò&VÀ¢òò7Æ—B7&÷72F†R7FöæRÂG&vâÆ—fR÷fW"F†R&¶R††æFgVÂöbF–ÆW2@¢òòÖ÷7BÂ6òæò&RÖ&¶R—27VçBöâ—B’âFWFW&Ö–æ—7F–2–âF†RF–ÆRÂ6òF†R6ÖP¢òò7&6²—2F†W&RWfW'’g&ÖRæBg&÷¦Vâ6Æö6²G&w2g&÷¦Vâ–7GW&Rà¦gVæ7F–öâG&t¶æö6·2‚’°¢6öç7B&ööÒÒræ¶æö6µ6fRÓÓÒrç6fRbbræ¶æö6·5´rç&ööÔ–EÓ°¢–b‚&ööÒ’&WGW&ã°¢6öç7BÒÅ´rç&ööÔFVbç¦öæUÓ°¢2ç6fR‚“°¢f÷"†6öç7B¶W’–â&ööÒ’°¢–b†¶W’ÓÓÒw&ærr’6öçF–çVS²òò‡F†R†–çBw2÷vâæ÷FR(	B6VR¶æö6µF–ÆR¢6öç7B²Ò¶¶W’ÂG‚Ò²RC“bÂG’Ò†²ÒG‚’òC“c°¢6öç7BÒF–ÆTB‡G‚ÂG’“°¢–b‡ÓÓÒrâr’6öçF–çVS²òòÇ&VG’'&ö¶Và¢6öç7B‚ÒG‚¢D”ÄRÂ’ÒG’¢D”ÄS°¢2æÆ–æT6Òw&÷VæBs°¢f÷"†ÆWB72Ò²72Â#²72²²’°¢2ç7G&ö¶U7G–ÆRÒ72òæVFvR¢r3s°¢2ævÆö&ÄÇ†Ò72òãB¢ã“°¢2æÆ–æUv–GF‚Ò72ò¢"ãC°¢2æ&Vv–åF‚‚“°¢ÆWB‚Ò‚²B²†6ƒ"‡G‚ÂG’¢2’¢‚Â’Ò’²3°¢2æÖ÷fUFò‡‚²‡72ò¢’Â’“°¢f÷"†ÆWB’Ò²’ÃÒC²’²²’°¢‚Ò‚²b²†6ƒ"‡G‚¢R²’ÂG’’¢#°¢’Ò’²2²’¢bãS°¢2æÆ–æUFò‡‚²‡72ò¢’Â’Ò‡72ò¢’“°¢Ð¢2ç7G&ö¶R‚“°¢Ð¢Ð¢2ç&W7F÷&R‚“°§Ð¢òòD„R4„ô4µtdR†÷væW"Â##bÓ’Ó‚Âg&öÒ67&VVç6†÷BöbF†R7WW&6†&vS ¢òò'F†W6R7W'&÷VæF–ærVffV7B6—&6ÆW2æVVG2Fò&RÖ÷&Rfg‚æBæ–ÖFVB–âÖ÷&P¢òòFWF–Ç2æB6†–æR"’â—Bv2öæR2ãW‚v†—FR7G&ö¶Râ—B—2æ÷rvfRv—F‚¢òò&öG“¢âFF—F—fR†Æò–âF†R¶–ævFöÒw2÷vâÆ–v‡BÂ6VvÖVçFVB–ææW"vfR¢òò&VB&V†–æB—BF†BGW&ç22—BW‡æG2Â7&·2&–F–ærF†R&–ÒÂæB†÷@¢òò7&—7VFvRöâF÷â&–æw2Æ–¶RF†—2&R÷W'2FòG&ræBæWfW"†–vw6f–VÆBw2(	@¢òòW&RFF—F—fRvÆ÷r†æFVBFòÖöFVÂ6öÖW2&6²2Æ—B6öÆ–Bö&¦V7Bà¢òð¢òòF‡&VR'VÆW2—B¶VW3¢WfW'—F†–ær—2G&—fVâ'’"æBÂv†–6‚WFFR‚’÷vç2À¢òò6òG&ræWfW"&VG26Æö6²‡FW7G2öG&v6Æö6²æ6§2“²æ÷F†–ær—2ÆÆö6FVBW ¢òòg&ÖS²æBF†R'B&ö&R†–FW2—BÆ–¶RWfW'’÷F†W"w&÷VæBVffV7BÂ6ò¢òò†&æW72ÖV7W&–ær&öG’æWfW"ÖV7W&W2F†RvfRVæFW"—Bà¦gVæ7F–öâG&u&–æw2†2’°¢6öç7B¦öæRÒ‡G—VöbÂÓÒwVæFVf–æVBrbbÅ´rç&ööÔFVbbbrç&ööÔFVbç¦öæUÒ’ÇÂ‡G—VöbÂÓÒwVæFVf–æVBrbbÂä“°¢6öç7B¦öæTvÆ÷rÒ¦öæRò¦öæRævÆ÷r¢r3vFS†fbs°¢f÷"†6öç7B"öbrç&–æw2’°¢6öç7B²Ò6Æ×‡"æò‡"æÇÂãƒR’ÂÂ“²òòB&—'F‚ÓâBFVF€¢6öç7B&÷&âÒÒ²Â"Ò"ç"Â6öÂÒ"æ6öÂÇÂ¦öæTvÆ÷rÂ6VVBÒ"ç6VVBÂ°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢òòF†R†Æó¢v–FRæB6ögBÂ–âF†R&ööÒw2Æ–v‡BÂ'&–v‡FW7BF†R–ç7FçB—Bf—&W0¢2ç7G&ö¶U7G–ÆRÒ6öÃ°¢2ævÆö&ÄÇ†Òã#b¢³²2æÆ–æUv–GF‚Ò‚¢ƒãb²ãB¢²“°¢2æ&Vv–åF‚‚“²2æ&2‡"ç‚Â"ç’Â"ÂÂr“²2ç7G&ö¶R‚“°¢2ævÆö&ÄÇ†ÒãC"¢³²2æÆ–æUv–GF‚Òs°¢2æ&Vv–åF‚‚“²2æ&2‡"ç‚Â"ç’Â"ÂÂr“²2ç7G&ö¶R‚“°¢òòF†R–ææW"vfS¢6VvÖVçFVBVæW&w’&VB&V†–æBF†RVFvRÂ&÷FF–ærv—F‚F†P¢òòW‡ç6–öâ(	BF†RF6‚öfg6WB—2gVæ7F–öâöb"Â6ò—BGW&ç22—Bw&÷w0¢6öç7B&’ÒÖF‚æÖ‚ƒ"Â"ÒBÒ#‚¢&÷&â“°¢2ç6WDÆ–æTF6‚…³’Â5Ò“²2æÆ–æTF6„öfg6WBÒÕ"¢ãc°¢2ævÆö&ÄÇ†ÒãR¢³²2æÆ–æUv–GF‚Ò"ãc°¢2æ&Vv–åF‚‚“²2æ&2‡"ç‚Â"ç’Â&’ÂÂr“²2ç7G&ö¶R‚“°¢2ç6WDÆ–æTF6‚…µÒ“°¢òò7&·2&–F–ærF†R&–ÒÂ7Vâ'’F†RW‡ç6–öâæB6ÇFVB'’F†R&–ærw26VV@¢6öç7BâÒBÂ7–âÒ"¢ã"²‡6VVBRr’¢ãS°¢2ç7G&ö¶U7G–ÆRÒr6fffffbs²2ævÆö&ÄÇ†Òã’¢³²2æÆ–æUv–GF‚Òãc°¢2æ&Vv–åF‚‚“°¢f÷"†ÆWB’Ò²’Âã²’²²’°¢6öç7BÒ7–â²’¢„ÖF‚å’¢"òâ’²‚‡6VVBãâ†’R2’’b’¢ã#°¢6öç7BÆVâÒR²’¢²¢‚‚‚‡6VVB²’¢†’²2’’RR’òB“°¢6öç7B6ÒÖF‚æ6÷2†’Â6ÒÖF‚ç6–â†“°¢2æÖ÷fUFò‡"ç‚²6¢…"Ò"’Â"ç’²6¢…"Ò"’“°¢2æÆ–æUFò‡"ç‚²6¢…"²ÆVâ’Â"ç’²6¢…"²ÆVâ’“°¢Ð¢2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òòF†R†÷BVFvS¢7&—7æB6÷W&6RÖ÷fW"âæò6†F÷t&ÇW"(	B6VRG&u&ö$e‚f÷ ¢òòF†RÖV7W&VÖVçC²F†R†Æò7G&ö¶W2&÷fR&Rv†B6†–æRà¢2ævÆö&ÄÇ†ÒÖF‚æÖ–âƒÂã“R¢ÖF‚ç7'B†²’“°¢2æÆ–æUv–GF‚Ò2ãR¢ƒãr²ãR¢²“°¢2ç7G&ö¶U7G–ÆRÒr6fffffbs°¢2æ&Vv–åF‚‚“²2æ&2‡"ç‚Â"ç’Â"ÂÂr“²2ç7G&ö¶R‚“°¢2ævÆö&ÄÇ†Ò°¢Ð§Ð¦gVæ7F–öâG&u6VÇ2…’°¢òò$õ52$ôôÒu2U„•E2$R4…UBt•D„õUBäTôâ$"†÷væW"Â##bÓÓ#¢'F†R67&VVâ—0¢òòvÆ—F6†VB"(	BfÆBFVÂ7G&—VÇ6–ærF÷vâF†R&ööÒw2VFvRÂÆÂf–v‡BÆöær’âF†P¢òòf–v‡B6VÂ—2F†R'VÆRF†B†öÆG2F†VÒ†vFTf–v‡E6VÆVBÂF†RVFvRF†BFöW2æ÷@¢òòF¶R†W"“²æ÷F†–ær—2–çFVB÷fW"F†Rv÷&ÆBf÷"—Bà¢&WGW&ã°¢òòW6Æ–çBÖF—6&ÆRÖæW‡BÖÆ–æRæò×Vç&V6†&ÆP¢–b‚&÷747F—fR‚’’&WGW&ã°¢6öç7BrÒrç&ööÔFVbçr¢D”ÄRÂ‚Òrç&ööÔFVbæ‚¢D”ÄS°¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#’¢ã3°¢2æf–ÆÅ7G–ÆRÒævÆ÷s²2ævÆö&ÄÇ†Òã#R²R¢ã#S°¢6öç7BW‚Òrç&ööÔFVbæW†—G2ÇÂ·Ó°¢–b†W‚äÂ’2æf–ÆÅ&V7BƒÂÂÂ‚“°¢–b†W‚å"’2æf–ÆÅ&V7B…rÒÂÂÂ‚“°¢–b†W‚åB’2æf–ÆÅ&V7BƒÂÂrÂ“°¢–b†W‚ä"’2æf–ÆÅ&V7BƒÂ‚ÒÂrÂ“°¢2ævÆö&ÄÇ†Ò°§Ð¢òòVÆVÖVçBfVVF&6²æBF†R6öærw2vfRâG&vâ–â67&VVâ76RÂ6òv÷&ÆBö–çG0¢òò&R6öçfW'FVBF‡&÷Vv‚F†R6ÖW&à¦gVæ7F–öâG&te‚‚’°¢6öç7BGBÒ²òò&VBÖöæÇ’G&s¢g„FV6’÷vç2F†R6–×VÆF–öâ6Æö6°¢–b„rç6öæuvfR’°¢6öç7BrÒrç6öæuvfS²rçBÓÒGC°¢–b‡rçBÃÒ’rç6öæuvfRÒçVÆÃ°¢VÇ6R°¢6öç7B²ÒÒrçBòãrÂ7‚Òrç‚Ò6Òç‚Â7’Òrç’Ò6Òç“°¢2ç6fR‚“²2ævÆö&ÄÇ†ÒƒÒ²’¢ãƒS°¢2ç7G&ö¶U7G–ÆRÒTÄTÒæ×W'"ævÆ÷s²2æÆ–æUv–GF‚Ò3°¢2æ&Vv–åF‚‚“²2æ&2‡7‚Â7’Â4ôäuõ$ätR¢²ÂÂr“²2ç7G&ö¶R‚“°¢2æÆ–æUv–GF‚ÒãS²2ævÆö&ÄÇ†ÒƒÒ²’¢ãC°¢2æ&Vv–åF‚‚“²2æ&2‡7‚Â7’Â4ôäuõ$ätR¢²¢ãs"ÂÂr“²2ç7G&ö¶R‚“°¢òòæ÷FW2&–F–ærF†RvfR÷WGv&@¢2ævÆö&ÄÇ†ÒÒ³°¢2æf–ÆÅ7G–ÆRÒTÄTÒæ×W'"ævÆ÷s°¢f÷"†ÆWB’Ò²’Âs²’²²’°¢6öç7BÒ’òr¢ÖF‚å’¢"²²¢ãbÂ'#"Ò4ôäuõ$ätR¢²¢ãƒc°¢gG‡B‚~)š¢rÂ7‚²ÖF‚æ6÷2†’¢'#"Â7’²ÖF‚ç6–â†’¢'#"ÒBÂR²ƒÒ²’¢bÂTÄTÒæ×W'"ævÆ÷r“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢Ð¢–b„ræVÆVÕ÷’°¢6öç7BÒræVÆVÕ÷²çBÓÒGC°¢–b‡çBÃÒ’ræVÆVÕ÷ÒçVÆÃ°¢VÇ6R°¢6öç7B²ÒÒçBòãS°¢2ç6fR‚“²2ævÆö&ÄÇ†ÒÖF‚æÖ–âƒÂçB¢2“°¢6öç7BÆ&ÂÒæVÂÓÓÒv×W'"ròB‚vg…÷7FvvW"r’¢æVÂòB‚vg…÷vV²r’¢B‚vg…÷&W6—7Br“°¢6öç7B6öÂÒæVÂòTÄTÕ·æVÅÒævÆ÷r¢r3†&#Rs°¢gG‡B†Æ&ÂÂç‚Ò6Òç‚Âç’Ò6Òç’Ò#"Ò²¢#ÂæVÂò’¢BÂ6öÂÂv6VçFW"rÂæVÂò6öÂ¢çVÆÂÂsƒr“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢Ð§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„RÔ%UEDôââÖ&÷VæBFò¶W’æö&öG’&W76W2Ö’2vVÆÂæ÷BW†—7BÂ6ð¢òòF†W&R—2Æ&VÆÆVB6öçG&öÂöâF†R…TBF†B÷Vç2—B(	B6Æ–6¶&ÆRv—F‚Ö÷W6RÀ¢òòF&ÆRöâ†öæRâ—B7F—2÷WBöbF†Rv’VçF–Â—BÖVç26öÖWF†–æs¢F†P¢òòÖöÖVçB6†R†2&VVâ–â6V6öæB&ööÒÂ—BfFW2–âæB6—26òöæ6Rà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦gVæ7F–öâÖVæÆö6¶VB‚’°¢òòD„RÔ•2D„Rd•%5BtTåBu2e$tÔTåB†÷væW"Â##bÓÓc¢$†R†2F†P¢òò&V6÷&G2öbF†R&Vâ†R†2F†RÖâââ6òFVfVF–ær†–Òv–ÆÂ7F'B6†÷v–æp¢òòÖ"’â–âF†R&ö&÷Bw27F÷'’F†R6†'B—2æ÷B†W'2VçF–ÂDÄÅ”Ôâ(	BF†P¢òòW–Rw27W'fW–÷"–âF†R6†Ö&W"'’F†RV''’(	B—2W&–f–VC²6fRF†B†0¢òòÇ&VG’FöæR—B¶VW2—G2Öâ…F†R†W&òw2v÷&ÆBÂæBF†RöÆB7F÷'’Â¶VW ¢òòF†RöÆB'VÆS¢6V6öæB&ööÒâ¢–b‡G—Vöb&Wf—6VE7F÷'’ÓÓÒvgVæ7F–öârbb&Wf—6VE7F÷'’‚’’&WGW&â„rç6fRæfÆw2bbrç6fRæfÆw2ç6vUFÖUôtB“°¢ÆWBâÒ°¢f÷"†6öç7B²–â„rç6fRbbrç6fRçf—6—FVB’ÇÂ·Ò’²–b‚²¶âãÒ"’&WGW&âG'VS²Ð¢&WGW&âfÇ6S°§Ð¦gVæ7F–öâÖ'Få&V7B‚’²&WGW&â²ƒ¢ƒ#bÂ“¢#"Âs¢"Âƒ¢3Ó²Ð¢òòF†R6†'BfÇ––ærg&öÒF†RvVçBw2†æG2FòF†R'WGFöâF†B÷Vç2—@¦gVæ7F–öâG&tÖv—fR‚’°¢6öç7BÒÒræÖv—fS°¢–b‚ÒÇÂrç7FFRÓÒuÄ’r’&WGW&ã°¢ÒçB³Òòc°¢6öç7BBÒãÂ²ÒÖF‚æÖ–âƒÂÒçBòB’ÂRÒÒÖF‚ç÷rƒÒ²Â2“°¢6öç7B7ƒÒG—Vöbv÷&ÆE67&VVå‚ÓÓÒvgVæ7F–öâròv÷&ÆE67&VVå‚„Òçw‚’¢Òçw‚Ò6Òçƒ°¢6öç7B7“ÒG—Vöbv÷&ÆE67&VVå’ÓÓÒvgVæ7F–öâròv÷&ÆE67&VVå’„Òçw’’¢Òçw’Ò6Òç“°¢6öç7B"ÒÖ'Få&V7B‚’ÂF÷V6‚ÒG—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚æVæ&ÆVC°¢6öç7BƒÒF÷V6‚òc¢"ç‚²"çrò"Â“ÒF÷V6‚ò¢"ç’²"æ‚ò#°¢6öç7B‚Ò7ƒ²‡ƒÒ7ƒ’¢RÂ’Ò7“²‡“Ò7“’¢RÒÖF‚ç6–â„ÖF‚å’¢²’¢“Â62ÒãbÒã‚¢S°¢2ç6fR‚“²2çG&ç6ÆFR‡‚Â’“²2ç66ÆR‡62Â62“°¢2æf–ÆÅ7G–ÆRÒr6S–F6#‚s²2ç7G&ö¶U7G–ÆRÒr3V#F&s²2æÆ–æUv–GF‚Ò#°¢'"†2ÂÓbÂÓ"Â3"Â#BÂB“²2æf–ÆÂ‚“²2ç7G&ö¶R‚“°¢gG‡B‚~)jbrÂÂÂbÂr3V#F&rÂv6VçFW"r“°¢2ç&W7F÷&R‚“°¢–b†²ãÒ’²ræÖv—fRÒçVÆÃ²–b‡G—Vöb6g‚ÓÓÒvgVæ7F–öâr’6g‚‚w–6²r“²Ð§Ð¦gVæ7F–öâ'&–D'Få&V7B‚’²&WGW&â²ƒ¢ƒCbÂ“¢SbÂs¢“"Âƒ¢#‚Ó²Ð¦gVæ7F–öâG&tÖ'WGFöâ‚’°¢–b‚ÖVæÆö6¶VB‚’ÇÂ…DõT4‚bbDõT4‚æVæ&ÆVB’’&WGW&ã°¢òòææ÷Væ6R—Böæ6RÂF†Rf—'7BF–ÖR—B—2v÷'F‚†f–æp¢–b‚rç6fRæfÆw2æÖ6VVâbbrçGWBbbræÆW76öâbbrç7FFRÓÓÒuÄ’r’°¢rç6fRæfÆw2æÖ6VVâÒ²ræÖ'FäæWrÒc²W'6—7B‚“°¢–b‡G—VöbrçFö7BÓÓÒvgVæ7F–öâr’rçFö7B‡B‚vÖöæWrr’“°¢Ð¢6öç7B"ÒÖ'Få&V7B‚“°¢6öç7BçrÒ„ræÖ'FäæWrÇÂ’â°¢6öç7BRÒçròãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òƒ’¢ãR¢°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚ÃbÃ#BÂr²ƒãb²R¢ã#R’²r’s°¢'"†2Â"ç‚Â"ç’Â"çrÂ"æ‚Âr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒçròw&v&ƒ#Ã#CÃ#SRÂr²ƒãR²R¢ãR’²r’r¢w&v&ƒ#Ã#Ã#3ÃãCR’s°¢2æÆ–æUv–GF‚Òçrò"¢ã3°¢'"†2Â"ç‚Â"ç’Â"çrÂ"æ‚Âr“²2ç7G&ö¶R‚“°¢òòF†R'WGFöâ6—2F†R¶W’F†B÷Vç2—BÂ6òF†R'WGFöâFV6†W2F†R¶W¢6öç7BÖ²ÒG—Vöb7FÄæÖRÓÓÒvgVæ7F–öârò7FÄæÖR‚tÔr’¢tÒs°¢gG‡B‚~)jbr²B‚vÖö'Fâr’²rr²Ö²Â"ç‚²"çrò"Â"ç’²"æ‚ò"Â2Âçròr6Vfffbr¢r6&6CfSbrÂv6VçFW"r“°¢–b†çrbb„ræÖö–çEBÇÂ’âbbræÖv—fR’²ræÖö–çEBÓÒòc²2ç&W7F÷&R‚“²G&t‡VEö–çFW"‡"ç‚²"çrò"Ò#Â"ç’²"æ‚ò"“²2ç6fR‚“²Ð¢òòæBF†R×VÇF—fW'6R—G6VÆbÂöæ6R6†R†27GVÆÇ’f÷&¶VBöæP¢6öç7B#"Ò'&–B‚“°¢–b†#"bb#"æÆVBæÆVæwF‚’°¢6öç7BÒ'&–D'Få&V7B‚“°¢6öç7BRÒVæ—fW'6R‚“°¢6öç7B†÷BÒRç&VBâã3C°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚ÃbÃ#BÃãb’s°¢'"†2Âç‚Âç’ÂçrÂæ‚Âr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒ†÷Bòw&v&ƒ#SRÃ“ÃbÃãSR’r¢w&v&ƒ#RÃ#3"ÃcÃãCR’s°¢2æÆ–æUv–GF‚Òã3²'"†2Âç‚Âç’ÂçrÂæ‚Âr“²2ç7G&ö¶R‚“°¢gG‡B‚~(¹Br²Ræ–BÂç‚²çrò"Âç’²æ‚ò"ÂãRÂ†÷Bòr6ff&63Br¢r6&6CfSbrÂv6VçFW"r“°¢Ð¢2ç&W7F÷&R‚“°§Ð¦FDWfVçDÆ—7FVæW"‚vÖ÷W6VF÷vârÂ†R’Óâ°¢òòâöffW"—2ç7vW&VB'’6Æ–6¶–ærF†R÷F–öâÂöâç’FWf–6P¢–b‡G—VöbrÓÒwVæFVf–æVBrbbræöffW"bbræöffW"æFöæRbbG—VöböffW%FÓÓÒvgVæ7F–öâr’°¢6öç7B#Ò7bbb7bævWD&÷VæF–æt6Æ–VçE&V7Bò7bævWD&÷VæF–æt6Æ–VçE&V7B‚’¢çVÆÃ°¢–b‡#’°¢6öç7B÷‚Ò†Ræ6Æ–VçE‚Ò#æÆVgB’¢ƒ“cò#çv–GF‚’Â÷’Ò†Ræ6Æ–VçE’Ò#çF÷’¢ƒSCò#æ†V–v‡B“°¢–b†öffW%F†÷‚Â÷’’’&WGW&ã°¢Ð¢Ð¢–b‡G—VöbrÓÓÒwVæFVf–æVBrÇÂrç7FFRÓÒuÄ’r’&WGW&ã°¢–b‚ÖVæÆö6¶VB‚’ÇÂ…DõT4‚bbDõT4‚æVæ&ÆVB’’&WGW&ã°¢6öç7B"Ò7bbb7bævWD&÷VæF–æt6Æ–VçE&V7Bò7bævWD&÷VæF–æt6Æ–VçE&V7B‚’¢çVÆÃ²–b‚"’&WGW&ã°¢6öç7B7‚Ò†Ræ6Æ–VçE‚Ò"æÆVgB’¢ƒ“cò"çv–GF‚’Â7’Ò†Ræ6Æ–VçE’Ò"çF÷’¢ƒSCò"æ†V–v‡B“°¢6öç7B"ÒÖ'Få&V7B‚“°¢–b‡7‚ãÒ"ç‚bb7‚ÃÒ"ç‚²"çrbb7’ãÒ"ç’bb7’ÃÒ"ç’²"æ‚’°¢rç7FFRÒtÔs²ræÖ'FäæWrÒ²Öf–Wrç&VG’ÒfÇ6S²6g‚‚wV’r“°¢&WGW&ã°¢Ð¢6öç7BÒ'&–D'Få&V7B‚“²6öç7B#2Ò'&–B‚“°¢–b†#2bb#2æÆVBæÆVæwF‚bb7‚ãÒç‚bb7‚ÃÒç‚²çrbb7’ãÒç’bb7’ÃÒç’²æ‚’°¢rç7FFRÒt%$”Bs²'&–Ef–Wrç&VG’ÒfÇ6S²6g‚‚wV’r“°¢Ð§Ò“°¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòd•%5BÄU54ôå2(	BD„RõTä”är2ôäRdõ%t$BtÄ²†÷væW"Â##bÓÓ’’à¢òð¢òò%&V'V–ÆBF†R÷Væ–ær26ÆV"Âf÷'v&BÖÖ÷f–ærGWF÷&–Ââ&WV—&VB÷&FW# ¢òòv¶R(i"Ö÷fVÖVçBæB§V×(i"6—G’vFR(i"&F6†WBw2&ö÷F‚(i"ÆWGFW"æB&W—"(i ¢òòW‡ÆæF–öâ(i"6fR÷&V6†&vRöB(i"föÇB6²W‡ÆæF–öâæB7V—6—F–öâ(i ¢òò†VÆ–ærö6†&vVBÖGF6²ÆW76öâ(i"æV&'’W§¦ÆRÖöçVÖVçB(i"öçv&B–çFòF†P¢òòÖVF÷râFV6‚öæÇ’öæR7F–öâBF–ÖRâ ¢òð¢òò6òWfW'’7FW&VÆ÷r—2ôäRF†–æs¢&V6öâ†—G2†–çB’ÂöæRf—6–&ÆP¢òòFW7F–æF–öâ÷"–çFW&7F&ÆR‡GWE&ö×Bw2F&vWBÂ&–ævVB÷"6†Wg&öæVB’ÂF†P¢òòÆ–W"w2÷vâ6öçG&öÂf÷"—B‡GWD†æBò7FÄf–ÆÂ’ÂfVVF&6²v†Vâ—BÆæG2‡F†P¢òòF–6²ÂF†R6†–ÖRÂF†R'W'7B(	BæBF†R7FWw2÷vâ&W7VÇC¢F†RÆWGFW"&VBÂF†P¢òò&GFW'’–â†æBÂF†RöBw2%&öw&W726fVB"’ÂæB†æBÖöfbFòF†RæW‡Bà¢òò7FW2Gfæ6RöâF†R7V66W76gVÂ7F–öâÂæWfW"F–ÖW"ÂæBF†R–æFW‚—2–à¢òòF†R6fR†fÆw2çGWD–B’Â6ò&VÆöB&W7VÖW2öâF†RÆW76öâ—Bv2öâà¢òð¢òòFF†R&ööÒF†R7FWw2FW7F–æF–öâ—2–â(	BGWE&ö×BÆVG2†W"F†W&P¢òòg&öÒç—v†W&R–âF†Rv¶–ær&öö×2†÷WBöbF†RFVâÂ–çFòF†R&ö÷F‚¢òò&ööÖF†R&ööÒv†÷6R7FFR6ö×ÆWFW2—B(	BÆW76öâ—2ÆV&æVBv†W&R—@¢òò—2FVv‡B†7v–ær–âF†RFVâ—2æ÷B7G&–¶RBF†Rv–æ6‚¢òð¢òòF†R7F÷'’&VG2&WGvVVâ7FW2‡F†RÆWGFW"ÂF†R&W—"Â&F6†WBw26†÷'@¢òòW‡ÆæF–öâÂF†R7&R6VÆÂÂF†RöBÆ–æRÂF†R6²—F6‚æBF†R67&†P¢òò—2†W"v—F‚’&R§2ö÷Væ–æræ§2Âv†–6‚÷vç2&F6†WBæB6W'fòF‡&÷Vv‚F†P¢òò÷Væ–æs²F†—2F&ÆR÷vç2öæÇ’v†BF†RÆ–W"—26¶VBFòDòà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¦6öç7BEUEõ5DU2Ò°¢²–C¢vÖ÷fRrÂÆ&VÃ¢wGWEöÖ÷fRrÂ†–çC¢wGWEöÖ÷fUö‚rÂC¢usrÀ¢FöæS¢‚’ÓâÖF‚æ'2‡Æ–W"çg‚’âCÒÀ¢òòââææBæ÷r6†R†2FòU4R—C¢F†RFö÷"÷WBöbF†R&ööÒ6†Rvö¶R–âà¢²–C¢v÷WBrÂÆ&VÃ¢wGWEö÷WBrÂ†–çC¢wGWEö÷WEö‚rÂC¢usrÀ¢FöæS¢‚’Óâ…EUEõ$ôôÕ5´rç&ööÔ–EÒÇÂ’ãÒÒÀ¢²–C¢v§V×rÂÆ&VÃ¢wGWEö§V×rÂ†–çC¢wGWEö§V×ö‚rÂC¢us"rÂ&ööÓ¢us"rÀ¢FöæS¢‚’Óâ‚Æ–W"æöâbbÆ–W"çg’ÂÓcbb‡G—Vöbv–æF÷rÓÓÒwVæFVf–æVBrÇÂv–æF÷råõ÷GWF÷&–ÄVæf÷&6VÖVçBÇÂrçGWBæ§V×6†÷vâ’¢ÇÂ‡G—VöbGWDöä§V×6†VÆbÓÓÒvgVæ7F–öârbbGWDöä§V×6†VÆb‚’’ÒÀ¢òòD„Rd•%5Bd”t…BÂ$Tdõ$Rå”ôäR5Tµ2†÷væW"w2÷&FW"Â##bÓÓBÂgFW ¢òòF†R&Wf–Wröbv†B†öö·2Æ–W"–âF†Rf—'7BÖ–çWFS¢&f–v‡B–âF†P¢òòf—'7BÖ–çWFR÷"Gvòâââ6†R6†÷VÆBv–â6öÖWF†–ær&Vf÷&Rç–öæR7V·2"’à¢òòF†R÷Væ–ærW6VBFò†æB†W"ÆWGFW"ÂG&vW"Â&W—"&ö&BÂf—fRvW0¢òòæB6†÷&Vf÷&RF†Rf—'7BF†–ær6†R6÷VÆB†—B(	BæBF†BF†–ærv2¢òò¦ÖÖVBv–æ6‚F†BF–Bæ÷B†—B&6²âöæR6ÖÆÂ†÷7F–ÆRÖ6†–æR7&vÇ2F†P¢òò&öBFòF†RvFW2æ÷r†ÆöE&ööÒÂs"’Â†W"6Æw2ç7vW"g&öÒF†Rf—'7@¢òòg&ÖRÂæB'&V¶–ær—B—2F†R7FWâ6VREUEõTäÄô4³¢D²—2æòÆöævW"¢òòÆW76öâw2v–gBà¢²–C¢v6ÆrrÂÆ&VÃ¢wGWEö6ÆrrÂ†–çC¢wGWEö6Æuö‚rÂC¢us"rÂ&ööÓ¢us"rÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óârç6fRæfÆw2æf—'7D¶–ÆÂÒÀ¢òòD„RtDU3¢F†RöæÇ’v’–çFòF†R6—G’ÂæBF†W’6Æ÷6R&V†–æB†W"à¢²–C¢vvFRrÂÆ&VÃ¢wGWEövFRrÂ†–çC¢wGWEövFUö‚rÂC¢us"rÀ¢FöæS¢‚’Óâ…EUEõ$ôôÕ5´rç&ööÔ–EÒÇÂ’ãÒ"ÒÀ¢òò$D4„UBu2$ôõD‚ÂF†Rf—'7BF†–ær7BF†RvFW2âæ÷F†–ær—2f÷Vv‡BöâF†P¢òòv’Fò†–Ó¢F†Rv–æ6‚7FæG2$U”ôäBF†R&ö÷F‚æB—26ÆÒVçF–ÂFVv‡Bà¢²–C¢v&ö÷F‚rÂÆ&VÃ¢v÷ö&ö÷F‚rÂ†–çC¢v÷ö&ö÷F…ö‚rÂC¢trÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óârç&ööÔ–BÓÓÒt"rÒÀ¢òòD„RÄUEDU"d•%5Bâ—B—2v†BFVÆÇ2†W"F†W&R—2&GFW'’ÂæBv†W&Rà¢²–C¢væ÷FRrÂÆ&VÃ¢v÷öæ÷FRrÂ†–çC¢v÷öæ÷FUö‚rÂC¢t"rÂ&ööÓ¢t"rÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óâ„rç6fRæfÆw2æ÷æ÷FRÇÂrç6fRæfÆw2ç&F6†WE&W—&VB’ÒÀ¢²–C¢vG&vW"rÂÆ&VÃ¢v÷öG&vW"rÂ†–çC¢v÷öG&vW%ö‚rÂC¢t"rÂ&ööÓ¢t"rÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óâ–çd6÷VçB‚w&F6†WD6VÆÂr’âÇÂrç6fRæfÆw2ç&F6†WE&W—&VBÒÀ¢òòââçF†R&W—"&ö&BÂæBF†R6†÷'BW‡ÆæF–öâ†Rv—fW2öâv¶–ær†—@¢òòVæG2öâF†R7&R6VÆÂf÷"6W'fòæBF†RÆ–æRF†B6VæG2†W"FòF†RöB¢²–C¢w&W—"rÂÆ&VÃ¢v÷÷&W—"rÂ†–çC¢v÷÷&W—%ö‚rÂC¢t"rÂ&ööÓ¢t"rÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óâ„rç6fRæfÆw2ç&F6†WE&W—&VBbbrç6fRæfÆw2æ÷FöÆB’ÒÀ¢òò%F†—2öB6fW2–÷W"&öw&W72æB&V6†&vW2–÷RâW6R—B&Vf÷&R–÷P¢òòÆVfRâ"FöæRöæ6RF†R&W7B†2f–æ—6†VBäB—G26öæf—&ÖF–öâ†2&VVâöà¢òò67&VVâ(	BF†RæW‡BÆW76öâ—2öæÇ’–çG&öGV6VBgFW"—B†÷Væ–æræ§2’à¢²–C¢wöBrÂÆ&VÃ¢v÷÷öBrÂ†–çC¢v÷÷öEö‚rÂC¢t"rÂ&ööÓ¢t"rÂ&ö&ó¢G'VRÀ¢FöæS¢‚’Óârç6fRæfÆw2æ÷öBÒÀ¢òòäTTB$Tdõ$RDT4‚‡6ÖR÷&FW"Â—FVÒ#¢&Ö÷fRF†R6†÷—F6‚FògFW"F†P¢òòf—'7Bf–v‡B÷WG6–FRÂv†Vâ6†R7GVÆÇ’æVVG2Fò†VÂ"’âF†R6²W6VBFò&P¢òò—F6†VB–âF†RFVâÂ6öÆBÂæB—G2f—'7B7W&vR†BFò&R45$•DTBFò6÷7B¢òò6÷&R6òF†W&Rv26öÖWF†–ærFò†VÂâæ÷rF†Rv–æ6‚FöW2—Bf÷"&VÃ¢6†P¢òò7G&–¶W2—BÂ67&fÆ–W2÷WBöbF†R†÷W6–ær‡GvVÇfRöb—B(	BF†R6²w2÷và¢òò&–6R’ÂæBöâF†RF†—&B&Æ÷r—B&—FW2&6²æBF¶W26÷&P¢òò…–&Ev–æ6‚æöå7G'V6²’â6Æw2öæÇ’67&F6‚—BâD„Tâ&F6†WB†26öÖWF†–ærFð¢òò6VÆÂÂæB6†R†2F†R&V6öâæBF†R67&Fò'W’—Bà¢òò†&÷F‚F†RvF²ræBF†Rw6²rÆW76öç2&RF†RöÆBW&6†6S¢–âF†R&ö&÷Bv÷&ÆBF†R6²—0¢òò&F6†WBw2F†æ·2öâv¶–ærÂ6òöæ6R6†R†öÆG2—BF†W’72t„U$UdU"6†R—2(	B&ööÖ†VÆBF†VÐ¢òòFòæB"ÂæBF†RvÆ²6VçB†W"÷WBFòF†Rv–æ6‚æB7G&–v‡B&6²–âFò&F6†WBf÷"¢òòW&6†6RÇ&VG’ÖFRâ÷væW"Â##bÓÓ#c¢'F†R7—7FVÒ7F–ÆÂ&WV—&W2ÖRFòvò&6²–ç6–FRgFW ¢òò’vò÷WG6–FRf÷"æò&V6öââââ’F†–æ²—Bw2vÆ—F6‚g&öÒF†R&Wf–÷W2vÆ·F‡&÷Vv‚Âv†–6‚vP¢òò6†÷'FVæVBâ"FW7G2ö÷Væ–ærÖ÷&FW"æ6§2¢²–C¢vF²rÂÆ&VÃ¢v÷öF²rÂ†–çC¢v÷öFµö‚rÂC¢trÂ&ööÓ¢trÂ†W&ó¢²wGWEöF²rÂwGWEöFµö‚uÒÀ¢74ç—v†W&S¢‚’Óâ‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’bbrç6fRæfÆw2æ†VÂÀ¢FöæS¢‚’Óâ‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’¢ò‚Æ–W"ç7v–ærÇÂÆ–W"æ6öÖ&õBâ¢¢„rç6fRæfÆw2çv–æ6„&—BÇÂrç6fRæfÆw2æ†VÂÇÂrç6fRæfÆw2æ'W'7DFöæR’ÒÀ¢òòD„RdôÅB4³¢GvòÆ–æW2(	Bv†B—BFöW2Âv†B—B6÷7G2(	BæB†—26÷VçFW ¢òò÷Vç2v—F‚F†R6²Ö&¶VBâöæRW&6†6S²F†R7FW—2F†RW&6†6Rà¢²–C¢w6²rÂÆ&VÃ¢v÷÷6²rÂ†–çC¢v÷÷6µö‚rÂC¢t"rÂ&ööÓ¢t"rÂ&ö&ó¢G'VRÀ¢74ç—v†W&S¢‚’Óârç6fRæfÆw2æ†VÂÀ¢FöæS¢‚’Óârç6fRæfÆw2æ†VÂÒÀ¢òòD„R4õ$RD„Rt”ä4‚Dôô²ÂÖVæFVBv—F‚v†B6†R§W7B&÷Vv‡Bâ„6fRF†@¢òò&V6†W2F†—2BgVÆÂ†VÇF‚(	B—B&W7FVBBF†RöBöâF†Rv’&6²(	B7F–ÆÀ¢òòvWG2F†RöæR67&—FVB7W&vR–âGWDVçFW"Â&V6W6R&W—"6ææ÷B&RFVv‡@¢òòFò6öÖV&öG’v—F‚æ÷F†–ærFò&W—"â¢²–C¢v†VÂrÂÆ&VÃ¢v÷ö†VÂrÂ†–çC¢v÷ö†VÅö‚rÂ†W&ó¢²wGWEö†VÂrÂwGWEö†VÅö‚uÒÀ¢FöæS¢‚’ÓâÆ–W"æ6÷&W2ãÒÆ–W"æÖ„6÷&W2‚’ÒÀ¢²–C¢v'W'7BrÂÆ&VÃ¢v÷ö'W'7BrÂ†–çC¢v÷ö'W'7Eö‚rÂC¢trÂ&ööÓ¢trÂ†W&ó¢²wGWEö'W'7BrÂwGWEö'W'7Eö‚uÒÀ¢FöæS¢‚’Óâ„rç6fRæfÆw2bbrç6fRæfÆw2æ'W'7DFöæR’ÒÀ¢òòD„Rd•%5BU¥¤ÄRÔôåTÔTåBÂ§W7B7BF†Rv–æ6‚ÂöâF†R6ÖR67&VVâ2F†P¢òò&ö÷F‚Fö÷"æBöâF†Rv’÷WB(	BæWfW"&V†–æB†W"à¢²–C¢væöFRrÂÆ&VÃ¢v÷öæöFRrÂ†–çC¢v÷öæöFUö‚rÂC¢trÂ&ööÓ¢trÂ†W&ó¢²wGWEöæöFRrÂwGWEöæöFUö‚uÒÀ¢FöæS¢‚’Óârç6fRæfÆw2ç&Eöã‚ÇÂ„rç6fRæ—Â’ãÒÒÀ¢²–C¢vvòrÂÆ&VÃ¢v÷övòrÂ†–çC¢v÷övõö‚rÂC¢trÂ†W&ó¢²wGWEövòrÂwGWEövõö‚uÒÀ¢FöæS¢‚’ÓâfÇ6RÒÂòòVæG2'’ÆVf–ærF†R&ööÐ¥Ó°¢òòEtòtÔU2ÂôäRTät”äS¢äõ5Dõ26†&W2F†W6R&öö×2'WBæ÷B&F6†WBw27F÷'’(	@¢òò—G2G&FW"—2v¶RÂ—G2†W&ò†VÇ2æB'W'7G2g&öÒ&—'F‚â&ö&ö7FW2&P¢òò76VB÷fW"–âF†Bv÷&ÆBÂæB†W&öæÖW2F†RvVæW&–2v÷&F–ær—B¶VW2à¦6öç7BEUEôÄ5BÒEUEõ5DU2æÆVæwF‚Ò²òòF†Rvvòr7FWÂæBF†R÷VâFö÷ ¢òòââææBF†RÆ—7BF†R6fW2vW&Rw&—GFVâv–ç7B&Vf÷&RF†R÷Væ–ærv0¢òò&V'V–ÇBÂ6òâ–æFW‚6fVB'’F†B'V–ÆB&W7VÖW2öâF†R&–v‡BÆW76öâà¦6öç7BEUEôôÄEô”E2Ò²vÖ÷fRrÂv÷WBrÂv§V×rÂvvFRrÂvF²rÂv¶–ÆÂrÂv6ö–ârÂv'W’rÂv†VÂrÂv'W'7BrÂvæöFRrÂw6¶–ÆÂrÂvvòuÓ°¢òò6öÖRÆW76öç2æVVBF†Rv÷&ÆBFò6†ævR&Vf÷&RF†W’Ö¶Rç’6Vç6Rà¦gVæ7F–öâGWDVçFW"‡7B’°¢–b‚7BÇÂÆ–W"’&WGW&ã°¢òò‡F†R&ö&÷Bv÷&ÆC¢F†R6²—2&F6†WBw2v–gBöâv¶–ærÂ÷væW"##bÓÓ#À¢òò&öæR6†÷B–ç7FVBöb×VÇF—ÆR7FW2"(	B6†R—2v†öÆRÂF†R6&B†26–Bv†@¢òòF†R6²FöW2ÂæBF†Rf—'7B&VÂ‡W'B—2v†BFV6†W2F†RÖVæBâöæÇ¢òòäõ5Dõ2Âv†÷6R†W&ò†VÇ2g&öÒ&—'F‚Â7F–ÆÂ7FvW2F†R7W&vRâ¢–b‡7Bæ–BÓÓÒv†VÂrbbÆ–W"æ6÷&W2ãÒÆ–W"æÖ„6÷&W2‚’bbG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’°¢òòD„Rd•%5B5U$tRÂôâU%õ4Râ&W—"6ææ÷B&RFVv‡BFò6öÖV&öG’BgVÆÀ¢òò†VÇFƒ¢F†R'WGFöâFöW2æ÷F†–ærÂæBÆW76öâv†÷6RFVÖöç7G&F–öâ—2¢òòæòÖ÷ÆæG22æö—6Râ6òF†R6²w2f—'7B7W&vR&—FW2öæ6R(	B67&—FVBÀ¢òò6VBBF†—26–ævÆR6÷&RÂæB7FvVB–âF†RFVâv†W&Ræ÷F†–ærVÇ6P¢òò6â‡W'B†W"v†–ÆR6†Rv÷&·2÷WBF†Rç7vW"âF†R6†—6—2v‡’à¢Æ–W"æ6÷&W2ÒÖF‚æÖ‚ƒÂÆ–W"æ6÷&W2Ò“°¢ræ6÷&TfÆ6‚Ò²“¢Æ–W"æ6÷&W2ÂC¢ãbÓ°¢Æ–W"æ•BÒÖF‚æÖ‚‡Æ–W"æ•BÇÂÂãB“°¢6Òç6†¶RÒÖF‚æÖ‚†6Òç6†¶RÂR“°¢ræfÆ6‚ÒÖF‚æÖ‚„ræfÆ6‚ÂãR“°¢6g‚‚v‡W'Br“°¢'W'7B‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²Æ–W"æ‚ò"Â#Âr3†fcffbrÂ#3ÂãbÂ“Â2ÂG'VR“°¢–b‡G—VöbD'W§¢ÓÓÒvgVæ7F–öâr’D'W§¢ƒc“°¢Ð¢òòF†R6²v2&÷Vv‡BgVÆÃ²†VÂ7VæG2F†—&Böb—BâF†R'W'7BÆW76öà¢òò×W7BæWfW"&R&VgW6VBf÷"vçBöbföÇG26†Rv2æWfW"FöÆBFòV&âà¢–b‡7Bæ–BÓÓÒv†VÂrbbÆ–W"çföÇG2ÂÆ–W"æ†VÄ6÷7B‚’’Æ–W"çföÇG2ÒÆ–W"æ†VÄ6÷7B‚“°¢–b‡7Bæ–BÓÓÒv'W'7BrbbG—Vöb%U%5EõdôÅE2ÓÓÒvçVÖ&W"rbbÆ–W"çföÇG2Â%U%5EõdôÅE2’Æ–W"çföÇG2Ò%U%5EõdôÅE3°§Ð¢òòt„BD„R4„•4•2ÂäBt…’•B5DõTB4””är'7F–6²"à¢òð¢òòF†R6†—æÖW2F†R6öçG&öÂF†—2Æ–W"7GVÆÇ’†2–âF†V—"†æG3¢F†R¶W¢òòF†W’&÷VæBÂF†RB'WGFöâF†W’&÷VæBÂ÷"F†Röâ×67&VVâvÇ—‚öâ†öæP¢òò†7FÄæÖRÂ§2÷7F÷'’Ö÷Væ–æræ§2(	BF†R6ÖRæÖW2F†RF–ÆöwVRf–ÆÇ2´D·Ð¢òòv—F‚Â6ò6†—æBÆ–æR6âæWfW"F—6w&VR’âvÆ¶–ær7FW26†÷rF†P¢òòF—&V7F–öâFòvòÂæ÷BF†RæÖRöbF†R7F–6²à¦6öç7BEUEôD•"Ò²Ö÷fS¢~(i(i"rÂ÷WC¢~(i"rÂvó¢~(i"rÓ°¢òòt„”4‚t’D„R5DUô”åE2Â2F—&V7F–öâF†Rv÷&ÆB'&÷ræBF†RF÷V6‚7F–6°¢òò6â&÷F‚G&râF†RÖ&¶W"W6VBFò&RöæR6†Rf÷"WfW'—F†–ær(	Bâ'&÷p¢òòö–çF–ærDõtâB—G2F&vWB(	B6òF†Rf—'7B–ç7G'V7F–öâöbF†RvÖRÂ'vÆ°¢òò&–v‡B"Âv2–ÆÇW7G&FVB'’â'&÷rö–çF–ærBF†RfÆö÷"ÂæBF†RFö÷"F†@¢òò6·2f÷"U†Bâ'&÷r–ÖVBF÷vâB†W"†VBâ÷væW"Â##bÓÓ3¢'F†P¢òò'&÷rF—&V7F–öâ—2F÷vçv&B–ç7FVBöbFòF†R&–v‡BÂv†–6‚—26öægW6–ærââà¢òòF†W’§W7B7FæBF†W&RæBFòæ÷B¶æ÷rv†BFòFò"ÂæB'v†VâF†W’&V6‚F†P¢òòFö÷"Â&W72W6†÷VÆB&RÖ÷&Rö'f–÷W2"à¦gVæ7F–öâGWDF—"‡7BÂb’°¢–b‚7BÇÂbÇÂbç7W&W76VB’&WGW&âçVÆÃ°¢–b‡bæ7F–öâÓÓÒuUr’&WGW&âwWs°¢–b‡bæ7F–öâbbbæ7F–öâÓÒtÔõdRr’&WGW&âçVÆÃ°¢6öç7B‚ÒGWD†æB‡b“°¢&WGW&â‚ÓÓÒ~(iròvÆVgBr¢†‚ÓÓÒ~(i"rÇÂ‚ÓÓÒ~(i(i"r’òw&–v‡Br¢çVÆÃ°§Ð¦6öç7BEUEô5D”ôâÒ²§V×¢t¥TÕrÂ6Æs¢tD²rÂæ÷FS¢t”åBrÂG&vW#¢t”åBrÂ&W—#¢t”åBrÂöC¢t”åBrÂ6³¢t”åBrÀ¢†VÃ¢t„TÂrÂF³¢tD²rÂ'W'7C¢tD²rÂæöFS¢t”åBrÓ°¦gVæ7F–öâGWD†æB‡7B’°¢–b‡7Bæ6öçG&öÂ’&WGW&â7Bæ6öçG&öÃ°¢–b‡7Bæ7F–öâÓÓÒtÔõdRrÇÂ7Bæ7F–öâ’&WGW&âEUEôD•%·7Bæ–EÒÇÂ~(i"s°¢–b‡G—Vöb7FÄæÖRÓÓÒvgVæ7F–öâr’&WGW&â7FÄæÖR‡7Bæ7F–öâ“°¢&WGW&â7Bæ7F–öã°§Ð¢òòD„RäU…B5D”ôâÂäBt„U$RâöæRF&vWBÂöæR6öçG&öÃ¢f"g&öÒF†RF&vWBF†P¢òò6†—ö–çG2F†Rv’†â'&÷rÂ&föÆÆ÷rF†RvöÆBÖ&¶W""“²B—BÂF†R6†— ¢òòæÖW2F†RöæR6öçG&öÂF†BFöW2F†R7FWâ7FWv†÷6RFW7F–æF–öâ—2–à¢òòæ÷F†W"v¶–ær&ööÒÆVG2†W"F†W&Rf—'7B(	B÷WBöbF†RFVâ'’—G2Fö÷"Â÷ ¢òò–çFòF†R&ö÷F‚(	B6òF†RvÆ²Çv—2'Vç2f÷'v&BFòF†RF†–ær&V–ærFVv‡Bà¦gVæ7F–öâGWE&ö×B‡7B’°¢6öç7B7F–öâÒEUEô5D”ôå·7Bæ–EÒÇÂtÔõdRs°¢6öç7Bf–WrÒ²ââç7BÂF&vWC¢çVÆÂÂ7F–öâÂf#¢7F–öâÓÓÒtÔõdRròçVÆÂ¢ubr²7F–öâÓ°¢òòVçG'’—2Ç&VG’6ö×ÆWFS²F†R6†÷'B6ö×ÆWF–öâ†öÆB×W7Bæ÷B&÷WFP¢òò†W"&6²÷WG6–FR&Vf÷&RF†RÆWGFW"ÆW76öâ&V6öÖW27F—fRà¢–b‡7Bæ–BÓÓÒv&ö÷F‚rbbrç&ööÔ–BÓÓÒt"r’°¢f–Wrç7W&W76VBÒG'VS²f–Wræ7F–öâÒçVÆÃ²f–Wrçf"ÒçVÆÃ²&WGW&âf–Ws°¢Ð¢–b‡7Bæ†W&òbbG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’²f–WræÆ&VÂÒ7Bæ†W&õ³Ó²f–Wræ†–çBÒ7Bæ†W&õ³Ó²Ð¢6öç7B2ÒÆ–W"ç‚²Æ–W"çrò#°¢6öç7BFö÷'2ÒG—VöbvFTFö÷'2ÓÓÒvgVæ7F–öâròvFTFö÷'2‚’¢µÓ°¢6öç7Bö–çBÒ‡‚Â’Â6öÆ÷"Â&F—W2Ò3’Óâ²f–WrçF&vWBÒ²‚Â’Â6öÆ÷"Â&F—W2Ó²Ó°¢6öç7BG&fVÂÒ‚’Óâ°¢f–Wræ7F–öâÒtÔõdRs²f–Wrçf"ÒçVÆÃ°¢f–Wræ6öçG&öÂÒf–WrçF&vWBÇÂ2Âf–WrçF&vWBç‚ò~(i"r¢~(is°¢f–Wræ†–çBÒwGWE÷v÷&·6†÷ö‚s°¢Ó°¢òòFö÷"—2vÆ¶VBFòÂF†VâVçFW&VBv—F‚U ¢6öç7BFö÷%&ö×BÒ†Fö÷"ÂÆ&VÂÂ†–çB’Óâ°¢6öç7B‚ÒvFUv÷&ÆE‚†Fö÷"“°¢ö–çB‡‚Â2¢D”ÄRÂr6ffCsfr“°¢f–WræÆ&VÂÒÆ&VÃ²f–Wræ†–çBÒ†–çC°¢f–Wræ7F–öâÒuUs²f–Wrçf"ÒçVÆÃ²f–Wræ6öçG&öÂÒçVÆÃ°¢–b„ÖF‚æ'2‡2Ò‚’âƒ’G&fVÂ‚“°¢Ó°¢òòââææBF†–ær—2vÆ¶VBFòÂF†VâW6VBv—F‚F†R7FWw2÷vâ6öçG&öÀ¢6öç7BW6TBÒ‡2Â6öÆ÷"’Óâ°¢–b‚2’&WGW&âfÇ6S°¢ö–çB‡2ç‚²2çrò"Â2ç’²2æ‚ò"Â6öÆ÷"ÇÂr6ffCsfr“°¢–b„rææV"ÓÒ2’G&fVÂ‚“°¢&WGW&âG'VS°¢Ó°¢òòÒÒÒÒF†R&–v‡B&ööÒf—'7BÒÒÒÐ¢–b‡7BæBbbrç&ööÔ–BÓÒ7BæB’°¢–b„rç&ööÔ–BÓÓÒt"rbbFö÷'5³Ò’Fö÷%&ö×B†Fö÷'5³ÒÂv÷ö&6²rÂv÷ö&6µö‚r“°¢VÇ6R–b„rç&ööÔ–BÓÓÒtrbb7BæBÓÓÒt"r’°¢6öç7B&ö÷F‚ÒFö÷'2æf–æB†BÓâBç7G–ÆRÓÓÒv&ö÷F‚r“°¢–b†&ö÷F‚’Fö÷%&ö×B†&ö÷F‚Âv÷ö&ö÷F‚rÂv÷ö&ö÷F…ö‚r“°¢ÒVÇ6R–b„rç&ööÔ–BÓÓÒus"rbbFö÷'5³Ò’Fö÷%&ö×B†Fö÷'5³ÒÂwGWEövFRrÂwGWEövFUö‚r“°¢VÇ6R–b„rç&ööÔ–BÓÓÒusr’²ö–çB‚„rç&ööÔFVbçrÒãR’¢D”ÄRÂ2¢D”ÄRÂr6ffCsfr“²G&fVÂ‚“²f–WræÆ&VÂÒwGWEö÷WBs²f–Wræ†–çBÒwGWEö÷WEö‚s²Ð¢&WGW&âf–Ws°¢Ð¢òòÒÒÒÒF†R7FW—G6VÆbÒÒÒÐ¢6öç7B&F6†WBÒ„rç7FF–72ÇÂµÒ’æf–æB‡ÓâçG—RÓÓÒvç2rbbæW‡G&ÓÓÒw&F6†WBr“°¢–b‡7Bæ–BÓÓÒv÷WBrÇÂ7Bæ–BÓÓÒvvòr’ö–çB‚„rç&ööÔFVbçrÒãR’¢D”ÄRÂ2¢D”ÄRÂr6ffCsfr“°¢VÇ6R–b‡7Bæ–BÓÓÒv§V×r’ö–çBƒ2¢D”ÄRÂ¢D”ÄRÂr33vffCrÂ3B“°¢VÇ6R–b‡7Bæ–BÓÓÒvvFRr’²–b†Fö÷'5³Ò’Fö÷%&ö×B†Fö÷'5³ÒÂwGWEövFRrÂwGWEövFUö‚r“²Ð¢VÇ6R–b‡7Bæ–BÓÓÒv&ö÷F‚r’°¢6öç7B&ö÷F‚ÒFö÷'2æf–æB†BÓâBç7G–ÆRÓÓÒv&ö÷F‚r“°¢–b†&ö÷F‚’Fö÷%&ö×B†&ö÷F‚Âv÷ö&ö÷F‚rÂv÷ö&ö÷F…ö‚r“°¢ÒVÇ6R–b‡7Bæ–BÓÓÒvæ÷FRrÇÂ7Bæ–BÓÓÒw&W—"rÇÂ7Bæ–BÓÓÒw6²r’W6TB‡&F6†WB“°¢VÇ6R–b‡7Bæ–BÓÓÒvG&vW"r’°¢6öç7BG&vW"Ò„rç7FF–72ÇÂµÒ’æf–æB‡ÓâçG—RÓÓÒv6†W7BrbbæW‡G&ÓÓÒv—C¦&GBrbbæ÷VæVB“°¢–b‚W6TB†G&vW"’’W6TB‡&F6†WB“°¢ÒVÇ6R–b‡7Bæ–BÓÓÒwöBr’W6TB‚„rç7FF–72ÇÂµÒ’æf–æB‡ÓâçG—RÓÓÒv&Væ6‚r’Âr3†fcffbr“°¢VÇ6R–b‡7Bæ–BÓÓÒvF²rÇÂ7Bæ–BÓÓÒv'W'7BrÇÂ7Bæ–BÓÓÒv6Ærr’°¢6öç7BVæV×’Ò„ræVæVÖ–W2ÇÂµÒ’æf–æB‡ÓâbbæFVBbbæF—6&ÆVB“°¢–b†VæV×’’°¢ö–çB†VæV×’ç‚²VæV×’çrò"ÂVæV×’ç’²VæV×’æ‚ò"Âr6fc†fr“°¢–b‡G—VöbGWF÷&–Å&VG’ÓÓÒvgVæ7F–öârbbGWF÷&–Å&VG’‡f–Wr’bb„rçGWBbbrçGWBæ†öÆBâ’’G&fVÂ‚“°¢Ð¢ÒVÇ6R–b‡7Bæ–BÓÓÒvæöFRr’W6TB‚„rç7FF–72ÇÂµÒ’æf–æB‡ÓâçG—RÓÓÒw&–FFÆRrbbæ÷VæVB’Âr63–ffbr“°¢VÇ6R–b‡7Bæ–BÓÓÒv†VÂr’ö–çB‡2ÂÆ–W"ç’²Æ–W"æ‚ò"Âr6VcvC‚rÂ3"“°¢–b‡f–Wræ7F–öâÓÓÒt¥TÕrbbG—VöbGWF÷&–Å&VG’ÓÓÒvgVæ7F–öâp¢bbGWF÷&–Å&VG’‡f–Wr’bbf–WrçF&vWBbb„rçGWBbbrçGWBæ†öÆBâ’’G&fVÂ‚“°¢&WGW&âf–Ws°§Ð¢òòF†RÆW76öç2&R5DtTB”âD„R$ôôÓ¢÷Vâw&÷VæBf÷"F†Rf—'7BÂF†R7FWf÷ ¢òòF†R6V6öæBÂæBÖ6†–æRvÆ¶–ærB†W"f÷"F†RF†—&B(	B†VÆB§W7B6†÷'Bö`¢òòF÷V6†–ærÂ&V6W6RÆW76öâ–÷R6âf–Â—2æ÷BÆW76öâÂ—B—2f–v‡Bà¢òòD„RÄU54ôâ5å2D…$TR$ôôÕ2äõrÂæBv†–6‚fW&"&VÆöæw2Fòv†–6‚—2F†P¢òòv†öÆRö–çBöbF†R6†ævS¢ÔõdR–âF†R7&FÆR&ööÒÂ¥TÕöâF†RvÆ²FòF†P¢òò6—G’ÂæBWfW'—F†–ærF†B–çföÇfW2Ö6†–æRöâF†Rv¶–ærfÆö÷"öæ6R6†P¢òò6âÇ&VG’Fò&÷F‚âGWF÷&–ÂF†BFV6†W2–÷RFòVæ6‚&Vf÷&R—BFV6†W0¢òò–÷RFòvÆ²—2GWF÷&–Âw&—GFVâ–âF†R÷&FW"F†R6öFRv2Âæ÷BF†R÷&FW ¢òòF†RÆ–W"æVVG2à¢òð¢òòÆVf–ærF†R6†–âf÷'v&B…sÓâs"Óâ’Gfæ6W2—C²ÆVf–ær$4µt$@¢òòFöW2æ÷BVæB—BÂ&V6W6RvÆ¶–ærÆVgBFòÆöö²BF†R&ööÒ–÷Rvö¶R–â—0¢òò7W&–÷6—G’Âæ÷BFV6—6–öâFò6¶—F†RGWF÷&–Âà¦6öç7BEUEõ$ôôÕ2Ò²s¢Âs#¢Â¢"Â#¢"Ó°¢òòv†–6‚7FW÷Vç2V6‚&ööÒw2Fö÷"(	B6VRF†RfVæ6R–âWFFUGWF÷"‚¢òò‡F†R&ö÷F‚–çFW&–÷"—2'BöbF†Rv¶–ærfÆö÷"w27FvS¢7FW–ær–çFò—@¢òòÖ–BÖÆW76öâ×W7Bæ÷BVæBF†RGWF÷&–Â¦6öç7BEUEôDôõ"Ò²s¢v÷WBrÂs#¢vvFRrÂ¢vvòrÂ#¢vvòrÓ°¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òò4UTTåD”Â4ôåE$ôÅ2†÷væW"w2÷&FW"“¢6öçG&öÂFöW2æ÷BU„•5BVçF–ÂF†P¢òòÆW76öâF†BFV6†W2—B&Vv–ç2â'WGFöç2V"öâF†RF÷V6‚Æ–÷WBF†P¢òòÖöÖVçBF†W’&RæVVFVBæBæ÷B&Vf÷&S²¶W—2æBB'WGFöç2f÷"VçFVv‡@¢òòfW&'2&R–væ÷&VBâF†—2—2Væf÷&6VÖVçBÂæ÷BFV6÷&F–öâ(	BF†R'Vr—BVæG0¢òò—2F†RÆ–W"–çFW&7F–ærv—F‚F†RG&FW"&Vf÷&RF†Rf–v‡BÆW76öâÂ÷Væ–æp¢òò6†÷v—F‚¦W&ò67&ÂæB&VF–ærF†Rv†öÆRvÖR2'&ö¶Vâ‚$’6ææ÷@¢òò&VFVVÒç—F†–ær"’ât„TTÂô5$U5B&Ræ÷BFVv‡B–âF†RvÆ²BÆÂÂ6òF†W¢òò'&—fRv—F‚F†RFö÷"÷WB‚vvòr’âÖ÷fVÖVçBÂW6RæBF†RÖ&RæWfW ¢òòvFVC¢vÆ¶–ær—2F†Rf—'7BÆW76öâÂæBG&–ærÆ–W"Væ&ÆRFòW6P¢òò—2æ÷BFV6†–ærà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òò¥TÕ•2äõBôâD„•2Ä•5Bå’Ôõ$R†÷væW"Â##bÓ‚Ó#C¢'7F'Bv—F‚F—&V7F–öà¢òò6öçG&öÆÆW'2æB§V×g&öÒF†RfW'’&Vv–ææ–ær"’à¢òð¢òò—Bv2vFVB&V†–æB—G2÷vâÆW76öâÂv†–6‚6—G2Gvò7FW2–â(	BgFW"6†R†0¢òòvÆ¶VBæBgFW"6†R†2ÆVgBF†R&ööÒ6†Rvö¶R–ââ6òF†Rf—'7BÖ–çWFRö`¢òòF†RvÖR†æFVBF†RÆ–W"7F–6²æBæ÷F†–ærVÇ6RÂæB§V×'WGFöâF†@¢òòV&VBÆFW"&VG22F†RvÖR†f–ær&VVâ'&ö¶VâVçF–ÂF†Vâ&F†W"F†à¢òò2ÆW76öââvÆ¶–æræB§V×–ær&RF†RGvòF†–æw2Æ–W"v–ÆÂG'’&Vf÷&P¢òòF†W’&VBç—F†–ærÂæB&÷F‚æ÷rç7vW"g&öÒF†Rf—'7Bg&ÖRà¢òð¢òòF†RÄU54ôâ7F–ÆÂ†Vç2v†W&RF†W&R—26öÖWF†–ærFò6ÆV"(	BF†R7FW–âs ¢òò(	B&V6W6RFV6†–ærfW&"—2æ÷BF†R6ÖR2W&Ö—GF–ær—Bâv†B6†ævVB—0¢òòF†B&W76–ær§V×&Vf÷&RF†Bö–çBFöW2v†B—BÆöö·2Æ–¶R—B6†÷VÆBà¢òò”åDU$5B'&—fW2v—F‚F†RÆWGFW"‡F†Rf—'7BF†–ær6†R—26¶VBFòW6R’ÂF†P¢òò6Ærv—F‚F†R7G&–¶RÆW76öâBF†Rv–æ6‚Â4´”ÄÂv—F‚F†R÷Vâ&öBà¢òòD„R4Är•2äõBôâD„•2Ä•5Bå’Ôõ$RT•D„U"†÷væW"Â##bÓÓC¢&6Æw0¢òòf–Æ&ÆRg&öÒF†R7F'B"’â—Bv—FVBf÷"F†Rv–æ6‚ÆW76öâÂVÆWfVâ7FW2–âÀ¢òò6òF†RF†–ærWfW'’Æ–W"G&–W2F†—&B(	BgFW"vÆ¶–æræB§V×–ær(	BF–@¢òòæ÷F†–ærf÷"F†Rv†öÆRf—'7B7Bâ—Bç7vW'2g&öÒF†Rf—'7Bg&ÖS²F†RÆW76öà¢òò‡F†Rv6Ærr7FWÂöâF†R&öBFòF†RvFW2’—2v†W&RF†W&R—26öÖWF†–ærFð¢òò†—BÂW†7FÇ’2F†R§V×w2—2v†W&RF†W&R—26öÖWF†–ærFò6ÆV"à¦6öç7BEUEõTäÄô4²Ò²”åC¢væ÷FRrÂ„TÃ¢v†VÂrÂ4´”ÄÃ¢vvòrÂt„TTÃ¢vvòrÂ5$U5C¢vvòrÂD4ƒ¢vvòrÂ45C¢vvòrÂ4ôäs¢vvòrÂ4Äs¢vvòrÂ$Ó¢vvòrÂ5D#¢vvòrÂ%$”C¢vvòrÓ°¦gVæ7F–öâGWDÆÆ÷w2†7B’°¢–b‡G—VöbGWF÷&–ÄÆÆ÷w2ÓÓÒvgVæ7F–öâr’&WGW&âGWF÷&–ÄÆÆ÷w2†7B“°¢6öç7BæVVBÒEUEõTäÄô4µ¶7EÓ°¢–b‚æVVB’&WGW&âG'VS°¢–b‚rÇÂrç6fRÇÂrçGWB’&WGW&âG'VS°¢–b„rç6fRæfÆw2bbrç6fRæfÆw2çGWB’&WGW&âG'VS°¢–b…EUEõ$ôôÕ5´rç&ööÔ–EÒÓÓÒVæFVf–æVB’&WGW&âG'VS°¢6öç7B–G‚ÒEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒæVVB“°¢&WGW&â–G‚ÂÇÂrçGWBæ’ãÒ–Gƒ°§Ð¢òòD„R5DUÂ”âäBõUBôbD„R4dR(	B'’äÔRâF†R÷Væ–ærv2&V'V–ÇBæB—G0¢òòÆ—7B&V÷&FW&VBƒ##bÓÓ’’ÂæBâ–æFW‚6fVB'’F†RöÆBÆ—7Bv÷VÆB&W7VÖP¢òòöâv†FWfW"æ÷r6—G2BF†BçVÖ&W"âF†R–B—2v†B—26fVBæ÷p¢òò†fÆw2çGWD–BÂv—F‚fÆw2çGWD’¶WB&W6–FR—B“²6fRF†BöæÇ’†2F†RöÆ@¢òò–æFW‚—2ÖVBF‡&÷Vv‚F†RöÆBÆ—7BFòF†RÆW76öâF†B&WÆ6VB—BÂF†Và¢òò6'&–VB7BWfW'’7FWF†R6fRw2÷vâf7G26†÷r—2Ç&VG’&V†–æB†W"(	@¢òòÆ–W"v†òvö¶R&F6†WBVæFW"F†RöÆB÷Væ–ær—2æ÷B6¶VBFò&VB†—0¢òòÆWGFW"v–âà¦6öç7BEUEôe$ôÕôôÄBÒ²F³¢v&ö÷F‚rÂ¶–ÆÃ¢v&ö÷F‚rÂ6ö–ã¢v&ö÷F‚rÂ'W“¢væ÷FRrÂ†VÃ¢v†VÂrÂ'W'7C¢vF²rÂæöFS¢væöFRrÂ6¶–ÆÃ¢vvòrÓ°¦6öç7BEUEõ4UEDÄTBÒ°¢6Æs¢bÓâbæf—'7D¶–ÆÂÇÂbævFT÷VæVBÇÂbç&F6†WE&W—&VBÀ¢æ÷FS¢bÓâbæ÷æ÷FRÇÂbç&F6†WE&W—&VBÀ¢G&vW#¢†bÂ7b’Óâ‡7bæ—FV×2bb7bæ—FV×2ç&F6†WD6VÆÂ’ÇÂbç&F6†WE&W—&VBÀ¢&W—#¢bÓâbç&F6†WE&W—&VBbbbæ÷FöÆBÀ¢öC¢bÓâbæ÷öBÀ¢6³¢bÓâbæ†VÂÀ§Ó°¦gVæ7F–öâGWE&W7F÷&R‡7b’°¢6öç7BbÒ‡7bbb7bæfÆw2’ÇÂ·Ó°¢–b†bçGWD–B’°¢6öç7B²ÒEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒbçGWD–B“°¢–b†²ãÒ’&WGW&â³°¢Ð¢6öç7BöÆBÒEUEôôÄEô”E5´ÖF‚æÖ‚ƒÂÖF‚æÖ–â…EUEôôÄEô”E2æÆVæwF‚ÒÂbçGWD’Â’•Ó°¢ÆWB’ÒÖF‚æÖ‚ƒÂEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒ…EUEôe$ôÕôôÄE¶öÆEÒÇÂöÆB’’“°¢–b‚†bçGWD’Â’â’v†–ÆR†’ÂEUEôÄ5BbbEUEõ4UEDÄTEµEUEõ5DU5¶•Òæ–EÒbbEUEõ4UEDÄTEµEUEõ5DU5¶•Òæ–EÒ†bÂ7b’’’²³°¢&WGW&âÖF‚æÖ‚ƒÂÖF‚æÖ–â…EUEôÄ5BÂ’’“°§Ð¦gVæ7F–öâGWE6fR‡7bÂB’°¢–b‚7bÇÂB’&WGW&ã°¢–b‚7bæfÆw2’7bæfÆw2Ò·Ó°¢6öç7Bv2Ò7bæfÆw2çGWD–BòEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒ7bæfÆw2çGWD–B’¢Ó°¢–b‡v2ãÒBæ’’&WGW&ã²òòöæRv“¢æWfW"w&—GFVâ&6·v&G0¢7bæfÆw2çGWD’ÒBæ“°¢7bæfÆw2çGWD–BÒEUEõ5DU5µBæ•ÒòEUEõ5DU5µBæ•Òæ–B¢vvòs°¢–b‡G—VöbW'6—7BÓÓÒvgVæ7F–öâr’W'6—7B‚“°§Ð¦gVæ7F–öâWFFUGWF÷"†GB’°¢6öç7B7bÒrç6fS°¢–b‚7bÇÂÆ–W"ÇÂÆ–W"æFVB’&WGW&ã°¢–b‡7bæfÆw2bb7bæfÆw2çGWB’&WGW&ã°¢–b…EUEõ$ôôÕ5´rç&ööÔ–EÒÓÓÒVæFVf–æVB’²òòF†Rv†öÆRv¶–ær—2&V†–æB†W ¢–b‡7bæfÆw2’7bæfÆw2çGWBÒ°¢rçGWBÒçVÆÃ²–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚’²DõT4‚æ†’ÒçVÆÃ²DõT4‚æ†”F—"ÒçVÆÃ²Ð¢&WGW&ã°¢Ð¢òòD„RÄU54ôâ•2ôäRt’ÂäB•BU4TBDòdõ$tUBD„BôâUdU%’$TÄôBà¢òð¢òòrçGWBÆ—fVBöæÇ’–âÖVÖ÷'’âF†R6fR6'&–VBfÆw2çGWFf÷"'F†Rv†öÆP¢òòvÆ²—2&V†–æB†W""æBæ÷F†–ærf÷"'6†R—2öâ7FW6WfVâöbGvVÇfR"(	B6ð¢òòvR&VÆöBÂ†öæRF†BG&÷VBF†RF"Â÷"6fR–6¶VBWBF†P¢òò&ö÷F‚7F'FVBg&W6‚²“¢ÖæBFVv‡BÔõdRv–âÂF†VâõUBÂF†Và¢òò¥TÕÂ–âF†R6†÷6†R†BÇ&VG’&÷Vv‡Bg&öÒâF†R÷væW#¢%v†Vâ’7F'@¢òòBF†R6†÷Â’vÒ7F'F–ærF†RÆö÷öbFV6†–ærÆÂ÷fW"v–ââââ—Bw2¢òòöæRF–ÖRF†–ærâ"F†R7FW–æFW‚—2–âF†R6fRæ÷r†fÆw2çGWD’’Âw&—GFVà¢òòöâWfW'’Gfæ6RÂæB'Vâ&W7VÖW2öâF†RÆW76öâ—Bv2öââF†W&R—2æð¢òòv’&6²F÷vâF†RÆ—7C¢F†R–æFW‚öæÇ’WfW"w&÷w2à¢–b‚rçGWB’rçGWBÒ²“¢GWE&W7F÷&R‡7b’ÂC¢Â†öÆC¢ÂFöæUC¢Ó°¢6öç7BBÒrçGWC°¢6öç7B7BÒEUEõ5DU5µBæ•Ó°¢òòäõD„”ärôâD„Rt´”ärdÄôõ"d”t…E2t„”ÄR4„R•2$T”ärDTt…BâF†R–&@¢òòv–æ6‚—2F†R7G&–¶RæB'W'7BÆW76öç2rF&vWBÂæ÷BâVæ6÷VçFW#¢6ÆÒ†—@¢òò†öÆG2—G2&ÒæBæWfW"7v–æw2(	Bv–æ6‚æ§2’VçF–ÂF†RÆW76öç2&R&V†–æ@¢òò†W"Â6òæòÆW76öâ—2WfW"–çFW''WFVB'’†—B6†Rv2æ÷BFVv‡BFò&VBà¢òòââçv—F‚ôäRW†6WF–öâÂæB—B—2F†Rö–çBöb—C¢F†R6ÖÆÂÖ6†–æRöâF†P¢òò&öBFòF†RvFW2†f—'7DföR’—2†W"f—'7Bf–v‡BÂæBf–v‡Bv—F‚6öÖWF†–æp¢òòF†B6ææ÷BF÷V6‚†W"—26†÷&Râ—B7F—2Æ—fR(	BæB7F÷2&V–ær&ÆRFð¢òò…U%B†W"öæÇ’–b6†R—2F÷vâFòGvò6÷&W2Â&V6W6Ræö&öG’F–W2–âF†P¢òòf—'7BÖ–çWFRà¢òð¢òò•B•25D”ÄÂD„U$RDò$R„•B†÷væW"Â##bÓÓRÂöâF†R†öæS¢&GF6¶–æp¢òòF†Rf—'7BVæV×’—2æ÷B7GVÆÇ’Fö–ærç’FÖvRâ—Bw276–ærF‡&÷Vv‚F†P¢òòVæV×’"’âF†BÖW&7’W6VBFò&R6ÆÖÂæB6ÆÒ—2F†R5U$TB7FFS¢6ÆÐ¢òòÖ6†–æR6ææ÷B&R‡W'BæB6ææ÷B&RF÷V6†VBâ6òÆ–W"v†ò†B&VVà¢òò7GVærGv–6Rf÷VæB†W"6Ærvö–ærF‡&÷Vv‚F†RF†–ær—Bv2ö–çFVBBÂv—F€¢òòF†RÆW76öâ7F–ÆÂ6¶–ær†W"Fò7G&–¶R—Bâ—BvöW2ÔTT²–ç7FVB(	B—B¶VW0¢òò—G2&öG’æB—G2†—Bö–çG2æBÆ÷6W2öæÇ’—G27F–ær„VæV×’çWFFR’à¢f÷"†6öç7BRöb„ræVæVÖ–W2ÇÂµÒ’’°¢–b‚RÇÂRæFVBÇÂRæF—6&ÆVBÇÂRç&W67VVB’6öçF–çVS°¢–b†Ræf—'7DföR’°¢Ræ6ÆÒÒfÇ6S²Ræ‡—æõBÒ²RæÖVV²ÒÆ–W"æ6÷&W2ÃÒ#°¢òòæB—B¶VW2Fò—G2fÆC¢æWfW"WF†RÖ÷VæB&V†–æB—BÂæWfW"öfbF÷vâF†R&ö@¢–b†Ræ†öÖU‚ÒçVÆÂ’°¢–b†Rç‚ÂRæ†öÖU‚ÒB’²Rç‚ÒRæ†öÖU‚ÒC²–b†Rçg‚Â’Rçg‚Ò²Ð¢VÇ6R–b†Rç‚âRæ†öÖU‚²B’²Rç‚ÒRæ†öÖU‚²C²–b†Rçg‚â’Rçg‚Ò²Ð¢Ð¢6öçF–çVS°¢Ð¢Ræ6ÆÒÒG'VS²Ræ‡—æõBÒÖF‚æÖ‚†Ræ‡—æõBÇÂÂ“°¢Ð¢–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚’°¢6öç7B&ö×BÒ7BbbGWE&ö×B‡7B“°¢DõT4‚æ†’Ò‡&ö×Bbb&ö×Bçf"bbDõT4‚æVæ&ÆVB’ò&ö×Bçf"¢çVÆÃ°¢DõT4‚æ†”F—"ÒDõT4‚æVæ&ÆVBbb‡&ö×Bbb&ö×Bçf"’òGWDF—"‡7BÂ&ö×B’¢çVÆÃ°¢Ð¢òòD„RDôõ"t•E2âæ÷F†–ær†W&R6â‡W'B†W"æBæ÷F†–ær†W&R6âG&†W"(	@¢òò'WBFV6†–ær&ööÒ6†R6âvÆ²7G&–v‡B÷WBöbFV6†W2öæÇ’F†Rf—'7@¢òòfW&"Âv†–6‚—2v†B†VæVC¢6†R7G&öÆÆVB7BF†RÖ6†–æR6†Rv2&V–æp¢òò6¶VBFò67&F6‚æB–çFò&ööÒv—F‚&VÂöæW2âF†Rv’÷WB†öÆG2VçF–À¢òòF†RF‡&VRfW&'2&RFöæRÂæBF†Vâ÷Vç2—G6VÆbà¢òòââææBæ÷rF†W&R&RD…$TRFö÷'2Â&V6W6RF†RÆW76öâ7ç2F‡&VR&öö×2à¢òòV6‚öæR†öÆG2VçF–ÂF†R&ööÒ—B&VÆöæw2Fò†2f–æ—6†VBFV6†–ærÂæBF†P¢òò7FWF†B÷Vç2—B—2F†R7FWF†B6·2†W"FòvòF‡&÷Vv‚—B(	Bv†–6‚—0¢òòv‡’÷WFæBvFV&R7FW2BÆÂ&F†W"F†â§W7BvÆ¶–ærà¢òð¢òòF†RfVæ6RW6VBFò&R6–ævÆRBæ’ÂEUEôÄ5FÂæBv—F‚F†Rv¶–ær&öö×0¢òò–âg&öçBöbF†BfVæ6VB†W"–çFòF†R7&FÆRf÷"F†Rv†öÆRGWF÷&–Ã¢F†P¢òòFö÷"÷WBöbs6÷VÆBæ÷B÷VâVçF–ÂF†RÄ5BÆW76öâ–âv2FöæRÂ–â¢òò&ööÒ6†R6÷VÆBæ÷B&V6‚âFW7G2ö÷Væ–æræ6§26Vv‡B—B(	B6†RvÆ¶VBFð¢òòƒÓcæB7F÷VBF†W&Rf÷&WfW"à¢6öç7B÷VäBÒEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒ…EUEôDôõ%´rç&ööÔ–EÒÇÂvvòr’“°¢–b†÷VäBãÒbbBæ’Â÷VäB’°¢6öç7BÆ–ÒÒ„rç&ööÔFVbçrÒ"ã"’¢D”ÄRÒÆ–W"çs°¢–b‡Æ–W"ç‚âÆ–Ò’°¢Æ–W"ç‚ÒÆ–Ó²–b‡Æ–W"çg‚â’Æ–W"çg‚Ò°¢òòäB4„R•2DôÄB4„R•2$T”är„TÄBâF†R6Æ×W6VBFò&R6–ÆVçC¢vÆ°¢òò&–v‡BÂ7F÷FVBv–ç7Bæ÷F†–ærÂæò7W'F–âÂæò6÷VæBÂæò&V6öâ(	@¢òòF†R÷væW"w2&W÷'Bv2&æ÷B6ÆV"v‡’’6âwBvò7BF†R6†÷"â¢òò†VÆBFö÷"†2Fòç7vW"v†Vâ–÷RW6‚öâ—BÂ6òW6†–ærÆ–v‡G2F†P¢òò7W'F–âæB&R×ö–çG2F†Rö&¦V7F—fRâBçW6‚FV6—2–âG&uGWF÷"à¢–b†–äB‚u$”t…Br’’°¢–b‚BçW6‚’6g‚‚w†—Br“°¢BçW6‚Ò°¢Ð¢Ð¢ÒVÇ6R–b…Bæ÷VæVBÓÒrç&ööÔ–B’°¢Bæ÷VæVBÒrç&ööÔ–C²òòW"$ôôÒÂæ÷Böæ6RW"'Và¢6g‚‚v67Br“²6Òç6†¶RÒÖF‚æÖ‚†6Òç6†¶RÂ2“°¢f÷"†ÆWB’Ò²’Âƒ²’²²¢FE'B‚„rç&ööÔFVbçrÒãb’¢D”ÄRÂ¢D”ÄR²&æBƒÂ2ãB¢D”ÄR’À¢&æB‚ÓCÂc’Â&æB‚ÓsÂ3’Â&æBƒãBÂã‚’Âr33vffCrÂ"ãbÂ#ÂG'VR“°¢Ð¢–b‚7B’&WGW&ã°¢òò7FWöb&F6†WBw27F÷'’Â–âF†Rv÷&ÆBF†BFöW2æ÷B†fR—@¢–b‡7Bç&ö&òbbG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’°¢Bæ’²³²BçBÒ²Bæ†öÆBÒ²GWDVçFW"…EUEõ5DU5µBæ•Ò“²GWE6fR‡7bÂB“²&WGW&ã°¢Ð¢BçB³ÒGC°¢–b…Bæ†öÆBâ’²Bæ†öÆBÓÒGC²–b…Bæ†öÆBÃÒ’²Bæ’²³²BçBÒ²GWDVçFW"…EUEõ5DU5µBæ•Ò“²GWE6fR‡7bÂB“²Ò&WGW&ã²Ð¢ÆWBö²ÒfÇ6S°¢G'’²ö²Ò7BæFöæR‚“²Ò6F6‚†R’²ö²ÒfÇ6S²Ð¢òòF†RÆW76öâ—2öæÇ’ÆV&æVBv†W&R—B—2FVv‡B‡6VR&ööÖ&÷fR¢–b‡7Bç&ööÒbbrç&ööÔ–BÓÒ7Bç&ööÒbb‡7Bç74ç—v†W&Rbb7Bç74ç—v†W&R‚’’’ö²ÒfÇ6S°¢–b†ö²bbBçBâã#R’°¢Bæ†öÆBÒãs°¢6g‚‚w–6²r“°¢'W'7B‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²BÂ"Âr33vffCrÂ“ÂãRÂ##Â2ÂG'VR“°¢Ð§Ð¦gVæ7F–öâG&uGWF÷"‚’°¢6öç7B7bÒrç6fS°¢–b‚7bÇÂrçGWBÇÂ‡7bæfÆw2bb7bæfÆw2çGWB’ÇÂÆ–W"ÇÂrç7FFRÓÒuÄ’rÇÂrævFUvÆ²ÇÂræF–ÆörÇÂræ7WBÇÂrçv¶RÇÂræ&÷74VçG'’ÇÂEUEõ$ôôÕ5´rç&ööÔ–EÒÓÓÒVæFVf–æVB’&WGW&ã°¢6öç7BBÒrçGWC°¢6öç7B7BÒEUEõ5DU5µBæ•Ó°¢–b‚7B’&WGW&ã°¢–b‡GWE&ö×B‡7B’ç7W&W76VB’²rçGWD6†—ÒçVÆÃ²&WGW&ã²Ð¢6öç7B&ö¦V7E‚Ò‚ÓâG—Vöbv÷&ÆE67&VVå‚ÓÓÒvgVæ7F–öâròv÷&ÆE67&VVå‚‡‚’¢‚Ö6Òçƒ°¢6öç7B&ö¦V7E’Ò’ÓâG—Vöbv÷&ÆE67&VVå’ÓÓÒvgVæ7F–öâròv÷&ÆE67&VVå’‡’’¢’Ö6Òç“°¢6öç7B‚Ò&ö¦V7E‚‡Æ–W"ç‚·Æ–W"çró"’Â’Ò&ö¦V7E’‡Æ–W"ç’Ó"“°¢6öç7BÆV&æVBÒBæ†öÆBâ°¢6öç7BRÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#c’¢ãS°¢òòD„RD„”är$T”ärDTt…BÂ$”ätTBâ6&BF†BæÖW2fW&"FV6†W2æ÷F†–ær–`¢òòF†RÆ–W"6ææ÷B6VRv†B—B—2&÷WB(	B6òF†R7FWvWG2&–ærv†–ÆRF†P¢òò§V×—2&V–ærFVv‡BæBF†RÖ6†–æRvWG2öæRv†–ÆRF†R6Ær—2à¢6öç7BÖ&²Ò‡w‚Âw’Â"Â6öÂÂF—"Â¶W’’Óâ°¢6öç7B7‚Ò&ö¦V7E‚‡w‚’Â7’Ò&ö¦V7E’‡w’“°¢2ç6fR‚“°¢2ç7G&ö¶U7G–ÆRÒ6öÃ²2æÆ–æUv–GF‚Ò"ãS²2ævÆö&ÄÇ†Òã3R²R¢ãS°¢2ç6WDÆ–æTF6‚…³bÂeÒ“²2æÆ–æTF6„öfg6WBÒ×W&f÷&Öæ6Rææ÷r‚’òs°¢–b‡G—VöbG&tÖV6†æ–6ÅGWF÷&–Ä'&÷rÓÓÒvgVæ7F–öârbb7‚ãÒ#bbb7‚ÃÒ“3Bbb7’ãÒ“bb7’ÃÒSƒ’°¢2ç6WDÆ–æTF6‚…µÒ“²G&tÖV6†æ–6ÅGWF÷&–Ä'&÷r‡·ƒ§w‚Ç“§w’Ç&F—W3§"ÆF—"Æ¶W—Ò“°¢ÒVÇ6R–b‡G—VöbG&tÖV6†æ–6ÅGWF÷&–Ä'&÷rÓÒvgVæ7F–öâr’°¢2æ&Vv–åF‚‚“²2æ&2‡7‚Ç7’Ç"·R£2ÃÃr“²2ç7G&ö¶R‚“°¢Ð¢2ç6WDÆ–æTF6‚…µÒ“°¢òò$”ärôdbD„RTDtRôbD„R45$TTâ$”äu2äõD„”ärâF†RæöFRF†RwF†–æ²p¢òò7FWö–çG2B6—G2F†—'FVVâF–ÆW2&V†–æBv†W&R6†R7FæG2v†VâF†R7FW ¢òò÷Vç2(	BF†R&–ærv2G&vâf—F†gVÆÇ’Âf÷W"‡VæG&VB—†VÇ2FòF†RÆVg@¢òòöbF†R–7GW&RâF†R÷væW"ÂGv–6S¢'–÷R§W7B6†÷rF†R&ö×BöâF÷ö`¢òòF†R6BÂv†–6‚—2fW'’6öægW6–ærWfVâf÷"ÖR"â6òv†VâF†RF&vWB—2÷W@¢òòöbg&ÖRF†R&–ærw26öÆ÷W"&V6öÖW26†Wg&öâ–ææVBFòF†RæV&W7BVFvRÀ¢òòö–çF–ærF†Rv’Âv—F‚F†RF—7Fæ6RVæFW"—Bâ—B—2F†RöæR×v’6–vâ¢òòvÆ²æVVG3¢F†W&R—2öæÇ’WfW"öæRF†–ær'VærÂæB—B—2Çv—2–âf–Wp¢òò÷"ö–çFVBBà¢òòââææBUdU%’F&vWBF†R'&÷r—2æ÷BG&vâ÷fW"vWG2F†R6†Wg&öââF†RGvð¢òòFW7G2W6VBFòÆVfR&æBBV6‚VFvRƒ#b‚–âg&öÒF†Rg&ÖRFò ¢òò7B—B’v†W&RæV—F†W"v2G&vâ(	Bv†–6‚—2W†7FÇ’v†W&R&ööÒw2W†—@¢òò6—G2Â6òF†Rf—'7B&ööÒw2v’÷WB†BæòÖ&¶W"BÆÂà¢6öç7BÒÒ#c°¢–b‚‡7‚ãÒ#bbb7‚ÃÒ“3Bbb7’ãÒ“bb7’ÃÒSƒ’’°¢6öç7BW‚ÒÖF‚æÖ‚„ÒÂÖF‚æÖ–âƒ“cÒÒÂ7‚’’ÂW’ÒÖF‚æÖ‚„Ò²CÂÖF‚æÖ–âƒSCÒÒÒcÂ7’’“°¢6öç7BærÒÖF‚æFã"‡7’ÒW’Â7‚ÒW‚“°¢2ævÆö&ÄÇ†ÒãSR²R¢ãCS°¢2çG&ç6ÆFR†W‚ÂW’“²2ç&÷FFR†ær“°¢2æf–ÆÅ7G–ÆRÒ6öÃ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒB²R¢BÂ“²2æÆ–æUFò‚Ó‚ÂÓ“²2æÆ–æUFò‚Ó2Â“²2æÆ–æUFò‚Ó‚Â“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç&÷FFR‚Öær“°¢6öç7BF—7BÒÖF‚ç&÷VæB„ÖF‚æ‡—÷B‡7‚ÒW‚Â7’ÒW’’òD”ÄR“°¢2æföçBÒss‚7—7FVÒ×V’Â6ç2×6W&–bs²2çFW‡DÆ–vâÒv6VçFW"s²2çFW‡D&6VÆ–æRÒwF÷s°¢2æf–ÆÅ7G–ÆRÒ6öÃ²2æf–ÆÅFW‡B†F—7B²vÒrÂÂb“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ó°¢òòöæRÖ&¶W"w&VW2v—F‚F†RöæR7F–öâ6&BÂ–æ6ÇVF–ær–ç6–FRF†R&ö÷F‚à¢6öç7BcÒGWE&ö×B‡7B’ÂF—#ÒGWDF—"‡7BÂc“°¢6öç7BF&vWBÒcçF&vWC°¢–b‡F&vWB’Ö&²‡F&vWBç‚ÂF&vWBç’ÂF&vWBç&F—W2ÂF&vWBæ6öÆ÷"ÂF—#ÂF—#ÓÓÒwWròGWD†æB‡c’¢çVÆÂ“°¢òòtÄ´”är„2D•$T5D”ôâÂ6ò—B—2G&vâB†W"fVWC¢F‡&VR6†Wg&öç2'Vææ–æp¢òò†VBöb†W"F†Rv’6†R6†÷VÆBvòÂF†RÖöÖVçB7FW6·2†W"FòvÆ²à¢–b‚†F—#ÓÓÒw&–v‡BrÇÂF—#ÓÓÒvÆVgBr’bbÆV&æVB’°¢6öç7B6vâÒF—#ÓÓÒw&–v‡Brò¢ÓÂ7’Ò&ö¦V7E’‡Æ–W"ç’²Æ–W"æ‚¢ãSR“°¢6öç7BGBÒW&f÷&Öæ6Rææ÷r‚’ò°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Ò°¢f÷"†ÆWB²Ò²²Â3²²²²’°¢6öç7B‚Ò‡GB¢ãb²²ò2’R°¢6öç7B7‚Ò‚²6vâ¢ƒ3B²‚¢s“°¢2ævÆö&ÄÇ†ÒÖF‚ç6–â‡‚¢ÖF‚å’’¢ã“S°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò†7‚²6vâ¢Â7’“²2æÆ–æUFò†7‚Ò6vâ¢RÂ7’Ò"“²2æÆ–æUFò†7‚Ò6vâ¢Â7’“°¢2æÆ–æUFò†7‚Ò6vâ¢RÂ7’²"“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢òòF†RW6‚fÆ&RFV6—2öâF†RvÆÂ6Æö6²(	BF†—2—2G&r72æB†2æòG@¢°¢6öç7Bæ÷s"ÒW&f÷&Öæ6Rææ÷r‚“°¢6öç7BVÂÒBçW6…BòÖF‚æÖ–âƒã"Â†æ÷s"ÒBçW6…B’ò’¢°¢BçW6…BÒæ÷s#°¢BçW6‚ÒÖF‚æÖ‚ƒÂ…BçW6‚ÇÂ’ÒVÂ¢ãb“°¢Ð¢6öç7B÷VäC"ÒEUEõ5DU2æf–æD–æFW‚‡Óâæ–BÓÓÒ…EUEôDôõ%´rç&ööÔ–EÒÇÂvvòr’“°¢òòD„R5U%D”â$TÄôäu2DòD„R„TÄB4”DRDôõ"ÂæBF†RVW7F–öâ—2v†WF†W"F†P¢òò&ööÒ„2öæR(	Bæ÷Bv†WF†W"—B†Vç2Fò6öçF–âFWF‚Fö÷"2vVÆÂà¢òð¢òòF†RFW7Bv2tDUõ$ôôÕ´rç&ööÔ–EÖÂw&—GFVâFò¶VWF†R7W'F–â÷WBöbs"À¢òòv†÷6RöæÇ’v’÷WB•2F†RFWF‚vFRâ'WB6öçF–ç2FWF‚Fö÷"(	BF†P¢òòG&FW"w2&ö÷F‚(	BäB&–v‡BÖ†æBW†—BÂæB—B—2F†R&–v‡BÖ†æBW†—BF†P¢òòGWF÷&–Â6Æ×2â6ò–âF†RöæR&ööÒv†W&RF†RÆ–W"7VæG2F†Rv†öÆP¢òò÷Væ–ærÂF†RfVæ6Rv2–çf—6–&ÆS¢6†RvÆ¶VB&–v‡BÂ7F÷VBv–ç7@¢òòæ÷F†–ærÂæBF†RvÖRæWfW"6–Bv‡’â&ööÒv†÷6Rv’÷WB—2F†RvFP¢òò7F–ÆÂ6¶—2—C²&ööÒv—F‚6–FRFö÷"F†B—2&V–ær†VÆBæ÷r6†÷w2—Bà¢–b…Bæ’Â÷VäC"bbrç&ööÔFVbæW†—G2bbrç&ööÔFVbæW†—G2å"’°¢òòF†R†VÆBFö÷#¢Æ–v‡B7W'F–âÂæ÷BvÆÂ(	B—B&VG22&æ÷B–WB"À¢òòæB—BfÆ&W2v†Vâ6†RW6†W2öâ—B6òF†Rç7vW"'&—fW2v†Vâ6¶VBà¢6öç7B'‚Ò&ö¦V7E‚‚„rç&ööÔFVbçrÒ"ã’¢D”ÄR“°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B&rÒ2æ7&VFTÆ–æV$w&F–VçB†'‚ÒÂÂ'‚²BÂ“°¢&ræFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚Ã’r“°¢&ræFD6öÆ÷%7F÷ƒãRÂw&v&ƒSRÃ#SRÃ#‚Âr²ƒãb²R¢ã"²…BçW6‚ÇÂ’¢ã3B’çFôf—†VBƒ2’²r’r“°¢&ræFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚Ã’r“°¢2æf–ÆÅ7G–ÆRÒ&s°¢2æf–ÆÅ&V7B†'‚ÒÂ&ö¦V7E’ƒãB¢D”ÄR’Â#BÂBãb¢D”ÄR“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Âr²ƒã2²R¢ã2²…BçW6‚ÇÂ’¢ãB’çFôf—†VBƒ2’²r’s°¢2æÆ–æUv–GF‚ÒãS°¢f÷"†ÆWB’Ò²’ÂS²’²²’°¢6öç7B—’Ò&ö¦V7E’‚ƒãb¶’¢ã’’¥D”ÄR’²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3²’’¢3°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†'‚ÒrÂ—’“²2æÆ–æUFò†'‚²rÂ—’“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“°¢Ð¢òòF†RöBw2%&öw&W726fVB"—2&VB&Vf÷&RF†RæW‡BÆW76öâ—2–çG&öGV6V@¢–b‡G—Vöb÷öE6WGFÆVBÓÓÒvgVæ7F–öârbb÷öE6WGFÆVB‚’’&WGW&ã°¢6öç7B&ö×BÒGWE&ö×B‡7B“°¢òòF†R†–çBæÖW26öçG&öÇ22´D·Ò÷´”åGÒ÷µUÞ(
bÂf–ÆÆVBv—F‚D„•2Æ–W"w2÷và¢òò&–æF–ær†7FÄf–ÆÂ’(	BF†R6†—æBF†RF–ÆöwVR7V²F†R6ÖR6öçG&öÇ0¢6öç7Bf–ÆÂÒG—Vöb7FÄf–ÆÂÓÓÒvgVæ7F–öârò7FÄf–ÆÂ¢‡‚Óâ‚“°¢òòD„R%UEDôâäB•E2äÔRÂäõB4TåDTä4R†÷væW"Â##bÓÓ“¢&Ö–æ–Ö—¦RÆÀ¢òòF†RFW‡BF†BvR6VRv†–ÆR¶VW–ærF†R66Væ&–òVæFW'7FæF&ÆR"’âF†P¢òò6VçFVæ6RVæFW"F†RæÖR6–Bv†W&RFòvò(	Bv†–6‚F†RÖ&¶W"–âF†Rv÷&Æ@¢òòÇ&VG’6—2(	BæBv†–6‚'WGFöâFò&W72(	Bv†–6‚F†R¶W’&÷‚Ç&VG¢òò6†÷w2â–âF†R&ö&÷Bv÷&ÆBF†R6†——2F†R¶W’æBGvò÷"F‡&VRv÷&G3²¢òò„ôÄB—2&–ærF†Bf–ÆÇ2&÷VæBF†R¶W’Âæ÷BF†Rv÷&B&†öÆB"–âÆ–æRà¢6öç7BÆ—FRÒ‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’“°¢òò†öæÇ’v†–ÆRF†R6†—6·2f÷"F†R†VÆB'WGFöâ—G6VÆb(	Bæ÷BF†RFö÷"÷"F†RvÆ²F†R7FW6VæG2†W"F‡&÷Vv‚f—'7B¢6öç7B†öÆE7FWÒ‡7Bæ–BÓÓÒv†VÂrbb&ö×Bæ7F–öâÓÓÒt„TÂr’ÇÂ‡7Bæ–BÓÓÒv'W'7Brbb&ö×Bæ7F–öâÓÓÒtD²r“°¢GWD6&B‡‚Â’ÂGWD†æB‡&ö×B’ÂB‡&ö×BæÆ&VÂ’ÂÆ—FRòrr¢f–ÆÂ‡B‡&ö×Bæ†–çB’’ÂÆV&æVBÂÖF‚æÖ‚ƒÂBæ†öÆBòãr’ÂÆ—FRbb†öÆE7FW“°§Ð¢òò”5EU$R$õdRD„Rtõ$E2âöæRW"Æ–æRBÖ÷7BÂÆöö¶VBW'’F†RÆ–æRw0¢òò–æFW‚†Bç6†÷G2ÂÆ–væVBv—F‚BæÆ–æW2(	B§2ö÷fW&Æ’æ§2FÆt6ÆVâ¶VW2F†VÐ¢òòÆ–væVBv†VââV×G’Æ–æR—2G&÷VB’âvFVÖó£Æ–CârÆ—2FVÖöç7G&F–öà¢òò†§2÷&–FFÆW2æ§2’Âv76WG2òâââr—26öÖ–2æVÂÂç—F†–ærVÇ6RÖVF–¶W’à¢òòæ÷BG&vâVçF–ÂF†R–7GW&R—2†W&S¢g&ÖRv—F‚æ÷F†–ær–â—B—2æö—6Rà¢òòÄ”äRD„BäÔU24ôÔUD„”ärôâ„U"45$TTâô”åE2B•C¢&ö&&–ær'&÷p¢òòæB'&VF†–ær÷WFÆ–æR&÷VæBF†R…TBVÆVÖVçB‡F†R6†&vR&–ær’Â6ò'–÷W ¢òò&–ær"—2æWfW"wVW72Bv†–6‚öbF†RF†–æw2–âF†R6÷&æW"†RÖVç0¦gVæ7F–öâG&t‡VEö–çFW"‡‚Â’’°¢6öç7BGBÒW&f÷&Öæ6Rææ÷r‚’òÂ&ö"ÒÖF‚ç6–â‡GB¢R’¢RÂRÒãSR²ÖF‚ç6–â‡GB¢B’¢ãCS°¢2ç6fR‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#RÃbÂr²ƒãR²R¢ãR’çFôf—†VBƒ2’²r’s²2æÆ–æUv–GF‚Ò3°¢2æ&Vv–åF‚‚“²2æ&2‡‚Â’Â#R²R¢2ÂÂÖF‚å’¢"“²2ç7G&ö¶R‚“°¢òòF†R'&÷rÂg&öÒ&VÆ÷r×&–v‡BÂö–çF–ærWÖÆVgBB—@¢6öç7B‚Ò‚²Cb²&ö"Â’Ò’²Cb²&ö#°¢2çG&ç6ÆFR†‚Â’“²2ç&÷FFR‚ÔÖF‚å’¢ãsR“°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2ç7G&ö¶U7G–ÆRÒw&v&ƒ#ÃBÃBÃãƒR’s²2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ‚Â“²2æÆ–æUFòƒ"ÂÓ“²2æÆ–æUFòƒ"ÂÓB“²2æÆ–æUFò‚ÓbÂÓB“²2æÆ–æUFò‚ÓbÂB“²2æÆ–æUFòƒ"ÂB“²2æÆ–æUFòƒ"Â“²2æ6Æ÷6UF‚‚“°¢2ç7G&ö¶R‚“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢ræ‡VEö–çBÒ²‚Â’Ó°§Ð¦6öç7BDÄuõ4„õEõrÒ#C‚ÂDÄuõ4„õEô‚ÒC°¢òòG&vâ6öÖ–2æVÂ—26†÷vâ&–vvW"Â–â6öÖ–2æVÂw2÷vâg&ÖP¦6öç7BDÄuô4ôÔ”5õrÒ3ƒBÂDÄuô4ôÔ”5ô‚Ò#c°¦gVæ7F–öâG&tFÆu6†÷B†BÂ‚Â&÷…’’°¢6öç7B6‚ÒBbb‚†Bç6†÷G2bbBç6†÷G5¶Bæ•Ò’ÇÂ†BæÆ–æW2bbG—VöbÆ–æU6†÷BÓÓÒvgVæ7F–öârbbÆ–æU6†÷B†BæÆ–æW5¶Bæ•Ò’’“°¢–b‚6‚’²ræFÆu6†÷BÒçVÆÃ²&WGW&ã²Ð¢6öç7B6öÖ–2Òõæ76WG5ÂöÖæ‡VÂòòçFW7B‡6‚“°¢6öç7BrÒ6öÖ–2òDÄuô4ôÔ”5õr¢DÄuõ4„õEõrÂ‚Ò6öÖ–2òDÄuô4ôÔ”5ô‚¢DÄuõ4„õEô‚Â’Ò&÷…’Ò‚Ò°¢–b‡‚âC’‚Òƒ#Òs²òò&–v‡B×FòÖÆVgC¢v–ç7BF†R&÷‚w2&–v‡BVFvP¢ÆWB–ÒÒçVÆÂÂFVÖòÒçVÆÃ°¢–b‚õæFVÖó¢òçFW7B‡6‚’’FVÖòÒ6‚ç6Æ–6RƒR“°¢VÇ6R–b‚õæ76WG5ÂòòçFW7B‡6‚’’²6öç7B"ÒG—VöbæVÇ4–ÖrÓÓÒvgVæ7F–öâròæVÇ4–Ör‡6‚’¢çVÆÃ²–ÒÒ"bb"æö²ò"æ–Ò¢çVÆÃ²Ð¢VÇ6R²–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚‡6‚“²6öç7BÒÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôu·6…Ó²–ÒÒÒbbÒææGW&Åv–GF‚òÒ¢çVÆÃ²Ð¢–b‚–Òbb†FVÖòbbG—VöbFVÖõ67&—BÓÓÒvgVæ7F–öârbbFVÖõ67&—B†FVÖò’’’²ræFÆu6†÷BÒçVÆÃ²&WGW&ã²Ð¢2ç6fR‚“°¢–b†6öÖ–2’°¢òòF†RvRw2wWGFW"æB–æ²Æ–æS¢F†RæVÂÂVFvRFòVFvRÂ7&÷VBFòf–ÆÀ¢2æf–ÆÅ7G–ÆRÒr6cFVfSBs²2æf–ÆÅ&V7B‡‚Â’ÂrÂ‚“°¢6öç7B—rÒrÒ‚Â–‚Ò‚Ò‚Â62ÒÖF‚æÖ‚†—rò–ÒææGW&Åv–GF‚Â–‚ò–ÒææGW&Ä†V–v‡B“°¢6öç7B7rÒ—rò62Â6†‚Ò–‚ò63°¢2æG&t–ÖvR†–ÒÂ†–ÒææGW&Åv–GF‚Ò7r’ò"Â†–ÒææGW&Ä†V–v‡BÒ6†‚’ò"Â7rÂ6†‚Â‚²BÂ’²BÂ—rÂ–‚“°¢2ç7G&ö¶U7G–ÆRÒr3s²2æÆ–æUv–GF‚Ò#²2ç7G&ö¶U&V7B‡‚²BÂ’²BÂ—rÂ–‚“°¢2ç&W7F÷&R‚“°¢ræFÆu6†÷BÒ²¶W“¢6‚Â‚Â’ÂrÂ‚Â6öÖ–3¢G'VRÓ°¢&WGW&ã°¢Ð¢2æf–ÆÅ7G–ÆRÒw&v&ƒbÃBÃ#Ãã“B’s²'"†2Â‚Â’ÂrÂ‚Â“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã#RÃ##RÃã3R’s²2æÆ–æUv–GF‚ÒãS²'"†2Â‚Â’ÂrÂ‚Â“²2ç7G&ö¶R‚“°¢–b†FVÖò’G&u6¶–ÆÄFVÖò†2Â‚²‚Â’²bÂrÒbÂ‚Ò"ÂFVÖòÂW&f÷&Öæ6Rææ÷r‚’ò“°¢VÇ6R°¢òò6öçF–æVBÂæWfW"7G&WF6†VB÷"7&÷VC¢F†R–7GW&R—2F†RW‡ÆæF–öà¢6öç7B62ÒÖF‚æÖ–â‚‡rÒb’ò–ÒææGW&Åv–GF‚Â†‚Ò"’ò–ÒææGW&Ä†V–v‡B“°¢6öç7B—rÒ–ÒææGW&Åv–GF‚¢62Â–‚Ò–ÒææGW&Ä†V–v‡B¢63°¢2ç6fR‚“²'"†2Â‚²BÂ’²BÂrÒ‚Â‚Ò‚Â‚“²2æ6Æ—‚“°¢2æG&t–ÖvR†–ÒÂ‚²‡rÒ—r’ò"Â’²†‚Ò–‚’ò"Â—rÂ–‚“°¢2ç&W7F÷&R‚“°¢Ð¢2ç&W7F÷&R‚“°¢ræFÆu6†÷BÒ²¶W“¢6‚Â‚Â’ÂrÂ‚Ó°§Ð¢òòöæR6&BÂW6VB'’F†Rv¶–ærfÆö÷"æB'’WfW'’÷vW"6†R—2†æFVBgFW"—@¦gVæ7F–öâGWD6&B‡‚Â’Â¶W’ÂÆ&VÂÂ†–çBÂÆV&æVBÂfFRÂ†öÆB’°¢6öç7BF÷V6‚ÒG—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚æVæ&ÆVC°¢6öç7B¶W•6—¦RÒF÷V6‚ò#b¢#ÂF—FÆU6—¦RÒF÷V6‚ò#r¢#"Â†VÇ6—¦RÒF÷V6‚ò#"¢c°¢6öç7BöæTÆ–æRÒ†–çC°¢6öç7B†V–v‡BÒöæTÆ–æRò‡F÷V6‚òs"¢S‚’¢‡F÷V6‚òƒ‚¢s“°¢2ç6fR‚“°¢2æföçBÒssr²¶W•6—¦R²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7B·rÒÖF‚æÖ–âƒ#CÂ2æÖV7W&UFW‡B†¶W’’çv–GF‚²#‚“°¢2æföçBÒscr²F—FÆU6—¦R²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7BF—FÆUv–GF‚Ò2æÖV7W&UFW‡B†Æ&VÂ’çv–GFƒ°¢2æföçBÒssr²†VÇ6—¦R²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7BÇrÒÖF‚æÖ‚‡F—FÆUv–GF‚Â2æÖV7W&UFW‡B††–çB’çv–GF‚“°¢6öç7BrÒÖF‚æÖ–âƒsƒÂÖF‚æÖ‚ƒ#cÂ·r²Çr²S’“°¢òò†ÖV7W&VB–âF†RvV–v‡BgG‡BG&w2v—F‚(	BÖV7W&VBBCæBG&vâ@¢òòsÂÆöær†–çB&â÷WBöb—G2÷vâ6&Böâ†öæR¢6öç7B‚Òƒ“cÒr’ò"Â’ÒF÷V6‚ò¢C3bÂ'FÂÒÄärÓÓÒv"s°¢òòv†W&RF†R6†—7FæG2F†—2g&ÖRÂ6òæ÷F†–ærVÇ6RöâF†R…TB‡F†RvöÀ¢òòÆ–æRÂ§2ö÷Væ–æræ§2’—2WfW"G&vâ÷fW"—@¢rçGWD6†—Ò²‚Â’ÂrÂƒ¢†V–v‡BÂC¢rç6–Ô6Æö6²ÇÂÓ°¢2ævÆö&ÄÇ†ÒÆV&æVBòÖF‚æÖ‚ƒÂfFR’¢°¢2æf–ÆÅ7G–ÆRÒw&v&ƒbÃBÃ#Ãã“"’s²'"†2Â‚Â’ÂrÂ†V–v‡BÂ‚“²2æf–ÆÂ‚“°¢6öç7B¶W•‚Ò'FÂò‚²rÒ·rÒB¢‚²C°¢2æf–ÆÅ7G–ÆRÒr6SvVFVbs²'"†2Â¶W•‚Â’²bÂ·rÂ†V–v‡BÒ3"ÂR“²2æf–ÆÂ‚“°¢gG‡B†¶W’Â¶W•‚²·ró"Â’²†V–v‡Bó"²¶W•6—¦R¢ã3"Â¶W•6—¦RÂr3s#c&BrÂv6VçFW"rÂçVÆÂÂssr“°¢6öç7BFW‡E‚Ò'FÂò¶W•‚ÒB¢¶W•‚²·r²BÂÆ–vâÒ'FÂòw&–v‡Br¢vÆVgBs°¢6öç7BÖ…FW‡BÒrÒ·rÒCC°¢2æföçBÒscr²F—FÆU6—¦R²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7BÆ&VÅ6—¦RÒÖF‚æÖ–â‡F—FÆU6—¦RÂF—FÆU6—¦R¢Ö…FW‡BòÖF‚æÖ‚ƒÆ2æÖV7W&UFW‡B†Æ&VÂ’çv–GF‚’“°¢gG‡B†ÆV&æVBòuÇS#s2r²Æ&VÂ¢Æ&VÂÂFW‡E‚ÂöæTÆ–æRò’²†V–v‡Bò"²Æ&VÅ6—¦R¢ã3B¢’²‡F÷V6‚ò3R¢#’’ÂÆ&VÅ6—¦RÀ¢ÆV&æVBòr6&fcVC"r¢r6c6cVcbrÂÆ–vâÂçVÆÂÂscr“°¢–b‚öæTÆ–æR’°¢2æföçBÒssr²†VÇ6—¦R²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7B†–çE6—¦RÒÖF‚æÖ–â††VÇ6—¦RÂ†VÇ6—¦R¢Ö…FW‡BòÖF‚æÖ‚ƒÆ2æÖV7W&UFW‡B††–çB’çv–GF‚’“°¢gG‡B††–çBÂFW‡E‚Â’²‡F÷V6‚òcR¢S2’Â†–çE6—¦RÂr63†CVF"rÂÆ–vâ“°¢Ð¢òò„ôÄBÂ4„õtã¢&–ær&÷VæBF†R¶W’F†Bf–ÆÇ2÷fW"6V6öæBæBV×F–W2À¢òòF†Rv’F†R&W72—G6VÆb6†&vW2(	B6†–ÆB&VG2—B2&¶VW—BF÷vâ ¢–b††öÆBbbÆV&æVB’°¢6öç7B·‚Ò¶W•‚²·rò"Â·’Ò’²†V–v‡Bò"Â"ÒÖF‚æÖ‚†·rÂ†V–v‡BÒ3"’¢ãR²s°¢6öç7B‚Ò‡W&f÷&Öæ6Rææ÷r‚’ò’R°¢2æÆ–æUv–GF‚Ò2ãS²2æÆ–æT6Òw&÷VæBs°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒC2Ã#CbÃ#SRÃã#"’s°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†·‚Â·’Â"Â††V–v‡BÒ3"’ò"²rÂÂÂÖF‚å’¢"“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3†fcffbs°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†·‚Â·’Â"Â††V–v‡BÒ3"’ò"²rÂÂÔÖF‚å’ò"ÂÔÖF‚å’ò"²ÖF‚å’¢"¢ÖF‚æÖ–âƒÂ‚¢ã#R’“²2ç7G&ö¶R‚“°¢Ð¢rçGWD6†—†öÆBÒ††öÆBbbÆV&æVB“°¢2ç&W7F÷&R‚“°§Ð¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòõtU"”õR4ääõBtõ$²•2äõBõtU"âWfW'’wV&F–â†æG2÷fW"6öÖWF†–æp¢òòæWrÂæBVçF–Âæ÷rF†R†æF÷fW"v2öæRÆ–æRöbFW‡B–ç6–FRF–ÆöwVR&÷ƒ ¢òò&VB—BÂ6Æ÷6R—BÂæB'’F†RF–ÖRF†W&R—2vÆÂv÷'F‚6Æ–æv–ærFò—B†0¢òò&VVâf÷&v÷GFVââV6‚öæRæ÷rFV6†W2—G6VÆbF†R6ÖRv’F†Rf—'7BF‡&VP¢òòfW&'2Fò(	BF†R6öçG&öÂF†—2Æ–W"†2–âF†V—"†æG2Âv†B—B—2dõ"–à¢òòf÷W"v÷&G2ÂæB—Bv—G2VçF–ÂF†W’†fR7GVÆÇ’FöæR—Böæ6Rà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¦6öç7BÔôEôÄU54ôâÒ°¢F6ƒ¢²f#¢udD4‚rÂ¶W—3¢t2ò6†–gBrÂC¢u$"rÂF÷V6ƒ¢tD4‚rÀ¢FöæS¢‚’ÓâÆ–W"æF6…BâÒÀ¢F§V×¢²f#¢ud¥TÕrÂ¶W—3¢u¢ò76RrÂC¢trÂF÷V6ƒ¢t¥TÕrÀ¢FöæS¢‚’ÓâÆ–W"æöâbbÆ–W"æ—$§V×2Â††56¶–ÆÂ‚wG&—ÆRr’ò"¢’ÒÀ¢vÆÃ¢²f#¢çVÆÂÂ¶W—3¢uÇS#“ÇS#“"rÂC¢tB×BrÂF÷V6ƒ¢w7F–6²rÀ¢FöæS¢‚’ÓâÆ–W"çvÆÅ6Æ–FRÒÀ¢òò‡F†RwV&F–âF†Bv—fW2F†RTÕv—fW2—G27V—BFöòÂv÷&âBöæ6R(	BæB45@¢òòF†Vâf—&W2F†R7V—BÂ6òÆW76öâF†Bv—FVBf÷"F†RTÕw2÷vâ6ööÆF÷và¢òòv—FVBf÷"WfW#²67BöbV—F†W"—2F†RÆW76öâFöæR¢V×¢²f#¢ud45BrÂ¶W—3¢ubrÂC¢t"rÂF÷V6ƒ¢t45BrÀ¢FöæS¢‚’ÓâÆ–W"æ67D4BâÇÂÆ–W"æ&Ô4BâÒÀ§Ó°¦gVæ7F–öâÆW76öå7F'B†–B’°¢–b‚ÔôEôÄU54ôå¶–EÒ’&WGW&ã°¢–b„rç6fRbbrç6fRæfÆw2bbrç6fRæfÆw5²vÆW5òr²–EÒ’&WGW&ã°¢ræÆW76öâÒ²–BÂC¢Â†öÆC¢Ó°§Ð¦gVæ7F–öâWFFTÆW76öâ†GB’°¢6öç7BÂÒræÆW76öã°¢–b‚ÂÇÂÆ–W"ÇÂÆ–W"æFVB’&WGW&ã°¢6öç7BÒÒÔôEôÄU54ôå´Âæ–EÓ°¢–b‚Ò’²ræÆW76öâÒçVÆÃ²&WGW&ã²Ð¢–b„ræ'$FVÇF’&WGW&ã²òò—Bv—G2&V†–æBF†Rv÷&ÆB&VF÷WB†G&tÆW76öâ¢–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚bbDõT4‚æVæ&ÆVBbbrçGWB’DõT4‚æ†’ÒÒçf"ÇÂçVÆÃ°¢ÂçB³ÒGC°¢–b„Âæ†öÆBâ’°¢Âæ†öÆBÓÒGC°¢–b„Âæ†öÆBÃÒ’°¢–b„rç6fRæfÆw2’rç6fRæfÆw5²vÆW5òr²Âæ–EÒÒ°¢ræÆW76öâÒçVÆÃ°¢–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚’DõT4‚æ†’ÒçVÆÃ°¢W'6—7B‚“°¢Ð¢&WGW&ã°¢Ð¢ÆWBö²ÒfÇ6S°¢G'’²ö²ÒÒæFöæR‚“²Ò6F6‚†R’²ö²ÒfÇ6S²Ð¢–b†ö²bbÂçBâã2’°¢Âæ†öÆBÒã°¢6g‚‚w–6²r“°¢'W'7B‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²BÂBÂr33vffCrÂ#ÂãRÂ##Â2ÂG'VR“°¢Ð§Ð¦gVæ7F–öâG&tÆW76öâ‚’°¢6öç7BÂÒræÆW76öã°¢–b‚ÂÇÂÆ–W"ÇÂrç7FFRÓÒuÄ’r’&WGW&ã°¢6öç7BÒÒÔôEôÄU54ôå´Âæ–EÓ°¢–b‚Ò’&WGW&ã°¢òòôäR4$BBD”ÔRÂäBD„R$TÂ´U’†6×–vâ'VâÂ##bÓÓ’âgFW"F†P¢òòÆ–öâF†RF6‚¦WG26†—6BöâF÷öbF†Rv÷&ÆB&VF÷WB†§2ö'&–Bæ§2ÂF†P¢òò6ÖR&÷GFöÒÖ6VçG&R7÷B’ÂæBGWD†æB„Ò’(	BÒ†2æò7F–öâ(	BæÖVBF†P¢òò¶W’~(i"râF†R&VF÷WBÆ—2f—'7C²F†R6†—æÖW2F†R&÷VæBD4‚6öçG&öÂà¢–b„ræ'$FVÇF’&WGW&ã°¢6öç7B†æBÒÒçf"òGWD†æB‡²7F–öã¢Òçf"ç6Æ–6Rƒ’Ò’¢~(i(i"s°¢GWD6&B‡G—Vöbv÷&ÆE67&VVåƒÓÓÒvgVæ7F–öâs÷v÷&ÆE67&VVå‚‡Æ–W"ç‚·Æ–W"çró"“§Æ–W"ç‚·Æ–W"çró"Ö6Òç‚ÂG—Vöbv÷&ÆE67&VVå“ÓÓÒvgVæ7F–öâs÷v÷&ÆE67&VVå’‡Æ–W"ç’Ó"“§Æ–W"ç’Ö6Òç’Â†æBÀ¢B‚vÕòr²Âæ–B’ÂB‚vÆW5òr²Âæ–B’ÂÂæ†öÆBâÂÂæ†öÆBòã“°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„R…TBu2$U5D”är”4ôå2Â$´TBà¢òð¢òòWfW'’–6öâ–âF†R6÷&R&÷r—2F†R6ÖRG&v–ærWfW'’g&ÖRæBV6‚öæR6÷7G0¢òò6†F÷t&ÇW"(	BF†RÖ÷7BW‡Vç6—fRW"ÖG&r÷W&F–öâ6çf3$B†2Â&V6W6R—@¢òò—2&VÂvW76–âv—F‚æò&F6†–ær&V†–æB—Bâ&¶–ærF†VÒGW&ç2f–gFVVà¢òò&ÇW'2g&ÖR–çFòf—fRG&t–ÖvR6ÆÇ2öbC‡ƒC‚7&—FRà¢òð¢òò¶W–VBöâF†R¶–ævFöÒw2vÆ÷r6öÆ÷W"2vVÆÂ2F†R6†RÂ&V6W6RævÆ÷r—0¢òòv†BF†R&ÇW"—2F–çFVBv—F‚æB—B6†ævW2W"¦öæR(	B66†RF†B–væ÷&V@¢òò—Bv÷VÆB6''’F†RÖVF÷w2rFVÂ–çFòF†Rf÷VæG'’à¦6öç7B…TEô”4òÒ#C²òò†Æb×6—¦S¢#ƒröb'B²&ööÒf÷"â‡‚&ÇW ¦6öç7B‡VD–6ô66†RÒ·Ó°¦gVæ7F–öâ7F$–6öâ‚’°¢6öç7B†—BÒ‡VD–6ô66†Rç7F#°¢–b††—BÓÒVæFVf–æVB’&WGW&â†—C°¢ÆWB7bÒçVÆÃ°¢G'’°¢7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢7bçv–GF‚Ò…TEô”4ò¢#²7bæ†V–v‡BÒ…TEô”4ò¢#°¢6öç7B‚Ò7bævWD6öçFW‡B‚s&Br“°¢‚çG&ç6ÆFR„…TEô”4òÂ…TEô”4ò“²‚ç&÷FFRƒãR“°¢‚æf–ÆÅ7G–ÆRÒTÄTÒç¦—§BævÆ÷s°¢‚ç6†F÷t6öÆ÷"ÒTÄTÒç¦—§Bæ6öÃ²‚ç6†F÷t&ÇW"Òc°¢‚æ&Vv–åF‚‚“°¢f÷"†ÆWB²Ò²²ÂC²²²²’°¢6öç7BÒ²òB¢ÖF‚å’¢#°¢‚æÆ–æUFò„ÖF‚æ6÷2†’¢RãBÂÖF‚ç6–â†’¢RãB“°¢‚æÆ–æUFò„ÖF‚æ6÷2†²ã3’’¢ã’ÂÖF‚ç6–â†²ã3’’¢ã’“°¢Ð¢‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢Ò6F6‚†R’²7bÒçVÆÃ²Ð¢‡VD–6ô66†Rç7F"Ò7c°¢&WGW&â7c°§Ð¦gVæ7F–öâ†V'D–6öâ††W&ô‡VBÂgVÆÂÂvÆ÷t6öÂ’°¢6öç7B¶W’Ò††W&ô‡VBòv‚r¢w"r’²†gVÆÂòsr¢sr’²†vÆ÷t6öÂÇÂrr“°¢6öç7B†—BÒ‡VD–6ô66†U¶¶W•Ó°¢–b††—BÓÒVæFVf–æVB’&WGW&â†—C°¢ÆWB7bÒçVÆÃ°¢G'’°¢7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢7bçv–GF‚Ò…TEô”4ò¢#²7bæ†V–v‡BÒ…TEô”4ò¢#°¢6öç7B‚Ò7bævWD6öçFW‡B‚s&Br“°¢‚çG&ç6ÆFR„…TEô”4òÂ…TEô”4ò“°¢–b††W&ô‡VB’°¢‚æf–ÆÅ7G–ÆRÒgVÆÂòr6C–#Sfr¢w&v&ƒÃ“‚ÃsÃãB’s°¢–b†gVÆÂ’²‚ç6†F÷t6öÆ÷"ÒvÆ÷t6öÃ²‚ç6†F÷t&ÇW"Òƒ²Ð¢‚æ&Vv–åF‚‚“²‚æ&2ƒÂÓ"ÂÂÂÖF‚å’¢"“²‚æf–ÆÂ‚“°¢‚ç6†F÷t&ÇW"Ò°¢–b†gVÆÂ’°¢‚ç7G&ö¶U7G–ÆRÒr3†fc3‚s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æ&2ƒÂÓ"ÂÂÂÖF‚å’¢"“²‚ç7G&ö¶R‚“°¢‚æf–ÆÅ7G–ÆRÒr6SCƒFbs²‚æ&Vv–åF‚‚“²‚æ&2ƒÂÓ"ÂBÂÂÖF‚å’¢"“²‚æf–ÆÂ‚“°¢Ð¢ÒVÇ6R°¢‚æf–ÆÅ7G–ÆRÒgVÆÂòr6VVc6fr¢w&v&ƒ“ÃRÃ#RÃãCR’s°¢–b†gVÆÂ’²‚ç6†F÷t6öÆ÷"ÒvÆ÷t6öÃ²‚ç6†F÷t&ÇW"Òƒ²Ð¢'"‡‚ÂÓÂÓ‚Â#ÂrÂb“²‚æf–ÆÂ‚“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó’ÂÓb“²‚æÆ–æUFò‚ÓbÂÓR“²‚æÆ–æUFò‚ÓÂÓr“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒÂÓr“²‚æÆ–æUFòƒbÂÓR“²‚æÆ–æUFòƒ’ÂÓb“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç6†F÷t&ÇW"Ò°¢–b†gVÆÂ’²‚æf–ÆÅ7G–ÆRÒr3C#s²‚æf–ÆÅ&V7B‚ÓbÂÓ"ÂBÂB“²‚æf–ÆÅ&V7Bƒ"ÂÓ"ÂBÂB“²Ð¢Ð¢Ò6F6‚†R’²7bÒçVÆÃ²Òòòæò6çf2†W&S¢fÆÂ&6²FòG&v–ærÆ—fP¢‡VD–6ô66†U¶¶W•ÒÒ7c°¢&WGW&â7c°§Ð¦gVæ7F–öâG&t…TB‚’°¢–b‡G—VöbG&uvöÆdÖ÷VçD‡VBÓÓÒvgVæ7F–öâr’G&uvöÆdÖ÷VçD‡VB‚“²òòF†R&–FFVâvöÆbw27FÖ–æ†§2÷vöÆfÖ÷VçBæ§2¢6öç7BÒÅ´rç&ööÔFVbç¦öæUÓ°¢6öç7BFV6†–ærÒ„rçGWBbbrç6fRæfÆw2çGWB“°¢òòDD4õ%%UD”ôã¢F†Rv†öÆR…TB¦—GFW'2ÂFV'2æBÆ–W2f÷"—G2‚6V6öæG0¢6öç7BvÆ—F6†VBÒ„ræ‡VDvÆ—F6…BÇÂ’â°¢–b†vÆ—F6†VB’°¢2ç6fR‚“°¢2çG&ç6ÆFR„ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’¢ã’’¢2²&æB‚Ó"Â"’Â&æB‚ÓãRÂãR’“°¢–b†6†æ6Rƒã"’’2çG&ç6ÆFR‡&æB‚ÓrÂr’Â“°¢Ð¢òògVÆÂÖ†VÇF‚6VÆV'&F–öâvÆ÷r&V†–æBF†R&÷p¢–b„ræ6÷&W4gVÆÅBâ’°¢2ævÆö&ÄÇ†Òræ6÷&W4gVÆÅC°¢2æf–ÆÅ7G–ÆRÒw&v&ƒsBÃ#CrÃ#bÃã#R’s°¢'"†2Â‚Â‚ÂÆ–W"æÖ„6÷&W2‚’¢3²‚Â3bÂ“²2æf–ÆÂ‚“°¢2ævÆö&ÄÇ†Ò°¢Ð¢òò6÷&W226BÖf6R–6öç2‡&ö&ò’ò†÷Æ—FR6†–VÆG2††W&ò¢6öç7B†W&ô‡VBÒG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚“°¢f÷"†ÆWB’Ò²’ÂÆ–W"æÖ„6÷&W2‚“²’²²’°¢6öç7B‚Ò#b²’¢3Â’Ò#bÂgVÆÂÒ’ÂÆ–W"æ6÷&W3°¢6öç7BfÂÒræ6÷&TfÆ6‚bbræ6÷&TfÆ6‚æ’ÓÓÒ’òræ6÷&TfÆ6‚çB¢°¢òòD„R$U5D”är„T%B•244„TB”5EU$RâÖV7W&VB–âF†RFVã¢G&t…TBv0¢òò—77V–ærd”eDTTâ&ÇW'&VBf–ÆÇ2g&ÖR(	BF‡&VRW"†V'BÂf—fR†V'G2(	@¢òòæBWfW'’öæRöbF†VÒG&WrF†R–FVçF–6Â–6öââ6çf3$B6†F÷t&ÇW"—2¢òòW"ÖG&r&ÇW"v—F‚æò&F6†–ærÂ6òF†B—2f–gFVVâvW76–â76W2W ¢òòg&ÖRÂf÷&WfW"Â–âWfW'’&ööÒÂFò&VG&r–7GW&RF†BæWfW"6†ævW2à¢òò—Bv2#rRöbWfW'’G&r6ÆÂF†RFVâÖFRà¢òð¢òò&¶VBöæ6RW"†¶–æBÂgVÆÂÂ¶–ævFöÒvÆ÷r’æB&Æ—GFVB6–æ6RâF†RdÄ4„”äp¢òò†V'B7F–ÆÂG&w2Æ—fR(	B—B66ÆW2æB6†ævW26öÆ÷W"ÂöæR†V'BB¢òòF–ÖRÂæB66†R¶W–VBöâ6öçF–çV÷W2fÇVR—2æ÷B66†Rà¢–b†fÂÃÒ’°¢6öç7B–6òÒ†V'D–6öâ††W&ô‡VBÂgVÆÂÂævÆ÷r“°¢–b†–6ò’²2æG&t–ÖvR†–6òÂ‚Ò…TEô”4òÂ’Ò…TEô”4ò“²6öçF–çVS²Ð¢Ð¢2ç6fR‚“²2çG&ç6ÆFR‡‚Â’“°¢–b†fÂâ’2ç66ÆRƒ²fÂ¢ã’Â²fÂ¢ã’“°¢–b††W&ô‡VB’°¢2æf–ÆÅ7G–ÆRÒfÂâã#Ròr6fffffbr¢†gVÆÂòr6C–#Sfr¢w&v&ƒÃ“‚ÃsÃãB’r“°¢–b†gVÆÂ’²2ç6†F÷t6öÆ÷"ÒfÂâòr6ffS–#r¢ævÆ÷s²2ç6†F÷t&ÇW"Ò‚²fÂ¢#c²Ð¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ"ÂÂÂÖF‚å’¢"“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò°¢–b†gVÆÂ’°¢2ç7G&ö¶U7G–ÆRÒr3†fc3‚s²2æÆ–æUv–GF‚Ò#°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ"ÂÂÂÖF‚å’¢"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr6SCƒFbs²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ"ÂBÂÂÖF‚å’¢"“²2æf–ÆÂ‚“°¢Ð¢ÒVÇ6R°¢2æf–ÆÅ7G–ÆRÒfÂâã#Ròr6fffffbr¢†gVÆÂòr6VVc6fr¢w&v&ƒ“ÃRÃ#RÃãCR’r“°¢–b†gVÆÂ’²2ç6†F÷t6öÆ÷"ÒfÂâòr6VcvC‚r¢ævÆ÷s²2ç6†F÷t&ÇW"Ò‚²fÂ¢#c²Ð¢'"†2ÂÓÂÓ‚Â#ÂrÂb“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó’ÂÓb“²2æÆ–æUFò‚ÓbÂÓR“²2æÆ–æUFò‚ÓÂÓr“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓr“²2æÆ–æUFòƒbÂÓR“²2æÆ–æUFòƒ’ÂÓb“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò°¢–b†gVÆÂ’²2æf–ÆÅ7G–ÆRÒr3C#s²2æf–ÆÅ&V7B‚ÓbÂÓ"ÂBÂB“²2æf–ÆÅ&V7Bƒ"ÂÓ"ÂBÂB“²Ð¢Ð¢2ç&W7F÷&R‚“°¢Ð¢òòföÇBvVvR(	BF†R†VÂ&"†6†&vW2g&öÒ6Æ6†W2æB¶–ÆÇ2¢–b‚FV6†–ærÇÂ†VÅVæÆö6¶VB‚’ÇÂÆ–W"çföÇG2â’°¢6öç7Bg‚Ò3‚Âg’Òcc°¢6öç7B6ä†VÂÒ†VÅVæÆö6¶VB‚’bbÆ–W"çföÇG2ãÒÆ–W"æ†VÄ6÷7B‚’bbÆ–W"æ6÷&W2ÂÆ–W"æÖ„6÷&W2‚“°¢6öç7B‡RÒãb²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#ƒ’¢ãC°¢–b†6ä†VÂ’°¢6öç7BrÒ2æ7&VFU&F–Äw&F–VçB‡g‚Âg’Â"Âg‚Âg’Â#“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒsBÃ#CrÃ#bÂr²ãR¢‡R²r’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒsBÃ#CrÃ#bÃ’r“°¢2æf–ÆÅ7G–ÆRÒs²2æ&Vv–åF‚‚“²2æ&2‡g‚Âg’Â#ÂÂr“²2æf–ÆÂ‚“°¢Ð¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#ÃCÃcÃãR’s²2æÆ–æUv–GF‚Òc°¢2æ&Vv–åF‚‚“²2æ&2‡g‚Âg’ÂbÂÂr“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒ6ä†VÂòr6VcvC‚r¢r6ffCsfs°¢2ç6†F÷t6öÆ÷"Ò2ç7G&ö¶U7G–ÆS²2ç6†F÷t&ÇW"Ò6ä†VÂò"¢c°¢2æ&Vv–åF‚‚“²2æ&2‡g‚Âg’ÂbÂÔÖF‚å’ò"ÂÔÖF‚å’ò"²‡Æ–W"çföÇG2òÆ–W"çföÇDÖ‚‚’’¢ÖF‚å’¢"“²2ç7G&ö¶R‚“°¢2ç6†F÷t&ÇW"Ò°¢gG‡B‚~)ªrÂg‚Âg’²ÂRÂ6ä†VÂòr6VcvC‚r¢r6ffCsfr“°¢–b†6ä†VÂ’°¢òò†W"÷vâ„TÂ6öçG&öÂÂæ÷BÆ—FW&Âb†&VÖVB¶W’÷"B¢6öç7B†²ÒG—Vöb7FÄæÖRÓÓÒvgVæ7F–öârò7FÄæÖR‚t„TÂr’¢tbs°¢gG‡B…DõT4‚bbDõT4‚æVæ&ÆVBò~)É¢r¢††²ÓÓÒ~)É¢rò~)É¢r¢~)É¢r²†²’Âg‚²#‚Âg’ÂRÂw&v&ƒsBÃ#CrÃ#bÂr²‡R²r’rÂvÆVgBr“°¢òò‡F†R÷Væ–ærw2÷vâ†VÂÆW76öâ—2Ç&VG’6––ærF†—2Âöâ—G26†—¢–b‚ræ†VÅFö7FVBbbFV6†–ær’²ræ†VÅFö7FVBÒG'VS²rçFö7B‡G—Vöb7FÄf–ÆÂÓÓÒvgVæ7F–öârò7FÄf–ÆÂ‡B‚v†VÅö†–çBr’’¢B‚v†VÅö†–çBr’“²Ð¢Ð¢Ð¢òòÒÒÒÒ7V—Bv†VVÃ¢v†B–÷R&RvV&–ærÂæBv†BVÇ6R–÷R6÷VÆBvV ¢6öç7B6Æ÷G2Ò&Õ6Æ÷G2‚“°¢–b‡6Æ÷G2æÆVæwF‚â’°¢6öç7B7W"Ò„rç6fRæ&Ô–G‚ÇÂ’R6Æ÷G2æÆVæwFƒ°¢f÷"†ÆWB’Ò²’Â6Æ÷G2æÆVæwFƒ²’²²’°¢6öç7B'‚ÒCB²†’Ò’¢C"Â'’Ò‚ÂöâÒ’ÓÓÒ7W#°¢2ç6fR‚“²2çG&ç6ÆFR†'‚Â'’“°¢2ævÆö&ÄÇ†Òöâò¢ãC#°¢G&t&Ô&FvR†2Â6Æ÷G5¶•Òæ–BÂöâòr¢BÂöâ“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢6öç7BÒ6Æ÷G5¶7W%Ó°¢6öç7BâÒòB‚v&Õòr²æ–B’¢B‚v&ÕöæöæRr“°¢gG‡B†âÂCBÂCbÂ"ÂòTÄTÕ¶æVÅÒævÆ÷r¢r3vC“6‚rÂvÆVgBr“°¢òòD„REtò4ôåE$ôÅ2Â$U4”DR•B†÷væW"Â##bÓÓ#s¢%F†W&R—6âwBF—&V7Bv¢òòF†BFVÆÇ2ÖR†÷rFò7v—F6‚&WGvVVâF†W6R6¶–ÆÇ2’†fR"“¢gFW"F†Rv÷&à¢òò&Òw2æÖRÂF†RvÇ—‚æB†W"÷vâ6öçG&öÂF†Bd•$U2—BŽ)xâ’æBF†RöæP¢òòF†B4„ätU2—BŽ*Ê’(	BF†R¶W’ÂF†RBw2'WGFöâ÷"F†R†öæRw2v†VVÀ¢òò6VB†7FÄæÖR’â6ÖÆÂÂF–ÒÂæWfW"6VçFVæ6Râræ‡VD&Ô7FÂf÷"F†R†&æW72à¢–b‡G—Vöb7FÄæÖRÓÓÒvgVæ7F–öâr’°¢2ç6fR‚“°¢2æföçBÒsc'‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢ÆWB‡‚ÒCB²2æÖV7W&UFW‡B†â’çv–GF‚²°¢6öç7B6†—Ò†vÇ—‚Â¶W’’Óâ°¢2æföçBÒss‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7B·rÒ2æÖV7W&UFW‡B†¶W’’çv–GF‚²°¢òò‡F†R†öæRw26VBÇ&VG’•2F†RvÇ—ƒ¢)Êb)k‚)xâ¢–b†¶W’æ–æFW„öb†vÇ—‚’Â’gG‡B†vÇ—‚Â‡‚²bÂCbÂ"Âr3–f#F3BrÂv6VçFW"r“²VÇ6R‡‚ÓÒC°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚ÃBÃ#Ããs"’s²'"†2Â‡‚²BÂ3rÂ·rÂBÂ2“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒS’ÃƒÃ“bÃãSR’s²2æÆ–æUv–GF‚Ò²'"†2Â‡‚²BÂ3rÂ·rÂBÂ2“²2ç7G&ö¶R‚“°¢gG‡B†¶W’Â‡‚²B²·rò"ÂC‚ÂÂr6CfS&VrÂv6VçFW"rÂçVÆÂÂssr“°¢‡‚³ÒB²·r²ƒ°¢Ó°¢6öç7Bf—&RÒ7FÄæÖR‚t45Br’Â7vÒ7FÄæÖR‚t$Òr“°¢–b†’6†—‚~)xârÂf—&R“°¢6†—‚~*ÊrÂ7v“°¢ræ‡VD&Ô7FÂÒ²f—&S¢òf—&R¢çVÆÂÂ7vÂƒ¢‡‚Ó°¢2ç&W7F÷&R‚“°¢Ð¢Ð¢òòââææBD„R$U5BôbD„R%T”ÄBöâF†R6ÖRÆ–æR†§2öÆöF÷WBæ§2“¢6ö&Ç@¢òòF–ÖöæBW"v÷&â7&W7BÂöæRw&VVâ6VÂv—F‚F†R&VÆ–26÷VçBâ&×2Â7&W7G2À¢òò&VÆ–73¢F‡&VRg&ÖW2ÂF‡&VR‡VW2Â&VBv—F†÷WB÷Væ–ærÖVçRà¢–b‡G—VöbG&tÆöF÷WD‡VBÓÓÒvgVæ7F–öâr’G&tÆöF÷WD‡VB†2“°¢òòôäRäTÂÂôäR4ÅU5DU"âF†R6öærvÇ—‚ÂF†R6‡W&–¶Vâ—2æBF†V—"¶W¢òò†–çG2fÆöFVBÆö÷6R÷fW"F†R'Bv—F‚æ÷F†–ær&V†–æBF†VÒÂæBöâFÆÀ¢òò†öæRF†R—&÷rÆæG2Ö–B×67&VVâ(	B6—‚vÆ÷v–ærF–ÖöæG2†÷fW&–ær–âF†P¢òòv÷&ÆBÂv†–6‚&VG226öÆÆV7F–&ÆW2Âæ÷B26÷VçFW"â6–ævÆRF–ÒÆFP¢òòF–W2F†R6÷&æW"FövWF†W#¢T’Æ—fW2öâvÆ72ÂF†Rv÷&ÆBFöW2æ÷BâG&và¢òòf—'7B6òWfW'—F†–ær–âF†R6ÇW7FW"6—G2öâ—Bà¢–b‚FV6†–ær’°¢6öç7B6ÕÒ7F$Ö‚‚“°¢°¢6öç7BƒÒ“bÒ‡6ÕÒ’¢RÒ##°¢òòÄDRÂäõB4Ä"âfÆBãC"&Æ6²÷fW"F†W6R&öö×2—2&V7FævÆP¢òòfÆöF–æröâF†RvÆÂ(	BF†Rf—‚&VG22æ÷F†W"ö&¦V7B–âF†R66VæRÀ¢òòv†–6‚—2F†RfVÇB—Bv2f—†–ærâfW'F–6ÂfFR–ç7FVC¢6öÆ–BVæ÷Vv€¢òò&V†–æBF†R—2FòF¶RF†VÒ÷WBöbF†Rv÷&ÆBÂvöæR'’—G2÷vâVFvW2à¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçBƒÂÂÂ“b“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒRÃ’ÃRÃãR’r“°¢ræFD6öÆ÷%7F÷ƒãCRÂw&v&ƒRÃ’ÃRÃã3B’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒRÃ’ÃRÃãR’r“°¢2æf–ÆÅ7G–ÆRÒs°¢'"†2ÂƒÂÂ“SÒƒÂ“bÂ"“²2æf–ÆÂ‚“°¢Ð¢òòF†R6öær—2Çv—2f–Æ&ÆR(	B—B—2†W'2Âæ÷B&÷72w0¢6öç7B6öæu&VG’ÒÆ–W"çföÇG2ãÒ4ôäuô4õ5C°¢gG‡B‚~)š¢rÂ“3BÂ‚Â#Â6öæu&VG’òTÄTÒæ×W'"ævÆ÷r¢w&v&ƒ#RÃCrÃc‚ÃãR’rÂw&–v‡Br“°¢òò††W"÷vâ6öçG&öÂÂæ÷B¶W–&ö&BÆWGFW"öâB(	B÷væW"Â##bÓÓ#s¢$¢òòFöâwB¶æ÷r†÷rFòF‡&÷r×’æ–æ¦7F'2W6–ær6öçG&öÆÆW""¢–b‚…DõT4‚bbDõT4‚æVæ&ÆVB’’gG‡B‡G—Vöb7FÄæÖRÓÓÒvgVæ7F–öârò7FÄæÖR‚u4ôärr’¢t"rÂ“3BÂ3‚ÂÂ6öæu&VG’òr3†fC†3‚r¢r3SCf#vBrÂw&–v‡Br“°¢òò6‡W&–¶Vã¢—2Â6ò–÷R6â&VBF†R6÷VçBv—F†÷WB&—F†ÖWF–0¢6öç7B62Ò7F$6÷VçB‚’Â6ÒÒ7F$Ö‚‚“°¢f÷"†ÆWB’Ò²’Â6Ó²’²²’°¢6öç7B'‚Ò“bÒ’¢RÂöâÒ’Â63°¢òòF†RæW‡B—6†&vW2Wf—6–&Ç’2F†R7V—B6öæFVç6W2æWr7F ¢6öç7B6†&v–ærÒöâbb’ÓÓÒ62bbrç7F%&VvVåBâ°¢6öç7B6†rÒ6†&v–æròÖF‚æÖ–âƒÂrç7F%&VvVåBò5D%õ$TtTåõB’¢°¢òò$U5D”är••2d•„TB”5EU$RDôò(	B6ÖR&÷FF–öâÂ6ÖR6öÆ÷W"Â6ÖP¢òò&ÇW"(	BæBF†W&R&RWFò6—‚öbF†VÒâ&¶VBÆ–¶RF†R6÷&W3²öæÇ’F†P¢òòöæRF†B—24„$t”är7–ç2æBfFW2ÂæBöæÇ’öæRWfW"6†&vW2Böæ6Rà¢–b†öâbb6†&v–ær’°¢6öç7B–6òÒ7F$–6öâ‚“°¢–b†–6ò’²2æG&t–ÖvR†–6òÂ'‚Ò…TEô”4òÂcBÒ…TEô”4ò“²6öçF–çVS²Ð¢Ð¢2ç6fR‚“²2çG&ç6ÆFR†'‚ÂcB“²2ç&÷FFRƒãR²†6†&v–ærò6†r¢bã#‚¢’“°¢2æf–ÆÅ7G–ÆRÒöâòTÄTÒç¦—§BævÆ÷p¢¢6†&v–æròw&v&ƒ“Ã#CÃ#SRÂr²ƒã#‚²6†r¢ãb’çFôf—†VBƒ"’²r’p¢¢w&v&ƒ#ÃCÃcÃã#‚’s°¢–b†öâ’²2ç6†F÷t6öÆ÷"ÒTÄTÒç¦—§Bæ6öÃ²2ç6†F÷t&ÇW"Òc²Ð¢–b†6†&v–ærbb6†râãr’²2ç6†F÷t6öÆ÷"ÒTÄTÒç¦—§Bæ6öÃ²2ç6†F÷t&ÇW"ÒR¢6†s²Ð¢2æ&Vv–åF‚‚“°¢f÷"†ÆWB²Ò²²ÂC²²²²’°¢6öç7BÒ²òB¢ÖF‚å’¢#°¢2æÆ–æUFò„ÖF‚æ6÷2†’¢RãBÂÖF‚ç6–â†’¢RãB“°¢2æÆ–æUFò„ÖF‚æ6÷2†²ã3’’¢ã’ÂÖF‚ç6–â†²ã3’’¢ã’“°¢Ð¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò²2ç&W7F÷&R‚“°¢Ð¢–b‚…DõT4‚bbDõT4‚æVæ&ÆVB’’gG‡B‡G—Vöb7FÄæÖRÓÓÒvgVæ7F–öârò7FÄæÖR‚u5D"r’¢u"rÂ“3BÂƒbÂÂ62òr3†fC†3‚r¢r3SCf#vBrÂw&–v‡Br“°¢Ð ¢òò67&²¶æ÷vÆVFvP¢òòåUBÂäõBtT"â)©’&VG224UED”äu2FòWfW'’Æ–W"Æ—fRÂæBF†—0¢òò6÷VçFW"—2ÖöæW’(	BF†RvV"7F—2v†W&R—BÖVç2F†RF–æ¶W"w2G&FR††—0¢òò6†÷6–vâæBF†RÖÆVvVæB’ÂæWfW"F†RvÆÆWBâ*Ê"æBæ÷BF†R	ùJ’VÖö¦“ ¢òòÖV7W&VB–â6çf2ÂF†R&öÇB&VæFW'224ôÄõU"VÖö¦’F†B–væ÷&W0¢òòf–ÆÅ7G–ÆRÂ6òF†RÖöæW’6÷VçFW"6ÖR÷WB6·’&ÇVR–ââÆÂÖÖ&W"…TBà¢–b‚FV6†–ærÇÂrç6fRæfÆw2ç6u67&ÇÂrç6fRç67&â¢gG‡B‚~*Ê"r²rç6fRç67&ÂsbÂcbÂrÂr6ffCsfrÂvÆVgBrÂçVÆÂÂssr“°¢–b‚FV6†–ærÇÂrç6fRæ—â¢gG‡B‚~)x‚r²„rç6fRæ—ÇÂ’²rr²B‚w6µö—r’ÂsbÂƒ‚Â2Âr6#C†6fbrÂvÆVgBr“°¢òòäBe$ôÒD„Rd•%5Bô”åBT$äTBÂ4’t„U$R•BtôU2(	B%’äÔRà¢òð¢òòF†—2†2&VVâw&öærGv–6Râf—'7B—Bv2Fö7BÂv†–6‚67&öÆÆVBv’–âGvð¢òò6V6öæG2Ö–BÖf–v‡BâF†Vâ—Bv27FæF–ær&ö×BF†B&–çFVBF†R&&R¶W“ ¢òò.)k‚B"âÆWGFW"öâ—G2÷vâ—2æ÷Bâ–ç7G'V7F–öâÂæB—BöæÇ’V&VBöæ6P¢òò6öÖWF†–ærv2Ç&VG’ff÷&F&ÆR(	B6òF†RÆ–W"vF6†–ær6÷VçFW"6Æ–Ö ¢òòg&öÒFò’v2FöÆBæ÷F†–ærBÆÂÂæBF†RöæRg&ÖRF†Bv÷VÆB†fP¢òò†VÇVBæWfW"6ÖRà¢òð¢òò—Bæ÷ræÖW2F†RFö÷"ÂæB—B—2Wg&öÒF†Rf—'7Bö–çC¢F†RÖöÖVçB¢òò6÷VçFW"7F'G2Ö÷f–ær—2F†RÖöÖVçBF†RÆ–W"vçG2Fò¶æ÷rv†B—B—0¢òòf÷"âF–Òv—F‚F†RF&vWBw26÷7Bv†–ÆR6†R—26f–æs²Æ—BæBVÇ6–ærF†P¢òòÖöÖVçB6†R6â7VæBà¢–b‡G—Vöb6¶–ÆÄff÷&F&ÆRÓÓÒvgVæ7F–öârbb„rç6fRæ—ÇÂ’â’°¢6öç7B&VG’Ò6¶–ÆÄff÷&F&ÆR‚“°¢6öç7BvöÂÒ&VG’ÇÂ6¶–ÆÄæW‡B‚“°¢òòô”åBBD„RDôõ"ÂäõBBD„Rtõ$BâÆ–æRöbFW‡BæÖ–ær¶W’FV6†W0¢òòæ÷F†–æröâ†öæRÂv†W&RF†W&R—2æò¶W’(	BF†RÆ–W"†267&VVâgVÆÀ¢òòöb'WGFöç2æBæò&V6öâFòF†–æ²öæRöbF†VÒ—2F†Rç7vW"âv†Vâö–ç@¢òò—27GVÆÇ’5TäD$ÄRF†R&ö×BvWG2Æ—BÆFR&V†–æB—B6ò—B7F÷0¢òò&V–æræ÷F†W"w&W’Æ–æR–âF†R6÷&æW"ÂæBF†R4´”ÄÂ'WGFöâöâF†RF÷V6€¢òòÆ–÷WB—2&–ævVB'’F†R6ÖRGWF÷"†–v†Æ–v‡BF†BFV6†W2WfW'’÷F†W ¢òòfW&"â—B6ÆV'2—G6VÆbF†RÖöÖVçB6†R6âæòÆöævW"ff÷&Bç—F†–ærà¢–b‡&VG’’°¢6öç7BS2ÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3#’¢ãS°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ævÆö&ÄÇ†Òãb²S2¢ã#°¢6öç7B†rÒ2æ7&VFTÆ–æV$w&F–VçBƒcÂÂ3Â“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ“ÃSÃ#SRÃãƒR’r“°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒ“ÃSÃ#SRÃ’r“°¢2æf–ÆÅ7G–ÆRÒ†s°¢'"†2Âc"Â“BÂ#3‚Â#Âr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òòââææBF†R'WGFöâVæFW"†W"F‡VÖ"ÂöâF†RÆ–÷WBF†B†2öæRâæWfW ¢òòv†–ÆRF†RGWF÷&–Â—2'Vææ–æs¢F†B†–v†Æ–v‡B—2F†RÆW76öâw2ÂæBGvð¢òòF†–æw26¶–ærFò&R&W76VBBöæ6R—2v÷'6RF†âæV—F†W"à¢–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚bbDõT4‚æVæ&ÆVBbbrçGWB’DõT4‚æ†’Òue4´”ÄÂs°¢ÒVÇ6R–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚bbrçGWBbbDõT4‚æ†’ÓÓÒue4´”ÄÂr’°¢DõT4‚æ†’ÒçVÆÃ°¢Ð¢2ævÆö&ÄÇ†Ò&VG’òãc"²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3ƒ’¢ã#‚¢ãS°¢gG‡B‚~)k‚r²†÷uFô÷VäæÖVB‚u4´”ÄÂrÂB‚wÕ÷6¶–ÆÇ2r’¢²‡&VG’ÇÂvöÂòrr¢rr²„rç6fRæ—ÇÂ’²ròr²vöÂæ6÷7B’À¢sbÂBÂãRÂ&VG’òr6C–#†fbr¢r3†cvf#rÂvÆVgBr“°¢2ævÆö&ÄÇ†Ò°¢ÒVÇ6R–b‡G—VöbDõT4‚ÓÒwVæFVf–æVBrbbDõT4‚bbrçGWBbbDõT4‚æ†’ÓÓÒue4´”ÄÂr’°¢DõT4‚æ†’ÒçVÆÃ²òòæ÷F†–ærÆVgBFò'W“¢7F÷ö–çF–æp¢Ð¢òòæ–æRÖÆ—fW26÷VçFW ¢–b„rç6fRæF–fbÓÓÒ"’gG‡B‚~)šRr²ƒ’Òrç6fRæÆ—fW2’²r(	Br²B‚vÆ—fW5öÆVgBr’Â“3BÂ#bÂRÂr6fc†c–BrÂw&–v‡Br“°¢òòVF–ò&Æö6¶VB–æF–6F÷"†'&÷w6W"†6âwBÆÆ÷vVB6÷VæB–WB¢–b‚2ÇÂ2ç7FFRÓÒw'Vææ–ærr’gG‡B‚	ùHrrÂCƒÂ#bÂ‚Âw&v&ƒ#SRÃC2ÃSrÃã‚’r“°¢òò&÷72& ¢òòââääBD„RtTåBu2†÷væW"Â##bÓÓ#s¢'F†RW–RvVçBFöW2æ÷B6†÷rç’Æ–fR÷"†VÇF‚–æF–6F÷"À¢òò6ò’FöâwB¶æ÷r†÷r×V6‚Ö÷&R’æVVBFò†—B—B"’ââvVçB—2æ÷Bræ&÷72(	B—B—2&ö&VB&öG’–à¢òòræVæVÖ–W2(	B6ò—BæWfW"†B&"â—BvV'2F†RwV&F–ç2r&"æ÷rÂv—F‚—G2æÖRÂÖV7W&VBFð¢òòF†RfÆö÷"—BÆö6·2B†—G2f–v‡B—2vöâF†W&RÂB3S¢6vU7G'V6²’ÂæBöæ6RÆö6¶VBF†R6ÖR& ¢òòf–ÆÇ2v—F‚F†RW&–f–6F–öâ†W"7'—7FÂ—2÷W&–ær–çFò—BâFW7G2öföRÖ&"æ6§2à¢6öç7BrÒ†&÷747F—fR‚’bbræ&÷72ç7BÓÒv–çG&òrbbræ&÷72æ†–FT&"’bb‡VDvVçB‚“°¢–b†r’°¢6öç7BrÒCƒÂfÆö÷"ÒÖF‚ç&÷VæB†ræ‡Öƒ¢ã2“°¢6öç7B²ÒræÆö6¶VBò6Æ×†rçW&TÒÇÂÂÂ’¢6Æ×‚†ræ‡ÒfÆö÷"’òÖF‚æÖ‚ƒÂræ‡ÖƒÒfÆö÷"’ÂÂ“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚Ã"Ã‚Ããr’s²'"†2ÂCƒÒrò"ÂC“BÂrÂ#bÂb“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒræÆö6¶VBòr6&fcvfbr¢ævÆ÷s²2ævÆö&ÄÇ†Òã“°¢2æf–ÆÅ&V7BƒCƒÒrò"²BÂC“‚Â‡rÒ‚’¢²Â‚“°¢2ævÆö&ÄÇ†Ò°¢gG‡B†vVçD&$æÖR‚’ÂCƒÂCƒÂBÂr6VVc6frÂv6VçFW"rÂræÆö6¶VBòr3–ff6fbr¢ævÆ÷r“°¢ræ‡VD&"Ò²æÖS¢vVçD&$æÖR‚’Â²ÂvVçC¢Ó°¢ÒVÇ6Rræ‡VD&"ÒçVÆÃ°¢–b†&÷747F—fR‚’bbræ&÷72ç7BÓÒv–çG&òrbbræ&÷72æ†–FT&"’°¢ræ‡VD&"Ò²æÖS¢&÷74&$æÖR„ræ&÷72’Â³¢6Æ×„ræ&÷72æ‡òræ&÷72æ‡Ö‚ÂÂ’Ó°¢6öç7B"Òræ&÷72ÂrÒCƒ°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚Ã"Ã‚Ããr’s²'"†2ÂCƒÒrò"ÂC“BÂrÂ#bÂb“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒævÆ÷s²2ævÆö&ÄÇ†Òã“°¢2æf–ÆÅ&V7BƒCƒÒrò"²BÂC“‚Â‡rÒ‚’¢6Æ×†"æ‡ò"æ‡Ö‚ÂÂ’Â‚“°¢2ævÆö&ÄÇ†Ò°¢gG‡B†&÷74&$æÖR†"’ÂCƒÂCƒÂBÂr6VVc6frÂv6VçFW"rÂævÆ÷r“°¢òòÆF–ær6†–â7FGW3¢v†B6†÷'G2F†—2&÷72w2&Ö÷"ÂæBF†R÷Vâv–æF÷p¢–b„$õ55ôtDU¶"æ¶–æEÒ’°¢6öç7B¶W’Ò&ÔFVb„$õ55ôtDU¶"æ¶–æEÒ“°¢6öç7B¶âÒB‚v&Õòr²¶W’æ–B’ç7Æ—B‚r(	Br•³Ó°¢–b‚†"ç6†–VÆEBÇÂ’â¢gG‡B‚~)º‚r²B‚vvFUö÷Vâr’²rr²ÖF‚æ6V–Â†"ç6†–VÆEB’ÂCƒÂS3BÂ"ÂTÄTÕ¶¶W’æVÅÒævÆ÷rÂv6VçFW"r“°¢VÇ6R–b‚&÷74vFT÷Vâ†"’¢gG‡B‚~)º‚r²B‚vvFU÷ÆFVBr’ç&WÆ6R‚w¶ÒrÂ¶â’ÂCƒÂS3BÂ"Âr3“66#BrÂv6VçFW"r“°¢Ð¢Ð¢òòFö7G0¢òòDô5BB“ÓCC•2”å4”DRD„RD”ÄôuTR$õ‚â$W'&æBF¶Vâ"v2ÆæF–æröà¢òòF÷öbF†RÆ–æRF†Rå2v26––ær(	BGvò–V6W2öbv†—FRFW‡B7F6¶VB–âF†P¢òò6ÖRÆ6RÂ&÷F‚Vç&VF&ÆRâæ÷F–f–6F–öâW†—7G2Fò&R&VBÂ6ò—BÖ÷fW0¢òò÷WBöbF†Rv’öbv†FWfW"æVÂ—2÷Vâ&F†W"F†â6ö×WF–ærv—F‚—Bà¢òð¢òòäB•BäTTE24ôÔUD„”är$T„”äB•Bâ&&Rv†—FRFW‡B÷fW"F†Rv÷&ÆB—2FW‡@¢òò÷fW"v†FWfW"†Vç2Fò&R7FæF–ærF†W&R(	B&W÷'FVB2'FW‡B†–FW2F†P¢òò6†&7FW'2"ÂæBG'VRv†W&WfW"F†Rw&÷VæB—2ÆR÷"f–v‡B—2†Væ–ærà¢òòæ÷F–f–6F–öâ—2T’Â6ò—B—2G&vâ2T“¢ÖV7W&VBÂöâ—G2÷vâÆFRÂæ@¢òòæ÷BG&vâBÆÂ÷fW"gVÆÂ×67&VVâÖVçRF†B†2—G2÷vâ&VF–ærFòFòà¢òòââääBäõBõdU"4ôådU%4D”ôââæ÷F–6RG&vâ–âF†R&æB&÷fRâ÷Và¢òòF–ÆöwVR—26V6öæBF†–ærFò&VBv†–ÆRF†Rf—'7B—2&V–ær&VB(	BF†P¢òò÷fW&ÆF†R÷væW"'VÆVB÷WB†§2ö÷fW&Æ’æ§2’â—G26Æö6²öæÇ’'Vç2–âÄ’À¢òò6ò—B—2æ÷BÆ÷7C¢—Bv—G2æB—26†÷vâÂv†öÆRÂv†VâF†RFÆ²6Æ÷6W2à¢6öç7BFö7D†–FFVâÒ²4´”ÄÅ3¢Â5$U5C¢Â$TÄ”53¢ÂÔ¢Â%$”C¢ÂU4S¢À¢5E$Ã¢Â4„õ¢ÂE$”Ã¢ÂD4ds¢Â4”äS¢ÂD”Äôs¢Ó°¢–b‚Fö7D†–FFVå´rç7FFUÒ’°¢òòââææB—B6—G2–âF†R4µ’Âæ÷BöâF†RfÆö÷"âBCS"æ÷F–f–6F–öâÆæFV@¢òò7V&VÇ’öâF†Rw&÷VæBF†RÆ–W"æBWfW'—F†–ær‡VçF–ær†W"&R7FæF–æp¢òòöâ(	BÆFRÖ¶W2—BÆVv–&ÆRÂ—BFöW2æ÷BÖ¶R—BvVÆ6öÖRF†W&RâF†R&æ@¢òòVæFW"F†R…TB—2F†RöæR'BöbF†Rg&ÖRF†B—2V×G’–âÆÖ÷7BWfW'¢òò&ööÒÂæB—B—2v†W&RF†RW–RÇ&VG’vöW2f÷"F†R¦öæRæÖRà¢6öç7BFö7E’Ò„rç7FFRÓÓÒtD”ÄôrrÇÂrç7FFRÓÓÒtôddU"r’òs‚¢Cc°¢rçFö7G2æf÷$V6‚‚‡GBÂ’’Óâ°¢òò7F6¶VBDõtåt$Bg&öÒF†R&æC¢Wv&BvÆ¶VBF†VÒ–çFòF†R¦öæR&ææW ¢6öç7BÒ6Æ×‡GBçBÂÂ’Â’ÒFö7E’²’¢3°¢2æföçBÒssW‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7BrÒÖF‚æÖ–âƒƒƒÂ2æÖV7W&UFW‡B‡GBçFW‡B’çv–GF‚²3B“°¢2ævÆö&ÄÇ†Ò¢ãƒc°¢2æf–ÆÅ7G–ÆRÒw&v&ƒbÃÃrÃã’’s°¢'"†2ÂCƒÒrò"Â’ÒBÂrÂ#‚Â‚“²2æf–ÆÂ‚“°¢2ævÆö&ÄÇ†Ò¢ãS°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã##Ã#SRÃãSR’s²2æÆ–æUv–GF‚Ò°¢'"†2ÂCƒÒrò"Â’ÒBÂrÂ#‚Â‚“²2ç7G&ö¶R‚“°¢2ævÆö&ÄÇ†Ò°¢gG‡B‡GBçFW‡BÂCƒÂ’ÂRÂr6VVc6frÂv6VçFW"r“°¢2ævÆö&ÄÇ†Ò°¢Ò“°¢Ð¢òòF†R¦öæR&ææW"—2Ä’×7FFRfÆ÷W&—6ƒ²÷fW"F†RW6RÖVçR—Bv2§W7B¢òò6V6öæBF—FÆR7&÷76–ærF†Rf—'7@¢–b‡G—VöbG&tv„6&BÓÓÒvgVæ7F–öâr’G&tv„6&B†2“²òòu$dT„õ$âw2æÖRÂ2†R&VÆÆ÷w0¢–b„rç¦öæUFö7Bbbrç7FFRÓÓÒuÄ’rbb„rçGWBbbrç6fRæfÆw2çGWB’’°¢2ævÆö&ÄÇ†Ò6Æ×„rç¦öæUFö7BçBÂÂ“°¢gG‡B„rç¦öæUFö7BçFW‡BÂCƒÂ“Â3BÂr6VVc6frÂv6VçFW"rÂÅ´rç&ööÔFVbç¦öæUÒævÆ÷r“°¢2ævÆö&ÄÇ†Ò°¢Ð¢–b†vÆ—F6†VB’°¢òòFV"&'2æB7FF–2v6‚÷fW"WfW'—F†–ærF†R…TB§W7B6Æ–ÖV@¢f÷"†ÆWB’Ò²’ÂC²’²²’°¢–b‚6†æ6Rƒãb’’6öçF–çVS°¢6öç7Bw“"Ò&æBƒbÂs’Âvƒ"Ò&æBƒ"Âb“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒCÃ#CbÃ#SRÂr²&æBƒãbÂã"’²r’s°¢2æf–ÆÅ&V7B‡&æB‚Ó‚Â‚’Âw“"Â“cÂvƒ"“°¢Ð¢–b†6†æ6Rƒã2’’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#3ÃSrÃsÃã‚’s°¢2æf–ÆÅ&V7B‡&æBƒÂs’Â&æBƒBÂc’Â&æBƒcÂ#’Â&æBƒ2Â’’“°¢Ð¢2ç&W7F÷&R‚“°¢Ð§Ð¦gVæ7F–öâÆ–v‡DB‡‚Â’Â"Â6öÆ÷"Â’°¢–b‚6öÆ÷"’&WGW&ã°¢òò„U"4„DõrÄ•5DTå2âWfW'’Æ–v‡BG&vâæV"†W"F†—2g&ÖRW6†W2F†P¢òò6öçF7B6†F÷rv’g&öÒ—G6VÆbÂvV–v‡FVB'’7G&VæwF‚æB6Æ÷6VæW72(	@¢òò6òF†R6†F÷rÆVç2v—F‚F†R&ööÒw2Æ–v‡F–ær–ç7FVBöb6—GF–ærVæFW ¢òò†W"Æ–¶R&–çFVBF—62‡F†R÷væW"w2W†7B6ö×Æ–çB’â67V×VÆFV@¢òò†W&RÂ6öÖÖ—GFVBBF†RVæBöbG&tÆ–v‡G2Â&VBöæRg&ÖRÆFW"'’F†P¢òòÆ–W"w26†F÷r(	Bg&ÖRöbÆræòW–R6â6VRà¢–b‡G—VöbÆ–W"ÓÒwVæFVf–æVBrbbÆ–W"bbÆ–W"æFVB’°¢6öç7BG‚ÒÆ–W"ç‚²Æ–W"çrò"Ò‚ÂG’ÒÆ–W"ç’²Æ–W"æ‚Ò“°¢6öç7BBÒÖF‚æ‡—÷B†G‚ÂG’“°¢–b†BâbbBÂ"¢ãb’rå÷6†D62Ò„rå÷6†D62ÇÂ’²†G‚òB’¢†ÇÂã’¢ƒÒBò‡"¢ãb’“°¢Ð¢6öç7BrÒ2æ7&VFU&F–Äw&F–VçB‡‚Â’ÂÂ‚Â’Â"“°¢ræFD6öÆ÷%7F÷ƒÂ6öÆ÷"“²ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢2ævÆö&ÄÇ†Ò²2æf–ÆÅ7G–ÆRÒs°¢2æf–ÆÅ&V7B‡‚Ò"Â’Ò"Â"¢"Â"¢"“°§Ð¢òòD„RU$4Tå4Râv†–ÆR6†R†öÆG27'—7FÂÆ–v‡B(	BF†RV'&–VB6†&BöâF†P¢òòv’&6²ÂF†VâF†Rf÷&vVB7v÷&BÂF†VâF†R¦ö–æVB&ÆFR(	BF†Rv÷&ÆB6†÷w0¢òò—G2ÆÆVv–æ6W2â6†RvÆ÷w2†Æò×v†—FS²†÷7F–ÆRÖ6†–æW26''’f–ç@¢òòW'ÆRvÆ÷rÂwV&F–ç2&VFF—6‚öæRÂæBF†Rvö¶VâæBF†RW&–f–VB¢òò&ÇVRöæRâFVÆ–&W&FVÇ’T”UB‡F†R÷væW#¢&—B6†÷VÆFâwB&Rö'f–÷W2â—Bw0¢òò§W7BvÆ÷r"’(	BÆ÷rÇ†–âF†RFF—F—fR72Â6Æ÷r6†&VB'&VF‚Âæð¢òò÷WFÆ–æW2âF†R–æfV7FVB6vW2r&Æ6²Ö†Æò×v—F‚ÖVÖ&W"f&–çB†æw2öfbF†P¢òò6ÖR6Vç6Rv†VâF†R6vW2ÆæC²&Æ6²6ææ÷B&RFF—F—fRÂ6òF†V—'2v–ÆÀ¢òò&RF&²&–ær72öb—G2÷vâà¦gVæ7F–öâW&6Vç6R‚’°¢–b‚rç6fR’&WGW&âfÇ6S°¢6öç7BbÒrç6fRæfÆw2ÇÂ·Ó°¢&WGW&â†bæ7'—7FÂÇÂbæ7'—7FÃ"ÇÂ„rç6fRæ&rbbrç6fRæ&ræ76†&B’“°§Ð¦gVæ7F–öâG&tÆ–v‡G2…’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢rå÷6†D62Ò°¢òò†W"&W6Væ6RÆ–v‡B(	BF†R&V6öâ6†R—2f–æF&ÆR–âF&²&ööÒâ—Bv2¢òòS‚ööÂ6VçG&VBÆ÷rVæ÷Vv‚F†B—G2&÷GFöÒ†Æb–çFVBF†RfÆö÷ ¢òò&VæVF‚†W"‡F†R÷væW"ÂGv–6S¢F†RÆ–v‡BVæFW"†W"fVWB’âæ÷rF–v‡@¢òò&–ÒöâF†RWW"&öG’v†÷6Rw&F–VçBF–W2B†W"æ¶ÆW3¢6†R7F–ÆÀ¢òò6'&–W2Æ–v‡BÂF†Rw&÷VæBVæFW"†W"6'&–W2öæÇ’†W"6†F÷râF6‚æ@¢òò†VÂ7F–ÆÂfÆ&R—B(	BF†÷6R&RÖöÖVçG2Âæ÷B7FæF–ærÆ×à¢òò&–F–ær†§2÷vöÆfÖ÷VçBæ§2’ÂF†RÆ–v‡BvöW2Wv—F‚†W"FòF†RvöÆbw2&6²æBF†RÇVævP¢òòFöW2æ÷BfÆ&R—C¢vöÆbw2ÇVævR—2vV–v‡BÂæ÷BÆ–v‡Bà¢–b‡Æ–W"bbÆ–W"æFVB’°¢6öç7B&–BÒG—VöbvÕ&–F–ærÓÓÒvgVæ7F–öârbbvÕ&–F–ær‚“°¢Æ–v‡DB‡Æ–W"ç‚²"Â‡&–BòvÕ6VE’‡Æ–W"’¢Æ–W"ç’’²"ÂSbÂævÆ÷rÂãR²‡Æ–W"æF6…Bâbb&–BòãB¢’²‡Æ–W"æ†VÅBâòã"¢’“°¢Ð¢råöW&6÷VçBÒ°¢–b†W&6Vç6R‚’bbÆ–W"bbÆ–W"æFVBbbrç7FFRÓÒtd”ÄÒr’°¢6öç7BRÒã‚²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òcC’¢ã#°¢òòF†R†Æò&–FW2†W"$ôE’Âæ÷BF†RfÆö÷#¢6VçG&VBöâ†W"6†W7BB¢òò&F—W2F†BF–W2÷WB&÷fR†W"fVWBÂ6òF†R6Vç6R&VG22vÆ÷röà¢òò†W"æBæWfW"2Æ—BF—626†R—27FæF–æröâ‡F†R÷væW#¢&6—&7V—@¢òòöbÆ–v‡BVæFW&æVF‚—G2ÆVw2–ç7FVBöbF†R7GVÂ6†F÷v–ær"¢Æ–v‡DB‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²Æ–W"æ‚¢ã3RÂsBÂr6fffffbrÂã2¢R“°¢råöW&6÷VçB²³°¢f÷"†6öç7BRöbræVæVÖ–W2’°¢–b†RæFVB’6öçF–çVS°¢òòâvVçC¢&ÇVRöæ6RW&–f–VBÂæBæ÷F†–ærBÆÂv†–ÆR–æfV7FVB‡F†P¢òòF&²†Æòv—F‚F†RVÖ&W"&–ær—Bv÷&R—2v—F†G&vâ(	B÷væW"Â##bÓÓr’à¢òò6÷VçFVB†W&RV—F†W"v’6òF†R6Vç6R&VG26ö×ÆWFRà¢–b†Ræ¶–æBÓÓÒw6vRr’°¢–b†RçFÖR’Æ–v‡DB†Rç‚²Rçrò"ÂRç’²Ræ‚ò"ÂcÂr3Sv†fbrÂãB¢R“°¢råöW&6÷VçB²³°¢6öçF–çVS°¢Ð¢Æ–v‡DB†Rç‚²Rçrò"ÂRç’²Ræ‚ò"ÂCb²ÖF‚æÖ‚†RçrÂRæ‚’¢ãBÂr6#ffbrÂã2¢R“°¢råöW&6÷VçB²³°¢Ð¢–b„ræ&÷72bbræ&÷72æFVBbbræ&÷72ç7BÓÒvF÷&Òrbbræ&÷72ç7BÓÒv–çG&òr’°¢òòF÷&ÖçBwV&F–â¶VW2—G26V7&WB(	BF†R†ÆòÆ–v‡G2v†Vâ•Bv¶W0¢6öç7BWBÒG—Vöb—5WBÓÓÒvgVæ7F–öârbb—5WB„ræ&÷72“°¢Æ–v‡DB„ræ&÷72ç‚²ræ&÷72çrò"Âræ&÷72ç’²ræ&÷72æ‚ò"À¢s²ÖF‚æÖ‚„ræ&÷72çrÂræ&÷72æ‚’¢ã3RÀ¢WBòr3Sv†fbr¢r6fcVcfBrÂ‡WBòã"¢ãB’¢R“°¢råöW&6÷VçB²³°¢Ð¢f÷"†6öç7B2öbrç7FF–72’°¢–b‡2çG—RÓÒvç2rÇÂç4Æ—fR‡2’’6öçF–çVS°¢Æ–v‡DB‡2ç‚²2çrò"Â2ç’²2æ‚ò"ÂS"Âr3Sv†fbrÂã"¢R“°¢råöW&6÷VçB²³°¢Ð¢òòF†RFVâw2v÷&²Æ×¢öæ6R&F6†WB—2v¶RæBB†—2&Væ6‚ÂF†RööÀ¢òòVæFW"F†R–çF–ærw2†æv–ærÆ×&V6öÖW2&VÂÆ–v‡BÂ6ò†Rv÷&·2Æ—@¢òò–ç7FVBöb7FæF–ær–âF†RÖ&–VçBF&²Æ–¶R6V6öæB÷vW&VBÖF÷vâ&öG¢–b„rç&ööÔ–BÓÓÒt"r’°¢6öç7B'2Òrç7FF–72æf–æB‡ÓâçG—RÓÓÒvç2r“°¢–b‡'2bbç4Æ—fR‡'2’’°¢Æ–v‡DBƒ’ãR¢D”ÄRÂ„rç&ööÔFVbæ‚Ò2’¢D”ÄRÂsÂr6ffC#†rÂã#‚“°¢råöW&6÷VçB²³°¢Ð¢Ð¢Ð¢f÷"†6öç7Böbrç&ö§2’Æ–v‡DB‡ç‚Âç’Âc"Âæ6öÆ÷"ÂãB“°¢–b„ræ&ööÖW"’Æ–v‡DB„ræ&ööÖW"ç‚Âræ&ööÖW"ç’Âs"Âr6S†cFfbrÂãR“°¢f÷"†6öç7B2öbrç7FF–72’°¢òò†æ÷B÷fW"F†R&rÖ&&ÆS¢F†—2FF—F—fRÆ–v‡Bv2Æ–BöâF†R7FöæR—G6VÆbæBv6†VB—BFò¢òòv†—FR&Æö"v—F‚æòf6Rf÷"—G2vÆ–çBFò'Vâ÷fW"(	BF†RÆ–v‡B—Bv—fW2—2—G2÷vâæ÷rÂôâ—C ¢òòÖ&&ÆTvÆ–çBâF†R6fRw2F&²—27F–ÆÂ6ÆV&VB&÷VæB—B'’F†RÆ–v‡F–ær72â¢–b‡2çG—RÓÓÒw–ÆÆ"rbb†—4†W&ò‚’ÇÂ„rç6fRç7F÷'•fW'6–öâãÒ"’’’Æ–v‡DB‡2ç‚²2çrò"Â2ç’²2æ‚¢ãBÂ#Âr66fS†fbrÂãR“°¢–b‡2çG—RÓÓÒv&Væ6‚r’Æ–v‡DB‡2ç‚²2çrò"Â2ç’ÂƒÂr6VcvC‚rÂã#"“°¢VÇ6R–b‡2çG—RÓÓÒvÖöBr’Æ–v‡DB‡2ç‚²"Â2ç’²"Â“ÂævÆ÷rÂãB“°¢VÇ6R–b‡2çG—RÓÓÒv6†W7Brbb2æ÷VæVB’°¢òò†—2FööÆ&÷‚Æ–v‡G2F†RfÆö÷"v—F‚F†R&GFW'’w27–âÂæBgW'F†W"F†â6†W7Bw2ÆF6‚FöW0¢–b‡G—VöbFVåFööÆ&÷‚ÓÓÒvgVæ7F–öârbbFVåFööÆ&÷‚‡2’’Æ–v‡DB‡2ç‚²2çrò"Â2ç’²"ÂÂr3†fcffbrÂãC"“°¢VÇ6RÆ–v‡DB‡2ç‚²2çrò"Â2ç’²ÂSRÂr6ffCsfrÂã#‚“°¢Ð¢Ð¢–b„ræ&÷72bbræ&÷72æFVB’Æ–v‡DB„ræ&÷72æ7‚‚’Âræ&÷72æ7’‚’ÂƒÂævÆ÷rÂãb“°¢f÷"†6öç7Böbrç–6·W2’–b‡–ç7Fæ6Vöb67&’Æ–v‡DB‡ç‚²RÂç’²RÂ#bÂr6ffCsfrÂã2“°¢òò6öÖÖ—BF†—2g&ÖRw2Æ–v‡BF—&V7F–öâf÷"†W"6†F÷r‡&VBæW‡Bg&ÖR¢rå÷6†E‚Ò6Æ×‚„rå÷6†D62ÇÂ’¢RÂÓÂ“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°§Ð¦ÆWB&ÆööÔ7bÒçVÆÂÂ&ÆööÔ7G‚ÒçVÆÂÂ&ÆööÔô²ÒG'VS°¦gVæ7F–öâÇ”&ÆööÒ†²’°¢–b‚&ÆööÔô²’&WGW&ã°¢–b‡G—VöbTÂÓÒwVæFVf–æVBrbbTÂæ&ÆööÒ’&WGW&ã²òòF†Rf—'7BF†–ær†öæRv—fW2W ¢–b‚&ÆööÔ7b’°¢&ÆööÔ7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²&ÆööÔ7bçv–GF‚Ò3ƒC²&ÆööÔ7bæ†V–v‡BÒ#c°¢&ÆööÔ7G‚Ò&ÆööÔ7bævWD6öçFW‡B‚s&Br“°¢–b‡G—Vöb&ÆööÔ7G‚æf–ÇFW"ÓÒw7G&–ærr’²&ÆööÔô²ÒfÇ6S²&WGW&ã²Ð¢Ð¢òò„”t„Ä”t…BU…E$5D”ôâ%’5T$”ärâ6öçG&7B7W'fRÆ–gG2F†RÖ–B×FöæW0¢òòÆöærv—F‚F†R†–v†Æ–v‡G2Â6ò&ÆööÖ–ærF‡&÷Vv‚öæRv6†W2F†Rv†öÆRg&ÖP¢òò–â†¦RâG&v–ærF†Rg&ÖR÷fW"—G6VÆbv—F‚×VÇF—Ç’7V&W2WfW'’6†ææVÀ¢òò–ç7FVC¢'&–v‡B—†VÂBã’7F—2ãƒæBÖ–BBã2fÆÇ2Fòã’À¢òòv†–6‚ÆVfW2öæÇ’v†B—2vVçV–æVÇ’VÖ—GF–ær(	BF†R÷W"Â†W"f—6÷"ÂF†P¢òò7'—7FÂ6V×2(	BFò&ÆVVBà¢&ÆööÔ7G‚æf–ÇFW"ÒvæöæRs°¢&ÆööÔ7G‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢&ÆööÔ7G‚æ6ÆV%&V7BƒÂÂ3ƒBÂ#b“°¢&ÆööÔ7G‚æG&t–ÖvR†7bÂÂÂ3ƒBÂ#b“°¢&ÆööÔ7G‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒv×VÇF—Ç’s°¢&ÆööÔ7G‚æG&t–ÖvR†7bÂÂÂ3ƒBÂ#b“°¢&ÆööÔ7G‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²2ævÆö&ÄÇ†Òã3B¢†²ÓÒçVÆÂò¢²“°¢2æf–ÇFW"Òv&ÇW"ƒW‚’s°¢2æG&t–ÖvR†&ÆööÔ7bÂÂÂ“cÂSC“°¢2æf–ÇFW"ÒvæöæRs°¢2ç&W7F÷&R‚“°¢2ævÆö&ÄÇ†Ò°§Ð¢òòD„Ru$õTäBtôU2ôâDõtâ†÷væW"Â##bÓÓ#rÂöââ•B–âF†RÇ†w2f–v‡C¢'F†RÆFf÷&ÒÀ¢òò&V6W6RöbF†R¦ööÒ÷WBÂ—Bw2Ö—76–ærF†R&÷GFöÒ6VvÖVçBâ—Bw26†÷v–ærF†R&6¶w&÷VæB–ç7FVBö`¢òò6ö×ÆWF–ærF†RÆFf÷&ÒF÷vçv&B"’â&÷72f–v‡Bg&ÖW2—G2&VæRR–âg&öÒv†öÆR†Væv–æRæ§0¢òò&÷74f—B“²v–FR&Væ7F–ÆÂÆVfW2v÷&ÆB&÷fRæB&VÆ÷rF†R&ööÒ(	@¢òòæBVæFW"F†RfÆö÷"F†Rg&ÖR6†÷vVBF†R&6¶G&÷¢fÆö÷"öæRF–ÆRF†–6²ÂfÆöF–ærâ&VÆ÷rF†P¢òò&ööÒw2Æ7B&÷rF†Rw&÷VæB&öG’—26öçF–çVVBFòF†Rg&ÖRw2&÷GFöÒ–âF†R&ööÒw2÷vâÖFW&–À¢òò‡F†R&ö6²ÆFRæB—G27G&FÂ2w&÷VæD&æE7FW2Æ—2F†R&æB(	B–æFö÷'2F†RfÆö÷"w2ÆFR’À¢òò÷fW&Æ–ærF†R&÷GFöÒ&÷rw2W&öFVBVæFW'6–FR6òæò6VÒöb&6¶G&÷6†÷w2F‡&÷Vv‚ÂæBvö–æp¢òòF&¶W"v—F‚FWF‚â6öÇVÖâv†÷6R&÷GFöÒF–ÆR—2÷Vâ„’w26†gBF÷vâFò‚’7F—2†öÆR–çFð¢òòF†RF&²ÂæWfW"&ö6²7&÷72v’F÷vã²6VÖÆW72&ööÒ&VÆ÷r—2G&vâ–ç7FVB†G&udÆ–æ´'B’à¢òòFW7G2ö&VæÖw&÷VæBæ6§2&VG2—BöfbF†Rf–æ—6†VBg&ÖRf÷"WfW'’&Væà¦6öç7Bu$õTäEô$TÄõrÒ²÷fW&Æ¢BÂ7FW3¢RÂFVW¢ãc"Â7ã¢#cÓ°¦ÆWBw&÷VæD&VÆ÷uBÒçVÆÂÂw&÷VæD&VÆ÷t¶W’ÒçVÆÃ°¦gVæ7F–öâG&tw&÷VæD&VÆ÷r‚’°¢–b‚rç&ööÔFVbÇÂræw&–BÇÂræw&–BæÆVæwF‚’&WGW&ã°¢6öç7B&‚Òrç&ööÔFVbæ‚¢D”ÄRÂ'rÒrç&ööÔFVbçr¢D”ÄRÂubÒtõ$ÄEõd”Us°¢6öç7Bg“Ò6Õ5’‚’²ubç’²ubæ‚²C°¢–b‡g“ÃÒ&‚’&WGW&ã°¢–b„rçfÆ–æ²bbrçfÆ–æ²ä"bbG—VöbfÆ–æµ6VÖÆW72ÓÓÒvgVæ7F–öârbbfÆ–æµ6VÖÆW72‚t"r’’°¢6öç7BRÒG—VöbF–ÆU7F÷&RÓÒwVæFVf–æVBrbbF–ÆU7F÷&RævWB„rçfÆ–æ²ä"æ–B“°¢–b†RbbRç&VG’’&WGW&ã²òòF†R&VÂ&ööÒ&VÆ÷r—2G&vâF†W&P¢Ð¢6öç7B†W&òÒG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚“°¢6öç7B–²ÒG—Vöb–æFö÷$¶W’ÓÓÒvgVæ7F–öârbb–æFö÷$¶W’‚“°¢6öç7B¦öæRÒrç&ööÔFVbç¦öæRÂÒÅ·¦öæUÒÇÂÂä°¢6öç7BFW‚Ò†W&òòçVÆÂ¢†–²òfÆö÷%FW‚†–²’¢&ö6µFW‚‡¦öæR’“°¢6öç7B7G&FÒFW‚bb–²ò7G&FFW‚‡¦öæR’¢çVÆÃ°¢6öç7B¶W’Ò‡FW‚ò‡FW‚åö–ÖrÇÂFW‚’ç7&2ÇÂ¦öæR¢væöæRr’²wÂr²‡7G&Fòw2r¢rr’²wÂr²†–²ÇÂrr“°¢–b†w&÷VæD&VÆ÷t¶W’ÓÒ¶W’’°¢w&÷VæD&VÆ÷t¶W’Ò¶W“²w&÷VæD&VÆ÷uBÒçVÆÃ°¢G'’²w&÷VæD&VÆ÷uBÒ²¢FW‚ò2æ7&VFUGFW&â‡FW‚Âw&WVBr’¢çVÆÂÂ3¢7G&Fò2æ7&VFUGFW&â‡7G&FÂw&WVBr’¢çVÆÂÓ²Ò6F6‚†R’²w&÷VæD&VÆ÷uBÒ²¢çVÆÂÂ3¢çVÆÂÓ²Ð¢Ð¢6öç7BuÒw&÷VæD&VÆ÷uBÇÂ²¢çVÆÂÂ3¢çVÆÂÓ°¢6öç7BgƒÒÖF‚æÖ‚‚ÕD”ÄRÂ6Õ5‚‚’²ubç‚Ò‚’ÂgƒÒÖF‚æÖ–â‡'r²D”ÄRÂ6Õ5‚‚’²ubç‚²ubçr²‚“°¢6öç7B&÷rÒræw&–E´ræw&–BæÆVæwF‚ÒÒÂwBÒ&÷ræÆVæwFƒ°¢6öç7B6öÆ–BÒ6‚Óâ6‚ÓÓÒr2rÇÂ6‚ÓÓÒt"rÇÂ6‚ÓÓÒsÒs°¢6öç7B"Òu$õTäEô$TÄõs°¢2ç6fR‚“°¢òòöæR&öG’7&÷72F†Rv†öÆRv–GF‚††öÆR—27WB–çFò—B&VÆ÷rÂv—F‚&vvVBVFvR(	BæWfW"7V&R¢6öç7Bf–ÆÄ&öG’Ò‡“Â“ÂÇ†’Óâ°¢2æ&Vv–åF‚‚“²2ç&V7B‡gƒÂ“ÂgƒÒgƒÂ“Ò““°¢2ævÆö&ÄÇ†ÒÇ†°¢–b„uç’²2æf–ÆÅ7G–ÆRÒuç²2æf–ÆÂ‚“²–b„uç2’²2ævÆö&ÄÇ†ÒÇ†¢ã3²2æf–ÆÅ7G–ÆRÒuç3²2æf–ÆÂ‚“²ÒÐ¢VÇ6R²2æf–ÆÅ7G–ÆRÒç6öÆ–C²2æf–ÆÂ‚“²2ævÆö&ÄÇ†ÒÇ†¢ã#²2æf–ÆÅ7G–ÆRÒæF&³²2æf–ÆÂ‚“²Ð¢Ó°¢òòfVF†W&VBW–çFòF†R&÷GFöÒ&÷rw2W&öFVBVæFW'6–FRÂF†Vâv†öÆRFòF†Rg&ÖRw2fö÷@¢6öç7B7BÒ"æ÷fW&Æò"ç7FW3°¢f÷"†ÆWBÒ²Â"ç7FW3²²²’f–ÆÄ&öG’‡&‚Ò"æ÷fW&Æ²¢7BÂ&‚Ò"æ÷fW&Æ²‡²’¢7BÂ‡²’ò„"ç7FW2²’“°¢f–ÆÄ&öG’‡&‚Âg“Â“°¢òòFVWW"—2F&¶W#¢F†R&öG’vöW2F÷vâ÷WBöbF†RÆ–v‡BÂ2F†RF–ÆW2r÷vâ&öG’FöW0¢2ævÆö&ÄÇ†Ò°¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçBƒÂ&‚ÂÂ&‚²"ç7â“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ2ÃbÃBÃ’r“²ræFD6öÆ÷%7F÷ƒÂw&v&ƒ2ÃbÃBÂr²"æFVW²r’r“°¢2æf–ÆÅ7G–ÆRÒs²2æf–ÆÅ&V7B‡gƒÂ&‚ÂgƒÒgƒÂg“Ò&‚“°¢òòâ÷Vâ'VâöbF†R&÷GFöÒ&÷r—2†öÆRvö–æröâF÷vâ–çFòF†RF&²Â—G26–FW2&vvVB&ö6°¢f÷"†ÆWBG‚Ò²G‚ÂwC²G‚²²’°¢–b‡6öÆ–B‡&÷u·G…Ò’’6öçF–çVS°¢ÆWBC"ÒGƒ²v†–ÆR‡C"²ÂwBbb6öÆ–B‡&÷u·C"²Ò’’C"²³°¢6öç7BƒÒG‚¢D”ÄRÂƒÒ‡C"²’¢D”ÄRÂ“Ò&‚Ò"æ÷fW&ÆÂâÒÖF‚æ6V–Â‚‡g“²"Ò“’ò"“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡ƒÂ““°¢f÷"†ÆWB²Ò²²ÃÒã²²²²’2æÆ–æUFò‡ƒ²"²†6ƒ"‡G‚¢2ãrÂ²¢ã2’¢’Â“²²¢"“°¢f÷"†ÆWB²Òã²²ãÒ²²ÒÒ’2æÆ–æUFò‡ƒÒ"Ò†6ƒ"‡C"¢Rã2Â²¢ãr’¢’Â“²²¢"“°¢2æ6Æ÷6UF‚‚“°¢6öç7B†rÒ2æ7&VFTÆ–æV$w&F–VçBƒÂ“ÂÂ“²““°¢†ræFD6öÆ÷%7F÷ƒÂw&v&ƒRÃrÃ"ÃãSR’r“²†ræFD6öÆ÷%7F÷ƒÂw&v&ƒRÃrÃ"Ã’r“°¢2æf–ÆÅ7G–ÆRÒ†s²2æf–ÆÂ‚“°¢G‚ÒC#°¢Ð¢2ç&W7F÷&R‚“°§Ð¦gVæ7F–öâG&uv÷&ÆDg&ÖR‚’°¢6öç7BÒÅ´rç&ööÔFVbç¦öæUÓ°¢òòF†Rv÷&ÆBw2÷vâf–Ws¢B¦ööÒ&VÆ÷rF†Rv÷&ÆB—2G&vâ6ÖÆÂ&÷WBF†Rg&ÖRw26VçG&P¢òò†§2÷&W6VçFF–öâæ§2tõ$ÄEõd”Ur“²F†R&6¶G&÷7F—2F†R–7GW&Rw2ÂöâF†R6çf2—G6VÆ`¢v÷&ÆEf–Wt&Vv–â†2“°¢6öç7BubÒtõ$ÄEõd”Us°¢v÷&ÆDöå67&VVâ†2Â‚’ÓâG&t$r…Â6Òç‚Â6Òç’’“°¢òòF†R&ööbÂ&Vf÷&RF†RF–ÆW3¢—B—2F†Rf"vÆÂöbF†R&ööÒw2F÷Âæ@¢òòç—F†–ær6öÆ–BF†RÆWfVÂ7GVÆÇ’'V–ÇBWF†W&R6†÷VÆBö66ÇVFR—Bà¢òòâ”åDU$”õ"„2•E2õtâ$ôôbÂ”â•E2õtâ”åD”ärâF†R¶–ævFöÒw26V–Æ–æp¢òòÆFR—267&–&BvçG'’‡Væröâ&ÆÆ‚ÂæB—Bv2G&v–ær÷fW"F†P¢òòG&FW"w2FVâFöò(	BÖ6†–æR×–&B&ööb7G&WF6†VB7&÷72v÷&·6†÷F†@¢òòÇ&VG’†2&gFW'2–çFVB–çFò—BâF†B—2†Æböb'F†R&6¶w&÷VæBFöW0¢òòæ÷B&ÆVæBv—F‚F†R—FV×2–â—B#¢GvòF–ffW&VçB6V–Æ–æw2–âöæR&ööÒà¢òòââääBD„RõTâ•"„2äò$ôôbBÄÂâ6·’&ööÒ†§2÷v÷&ÆBæ§26·”Æ–B¢òò†æw2æò¶–ævFöÒÆFS¢F†Rf—7Fw2÷vâ6·’—2v†B—2WF†W&RÂF†R6ÖP¢òòv’6VÒw2&÷VæF'’—2æòvÆÂBÆÂâ–æFö÷'2¶VW2—G2&gFW'2Â6fW0¢òò¶VWF†V—"&ö6²ÂæBF†R†W&òw2v÷&ÆBæWfW"†BF†RÆFRFò&Vv–âv—F‚à¢–b‚‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’bb„rç&ööÔFVbbbrç&ööÔFVbæ–æFö÷"¢bb„rç&ööÔFVbbbrç&ööÔFVbç6·’’¢G&t6V–Æ–ær„rç&ööÔFVbç¦öæR“°¢òò%Eô$”$ÄR*s’ãü*s’ãB(	BD„R$4´u$õTäB52âWfW'—F†–ærG&vâ6òf"—2F†P¢òòf"ÆæRÂæBF†—2—2F†RöæÇ’ÖöÖVçB—B6â&Rw&FVBÆöæS¢gFW"—BÀ¢òòF†RFW'&–âæBF†R67BÆæBöâF÷æBgVÆÂÖg&ÖRv6‚6âæòÆöævW ¢òòFVÆÂF†VÒ'BâÖV7W&VB&Vf÷&RF†—2W†—7FVBÂWfW'’&ööÒ&VBbóbó¢òò7&÷72f"öÖ–BöæV"(	Bf—fRö–çG2öb&ævR–âF†Rv†öÆR–7GW&R(	BæBF†P¢òò&6¶w&÷VæB6ÖR&6²Ôõ$R6GW&FVBF†âF†RÆæRF†RÆ–W"7FæG2öâà¢òòW6†–ærF†R&6¶w&÷VæBF÷vâæBF†R6‡&öÖ÷WBöb—B—2v†B'W—2F†P¢òòFWF‚F†R6–ævÆRVæBÖöbÖg&ÖRv6‚æWfW"6÷VÆBà¢v÷&ÆDöå67&VVâ†2Â&uÆæU72“°¢G&udÆ–æ´$r‚“²òò&W–öæB6VÖÆW726VÒÂF†RæV–v†&÷W"w2÷vâ&6¶G&÷ ¢òòD„RÄäR$ô$R(	BF†RÖV7W&VÖVçB†öö²f÷"%Eô$”$ÄR*s’ãü*s’ãBÂæBF†P¢òò&V6öâ—BW†—7G2—2F†BF†Rö'f–÷W2FW7B—2w&öærâ6×Æ–ærF†RF÷F†—&@¢òòöbF†Rg&ÖR2&f""öæÇ’v÷&·2–b†V–v‡B6÷'&VÆFW2v—F‚FWFƒ²†W&RF†P¢òò&6¶G&÷—2vÆÂf–ÆÆ–ærF†Rg&ÖRBWfW'’†V–v‡BÂ6ò&æBFW7@¢òòÖV7W&W2fW'F–6Â6ö×÷6—F–öâæB6ÆÇ2—BFWF‚âD„•2—2F†RöæÇ’–ç7Fç@¢òòF†R&6¶w&÷VæBW†—7G2ÆöæRöâF†R6çf2Â6ò—B—2F†RöæÇ’†öæW7BÆ6P¢òòFòÖV7W&R—BâöfbVæÆW72†&æW726·3¢—B6÷7G2gVÆÂ&VF&6²à¢–b„rçÆæU&ö&R’rçÆæU&ö&Ræ&rÒg&ÖUÆæU7FG2‚“°¢òòD„RÔ”BÄDR•2äõBE$tââ—Bv2F†R6V6öæBfÆö÷#¢w&÷VæBÖÆWfVÂw&V6°¢òòf–VÆBv—F‚—G2÷vâ&–Â'VâæBw&÷VæBVFvRÂ6òv†W&WfW"—Bv2Æ6VB—@¢òò&VB2fÆö÷"ÂæBF†RÆ–W"6÷VÆBæ÷BFVÆÂv†–6‚öbF†RGvòv2†W'2à¢òòW6†–ær—B&6²(	B†Æb&ÆÆ‚ÂF–ÖÖVBÂÆ–gFVB6ÆV"öb†W"Æ–æR(	B†VÇV@¢òòæBF–Bæ÷Bf—‚—BÂ&V6W6RF†RÆFRDU”5E2w&÷VæBæBFW–7FVBw&÷Væ@¢òòÆ–æR6ö×WFW2Bç’F—7Fæ6Rà¢òð¢òòF†R'VÆR—B'&V·2—2&÷WBFWF‚Âæ÷B&÷WB'C¢FW'&–âÖÆ–¶R6†W2Ö¢òòæ÷B6—BBF†RÆ–W"w2ÆæRâF†RÆFW27F’–âF†R&WòÂ¶W–VBæ@¢òò&6†—fVC²F—7FçBw&V6²f–VÆB&VÆöæw2–âG&t$rv—F‚F†R6·–Æ–æRÂæ@¢òòF†B—2v†W&R—B6†÷VÆB&WGW&ââF†RæV"ÆFR7F—2(	Bf÷&Vw&÷Væ@¢òòö66ÇVFW"7&÷76W2”âe$ôåBöb†W"æB6âæWfW"&RÖ—7F¶Vâf÷"fö÷F–ærà¢2ç6fR‚“°¢2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“°¢–ædW–Uv÷&ÆD&Vv–â†2“²òòv÷&ÆBÓâ—†VÇ2Â6òW–W2&W÷'Btõ$ÄB÷6—F–öç0¢G&tÆ—"‚“²òò&V†–æBF†RÆWfVÂ(	B6VRF†RÄ•"F&ÆP¢G&u&ööÕ&÷‚“²òòF†R7&FÆRÂF†RvFW2(	B6VR$ôôÕõ$õ ¢G&tfÆ÷&‚“²òòââææBv†Bw&÷w2–â—B(	B6VRdÄõ$¢–b‡G—Vöbæd6÷fW$G&t&6²ÓÓÒvgVæ7F–öâr’æd6÷fW$G&t&6²†2“²òòåTÄÄdärw2ÖVF÷r&W–öæB†§2öæf6÷fW"æ§2¢–b‡G—VöbG&t–ç6V7G2ÓÓÒvgVæ7F–öâr’G&t–ç6V7G2†2“²òòââææBv†BfÆ–W2–â—B†§2ö–ç6V7G2æ§2¢òò†¦öæRw2ÆFf÷&Òö&¦V7G2F†BÆæFVBeDU"F†—2&ööÒw2F–ÆRÆ–W"v0¢òò&VæFW&VC¢F†RÆ–W"—266†RÂæBF†R66†Rv2–çFVBv—F‚F†RöÆBFV6²¢²6öç7BòÒÆDö&¥6WB‚“°¢–b…òbbÆDö&¥&VG’…ò’’²–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚…òæ¶W’Â“²Ð¢VÇ6R–b…òbbÆD7d¶W’æ–æFW„öb„rç&ööÔ–B²wÂr’ÓÓÒbbÆD7d¶W’ç6Æ–6R‚ÓB’ÓÒwÆö&¢r’F–ÆTF—'G’ÒG'VS²Ð¢–b‡F–ÆTF—'G’’&VæFW%F–ÆTÆ–W"…“°¢òò*s’ã(	BF†RÆ–&ÆRÆæR—2F†RD”ÄRÄ”U"Âæ÷BF†R&÷GFöÒF†—&BöbF†P¢òò67&VVââÖV7W&–ær67&VVâ&æB6ÆÆVBF†RfÆö÷"&æV""v†–ÆR—Bv0¢òòÖ÷7FÇ’&6¶G&÷ÂæB&W÷'FVBæVvF—fRFVÇFf÷"g&ÖRF†B†B§W7@¢òò&VVâ6÷'&V7FÇ’6W&FVBâF†RFW'&–â—26çf2öb—G2÷vã²ÖV7W&R—Bà¢–b„rçÆæU&ö&RbbrçÆæU&ö&RæÖ–B’rçÆæU&ö&RæÖ–BÒÆ–W%7FG2‡F–ÆT7b“°¢2ç6fR‚“°¢–b„rç&ööÔFVbæ6fR—¶2ç6†F÷t6öÆ÷#Òw&v&ƒBÃRÃÃã‚’s¶2ç6†F÷t&ÇW#Ó“¶2ç6†F÷töfg6WE“ÓC·Ð¢2æG&t–ÖvR‡F–ÆT7bÂÂ“°¢G&tw&÷VæD&VÆ÷r‚“²òòg&ÖRv–FW"F†âF†R&ööÓ¢—G2w&÷VæBvöW2öâF÷và¢G&udÆ–æ´'B‚“²òòF†R&ööÒ&÷fRò&VÆ÷rÂv†W&R—B&VÆÇ’—0¢2ç&W7F÷&R‚“°¢G&t–çFW&–÷$fÆö÷"‚“²òò–çF–ær×&ööÒvÆ·2öâF†R–çF–ærw2fÆö÷ ¢G&tg&öçF–W"‚“²òòF†RæW‡B¶–ævFöÒÂ6VVâg&öÒF†RÆ7B&ööÐ¢òòƒ†&FÆ–v‡B'&–FvS¢Æ—fRv†–ÆRF†R&÷vÆW"7FæG2Â&VBæBfÆ–6¶W&–æp¢òòF‡&÷Vv‚F†R6öÆÆ6RÂvöæRv†VâF†Rw&V6²6WGFÆW0¢–b„rç&ööÔ–BÓÓÒuƒrbbrçƒ'&–FvRbbræ&÷72bb‚ræ&÷72æFVBÇÂ„ræ&÷72æFVF„æ–ÕBÇÂ’â’’°¢6öç7BG––ærÒræ&÷72æFVC°¢6öç7BFã"ÒW&f÷&Öæ6Rææ÷r‚“°¢6öç7BfÂÒG––æròãCR²ÖF‚ç6–â‡Fã"ò3‚’¢ã2¢ãr²ÖF‚ç6–â‡Fã"ò3’¢ãS°¢6öç7B6öÂÒG––æròr6fcVcfBr¢r33vffCs°¢6öç7B'ƒÒb¢D”ÄRÂ's"Ò2¢D”ÄRÂ'“ÒR¢D”ÄS°¢2ç6fR‚“°¢òòVÖ—GFW"÷7G2B&÷F‚VæG0¢2æf–ÆÅ7G–ÆRÒr3&33‚s°¢2æf–ÆÅ&V7B†'ƒÒbÂ'“ÒBÂ‚Â"“²2æf–ÆÅ&V7B†'ƒ²'s"Ò"Â'“ÒBÂ‚Â"“°¢òò†&FÆ–v‡B6ÆG0¢2ævÆö&ÄÇ†ÒfÃ°¢2æf–ÆÅ7G–ÆRÒ6öÃ²2ç6†F÷t6öÆ÷"Ò6öÃ²2ç6†F÷t&ÇW"Ò#°¢f÷"†ÆWB’Ò²’Âc²’²²¢2æf–ÆÅ&V7B†'ƒ²2²’¢†'s"Òb’òbÂ'“Â†'s"Òb’òbÒ2ÂR“°¢2ç6†F÷t&ÇW"Ò°¢2ævÆö&ÄÇ†ÒfÂ¢ãC°¢2æf–ÆÅ&V7B†'ƒÂ'“²RÂ's"Â"“°¢2ç&W7F÷&R‚“°¢Ð¢òòC2¶W&æVÂ6VÂ†G–æÖ–2ÂG&vâ÷fW"F†R66†VBF–ÆW2¢–b„rç&ööÔ–BÓÓÒtC2rbbC4¶W&æVÅ6‡WB‚’’°¢6öç7B7RÒãR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3’¢ã#°¢òò‡7BtÄ4”U$R—B—2F†R‡VÒw26VÂF†B†öÆG2—BÂ–âF†R†—fRw2÷vâÖ&W#¢§2ö‡VÒ×v÷&ÆBæ§2¢6öç7B‡VÕ2Òrç6fRæfÆw2æ&÷75¦W&òÂ62Ò‡VÕ2òr6ff#ƒ6Rr¢r6SVfbs°¢2æf–ÆÅ7G–ÆRÒ†‡VÕ2òw&v&ƒ#SRÃƒBÃc"Âr¢w&v&ƒ##BÃ“Ã#SRÂr’²ƒã2¢7R²ã#R’²r’s°¢2æf–ÆÅ&V7BƒR¢D”ÄRÂR¢D”ÄRÂ2¢D”ÄRÂ"¢D”ÄR“°¢gG‡B‚~)ÊbrÂbãR¢D”ÄRÂRã‚¢D”ÄRÂ#"Â62Âv6VçFW"rÂ62“°¢Ð¢òòÖ&–VçBF&¶æW72(	BG–æÖ–2Æ–v‡G2Æ–gBv†BÖGFW'0¢òòôäRÔõ$RdÄBdT”ÂõdU"D„Rt„ôÄRd”UrÂæB—B—2F†Rf–gF‚â6÷VçFVBv†–ÆP¢òò6†6–ær&&6¶w&÷VæB—2FöööööòF&²æBfFVB#¢F†Rf"×ÆæRw&FRÂF†P¢òò–çF–ærw26VF–ærw&F–VçBÂF†R–çF–ærw2fÆBfV–ÂÂF†—2ÂæBF†P¢òò67&VVâÖÆ–gBF–Âw2w&W’(	Bf—fRgVÆÂÖg&ÖR÷W&F–öç2öâöæR–7GW&RÂæöæP¢òòöbv†–6‚¶æ÷w2&÷WBF†R÷F†W'2âF†—2öæR—2†—"öbFÖ÷7†W&S²Bã`¢òò—Bv2F¶–ær6—‡F‚öbF†RÆ–v‡B÷WBöbWfW'’g&ÖR–âF†RvÖRà¢2æf–ÆÅ7G–ÆRÒw&v&ƒ2ÃbÃBÂr²tõ$ÄEõdT”Â²r’s°¢2æf–ÆÅ&V7B†6Òç‚²ubç‚Ò"Â6Òç’²ubç’Ò"Âubçr²#BÂubæ‚²#B“°¢òòD„R%$”Bw&—FW2—G6VÆböçFòF†R—"öbF†R&ööÒâ¶–ævFöÒ7F–ÆÂFVW–à¢òòF†R&÷B'Vç2f–öÆWC²öæR6†R†2&÷Vv‡B&6²'Vç26ÆVââ5D$ÄU52v÷&ÆG0¢òòÆ÷6RF†R6V–Æ–ærÆ–v‡G2VçF—&VÇ’à¢–b‡G—VöbVæ—fW'6RÓÓÒvgVæ7F–öâr’°¢6öç7BRÒVæ—fW'6R‚’Â¦’ÒRæ–æe´rç&ööÔFVbç¦öæUÒÒçVÆÂòRæ–æe´rç&ööÔFVbç¦öæUÒ¢°¢–b‡¦’âãB’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#Ã#Ã“Âr²‚‡¦’ÒãB’¢ã2’çFôf—†VBƒ2’²r’s°¢2æf–ÆÅ&V7B†6Òç‚²ubç‚Ò"Â6Òç’²ubç’Ò"Âubçr²#BÂubæ‚²#B“°¢ÒVÇ6R–b‡¦’Âã#R’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒcÃ##Ã“Âr²‚ƒã#RÒ¦’’¢ã’çFôf—†VBƒ2’²r’s°¢2æf–ÆÅ&V7B†6Òç‚²ubç‚Ò"Â6Òç’²ubç’Ò"Âubçr²#BÂubæ‚²#B“°¢Ð¢–b…RæF&´²’²2æf–ÆÅ7G–ÆRÒw&v&ƒ"ÃBÃÃãB’s²2æf–ÆÅ&V7B†6Òç‚²ubç‚Ò"Â6Òç’²ubç’Ò"Âubçr²#BÂubæ‚²#B“²Ð¢Ð¢òòD„R”åDU$5D$ÄR5E%T5EU$U2Â–âF†R45Bu2ÆæRæBæ÷BF†R–çF–ærw2à¢òòF†R&ö÷F‚ÂF†R6‡&–æRÂF†Rf÷&vR†ööBÂF†R6'&VÂÂF†R†öÆÆ÷ræBWfW'¢òò6fRÖ÷WF‚7FæB†W&R(	B–ÖÖVF–FVÇ’&Vf÷&RF†R7FæF–ærå72Â6ò7FÆÀ¢òòæBF†RW'6öâv†ò'Vç2—BF¶RW†7FÇ’F†R6ÖRÆ–v‡BæBF†R6ÖP¢òò6‡&öÖâF†W’vW&R–âG&t$rÂv†W&R&uÆæU72VÆÇ2“BRöbF†R6öÆ÷W"÷W@¢òòFòW6‚F†Rf"ÆæR&6²ÂæBF†R÷væW"&VBF†R&W7VÇB6÷'&V7FÇ“¢'F†P¢òò6öÆ÷'2&R7F–ÆÂ–âGVÆÂfFVBF‡&VRB–ç7FVBöbG&v–æw2Æ–¶RF†P¢òò6†&7FW'2âââF†RÆ–W"Ö–v‡B7GVÆÇ’Ö—72—Bâ"6VRvFTFö÷$æV"à¢–b‡G—VöbG&tvFTFö÷'2ÓÓÒvgVæ7F–öâr’G&tvFTFö÷'2…Â“°¢G&u7FF–72…“°¢G&u7–¶TÖVæ6R‚“°¢G&t'&V´†–çB‚“°¢f÷"†6öç7Böbrç–6·W2’æG&r†2“°¢–b„rçööÇ2’f÷"†6öç7BöbrçööÇ2’°¢òò7–ÆÂ—2F†R6ÖRÆ—V–B2F†R¶–ævFöÒw2†§2÷vFW"æ§2“¢ÖöÇFVâ—&öâ÷"6–BÂFW‡GW&VBæBÖ÷f–æp¢–b‡G—VöbG&uööÂÓÓÒvgVæ7F–öârbbG&uööÂ†2Â’’6öçF–çVS°¢6öç7BÒÖF‚æÖ–âƒÂçBòã‚’¢ãSS°¢2ç6fR‚“°¢2ævÆö&ÄÇ†Ò°¢òòÔTÅB4ôôÅ3²4”BDôU2äõBâF†Rf÷VæG'’w27–ÆÂ—2F†R6ÖRööÂö&¦V7@¢òòv—F‚†÷F6WBÂæB—B—2G&vâ2F†RF†–ær—B—3¢v†—FRBF†RÖ–FFÆP¢òòv†W&R—B—2æWvW7BÂF&¶Væ–ærFòFævW"&VBBF†R&–ÒÂæBÆ÷6–ær—G0¢òòÆ–v‡B7&÷72—G2Æ–fR6òÆ–W"6â6VRF†RfÆö÷"v—f–ær†W"F†RF–ÆP¢òò&6²âB÷C—2F†Rv†öÆRæ–ÖF–öâ(	Bæò6V6öæBF–ÖW"Âæò6V6öæBÆ—7Bà¢6öç7B†VBÒæ†÷BòÖF‚æÖ‚ƒÂçBò‡çCÇÂ’’¢°¢6öç7Bs2Ò2æ7&VFTÆ–æV$w&F–VçBƒÂç’Ò‚ÂÂç’²2“°¢–b‡æ†÷B’°¢s2æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#C"Ã##Âr²ƒã#R²ãB¢†VB’çFôf—†VBƒ"’²r’r“°¢s2æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ“RÃ’Âr²ƒã²ã#R¢†VB’çFôf—†VBƒ"’²r’r“°¢ÒVÇ6R°¢s2æFD6öÆ÷%7F÷ƒÂw&v&ƒƒÃ#SRÃ#ÃãR’r“²s2æFD6öÆ÷%7F÷ƒÂw&v&ƒ“Ã“ÃcÃãR’r“°¢Ð¢2æf–ÆÅ7G–ÆRÒs3°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡ç‚Âç’Âç"ÂRãRÂÂÂr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒæ†÷@¢òw&v&ƒ#SRÃC‚ÃC‚Âr²‚ƒã2²ãR¢†VB’¢’çFôf—†VBƒ"’²r’p¢¢w&v&ƒ#Ã#SRÃSÂr²ƒãR¢’çFôf—†VBƒ"’²r’s°¢2æÆ–æUv–GF‚ÒãC°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡ç‚Âç’Âç"ÂRãRÂÂÂr“²2ç7G&ö¶R‚“°¢òò—B'V&&ÆW2Â6ò—B&VG227F—fR&F†W"F†â2FV6À¢–b†6†æ6Rƒã#R¢’’FE'B‡ç‚²&æB‚×ç"Âç"’Âç’Ò"Â&æB‚ÓÂ’Â&æB‚ÓCÂÓ"’ÂãBÀ¢æ†÷Bò†6†æ6RƒãR’òr6ffC†r¢r6fc“C3r’¢r63†fc“brÂã‚ÂcÂG'VR“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢òòD„R”ÄR•2âô$¤T5BÂäõB44TäU%’â—Bv2'&–VfÇ’G&vâv—F‚F†R6fP¢òòÖ÷WF‚–âF†R&6¶G&÷72Âv†W&RF†R&ööÒw2÷vâ†¦Rv6†VB—BF÷vâFò¢òòv†÷7B(	B6÷'&V7FÇ’Â&V6W6RF†B72—2f÷"–çFVBF—7Fæ6Râ6†R7FæG0¢òò&W6–FRF†—2æB†—G2—BÂ6ò—B&VÆöæw2–âF†Rv÷&ÆBÆ–W"v—F‚WfW'—F†–æp¢òòVÇ6RF†B†2†—F&÷‚Â–âg&öçBöbF†RFW'&–âæB&V†–æB†W"à¢–b‡G—VöbG&u&öw&W74w&÷VæBÓÓÒvgVæ7F–öâr’G&u&öw&W74w&÷VæB†2“²òòF†RV''’Ö&·2ÂF†R‡V"w2GW7@¢–b‡G—VöbG&tvÆ–×6RÓÓÒvgVæ7F–öâr’G&tvÆ–×6R†2“²òòââææBF†R6†R–âF†R&öB†§2övÆ–×6Ræ§2¢–b„rç'V&&ÆW2bbG—VöbG&u'V&&ÆRÓÓÒvgVæ7F–öâr¢f÷"†6öç7B&"öbrç'V&&ÆW2’G&u'V&&ÆR‡&"Â&"ç‚Â'V&&ÆTfö÷B‡&"’²BÂÅ´rç&ööÔFVbç¦öæUÒ“°¢–b„rçÆG2’f÷"†6öç7BÂöbrçÆG2’ÂæG&r†2“°¢–b„rç6w2’f÷"†6öç7B7röbrç6w2’7ræG&r†2“°¢òòWfW'’†÷7F–ÆR&öG’æBF†RwV&F–âF‡&÷Vv‚föTG&s¢F†RÆR&–ÒF†@¢òò¶VW2V6‚öæRöfb—G2&ööÒ†§2öföW&VBæ§2ÂFW7G2ö6öçG&7Bæ6§2¢f÷"†6öç7BRöbræVæVÖ–W2’föTG&r†2ÂR“°¢f÷"†6öç7Bröbrçw&V6·2’ræG&r†2“°¢òò†g&VVB–â†—2&VæÂF†RÆ–öâ—2G&vâ–âg&öçBöbF†R6ÇV×2–ç7FVB(	Bæd6÷fW$G&tg&öçB¢–b„ræ&÷72bb‡G—VöbæeWDg&öçBÓÓÒvgVæ7F–öârbbæeWDg&öçB„ræ&÷72’’’föTG&r†2Âræ&÷72“°¢–b‡G—VöbG&u''•FVÆÇ2ÓÓÒvgVæ7F–öâr’G&u''•FVÆÇ2†2“²òòF†R''’vÆ–çB†§2÷''’æ§2¢–b‡G—VöbG&uWDg‚ÓÓÒvgVæ7F–öâr’²G&uWDg‚†2“²G&uWD&öæB†2“²Ð¢òò††W"6ÆÆVBvöÆb÷"Ç†—2G&vâv—F‚„U"ÂgFW"F†Rw&FR(	B&VÆ÷rÂ&Vf÷&R†W"&öG“¢VæFW"F†P¢òò¦öæRv6‚F†R6²w2w&†—FRvöÆb6æ²–çFòF†RF&²w&÷VæBæBF†RGW'&WB—B&—Bv2G&vâ÷fW ¢òò—C²÷væW"w2&Wf–WvW"Â##bÓÓ#c¢$’6VRöæÇ’†W"6Æv–æs²æòvöÆböâ67&VVâ"¢–b‡G—VöbG&uvöÆdÖ÷VçE&ö×BÓÓÒvgVæ7F–öâr’G&uvöÆdÖ÷VçE&ö×B†2“²òò)k"&–FRÂ&W6–FR†W"6ÆÆVBvöÆ`¢f÷"†6öç7Böbrç&ö§2’æG&r†2“°¢–b‡G—VöbG&t7&W66VçG2ÓÓÒvgVæ7F–öâr’G&t7&W66VçG2†2“²òòF†R6–ævÆR&ÆFRw26†&vVB7WB†§2öVçF—F–W2æ§2¢–b„ræ&ööÖW"bbG—VöbG&t&ööÖW"ÓÓÒvgVæ7F–öâr’G&t&ööÖW"†2“°¢–b‡G—VöbG&tvFU&ö×BÓÓÒvgVæ7F–öâr’G&tvFU&ö×B‚“°¢–b‡G—VöbG&u&öw&W72ÓÓÒvgVæ7F–öâr’G&u&öw&W72†2“²òòv&G2æBF†R6ÆVç6–ærÆ–v‡@¢–b‡G—VöbG&u&ö$e‚ÓÓÒvgVæ7F–öâr’G&u&ö$e‚†2“°¢–b‡G—VöbG&t&÷75fg‚ÓÓÒvgVæ7F–öâr’G&t&÷75fg‚†2“²òòF†R&÷76W2rGF6·2–âvVæW&FVBÆ–v‡B†§2ö&÷77fg‚æ§2¢òòF†RÆ–W"—2G&vâeDU"F†R6–æVÖF–2w&FR†&ÆööÒ²¦öæRv6‚’6ò6†P¢òò7F—26öÆ–BæB&–6‚–ç7FVBöb&V–ær7vÆÆ÷vVB'’F†RFÖ÷7†W&R(	BF†P¢òòöæRW†6WF–öâ—2F†R&V6†&vRöBÂv†÷6R6&ÆW2æB6æ÷’×W7B6Æ÷6P¢òò÷fW"†W"Â6ò6†R7F—2–â×v÷&ÆBf÷"F†B66VæP¢–b‡Æ–W"bbrç&V6†&vR’Æ–W"æG&r†2“°¢òò&V6†&vRBöC¢6&ÆW2†öö²öçFòF†R&ö&÷BÂ7W&vR&72ÂvÆ726æ÷’6Æ÷6W0¢–b„rç&V6†&vRbbÆ–W"’°¢6öç7B&2Òrç&V6†&vS°¢6öç7BGÒ&2ç†6RÓÓÒvFö6²rò6Æ×ƒÒ&2æFö6µBò&2æFö6³ÂÂ’¢°¢6öç7B†W&òÒG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚“°¢–b‚†W&ò’°¢òò6†&vR6&ÆW26æ¶R÷WBöbF†RöBæBÇVr–çFòF†R&ö&÷@¢6öç7B6&ÆRÒ†‚Â’Â'‚Â'’Â&ör’Óâ°¢6öç7BW‚Ò‚²†'‚Ò‚’¢&örÂW’Ò’²†'’Ò’’¢&ös°¢6öç7B×†2Ò†‚²W‚’ò"Â×–2ÒÖF‚æÖ‚†’ÂW’’²#°¢2æÆ–æT6Òw&÷VæBs°¢2ç7G&ö¶U7G–ÆRÒr3##&#3bs²2æÆ–æUv–GF‚Ò2ãC°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†‚Â’“²2çVG&F–47W'fUFò†×†2Â×–2ÂW‚ÂW’“²2ç7G&ö¶R‚“°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒCÃ#CbÃ#SRÂr²ƒãR²ãB¢ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò“²‚’’²r’s°¢2æÆ–æUv–GF‚Òã3°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†‚Â’“²2çVG&F–47W'fUFò†×†2Â×–2ÂW‚ÂW’“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢–b‡&örâãr’²2æf–ÆÅ7G–ÆRÒr3†fcffbs²2ç6†F÷t6öÆ÷"Òr3†fcffbs²2ç6†F÷t&ÇW"Òc²2æf–ÆÅ&V7B†W‚Ò"ãRÂW’Ò"ãRÂRÂR“²2ç6†F÷t&ÇW"Ò²Ð¢Ó°¢6öç7B‚ÒÆ–W"ç‚Â’ÒÆ–W"ç“°¢6&ÆR‡&2ç‚Â&2çöEF÷²"Â‚²"Â’²BÂG“°¢6&ÆR‡&2ç‚Ò#Â&2çöEF÷²&2çöD‚Ò‚Â‚²2Â’²2ÂG“°¢6&ÆR‡&2ç‚²#Â&2çöEF÷²&2çöD‚Ò‚Â‚²#Â’²2ÂG“°¢Ð¢òò$ô$õC¢VÆV7G&–27W&vR&72§V×–ær÷fW"F†R&ö&÷B†öæ6R6VFVB²6†&v–ær¢–b‚†W&òbb&2ç†6RÓÓÒv6†&vRr’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ç7G&ö¶U7G–ÆRÒr3†fcffbs²2ç6†F÷t6öÆ÷"Òr3†fcffbs²2ç6†F÷t&ÇW"Ò#°¢6öç7BGƒ"ÒÆ–W"ç‚²"ÂG“"ÒÆ–W"ç’²C°¢f÷"†ÆWB²Ò²²Â#²²²²’°¢2æÆ–æUv–GF‚Ò²òã"¢"ãC²2ævÆö&ÄÇ†Ò&æBƒãBÂã“R“°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡&2ç‚Â&2ç’Òb“°¢f÷"†ÆWB3"Ò²3"ÃÒC²3"²²’°¢6öç7BÒ3"òS°¢2æÆ–æUFò‡&2ç‚²‡Gƒ"Ò&2ç‚’¢²&æB‚Ó’Â’’À¢‡&2ç’Òb’²‡G“"Ò‡&2ç’Òb’’¢²&æB‚Ó’Â’’“°¢Ð¢2æÆ–æUFò‡Gƒ"ÂG“"“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢òò„U$ó¢F—6†Æ–6R–âF†Rf÷VçF–âæBG&–æ²F†RVÆ—†—"öbÆ–fR†6–æVÖF–2¢–b††W&òbb&2ç†6RÓÓÒv6†&vRr’°¢6öç7B7Ò6Æ×ƒÒ&2çBò‡&2æGW"ÇÂãB’ÂÂ“²òò(i#÷fW"F†RG&–æ°¢6öç7B‡‚ÒÆ–W"ç‚²Æ–W"çrò"Â†Ö÷WF‚ÒÆ–W"ç’²“°¢6öç7B&6–å‚Ò&2ç‚Â&6–å’Ò&2çöEF÷²#°¢òò6†÷&Vöw&‡“¢F—ƒÒã#‚’(i"&—6R‚ã#‚ÒãR’(i"G&–æ²‚ãRÒã’’(i"Æ÷vW"‚ã’Ó¢ÆWB7‡Â7—ÂF—°¢–b†7Âã#‚’²6öç7B²Ò7òã#ƒ²7‡ÒÆW'†‡‚²"Â&6–å‚Â²“²7—ÒÆW'‡Æ–W"ç’²‚Â&6–å’Ò"Â²“²F—Ò²Ð¢VÇ6R–b†7ÂãR’²6öç7B²Ò†7Òã#‚’òã##²7‡ÒÆW'†&6–å‚Â‡‚²bÂ²“²7—ÒÆW'†&6–å’Ò"Â†Ö÷WF‚Â²“²F—Ò²Ð¢VÇ6R–b†7Âã’’²7‡Ò‡‚²c²7—Ò†Ö÷WFƒ²F—ÒÖF‚æÖ–âƒÂ†7ÒãR’òã"’¢ãc²Ð¢VÇ6R²6öç7B²Ò†7Òã’’òã²7‡Ò‡‚²c²7—ÒÆW'††Ö÷WF‚ÂÆ–W"ç’²bÂ²“²F—Òãb¢ƒÒ²“²Ð¢6öç7BG&–æ¶–ærÒ7ãÒãRbb7Âã“S°¢òòv&Ò6–æVÖF–2f–væWGFR²vöÆFVâvÆ÷r&—6–ærg&öÒF†R†W&òv†–ÆRG&–æ¶–æp¢–b†G&–æ¶–ær’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ævÆö&ÄÇ†Òãb²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò3’¢ãS°¢6öç7BvrÒ2æ7&VFU&F–Äw&F–VçB†‡‚ÂÆ–W"ç’²BÂBÂ‡‚ÂÆ–W"ç’²BÂCb“°¢vræFD6öÆ÷%7F÷ƒÂr6ffS†r“²vræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢2æf–ÆÅ7G–ÆRÒvs²2æ&Vv–åF‚‚“²2æ&2†‡‚ÂÆ–W"ç’²BÂCbÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢–b†6†æ6RƒãR’’FE'B†‡‚²&æB‚ÓÂ’ÂÆ–W"ç’²&æBƒÂ#’Â&æB‚Ó"Â"’Â&æB‚ÓCÂÓ"’ÂãbÂr6ffS†rÂ"ÂÓ3ÂG'VR“°¢Ð¢òò7G&VÒöbÆ–v‡Bg&öÒ&6–âFò7Wv†–ÆRF—–æröf–ÆÆ–æp¢–b†7Âã2’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#3"ÃcÃãb’s°¢2æÆ–æUv–GF‚Ò#²2æ&Vv–åF‚‚“²2æÖ÷fUFò†&6–å‚Â&6–å’“²2æÆ–æUFò†7‡Â7—“²2ç7G&ö¶R‚“²2ç&W7F÷&R‚“°¢Ð¢òòF†R6†Æ–6R†vö&ÆWB’v—F‚vÆ÷v–ærVÆ—†— ¢2ç6fR‚“²2çG&ç6ÆFR†7‡Â7—“²2ç&÷FFR‡F—“°¢2æf–ÆÅ7G–ÆRÒr66#Fs²òòvöÆB7FVÒö&6P¢2æf–ÆÅ&V7B‚ÓãRÂ"Â2Âb“²2æf–ÆÅ&V7B‚ÓBÂ‚Â‚Â"“°¢6öç7B7WrÒ2æ7&VFTÆ–æV$w&F–VçBƒÂÓRÂÂ2“°¢7WræFD6öÆ÷%7F÷ƒÂr6Sf3Sfbr“²7WræFD6öÆ÷%7F÷ƒÂr6ƒƒC&Rr“°¢2æf–ÆÅ7G–ÆRÒ7Ws°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓRÂÓR“²2æÆ–æUFòƒRÂÓR“²2æÆ–æUFòƒ2ãRÂ2“²2æÆ–æUFò‚Ó2ãRÂ2“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òòVÆ—†—"7W&f6RvÆ÷p¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2æf–ÆÅ7G–ÆRÒr6ffc63s²2ç6†F÷t6öÆ÷"Òr6ffS†s²2ç6†F÷t&ÇW"Òƒ°¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒÂÓBãRÂBã"ÂãbÂÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢2ç&W7F÷&R‚“°¢òòvöÆFVâG&÷ÆWG2v†–ÆRG&–æ¶–æp¢–b†G&–æ¶–ærbb6†æ6Rƒã#R’’FE'B†7‡²&æB‚Ó"Â"’Â7—ÒBÂ&æB‚ÓbÂb’Â&æBƒÂC’ÂãBÂr6ffS†rÂãbÂ#ÂG'VR“°¢Ð¢–b‚†W&ò’°¢òòg&öçBvÆ726æ÷’(	B6VÆ–ærF†R&ö&÷B–ç6–FRF†R67VÆP¢6öç7BE’Ò&2çöEF÷²bÂD‚Ò&2çöD‚Òc°¢6öç7B6rÒ2æ7&VFTÆ–æV$w&F–VçB‡&2ç‚Ò‚ÂÂ&2ç‚²‚Â“°¢6ræFD6öÆ÷%7F÷ƒÂw&v&ƒ“Ã#CÃ#SRÂr²ƒãR¢G’²r’r“°¢6ræFD6öÆ÷%7F÷ƒãCRÂw&v&ƒ“Ã#CÃ#SRÂr²ƒãb¢G’²r’r“°¢6ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#Ã#Ã#3Âr²ƒãR¢G’²r’r“°¢2æf–ÆÅ7G–ÆRÒ6s²'"†2Â&2ç‚Ò‚ÂE’Â3bÂD‚Â"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÂr²ƒã#‚¢G’²r’s²2æÆ–æUv–GF‚Ò3²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡&2ç‚Ò’ÂE’²‚“²2æÆ–æUFò‡&2ç‚Ò2ÂE’²D‚Ò"“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ“RÃSÃƒÂr²ƒãR¢G’²r’s²2æÆ–æUv–GF‚Ò#°¢'"†2Â&2ç‚Ò‚ÂE’Â3bÂD‚Â"“²2ç7G&ö¶R‚“°¢Ð¢Ð¢òòD…TäDU$dÄÂ(	B&öÇBg&öÒöÇ–×W2FV&–ærF÷vâ÷WBöbF†R6·¢–b„ræ&öÇBbbræ&öÇBçBâ’°¢6öç7B'BÒræ&öÇBÂ²Ò'BçBò'BçC°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢òò–ÆÆ"öbÆ–v‡Bv†W&R—BÆæG0¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçB†'Bç‚Â'Bç’ÒSCÂ'Bç‚Â'Bç’“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#CbÃ“"Ã’r“°¢ræFD6öÆ÷%7F÷ƒãrÂw&v&ƒ#SRÃ##RÃCÂr²ƒã‚¢²’²r’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#SRÃ#SRÂr²ƒãB¢²’²r’r“°¢2æf–ÆÅ7G–ÆRÒs²2æf–ÆÅ&V7B†'Bç‚Ò3BÂ'Bç’ÒSCÂc‚ÂSC“°¢òòF†R¦vvVB&öÇB—G6VÆbÂ&VG&vâV6‚g&ÖR6ò—B7&6¶ÆW0¢f÷"†ÆWB72Ò²72Â#²72²²’°¢2ç7G&ö¶U7G–ÆRÒ72òr6fffffbr¢r6ffCsfs°¢2æÆ–æUv–GF‚Ò72ò2¢ƒ²2æÆ–æT6Òw&÷VæBs²2æÆ–æT¦ö–âÒw&÷VæBs°¢2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Ò72ò¢#c°¢2ævÆö&ÄÇ†ÒÖF‚æÖ–âƒÂ²¢ãb“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†'Bç‚²&æB‚Ó‚Â‚’Â'Bç’ÒSC“°¢f÷"†ÆWB7’Ò'Bç’ÒCc²7’Â'Bç“²7’³Òc’2æÆ–æUFò†'Bç‚²&æB‚Ó#"Â#"’Â7’“°¢2æÆ–æUFò†'Bç‚Â'Bç’“²2ç7G&ö¶R‚“°¢Ð¢2ç6†F÷t&ÇW"Ò°¢òòw&÷VæB'W'7@¢2ævÆö&ÄÇ†Ò³°¢6öç7B&s"Ò2æ7&VFU&F–Äw&F–VçB†'Bç‚Â'Bç’Â"Â'Bç‚Â'Bç’Âc¢ƒãBÒ²’“°¢&s"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#SRÃ#SRÃã’’r“²&s"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#ÃƒÃ’r“°¢2æf–ÆÅ7G–ÆRÒ&s#²2æ&Vv–åF‚‚“²2æ&2†'Bç‚Â'Bç’Âc¢ƒãBÒ²’ÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢–b‚ræ'E&ö&R’–ædW–TG&r†2“²òòF†R–æfV7F–öâw2W–W2æBF†R6Öö¶RF†W’ÆVfP¢G&u'G2†2“°¢òòWfW'’†÷7F–ÆR&öG’Â2WF†÷&VBÂ&Vf÷&RF†R&ööÒÆ–v‡G2—B†§2öföW&VBæ§2dôUõ”r¢–b‡G—VöbföU–u6æÓÓÒvgVæ7F–öâr’föU–u6æ†2“°¢G&tÆ–v‡G2…“°¢òòF†R6†FW"Æ–W"G&w2F†R&–æw2ÂF†R&ö"vfW2æBWfW'’g‚‚’&V6÷&@¢òò†W&S²v—F‚æòuRF†R6çf2&–æw2G&r2F†W’Çv—2F–B†§2ög†vÂæ§2¢–b‚ræ'E&ö&R’²–b‡G—Vöbg†vÄöâÓÓÒvgVæ7F–öârbbg†vÄöâ‚’’g†vÄG&r†2“²VÇ6R–b„rç&–æw2æÆVæwF‚’G&u&–æw2†2“²Ð¢G&u6VÇ2…“°¢2ç&W7F÷&R‚“°¢òòD„RäT"ÄDR•2ôdbTåD”Â•B•2$RÔd•$TBÂæBF†R&V6öâ—2Ö—7F¶R–à¢òò×’÷vâ'&–Vc¢—B6¶VBf÷"äT"Ô$Ä4²6–Æ†÷VWGFRöâ$Ä4²f–VÆBÂæ@¢òòF†VâF†R¶W–W"7WB—B'’ÇVÖ–ææ6RâæV"Ö&Æ6²7V&¦V7Böâ&Æ6²w&÷Væ@¢òò6ææ÷B&RÇVÖ–ææ6RÖ¶W–VB(	B7V&¦V7BæBf–VÆB&RF†R6ÖRfÇVRâÖV7W&V@¢òòöâf÷&Uöçæs¢F†R6÷W&6R—2R÷VRBÖVâÇVÖ–ææ6RRÂæBgFW ¢òò¶W––æröæÇ’‚ã‚R7W'f—fVBBÖVâÇVÖ–ææ6R#2ã‚Âöbv†–6‚CRã‚R—0¢òò&ÇV—6‚âF†R¶W–W"FVÆWFVBF†R&öG’æB¶WBF†R–æF–6F÷"Æ–v‡G2âF†B—0¢òòF†RfÆöF–ær&ÇVRF†R÷væW"6¶VB&÷WB(	Bf÷&Vw&÷VæBÆ–W"&VGV6VBFò—G0¢òò÷vâÆ–v‡B×—2à¢òò&RÖf—&VBöât„•DRf–VÆB6òæV"Ö&Æ6²6–Æ†÷VWGFR6â7GVÆÇ’&R7W@¢òòg&öÒ—C¢#’ÓSRöbV6‚ÆFRæ÷r7W'f—fW2F†R¶W’BÖVâÇVÖ–ææ6P¢òò"ãRÓBãrÂv–ç7B‚ã‚RBÇVÖ–ææ6R#2ã‚&Vf÷&RÂöbv†–6‚æV&Ç’†Æbv0¢òòF†R&ÇVR—2à¢òòäõB”äDôõ%2âf÷&UöçvV'—2Gvò–7GW&W2–âöæRf–ÆS¢&Æ6²4•E’4µ”Ä”äP¢òò7&÷72—G2WW"†ÆbæBF†R'V&&ÆRÖæB×—W2f÷&Vw&÷VæB7&÷72—G2Æ÷vW"à¢òòG&vâBãb&ÆÆ‚—BÆæG2–âg&öçBöbWfW'—F†–ær(	BæB–âF†RG&FW"w0¢òòFVâF†BWB&÷röbF÷vW"6–Æ†÷VWGFW27&÷72F†R–ç6–FRöbv÷&·6†÷à¢òòF†R÷væW"G&WrÆ–æR&÷VæBF†VÒæB6¶VBv†BF†Rö–çBöbF†VÒv2âF†W&P¢òò—2æöæS¢F†W’&Râ÷WFFö÷"6·–Æ–æRÂ–æFö÷'2à¢òð¢òòF†—2—2F†R6ÖR'VÆ–ærF†R6V–Æ–ærÇ&VG’föÆÆ÷w2GvVçG’Æ–æW2W(	BF†P¢òò¶–ævFöÒw2vçG'’&ööb—26¶—VB–â&ööÒF†B†2—G2÷vâ&gFW'2–çFV@¢òò–âÂ&V6W6R'F†R&6¶w&÷VæBFöW2æ÷B&ÆVæBv—F‚F†R—FV×2–â—B"âF†Bæ÷FP¢òò6ÆÇ2—G6VÆb„ÄböbF†R&ö&ÆVÒâF†—2—2F†R÷F†W"†Æc¢&ööÒF†B—2¢òò–çF–æröbâVæ6Æ÷6VB76R†2æòf"6—G’æBæòæV"'V&&ÆRÂæB&÷F€¢òòöb—G2ÆæW2&VÆöærFòF†Rv÷&ÆB÷WG6–FR—Bà¢–b‚„rç&ööÔFVbbbrç&ööÔFVbæ–æFö÷"’’G&tFWF…ÆæR‚vf÷&Rr“°¢òòD„R$ÄôôÒ%Tå2ôä4RÂäB•B%Tå2„U$R(	BöâF†Rv÷&ÆBÂ&Vf÷&RF†Rw&FRæ@¢òò&Vf÷&RF†R66W76–&–Æ—G’Æ–gBà¢òð¢òò—BW6VBFò'VâGv–6S¢F†—26ÆÂÂæB6V6öæBöæRBF†RVæBöbÆ–v‡E72À¢òòv†–6‚—2–çfö¶VBeDU"G&u67&VVäÆ–gBâF†B6V6öæB72—2v‡’Æ×ÖÆ—@¢òò&ööÒ6÷VÆBGW&â–çFòv6‚–÷R6ææ÷B6VRF‡&÷Vv‚âÇ”&ÆööÒ—6öÆFW0¢òòVÖ—GFW'2'’5T$”ärF†Rg&ÖR(	B†–v†Æ–v‡BBã’7W'f—fW22ãƒÂ¢òòÖ–BBã26öÆÆ6W2Fòã’(	BæBF†BöæÇ’v÷&·2v†–ÆRF†Rg&ÖR7F–ÆÀ¢òò†2&VÂF&·2–â—BâG&u67&VVäÆ–gB—2ff–æRæBFVÆ–&W&FVÇ’FW7G&÷—0¢òòF†VÓ¢÷WBÒCb²ãƒ"§&rBF†RFVfVÇB6WGF–ærâ7V&–ærg&ÖRv—F‚æð¢òò&Æ6²ÆVgB&V¦V7G2æ÷F†–ærÂ6òF†R6V6öæB72v2FF–ær&ÇW'&VB6÷’ö`¢òòF†Rv†öÆR&ööÒ&6²÷fW"—G6VÆbÂv&ÖW7Bv†W&RF†R&ööÒv2v&ÖW7Bà¢òð¢òò—BÇ6òW‡Æ–ç2F†RF–Ö–ærF†R÷væW"&W÷'FVB(	BF†RvÆ&R&vöW2v’f÷"¢òò6V6öæBv†VâF†R6†÷¶VWW"vWG2g&VVBÂF†Vâ6öÖW2&6²"âç46†&vR6WG0¢òòræfÆ6ƒ²F†Rv†—FRfÆ6‚&—6W2F†Rg&ÖRw2ÖVã²Æ–gE&ö&R&VG2F†BÖVà¢òòGv–6R6V6öæBæBG&÷2Ä”eEô²Âv†–6‚vV¶Vç2F†RÆ–gBæBv—F‚—BF†P¢òò6V6öæB&ÆööÓ²F†RfÆ6‚FV6—2ÂF†R&ööÒ—2F&²v–âÂÄ”eEô²6Æ–Ö'2æ@¢òòF†RvÆ&R&WGW&ç2â67&VVâ×76RÖV7W&VÖVçBv2fVVF–ær72F†@¢òò6†ævVBv†B—BÖV7W&VBà¢òð¢òò&–6„²—2F†RVÆ—G’F–ÂF†R6V6öæB6ÆÂv26''––ærÂ6ò—BÖ÷fW2†W&P¢òò&F†W"F†â&V–ærÆ÷7Bv—F‚—Bà¢v÷&ÆDöå67&VVâ†2Â‚’ÓâÇ”&ÆööÒ‡G—Vöb&–6„²ÓÓÒvçVÖ&W"rò&–6„²¢’“°¢òòÒÒÒÒ6–æVÖF–2w&FS¢¦öæR×F–çFVBÆ–v‡Bv6‚²f–væWGFR‡F†R&W‡Vç6—fR"Æöö²’ÒÒÒÐ¢v÷&ÆDöå67&VVâ†2Â‚’Óâ°¢6öç7B"ÒÅ´rç&ööÔFVbç¦öæUÓ°¢2ç6fR‚“°¢òòv&Òö6ööÂÆ–v‡Bv6‚VÆÆVBg&öÒF†R¦öæRw2÷vâvÆ÷r6öÆ÷W ¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒv÷fW&Æ’s°¢2ævÆö&ÄÇ†ÒãC°¢6öç7Bv6‚Ò2æ7&VFTÆ–æV$w&F–VçBƒÂÂÂSC“°¢v6‚æFD6öÆ÷%7F÷ƒÂ"ævÆ÷r“²v6‚æFD6öÆ÷%7F÷ƒãSRÂw&v&ƒ#‚Ã#‚Ã#‚Ã’r“²v6‚æFD6öÆ÷%7F÷ƒÂ"æF&²“°¢2æf–ÆÅ7G–ÆRÒv6ƒ²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢òòf–væWGFR(	BF&¶Vç2F†Rg&ÖRVFvW26òF†R7F–öâ&VG22Æ—@¢2ç6fR‚“°¢6öç7Bf–rÒ2æ7&VFU&F–Äw&F–VçBƒCƒÂ#sÂ#ÂCƒÂ#sÂc#“°¢f–ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢f–ræFD6öÆ÷%7F÷ƒãcRÂw&v&ƒÃÃÃã‚’r“°¢f–ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃãSR’r“°¢2æf–ÆÅ7G–ÆRÒf–s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢Ò“°¢òòââææBF†RÖ6†–æW2vWB&6²F†R&öF–W2F†RÆ–v‡B72v2v—fVã¢Æ—BÀ¢òò&ÆööÖVBÂv6†VBÆ–öâ&VG226VR×F‡&÷Vv‚öæR†§2öföW&VBæ§2dôUõ”r¢òòF†RÆ×26†R7FæG2öâÂ6öÆ–BÂVæFW"F†R&öF–W2Æ–B&6²æW‡B†§2övÖRæ§2ÆEÆÔg&öçB¢–b‡G—VöbÆEÆÔg&öçBÓÓÒvgVæ7F–öâr’²2ç6fR‚“²2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“²ÆEÆÔg&öçB†2“²2ç&W7F÷&R‚“²Ð¢–b‡G—VöbföU–tÆ’ÓÓÒvgVæ7F–öâr’föU–tÆ’†2“°¢òòF†R6†&7FW"†W'6VÆbÂ÷7BÖw&FS¢gVÆÂ–vÖVçBÂæò&ÆööÒv6‚â†W"÷và¢òòVÖ—76—fR66VçG2‡f—6÷"Â¦WG2Â6Æw2’7F–ÆÂvÆ÷rf–F†V—"6†F÷t&ÇW"à¢òòââææBäõBv†–ÆR6†R—2vÆ¶–ær–çFòF†RvFW2âG&tvFUvÆ²G&w2†W ¢òòg&öÒ&V†–æBÂ–â67&VVâ76RÂ6‡&–æ¶–ærF÷v&BF†Rv²ÆVf–ærF†RÆ—fP¢òò&öG’öâ2vVÆÂWBGvòöb†W"öâ67&VVâBöæ6R(	BF†RöæRvö–ær–âÂæ@¢òòF†RöæR7FæF–ærv†W&R6†RÆVgBà¢òòââææB6†R—2G&vâ2†W'6VÆbF‡&÷Vv‚F†RÆ–vâ&VC¢F†RvÆ²FòF†P¢òòFö÷'v’—2F†R÷&F–æ'’&öG’vÆ¶–ærÂæBöæÇ’F†R&V6VFRF÷vâF†RFö÷'v¢òò—2F†R7V6–Â6†÷B‡6VRWFFTvFUvÆ²¢òòåTÄÄdäru24õdU"†§2öæf6÷fW"æ§2“¢F†R6ÇV×2†RvöW2–çFò7FæB&WGvVVâF†R&öF–W2æ@¢òò†W"ÂBgVÆÂ7G&VæwF‚Æ–¶R†W"(	Bö&¦V7G2–âF†Rf–v‡BÂæ÷B–çFVBF—7Fæ6P¢–b‡G—Vöbæd6÷fW$G&tg&öçBÓÓÒvgVæ7F–öâr’°¢2ç6fR‚“²2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“²æd6÷fW$G&tg&öçB†2“²2ç&W7F÷&R‚“°¢Ð¢òò„U"4ÄÄTBtôÄbòÅ„¢–â†W"÷vâÆ–W"Â–âg&öçBöbv†B—B&—FW2ÂæWfW"VæFW"F†Rw&FP¢–b„rç6µvöÆbbbG—VöbG&u6µvöÆbÓÓÒvgVæ7F–öâr’°¢2ç6fR‚“²2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“²G&u6µvöÆb†2“²2ç&W7F÷&R‚“°¢Ð¢–b‡Æ–W"bbrç&V6†&vRbb„rævFUvÆ²bbrævFUvÆ²æÆ–vâãÒ’’°¢2ç6fR‚“°¢òòD„R’Ôe$ÔRdÄ”4´U"D”Õ2„U"Â•BDôU2äõBDTÄUDR„U"à¢òð¢òòF†R÷væW#¢'F†R6†&7FW"&WGG’×V6‚F—6V'2v†Vâ—B†—G2â—B6†÷w0¢òò'F–ÂöbG&ç7&VçB–ÖvRâ"†Rv2†÷Föw&†–ær&WGW&æ(	B–ç6–FP¢òòÆ–W"æG&rÂöâÇFW&æFRg&ÖW2B‚‡¢Âf÷"F†Rv†öÆR–çgVÆæW&&–Æ—G¢òòv–æF÷rÂ6†Rv2æ÷BG&vâBÄÂâ†ÆböbWfW'’†—Bw2gFW&ÖF‚†Bæð¢òò6†&7FW"öâ67&VVâÂæB7F–ÆÂ6Vv‡B–âF†B†Æb6†÷w2F†R&ööÒv†W&P¢òò6†R6†÷VÆB&Rà¢òð¢òòfÆ–6¶W"—2ÖVçBFò6’'–÷R6ææ÷B&R‡W'B&–v‡Bæ÷r"ÂæB—B6—0¢òòF†BW&fV7FÇ’vVÆÂB&VGV6VB÷6—G’âFVÆWF–ærF†R&öG’—2v÷'6RF†à¢òò6––æræ÷F†–æs¢F†RÖöÖVçG2§W7BgFW"†—B&RW†7FÇ’F†RöæW2v†W&P¢òòF†RÆ–W"—2FV6–F–ærv†W&RFòvòÂæBæö&öG’FV6–FW2F†B&÷WB¢òò6†&7FW"F†W’6ææ÷B6VRâãB7F–ÆÂ&VG2VæÖ—7F¶&Ç’2&Æ–æ¶–ærà¢òð¢òò—BÆ—fW2„U$R&F†W"F†â–âG&r‚’&V6W6RF†—26fR÷&W7F÷&R—"—0¢òò&Ææ6VB'’6öç7G'V7F–öâ(	BG&r‚’—2‡VæG&VG2öbÆ–æW2v—F‚—G2÷và¢òòæW7FVBG&ç6f÷&×2ÂæBâÇ†6WB–ç6–FR—B†2æò6–ævÆR6fRÆ6P¢òòFò&RWB&6²à¢–b‡Æ–W"æ•BâbbÖF‚æfÆö÷"‡Æ–W"æ•B¢‚’R"ÓÓÒ’2ævÆö&ÄÇ†ÒãC°¢2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“°¢òò†–âÔ•$T¤rw2¦w26†R—2G&vâ'’†–ÒÂVæFW"†—2FVWFƒ¢§2öÖ—&V¦ræ§2Ö¤†öÆG4†W"¢–b‚‡G—VöbG&u&F6†WE&VÆV6T†W&óÓÓÒvgVæ7F–öârbfG&u&F6†WE&VÆV6T†W&ò†2’’bb‡G—VöbÖ¤†öÆG4†W#ÓÓÒvgVæ7F–öârbfÖ¤†öÆG4†W"‚’’—Æ–W"æG&r†2“°¢–b‡G—VöbG&uW&–f–6F–öåv÷&ÆBÓÓÒvgVæ7F–öâr’G&uW&–f–6F–öåv÷&ÆB†2“°¢2ævÆö&ÄÇ†Ò°¢–b‡G—VöbG&t†W&ô†—DfÆ6‚ÓÓÒvgVæ7F–öâr’G&t†W&ô†—DfÆ6‚†2ÂÆ–W"“²òò7G'V6³¢†W"&öG’Æ–v‡G2†§2ö6öÖ&B×7FG2æ§2¢–b‡G—VöbG&u6Æ6„Æ–W"ÓÓÒvgVæ7F–öâr’G&u6Æ6„Æ–W"†2ÂÆ–W"“²òò†W"7WG2ÂöâF†V—"÷vâÆ–W"Âv—F‚F†V—"vÆ÷p¢–b‡G—VöbG&tvÆ–FT¦WG2ÓÓÒvgVæ7F–öâr’G&tvÆ–FT¦WG2†2ÂÆ–W"“²òòF†R†÷fW"¦WG2†§2övÆ–FRæ§2¢–b‡G—VöbG&tF—§§’ÓÓÒvgVæ7F–öâr’G&tF—§§’†2ÂÆ–W"“²òò7F'2&÷VæB†W"†V@¢–b‡G—VöbG&u''”g‚ÓÓÒvgVæ7F–öâr’G&u''”g‚†2ÂÆ–W"“²òòF†R6Æ6‚æBF†R6÷VçFW"w27&÷72Ö7W@¢–b‡G—VöbG&t†—E6†W2ÓÓÒvgVæ7F–öâr’G&t†—E6†W2†2“²òòF†Rf÷&vRw24„U2÷fW&Æ’†§2ö†—G6†Ræ§2¢2ç&W7F÷&R‚“°¢Ð¢òòD„RtDU"vöW2÷fW"WfW'—F†–ær7FæF–ær–â—B†§2ö6öæGV—G2×&öBæ§2“¢¢òò&öG’&VÆ÷rF†RÆ–æR—2VæFW"F†R7W&f6RÂv†–6‚—2v†BÖ¶W2—BvFW ¢–b‡G—Vöb³$G&tg&öçBÓÓÒvgVæ7F–öâr’°¢2ç6fR‚“²2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“²³$G&tg&öçB†2“²–b‡G—Vöb7tG&tg&öçBÓÓÒvgVæ7F–öâr’7tG&tg&öçB†2“²2ç&W7F÷&R‚“°¢Ð¢òòââææBF†RVFvRöbF†Rv÷&ÆBõdU"†W"Â6òF†RÆ7BfWr—†VÇ2öb†W"fVW@¢òò72&V†–æB—Bâ6VRF†Rg&–ævR&Æö6²&÷fS¢F†—2G&r÷&FW"—2F†RVffV7Bà¢2ç6fR‚“°¢2çG&ç6ÆFR‚ÔÖF‚ç&÷VæB†6Õ5‚‚’’ÂÔÖF‚ç&÷VæB†6Õ5’‚’’“°¢G&tg&–ævR‚“°¢2ç&W7F÷&R‚“°¢òòD„R45$TTâÄ”eBÂöâF†Rtõ$ÄBöæÇ’(	BgFW"F†R&ööÒÂF†R67BæBF†P¢òòg&–ævRÂæB&Vf÷&RF†R…TBæBF†Rf–Æ×2âF†R…TB—2Ç&VG’ÆVv–&ÆRæ@¢òò—G2F&²æVÇ2&Rv†BÖ¶RF†RFW‡BöâF†VÒ&VF&ÆS²67&VVæ–ærF†÷6P¢òòWv÷VÆBv6‚F†R–çFW&f6RFòf—‚F†Rv÷&ÆBà¢v÷&ÆDöå67&VVâ†2ÂG&u67&VVäÆ–gB“°¢òòD„RD$²ÂæB—BvöW2eDU"F†RÆ–gBöâW'÷6Rà¢òð¢òòG&u67&VVäÆ–gB—2â66W76–&–Æ—G’fÆö÷#¢w67&VVârv—F‚w&W’CbBF†P¢òòFVfVÇB6WGF–ærÂv†–6‚—2ff–æR(	B÷WBÒCb²ãƒ"§&râ'Vâ&Vf÷&R—BÂF†P¢òò6fRF&²v2ÖV7W&&Ç’Fö–ær—G2¦ö"æBf—7VÆÇ’Fö–ærÆÖ÷7Bæ÷F†–æs ¢òòF6‚öb&ö6²vVçBg&öÒ&r3"Fò&r2ã’ÂSrR7WBÂæBF†RÆ–W ¢òò6rs"ÓâSrâWfW'’6öçG&7B–âF&²&ööÒ—26ö×&W76VB–çFòF†RF÷ ¢òòf–gF‚öbF†R&ævR'’6öç7FçBFFVBFò—Bà¢òð¢òò6ö×Vç6F–ær'’6†÷WF–ær(	B'&–v‡FW"FF—F—fR72(	Bv2v÷'6S¢FF—F—fP¢òòÆ–v‡B÷fW"F&²&ö6²v—F‚æ÷F†–ærFò6F6‚—B—2förÂæBF†R6V6öæ@¢òòGFV×BGW&æVBF‡&VRÆ×2–çFòF‡&VRÖ–Æ·’&Æö'2v—F‚æò&ö6²–âF†VÒà¢òð¢òò6òF†RÆ–gBvöW2d•%5BæBF†RF&²6†W2v†B—BÆVfW2âF†R6Æ–FW ¢òò7F–ÆÂFöW2—G2¦ö#¢&—6–ær—B&—6W2F†RÆ—B&ö6²ƒs"Óâ“’æBÆ–gG0¢òòF†RVæÆ—BfÆö÷"v—F‚—Bƒã#böb&–vvW"çVÖ&W"’Âv†–6‚—2W†7FÇ’v†B¢òò'&–v‡FæW726öçG&öÂ6†÷VÆBFò–â6fR(	B'&–v‡FVâv†B6†R6â6VRÂæ÷@¢òòW&6RF†RF–ffW&Væ6R&WGvVVâ6VVâæBVç6VVâà¢G&t6fTF&²‚“°¢òòD„R”Õ5BÂ2tÔRDôU2•B†÷væW"Â##bÓÓ#RÂöbF†RöÆBöæS¢$2vÖW"ÂFò–÷RF†–æ°¢òòF†—2—2&÷W"VffV7Cò—BÆöö·2Ö÷&RÆ–¶R6öÖ–2VffV7BF†ââ7GVÂvÖRVffV7BâF†W6P¢òò7G&–v‡BÆ–æW2Æöö·2Æ–¶R6öÖ–ærg&öÒ6öÖ–2"’â—Bv2Öæv–×7Bg&ÖR(	BF†R67&VVà¢òòv6†VBv†—FRæB&Æ6²7F–öâÆ–æW2'W'7Bg&öÒF†R†—B(	Bv†–6‚&Ææ¶VBF†Rf–v‡BBF†RöæP¢òòÖöÖVçB6†RæVVFVBFò6VR—Bâ†—B—2æ÷r6'&–VB'’v†BvÖW2W6S¢F†R†—B×7F÷ÂF†R6†¶P¢òòæBF†R7&·2—G26ÆÆW"Ç&VG’f—&W2ÂæB†W&RöæÇ’'&–VbF&¶Væ–ærF†B6Æ÷6W2–âg&öÐ¢òòF†RVFvW2öbF†R67&VVâF÷v&BF†R&Æ÷r‡&VBv†Vâ—B—2„U"F†B—2‡W'B’âF†RÖ–FFÆRöbF†P¢òò67&VVâÂv†W&RF†Rf–v‡B—2Â—2æWfW"6÷fW&VBâæBæòÆ–æW27&÷72F†R67&VVâv†–ÆR6†RF6†W3 ¢òò†W"F6‚ÆVfW2—G2v†÷7B†§2öVçF—F–W2æ§2’Âv†–6‚—2F†RvÖRw2÷vâv’öb6†÷v–ær7VVBà¢–b„ræ–×7Bbbræ–×7BçBâ’°¢6öç7B²Òræ–×7BçBòræ–×7BçC°¢6öç7B7‚Òræ–×7Bç‚Ò6Òç‚Â7’Òræ–×7Bç’Ò6Òç“°¢6öç7Bw"Ò2æ7&VFU&F–Äw&F–VçB‡7‚Â7’Â3Â7‚Â7’ÂSc“°¢6öç7B6öÂÒræ–×7Bæ‡W'Bòs“bÃÃ"r¢sÃÃs°¢w"æFD6öÆ÷%7F÷ƒÂw&v&‚r²6öÂ²rÃ’r“°¢w"æFD6öÆ÷%7F÷ƒãCRÂw&v&‚r²6öÂ²rÂr²ƒã2¢²’çFôf—†VBƒ2’²r’r“°¢w"æFD6öÆ÷%7F÷ƒÂw&v&‚r²6öÂ²rÂr²ƒãs‚¢²’çFôf—†VBƒ2’²r’r“°¢2æf–ÆÅ7G–ÆRÒw#²2æf–ÆÅ&V7B…ubç‚Âubç’ÂubçrÂubæ‚“°¢Ð¢v÷&ÆDöå67&VVâ†2Â‚’Óâ°¢–b‚„ræ–6UBÇÂ’â’°¢òò4ôôÄåBe$TU¤S¢&ÇVRÖ—7B†æw2–âF†R&ööÒv†–ÆRF†RfÆö÷"—2vÆ70¢6öç7B²ÒÖF‚æÖ–âƒÂræ–6UBòã"’¢ÖF‚æÖ–âƒÂƒrãRÒræ–6UB’¢"²“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#Ã#Ã#SRÂr²ƒã¢²’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç6fR‚“²2ævÆö&ÄÇ†Òã#"¢³²2æf–ÆÅ7G–ÆRÒr66fVVfbs°¢f÷"†ÆWB’Ò²’Âƒ²’²²’°¢6öç7B×‚Ò†’¢3r²W&f÷&Öæ6Rææ÷r‚’¢ã"¢ƒ²’¢ã2’’RcÒS°¢6öç7B×’Ò3ƒ²ÖF‚ç6–â†’¢"ãB²W&f÷&Öæ6Rææ÷r‚’¢ãR’¢c°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†×‚Â×’Â“ÂbÂÂÂr“²2æf–ÆÂ‚“°¢Ð¢2ç&W7F÷&R‚“°¢Ð¢–b‚„ræÆ÷tw&eBÇÂ’âãR’°¢òòåTÄÂu$d•E“¢F†Rv†öÆRg&ÖR'&VF†W2f–çBf—'W2W'ÆP¢2æf–ÆÅ7G–ÆRÒw&v&ƒSÃ“Ã#SRÂr²ÖF‚æÖ–âƒã"ÂræÆ÷tw&eB¢ã’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢Ð¢–b‚„rç&WeBÇÂ’â’°¢òòÔõD„U"u24ôäs¢F†Rv÷&ÆB'Vç2&VBæBÖ—'&÷&VB–çWG2(	BÆVâ–çFò—@¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#3ÃSrÃsÂr²ÖF‚æÖ–âƒãbÂrç&WeB¢ã’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢Ð¢Ò“°¢–b‚„ræF&µBÇÂ’âbbrç7FFRÓÓÒuÄ’r’°¢òòDõDÂåTÄÃ¢F†R&VæÆ–v‡G2F–Râ–÷R6VR–÷W'6VÆbÂ†W"vöÆFVâ6÷&RÀ¢òòæB(	Bv†–ÆRF†R6öær&–æw2(	B†W"v†öÆR6†Rà¢6öç7BF²ÒÖF‚æÖ–âƒÂræF&µB¢2“°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃBÃÂr²ƒã“"¢F²¢‚„rç&WfVÅBÇÂ’âòãCR¢’’²r’s°¢2æ&Vv–åF‚‚“²2ç&V7B…ubç‚Âubç’ÂubçrÂubæ‚“°¢6öç7B‡2ÒÆ–W"ç‚²Æ–W"çrò"Ò6Òç‚Â—2ÒÆ–W"ç’²Æ–W"æ‚ò"Ò6Òç“°¢2æ&2‡‡2Â—2Âc‚ÂÂrÂG'VR“°¢–b„ræ&÷72bbræ&÷72æFVB’°¢6öç7B'‚Òræ&÷72æ7‚‚’Ò6Òç‚Â'’Òræ&÷72æ7’‚’Ò6Òç“°¢2æ&2†'‚Â'’Â„rç&WfVÅBÇÂ’âòS¢#bÂÂrÂG'VR“°¢Ð¢2æf–ÆÂ‚vWfVæöFBr“°¢2ç&W7F÷&R‚“°¢Ð¢òòââææBv†BfÆÇ2öfb—BÂ–âe$ôåBöbWfW'—F†–æs¢G&—–÷RvF6‚70¢òò&V†–æBF†R6B—266VæW'’ÂöæRF†B76W2–âg&öçBöb†W"—2&ööÒà¢òòââææBæV—F†W"FöW2—G2vVF†W"âF†RÖVF÷w2G&—6öæFVç6F–öâöfbF†V— ¢òò&ööc²–æFö÷'2F†BWB6öÆB&ÇVRG&÷ÆWG2F‡&÷Vv‚Æ×Æ—Bv÷&·6†÷Âf—fP¢òò&ÇW'&VBG&w2g&ÖRöbâVffV7BF†B&VÆöæw2FòÆ6R6†R—2æ÷B–âà¢–b‚‡G—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚’’bb„rç&ööÔFVbbbrç&ööÔFVbæ–æFö÷"’¢G&t6V–ÅvVF†W"„rç&ööÔFVbç¦öæR“°¢òòD„R$DtR$TÄôäu2”âD„RtÔRDôòâ—Bv2öæÇ’WfW"G&vâ÷fW"F†R÷Væ–æp¢òòf–ÆÒÂ6òÆ–W"v†÷6RVF–òæWfW"VæÆö6¶VB(	Bç–öæRöâ6öçG&öÆÆW"(	@¢òò&V6†VBF†RvÖRæBf÷VæB—B6–ÆVçBÂv—F‚æ÷F†–æröâ67&VVâW‡Æ–æ–æp¢òòv‡’÷"v†BFòFòâ—BG&w2—G6VÆböæÇ’v†–ÆR6÷VæB—27GVÆÇ’Æö6¶VBà ¢v÷&ÆDöå67&VVâ†2Â‚’Óâ°¢Æ–v‡E72…“°¢–b„ræfÆ6‚â’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÂr²„ræfÆ6‚¢ã3"’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢Ð¢66ä÷fW&Æ’‚“°¢Ò“°¢G&t†¦&E&W67VR‚“²òòF†Rv’&6²g&öÒ†¦&B—27WBÂ6†÷vâ††¦&E&W67VR¢G&udÆ–æ´fFR‚“²òò§W7B7&÷76VB6VÖÆW726VÓ¢F†R&ööÒ6†RÆVgBÂV6–ær÷WB†f–æ—6†VBg&ÖR÷fW"f–æ—6†VBg&ÖR¢v÷&ÆEf–WtVæB†2“°¢–b‡G—Vöb&W6VçEv÷&ÆBÓÓÒvgVæ7F–öâr’&W6VçEv÷&ÆB‚“°§Ð¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòD„RÄ”t…B”âD„R$ôôÒà¢òð¢òòWfW'’6†&7FW"–âF†—2vÖR6'&–W2—G2÷vâÆ–v‡F–ærÂ&¶VB–âv†Vâ—Bv0¢òòG&vâ÷"&VæFW&VBÂæBæöæRöb—B¶æ÷w2v†W&R—B—27FæF–ærâ…¤BÓ“’—2Æ—@¢òò6ööÂv†—FR–âF†Rf÷VæG'’Âv†W&RWfW'—F†–ærVÇ6R–âg&ÖR—2Æ—B'’ÖöÇFVà¢òò—&öã²F†R&6†—fRw2Ö6†–æW2&RÆ—BF†R6ÖRv’F†W’vW&R–âF†RÖVF÷w2à¢òòF†B—2F†RÆ7BF†–ærÖ¶–ærF†VÒ&VB27FVBöçFòF†R66VæR&F†W"F†à¢òò7FæF–ær–â—B(	B&÷76W2†B†&BVFvW2Âv†–6‚—2f—†VBÂ'WBæ÷F†–ær†BF†P¢òò&ööÒw2Æ–v‡Böâ—Bà¢òð¢òòGvò76W2Â&÷F‚gVÆÂÖg&ÖRÂ6òF†R'VÆR—2F†R6ÖRf÷"WfW'’ö&¦V7Bæð¢òòÖGFW"†÷r—G2'Bv2ÖFS ¢òð¢òòt4‚×VÇF—Ç’–âF†R¶–ævFöÒw2÷vâ6öÆ÷W"Â7G&öævW"F÷v&BF†RfÆö÷ ¢òòæBv’g&öÒF†RÆ–v‡BÂ6òæWWG&Â7&—FR—2VÆÆVB–çFòF†P¢òò&ööÒw2ÆWGFRv—F†÷WBF÷V6†–ærF†R'BF†BÖFR—Bà¢òò$ÄôôÒ†–v†Æ–v‡G2&ÆVVBâF†Rg&ÖR—27V&VBv–ç7B—G6VÆbBV'FW ¢òò&W6öÇWF–öâ(	Bv†–6‚7'W6†W2F†RF&·2æBÆVfW2öæÇ’v†B—0¢òòvVçV–æVÇ’'&–v‡B(	B&ÇW'&VBÂæBFFVB&6²âæ÷rF†RÆf÷W"Â†W ¢òòf—6÷"æBF†R7'—7FÂ6V×27GVÆÇ’VÖ—B–ç7FVBöbÖW&VÇ’&V–æp¢òòÆ–v‡BÖ6öÆ÷W&VBà¢òð¢òò&÷F‚&RvFVBöâF†R6ÖRg&ÖR'VFvWB2F†R&6¶w&÷VæBw2FWF‚ÆFS¢¢òò&WGF–W"–7GW&R—2æWfW"F†R&V6öâF†RvÖR7F÷2fVVÆ–ærvööBà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¦6öç7B¤ôäUôÄ”t…BÒ°¢¢²v6ƒ¢³#Â“ÂsUÒÂ³¢ãbÂg&öÓ¢ã‚ÒÂòò67&ÖVF÷w2(	BFVBF–Æ–v‡@¢#¢²v6ƒ¢³ÂSÂ#ÒÂ³¢ã‚Âg&öÓ¢ãRÒÂòòFF6öæGV—G2(	B67&VVâÖ&ÇVP¢3¢²v6ƒ¢³#SRÂSÂsÒÂ³¢ã3Âg&öÓ¢ãC"ÒÂòòF†Rf÷VæG'’(	BÖöÇFVâ—&öà¢C¢²v6ƒ¢³CÂ“Â#3UÒÂ³¢ã#bÂg&öÓ¢ãRÒÂòòg&÷¦Vâ&6†—fW2(	B–6RÆ–v‡@¢S¢²v6ƒ¢³#3Â“ÂÒÂ³¢ã#‚Âg&öÓ¢ãRÒÂòòF†Rf—'W2æW7B(	B–æfV7F–öâ&V@¢ƒ¢²v6ƒ¢³#ÂCÂ#3UÒÂ³¢ã#BÂg&öÓ¢ãRÒÂòò7'—7FÂ66†R(	B&—6ÒvÆ÷p§Ó°¢òò%Eô$”$ÄR*s’ãD…$TRÕÄäRdÅTRÄræB*s’ãBD„REtòÔ4ôÄõU"45$•Bà¢òð¢òòGvò6ö×÷6—FW2÷fW"F†Rf"ÆæRöæÇ’ÂæB&WGvVVâF†VÒF†W’&RF†Rv†öÆP¢òòöbF†RW&–ÂW'7V7F—fRF†—2vÖRæWfW"†C ¢òð¢òòâDU4EU$DRâw&W’ÆFR–âw6GW&F–öârÖöFRVÆÇ2F†R&6¶w&÷VæBw0¢òò6‡&öÖF÷v&B—G2÷vâÇVÖ–ææ6RâF†—2—2F†R†ÆbF†BÖGFW'2Ö÷7B(	@¢òòFW7G2öw&ÖÖ"æ6§2ÖV7W&VBF†R&6¶w&÷VæB2Ôõ$R6GW&FVBF†âF†P¢òòÆ–&ÆRÆæR–âWfW'’&ööÒ6×ÆVBÂv†–6‚—2W†7FÇ’&6·v&G2Âæ@¢òò—2v‡’æ÷F†–ær–âF†R67B6÷VÆB÷v—F†÷WB÷'B‚’6†÷WF–ærà¢òò"âD$´Tâ²„¤Râ×VÇF—Ç’F÷v&BF†R¦öæRw26†F÷rÂF†VâF†–âfV–Âö`¢òòF†R¦öæRw2Æ–v‡BöâF÷âF†RfV–Â—2v†B7F÷2F†RF&¶VæVB&6¶w&÷Væ@¢òò&VF–ær2ÖW&VÇ’VæFW&W‡÷6VC¢†¦RÆ–gG2F†R&Æ6·22—B&VÖ÷fW0¢òò6öçG&7BÂv†–6‚—2v†BF—7Fæ6R7GVÆÇ’FöW2Fò–7GW&Rà¢òð¢òò—B—2FVÆ–&W&FVÇ’äõBöâF†R&–6„²'VFvWBâÆ–v‡E72—2ÇW‡W'’æBG&÷0¢òòf—'7C²F†—2—2F†Rg&ÖRw2FWF‚7G'V7GW&RÂæBg&ÖRF†BÆ÷6W2—BFöW0¢òòæ÷BÆöö²6†VW"Â—BÆöö·2fÆBâF†Bv2F†R*sf–æF–ær–âF†RFV&F÷vã ¢òòF†RöæRF†–ær†öÆF–ærF†R–7GW&RFövWF†W"v2F†Rf—'7BF†–ær7v—F6†VBöfbà¢òòÖVâÇVÖ–ææ6RæBÖVâ6GW&F–öâöbv†FWfW"—27W'&VçFÇ’öâF†R6çf2À¢òòâãV6‚âW6VBöæÇ’'’F†RÆæR&ö&R&÷fRæB'’FW7G2öw&ÖÖ"æ6§2à¢òò6ÖR7FF—7F–72÷fW"âöfg67&VVâÆ–W"Â–væ÷&–ær—G2G&ç7&VçB—†VÇ2(	@¢òòFW'&–â—2Ö÷7FÇ’†öÆW2ÂæB6÷VçF–ærF†VÒ2&Æ6²Ö¶W2ç’6öÆ–BÆöö²F–Òà¦gVæ7F–öâÆ–W%7FG2†7b’°¢6öç7B7‚Ò7bævWD6öçFW‡B‚s&Br“°¢6öç7B–ÒÒ7‚ævWD–ÖvTFFƒÂÂ7bçv–GF‚Â7bæ†V–v‡B’æFF°¢ÆWBÂÒÂ2ÒÂâÒ°¢f÷"†ÆWB’Ò²’Â7bæ†V–v‡C²’³Ò2’°¢f÷"†ÆWB‚Ò²‚Â7bçv–GFƒ²‚³Ò2’°¢6öç7B’Ò‚‡’¢7bçv–GF‚²‚’ÃÂ"“°¢–b†–Õ¶’²5ÒÂc’6öçF–çVS°¢6öç7B"Ò–Õ¶•ÒÂrÒ–Õ¶’²ÒÂ"Ò–Õ¶’²%Ó°¢Â³Òƒã##b¢"²ãsS"¢r²ãs#"¢"’ò"ãSS°¢6öç7B×‚ÒÖF‚æÖ‚‡"ÂrÂ"’ÂÖâÒÖF‚æÖ–â‡"ÂrÂ"“°¢òò%4ôÅUDR6‡&öÖ‡7&VB÷fW"F†RgVÆÂ&ævR’Âæ÷B&VÆF—fRFòF†P¢òò'&–v‡FW7B6†ææVÂâ&VÆF—fR6‡&öÖ—2æöç6Vç6RöâF&²—†VÇ2(	B¢òòæV"Ö&Æ6²&v"ƒ3Ã"ÃB’66÷&W2ƒr(	BæBF†B'FVf7B—2v†BÖFRF†P¢òòf÷VæG'’Æöö²Æ–¶R—Bv2–væ÷&–ærFW6GW&F–öâ72F†Bv2–âf7@¢òòv÷&¶–æs¢F†R72Ö÷fVBF†RçVÖ&W'2&&VÇ’BÆÂ7&÷72f÷W&föÆ@¢òò6†ævR–â7G&VæwF‚Âv†–6‚—2F†R6–væGW&Röb'&ö¶VâÖV7W&VÖVç@¢òò&F†W"F†â7GV&&÷&âg&ÖRà¢2³Ò‚†×‚ÒÖâ’ò#SR’¢°¢â²³°¢Ð¢Ð¢&WGW&ââò²ÇVÓ¢ÂòâÂ6C¢2òâÒ¢çVÆÃ°§Ð ¦gVæ7F–öâg&ÖUÆæU7FG2‚’°¢6öç7B–ÒÒ2ævWD–ÖvTFFƒÂÂ“cÂSC’æFF°¢ÆWBÂÒÂ2ÒÂâÒ°¢f÷"†ÆWB’Ò²’ÂSC²’³ÒB’°¢f÷"†ÆWB‚Ò²‚Â“c²‚³ÒB’°¢6öç7B’Ò‡’¢“c²‚’ÃÂ#°¢6öç7B"Ò–Õ¶•ÒÂrÒ–Õ¶’²ÒÂ"Ò–Õ¶’²%Ó°¢Â³Òƒã##b¢"²ãsS"¢r²ãs#"¢"’ò"ãSS°¢6öç7B×‚ÒÖF‚æÖ‚‡"ÂrÂ"’ÂÖâÒÖF‚æÖ–â‡"ÂrÂ"“°¢2³Ò‚†×‚ÒÖâ’ò#SR’¢²òò%4ôÅUDR6‡&öÖ¢6VRÆ–W%7FG0¢â²³°¢Ð¢Ð¢&WGW&â²ÇVÓ¢ÂòâÂ6C¢2òâÓ°§Ð ¢òò*sãrf÷"F†Rd"ÄäRâF†RçF’×F–Æ–ærv÷&²–âF†RF–ÆRÆ–W"F–Bæ÷F†–æp¢òòf÷"#BæB32&V6W6RF†V—"3'‚WFö6÷'&VÆF–öâv2æWfW"–âF†RFW'&–â(	@¢òò—B—2F†R&6¶G&÷G&v–ærF†R6ÖRÖ÷F–bWfW'’F–ÆR—F6‚âF†R&6¶w&÷Væ@¢òò—2&VG&vâWfW'’g&ÖRÂ6òW"×—†VÂv÷&²F†W&R—2æ÷Bff÷&F&ÆS²Ö÷GFÆP¢òò&¶VBôä4RæB6ö×÷6—FVB—2â—G2fVGW&W2&RFVÆ–&W&FVÇ’6—¦VBöfbF†P¢òòF–ÆR—F6‚ƒÂ’Â#—‚’6ò—B6ææ÷B&V–æf÷&6RF†RF†–ær—B—2'&V¶–ærà¦ÆWB&tÖ÷GFÆT7bÒçVÆÃ°¦gVæ7F–öâ&tÖ÷GFÆR‚’°¢–b†&tÖ÷GFÆT7b’&WGW&â&tÖ÷GFÆT7c°¢6öç7B7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢7bçv–GF‚Ò“c²7bæ†V–v‡BÒSC°¢6öç7B‚Ò7bævWD6öçFW‡B‚s&Br“°¢‚æf–ÆÅ7G–ÆRÒw&v"ƒ#‚Ã#‚Ã#‚’s°¢‚æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢f÷"†ÆWB’Ò²’ÂS#²’²²’°¢6öç7Bƒ"Ò†6ƒ"†’Âc’¢“cÂ“"Ò†6ƒ"†’Âcr’¢SC°¢6öç7B"Ò²†6ƒ"†’Âs’¢ƒ°¢6öç7BWÒ†6ƒ"†’Âs2’ÂãS°¢6öç7BrÒ‚æ7&VFU&F–Äw&F–VçB‡ƒ"Â“"ÂÂƒ"Â“"Â"“°¢6öç7BbÒWòc‚¢“#°¢ræFD6öÆ÷%7F÷ƒÂw&v&‚r²b²rÂr²b²rÂr²b²rÃãSR’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#‚Ã#‚Ã#‚Ã’r“°¢‚æf–ÆÅ7G–ÆRÒs°¢‚æ&Vv–åF‚‚“²‚æ&2‡ƒ"Â“"Â"ÂÂr“²‚æf–ÆÂ‚“°¢Ð¢òòââääB4T4ôäBÄ”U"B45$TTâ44ÄRÂ&V6W6RF†Rf—'7BöæR6ææ÷B&V6€¢òòF†Rf–ÇW&R—B—2–ÖVBBâ&Æö'2Ó#—‚v–FR'&V²3'‚—F6‚æBFð¢òòW76VçF–ÆÇ’æ÷F†–ærFòÖF6‚f÷VæBƒc‡‚'B(	BF†RWFö6÷'&VÆF–öà¢òòFW7B6Æ–FW2—G2F6‚7&÷72F†Rt„ôÄR67&VVâÂæBBF†B&ævRGvð¢òò7G&WF6†W2öb&6¶G&÷&RFöÆB'B'’'&öBFöæÂG&–gB÷"æ÷BBÆÂà¢òò6ó¢†æFgVÂöbfW'’Æ&vRÂfW'’Æ÷rÖ6öçG&7BÆö&W2Â6—¦VB6òæòGvð¢òò'G2öböæR67&VVâ6—BBF†R6ÖR'&–v‡FæW72â—B—2Ç6ò6–×Ç’†÷r¢òò–çFVB&6¶G&÷&V†fW2(	BÆ–v‡BööÇ2æBfÆÇ2öfb7&÷72†ÆÂà¢f÷"†ÆWB’Ò²’Â#c²’²²’°¢6öç7Bƒ"Ò†6ƒ"†’Â3’¢ÒsÂ“"Ò†6ƒ"†’Â3r’¢cCÒS°¢6öç7B"Ò“²†6ƒ"†’Â3’’¢C°¢6öç7BWÒ†6ƒ"†’ÂC’’ÂãS°¢6öç7BrÒ‚æ7&VFU&F–Äw&F–VçB‡ƒ"Â“"ÂÂƒ"Â“"Â"“°¢6öç7BbÒWòS"¢C°¢ræFD6öÆ÷%7F÷ƒÂw&v&‚r²b²rÂr²b²rÂr²b²rÃãC"’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#‚Ã#‚Ã#‚Ã’r“°¢‚æf–ÆÅ7G–ÆRÒs°¢‚æ&Vv–åF‚‚“²‚æ&2‡ƒ"Â“"Â"ÂÂr“²‚æf–ÆÂ‚“°¢Ð¢&tÖ÷GFÆT7bÒ7c°¢&WGW&â7c°§Ð ¢òò%Eô$”$ÄR*s’ã(	BD„RUD„õ$TBDUD‚ÄäU2‡F6²3sb’âGvò7G&—2W"¦öæS ¢òòVFvUò—2F†RÖ–BÆæRÂF†R&æB6†R7FæG2öâÂG&vâ$T„”äBF†R67C²f÷&Uð¢òò—2F†RæV"ÆæRæBG&w2–âe$ôåBöb†W"â&WGvVVâF†VÒF†W’&Rv†BÖ¶W0¢òòfÆö÷"7F÷&VF–ær2&"ÂæBF†R&V6öâ—2fÇVR&F†W"F†â6†R(	@¢òòF†R&ö6VGW&ÂfÆö÷"6Bv—F†–âfWrö–çG2öbF†R&6¶G&÷—Bv27W÷6V@¢òòFò7FæB6ÆV"öbÂæBæòÖ÷VçBöb6–Æ†÷VWGFRv÷&²f—†W2F†Bà¢òð¢òò&ÆÆ‚—2F†Rö–çBöb†f–ærGvó¢F†RÖ–BÆæR67&öÆÇ26Æ÷vW"F†âF†P¢òòv÷&ÆBæBF†Rf÷&RÆæRf7FW"Â6òF†W’6W&FR26†RÖ÷fW2&F†W"F†à¢òòöæÇ’–â7F–ÆÂg&ÖRà¦ÆWBfÆö÷$æ6†÷%&ööÒÒçVÆÂÂfÆö÷$æ6†÷%’Ò°¦gVæ7F–öâ&ööÔfÆö÷$æ6†÷"†fÆÆ&6µv÷&ÆE’’°¢–b†fÆö÷$æ6†÷%&ööÒÓÓÒrç&ööÔ–B’&WGW&âfÆö÷$æ6†÷%“°¢ÆWBbÒfÆÆ&6µv÷&ÆE“°¢6öç7B7W"Ò‡G—Vöb7W&f6T7W'fRÓÓÒvgVæ7F–öâr’ò7W&f6T7W'fR‚’¢çVÆÃ°¢òòF†R7W&f6R6†RtÄµ2öâÂv†–6‚—2F†R7W'fRv†W&WfW"—B&–FW2&÷fRF†P¢òòF–ÆRF÷†w&÷VæD6öÇVÖäB’(	Bæ÷BF†RF–ÆRF÷2F†V×6VÇfW2âF†R7W'fRw2&öÆÀ¢òò—2&–6VBWv&BÂ6òF†R&rF÷26—BWFò&öG’Öæ¶ÆR&VÆ÷r†W"6öÆW0¢òò†ÖV7W&VC¢6öÆW2BCc‚÷fW"&rF÷2öbCƒ–â’ÂæBÆFRÖV7W&V@¢òòg&öÒF†VÒ7&÷76VB†W"'’"‚v†W&R—Bv2ÖVçBFò7&÷72†W"'’#Bà¢–b†7W"bb7W"ç&r’°¢6öç7B—2ÒµÓ°¢f÷"†ÆWB’Ò²’Â7W"äã²’²²’°¢6öç7BBÒ7W"ç&u¶•ÒÂ’Ò7W"ç’ò7W"ç•¶•Ò¢æã°¢–b†—4æâ‡B’’6öçF–çVS°¢—2çW6‚†—4æâ‡’’òB¢ÖF‚æÖ–â‡’ÂB’“°¢Ð¢–b‡—2æÆVæwF‚’²—2ç6÷'B‚†Â"’ÓâÒ"“²bÒ—5·—2æÆVæwF‚ãâÓ²Ð¢Ð¢fÆö÷$æ6†÷%&ööÒÒrç&ööÔ–C²fÆö÷$æ6†÷%’Òc°¢&WGW&âc°§Ð¦gVæ7F–öâG&tFWF…ÆæR†¶–æB’°¢6öç7B¦öæRÒrç&ööÔFVbbbrç&ööÔFVbç¦öæS°¢–b‚¦öæR’&WGW&ã°¢6öç7B¶W’Ò¶–æB²¦öæS°¢–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚†¶W’“°¢6öç7B–ÒÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôu¶¶W•Ó°¢–b‚–ÒÇÂ–ÒææGW&Åv–GF‚’&WGW&ã°¢6öç7BæV"Ò¶–æBÓÓÒvf÷&Rs°¢òòD„RDõT$ÄRdÄôõ"âF†RÖ–BÆFRW6VBFò6—BBãƒ"&ÆÆ‚v—F‚—G2w&÷Væ@¢òò&æB§W7B&÷fRF†RvÆ²Æ–æRÂv†–6‚ÖFR—B&VB24T4ôäBdÄôõ"(	B—@¢òò6'&–W2&–Â'VâæBw&÷VæBVFvRöb—G2÷vâÂ6òF†RÆ–W"6rvg¢òò÷&væ–2fÆö÷"æBfÆBöæRæB6÷VÆBæ÷BFVÆÂv†–6‚v2†W'2â7W&W76–æp¢òòF†RFWF‚ÆæW2æB&R×6†ö÷F–ærF†R6ÖR&ööÒ&÷fVB—C¢öæRfÆö÷"À¢òòVæÖ—7F¶&Ç’÷&væ–2ÂF†RÖöÖVçBF†—2ÆFRv2öfbà¢òð¢òò—B—2æ÷BFVÆWFVBÂ&V6W6RF†R%B—2&–v‡BæBF†R'VÆR—2&÷WBDUDƒ ¢òò&6¶w&÷VæB6†W2&VÆöær–âF†R&6¶G&÷Âæ÷BBF†RÆ–W"w2ÆæRâ6òF†P¢òòÖ–BÆFRÖ÷fW2&6²Fòv†W&R—B—266VæW'’(	B†ÆbF†R&ÆÆ‚Â6ÖÆÆW"À¢òòF–ÖÖVBÂæBÆ–gFVB6ò—G2÷vâw&÷VæBÆ–æR6—G2vVÆÂ$õdR†W'2æB6à¢òòæWfW"&RÖ—7F¶Vâf÷"6öÖWF†–ær6†R6÷VÆB7FæBöâà¢6öç7B"ÒæV"òãb¢ãC#°¢6öç7B66ÆRÒ†æV"òãCb¢ãS"’¢SCò–ÒææGW&Ä†V–v‡C°¢6öç7BrÒ–ÒææGW&Åv–GF‚¢66ÆRÂ‚Ò–ÒææGW&Ä†V–v‡B¢66ÆS°¢òòä4„õ"DòD„R$ôôÒu2dÄôõ"ÂäõBDòD„Rd”Uuõ%Bâæ6†÷&–ærFòF†R&÷GFöÒö`¢òòF†R67&VVâWG2F†R7&W7Bv†W&WfW"F†R6ÖW&†Vç2Fò&RÂ6ò6†R7Föö@¢òò&VÆ÷r†W"÷vâw&÷VæBâF†RfÆö÷"—2F†RÆ÷vW7B&÷rF†Rw&–B7GVÆÇ’6ÆÇ0¢òò6öÆ–C²F†RÖ–BÆæRw27&W7BvöW2öâ—G2F÷VFvRÂæBF†RæV"ÆæR6—G0¢òòÆ—GFÆR&VÆ÷rF†B6ò—B7&÷76W2†W"6†–ç2&F†W"F†â†W"†VBà¢ÆWBfÆö÷%’ÒSC°¢6öç7BrÒræw&–C°¢–b†rbbræÆVæwF‚’°¢f÷"†ÆWBG’ÒræÆVæwF‚Ò²G’ãÒ²G’ÒÒ’°¢ÆWBâÒ°¢f÷"†ÆWBG‚Ò²G‚Âu·G•ÒæÆVæwFƒ²G‚²²’°¢6öç7B6‚Òu·G•Õ·G…Ó°¢–b†6‚ÓÓÒr2rÇÂ6‚ÓÓÒt"rÇÂ6‚ÓÓÒsÒr’â²³°¢Ð¢–b†ââu·G•ÒæÆVæwF‚¢ãR’²fÆö÷%’ÒG’¢D”ÄRÒ6Õ5’‚“²'&V³²Ð¢Ð¢Ð¢òòââä%UBD„Rä4„õ"•2D„R5U$d4R4„RtÄµ2ôâÂæ÷BF†R&ööÒw2Æ÷vW7B6öÆ–@¢òò&÷rÂæBF†RF–ffW&Væ6R—2F†Rv†öÆR&V6öâF†RæV"ÆFRF–Bæ÷F†–ærà¢òð¢òòÖV7W&VB–â¢F†RÆ÷vW7BãSR×6öÆ–B&÷rWBfÆö÷%’BS‚v†–ÆR†W"fVW@¢òòvW&RBCS"âF†RæV"ÆFRw2F÷VFvRF†W&Vf÷&RÆæFVBBCSB(	BEtò•„TÅ0¢òò$TÄõr„U"4ôÄU2(	B6òF†RöæRö&¦V7B–âF†R66VæRv†÷6RVçF—&R¦ö"—2Fð¢òò7&÷72–âe$ôåBöb†W"G&Wr&Æ6²&æBVæFW"†W"fVWB–ç7FVBÂæB6†R6ÖP¢òò÷WB2F†Rg&öçFÖ÷7BF†–ær7FVBöçFò–çF–ærâF†B—2F†R'6†RÆöö·0¢òòÆ–¶R6†R—2–âF†R&6¶w&÷VæB"&W÷'BÂæBæòÖ÷VçBöb'Bf—†W2—Bà¢òð¢òòF†RvÆ²7W&f6R—2F†RÔTD”âöbF†R7W'fRw2÷vâF–ÆRF÷2ÂF¶Vâöæ6RW ¢òò&ööÒâÖVF–â&F†W"F†âF†RfÇVRVæFW"F†R6ÖW&¢6×Æ–ærÆ—fRv÷VÆ@¢òò†æBF†Rf÷&Vw&÷VæBF†RFW'&–âw2&öÆÂæBÖ¶R—B&ö"26†RvÆ·2ÂæB¢òò&6¶w&÷VæBF†BÖ÷fW2fW'F–6ÆÇ’v—F‚F†RÆ–W"—2v÷'6RF†âöæR–âF†P¢òòw&öærÆ6Râ—G2æB†–v‚ÆVFvW2&R÷WGf÷FVBÂv†–6‚—2v†BÖVF–â—0¢òòf÷"(	BF†Rç7vW"vçFVB—2&†÷r†–v‚—2F†Rw&÷VæB–âF†—2&ööÒ"à¢fÆö÷%’Ò&ööÔfÆö÷$æ6†÷"†fÆö÷%’²6Õ5’‚’’Ò6Õ5’‚“°¢–b†æV"’²G&tæV%ÆFR†–ÒÂfÆö÷%’“²&WGW&ã²Ð¢òòF†RÖ–BÆFR—2$äBv†÷6RÆ÷vW"'BÖVWG2F†RfÆö÷"æBv†÷6RWW ¢òò'B—2F†Rw&V6²7FæF–ær&V†–æB—BÂ6òÖ÷7Böb—B&VÆöæw2$õdRF†RvÆ°¢òòÆ–æRâæ6†÷&–ær—B&VÆ÷rWBF†Rv†öÆRÆFRVæFW"F†RF–ÆRÆ–W"æBÆVg@¢òòöæÇ’6Æ—fW"öbvÆ÷r6†÷v–ærâ…F†RæV"ÆFR—2G&vâ'’G&tæV%ÆFRÀ¢òòv†–6‚æWfW"ÆWG2—B&V6‚&VÆ÷rF†RvÆ²Æ–æRâ¢6öç7B’ÒfÆö÷%’Ò‚¢ã#²òòÖ–C¢gVÆÇ’&÷fR†W"Æ–æP¢ÆWB‚ÒÒ‚†6Òç‚¢"’Rr“°¢–b‡‚â’‚ÓÒs°¢òòÔ•%$õ"UdU%’õD„U"5DÕâF†—2ÆFR—2öæR–çF–ær&WVFVBÆöærF†P¢òò&ööÒÂæBB—G2÷vâv–GF‚—B&WVFVB”å4”DR6–ævÆR67&VVâ(	BF†RW†7@¢òòƒc‡‚ÖF6‚FW7G2öw&ÖÖ"æ6§2¶WB&W÷'F–ær–âF†Rf÷VæG'’Âv†–6‚—2F†P¢òòÆFRw2v–GF‚æBæ÷F†–ærVÇ6RâfÆ—–ærÇFW&æFR7F×2F÷V&ÆW2F†P¢òòW&–öB7B67&VVâf÷"g&VRæB6ææ÷B÷Vâ6VÓ¢Ö—'&÷&VB6÷¢òòÖVWG2F†RöæR&Vf÷&R—BÆöærF†R6ÖRVFvR—†VÇ2Â6òF†R¦ö–â—0¢òò6öçF–çV÷W2'’6öç7G'V7F–öââF†R–æFW‚—2F¶Vâg&öÒF†Rtõ$ÄBÂæ÷Bg&öÐ¢òòF†RÆö÷Â6òv†–6‚7F×2&RÖ—'&÷&VBFöW2æ÷B6†ævR26†RvÆ·2à¢ÆWB²ÒÖF‚ç&÷VæB‚†6Òç‚¢"²‚’òr“°¢2ç6fR‚“°¢2ævÆö&ÄÇ†Òã“S°¢6öç7BvBÒÖF‚æ6V–Â‡r’Â†BÒÖF‚æ6V–Â†‚’Â’ÒÖF‚ç&÷VæB‡’“°¢f÷"ƒ²‚Â“c²‚³ÒrÒÂ²²²’°¢6öç7B‚ÒÖF‚ç&÷VæB‡‚“°¢–b‚†²b’ÓÓÒ’²2æG&t–ÖvR†–ÒÂ‚Â’ÂvBÂ†B“²6öçF–çVS²Ð¢2ç6fR‚“°¢2çG&ç6ÆFR…‚²vBÂ’“°¢2ç66ÆR‚ÓÂ“°¢2æG&t–ÖvR†–ÒÂÂÂvBÂ†B“°¢2ç&W7F÷&R‚“°¢Ð¢2ç&W7F÷&R‚“°¢2ævÆö&ÄÇ†Ò°§Ð ¢òòD„RäT"ÄDR•2äõBdÄôõ"†÷væW"Â##bÓÓÂöâF†R†öæS¢%v†Vâ’6VP¢òò—Bg&öÒVæFW&æVF‚Â—B6†÷w2æ÷&ÖÂâv†Vâ’vòöâ—BÂ—B6†÷w2F†R6V6öæ@¢òòfÆö÷"Æ–W"Âv†–6‚—2&Æ6²Âv†–6‚FöW2æ÷BÖ¶R6Vç6R&V6W6R—B6âwB§W7@¢òòV"&V6W6R’§V×VBöâF†RF÷"’à¢òð¢òò†R§V×VBg&öÒ"WF‡&÷Vv‚F†R6V–Æ–ær†öÆR–çFò‚âg&öÒ&VÆ÷rÂ‚w2fÆö÷ ¢òò—2G&vâ'’G&udÆ–æ´'B(	B‚w2÷vâ&¶VBF–ÆRÆ–W"Âw&72æB7FöæRâ'&—fP¢òòöâ—BæBF†R6ÖRfÆö÷"GW&æVB–çFò&Æ6²6—G’6·–Æ–æRâF†Bv2F†—0¢òòÆFS¢f÷&UöçvV'—2Gvò–7GW&W2–âöæRf–ÆR†6öÆ–B6·–Æ–æR&÷fRÂ'V&&ÆP¢òòæB—W2&VÆ÷r(	B6VRF†RäõB”äDôõ%2æ÷FRBF†R6ÆÂ6—FR’ÂæB—Bv2Æ–@¢òòv†öÆRv—F‚—G2F÷#"R&÷fRF†RvÆ²Æ–æRÂv†–6‚WBF†R6·–Æ–æRw24ôÄ”@¢òò$ôE’W†7FÇ’÷fW"F†RfÆö÷"&÷w3¢6öÆW2F÷vâFò³S’‚ÂæV"Ö&Æ6²Â–âWfW'¢òò÷WFFö÷"&ööÒöbF†R¶–ævFöÒâ6VVâg&öÒF†R&ööÒ&VÆ÷rÂF†RÆFR&VÆöæw2Fð¢òòæö&öG’†—B†æw2öfbD„•2&ööÒw2fÆö÷"–âD„•2&ööÒw2g&ÖR’Â6òF†RfÆö÷ ¢òòÆöö¶VBÆ–¶RGvòF–ffW&VçB7W&f6W2FWVæF–æröâv†–6‚6–FRöbF†R6VÒ6†P¢òò7FööBâ—B—2F†RÖ–BÆFRw2'6V6öæBfÆö÷""v–âÂBF†RæV"ÆæRà¢òð¢òòF†RÆFR¶VW2—G2öæR¦ö"(	B6öÖWF†–ær–âg&öçBöb†W"æ¶ÆW2Â6ò6†R—0¢òò–âF†Rv÷&ÆB&F†W"F†â7FVBöâ—B‡FW7G2öv—Bæ6§2’(	BæBÆ÷6W2F†R÷F†W ¢òòGvò—BæWfW"6†÷VÆB†fR†C ¢òò¢ôäÅ’D„Rdõ$Tu$õTäB”5EU$RâF†RÆ÷vW7B–7GW&R–âF†Rf–ÆRÂf÷VæB'¢òòÖV7W&–ær—G2Ç††'VâöbV×G’&÷w26W&FW2F†VÒ’ÂæWfW"F†P¢òò6·–Æ–æS¢6·–Æ–æR—2f"ö&¦V7BæB†2æò'W6–æW72Bãb&ÆÆ‚à¢òò¢äõD„”är$TÄõrD„RtÄ²Ä”äRâ—G27&W7B&—6W2$•4R‚&÷fRF†RfÆö÷"æ@¢òò—BfVF†W'2÷WB'’F†RÆ–æR—G6VÆbÂ6òF†RfÆö÷"6†R7FæG2öâ—2F†P¢òòF–ÆRÆ–W"æBöæÇ’F†RF–ÆRÆ–W"(	BF†R6ÖR—†VÇ2F†R&ööÒ&VÆ÷p¢òò6†÷w2†W"g&öÒVæFW&æVF‚âFW7G2÷6VÒÖÆöö²æ6§2ÖV7W&W2&÷F‚6–FW2à¦6öç7BäT%õ$•4RÒ#BÂäT%õ4ôÄ”BÒÂäT%ôE$õÒ#°¦ÆWBæV$7WD–ÒÒçVÆÂÂæV$7WBÒçVÆÃ°¦gVæ7F–öâæV%ÆFT7WB†–Ò’°¢–b†æV$7WD–ÒÓÓÒ–ÒbbæV$7WB’&WGW&âæV$7WC°¢6öç7BrÒ–ÒææGW&Åv–GF‚Â‚Ò–ÒææGW&Ä†V–v‡C°¢6öç7B2ÒãCb¢SCòƒ²òòF†RÆFRw2G&vâ66ÆRÂVæ6†ævV@¢ÆWB7F'BÒÂ7&W7BÒ°¢G'’°¢òò&÷w2BgVÆÂ†V–v‡BÂ6öÇVÖç27VVW¦VC¢&÷rw26÷fW&vR—2ÆÂF†—0¢òò6·2ÂæB#Sb×v–FR&VF&6²—2g&7F–öâöbÖ–ÆÆ—6V6öæBv†W&RF†P¢òògVÆÂÆFR6÷7B3ÓS×2öböæRg&ÖP¢6öç7BÕrÒÖF‚æÖ–â…rÂ#Sb“°¢6öç7BÒÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²Òçv–GF‚ÒÕs²Òæ†V–v‡BÒƒ°¢6öç7B×‚ÒÒævWD6öçFW‡B‚s&BrÂ²v–ÆÅ&VDg&WVVçFÇ“¢G'VRÒ“°¢×‚æG&t–ÖvR†–ÒÂÂÂrÂ‚ÂÂÂÕrÂ‚“°¢6öç7BBÒ×‚ævWD–ÖvTFFƒÂÂÕrÂ‚’æFF°¢6öç7B6÷bÒæWrfÆöC3$'&’„‚“°¢f÷"†ÆWB’Ò²’Âƒ²’²²’°¢ÆWBâÒ°¢f÷"†ÆWB‚Ò²‚ÂÕs²‚²²’–b†E²‡’¢Õr²‚’¢B²5Òâc’â²³°¢6÷e·•ÒÒâòÕs°¢Ð¢Òçv–GF‚ÒÒæ†V–v‡BÒ°¢òòF†RÆ÷vW7B'VâöbæV"ÖV×G’&÷w2BÆV7B‚RöbF†RÆFRFÆÃ¢F†Rv ¢òò&WGvVVâGvò–7GW&W2âWfW'—F†–ærVæFW"—B—2F†Rf÷&Vw&÷VæBà¢6öç7BÖ–å'VâÒÖF‚æÖ‚ƒBÂÖF‚ç&÷VæB„‚¢ã‚’“°¢ÆWBvF÷Ò°¢f÷"†ÆWB’Ò‚ÒÂ'VâÒ²’ãÒ²’ÒÒ’°¢–b†6÷e·•ÒÂã"’²–b‚²·'VâãÒÖ–å'Vâ’²7F'BÒ’²'Vã²vF÷Ò“²'&V³²ÒÐ¢VÇ6R'VâÒ°¢Ð¢–b‡7F'BãÒ‚’7F'BÒvF÷Ò°¢òòââçF†Vâ&6²WFòF†R–7GW&Rw2fW'’f—'7B÷VR&÷r†æWfW"÷WBö`¢òòF†Rv’Â6òF†RF—öbF†RFÆÆW7B—R—2F†R7&W7B(	B7WGF–ærBF†P¢òòvw2F‡&W6†öÆBv÷VÆB6†V"WfW'’F—öfbÆöæröæR7G&–v‡BÆ–æP¢v†–ÆR‡7F'BâvF÷bb6÷e·7F'BÒÒâ’7F'BÒÓ°¢7&W7BÒ7F'C°¢v†–ÆR†7&W7BÂ‚Òbb6÷e¶7&W7EÒÓÓÒ’7&W7B²³°¢Ò6F6‚†R’²7F'BÒ7&W7BÒ²Ð¢òò&¶RF†R7WBôä4S¢7&W7BF÷vâFòF†RvÆ²Æ–æRÂ÷VRFòäT%õ4ôÄ”B&÷fP¢òò—BæBfVF†W&VBFòæ÷F†–æräT%ôE$õ&VÆ÷r—B(	BfFRÂæ÷B'VÆVBVFvP¢6öç7B&÷w2ÒÖF‚æÖ‚ƒÂÖF‚æÖ–â„‚Ò7&W7BÂÖF‚æ6V–Â‚„äT%õ$•4R²äT%ôE$õ’ò2’’“°¢6öç7B7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²7bçv–GF‚Òs²7bæ†V–v‡BÒ&÷w3°¢6öç7B‚Ò7bævWD6öçFW‡B‚s&Br“°¢‚æG&t–ÖvR†–ÒÂÂÖ7&W7B“°¢‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvFW7F–æF–öâÖ–âs°¢6öç7BrÒ‚æ7&VFTÆ–æV$w&F–VçBƒÂÂÂ&÷w2“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢ræFD6öÆ÷%7F÷†6Æ×‚„äT%õ$•4RÒäT%õ4ôÄ”B’ò„äT%õ$•4R²äT%ôE$õ’ÂÂ’Âw&v&ƒÃÃÃ’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢‚æf–ÆÅ7G–ÆRÒs²‚æf–ÆÅ&V7BƒÂÂrÂ&÷w2“°¢æV$7WD–ÒÒ–Ó°¢æV$7WBÒ²7bÂ2Â7F'BÂ7&W7BÂs¢r¢2Âƒ¢&÷w2¢2Ó°¢&WGW&âæV$7WC°§Ð¢òòv†W&RF†RæV"ÆFR—2G&vâÂ–âtõ$ÄB’(	BF†R†&æW76W26²F†—2&F†W ¢òòF†â&RÖFW&—f–ærF†RvVöÖWG'’‡FW7G2öv—Bæ6§2ÂFW7G2÷6VÒÖÆöö²æ6§2¦gVæ7F–öâæV%ÆFU7â‚’°¢–b‚rç&ööÔFVb’&WGW&âçVÆÃ°¢6öç7B–ÒÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôu²vf÷&Rr²rç&ööÔFVbç¦öæUÓ°¢–b‚–ÒÇÂ–ÒææGW&Åv–GF‚ÇÂrç&ööÔFVbæ–æFö÷"’&WGW&âçVÆÃ°¢6öç7B²ÒæV%ÆFT7WB†–Ò’ÂÒ&ööÔfÆö÷$æ6†÷"„rç&ööÔFVbæ‚¢D”ÄR“°¢&WGW&â²F÷¢ÒäT%õ$•4RÂ&÷GFöÓ¢ÒäT%õ$•4R²²æ‚Âæ6†÷#¢Ó°§Ð¢òòââääBäõBõdU"D„Ru$õTäBT•D„U"âF†RvÆ²Æ–æR&÷fR—2F†R&ööÒw2ÔTD”à¢òòfÆö÷#²&W6–FR†öÆRÂöâ†Vw2fö÷BÂF†Rw&÷VæB6†R7GVÆÇ’7FæG2öà¢òò&öÆÇ2WFòF÷¦Vâ—†VÇ2&÷fR—B†ÖV7W&VC¢6öÆW2BCcr÷fW"ÖVF–âö`¢òòCƒ–â"ÂRÂ’’ÂæBF†W&RF†R7&W7Bv÷VÆBÆ–R7&÷72F†RfÆö÷"w2Æ— ¢òòv–ââ6òF†R&æB—26ö×÷6VB–â7G&—öb—G2÷vâæBF†RFW'&–â—27W@¢òò÷WBöb—C¢F†RfÆö÷"w2—†VÇ2&RF†RF–ÆRÆ–W"w2ÂWfW'—v†W&RÂÇv—2à¦ÆWBæV$&æD7bÒçVÆÃ°¦gVæ7F–öâG&tæV%ÆFR†–ÒÂfÆö÷%’’°¢6öç7B²ÒæV%ÆFT7WB†–Ò’Â"Òãc°¢6öç7BrÒ²çrÂ’ÒÖF‚ç&÷VæB†fÆö÷%’ÒäT%õ$•4R“°¢6öç7BvBÒÖF‚æ6V–Â‡r’Â†BÒÖF‚æ6V–Â†²æ‚“°¢òò7&÷72F†Rv†öÆRf–Wr…tõ$ÄEõd”Us¢v–FW"F†â“cv†VâF†Rv÷&ÆB—2G&vâ¦ööÖVB÷WB¢6öç7BbÒtõ$ÄEõd”Us°¢–b…’ãÒbç’²bæ‚ÇÂ’²†BÃÒbç’’&WGW&ã°¢òòF†R7G&—BF†R&6¶'VffW"w2÷vâ&W6öÇWF–öâÂ6òF†RÆFR—2æ÷B6ögFVæV@¢6öç7B6bÒÖF‚æÖ‚ƒÂ†7bbb7bçv–GF‚ò7bçv–GF‚¢“c’ò“c’¢bæ³°¢6öç7B'rÒÖF‚æ6V–Â…bçr¢6b’Â&‚ÒÖF‚æ6V–Â‚„†B²"’¢6b“°¢–b‚æV$&æD7b’æV$&æD7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢–b†æV$&æD7bçv–GF‚ÓÒ'rÇÂæV$&æD7bæ†V–v‡BÓÒ&‚’²æV$&æD7bçv–GF‚Ò's²æV$&æD7bæ†V–v‡BÒ&ƒ²Ð¢6öç7B"ÒæV$&æD7bævWD6öçFW‡B‚s&Br“°¢"ç6WEG&ç6f÷&ÒƒÂÂÂÂÂ“°¢"ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢"æ6ÆV%&V7BƒÂÂ'rÂ&‚“°¢"ç6WEG&ç6f÷&Ò‡6bÂÂÂ6bÂÕbç‚¢6bÂ“°¢ÆWB‚ÒÒ‚†6Òç‚¢"’Rr“°¢–b‡‚â’‚ÓÒs°¢v†–ÆR‡‚âbç‚’‚ÓÒrÒ°¢òòÖ—'&÷&VBÇFW&æFR7F×2Â¶W–VBFòF†Rv÷&ÆB(	B6VRG&tFWF…ÆæP¢ÆWBâÒÖF‚ç&÷VæB‚†6Òç‚¢"²‚’òr“°¢f÷"ƒ²‚Âbç‚²bçs²‚³ÒrÒÂâ²²’°¢6öç7B‚ÒÖF‚ç&÷VæB‡‚“°¢–b‚†âb’ÓÓÒ’²"æG&t–ÖvR†²æ7bÂ‚ÂÂvBÂ†B“²6öçF–çVS²Ð¢"ç6fR‚“°¢"çG&ç6ÆFR…‚²vBÂ“°¢"ç66ÆR‚ÓÂ“°¢"æG&t–ÖvR†²æ7bÂÂÂvBÂ†B“°¢"ç&W7F÷&R‚“°¢Ð¢òòF†RFW'&–âÂW†7FÇ’v†W&RF†Rv÷&ÆB72WB—B‡6ÖR&÷VæF–ær¢òò(	BöæÇ’F†R6Æ–6RVæFW"F†R7G&—Â6Æ—VB'’†æC¢6f&’G&w2æ÷F†–ær@¢òòÆÂf÷"6÷W&6R&V7FævÆRF†B'Vç2öfb—G26çf0¢–b‡F–ÆT7bbbF–ÆT7bçv–GF‚’°¢6öç7B÷‚ÒÖF‚ç&÷VæB†6Õ5‚‚’’Â÷’ÒÖF‚ç&÷VæB†6Õ5’‚’’²“°¢6öç7B7ƒÒÖF‚æÖ‚ƒÂ÷‚²ÖF‚æfÆö÷"…bç‚’’Â7“ÒÖF‚æÖ‚ƒÂ÷’“°¢6öç7B7ƒÒÖF‚æÖ–â‡F–ÆT7bçv–GF‚Â÷‚²ÖF‚æ6V–Â…bç‚²bçr’’Â7“ÒÖF‚æÖ–â‡F–ÆT7bæ†V–v‡BÂ÷’²†B²"“°¢–b‡7ƒâ7ƒbb7“â7“’°¢"ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvFW7F–æF–öâÖ÷WBs°¢"æG&t–ÖvR‡F–ÆT7bÂ7ƒÂ7“Â7ƒÒ7ƒÂ7“Ò7“Â7ƒÒ÷‚Â7“Ò÷’Â7ƒÒ7ƒÂ7“Ò7““°¢"ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢Ð¢Ð¢"ç6WEG&ç6f÷&ÒƒÂÂÂÂÂ“°¢2æG&t–ÖvR†æV$&æD7bÂÂÂ'rÂ&‚Âbç‚Â’Â'rò6bÂ†B²"“°§Ð ¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòD„RD$²ÂäBD„RÄ”t…E2D„B$RD„RôäÅ’Ôôb•@¢òð¢òòv÷&ÆBæ§26ÆÇ2F†R7'—7FÂ6fR'F†RÆöærF&²"æB6—2öb—G2f"Væ@¢òò'F†R–ÆÆ"4„”ä”ärBF†RVæBöbF†RF&²(	BF†R6†–æR—2F†RwV–FR"â—@¢òòv2Æ—BÆ–¶R6÷'&–F÷"v—F‚F†RÆ–v‡G2öââæ÷F†–ær–â—B6÷VÆB&RwV–FRÀ¢òò&V6W6RWfW'—F†–ærv2WVÆÇ’f—6–&ÆS¢F†R&V6öâFW&Ö–æÂ6†R—2ÖVçBFð¢òòvÆ²6—‡G’F–ÆW2F÷v&Bv26—‚—†VÇ2öbÖ&W"–âgVÆÇ’Æ—BÖvVçF¢òò&ööÒÂæBF†R'W&–VB'&æ6‚–çFòF†R6VÒv2W†7FÇ’2ÆVv–&ÆR2F†Rv¢òòöââF†R÷væW"6¶VBf÷"GVææVÂF†B—2'&–6‚–âW‡W&–Væ6R#²GVææVÂ—0¢òòæ÷B&–6‚&V6W6R—B†2Ö÷&RgW&æ—GW&R–â—BÂ—B—2&–6‚&V6W6R—@¢òòv—F††öÆG2ÂæBÆ–v‡F–ær—2F†RöæÇ’F†–ær–â6–FR×67&öÆÆW"F†B6à¢òòv—F††öÆBæB7F–ÆÂ&Rf—"à¢òð¢òò6òF†R6fRvWG2—G2F&²&6²ÂæBÆ–v‡B&V6öÖW2–æf÷&ÖF–öã ¢òð¢òò4„R4%$”U2ôäRâÆ×&÷VæBF†R&öG’F†B'&VF†W2v—F‚†W"6÷&Ræ@¢òòdÄ$U2v†–ÆRF†R6Ær—26†&vVB(	BF†R6†&vR—2æ÷rÆ–v‡B6÷W&6R0¢òòvVÆÂ2vVöâÂv†–6‚—2F†R6†VW7BvööB&V6öâFò†öÆB—Bà¢òòD„R$T4ôâ•2D„Rt$ÔU5BD„”ärDõtâD„U$RâF†R6÷VæB6†R†2föÆÆ÷vV@¢òò6–æ6RF†RÖVF÷r†2vÆ÷rBF†RVæBöb—Bæ÷rÂæBF†RvÆ÷r6'&–W0¢òògW'F†W"F†âF†Rfö–6RFöW2Â6òF†RÆ7B7G&WF6‚öbF†R6V&6‚—26VVà¢òò&Vf÷&R—B—2†V&Bà¢òòD„R”ÄÄ"•2%$”t…DU"äB4ôÄBÂv†W&RF†R&V6öâ—2F–ÒæBv&ÒÂ6òF†P¢òòGvòVæG2öbF†RGVææVÂæWfW"&VB2F†R6ÖRW'&æBà¢òòD„RÔõUD…2ÄT²D”Ä”t…BâF†Rv’&6²—2æWfW"Æ÷7BÂæB'W&–VBÖ÷WF€¢òòÆV·2æ÷F†–ærBÆÂVçF–Â—B—2'&ö¶Vâ÷Vâ(	Bv†–6‚—2F†R'V&&ÆRw0¢òò&Wv&B7FFVB–âÆ–v‡B–ç7FVBöb–âFö7Bà¢òòD„R$Tä4‚%U$å2â6fRö–çB–÷R6â6VRg&öÒ7&÷72F&²&ööÒ—2¢òò6fRö–çBF†B6†ævW2†÷r–÷R7VæBF†R&ööÒà¢òòäBD„Rä”ÔÅ2„dRU”U3¢7&vÆW"—2GvòVÖ&W'2&Vf÷&R—B—2¢òò7&vÆW"âF†B—2F†Rv†öÆRö–çBöbâVæÆ—B&ööÒ(	B—BÖ÷fW2F†P¢òò–æf÷&ÖF–öâg&öÒF†R6–Æ†÷VWGFRFòv†FWfW"öâF†RF†–ær—2Æ—Bà¢òð¢òò—B—2Ô4²Âæ÷Bf–ÇFW#¢öæR†Æb×&W6öÇWF–öâÆFRöbF†R¦öæRw2÷và¢òò6†F÷rv—F‚†öÆW2Væ6†VB–â—B'’FW7F–æF–öâÖ÷WBÂF†Vâ&Æ—GFVB&6²÷fW ¢òòF†Rg&ÖRâF†B—2f–ÆÂÂ†æFgVÂöb&F–Âw&F–VçG2BV'FW"&VÀ¢òòæBöæR66ÆVBG&r(	B6†VVæ÷Vv‚F†B—B—2FVÆ–&W&FVÇ’äõBöâF†R&–6„°¢òò'VFvWBv—F‚F†RÇW‡W&–W2âF&²&ööÒv—F‚—G2Æ–v‡F–ær7v—F6†VBöfb—2æ÷@¢òò6†VW"F&²&ööÒÂ—B—2&Æ6²67&VVâà¢òð¢òòF†RF&²7F÷2Bãƒ&F†W"F†âB¢F†Rf"&ö6²7F—2&VF&ÆP¢òò6–Æ†÷VWGFRÂ6òF†RÆ–W"—2æf–vF–ærF–Ò&ööÒ&F†W"F†âw&÷–ær–à¢òòöæRâ&V–ærVæ&ÆRFò6VRF†RfÆö÷"—2æ÷BFÖ÷7†W&RÂ—B—2'VrF†P¢òòÆ–W"6ææ÷B&W÷'Bà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¦6öç7BD$µô²ÒãsC²òò†÷r×V6‚öbF†RVæÆ—B&ööÒ—2F¶Và¦6öç7BD$µôDBÒãC²òòââææB†÷r†&BF†RÆ×2WB—B&6²à¢òòÖöFW7BÂæB—B7F—2ÖöFW7BâF†RFF—F—fR72—2F†RtÄõr&÷VæB6÷W&6RÀ¢òòæ÷BF†R–ÆÇVÖ–æF–öâ—G6VÆb(	BF†R–ÆÇVÖ–æF–öâ—2F†R6†F÷rÖ6²Æ–gF–æröf`¢òòF†R&ö6²Âv†–6‚¶VW2F†R&ö6²w2÷vâFW‡GW&R&V6W6R—B—2&ÆVæBæBæ÷B¢òò–çBâGW&æVBWf"Væ÷Vv‚Fò6''’F†RÆ–v‡F–æröâ—G2÷vâ—B7F÷2&V–æp¢òòÆ–v‡BæB&V6öÖW2fös¢ÖV7W&VBBã“—B&VæFW&VBF‡&VRÆ×22F‡&VP¢òòÖ–Æ·’F—672v—F‚æò&ö6²f—6–&ÆR–ç6–FRF†VÒâ6VRF†Ræ÷FRöâG&r÷&FW"@¢òòF†R6ÆÂ6—FRf÷"v‡’F†Bv2WfW"FV×F–ærà¦6öç7BD$µõD”åBÒw&v"ƒRÃ‚Ã#‚’s²òòVæÆ—B7'—7FÂ&ö6²âæWfW"W&R&Æ6³ ¢òò&Æ6²&VG22†öÆR–âF†R6çf0¦6öç7BD$µõrÒCƒÂD$µô‚Ò#s²òò†Æb&W2(	B6ögBÆ–v‡B†2æòVFvRFòÆ÷6P¦ÆWBF&´7bÒçVÆÂÂÆ—D7bÒçVÆÃ°¢òòÆ–v‡B—2†öÆR–âF†R6†F÷räBvÆ÷rFFVB&6²öâF÷ÂæB—BæVVG0¢òòFò&R&÷F‚âF†Rf—'7BfW'6–öâv2F†R†öÆRÆöæRÂæB—Bv2ÖV7W&&Ç¢òò6÷'&V7BæBf—7VÆÇ’æ÷F†–æs¢7V'G&7F–ærÆW72F&¶æW72g&öÒ&ö6²F†B—0¢òòÇ&VG’F&²FöW2æ÷B&VB2Æ×Â&V6W6RÆ×—2æ÷Bâ'6Væ6Rö`¢òò6†F÷rÂ—B—26÷W&6RâF†R—"—2F†Rv†öÆRG&–6²(	BF†RÖ6²FV6–FW2v†@¢òò6†R6â6VRÂF†RFF—F—fR72FV6–FW2v†B—BÆöö·2Æ–¶Rv†Vâ6†R6âà¢òòââææB&÷F‚öbF†VÒ&R&¶VBôä4R–çFò#‚‚7&—FRæBF†W&VgFW ¢òò&Æ—GFVBÂæWfW"&7FW&—6VBv–ââÖV7W&VBöâF†R6ögGv&R&7FW&—6W"F†—0¢òò&WòFW7G2öã¢FVâÆ–v‡G2‚Gvò7&VFU&F–Äw&F–VçB²&2²f–ÆÂW"g&ÖP¢òò6÷7B’ã"×2Âv†–6‚—2cRöbg&ÖR'VFvWB7VçBöâÆ–v‡F–ærÖöFVÂF†@¢òò—27W÷6VBFò&RF†R6†V'Bâ&F–ÂfÆÆöfbFöW2æ÷B6†ævR6†P¢òò&WGvVVâÆ–v‡G2(	BöæÇ’—G26—¦RÂ—G26öÆ÷W"æB—G27G&VæwF‚FòÂæBÆÀ¢òòF‡&VR&Rg&VRöâG&t–ÖvR‡66ÆRÂöæR7&—FRW"6öÆ÷W"ÂvÆö&ÄÇ†’à¦6öç7BÄ”t…Eõ5"Ò·Ó°¦ÆWB4„Dõuõ5"ÒçVÆÃ°¦gVæ7F–öâ&F–Å7&—FR‡–çB’°¢6öç7B2ÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢2çv–GF‚Ò2æ†V–v‡BÒ#ƒ°¢6öç7Bƒ"Ò2ævWD6öçFW‡B‚s&Br“°¢6öç7BrÒƒ"æ7&VFU&F–Äw&F–VçBƒcBÂcBÂÂcBÂcBÂcB“°¢–çB†r“°¢ƒ"æf–ÆÅ7G–ÆRÒs²ƒ"æf–ÆÅ&V7BƒÂÂ#‚Â#‚“°¢&WGW&â3°§Ð¦gVæ7F–öâ6†F÷u7&—FR‚’²&WGW&â4„Dõuõ5"ÇÂ…4„Dõuõ5"Ò&F–Å7&—FR†rÓâF&µ7F÷2†rÂ’’“²Ð¦gVæ7F–öâÆ–v‡E7&—FR‡&v"’²&WGW&âÄ”t…Eõ5%·&v%ÒÇÂ„Ä”t…Eõ5%·&v%ÒÒ&F–Å7&—FR†rÓâÆ—E7F÷2†rÂ&v"Â’’“²Ð¦gVæ7F–öâF&µ7F÷2†rÂ’°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÂr²²r’r“°¢ræFD6öÆ÷%7F÷ƒã3BÂw&v&ƒÃÃÂr²†¢ãƒb’²r’r“°¢ræFD6öÆ÷%7F÷ƒãc‚Âw&v&ƒÃÃÂr²†¢ã3B’²r’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°§Ð¦gVæ7F–öâÆ—E7F÷2†rÂ&v"Â’°¢òòF–v‡B6÷&RÂÆöærF–ÂâÆ–v‡Bv—F‚Æ–æV"fÆÆöfb&VG22w&W’F—60¢òò7FVBöâF†R&ööÓ²F†RW–RöæÇ’66WG2—B26÷W&6Rv†VâF†RÖ–FFÆR—0¢òò×V6‚†÷GFW"F†âF†RVFvRà¢ræFD6öÆ÷%7F÷ƒÂw&v&‚r²&v"²rÂr²²r’r“°¢ræFD6öÆ÷%7F÷ƒã3Âw&v&‚r²&v"²rÂr²†¢ãs’²r’r“°¢ræFD6öÆ÷%7F÷ƒãc"Âw&v&‚r²&v"²rÂr²†¢ã#B’²r’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&‚r²&v"²rÃ’r“°§Ð¢òòF†RÆ–v‡G2–âF†R&ööÒÂ–âv÷&ÆB6ö÷&F–æFW2ÂvF†W&VBöæ6RæB7VçBGv–6Rà¢òò"v÷&ÆB×—†VÂ&V6€¢òò†&B†÷r6ö×ÆWFVÇ’F†R6VçG&R6ÆV'2F†R6†F÷s¢—2Æ×ÂãR—2à¢òòVÖ&W"F†B6—26öÖWF†–ær—2F†W&Rv—F†÷WB6––ærv†@¢òò&v"v†B6öÆ÷W"—BWG2&6°¢òòÆ—B†÷r×V6‚—BWG2&6²Â&VÆF—fRFòD$µôD@¦gVæ7F–öâ6fTÆ–v‡DÆ—7B‚’°¢6öç7BÂÒµÒÂæ÷rÒW&f÷&Öæ6Rææ÷r‚’ò°¢6öç7BFBÒ‡‚Â’Â"Â†&BÂ&v"ÂÆ—B’ÓâÂçW6‚‡²‚Â’Â"Â†&BÂ&v"ÂÆ—C¢Æ—BÓÒçVÆÂò¢Æ—BÒ“° ¢òò4„R4%$”U2ôäRÂæB—B'&VF†W2v—F‚†W"6÷&RæBdÄ$U2v—F‚F†R6†&vP¢òò(	BF†R6†&vR—2Æ–v‡B6÷W&6R2vVÆÂ2vVöâæ÷rÂv†–6‚—2F†P¢òò6†VW7BvööB&V6öâF&²&ööÒ6âv—fR†W"Fò†öÆB—Bà¢6öç7B6‚ÒÖF‚æÖ–âƒÂ‡Æ–W"æ6†&vUBÇÂ’òãb“°¢FB‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²Æ–W"æ‚¢ãCBÀ¢ƒ#Cb²6‚¢‚’¢ƒ²ÖF‚ç6–â†æ÷r¢"ã’¢ã#‚’ÂÀ¢6‚âãRòs“Ã#3"Ã#SRr¢sSÃ“bÃ#3"rÂã’²6‚¢ãr“° ¢òòF†Rf—‡GW&W2âV6‚öæR—2&V6öâFòvÆ²F÷v&B—BÂæBF†R6öÆ÷W"—0¢òòF†R&V6öã¢v&Ò—26öÖV&öG’w2Ö6†–æRÂ6öÆB—2F†R6fRw2÷vâ7'—7FÂà¢f÷"†6öç7B3"öbrç7FF–72’°¢6öç7B7‚Ò3"ç‚²3"çrò"Â7’Ò3"ç’²3"æ‚ò#°¢òòƒãbÂæ÷BãS¢BöæRæB†ÆbF†RÆ–v‡BF†RÖ&&ÆRv—fW2öfbv2Æ–@¢òò÷fW"F†RÖ&&ÆR—G6VÆbÂæBF†R7FöæR6†R6ÖRÆÂF†—2v’f÷"v2¢òòÆRv†÷7B–ç6–FR—G2÷vâvÆ&RâF†RF&²—27F–ÆÂ6ÆV&VB2v–FVÇ’â¢–b‡3"çG—RÓÓÒw–ÆÆ"r’FB†7‚Â7’Â3s"ÂÂs“bÃ#3‚Ã#SRrÂãb“°¢VÇ6R–b‡3"çG—RÓÓÒwFW&Òr’FB†7‚Â7’ÒbÂ3"æ÷VæVBòc‚¢#3bÂã“BÂs#SRÃs‚ÃƒbrÂ3"æ÷VæVBòã‚¢ã#R“°¢VÇ6R–b‡3"çG—RÓÓÒv&Væ6‚r’FB†7‚Â7’Â“Âãƒ‚Âs#SRÃ#bÃ#rÂã“°¢VÇ6R–b‡3"çG—RÓÓÒvç2r’FB†7‚Â7’Â“‚ÂãƒbÂs#SRÃ#BÃSrÂã‚“°¢VÇ6R–b‡3"çG—RÓÓÒv6†W7BrÇÂ3"çG—RÓÓÒwfVÇBrÇÂ3"çG—RÓÓÒvÖöBrÇÀ¢3"çG—RÓÓÒv—FVÒrÇÂ3"çG—RÓÓÒwG&–Âr’FB†7‚Â7’Â3"Âãs"Âs“ÃSÃ#SRrÂãr“°¢Ð¢òòD”Ä”t…BDõtâD„RÔõUD…2(	B'WBöæÇ’F†RöæW2F†B&R7GVÆÇ’÷Vââ¢òò'W&–VBFö÷"ÆV·2æ÷F†–ærÂ6ò'&V¶–ærF†R'V&&ÆR—2v†BÆWG2F†RÆ–v‡@¢òò–âæBF†R&ööÒ6†ævW26†RF†RÖöÖVçB—BFöW2âF†B—2F†R&Wv&Bf÷ ¢òòF†R÷væW"w2'V&&ÆR7FFVB–âÆ–v‡B–ç7FVBöb–âFö7Bà¢–b‡G—VöbvFTFö÷'2ÓÓÒvgVæ7F–öârbbG—VöbvFUv÷&ÆE‚ÓÓÒvgVæ7F–öâr’°¢f÷"†6öç7BBöbvFTFö÷'2‚’’°¢–b‚‡G—Vöb'V&&ÆTf÷"ÓÓÒvgVæ7F–öârbb'V&&ÆTf÷"†B’’ÇÂvFTÆö6¶VB†B’ÇÂ&–æt6ÆVW†B’’6öçF–çVS°¢6öç7Bw‚ÒvFUv÷&ÆE‚†B“°¢–b†w‚ÓÒçVÆÂÇÂ—4æâ†w‚’’6öçF–çVS°¢òò†$”är—2—G2÷vâÆ×¢F†RF&²—26ÆV&VB&÷VæB—B§W7BF†R6ÖRÀ¢òò'WBF–Æ–v‡B—2æ÷B÷W&VB÷fW"f–VÆBF†B—2Ç&VG’Æ–v‡B(	BF†@¢òòW6†VBWfW'’6fRvFRFòv†—FR¢–b‡G—Vöb&–ætvFTf÷"ÓÓÒvgVæ7F–öârbb&–ætvFTf÷"†B’’FB†w‚Â„rç&ööÔFVbæ‚Ò2’¢D”ÄRÂ#c‚Âã’Âs#bÃ#3"Ã#BrÂã#"“°¢VÇ6RFB†w‚Â„rç&ööÔFVbæ‚Ò2’¢D”ÄRÂ#c‚Âã’Âs#bÃ#3"Ã#BrÂãƒR“°¢Ð¢Ð¢6öç7BW‚Òrç&ööÔFVbæW†—G2ÇÂ·ÒÂrÒrç&ööÔFVbçr¢D”ÄRÂ‚Òrç&ööÔFVbæ‚¢D”ÄS°¢–b†W‚äÂ’FBƒÂ‚ÒD”ÄR¢"ãRÂ##BÂãs"ÂssbÃ#bÃ##brÂãb“°¢–b†W‚å"’FB…rÂ‚ÒD”ÄR¢"ãRÂ##BÂãs"ÂssbÃ#bÃ##brÂãb“° ¢òòU”U2âF–ÒÂæBF†W’Fòæ÷B6ÆV"F†V—"6VçG&RÂ6òâæ–ÖÂ–âF†RF&²—0¢òò—"öbVÖ&W'2æB7VvvW7F–öâ(	Bv†–6‚—2&÷F‚Ö÷&Rg&–v‡FVæ–æræ@¢òòÖ÷&RW6VgVÂF†âgVÆÂ6–Æ†÷VWGFR÷"æ÷F†–ærBÆÂâ4tR—2æ÷Bà¢òòæ–ÖÃ¢†R¶æVVÇ2–â†—2÷vâÆ–v‡BBF†RVæBöbF†RFVW6†Ö&W"Âv†–6€¢òò—2†÷rF†B&ööÒææ÷Væ6W2GVVÂ&Vf÷&R6†R—2–â&ævRFò&R6†ÆÆVævVBà¢f÷"†6öç7BRöbræVæVÖ–W2’°¢–b†RæFVB’6öçF–çVS°¢–b†Ræ¶–æBÓÓÒw6vRr’FB†Rç‚²Rçrò"ÂRç’²Ræ‚¢ãBÂ#sBÂã’ÂscÃ#3"Ã#SRrÂã“°¢VÇ6RFB†Rç‚²Rçrò"ÂRç’²Ræ‚¢ã2ÂÂãRÂs#SRÃ#Ã#rÂãR“°¢Ð¢–b„ræ&÷72bbræ&÷72æFVB’FB„ræ&÷72ç‚²ræ&÷72çrò"Âræ&÷72ç’²ræ&÷72æ‚¢ã3RÂ3#ÂãsBÂs#SRÃÃ3rÂã“°¢f÷"†6öç7B"öbrç&ö§2’FB‡"ç‚Â"ç’Âƒ"ÂãSbÂs#Ã#3‚Ã#SRrÂãr“°¢&WGW&âÃ°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòâ”åDU$”õ"•2D$²$ôôÒt•D‚D„RÄÕ2ôâÂt„”4‚•2äõBD„R4ÔRD„”äp¢òò24dRà¢òð¢òòF†R÷væW"ÂöâF†RG&FW"w2FVã¢&F&²&ööÒf÷"v÷&·6†÷Â'WB—BæVVG2Fð¢òòÇ6òÆöö²Æ—fVÇ’âââF†R&6¶w&÷VæB6†÷VÆB&ÆVæBv—F‚F†R—FV×2v—F†–â—BÀ¢òò–ç7FVBöb&V–ærGVÆÂæBF&²â ¢òð¢òòv†B†Rv2&VF–ær—2&VÂæB—B—2Ä”t…D”ärf–ÇW&RÂæ÷Bâ'BöæRà¢òòF†RFVâw2–çF–ær—2v&Òv÷&·6†÷(	B&F6†WBVæFW"Æ×ÂÆ—B&Væ6‚À¢òòFööÇ2(	BæB—B—2&÷GFöÒÖæ6†÷&VBÂ6òGvòF†—&G2öbF†Rg&ÖR&÷fR—Bv0¢òòfÆBVæÆ—BF&²v—F‚æ÷F†–ær–â—BâÖVçv†–ÆRWfW'’6†&7FW"v2G&vâ@¢òògVÆÂ'&–v‡FæW72v—F‚6öÆBFVÂ&–ÒÂ&V6W6RF†RöæÇ’Æ–v‡B–âF†R&ööÒv0¢òòF†RöæR&¶VB–çFòV6‚7&—FRâ6òF†R–çFVBÆ×2Æ—Bæ÷F†–ærÂF†RV×G¢òò—"v2&Æ6²&V7FævÆRÂæB6†R7FööB–âg&öçBöb—BÆÂ&F†W"F†â–à¢òò—BâF†R–7GW&R†Bæò6–ævÆRÆ–v‡BFòw&VRöâà¢òð¢òòF†R6fW26öÇfVBF†—2&ö&ÆVÒÇ&VG’†G&t6fTF&²’ÂæBF†Rç7vW"—2F†P¢òò6ÖRöæS¢WBF†RÆ–v‡B–âF†R$ôôÒæBÆWB—BfÆÂöâWfW'—F†–ærâv†@¢òòF–ffW'2—2F†R&V6—RÂ&V6W6Rv÷&·6†÷—2æ÷B6fR(	@¢òð¢òò•B•2D”ÔÔU"ÂäõB$Ä”äBâF†R6fRF¶W2sBRöbF†R&ööÒv’&V6W6Ræ÷@¢òò&V–ær&ÆRFò6VR—2F†R6fRw2v†öÆR7V&¦V7Bâv÷&·6†÷v—F‚—G2Æ×0¢òòÆ—B—2SRS¢6†F÷vVBÂv&ÒÂæB&VF&ÆRWfW'—v†W&Rà¢òòD„RÄÕ2UB$4²Ôõ$Râ6ÖÆÂ&ööÒv—F‚–çFVBÆ–v‡B&÷Væ6W3²F†P¢òòFF—F—fR72'Vç2†&FW"†W&RF†âVæFW&w&÷VæBÂæBF†B(	Bæ÷BF†P¢òò6†F÷r(	B—2v†BÖ¶W2—B&VB2Ä•dTÅ’&F†W"F†âÖW&VÇ’F&²à¢òòD„RD$²•2t$Òâ6fR&ö6²—26öÆBW'ÆRâVæÆ—B6÷&æW'2öbÆ×Æ—@¢òòv÷&·6†÷&R'&÷vâÂ&V6W6RF†W’&RF†R6ÖRÆ–v‡Bv—F‚ÆW72öb—Bà¢òò4„R5Dõ24%%””ärD„R5Tââ–â6fR†W"Æ×—2F†RÖ²–æFö÷'2—B—0¢òò6÷W'FW7’Â6ò—BG&÷2Fòf–gF‚öbF†R&V6‚â&V–ærÄ•B'’F†R&ööÐ¢òò–ç7FVBöb6VÆbÖÆ—B—2F†Rv†öÆRöbv†BÖ¶W2†W"&VÆöær–â—Bà¢òòETäTBt”å5BD„R”5EU$RÂæ÷B–âF†R'7G&7BâBãSRóãc"F†RÖ6²v0¢òòv–ææ–æræB—Bv2F&¶Væ–ærF†R–çF–ærw2õtâÆ—B&V2(	BF†R&ö÷F‚w2Æ—@¢òòg&öçBÂF†RÆ×öâ†—2Æ(	Bv†–6‚—2F†RöæRF†–ærÆ–v‡F–ær72÷fW ¢òòWF†÷&VB'B×W7BæWfW"FòâF†R6†F÷r6öÖW2F÷vâæBF†RÆ×26öÖRW¢F†P¢òò&ööÒ—2&&VÇ’Ö6¶VBæB†Vf–Ç’&RÖÆ—BÂ6òv†BF†RW–R&VG2—2F†RÆ–v‡@¢òò&F†W"F†âF†RF&²âF†B—2F†RF–ffW&Væ6R&WGvVVâÖööG’æBGVÆÂà¢òòââææBöæ6RF†RÆFR—G6VÆb—2w&FVBWÂF†RÖ6²†2f"ÆW72v÷&²FòFó ¢òò—G2¦ö"†W&R—26†RÂæ÷BW‡÷7W&Râã#"—2&ööÒv—F‚6÷&æW'2&F†W"F†à¢òò&ööÒv—F‚F†RÆ–v‡G2öfbÂæBF†RÆ×27F–ÆÂ6''’F†R&VF–ærà¢òð¢òòD„RÄÕ2tU$RETäTBt•D‚D„RÄÕ2ôdb†÷væW"w2†öæRÂ##bÓ’Ó3¢F†RFVà¢òòVæFW"–VÆÆ÷rF—62F†R6—¦RöbF†R&ööÒÂ&F6†WBv†÷7B–ç6–FR—B(	B&—@¢òòvVçBv’F†Vâ6ÖR&6²"’âF†RFF—F—fR72&–FW2&–6„²ÂæBöâF†P¢òò6ögGv&R&7FW&—6W"WfW'’†&æW72'Vç2öâÂ&–6„²—2B¦W&òv—F†–â6V6öæG0¢òòöbç’&ööÒÆöF–ærâ6òWfW'’†VFÆW72Æöö²ç–öæRWfW"Föö²Bâ–çFW&–÷ ¢òòv2F†RvÆ÷rÔôdb–7GW&R(	B&GVÆÂæBF&²"ÂF†RfW'’6ö×Æ–çBF†R72v0¢òòw&—GFVâFòç7vW"(	BæB”åEôDB6Æ–Ö&VBFòã“RFò'&–v‡FVâÆ×2F†BvW&P¢òòæ÷B&V–ærG&vââöâ†öæRF†RF–Â6—G2BöæRâBã“RÂFFVB÷fW"¢òò–çF–ærF†B—2Ç&VG’Æ—BÂs2RöbF†R—†VÇ2&÷VæBF†R¶VWW"6Æ—VBÀ¢òò–âÆÂ6—‚–çFW&–÷'3²æBF†Röâööfb†R6rv2F†RF–ÂfÆÆ–ærVæFW"Æö@¢òòæB&V6÷fW&–ærÂæ÷BF†R6†W7Bâã#R—2F†RfÇVRBv†–6‚WfW'’–çFW&–÷ ¢òò¶VW2—G2–7GW&Rv—F‚F†RF–ÂõTâ(	BFW7G2öFVæÆ–v‡Bæ6§2–ç2&–6„²BöæP¢òòæBÖV7W&W2—B(	Bv†–ÆRF†R¶VWW"w27÷B7F–ÆÂF÷V&ÆW2–â'&–v‡FæW72v–ç7@¢òòF†RvÆ÷rÖöfb&ööÒâÆWFÂÆ–¶RF†R$uò¶æö'2Â6òF†R†&æW726â7vVW—Bà¦ÆWB”åEô²Òã#"Â”åEôDBÒã#S°¦6öç7B”åEõD”åBÒw&v"ƒ3Ã’Ã"’s°¢òòV6‚¶–ævFöÒw2–çFW&–÷"F¶W2—G2÷vâv&Ò66VçBÂ6òF†Rf÷VæG'’w2f÷&vRæ@¢òòF†R&6†—fW2r6'&VÂ&RÆ×Æ—B–âF†V—"÷vâ6öÆ÷W"&F†W"F†âF†RÖVF÷rw0¦gVæ7F–öâv&Õ$t"‡¦öæR’°¢6öç7BÒÅ·¦öæUÒÇÂÂä°¢6öç7B‚Ò…æ63"ÇÂr6ff#3Crr’ç&WÆ6R‚r2rÂrr“°¢6öç7BâÒ'6T–çB†‚æÆVæwF‚ÓÓÒ2ò‚ç&WÆ6R‚ò‚â’örÂrCCr’¢‚Âb“°¢&WGW&â‚†âãâb’b#SR’²rÂr²‚†âãâ‚’b#SR’²rÂr²†âb#SR“°§Ð¦gVæ7F–öâ–çFW&–÷$Æ–v‡DÆ—7B‚’°¢6öç7BÂÒµÒÂæ÷rÒW&f÷&Öæ6Rææ÷r‚’ò°¢6öç7BFC"Ò‡‚Â’Â"Â†&BÂ&v"ÂÆ—B’ÓâÂçW6‚‡²‚Â’Â"Â†&BÂ&v"ÂÆ—C¢Æ—BÓÒçVÆÂò¢Æ—BÒ“°¢6öç7B¦öæRÒrç&ööÔFVbç¦öæRÂv&ÒÒv&Õ$t"‡¦öæR“°¢6öç7BrÒrç&ööÔFVbçr¢D”ÄRÂ‚Òrç&ööÔFVbæ‚¢D”ÄS° ¢òò„U"õtâÂ¶WB6ÖÆÂöâW'÷6R(	B6VRF†Ræ÷FR&÷fRâVæ÷Vv‚F†B6†R—0¢òòæWfW"6–Æ†÷VWGFR–â†W"÷vâ&ööÒÂæ÷v†W&RæV"Væ÷Vv‚Fò&RF†R&V6öà¢òòF†R&ööÒ—2f—6–&ÆRà¢FC"‡Æ–W"ç‚²Æ–W"çrò"ÂÆ–W"ç’²Æ–W"æ‚¢ãCBÂ3"Âãc"Âs#‚Ã#BÃ##brÂã3B“° ¢òòD„Rd•…EU$U2$RD„R$ôôÒâWfW'—F†–ær6öÖV&öG’v÷&·2B—2Æ–v‡C¢F†P¢òò¶VWW"w2÷vâÆ×—2F†R'&–v‡FW7BF†–ær–â†W&R&V6W6R†R—2v†BF†P¢òò&ööÒ—2f÷"à¢f÷"†6öç7B3"öbrç7FF–72’°¢6öç7B7‚Ò3"ç‚²3"çrò"Â7’Ò3"ç’²3"æ‚ò#°¢–b‡3"çG—RÓÓÒvç2r’FC"†7‚Â7’Ò‚Â3Âã“RÂv&ÒÂã3R“°¢VÇ6R–b‡3"çG—RÓÓÒv&Væ6‚r’FC"†7‚Â7’Â#Âã‚Âs#SRÃ#bÃ#rÂã’“°¢VÇ6R–b‡3"çG—RÓÓÒwFW&Òr’FC"†7‚Â7’ÒbÂ“Âã‚Âs#SRÃs‚ÃƒbrÂãƒR“°¢VÇ6R–b‡3"çG—RÓÓÒv6†W7BrÇÂ3"çG—RÓÓÒwfVÇBrÇÂ3"çG—RÓÓÒvÖöBrÇÀ¢3"çG—RÓÓÒv—FVÒrÇÂ3"çG—RÓÓÒwG&–Âr’FC"†7‚Â7’ÂSÂãrÂs#SRÃ“bÃ#rÂãb“°¢Ð ¢òòD„Rtõ$²5U$d4U24%%’5E$•Ä”t…BâÆögB÷"&Væ6‚–âöæRöbF†W6P¢òò&öö×2—2v†W&RF†Rv÷&²†Vç2Â6ò—B—2Æ—B(	BæB&V6W6RF†W6R†æp¢òò†–v‚öâF†RvÆÂÂF†W’&RÇ6òv†Bf–æÆÇ’WG26öÖWF†–ær–âF†RV×G¢òò—"&÷fRF†R–çF–ærâöæRÆ×W"'VâöbÆFf÷&ÒÂ÷fW"—G2Ö–FFÆRà¢6öç7BrÒræw&–C°¢–b†r’f÷"†ÆWBG’Ò²G’ÂræÆVæwFƒ²G’²²’°¢ÆWBG‚Ò°¢v†–ÆR‡G‚Âu³ÒæÆVæwF‚’°¢–b†u·G•Õ·G…ÒÓÒsÒr’²G‚²³²6öçF–çVS²Ð¢ÆWBRÒGƒ²v†–ÆR†R²Âu³ÒæÆVæwF‚bbu·G•Õ¶R²ÒÓÓÒsÒr’R²³°¢FC"‚‡G‚²R²’ò"¢D”ÄRÂG’¢D”ÄRÒÂ#3bÂãs"Âv&ÒÂã‚“°¢G‚ÒR²°¢Ð¢Ð ¢òòââææB†æv–ærÆ×Â'&VF†–ærÂ6òF†R6V–Æ–ær—2Æ6Rv—F‚6öÖWF†–æp¢òò–â—B&F†W"F†âF†RF÷VFvRöbF†R–7GW&P¢FC"…r¢ãc"Â‚¢ã3Âƒ#c²ÖF‚ç6–â†æ÷r¢ã’’¢‚’ÂãcbÂv&ÒÂãs"“°¢FC"…r¢ã#BÂ‚¢ã3BÂ“ÂãSRÂv&ÒÂãR“°¢&WGW&âÃ°§Ð¦gVæ7F–öâG&t6fTF&²‚’°¢6öç7B–æFö÷"Ò„rç&ööÔFVbbbrç&ööÔFVbæ–æFö÷"“°¢–b„ræF&µ&ö&RÇÂrç&ööÔFVbÇÂ„rç&ööÔFVbæ6fRÇÂ–æFö÷"’ÇÂÆ–W"’&WGW&ã°¢–b‚F&´7b’°¢F&´7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²F&´7bçv–GF‚ÒD$µõs²F&´7bæ†V–v‡BÒD$µôƒ°¢Æ—D7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²Æ—D7bçv–GF‚ÒD$µõs²Æ—D7bæ†V–v‡BÒD$µôƒ°¢Ð¢6öç7BG‚ÒF&´7bævWD6öçFW‡B‚s&Br’ÂÇ‚ÒÆ—D7bævWD6öçFW‡B‚s&Br“°¢òòD„R4„Dõr•2tÔUÄ“²D„RtÄõr•2ÅU…U%’âGvògVÆÂÖg&ÖR6ö×÷6—FW2—0¢òòv†BF†—2726÷7G2ÂæBöâF†R6ögGv&R&7FW&—6W"F†R†&æW76W2'Vâöà¢òòF†BÖV7W&VB’ã‚×2(	Bv†–6‚—2g&ÖR'VFvWB7VçBöâÆ–v‡F–ærâ6òF†P¢òòÖ6²Âv†–6‚FV6–FW2v†B6†R6â4TRæBF†W&Vf÷&R†÷rF†R&ööÒÆ—2À¢òò'Vç2Væ6öæF—F–öæÆÇ“²F†RFF—F—fRvÆ÷r&–FW2F†R6ÖR&–6„²F–Â2F†P¢òò&6¶w&÷VæBFWF‚ÆFRæBfFW2÷WBf—'7BöâÖ6†–æRF†B—0¢òò7G'VvvÆ–ærâF&²6fRv—F†÷WB—G2vÆ÷r—2F&²6fRâF&²6fP¢òòv—F†÷WB—G2Ö6²—2Æ—B6÷'&–F÷"Âv†–6‚—2F†R'VrF†—2f—†W2à¢6öç7BvÆ÷t²Ò‡G—Vöb&–6„²ÓÓÒvçVÖ&W"rò&–6„²¢“°¢6öç7BvÆ÷rÒvÆ÷t²âã#°¢òò÷fW"F†Rv†öÆRf–Wr…tõ$ÄEõd”Us¢v–FW"F†â“cv†VâF†Rv÷&ÆB—2G&vâ¦ööÖVB÷WB¢6öç7BbÒtõ$ÄEõd”Us°¢6öç7B2ÒD$µõròbçs²òòv÷&ÆB‚ÓâÖ6²€¢6öç7B÷‚ÒÖF‚ç&÷VæB†6Õ5‚‚’²bç‚’Â÷’ÒÖF‚ç&÷VæB†6Õ5’‚’²bç’“°¢G‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢G‚æf–ÆÅ7G–ÆRÒ–æFö÷"ò”åEõD”åB¢D$µõD”åC²G‚æf–ÆÅ&V7BƒÂÂD$µõrÂD$µô‚“°¢G‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvFW7F–æF–öâÖ÷WBs°¢–b†vÆ÷r’°¢Ç‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢Ç‚æ6ÆV%&V7BƒÂÂD$µõrÂD$µô‚“°¢Ç‚ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢Ð ¢6öç7B6†F÷rÒ6†F÷u7&—FR‚“°¢f÷"†6öç7BÂöb†–æFö÷"ò–çFW&–÷$Æ–v‡DÆ—7B‚’¢6fTÆ–v‡DÆ—7B‚’’’°¢6öç7B7‚Ò„Âç‚Ò÷‚’¢2Â7’Ò„Âç’Ò÷’’¢2Â"ÒÂç"¢3°¢òòöfb×67&VVâÆ–v‡G27F–ÆÂ6÷VçC¢vÆ÷rv†÷6R6VçG&R—27BF†RVFvR—0¢òòW†7FÇ’†÷r&ööÒFVÆÇ2–÷RF†W&R—26öÖWF†–ær÷fW"F†W&P¢–b‡"ÃÒÇÂ7‚Â×"ÇÂ7’Â×"ÇÂ7‚âD$µõr²"ÇÂ7’âD$µô‚²"’6öçF–çVS°¢G‚ævÆö&ÄÇ†ÒÂæ†&C°¢G‚æG&t–ÖvR‡6†F÷rÂ7‚Ò"Â7’Ò"Â"¢"Â"¢"“°¢–b‚vÆ÷r’6öçF–çVS°¢Ç‚ævÆö&ÄÇ†ÒÖF‚æÖ–âƒÂÂæÆ—B“°¢Ç‚æG&t–ÖvR†Æ–v‡E7&—FR„Âç&v"’Â7‚Ò"Â7’Ò"Â"¢"Â"¢"“°¢Ð¢G‚ævÆö&ÄÇ†Ò²Ç‚ævÆö&ÄÇ†Ò° ¢òòF†R6†F÷rÆFR—2d”ÄÄTBv—F‚F†RF–çBæBF†R†öÆW2&R7WB÷WBöb—BÀ¢òò6òöæR&Æ—BÆ—2F†RVæÆ—B'BF÷vâ–âW†7FÇ’F†R&–v‡B6öÆ÷W"âf–ÆÆ–æp¢òò&Æ6²æBF–çF–ærgFW'v&G2v÷VÆB†fRF–çFVBF†RÆ—B†öÆW2Föòà¢òð¢òòäò6WEG&ç6f÷&Ò„U$RâF†R&6¶'VffW"—2&W6—¦VB'’F†RVÆ—G’F–À¢òò†§2÷W&bæ§26WG27bçv–GF‚Ò“c¢'2’æBF†R6öçFW‡B6'&–W2F†B66ÆRÀ¢òò6ò“cƒSC—2F†RÆöv–6Âg&ÖRæB&W6WGF–ærF†RÖG&—‚v÷VÆBG&rF†P¢òò6†F÷r–çFò6÷&æW"öb—BâÆ–v‡E72æBG&u67&VVäÆ–gB&÷F‚f–ÆÅ&V7@¢òòÃÃ“cÃSCf÷"F†R6ÖR&V6öã²F†—2föÆÆ÷w2F†VÒà¢2ç6fR‚“°¢2ævÆö&ÄÇ†Ò–æFö÷"ò”åEô²¢D$µô³°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢2æG&t–ÖvR†F&´7bÂbç‚Âbç’ÂbçrÂbæ‚“°¢–b†vÆ÷r’°¢2ævÆö&ÄÇ†Ò†–æFö÷"ò”åEôDB¢D$µôDB’¢vÆ÷t³°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2æG&t–ÖvR†Æ—D7bÂbç‚Âbç’ÂbçrÂbæ‚“°¢Ð¢2ç&W7F÷&R‚“°§Ð¢òòD„RD…$TRåTÔ$U%2D„BDT4”DR„õrd"D„R$4´u$õTäB•2U4„TB$4²ÂæÖV@¢òò6òF†W’6â&RÖV7W&VBæB7vWB‡FööÇ2öw&FW7vVWæ6§2’–ç7FVBöbwVW76VBà¢òòwVW76–ær—2v†B&öGV6VBF†Rg&ÖRF†R÷væW"&W÷'FVB2'FöööööòF&²æ@¢òòfFVB"ÂæBF†RwVW76–ær†B6–væGW&S¢F†R&6¶w&÷VæBv27'W6†VBFò¢òòFVçF‚öb—G2fÇVRæB“BRöb—G26öÆ÷W"ÂæBF†VâF†R45$TTâÄ”eBWBw&W¢òò&6²÷fW"F†Rv†öÆRg&ÖRFò6ö×Vç6FRâ7'W6‚ÇW2Æ–gB—2F†RW†7B&V6—P¢òòf÷"fFVB(	B—B&VÖ÷fW2F†R–7GW&RæBF†Vâ&—6W2F†RfÆö÷"—Bv2&VÖ÷fV@¢òòFòà¢òð¢òòF†RÆw2F†W6R6W'fR†fR6V–Æ–ærÂæBF†RÖV7W&VÖVçG2vW&Ræ÷v†W&RæV ¢òò—C¢*s’ãÆÆ÷w2F†R&6¶w&÷VæBÆæRWFò#RRÇVÖ–ææ6RæB—Bv26—GF–æp¢òòB‚Ó2Â*s’ãBÆÆ÷w2"6‡&öÖæB—Bv2B2Órâ†ÆbF†RW&Ö—GFVBÆ–v‡@¢òòæBV'FW"öbF†RW&Ö—GFVB6öÆ÷W"ÂF‡&÷vâv’f÷"æ÷F†–ærà¦ÆWB$uôDU4BÒãƒ²òò†÷r×V6‚6‡&öÖF†Rf"ÆæRv—fW2W ¦ÆWB$uõ4•BÒãSS²òò†÷r†&BF†Rf"ÆæR—26BF÷vã¢VçF÷V6†VBÂgVÆÂv6€¦ÆWB$uô„¤RÒã3²òòF†RfV–ÂF†B¶VW2F—7Fæ6Rg&öÒ&VF–ær2VæFW&W‡÷7W&P¦ÆWB$uõD”åBÒãc#²òò†÷r×V6‚öbF†R¦öæR‡VR7W'f—fW2F†RF&¶Væ–ærƒÒw&W’¢òòäBD„R52„2Dò´äõrt„B•2$T„”äB•Bà¢òð¢òòF†—2w&FRv2w&—GFVâf÷"F†R$ô4TEU$Â&6¶G&÷(	B&æG2öbÖ6†–æR6—G¢òòG&vâ–â6öFRÂv†–6‚'&—fVBFöò'&–v‡BæBFöò6GW&FVBæBæVVFVBW6†–æp¢òò&6²â—BF†Vâ&âÂVæ6†ævVBæBBgVÆÂ7G&VæwF‚Â÷fW"F†RWF†÷&V@¢òò–çF–æw22vVÆÂâ†÷Föw&†VB7FW'’7FW‡FööÇ2öw&FW7vVWæ6§2æBF†P¢òòÆ–W"6æ6†÷G2F†Bf÷VæBF†—2’ÂF†RvFR–çF–ær'&—fW2v&ÒÂ'W7G’æ@¢òò6ö×ÆWFVÇ’&VF&ÆRÂF†RFW6GW&F–öâF¶W2—G26öÆ÷W"ÂæBF†R×VÇF—Ç¢òòF¶W2GvòF†—&G2öb—G2Æ–v‡C¢v†B&V6†W2F†RÆ–W"—2F†RfÆBFVÂ×W&°¢òòF†R÷væW"6VçB67&VVç6†÷BöbÂv—F‚F†RFö÷"†R6¶VB&÷WB–çf—6–&ÆR–â—Bà¢òð¢òò–çF–ærÇ&VG’6öçF–ç2—G2÷vâW&–ÂW'7V7F—fRâF†RvFRÆFR—0¢òò–çFVBv—F‚†¦RÂv—F‚FWF‚ÂæBv—F‚v&ÒÆ–v‡B&V†–æBF†RFö÷'2(	BF†@¢òò—2v†BF†R'&–Vb6¶VB†–vw6f–VÆBf÷"æB—B—2v†B6ÖR&6²âw&F–ær—@¢òòv–â—2æ÷BFWF‚Â—B—2&W–çF–ærÂæB%Eô$”$ÄR*s—2W‡Æ–6—B&÷WBv†ð¢òò÷vç2F†R–çBâ6òF†R72¶VW2—G2gVÆÂ7G&VæwF‚÷fW"&ö6VGW&Âw&÷Væ@¢òòæBvöW2Æ–v‡B÷fW"âWF†÷&VBÆFS¢Væ÷Vv‚Fò6VB—B&V†–æBF†P¢òòÆ–f–VÆBÂæ÷BVæ÷Vv‚FòF¶R—Bv’à¢òòD„RdõTäE%’DT4”DU2D„R4…$ôÔåTÔ$U"ÂæB—BÇv—2F–B(	BF†Ræ÷FRF†—0¢òò72v2w&—GFVâVæFW"6—26òâ¦öæR2—2ÖöÇFVâ—&öã¢—G2–çF–ær—2F†P¢òòÖ÷7B6GW&FVB7W&f6R–âF†RvÖRÂæBFW6GW&F–öâvVæW&÷W2Væ÷Vv‚Fð¢òòv—fRF†RÖVF÷w2—G2'W7B&6²ÆVfW2F†Rf÷VæG'’w2vÆÂBF†R*s’ãBÆ–Ö—@¢òòv†–ÆRWfW'’÷F†W"&ööÒ6—G26öÖf÷'F&Ç’VæFW"—Bâ6òF†R7G&VæwF‚—2W ¢òò¦öæR&F†W"F†âöæRçVÖ&W"&VçBVçF–ÂF†Rv÷'7B&ööÒ76W2(	Bv†–6‚—2†÷p¢òòWfW'’÷F†W"&ööÒÆ÷7B—G26öÆ÷W"–âF†Rf—'7BÆ6Rà¢òò##bÓ‚Ó#S¢G&÷VBg&öÒãCóã“"(	B6VRF†Ræ÷FR÷fW"d•5Dõ4TBâ–çFV@¢òòÆFR'&—fW2Ç&VG’w&FVB'’F†R–çFW#²F†R72¶VW2öæÇ’Væ÷Vv‚†öÆ@¢òòF†B6†R7F–ÆÂ&VG2–âg&öçBöb—Bà¦ÆWB$uô%EôDU4BÒãRÂ$uô%Eõ4•BÒã‚Â$uô%Eô„¤RÒã°¦6öç7B$uô%EôDU4Eõ¤ôäRÒ²3¢ã3Ó°¦6öç7B$uô%Eõ4•Eõ¤ôäRÒ²3¢ãCRÓ°¦gVæ7F–öâ&uÆæU72‚’°¢6öç7BÂÒ¤ôäUôÄ”t…E´rç&ööÔFVbç¦öæUÓ°¢–b‚Â’&WGW&ã°¢6öç7B·w"ÂvrÂv%ÒÒÂçv6ƒ°¢òò„õr„$BD„•252U4„U2DUTäE2ôât„B•2$T„”äBD„Re$ÔRÂæBF†W&P¢òò&RGvòv—2—B6â&Rw&öærâ&÷F‚vW&R&W÷'FVBÂg&öÒ÷÷6—FRVæG2Âæ@¢òò&÷F‚&RF†R6ÖRÖ—7F¶S¢w&FRw&—GFVâf÷"öæR¶–æBöb&6¶G&÷'Vææ–æp¢òòBgVÆÂ7G&VæwF‚÷fW"æ÷F†W"à¢òð¢òòU$”ÂU%5T5D•dR•2$õUBD•5Dä4RÂäBâ”åDU$”õ"„2äôäRâ÷WFFö÷'0¢òòF†RÆrÖöFVÇ2F†R&VÂF†–ær(	B¶–ÆöÖWG&W2öb—"&WGvVVâ†W"æBF†P¢òò6·–Æ–æRâ–âF†RG&FW"w2FVâF†R&f"ÆæR"—2F†RvÆÂ6†R—27FæF–ær¢òòÖWG&Rg&öÒÂæB7G&—–ær—G26‡&öÖæB×VÇF—Ç––ær—BF÷vâFöW2æ÷BW6€¢òò—B–çFòF†RF—7Fæ6RÂ—BGW&ç2F†R&ööÒ6†R—2–ç6–FR–çFòw&W¢òò†÷Föw&‚öb6öÖWv†W&RVÇ6S¢&2–b’vÒÆöö¶–ærBg&ÖVB–ÖvR–ç7FV@¢òòöbâ7GVÂ&6¶w&÷VæBöbF†R7GVÂ6†÷"à¢òð¢òòäBâUD„õ$TB”åD”ärÅ$TE’4ôåD”å2•E2õtââF†RvFRÆFR—0¢òò–çFVBv—F‚†¦RÂv—F‚FWF‚æBv—F‚v&ÒÆ–v‡B&V†–æBF†RFö÷'2À¢òò&V6W6RF†B—2v†BF†R'&–Vb6¶VB†–vw6f–VÆBf÷"â†÷Föw&†VB7FW'¢òò7FWÂ—B'&—fW2v&ÒæB6ö×ÆWFVÇ’&VF&ÆRæBF†—272F¶W2—B&6°¢òòöfc¢v†B&V6†VBF†RÆ–W"v2F†RfÆBFVÂ×W&²–âF†R÷væW"w0¢òò67&VVç6†÷BÂv—F‚F†RFö÷"†R6¶VB&÷WB–çf—6–&ÆR–â—Bâw&F–ær¢òò–çF–ærv–â—2æ÷BFWF‚Â—B—2&W–çF–ærÂæB%Eô$”$ÄR*s—0¢òòW‡Æ–6—B&÷WBv†ò÷vç2F†R–çBà¢òð¢òò6òF†RÆr—2¶WBæB—G25E$TäuD‚—2gVæ7F–öâöbv†B—B—2w&F–ærà¢òò&ö6VGW&Âw&÷VæB÷WFFö÷'2F¶W2—B–âgVÆÃ²vÆÂ6†R—27FæF–æræW‡BFð¢òòæB–çFVBÆFRF¶Rg&7F–öâ(	BVæ÷Vv‚6W&F–öâF†B6†R7F–ÆÀ¢òò&VG2–âg&öçBöb—BÂæ÷v†W&RæV"Væ÷Vv‚Fò6VæB—BFòæ÷F†W"6÷VçG'’à¢6öç7B–ç"Ò„rç&ööÔFVbbbrç&ööÔFVbæ–æFö÷"“°¢6öç7B–çFVBÒrå÷f—7F–çFVBÓÓÒrç&ööÔ–C²òòG&u¦öæUf—7F6—26òF—&V7FÇ¢6öç7B6ögBÒ–ç"ÇÂ–çFVC°¢6öç7B¦âÒrç&ööÔFVbç¦öæS°¢6öç7B'DFW6BÒ„$uô%EôDU4Eõ¤ôäRbb$uô%EôDU4Eõ¤ôäU·¦åÒ’ÇÂ$uô%EôDU4C°¢6öç7B'E6—BÒ„$uô%Eõ4•Eõ¤ôäRbb$uô%Eõ4•Eõ¤ôäU·¦åÒ’ÇÂ$uô%Eõ4•C°¢6öç7BDU4BÒ–ç"òã#B¢–çFVBò„rç&ööÔFVbæ6fRòÖF‚æÖ‚‚ã3Æ'DFW6B’¢'DFW6B’¢$uôDU4C°¢6öç7B4•BÒ–ç"òã‚¢–çFVBò„rç&ööÔFVbæ6fRòÖF‚æÖ‚‚ã#RÆ'E6—B’¢'E6—B’¢$uõ4•C°¢6öç7B„¤RÒ–ç"òãB¢–çFVBò$uô%Eô„¤R¢$uô„¤S°¢2ç6fR‚“°¢òò(	BVÆÂF†R6‡&öÖ÷W@¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6GW&F–öâs°¢2æf–ÆÅ7G–ÆRÒv‡6ÂƒÃRÃSR’s°¢òòãc"ÆVgBF†Rf÷VæG'’BsbæBãƒ"BSböâF†R$TÄD•dR6‡&öÖÖV7W&P¢òòF†Bv2ÆFW"f÷VæBFò&RÖVæ–ævÆW72öâF&²—†VÇ3²öâF†R'6öÇWFRöæP¢òòF†—2f–ÆRÖV7W&W2v—F‚æ÷rÂã“Bv26÷7F–ærF†R&6¶w&÷VæBæV&Ç’ÆÂö`¢òò—G26öÆ÷W"Fò7F’V'FW"VæFW"Æ–Ö—B—B6÷VÆBæ÷B†fR&V6†VBà¢2ævÆö&ÄÇ†ÒDU4C°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢òò"(	B6—B—BF÷vâ–âfÇVRÂF÷v&BF†R¦öæRw2÷vâ6†F÷r&F†W"F†âFòw&W’à¢òð¢òòD„RD”åB•2ÕUDTB$Tdõ$R•BD$´Tå2Âv†–6‚—2F†RF–ffW&Væ6R&WGvVVâFWF€¢òòæB&W–çF–ærâ×VÇF—Ç’'’4EU$DTB6öÆ÷W"FöW2æ÷BF–Ò–7GW&RÂ—@¢òò&Ww&—FW2—C¢¦öæRw2v6‚—2³#Ã“ÃsUÒÂ6ò—G2&VB6†ææVÂ—2ãc2ö`¢òò—G2w&VVâv†FWfW"7G&VæwF‚—B—2W6VBBÂæBWfW'’v&ÒÆFR–âF†P¢òòÖVF÷w2Æ÷7B3rRöb—G2&VB&Vf÷&Rç—F†–ærVÇ6RF÷V6†VB—BâF†R†¦R&VÆ÷p¢òò†2×WFVB—G6VÆbF÷v&B—G2÷vâÖVâ6–æ6R—Bv2w&—GFVâÂf÷"W†7FÇ’F†—0¢òò&V6öã²F†RF&¶Væ–æræWfW"F–Bâ–æFö÷'2—BvöW2F÷v&Bv&ÒÆ×6†F÷p¢òò–ç7FVBöbF†R¶–ævFöÒw2÷WFFö÷"Æ–v‡B(	BF†R6÷&æW'2öbÆ—Bv÷&·6†÷&P¢òò'&÷vâÂæ÷BFVÂà¢òð¢òòäB4•F•25E$TäuD‚äõrÂt„”4‚•Bt2äõBâ—BW6VBFò44ÄRF†Rv6€¢òò6öÆ÷W"ÂæBv6‚—2Ç&VG’&÷WBãböbv†—FR(	B6ò6—BÒÂv†–6€¢òò&VG2Æ–¶R&ÆVfR—BÆöæR"Â7F–ÆÂ×VÇF—Æ–VBF†Rg&ÖR'’ƒãSÂãs"À¢òòãcr“¢3RRF&¶Væ–æræB†&B7WBFò&VBF†BæòfÇVRöbF†R¶æö ¢òò6÷VÆBGW&âöfbâF†B—2v‡’6ögFVæ–ær—Bg&öÒãC"Fòã“"6†ævVBF†P¢òòçVÖ&W"æBæWfW"F†R–7GW&Râ–çFW'öÆFVBg&öÒt„•DR–ç7FVBÂÖVç0¢òòVçF÷V6†VBæBÖVç2F†RgVÆÂv6‚Âv†–6‚—2v†B7G&VæwF‚—2à¢6öç7BGrÒ–ç"ò³#SÂ#3"Â#EÒ¢·w"ÂvrÂv%Ó°¢6öç7BFÖVâÒ‡Gu³Ò²Gu³Ò²Gu³%Ò’ò3°¢6öç7B×WFRÒ‡b’Óâb¢ƒÒ$uõD”åB’²FÖVâ¢$uõD”åC°¢6öç7BF÷v&BÒ‡b’ÓâÖF‚ç&÷VæBƒ#SRÒƒ#SRÒ×WFR‡b’’¢4•B“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒv×VÇF—Ç’s°¢2ævÆö&ÄÇ†Ò°¢2æf–ÆÅ7G–ÆRÒw&v"‚r²F÷v&B‡Gu³Ò’²rÂr²F÷v&B‡Gu³Ò’²rÂr²F÷v&B‡Gu³%Ò’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢òò2(	BæBF†R†¦RF†B¶VW2—Bg&öÒ&VF–ær2VæFW&W‡÷7W&Râ*s’ã6·2f÷ ¢òòRÓS²F†RF÷öbF†Rg&ÖR—2gW'F†W7Bv’æBF¶W2F†RÖ÷7Bà¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s°¢òòF†R†¦R—2ÕUDTB&Vf÷&R—B—2Æ–BF÷vââ–çF–ærF†R¦öæRw2÷vâv6‚öà¢òòæVBWBF†R6‡&öÖ7G&–v‡B&6³¢÷fW"&6¶w&÷VæBÇ&VG’F&¶VæVBFð¢òòã’RÇVÖ–ææ6RÂ2RöbF†Rf÷VæG'’w26GW&FVB÷&ævRÖV7W&VBsRöâÆp¢òòF†B6·2f÷"3BâF—7Fæ6R&VÖ÷fW26öÆ÷W#²†¦RF†BFG2—B—2Æ×à¢6öç7B‡¢Ò‡b’ÓâÖF‚ç&÷VæB‡b¢ãC"²‚‡w"²vr²v"’ò2’¢ãS‚“°¢6öç7B‡"Ò‡¢‡w"’Â†s"Ò‡¢‡vr’Â†"Ò‡¢‡v"“°¢6öç7B‚Ò2æ7&VFTÆ–æV$w&F–VçBƒÂÂÂSC“°¢òò&&VÇ’ç’†¦R–æFö÷'2(	B†¦R—27W7VæFVB—"ÂæBF†W&R&Rf÷W"ÖWG&W0¢òòöb—B–â6†V@¢‚æFD6öÆ÷%7F÷ƒÂw&v&‚r²‡"²rÂr²†s"²rÂr²†"²rÂr²„¤R²r’r“°¢‚æFD6öÆ÷%7F÷ƒÂw&v&‚r²‡"²rÂr²†s"²rÂr²†"²rÂr²„„¤R¢ã3’çFôf—†VBƒ2’²r’r“°¢2æf–ÆÅ7G–ÆRÒƒ°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢òòââææB'&V²F†R—F6‚â÷fW&Æ’¶VW2Ö–BÖw&W’æWWG&ÂÂ6òF†—2öæÇ¢òòW6†W2F†R&6¶w&÷VæBw2÷vâfÇVW2'B(	B—BæWfW"F–çG2—Bâ”åD”äp¢òòFöW2æ÷BæVVB—C¢F†RÖ÷GFÆRW†—7G26ò&ö6VGW&ÆÇ’&WVFVB&6¶G&÷ ¢òò6ææ÷BÖF6‚—G6VÆb7&÷7267&VVâŒ*sãr’ÂæB–çFVBÆFR†2—G0¢òò÷vâÆ–v‡BööÆ–ær–â—BÇ&VG’à¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒv÷fW&Æ’s°¢2ævÆö&ÄÇ†Ò–çFVBòãC"¢ãSS°¢2æG&t–ÖvR†&tÖ÷GFÆR‚’ÂÂ“°¢2ç&W7F÷&R‚“°¢2ævÆö&ÄÇ†Ò°§Ð ¢òòöæR×—†VÂ×v–FR66†VBw&FR¶VW266VæRÆ–v‡F–ær6ö†W&VçBWfVâv†Và¢òò&ÆööÒæBF†RW‡G&&6¶w&÷VæB6÷’&RG&÷VB'’F†RW&f÷&Öæ6R'VFvWBà¦6öç7B¤ôäUôu$DUô44„RÒæWrÖ‚“°¦gVæ7F–öâ¦öæTÆ–v‡Dw&FR„ÂÂVÆ—G’’°¢6öç7B7G&VæwF‚Òã3R²ãcR¢„ÖF‚ç&÷VæB†6Æ×‡VÆ—G’ÂÂ’¢3"’ò3"“°¢6öç7B¶W’Ò¥4ôâç7G&–æv–g’…´Âæg&öÒÂÂçv6‚ÂÂæ²Â7G&VæwF…Ò“°¢–b…¤ôäUôu$DUô44„Ræ†2†¶W’’’&WGW&â¤ôäUôu$DUô44„RævWB†¶W’“°¢6öç7B7bÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“²7bçv–GF‚Ò²7bæ†V–v‡BÒSC°¢6öç7B7G‚Ò7bævWD6öçFW‡B‚s&Br“°¢6öç7BrÒ7G‚æ7&VFTÆ–æV$w&F–VçBƒÂSC¢Âæg&öÒÒ##ÂÂSC“°¢6öç7BÆ–gBÒbÓâÖF‚ç&÷VæBƒ#SRÒƒ#SRÒb’¢Âæ²¢7G&VæwF‚“°¢ræFD6öÆ÷%7F÷ƒÂw&v"ƒ#SRÃ#SRÃ#SR’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v"‚r²Âçv6‚æÖ†Æ–gB’æ¦ö–â‚rÂr’²r’r“°¢7G‚æf–ÆÅ7G–ÆRÒs²7G‚æf–ÆÅ&V7BƒÂÂÂSC“°¢–b…¤ôäUôu$DUô44„Rç6—¦RãÒ#Sb’¤ôäUôu$DUô44„Ræ6ÆV"‚“°¢¤ôäUôu$DUô44„Rç6WB†¶W’Â7b“°¢&WGW&â7c°§Ð¦gVæ7F–öâÆ–v‡E72…’°¢6öç7BÂÒ¤ôäUôÄ”t…E´rç&ööÔFVbç¦öæUÓ°¢–b‚Â’&WGW&ã°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒv×VÇF—Ç’s°¢2æG&t–ÖvR‡¦öæTÆ–v‡Dw&FR„ÂÂ&–6„²’ÂÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢2ævÆö&ÄÇ†Ò°¢òò&ÆööÒ&VÖ–ç2–âG&uv÷&ÆDg&ÖRÂ&Vf÷&RF†R66W76–&–Æ—G’Æ–gBà§Ð ¦gVæ7F–öâF–ÕæVÂ‡‚Â’ÂrÂ‚’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒbÃÃbÃãƒ‚’s²'"†2Â‚Â’ÂrÂ‚Â"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã#Ã#SRÃã3R’s²2æÆ–æUv–GF‚ÒãS²'"†2Â‚Â’ÂrÂ‚Â"“²2ç7G&ö¶R‚“°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò6†&7FW"÷'G&—G2â&÷F‚&RG&vâ–âöæRæ÷&ÖÆ—6VB76R‡&÷Vv†Ç’+v–FRÀ¢òòÓ##ââ³“bFÆÂÂ÷&–v–â&WGvVVâF†RW–W2’6òF†R6ÖR6öFR6W'fW2F†R&–rF—FÆP¢òòÖ66÷BæBF†R6ÖÆÂ6†&7FW"×6VÆV7B÷'G&—C²72FWF–ÃÖfÇ6RFòG&÷F†P¢òòf–æRv÷&²F†BGW&ç2Fò×W6‚B÷'G&—B6—¦Rà¢òð¢òò&÷F‚föÆÆ÷r5Dõ%’æÖBw2'B'VÆW3¢&VBÆ–v‡BÖVç2–æfV7FVBÂ6òæ÷F†–ærg&–VæFÇ¢òòvÆ÷w2&VB(	B…¤BÓ“’&VG2FVÂÂF†R†W&ò&VG2vöÆBÂæBF†R7&–×6öâ7&W7B—0¢òò–vÖVçB&F†W"F†âVÖ—76–öââæ÷F†–ær†W&R—2æWrÂ6ò&÷F‚6''’vV"à¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò6÷'&V7FVBFòF†R&VfW&Væ6R6†VWC¢…¤BÓ“’—2t„•DR4U$Ô”2÷fW"''W6†VB7FVVÀ¢òòv—F‚÷†–F—¦VB'&öç¦Rf—GF–æw2æB7–âÆ–v‡B(	Bæ÷BF†RF&²&ÇVR×FVÂ6†Rv2à¦6öç7B…¤EõÒ²6÷&S¢r363s3rÂ6†FS¢r3f#ccVBrÂÖ–C¢r63&&6RrÂÆ—C¢r6c&VVSbrÂvÆ÷s¢r36fC†VRrÓ°¦6öç7Bu$õÒ²6÷&S¢r3##c&"rÂ6†FS¢r33363CBrÂÖ–C¢r3FSVcBrÓ°¦6öç7B%%¥õÒ²6÷&S¢r3&#c"rÂ6†FS¢r3VcCS#rÂÖ–C¢r3–sS3BrÂÆ—C¢r6C–#SfrÂvÆ÷s¢r6ffC“†rÓ°¦6öç7B5$UõÒ²6÷&S¢r3VS#"rÂ6†FS¢r6ƒ3#62rÂÖ–C¢r6SCƒFbrÂÆ—C¢r6c#ƒƒvbrÓ° ¦gVæ7F–öâ‡¦E6·VÆÅ‡‚’°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚ÓC‚ÂÓ“"“°¢‚æ&W¦–W$7W'fUFò‚Ó#ÂÓÂ#ÂÓÂC‚ÂÓ“"“°¢‚æ&W¦–W$7W'fUFòƒƒbÂÓsÂBÂÓ3bÂBÂ“°¢‚æÆ–æUFòƒ"Âb“²‚æÆ–æUFòƒ“‚Â#B“°¢‚æ&W¦–W$7W'fUFòƒ“BÂS"ÂsBÂsBÂCBÂƒB“°¢‚æ&W¦–W$7W'fUFòƒ#BÂ“"ÂÓ#BÂ“"ÂÓCBÂƒB“°¢‚æ&W¦–W$7W'fUFò‚ÓsBÂsBÂÓ“BÂS"ÂÓ“‚Â#B“°¢‚æÆ–æUFò‚Ó"Âb“²‚æÆ–æUFò‚ÓBÂ“°¢‚æ&W¦–W$7W'fUFò‚ÓBÂÓ3bÂÓƒbÂÓsÂÓC‚ÂÓ“"“°¢‚æ6Æ÷6UF‚‚“°§Ð¦gVæ7F–öâ‡¦DV%‡‚ÂF—"’°¢‚ç6fR‚“²‚ç66ÆR†F—"Â“°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFòƒ3bÂÓsb“²‚çVG&F–47W'fUFòƒSbÂÓ3ÂsBÂÓsb“²‚çVG&F–47W'fUFòƒBÂÓBÂ“"ÂÓc“°¢‚æ6Æ÷6UF‚‚“²‚ç&W7F÷&R‚“°§Ð¦gVæ7F–öâ‡¦DW–U‡‚’°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚Ó#RÂ“²‚çVG&F–47W'fUFò‚Ó#ÂÓ"Â"ÂÓ2“²‚çVG&F–47W'fUFòƒ#2ÂÓ2Â#‚ÂÓB“°¢‚çVG&F–47W'fUFòƒ#2ÂÂ"Â“²‚çVG&F–47W'fUFò‚Ó#ÂÂÓ#RÂ“°¢‚æ6Æ÷6UF‚‚“°§Ð¢òò…¤BÓ““¢Ö–çFVææ6RVæ—BÂæ÷B6öÆF–W"(	B&÷VæBÖFöÖ–æçB6·VÆÂÂÆWfVÂ'&÷ræ@¢òòÆW'B†æ÷Bæ'&÷vVB’W–W2âF†R7–ÖÖWG'’—2&W—"F6‚6†R&—fWFVBöâ†W'6VÆbà¦gVæ7F–öâG&tç–‡‚ÂFWF–Â’°¢‚ç6fR‚“²‚ç&÷FFR‚Óã2“°¢6öç7B6rÒ‚æ7&VFTÆ–æV$w&F–VçB‚Ó“ÂcÂ“Â““°¢6ræFD6öÆ÷%7F÷ƒÂ…¤Eõç6†FR“²6ræFD6öÆ÷%7F÷ƒÂ…¤Eõæ6÷&R“°¢‚æf–ÆÅ7G–ÆRÒ6s°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓCÃCB“²‚æÆ–æUFòƒCÃCB“²‚æÆ–æUFòƒS"Ã#“²‚æÆ–æUFò‚ÓS"Ã#“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó#bÃ“b“²‚çVG&F–47W'fUFò‚Ó“‚ÃbÂÓCbÃb“°¢‚æÆ–æUFòƒCbÃb“²‚çVG&F–47W'fUFòƒ“‚ÃbÃ#bÃ“b“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢òò6VvÖVçFVBF–ÂÂg&öÒF†R&VfW&Væ6R6†VWB(	B6W&Ö–2&VG2öâ7FVVÂ6&ÆP¢‚ç7G&ö¶U7G–ÆRÒÔBç7FVVÂæF&³²‚æÆ–æUv–GF‚ÒS°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒ“bÃS“²‚çVG&F–47W'fUFòƒS‚Ã#BÂSÃS‚“²‚ç7G&ö¶R‚“°¢f÷"†ÆWB’Ò²’Âc²’²²’°¢6öç7B²Ò’òRÂG‚Ò“b²ƒÖ²’¢ƒÖ²’£²ƒ"¢ƒÖ²’¦²£S‚²²¦²£S’ÒƒÖ²’¢ƒÖ²’£°¢6öç7B'‚ÒƒÖ²’¢ƒÖ²’£“b²"¢ƒÖ²’¦²£S‚²²¦²£S°¢6öç7B'’ÒƒÖ²’¢ƒÖ²’£S²"¢ƒÖ²’¦²£#B²²¦²£Sƒ°¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBæ6W&Ö–2Â'‚Ó‚Â'’Ó‚Â'‚³rÂ'’³‚Âã’Ò²£ãR“°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6R†'‚Â'’Â’Ò’£ãrÂ‚Ò’£ãbÂã2ÂÂr“²‚æf–ÆÂ‚“°¢Ð¢òò'&öç¦RæV6²6öÆÆ ¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBæ'&öç¦RÂÓCBÂ3bÂCÂc"“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓCBÃC“²‚æÆ–æUFòƒCBÃC“²‚æÆ–æUFòƒCÃc“²‚æÆ–æUFò‚ÓCÃc“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢ö66Â‡‚ÂÂCBÂS"Â"ÂãR“° ¢‚æf–ÆÅ7G–ÆRÒu$õç6†FS°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓcBÃ“²‚çVG&F–47W'fUFò‚Ó3bÂÓbÂÓƒbÃb“°¢‚çVG&F–47W'fUFò‚ÓCÃ#"ÂÓ‚ÃC“²‚çVG&F–47W'fUFò‚Ó“bÃ3ÂÓcÃ3b“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚æf–ÆÅ7G–ÆRÒu$õæ6÷&S°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Óc"ÃC“²‚çVG&F–47W'fUFò‚ÓbÃS‚ÂÓSÃ“"“°¢‚çVG&F–47W'fUFò‚Ó"ÃsbÂÓS‚Ãs"“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“° ¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBæ6W&Ö–2ÂÓcÂÓƒÂcÂÓcÂãƒR“°¢‡¦DV%‡‚ÂÓ“²‚æf–ÆÂ‚“²‡¦DV%‡‚Ã“²‚æf–ÆÂ‚“°¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBæ'&öç¦RÂÓ#ÂÓcÂ#ÂÓsÂã‚“°¢f÷"†6öç7BBöb²ÓÂÒ’°¢‚ç6fR‚“²‚ç66ÆR†BÃ“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒSÂÓƒ“²‚çVG&F–47W'fUFòƒcBÂÓ#bÃsbÂÓc“°¢‚çVG&F–47W'fUFòƒ“ÂÓ#ÃƒBÂÓs“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“²‚ç&W7F÷&R‚“°¢Ð¢–b†FWF–Â’°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ“Ã#3RÃ#3Ãã3’s²‚æÆ–æUv–GF‚Ò3°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒS‚ÂÓ‚“²‚æÆ–æUFòƒ“"ÂÓB“²‚ç7G&ö¶R‚“°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒ#BÃ#C2Ã#3ÃãR’s°¢f÷"†ÆWB’Ò²’Â3²’²²’²‚æ&Vv–åF‚‚“²‚æ&2ƒc"¶’£2ÂÓR¶’£RÂ"ÂÂr“²‚æf–ÆÂ‚“²Ð¢Ð ¢‚ç6fR‚“²‡¦E6·VÆÅ‡‚“²‚æ6Æ—‚“°¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBæ6W&Ö–2ÂÓ“bÂÓBÂƒ‚Âsb“°¢‚æf–ÆÅ&V7B‚ÓSÂÓ#Â3Â33“°¢òòF†RV'2æBF†R'&÷r6—B&÷fRF†Rf6RÂ6òF†W’67BöçFò—@¢ö66Â‡‚ÂÓc"ÂÓsÂCbÂ3BÂãCR“²ö66Â‡‚Âc"ÂÓsÂCbÂ3BÂãCR“°¢ö66Â‡‚ÂÂÓ#bÂ“bÂ#"Âã3R“°¢vV"‡‚Âµ²ÓƒBÂÓBÃuÒÅ³sÃ#bÃeÒÅ²Ó3ÃcBÃUÒÅ³S"ÂÓS"ÃUÕÒ“°¢–b†FWF–Â’°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒSÃ#RÃ#Ããb’s°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒCbÂÓ#"“²‚æÆ–æUFòƒ"ÂÓ"“²‚æÆ–æUFòƒ“bÃCB“²‚æÆ–æUFòƒC"Ã3"“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ#BÃ#C2Ã#3Ãã3B’s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒCbÂÓ#"“²‚æÆ–æUFòƒ"ÂÓ"“²‚ç7G&ö¶R‚“°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒ#BÃ#C2Ã#3ÃãSR’s°¢f÷"†ÆWB’Ò²’ÂC²’²²’²‚æ&Vv–åF‚‚“²‚æ&2ƒS"¶’£bÂÓb¶’£2ãBÂ"ã"ÂÂr“²‚æf–ÆÂ‚“²Ð¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ“Ã#3RÃ#3Ããb’s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓsÂÓs“²‚çVG&F–47W'fUFòƒÂÓ“Âs"ÂÓc‚“²‚ç7G&ö¶R‚“°¢Ð¢‚ç&W7F÷&R‚“° ¢‚ç6fR‚“²‡¦E6·VÆÅ‡‚“²‚æ6Æ—‚“°¢6öç7B&rÒ‚æ7&VFTÆ–æV$w&F–VçB‚ÓbÂÓbÂCÂCb“°¢&ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#BÃ#C2Ã#3Ã’r“²&ræFD6öÆ÷%7F÷ƒã‚Âw&v&ƒ#BÃ#C2Ã#3Ãã“"’r“°¢&ræFD6öÆ÷%7F÷ƒãS"Âw&v&ƒ#BÃ#C2Ã#3Ã’r“°¢‚ç7G&ö¶U7G–ÆRÒ&s²‚æÆ–æUv–GF‚Òƒ²‡¦E6·VÆÅ‡‚“²‚ç7G&ö¶R‚“°¢6öç7B&s"Ò‚æ7&VFTÆ–æV$w&F–VçBƒƒÂƒbÂÂb“°¢&s"æFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚ÃãC’r“²&s"æFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚Ã’r“°¢‚ç7G&ö¶U7G–ÆRÒ&s#²‚æÆ–æUv–GF‚ÒS²‡¦E6·VÆÅ‡‚“²‚ç7G&ö¶R‚“°¢‚ç&W7F÷&R‚“° ¢‚ç6fR‚“²‡¦E6·VÆÅ‡‚“²‚æ6Æ—‚“°¢‚æf–ÆÅ7G–ÆRÒ&×‡‚ÂÔBç7FVVÂÂÓ“"ÂÓS"Â“"ÂÓ#B“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó“"ÂÓS“²‚çVG&F–47W'fUFòƒÂÓ3bÂ“"ÂÓS“°¢‚æÆ–æUFòƒ“"ÂÓ#‚“²‚çVG&F–47W'fUFòƒÂÓRÂÓ“"ÂÓ#‚“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ##Ãs‚ÃBÃãSR’s²‚æÆ–æUv–GF‚Ò"ã#²òò'&öç¦RG&–Ð¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó“ÂÓC’“²‚çVG&F–47W'fUFòƒÂÓ3RÂ“ÂÓC’“²‚ç7G&ö¶R‚“°¢‚ç&W7F÷&R‚“° ¢‚ç6fR‚“²‡¦E6·VÆÅ‡‚“²‚æ6Æ—‚“°¢6öç7BvrÒ‚æ7&VFTÆ–æV$w&F–VçB‚ÓcÂ#BÂsÂƒB“°¢vræFD6öÆ÷%7F÷ƒÂu$õæÖ–B“²vræFD6öÆ÷%7F÷ƒÂu$õæ6÷&R“°¢‚æf–ÆÅ7G–ÆRÒvs°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó"Ã3“²‚çVG&F–47W'fUFòƒÃbÂ"Ã3“°¢‚æÆ–æUFòƒ"ÃS‚“²‚çVG&F–47W'fUFòƒÃ“bÂÓ"ÃS‚“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ“Ã#Ã#Ãã#b’s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó“‚Ã3"“²‚çVG&F–47W'fUFòƒÃ‚Â“‚Ã3"“²‚ç7G&ö¶R‚“°¢–b†FWF–Â’°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ“Ã#Ã#ÃãB’s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓcbÃC“²‚çVG&F–47W'fUFò‚Ó3ÃS‚ÂÓbÃsB“²‚ç7G&ö¶R‚“°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓCÃ3B“²‚çVG&F–47W'fUFò‚Ó‚ÃSBÂBÃs“²‚ç7G&ö¶R‚“°¢Ð¢‚ç&W7F÷&R‚“°¢‚æf–ÆÅ7G–ÆRÒu$õæÖ–C°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6R‚ÓsBÂCBÂRÂÂÓã3RÂÂr“²‚æf–ÆÂ‚“°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒ“Ã#Ã#Ãã‚’s°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6R‚Ós‚ÂCÂ‚ÂRÂÓã3RÂÂr“²‚æf–ÆÂ‚“° ¢òò†W"W–W2'VâF†R6ÖR6Vç6÷"2WfW'—F†–ærVÇ6R–âF†RFWF‡2(	B'WB7–âÀ¢òò&V6W6R6†R6ÆWBF‡&÷Vv‚F†R'&öF67BæB—BæWfW"&V6†VB†W ¢f÷"†6öç7B¶BÂ7‚Â2Â&÷EÒöbµ²ÓÂÓSÃãÃãÒÅ³ÃSÃã’ÂÓãÕÒ’°¢‚ç6fR‚“²‚çG&ç6ÆFR†7‚ÂÓ‚“²‚ç&÷FFR‡&÷B“²‚ç66ÆR†B§2Â2“°¢‚æf–ÆÅ7G–ÆRÒÔBç7FVVÂæFVW²‚ç6fR‚“²‚ç66ÆRƒã"Ãã3B“²‡¦DW–U‡‚“²‚æf–ÆÂ‚“²‚ç&W7F÷&R‚“°¢ö66Â‡‚ÂÂÂ3BÂ#ÂãR“°¢‚ç6†F÷t6öÆ÷"ÒÔBæ7–âæÖ–C²‚ç6†F÷t&ÇW"Ò##²‚æf–ÆÅ7G–ÆRÒÔBæ7–âæÖ–C°¢‡¦DW–U‡‚“²‚æf–ÆÂ‚“²‚ç6†F÷t&ÇW"Ò°¢‚æf–ÆÅ7G–ÆRÒÔBæ7–âæÆ—C²‚æ&Vv–åF‚‚“²‚æVÆÆ—6RƒbÂÓRÂ’Â2ã"ÂÓã"ÂÂr“²‚æf–ÆÂ‚“°¢‚ç&W7F÷&R‚“°¢Ð ¢‚æf–ÆÅ7G–ÆRÒÔBæ7–âæÖ–C²‚ç6†F÷t6öÆ÷"ÒÔBæ7–âæÖ–C²‚ç6†F÷t&ÇW"ÒC°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒÂÓƒB“²‚æÆ–æUFòƒ‚ÂÓsB“²‚æÆ–æUFòƒÂÓcB“²‚æÆ–æUFò‚Ó‚ÂÓsB“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç6†F÷t&ÇW"Ò°¢‚ç7G&ö¶U7G–ÆRÒÔBæ'&öç¦RæÖ–C²‚æÆ–æUv–GF‚Ò2ãS°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ós‚ÂÓc"“²‚çVG&F–47W'fUFò‚ÓbÂÓ#ÂÓƒ"ÂÓ#‚“²‚ç7G&ö¶R‚“°¢‚æf–ÆÅ7G–ÆRÒÔBæ7–âæÆ—C²‚ç6†F÷t6öÆ÷"ÒÔBæ7–âæÖ–C²‚ç6†F÷t&ÇW"Òc°¢‚æ&Vv–åF‚‚“²‚æ&2‚ÓƒÂÓ##ÂRãRÂÂr“²‚æf–ÆÂ‚“²‚ç6†F÷t&ÇW"Ò°¢‚ç&W7F÷&R‚“°§Ð ¦gVæ7F–öâ†VÆÕF…‡‚’°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚Ós"ÂÓ3B“°¢‚æ&W¦–W$7W'fUFò‚Ós"ÂÓ‚ÂÓ3‚ÂÓ3ÂÂÓ3“°¢‚æ&W¦–W$7W'fUFòƒ3‚ÂÓ3Âs"ÂÓ‚Âs"ÂÓ3B“°¢‚æ&W¦–W$7W'fUFòƒsbÂ‚Âs"ÂcÂSbÂ“b“°¢‚æÆ–æUFòƒ3Â“"“²‚çVG&F–47W'fUFòƒ#ÂS"ÂRÂ3“°¢‚æÆ–æUFò‚ÓRÂ3“²‚çVG&F–47W'fUFò‚Ó#ÂS"ÂÓ3Â“"“°¢‚æÆ–æUFò‚ÓSbÂ“b“°¢‚æ&W¦–W$7W'fUFò‚Ós"ÂcÂÓsbÂ‚ÂÓs"ÂÓ3B“°¢‚æ6Æ÷6UF‚‚“°§Ð¦gVæ7F–öâ†VÆÔW–U‡‚’°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚Ó3Âb“²‚çVG&F–47W'fUFò‚ÓBÂÓ"Â"ÂÓB“°¢‚çVG&F–47W'fUFòƒ3ÂÓ2Â32ÂÓ"“²‚çVG&F–47W'fUFòƒbÂ"ÂÓ‚Â2“°¢‚æ6Æ÷6UF‚‚“°§Ð¢òòF†RvæFW&W"öbF†RöG—76W“¢7V&RÖFöÖ–æçB6÷&–çF†–â†VÆÒ†VæGW&æ6R’Âv—F€¢òòF†R7&W7B7WÇ––ærF†RöæÇ’G–æÖ–26†Râ6ÇB×v÷&â(	BfW&F–w&—2–âF†R7&Wf–6W2à¦gVæ7F–öâG&t†W&õ‡‚ÂFWF–Â’°¢‚ç6fR‚“²‚ç&÷FFRƒã2“°¢6öç7B6rÒ‚æ7&VFTÆ–æV$w&F–VçB‚Ó“ÂcÂ“Â““°¢6ræFD6öÆ÷%7F÷ƒÂ%%¥õç6†FR“²6ræFD6öÆ÷%7F÷ƒÂ%%¥õæ6÷&R“°¢‚æf–ÆÅ7G–ÆRÒ6s°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó#bÃ“b“²‚çVG&F–47W'fUFò‚Ó“bÃ"ÂÓCBÃ“°¢‚æÆ–æUFòƒCBÃ“²‚çVG&F–47W'fUFòƒ“bÃ"Ã#bÃ“b“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“° ¢6öç7B6rÒ‚æ7&VFTÆ–æV$w&F–VçB‚ÓsÂÓ#ÂcÂÓc“°¢6ræFD6öÆ÷%7F÷ƒÂ5$UõæÆ—B“²6ræFD6öÆ÷%7F÷ƒãC"Â5$UõæÖ–B“²6ræFD6öÆ÷%7F÷ƒÂ5$Uõæ6÷&R“°¢‚æf–ÆÅ7G–ÆRÒ6s°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚Óƒ‚ÂÓb“°¢‚æ&W¦–W$7W'fUFò‚ÓbÂÓ#BÂÓSÂÓ#BÂÂÓ#B“°¢‚æ&W¦–W$7W'fUFòƒSÂÓ#BÂbÂÓ#BÂƒ‚ÂÓb“°¢‚æÆ–æUFòƒsÂÓ3“°¢‚æ&W¦–W$7W'fUFòƒsBÂÓBÂ3‚ÂÓ#‚ÂÂÓ#‚“°¢‚æ&W¦–W$7W'fUFò‚Ó3‚ÂÓ#‚ÂÓsBÂÓBÂÓsÂÓ3“°¢‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢–b†FWF–Â’°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ“ÃƒÃã#’s²‚æÆ–æUv–GF‚Ò"ãC°¢f÷"†ÆWB’ÒÓC²’ÃÒC²’²²’°¢6öç7BÒ’¢ã#ÒÖF‚å’ò#°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò„ÖF‚æ6÷2†’¢c"ÂÖF‚ç6–â†’¢sBÒSB“°¢‚æÆ–æUFò„ÖF‚æ6÷2†’¢“bÂÖF‚ç6–â†’¢‚ÒCb“°¢‚ç7G&ö¶R‚“°¢Ð¢Ð¢6öç7B6öÖ&rÒ‚æ7&VFTÆ–æV$w&F–VçB‚ÓCÂÓCÂCÂÓ‚“°¢6öÖ&ræFD6öÆ÷%7F÷ƒÂ%%¥õæÆ—B“²6öÖ&ræFD6öÆ÷%7F÷ƒÂ%%¥õç6†FR“°¢‚æf–ÆÅ7G–ÆRÒ6öÖ&s°¢‚æ&Vv–åF‚‚“°¢‚æÖ÷fUFò‚Ós"ÂÓ3"“²‚æ&W¦–W$7W'fUFò‚ÓsbÂÓbÂÓ3‚ÂÓ3"ÂÂÓ3"“°¢‚æ&W¦–W$7W'fUFòƒ3‚ÂÓ3"ÂsbÂÓbÂs"ÂÓ3"“°¢‚æÆ–æUFòƒcÂÓ3B“²‚æ&W¦–W$7W'fUFòƒc"ÂÓ“‚Â3"ÂÓ#ÂÂÓ#“°¢‚æ&W¦–W$7W'fUFò‚Ó3"ÂÓ#ÂÓc"ÂÓ“‚ÂÓcÂÓ3B“°¢‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“° ¢6öç7BrÒ‚æ7&VFTÆ–æV$w&F–VçB‚Ó“"ÂÓ#BÂƒBÂs‚“°¢ræFD6öÆ÷%7F÷ƒÂ%%¥õæÆ—B“²ræFD6öÆ÷%7F÷ƒã#‚Â%%¥õæÖ–B“°¢ræFD6öÆ÷%7F÷ƒãcÂ%%¥õç6†FR“²ræFD6öÆ÷%7F÷ƒÂ%%¥õæ6÷&R“°¢‚ç6fR‚“²†VÆÕF…‡‚“²‚æ6Æ—‚“°¢‚æf–ÆÅ7G–ÆRÒs²‚æf–ÆÅ&V7B‚ÓSÂÓ#Â3Â33“°¢–b†FWF–Â’°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒs‚Ã#"Ã“’Ãã3’s°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6R‚ÓS‚ÂCBÂ#Â2ÂãBÂÂr“²‚æf–ÆÂ‚“°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6RƒCBÂcbÂRÂ’ÂÓã2ÂÂr“²‚æf–ÆÂ‚“°¢‚æf–ÆÅ7G–ÆRÒw&v&ƒC2Ã3Ã‚ÃãC"’s°¢‚æ&Vv–åF‚‚“²‚æVÆÆ—6RƒC‚ÂÓcBÂBÂ‚ÂãbÂÂr“²‚æf–ÆÂ‚“°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#32ÃƒBÃã#’s²‚æÆ–æUv–GF‚Ò#°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFòƒ3BÂÓs"“²‚çVG&F–47W'fUFòƒSÂÓcbÂcÂÓSb“²‚ç7G&ö¶R‚“°¢Ð¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#32ÃƒBÃã3B’s²‚æÆ–æUv–GF‚Ò3°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚ÓsÂÓ3“²‚çVG&F–47W'fUFòƒÂÓCbÂsÂÓ3“²‚ç7G&ö¶R‚“°¢‚ç&W7F÷&R‚“° ¢‚ç6fR‚“²†VÆÕF…‡‚“²‚æ6Æ—‚“°¢6öç7B&rÒ‚æ7&VFTÆ–æV$w&F–VçB‚ÓBÂÓ#BÂ3BÂC“°¢&ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#32ÃƒBÃ’r“²&ræFD6öÆ÷%7F÷ƒã‚Âw&v&ƒ#SRÃ#32ÃƒBÃã“R’r“°¢&ræFD6öÆ÷%7F÷ƒãSBÂw&v&ƒ#SRÃ#32ÃƒBÃ’r“°¢‚ç7G&ö¶U7G–ÆRÒ&s²‚æÆ–æUv–GF‚Òƒ²†VÆÕF…‡‚“²‚ç7G&ö¶R‚“°¢‚ç&W7F÷&R‚“° ¢f÷"†6öç7B¶BÂ7…Òöbµ²ÓÂÓ3…ÒÅ³Ã3•ÕÒ’°¢‚ç6fR‚“²‚çG&ç6ÆFR†7‚ÂÓb“²‚ç66ÆR†BÃ“°¢‚æf–ÆÅ7G–ÆRÒr3cc‚s²‚ç6fR‚“²‚ç66ÆRƒãBÃã#‚“²†VÆÔW–U‡‚“²‚æf–ÆÂ‚“²‚ç&W7F÷&R‚“°¢‚ç6†F÷t6öÆ÷"Ò%%¥õævÆ÷s²‚ç6†F÷t&ÇW"Ò#²‚æf–ÆÅ7G–ÆRÒ%%¥õævÆ÷s°¢‚ç6fR‚“²‚ç66ÆRƒãS"ÃãCb“²‚çG&ç6ÆFRƒbÂÓ"“²†VÆÔW–U‡‚“²‚æf–ÆÂ‚“²‚ç&W7F÷&R‚“°¢‚ç6†F÷t&ÇW"Ò²‚ç&W7F÷&R‚“°¢Ð¢6öç7BærÒ‚æ7&VFTÆ–æV$w&F–VçB‚Ó’ÂÓ3ÂÂ3“°¢æræFD6öÆ÷%7F÷ƒÂ%%¥õæÆ—B“²æræFD6öÆ÷%7F÷ƒÂ%%¥õç6†FR“°¢‚æf–ÆÅ7G–ÆRÒæs°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó’ÂÓ3B“²‚æÆ–æUFòƒ’ÂÓ3B“²‚æÆ–æUFòƒrÂC“²‚æÆ–æUFòƒÂC‚“²‚æÆ–æUFò‚ÓrÂC“²‚æ6Æ÷6UF‚‚“²‚æf–ÆÂ‚“°¢‚ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#32ÃƒBÃãCR’s²‚æÆ–æUv–GF‚Òãc°¢‚æ&Vv–åF‚‚“²‚æÖ÷fUFò‚Ó‚ÂÓ3"“²‚æÆ–æUFò‚ÓbÂ3‚“²‚ç7G&ö¶R‚“°¢‚ç&W7F÷&R‚“°§Ð ¦gVæ7F–öâWFFT7G&Â‚’°¢–b‚Bæöâ’°¢–b†–å‚t$4²r’ÇÂ–å‚tô²r’’²rç7FFRÒræ7G&Ä&6²ÇÂtÔTåRs²6g‚‚wV’r“²Ð¢&WGW&ã°¢Ð¢–b„rçD–G‚ÓÒçVÆÂ’rçD–G‚Ò°¢–b…BæÆ—7FVâ’²òòv—F–ærf÷"'WGFöâFò&–æ@¢–b†¶W—5äW66R’²BæÆ—7FVâÒçVÆÃ²6g‚‚wV’r“²&WGW&ã²Ð¢–b…BæÆ7E&W72ãÒ’°¢D&–æB…BæÆ—7FVâÂBæÆ7E&W72“°¢rçFö7B‡B‚wòr²BæÆ—7FVâ’²r(i"r²DÆ&VÂ…BæÆ7E&W72’“°¢BæÆ—7FVâÒçVÆÃ²6g‚‚vö²r“°¢òòF†R&–æF–ær&W72—27F–ÆÂ‡—6–6ÆÇ’†VÆC²v†Vâ6öFR7W&W76–öà¢òòÆ–gG2—Bv÷VÆBf—&R†çFöÒg&W6‚VFvRæB–ç7FçFÇ’&RÖ&ÒæWp¢òò&–æB†æBVBF†RW†—B'WGFöâ’âÖ&²WfW'’6öFR2Ç&VG’ÖF÷vâà¢–b‡G—Vöbuô4ôDU2ÓÒwVæFVf–æVBr’f÷"†6öç7B3"öbuô4ôDU2’uõ$Ue¶3%ÒÒG'VS°¢Ð¢&WGW&ã°¢Ð¢6öç7BâÒEô5D”ôå2æÆVæwF‚Â6öÄ‚ÒÖF‚æ6V–Â†âò"“°¢–b†–å‚tDõtâr’ÇÂ¶W—5ä'&÷tF÷vâ’²rçD–G‚Ò„rçD–G‚²’Rã²6g‚‚wV’r“²Ð¢–b†–å‚uUr’ÇÂ¶W—5ä'&÷uW’²rçD–G‚Ò„rçD–G‚²âÒ’Rã²6g‚‚wV’r“²Ð¢–b†–å‚tÄTeBr’ÇÂ¶W—5ä'&÷tÆVgB’²rçD–G‚Ò„rçD–G‚²âÒ6öÄ‚’Rã²6g‚‚wV’r“²Ð¢–b†–å‚u$”t…Br’ÇÂ¶W—5ä'&÷u&–v‡B’²rçD–G‚Ò„rçD–G‚²6öÄ‚’Rã²6g‚‚wV’r“²Ð¢òòF†RB×W7B&R&ÆRFòG&—fR—G2õtâ6öæf–r67&VVã¢6öæf—&Ò7F'G2¢òò&–æBÂæB$4²òU4RöâF†RBÆVfRF†R67&VVâ(	B&Vf÷&RF†—2ÂF†P¢òòöæÇ’v’÷WBv2¶W–&ö&BW66RÂG&f÷"6öçG&öÆÆW"Æ–W'0¢–b†¶W—5äVçFW"ÇÂ¶W—5ä¶W•‚ÇÂ–å‚tô²r’’²BæÆ—7FVâÒEô5D”ôå5´rçD–G…Ó²BæÆ7E&W72ÒÓ²6g‚‚wV’r“²&WGW&ã²Ð¢–b†¶W—5ä¶W•"’²E&W6WB‚“²rçFö7B‡B‚wE÷v7&W6WBr’“²6g‚‚vö²r“²Ð¢–b†¶W—5äW66RÇÂ–å‚t$4²r’ÇÂ–å‚uU4Rr’’²rç7FFRÒræ7G&Ä&6²ÇÂtÔTåRs²6g‚‚wV’r“²Ð§Ð¦gVæ7F–öâG&tÖVçT$r‡G6V2’°¢6öç7B6·’Ò2æ7&VFTÆ–æV$w&F–VçBƒÂÂÂSC“°¢6·’æFD6öÆ÷%7F÷ƒÂr3SBr“²6·’æFD6öÆ÷%7F÷ƒÂr3##3r“°¢2æf–ÆÅ7G–ÆRÒ6·“²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢f÷"†ÆWB’Ò²’ÂC²’²²’°¢6öç7B‡‚Ò†6ƒ"†’Â’¢“cÂ—’Ò††6ƒ"†’Â"’¢SC²G6V2¢ƒb²†6ƒ"†’Â2’¢B’’RSC°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#Ã##Ã#SRÂr²ƒã²†6ƒ"†’ÂB’¢ã2’²r’s°¢2æf–ÆÅ&V7B‡‡‚Â—’Â"ãBÂ"ãB“°¢Ð¢òò…¤BÓ“’¶VW–ærvF6‚&V†–æBF†RÖVçRâ7W&W76VBöâF†R6†ö÷6W"Âv†W&R6†Rv÷VÆ@¢òò÷F†W'v—6R6†÷rF‡&÷Vv‚F†R†W&òw26&BæBÆVæB†–Ò†W"çFVææà¢–b„rç7FFRÓÒut„òr’G&tÖVçT6B‡G6V2“°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„RD•DÄRÔ44õB•2D„R4„$5DU"ÂE$tâ%’D„R4„$5DU"u2õtâ4ôDRà¢òð¢òò—BW6VBFò&RG&tç–(	B6W&FRfÆBfV7F÷"†VBÂBS‚RÇ†Âv—F€¢òòF–ffW&VçB6öÆ÷W'2Âæòf—6÷"&"æBV'2F†Rw&öær6†Râ6òF†Rf—'7@¢òò–7GW&Röb†W"ç–&öG’WfW"6rv2öb6öÖV&öG’VÇ6RÂæBWfW'’72ö`¢òò6†F–ærF†R&VÂ…¤BÓ“’v÷B†6öÖÖ—GFVBÆ–v‡BÂ6÷&R6†F÷rÂ67B6†F÷w2ÂF†P¢òò&V6W76VBf—6÷"ÂF†Rf÷&ÖVBV'2’'&—fVBæ÷v†W&RæV"F†RF—FÆR67&VVâà¢òð¢òò6†R—2÷6VBæBG&vâ†W&R'’Æ–W"æG&rBf÷W"F–ÖW26—¦RâGvòF†–æw0¢òòföÆÆ÷rF†B&Rv÷'F‚Ö÷&RF†âF†R–7GW&S¢F†RF—FÆR6âæWfW"v–à¢òòF—6w&VRv—F‚F†RvÖR&÷WBv†B6†RÆöö·2Æ–¶RÂæBç—F†–ærFöæRFò†W ¢òòÆFW"6†÷w2W†W&Rf÷"g&VRà¢òð¢òòÆ–W"æG&r&VG2F†Rv÷&ÆB—BW‡V7G2Fò&R–ç6–FR(	BF†R¦öæRÆWGFRÂF†P¢òò6fRÂF†RÖVF–Öæ–fW7B(	B6òÖVçRv—F‚æò'VâÆöFVB†2FòÆVæB—BöæRà¢òòF†Rv†öÆRF†–ær—2w&VC¢Ö66÷B×W7BæWfW"&R&ÆRFòF¶RF†RF—FÆP¢òò67&VVâF÷vâv—F‚—Bà¦ÆWBÔTåUô4BÒçVÆÂÂÔTåUô4EôôdbÒfÇ6S°¦gVæ7F–öâG&tÖVçT6B‡G6V2’°¢–b„ÔTåUô4EôôdbÇÂG—VöbÆ–W"ÓÒvgVæ7F–öâr’&WGW&ã°¢2ç6fR‚“°¢6öç7B†VÆE&ööÒÒrç&ööÔFVbÂ†VÆE6fRÒrç6fRÂ†VÆDw&–BÒræw&–C°¢G'’°¢–b‚ÔTåUô4B’°¢ÔTåUô4BÒæWrÆ–W"ƒÂ“°¢ÔTåUô4Bæ6÷&W2ÒS²ÔTåUô4BçföÇG2Òc²ÔTåUô4BæöâÒG'VS²ÔTåUô4Bæf6RÒÓ°¢ÔTåUô4Bæf6Uf—2ÒÓ²òòÆöö¶–ær–âF÷v&BF†RÖVçP¢Ð¢6öç7BÒÔTåUô4C°¢ææ–ÒÒG6V3²òò–FÆR'&VF†–ærÂ66&bÂF–À¢ç&–tGBÒòc°¢æ–FÆUBÒG6V3°¢ç‚Ò²ç’Ò²çg‚Ò²çg’Ò°¢–b‚rç&ööÔFVb’rç&ööÔFVbÒ²¦öæS¢trÂs¢3Âƒ¢rÓ°¢–b‚rç6fR’rç6fRÒ²6¶–ÆÇ3¢µÒÂ7&W7G3¢µÒÂ&VÆ–73¢µÒÂfÆw3¢·ÒÂ&–Ã¢·ÒÂ—¢Â67&¢Ó°¢òòäòd´RdÄôõ"†÷væW"'VÆ–ærÂ##bÓ‚Ó#’âF†—2ÆVçBF†RÖVçRöæR×F–ÆP¢òò6Æ"6òw&÷VæB&ö&Rv÷VÆBf–æB6öÖWF†–ærVæFW"†W"fVWC²F†W&R—2æð¢òò6öçF7B6†F÷rç’Ö÷&RÂ6òF†R6Æ"—2fÆö÷"æ÷F†–ær7FæG2öââF†P¢òòw&–B7F–ÆÂ†2FòU„•5B(	BF–ÆTB&VG2—G2ÆVæwF‚VæwV&FVBÂæBF†P¢òòÖ66÷BG&r—2–ç6–FRG'’ö6F6‚F†BW&ÖæVçFÇ’F—6&ÆW2F†RÖ66÷Böà¢òòF‡&÷r(	B6ò—B—2öæRF–ÆRöb•#¢&W6VçBFò&R&VBÂ6öÆ–BFòæ÷F†–ærà¢–b‚ræw&–B’ræw&–BÒµ²râuÕÓ°¢òò6Æ÷r†÷fW"6ò6†R&VG22Æ—fR&F†W"F†â2FV6À¢6öç7B&ö"ÒÖF‚ç6–â‡G6V2¢ãb’¢S°¢2çG&ç6ÆFRƒsƒbÂ3ƒB²&ö"“°¢2ç66ÆRƒBãÂBã“°¢2çG&ç6ÆFR‚×çrò"Â×æ‚“°¢æG&r†2“°¢Ò6F6‚†R’°¢òòöæRf–ÇW&R—2Væ÷Vvƒ¢7F÷G'––ær&F†W"F†âF‡&÷rWfW'’g&ÖP¢ÔTåUô4EôôdbÒG'VS°¢–b‡G—Vöb6öç6öÆRÓÒwVæFVf–æVBr’6öç6öÆRçv&â‚vÖVçRÖ66÷BF—6&ÆVC¢rÂR“°¢Ð¢rç&ööÔFVbÒ†VÆE&ööÓ²rç6fRÒ†VÆE6fS²ræw&–BÒ†VÆDw&–C°¢2ç&W7F÷&R‚“²2ç6†F÷t&ÇW"Ò²2ævÆö&ÄÇ†Ò°§Ð¦gVæ7F–öâG&r‡F×2’°¢6öç7BG6V2ÒF×2ò°¢òòF†R&6¶'VffW"Ö’&Rç’6—¦RF†RFWf–6R6âff÷&C²WfW'—F†–ær&VÆ÷rF†—0¢òòÆ–æR—2w&—GFVâv–ç7B“cƒSCæBæWfW"æVVG2Fò¶æ÷rv†–6‚à¢–b‡G—Vöbg&ÖRÓÓÒvgVæ7F–öâr’g&ÖR†2“°¢2æ6ÆV%&V7BƒÂÂ“cÂSC“°¢6öç7B7BÒrç7FFS°¢–b‡G—VöbG&t†W&ôÖ÷F–öäÆöF–ærÓÓÒvgVæ7F–öârbbG&t†W&ôÖ÷F–öäÆöF–ær†2’’&WGW&ã°¢–b‡7BÓÓÒt4”äRr’²G&t6–æR‚“²&WGW&ã²Ð¢–b‡7BÓÓÒt5UBr’²G&t7WB‚“²&WGW&ã²Ð¢–b‡7BÓÓÒuU$”e’r’²G&uW&–f–6F–öâ‚“²&WGW&ã²Ð¢–b‡7BÓÓÒuäTÅ2r’²G&uæVÇ2‚“²&WGW&ã²Ð¢òò$ôôÒ•2äõB4„õtâ$Tdõ$RD„RtU2D„BÄTB”åDò•C¢F†Rv¶Rw2vW0¢òò&–v‡BgFW"F†RF–ff–7VÇG’6†ö–6RÂâ'&—fÂw2vW2v†–ÆRF†W’f–æ—6€¢òòÆöF–ær†§2÷æVÇ2æ§2æVÇ46÷fW&–ær’(	B&Æ6²ÂæWfW"F†RvÖRVæFW&æVF€¢–b‡7BÓÓÒuÄ’rbbG—VöbæVÇ46÷fW&–ærÓÓÒvgVæ7F–öârbbæVÇ46÷fW&–ær‚’’²2æf–ÆÅ7G–ÆRÒr3s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“²&WGW&ã²Ð¢–b‡7BÓÓÒtÔTåRrÇÂ7BÓÓÒtÄäu4TÂrÇÂ7BÓÓÒtD”dbrÇÂ7BÓÓÒut„òrÇÂ‡7BÓÓÒt5E$Ârbbræ7G&Ä&6²ÓÓÒtÔTåRr’ÇÂ7BÓÓÒttÔTõdU"r’°¢G&tÖVçT$r‡G6V2“°¢–b‡7BÓÓÒtÄäu4TÂr’°¢gG‡B‡B‚vÆæu÷F—FÆRr’ÂCƒÂ#ÂCÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢Ääu2æf÷$V6‚‚†ÂÂ’’Óâ°¢6öç7B6VÂÒ’ÓÓÒræÆæt–G‚Â’Ò#²’¢S#°¢–b‡6VÂ’²2æf–ÆÅ7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Ãã"’s²'"†2Â3CÂ’Ò#BÂ#ƒÂCBÂ“²2æf–ÆÂ‚“²Ð¢gG‡B‚‡6VÂò~)k‚r¢rr’²ÂææÖRÂCƒÂ’Â#bÂ6VÂòr6VVc6fr¢r3vC“6‚rÂv6VçFW"rÂ6VÂòr33vffCr¢çVÆÂ“°¢Ò“°¢gG‡B‡B‚vÆæuö†–çBr’ÂCƒÂSÂBÂr3SCf#vBr“°¢&WGW&ã°¢Ð¢–b‡7BÓÓÒut„òr’°¢gG‡B‡B‚wv†õ÷r’ÂCƒÂ“ÂC"Âr6VVc6frÂv6VçFW"rÂr33vffCr“°¢f÷"†ÆWB’Ò²’Â#²’²²’°¢6öç7B‚Ò#S²’¢CcÂ6VÂÒ’ÓÓÒrçv†ô–Gƒ°¢F–ÕæVÂ‡‚ÒsÂSÂ3CÂ3“°¢–b‡6VÂ’°¢2ç7G&ö¶U7G–ÆRÒ’òr6ffC“†r¢r33vffCs²2æÆ–æUv–GF‚Ò"ãS°¢'"†2Â‚ÒsÂSÂ3CÂ3Â"“²2ç7G&ö¶R‚“°¢Ð¢2ç6fR‚“²2çG&ç6ÆFR‡‚Â#S"“²2ç66ÆRƒãC"ÂãC"“°¢–b†’ÓÓÒ’G&tç–†2ÂfÇ6R“²VÇ6RG&t†W&õ†2ÂfÇ6R“°¢2ç&W7F÷&R‚“²2ç6†F÷t&ÇW"Ò°¢gG‡B‡B†’òwv†õö†W&òr¢wv†õ÷&ö&òr’Â‚Â3cÂ#Â6VÂòr6VVc6fr¢r3†&#Rr“°¢gG‡B‡B†’òwv†õö†W&öBr¢wv†õ÷&ö&öBr’Â‚Â3“"Â2Âr3vC“6‚r“°¢òò6†÷rv†WF†W"F†—26†&7FW"†2f÷–vR–â&öw&W70¢6öç7B†2ÒÆöE7F÷&VB†’òv†W&òr¢w&ö&òr“°¢gG‡B††2ò~)xòr²B‚wv†õö6öçBr’¢B‚wv†õöæWrr’Â‚ÂC‚Â"Â†2ò†’òr6ffC“†r¢r33vffCr’¢r3ccsƒ†r“°¢–b‡6VÂ’gG‡B‚~)k‚rÂ‚ÂC3‚Â‚Â’òr6ffC“†r¢r33vffCr“°¢Ð¢gG‡B‚~(i(i"+rVçFW"rÂCƒÂSÂ2Âr3SCf#vBr“°¢&WGW&ã°¢Ð¢–b‡7BÓÓÒtÔTåRr’°¢gG‡B‡B‚wF—FÆRr’Â3CÂ#ÂcBÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢gG‡B‡B‚w7V'F—FÆRr’Â3CÂc‚ÂrÂr3–f#†3‚r“°¢G&tvÇ—…FW‡B†2Â%5õD•DÄRÂ3CÂ#Â2Âw&v&ƒSRÃ#SRÃ#‚ÃãSR’rÂw&v&ƒSRÃ#SRÃ#‚ÃãB’r“°¢6öç7B÷G2ÒÖVçT÷F–öç2‚“°¢6öç7BÆ&VÇ2Ò°¢Æ“¢B‚vÖVçU÷Æ’r’Â6öçF–çVS¢B‚vÖVçUö6öçF–çVRr’ÂæWvvÖS¢B‚vÖVçUöæWvvÖRr’À¢f–ÆÓ¢B‚vÖVçUöf–ÆÒr’Â6öçG&öÇ3¢B‚vÖVçUö6öçG&öÇ2r’À¢Ææs¢B‚vÖVçUöÆæwVvRr’²s¢r²ÆætæÖR„Äär’À¢'&–v‡C¢B‚vÖVçUö'&–v‡Br’²s¢r²B„%$”t…EôäÔU5¶'&–v‡D–G‚‚•Ò’À¢6÷VæC¢ÕUDTBòB‚vÖVçU÷6÷VæEööfbr’¢B‚vÖVçU÷6÷VæEööâr’À¢×W6–3¢ÕU4”5ôôâòB‚vÖVçUö×W6–5ööâr’¢B‚vÖVçUö×W6–5ööfbr’À¢Ó°¢÷G2æf÷$V6‚‚†òÂ’’Óâ°¢6öç7B6VÂÒ’ÓÓÒræÖVçT–Gƒ°¢gG‡B‚‡6VÂò~)k‚r¢rr’²Æ&VÇ5¶õÒÂ3CÂ#S²’¢CÂ#"Â6VÂòr6VVc6fr¢r3vC“6‚rÂv6VçFW"rÂ6VÂòr33vffCr¢çVÆÂ“°¢Ò“°¢òòF†R7GVF–òæBF†R'V–ÆB7F×(	Bv†òÖFR—BÂæBv†–6‚öæR–÷R&R'Vææ–æp¢G&tfö÷FW"ƒS#ÂfÇ6R“°¢òòæWvW"'V–ÆBW†—7G2(	BöffW"—B&–v‡BöâF†RF—FÆR67&VVà¢–b„rçWFFU&VG’’°¢6öç7BRÒãb²ÖF‚ç6–â‡G6V2¢B’¢ãC°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#ÃcÃSÃã“"’s²'"†2Â#SÂCS"ÂCcÂCbÂ"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Âr²R²r’s²2æÆ–æUv–GF‚Ò#°¢'"†2Â#SÂCS"ÂCcÂCbÂ"“²2ç7G&ö¶R‚“°¢gG‡B‚~)û2r²B‚wWE÷&VG’r’ç&WÆ6R‚rW2rÂrçWFFU&VG’’ÂCƒÂCsÂRÂr6VVc6fr“°¢gG‡B‡B‚wWE÷Fr’ÂCƒÂCƒ’Â"Âr3†fC†3‚r“°¢Ð¢ÒVÇ6R–b‡7BÓÓÒtD”dbr’°¢gG‡B‡B‚vF–fe÷F—FÆRr’ÂCƒÂ“ÂCÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢f÷"†ÆWB’Ò²’Â3²’²²’°¢6öç7B6VÂÒ’ÓÓÒræF–fd–Gƒ°¢F–ÕæVÂƒ#3ÂS²’¢RÂSÂƒ‚“°¢–b‡6VÂ’²2ç7G&ö¶U7G–ÆRÒr33vffCs²2æÆ–æUv–GF‚Ò#²'"†2Â#3ÂS²’¢RÂSÂƒ‚Â"“²2ç7G&ö¶R‚“²Ð¢gG‡B‚‡6VÂò~)k‚r¢rr’²B‚vF–fbr²’’ÂCƒÂƒ"²’¢RÂ#BÂ6VÂòr6VVc6fr¢r3†&#Rr“°¢gG‡B‡B‚vF–fbr²’²vBr’ÂCƒÂ#"²’¢RÂBÂr3vC“6‚r“°¢Ð¢ÒVÇ6R–b‡7BÓÓÒttÔTõdU"r’°¢gG‡B‡B‚vvÖV÷fW"r’ÂCƒÂ##ÂS"Âr6fcVcfBrÂv6VçFW"rÂr6fcVcfBr“°¢gG‡B‡B‚vvÖV÷fW#"r’ÂCƒÂ#ƒRÂ‚Âr3–f#†3‚r“°¢gG‡B‡B‚w&W72r’ÂCƒÂ3cÂbÂr3vC“6‚r“°¢Ð¢–b‡7BÓÓÒt5E$Ârbbræ7G&Ä&6²ÓÓÒtÔTåRr’G&t7G&Â‚“°¢&WGW&ã°¢Ð¢–b‡7BÓÓÒt”åE$òr’°¢6öç7BBÒræ–çG&õC°¢2æf–ÆÅ7G–ÆRÒr3#C’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢f÷"†ÆWB’Ò²’Â3C²’²²’°¢6öç7B—’Ò††6ƒ"†’Â"’¢SC²B¢ƒ‚²†6ƒ"†’Â2’¢‚’’RSC°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#Ã##Ã#SRÂr²ƒãb²†6ƒ"†’ÂB’¢ã"’²r’s°¢2æf–ÆÅ&V7B††6ƒ"†’Â’¢“cÂ—’Â"ã"Â"ã"“°¢Ð¢6öç7B&VBÒ†Â"ÂG‡B’Óâ°¢–b…BãÒbbBÂ"’°¢2ævÆö&ÄÇ†ÒÖF‚æÖ–âƒÂ…BÒ’òã‚’¢ÖF‚æÖ–âƒÂ†"ÒB’òã‚“°¢w&FW‡B‡G‡BÂsÂ#"’æf÷$V6‚‚†ÆâÂ’’ÓâgG‡B†ÆâÂCƒÂ#S²’¢3"Â#"Âr66fS6VbrÂv6VçFW"rÂçVÆÂÂscr’“°¢2ævÆö&ÄÇ†Ò°¢Ð¢Ó°¢&VBƒãBÂ2ãBÂB‚v–çG&ór’“°¢&VBƒ2ãbÂbãbÂB‚v–çG&ó"r’“°¢&VBƒbã‚Â’ãBÂB‚v–çG&ó2r’“°¢–b…BãÒ’ãb’°¢–b‚ræ–çG&õ6ÆÒ’²ræ–çG&õ6ÆÒÒG'VS²6g‚‚w&ö"r“²6g‚‚v&ööÒr“²Ð¢2ç7G&ö¶U7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Ãã#"’s²2æÆ–æUv–GF‚Ò3°¢f÷"†ÆWB’Ò²’Â#²’²²’°¢6öç7BÒ’ò#¢ÖF‚å’¢"²ã°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFòƒCƒ²ÖF‚æ6÷2†’¢SÂ#C²ÖF‚ç6–â†’¢“R“°¢2æÆ–æUFòƒCƒ²ÖF‚æ6÷2†’¢cCÂ#C²ÖF‚ç6–â†’¢C3“°¢2ç7G&ö¶R‚“°¢Ð¢6öç7B²ÒÖF‚æÖ–âƒÂ…BÒ’ãb’òã#R“°¢2ç6fR‚“²2çG&ç6ÆFRƒCƒÂ#3R“²2ç66ÆRƒ"ãBÒãB¢²Â"ãBÒãB¢²“°¢gG‡B‡B‚wF—FÆRr’ÂÂÂs"Âr6VVc6frÂv6VçFW"rÂr33vffCr“°¢2ç&W7F÷&R‚“°¢gG‡B‡B‚v–çG&óBr’ÂCƒÂ33RÂ3Âr6fcVcfBrÂv6VçFW"rÂr6fcVcfBr“°¢–b…BÂã"’²2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÂr²ÖF‚æÖ‚ƒÂÒ…BÒ’ãb’òãb’²r’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“²Ð¢Ð¢gG‡B‡B‚v–çG&õ÷6¶—r’ÂCƒÂS"Â2Âr3SCf#vBr“°¢&WGW&ã°¢Ð¢–b‡7BÓÓÒt´TäBr’²G&t³VæB‚“²&WGW&ã²Ð¢–b‡7BÓÓÒtÔõ$Rr’°¢òòF†Rv÷&ÆB7F—2&V†–æB—BÂF–ÖÖVBâ6†R—27FæF–ær–âF†RFö÷'v’6†P¢òò6ææ÷BvòF‡&÷Vv‚–WBÂæBF†R67&VVâ6†÷VÆB&VB2†W"Æöö¶–ærB—@¢G&uv÷&ÆDg&ÖR‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ2ÃrÃ"Ããƒb’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B‡B‚vFVÖõöVæCr’ÂCƒÂ3"ÂCBÂr6VcvC‚rÂv6VçFW"rÂr33vffCr“°¢gG‡B‡B‚vFVÖõöVæC"r’ÂCƒÂ“bÂ’Âr66fS6Vbr“°¢gG‡B‡B‚vFVÖõöVæC2r’ÂCƒÂ#3"ÂrÂr3†&#Rr“°¢6öç7B2Òrç6fS°¢6öç7BÖ–ç2ÒÖF‚æfÆö÷"‡2çF–ÖRòc’Â6V72ÒÖF‚æfÆö÷"‡2çF–ÖRRc“°¢6öç7B&÷76W2Ò²tvÆ—F6‚rÂtÇ†uÒæf–ÇFW"†"Óâ2æfÆw5²v&÷72r²%Ò’æÆVæwFƒ°¢gG‡B‡B‚w7FG5÷F–ÖRr’²rr²Ö–ç2²s¢r²7G&–ær‡6V72’çE7F'Bƒ"Âsr¢²rr²B‚vFVÖõöwV&F–ç2r’²rr²&÷76W2²ró"rÀ¢CƒÂ#“"ÂbÂr3vC“6‚r“°¢6öç7BÂÒÖ÷&TÆ–÷WB‚“°¢Âç&÷w2æf÷$V6‚‚†²Â’’Óâ°¢6öç7B’ÒÂç“²’¢Âç7FWÂöâÒ’ÓÓÒræÖ÷&T–Gƒ°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒöâòw&v&ƒSRÃ#SRÃ#‚ÃãB’r¢w&v&ƒ#ÃSÃsÃãr’s°¢2ç7G&ö¶U7G–ÆRÒöâòr33vffCr¢r33CcVs°¢2æÆ–æUv–GF‚Òöâò"¢°¢2æ&Vv–åF‚‚“²2ç&V7BƒCƒÒÂçrò"Â’ÒÂæ‚ò"ÂÂçrÂÂæ‚“²2æf–ÆÂ‚“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢gG‡B‡B†²’ÂCƒÂ’²bÂ‚Âöâòr6VVc6fr¢r3–F#63BrÂv6VçFW"rÂöâòr33vffCr¢çVÆÂ“°¢Ò“°¢&WGW&ã°¢Ð¢–b‡7BÓÓÒut”âr’°¢G&tÖVçT$r‡G6V2“°¢gG‡B‡B‚wv–ãr’ÂCƒÂ#ÂS"Âr6VcvC‚rÂv6VçFW"rÂr33vffCr“°¢gG‡B‡B‚wv–ã"r’ÂCƒÂƒRÂrÂr66fS6Vbr“°¢òòââææBv†B—2ÆVgBgFW"†W"†Fö72õ5Dõ%•õ45$•BæÖC¢F†RW–R†2æð¢òòf–v‡B–WBÂ6òF†RVæF–ær6—2öæÇ’v†B—2G'VR(	B—B—2W‡÷6VBÂæ÷B&VFVâ¢²6öç7Bs"ÒB‚wv–ã&"r“²–b‡s"ÓÒwv–ã&"r’gG‡B‡s"ÂCƒÂ#"ÂRÂr3–F#63Br“²Ð¢6öç7B2Òrç6fS°¢6öç7BÖ–ç2ÒÖF‚æfÆö÷"‡2çF–ÖRòc’Â6V72ÒÖF‚æfÆö÷"‡2çF–ÖRRc“°¢6öç7B&÷76W2Ò²tvÆ—F6‚rÂt'&ööBrÂtFÆ2rÂu¦W&òrÂu&—6ÒrÂtÖ÷F†W"uÒæf–ÇFW"†"Óâ2æfÆw5²v&÷72r²%Ò’æÆVæwFƒ°¢6öç7BÖöG2Ò²vF6‚rÂvF§V×rÂwvÆÂrÂvV×rÂv¶W’uÒæf–ÇFW"†ÒÓâ2æ&–Å¶ÕÒ’æÆVæwFƒ°¢6öç7B6ö×ÒÖF‚æÖ–âƒÂ&÷76W2¢²2æ7&W7G2æÆVæwF‚¢2²ÖöG2¢2²‡2çvöâò¢’“°¢6öç7B&÷w2Ò°¢·B‚w7FG5÷F–ÖRr’ÂÖ–ç2²s¢r²7G&–ær‡6V72’çE7F'Bƒ"Âsr•ÒÀ¢·B‚w7FG5öFVF‡2r’Â2æFVF‡5ÒÀ¢·B‚w7FG5÷67&r’Â2ç67&ÒÀ¢·B‚w7FG5ö6ö×r’Â6ö×²rRuÒÀ¢Ó°¢&÷w2æf÷$V6‚‚‡"Â’’Óâ°¢gG‡B‡%³ÒÂ3ƒÂ#c²’¢3BÂ‚Âr3†&#RrÂw&–v‡Br“°¢gG‡B…7G&–ær‡%³Ò’ÂC#Â#c²’¢3BÂ‚Âr6VVc6frÂvÆVgBr“°¢Ò“°¢gG‡B‡B‚wv–ã2r’ÂCƒÂC3Â#"Âr6VVc6frÂv6VçFW"rÂr33vffCr“°¢gG‡B‡B‚w&W72r’ÂCƒÂCƒÂRÂr3vC“6‚r“°¢&WGW&ã°¢Ð¢òò–â×v÷&ÆB7FFW2&VæFW"F†Rv÷&ÆB&V†–æ@¢G&uv÷&ÆDg&ÖR‚“°¢–b‡G—Vöbv—F…v÷&ÆE&ö¦V7F–öâÓÓÒvgVæ7F–öâr’v—F…v÷&ÆE&ö¦V7F–öâ†2ÆG&te‚“²VÇ6RG&te‚‚“°¢òòD„RÄ”t…E24ôÔ”ärUöâwV&F–âw26†Ö&W"â÷fW"F†Rv÷&ÆBæBVæFW"F†P¢òò…TBÂ6òF†R&ööÒ—2v†BF&¶Vç2(	B&Æ6²g&ÖRv—F‚F†RÆ–W"w2÷và¢òò&VF÷WG26—GF–æröâF÷öb—Bv÷VÆB§W7BÆöö²Æ–¶R'&ö¶Vâ67&VVââ—@¢òò†öÆG2æV&Ç’F&²f÷"F†Rf—'7B&VBÂF†VâÆ–gG2Âv—F‚f–væWGFRF†@¢òò7F—2ÖöÖVçBÆöævW"BF†RVFvW26òF†RÆ–v‡B&VG22'&—f–ærg&öÐ¢òò&÷fR&F†W"F†â2â÷fW&Æ’&V–ær7v—F6†VBöfbà¢–b„ræ&÷74VçG'’’°¢6öç7B²Ò6Æ×„ræ&÷74VçG'’çBò„ræ&÷74VçG'’æGW"¢ãs"’ÂÂ“°¢6öç7BRÒ²Âã3ò¢†²Òã3’òãs°¢6öç7BF&²ÒƒÒR’¢ãƒƒ°¢–b†F&²âãB’°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ"ÃBÃ‚Âr²F&²çFôf—†VBƒ2’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢6öç7Bfs"Ò2æ7&VFU&F–Äw&F–VçBƒCƒÂ3Â#ÂCƒÂ3Âc#“°¢fs"æFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“°¢fs"æFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÂr²ƒãSR¢ƒÒR¢ãSR’’çFôf—†VBƒ2’²r’r“°¢2æf–ÆÅ7G–ÆRÒfs#²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢Ð¢Ð¢òòD„R„TÄBe$ÔR•2D„Rtõ$ÄBÂäõBD„R45$TTââw&&&–ærF†Rf–æ—6†VB67&VVà¢òòÖVçBF†R7&÷76–ær6Æ–BF†R…TBFöò(	BGvòÖ'WGFöç2æBGvò&÷w2ö`¢òò†V'G2Âv†–6‚&VG22vÆ—F6‚&F†W"F†â2G&fVÂâ—B—2F¶Vâ„U$RÀ¢òò&Vf÷&RF†R–çFW&f6RvöW2öâÂæBöæÇ’–âF†RÖöÖVçG27&÷76–ær6÷VÆ@¢òò7GVÆÇ’7F'C¢gVÆÂÖ&6¶'VffW"&Æ—BWfW'’g&ÖRöbF†RvÖRFò6W'fR¢òòF†—&Böb6V6öæBBFö÷'v’—2æ÷BG&FRv÷'F‚Ö¶–ærà¢òò6†ö6²vfR&VæG2F†Rf–æ—6†VB–7GW&R2—B76W2(	BF†Rv÷&ÆBæB—G0¢òòw&FRÂæWfW"F†R–çFW&f6RÂv†–6‚vöW2öâgFW"F†—2†§2÷&—ÆRæ§2¢–b‡G—Vöb&—ÆTG&rÓÓÒvgVæ7F–öâr’&—ÆTG&r†2“°¢†öÆDg&ÖTæV$W†—B‚“°¢–b‡G—VöbG&t'$FVÇFÓÓÒvgVæ7F–öâr’G&t'$FVÇF‚“°¢G&uGWF÷"‚“°¢–b‡G—Vöbt†F6…ö–çFW"ÓÓÒvgVæ7F–öâr’t†F6…ö–çFW"†2“²òòF†Rv’F÷vâFòF†RÖ&&ÆR†§2÷&öw&W72æ§2¢–b‡G—Vöbu&÷WFUö–çFW"ÓÓÒvgVæ7F–öâr’u&÷WFUö–çFW"†2“²òòââææBF†Rv’Fòv†FWfW"6†Rv26¶VBFòFð¢–b‡G—VöbG&tvFUvÆ²ÓÓÒvgVæ7F–öâr’²–b‡G—Vöbv—F…v÷&ÆE&ö¦V7F–öâÓÓÒvgVæ7F–öâr’v—F…v÷&ÆE&ö¦V7F–öâ†2ÆG&tvFUvÆ²“²VÇ6RG&tvFUvÆ²‚“²Ð¢G&tÆW76öâ‚“°¢–b‡G—VöbG&t&ÔÆW76öâÓÓÒvgVæ7F–öâr’G&t&ÔÆW76öâ‚“°¢G&t…TB‚“°¢–b‡G—VöbG&tFÖt÷fW&Æ’ÓÓÒvgVæ7F–öâr’G&tFÖt÷fW&Æ’†2“²òòF†Rf÷&vRw2DÔtR&æ¶–ær†§2öFÖvÆöræ§2¢–b‡G—VöbG&u66VæT6F–öâÓÓÒvgVæ7F–öâr’G&u66VæT6F–öâ‚“²òò§2ö÷fW&Æ’æ§0¢–b‡G—VöbG&t÷Væ–æt…TBÓÓÒvgVæ7F–öâr’G&t÷Væ–æt…TB‚“°¢G&tÖ'WGFöâ‚“°¢G&tÖv—fR‚“°¢–b‡G—VöbG&u6÷VæD6†—ÓÓÒvgVæ7F–öâr’G&u6÷VæD6†—‡G6V2“°¢–b‡G—VöbG&u6fTfVVF&6²ÓÓÒvgVæ7F–öâr’G&u6fTfVVF&6²‚“°¢òòD„RU4‚âF†Rg&ÖR6†RÆVgB—2†VÆBæB6Æ–BöfbF†RVFvR6†RÆVgB'’Â6ð¢òòF†RGvò&öö×2&VB2öæR6öçF–çV÷W276RG&fVÆÆVBF‡&÷Vv‚&F†W"F†à¢òòGvò–7GW&W27vVBâG&vâ–â$rDUd”4R•„TÅ2(	BF†RVÆ—G’F–Â66ÆW0¢òòF†R&6¶'VffW"ÂæB6Æ–FRÖV7W&VB–âÆ–÷WBVæ—G2FV'2BF†R6VÒà¢–b„rçG&ç2’°¢–b‡G&ç56æ’°¢6öç7B²Ò6Æ×ƒÒrçG&ç2çBòE$å5ôEU"ÂÂ“°¢òòV6VB6ò—BÆVfW2f7BæB6WGFÆW3¢Æ–æV"6Æ–FR&VG22v—P¢6öç7BRÒÒÖF‚ç÷rƒÒ²Â"ã"“°¢6öç7BrÒ7bçv–GF‚Â‚Ò7bæ†V–v‡C°¢6öç7B6BÒrçG&ç2ç6–FS°¢6öç7BG‚Ò6BÓÓÒu"ròÖR¢r¢6BÓÓÒtÂròR¢r¢°¢6öç7BG’Ò6BÓÓÒuBròR¢‚¢6BÓÓÒt"ròÖR¢‚¢°¢2ç6fR‚“°¢2ç6WEG&ç6f÷&ÒƒÂÂÂÂÂ“°¢2æG&t–ÖvR‡G&ç56æÂG‚ÂG’“°¢òòF†R6VÓ¢F†–â6†F÷röâF†RÆVF–ærVFvRöbF†R&ööÒ6†R—0¢òòVçFW&–ærÂ6òF†R¦ö–â—2Fö÷'v’öbÆ–v‡B&F†W"F†â†&B7W@¢6öç7B7rÒ#c°¢–b†G‚ÇÂG’’°¢6öç7BwƒÒG‚ò‡6BÓÓÒu"ròG‚²r¢G‚Ò7r’¢°¢6öç7Bw“ÒG’ò‡6BÓÓÒuBròG’²‚¢G’Ò7r’¢°¢6öç7BsBÒG‚ò2æ7&VFTÆ–æV$w&F–VçB†wƒÂÂwƒ²‡6BÓÓÒu"rò7r¢×7r’Â¢¢2æ7&VFTÆ–æV$w&F–VçBƒÂw“ÂÂw“²‡6BÓÓÒuBrò7r¢×7r’“°¢sBæFD6öÆ÷%7F÷ƒÂw&v&ƒ2ÃRÃ’ÃãSR’r“°¢sBæFD6öÆ÷%7F÷ƒÂw&v&ƒ2ÃRÃ’Ã’r“°¢2æf–ÆÅ7G–ÆRÒsC°¢–b†G‚’2æf–ÆÅ&V7B„ÖF‚æÖ–â†wƒÂwƒ²‡6BÓÓÒu"rò7r¢×7r’’ÂÂ7rÂ‚“°¢VÇ6R2æf–ÆÅ&V7BƒÂÖF‚æÖ–â†w“Âw“²‡6BÓÓÒuBrò7r¢×7r’’ÂrÂ7r“°¢Ð¢2ç&W7F÷&R‚“°¢Ð¢ÒVÇ6R–b‡G&ç56æ’²G&ç56æÒçVÆÃ²Ð¢–b‡7BÓÓÒtDTBr’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ‚ÃBÃ‚Âr²6Æ×‚ƒã‚ÒræFVEB’¢ã"ÂÂãƒR’²r’s°¢2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B‡B‚vFVF‚r’ÂCƒÂ#SÂCbÂr6fcVcfBrÂv6VçFW"rÂr6fcVcfBr“°¢–b„ræFVF„Æ–æR’°¢2ç6fR‚“²2ævÆö&ÄÇ†Ò6Æ×‚ƒã"ÒræFVEB’¢ãbÂÂ“°¢gG‡B„ræFVF„Æ–æRÂCƒÂ3ÂrÂr63–brÂv6VçFW"r“°¢2ç&W7F÷&R‚“°¢Ð¢ÒVÇ6R–b‡G—Vöb6ÔöâÓÓÒvgVæ7F–öârbb6Ôöâ‚’’°¢òò†W"6†&7FW"ÖVçS¢WfW'’vRöb—BÂVæFW"—G2ÖVFÆÆ–öç2†§2ö6†&ÖVçRæ§2¢6ÔG&r‚“°¢ÒVÇ6R–b‡7BÓÓÒuU4Rr’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃrÃ"ÃãsR’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B‡B‚wW6VBr’ÂCƒÂ‚Â3BÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢òòD„R%$”BÂ4„õtâ‡VæFW&FörÖ&2“¢F†Rv÷&ÆBw26öFRÂv†–6‚v’—BÆVç2À¢òòæBF†RÆrF†B—2F†—2'Vâw2ÆöæR(	BöâF†R67&VVâ6†R÷Vç2Ö÷7BÀ¢òòæ÷BöæÇ’&V†–æB—G2÷vâ'WGFöà¢gG‡B‡W6Uv÷&ÆDÆ–æR‚’ÂCƒÂSÂ2Âr3vC“6‚rÂv6VçFW"r“°¢òòD„RÄ•5B•2ÔT5U$TBÂäõB4õTåDTBõUB”âdõ%D”U2âBf—†VBC‚7FW ¢òòg&öÒ“Ó“F†RÆ7B&÷rÆæFVBBSöâFW6·F÷æBBSS(	BöfbF†P¢òò&÷GFöÒöbSC‚67&VVâ(	B26ööâ2F†RF÷V6‚&÷rV&VBâF†Rv¢òòõUBöbF†RvÖRv2F†R&÷rF†BfVÆÂöfbÂv†–6‚—2F†Rv÷'7BöæRFð¢òòÆ÷6RÂæB—B—2W†7FÇ’v†Bv2&W÷'FVC¢'F†RW†—B'WGFöâ—2VæFW"F†P¢òò67&VVâ"âF†R7FWæ÷r6öÖW2g&öÒ†÷rÖç’&÷w2F†W&R&Rà¢6öç7BÂÒW6TÆ–÷WB‚’ÂÒÒÂæ—FV×2Â7FWÒÂç7FW°¢6öç7Bg2ÒÖF‚æÖ–â…Âæ6öÇ2ÓÓÒ"ò‚¢#Â7FW¢ãSb“°¢Òæf÷$V6‚‚†—BÂ’’Óâ°¢6öç7B6VÂÒ’ÓÓÒrçW6T–G‚ÂÒÂç÷2†’’Â‚Òç‚Â’Òç“°¢òòF†RGvò—'&WfW'6–&ÆR&÷w2&RF–çFVB6òF†W’6âæWfW"&R†—B'’fVVÀ¢–b†—Bçv&â’°¢2æf–ÆÅ7G–ÆRÒ—Bæ÷WBòw&v&ƒ#SRÃ#ÃÃã’r¢w&v&ƒ#SRÃ“ÃÃã’’s°¢'"†2Â‚ÒÂæ6öÅrò"Â’Ò7FW¢ãRÂÂæ6öÅrÂ7FW¢ãƒbÂ‚“²2æf–ÆÂ‚“°¢Ð¢–b‡6VÂbbÂæ6öÇ2ÓÓÒ"’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Ããr’s°¢'"†2Â‚ÒÂæ6öÅrò"Â’Ò7FW¢ãRÂÂæ6öÅrÂ7FW¢ãƒbÂ‚“²2æf–ÆÂ‚“°¢Ð¢6öç7B&÷uG‡BÒ‡6VÂò~)k‚r¢rr’²†—Bæ–6öâò—Bæ–6öâ²rr¢rr’²—BæÆ&VÃ°¢gG‡B‡&÷uG‡BÂ‚Â’Âg2À¢6VÂòr6VVc6fr¢†—Bæ÷WBòr6Sƒ†#ƒbr¢—Bçv&âòr6S†&#ƒbr¢r3vC“6‚r’“°¢òòF†RGvòÆöF÷WBFö÷'26''’F†V—"7—7FVÒw2g&ÖRBF†RÆ–æRw2ÆVF–æp¢òòVFvR†§2öÆöF÷WBæ§2’(	BF†R6ÖRF–ÖöæBæB6VÂF†R67&VVç2&V†–æBF†VÒW6P¢–b†—BæÆòbbG—VöbG&tÆöF÷WDg&ÖRÓÓÒvgVæ7F–öâr’°¢2æföçBÒssr²g2²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7B‡rÒ2æÖV7W&UFW‡B‡&÷uG‡B’çv–GF‚ò"Âg"ÒÖF‚æÖ‚ƒbÂÖF‚æÖ–âƒÂ7FW¢ã#‚’“°¢6öç7B'FÅÒG—Vöb—5%DÂÓÓÒvgVæ7F–öârbb—5%DÂ‚“°¢G&tÆöF÷WDg&ÖR†2Â—BæÆòÂ'FÅò‚²‡r²g"²‚¢‚Ò‡rÒg"Ò‚Â’Âg"Â6VÂòvf–ÆÆVBr¢vV×G’r“°¢Ð¢–b‚6VÂ’&WGW&ã°¢òòF†R6öæf—&Ò&WÆ6W2F†R†–çBÂ&V6W6R—B—2F†RÖ÷&RW&vVçB6VçFVæ6P¢6öç7BÆ–æRÒrçW6T6öæf—&ÒÓÓÒ—Bæ–BòB‚wÕö6öæf—&Òr’¢—Bæ†–çC°¢–b‚Æ–æR’&WGW&ã°¢6öç7B6öÂÒrçW6T6öæf—&ÒÓÓÒ—Bæ–Bòr6ffCsfr¢r3–f#†3‚s°¢–b…Âæ6öÇ2ÓÓÒ"’°¢òòGvò6öÇVÖç3¢F†R†–çB†2—G2÷vâÆ–æRVæFW"&÷F‚ÂæWfW"öâ&÷p¢w&Æ–æW2†2ÂÆ–æRÂƒ#ÂssG‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–br’ç6Æ–6RƒÂ"¢æf÷$V6‚‚†ÂÂ²Â’ÓâgG‡B†ÂÂCƒÂC“BÒ†æÆVæwF‚Ò’¢’²²¢‚ÂBÂ6öÂ’“°¢ÒVÇ6R°¢òòF†R7V"ÖÆ–æRvöW2$õdRF†R&÷ræV"F†Rfö÷BöbF†RÆ—7BÂv†W&R&VÆ÷p¢òò—2F†RæW‡B&÷rw2ÆFR&F†W"F†âV×G’76P¢6öç7B7’Ò’²7FW¢†’ãÒÒæÆVæwF‚Ò"òÓãR¢ãS"“°¢gG‡B†Æ–æRÂCƒÂ7’Â"Â6öÂ“°¢Ð¢Ò“°¢G&tfö÷FW"ƒS#"ÂG'VR“°¢ÒVÇ6R–b‡7BÓÓÒuD4drr’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃrÃ"Ããƒ"’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B‡B‚wFÅ÷F—FÆRr’ÂCƒÂSÂ3"Âr6VVc6frÂv6VçFW"rÂr33vffCr“°¢gG‡B‡B‚wFÅö†–çCr’ÂCƒÂ#3Â‚Âr3–f#†62r“°¢gG‡B‡B‚wFÅö†–çC"r’ÂCƒÂ#c"Â‚Âr3–f#†62r“°¢gG‡B‡B‚wFÅö†–çC2r’ÂCƒÂ#“BÂ‚Âr3–f#†62r“°¢ÒVÇ6R–b‡7BÓÓÒt5E$Âr’°¢G&t7G&Â‚“°¢ÒVÇ6R–b‡7BÓÓÒtD”ÄôrrbbræF–Æör’°¢6öç7BBÒræF–Æös°¢òòD„R$õ‚•24•¤TBe$ôÒt„BtôU2”â•BâBf—†VB‚—†VÇ2¢òòF‡&VRÖÆ–æRç7vW"Â÷"FW&Ö–æÂÆ–æRF†BÇ6ò6'&–W2&÷röbÆ–Và¢òòvÇ—‡2Â&â7G&–v‡BF‡&÷Vv‚F†R&÷GFöÒVFvRæBF‡&÷Vv‚F†R)kÂ&ö×Bà¢òòÖV7W&Rf—'7BÂF†VâG&rF†Rg&ÖR&÷VæB—Bà¢òòD„Rõ%E$•B„24ôÅTÔã²D„Rtõ$E2tUBD„R$U5Bà¢òð¢òòF†R&öG’v26VçG&VBöâF†Rv†öÆRæVÂæBw&VBFòc#‚Âv†–6‚W@¢òò—G2ÆVgBVFvRBƒÓs(	BöâF÷öb÷'G&—BF†B7F'G2BS"âF†P¢òòf6R7F–ærF†RÆ–æRv2VæFW&æVF‚F†RÆ–æRÂ–âWfW'’6öçfW'6F–öâ–à¢òòF†RvÖRâF†R'W7B—2v‡’F†RæVÂW†—7G3²—BFöW2æ÷BvWBw&—GFVâöâà¢6öç7B'FÂÒG—Vöb—5%DÂÓÓÒvgVæ7F–öârò—5%DÂ‚’¢ÄärÓÓÒv"s°¢6öç7B‚Ò'FÂòsCB¢S#²òòF†RcB×v–FR'W7@¢òòäõDR„2äò5T´U"†§2ö÷fW&Æ’æ§27F÷'”æ÷FR“¢F†Ræ'&F÷"w26&@¢òòF¶W2F†Rv†öÆRv–GF‚æBæòf6R—2WBöâ—Bà¢6öç7Bæ÷FRÒBææ÷FS°¢6öç7BGrÒæ÷FRòDÄuôäõDUõr¢DÄuõrÂGƒÒæ÷FRòCƒÒDÄuôäõDUõrò"¢‡'FÂòsb¢#3b“°¢òòD„RtRÂäõBD„RÄ”äRâF†RÆ–æR—2w&VBFòF†—26öÇVÖâæB7WB–çFð¢òòvW2öbBÖ÷7BDÄuôÄ”äU2†§2ö÷fW&Æ’æ§2’ÂæBF†RvRG—W2—G6VÆ`¢òò÷WB(	B6òF†R&÷‚—26—¦VBg&öÒF†Rv†öÆRvRÂæWfW"g&öÒF†R'@¢òòG—VB6òf"ÂæBFöW2æ÷Bw&÷rVæFW"F†R&VFW"w2W–Rà¢6öç7Bf–WrÒF–Æöuf–Wr†B’Â&öG’Òf–WrçvS°¢6öç7BÆ‚ÒBç'2ò#R¢#ƒ°¢6öç7Bv‚ÒBç'2ò#b¢²òòF†RvÇ—‚&÷rw2÷vâ&æ@¢6öç7B&‚ÒÖF‚æÖ‚†æ÷FRò“b¢‚Â†æ÷FRòC¢c"’²v‚²&öG’æÆVæwF‚¢Æ‚²#b“°¢6öç7B'’ÒSBÒ&ƒ²òòw&÷w2Wv&BÂfö÷B7F—2W@¢F–ÕæVÂƒCÂ'’ÂcƒÂ&‚“°¢òòD„R4„õBF†—2Æ–æR—26–B÷fW"†§2ö÷Væ–æræ§2õõ4„õB“¢6ÖÆÂg&ÖV@¢òò–7GW&R7FæF–æröâF†R&÷‚Â÷fW"F†R7V¶W"w26–FP¢–b‡G—VöbG&tFÆu6†÷BÓÓÒvgVæ7F–öâr’G&tFÆu6†÷B†BÂ'FÂòƒ#ÒDÄuõ4„õEõr¢CÂ'’“°¢–b†Bçö–çG2bbBçö–çG5¶Bæ•ÒÓÓÒw&–ærr’G&t‡VEö–çFW"ƒ3‚Âcb“°¢òòcL9scB÷'G&—B'W7B(	Bf6R7F–ærF†R7&—FR—2Föò6ÖÆÂFò6''¢–b‚æ÷FR’°¢ÆWBW‡"ÒvæWWG&Âs°¢–b‡Æ–W"bbÆ–W"æ6÷&W2ÃÒ"’W‡"Òv‡W'Bs°¢VÇ6R–b„ræ&÷72bbræ&÷72æFVB’W‡"ÒvFWFW&Ö–æVBs°¢VÇ6R–b†Bç'2ÇÂBææÖRÓÓÒ~(
br’W‡"Òv7W&–÷W2s°¢òòt„õ4Rd4R•2•CòF†R'W7BW6VBFò&R„U%2–âWfW'’6öçfW'6F–öâÀ¢òò–æ6ÇVF–ærF†RöæW2v†W&R&F6†WB÷"F†R÷&6ÆRv2Fö–ærF†RFÆ¶–æp¢òò†÷væW"Â##bÓ‚Óc¢'F†Rå2f6R6†÷VÆBV"v†Vâ—Bw2FÆ¶–ær"’à¢òòræF–Æöræç26'&–W2F†R7V¶W"ÂæBFööÇ2öç6'W7G2æ6§27WB'W7@¢òòW"å2÷WBöbF†RGW&æ&÷VæB6†VWBÂ6òF†Rf6R&÷fRF†Rv÷&G26à¢òò&RF†R6†&7FW"F†RÆ–W"—27FæF–ær–âg&öçBöbâ†W"÷'G&—B—0¢òò7F–ÆÂF†RfÆÆ&6³¢âVææÖVB7V¶W"Â÷"'W7BF†B†2æ÷@¢òòÆöFVBÂG&w2F†R6ÖRf6R—BÇv—2F–Bà¢ÆWB'W7DG&vâÒfÇ6S°¢òòââääBt„TâD„R4$B•2„äDõdU"ÂD„R”5EU$R•2D„RD„”ärâ$tõ@¢òò•B"6&B†2æò7V¶W"(	B†W"÷vâf6R÷fW"%F‡'W7B&ö÷G2(	B7&÷72v ¢òò–â7G&–v‡BÆ–æR"FVÆÇ2F†RÆ–W"æ÷F†–ærF†W’F–Bæ÷BÇ&VG’¶æ÷rà¢òòF†Rö&¦V7BvöW2–âF†R÷'G&—Bw26öÇVÖâ–ç7FVBÂG&vâÆ&vW"F†â¢òò'W7B&V6W6R—B—2F†R7V&¦V7B&F†W"F†âÆ—7FVæW"Âöâ6ögBv&Ð¢òòF—626òF&²Ö6†–æVB†÷W6–ær7F–ÆÂ&VG2v–ç7BF†RF–ÒæVÂà¢òòââääBt„Tâ•B•2õtU"ÂD„R”5EU$RÔõdU2â¦WG6²G&vâ2¢òò7F–ÆÂö&¦V7B6—2v†B6†Rv2v—fVã²F†R6ÖRv–æF÷rF†R6¶–ÆÂG&VP¢òòW6W26—2v†B—BDôU2Âv†–6‚—2F†R÷væW"w26²–âöæR'&VF‚v—F€¢òòF†RG&VS¢'F†R6ÖRvöW2v—F‚F†RWw&FW2’v÷VÆBvWBv†Vâ&VF–æp¢òòF†R&÷76W2(	BF†R¦WBÂF†R6Æ6‚ÂvWGF–ærF†RæWr7v÷&B"â6ÖP¢òò6ö×öæVçBÂ6ÖR67&—G2†§2÷&–FFÆW2æ§2’Â6ò÷vW"&VG2F†R6ÖRv¢òòv†W&WfW"F†RvÖRöffW'2—Bà¢–b†BæFVÖòbbG—VöbG&u6¶–ÆÄFVÖòÓÓÒvgVæ7F–öârbbG—VöbFVÖõ67&—BÓÓÒvgVæ7F–öâp¢bb†FVÖõ67&—B†BæFVÖò’ÇÂ‡G—Vöb4´”ÄÅõ$TTÂÓÒwVæFVf–æVBrbb4´”ÄÅõ$TTÅ¶BæFVÖõÒ’’’°¢G&u6¶–ÆÄFVÖò†2Â‚ÒBÂ'’²‚Â3"ÂÂBæFVÖòÂW&f÷&Öæ6Rææ÷r‚’ò“°¢'W7DG&vâÒG'VS°¢ÒVÇ6R–b†Bæ'B’°¢6öç7B’ÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôu¶Bæ'EÓ°¢–b†’bb’ææGW&Åv–GF‚’°¢6öç7B2ÒƒBÂ7ƒBÒ‚²3"Â7“BÒ'’²B²3#°¢2ç6fR‚“°¢2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BrÒ2æ7&VFU&F–Äw&F–VçB†7ƒBÂ7“BÂBÂ7ƒBÂ7“BÂ2¢ãc"“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ#BÃ3Ãã#’r“°¢ræFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ“ÃÃ’r“°¢2æf–ÆÅ7G–ÆRÒs°¢2æ&Vv–åF‚‚“²2æ&2†7ƒBÂ7“BÂ2¢ãc"ÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òò6öçF–æVBÂæWfW"7G&WF6†VC¢F†RGvòÆFW2†fRF–ffW&VçB7V7G0¢6öç7B63BÒÖF‚æÖ–â…2ò’ææGW&Åv–GF‚Â2ò’ææGW&Ä†V–v‡B“°¢6öç7BrÒ’ææGW&Åv–GF‚¢63BÂ‚Ò’ææGW&Ä†V–v‡B¢63C°¢2æG&t–ÖvR†’Â7ƒBÒrò"Â7“BÒ‚ò"ÂrÂ‚“°¢'W7DG&vâÒG'VS°¢Ð¢Ð¢òòÄôDõUB„äDõdU"4„õu2•E25•5DTÒ†§2öÆöF÷WBæ§2“¢F†R&Òw2†W‚À¢òòF†R7&W7Bw2F–ÖöæBÂF†R&VÆ–2w26VÂ(	BF†Rg&ÖR—Bv–ÆÂvV"öà¢òòWfW'’67&VVâg&öÒæ÷röâÂæBF†R7—7FVÒw2æÖRVæFW"—Bà¢–b†BæÆòbb'W7DG&vâbbG—VöbG&tÆöF÷WD6&BÓÓÒvgVæ7F–öâr’²G&tÆöF÷WD6&B†2ÂBÂ‚Â'’²B“²'W7DG&vâÒG'VS²Ð¢òòu$dT„õ$â7V·2v—F‚†—2÷vâf6R†§2öw&fV†÷&âæ§2v…÷'G&—B¢–b†Bæv‚bb'W7DG&vâbbG—Vöbv…÷'G&—BÓÓÒvgVæ7F–öâr’²v…÷'G&—B†2Â‚Â'’²BÂcB“²'W7DG&vâÒG'VS²Ð¢–b†Bæç2bb'W7DG&vâ’°¢6öç7B&²Òv'W7Br²Bæç2æ6†$Bƒ’çFõWW$66R‚’²Bæç2ç6Æ–6Rƒ“°¢–b‡G—VöbÖVF–fWF6‚ÓÓÒvgVæ7F–öâr’ÖVF–fWF6‚†&²“°¢6öç7B&’ÒG—VöbÔTD”ô”ÔrÓÒwVæFVf–æVBrbbÔTD”ô”Ôu¶&µÓ°¢–b†&’bb&’ææGW&Åv–GF‚’°¢6öç7B2ÒcC°¢2ç6fR‚“°¢2æ&Vv–åF‚‚“²2æ&2‡‚²2ò"Â'’²B²2ò"Â2ò"ÂÂr“²2æ6Æ—‚“°¢2æG&t–ÖvR†&’Â‚Â'’²BÂ2Â2“°¢2ç&W7F÷&R‚“°¢'W7DG&vâÒG'VS°¢Ð¢Ð¢–b‚'W7DG&vâ’G&u÷'G&—B†2Â‚Â'’²BÂW‡"“°¢òòââääB„U"$ôE’tT%2D„R4ÔRd4RâF†R'W7BæBF†R7&—FR&RF†P¢òò6ÖR6†&7FW"æBW6VBFòF—6w&VS¢F†R÷'G&—B6÷VÆB&RÆ—7FVæ–æp¢òò7W&–÷W6Ç’v†–ÆRF†R6BöâF†RfÆö÷"&V†–æB—B7F&VB&Ææ¶Ç’†VBà¢òòvæWWG&ÂrÖ2Fò†W"&W7F–ær7WFRf6R&F†W"F†âFòæ÷F†–ærÂ6ò¢òòÆ–â6öçfW'6F–öâ7F–ÆÂÆVfW2†W"Æöö¶–ærÆ–¶R†W'6VÆbà¢–b‡Æ–W"bbÆ–W"æÖööE6WB¢Æ–W"æÖööE6WB†W‡"ÓÓÒvæWWG&Âròv6ÆÒr¢W‡"ÂãB“°¢Ð¢–b‚æ÷FR’gG‡B†BææÖRÇÂrrÂ'FÂòGƒ²Gr¢GƒÂ'’²#RÂ’À¢BæÆòbbG—VöbÄôDõUEô4ôÂÓÒwVæFVf–æVBrbbÄôDõUEô4ôÅ¶BæÆõÒòÄôDõUEô4ôÅ¶BæÆõÒ¢r33vffCrÂ'FÂòw&–v‡Br¢vÆVgBr“°¢ÆWBG’Òæ÷FRò'’²#"¢'’²Cc°¢–b†Bç'2’²G&tvÇ—…FW‡B†2ÂBç'2ÂGƒ²Grò"ÂG’ÂÂw&v&ƒ#Ã##Ã#SRÃãcR’rÂw&v&ƒ#Ã##Ã#SRÃãB’r“²G’³Òvƒ²Ð¢òò&&–2—26WBg&öÒF†R&–v‡BVFvRæBG—VBv†öÆRv÷&BBF–ÖP¢òò†§2÷&WfVÂæ§2’Â6ò—G2ÆWGFW'2&RÇv—2¦ö–æVB2F†W’v–ÆÂf–æÆÇ’&P¢òò#‚Âæ÷Bc¢öâ†öæRF†R“c×v–FRg&ÖR—2G&vâB&÷WBGvð¢òòF†—&G2Â6òb'&—fVB2‚(	B÷væW"Â##bÓÓ3¢'fW'’6ÖÆÂÂ&&VÇ¢òò&VF&ÆR"âF†RvR—2w&VBæBv–æFVBBF†—26—¦R†FÆtföçB’à¢6öç7Bg2ÒBç'2ò’¢#°¢2æföçBÒscr²g2²w‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢G&u&WfVÄÆ–æW2†2Âf–Wrå"Â'FÂòGƒ²Gr¢GƒÂG’²"ÂÆ‚Â'FÂòw&–v‡Br¢vÆVgBrÀ¢‡7G"Â‚Â’ÂÂ’ÓâgG‡B‡7G"Â‚Â’Âg2Âr6SfVVcbrÂÂÂçVÆÂÂscr’“°¢òòF†R&ö×BV'2öæÇ’öæ6RF†RvR—2v†öÆR(	B)kÂVæFW"†Æb¢òò6VçFVæ6R–çf—FW2F†R&W72F†Bv÷VÆB6¶—F†R÷F†W"†Æ`¢–b‡f–WræFöæR’°¢6öç7BRÒãSR²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’ò#c’¢ã3S°¢2ç6fR‚“²2ævÆö&ÄÇ†ÒS°¢gG‡B‡f–WræÖ÷&Rò~)kÂr¢~)jrÂCƒÂC“BÂ2Âr3–f#†3‚r“°¢2ç&W7F÷&R‚“°¢–b‡f–WrçvW2æÆVæwF‚â’°¢f÷"†ÆWB²Ò²²Âf–WrçvW2æÆVæwFƒ²²²²’°¢2æf–ÆÅ7G–ÆRÒ²ÓÓÒBçròr33vffCr¢w&v&ƒƒÃ#RÃ##Ãã2’s°¢2æ&Vv–åF‚‚“²2æ&2‚‡'FÂòc²‡f–WrçvW2æÆVæwF‚ÒÒ²’¢¢ƒÒ‡f–WrçvW2æÆVæwF‚ÒÒ²’¢’ÂC“BÂ²ÓÓÒBçrò2¢"ã"ÂÂr“²2æf–ÆÂ‚“°¢Ð¢Ð¢Ð¢ÒVÇ6R–b‡7BÓÓÒtôddU"r’°¢G&töffW"‚“°¢ÒVÇ6R–b‡7BÓÓÒt%$”Br’°¢G&t'&–Ef–Wr‚“°¢ÒVÇ6R–b‡7BÓÓÒtÔr’°¢G&tÖ‚“°¢ÒVÇ6R–b‡7BÓÓÒt$rr’°¢G&t&r‚“°¢ÒVÇ6R–b‡7BÓÓÒt5$U5Br’°¢G&t7&W7B‚“°¢ÒVÇ6R–b‡7BÓÓÒtd”ÄÕ2r’°¢G&tf–Æ×2‚“°¢ÒVÇ6R–b‡7BÓÓÒuäTÄÄ•5Br’°¢G&uæVÄÆ—7B‚“°¢ÒVÇ6R–b‡7BÓÓÒu4„õr’°¢G&u6†÷‚“°¢ÒVÇ6R–b‡7BÓÓÒtdU%%’r’°¢³$fW''”G&r‚“°¢ÒVÇ6R–b‡7BÓÓÒuE$TRr’°¢G&uG&VR‚“°¢ÒVÇ6R–b‡7BÓÓÒu4´”ÄÅ2r’°¢G&u6¶–ÆÇ2‚“°¢ÒVÇ6R–b‡7BÓÓÒu$TÄ”52r’°¢G&u&VÆ–72‚“°¢ÒVÇ6R–b‡7BÓÓÒuE$”Âr’°¢G&uG&–Â‚“°¢Ð¢òò&VgW6Â6–Bv†–ÆRÖVçR—2÷Vâ—26–BôâF†RÖVçR†§2ö÷fW&Æ’æ§2¢–b‡G—VöbG&tÖVçT×6rÓÓÒvgVæ7F–öâr’G&tÖVçT×6r‚“°¢òòÄ5BÂõdU"UdU%•D„”ärÂäBôäÅ’t„TâD„RU$Â4´TBdõ"•Bâ6VR§2öF–ræ§3 ¢òòF†RæVÂW†—7G2&V6W6RF‡&VRfVÇG2–â&÷rvW&R&W÷'FVBöfb†öæP¢òòæB6÷VÆBæ÷B&R&W&öGV6VB†W&RÂæBwVW72&÷WB6öÖV&öG’VÇ6Rw2FWf–6P¢òò6÷7BâWfVæ–æræB6†—VB&Vw&W76–öâà¢–b‡G—VöbG&tF–rÓÓÒvgVæ7F–öâr’G&tF–r‚“°§Ð¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòD„R%$ôD45BdÄÅ2(	BF†R÷Væ–ærÂ6†÷B2f–ÆÒâæ–æR6†÷G26''––ærF†P¢òò&öÆöwVRw2V–v‡BÆ–æW2‡F†R6vW2rÆ–æR&–FW2Gvò6†÷G2“¢&VæWföÆVçB'&öF67B&V–ær÷fW'w&—GFVâ–çFò¢òò6öÖÖæBÂf—fRwV&F–ç2vö–ærFòF†V—"¶æVW2ÂæBöæRg&ÖRF†Bv2æWfW ¢òòv—&VBFòF†R6öærv¶–ærWÆöæRà¢òð¢òòF†—2—2F†RôäÅ’÷Væ–ærF†RvÖR†2âF†W&Rv26V6öæBöæR(	B†æBÖG&và¢òò6öÖ–2öbF†R6ÖR7F÷'’(	BæB—B—2FVÆWFVB&F†W"F†â¶WB27&RÀ¢òò&V6W6R7&RF†B6âv–â—2æ÷B7&Râv†VâF†Rf–ÆÒ6ææ÷BFV6öFRÀ¢òòF†RfÆÆ&6²—2æ÷rF†—26ÖRf–ÆÒ†VÆBöâ—G2÷vâg&ÖW2‡6VRG&t6–æR’À¢òòæWfW"F–ffW&VçBFVÆÆ–ærà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¦6öç7B”åE$õôd”ÄÒÒ°¢²v–çG&órÂv6–æUö3uÒÂòòF†R¶W&æVÂFWF‡2Âv÷&¶–ær2öæP¢²v–çG&ó"rÂv6–æUö32uÒÂòòÔõD„U"ÕbÂF†R'&öF67B†V'@¢²v–çG&ó2rÂv6–æUö3BuÒÂòò6öÖWF†–ær÷WG6–FRç7vW'2†W"6öæp¢²v–çG&óBrÂv6–æUö3RuÒÂòòg&WVVæ7’'’g&WVVæ7’ÂF†R6–væÂGW&ç0¢²v–çG&óRrÂv6–æUö3buÒÂòòöæRv÷&¶W"w2W–RvöW2g&öÒ7–âFò&VC¢ô$U¢²v–çG&óbrÂv6–æUö3ruÒÂòòF†Rw&VBwV&F–ç2¶æVVÂf—'7@¢²v–çG&óf"rÂv6–æUö3ruÒÂòòæB6vR–â—G2÷vâ¶–ævFöÓ¢F†R66÷'–öâÂF¶Vâv†W&R—BÆ’‡F†R6ÖRÆ–æR&–FW2&÷F‚6†÷G2¢²v–çG&órrÂv6–æUö3‚uÒÂòòöæRg&ÖRv2æWfW"v—&VBFòF†R6öæp¢²v–çG&ó‚rÂv6–æUö3uÒÂòò6†Rv¶W2Fò6–ÆVçB6—G’ÂæBvöW0¥Ó°¦gVæ7F–öâ–çG&ôf–ÆÕ&VVÂ‚’°¢6öç7B†fRÒ‡G—Vöbv–æF÷rÓÒwVæFVf–æVBrbbv–æF÷råd”Eôd”ÄU2’ÇÂ·Ó°¢&WGW&â”åE$õôd”ÄÒæf–ÇFW"‡2Óâ†fU·5³ÕÒ“°§Ð¦gVæ7F–öâ7F'D–çG&ôf–ÆÒ‚’°¢6öç7B&VVÂÒ–çG&ôf–ÆÕ&VVÂ‚“°¢v†–ÆR‡&VVÂæÆVæwF‚’°¢6öç7B¶²Â6ÒÒ&VVÂç6†–gB‚“°¢W&–g•&VÆöB†²“°¢–b‡7F'EW&–g”7WB†²’’°¢ræ7WBæ6Ò6²ræ7WBçF–VçBÒG'VS°¢rç&VVÂÒ&VVÂæÖ‡2Óâ5³Ò“°¢rç&VVÄ6Ò&VVÂæÖ‡2Óâ5³Ò“°¢rç&VVÄVæBÒt4”äRs°¢f–ÆÔ†VB„rç&VVÂ“°¢&WGW&âG'VS°¢Ð¢Ð¢rç&VVÂÒçVÆÃ²rç&VVÄ6ÒçVÆÃ²rç&VVÄVæBÒçVÆÃ°¢&WGW&âfÇ6S°§Ð¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„RõTä”ärt•E2dõ"DÂæBF†B—2æ÷BöÆ—FVæW72(	B—B—2F†RöæÇ’v¢òòF†Rf–ÆÒ6âÆ’BÆÂâ'&÷w6W'2&VgW6RFò7F'Bf–FVòF†Bæò‡VÖâ6¶V@¢òòf÷"ÂæBF†—2öæRv27F'F–ær—G6VÆbF†R–ç7FçBF†RvRÆöFVBÂ&Vf÷&RF†P¢òòÆ–W"†BF÷V6†VBç—F†–ærâ6òÆ’‚’v2&V¦V7FVBÂF†R&VVÂÖ&¶VB—G6VÆ`¢òòVçÆ–&ÆRÂæBF†R6öÖ–2fÆÆ&6²6ÖRW–ç7FVC¢F†RæWr÷Væ–ærv0¢òò'Vææ–ær6÷'&V7FÇ’æBÆ÷6–ærFò—G2÷vâ6fWG’æWBÂWfW'’F–ÖRÂöâW†7FÇ¢òòF†RFWf–6W2Ö÷7BV÷ÆRW6Rà¢òð¢òò&V†–æBFÂF†Rf–FVò—2VæÆö6¶VBæB&–ÖVBÂF†Rf–ÆR†2†BÖöÖVçBFð¢òò'&—fRÂæBVF–ò—2ÆÆ÷vVBFò7F'Bv—F‚—Bà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦gVæ7F–öâ7F'D6–æR‚’°¢ÖVF–fWF6‚‚v–çG&õ3rÂG'VR“°¢òòF†Rf—'7BGvò6†÷G2Âæ÷BÆÂV–v‡B(	B7F'D–çG&ôf–ÆÒ¶VW2F†Rv–æF÷p¢òòF÷VBWg&öÒF†W&Râ6VRf–ÆÔ†VB‚’à¢G'’²f–ÆÔ†VB„”åE$õôd”ÄÒæÖ‡2Óâ5³Ò’“²Ò6F6‚†R’·Ð¢7F'D6–æTæ÷r‚“°§Ð¦gVæ7F–öâ7F'D6–æTæ÷r‚’°¢G'’²W&–g”vW7GW&R‚“²Ò6F6‚†R’·Ð¢ræ6–æRÒ²“¢ÂC¢Ó°¢òòD„RõTä”är„2•E2õtâ44õ$RÂæBVçF–Âæ÷ræ÷F†–ærWfW"6¶VBf÷"—C ¢òòF†R6Æ÷BW†—7FVBÂF†RG&6²6B–â76WG2ö×W6–2ÂæB6WD×W6–2‚v–çG&òr’v0¢òòæ÷B6ÆÆVBg&öÒç—v†W&R–âF†RvÖRâ6òF†R&öÆöwVR(	B&VæWföÆVç@¢òò'&öF67B&V–ær÷fW'w&—GFVâ–çFò6öÖÖæBÂæBf—fRwV&F–ç2vö–ærFð¢òòF†V—"¶æVW2(	BÆ–VB÷WBVæFW"F†Rg&–VæFÇ’F—FÆRF†VÖRà¢6WD×W6–2‚v–çG&òr“°¢–b‡7F'D–çG&ôf–ÆÒ‚’’&WGW&ã°¢rç7FFRÒt4”äRs°§Ð¢òòvR7F'BF–ÖW2–âF†R÷&–v–æÂ66÷&RÂæB†÷rÆöærV6‚vRF¶W2Fð¢òòf–æ—6‚V&–ær‡æVÇ2÷VBÂ6F–öç2G—VB’(	B&W76–æræW‡B&Vf÷&P¢òòF†B&WfVÇ2F†Rv†öÆRvR–ç7FçFÇ“²&W76–ærv–âGW&ç2—@¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòD„RõTä”ärÂ„TÄBâv†Vâ'&÷w6W"v–ÆÂæ÷BFV6öFRF†Rf–ÆÒ(	BâöÆB†öæRÂ¢òòÆö6¶VBÖF÷vâvV'f–WrÂ†VFÆW72FW7B(	BF†R7F÷'’—27F–ÆÂFöÆBv—F‚F†P¢òòf–ÆÒw2õtâg&ÖW3¢öæR7F–ÆÂÆ–gFVBg&öÒV6‚öbF†RV–v‡B6†÷G2Â–âF†P¢òò6ÖR÷&FW"ÂVæFW"F†R6ÖR66÷&RÂ6''––ærF†R6ÖRÆ–æW2â6ÖR÷Væ–ærB¢òòF–ffW&VçBg&ÖR&FRÂæ÷BF–ffW&VçB÷Væ–ærà¢òð¢òòv†BW6VBFòÆ—fR†W&Rv2†æBÖG&vâ6öÖ–2FVÆÆ–ærF†—27F÷'’6V6öæ@¢òòv’Â–â—G2÷vâ'BÂöâ—G2÷vâF–Ö–ærâ—B—2vöæRâGvò÷Væ–æw2ÖVçBF†P¢òòvÖR6÷VÆB6†÷rF†Rw&öæröæR(	BæB—BF–BÂWfW'’F–ÖRf–FVòv2&Æö6¶VBÀ¢òòv†–6‚öâ†öæRv2WfW'’F–ÖRà¢òòÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÓÐ¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„R4õTäB•2äõBÔ•54”ärÂ•B•2t•D”ärâæò'&÷w6W"v–ÆÂ7F'BVF–òF†Bæð¢òò‡VÖâ6¶VBf÷"(	BF†B—2'VÆRöbF†RÆFf÷&ÒÂæ÷B6WGF–ærvR6âGW&à¢òòöfbâ6òF†R÷Væ–ær7F'G2öâ—G2÷vâv—F‚–7GW&R†×WFVBf–FVò•2ÆÆ÷vVBFð¢òòWF÷Æ’’æBF†R66÷&R¦ö–ç2F†R–ç7FçBç—F†–ær—2F÷V6†VBâVçF–ÂF†Và¢òòF†—2&FvR6—G2–âF†R6÷&æW"6ò6–ÆVæ6RæWfW"&VG22'&ö¶VâvÖS¢—@¢òò6—2v†B—2Ö—76–æræBW†7FÇ’†÷rFòvWB—BÂæB—BF—6V'2'’—G6VÆ`¢òòF†RÖöÖVçBF†R×W6–2—2'Vææ–ærà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦gVæ7F–öâG&u6÷VæD6†—‡G6V2’°¢–b‡G—Vöb6÷VæDÆö6¶VBÓÒvgVæ7F–öârÇÂ6÷VæDÆö6¶VB‚’’&WGW&ã°¢6öç7BRÒãR²ÖF‚ç6–â‡G6V2¢"ãb’¢ãS°¢òò6öçG&öÆÆW"6ææ÷BVæÆö6²VF–ò(	BB&W72—2æ÷BW6W"vW7GW&R2f ¢òò2F†R'&÷w6W"—26öæ6W&æVB(	B6òBÆ–W"æVVG2Fò&RFöÆBv†Bt”ÄÀ¢òòv÷&²&F†W"F†â'Ff÷"6÷VæB"÷fW"vÖRF†W’&RÆ––ærv—F‚7F–6²à¢6öç7BöåBÒG—VöbBÓÒwVæFVf–æVBrbbBbbBæöã°¢6öç7BG‡BÒöåBòB‚vvFU÷6÷VæE÷Br’¢B‚vvFU÷6÷VæBr“°¢2ç6fR‚“°¢2ævÆö&ÄÇ†Òãs"²R¢ã#ƒ°¢2æföçBÒscG‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7BGrÒ2æÖV7W&UFW‡B‡G‡B’çv–GFƒ°¢6öç7BrÒGr²s‚Â‚ÒCƒÒrò"Â’Ò#‚Â‚Ò3C°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃÃBÃãs‚’s²'"†2Â‚Â’ÂrÂ‚Â‚ò"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Âr²ƒã3R²R¢ãB’²r’s²2æÆ–æUv–GF‚ÒãS°¢'"†2Â‚Â’ÂrÂ‚Â‚ò"“²2ç7G&ö¶R‚“°¢òòÆ—GFÆR7V¶W"v—F‚Gvò&72ÂG&vâ&F†W"F†âG'W7F–ærâVÖö¦’föç@¢6öç7B—‚Ò‚²#Â—’Ò’²‚ò#°¢2æf–ÆÅ7G–ÆRÒr33vffCs°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò†—‚Â—’ÒB“²2æÆ–æUFò†—‚²RÂ—’ÒB“²2æÆ–æUFò†—‚²Â—’Ò’“°¢2æÆ–æUFò†—‚²Â—’²’“²2æÆ–æUFò†—‚²RÂ—’²B“²2æÆ–æUFò†—‚Â—’²B“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr33vffCs²2æÆ–æUv–GF‚Òãc°¢f÷"†ÆWB’Ò²’Â#²’²²’°¢2æ&Vv–åF‚‚“²2æ&2†—‚²"Â—’ÂR²’¢BãRÂÓãƒRÂãƒR“²2ç7G&ö¶R‚“°¢Ð¢gG‡B‡G‡BÂ‚²SB²Grò"Â’²‚ò"²ÂBÂr6Ffc6fbrÂv6VçFW"rÂçVÆÂÂscr“°¢2ç&W7F÷&R‚“°¢2ævÆö&ÄÇ†Ò°§Ð¦6öç7B4”äUô„ôÄBÒbãC²òò6V6öæG26†÷B—2†VÆ@¦6öç7B4”äUôD•52Òã“²òòæBF†RF—76öÇfRg&öÒF†R6†÷B&Vf÷&R—@¦gVæ7F–öâ6–æTVæB‚’°¢G'’²Æö6Å7F÷&vRç6WD—FVÒ‚v6%ö–çG&õ÷6VVârÂsr“²Ò6F6‚†R’·Ð¢ræ6–æRÒçVÆÃ°¢òòD„RõTä”ärDôU2äõB„äB$4²DòD„RÔTåRÄôõâÖV7W&VB†Fö72ô5EôôäRæÖB“ ¢òòf÷'G’×6—‚6V6öæG2öbF†R–çG&ö66÷&RÂæBF†VâF†RF–ff–7VÇG’–6¶W ¢òò6æVBF†R&ööÒ&6²FòF—FÆV(	BF†RÆ7BF†–ærÆ–W"†V'2&Vf÷&P¢òòvÖWÆ’v2F†RGVæRg&öÒ&Vf÷&RF†Rf–ÆÒâF†R&VVÂw2÷vâF†VÖR6'&–W0¢òòF‡&÷Vv‚F†RôäR6†ö–6RF†BföÆÆ÷w2—BæB†æG2÷fW"FòF†R¶–ævFöÒv†Và¢òòF†R'Vâ7F'G2â&6¶–ær÷WBFòF†RÖVçR&÷W"7F–ÆÂF¶W2F†RÖVçRw2GVæRà¢–b„rç7FFRÓÒuÄ’rbbrægFW$6–æRÓÒtD”dbr’6WD×W6–2‚wF—FÆRr“°¢–b„rægFW$6–æRÓÓÒtD”dbr’°¢rægFW$6–æRÒçVÆÃ²ræF–fd–G‚Ò°¢rçVæEF†VÖRÒrçVæEF†VÖRÇÂvÖTÆö6²‚’ÇÂw&ö&òs°¢rç7FFRÒtD”dbs°¢ÒVÇ6R²rç7FFRÒtÔTåRs²ræÖVçT–G‚Ò²Ð§Ð¦gVæ7F–öâWFFT6–æR†GB’°¢6öç7B6’Òræ6–æS°¢–b‚6’’²6–æTVæB‚“²&WGW&ã²Ð¢–b†6’æ’ÓÒçVÆÂ’²6’æ’Ò²6’çBÒ²Ð¢6’çB³ÒGC°¢òòD„R$TDU"u24ôåE$ôÅ3¢F†R&VVÂæWfW"'Vç2v’öâ—G2÷vâ(	BæW‡BÖ÷fW2¢òò6†÷BöâÂ&6²&R×&VG2F†RöæR&Vf÷&RÂ6¶—ÆVfW0¢6öç7BæW‡BÒ–å‚tô²r’ÇÂ–å‚t¥TÕr’ÇÂ–å‚tD²r’ÇÂ–å‚u$”t…Br“°¢6öç7B&WbÒ–å‚tÄTeBr“°¢–b‚†æW‡BÇÂ&Wb’bb–çG&õ6÷VæEF‚’’&WGW&ã°¢–b†–å‚uU4Rr’ÇÂ–å‚t$4²r’’²6g‚‚wV’r“²6–æTVæB‚“²&WGW&ã²Ð¢òòD„R4D”ôâ•2$TB$Tdõ$RD„R4„õBÔõdU2†÷væW"Â##bÓÓ“¢æòVç&V@¢òò&w&‚F—6V'2öâF–ÖW"’âF†R†VÆB7F–ÆÇ2æòÆöævW"GW&â'¢òòF†V×6VÇfW3²F†Rf—'7B&W72f–æ—6†W2G—–ærF†R6F–öâÂÆFW"öæRGW&ç0¢òòF†R6†÷B(	BF†R6ÖR'VÆR2WfW'’F–ÆöwVR†§2ö÷fW&Æ’æ§26&W72’à¢6öç7B6Ò”åE$õôd”ÄÕ¶6’æ•Òbb”åE$õôd”ÄÕ¶6’æ•Õ³Ó°¢–b†6bbG—Vöb6&VFW"ÓÓÒvgVæ7F–öâr’°¢–b‚6’æ7"ÇÂ†6’æ7$’ÓÒ6’æ’bb6’æ7$6ÓÒ6’’6’æ7"Ò6&VFW"‡B†6’“°¢6’æ7$’Ò6’æ“²6’æ7$6Ò6°¢6F–6²†6’æ7"ÂGB“°¢Ð¢–b†æW‡Bbb6’æ7"bbG—Vöb6&W72ÓÓÒvgVæ7F–öârbb6&W72†6’æ7"’’&WGW&ã°¢–b†æW‡B’²6g‚‚wV’r“²6’æ’²³²6’çBÒ²Ð¢VÇ6R–b‡&Wbbb6’æ’â’²6g‚‚wV’r“²6’æ’ÒÓ²6’çBÒ²Ð¢VÇ6R–b†6’çBâ4”äUô„ôÄBbb6’²6’æ’²³²6’çBÒ²Ð¢–b†6’æ’ãÒ”åE$õôd”ÄÒæÆVæwF‚’6–æTVæB‚“°§Ð¦gVæ7F–öâ6–æU7F–ÆÂ†’’°¢–b†’ÂÇÂ’ãÒ”åE$õôd”ÄÒæÆVæwF‚’&WGW&âçVÆÃ°¢6öç7B–ÒÒÔTD”ô”Ôu²v–çG&õ2r²”åE$õôd”ÄÕ¶•Õ³Òç6Æ–6RƒR•Ó²òò'’F†R6†÷Bw2÷vâæÖS¢6†÷B7WB–çFòF†RÖ–FFÆRFöW2æ÷B6†–gBF†R&W7@¢&WGW&â†–Òbb–ÒææGW&Åv–GF‚’ò–Ò¢çVÆÃ°§Ð¢òò7F–ÆÂ—2æWfW"6–×Ç’7FVBöã¢—BG&–gG2æB7vVÆÇ27&÷72—G2†öÆBÂ6ð¢òòF†R6†÷B'&VF†W2F†Rv’F†Rfö÷FvR—B6ÖRg&öÒFöW0¦gVæ7F–öâ6–æU6†÷B†–ÒÂ²ÂF—"’°¢–b‚–Ò’&WGW&ã°¢òò&VGV6VBÖ÷F–öã¢F†R7F–ÆÂ—2†VÆBÂæ÷BææVB†§2÷&WfVÂæ§2&VGV6TÖ÷F–öâ¢–b‡G—Vöb&VGV6TÖ÷F–öâÓÓÒvgVæ7F–öârbb&VGV6TÖ÷F–öâ‚’’²ÒãS°¢6öç7B¢ÒãR²ãsR¢³°¢6öç7BrÒ“c¢¢Â‚ÒSC¢£°¢6öç7B‚Òƒ“cÒr’ò"²F—"¢‡rÒ“c’¢ãR¢ƒãRÒ²“°¢2æG&t–ÖvR†–ÒÂ‚ÂƒSCÒ‚’ò"Ò†‚ÒSC’¢ã"ÂrÂ‚“°§Ð¦gVæ7F–öâG&t6–æR‚’°¢6öç7B6’Òræ6–æS²–b‚6’’&WGW&ã°¢–b†6’æ’ÓÒçVÆÂ’²6’æ’Ò²6’çBÒ²Ð¢2æf–ÆÅ7G–ÆRÒr3s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢6öç7B–ÒÒ6–æU7F–ÆÂ†6’æ’“°¢6öç7BF—72Ò6Æ×†6’çBò4”äUôD•52ÂÂ“°¢6öç7B²Ò6Æ×†6’çBò4”äUô„ôÄBÂÂ“°¢–b‚–Ò’°¢òòF†R'B†2æ÷B'&—fVB–WC¢öæR6Æ÷r'&VF‚öb†W"÷vâÆ–v‡BÂF†R6ÖP¢òòv—BF†Rf–ÆÒ6†÷w2v†–ÆR6Æ—'VffW'0¢6öç7BRÒãR²ÖF‚ç6–â†6’çB¢"ãB’¢ãS°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BsÒ2æ7&VFU&F–Äw&F–VçBƒCƒÂ#sÂBÂCƒÂ#sÂ#C“°¢sæFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚Âr²ƒãR²R¢ãR’²r’r“°¢sæFD6öÆ÷%7F÷ƒÂw&v&ƒSRÃ#SRÃ#‚Ã’r“°¢2æf–ÆÅ7G–ÆRÒs²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢ÒVÇ6R°¢6öç7B&6²ÒF—72Âò6–æU7F–ÆÂ†6’æ’Ò’¢çVÆÃ°¢–b†&6²’²2ç6fR‚“²2ævÆö&ÄÇ†Ò²6–æU6†÷B†&6²ÂÂ†6’æ’Ò’R"òÓ¢“²2ç&W7F÷&R‚“²Ð¢2ç6fR‚“²2ævÆö&ÄÇ†Ò&6²òF—72¢6Æ×†6’çBòãRÂÂ“°¢6–æU6†÷B†–ÒÂ²Â6’æ’R"òÓ¢“°¢2ç&W7F÷&R‚“°¢òòF†R6ÖR7W&f6–ær&ÆööÒæBf–væWGFRF†Rf–ÆÒ—2&W6VçFVBv—F‚Â6òF†P¢òò†VÆBfW'6–öâæBF†RÖ÷f–æröæRÆöö²Æ–¶RöæR–V6Röbv÷&°¢–b†6’çBÂãR’°¢6öç7B"ÒÒ6’çBòãS°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²2ævÆö&ÄÇ†Ò"¢ãCS°¢6–æU6†÷B†–ÒÂ²²ãb¢"Â6’æ’R"òÓ¢“°¢2ç&W7F÷&R‚“°¢Ð¢2ç6fR‚“°¢6öç7BfrÒ2æ7&VFU&F–Äw&F–VçBƒCƒÂ#sÂ#ÂCƒÂ#sÂSc“°¢fræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃ’r“²fræFD6öÆ÷%7F÷ƒÂw&v&ƒÃÃÃãSR’r“°¢2æf–ÆÅ7G–ÆRÒfs²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢2ç&W7F÷&R‚“°¢Ð¢2ævÆö&ÄÇ†Ò°¢òòD„R4D”ôâÂ6WBW†7FÇ’2F†Rf–ÆÒ6WG2—@¢6öç7B6Ò”åE$õôd”ÄÕ¶6’æ•Òbb”åE$õôd”ÄÕ¶6’æ•Õ³Ó°¢–b†6bb6’æ7"bb6’æ7$’ÓÓÒ6’æ’bbG—VöbG&t6F–öâÓÓÒvgVæ7F–öâr’°¢òò—B7F—2VçF–ÂF†R6†÷B—2GW&æVB(	B6VRWFFT6–æP¢G&t6F–öâ†6’æ7"Â6Æ×†6’çBòãRÂÂ’“°¢ÒVÇ6R–b†6’°¢6öç7BÒ6Æ×†6’çBòãrÂÂ’¢6Æ×‚„4”äUô„ôÄBÒ6’çB’òãRÂÂ“°¢–b†âã’°¢2ç6fR‚“²2ævÆö&ÄÇ†Ò°¢6öç7BG‡BÒB†6“°¢2æföçBÒsc#'‚%6VvöRT’"ÂF†öÖÂ6ç2×6W&–bs°¢6öç7Bs"ÒÖF‚æÖ–âƒ“Â2æÖV7W&UFW‡B‡G‡B’çv–GF‚²C“°¢6öç7Bs"Ò2æ7&VFTÆ–æV$w&F–VçBƒÂC3"ÂÂS“°¢s"æFD6öÆ÷%7F÷ƒÂw&v&ƒBÃ‚Ã"Ã’r“²s"æFD6öÆ÷%7F÷ƒãRÂw&v&ƒBÃ‚Ã"Ããs"’r“°¢s"æFD6öÆ÷%7F÷ƒÂw&v&ƒBÃ‚Ã"Ã’r“°¢2æf–ÆÅ7G–ÆRÒs#²2æf–ÆÅ&V7BƒCƒÒs"ò"Ò3ÂC3"Âs"²cÂc‚“°¢gG‡B‡G‡BÂCƒÂCc‚ÂÖF‚æÖ–âƒ#"Â#"¢ƒcòÖF‚æÖ‚ƒÂ2æÖV7W&UFW‡B‡G‡B’çv–GF‚’’Âr6VcFfbrÂv6VçFW"rÂw&v&ƒÃÃÃãƒR’rÂscr“°¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢Ð¢òò†÷r×V6‚7F÷'’—2ÆVgBÂf÷"Æ–W"v†ò6ææ÷B&VBF†R6F–öç2–W@¢f÷"†ÆWB’Ò²’Â”åE$õôd”ÄÒæÆVæwFƒ²’²²’°¢6öç7BöâÒ’ÓÓÒ6’æ“°¢2æf–ÆÅ7G–ÆRÒöâòr33vffCr¢w&v&ƒƒÃ#RÃ##Ãã#‚’s°¢2æ&Vv–åF‚‚“²2æ&2ƒCƒ²†’Ò„”åE$õôd”ÄÒæÆVæwF‚Ò’ò"’¢bÂSÂöâò2ãB¢"ã"ÂÂr“°¢2æf–ÆÂ‚“°¢Ð¢–b†6’çBâãbÇÂ6’æ’â’°¢2ç6fR‚“°¢2ævÆö&ÄÇ†Òã3R²ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òC#’¢ã#°¢gG‡B‡B‚vvFUöæW‡Br’ÂCƒÂS#BÂRÂr3–f#†3‚rÂv6VçFW"r“°¢2ç&W7F÷&R‚“°¢Ð¢G&u6÷VæD6†—‡W&f÷&Öæ6Rææ÷r‚’ò“°§Ð¢òòÒÒÒÒF†RÖ6†–æRv÷&ÆBw2V÷ÆRÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò&V'V–ÇB2dôÅTÔU2Âæ÷B7F–6¶W'3¢WfW'’f÷&Ò—2F‚6Æ—VBFò¢òòF–vöæÂÆ–v‡B&×‡WW"ÖÆVgB¶W’Æ–v‡BÂ6ööÂ6†F÷w2Âv&ÒÆ–v‡G2’À¢òòv—F‚6VvÖVçFVB&–ÒÂ7–ÖÖWG&–2vV"ÂæBW†7FÇ’öæRVÖ—76—fR66VçBà¢òòÆö6Â76S¢÷&–v–âBF†RfVWBÂf6–ær·ƒ²F†R6ÆÆW"fÆ—2æB&ö'2à¦gVæ7F–öâG&tå4&öG’†2Â–BÂFâÂFÆ¶–ær’°¢6öç7BÆ–âÒ‡ƒÂ“ÂƒÂ“Â7B’Óâ°¢6öç7BrÒ2æ7&VFTÆ–æV$w&F–VçB‡ƒÂ“ÂƒÂ““°¢f÷"†6öç7B3"öb7B’ræFD6öÆ÷%7F÷‡3%³ÒÂ3%³Ò“°¢&WGW&âs°¢Ó°¢6öç7BòÒ‡‚Â"Â’Óâ°¢2ç6fR‚“²2ævÆö&ÄÇ†ÒÓÒçVÆÂòã2¢²2æf–ÆÅ7G–ÆRÒr3Cs"s°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡‚ÂÓÂ"Â"¢ã#"ÂÂÂr“²2æf–ÆÂ‚“²2ç&W7F÷&R‚“°¢Ó°¢6öç7B&Æ–æ²Ò‡FâRBã2’ÂãÂ&Æ–æ³"Ò‚‡Fâ²ãr’R2ãr’Âã°¢–b‡FÆ¶–ær’2ç&÷FFR‚Óã2²ÖF‚ç6–â‡Fâ¢‚’¢ãR“°¢7v—F6‚†–B’°¢66Rw6W'fòs¢²òòF†RöÆBVæ—B(	Bv÷&â7†W&RöâG&VG2Â7F–ÆÂv&Ð¢6öç7B'"ÒÖF‚ç6–â‡Fâ¢ã’’¢ãƒ°¢òƒÂr“°¢òòG&VB&6S¢7V&RÒ7F&ÆS²—BFöW6âwBG&fVÂ×V6‚ç–Ö÷&P¢2æf–ÆÅ7G–ÆRÒr3#c#Cbs²'"†2ÂÓ2ÂÓrÂ#bÂrÂ2“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó2ÂÓ‚Â‚ÂÂµ³Âr3V3SƒF2uÒÂ³Âr33&C#ruÕÒ“°¢'"†2ÂÓ2ÂÓrÂ#bÂ2ãBÂ"“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3sc2s°¢f÷"†ÆWB²ÒÓ²²ÃÒ²²²²’²2æ&Vv–åF‚‚“²2æ&2†²¢‚ÂÓ2ãBÂ"ã"ÂÂr“²2æf–ÆÂ‚“²Ð¢òòF†R&öG“¢öæRFöÖRÂDTåDTBöâF†R&–v‡B(	B6öæ6fR&—FR–âF†P¢òò6–Æ†÷VWGFRF†BF†—'G’–V'2öb6W'f–6RWBF†W&P¢6öç7B&öG’Ò‚’Óâ°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‚Ó2ÂÓ‚“°¢2æ&W¦–W$7W'fUFò‚ÓbÂÓ#Ò'"ÂÓ’ÂÓ3ãRÒ'"ÂÂÓ3Ò'"“°¢2æ&W¦–W$7W'fUFòƒrÂÓ3Ò'"Â"ÂÓ#bÒ'"Â2ÂÓ’Ò'"“°¢2çVG&F–47W'fUFòƒ2ãbÂÓRÂãbÂÓ"ãB“°¢2çVG&F–47W'fUFòƒã"ÂÓãBÂ"ãBÂÓ‚ãB“°¢2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²&öG’‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚ÓBÂÓ3BÂ"ÂÓbÂµ³Âr6VfSfC"uÒÂ³ã3RÂr63–&F"uÒÂ³ãrÂr3†Cƒ3suÒÂ³Âr3ScS3C’uÕÒ“°¢2æf–ÆÅ&V7B‚Ó‚ÂÓ3bÂ3bÂ3"“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒSÃƒbÃS‚ÃãR’s²òò'W7B&ÆööÒÂöæR6–FRöæÇ¢2æ&Vv–åF‚‚“²2æVÆÆ—6Rƒ’ÂÓ2Ò'"ÂRÂrÂãRÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#"ÃcbÃCBÃãCR’s°¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒÂÓÒ'"Â2ÂBÂãRÂÂr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒCÃ3‚Ã3BÃãR’s²2æÆ–æUv–GF‚Ò²òò†F6‚6VÐ¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓBÒ'"Â‚ÂãBÂ"ãr“²2ç7G&ö¶R‚“°¢òò6VvÖVçFVB&–Ó¢'&–v‡B÷fW"6†÷'B&2ÂÆ÷7BB&÷F‚VæG0¢2ç7G&ö¶U7G–ÆRÒÆ–â‚Ó2ÂÓ3ÂBÂÓ‚Âµ³Âw&v&ƒ#SRÃ#SÃ#3RÃ’uÒÂ³ãCRÂw&v&ƒ#SRÃ#SÃ#3RÃã’’uÒÂ³Âw&v&ƒ#SRÃ#SÃ#3RÃ’uÕÒ“°¢2æÆ–æUv–GF‚Ò"ã#²&öG’‚“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òò'&÷r&–FvRÄDRv—F‚Æ—BF÷VFvS²F†RW–W2&R†÷W6VBVæFW"—@¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó’ÂÓ#‚Ò'"Â‚ÂÓ#"Ò'"Âµ³Âr6#fƒ†2uÒÂ³Âr3VcSƒFuÕÒ“°¢'"†2ÂÓ’ÂÓ#bãRÒ'"ÂrãRÂBÂ"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#SÃ#3RÃãSR’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó‚ÂÓ#bãbÒ'"“²2æÆ–æUFòƒbãRÂÓ#bã‚Ò'"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3sS"s²'"†2ÂÓ‚ÂÓ#2Ò'"ÂRãRÂbãBÂ2“²2æf–ÆÂ‚“°¢6öç7BWÒ&Æ–æ²òã"¢°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#ÃÂr²W²r’s²2ç6†F÷t6öÆ÷"Òr6ff3“cBs²2ç6†F÷t&ÇW"Òs°¢'"†2ÂÓbã"ÂÓ#"Ò'"ÂBãbÂBãBÂãb“²2æf–ÆÂ‚“°¢'"†2Âã"ÂÓ#"Ò'"ÂBÂBÂãb“²2æf–ÆÂ‚“²òò&–v‡BW–RF÷V6‚6ÖÆÆW ¢2ç6†F÷t&ÇW"Ò°¢2æf–ÆÅ7G–ÆRÒw&v&ƒCÃ3bÃ3Ããr’s²òò7V¶W"w&–ÆÆP¢f÷"†ÆWB²Ò²²Â3²²²²’2æf–ÆÅ&V7B‚Ó2²²¢"ãBÂÓ2ã‚Ò'"Âã"Â"ãb“°¢òòöæRçFVææÂ&VçB'’F†R–V'2ÂÆ×7F–ÆÂ'W&æ–ær(	B†—2VÖ—76—fP¢6öç7B7rÒÖF‚ç6–â‡Fâ¢ãR’¢ã#°¢2ç7G&ö¶U7G–ÆRÒr3SsS6bs²2æÆ–æUv–GF‚Òãƒ²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓBÂÓ#’ãRÒ'"“²2çVG&F–47W'fUFò‚ÓrÂÓ3rÒ'"ÂÓ²7rÂÓCÒ'"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr6fc“C3s²2ç6†F÷t6öÆ÷"Òr6fc“C3s²2ç6†F÷t&ÇW"Òs°¢2æ&Vv–åF‚‚“²2æ&2‚Óãb²7rÂÓCãBÒ'"Â"ÂÂr“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò°¢òòÆ—GFÆRföÆFVB&×0¢2ç7G&ö¶U7G–ÆRÒr3C“CC3‚s²2æÆ–æUv–GF‚Ò3²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓãRÂÓbÒ'"“²2çVG&F–47W'fUFò‚Ó2ãRÂÓ"ÂÓãRÂÓ“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓRÒ'"“²2çVG&F–47W'fUFòƒ2ÂÓ"ÂãRÂÓãR“²2ç7G&ö¶R‚“°¢'&V³°¢Ð¢66Rw&F6†WBs¢²òò†W&ÖW2öbF†R67&†V2(	B†—26–Æ†÷VWGFR•2F†R6†÷ ¢6öç7B'"ÒÖF‚ç6–â‡Fâ¢ãb’¢ã“°¢6öç7B7v’ÒÖF‚ç6–â‡Fâ¢ã’¢"ã#°¢òƒ"Â#“°¢òò$T„”äC¢F†R6ÇfvR6²F÷vW&–ær÷fW"†–Ð¢6öç7B6²Ò‚’Óâ°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‚Ó’ÂÓB“°¢2æ&W¦–W$7W'fUFò‚Ó#BÂÓ‚ÂÓ#"ÂÓ3BÂÓBÂÓC“°¢2çVG&F–47W'fUFò‚ÓbÂÓCBÂÂÓC“°¢2çVG&F–47W'fUFòƒ"ÂÓ3ÂÂÓ‚“°¢2çVG&F–47W'fUFòƒÂÓ‚ÂÓ"ÂÓB“°¢2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²6²‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó#BÂÓCBÂ"ÂÓbÂµ³Âr3–ƒScuÒÂ³ãBÂr3sscSFuÒÂ³ãsRÂr3SCCƒ3‚uÒÂ³Âr36333uÕÒ“°¢2æf–ÆÅ&V7B‚Ó#bÂÓCbÂ3ÂCB“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒCÃÃsÃãr’s²'"†2ÂÓ#ÂÓ3Â’Â‚Â"“²2æf–ÆÂ‚“²òò7F—F6†VBF6†W2À¢2æf–ÆÅ7G–ÆRÒw&v&ƒ“BÃ#Ã#‚ÃãcR’s²'"†2ÂÓ"ÂÓ3‚Â‚ÂrÂ"“²2æf–ÆÂ‚“²òòÖ—6ÖF6†VBöâW'÷6P¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ3RÃ3Ã#bÃãb’s²2æÆ–æUv–GF‚Òã#²òò6&vò7G&0¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó#"ÂÓ#"“²2çVG&F–47W'fUFò‚ÓÂÓ#bÂÂÓ#"“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó#ÂÓ"“²2çVG&F–47W'fUFò‚ÓÂÓbÂÂÓ"“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òòFævÆ–ærv&W2öfbF†R6²(	BF†Rv†öÆR6†÷7v—2v†Vâ†R'&VF†W0¢f÷"†ÆWB²Ò²²Â#²²²²’°¢6öç7BGƒ"ÒÓ#²²¢RÂG7rÒÖF‚ç6–â‡Fâ¢ãB²²¢"ã’¢ãC°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒCÃ3BÃ#‚Ãã‚’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‡Gƒ"ÂÓ#²²¢’“²2æÆ–æUFò‡Gƒ"²G7rÂÓB²²¢’“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒ²òr3†f†#r¢r63–VRs°¢–b†²’²2æ&Vv–åF‚‚“²2æ&2‡Gƒ"²G7rÂÓ"ãR²²¢’Â"ÂÂr“²2æf–ÆÂ‚“²Ð¢VÇ6R'"†2ÂGƒ"²G7rÒãbÂÓBÂ2ã"ÂBÂ’Â2æf–ÆÂ‚“°¢Ð¢òò&öÆÆVBF'öâF÷ÂæBF†RÆ×öÆR&V6†–ærf÷'v&@¢2æf–ÆÅ7G–ÆRÒÆ–â‚ÓbÂÓCbÂÓBÂÓ3‚Âµ³Âr6#†cvRuÒÂ³Âr3fSVcCbuÕÒ“°¢'"†2ÂÓrÂÓCRÂRÂbÂ2“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr3FC#3‚s²2æÆ–æUv–GF‚Ò#²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓbÂÓCB“²2çVG&F–47W'fUFòƒBÂÓSÂÂÓCb“²2ç7G&ö¶R‚“°¢òòF†RÆçFW&â(	B„•2Æ–v‡BÂ7v–æv–ærvVçFÇ’Â6VÆÆ–ærv&×F€¢2ç7G&ö¶U7G–ÆRÒr363C&2s²2æÆ–æUv–GF‚Òã#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓCb“²2æÆ–æUFòƒ²7v’ÂÓC“²2ç7G&ö¶R‚“°¢2ç6fR‚“²2çG&ç6ÆFRƒ²7v’ÂÓ3rãR“°¢2æf–ÆÅ7G–ÆRÒr363C&2s²'"†2ÂÓ2ÂÓ2ÂbÂrÂ"“²2æf–ÆÂ‚“°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BÆs"Ò2æ7&VFU&F–Äw&F–VçBƒÂãRÂãRÂÂãRÂ“°¢Æs"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃ##BÃSÃ’r“²Æs"æFD6öÆ÷%7F÷ƒã3RÂw&v&ƒ#SRÃ“Ã“Ããb’r“²Æs"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#SRÃsÃcÃ’r“°¢2æf–ÆÅ7G–ÆRÒÆs#²2æ&Vv–åF‚‚“²2æ&2ƒÂãRÂÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢2æf–ÆÅ7G–ÆRÒr6ffc&62s²2ç6†F÷t6öÆ÷"Òr6ff6Cc"s²2ç6†F÷t&ÇW"Òƒ°¢2æf–ÆÅ&V7B‚ÓãBÂÓãbÂ"ã‚ÂB“²2ç6†F÷t&ÇW"Ò°¢2ç&W7F÷&R‚“°¢òòF†R&öG“¢‡Væ6†VB÷fW"F†R6÷VçFW"(	B6öæ6fR&6²ÂvV–v‡B–âF†R&VÆÇ¢6öç7B&öBÒ‚’Óâ°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‚Ó‚Â“°¢2æ&W¦–W$7W'fUFò‚Ó"ÂÓÒ'"¢ãBÂÓÂÓ#Ò'"ÂÓ2ÂÓ#bÒ'"“°¢2çVG&F–47W'fUFòƒRÂÓ3Ò'"ÂÂÓ#BÒ'"“°¢2æ&W¦–W$7W'fUFòƒBÂÓ‚Â2ÂÓ‚ÂÂ“°¢2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²&öB‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚ÓÂÓ3Â"ÂÓ"Âµ³Âr6C†&3†uÒÂ³ãBÂr6“ƒƒV2uÒÂ³ãsRÂr3ssSs62uÒÂ³Âr3F363uÕÒ“°¢2æf–ÆÅ&V7B‚ÓBÂÓ3"Â3Â3B“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒS"ÃCÃ3"Ããr’s²2æÆ–æUv–GF‚Ò"ãC²òò&öâ7G& ¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓbÂÓ#BÒ'"“²2æÆ–æUFòƒ’ÂÓ"“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#3bÃ#Ãã3R’s²2æÆ–æUv–GF‚Ò²òò—G2Æ—BVFvP¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓRãBÂÓ#RÒ'"“²2æÆ–æUFòƒ’ãbÂÓ2“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òòF†R†VBÂF‡'W7Bf÷'v&B÷fW"F†RvööG2Â†ööFVB–â7FVVÂ6 ¢2ç6fR‚“²2çG&ç6ÆFRƒ‚ÂÓ#rÒ'"“²2ç&÷FFRƒã‚²‡FÆ¶–æròÖF‚ç6–â‡Fâ¢’’¢ã2¢’“°¢6öç7B†BÒ‚’Óâ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓrÂ2“°¢2æ&W¦–W$7W'fUFò‚Ó‚ÂÓBÂÓ2ÂÓ‚Â"ÂÓ‚“°¢2æ&W¦–W$7W'fUFòƒ‚ÂÓ‚ÂÂÓBÂãRÂ“°¢2çVG&F–47W'fUFòƒÂBãRÂbÂR“°¢2çVG&F–47W'fUFò‚Ó"ÂbÂÓrÂ2“²2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²†B‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó‚ÂÓ’ÂÂRÂµ³Âr6SfC&BuÒÂ³ãCRÂr6#C“Cc‚uÒÂ³Âr3fSCuÕÒ“°¢2æf–ÆÅ&V7B‚Ó’ÂÓÂ#Âr“°¢2ç&W7F÷&R‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó‚ÂÓÂbÂÓ"Âµ³Âr3†“#“‚uÒÂ³Âr3F3S#S‚uÕÒ“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó‚ÂÓ“²2çVG&F–47W'fUFò‚ÓbÂÓ’ãRÂ"ÂÓ’ãR“°¢2çVG&F–47W'fUFòƒ’ÂÓ’ãRÂÂÓB“°¢2çVG&F–47W'fUFòƒ’ÂÓbãRÂ"ÂÓbã‚“²2çVG&F–47W'fUFò‚ÓBÂÓbãbÂÓ‚ÂÓ“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#CÃ#C‚Ã#SRÃãb’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓrÂÓ2“²2çVG&F–47W'fUFò‚ÓBÂÓ‚ãbÂ"ÂÓ‚ã‚“²2ç7G&ö¶R‚“°¢òòvöÆB÷F–72VæFW"F†R6(	BF†R&—6–ærÆöö°¢2æf–ÆÅ7G–ÆRÒr3C#s²'"†2ÂÓÂÓRãRÂãbÂRãBÂ"ãB“²2æf–ÆÂ‚“°¢6öç7BW"Ò&Æ–æ³"òãR¢°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#RÃ“‚Âr²W"²r’s²2ç6†F÷t6öÆ÷"Òr6ff6Cc"s²2ç6†F÷t&ÇW"Òs°¢'"†2Âã"ÂÓRÂBãbÂBã"ÂãB“²2æf–ÆÂ‚“²'"†2ÂRãbÂÓBã‚Â2ã‚Â2ã‚ÂãB“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò°¢2ç&W7F÷&R‚“°¢òòF†R6÷VçFW"7&FRæBF†R&Ò&W7F–æröâ—BÂ–âe$ôåBöbWfW'—F†–æp¢2æf–ÆÅ7G–ÆRÒÆ–âƒ"ÂÓBÂ#BÂÂµ³Âr3v3fF2uÒÂ³Âr3CS6&2uÕÒ“°¢'"†2Â"ÂÓ"Â2Â"Â"“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#3Ã#ÃsÃã3R’s²2æf–ÆÅ&V7Bƒ"ÂÓ"Â2Â"ã"“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒCÃ3BÃ#bÃãr’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ‚ãRÂÓ“²2æÆ–æUFòƒ‚ãRÂ“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3†fcF2s²2æÆ–æUv–GF‚Ò2ãc²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒbÂÓ#Ò'"“²2çVG&F–47W'fUFòƒ2ÂÓ‚ÂbÂÓ"ãb“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr63–ƒs‚s²2æ&Vv–åF‚‚“²2æ&2ƒbãRÂÓ"ãBÂ"ãBÂÂr“²2æf–ÆÂ‚“°¢'&V³°¢Ð¢66RvÖöæòs¢²òòF†R÷&6ÆR(	B5%Bf6Röâ6‡&÷VBöbFVB6&ÆW0¢6öç7B'"ÒÖF‚ç6–â‡Fâ¢ãB’¢ãs°¢òƒÂR“°¢6öç7B6‡&÷VBÒ‚’Óâ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓBÂÓ3b“°¢2æ&W¦–W$7W'fUFò‚Ó2ÂÓ#‚ÂÓBÂÓ"ÂÓ"Â“°¢2æÆ–æUFòƒ"Â“°¢2æ&W¦–W$7W'fUFòƒBÂÓ"Â2ÂÓ#‚ÂBÂÓ3b“²2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²6‡&÷VB‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó"ÂÓ3bÂ"ÂÂµ³Âr3F3ScsuÒÂ³ãCRÂr33363SBuÒÂ³Âr3S#33BuÕÒ“°¢2æf–ÆÅ&V7B‚ÓbÂÓ3‚Â3"ÂC“°¢2æÆ–æUv–GF‚Òãc²2æÆ–æT6Òw&÷VæBs°¢f÷"†ÆWB²Ò²²Âc²²²²’²òòF†R†æv–ær6&ÆW0¢6öç7BÇ‚ÒÓ²²¢B²†²R"’¢ã#°¢2ç7G&ö¶U7G–ÆRÒ²ÓÓÒ"òw&v&ƒ#Ã“Ã#SRÃãR’r¢w&v&ƒ#Ã#BÃ3bÃãcR’s°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†Ç‚ÂÓ3"“°¢2æ&W¦–W$7W'fUFò†Ç‚Ò"ÂÓ#ÂÇ‚²"¢ÖF‚ç6–â‡Fâ¢ã’²²’ÂÓÂÇ‚Â“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“°¢2æf–ÆÅ7G–ÆRÒr3#3#ƒ3‚s²'"†2ÂÓbÂÓ3‚Ò'"Â"ÂBÂ"“²2æf–ÆÂ‚“°¢òòF†R5%B†VBÂF–ÇFVBfWrFVw&VW2(	BæWfW"7V&RFòF†R&ööÐ¢2ç6fR‚“²2çG&ç6ÆFRƒÂÓCbÒ'"“²2ç&÷FFR‚ÓãR“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó2ÂÓ’Â"Â’Âµ³Âr3†“F‚uÒÂ³ãBÂr3V#cCs‚uÒÂ³Âr33C6F2uÕÒ“°¢'"†2ÂÓ2ÂÓ‚Â#bÂrÂR“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#3Ã#CÃ#SRÃãR’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓÂÓrã"“²2æÆ–æUFòƒbÂÓrãR“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3ƒ#s²'"†2ÂÓãRÂÓRãRÂ#Â"Â2“²2æf–ÆÂ‚“°¢2ç6fR‚“²'"†2ÂÓãRÂÓRãRÂ#Â"Â2“²2æ6Æ—‚“°¢òòF†Rf6R—2vfVf÷&Ó¢—BFÆ·2Â—BV–6¶Vç0¢2ç7G&ö¶U7G–ÆRÒr3Sv3†fbs²2ç6†F÷t6öÆ÷"Òr3Sv3†fbs²2ç6†F÷t&ÇW"Òc²2æÆ–æUv–GF‚Òãc°¢2æ&Vv–åF‚‚“°¢f÷"†ÆWBƒ"ÒÓ²ƒ"ÃÒ²ƒ"³Ò’°¢6öç7B“"ÒãRÒÖF‚ç6–â‡ƒ"¢ãSR²Fâ¢‡FÆ¶–ærò’¢2’’¢‡FÆ¶–ærò2ãb¢"ã"’¢ÖF‚æW‡‚ÔÖF‚æ'2‡ƒ"’¢ãb“°¢ƒ"ÓÓÒÓò2æÖ÷fUFò‡ƒ"Â“"’¢2æÆ–æUFò‡ƒ"Â“"“°¢Ð¢2ç7G&ö¶R‚“²2ç6†F÷t&ÇW"Ò°¢2ævÆö&ÄÇ†Òãc²2æf–ÆÅ7G–ÆRÒr3–fC†fbs°¢f÷"†ÆWB²ÒÓS²²Âc²²³Ò"’2æf–ÆÅ&V7B‚ÓãRÂ²Â#Âã‚“°¢2ævÆö&ÄÇ†Ò°¢2ç&W7F÷&R‚“°¢2ç&W7F÷&R‚“°¢òòF†R67&VVâÆ–v‡B5”ÄÅ2F÷vâF†R6‡&÷VB(	BF†RÆ–v‡BÆ—fW2–âF†R&ööÐ¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7B7Ò2æ7&VFU&F–Äw&F–VçBƒÂÓCÒ'"Â2ÂÂÓ#bÂ#b“°¢7æFD6öÆ÷%7F÷ƒÂw&v&ƒƒrÃ#Ã#SRÃã"’r“²7æFD6öÆ÷%7F÷ƒÂw&v&ƒƒrÃ#Ã#SRÃ’r“°¢2æf–ÆÅ7G–ÆRÒ7²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3Â#bÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢'&V³°¢Ð¢66RwF6‚s¢²òòF†RF–æ¶W"(	B6÷W"FöÖRÂVæWVÂvövvÆW2ÂF÷&6‚&Ð¢6öç7B62ÒÖF‚ç6–â‡Fâ¢rãr’¢ãc°¢òƒÂR“°¢f÷"†ÆWB²Ò²²ÂC²²²²’²òò6†FVB7–FW"ÆVw0¢6öç7BÇ‚ÒÓ"²²¢‚ÂÆ–gBÒ†²R"ò62¢×62“°¢2ç7G&ö¶U7G–ÆRÒr3&S#ƒ#s²2æÆ–æUv–GF‚Ò3²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†Ç‚¢ãBÂÓ“²2æÆ–æUFò†Ç‚ÂÓB²Æ–gB“²2æÆ–æUFò†Ç‚²2Â²Æ–gB¢ãR“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3fSVcCbs²2æÆ–æUv–GF‚Òã#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†Ç‚¢ãBÒãRÂÓãr“²2æÆ–æUFò†Ç‚ÒãRÂÓBã‚²Æ–gB“²2ç7G&ö¶R‚“°¢Ð¢6öç7BFöÖRÒ‚’Óâ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓÂÓ’“°¢2æ&W¦–W$7W'fUFò‚Ó"ÂÓ#ÂÓRÂÓ#bÂÂÓ#b“°¢2æ&W¦–W$7W'fUFòƒ‚ÂÓ#bÂ"ÂÓ#ÂÂÓ“°¢2çVG&F–47W'fUFòƒbÂÓrÂÂÓr“°¢2çVG&F–47W'fUFò‚ÓbÂÓrÂÓÂÓ’“²2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²FöÖR‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚ÓÂÓ#rÂÂÓbÂµ³Âr6S&#ƒBuÒÂ³ãBÂr6ƒsƒSuÒÂ³ã‚Âr3f3F3buÒÂ³Âr3Cƒ3C&2uÕÒ“°¢2æf–ÆÅ&V7B‚Ó2ÂÓ#‚Â#bÂ#B“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ3Ã#BÃ#ÃãR’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓBÂ’Â2ãRÂRã’“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òòvövvÆW3¢TäUTÂÆVç6W2ÂvÆ72vÆ–çBöâF†R&–röæP¢2æf–ÆÅ7G–ÆRÒr3333&s°¢2æ&Vv–åF‚‚“²2æ&2‚Ó"ÂÓ#ÂBãBÂÂr“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æ&2ƒRãBÂÓ#ãBÂ2ã"ÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6ffC†s²2ç6†F÷t6öÆ÷"Òr6ffC†s²2ç6†F÷t&ÇW"Òc°¢2æ&Vv–åF‚‚“²2æ&2‚Ó"ÂÓ#Â"ãbÂÂr“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æ&2ƒRãBÂÓ#ãBÂã‚ÂÂr“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÃãsR’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æ&2‚Ó2ÂÓ#"ã"Â"ãbÂ2ãbÂBã‚“²2ç7G&ö¶R‚“°¢òòF†RF÷&6‚&ÒÂF—7WGFW&–ær(	B†—2VÖ—76—fP¢2ç7G&ö¶U7G–ÆRÒr3V3F33‚s²2æÆ–æUv–GF‚Ò"ãC²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ‚ÂÓb“²2çVG&F–47W'fUFòƒBÂÓ#"ÂRÂÓ#rÒ62¢ãb“²2ç7G&ö¶R‚“°¢6öç7BwÒÖF‚ç6–â‡Fâ¢#2’âã"ò¢ã3°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃC‚ÃC‚Âr²w²r’s²2ç6†F÷t6öÆ÷"Òr6fc“C3s²2ç6†F÷t&ÇW"Ò’¢w°¢2æ&Vv–åF‚‚“²2æ&2ƒRã2ÂÓ#‚Ò62¢ãbÂã‚ÂÂr“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò°¢'&V³°¢Ð¢66Rw6vRs¢²òòF†R&6†—f—7B(	B÷&6VÆ–â÷&"–ç6–FRGW&æ–ær&–æw0¢6öç7B†÷bÒÖF‚ç6–â‡Fâ¢ã2’¢"ãC°¢òƒÂÂã"“°¢2ç6fR‚“²2çG&ç6ÆFRƒÂÓ#b²†÷b“°¢6öç7B&–æuF–ÇBÒÖF‚ç6–â‡Fâ¢ãr’¢ã3°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒS’Ã#3"Ã#SRÃã3R’s²2æÆ–æUv–GF‚Ò#²òò&6²†Æ`¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒÂÂRÂRãBÂ&–æuF–ÇBÂÖF‚å’ÂÖF‚å’¢"“²2ç7G&ö¶R‚“°¢6öç7B÷&"Ò‚’Óâ²2æ&Vv–åF‚‚“²2æ&2ƒÂÂ’ÂÂr“²Ó°¢2ç6fR‚“²÷&"‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó‚ÂÓ’Â‚Â‚Âµ³Âr6c&cffuÒÂ³ãCRÂr6#–3†C‚uÒÂ³ã‚Âr3ssƒs–2uÒÂ³Âr3F3SƒsuÕÒ“°¢2æf–ÆÅ&V7B‚ÓÂÓÂ#Â#“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#Ã#bÃCÃã’’s°¢'"†2ÂÓRãRÂÓ"ã"ÂÂBãBÂ"ã"“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢6öç7BwÒãcR²ÖF‚ç6–â‡Fâ¢"ã’¢ã#S°¢2æf–ÆÅ7G–ÆRÒw&v&ƒS’Ã#3"Ã#SRÂr²w²r’s²2ç6†F÷t6öÆ÷"Òr3–fS†fbs²2ç6†F÷t&ÇW"Òƒ°¢'"†2ÂÓ2ãbÂÓãBÂrã"Â"ã‚ÂãB“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒS’Ã#3"Ã#SRÃãR’s²2æÆ–æUv–GF‚Ò#²òòg&öçB†Æ`¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒÂÂRÂRãBÂ&–æuF–ÇBÂÂÖF‚å’“²2ç7G&ö¶R‚“°¢6öç7B&Ò‡Fâ¢ãb’RÖF‚å“²òòöæR'&–v‡B6VvÖVç@¢2ç7G&ö¶U7G–ÆRÒr6S†f&fbs²2æÆ–æUv–GF‚Ò"ã#°¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒÂÂRÂRãBÂ&–æuF–ÇBÂ&Â&²ãr“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒS’Ã#3"Ã#SRÃãB’s²2æÆ–æUv–GF‚Òãc²òòG&–gF–ærvÇ—‚F‡&VG0¢f÷"†ÆWB²Ò²²ÂC²²²²’°¢6öç7BÒÓãr²²¢ãCb²ÖF‚ç6–â‡Fâ¢ãB²²’¢ã°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓb²†÷b“²2çVG&F–47W'fUFò„ÖF‚ç6–â†’¢bÂÓ‚ÂÖF‚ç6–â†’¢#"Â"“²2ç7G&ö¶R‚“°¢Ð¢'&V³°¢Ð¢66RvÇVÖVâs¢²òòF†RÆ÷7Bç–×‚(	BÆVb×w&VBÆ–v‡@¢6öç7BfÂÒÖF‚ç6–â‡Fâ¢’¢C°¢6öç7BwÒãR²ÖF‚ç6–â‡Fâ¢"ãB’¢ã3S°¢òƒÂ‚Âãb“°¢2ç6fR‚“²2çG&ç6ÆFRƒÂÓbÒÖF‚ç6–â‡Fâ¢ã"’¢2“°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BRÒ2æ7&VFU&F–Äw&F–VçBƒÂ"ÂÂÂ"Â#“°¢RæFD6öÆ÷%7F÷ƒÂw&v&ƒ#RÃ#SRÃSBÂr²ƒã#"²w¢ãB’²r’r“°¢RæFD6öÆ÷%7F÷ƒÂw&v&ƒ#RÃ#SRÃSBÃ’r“°¢2æf–ÆÅ7G–ÆRÒS²2æ&Vv–åF‚‚“²2æ&2ƒÂ"Â#ÂÂr“²2æf–ÆÂ‚“°¢f÷"†6öç7B6Böb²ÓÂÒ’²òòfV–æVBFF—F—fRv–æw0¢2ç6fR‚“²2çG&ç6ÆFR‡6B¢BÂÓB“²2ç&÷FFR‡6B¢ƒãCR²fÂ¢ãB’“°¢6öç7BvrÒ2æ7&VFTÆ–æV$w&F–VçBƒÂÂ6B¢2ÂÓb“°¢vræFD6öÆ÷%7F÷ƒÂw&v&ƒ“Ã#SRÃ#ÃãR’r“²vræFD6öÆ÷%7F÷ƒÂw&v&ƒ#RÃ#SRÃSBÃãb’r“°¢2æf–ÆÅ7G–ÆRÒvs°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‡6B¢rÂÓ"Â‚ãRÂ2ãBÂ6B¢ÓãBÂÂr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ##Ã#SRÃ#3ÃãR’s²2æÆ–æUv–GF‚Òãƒ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂ“²2çVG&F–47W'fUFò‡6B¢‚ÂÓBãRÂ6B¢BÂÓB“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢Ð¢2ç&W7F÷&R‚“°¢6öç7B&öBÒ‚’Óâ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓ“°¢2æ&W¦–W$7W'fUFòƒbãRÂÓrÂbÂ2ÂÂ’“°¢2æ&W¦–W$7W'fUFò‚ÓbÂ2ÂÓbãRÂÓrÂÂÓ“²2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²&öB‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚ÓbÂÓÂbÂ’Âµ³Âr3c–ƒs‚uÒÂ³ãCRÂr36csS"uÒÂ³Âr3##C&RuÕÒ“°¢2æf–ÆÅ&V7B‚Ó‚ÂÓ"ÂbÂ#"“°¢2ç&W7F÷&R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã#SRÃ##RÃãr’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó"ãbÂÓ’“²2çVG&F–47W'fUFò‚ÓRÂÓ2ÂÓ2ãBÂB“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ##Ã#SRÃ#3Âr²ƒãsR²w¢ã#R’²r’s°¢2ç6†F÷t6öÆ÷"Òr3vFfc–s²2ç6†F÷t&ÇW"Ò’²w¢ƒ°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓÂ2ãBÂÂr“²2æf–ÆÂ‚“²2ç6†F÷t&ÇW"Ò°¢2æf–ÆÅ7G–ÆRÒr3#Cs²2æf–ÆÅ&V7B‚Ó"ãbÂÓrãBÂã‚Âã‚“²2æf–ÆÅ&V7BƒÂÓrãBÂã‚Âã‚“°¢2ç&W7F÷&R‚“°¢'&V³°¢Ð¢66Rv¶W&bs¢²òòD„RÄ5B5UEDU"(	B†Vg’Æ–F'’v—F‚æòV'0¢òòt„BD„R4”Ä„õTUEDR„2Dò4’Bdõ%E’•„TÅ2Â–â÷&FW#¢6†R—0¢òò†Vg’æBÆ÷rÂ6†R†2äõD„”ärDò„T"t•D‚ÂæB6†R—2†öÆF–æp¢òò6öÖWF†–ærF†B—2'W&æ–ærâWfW'—F†–ær&VÆ÷r6W'fW2F†÷6RF‡&VRà¢òð¢òòGvò76W2vW&RF‡&÷vâv’vWGF–ær†W&RæB&÷F‚f–ÇW&W2&Rv÷'F€¢òòw&—F–ærF÷vâÂ&V6W6RF†W’&RF†R7FæF–ærG&2f÷"&öG’BF†—0¢òò6—¦RâF†Rf—'7BG&Wr†W"–âF†R6†76—2w&W—26†R—27GVÆÇ’ÖFRö`¢òòæB6†Rfæ—6†VB–çFòF&²fÆö÷"(	B%Eô$”$ÄR*s’ãBÂF†R&W6W'fV@¢òò6‡&öÖ&VÆöæw2FòF†R67BÂ6ò6†R6'&–W2†W"÷vâÆ–v‡Bæ÷ræBF†P¢òòÆ–v‡B—2F†Rv÷&²6†R—2Fö–ærâF†R6V6öæB6Öö÷F†VB†W"–çFòFöÖP¢òòv—F‚6W&FR6öâF÷æB6†R&VB2ÕU4…$ôôÓ¢&öG’v—F‚æð¢òòe$ôåB†2æò†VBf÷"âV"Fò&RÖ—76–ærg&öÒÂæB&æòV'2"6—0¢òòæ÷F†–ærVçF–ÂF†W&R—26öÖWv†W&RF†W’6÷VÆB†fR&VVâà¢òð¢òò6ò6†R†2g&öçBâ&ÇVçBW–VÆW72&÷r'Vç2f÷'v&BæBF÷vâ÷WBö`¢òòvVFvR6†VÆÂÂöæRv–FR÷F–2&"&V6W76VB–çFò—B(	BæB&÷fRF†@¢òò&÷rÂv†W&RWfW'’÷F†W"Ö6†–æR–âF†—267B6'&–W26÷vÂÂF—6‚÷ ¢òòâçFVææÂF†W&R—2æ÷F†–ærBÆÂâ6†R—2æ÷B–FÆ–ærv†VâF†RÆ–W ¢òòf–æG2†W"Â6†R—2tõ$´”äs¢6Æ÷r&÷r7G&ö¶R7&÷72F†R7'—7FÀ¢òò6Æ×VB–âg&öçBöb†W"ÂæBF†R7'—7FÂç7vW&–ær—Bà¢òò4„R•2%T”ÅBBãRÂg&öÒF†RfVWBWâF†R÷væW"w27FæF–ær'VÆ–æröà¢òòF†R67B(	B'F†Rç2—2Föò6ÖÆÂÂ—B6†÷VÆB&RF÷V&ÆR×’6—¦R"(	B—0¢òòv‡’&F6†WBw2FÆ26—G2B"ãbÂæB&öG’G&vâB†—F&÷‚66ÆP¢òò7FæG24„õ%DU"F†âF†R6Bâ¶W&b—2FVÆ–&W&FVÇ’Æ÷r×6ÇVærÂ6ò6†P¢òòFöW2æ÷BæVVBF†RG&FW"w2†V–v‡C²6†RæVVG2†—2tT”t…BÂæBF†P¢òò66ÆR—2g&öÒ“Ó6ò†W"fVWB7F’öâF†RfÆö÷"v†–ÆR6†RvWG2—Bà¢2ç6fR‚“²2ç66ÆRƒãRÂãR“°¢6öç7B'"ÒÖF‚ç6–â‡Fâ¢ãR’¢ãc°¢òòF†R7G&ö¶S¢6Æ÷rÂöæRÖF—&V7F–öæÂÂv—F‚W6RBF†Rf"VæB(	B6p¢òò7WB—2W6‚æBv—BÂæWfW"67'V ¢6öç7B‚Ò‡Fâ¢ãC"’R°¢6öç7B7G&ö¶RÒ‚Âãs"òÖF‚ç6–â‡‚òãs"¢ÖF‚å’’¢°¢6öç7B¥‚Ò#‚Â¥’ÒÓ3²òòv†W&RF†R7'—7FÂ6—G0¢òƒÂ#"Âã3"“°¢òòF†Rv÷&²w2÷vâÆ–v‡BÂÆ–BF÷vâf—'7B6òF†Rv†öÆR&öG’6—G2–ç6–FR—@¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢6öç7BW"Ò2æ7&VFU&F–Äw&F–VçB„¥‚Â¥’Â"Â¥‚Â¥’Â#B²7G&ö¶R¢"“°¢W"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#3BÃ#CbÃ#SRÂr²ƒã2²7G&ö¶R¢ã3B’²r’r“°¢W"æFD6öÆ÷%7F÷ƒãRÂw&v&ƒ#3BÃ#CbÃ#SRÂr²ƒã‚²7G&ö¶R¢ã"’²r’r“°¢W"æFD6öÆ÷%7F÷ƒÂw&v&ƒ#3BÃ#CbÃ#SRÃ’r“°¢2æf–ÆÅ7G–ÆRÒW#°¢2æ&Vv–åF‚‚“²2æ&2„¥‚Â¥’Â#B²7G&ö¶R¢"ÂÂr“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òòf÷W"'&6VBÆVw2v—F‚&VÂfVWB(	B&÷vVBÂÆçFVBÂæWfW"÷7G0¢f÷"†6öç7BÇ‚öb²ÓbÂÓ‚Â2ÂÒ’°¢2ç7G&ö¶U7G–ÆRÒr3F6CC’s²2æÆ–æUv–GF‚ÒBã#²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†Ç‚¢ã‚ÂÓ2“°¢2çVG&F–47W'fUFò†Ç‚¢ãbÂÓbÂÇ‚ÂÓã‚“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3&##3&2s°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R†Ç‚ÂÓã"ÂBãBÂã’ÂÂÂr“²2æf–ÆÂ‚“°¢Ð¢òòD„R4„TÄÃ¢vVFvR(	BFÆÂæB&÷VæB÷fW"F†R†Væ6†W2BF†R&6²À¢òò'Vææ–ærF÷vâæBf÷'v&BFòF†R&÷râ&öG’v—F‚F—&V7F–öâà¢6öç7B6†VÆÂÒ‚’Óâ°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‚Ó#ÂÓ"“°¢2æ&W¦–W$7W'fUFò‚Ó#BÂÓ#RÒ'"ÂÓ‚ÂÓ3BÒ'"ÂÓrÂÓ3RÒ'"“°¢2æ&W¦–W$7W'fUFòƒ2ÂÓ3bÒ'"ÂÂÓ3Ò'"ÂBÂÓ#RÒ'"“°¢2çVG&F–47W'fUFòƒbÂÓ’Â2ÂÓBãR“°¢2çVG&F–47W'fUFò‚Ó2ÂÓãRÂÓ#ÂÓ"“°¢2æ6Æ÷6UF‚‚“°¢Ó°¢2ç6fR‚“²6†VÆÂ‚“²2æ6Æ—‚“°¢2æf–ÆÅ7G–ÆRÒÆ–â‚Ó#ÂÓ3rÂRÂÓÂµ³Âr6†VuÒÂ³ã3bÂr3fcVcsuÒÂ³ã‚Âr36S3CCuÒÂ³Âr3#Sc#’uÕÒ“°¢2æf–ÆÅ&V7B‚Ó#RÂÓ3’ÂCBÂ3"“°¢òò5UBÄäU2Âæ÷B6Öö÷F‚67F–ærâ6†R—2Æ–F'’æB†W"÷và¢òò6†76—2—26†—6VÆÆVC¢F‡&VRÆöærf6WBVFvW2÷fW"F†R†Væ6†W2À¢òòV6‚6F6†–ærF–ffW&VçBÖ÷VçBöbF†Rv÷&²Æ–v‡Bà¢f÷"†ÆWB’Ò²’Â3²’²²’°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#3BÃ#CbÃ#SRÂr²ƒãbÒ’¢ãB’²r’s²2æÆ–æUv–GF‚ÒãC°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó#"ÂÓ3²’¢bãRÒ'"“°¢2çVG&F–47W'fUFò‚ÓbÂÓ32²’¢bã‚Ò'"ÂBÂÓ#b²’¢RãBÒ'"“²2ç7G&ö¶R‚“°¢Ð¢òò7'—7FÂGW7B–âF†R6V×2(	B6†R—2F†R6öÆ÷W"öbF†R7GVfb6†R7WG2À¢òò–âF†RÆ6W26†R6ææ÷B&V6€¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#3BÃ#CbÃ#SRÃã2’s°¢f÷"†ÆWB’Ò²’Â“²’²²’°¢òò66GFW&VBÂæ÷B76VC¢&÷röbWfVæÇ’—F6†VBF÷G2—2&—fWG0¢6öç7Bwƒ2ÒÓ#²’¢BãB²ÖF‚ç6–â†’¢"ã’’¢"ãc°¢6öç7Bw“2ÒÓBÒÖF‚æ'2„ÖF‚ç6–â†’¢rã2’’¢BÒ'#°¢2æ&Vv–åF‚‚“²2æ&2†wƒ2Âw“2Âã‚²ÖF‚æ'2„ÖF‚ç6–â†’¢2ã’’¢ãrÂÂr“²2æf–ÆÂ‚“°¢Ð¢2ç&W7F÷&R‚“°¢òòF†RF÷VFvRF¶W2F†RÆ–v‡C¢&–ÒÄôärF†R6†÷VÆFW"Æ–æRöæÇ’â¢òò7G&ö¶R7&÷72†W"Ö–FFÆR&VG2267&F6‚Âv†–6‚—2v†BF†RÆ7@¢òò72G&Wrà¢òòââææB—BG&6W2F†R4„TÄÂu2õtâF÷7W'fRÂæ÷B†æB×G—VB6÷’ö`¢òò—Bâ6V6öæB6WBöb6öçG&öÂö–çG2—†VÂ÷"Gvò÷WBG&w2Æ–æP¢òòfÆöF–æröfb†W"&6²Âv†–6‚BF†—26—¦R&VG22âçFVææ(	Böà¢òòF†RöæR&öG’–âF†RvÖRv†÷6RVçF—&Rö–çB—2æ÷B†f–æröæRà¢2ç6fR‚“²6†VÆÂ‚“²2æ6Æ—‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#3BÃ#CbÃ#SRÂr²ƒãB²7G&ö¶R¢ã2’²r’s²2æÆ–æUv–GF‚Ò3°¢6†VÆÂ‚“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òòÒÒÒÒD„R$õs¢†W"†VBÂæBF†R6†RöbF†Rv†öÆR–FVâ&ÇVçBÀ¢òòW–VÆW72Â§WGF–ærf÷'v&BæBDõtâöfbF†Rg&öçBöbF†R6†VÆÂÂv—F‚¢òò6ÆVâV×G’7W'fR÷fW"F†RF÷öb—Bv†W&RF†RV'2&Ræ÷Bà¢2æf–ÆÅ7G–ÆRÒÆ–âƒ‚ÂÓ3Â#BÂÓBÂµ³Âr3†Cv#†BuÒÂ³ãbÂr3VF3V2uÒÂ³Âr33s&S6uÕÒ“°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFòƒ’ÂÓ#’Ò'"“°¢2çVG&F–47W'fUFòƒ#ÂÓ#‚Ò'"Â#2ÂÓ#"Ò'"“°¢2çVG&F–47W'fUFòƒ#RÂÓrãRÒ'"Â#ÂÓBãRÒ'"“°¢2çVG&F–47W'fUFòƒBÂÓ"ãRÒ'"ÂÂÓRÒ'"“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òòF†R÷F–3¢D$²$T4U52v—F‚'&–v‡B&"–â—Bâ6öçG&7B—2v†@¢òò7W'f—fW2F†R6‡&–æ²Â6òF†R6ö6¶WBFöW22×V6‚v÷&²2F†RÆ–v‡Bà¢2æf–ÆÅ7G–ÆRÒr3#Sbs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒãRÂÓ#BãRÒ'"“°¢2çVG&F–47W'fUFòƒ‚ÂÓ#RãRÒ'"Â#"ÂÓ#ãRÒ'"“°¢2çVG&F–47W'fUFòƒ‚ÂÓ‚ãRÒ'"ÂãRÂÓ’ãRÒ'"“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢6öç7B÷Òãs‚²ÖF‚ç6–â‡Fâ¢ã’’¢ãC°¢2ç6fR‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#3BÃ#CbÃ#SRÂr²†&Æ–æ²òã"¢÷’²r’s°¢2ç6†F÷t6öÆ÷"Òr6Vcffbs²2ç6†F÷t&ÇW"Ò&Æ–æ²ò¢ƒ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ"ãRÂÓ#2ãBÒ'"“°¢2çVG&F–47W'fUFòƒ‚ÂÓ#BÒ'"Â#ãbÂÓ#ãBÒ'"“°¢2çVG&F–47W'fUFòƒ‚ÂÓ’ã‚Ò'"Â"ãRÂÓ#ãbÒ'"“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢òòÒÒÒÒD„Rtõ$²âF†R¦–r&Ò&V6†W2÷WBVæFW"F†R&÷ræB†öÆG2F†P¢òò6VÓ²F†R&÷rG&w27&÷72—Bà¢2ç7G&ö¶U7G–ÆRÒr3V#FCS’s²2æÆ–æUv–GF‚Ò2ãc²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒÂÓR“²2çVG&F–47W'fUFòƒ#ÂÓ2Â¥‚Ò"Â¥’“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3F6CC’s²òòF†R6Æ× ¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„¥‚ÒbÂ¥’²2“²2çVG&F–47W'fUFò„¥‚Ò"Â¥’ÒBÂ¥‚²RÂ¥’²“°¢2çVG&F–47W'fUFò„¥‚²"Â¥’²RÂ¥‚ÒbÂ¥’²2“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²òòF†R6VÒ–â—@¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÂr²ƒãSR²7G&ö¶R¢ãCR’²r’s°¢2ç6†F÷t6öÆ÷"Òr6Vcffbs²2ç6†F÷t&ÇW"Ò²7G&ö¶R¢#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„¥‚ÒBÂ¥’Ò“²2æÆ–æUFò„¥‚Â¥’ÒbãR“²2æÆ–æUFò„¥‚²BÂ¥’ÒãR“°¢2æÆ–æUFò„¥‚Â¥’²"“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò²2ç&W7F÷&R‚“°¢òòF†R&÷s¢7W'fVBg&ÖRv—F‚6Æ6²v—&RÂG&fVÆÆ–ær7&÷72F†R7W@¢6öç7BG‚ÒÓB²7G&ö¶R¢°¢2ç6fR‚“²2çG&ç6ÆFR†G‚Â“°¢2ç7G&ö¶U7G–ÆRÒr3vCf#v2s²2æÆ–æUv–GF‚Ò"ãƒ°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„¥‚Ò2Â¥’Ò2“²2çVG&F–47W'fUFò„¥‚²"Â¥’Ò‚Â¥‚²‚Â¥’ÒR“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#3BÃ#CbÃ#SRÃã‚’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„¥‚Ò2Â¥’Ò2“²2çVG&F–47W'fUFò„¥‚Ò"Â¥’Ò‚Â¥‚²‚Â¥’ÒR“²2ç7G&ö¶R‚“°¢2ç&W7F÷&R‚“°¢òò†W"÷F†W"&ÒöâF†R&÷rÂ&VçB(	BF†RVÆ&÷rÆVG2F†R7G&ö¶P¢2ç7G&ö¶U7G–ÆRÒr3V#FCS’s²2æÆ–æUv–GF‚Ò2ã#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒbÂÓ#“²2çVG&F–47W'fUFòƒB²G‚¢ãRÂÓ#BÂ¥‚Ò"²G‚Â¥’Ò"“²2ç7G&ö¶R‚“°¢òòF†Rw&—BF†R7WBF‡&÷w2ÂæBöæÇ’v†–ÆRF†R7G&ö¶R—2Ö÷f–æp¢–b‡7G&ö¶Râã#R’°¢2ç6fR‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s°¢2ævÆö&ÄÇ†Ò‡7G&ö¶RÒã#R’¢ãƒS°¢2ç7G&ö¶U7G–ÆRÒr6fffffbs²2æÆ–æUv–GF‚Ò°¢f÷"†ÆWB’Ò²’ÂC²’²²’°¢6öç7B"ÒÓã3RÒ’¢ã3°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò„¥‚Â¥’Ò"“°¢2æÆ–æUFò„¥‚²ÖF‚æ6÷2†"’¢ƒ‚²’¢2’Â¥’Ò"²ÖF‚ç6–â†"’¢ƒ‚²’¢2’“²2ç7G&ö¶R‚“°¢Ð¢2ç&W7F÷&R‚“²2ævÆö&ÄÇ†Ò°¢Ð¢2ç&W7F÷&R‚“²òò†W"ãR'V–ÆB66ÆP¢'&V³°¢Ð¢Ð§Ð¢òòÒÒÒÒF†RöG—76W’w2V÷ÆRÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò&ö&VBÂ‡VÖâÂw&VV²(	BG&vâ–âF†R6ÖRÆö6Â76R2F†RÖ6†–æRå70¢òò†÷&–v–âBF†RfVWBÂÇ&VG’fÆ—VBFòf6RF†RÆ–W"’â'&VF†–æræ@¢òò6ÖÆÂvW7GW&W2Æ—fRöâW&f÷&Öæ6Rææ÷r‚’Æ–¶RF†V—"Ö6†–æR6÷VçFW''G2à¦gVæ7F–öâG&t†W&ôå2†2Â–BÂ2’°¢6öç7BFâÒW&f÷&Öæ6Rææ÷r‚’ò²‡2çBÇÂ“°¢6öç7B'"ÒÖF‚ç6–â‡Fâ¢ãr’¢ãƒ²òò'&VF€¢6öç7B&ö&RÒ‡‚ÂrÂ‚Â6öÂÂ†VÒ’Óâ°¢2æf–ÆÅ7G–ÆRÒ6öÃ°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFò‡‚Òr¢ã3"ÂÖ‚“°¢2çVG&F–47W'fUFò‡‚Òr¢ãc"ÂÖ‚¢ãBÂ‚Òr¢ãRÂ“°¢2æÆ–æUFò‡‚²r¢ãRÂ“°¢2çVG&F–47W'fUFò‡‚²r¢ãc"ÂÖ‚¢ãBÂ‚²r¢ã3"ÂÖ‚“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢–b††VÒ’²2æf–ÆÅ7G–ÆRÒ†VÓ²2æf–ÆÅ&V7B‡‚Òr¢ãRÂÓ2ÂrÂ2“²Ð¢Ó°¢6öç7B†VBÒ‡‚Â’Â"Â6¶–â’Óâ°¢2æf–ÆÅ7G–ÆRÒ6¶–âÇÂr6C†#ƒ“bs°¢2æ&Vv–åF‚‚“²2æ&2‡‚Â’Â"ÂÂr“²2æf–ÆÂ‚“°¢Ó°¢7v—F6‚†–B’°¢66Rw6W'fòs¢²òòöÆBÖVçF÷"(	B&V&FVBVÆFW"ÆVæ–æröâ¶æ÷GFVB7Ff`¢2ç7G&ö¶U7G–ÆRÒr3fSV6s²2æÆ–æUv–GF‚Ò"ãc²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ2Â“²2æÆ–æUFòƒÂÓ3BÒ'"“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3†s#C‚s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3RÒ'"Â"ãbÂÂr“²2æf–ÆÂ‚“°¢&ö&RƒÂ#BÂ#b²'"Âr3†ƒ#“‚rÂr3f#cSvr“°¢†VBƒÂÓ3Ò'"ÂrãR“°¢2æf–ÆÅ7G–ÆRÒr6S†SFFs²òò&V&B²'&÷p¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓRÂÓ#‚Ò'"“²2çVG&F–47W'fUFòƒÂÓbÒ'"ÂRÂÓ#‚Ò'"“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6c&VfS‚s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3bÒ'"ÂRãRÂÖF‚å’Â“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3&&3s²2æf–ÆÅ&V7BƒÂÓ3"Ò'"Â"Â"“²2æf–ÆÅ&V7BƒRÂÓ3"Ò'"Â"Â"“°¢&WGW&âG'VS°¢Ð¢66Rw&F6†WBs¢²òò†W&Ö–öâF†RG&FW"(	B6†—FöâÂ×†÷&Â6ö–â–â†æ@¢2æf–ÆÅ7G–ÆRÒr6#fC"s²òòF†R×†÷&¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‚ÓRÂÓ’ÂbÂ’ÂÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3†Fc3s²2æf–ÆÅ&V7B‚Ó‚ÂÓ#ÂbÂB“°¢&ö&RƒÂ#"Â#B²'"Âr6S†S62rÂr63†ƒFr“°¢†VBƒÂÓ#‚Ò'"Âr“°¢2æf–ÆÅ7G–ÆRÒr3F6##‚s²òò7W&Ç0¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3"Ò'"ÂRãRÂÖF‚å’¢ã“RÂÖF‚å’¢ãR“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3&&3s²2æf–ÆÅ&V7Bƒ"ÂÓ#’Ò'"Â"Â"“²2æf–ÆÅ&V7BƒRãRÂÓ#’Ò'"Â"Â"“°¢6öç7B7ÒãR²ÖF‚ç6–â‡Fâ¢B’¢ãS²òòF†R6ö–âGW&æ–æp¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Òb¢7°¢2æ&Vv–åF‚‚“²2æVÆÆ—6Rƒ"ÂÓ‚Ò'"Â"ã‚¢ƒãB²7¢ãb’Â"ã‚ÂÂÂr“²2æf–ÆÂ‚“°¢2ç6†F÷t&ÇW"Ò°¢&WGW&âG'VS°¢Ð¢66RvÖöæòs¢²òòF†R÷&6ÆR(	BfV–ÆVBÂvöÆB6—&6ÆWBÂW–W2Æ–¶RVÖ&W'0¢&ö&RƒÂ#BÂ3B²'"Âr36Ccc‚rÂr3&3CSr“°¢2æf–ÆÅ7G–ÆRÒr36Ccc‚s²òòF†RfV–Â÷fW"F†R†V@¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3bÒ'"Â’ÂÖF‚å’¢ã’ÂÖF‚å’¢ã“²2æf–ÆÂ‚“°¢2æf–ÆÅ&V7B‚Ó’ÂÓ3bÒ'"Â‚Â‚“°¢2æf–ÆÅ7G–ÆRÒr3C&s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ32Ò'"ÂbÂÂr“²2æf–ÆÂ‚“°¢6öç7BwÒãb²ÖF‚ç6–â‡Fâ¢"ã"’¢ã3°¢2æf–ÆÅ7G–ÆRÒw&v&ƒS’Ã#‚Ã#SRÂr²w²r’s°¢2ç6†F÷t6öÆ÷"Òr3–fCfbs²2ç6†F÷t&ÇW"Òƒ°¢2æf–ÆÅ&V7B‚Ó2ãRÂÓ3BÒ'"Â"ãbÂ"ãb“²2æf–ÆÅ&V7BƒÂÓ3BÒ'"Â"ãbÂ"ãb“°¢2ç6†F÷t&ÇW"Ò°¢2ç7G&ö¶U7G–ÆRÒr6ffCsfs²2æÆ–æUv–GF‚Òãc²òò6—&6ÆW@¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3rÒ'"Â‚ãBÂÖF‚å’¢ãRÂÖF‚å’¢ã“R“²2ç7G&ö¶R‚“°¢&WGW&âG'VS°¢Ð¢66Rw6vRs¢²òòF†R6–'–Â(	B†ööFVBÂâVç&öÆÆVB67&öÆÂ–â†W"†æG0¢&ö&RƒÂ#RÂ3²'"Âr3FCV3srÂr36CFV2r“°¢2æf–ÆÅ7G–ÆRÒr3FCV3ss°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3"Ò'"Â‚ãRÂÖF‚å’¢ãƒRÂÖF‚å’¢ãR“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3##3s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ3Ò'"ÂRãRÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3–fS†fbs²2ç6†F÷t6öÆ÷"Òr3–fS†fbs²2ç6†F÷t&ÇW"Òs°¢2æf–ÆÅ&V7B‚Ó2ÂÓ3Ò'"Â"ã"Â"ã"“²2æf–ÆÅ&V7BƒÂÓ3Ò'"Â"ã"Â"ã"“²2ç6†F÷t&ÇW"Ò°¢2æf–ÆÅ7G–ÆRÒr6S†S3‚s²òòF†R67&öÆÀ¢2æf–ÆÅ&V7B‚Ó’ÂÓ‚Ò'"¢ãRÂ‚Âb“°¢2æf–ÆÅ7G–ÆRÒr63†#ƒ“s²2æf–ÆÅ&V7B‚ÓÂÓ’Ò'"¢ãRÂ2Â‚“²2æf–ÆÅ&V7Bƒ‚ÂÓ’Ò'"¢ãRÂ2Â‚“°¢&WGW&âG'VS°¢Ð¢66RwF6‚s¢²òòF†RF–æ¶W"öbFVFÇW2(	BÆVF†W"&öâÂ'&öç¦Rv–æp¢6öç7B62ÒÖF‚ç6–â‡Fâ¢r’¢ãC²òò†ÖÖW"F0¢2æf–ÆÅ7G–ÆRÒr3†s#C‚s²òòF†R†ÆbÖ'V–ÇBv–æp¢f÷"†ÆWB²Ò²²Â3²²²²’°¢2æ&Vv–åF‚‚“²2æVÆÆ—6R‚ÓBÒ²¢2ÂÓÒ²¢RÂrÒ²Â"ãbÂÓãRÂÂr“²2æf–ÆÂ‚“°¢Ð¢&ö&RƒÂ#Â#"²'"Âr6ƒƒc"rÂçVÆÂ“°¢2æf–ÆÅ7G–ÆRÒr3fSV6s²2æf–ÆÅ&V7B‚Ó‚ÂÓ#Ò'"ÂbÂB“²òò&öà¢†VBƒÂÓ#bÒ'"ÂbãR“°¢2æf–ÆÅ7G–ÆRÒr3F6##‚s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓ#’Ò'"ÂRÂÖF‚å’Â“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3&&3s²2æf–ÆÅ&V7BƒãRÂÓ#rÒ'"Â"Â"“²2æf–ÆÅ&V7BƒBãRÂÓ#rÒ'"Â"Â"“°¢2ç7G&ö¶U7G–ÆRÒr3V3S3Cbs²2æÆ–æUv–GF‚Ò"ã#²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ’ÂÓb“²2æÆ–æUFòƒRÂÓ#"Ò62“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3††Vs²2æf–ÆÅ&V7Bƒ2ÂÓ#bÒ62ÂbÂB“²òò†ÖÖW"†V@¢&WGW&âG'VS°¢Ð¢66Rv¶W&bs¢²òòF†RÆ7BFVÆ6†–æR(	BF†R6Ö—F‡2v†ò7WBF†RvöG2rvVöç0¢òò4„Rd4U2„U"tõ$²ÂæB†W"v÷&²f6W2F†RÆ–W"âG&t†W&ôå2—0¢òò6ÆÆVBÇ&VG’fÆ—VBF÷v&BF†R6BÂ6ò·‚—2F†Rv’6†R—0¢òòÆöö¶–æs¢F†R&Æö6²vöW2F†W&RâF†Rf—'7B72WB—B&V†–æB†W"ÆVg@¢òò6†÷VÆFW"Âv†–6‚G&Wr6Ö—F‚†ÖÖW&–ær÷fW"†W"÷vâ&6²à¢6öç7B62ÒÖF‚æ'2„ÖF‚ç6–â‡Fâ¢2ã"’’¢2ãC²òòF†R†ÖÖW"6öÖ–ærF÷và¢òòF†R&Æö6²6†R—2v÷&¶–ærÂ&VFFVBöâF†Rw&÷VæB6ÆV"öb†W"6¶—'G0¢2æf–ÆÅ7G–ÆRÒr3f#csVRs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒbÂ“²2çVG&F–47W'fUFòƒBÂÓ"Â#"ÂÓBãR“°¢2çVG&F–47W'fUFòƒ3ÂÓRÂ#’Â“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr63–3F#Bs²òòF†R7WBf6RÂÆP¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ’ÂÓ’“²2çVG&F–47W'fUFòƒ#2ÂÓ2ãRÂ#rÂÓ‚ãR“°¢2çVG&F–47W'fUFòƒ#2ÂÓbãRÂ’ÂÓ’“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢òò7VBæBv–FS¢F†RFVÆ6†–æW2vW&R6V×6Ö—F‡2ÂÆ÷r÷fW"F†V—"v÷&°¢&ö&RƒÂ#RÂ#²'"Âr3VSVS"rÂr3CSC#6"r“°¢2æf–ÆÅ7G–ÆRÒr3vfFRs²òòF†R7FöæR&öà¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó‚ÂÓbÒ'"“²2æÆ–æUFòƒ’ÂÓbÒ'"“°¢2çVG&F–47W'fUFòƒ‚ÂÓRÂÂÓB“²2çVG&F–47W'fUFò‚ÓrÂÓRÂÓ‚ÂÓbÒ'"“°¢2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢†VBƒ"ÂÓ#RÒ'"Âbã‚Âr63†ƒƒ"r“°¢òòäòT"ÂäBäõD„”är$U4”DR•Bâ&÷VæB†VBÖ6Æ÷F‚VÆÆVBfÆB7&÷70¢òòF†RFV×ÆW2(	BÆ÷r&æB÷fW"F†R7&÷vâÂæWfW"†ööB÷fW"F†Rf6S ¢òò6†Rv2&÷&âv—F†÷WB†V&–ærÂF†BFVfæW72—2F†RöæÇ’&V6öâF†P¢òò6–ævW'2æWfW"Föö²†W"ÂæBF†R6–Æ†÷VWGFR†2Fò6’—Bv†–ÆRF†P¢òòf6R7F—2f6Rà¢2æf–ÆÅ7G–ÆRÒr3†cƒƒƒs°¢2æ&Vv–åF‚‚“²2æ&2ƒ"ÂÓ#bÒ'"Ârã"ÂÖF‚å’¢ã“‚ÂÖF‚å’¢ã"“²2æf–ÆÂ‚“°¢2æf–ÆÅ&V7B‚ÓRÂÓ#rãbÒ'"ÂBãBÂ2ãB“°¢2æf–ÆÅ7G–ÆRÒr3&&3s°¢2æf–ÆÅ&V7Bƒ2ãBÂÓ#BãbÒ'"Â"Â"“²2æf–ÆÅ&V7BƒrÂÓ#BãbÒ'"Â"Â"“°¢òòÒÒÒÒF†Rv÷&²Â&÷F‚†æG2Â¶WB6ÆV"öb†W"f6S¢F†R6†—6VÂ†VÆBFð¢òòF†R&Æö6²æBF†R†ÖÖW"7v–æv–ærF÷vâöçFò—@¢2ç7G&ö¶U7G–ÆRÒr3V3S3Cbs²2æÆ–æUv–GF‚Ò"ãC²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒrÂÓB“²2çVG&F–47W'fUFòƒ2ÂÓ2ÂrÂÓ“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3††Vs²2æÆ–æUv–GF‚Òãƒ²òòF†R6†—6VÂ—G6VÆ`¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒrãRÂÓ“²2æÆ–æUFòƒ#ÂÓ‚ãR“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒr3V3S3Cbs²2æÆ–æUv–GF‚Ò"ãc²òòF†R†ÖÖW"&Ð¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒBÂÓb“²2çVG&F–47W'fUFòƒÂÓrÒ62ÂRÂÓRÒ62“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3††Vs°¢2æ&Vv–åF‚‚“²2æVÆÆ—6RƒrãRÂÓRÒ62Â2ãbÂ"ãRÂã2ÂÂr“²2æf–ÆÂ‚“°¢òò6†—2öfbF†R7WBÂBF†RÖöÖVçBöbF†R&Æ÷p¢–b‡62Âãb’°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#CÃ#3bÃ##"ÃãsR’s²2æÆ–æUv–GF‚Ò°¢f÷"†ÆWB²Ò²²Â3²²²²’°¢6öç7B"ÒÓã²²¢ãC#°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ#ÂÓ’“°¢2æÆ–æUFòƒ#²ÖF‚æ6÷2†"’¢bãRÂÓ’²ÖF‚ç6–â†"’¢bãR“²2ç7G&ö¶R‚“°¢Ð¢Ð¢&WGW&âG'VS°¢Ð¢òòvÇVÖVâr‡F†RÆ÷7Bç–×‚’¶VW2F†R6†&VBÆVb×7&—FR(	B6†RÇ&VG¢òò&VG22vööB7—&—B–â&÷F‚v÷&ÆG2à¢Ð¢&WGW&âfÇ6S°§Ð¢òòÒÒÒÒ÷'G&—B7—7FVÓ¢cL9scBF–ÆöwVR'W7Bv—F‚&VÂf6R7F–ærÒÒÒÒÒÒÒÐ¢òòW‡&W76–öç2&–FRöâF†RF‡&VRF†–æw2F†B&VBBF†—26—¦S¢F†Rf—6÷"w0¢òòÆ–v‡BÂF†R6WBöbF†RV'2ÂæBF†RF–ÇBöbF†R†VBà¦gVæ7F–öâG&u÷'G&—B†2Â‚Â’ÂW‡"Â&&R’°¢òò&&S¢æòF–Æörg&ÖR÷"6Æ—(	BF†R6öÖ–2–çG&òW6W2F†R'W7B&p¢6öç7BFâÒW&f÷&Öæ6Rææ÷r‚’ò°¢6öç7B†W&òÒG—Vöb—4†W&òÓÓÒvgVæ7F–öârbb—4†W&ò‚“°¢6öç7B&Æ–æ²Ò‡FâR2ãB’Âã“²òò&æFöÒÖfVVÆ–ær&Æ–æ°¢6öç7BRÒ°¢æWWG&Ã¢²V$Ã¢Óã‚ÂV%#¢ã‚ÂvÆ÷s¢ãƒRÂF–ÇC¢ÒÀ¢FWFW&Ö–æVC¢²V$Ã¢ÓãSRÂV%#¢ãSRÂvÆ÷s¢ãƒR²ÖF‚ç6–â‡Fâ¢b’¢ãRÂF–ÇC¢ÓãBÒÀ¢‡W'C¢²V$Ã¢ÓãRÂV%#¢ãƒRÂvÆ÷s¢ãB²„ÖF‚ç6–â‡Fâ¢2’âãBòã3R¢’ÂF–ÇC¢ã‚ÒÀ¢7W&–÷W3¢²V$Ã¢Óã3BÂV%#¢ã#‚ÂvÆ÷s¢ãsRÂF–ÇC¢Óã’ÒÀ¢6C¢²V$Ã¢ãSRÂV%#¢ãsRÂvÆ÷s¢ãBÂF–ÇC¢ã"ÒÀ¢æw'“¢²V$Ã¢Óã’ÂV%#¢ã’ÂvÆ÷s¢ãb²„ÖF‚ç6–â‡Fâ¢#"’âòãB¢’ÂF–ÇC¢ÓãbÒÀ¢Õ¶W‡%ÒÇÂ²V$Ã¢Óã‚ÂV%#¢ã‚ÂvÆ÷s¢ãƒRÂF–ÇC¢Ó°¢2ç6fR‚“°¢–b‚&&R’°¢òòg&ÖP¢2æf–ÆÅ7G–ÆRÒw&v&ƒÃ‚Ã#‚Ãã“"’s²2ç7G&ö¶U7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚ÃãCR’s²2æÆ–æUv–GF‚ÒãS°¢'"†2Â‚Â’ÂcBÂcBÂ‚“²2æf–ÆÂ‚“²'"†2Â‚Â’ÂcBÂcBÂ‚“²2ç7G&ö¶R‚“°¢2æ&Vv–åF‚‚“²'"†2Â‚²Â’²Âc"Âc"Âr“²2æ6Æ—‚“°¢Ð¢2çG&ç6ÆFR‡‚²3"Â’²C“²2ç&÷FFR„RçF–ÇB“°¢–b††W&ò’°¢òò'&öç¦RÖ†VÆÒ'W7Bf÷"F†RöG—76W’F†VÖP¢6öç7B†vBÒ2æ7&VFTÆ–æV$w&F–VçBƒÂÓ3ÂÂ"“°¢†vBæFD6öÆ÷%7F÷ƒÂr6cFSf3‚r“²†vBæFD6öÆ÷%7F÷ƒãRÂr6S&6fr“²†vBæFD6öÆ÷%7F÷ƒÂr6ƒƒ“V2r“°¢2æf–ÆÅ7G–ÆRÒ†vC²'"†2ÂÓ#ÂÓ#bÂCÂCÂ"“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6#ƒ“3F2s²2æ&Vv–åF‚‚“²2æ&2ƒÂÓBÂ#2ÂÖF‚å’Â“²2æf–ÆÂ‚“°¢2æf–ÆÅ&V7B‚Ó#2ÂÓbÂCbÂb“°¢2ç7G&ö¶U7G–ÆRÒr6SCƒFbs²2æÆ–æUv–GF‚Òƒ²2æÆ–æT6Òw&÷VæBs°¢2æ&Vv–åF‚‚“²2æ&2‚Ó"ÂÓ‚Â#bÂÖF‚å’¢ãRÂÖF‚å’¢ãƒR“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr3&Ss²'"†2ÂÓBÂÓ‚Â#‚ÂÂB“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒ&Æ–æ²òr3fV6r¢r6ffCsfs°¢2ç6†F÷t6öÆ÷"Òr6ffCsfs²2ç6†F÷t&ÇW"Òƒ°¢2æf–ÆÅ&V7B‚ÓÂÓbÂrÂb“²2æf–ÆÅ&V7Bƒ2ÂÓbÂrÂb“²2ç6†F÷t&ÇW"Ò°¢ÒVÇ6R°¢òòV'26''’F†RVÖ÷F–öâ(	B&÷FFRBF†R&6RW"W‡&W76–öà¢f÷"†6öç7B2öb²ÓÂÒ’°¢2ç6fR‚“²2çG&ç6ÆFR‡2¢RÂÓ#"“²2ç&÷FFR‡2âòRæV%"¢RæV$Â“°¢2æf–ÆÅ7G–ÆRÒr6FfSfcs°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓrÂ"“²2æÆ–æUFòƒÂÓ‚“²2æÆ–æUFòƒ‚Â2“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚ÃãR’s°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó2Â“²2æÆ–æUFòƒÂÓ“²2æÆ–æUFòƒBÂ“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢Ð¢òò6W&Ö–2FöÖP¢6öç7B†vBÒ2æ7&VFTÆ–æV$w&F–VçBƒÂÓ3ÂÂB“°¢†vBæFD6öÆ÷%7F÷ƒÂr6fffffbr“²†vBæFD6öÆ÷%7F÷ƒãCRÂr6VVc6fr“²†vBæFD6öÆ÷%7F÷ƒÂr3–F&Br“°¢2æf–ÆÅ7G–ÆRÒ†vC²'"†2ÂÓ#"ÂÓ#bÂCBÂC"ÂB“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr3vC†–2s²2æÆ–æUv–GF‚Òã#²'"†2ÂÓ#"ÂÓ#bÂCBÂC"ÂB“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒsÃƒ‚ÃÃã#R’s²'"†2ÂÓ#"ÂBÂCBÂ"Â‚“²2æf–ÆÂ‚“°¢òòf—6÷"(	BF†RÄTB7G&—F†BFöW2F†R7F–æp¢2æf–ÆÅ7G–ÆRÒr3C#s²'"†2ÂÓrÂÓ"Â3BÂ2ÂR“²2æf–ÆÂ‚“°¢6öç7BrÒ&Æ–æ²òãR¢RævÆ÷s°¢2æf–ÆÅ7G–ÆRÒW‡"ÓÓÒv‡W'Bròw&v&ƒ#SRÃCÃ#Âr²r²r’r¢w&v&ƒSRÃ#SRÃ#‚Âr²r²r’s°¢2ç6†F÷t6öÆ÷"Òr33vffCs²2ç6†F÷t&ÇW"Ò“°¢6öç7BW–T‚ÒW‡"ÓÓÒw6BrÇÂ&Æ–æ²ò2¢s°¢2æf–ÆÅ&V7B‚Ó2ÂÓ’²ƒrÒW–T‚’ò"Â’ÂW–T‚“²2æf–ÆÅ&V7BƒBÂÓ’²ƒrÒW–T‚’ò"Â’ÂW–T‚“°¢2ç6†F÷t&ÇW"Ò°¢–b†W‡"ÓÓÒv7W&–÷W2r’²òò6Æ÷r66â7vVW ¢6öç7B²Ò‡FâRãb’òãc°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#SRÃ#SRÃã‚’s°¢2æf–ÆÅ&V7B‚Ób²²¢#’ÂÓÂ"ãRÂ“°¢Ð¢òò×W§¦ÆR6VÒ²v†—6¶W'0¢2ç7G&ö¶U7G–ÆRÒw&v&ƒsÃƒRÃRÃãb’s²2æÆ–æUv–GF‚Ò°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓBÂ‚“²2æÆ–æUFòƒBÂ‚“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã##Ã#CÃãcR’s°¢2æ&Vv–åF‚‚“°¢2æÖ÷fUFòƒ‚Â"“²2æÆ–æUFòƒ#bÂ“²2æÖ÷fUFòƒ‚Âb“²2æÆ–æUFòƒ#bÂr“°¢2æÖ÷fUFò‚Ó‚Â"“²2æÆ–æUFò‚Ó#bÂ“²2æÖ÷fUFò‚Ó‚Âb“²2æÆ–æUFò‚Ó#bÂr“°¢2ç7G&ö¶R‚“°¢òò66&b6öÆÆ"BF†R¦p¢2æf–ÆÅ7G–ÆRÒr6SCƒFbs²'"†2ÂÓ#Â2ÂCÂ’ÂB“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6c3sCs²'"†2ÂÓ#Â‚ÂCÂBÂ"“²2æf–ÆÂ‚“°¢Ð¢2ç&W7F÷&R‚“°§Ð¦gVæ7F–öâG&t7G&Â‚’°¢òòv—F‚BGF6†VBF†—267&VVâ&V6öÖW2F†R6öçG&öÆÆW"Ö¢WfW'’7F–öâÀ¢òòF†R'WGFöâ—B6—G2öâÂæBÆ—fR†–v†Æ–v‡Böbv†FWfW"–÷R&R&W76–ærà¢–b…Bæöâ’²G&uD6fr‚“²&WGW&ã²Ð¢6öç7BÆ–æW2ÒB‚v7FÂr“°¢òòD„RÄ•5Bu$UräBD„R$õ‚D”BäõBâF†—2v2f—†VBScƒ3“æVÂv—F€¢òò†&BÖ6öFVB37‚7FW2g&öÒ“Ós¢f–æRBæ–æRÆ–æW2ÂæBWfW'’Æ–æRFFV@¢òò6–æ6R(	BF†R6öærÂ&GF–ær6†÷G2Â&W—"Â–çFW&7BÂÖ(	B&â÷WBöbF†P¢òò&÷GFöÒöbF†Rg&ÖRæB&–çFVBöâF÷öbF†Rfö÷FW"âæ÷F†–ær†W&R—2¢òò6öç7FçBç’Ö÷&S²F†RæVÂ—26—¦VBg&öÒF†R6öçFVçBæBF†R6öçFVçB—0¢òòf—GFVBFòF†RæVÂÂ6òFF–ærÆ–æR÷"G&ç6ÆF–ær–çFòÆæwVvRv—F€¢òòÆöævW"öæW26ææ÷B'&V²—Bv–âà¢6öç7BâÒÆ–æW2æÆVæwFƒ°¢6öç7B‚Ò#Â’ÒS"ÂrÒs#Â‚ÒCsc²òò“cƒSCFW6–vâ76P¢F–ÕæVÂ…‚Â’ÂrÂ‚“°¢gG‡B‡B‚v7FÅ÷F—FÆRr’ÂCƒÂ’²CÂ#‚Âr6VVc6frÂv6VçFW"rÂr33vffCr“°¢6öç7BF÷Ò’²sBÂ&÷BÒ’²‚ÒCc²òò&æBÆVgBf÷"F†RÆ—7@¢6öç7B7FWÒÖF‚æÖ–âƒ#‚Â†&÷BÒF÷’òâ“°¢6öç7B6—¦RÒÖF‚æÖ‚ƒÂÖF‚æÖ–âƒRÂ7FW¢ãSB’“°¢òòUdU%’Ä”äR•2Å$TE’D$ÄR$õr(	B$§V×(	B¢÷"76R†v–â–â—.(
b’"—0¢òòâ7F–öâæB—G2W‡ÆæF–öâÂæB6VçG&–ærF†RGvò2öæR7G&–ær—2v†@¢òòÖFRvÆÂöbFW‡B÷WBöb&VfW&Væ6R6&Bâ7Æ—BöâF†RF6‚æB6WB—@¢òò2Gvò6öÇVÖç3¢7F–öç2fÇW6‚v–ç7BF†RwWGFW"ÂFWF–Ç2fÇW6‚v’g&öÐ¢òò—BÂ6òF†RW–Rf–æG2F†RÖ÷fRf—'7BæB&VG2F†RFWF–ÂöæÇ’–b—BvçG0¢òò—BâÆ–æRv—F‚æòF6‚—2â6–FRæB7F—26VçG&VBæBF–ÖÖW"à¢6öç7B'FÂÒÄärÓÓÒv"s°¢6öç7BwWDÂÒ'FÂòS¢CcÂwWE"Ò'FÂòCƒB¢C“c°¢f÷"†ÆWB’Ò²’Âã²’²²’°¢6öç7B’ÒF÷²7FW¢†’²ãR“°¢6öç7B7WBÒ7G&–ær†Æ–æW5¶•Ò’æ–æFW„öb‚r(	Br“°¢òòâ7F–öâæÖR—26†÷'Bâ$ç’7v–ær¶æö6·2'VÆÆWG2÷WBöbF†R—"(	B–÷P¢òò6â&B6†÷G2v’"—26VçFVæ6RF†B†Vç2Fò6öçF–âF6‚Âæ@¢òò6WGF–ær—G2f—'7B†Æb26öÇVÖâ†VF–ær—2v÷'6RF†âæ÷B7Æ—GF–æp¢òòBÆÂÂ6òÆVæwF‚FV6–FW2&F†W"F†âVæ7GVF–öâÆöæRà¢–b†7WBÂÇÂ7WBâ‚’°¢gG‡B†Æ–æW5¶•ÒÂCƒÂ’Â6—¦R¢ã“"Âr3“6–&BrÂv6VçFW"rÂçVÆÂÂscr“°¢6öçF–çVS°¢Ð¢gG‡B†Æ–æW5¶•Òç6Æ–6RƒÂ7WB’ÂwWDÂÂ’Â6—¦RÂr6Ffc6fbrÀ¢'FÂòvÆVgBr¢w&–v‡BrÂçVÆÂÂssr“°¢gG‡B†Æ–æW5¶•Òç6Æ–6R†7WB²2’ÂwWE"Â’Â6—¦RÂr6†&fCrÀ¢'FÂòw&–v‡Br¢vÆVgBrÂçVÆÂÂsSr“°¢Ð¢òòæBv†VâF†W&R—2æòBÂ6’v†Bv27GVÆÇ’Æöö¶VBf÷"(	B&6öææV7B¢òò6öçG&öÆÆW""—2W6VÆW72Gf–6RFò6öÖV&öG’v†ò†26öææV7FVBöæP¢6öç7BF–rÒG—VöbDF–rÓÓÒvgVæ7F–öâròDF–r‚’¢rs°¢gG‡B†F–rÇÂB‚v7FÅöæ÷Br’ÂCƒÂ’²‚Ò3Â"ÂF–ròr3†vVRr¢r3ccsƒ†r“°¢gG‡B‡B‚v&6²r’²r(	BW62òVçFW"rÂCƒÂ’²‚Ò"Â2Âr3vC“6‚r“°§Ð¦gVæ7F–öâG&uD6fr‚’°¢F–ÕæVÂƒ“bÂC"Âsc‚ÂCcB“°¢gG‡B‡B‚wE÷F—FÆRr’ÂCƒÂs‚Â#bÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢6öç7BæÒÒBæ–Bò…Bæ–BæÆVæwF‚âS"òBæ–Bç6Æ–6RƒÂS"’²~(
br¢Bæ–B’¢B‚wEövVæW&–2r“°¢gG‡B‚~)xòr²æÒÂCƒÂBÂ"Âr3†fC†3‚r“°¢6öç7BâÒEô5D”ôå2æÆVæwF‚Â6öÄ‚ÒÖF‚æ6V–Â†âò"“°¢f÷"†ÆWB’Ò²’Âã²’²²’°¢6öç7BÒEô5D”ôå5¶•Ó°¢6öç7B6öÂÒ’Â6öÄ‚ò¢Â&÷rÒ’R6öÄƒ°¢òòr7F–öç2„u$ÄR¦ö–æVB’Ö¶Ræ–æR&÷w26öÇVÖã¢3‚¶VW2&÷r’6ÆV"öbF†Rfö÷FW"BC ¢6öç7B‚ÒC²6öÂ¢3s"Â’ÒC"²&÷r¢†6öÄ‚â‚ò3¢3B“²òòR&÷w2æ÷r…%Tâ¦ö–æVB“¢3B‚—F6‚¶VW2&÷r‚6ÆV"öbF†Rfö÷FW"FW‡@¢6öç7B6VÂÒ’ÓÓÒrçD–Gƒ°¢6öç7B'FâÒBæÖ¶Ó°¢6öç7BÆ—fRÒ'FâãÒbbBæF÷vå¶'FåÓ°¢–b‡6VÂ’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒSRÃ#SRÃ#‚Ãã’s²'"†2Â‚ÒbÂ’ÒRÂ3CBÂ3Â‚“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒr33vffCs²2æÆ–æUv–GF‚Òãc²'"†2Â‚ÒbÂ’ÒRÂ3CBÂ3Â‚“²2ç7G&ö¶R‚“°¢Ð¢gG‡B‡B‚wòr²’Â‚Â’ÂRÂ6VÂòr6VVc6fr¢r3–f#†3‚rÂvÆVgBr“°¢6öç7B'‚Ò‚²#CbÂÆ—7FVæ–ærÒBæÆ—7FVâÓÓÒ°¢2æf–ÆÅ7G–ÆRÒÆ—7FVæ–æròw&v&ƒ#SRÃ#RÃbÃã#"’r¢Æ—fRòw&v&ƒSRÃ#SRÃ#‚Ãã3’r¢w&v&ƒ#Ã3"ÃCBÃã’’s°¢'"†2Â'‚Â’Ò2Âƒ‚Â#bÂr“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒÆ—7FVæ–æròr6ffCsfr¢Æ—fRòr33vffCr¢w&v&ƒ#ÃSÃsÃãR’s°¢2æÆ–æUv–GF‚ÒÆ—fRÇÂÆ—7FVæ–ærò"¢ã#²'"†2Â'‚Â’Ò2Âƒ‚Â#bÂr“²2ç7G&ö¶R‚“°¢gG‡B†Æ—7FVæ–æròB‚wE÷&W72r’¢DÆ&VÂ†'Fâ’Â'‚²CBÂ’ÂÆ—7FVæ–ærò"¢BÀ¢Æ—7FVæ–æròr6ffCsfr¢Æ—fRòr6Vffc’r¢r66fS6Vbr“°¢Ð¢gG‡B‡B‚wEöÖ÷fRr’ÂCƒÂC"Â"Âr3†&#Rr“°¢òò$õr4„õt”är.(	B"„2Dò4’t„BDòDò”å5DTBâWfW'’&VÂ'WGFöâöâ¢òòB—27ö¶Vâf÷"Â6òF†RæWW&ÂG&VRæBF†R7&W7G2†fRæöæR(	BæB¢òòF6‚v—F‚æòW‡ÆæF–öâ—2†÷rÆ–W"6öæ6ÇVFW2F†R67&VVâ—26–×Ç¢òòVç&V6†&ÆRÂv†–6‚—2W†7FÇ’v†B†VæVBà¢gG‡B‡B‚wEöæöæRr’ç&WÆ6R‚rW2rÂDÆ&VÂ…BæÖåU4R’’ÂCƒÂC3Â"Âr6#C†6fbr“°¢gG‡B‡B‚wEö†–çBr’ÂCƒÂCSBÂ2Âr66fS6Vbr“°¢gG‡B‡B‚wE÷&W6WBr’ÂCƒÂCsbÂ"Âr3vC“6‚r“°§Ð¦6öç7BÖ–æ”66†RÒ·Ó°¢òòD„RÔ•2D„Ru$õTäBu2õtâ4„R†÷væW"Â##bÓÓc¢'F†—2Ö—27G&–v‡@¢òòÆ–æW2–ç7FVBöbföÆÆ÷v–ærF†RæGW&Â7W'fW2öbF†RFW'&–ââââ§W7BÆ–¶P¢òò†öÆÆ÷r¶æ–v‡B"(	BæC¢'F†W6R6†W2–âF†RÖÂF†W’w&R—†VÆFVB–ç7FVBö`¢òò6Öö÷F‚FW'&–ç2"’â&ööÒv2G&vâGvò—†VÇ2F–ÆRv—F‚6Öö÷F†–ærôdbæ@¢òò7G&WF6†VBFò—G26VÆÇ3¢6†'Böb7F—&66W2–â&÷‚âV6‚&ööÒ—2æ÷p¢òòG&vâg&öÒ—G2•"(	BF†R6f—G’6†R6â7GVÆÇ’&R–â(	B6—‚—†VÇ2F–ÆRÀ¢òò6ögFVæVBæB7WB&6²Fò6ÆVâVFvRÂ6òfÆö÷"F†B&öÆÇ2—2Æ–æRF†@¢òò&öÆÇ2æB6fR—2F†R6†RöbF†R6fRâF†R&ö6²—2æ÷Bf–ÆÆVBBÆÃ ¢òòv†B—2öâF†R6†'B—2v†W&R6†R6âvòÂæBF†RÆ–æR&÷VæB—Bâv†W&R¢òò&ööÒ÷Vç2öçFò—G2æV–v†&÷W"F†R6f—G’'Vç2öfbF†RVFvRöb—G26VÆÇ2æ@¢òòÖVWG2F†RæW‡BöæRÂv—F‚æòg&ÖR&WGvVVâà¦6öç7BÔ”ä•õ2Òc°¦gVæ7F–öâ&ööÔÖ–æ’†–B’°¢–b†Ö–æ”66†U¶–EÒ’&WGW&âÖ–æ”66†U¶–EÓ°¢6öç7BFVbÒ$ôôÕ5¶–EÒÂrÒ'V–ÆE&ööÒ†–B’ÂÒÅ¶FVbç¦öæUÒÂ2ÒÔ”ä•õ3°¢6öç7BwBÒFVbçrÂ‡BÒræÆVæwF‚ÂrÒwB¢2Â‚Ò‡B¢3°¢6öç7BÖ2ÒFö7VÖVçBæ7&VFTVÆVÖVçB‚v6çf2r“°¢Ö2çv–GF‚Òs²Ö2æ†V–v‡BÒƒ°¢6öç7BÒÒÖ2ævWD6öçFW‡B‚s&Br“°¢6öç7B6öÆ–BÒ‡G‚ÂG’’Óâ²G‚ÒÖF‚æÖ‚ƒÂÖF‚æÖ–â…wBÒÂG‚’“²G’ÒÖF‚æÖ‚ƒÂÖF‚æÖ–â„‡BÒÂG’’“²6öç7B6‚Òu·G•Õ·G…Ó²&WGW&â6‚ÓÓÒr2rÇÂ6‚ÓÓÒt"s²Ó°¢òò—"ÒÂ&ö6²ÒÂF†Vâ&÷‚&ÇW"Gv–6R†VFvW2&WÆ–6FVBÂ6òâ÷Væ–æp¢òòBF†R&ööÒw2VFvR7F—2÷Vâ’(	BF†R6ögBf–VÆBF†RVFvR—27WBg&öÐ¢ÆWBÒæWrfÆöC3$'&’…r¢‚“°¢òòââç&VBF‡&÷Vv‚6Æ÷rvæFW"öb&÷WBF†—&BöbF–ÆRÂ6VVFVB'’F†P¢òò&ööÒw2æÖS¢vÆÂF†Rw&–B6âöæÇ’6’2'VÆVBÆ–æR6öÖW2÷WB2¢òòÆ–æR†æBG&Wrâ6ÖÆÂVæ÷Vv‚F†BæòÆVFvRÖ÷fW2F–ÆRæBæòv6‡WG2à¢ÆWB‡6‚Òs²f÷"†ÆWB²Ò²²Â–BæÆVæwFƒ²²²²’‡6‚Ò†‡6‚¢3²–Bæ6†$6öFTB†²’’R““s3°¢6öç7BÒ‡6‚¢ã3rÂ"Ò‡6‚¢ãsÂ×Ò2¢ã3c°¢f÷"†ÆWB’Ò²’Âƒ²’²²’f÷"†ÆWB‚Ò²‚Âs²‚²²’°¢6öç7Bw‚Ò×¢„ÖF‚ç6–â‡’¢ãs²’²ãb¢ÖF‚ç6–â‡’¢ãs2²‚¢ã3²"’“°¢6öç7Bw’Ò×¢„ÖF‚ç6–â‡‚¢ãc2²"’²ãb¢ÖF‚ç6–â‡‚¢ãSr²’¢ã#’²’“°¢·’¢r²…ÒÒ6öÆ–B„ÖF‚æfÆö÷"‚‡‚²w‚’ò2’ÂÖF‚æfÆö÷"‚‡’²w’’ò2’’ò¢°¢Ð¢6öç7B&ÇW"Ò‡7&2’Óâ²6öç7B"Ò2ÂF×ÒæWrfÆöC3$'&’…r¢‚’Â÷WBÒæWrfÆöC3$'&’…r¢‚“°¢f÷"†ÆWB’Ò²’Âƒ²’²²’²ÆWB62Ò²f÷"†ÆWB²Ò×#²²ÃÒ#²²²²’62³Ò7&5·’¢r²ÖF‚æÖ‚ƒÂÖF‚æÖ–â…rÒÂ²’•Ó°¢f÷"†ÆWB‚Ò²‚Âs²‚²²’²F×·’¢r²…ÒÒ62òƒ"¢"²“²62³Ò7&5·’¢r²ÖF‚æÖ–â…rÒÂ‚²"²•ÒÒ7&5·’¢r²ÖF‚æÖ‚ƒÂ‚Ò"•Ó²ÒÐ¢f÷"†ÆWB‚Ò²‚Âs²‚²²’²ÆWB62Ò²f÷"†ÆWB²Ò×#²²ÃÒ#²²²²’62³ÒF×´ÖF‚æÖ‚ƒÂÖF‚æÖ–â„‚ÒÂ²’’¢r²…Ó°¢f÷"†ÆWB’Ò²’Âƒ²’²²’²÷WE·’¢r²…ÒÒ62òƒ"¢"²“²62³ÒF×´ÖF‚æÖ–â„‚ÒÂ’²"²’¢r²…ÒÒF×´ÖF‚æÖ‚ƒÂ’Ò"’¢r²…Ó²ÒÐ¢&WGW&â÷WC²Ó°¢Ò&ÇW"†&ÇW"†’“°¢6öç7B†W‚Ò†‚’Óâ·'6T–çB†‚ç6Æ–6RƒÂ2’Âb’Â'6T–çB†‚ç6Æ–6Rƒ2ÂR’Âb’Â'6T–çB†‚ç6Æ–6RƒRÂr’Âb•Ó°¢6öç7Bf–ÆÂÒ†W‚…æF&²’ÂVFvRÒ†W‚…æVFvR“°¢6öç7B–C"ÒÒæ7&VFT–ÖvTFF…rÂ‚’ÂBÒ–C"æFF°¢f÷"†ÆWB²Ò²²Âr¢ƒ²²²²’°¢6öç7BbÒ¶µÓ°¢6öç7B–ç6–FRÒÖF‚æÖ‚ƒÂÖF‚æÖ–âƒÂ‡bÒãCB’òã"’“²òòF†R6f—G¢6öç7B&–ÒÒÖF‚æÖ‚ƒÂÒÖF‚æ'2‡bÒãR’òã2“²òòF†RÆ–æR&÷VæB—@¢6öç7BòÒ²¢C°¢E¶õÒÒf–ÆÅ³Ò²†VFvU³ÒÒf–ÆÅ³Ò’¢&–Ó²E¶ò²ÒÒf–ÆÅ³Ò²†VFvU³ÒÒf–ÆÅ³Ò’¢&–Ó²E¶ò²%ÒÒf–ÆÅ³%Ò²†VFvU³%ÒÒf–ÆÅ³%Ò’¢&–Ó°¢E¶ò²5ÒÒÖF‚ç&÷VæBƒ#SR¢ÖF‚æÖ‚†–ç6–FR¢ãc"Â&–Ò¢ã“R’“°¢Ð¢ÒçWD–ÖvTFF†–C"ÂÂ“°¢òòv†B7FæG2–âF†R6f—G“¢ÆFf÷&Ò—26†÷'B6öÆ–B&"Â&–ÂöbFVWF‚—2&V@¢f÷"†ÆWB’Ò²’Â‡C²’²²’f÷"†ÆWB‚Ò²‚ÂwC²‚²²’°¢6öç7B6‚Òu·•Õ·…Ó°¢–b†6‚ÓÓÒsÒr’²Òæf–ÆÅ7G–ÆRÒæVFvS²ÒævÆö&ÄÇ†Òã“²Òæf–ÆÅ&V7B‡‚¢2Â’¢2²Â2Â"“²Ð¢VÇ6R–b†6‚ÓÓÒuâr’²Òæf–ÆÅ7G–ÆRÒr6fcfvs²ÒævÆö&ÄÇ†Òã“S²Òæf–ÆÅ&V7B‡‚¢2²Â’¢2²2Ò"Â2Ò"Â"“²Ð¢ÒævÆö&ÄÇ†Ò°¢Ð¢Ö–æ”66†U¶–EÒÒÖ3°¢&WGW&âÖ3°§Ð¦6öç7BÔô$õ55$ôôÒÒ²C¢tvÆ—F6‚rÂ#C¢t'&ööBrÂ33¢tFÆ2rÂC3¢u¦W&òrÂƒ¢u&—6ÒrÂS3¢tÖ÷F†W"rÓ°¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„RÔâf—†VBw&–B7VVW¦VB–çFòöæR67&VVâFVÆÇ2–÷Rv†W&RF†R&öö×2&P¢òò'WBæWfW"ÆWG2–÷RÆöö²BöæRâF†—2—2&VÂ6†'B–÷R6âG&—fS¢—B÷Vç0¢òòg&ÖVBöâF†R&ööÒ–÷R&R7FæF–ær–âÂæBg&öÒF†W&R–÷R6âW6‚–âf ¢òòVæ÷Vv‚Fò&VB&ööÒw27GVÂFW'&–âÂ÷"VÆÂ&6²Fò6VRF†Rv†öÆRf7F÷'¢òòBöæ6Râv†VVÂ÷"–æ6‚Fò¦ööÒÂG&r÷"7FVW"FòâÂæBöæR¶W’WG2F†P¢òòv†öÆRF†–ær&6²öâ67&VVâà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦6öç7BÔõ¤Ô”âÒãSRÂÔõ¤Ô‚ÒBã#°¦6öç7BÖf–WrÒ²£¢Âƒ¢Â“¢Â&VG“¢fÇ6RÂG&s¢çVÆÂÂ–æ6ƒ¢Ó°¦gVæ7F–öâÖ6öçFVçD&÷‚‚’°¢ÆWBƒÒS’Â“ÒS’ÂƒÒÓS’Â“ÒÓS“°¢f÷"†6öç7B–B–âÔõ2’°¢6öç7B¶w‚Âw’ÂrÂ…ÒÒÔõ5¶–EÓ°¢–b†w‚Âƒ’ƒÒwƒ²–b†w’Â“’“Òw“°¢–b†w‚²râƒ’ƒÒw‚²s²–b†w’²‚â“’“Òw’²ƒ°¢Ð¢&WGW&â²ƒÂ“ÂƒÂ“Ó°§Ð¢òòg&ÖRWfW'—F†–ærÂ6ò'v†W&RÒ’–âÆÂF†—2"—2Çv—2öæR&W72v¦gVæ7F–öâÖf—B‚’°¢6öç7B"ÒÖ6öçFVçD&÷‚‚’Â6VÆÂÒc#°¢6öç7BrÒ†"çƒÒ"çƒ’¢6VÆÂÂ‚Ò†"ç“Ò"ç“’¢6VÆÃ°¢Öf–Wrç¢Ò6Æ×„ÖF‚æÖ–âƒƒcòÖF‚æÖ‚ƒÂr’ÂCòÖF‚æÖ‚ƒÂ‚’’ÂÔõ¤Ô”âÂÔõ¤Ô‚“°¢Öf–Wrç‚ÒCƒÒ†"çƒ¢6VÆÂ²rò"’¢Öf–Wrç£°¢Öf–Wrç’Ò#“"Ò†"ç“¢6VÆÂ²‚ò"’¢Öf–Wrç£°§Ð¢òò÷Vâ6VçG&VBöâv†W&R6†R—27GVÆÇ’7FæF–æp¦gVæ7F–öâÖ6VçFW$öå&ööÒ†–B’°¢6öç7B÷2ÒÔõ5¶–EÓ²–b‚÷2’&WGW&âÖf—B‚“°¢6öç7B6VÆÂÒc#°¢Öf–Wrç‚ÒCƒÒ‡÷5³Ò²÷5³%Òò"’¢6VÆÂ¢Öf–Wrç£°¢Öf–Wrç’Ò#“"Ò‡÷5³Ò²÷5³5Òò"’¢6VÆÂ¢Öf–Wrç£°§Ð¦gVæ7F–öâÖ¦ööÔB‡7‚Â7’Âb’°¢6öç7Bç¢Ò6Æ×†Öf–Wrç¢¢bÂÔõ¤Ô”âÂÔõ¤Ô‚“°¢6öç7B²Òç¢òÖf–Wrç£°¢òò¶VWv†FWfW"—2VæFW"F†R7W'6÷"÷"F†R–æ6‚6VçG&R–ææVB–âÆ6P¢Öf–Wrç‚Ò7‚Ò‡7‚ÒÖf–Wrç‚’¢³°¢Öf–Wrç’Ò7’Ò‡7’ÒÖf–Wrç’’¢³°¢Öf–Wrç¢Òç£°§Ð¦gVæ7F–öâÖ÷Vâ‚’°¢Öf–Wrç¢Òã3S²Öf–Wrç&VG’ÒG'VS²Öf–WræG&rÒçVÆÃ°¢Ö6VçFW$öå&ööÒ„rç&ööÔ–B“°§Ð¦gVæ7F–öâWFFTÖ†GB’°¢–b‚Öf–Wrç&VG’’Ö÷Vâ‚“°¢òò7FVW&–æs¢7F–6²Â'&÷w2÷"t4BW6‚F†R6†'B&÷Væ@¢6öç7B7Òc#¢GC°¢–b†–äB‚tÄTeBr’’Öf–Wrç‚³Ò7°¢–b†–äB‚u$”t…Br’’Öf–Wrç‚ÓÒ7°¢–b†–äB‚uUr’’Öf–Wrç’³Ò7°¢–b†–äB‚tDõtâr’’Öf–Wrç’ÓÒ7°¢–b†–äB‚t¥TÕr’ÇÂ–äB‚tD4‚r’’Ö¦ööÔBƒCƒÂ#“"Â²ã’¢GB“°¢–b†–äB‚tD²r’ÇÂ–äB‚t45Br’’Ö¦ööÔBƒCƒÂ#“"ÂÒãb¢GB“°¢–b†–å‚t”åBr’’Öf—B‚“°¢–b†–å‚t4Ärr’’²Öf–Wrç¢Òã3S²Ö6VçFW$öå&ööÒ„rç&ööÔ–B“²Ð¢òòæWfW"ÆWBF†R6†'B&RG&—fVâöfb–çFòV×G’76P¢6öç7B"ÒÖ6öçFVçD&÷‚‚’Â6VÆÂÒc"ÂÒÒC#°¢Öf–Wrç‚Ò6Æ×†Öf–Wrç‚Â“cÒÒÒ"çƒ¢6VÆÂ¢Öf–Wrç¢ÂÒÒ"çƒ¢6VÆÂ¢Öf–Wrç¢“°¢Öf–Wrç’Ò6Æ×†Öf–Wrç’ÂSCÒÒÒ"ç“¢6VÆÂ¢Öf–Wrç¢ÂÒÒ"ç“¢6VÆÂ¢Öf–Wrç¢“°§Ð¢òòv†VVÂöâFW6·F÷²F†RF÷V6‚Æ–W"fVVG2G&ræB–æ6‚F‡&÷Vv‚Öö–çFW"‚¦FDWfVçDÆ—7FVæW"‚wv†VVÂrÂ†R’Óâ°¢–b‡G—VöbrÓÓÒwVæFVf–æVBrÇÂrç7FFRÓÒtÔr’&WGW&ã°¢Rç&WfVçDFVfVÇB‚“°¢6öç7B"Ò‡G—Vöb7bÓÒwVæFVf–æVBrbb7bbb7bævWD&÷VæF–æt6Æ–VçE&V7B’ò7bævWD&÷VæF–æt6Æ–VçE&V7B‚’¢çVÆÃ°¢6öç7B7‚Ò"ò†Ræ6Æ–VçE‚Ò"æÆVgB’¢ƒ“cò"çv–GF‚’¢Cƒ°¢6öç7B7’Ò"ò†Ræ6Æ–VçE’Ò"çF÷’¢ƒSCò"æ†V–v‡B’¢#“#°¢Ö¦ööÔB‡7‚Â7’ÂRæFVÇF’ÂòãB¢òãB“°§ÒÂ²76—fS¢fÇ6RÒ“°¢òòÖ÷W6RG&rFòâÂ6òF†R6†'Bv÷&·2F†Rv’WfW'’÷F†W"ÖFöW0¦FDWfVçDÆ—7FVæW"‚vÖ÷W6VF÷vârÂ†R’Óâ°¢–b‡G—VöbrÓÓÒwVæFVf–æVBrÇÂrç7FFRÓÒtÔr’&WGW&ã°¢6öç7B"Ò7bbb7bævWD&÷VæF–æt6Æ–VçE&V7Bò7bævWD&÷VæF–æt6Æ–VçE&V7B‚’¢çVÆÃ°¢–b‡"’°¢6öç7B7‚Ò†Ræ6Æ–VçE‚Ò"æÆVgB’¢ƒ“cò"çv–GF‚’Â7’Ò†Ræ6Æ–VçE’Ò"çF÷’¢ƒSCò"æ†V–v‡B“°¢–b†ÖF‡7‚Â7’’’&WGW&ã²òò6öçG&öÂÂæ÷BF†R6†'@¢Ð¢Öf–WræG&rÒ²ƒ¢Ræ6Æ–VçE‚Â“¢Ræ6Æ–VçE’Ó°§Ò“°¦FDWfVçDÆ—7FVæW"‚vÖ÷W6VÖ÷fRrÂ†R’Óâ°¢–b‡G—VöbrÓÓÒwVæFVf–æVBrÇÂrç7FFRÓÒtÔrÇÂÖf–WræG&r’&WGW&ã°¢6öç7B"Ò‡G—Vöb7bÓÒwVæFVf–æVBrbb7bbb7bævWD&÷VæF–æt6Æ–VçE&V7B’ò7bævWD&÷VæF–æt6Æ–VçE&V7B‚’¢çVÆÃ°¢6öç7B²Ò"ò“cò"çv–GF‚¢°¢Öf–Wrç‚³Ò†Ræ6Æ–VçE‚ÒÖf–WræG&rç‚’¢³°¢Öf–Wrç’³Ò†Ræ6Æ–VçE’ÒÖf–WræG&rç’’¢³°¢Öf–WræG&rÒ²ƒ¢Ræ6Æ–VçE‚Â“¢Ræ6Æ–VçE’Ó°§Ò“°¦FDWfVçDÆ—7FVæW"‚vÖ÷W6WWrÂ‚’Óâ²Öf–WræG&rÒçVÆÃ²Ò“° ¦gVæ7F–öâG&tÖ‚’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃrÃ"Ãã’’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢–b‚Öf–Wrç&VG’’Ö÷Vâ‚“°¢gG‡B‡B‚vÖ÷F—FÆRr’ÂCƒÂCÂ#bÂr6VVc6frÂv6VçFW"rÂr33vffCr“°¢2ç6fR‚“°¢òòWfW'—F†–ær&VÆ÷r—2G&vâ–â6†'B76S²F†Rf–WrG&ç6f÷&ÒFöW2F†R&W7@¢2æ&Vv–åF‚‚“²2ç&V7BƒÂS‚Â“cÂCC“²2æ6Æ—‚“°¢2çG&ç6ÆFR†Öf–Wrç‚ÂÖf–Wrç’“²2ç66ÆR†Öf–Wrç¢ÂÖf–Wrç¢“°¢6öç7B6VÆÂÒc"Â÷‚ÒÂ÷’Ò°¢òòD„RÔ•2ôäR”T4Rôbu$õTäB†÷væW"Â##bÓ’ÓS¢'F†RÖ6†÷VÆ@¢òò7GVÆÇ’6†÷rF†RFW'&–ââââ6öçF–çV÷W2v—F‚Ö–æ÷"6W&F–öâF†@¢òòF–ffW&VçF–FW2&öö×2g&öÒV6‚÷F†W"Â&V6W6RF†R6öæ6WB—2—Bw2â÷Và¢òòv÷&ÆBv†W&R–÷R6âÖ÷fRg&öÒöæR&ööÒFòæ÷F†W"â—Bw2æ÷B6W&FVB'¢òòvÆÂç–Ö÷&Râ"¢òð¢òò—BW6VBFòG&rV6‚&ööÒ2g&ÖVB6&B(	B–ç6WB2‚Â&÷VæFVBÂF†P¢òòFW'&–âÆWGFW&&÷†VB–ç6–FR—Bv—F‚&÷WFRÆ–æR&WGvVVâF†R6&G2(	Bv†–6€¢òò—26†'Böb$õ„U2ÂæB&÷†W26’'6W&FRÆ6W2"v†FWfW"—2–çFV@¢òò–âF†VÒâæ÷rF†R&öö×2F–ÆRVFvRFòVFvRÂF†RFW'&–â—27G&WF6†VBFòf–ÆÀ¢òò—G26VÆÇ26òfÆö÷"B&÷rRöb‚ÖVWG2F†R6ÖRfÆö÷"æW‡BFö÷"Âæ@¢òòF†RöæÇ’F†–ær&WGvVVâGvò&öö×2—2†—&Æ–æR6VÒâF†R&÷WFRÆ–æW27F¢òòöæÇ’f÷"F†R—'2F†BFòäõBF÷V6‚öâF†R&ö&B(	BFWF‚Fö÷"–çFò¢òò6fRæWGv÷&²ÂvFR(	B&V6W6RF†W&RF†RÆ–æR—2F†R–æf÷&ÖF–öâà¢6öç7B&V7Df÷"Ò–BÓâ°¢6öç7B¶w‚Âw’ÂrÂ…ÒÒÔõ5¶–EÓ°¢&WGW&â²ƒ¢÷‚²w‚¢6VÆÂÂ“¢÷’²w’¢6VÆÂÂs¢r¢6VÆÂÂƒ¢‚¢6VÆÂÓ°¢Ó°¢6öç7BF÷V6†–ærÒ†Â"’Óà¢„ÖF‚æ'2†ç‚²çrÒ"ç‚’ÂÇÂÖF‚æ'2†"ç‚²"çrÒç‚’Â’bbç’Â"ç’²"æ‚bb"ç’Âç’²æ€¢ÇÂ„ÖF‚æ'2†ç’²æ‚Ò"ç’’ÂÇÂÖF‚æ'2†"ç’²"æ‚Òç’’Â’bbç‚Â"ç‚²"çrbb"ç‚Âç‚²çs°¢òòF†Rw&÷VæBf—'7BÂWfW'’f—6—FVB&ööÒw2FW'&–âf–ÆÆ–ær—G2÷vâ6VÆÇ2(	@¢òòæBÂf–çFW"ÂWfW'’&ööÒ&W7F÷&VB7W'fW’öB†24„%DTBf÷"†W ¢òò†§2÷&öw&W72æ§3¢F†RV''–ÖVâw2öB–â5c"¢f÷"†6öç7B–B–âÔõ2’°¢6öç7B6†'FVBÒrç6fRçf—6—FVE¶–EÒbbrç6fRæ6†'FVBbbrç6fRæ6†'FVE¶–EÓ°¢–b‚rç6fRçf—6—FVE¶–EÒbb6†'FVB’6öçF–çVS°¢6öç7B&2Ò&V7Df÷"†–B“°¢–b†6†'FVB’2ævÆö&ÄÇ†ÒãCS°¢6öç7BÖ2Ò&ööÔÖ–æ’†–B“°¢2æ–ÖvU6Öö÷F†–ætVæ&ÆVBÒG'VS²2æ–ÖvU6Öö÷F†–æuVÆ—G’Òv†–v‚s°¢2æG&t–ÖvR†Ö2Â&2ç‚Â&2ç’Â&2çrÂ&2æ‚“°¢òòF†R&ööÒ6†R—27FæF–ær–â—2Ä•B(	BF†R6ÖR6†RÂv–âÂ2Æ–v‡@¢–b†–BÓÓÒrç&ööÔ–B’²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒvÆ–v‡FW"s²2ævÆö&ÄÇ†ÒãR²ã"¢ÖF‚ç6–â‡W&f÷&Öæ6Rææ÷r‚’òC#“²2æG&t–ÖvR†Ö2Â&2ç‚Â&2ç’Â&2çrÂ&2æ‚“²2ævÆö&Ä6ö×÷6—FT÷W&F–öâÒw6÷W&6RÖ÷fW"s²Ð¢2ævÆö&ÄÇ†Ò°¢Ð¢òò&÷WFW2öæÇ’v†W&RF†R&ö&BÆVfW2v&WGvVVâGvò6öææV7FVB&öö×0¢2ç7G&ö¶U7G–ÆRÒw&v&ƒCÃ#Ã#3Ãã3R’s²2æÆ–æUv–GF‚Ò3°¢f÷"†6öç7B–B–âÔõ2’°¢–b‚rç6fRçf—6—FVE¶–EÒ’6öçF–çVS°¢6öç7BW‚Ò$ôôÕ5¶–EÒæW†—G2ÇÂ·Ó°¢f÷"†6öç7B6–FR–âW‚’°¢ÆWBBÒW…·6–FUÓ²–b‡G—VöbBÓÓÒvö&¦V7Br’BÒBçFó°¢–b‚rç6fRçf—6—FVE¶EÒÇÂBÂ–BÇÂÔõ5¶EÒ’6öçF–çVS°¢6öç7BÒ&V7Df÷"†–B’Â"Ò&V7Df÷"†B“°¢–b‡F÷V6†–ær†Â"’’6öçF–çVS°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò†ç‚²çrò"Âç’²æ‚ò"“²2æÆ–æUFò†"ç‚²"çrò"Â"ç’²"æ‚ò"“²2ç7G&ö¶R‚“°¢Ð¢Ð¢òòF†R6V×2æBF†R6–vç0¢f÷"†6öç7B–B–âÔõ2’°¢–b‚rç6fRçf—6—FVE¶–EÒ’6öçF–çVS°¢6öç7BÒÅµ$ôôÕ5¶–EÒç¦öæUÒÂ&2Ò&V7Df÷"†–B“°¢6öç7B×‚Ò&2ç‚Â×’Ò&2ç’Â×rÒ&2çrÂÖ‚Ò&2æƒ°¢òò†—&Æ–æR–âF†R¦öæRw2÷vâVFvR6öÆ÷W#¢Væ÷Vv‚Fò6÷VçB&öö×2'’À¢òòæWfW"Væ÷Vv‚Fò&VB2vÆÀ¢òò†æòg&ÖR&÷VæB&ööÓ¢F†R6f—G’w2÷vâÆ–æR—2F†R&ööÒÂæBv†W&RGvð¢òò&öö×2ÖVWBF†W&R—2æ÷F†–ær&WGvVVâF†VÒFòG&r¢òòWfW'’&ööÒv—F‚öB–â—C¢F†RÖ—2v†W&R6†RÆöö·2f÷"F†Rv’&6²FòöæP¢–b„$Tä4…õ$ôôÕ2æ–æFW„öb†–B’ãÒÇÂ$ôôÕ5¶–EÒæVçG2ç6öÖR†RÓâU³ÒÓÓÒv&Væ6‚r’¢gG‡B‚~)xbrÂ&2ç‚²Â&2ç’²ÂÂr6VcvC‚r“°¢–b†–BÓÓÒt2r’gG‡B‚~)©’rÂ&2ç‚²Â&2ç’²&2æ‚ÒÂÂr6ffCsfr“°¢òòD„R4dR4”tâ†÷væW#¢'F†R6fW2öâF†RÖ6†÷VÆBV"26fP¢òò6–vââââF†R7F'F–æröb6WfW&Â6fW2–â6WfW&ÂÆö6F–öç2"“¢F†R&6€¢òòÖ&·2ç’f—6—FVB&ööÒv†÷6R&6¶G&÷†öÆG2$UdTÄTBFWF‚Fö÷"–çFð¢òò6fR(	BF†RÖ÷WF‚—2v†W&R–÷RvòÂ6òF†RÖ÷WF‚—2v†BF†RÖÖ&·2à¢°¢òòå’&WfVÆVBFö÷"–çFò6fRÖ&·2F†R&ööÒ(	B‡V"v—F‚GvòöbF†VÐ¢òò—27F–ÆÂöæR&ööÒv—F‚Ö÷WF‚–â—@¢–b†vFTFö÷'2†–B’ç6öÖR†vBÓâ$ôôÕ5¶vBçFõÒbb$ôôÕ5¶vBçFõÒæ6fR’¢gG‡B‚~(Š’rÂ&2ç‚²&2çrÒÂ&2ç’²&2æ‚ÒÂ2Âr6Ffc&fbr“°¢Ð¢–b„Ôô$õ55$ôôÕ¶–EÒ’°¢6öç7BFöæRÒrç6fRæfÆw5²v&÷72r²Ôô$õ55$ôôÕ¶–EÕÓ°¢gG‡B†FöæRò~)É2r¢~)ŠrÂ&2ç‚²&2çrÒÂ&2ç’²Â"ÂFöæRòr3vFS†r¢r6fcfvr“°¢Ð¢–b†–BÓÓÒrç&ööÔ–BbbÆ–W"’°¢6öç7B&VÇ‚Ò×‚²‡Æ–W"ç‚ò…$ôôÕ5¶–EÒçr¢D”ÄR’’¢×s°¢6öç7B&VÇ’Ò×’²‡Æ–W"ç’ò…$ôôÕ5¶–EÒæ‚¢D”ÄR’’¢Öƒ°¢òò”õR$R„U$RÂäB•B4ääõB$RÔ•54TB†÷væW"Â##bÓÓc¢&f–æB¢òò&WGFW"–æF–6F÷"öâF†RÖFò6†÷rv†W&R’Òâ’vÒ6öægW6VBâ’†fRæð¢òò–FVv†W&R’Ò&–v‡Bæ÷r"’â—Bv22ãR‚F÷BæBv†—FR&÷‚&÷Væ@¢òòF†R&ööÒâ—B—2†W"÷vâ†VBæ÷r(	BF†R†VÆÖWBæB—G2GvòV"f–ç2(	@¢òò†VÆBBöæR6—¦Röâ67&VVâ†÷vWfW"f"F†R6†'B—2¦ööÖVBÂ–ç6–FR¢òò&–ærF†B&VG2÷WGv&BÂVæFW"6†Wg&öâæBF†Rv÷&G2à¢6öç7B²ÒòÖf–Wrç¢ÂGBÒW&f÷&Öæ6Rææ÷r‚’òÂ&VBÒ‡GB¢ã’’R°¢2ç6fR‚“²2çG&ç6ÆFR‡&VÇ‚Â&VÇ’Òb¢²“²2ç66ÆR†²Â²“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã#3bÃ#SRÂr²ƒã’¢ƒÒ&VB’’çFôf—†VBƒ2’²r’s²2æÆ–æUv–GF‚Ò"ãS°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÂ"²&VB¢#bÂÂr“²2ç7G&ö¶R‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã#3bÃ#SRÃã’’s²2æÆ–æUv–GF‚Ò#²2æ&Vv–åF‚‚“²2æ&2ƒÂÂBÂÂr“²2ç7G&ö¶R‚“°¢2æf–ÆÅ7G–ÆRÒr6cFc†f2s°¢2æ&Vv–åF‚‚“²2æÖ÷fUFò‚Ó‚ÂÓR“²2æÆ–æUFò‚ÓrÂÓ2“²2æÆ–æUFò‚Ó"ÂÓ‚“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æÖ÷fUFòƒ‚ÂÓR“²2æÆ–æUFòƒrÂÓ2“²2æÆ–æUFòƒ"ÂÓ‚“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2æ&Vv–åF‚‚“²2æ&2ƒÂÂ‚ãRÂÂr“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr33c#s²'"†2ÂÓbÂÓ2Â"ÂbãRÂ2“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr3Vfcfbs²2æf–ÆÅ&V7B‚ÓBÂÓÂ"ãBÂ"ãb“²2æf–ÆÅ&V7BƒãbÂÓÂ"ãBÂ"ãb“°¢6öç7B&ö"ÒÖF‚ç6–â‡GB¢B’¢#°¢2æf–ÆÅ7G–ÆRÒr3vFS†fbs²2æ&Vv–åF‚‚“²2æÖ÷fUFò‚ÓbÂÓ#B²&ö"“²2æÆ–æUFòƒbÂÓ#B²&ö"“²2æÆ–æUFòƒÂÓr²&ö"“²2æ6Æ÷6UF‚‚“²2æf–ÆÂ‚“°¢2ç&W7F÷&R‚“°¢gG‡B‡B‚vÖö†W&Rr’Â&VÇ‚Â&VÇ’ÒC"¢²ÂÖF‚æÖ‚ƒ‚Â"¢²’Âr6&fcFfbrÂv6VçFW"rÂr3br“°¢Ð¢Ð¢òòt„U$R4„R•2„TDTC¢F†RW'&æBw2&ööÒvV'2vöÆBÖ&²Âf—6—FVB÷"æ÷B(	@¢òòF†R6ÖR&ööÒF†Rö–çFW"–âF†Rv÷&ÆB—2ÆVF–ær†W"Fò‡tvöÅ&ööÒ¢–b‡G—Vöb&öw&W74vöÂÓÓÒvgVæ7F–öârbbG—VöbtvöÅ&ööÒÓÓÒvgVæ7F–öâr’°¢ÆWBv–BÒçVÆÃ²G'’²6öç7Bv²Ò&öw&W74vöÂ„rç6fRæfÆw2“²v–BÒv²òtvöÅ&ööÒ†v²Ârç6fRæfÆw2’¢çVÆÃ²Ò6F6‚†R’·Ð¢–b†v–BbbÔõ5¶v–EÒ’°¢6öç7B&2Ò&V7Df÷"†v–B’Â²ÒòÖf–Wrç¢ÂGBÒW&f÷&Öæ6Rææ÷r‚’òÂw‚Ò&2ç‚²&2çrò"Âw’Ò&2ç’²&2æ‚ò#°¢2ç6fR‚“²2çG&ç6ÆFR†w‚Âw’“²2ç66ÆR†²Â²“²2ç&÷FFR„ÖF‚å’òB“°¢6öç7BRÒãcR²ã3R¢ÖF‚ç6–â‡GB¢2ã"“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#RÃbÂr²RçFôf—†VBƒ2’²r’s²2æÆ–æUv–GF‚Ò"ãS²2ç7G&ö¶U&V7B‚Ó’ÂÓ’Â‚Â‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#RÃbÂr²ƒã3R²ã2¢R’çFôf—†VBƒ2’²r’s²2æf–ÆÅ&V7B‚ÓRÂÓRÂÂ“°¢2ç&W7F÷&R‚“°¢–b†v–BÓÒrç&ööÔ–B’gG‡B‡B‚vÖövöÂr’Âw‚Âw’²#B¢²ÂÖF‚æÖ‚ƒ‚Â¢²’Âr6ffS–‚rÂv6VçFW"rÂr3br“°¢Ð¢Ð¢2ç&W7F÷&R‚“°¢òò¦ööÒ&VF÷WBæBF†R6öçG&öÇ2Â–â67&VVâ76R&÷fRF†R6†'@¢6öç7B'Fç2ÒÖ'WGFöç2‚“°¢f÷"†6öç7B"öb'Fç2’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒÃ‚Ã#bÃãƒR’s°¢'"†2Â"ç‚Ò"ç"Â"ç’Ò"ç"Â"ç"¢"Â"ç"¢"Â‚“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#Ã##Ã#SRÃãR’s²2æÆ–æUv–GF‚ÒãS°¢'"†2Â"ç‚Ò"ç"Â"ç’Ò"ç"Â"ç"¢"Â"ç"¢"Â‚“²2ç7G&ö¶R‚“°¢gG‡B†"æ–6öâÂ"ç‚Â"ç’Â"æ–6öâæÆVæwF‚âò"¢’Âr66fS†fbrÂv6VçFW"r“°¢Ð¢gG‡B„ÖF‚ç&÷VæB†Öf–Wrç¢¢’²rRrÂ“Â“bÂ"Âr3vC“6‚rÂv6VçFW"r“°¢gG‡B‚~)xâr²B‚vÖö†W&Rr’²r)xrr²B‚vÖövöÂr’²r)xbr²B‚w&W7Br’ç&WÆ6R‚õâ„WÅÇ´”åEÇÒ’(	BòÂrr’²r)Šr²B‚vÖö&÷72r’²r)©’r²B‚vÖ÷6†÷r’²r(Š’r²B‚vÖö6fRr’ÂCƒÂS"Â2Âr3vC“6‚r“°¢gG‡B‡B‚vÖö7FÂr’ÂCƒÂS#"Â"Âr3VcsCƒ‚r“°§Ð¢òòF†RF‡&VRöâ×67&VVâ6öçG&öÇ2Â6†&VB'’F†RÖ÷W6RæBF†RF÷V6‚Æ–W ¦gVæ7F–öâÖ'WGFöç2‚’°¢&WGW&â°¢²6öFS¢u¤”ârÂƒ¢“Â“¢3Â#¢’Â–6öã¢~ûÈ²rÒÀ¢²6öFS¢u¤õUBrÂƒ¢“Â“¢sbÂ#¢’Â–6öã¢~ûÈÒrÒÀ¢²6öFS¢u¤d•BrÂƒ¢“Â“¢##"Â#¢’Â–6öã¢~*J"rÒÀ¢²6öFS¢u¤ÔRrÂƒ¢“Â“¢#c‚Â#¢’Â–6öã¢~)x’rÒÀ¢òòÇv—2&V6†&ÆR'’F‡VÖ#¢6†'B–÷R6ææ÷B6Æ÷6R—2G& ¢²6öFS¢u¤$4²rÂƒ¢CBÂ“¢3‚Â#¢’Â–6öã¢~)ÉRrÒÀ¢Ó°§Ð¢òòF÷"6Æ–6²öâöæRöbF†VÒÂ–â“cƒSC67&VVâ6ö÷&F–æFW0¦gVæ7F–öâÖF‡7‚Â7’’°¢f÷"†6öç7B"öbÖ'WGFöç2‚’’°¢–b„ÖF‚æ'2‡7‚Ò"ç‚’ÃÒ"ç"²‚bbÖF‚æ'2‡7’Ò"ç’’ÃÒ"ç"²‚’°¢–b†"æ6öFRÓÓÒu¤”âr’Ö¦ööÔBƒCƒÂ#“"Âã2“°¢VÇ6R–b†"æ6öFRÓÓÒu¤õUBr’Ö¦ööÔBƒCƒÂ#“"Âòã2“°¢VÇ6R–b†"æ6öFRÓÓÒu¤d•Br’Öf—B‚“°¢VÇ6R–b†"æ6öFRÓÓÒu¤ÔRr’²Öf–Wrç¢Òãc²Ö6VçFW$öå&ööÒ„rç&ööÔ–B“²Ð¢VÇ6R²rç7FFRÒuÄ’s²Öf–Wrç&VG’ÒfÇ6S²Ð¢–b‡G—Vöb6g‚ÓÓÒvgVæ7F–öâr’6g‚‚wV’r“°¢&WGW&âG'VS°¢Ð¢Ð¢&WGW&âfÇ6S°§Ð¦gVæ7F–öâG&t7&W7B‚’°¢–b‚—4†W&ò‚’’&WGW&âG&tvV"‚“°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃrÃ"ÃãƒR’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B‡B‚v7&W7E÷F—FÆRr’ÂCƒÂSÂ#‚Âr6VVc6frÂv6VçFW"rÂÄôDõUEô4ôÂæ7&W7B“°¢6öç7BW6VBÒrç6fRæWV—ç&VGV6R‚‡2Â‚’Óâ2²5$U5E5·…ÒÂ“°¢òò6ö6¶WG2(	BF†R7&W7Bw2÷vâF–ÖöæB†§2öÆöF÷WBæ§2“¢6VFVBöæW2f–ÆÆVBÀ¢òòF†Rg&VRv–GF‚öbF†R÷'BF6†V@¢f÷"†ÆWB’Ò²’ÂVfe6Æ÷G2‚“²’²²’°¢6öç7B‚ÒCƒÒ†Vfe6Æ÷G2‚’Ò’¢B²’¢#ƒ°¢G&tÆöF÷WDg&ÖR†2Âv7&W7BrÂ‚Â“"ÂÂ’ÂW6VBòvf–ÆÆVBr¢vV×G’r“°¢Ð¢gG‡B‡B‚v7&W7E÷6Æ÷G2r’²rr²W6VB²ròr²Vfe6Æ÷G2‚’ÂCƒÂ#BÂBÂr3†&#Rr“°¢6öç7BÆ—7BÒrç6fRæ7&W7G3°¢–b‚Æ—7BæÆVæwF‚’°¢òòâV×G’67&VVâ—2v†W&RF†RVW7F–öâvWG26¶VBÂ6ò—B—2v†W&RF†P¢òòç7vW"Æ—fW3¢v†B7&W7B—2ÂæBv†W&RF†R6VÇ2&P¢w&FW‡B‡B‚v7&W7EöÆ÷&Rr’ÂcCÂR’æf÷$V6‚‚†ÆâÂ’’ÓâgG‡B†ÆâÂCƒÂ#²’¢#"ÂRÂr3–f#†3‚r’“°¢w&FW‡B‡B‚v7&W7EöæöæRr’ÂcCÂR’æf÷$V6‚‚†ÆâÂ’’ÓâgG‡B†ÆâÂCƒÂ33²’¢#"ÂRÂr3vC“6‚r’“°¢&WGW&ã°¢Ð¢òòââææBöæRÆ–æRöb—B7F—2VæFW"F†R÷'Bf÷"F†RÆ–W'2v†ò6¶—VBF†R6&@¢gG‡B‡B‚v7&W7E÷÷'Br’ÂCƒÂCbÂ"Âr3VcsCƒ‚r“°¢Æ—7Bæf÷$V6‚‚†–BÂ’’Óâ°¢6öç7B6VÂÒ’ÓÓÒræ7&W7D–G‚ÂWÒrç6fRæWV—æ–æFW„öb†–B’ãÒ°¢6öç7B’Òs²’¢CÂ"ÒÄärÓÓÒv"s°¢–b‡6VÂ’²2æf–ÆÅ7G–ÆRÒÆöF÷WE$t$‚v7&W7BrÂã"“²'"†2ÂƒÂ’ÒrÂC3Â3BÂ‚“²2æf–ÆÂ‚“²Ð¢òòF†RF–ÖöæB&WÆ6W2F†R)x‚þ)xrvÇ—‚F†BW6VBFò6’6VFVB÷Vç6VFVC ¢òòF†R6ÖRGvò7FFW2Âæ÷r–âF†R7&W7Bw2g&ÖRæB‡VP¢G&tÆöF÷WDg&ÖR†2Âv7&W7BrÂ"òS“"¢“‚Â’ÂÂWòvf–ÆÆVBr¢vV×G’r“°¢gG‡B‡B‚v5òr²–B’Â"òSs"¢#‚Â’Â‚ÂWòr6VVc6fr¢6VÂòr6VVc6fr¢r3†&#RrÂ"òw&–v‡Br¢vÆVgBr“°¢gG‡B‚~)j¢rç&WVB„5$U5E5¶–EÒ’Â"ò#¢SsÂ’ÂBÂr6ffCsfrÂ"òvÆVgBr¢w&–v‡Br“°¢Ò“°¢6öç7B7W"ÒÆ—7E´ræ7&W7D–G…Ó°¢òòF†RæVÂw&WrFò†öÆBF†R6VÂw2f–v‡F–ær7G–ÆR„3’æBÂv†Vâ—B—0¢òòv÷&âÂv†WF†W"—B—2F†RöæR6WGF–ær†W"7G–ÆP¢6öç7Bæ÷FRÒ7&W7E7G–ÆTæ÷FR†7W"“°¢6öç7B&öG’Òw&7&W7B†7&W7D6&EFW‡B†7W"’Â#CÂB’ç6Æ–6RƒÂæ÷FRòr¢‚“°¢F–ÕæVÂƒc3ÂcÂ#ƒÂÖF‚æÖ‚ƒCÂs"²&öG’æÆVæwF‚¢’²†æ÷FRò#"¢’’“°¢gG‡B‡B‚v5òr²7W"’ÂssÂ“ÂrÂr6VVc6fr“°¢&öG’æf÷$V6‚‚†ÆâÂ’’ÓâgG‡B†ÆâÂssÂ#b²’¢’ÂBÂr3–f#†3‚r’“°¢–b†æ÷FR’gG‡B†æ÷FRÂssÂ#b²&öG’æÆVæwF‚¢’²BÂ2Âr6VVc6fr“°¢gG‡B‡B‚v7&W7Eö†–çBr’ÂCƒÂS"Â2Âr3vC“6‚r“°§Ð¦gVæ7F–öâ6†÷v‡”Æ–æR‡²’°¢–b‚²’&WGW&âB‚w6†÷÷v‡•öæöæRr“°¢6öç7BæÒÒ²æ—BçG—RÓÓÒv7&W7BròB‚v5òr²²æ—Bæ–B’¢²æ—BçG—RÓÓÒvÇ&–FRròB‚wµöåöÇ&–FRr¢¢²æ—BçG—RÓÓÒw6·Wrbb6†÷6´÷Vâ‚’bbDæW‡E&F6†WB‚’òB‚wµöåòr²DæW‡E&F6†WB‚’æ–B’¢B‚w5òr²²æ—Bæ–B“°¢&WGW&âB‡²çv‡’’ç&WÆ6R‚w¶—FV×ÒrÂæÒ’ç&WÆ6R‚w¶çÒrÂ7G&–ær‡²ææVVBÇÂ’“°§Ð¢òòF†RVW7F–öâ6&Bw2Gvò'WGFöç2Â–â“cƒSC(	BF†RF÷V6‚Æ–W"F2F†W6P¦gVæ7F–öâ6†÷6´'WGFöç2‚’²&WGW&â·²“¢Âƒ¢3Â“¢3‚Âs¢sÂƒ¢CbÂ¶W“¢w6†÷ö'&÷w6RrÒÂ²“¢Âƒ¢C“Â“¢3‚Âs¢sÂƒ¢CbÂ¶W“¢w6†÷öÆFW"rÕÓ²Ð¦gVæ7F–öâ6†÷6µF‡7‚Â7’’°¢–b‚rç6†÷6²’&WGW&âfÇ6S°¢f÷"†6öç7B"öb6†÷6´'WGFöç2‚’’–b‡7‚ãÒ"ç‚bb7‚ÃÒ"ç‚²"çrbb7’ãÒ"ç’bb7’ÃÒ"ç’²"æ‚’°¢6g‚‚wV’r“°¢–b†"æ’ÓÓÒ’²rç7FFRÒuÄ’s²rç6†÷6²ÒfÇ6S²ÒVÇ6R²rç6†÷6²ÒfÇ6S²rç6†÷wV&BÒã3S²rç6†÷&ÖVBÒfÇ6S²Ð¢&WGW&âG'VS°¢Ð¢&WGW&âG'VS²òòFç—v†W&RVÇ6RöâF†R6&B'W—2æ÷F†–æp§Ð¦gVæ7F–öâG&u6†÷‚’°¢2æf–ÆÅ7G–ÆRÒw&v&ƒBÃrÃ"ÃãƒR’s²2æf–ÆÅ&V7BƒÂÂ“cÂSC“°¢gG‡B„rç6†÷v†òÓÓÒwF6‚ròB‚vå÷F6‚r’¢B‚w6†÷÷F—FÆRr’ÂCƒÂSÂ#‚Âr6VVc6frÂv6VçFW"rÂr6ffCsfr“°¢6öç7B²Ò6†÷–6²‚“°¢–b„rç6†÷6²’°¢òòD„RTU5D”ôã¢v‡’—B÷VæVBÂæBv†WF†W"6†RvçG2—@¢2æf–ÆÅ7G–ÆRÒw&v&ƒ"Ã#Ã#‚Ãã“b’s²'"†2Â##ÂsÂS#Â##Â"“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒw&v&ƒ#SRÃ#RÃbÃãSR’s²2æÆ–æUv–GF‚ÒãS²'"†2Â##ÂsÂS#Â##Â"“²2ç7G&ö¶R‚“°¢gG‡B‡B‚våòr²„rç6†÷v†òÓÓÒwF6‚ròwF6‚r¢w&F6†WBr’’ÂCƒÂ“‚ÂRÂr6ffCsfrÂv6VçFW"r“°¢w&FW‡B‡6†÷v‡”Æ–æR‡²’ÂCcÂb’ç6Æ–6RƒÂ2’æf÷$V6‚‚†ÆâÂ’’ÓâgG‡B†ÆâÂCƒÂ#3"²’¢#"ÂbÂr6VVc6frÂv6VçFW"rÂçVÆÂÂscr’“°¢f÷"†6öç7B"öb6†÷6´'WGFöç2‚’’°¢6öç7BöâÒ"æ’ÓÓÒ„rç6†÷6´–G‚Â“°¢2æf–ÆÅ7G–ÆRÒöâòw&v&ƒ#SRÃ#RÃbÃãb’r¢w&v&ƒ#SRÃ#SRÃ#SRÃãB’s²'"†2Â"ç‚Â"ç’Â"çrÂ"æ‚Â’“²2æf–ÆÂ‚“°¢2ç7G&ö¶U7G–ÆRÒöâòr6ffCsfr¢w&v&ƒcÃƒÃ#ÃãB’s²2æÆ–æUv–GF‚Òöâò"¢²'"†2Â"ç‚Â"ç’Â"çrÂ"æ‚Â’“²2ç7G&ö¶R‚“°¢gG‡B‡B†"æ¶W’’Â"ç‚²"çrò"Â"ç’²"æ‚ò"²ÂbÂöâòr6ffc&6br¢r3–#3"rÂv6VçFW"r“°¢Ð¢&WGW&ã°¢Ð¢gG‡B‚~*Ê"r²rç6fRç67&ÂCƒÂƒÂrÂr6ffCsfr“°¢gG‡B‡6†÷v‡”Æ–æR‡²’ÂCƒÂBÂ2Âr66fSVRrÂv6VçFW"rÂçVÆÂÂscr“°¢6†÷Æ—7B‚’æf÷$V6‚‚†—BÂ’’Óâ°¢6öç7B6VÂÒ’ÓÓÒrç6†÷–G‚Â6öÆBÒ6†÷6öÆB†—B“°¢6öç7B’Ò4„õõ$õrç“²’¢4„õõ$õrç7FW°¢–b‡²bb²æ—BÓÓÒ—B’°¢òò$D4„UBu2”4³¢vöÆB&"F÷vâF†R&÷rw2VFvRæB—G2FrÂ6–B–âv÷&G0¢2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#RÃbÃã’s²'"†2ÂcÂ’ÒrÂcCÂ4„õõ$õræ‚Â‚“²2æf–ÆÂ‚“°¢2æf–ÆÅ7G–ÆRÒr6ffCsfs²2æf–ÆÅ&V7B„ÄärÓÓÒv"ròs“b¢cÂ’ÒrÂBÂ4„õõ$õræ‚“°¢gG‡B‚~)xbr²B‚w6†÷÷–6²r’ÂCƒÂ’ÒÂÂr6ffCsfrÂv6VçFW"rÂçVÆÂÂssr“°¢Ð¢–b‡6VÂ’²2æf–ÆÅ7G–ÆRÒw&v&ƒ#SRÃ#RÃbÃã‚’s²'"†2ÂcÂ’ÒrÂcCÂ4„õõ$õræ‚Â‚“²2æf–ÆÂ‚“²Ð¢ÆWBæÖRÒ—BçG—RÓÓÒv7&W7BròB‚v5òr²—Bæ–B’¢B‚w5òr²—Bæ–B“°¢ÆWBFW62Ò—BçG—RÓÓÒv7&W7BròB‚v5òr²—Bæ–B²vBr’¢B‚w5òr²—Bæ–B²vBr“°¢òò6VÂF†B6†ævW2†÷r6†Rf–v‡G2æÖW2—G27G–ÆRöâF†R6†VÆb„3¢–b†—BçG—RÓÓÒv7&W7Brbb5$U5EôED4µ¶—Bæ–EÒ’FW62³Òr+rr²B‚v6e÷7G–ÆRr’²s¢r²B‚v6g5òr²—Bæ–B“°¢òòD„R4²•2äõB$Td”ÄÂâVçF–Â—B—2&÷Vv‡BF†Rf—'7B&÷r—2F†RföÇ@¢òò6²(	BW&ÖæVçBÂÖ&¶VBÂæBF†RöæÇ’F†–æröâF†RÆ—7B6†R6â'W“°¢òògFW"—BÂF†R6ÖR&÷r—2F†R&Vf–ÆÂ—BÇv—2v2†§2ö÷Væ–æræ§2’à¢ÆWB&÷rÒG—Vöb÷6†÷&÷rÓÓÒvgVæ7F–öârò÷6†÷&÷r†—BÂ’Â6VÂ’¢çVÆÃ°¢–b‡&÷r’²æÖRÒ&÷rææÖS²FW62Ò&÷ræFW63²Ð¢–b†—BçG—RÓÓÒv6÷&Rrbb6öÆBbb6†÷6÷&T÷Vâ‚’’²&÷rÒö&¦V7Bæ76–vâ‡·ÒÂ&÷rÇÂ·ÒÂ²Æö6¶VC¢G'VRÒ“²FW62ÒB‚w5ö6÷&U÷v—Br“²Ð¢–b†—BçG—RÓÓÒwföÆÆW’rbb6öÆBbb6†÷föÆÆW”÷Vâ‚’’²&÷rÒö&¦V7Bæ76–vâ‡·ÒÂ&÷rÇÂ·ÒÂ²Æö6¶VC¢G'VRÒ“²FW62ÒB‚w5÷föÆÆW•÷v—Br“²Ð¢–b†—BçG—RÓÓÒw6·Wrbb6öÆBbb6†÷6´÷Vâ‚’’²&÷rÒö&¦V7Bæ76–vâ‡·ÒÂ&÷rÇÂ·ÒÂ²Æö6¶VC¢G'VRÒ“²FW62ÒB‚w5÷6·W÷v—Br“²Ð¢òòD„R4²ÄDDU"w2&÷rvV'2F†R'Vær—B6VÆÇ2æ÷r†§2÷6·G&VRæ§2¢VÇ6R–b†—BçG—RÓÓÒw6·Wrbb6öÆBbbDæW‡E&F6†WB‚’’²æÖRÒB‚wµöåòr²DæW‡E&F6†WB‚’æ–B“²FW62ÒB‚wµöåòr²DæW‡E&F6†WB‚’æ–B²vBr“²Ð¢–b†—BçG—RÓÓÒvÇ&–FRr’²æÖRÒB‚wµöåöÇ&–FRr“²FW62ÒB‚wµöåöÇ&–FVBr“²–b‚6öÆBbbE&–FT÷Vâ‚’’²&÷rÒö&¦V7Bæ76–vâ‡·ÒÂ&÷rÇÂ·ÒÂ²Æö6¶VC¢G'VRÒ“²FW62ÒD†&æW72‚’òB‚wµöf—'7Br’ç&WÆ6R‚rW2rÂB‚wµöåöÆ6ÆÂr’’¢B‚wµö†&æW72r“²ÒÐ¢6öç7B6öÂÒ&÷rbb&÷ræÆö6¶VBòr3Scc#fRr¢6öÆBòr3Vfs‚r¢6VÂòr6VVc6fr¢r3–#3"s°¢òòt„”4‚5•5DTÒ•2D„•2Ä”äSò7&W7B(	BæBF†R÷'Bv–GF‚7&W7B6—G0¢òò–â(	BvV'2F†R7&W7Bw2F–ÖöæB†§2öÆöF÷WBæ§2“¢F6†VBv†–ÆR—B—2öà¢òòF†R6†VÆbÂf–ÆÆVBöæ6R—B—2†W'2âF†R6VÆÂæBF†R6÷&R&RæV—F†W ¢òòæB¶VW&&RÆ–æS²WfW'’æÖRÖ÷fW2÷fW"6òF†R6öÇVÖâ7F—2öæRà¢6öç7B"ÒÄärÓÓÒv"rÂÆòÒÆöF÷WD¶–æDöb†—BçG—RÂ—Bæ–B“°¢–b†Æò’G&tÆöF÷WDg&ÖR†2ÂÆòÂ"òssB¢ƒbÂ’Â2Â&÷rbb&÷ræÆö6¶VBòvÆö6¶VBr¢6öÆBòvf–ÆÆVBr¢vV×G’r“°¢gG‡B†æÖRÂ"òsS"¢#‚Â’ÒbÂrÂ6öÂÂ"òw&–v‡Br¢vÆVgBr“°¢gG‡B†FW62Â"òsS"¢#‚Â’²2Â"Â6öÆBòr3CcSCVbr¢r3vC“6‚rÂ"òw&–v‡Br¢vÆVgBrÂçVÆÂÂscr“°¢gG‡B‡6öÆBòB‚w6öÆBr’¢~*Ê"r²ÖF‚æfÆö÷"†—Bæ6÷7B¢‡&VÆ–4†2‚v6ö–âr’òã’¢’’ÂÄärÓÓÒv"ròƒ¢sƒÂ’ÂbÂ6öÆBòr3Vfs‚r¢r6ffCsfrÂÄärÓÓÒv"ròvÆVgBr¢w&–v‡Br“°¢Ò“°¢gG‡B‡B‚w6†÷ö†–çBr’ÂCƒÂS"Â2Âr3vC“6‚r“°§Ð ¢òòÒÒÒÒÒÒÒÒÒÒ&ö÷BÒÒÒÒÒÒÒÒÒÐ¢òòG&÷ç’&RÖÖW&vR6–ævÆR×6Æ÷B6fR6òâöÆBÆ—F‡&÷Vv‚6âæWfW"&W7W&f6P§G'’²Æö6Å7F÷&vRç&VÖ÷fT—FVÒ…4dUô´U’“²Ò6F6‚†R’·Ð¢òòVævÆ—6‚—2Çv—2F†RFVfVÇB÷7FæF&B7F'C²F†R–6¶W"—2&V6†&ÆRç¢òòF–ÖRg&öÒF†RÖVçRw2$ÆæwVvR"&÷r†æòf÷&6VBf÷&V–vâÖÆæwVvR7F'B’à¦ÆöDÖWF‚“°¢òò4²dõ"ôäRE$4²Âôä4Râ7F'F–ærF†RF—FÆRF†VÖRæB&WÆ6–ær—B¢òòÖ–ÆÆ—6V6öæBÆFW"ÆVgBGvò7G&V×2Æ—fRF‡&÷Vv‚F†R7&÷72ÖfFR(	BæBv†–ÆP¢òòF†RvR—27F–ÆÂ6–ÆVçBæV—F†W"†27F'FVBÂ6òF†RFF†Bf–æÆÇ¢òòVæÆö6·2VF–ò6÷VÆBv¶R&÷F‚æBÆ’F†VÒ÷fW"V6‚÷F†W"âöâf—'7@¢òò&ö÷BF†R÷Væ–ærw266÷&R—2F†RöæÇ’F†–ærç–öæR6†÷VÆB†V"à§6WD×W6–2‚wF—FÆRr“°¢òòD„Rd”ÄÒ$TÄôäu2DòäUrtÔRÂæ÷BFòF†RvRÆöBâ—BW6VBFòÆ’—G6VÆ`¢òòF†Rf—'7BF–ÖRF†RvRv2WfW"÷VæVBÂv†–6‚WBGvòÖÖ–çWFR&öÆöwVR–à¢òòg&öçBöb6öÖV&öG’v†ò†Bæ÷B–WBFV6–FVBFòÆ’(	BæBF†VâæWfW"v–âÀ¢òòv†–6‚ÖVçBF†RW'6öâv†òÖFR—BÆÖ÷7BæWfW"6r—Bâ—Bæ÷r7F'G2v†Và¢òòæWrvÖR—2&W76VBÂæBF†Rd•%5B4„õB—2fWF6†VB†W&RÂV–WFÇ’Âv†–ÆRF†P¢òòÖVçR—2öâ67&VVâÂ6òF†B&W727F'G2f–ÆÒF†B—2Ç&VG’–âÖVÖ÷'’à¢òð¢òòöæR6†÷BæBæ÷BV–v‡C¢Æ–W"v†ò&W76W26öçF–çVRæWfW"vF6†W2F†P¢òò÷Væ–ærÂæBV–v‡B6†÷G2—2BãBÔ"öbvV&Òƒ2ãÔ"öb×BÂv†–6‚—2v†@¢òò”õ2F¶W2’7VçBöâF†V—"&V†Æb&Vf÷&RF†W’†fR6†÷6Vâç—F†–ærâF†R&W7@¢òòöbF†R&VVÂ'&—fW2Gvò†VBöbF†R6†÷Böâ67&VVâ(	B6VRf–ÆÔ†VB‚’à¢òð¢òòââææBöæÇ’f÷"6öÖV&öG’v†ò†2æò6fRâ&WGW&æ–ærÆ–W"w2æW‡B&W72—0¢òò6öçF–çVRÂæBF†R÷Væ–ær—2F†RöæRF†–æröâF†—2ÖVçRF†W’†fRÇ&VG¢òò6VVââ–bF†W’Fò7F'BæWrvÖRF†Rf–ÆÒ6–×Ç’v—G2–âF†RF&²f÷"¢òò&VB(	BWFFT7WBw2†öÆF†6R—2'V–ÇBf÷"W†7FÇ’F†BæBv–ÆÂ6—BF†W&P¢òòF–VçFÇ’f÷"WFòf÷W'FVVâ6V6öæG2à¦–b†vÖTÆö6²‚’ÓÒv†W&òrbbç•6fR‚’’°¢6WEF–ÖV÷WB‚‚’Óâ²G'’²f–ÆÔ†VB„”åE$õôd”ÄÒæÖ‡2Óâ5³Ò’Â“²Ò6F6‚†R’·ÒÒÂ““°§Ð¢òòââææBF†R'Bf÷"v†W&R6†R—2&÷WBFò&R7F'G2'&—f–æröâF†RF—FÆP¢òò67&VVâÂv†–6‚W6VBFòfWF6‚æ÷F†–ærBÆÂâ6VR&VÆöD&ö÷B‚’à§6WEF–ÖV÷WB‚‚’Óâ²G'’²–b‡G—Vöb&VÆöD&ö÷BÓÓÒvgVæ7F–öâr’&VÆöD&ö÷B‚“²Ò6F6‚†R’·ÒÒÂC“°¢òòÆöö²f÷"æWvW"'V–ÆBB&ö÷BÂæBv–âWfW'’fWrÖ–çWFW2v†–ÆR–FÆ–æp¤rçWFFU7F×Ò°§6WEF–ÖV÷WB†6†V6´f÷%WFFRÂ#S“°§6WD–çFW'fÂ†6†V6´f÷%WFFRÂ#C“°¦FDWfVçDÆ—7FVæW"‚wf—6–&–Æ—G–6†ævRrÂ‚’Óâ²–b‚Fö7VÖVçBæ†–FFVâ’6†V6´f÷%WFFR‚“²Ò“°¢òò–ç7FçB&WVBÆöG2²öffÆ–æS¢66†RÖf—'7B76WG2ÂæWGv÷&²Öf—'7B6öFP¦–b‚w6W'f–6Uv÷&¶W"r–âæf–vF÷"bbÆö6F–öâç&÷Fö6öÂÓÓÒv‡GG3¢r’°¢G'’²æf–vF÷"ç6W'f–6Uv÷&¶W"ç&Vv—7FW"‚w7ræ§3÷cÒr²Væ6öFUU$”6ö×öæVçB‡v–æF÷rä%T”ÄEô”BÇÂvFWbr’Â·WFFUf–66†S¢væöæRwÒ’æ6F6‚‚‚’Óâ·Ò“²Ò6F6‚†R’·Ð§Ð¦ÆWBÆ7EBÒ°¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òòD„Re$ÔR%TDtUBâF†R&6¶w&÷VæBw2æV"FWF‚ÆFR—2F†RöæR–V6Rö`¢òò66VæW'’–âF†RvÖRF†BvV²FWf–6R6ææ÷Bff÷&C¢—B—26V6öæ@¢òògVÆÂ×v–GF‚6ö×÷6—FRÂWfW'’g&ÖRÂW&VÇ’f÷"Æöö·2â6ò—B—2æ÷@¢òòVæ6öæF—F–öæÂâF†RÆö÷¶VW26Æ÷rfW&vRöb&VÂg&ÖRF–ÖRæBv—fW0¢òòF†RÆFRWv†VâF†RvÖR—2æ÷B†öÆF–ær6öÖf÷'F&ÆR&FRÂF¶–ær—B&6°¢òòv†Vâ—B&V6÷fW'2âæö&öG’—2WfW"6†÷vâ&WGF–W"&6¶w&÷VæBBF†R&–6Rö`¢òòv÷'6RÖfVVÆ–ærvÖRà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦ÆWBg&ÖT×2ÒbãrÂ&–6„$rÒG'VRÂ&–6„²ÒÂ&–6„†öÆBÒ°¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¢òò4ÄõrÔ4„”äRÕU5BäõB$T4ôÔR4ÄõrtÔRâF†RÆö÷6–×VÆFVBW†7FÇ’öæP¢òò7FWW"g&ÖRÂöbBÖ÷7BF†—'F–WF‚öb6V6öæB(	BæBF†B6V–Æ–ær—0¢òòæV6W76'’Â&V6W6R6–ævÆR‡VvR7FW†F"ÆVgB–âF†R&6¶w&÷VæBÂ7FÆÂ¢òòv÷VÆB6''’F†RÆ–W"7G&–v‡BF‡&÷Vv‚vÆÂâ'WB—BÇ6òÖVçBF†B¢òòÖ6†–æRG&v–ær#g&ÖW26V6öæBöæÇ’WfW"Gfæ6VB#F†—'F–WF‡2öb¢òò6V6öæBW"6V6öæC¢F†RVçF—&RvÖR&â–â6Æ÷rÖ÷F–öâÂæB—Bv2v÷'7@¢òòW†7FÇ’v†W&R—B‡W'G2Ö÷7BÂöâF†RvV¶W"FWf–6RâÖV7W&VB&Vf÷&RF†—2f—‚À¢òò6†R7&÷76VB&ööÒB33‚÷2&÷fR3g2Â#cRB#Bg2Â##B#g2æ@¢òòc2BR(	B†Æb7VVBà¢òð¢òòF†R7FW6—¦R—27F–ÆÂ6VBâv†B6†ævVB—2F†BÆöærg&ÖRæ÷r'Vç0¢òò4UdU$ÂöbF†÷6R7FW2–ç7FVBöböæRÂ6òvÆÂÖ6Æö6²7VVB—2F†R6ÖP¢òòv†FWfW"F†Rg&ÖR&FRâF†R6F6‚×W—2&÷VæFVC¢BÖ÷7BFVçF‚öb6V6öæ@¢òòöb6–×VÆF–öâW"g&ÖRÂ6òF"F†Bv2†–FFVâf÷"Ö–çWFR&W7VÖW2v†W&P¢òò—Bv2&F†W"F†âf7BÖf÷'v&F–ærF‡&÷Vv‚—BÂæBÖ6†–æRFöò6Æ÷rFð¢òòff÷&BF†R6F6‚×WFVw&FW2vVçFÇ’–ç7FVBöb7—&ÆÆ–ærà¢òòÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÒÐ¦6öç7B4”Õõ5DUÒò3²òòF†RÆ&vW7B7FW6öÆÆ—6–öâ6â&RG'W7FVBv—F€¦6öç7B4”ÕôÔ‚Òã²òòæBF†RÖ÷7B6–×VÆF–öâç’6–ævÆRg&ÖRÖ’Fð¦gVæ7F–öâÖ–äÆö÷‡F×2’°¢6öç7B&rÒ‡F×2ÒÆ7EB’ò°¢6öç7BGBÒÖF‚æÖ–â‡&rÂ4”Õõ5DU“°¢–b†Æ7EB’°¢g&ÖT×2³Ò„ÖF‚æÖ–â‡F×2ÒÆ7EBÂ’Òg&ÖT×2’¢ã3°¢òòD„RDT4•4”ôâ„2Dò„ôÄBâF†RW‡G&26÷7Bg&ÖW2ÂæBF†Rg&ÖR&FR—0¢òòv†BFV6–FW2v†WF†W"Fò'VâF†VÒ(	B6òFWf–6RæV"F†RF‡&W6†öÆBGW&ç0¢òòF†VÒöâÂ6Æ÷w2F÷vâÂGW&ç2F†VÒöfbÂ7VVG2WÂf÷&WfW"âV6‚FV6—6–öâ—0¢òòF†W&Vf÷&RÆö6¶VB–âf÷"fWr6V6öæG2&Vf÷&RF†RæW‡BöæR6â&RÖFRÀ¢òòv†–6‚—2v†B'&V·2F†RÆö÷¢Ö6†–æRF†B6ææ÷Bff÷&BF†VÒ6WGFÆW0¢òòöâöfbæB5D•2F†W&R–ç7FVBöb7G&ö&–ærà¢&–6„†öÆBÓÒGC°¢–b‡&–6„†öÆBÃÒ’°¢–b‡&–6„$rbbg&ÖT×2â#b’²&–6„$rÒfÇ6S²&–6„†öÆBÒC²Òòòã3†g3¢v—fR—BW ¢VÇ6R–b‚&–6„$rbbg&ÖT×2Â’’²&–6„$rÒG'VS²&–6„†öÆBÒC²ÒòòãS6g3¢F¶R—B&6°¢Ð¢òòæBF†Rf—6–&ÆR†ÆbfFW2&F†W"F†â7v—F6†W2(	Bf7Böfb6òF†R6÷7@¢òòÆVfW2V–6¶Ç’Â6Æ÷röâ6ò—BæWfW"Æöö·2Æ–¶RÆ–v‡B&V–ærfÆ–6¶V@¢6öç7BvçBÒ&–6„$rò¢°¢&–6„²³Ò‡vçBÒ&–6„²’¢ÖF‚æÖ–âƒÂGB¢‡vçBòãb¢b’“°¢–b‡&–6„²Âã"’&–6„²Ò°¢òòæBF†R6ö'6W"F–ÂÂv†–6‚Ö÷fW2&&VÇ’æBÖ÷fW2WfW'—F†–æp¢–b‡G—VöbVÅ7FWÓÓÒvgVæ7F–öâr’VÅ7FW†GBÂg&ÖT×2“°¢Ð¢Æ7EBÒF×3°¢–b‡G—VöböÆÄvÖWBÓÓÒvgVæ7F–öâr’öÆÄvÖWB‚“°¢òò'VÆRBöbF†RF÷V6‚&V6övæ—¦W"†§2÷F÷V6‚æ§2Â§2öÖö&–ÆR×ÆFf÷&Òæ§2“¢¢òòf–ævW"F†BÆæG2æB†öÆG27F–ÆÂVÖ—G2æòWfVçG2Â6òF†RÆöær&W72—0¢òòf÷VæBg&öÒF†Rg&ÖRÆö÷÷"æ÷BBÆÂà¢–b‡G—VöbDvW7GW&UWFFRÓÓÒvgVæ7F–öâr’DvW7GW&UWFFR‡F×2“°¢6öç7B'E&VG’ÒG—Vöb†W&ô'D&ö÷EF–6²ÓÒvgVæ7F–öârÇÂ†W&ô'D&ö÷EF–6²‚“°¢òòöæR7FWöâ†VÇF‡’g&ÖS²Gvò÷"F‡&VRv†VâF†RÖ6†–æR—27G'VvvÆ–æp¢ÆWB62ÒÖF‚æÖ–â‡&rÂ4”ÕôÔ‚’¢„rç7FFRÓÓÒuÄ’rò6T²‚’¢“°¢–b‚†62â’’62ÒGC°¢òòD„R4”ÕTÄDTB4Äô4²ÂT$Ä•4„TB(	BF†RF†—&BÖV7W&VÖVçB†öö²–âF†—2f–ÆRÀ¢òò&W6–FRræ'E&ö&RæBrçÆæU&ö&RÂæB—BW†—7G2f÷"F†R6ÖR&V6öâF†W¢òòFòâg&ÖRGfæ6W2Ö–â‡&rÂ4”ÕôÔ‚’‚6T²‚’6V6öæG2öbv÷&ÆBÂäõBF†P¢òòvÆÂÖ6Æö6²F–ÖR—BFöö²Â6òöâ'W7’Ö6†–æRF†Rv÷&ÆBfÆÇ2&V†–æBF†P¢òòvÆÂæBç’†&æW72vV–v‡F–ær'’&VÂVÆ6VB×2—26†&v–ærF†Rf–v‡Bf÷ ¢òòF–ÖR—BæWfW"v÷BâFW7G2ö&÷776Ræ6§2F–BW†7FÇ’F†BæB6'&–VB¢òòFö7VÖVçFVBfÆ¶Rf÷"—BâöæRFF—F–öâW"g&ÖRÂæò'&æ6‚ÂæòÆÆö6F–öâà¢rç6–Ô6Æö6²Ò„rç6–Ô6Æö6²ÇÂ’²63°¢v†–ÆR†62âRÓB’°¢6öç7B7BÒÖF‚æÖ–â†62Â4”Õõ5DU“°¢–b†'E&VG’ÇÂrç7FFRÓÒuÄ’r’WFFR‡7B“°¢òò†VÆB6öçG&öÇ27W'f—fRâ&W76VBVFvR&VÆöæw2FòöæR6–×VÆF–öâ7FWÀ¢òò–æ6ÇVF–ærg&ÖRF†B6F6†W2WGvò÷"F‡&VR‡—6–727FW2à¢f÷"†6öç7B¶W’–â¶W—5’¶W—5¶¶W•ÒÒ°¢62ÓÒ7C°¢Ð¢òòôäR$TdUD4‚4ÄõBU"e$ÔRÂ”âUdU%’5DDRâF†—2W6VBFòÆ—fR–ç6–FRF†P¢òòÄ’'&æ6‚öbWFFR‚’Âv†–6‚ÖVçBF†RF—FÆR67&VVâÂF†RÖÂ6†÷æ@¢òòF†Rv†öÆRGvòÖÖ–çWFR÷Væ–ærfWF6†VBæ÷F†–ærBÆÂ(	BF†RV–WFW7BÖöÖVçG0¢òò–âF†R6W76–öâvW&RF†RöæÇ’öæW2F†R&VfWF6†W"6B÷WBâ&VÆöD–FÆR‚¢òò÷vç2F†RFV6—6–öâæ÷rÂæB—B7F–ÆÂ&VgW6W2GW&–ærG&ç6—F–öâÂ&÷70¢òòf–v‡BÂæBf–ÆÒF†B—2æ÷BÆ––ær6ÆVæÇ’à¢–b‡G—Vöb&VÆöEF–6²ÓÓÒvgVæ7F–öâr’²G'’²&VÆöEF–6²‚“²Ò6F6‚†R’·ÒÐ¢òòââææBöæR6Æ–6Röb&¶–ærF†RæW‡B&ööÒw2fÆö÷"†VBöb†W"…D”ÄR44„R¢–b‡G—VöbF–ÆU&V&¶UF–6²ÓÓÒvgVæ7F–öâr’²G'’²F–ÆU&V&¶UF–6²‚“²Ò6F6‚†R’·ÒÐ¢òòF†R×W6–27FW2&6²v†–ÆRG&–Â—2÷Vã¢F†RG&–Âw2æ÷FW2&RF†P¢òò–çFW&f6RÂæBF†W’Æ÷6RFò7G&VÒBgVÆÂföÇVÖR†VF–òæ§2ÕU5ôET4²¢–b‡G—VöbÕU5ôET4²ÓÒwVæFVf–æVBr’ÕU5ôET4²Òrç7FFRÓÓÒuE$”Âròã2¢°¢G&r‡F×2“°¢–b„rçW&–f–6F–öå&WGW&ââ’²2æf–ÆÅ7G–ÆSÒw&v&ƒÃÃÂr´ÖF‚æÖ–âƒÄrçW&–f–6F–öå&WGW&âòãcR’²r’s²2æf–ÆÅ&V7BƒÃÃ“cÃSC“²Ð¢G&uF÷V6…T’‚“°¢6ÆV%‚“°¢–b‚Ö–äÆö÷æÆDvöæRbb'E&VG’’°¢Ö–äÆö÷æÆDvöæRÒG'VS°¢6öç7BÆBÒFö7VÖVçBævWDVÆVÖVçD'”–B‚v6&ÆöBr“°¢–b†ÆB’²ÆBç7G–ÆRæ÷6—G’Òss²6WEF–ÖV÷WB‚‚’Óâ²G'’²ÆBç&VÖ÷fR‚“²Ò6F6‚†R’·ÒÒÂS“²Ð¢Ð¢&WVW7Dæ–ÖF–öäg&ÖR†Ö–äÆö÷“°§Ð¢òò–æ—F–Â66†VGVÆ–ær—2–â&ö÷Bæ§2ÂgFW"ÆÂ&öGV7F–öâÖöGVÆW2†fRÆöFVBà