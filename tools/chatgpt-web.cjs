#!/usr/bin/env node
// EVERYTHING STILL TO DRAW, WRITTEN FOR CHATGPT (owner, 2026-12-02: the Unlimited pack ended; "use ChatGPT ... its
// image generator directly using your prompt ... All of them"). Reads every block already written for the browser
// agent, drops what is archived (docs/logbook/takes.json), turns every reference into a real link, and writes
// docs/logbook/chatgpt/CLAWBYTE_CHATGPT.md, one file in the order the game needs them. ChatGPT's pictures do not pass through the
// Higgsfield history, so each block names the FILE to save its picture as: that name is how the take-in finds it.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), W = path.join(ROOT, 'docs/logbook/web'), OUT = path.join(ROOT, 'docs/logbook/chatgpt');
const RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const takes = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/takes.json'), 'utf8'));
const ASCII = t => t.replace(/[—–]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/×/g, 'x').replace(/→/g, '->');
// the pictures that came back wrong and are drawn again even though a take is archived
const AGAIN = new Set(['hero.sheet.wake', 'hero.sheet.unplug', 'hero.sheet.cable_tug', 'hero.sheet.first_steps',
  'world.dragon.ground_fringe',
  // 2026-12-02, the last eleven off the pack: all six hero sheets carry the sword on her back (the old wording ran), the Cradle's
  // layers and its first three kingdom looks were drawn from the draft chair and are a different machine from the approved plate,
  // and the save flash drew a lamp inside the effect
  'hero.sheet.hatch_out', 'hero.sheet.cradle_sit', 'hero.sheet.plug_in', 'hero.sheet.charge_loop', 'hero.sheet.save_wake', 'hero.sheet.cradle_rise',
  'cradle.layers', 'cradle.fx.save_flash', 'cradle.states.meadows', 'cradle.states.conduits', 'cradle.states.foundry']);
const CRADLE = ['assets/source/logbook/cradle/plate__0.webp', 'assets/source/logbook/cradle/plate__1.webp'];
const firstOf = id => { const p = id.split('.'); const t = (takes[id] || [])[0]; return t ? t.file : `assets/source/logbook/${p[0]}/${p.slice(1).join('_')}_0.webp`; };

function blocks(file) {
  const s = fs.readFileSync(path.join(W, file + '.md'), 'utf8'), out = [];
  for (const m of s.matchAll(/^## (?:\d+ — )?(\S+)[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
    const id = m[1], body = m[2], pr = body.match(/```text\n([\s\S]*?)\n```/); if (!pr) continue;
    const aspect = (body.match(/[Aa]spect ratio \*\*([\d:]+)\*\*/) || [, '16:9'])[1], n = +(body.match(/\*\*(\d+) images?\*\*/) || [, 1])[1];
    let refs = [...(body.match(/References, in this order:\n((?:\s+\d+\. .*\n)+)/) || [, ''])[1].matchAll(/^\s+\d+\. (.*)$/gm)].map(x => x[1].trim());
    // a plate not drawn yet is drawn earlier in the same file: its sheets then use the picture saved from that block
    refs = refs.map(r => { const f = r.match(/FIRST picture of block (\S+)/); if (!f) return r; const p = firstOf(f[1]); return fs.existsSync(path.join(ROOT, p)) ? RAW + p : `the picture you saved as \`${f[1]}__A.png\` (drawn in an earlier block of this file)`; });
    if (/^cradle\.|^hero\.sheet\.(cradle|plug_in|charge|save_wake)/.test(id) && file === 'hero_moves' && id.startsWith('cradle.') && refs.length >= 2) refs = CRADLE.map(c => RAW + c);
    // ChatGPT has no saved elements: her picture is attached instead (as she is at the end for the finale, bare everywhere else)
    let prompt = ASCII(pr[1].replace(/\s+/g, ' ').trim());
    if (/<<<[0-9a-f-]+>>>/.test(prompt)) { refs.push(RAW + (id.startsWith('final.') ? 'assets/source/logbook/hero/gear_full_0.webp' : 'assets/source/logbook/hero/gear_bare_0.webp')); prompt = prompt.replace(/<<<[0-9a-f-]+>>>/g, 'the cat in IMAGE ' + refs.length); }
    out.push({ id, file, aspect, n, refs, prompt });
  }
  return out;
}
const need = b => AGAIN.has(b.id) || !takes[b.id];
const from = (file, keep) => blocks(file).filter(b => need(b) && (!keep || keep(b)));
const PARTS = [
  ['00_glaciere_hall', 'FIRST: Glaciere\'s throne hall, empty - the backdrop her throne intro needs', from('glaciere_throne')],
  ['00_forge_hymn', 'FIRST: the Forge Hymn - the low fronts of hot air that replace the orange circle, their spent haze, and their break under her Song', from('forge_hymn')],
  ['00_furnace_breath', 'FIRST: the dragon\'s fire breath - the fire gathering in his jaws, the beam she jumps, and the beam the thrown sword cuts in two', from('fire_breath')],
  // (owner, 2026-12-05: "Whatever art is still missing after you use the two new zips: write the GPT blocks" — the lair)
  // (00_k1_lair, the lion's lair's three blocks: delivered 2026-12-05 - docs/logbook/web/k1_lair.md is their record)
  ['00_wake_room_3', 'FIRST: her unplugging in the Cradle, with the cable she pulls out', from('wake_room3')],
  ['00_wake_room_2', 'FIRST: the played opening - the bulb, its burst, the Cradle\'s gauge, the hatch from outside', from('wake_room2')],
  ['00_hoarfrost', 'FIRST: HOARFROST\'s fight - its turn, and its purified rise and flight', from('griffin_more')],
  ['00_glaciere_ice', 'FIRST: Glaciere\'s fight - the ice perches she leaps between, and her tornado', from('glaciere_ice')],
  ['00_tinker_at_work', 'FIRST: Ratchet\'s workshop - his four stations, his walk, and a piece of work at each', from('npc_work')],
  ['01_opening', 'the opening: her moves without the sword, the Cradle, and the pictures to draw again', [
    ...from('wake_room', b => b.id.startsWith('hero.')), ...from('hero_moves', b => !b.id.startsWith('rider.')), ...from('finalboss_redo'),
    ...from('terrain_redo', b => !from('finalboss_redo').some(x => x.id === b.id))]],
  ['02_shared_and_boss_effects', 'the shared effects and each unit\'s own effect', from('units', b => /\.fx\./.test(b.id))],
  ['03_missing_effects', 'the effects no library covers, and the Underleaf\'s moves', from('gaps')],
  ['04_beasts', 'the dragon and ice beasts still missing, the rider, and the last boss sheets', [...from('kingdom_dragon'), ...from('kingdom_ice'), ...from('hero_moves', b => b.id.startsWith('rider.')), ...from('bosssheets_2_minibosses'), ...from('kingdom_finale')]],
  ['05_elemental_library', 'the elemental effect library', from('vfx')],
  ['06_terrain_kit', 'every kingdom\'s roof edge, wall edge and second textures', from('terrain_kit')],
  ['07_enemy_and_npc_sheets', 'the enemies\' move sheets and the NPCs', from('units', b => /\.sheet\./.test(b.id))],
];
fs.mkdirSync(OUT, { recursive: true });
// ONE FILE (owner, 2026-12-02: "Hand over one file"): every part in order, numbered straight through.
for (const f of fs.readdirSync(OUT)) if (/\.md$/.test(f)) fs.unlinkSync(path.join(OUT, f));
const SHAPE = { '1:1': 'square', '16:9': 'wide (16:9)', '21:9': 'very wide (21:9; if not offered, the widest there is)', '9:16': 'tall (9:16; if not offered, the tallest there is)', '4:3': 'landscape (4:3)', '3:4': 'portrait (3:4)' };
const seen = new Set(), index = []; let total = 0, missing = 0, num = 0, body = '';
PARTS.forEach(([name, what, list], pi) => {
  const L = list.filter(b => !seen.has(b.id) && seen.add(b.id)); const pics = L.reduce((a, b) => a + b.n, 0); total += pics;
  index.push(`| ${pi + 1} | ${what} | ${String(num + 1).padStart(3, '0')}-${String(num + L.length).padStart(3, '0')} | ${pics} |`);
  body += `\n# Part ${pi + 1} - ${what} (${L.length} blocks, ${pics} pictures)\n`;
  for (const b of L) {
    for (const r of b.refs) if (r.startsWith(RAW) && !fs.existsSync(path.join(ROOT, r.slice(RAW.length)))) { missing++; console.error('missing reference', b.id, r); }
    // a picture drawn AGAIN is saved under the next letter: chatgpt-take skips a name it has already taken in
    const off = (takes[b.id] || []).filter(t => t && String(t.hf || '').startsWith('gpt:')).length;
    const names = Array.from({ length: b.n }, (_, k) => `${b.id}__${'ABCDEFGH'[k + off]}.png`);
    body += `\n## ${String(++num).padStart(3, '0')} - ${b.id}\n\n- Save as: ${names.map(x => '`' + x + '`').join(' and ')}\n- Attach, in this order:\n${b.refs.map((r, k) => `  ${k + 1}. ${r}`).join('\n') || '  (nothing)'}\n- Say first: **Use this prompt exactly, do not rewrite it. Make ${b.n} separate image${b.n > 1 ? 's' : ''}, ${SHAPE[b.aspect] || b.aspect}.**\n- The prompt ends with: *${b.prompt.split(' ').slice(-6).join(' ')}*\n\n\`\`\`text\n${b.prompt}\n\`\`\`\n`;
  }
});
const head = `# CLAWBYTE - everything still to draw, for ChatGPT (${num} blocks, ${total} pictures)\n\nOne file, in the order the game needs it. Written by \`tools/chatgpt-web.cjs\` from the blocks in \`docs/logbook/web/\`, less what is already archived.\n\nFor each block, in one message: attach the pictures listed (open each link, save the picture, attach it, in that order), paste the "Say first" line, then the prompt. Save every picture under the file name its block gives: that name is how it is found again. Where a block attaches "the picture you saved as ...", it means the picture made by an earlier block here. Put the saved pictures in one folder and hand the folder back (upload it, or a Google Drive folder).\n\n**Every hero picture is drawn bare: no sword, nothing on her back, no jets.**\n\n| part | what | blocks | pictures |\n|---|---|---|---|\n${index.join('\n')}\n\nTaking them in: \`node tools/chatgpt-take.cjs <folder>\` archives each picture as its block's next take, by its file name. \`tests/prompt-paste.cjs\` holds this file.\n`;
fs.writeFileSync(path.join(OUT, 'CLAWBYTE_CHATGPT.md'), head + body);
console.log(index.join('\n')); console.log('blocks', num, '| total pictures', total, '| missing references', missing);
process.exitCode = missing ? 1 : 0;
