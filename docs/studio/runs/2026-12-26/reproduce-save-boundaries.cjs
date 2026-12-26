const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(process.argv[2] || path.join(__dirname, '../../../..'));
const read = file => fs.readFileSync(path.join(root, 'js', `${file}.js`), 'utf8');
const game = read('game');
const opening = read('opening');
const story = read('story-opening');
const quests = read('quests');
const weapons = read('weapons');
const select = (src, names) => names.map(name => {
  const start = src.indexOf(`function ${name}(`);
  if (start < 0) throw new Error(`Missing ${name}`);
  const end = src.indexOf('\n}', start);
  if (end < 0) throw new Error(`Missing end of ${name}`);
  return src.slice(start, end + 2);
}).join('\n');

// Source-executed isolated fixture. persist records the exact state available
// to reload after each write. UI/media callbacks and storage I/O are stubs;
// this intentionally makes no timing, browser, physical or playthrough claim.
const result = vm.runInNewContext([
  select(game, ['invCount', 'invAdd', 'invTake', 'npcLive', 'npcCharge', 'forgeCrystal']),
  select(opening, ['opRatchet', 'opRatchetRestored', 'opExplain', 'opPackTalk', 'opServo', 'opServoIntro']),
  select(story, ['revisedStory', 'migrateStory', 'openingGateHint']),
  quests,
  weapons,
  `
const STORY_VERSION = 3, NPC_AWAKE = new Set(), npcKey = s => s?.key || 'A0B|ratchet';
const player = { x: 0, y: 0, w: 16, h: 16, voltMax: () => 99 }, cam = {};
const OP = {}, opLater = () => {};
const G = { save: null, toast() {} }, records = [];
const PURIFY_VID = {};
const persist = () => records.push(JSON.stringify(G.save));
const isHero = () => false, t = x => x, sfx = () => {}, burst = () => {};
const opPackCard = () => {}, opCard = () => {}, opArt = () => '', showItem = () => ({});
const opStepId = () => 'pack', opTeaching = () => false;
let dialogKeys, finishDialogue;
const opSay = (_name, keys, _npc, done) => { dialogKeys = keys; finishDialogue = done; };

G.save = { storyVersion: 3, flags: { ch_A0B_1: 1, opNote: 1 }, items: { ratchetCell: 1 }, quests: {},
  repairRatchet: ['battery', 'amber', 'cyan', 'bridge'], scrap: 0 };
opRatchetRestored(player);
finishDialogue();
const ratchet = records.slice().map((json, i) => {
  G.save = migrateStory(JSON.parse(json));
  const { flags, items } = G.save;
  const row = { write: i + 1, cell: items.ratchetCell || 0, openedDrawer: !!flags.ch_A0B_1,
    boardParts: G.save.repairRatchet.length, awake: npcLive({}), repaired: !!flags.ratchetRepaired,
    release: !!flags.ratchetReleasePending, told: !!flags.opTold, pack: !!flags.pack, spare: items.batt || 0 };
  dialogKeys = null;
  opRatchet(player);
  const nextDialogue = dialogKeys;
  // Follow the first reload hint before asking again, without awarding a pack.
  if (flags.opTold) { flags.opPod = 1; dialogKeys = null; opRatchet(player); }
  return { ...row, nextDialogue, afterPodDialogue: flags.opTold ? dialogKeys : null };
});

records.length = 0;
G.save = { storyVersion: 3, flags: { tut: 1, heal: 1, pack: 1, ratchetSpareGiven: 1 }, items: { batt: 1 }, quests: {} };
const servoNpc = { key: 'A1|servo', x: 0, y: 0, w: 16, h: 16 };
opServo(servoNpc);
finishDialogue();
const servo = records.slice().map((json, i) => {
  G.save = migrateStory(JSON.parse(json));
  const row = { write: i + 1, spare: invCount('batt'), awake: npcLive(servoNpc), introOwed: !!G.save.flags.servoIntro };
  dialogKeys = null;
  const handled = opServo(servoNpc);
  return { ...row, handled, nextDialogue: dialogKeys };
});

records.length = 0;
G.save = { storyVersion: 3, flags: { tut: 1, heal: 1, pl_cshard: 1, bossHorn: 1 }, items: {},
  quests: { ratchet_forge: 'active' }, bag: { cshard: 1 }, iq: 0, scrap: 0 };
questPay(questById('ratchet_forge'));
const forge = records.map((json, i) => {
  G.save = migrateStory(JSON.parse(json));
  return { write: i + 1, quest: qState('ratchet_forge'), bag: !!G.save.bag.cshard,
    extractedMarble: !!G.save.flags.pl_cshard, marbleEligible: questItemLive('cshard'),
    blade: !!G.save.flags.crystal, camp: !!G.save.flags.ratchetCamp,
    nextRatchetQuest: questFor('ratchet')?.id, lionGate: openingGateHint('A4') };
});
({ ratchet, servo, forge });
`,
].join('\n'), {}, { timeout: 5000, filename: 'studio-story-snapshots.js' });
console.log(JSON.stringify(result, null, 2));
