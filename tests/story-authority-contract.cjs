#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const human = fs.readFileSync(path.join(root, 'docs/STORY_SHEET.md'), 'utf8');
const machine = require('./story-sheet.json');
const manhwa = fs.readFileSync(path.join(root, 'js/text-manhwa.js'), 'utf8');
const lite = fs.readFileSync(path.join(root, 'js/text-lite.js'), 'utf8');
const script = fs.readFileSync(path.join(root, 'docs/STORY_SCRIPT.md'), 'utf8');
const caves = fs.readFileSync(path.join(root, 'docs/CAVES_CH1.md'), 'utf8');
const parity = fs.readFileSync(path.join(root, 'docs/COMIC_PARITY_AUDIT.md'), 'utf8');
const canon = fs.readFileSync(path.join(root, 'docs/STORY_CANON.md'), 'utf8');
const manhuaDoc = fs.readFileSync(path.join(root, 'docs/MANHUA.md'), 'utf8');
const campaign = fs.readFileSync(path.join(root, 'tests/campaign-ch1.cjs'), 'utf8');
const comicManifest = require('../assets/manhua/chapters.json');
const panels = fs.readFileSync(path.join(root, 'js/panels.js'), 'utf8');
const humWorld = fs.readFileSync(path.join(root, 'js/hum-world.js'), 'utf8');
const humBosses = fs.readFileSync(path.join(root, 'js/hum-bosses.js'), 'utf8');
const humRoad = fs.readFileSync(path.join(root, 'js/hum-road.js'), 'utf8');
const smoker = fs.readFileSync(path.join(root, 'js/smoker.js'), 'utf8');
const insectKingdoms = fs.readFileSync(path.join(root, 'docs/INSECT_KINGDOMS.md'), 'utf8');
const worldConcepts = fs.readFileSync(path.join(root, 'docs/WORLD_CONCEPTS.md'), 'utf8');
const rebuildPrompt = fs.readFileSync(path.join(root, 'docs/handoff/REBUILD_PROMPT.md'), 'utf8');
const castLogbook = fs.readFileSync(path.join(root, 'docs/logbook/cast.json'), 'utf8');

function fail(message) {
  console.error('FAIL story authority: ' + message);
  process.exit(1);
}

const core = ['gravehorn', 'quarry', 'forge', 'chime', 'first_sage', 'nullfang', 'alpha'];
const machineCore = machine.beats.map(beat => beat.id).filter(id => core.includes(id));
if (machineCore.join('>') !== core.join('>')) fail('machine story order drifted: ' + machineCore.join(' > '));

const humanBeats = [...human.matchAll(/^\|\s*[0-9]+[a-z]?\s*\|\s*([a-z0-9_]+)\s*\|/gm)].map(match => match[1]);
const humanCore = humanBeats.filter(id => core.includes(id));
if (humanCore.join('>') !== core.join('>')) fail('human story order drifted: ' + humanCore.join(' > '));

const alphaRow = human.split('\n').find(line => /^\|\s*20b\s*\|\s*alpha\s*\|/.test(line));
if (!alphaRow || !alphaRow.includes('`bossGlitch`')) fail('human Alpha row is not post-NULLFANG');
if (!/purif/i.test(alphaRow)) fail('human Alpha row does not use purification terminology');
if (!/^\|\s*14b\s*\|\s*bell_line\s*\|/m.test(human)) fail('human sheet omits the post-CHIME Ratchet beat');
const breakRow = human.split('\n').find(line => /^\|\s*18\s*\|\s*break\s*\|/.test(line));
if (!breakRow || !breakRow.includes('`crystal`') || breakRow.includes('`sageTame_GA1D`')) fail('human NULLFANG break requirements drifted from runtime');

const packBeat = machine.beats.find(beat => beat.id === 'volt_pack');
const packRow = human.split('\n').find(line => /^\|\s*5\s*\|\s*volt_pack\s*\|/.test(line));
if (!packBeat || !/gives HZD-99 the permanent Volt Pack as thanks/.test(packBeat.knows)
    || !['heal', 'pack', 'tutBuy'].every(flag => packBeat.sets.includes(flag))
    || /12 scrap|BUY THIS FIRST|counter opens|costs?\b/i.test(packBeat.knows + ' ' + packBeat.pointer)) {
  fail('machine story sheet still carries the obsolete Volt Pack purchase');
}
if (!packRow || !/gives HZD-99 the permanent Volt Pack as thanks/.test(packRow)
    || /12 scrap|BUY THIS FIRST|counter opens|costs?\b/i.test(packRow)) {
  fail('human story sheet still carries the obsolete Volt Pack purchase');
}

const values = [...manhwa.matchAll(/(?:pn_s_free|pc_blade|pc_oath):\s*'((?:\\.|[^'])*)'/g)].map(match => match[1]);
if (values.length !== 15) fail('expected 15 visible purification strings, found ' + values.length);

const localeChecks = [
  { name: 'English', required: /purif/i, forbidden: /\bfree\b|\bfrees\b|liberat/i },
  { name: 'Arabic', required: /طهّر|تطهّر/, forbidden: /حرًّا|يحرّر/ },
  { name: 'Turkish', required: /arınd/i, forbidden: /özgür/i },
  { name: 'Chinese', required: /净化/, forbidden: /自由|解放/ },
  { name: 'Russian', required: /очищ/i, forbidden: /свобод|освобожд/i }
];

for (let i = 0; i < localeChecks.length; i++) {
  const group = values.slice(i * 3, i * 3 + 3);
  const check = localeChecks[i];
  if (group.some(value => !check.required.test(value))) fail(check.name + ' does not say purify in all three replay strings');
  if (group.some(value => check.forbidden.test(value))) fail(check.name + ' still says free/liberate in a replay string');
}

const ratchetAgentLines = lite.split('\n').filter(line => line.includes('sl_ratchet_bell:'));
if (ratchetAgentLines.length !== 5
    || ratchetAgentLines.some(line => !/agent|عميل|ajan|特工|агент/i.test(line))
    || ratchetAgentLines.some(line => /keeper|guardian|حارس|bekçi|看守|хранител/i.test(line))) {
  fail('Ratchet post-CHIME hint does not name the Eye\'s agent in all five locales');
}
const humAgentSource = [humWorld, humBosses, humRoad, smoker].join('\n');
const humAgentLines = humAgentSource.split('\n').filter(line => /hum_smoke_door:|hum_seal1d:|hum_wick_wake2:|sg_t_GF1Dd:/.test(line));
const humRouteLines = humRoad.split('\n').filter(line => line.includes('hum_wick_need:'));
if (humAgentLines.length !== 20
    || humAgentLines.some(line => !/agent|عميل|ajan|特工|агент/i.test(line))
    || humAgentLines.some(line => /smoke-keeper|حارس|bekçi|看守|守烟者|烟守者|хранител/i.test(line))
    || humRouteLines.length !== 5
    || humRouteLines.some(line => /smoke-keeper|حارس|bekçi|看守|守烟者|烟守者|хранител/i.test(line))) {
  fail('Hum runtime does not identify SMOKER as the Eye\'s agent in all five locales');
}
const activeAgentAuthority = [human, JSON.stringify(machine), script, caves, insectKingdoms, worldConcepts, rebuildPrompt, castLogbook].join('\n');
if (/Pack Sage|smoke-keeper|duman bekçisi|守烟者|烟守者|хранитель дыма/i.test(activeAgentAuthority)
    || !/LEASH's grotto, the Eye's wolf-pack agent/.test(script)
    || !/\*\*SMOKER\*\* \| the Eye's agent/.test(rebuildPrompt)
    || !/meets the Eye's agent SMOKER, and purifies the scorpion sage/.test(castLogbook)
    || !/Eye's agent SMOKER/.test(activeAgentAuthority)) {
  fail('active story authority retains a superseded Sage/keeper identity for an Eye agent');
}

const route = 'GRAVEHORN → raw marble → forge';
for (const [name, text] of [['story script', script], ['comic parity audit', parity]]) {
  if (!text.includes(route) || !/CHIME → TALLYMAN → NULLFANG → optional Alpha/.test(text)) {
    fail(name + ' omits the canonical Chapter One route');
  }
}
const intro = campaign.slice(0, campaign.indexOf('// THE EVIDENCE RULES'));
if (!/CHIME[\s\S]*TALLYMAN, the Agent[\s\S]*NULLFANG/.test(intro) || /first Sage/.test(intro)) {
  fail('continuous-campaign certificate header states the obsolete Agent/CHIME order');
}
const missionChime = campaign.indexOf("mission('chime'");
const missionAgent = campaign.indexOf("mission('sage'");
const missionLion = campaign.indexOf("mission('lion'");
if (missionChime < 0 || missionAgent < 0 || missionLion < 0 || !(missionChime < missionAgent && missionAgent < missionLion)) {
  fail('continuous-campaign mission declarations drifted from CHIME → TALLYMAN → NULLFANG');
}
if (!/owner, 2026-11-20; supersedes the 2026-09-19 purchase/.test(canon)
    || !/thanks is the permanent volt pack/.test(canon)
    || /first item HZD-99 buys/.test(canon)) {
  fail('story canon does not preserve the later Volt Pack gift ruling');
}
if (/Unsung is killed, not purified, like (?:its|the) agents/i.test(canon)
    || !/They are still PURIFIED, not killed/.test(canon)
    || !/Unsung is killed, not purified; unlike the\s+agents, his ending is final/.test(canon)) {
  fail('story canon contradicts the purified-Agent and final-Unsung rulings');
}
if (!script.includes("Take my Volt Pack. It's yours.")
    || !script.includes('Hits fill your ring. Spend it: heal, or burst.')
    || /The seven chamber sages/.test(script)) {
  fail('story script still carries purchase-era pack or Sage/Agent authority');
}
if (/Preserve purchase-before-heal\/Burst/.test(canon)
    || /repair\/Burst pack must be bought|Buy the pack and learn its cost|Purchase and abilities pass/.test(parity)
    || /only then does Ratchet sell the pack|THE ROUTE RULING \(2026-09-30\) — the sage comes before the bell|So the canonical order[\s\S]{0,160}blade → the Sage/.test(manhuaDoc)) {
  fail('active story/manhwa authority still presents the superseded purchase or route as current');
}
if (!/HISTORICAL ROUTE RULING \(2026-09-30\) — superseded November 25/.test(manhuaDoc)
    || !/current order is \*\*GRAVEHORN → raw marble → forge\s*→ CHIME → TALLYMAN → NULLFANG → optional Alpha\*\*/.test(manhuaDoc)) {
  fail('manhua history is not clearly separated from the current route authority');
}

const pageNo = slide => +(slide.src.match(/page-(\d+)\./) || [0, 0])[1];
const chapterForPage = n => comicManifest.chapters.find(ch => ch.slides.some(slide => pageNo(slide) === n));
const chimeDraft = chapterForPage(30);
const agentDraft = chapterForPage(23);
const workshopDraft = chapterForPage(13);
if (!chimeDraft || !agentDraft || !workshopDraft) fail('expected draft manhua pages are missing from the manifest');
const chimeAt = comicManifest.chapters.indexOf(chimeDraft);
const agentAt = comicManifest.chapters.indexOf(agentDraft);
if (agentAt < chimeAt && [agentDraft, chimeDraft].some(ch => ch.status !== 'draft')) {
  fail('obsolete TALLYMAN-before-CHIME manifest order was published');
}
if (/already obeys|already right/i.test(manhuaDoc + '\n' + parity)
    || !/draft reward set (?:is not|does not)/i.test(manhuaDoc)
    || !/draft reward set does not/i.test(parity)) {
  fail('manhua authorities conceal the unresolved draft order');
}
if (/Sage is under the lion's enclosure/.test(JSON.stringify(workshopDraft)) && workshopDraft.status !== 'draft') {
  fail('obsolete Sage-under-lion page was published');
}
if (!caves.includes('staged integration evidence') || !caves.includes('not an uninterrupted ordinary-input')) {
  fail('cave ledger overstates staged evidence');
}
if (/Pack Sage/i.test(caves) || !/LEASH — the Eye's wolf-pack agent/.test(caves)) {
  fail('Alpha-den cave authority misidentifies LEASH as a Sage');
}
if (!/defeat GRAVEHORN[\s\S]{0,240}raw marble[\s\S]{0,240}forge the Purifier[\s\S]{0,240}silence CHIME[\s\S]{0,240}TALLYMAN[\s\S]{0,240}NULLFANG/.test(caves)) {
  fail('cave ledger route drifted');
}
const panelChime = panels.indexOf("{ id: 'chime'");
const panelAgent = panels.indexOf("{ id: 'sage'");
if (panelChime < 0 || panelAgent < 0 || panelChime > panelAgent) fail('panel library puts legacy sage event before CHIME');
if (!panels.includes('TALLYMAN purified (sageTame_GA1D, legacy flag)')) fail('panel library misidentifies TALLYMAN');

console.log('PASS story authority: runtime, story, caves, comic audit and panel library preserve the canonical route');
