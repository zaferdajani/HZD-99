#!/usr/bin/env node
// TAKE IN A FOLDER OF CHATGPT'S PICTURES. docs/logbook/chatgpt/*.md tells him to save each picture as
// <job>__A.png (B, C, D for further takes); that name is the only thing tying a picture to its block, since
// ChatGPT's pictures never pass through the Higgsfield history.
//   node tools/chatgpt-take.cjs <folder> [--dry]
// Each picture is archived by tools/logbook-take.cjs as the job's next take (a picture drawn again is added
// after the takes already there, never over them), and is skipped if this file name was taken in before.
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), TAKES = path.join(ROOT, 'docs/logbook/takes.json');
const dir = process.argv[2], dry = process.argv.includes('--dry');
if (!dir || !fs.existsSync(dir)) { console.error('usage: chatgpt-take.cjs <folder> [--dry]'); process.exit(2); }
// the jobs that exist: every block of the ChatGPT files
const jobs = new Set();
for (const f of fs.readdirSync(path.join(ROOT, 'docs/logbook/chatgpt'))) for (const m of fs.readFileSync(path.join(ROOT, 'docs/logbook/chatgpt', f), 'utf8').matchAll(/^## \d+ - (\S+)/gm)) jobs.add(m[1]);
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
let took = 0, skipped = 0; const unknown = [];
for (const file of walk(dir).sort()) {
  const m = path.basename(file).match(/^(.+)__([A-D])\.(png|jpe?g|webp)$/i);
  if (!m || !jobs.has(m[1])) { unknown.push(path.relative(dir, file)); continue; }
  const job = m[1], tag = 'gpt:' + path.basename(file), takes = JSON.parse(fs.readFileSync(TAKES, 'utf8'));
  if ((takes[job] || []).some(t => t && t.hf === tag)) { skipped++; continue; }
  const n = (takes[job] || []).length;
  console.log((dry ? 'would take ' : 'take ') + job + ' #' + n + '  <- ' + path.relative(dir, file));
  if (!dry) execFileSync('node', [path.join(__dirname, 'logbook-take.cjs'), job, String(n), 'file://' + path.resolve(file), tag], { stdio: ['ignore', 'ignore', 'inherit'] });
  took++;
}
console.log(`${took} taken in, ${skipped} already in, ${unknown.length} not matched to a block`);
if (unknown.length) console.log('not matched (the name must be <job>__A.png):\n  ' + unknown.join('\n  '));
