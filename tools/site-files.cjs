// WHAT THE PUBLISHED SITE IS — the files GitHub Pages serves, read off `_config.yml`.
//
// The live site is built by Pages' LEGACY BRANCH PUBLISHER: on every push to main it runs
// Jekyll (actions/jekyll-build-pages, Jekyll 3.10) over the repository root and uploads what
// comes out. There is no .nojekyll at the root, so Jekyll runs, and Jekyll honours the
// `exclude:` list in `_config.yml`. That list is the ONE definition of what is published:
//
//   - this tool reads it and walks the checkout exactly as Jekyll's EntryFilter does
//     (jekyll-3.10.0/lib/jekyll/entry_filter.rb): a path component starting with . _ # ~ or
//     ending in ~ is skipped; an exclude entry drops a path when it fnmatches it (Ruby's
//     File.fnmatch without FNM_PATHNAME, so * crosses /) or when the path starts with it;
//   - .github/workflows/pages.yml stages its artifact with `--stage`, so the Actions route
//     (when the owner sets Settings > Pages > Source to GitHub Actions) ships the same tree;
//   - tests/site-size.cjs measures it and holds it under a budget.
//
// Before 2026-12-04 there was no `_config.yml`: Jekyll copied the whole checkout, 1.77 GB
// (the generation archive assets/source/ alone 1.37 GB) — over GitHub's 1 GB artifact
// guideline, and one deploy timed out. The archive stays in the repository; it is simply
// not served.
//
//   node tools/site-files.cjs              summary: files and MB, by top folder
//   node tools/site-files.cjs --list       every published path
//   node tools/site-files.cjs --stage DIR  copy the published tree into DIR (pages.yml)
//
// Only files git tracks are considered: Pages checks the repository out, so an untracked
// www/, node_modules/ or tests/out/ in a working copy is never published.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');

// `_config.yml` is written by hand and kept to one shape: an `exclude:` block of `- item`
// lines. Anything else in it is refused rather than half-read, because a list misread here
// is a site that silently publishes (or drops) the wrong files.
function readExclude(root = ROOT) {
  const f = path.join(root, '_config.yml');
  if (!fs.existsSync(f)) return [];
  const out = []; let inEx = false;
  for (const raw of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, '').replace(/^#.*$/, '');
    if (!line.trim()) continue;
    if (/^exclude:\s*$/.test(line)) { inEx = true; continue; }
    const m = line.match(/^\s+-\s+(?:"([^"]+)"|'([^']+)'|(\S.*?))\s*$/);
    if (inEx && m) { out.push(m[1] || m[2] || m[3]); continue; }
    if (/^\S/.test(line)) { inEx = false; continue; }
    throw new Error('_config.yml: a line site-files.cjs cannot read: ' + raw);
  }
  return out;
}

// Ruby File.fnmatch(pattern, path) with no flags: * and ? cross '/', [..] is a class.
function fnmatchRe(pat) {
  let re = '';
  for (let i = 0; i < pat.length; i++) {
    const c = pat[i];
    if (c === '*') re += '.*';
    else if (c === '?') re += '.';
    else if (c === '[') { const j = pat.indexOf(']', i + 1); if (j < 0) re += '\\['; else { re += '[' + pat.slice(i + 1, j).replace(/^!/, '^') + ']'; i = j; } }
    else re += c.replace(/[.+^${}()|\\\/]/g, '\\$&');
  }
  return new RegExp('^' + re + '$');
}

function makeFilter(exclude) {
  const rules = exclude.map(e => ({ e: e.replace(/\/+$/, ''), re: fnmatchRe(e.replace(/\/+$/, '')) }));
  // Jekyll filters level by level, so a path is out when any of its prefixes is out.
  return function published(rel) {
    const parts = rel.split('/');
    for (let i = 0; i < parts.length; i++) {
      const name = parts[i], pre = parts.slice(0, i + 1).join('/');
      if ('._#~'.includes(name[0]) || name.endsWith('~')) return false;
      for (const r of rules) if (r.re.test(pre) || pre.startsWith(r.e)) return false;
    }
    return true;
  };
}

function trackedFiles(root = ROOT) {
  return execFileSync('git', ['ls-files', '-z'], { cwd: root, maxBuffer: 1 << 28 }).toString('utf8')
    .split('\0').filter(Boolean)
    .filter(f => { try { return fs.statSync(path.join(root, f)).isFile(); } catch (e) { return false; } });
}

function siteFiles(root = ROOT) {
  const exclude = readExclude(root), keep = makeFilter(exclude);
  const files = trackedFiles(root).filter(keep).sort();
  const sized = files.map(f => ({ f, size: fs.statSync(path.join(root, f)).size }));
  return { exclude, files: sized, bytes: sized.reduce((s, o) => s + o.size, 0) };
}

module.exports = { siteFiles, readExclude, makeFilter, fnmatchRe, trackedFiles };

if (require.main === module) {
  const args = process.argv.slice(2), site = siteFiles();
  const mb = b => (b / 1e6).toFixed(1) + ' MB';
  if (args[0] === '--list') { for (const o of site.files) console.log(o.f); }
  else if (args[0] === '--stage') {
    const dest = path.resolve(args[1] || '_site');
    for (const o of site.files) { const to = path.join(dest, o.f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(path.join(ROOT, o.f), to); }
    console.log('staged ' + site.files.length + ' files, ' + mb(site.bytes) + ' -> ' + dest);
  } else {
    const by = {};
    for (const o of site.files) { const p = o.f.split('/'), k = p[0] === 'assets' && p.length > 2 ? p[0] + '/' + p[1] : p.length > 1 ? p[0] + '/' : p[0]; by[k] = by[k] || [0, 0]; by[k][0]++; by[k][1] += o.size; }
    for (const [k, v] of Object.entries(by).sort((a, b) => b[1][1] - a[1][1])) console.log(mb(v[1]).padStart(10) + String(v[0]).padStart(6) + '  ' + k);
    console.log('published: ' + site.files.length + ' files, ' + mb(site.bytes) + '  (excluded by _config.yml: ' + site.exclude.join(', ') + ')');
  }
}
