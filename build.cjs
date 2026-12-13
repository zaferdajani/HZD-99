// CLAWBYTE build: emits index.html + odyssey.html (and the two Forge pages)
// from dev.html and the js/ sources. Run: node build.cjs
const fs = require('fs');
// The core hero sheets are inlined into the CLAWBYTE page so she is never
// drawn without her body; everything else is fetched (js/media.js).
const heroCore = {};
for (const [key,file] of Object.entries({heroStates:'states.webp', gaitWalk:'gait/walk.webp', gaitRun:'gait/run.webp', hzdIdle:'idle.webp'})) {
  heroCore[key] = 'data:image/webp;base64,' + fs.readFileSync('assets/characters/hero/' + file).toString('base64');
}

// IMPORTANT: production repairs belong in the compiled source order. Keeping
// them outside this list made Pages, desktop and local builds run different
// games. They are now part of BUILD_ID and every target executes the same code.
const comicManifest = require('./tools/validate-comics.cjs')();
// THE PAGE CARRIES THE CODE, NOT ITS NOTES (owner, 2026-12-06, on his phone: "Loading is taking so much time
// and still did not start"). Two fifths of every source line is a comment that explains it; the page is the
// whole game in one download, so on a phone line those notes were ~0.9 MB of the 3 MB that has to arrive before
// even the loading bar is drawn. Whole-line `//` comments are dropped from the built page (the sources in js/
// keep every word). Only whole lines, never a trailing comment, never inside a string or a `template` (the
// shaders in js/fxgl.js keep theirs): the code itself reaches the page byte for byte, so anything that reads a
// function's own text (a harness's toString) sees what it always saw. tests/page-weight.cjs holds it.
function stripLineComments(src) {
  const out = []; let i = 0, ls = 0, inS = null, inBC = false, depth = [], lineStart = true, drop = false;
  const top = () => depth[depth.length - 1];
  while (i <= src.length) {
    const ch = src[i], nx = src[i + 1];
    if (ch === '\n' || i === src.length) {
      if (!drop) out.push(src.slice(ls, i));
      if (inS === "'" || inS === '"') inS = null;
      ls = i + 1; lineStart = true; drop = false; i++; continue;
    }
    if (lineStart && (ch === ' ' || ch === '\t' || ch === '\r')) { i++; continue; }
    if (lineStart) {
      lineStart = false;
      if (!inBC && !inS && top() !== 'T' && ch === '/' && nx === '/' && src[i + 2] !== '#') { drop = true; i = src.indexOf('\n', i); if (i < 0) i = src.length; continue; }
    }
    if (inBC) { if (ch === '*' && nx === '/') { inBC = false; i += 2; continue; } i++; continue; }
    if (inS) { if (ch === '\\') { i += 2; continue; } if (ch === inS) inS = null; i++; continue; }
    if (top() === 'T') { if (ch === '\\') { i += 2; continue; } if (ch === '`') { depth.pop(); i++; continue; } if (ch === '$' && nx === '{') { depth.push('E'); i += 2; continue; } i++; continue; }
    if (ch === '/' && nx === '/') { const e = src.indexOf('\n', i); i = e < 0 ? src.length : e; continue; }
    if (ch === '/' && nx === '*') { inBC = true; i += 2; continue; }
    if (ch === "'" || ch === '"') { inS = ch; i++; continue; }
    if (ch === '`') { depth.push('T'); i++; continue; }
    if (ch === '{' && (top() === 'E' || top() === 'B')) { depth.push('B'); i++; continue; }
    if (ch === '}' && (top() === 'E' || top() === 'B')) { depth.pop(); i++; continue; }
    i++;
  }
  return out.join('\n');
}
const files = require('./source-files.json').map(f => stripLineComments(fs.readFileSync('js/' + f + '.js', 'utf8')));
// A PAGE THAT DOES NOT PARSE IS NEVER WRITTEN: one stray quote in one file stops the whole game at its loading
// screen, on every platform at once. Every source, and the joined script the pages carry, must compile here.
{
  const vm = require('vm'), names = require('./source-files.json');
  files.forEach((src, i) => { try { new vm.Script(src, { filename: 'js/' + names[i] + '.js' }); } catch (e) { console.error('build refused: js/' + names[i] + '.js does not parse: ' + e.message); process.exit(1); } });
  try { new vm.Script(files.join('\n'), { filename: 'game-script' }); } catch (e) { console.error('build refused: the joined game script does not parse: ' + e.message); process.exit(1); }
}
let roomAssets='null'; try{roomAssets=fs.readFileSync('assets/roomassets.json','utf8').trim();}catch(e){}
// where every hostile body's eyes are, per cell of its art (tools/eyemap.cjs) — the infection's eye smoke anchors to it
let eyeMap='{}'; try{
  const base=JSON.parse(fs.readFileSync('assets/eyes.json','utf8'));
  let talon={}; try{talon=JSON.parse(fs.readFileSync('assets/eyes-talon.json','utf8'));}catch(e){}
  eyeMap=JSON.stringify(Object.assign({},base,talon));
}catch(e){}
// how far each hostile body is DRAWN beyond its hurt box (tools/bodybox.cjs) — js/solid.js builds the box she cannot walk into from it
let bodyBox='{}'; try{bodyBox=fs.readFileSync('assets/bodybox.json','utf8').trim();}catch(e){}
let lowres='null'; try{lowres=fs.readFileSync('assets/lowres/index.json','utf8').trim();}catch(e){}
const MUS_EXT=/\.(ogg|mp3|m4a|wav)$/i, musFiles={}; try{for(const f of fs.readdirSync('assets/music').sort()) if(MUS_EXT.test(f)) musFiles[f.replace(MUS_EXT,'')]='assets/music/'+f;}catch(e){}
const VID_EXT=/\.(mp4|webm|mov)$/i, vidFiles={},vidAlt={}; try{for(const f of fs.readdirSync('assets/video').sort()){if(!VID_EXT.test(f))continue;const b=f.replace(VID_EXT,'');if(/\.webm$/i.test(f))vidAlt[b]='assets/video/'+f;else vidFiles[b]='assets/video/'+f;}for(const k in vidAlt)if(!vidFiles[k]){vidFiles[k]=vidAlt[k];delete vidAlt[k];}}catch(e){}
let vidLight='null';try{vidLight=fs.readFileSync('assets/video/light/index.json','utf8').trim();}catch(e){}
// the AAC copy of every Ogg, for devices that cannot decode Ogg (tools/aactier.cjs; js/media.js audioSrc)
let aacTier='{}';try{aacTier=fs.readFileSync('assets/aac/index.json','utf8').trim();}catch(e){}
const VOX_EXT=/\.(ogg|mp3|m4a|wav)$/i,voxFiles={};try{for(const f of fs.readdirSync('assets/vox').sort())if(VOX_EXT.test(f))voxFiles[f.replace(VOX_EXT,'')]='assets/vox/'+f;}catch(e){}
// GRAVEHORN's parts plates (ART_QUEUE §2bf): the page is told which are on disk,
// and js/gravehorn.js registers only those — nothing names a file that is not there
// every agent rig that has been cut (tools/agentparts.cjs): its anchors, compiled in, so the page
// registers only parts that are on disk (js/agentrig.js)
const agentRigs={};try{for(const d of fs.readdirSync('assets/characters/agents').sort()){const f='assets/characters/agents/'+d+'/rig/rig.json';if(fs.existsSync(f))agentRigs[d]=JSON.parse(fs.readFileSync(f,'utf8'));}}catch(e){}
// THE HUM'S PARTS RIGS (tools/vsparts.cjs): every rig.json on disk, so js/hum-rig.js registers only plates that exist
// THE GEAR SHE WEARS (tools/gearfit.cjs, a preview that is off): the page is told where the per-cell
// table is and which item sprites are on disk; the table itself is fetched only when the preview is on
let gearFit=null;try{const f='assets/characters/hero/gear/anchors.json';if(fs.existsSync(f)){const A=JSON.parse(fs.readFileSync(f,'utf8'));const images={};for(const it of ['boots','jets'])for(const s of A.sprites[it])if(fs.existsSync(s.file))images[s.key]=s.file;if(A.shirtTex&&fs.existsSync(A.shirtTex.file))images[A.shirtTex.key]=A.shirtTex.file;gearFit={anchors:f,images};}}catch(e){gearFit=null;}
// THE SWAMP'S WATER ART (js/drowned.js DC_ART, js/piranha.js): every fired plate on disk in
// assets/characters/swamp/water/ (drum, crate, buoy, lid, plank, pipe, piranha_swim/_leap/_bite) replaces
// its code stand-in; nothing is named that is not there
const swampWater={};try{for(const f of fs.readdirSync('assets/characters/swamp/water').sort())if(/\.webp$/i.test(f))swampWater[f.replace(/\.webp$/i,'')]='assets/characters/swamp/water/'+f;}catch(e){}
// THE KINGDOMS' GROUND ART (js/kingdom-ground.js KG_ART): every piece fired for a kingdom's ground under
// assets/world/<key>/ (ground_body, wall_body, fringe, ledge_s/m/l), keyed '<key>/<name>', handed to
// the page so the engine names only files that are on disk; until one lands the zone's own art stands
const worldArt={};try{for(const d of fs.readdirSync('assets/world').sort()){let fl=[];try{fl=fs.readdirSync('assets/world/'+d).sort();}catch(e){continue;}for(const f of fl)if(/^(ground_body|wall_body|fringe|ledge_[sml])\.webp$/i.test(f))worldArt[d+'/'+f.replace(/\.webp$/i,'')]='assets/world/'+d+'/'+f;}}catch(e){}
const humRigs={};try{for(const d of fs.readdirSync('assets/characters/hum').sort()){const f='assets/characters/hum/'+d+'/rig.json';if(fs.existsSync(f))humRigs[d]=JSON.parse(fs.readFileSync(f,'utf8'));}}catch(e){}
const fxWater=[];try{for(const f of fs.readdirSync('assets/fx/water').sort())if(/\.webp$/i.test(f))fxWater.push(f.replace(/\.webp$/i,''));}catch(e){}
const ghFiles=[];try{for(const f of fs.readdirSync('assets/characters/gravehorn').sort())if(/\.webp$/i.test(f))ghFiles.push(f.replace(/\.webp$/i,''));}catch(e){}
const html=fs.readFileSync('dev.html','utf8'),loader=fs.readFileSync('loader.html','utf8'),editorJs=fs.readFileSync('js/editor.js','utf8');
const SITE='https://zaferdajani.github.io/HZD-99',STUDIO='VibeSolutions';
function seoBlock(fname,lock,forge){if(forge)return '<meta name="robots" content="noindex,nofollow">\n<meta name="viewport" content="width=device-width,initial-scale=1">';const hero=lock==='hero',url=SITE+(hero?'/odyssey.html':'/'),name=hero?'NOSTOS':'CLAWBYTE',tagline=hero?'An Odyssey metroidvania — the long way home to Ithaca.':'A robo-cat metroidvania in the Machine Depths.',desc=tagline+' A hand-built action game that runs in the browser — no install, no account. Explore, fight guardians, earn skills, and find the way through.',img=SITE+'/assets/social/'+(hero?'nostos':'clawbyte')+'.png',ld=JSON.stringify({'@context':'https://schema.org','@type':'VideoGame',name,description:desc,url,image:img,genre:['Action','Metroidvania','Platformer'],gamePlatform:'Web browser',applicationCategory:'Game',operatingSystem:'Any (modern web browser)',author:{'@type':'Organization',name:STUDIO,url:SITE},publisher:{'@type':'Organization',name:STUDIO,url:SITE},creator:{'@type':'Person',name:'Zafer Dajani'},inLanguage:['en','ar','tr','zh','ru'],offers:{'@type':'Offer',price:'0',priceCurrency:'USD',availability:'https://schema.org/InStock',url}}).replace(/</g,'\\u003c').replace(/>/g,'\\u003e');return ['<meta name="description" content="'+desc+'">','<meta name="author" content="'+STUDIO+'">','<meta name="publisher" content="'+STUDIO+'">','<link rel="canonical" href="'+url+'">','<meta name="robots" content="index,follow">','<meta property="og:type" content="website">','<meta property="og:site_name" content="'+name+'">','<meta property="og:title" content="'+name+' — '+tagline+'">','<meta property="og:description" content="'+desc+'">','<meta property="og:url" content="'+url+'">','<meta property="og:image" content="'+img+'">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">','<meta property="og:image:alt" content="'+name+' title screen">','<meta name="twitter:card" content="summary_large_image">','<meta name="twitter:title" content="'+name+'">','<meta name="twitter:description" content="'+tagline+'">','<meta name="twitter:image" content="'+img+'">','<meta name="theme-color" content="#04060a">','<script type="application/ld+json">'+ld+'</script>'].join('\n');}
const buildId=require('crypto').createHash('sha256').update(require('./tools/runtime-asset-digest.cjs')()).update(fs.readFileSync('sw.js')).update(fs.readFileSync(__filename)).update(html).update(loader).update(editorJs).update(files.join('\n')).update(JSON.stringify(heroCore)).update(JSON.stringify(musFiles)).update(JSON.stringify(vidFiles)).update(JSON.stringify(vidAlt)).update(String(vidLight)).update(JSON.stringify(voxFiles)).update(String(roomAssets)).update(String(eyeMap)).update(String(lowres)).update(JSON.stringify(ghFiles)).update(JSON.stringify(agentRigs)).update(JSON.stringify(swampWater)).update(JSON.stringify(fxWater)).update(JSON.stringify(worldArt)).digest('hex').slice(0,12);
const emit=(fname,lock,forge)=>{let shell=html;if(lock==='hero')shell=shell.replace(/<title>[^<]*<\/title>/,'<title>NOSTOS — an Odyssey metroidvania</title>');if(forge)shell=shell.replace(/<title>[^<]*<\/title>/,'<title>THE FORGE</title>');shell=shell.replace('<!--PCN-SEO-->',seoBlock(fname,lock,forge));const out=shell.replace(/<!-- GAME-SOURCES -->[\s\S]*<\/body>/,()=>'<script>window.GAME_LOCK='+JSON.stringify(lock)+'</script>\n'+loader+'\n<script>window.BUILD_ID='+JSON.stringify(buildId)+(forge?';window.EDITOR=1':'')+';window.COMIC_MANIFEST='+JSON.stringify(comicManifest).replace(/</g,'\\u003c')+';window.EMBEDDED_MEDIA='+JSON.stringify(lock==='robo'?heroCore:{})+';window.GAME_LOCK='+JSON.stringify(lock)+';window.MUS_FILES='+JSON.stringify(musFiles)+';window.VID_FILES='+JSON.stringify(vidFiles)+';window.VID_ALT='+JSON.stringify(vidAlt)+';window.VID_LIGHT='+vidLight+';window.VOX_FILES='+JSON.stringify(voxFiles)+';window.AAC_TIER='+aacTier+';window.ROOM_ASSETS='+roomAssets+';window.EYE_MAP='+eyeMap+';window.BODY_BOX='+bodyBox+';window.LOWRES='+lowres+';window.GH_FILES='+JSON.stringify(ghFiles)+';window.AGENT_RIGS='+JSON.stringify(agentRigs)+';window.HUM_RIGS='+JSON.stringify(humRigs)+';window.SWAMP_WATER_ART='+JSON.stringify(swampWater)+';window.FX_WATER='+JSON.stringify(fxWater)+';window.WORLD_ART='+JSON.stringify(worldArt)+';window.GEAR_FIT='+JSON.stringify(gearFit)+'</script>\n<script>\n'+files.join('\n')+(forge?'\n'+editorJs:'')+'\n</script>\n</body>');fs.writeFileSync(fname,out);console.log(fname+' built ('+lock+(forge?'+forge':'')+'):',(fs.statSync(fname).size/1048576).toFixed(2)+'MB');};
emit('index.html','robo');emit('odyssey.html','hero');emit('forge.html','robo',true);emit('forge-odyssey.html','hero',true);
