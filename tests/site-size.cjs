// THE SITE'S SIZE — owner, 2026-12-04: "Adjusting the site's size, removing any unneeded assets."
//
// The live site is GitHub Pages' legacy branch publisher running Jekyll over the repository
// root. With no `_config.yml` it published the whole checkout: the last uploads were 1.77 GB,
// 1.37 GB of it the generation archive (assets/source/) that nothing in the game loads, and one
// deploy timed out over GitHub's 1 GB guideline. `_config.yml`'s `exclude:` list now decides
// what is published; tools/site-files.cjs reads it the way Jekyll 3.10 does (checked file for
// file against a real `jekyll build` on 2026-12-04). No browser: this reads the tree.
//
//   A  the published tree is under BUDGET_MB (a Markdown file counts twice: Jekyll serves it
//      and the page it renders from it), and far under GitHub's 1 GB
//   B  the archive and the studio's folders are never published
//   C  every published file under assets/ is NAMED by what the site runs: js/ (compiled into
//      the pages), the pages, the manifests under assets/ (roomassets.json, the rigs, the comic
//      list, ...) and build.cjs (which writes the pages' manifests). A derived tier is named
//      through its master: an AAC copy through its Ogg, a quarter-scale copy through its key,
//      a light film through its film; a track, film or voice must have its KEY named by js/.
//      A licence or credits text is kept beside what it covers. This proves a name is there,
//      not that it plays — it is the floor, and it catches a file nothing names at all.
//   D  every published file outside assets/ is a page, a crawler file, the service worker the
//      page registers, the comic reader's own files, or a campaign pack
//   E  the Actions route (.github/workflows/pages.yml) stages its artifact from the same list,
//      and the legacy route's live check samples only files that are published
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { siteFiles } = require('../tools/site-files.cjs');
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
console.log('── site-size — the published site is what the game needs, under its budget');

// 331.9 MB on 2026-12-04, of which 75.7 MB is the 32 revised comic pages stored lossless
// (docs/DELIVERY.md §8). Raising this is a decision to write down there, not a number to bump.
const BUDGET_MB = 360;
const site = siteFiles(root);
const bytes = site.files.reduce((s, o) => s + o.size * (/\.md$/i.test(o.f) ? 2 : 1), 0);
const mb = b => (b / 1e6).toFixed(1) + ' MB';
check('A  the published site is under ' + BUDGET_MB + ' MB', bytes <= BUDGET_MB * 1e6, site.files.length + ' files, ' + mb(bytes));
check('A  and well under GitHub\'s 1 GB guideline for a Pages artifact', bytes < 0.5e9, mb(bytes));

const pub = new Set(site.files.map(o => o.f));
const leaked = site.files.filter(o => /^(assets\/source|docs|tools|tests|android|ios|desktop|native|output|scripts|js)\//.test(o.f) || /\.motion\.json$/.test(o.f));
check('B  the archive (assets/source), the studio\'s folders and the sources are not published', leaked.length === 0, leaked.slice(0, 8).map(o => o.f));
check('B  the pages that are played are published', ['index.html', 'odyssey.html', 'forge.html', 'forge-odyssey.html', 'sw.js', 'manhua/index.html'].every(f => pub.has(f)));

// ── C: every published asset is named by what the site runs
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const js = fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).map(f => rd('js/' + f)).join('\n');
const LISTING = new Set(['assets/aac/index.json', 'assets/lowres/index.json', 'assets/video/light/index.json']);
const corpus = [js, rd('build.cjs'), rd('sw.js'),
  ...fs.readdirSync(path.join(root, 'manhua')).filter(f => /\.(html|json|css)$/.test(f)).map(f => rd('manhua/' + f)),
  ...walk('packs').map(rd),
  ...site.files.map(o => o.f).filter(f => f.startsWith('assets/') && f.endsWith('.json') && !LISTING.has(f)).map(rd)].join('\n');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const named = (text, name) => new RegExp('(^|[^A-Za-z0-9])' + esc(name) + '($|[^A-Za-z0-9])').test(text);
function direct(f) {
  const noext = f.replace(/\.[^./]+$/, ''), base = path.basename(f);
  return [f, f.slice(7), noext, noext.slice(7), base].some(s => corpus.includes(s)) || named(corpus, path.basename(noext));
}
const aac = JSON.parse(rd('assets/aac/index.json')), aacOf = Object.fromEntries(Object.entries(aac).map(([k, v]) => [v, k]));
const low = JSON.parse(rd('assets/lowres/index.json')), lowOf = Object.fromEntries(Object.entries(low).map(([k, v]) => [v, k]));
const clean = new Set([...js.matchAll(/PANEL_CLEAN\((\d+)\)/g)].map(m => +m[1]));
// glyphs.js registers the complete 0..15 PlayStation/Xbox button families in a
// loop. The source-level dependency audit cannot execute that loop, so teach it
// the same bounded family instead of reporting the four d-pad images as orphans.
const generatedPadGlyph = f => /^assets\/ui\/prompts\/(?:ps|xb)_(?:[0-9]|1[0-5])\.png$/.test(f)
  && /for \(let i = 0; i < 16; i\+\+\) ids\.push\('xb_' \+ i, 'ps_' \+ i\)/.test(js);
function why(f) {
  const stem = path.basename(f).replace(/\.[^.]+$/, '');
  if (LISTING.has(f)) return 'manifest';
  if (generatedPadGlyph(f)) return 'generated pad glyph';
  if (/(^|\/)(CREDITS|LICEN[CS]E|[A-Za-z-]*OFL)[^/]*$/i.test(f)) return 'licence';
  if (f.startsWith('assets/aac/')) return aacOf[f] && pub.has(aacOf[f]) && why(aacOf[f]) ? 'aac' : null;
  if (f.startsWith('assets/lowres/')) return lowOf[f] && named(js, lowOf[f]) ? 'low' : null;
  if (f.startsWith('assets/video/light/')) return pub.has('assets/video/' + path.basename(f)) && named(js, stem) ? 'light' : null;
  if (/^assets\/(music|video)\/[^/]+$/.test(f)) return named(js, stem) ? 'key' : null;
  if (/^assets\/vox\/[^/]+$/.test(f)) return named(js, stem.replace(/\d+$/, '')) ? 'voice' : null;
  const m = f.match(/^assets\/manhua\/ch1\/clean\/p(\d+)\./); if (m) return clean.has(+m[1]) ? 'panel' : null;
  return direct(f) ? 'named' : null;
}
const assets = site.files.filter(o => o.f.startsWith('assets/'));
const orphan = assets.filter(o => !why(o.f));
check('C  every published file under assets/ is named by what the site runs (' + assets.length + ' files)', orphan.length === 0,
  orphan.length ? orphan.length + ' unnamed, ' + mb(orphan.reduce((s, o) => s + o.size, 0)) + ': ' + orphan.slice(0, 12).map(o => o.f).join(', ') : null);

// ── D: outside assets/
const index = rd('index.html'), reader = ['manhua/index.html', 'manhua/story.html'].map(rd).join('\n');
const outside = site.files.filter(o => !o.f.startsWith('assets/')).filter(({ f }) => {
  if (/^[^/]+\.html$/.test(f)) return false;                       // a page
  if (f === 'robots.txt' || f === 'sitemap.xml') return false;      // the crawler's files
  if (f === 'sw.js') return !/register\('sw\.js/.test(index);        // registered by the page
  if (f === 'manhua/edition.json') return false;                    // the reader's edition (tests/manhwa-reader.cjs reads it off the site)
  if (/^manhua\/[^/]+\.html$/.test(f)) return false;                // the reader's pages
  if (/^manhua\/[^/]+$/.test(f)) return !reader.includes(path.basename(f));
  if (/^packs\/[^/]+\/pack\.json$/.test(f)) return !js.includes("'packs/' + id + '/pack.json'");
  return true;
});
check('D  every published file outside assets/ is a page, the worker, a crawler file, the reader\'s or a pack', outside.length === 0, outside.slice(0, 12).map(o => o.f));

// ── E: both publishers ship the same tree, and the live check asks only for what is there
const wf = rd('.github/workflows/pages.yml');
check('E  the Actions route stages its artifact from _config.yml (tools/site-files.cjs --stage)', /node tools\/site-files\.cjs --stage _site/.test(wf) && !/rsync -a/.test(wf));
const stamped = (rd('tools/stamp-pages.cjs').match(/const files=\[\.\.\.pages,([^\]]*)\]/) || [, ''])[1].match(/'[^']+'/g) || [];
const unstamped = ['index.html', 'odyssey.html', 'forge.html', 'forge-odyssey.html', ...stamped.map(s => s.slice(1, -1))].filter(f => !pub.has(f));
check('E  every file the Actions route hashes into release.json (tools/stamp-pages.cjs) is published', stamped.length > 0 && unstamped.length === 0, unstamped);
const vl = rd('tools/verify-live-legacy.cjs');
check('E  the legacy route\'s live check samples only published files', /site-files\.cjs/.test(vl));

if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
console.log('\nOK — ' + site.files.length + ' files, ' + mb(bytes) + ' published');
