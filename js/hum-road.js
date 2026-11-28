// ===========================================================================
// THE HUMR'S ROAD (owner, 2026-11-28) — Kingdom 6, zone F. docs/HUM_BUILD.md
// is the contract, docs/INSECT_KINGDOMS.md the design.
//
// The first kingdom gave her the sword (Ratchet's forge, the raw marble); the
// second gave her the hide shell (Rivet's forge, MIREJAW's skin). The Hum gives
// her THE VENOM: VENOMSPIRE, the scorpion sage, leaves her its stinger, and
// WICK — the hive's old wax-chandler, sealed in his own cell before the smoke
// came — draws the venom out of it into her blade with three ROYAL NECTARS to
// carry it. The nectar lies in three vats about the hive (F4, the hidden jelly
// gallery F6, and SMOKER's halls GF1T), so the quest runs the whole kingdom.
//
//   wick       strike his wax cell open (a blow, or INTERACT) → wickWoke; he
//              tells her of the hive, the two seals, the smoke-keeper
//   nectar     a vat: INTERACT takes its nectar → nectar_v1/v2/v3
//   stinger    (js/hum-bosses.js, VENOMSPIRE purified) → flags.stinger
//   the forge  stinger + three nectars, brought to Wick → venomMade, venomOn
//   the note   SMOKER's fragment (carrierNote) charts the Hum's hidden rooms
//
// The stand-ins: Wick and the vats are drawn here in code until Higgsfield
// draws them (the owner, 2026-11-28); nothing else depends on how they look.
// ===========================================================================
const HUMR = { forge: null, toldT: 0 };
const HUM_NECTARS = ['v1', 'v2', 'v3'];
const HUM_HIDDEN = ['F6'];                     // what the Carrier Note charts

function humOn() { return !(typeof isHero === 'function' && isHero()); }
function humFlags() { return (G.save && G.save.flags) || {}; }
function humNectarCount(save) { const f = (save || G.save || {}).flags || {}; return HUM_NECTARS.filter(k => f['nectar_' + k]).length; }

// ---- per frame / per room -----------------------------------------------------
function humUpdate(dt) {
  if (typeof venomStep === 'function') venomStep(dt);
  humForgeStep(dt);
  if (HUMR.toldT > 0) HUMR.toldT -= dt;
  const f = humFlags();
  // the fragment's map: everything hidden in the Hum is charted once SMOKER's note is hers
  if (f.carrierNote && !f.carrierCharted && G.save) {
    G.save.charted = G.save.charted || {};
    for (const id of HUM_HIDDEN) if (typeof ROOMS !== 'undefined' && ROOMS[id]) G.save.charted[id] = 1;
    f.carrierCharted = 1; persist();
  }
}

// ---- Wick -----------------------------------------------------------------------
function humSay(lines, onEnd) {
  G.dialog = { name: t('n_wick'), lines: lines.map(k => t(k)), i: 0, npc: null, onEnd: onEnd || null, hum: 1 };
}
function humWake(s) {
  const f = humFlags();
  if (f.wickWoke) return false;
  f.wickWoke = 1; persist();
  if (typeof burst === 'function') burst(s.x + s.w / 2, s.y + s.h * 0.4, 18, '#e8c46a', 220, 0.5, 420, 2.6, false);
  if (typeof playBuf === 'function') playBuf('sw_clang', 0.32, 1.7);
  humSay(['hum_wick_wake1', 'hum_wick_wake2', 'hum_wick_wake3']);
  return true;
}
function humInteract(s) {
  if (!humOn() || !s) return false;
  const f = humFlags();
  if (s.type === 'nectar') return humTakeNectar(s);
  if (s.type !== 'wick') return false;
  if (!f.wickWoke) { humWake(s); return true; }
  if (f.venomMade) { humSay(['hum_wick_after']); return true; }
  const n = humNectarCount();
  if (f.stinger && n >= 3) { humSay(['hum_wick_forge'], () => humForge(s)); return true; }
  if (f.stinger) { humSay(['hum_wick_stinger', 'hum_wick_need']); return true; }
  if (n > 0) { humSay(['hum_wick_nectar']); return true; }
  humSay(['hum_wick_road', 'hum_wick_scorpion']);
  return true;
}
// a blow on his wax cell opens it as INTERACT does (the contract: "strike WICK's wax cell")
function humStrike(hb, swing) {
  if (!humOn() || !swing || swing.humHit || humFlags().wickWoke) return false;
  const s = (G.statics || []).find(q => q.type === 'wick' && aabb(hb, q));
  if (!s) return false;
  swing.humHit = true;
  return humWake(s);
}
function humNearLabel(s) {
  if (!humOn() || !s) return null;
  if (s.type === 'wick') return humFlags().wickWoke ? t('talk') : t('hum_cut_wax');
  if (s.type === 'nectar') return humFlags()['nectar_' + s.extra] ? null : t('hum_take');
  return null;
}

// ---- the royal nectar -------------------------------------------------------------
function humTakeNectar(s) {
  const f = humFlags(), k = 'nectar_' + s.extra;
  if (!HUM_NECTARS.includes(s.extra)) return false;
  if (f[k]) { if (HUMR.toldT <= 0) { G.toast(t('hum_vat_dry')); HUMR.toldT = 2; } return true; }
  f[k] = 1; persist();
  const n = humNectarCount();
  if (typeof burst === 'function') burst(s.x + s.w / 2, s.y + s.h * 0.3, 14, '#f2b13c', 160, 0.55, 300, 2.4, false);
  if (typeof sfx === 'function') sfx('pick');
  G.toast(t('hum_nectar') + '  ' + n + ' / 3');
  if (n === 1 && typeof showItem === 'function') showItem(t('hum_nectar'), t('hum_nectard'), null);
  return true;
}

// ---- THE VENOM FORGE: the sting goes in, the nectar carries it, the blade drinks it -----
function humForge(s) {
  const f = humFlags();
  f.stinger = 0; f.stingerUsed = 1;
  f.venomMade = 1; f.venomOn = 1;
  persist();
  HUMR.forge = { t: 0, n: 0, x: s.x + s.w / 2, y: s.y + s.h * 0.45 };
}
function humForgeStep(dt) {
  const F = HUMR.forge; if (!F) return;
  F.t += dt;
  // three drops into the blade, each heard, each a green burst; then the card
  while (F.n < 3 && F.t >= 0.15 + F.n * 0.32) {
    if (typeof fightVoice === 'function') fightVoice('venom');
    if (typeof burst === 'function') burst(player.x + player.w / 2, player.y + player.h * 0.4, 12, typeof VENOM !== 'undefined' ? VENOM.green : '#8fe04a', 200, 0.5, 260, 2.4, false);
    if (typeof cam !== 'undefined') cam.shake = Math.max(cam.shake, 2);
    F.n++;
  }
  if (F.t >= 1.2) { HUMR.forge = null; if (typeof showItem === 'function') showItem(t('hum_venom'), t('hum_venom_card'), null); }
}

// ---- the stand-ins, drawn in code (Higgsfield replaces them) -----------------------
function humDrawStatic(s) {
  if (!humOn() || !s) return false;
  if (s.type === 'wick') { humDrawWick(c, s); return true; }
  if (s.type === 'nectar') { humDrawVat(c, s); return true; }
  return false;
}
// WICK: a squat chandler-bot of brass and old wax, a dipping-rack on his back,
// a candle-stub for a head-lamp that is never lit (no light round a body)
function humDrawWick(c2, s) {
  const f = humFlags(), now = performance.now() / 1000;
  const cx = s.x + s.w / 2, foot = s.y + s.h, face = player && player.x + player.w / 2 > cx ? 1 : -1;
  const talking = G.dialog && G.dialog.hum, bob = Math.sin(now * (talking ? 7 : 2)) * (talking ? 1.4 : 0.7);
  c2.save();
  c2.translate(cx, foot);
  c2.scale(face, 1);
  // legs: two short brass pistons standing on the ground
  c2.fillStyle = '#5a4630';
  c2.fillRect(-12, -14, 7, 14); c2.fillRect(5, -14, 7, 14);
  c2.fillStyle = '#3b2e20';
  c2.beginPath(); c2.ellipse(-8.5, -1, 7, 2.6, 0, 0, Math.PI * 2); c2.ellipse(8.5, -1, 7, 2.6, 0, 0, Math.PI * 2); c2.fill();
  // body: a barrel of brass banded with wax drips
  const by = -14 + bob;
  const g = c2.createLinearGradient(-18, 0, 18, 0);
  g.addColorStop(0, '#6e5332'); g.addColorStop(0.45, '#b08a52'); g.addColorStop(1, '#5c4428');
  c2.fillStyle = g;
  c2.beginPath(); c2.moveTo(-17, by); c2.quadraticCurveTo(-20, by - 18, -15, by - 34); c2.lineTo(15, by - 34); c2.quadraticCurveTo(20, by - 18, 17, by); c2.closePath(); c2.fill();
  c2.fillStyle = '#e8d6a0';
  for (let i = 0; i < 5; i++) { const x = -13 + i * 6.5, l = 4 + ((i * 7) % 5); c2.beginPath(); c2.ellipse(x, by - 33 + l * 0.5, 2.2, l * 0.5 + 1, 0, 0, Math.PI * 2); c2.fill(); }
  // the dipping-rack on his back, candles hanging from it
  c2.strokeStyle = '#3f3122'; c2.lineWidth = 2;
  c2.beginPath(); c2.moveTo(-16, by - 30); c2.lineTo(-26, by - 44); c2.lineTo(-6, by - 44); c2.stroke();
  c2.fillStyle = '#efe3bd';
  for (const x of [-23, -17, -11]) c2.fillRect(x - 1.2, by - 43, 2.4, 9);
  // head: a domed lid, two lens-eyes, the unlit candle-stub
  c2.fillStyle = '#8c6c40';
  c2.beginPath(); c2.ellipse(2, by - 40, 12, 9, 0, Math.PI, 0); c2.fill();
  c2.fillRect(-10, by - 40, 24, 5);
  c2.fillStyle = '#1d1a14';
  c2.beginPath(); c2.arc(5, by - 41, 2.6, 0, Math.PI * 2); c2.arc(11, by - 41, 2.2, 0, Math.PI * 2); c2.fill();
  c2.fillStyle = f.wickWoke ? '#d9f2ff' : '#3a3a3a';
  c2.beginPath(); c2.arc(5.6, by - 41.6, 0.9, 0, Math.PI * 2); c2.arc(11.5, by - 41.6, 0.8, 0, Math.PI * 2); c2.fill();
  c2.fillStyle = '#f1e7c6'; c2.fillRect(0, by - 54, 5, 9);
  c2.fillStyle = '#2a2219'; c2.fillRect(2, by - 57, 1.2, 3);
  // an arm: a ladle while he waits, raised while he talks
  c2.strokeStyle = '#6e5332'; c2.lineWidth = 3;
  const ar = talking ? -0.9 + Math.sin(now * 6) * 0.25 : 0.35;
  c2.beginPath(); c2.moveTo(14, by - 24); c2.lineTo(14 + Math.cos(ar) * 14, by - 24 + Math.sin(ar) * 14); c2.stroke();
  c2.restore();
  // SEALED: a plug of old wax over the whole of him until she cuts it away
  if (!f.wickWoke) {
    c2.save();
    c2.fillStyle = 'rgba(214,176,92,0.9)';
    c2.beginPath();
    const r = s.w * 0.72, cy = foot - s.h * 0.55;
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 1.05; i ? c2.lineTo(x, y) : c2.moveTo(x, y); }
    c2.closePath(); c2.fill();
    c2.fillStyle = 'rgba(160,120,52,0.55)';
    c2.beginPath(); c2.ellipse(cx - 6, cy - 8, r * 0.35, r * 0.22, -0.4, 0, Math.PI * 2); c2.fill();
    c2.restore();
  }
}
// A ROYAL NECTAR VAT: a wax pot set into the ground, amber inside until taken
function humDrawVat(c2, s) {
  const f = humFlags(), full = !f['nectar_' + s.extra], now = performance.now() / 1000;
  const cx = s.x + s.w / 2, foot = s.y + s.h, w = s.w, h = s.h * 0.8;
  c2.save();
  const g = c2.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, '#8a6a34'); g.addColorStop(0.5, '#d2ab5e'); g.addColorStop(1, '#7a5c2c');
  c2.fillStyle = g;
  c2.beginPath();
  c2.moveTo(cx - w * 0.42, foot); c2.quadraticCurveTo(cx - w * 0.58, foot - h * 0.55, cx - w * 0.34, foot - h);
  c2.lineTo(cx + w * 0.34, foot - h); c2.quadraticCurveTo(cx + w * 0.58, foot - h * 0.55, cx + w * 0.42, foot); c2.closePath(); c2.fill();
  c2.fillStyle = '#5a4322';
  c2.beginPath(); c2.ellipse(cx, foot - h, w * 0.34, 4, 0, 0, Math.PI * 2); c2.fill();
  if (full) {
    c2.fillStyle = '#f2a628';
    c2.beginPath(); c2.ellipse(cx, foot - h + 0.8, w * 0.29, 2.8, 0, 0, Math.PI * 2); c2.fill();
    c2.fillStyle = '#ffd36b';
    const k = (now * 0.6 + (s.x % 7)) % 1;
    c2.globalAlpha = 1 - k;
    c2.beginPath(); c2.arc(cx - 4 + k * 3, foot - h - k * 6, 1.6, 0, Math.PI * 2); c2.fill();
  }
  c2.restore();
}

// the game's hooks (js/game.js doInteract / the near label / the statics' draw / the swing)
// are one line each there and call these; js/gear.js carries the venom's row

// ---- the words ------------------------------------------------------------------------
TEXT_LAYERS.push({
  robo: true,
  en: {
    n_wick: 'Wick',
    hum_cut_wax: 'Cut the wax',
    hum_take: 'Take',
    hum_wick_wake1: '...Air. Light. You cut me out of my own cell.',
    hum_wick_wake2: 'The smoke came and the whole hive went quiet. Its keeper is SMOKER.',
    hum_wick_wake3: 'Two hive-seals open his halls. WAXWARD guards one; the widow in the web halls holds the other.',
    hum_wick_road: 'Under the comb sleeps the old guardian, VENOMSPIRE. Its sting is the strongest thing in the Hum.',
    hum_wick_scorpion: 'Bring me its stinger, and three royal nectars from the hive\'s vats, and I will put its venom in your blade.',
    hum_wick_nectar: 'Royal nectar. Keep it. It carries what it touches. Find all three.',
    hum_wick_stinger: 'VENOMSPIRE\'s sting... still alive in it.',
    hum_wick_need: 'Three royal nectars to carry it. The channels, the jelly gallery, the smoke-keeper\'s halls.',
    hum_wick_forge: 'Hold out the blade. Sting, then nectar. Don\'t flinch.',
    hum_wick_after: 'It bites now. Every blow leaves a little of it behind.',
    hum_vat_dry: 'The vat is dry.',
    hum_nectar: 'Royal nectar',
    hum_nectard: 'A vat of the hive\'s royal nectar. Wick needs three.',
    hum_venom: 'Venom',
    hum_venomd: 'VENOMSPIRE\'s sting in your blade. Every sword blow poisons for 4 s; three blows stack. Claws carry none.',
    hum_venom_card: 'Your blade drips. Every blow poisons; poison keeps eating for 4 seconds, and blows stack it. Turn it off in Gear.',
  },
  ar: {
    n_wick: 'ويك',
    hum_cut_wax: 'اقطع الشمع',
    hum_take: 'خذ',
    hum_wick_wake1: '...هواء. ضوء. لقد قطعتِني من خليّتي.',
    hum_wick_wake2: 'جاء الدخان فسكتت الخليّة كلّها. حارسه اسمه SMOKER.',
    hum_wick_wake3: 'ختمان يفتحان قاعاته. WAXWARD يحرس أحدهما، والأرملة في قاعات الشِّباك تحمل الآخر.',
    hum_wick_road: 'تحت الشهد ينام الحارس القديم، VENOMSPIRE. لدغته أقوى ما في الخليّة.',
    hum_wick_scorpion: 'أحضري لي إبرته، وثلاثة رحيقات ملكية من أحواض الخليّة، وسأضع سمّه في نصلك.',
    hum_wick_nectar: 'رحيق ملكي. احتفظي به. إنه يحمل ما يلمسه. اعثري على الثلاثة.',
    hum_wick_stinger: 'إبرة VENOMSPIRE... ما زال السمّ حيًّا فيها.',
    hum_wick_need: 'ثلاثة رحيقات ملكية لتحمله. القنوات، ورواق الهلام، وقاعات حارس الدخان.',
    hum_wick_forge: 'مُدّي النصل. الإبرة أولًا ثم الرحيق. لا ترتجفي.',
    hum_wick_after: 'إنه يلدغ الآن. كل ضربة تترك شيئًا منه.',
    hum_vat_dry: 'الحوض جاف.',
    hum_nectar: 'رحيق ملكي',
    hum_nectard: 'حوض من رحيق الخليّة الملكي. ويك يحتاج ثلاثة.',
    hum_venom: 'السمّ',
    hum_venomd: 'لدغة VENOMSPIRE في نصلك. كل ضربة سيف تسمّم ٤ ثوانٍ؛ ثلاث ضربات تتراكم. المخالب لا تحمله.',
    hum_venom_card: 'نصلك يقطر. كل ضربة تسمّم، والسمّ يأكل ٤ ثوانٍ، والضربات تراكمه. أوقفيه من العتاد.',
  },
  tr: {
    n_wick: 'Wick',
    hum_cut_wax: 'Mumu kes',
    hum_take: 'Al',
    hum_wick_wake1: '...Hava. Işık. Beni kendi hücremden kestin.',
    hum_wick_wake2: 'Duman geldi ve bütün kovan sustu. Bekçisi SMOKER.',
    hum_wick_wake3: 'İki kovan mührü salonlarını açar. Birini WAXWARD korur; diğeri ağ salonlarındaki dul örümcekte.',
    hum_wick_road: 'Peteğin altında eski bekçi VENOMSPIRE uyur. İğnesi kovandaki en güçlü şeydir.',
    hum_wick_scorpion: 'Bana iğnesini ve kovanın teknelerinden üç kraliyet nektarı getir; zehrini kılıcına koyayım.',
    hum_wick_nectar: 'Kraliyet nektarı. Sakla. Dokunduğunu taşır. Üçünü de bul.',
    hum_wick_stinger: 'VENOMSPIRE\'ın iğnesi... zehir hâlâ canlı.',
    hum_wick_need: 'Taşımak için üç kraliyet nektarı. Kanallar, jöle galerisi, duman bekçisinin salonları.',
    hum_wick_forge: 'Kılıcı uzat. Önce iğne, sonra nektar. Kıpırdama.',
    hum_wick_after: 'Artık ısırıyor. Her darbe biraz zehir bırakır.',
    hum_vat_dry: 'Tekne kuru.',
    hum_nectar: 'Kraliyet nektarı',
    hum_nectard: 'Kovanın kraliyet nektarıyla dolu bir tekne. Wick\'in üç tane gerek.',
    hum_venom: 'Zehir',
    hum_venomd: 'VENOMSPIRE\'ın iğnesi kılıcında. Her kılıç darbesi 4 sn zehirler; üç darbe birikir. Pençeler taşımaz.',
    hum_venom_card: 'Kılıcın damlıyor. Her darbe zehirler; zehir 4 saniye yer ve darbeler biriktirir. Teçhizat\'tan kapat.',
  },
  zh: {
    n_wick: '烛芯',
    hum_cut_wax: '切开蜡封',
    hum_take: '拿取',
    hum_wick_wake1: '……空气。光。你把我从自己的蜡室里切了出来。',
    hum_wick_wake2: '烟来了，整个蜂巢都安静了。看守它的叫SMOKER。',
    hum_wick_wake3: '两枚蜂巢封印能打开他的大厅。WAXWARD守着一枚；网厅里的寡妇蛛握着另一枚。',
    hum_wick_road: '巢脾之下沉睡着古老的守护者，VENOMSPIRE。它的螫刺是蜂巢里最强的东西。',
    hum_wick_scorpion: '把它的螫刺带给我，再从蜂巢的蜜槽里取三份王浆蜜，我就把它的毒注入你的剑。',
    hum_wick_nectar: '王浆蜜。收好。它能承载所触之物。三份都要找到。',
    hum_wick_stinger: 'VENOMSPIRE的螫刺……毒还活着。',
    hum_wick_need: '要三份王浆蜜来承载它。水渠、王浆廊、SMOKER的大厅。',
    hum_wick_forge: '把剑伸出来。先螫刺，后蜜。别躲。',
    hum_wick_after: '它现在会咬了。每一击都留下一点毒。',
    hum_vat_dry: '蜜槽已空。',
    hum_nectar: '王浆蜜',
    hum_nectard: '一槽蜂巢的王浆蜜。烛芯需要三份。',
    hum_venom: '毒液',
    hum_venomd: 'VENOMSPIRE的螫刺在你剑上。每次剑击中毒4秒；三击叠加。爪子不带毒。',
    hum_venom_card: '你的剑在滴毒。每一击都会中毒，毒持续侵蚀4秒，连击可叠加。可在装备中关闭。',
  },
  ru: {
    n_wick: 'Фитиль',
    hum_cut_wax: 'Срезать воск',
    hum_take: 'Взять',
    hum_wick_wake1: '...Воздух. Свет. Ты вырезала меня из моей же ячейки.',
    hum_wick_wake2: 'Пришёл дым, и весь улей затих. Его хранитель — SMOKER.',
    hum_wick_wake3: 'Две печати улья открывают его залы. Одну стережёт WAXWARD, другую держит вдова в паучьих залах.',
    hum_wick_road: 'Под сотами спит древний страж, VENOMSPIRE. Его жало — самое сильное в улье.',
    hum_wick_scorpion: 'Принеси мне его жало и три царских нектара из чанов улья — и я вложу его яд в твой клинок.',
    hum_wick_nectar: 'Царский нектар. Береги. Он несёт то, чего касается. Найди все три.',
    hum_wick_stinger: 'Жало VENOMSPIRE... яд в нём ещё жив.',
    hum_wick_need: 'Три царских нектара, чтобы его нести. Каналы, галерея желе, залы хранителя дыма.',
    hum_wick_forge: 'Протяни клинок. Сначала жало, потом нектар. Не дёргайся.',
    hum_wick_after: 'Теперь он жалит. Каждый удар оставляет немного яда.',
    hum_vat_dry: 'Чан пуст.',
    hum_nectar: 'Царский нектар',
    hum_nectard: 'Чан царского нектара улья. Фитилю нужно три.',
    hum_venom: 'Яд',
    hum_venomd: 'Жало VENOMSPIRE в твоём клинке. Каждый удар мечом отравляет на 4 с; три удара складываются. Когти яда не несут.',
    hum_venom_card: 'Клинок сочится ядом. Каждый удар отравляет; яд жжёт 4 секунды, удары его складывают. Выключить — в Снаряжении.',
  },
});
