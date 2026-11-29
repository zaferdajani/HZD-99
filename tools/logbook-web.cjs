// The logbook as a script for a browser agent (Grok Code) that works the Higgsfield WEBSITE for the
// owner, on his unlimited image pack. Higgsfield's packs pay only for pictures made on its own website;
// through Claude Code or Cowork "unlimited" means a free trial he does not have (2026-11-29).
//
//   node tools/logbook-web.cjs approve gear      → docs/logbook/web/round1.md
//   node tools/logbook-web.cjs --name round2 turn parts pose vfx
//
// Each picture is one block: the model and its settings, the reference images in order (their public
// URLs in this repo), and the prompt to type EXACTLY. The results are read back from his Higgsfield
// history by Claude Code (show_generations, matched by prompt), so the agent does not have to save
// anything.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const a = process.argv.slice(2);
const ni = a.indexOf('--name'); const name = ni >= 0 ? a.splice(ni, 2)[1] : 'round1';
const MEDIA = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/logbook/media.json'), 'utf8'));
const BY_ID = Object.fromEntries(Object.entries(MEDIA).map(([p, id]) => [id, p]));
const items = [];
for (const stage of a) {
  const dir = path.join(ROOT, 'docs/logbook/batches', stage);
  const idx = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
  for (const f of idx.files) {
    const b = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    b.requests.forEach((r, k) => items.push({ stage, job: b.jobs[k].job, take: b.jobs[k].take, sha: b.jobs[k].sha, p: r.params }));
  }
}
// two takes of one prompt are ONE block that asks for two images
const blocks = [];
for (const it of items) { const last = blocks[blocks.length - 1]; if (last && last.job === it.job && last.p.prompt === it.p.prompt) last.n++; else blocks.push(Object.assign({ n: 1 }, it)); }
const pics = blocks.reduce((s, b) => s + b.n, 0);

let md = `# CLAWBYTE logbook — ${name}: ${blocks.length} generations, ${pics} pictures

**For the browser agent working the Higgsfield website on the owner's account.** You make game art
pictures on https://higgsfield.ai with the owner's **Unlimited images** pack. Work down the list in
order. For EVERY numbered block:

1. Open Higgsfield's **image** generator and choose the model **GPT Image 2.6**.
2. Make sure the generation runs on the **Unlimited** pack (the unlimited toggle / "unlim" option ON).
   **Never spend credits.** If a generation would cost credits, or the unlimited option is missing,
   stop and tell the owner.
3. Set the aspect ratio given in the block. If the page offers them, set quality **High** and
   resolution **2K**.
4. Attach the reference images listed, **in the order listed** (the prompt calls them IMAGE 1, IMAGE 2
   ...). Download each from its link and upload it, or pick the same picture if it is already in the
   owner's Higgsfield uploads. A block with no references has none: attach nothing.
5. Paste the prompt **exactly as written**, as one paragraph. Change nothing, add nothing.
   The hero's prompts contain \`<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>\`: that is the owner's saved
   Higgsfield **element "hzd99-canon"**. If the page turns it into the element, good; if it stays plain
   text, also pick the element **hzd99-canon** from the page's elements / characters menu.
6. Generate the number of images the block asks for (if the page can only make one at a time,
   generate it that many times).
7. Wait until the pictures finish, then go to the next block. You do not need to download anything:
   the pictures stay in the owner's Higgsfield history, where they are collected.

At the end, tell the owner how many blocks finished and the numbers of any that failed, with the
reason Higgsfield gave.

---
`;
blocks.forEach((b, i) => {
  const refs = (b.p.medias || []).map(m => BY_ID[m.value]);
  md += `\n## ${String(i + 1).padStart(3, '0')} — ${b.job}\n\n`;
  md += `- Model: **GPT Image 2.6** · aspect ratio **${b.p.aspect_ratio}** · quality High · 2K · **${b.n} image${b.n > 1 ? 's' : ''}**\n`;
  md += refs.length ? `- References, in this order:\n${refs.map((r, k) => `  ${k + 1}. ${r ? RAW + r : '(missing — skip this block and report it)'}`).join('\n')}\n` : `- References: none\n`;
  md += `\nPrompt:\n\n\`\`\`text\n${b.p.prompt}\n\`\`\`\n`;
});
const out = path.join(ROOT, 'docs/logbook/web', name + '.md');
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, md);
// the index Claude Code matches history against: prompt sha → job and take
const map = path.join(ROOT, 'docs/logbook/web', name + '.json');
fs.writeFileSync(map, JSON.stringify(items.map(it => ({ job: it.job, take: it.take, sha: it.sha })), null, 0));
console.log(out, blocks.length, 'blocks,', pics, 'pictures,', (md.length / 1024).toFixed(0) + ' KB');
