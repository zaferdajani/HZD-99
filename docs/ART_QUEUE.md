# THE GENERATION QUEUE

Briefs that are **written and ready to fire** but whose plates do not exist yet.
Still images and 3D only — as of 2026-09-11 the fleet split into separate
ART / AUDIO / VIDEO sessions (CLAUDE.md, THE SESSION FLEET); music and voice
briefs now queue in `docs/AUDIO_QUEUE.md`, motion/cinematic briefs in
`docs/VIDEO_QUEUE.md`. Older entries below that read as video or audio work
predate that split and are historical record, not misfiled.

This file exists because of a specific waste: when the art connector is not
bound to a session, the work does not have to stop — the expensive part of
generating a plate is deciding exactly what it must be, and that can be done
without a connection. Everything below is finished thinking. Firing it is one
tool call per entry, with the reference named in the entry attached.

**Rules that apply to every entry here** (ART_BIBLE.md §3.2): pure black
background, subject only, no ground plane, no cast shadow, palette named in
words, negatives stated. After it comes back: key it with
`tools/blackkey.cjs`, crush it with `tools/img-crush.cjs`, archive the source
in `assets/source/`, wire it, photograph it, and run `node tests/run.cjs`.

---

## 2cn. GLACIERE ON THE ICE ✱ HER BODY SHIPPED FROM CHATGPT'S SHEETS 2026-12-03, TWO PICTURES WAITING (owner: "flying like a floating leaflet instead of actually unicorn flying ... a unicorn that jumps between ice platforms in a snowy environment" · "It floated without any motions")

She stands, walks, runs and JUMPS between D3's five ice perches now (`js/glaciere-perch.js`), every pose a frame of
ChatGPT's 19 move sheets (`tools/glaciere-cut.py`); the snowstorm that slows the player is drawn from the Frozen
Archives' own generated snow and gust. Two things are not drawn yet, written for ChatGPT on
`docs/logbook/web/glaciere_ice.md` (and in `docs/logbook/chatgpt/CLAWBYTE_CHATGPT.md`, part 00):

- **001 `world.unicorn.perches`** — solid shelves of glacier ice for `assets/world/D/ledge_*.webp`. Until it lands
  the perches are a crown of the Archives' generated ground on a stem (both earlier takes of `world.unicorn.ledges`
  were floating islands with icicles under them, refused).
- **002 `glaciere.fx.tornado`** — the tornado the owner named. NOT in the game: no generated art exists for it.

Reference-only sheets archived and not wired: airgallop, hover, bank, recover, airlance, airshard (the flight-era
studies), hide (concept), end (the combined collapse/rise; the split collapse and purify are wired).

## 2cm. THE WATER'S EFFECTS AND THE FOUNDRY'S MELT ✱ WATER SHIPPED FROM THE PLATES 2026-11-30, SEQUENCES WAITING (owner: "water that has lines in it instead of actual water texture with water effects, maybe some waves" · "splashing sounds, ripple in the water ... I need juice to be in the game for all kingdoms")

Every liquid is drawn from the owner's surface plates now (`js/water.js`, cut by `tools/waterfx.py`). Two
things are stand-ins until fired: the SPLASH is one still per take grown and thinned into eight frames,
and the FOUNDRY'S MELT is the water plates gradient-mapped to molten iron. The six blocks are written for the
browser agent on `docs/logbook/web/waterfx.md` (GPT Image 2.6, Unlimited pack, 8-frame 4x2 sheets on black):
a splash sequence, a wading ripple and wake, a droplet spray, a surface sparkle, the molten surface plate and
a molten splash. When they land: archive in `assets/source/logbook/water/`, cut in `tools/waterfx.py` (the
splash strips keep their 8 frames; the melt plate replaces `melt()`'s derivation), `node tests/run.cjs water`.

---

## 2cl. THE SPIDER CAVE — its depths and its four new spiders ✱ DEPTHS SHIPPED 2026-11-30, SPIDER BODIES BLOCKED ON CREDITS 2026-11-29 (owner: "Think Lord of the Rings, Shelob's spider cave ... They shouldn't be cartoonish. It's a 3D work")

The cave between WAXWARD and WIDOWLOOM (F4 the mouth, FS1-FS3, into F5) plays now with CODE-DRAWN
STAND-INS (`js/hum-spiders.js`, `js/spider-cave.js`, the silk in `js/webs.js`). Each piece has a hook that
takes a fired plate the moment it is on disk, without touching a fight; the hooks read
`assets/characters/hum/<dir>/rig.json` (build.cjs hands it to the page as `window.HUM_RIGS`) and register
`<part>.webp` beside it under a MEDIA key:
- THE SPIDERS (one parts sheet each, the rig-animation brief: one row, wide gaps, limbs straight, a real
  spider converted to plated machine, no outline, chroma field). Dirs `jumper`, `trapdoor`, `orbweaver`,
  `huntsman` (and `dangler`, `spiderling`, which the same painter draws now). Parts, MEDIA keys
  `hsp_<kind>_<part>`: `cephalothorax` (side view, eyes forward; the jumper's two great front eyes),
  `abdomen` (side view: the jumper's pale chevrons, the trapdoor's glossy plain plate, the orb-weaver's
  folium with its white cross, the huntsman's flat mottle), `femur`, `tibia`, `tarsus` (one leg, three
  plates, root on the left, tip on the right: `a`/`b` in rig.json), `fang` (the chelicera). The pose is the
  stand-in's own (`HUM_POSE`), painted by `hspArtPaint`. WHEN A SHEET COMES BACK (the logbook's
  `spiderparts` batch, one row on #00FF00 or transparent): `node tools/spiderparts.cjs <sheet> <kind>`
  cuts it by its pixels into `assets/characters/hum/<kind>/<part>.webp` + `rig.json` (the `a` of each leg
  piece is its thick end, wherever it lay), then `node tools/lowres.cjs && node build.cjs` — no code
  change; `widowloom` is cut the same way and drives WIDOWLOOM (`wdArtReady`). `tests/spiderparts.cjs`.
  Until then the stand-ins were remade 2026-11-30 after "Widow looks like an ant !!!!": a small front body
  on a big abdomen, the knees high, matched to each picture's colours.
- THE DEPTHS AND THE SILK — SHIPPED 2026-11-30 from the logbook's cave set (`assets/source/logbook/cave/`,
  GPT Image 2.6, two takes each): `tools/spidercave-art.cjs` derives `assets/backgrounds/cave/*.webp`
  (MEDIA keys `hsc_*` in js/media.js, no rig.json): the depths and the middle plane of rock (mirrored
  parallax bands), silk drapes, sheet, funnel and orb webs (keyed to alpha from luminance, placed scattered
  in the far dark and as tufts along the roof and the foreground curtain), three straightened strands that
  the gameplay threads are laid with, the orb-weaver's wheel, the floor webs, and the faded spiders that hang,
  climb and walk on their threads. What is still code: the spider BODIES (the parts sheets above).
- THE SIGNATURE TAKES (15 credits each at 480p, a real-spider reference converted to metal): the jumping
  spider's coil and leap; the trapdoor spider bursting from its lid; the orb-weaver plucking its web; the
  huntsman dropping off a ceiling. Show the owner each as a clip with its sheet in.

## 2cj. THE SKILL EFFECTS ✱ READY FOR GROK 2026-11-30 (owner: "the line coming up from the character instead of the actual power, which has its own special effects")

`docs/logbook/web/skillfx.md` (from `tools/skillfx-web.cjs`): nine generated effect sheets on the Unlimited pack, 8 frames
each on black, style-anchored on her own claw-light sheet: Rising Cut's launcher arc, Purifier Plunge's floor
shock, Purity Edge's cleansing cut, Quantum Claw's wave, Long Rake's full arc, the EMP bolt, the thruster burst,
Predictive Reflex's deflection, the Returning Blade's spin. When they come back: cut with `tools/gridstrip.cjs`,
draw each over its move as light (as `js/bossvfx.js` draws the bosses'), re-film the reels with
`tools/skillreel.cjs` (with the foe's eye-smoke left out — that red trail is what read as "the line"), and
show the owner the cards as clips. Until then the cards show the plain in-game move.

### (the earlier note, 2026-11-29: blocked on credits)

The tree's window and every node now play the move FILMED IN THE GAME (`tools/skillreel.cjs`,
`assets/ui/skills/`), and Quantum Claw's wave wears the fired slash sheet. Three pictures are still the
game's own code and need art, in Higgsfield (0.12 credits left) or GPT, at the owner's word:

1. **The EMP bolt** (Overvolt Router's reel, and every EMP in play): today a cyan orb. Brief — *a single
   travelling bolt of electric-cyan energy shot from a small robot cat's paw: a bright white-hot core the
   size of a fist, three to five forked lightning filaments trailing behind it, a faint ring of static at
   its nose; side view, flying left to right; 6 frames in one row on pure black, each frame the same
   bolt flickering (filaments re-strike, core pulses); no ground, no character, no text, no outline.*
   Cut with `tools/fxstrip.cjs`; draw it in `Proj.draw` for the EMP shot as `drawClawWave` does.
2. **Sharp Mind's node** (the tree's root): her standing still with three crest sockets lighting —
   a UI emblem. Brief — *a hexagonal emblem: a small white robot cat's helmeted head in profile, a
   faint violet circuit pattern inside the skull, three diamond-shaped sockets in an arc above it, two
   lit electric-cyan and one dark; flat dark navy ground, soft inner glow, game-UI icon, no text.*
3. **The wall cling's card**: not art — a room. No room has a clear wall with open floor before it that
   the reel can frame without the HUD; film it in the first room that does (`tools/skillreel.cjs`).

## 2ck. THE MOVEMENT KIT ON HER ✱ WAITING ON THE OWNER'S EYE 2026-11-29 (his kit; nothing to fire)

His three wearables (`assets/source/gear/movement_kit`) now REPLACE the part of her each covers (his order of
2026-11-29, of the first cut laid over her: "Instead of wearing the boots should actually replace the parts it
is covering"): her foot is cut out from the ankle down and the boot fills that space, the hide is her torso
plate, the pack is whatever of her back and cape it covers (`tools/gearfit.cjs`, `js/gearworn.js`; held by
`tests/gear-worn.cjs`), behind a switch that is OFF. Re-made clip: `tools/gearclip.cjs` (left as shipped, right
with the kit). What he must judge: to cover her round chibi foot whole, the kit's tall boot has to be drawn
about a third of her height — knee-high in profile, up to her hip seen from the front; a cell where no boot of
that size covers her foot draws its strip's nearest fitted cell instead (a held frame; counted in
`anchors.json` `carried`, listed in its `log`). His calls: switch it on at all; whether boots that size are
right, or the boot wants a lower, rounder shape fired for her foot; the pack's size and seat (`FIT.packH`,
`packDX`, `packDY`); whether his tile may also go in as `hideShirtTex` (that would switch on js/sewer.js's
shirt in the live game — not done).

## 2ch. THE INSECT KINGDOMS ✱ BLOCKED ON CREDITS 2026-11-28 (owner: "add insect kingdoms")

Two new kingdoms on top of the six, THE HUM and THE UNDERLEAF; the whole design, cast and art list is
`docs/INSECT_KINGDOMS.md`. Priced with Higgsfield's estimator: a still 1.25 credits, a 5 s Seedance 2.5
take 15 credits at 480p. About **265 credits a kingdom, ~530 for both**. Every insect is a parts rig with
only its signature move filmed from a real-insect reference. **Fire first, as the proof: HUSHQUEEN alone,
~38 credits** (turnaround, parts sheet, two key poses, THE CALL and her ground phase as takes), and show
the owner her fight as a clip before the rest.

## 2ci. THE HUM'S THREE BOSSES — a parts sheet each ✱ BLOCKED ON CREDITS 2026-11-28 (owner: "once [Higgsfield] has enough credits, we can improve those characters graphics")

WAXWARD (the guard bee, F3), WIDOWLOOM (the black widow, F5) and VENOMSPIRE (the scorpion sage, F7) fight now
as CODE-DRAWN STAND-INS (`js/hum-rig.js`: plates filled in code, posed by a rig — the gait plants every foot,
a turn goes round through the head-on view). The pose is kept apart from the painter: every plate is drawn
through `humPart(c, kind, part, …)`, which draws the fired part instead of the code shape as soon as
`HUM_SHEET[kind] = { key, rect: { part: [sx, sy, sw, sh] } }` names a sheet in the manifest. So each needs
ONE parts sheet (about 1 credit, the rig-animation skill's brief, one row, wide gaps, limbs straight):
- WAXWARD: `head` (with the mandibles closed), `thorax`, `abdomen` (gaster, ochre bands, the four wax glands
  on its underside closed), one leg in three plates, one wing; machined plate, no outline, chroma field.
- WIDOWLOOM: `head` (cephalothorax with the chelicerae), `abdomen` (the glossy globe, the red hourglass on
  its underside), one long leg in two plates.
- VENOMSPIRE: `head` (carapace), `back` (the mesosoma, seven bands), `tail0`…`tail6` (or one segment drawn
  once), the telson with its stinger, one claw (chela) open, one walking leg; rust-red corrupted plate.
Then the signature takes (15 credits each at 480p), from a real-insect reference converted to metal:
the guard bee building wax with its mandibles; the black widow dropping on her dragline; the scorpion's
tail strike. Show the owner each fight as a clip with its sheet in.

## 2cg. THE CHARACTER MENU'S OWN ART ✱ BLOCKED ON CREDITS 2026-11-28 (owner: "graphically amazing interface ... like [Silksong's]")

The menu shipped (js/charmenu.js) on art the game already has — the Conduit ring as her crest, her 8-way turnaround, the jets, boots, cell and marble, the crystal sword cut from its canon plates — and the CC0 Wenrexa kit for its cards, rows and sockets. Higgsfield had 0.12 credits, so nothing was fired for it. When credits are in, these would make it the game's own throughout (about 8 credits at GPT Image 2.6 high 1k):

- a parchment-dark backplate for the whole menu: machine schematic engraving, brass and teal, no figures (1)
- seven medallion icons in one style for the pages: equipment, inventory, neural tree, pack, relics, map, system (one sheet, 1–2)
- her crest's own emblem for the ring's heart when she holds claws (1), and an ornate frame for the parts card (1)
- three item icons the game has none for: repair kit, coil, a quest parcel (1 sheet)

## 2cf. THE CRYSTAL SWORD IN EVERY WEAPON STRIP ✱ BLOCKED ON CREDITS 2026-11-26 (owner's order)

Owner, 2026-11-26: "Why are you wasting my tokens on hallucination of wrong versions of the sword and how
it looks in its stages, instead of giving [Higgsfield a] reference using the existing images of the sword
and its shapes?" Every weapon strip in the game shows a sword that is not the crystal sword (a katana,
curved twin blades, a gold gem staff). Re-fire each from the crystal plates (`assets/source/crystal/`:
crystal_single, sword_ground, crystal_double) with her canon element, the strip's own motion as the
MOTION-only reference, GPT Image 2.6 high 1k (1.25 credits a sheet):
- the 25 queued keys in `assets/source/weapons/canon.json` (swings, charges, the joined throw and its
  projectile, the three dives, the held roll, the gate walk/climb/hop, the hatch) — about 31 credits;
- the attack in the air per weapon (single, twin, joined), which has no weapon art at all: she claws in
  the air whatever she holds — about 4 credits.
Move each to `canon` with its job id as it lands (tests/weapon-canon.cjs).

## 2ce. BLOCKED ON CREDITS, 2026-11-20 — the owner's orders that need Higgsfield ✱ READY TO FIRE

Higgsfield balance read **0.37 credits** (one 2k image costs 2; a 3-second
sound effect costs 0.75). Everything below is decided; nothing below can be
made until the balance is topped up. Fire in this order.

1. **THE ALPHA'S VOICE — six sound effects** (owner: *"It sounds like I'm
   listening to piano or electric, whatever, instead of an actual animalistic,
   wolf-like howlings, attacks, vibes"*). Today every Alpha cue in
   `js/audio.js` (`alpha_howl`, `alpha_howl_far`, `alpha_bark`, `alpha_snap`,
   `alpha_claw`, `alpha_leap`, and the pack's `wolf_bite`) is oscillators.
   Model `mirelo_text_to_audio` (0.75 per 3 s). Prompts, each "a real
   recording, one large grey wolf, close microphone, dry, no music, no reverb
   tail longer than half a second": a long rising pack-leader HOWL (3 s); the
   same howl heard across a valley (3 s); a single deep warning BARK with a
   growl under it (1.5 s); a snapping BITE with teeth clack (1 s); a
   lunging SNARL with breath (1.5 s); paws on gravel, a heavy LEAP (1 s).
   Wire through `playBuf('al_<cue>')` the way `beastSound` plays `nf_<cue>`,
   the oscillator line kept only as the not-yet-loaded fallback; then
   `node tools/faststart.cjs` is not needed (audio), but `tests/voice-heard`
   must hear each over the score on a phone.
2. **THE ALPHA'S BOW — the scene after the yield** — *STAGED 2026-11-20 with
   the filmed art it already had (its yield take is a bow; the pack goes down
   on its crouch held low — js/packcall.js, tests/alpha-bow.cjs). The takes
   below would replace the pack's crouch with a true bow; optional.* (owner: *"After finishing
   the alpha should step back, bow down to you as the new alpha ... other
   small wolves will stand behind the alpha and bow to you too ... not as a
   video, but as a gameplay"*). Two filmed strips from the approved Alpha
   plate (`assets/source/beasts/alpha2/`) and the pack plate
   (`assets/source/beasts/wolf2/green_plate.jpg`): `alBow` (12 cells: two
   steps back, forelegs fold, head to the floor, held) and `wolfBow`
   (8 cells, the same bow at the pack's size). Played in A10 by the yield
   (Boss alpha `yield` state), three pack wolves arriving behind him.
3. ✔ **FIRED AND SHIPPED 2026-11-20 — TALLYMAN STRUCK — hit-reaction plates** (two, not three: `agTallyHitHigh` on a blow, `agTallyHitLow` — doubled over with the knee gone, which covers the stagger — on a stagger or the third blow of a quick chain; the rig snaps to them and carries him out; tests/tallyman.cjs) (owner: *"create more artwork of
   being hit instead of hitting a metallic statue that gets pushed backward
   simply"*). Three plates from his own set (`agTally*`): struck high (head
   snapped back, staff arm thrown wide), struck low (doubled over the
   abacus), staggered (one knee buckling). Wired as `agTallyHit1..3`, chosen
   by the blow's height, over the 0.12 s hit-stop the duel now has
   (js/sage-motion.js `hitStop`). The code half shipped 2026-11-20.
4. ✔ **FIRED AND SHIPPED 2026-11-20 — THE CITY GATE, TEXTURED** (re-fired from its own plate as composition reference: armour plate, rust, hinges, the light through the gap; the flat code-drawn leaves that were laid over the painted doors no longer draw once the painting is up; tests/city-gate.cjs) (owner: *"improve the city gate to give it
   more texture ... make it stand out, not fading into the background"*):
   re-fire the city gate plate with the cave gates' material brief.
5. **NULLFANG, SECOND STAGE** (owner: *"when it came to the second stage, it
   is so bad. His graphic is so bad"*): re-fire the phase-two plates from the
   approved first-stage lion.

## 2cd. RATCHET SAYS IT IN COMICS — nine single unlettered panels ✘ WITHDRAWN 2026-11-20 (owner: "It's not about oversaturating the game with images and videos. Certain key moments require videos or images, but that shouldn't be it for the whole [game], unless we're making it to look like a movie game") — do not fire. Chapter one's talk keeps two pictures (the marble comic on the goal, the Volt Pack demo on the first power); tests/text-budget.cjs counts them. Kept below as the record of what was briefed.

The owner, on less reading: *"If there's a way to create small images, shots
to explain what is happening with Ratchet, I would go there instead of typing
it with a small text unreadable"* — then *"When I say pics I meant generated
comics."* Every line Ratchet says in chapter one is shown over a drawn comic
panel above the dialogue box (`drawDlgShot`, js/game.js; `OP_SHOT` and
`LINE_SHOT`, js/opening.js). Three lines already have one and ship with it:
"Bring me marble" and "Not with claws, bring me the marble first" (`r_marble`),
"East: Old Servo" (`r_cell`). (The forge's thanks and the battery going home get none: their films tell
them — "When there is a video no need for comic".) These nine are owed.

**How to fire** (the method of `assets/source/manhua/ch1/game/toolbox-2026-11-15.json`):
nano_banana_pro, 2k, 16:9, two takes each. Each prompt is `SCENE` below, then
the CAST and STYLE paragraphs of `prompts.json` → `panels.drawer` word for
word (elements: hero `467c8e08-8161-483f-a4cf-439875ff04e2`, Ratchet
`795a5cd6-b404-4623-bcc9-2b32351d71ab`, den `44ecbf7f-0326-418f-9cc9-122391cad46f`,
Servo `5549ba09-f898-4022-ab66-5686999059e0`, wolf `7aed7bd4-8738-4765-b953-d623eea6a359`,
alpha `789ff708-5f77-4196-8bfd-5e180e1584d9`). Style reference: the shipped
`toolbox` job `7a08eab6-57c6-4b18-82a6-afd0f09d3886` and `r_cell` job
`b799521d-4e5d-4237-a6b9-178fc5a7ae09`, named as "style only". She carries NO
sword in any of them (the blade is forged later). No light, rim, halo or ring
round any body. Key to `assets/manhua/ch1/game/<name>.webp` at 1600 px, archive
the as-fired takes beside the others, credit in `assets/CREDITS.md`, then add
each to `OP_SHOT` / `LINE_SHOT` and run `node tests/run.cjs text-budget`.

| panel | under the line | SCENE |
|---|---|---|
| `say_pod` | op_r_pod "My pod saves you and heals you." | The den's wall pod, an upright capsule with a glass front, lit cyan from inside; the small cat stands in it, eyes closed, and a crack across her chest plate is visibly closing, its edges drawn together by fine cyan threads. Ratchet, awake with blue eye-lights, stands beside it with one big hand on the pod's frame. |
| `say_winch` | op_r_try "The winch outside is infected. Try your claws." | The street outside the den: a huge rusty yard winch whose hooked iron arm lies across the whole road, purple light pulsing in veins along it and a purple eye-light in its cab. The small cat, tiny in front of it, crouches with her claws out, ready. Ratchet's lit doorway behind her at the left. |
| `say_pack` | op_p1 "It bit you? My Volt Pack stops it." | The den counter: Ratchet leans over it and holds out, in his open palm, a small compact charger box of brass and steel with one glowing cyan window and a short cable; the small cat looks up at it, a fresh scratch with a few sparks on her shoulder plate. |
| `say_scrap` | op_p2 "Yours for 12 scrap." | The same counter: the small cat stands on a stool and tips a pawful of rusty scrap bits onto the wooden counter; Ratchet's big hand slides the charger box across to her. No sign, no letters, no numbers anywhere. |
| `say_heal` | op_r_heal "Hold {HEAL} to heal." | The road: the small cat stands perfectly still, paws at her sides; the charger box is clicked into a port in her back between her shoulder discs and its cyan window glows; a cracked plate on her side closes as fine cyan threads draw it shut. |
| `say_burst` | op_r_winch "Burst the winch with the pack." | THE RELEASE: the small cat throws both paws forward and a jagged burst of cyan-white current leaps from her claws into the purple-veined winch arm; the arm jerks up and lifts clear of the road, purple light breaking off it in shards. Motion lines only along the burst. |
| `say_node` | op_r_node "Solve the monument past the winch." | Past the lifted winch on the street: a tall dark stone obelisk monument with a glowing cyan sigil carved in its face; the small cat reaches up and lays one paw on the sigil, and a few cyan nodes light around it like a puzzle waiting. |
| `say_alpha` | q_ask_alpha_pack (the wolves' Alpha) | THE MEADOW DEN at dusk: the big robot wolf Alpha on a rock, head thrown back in a howl, purple light in its eyes and veins; around it the pack of robot wolves turn their purple eyes the same way. Small in the foreground, the cat watches from behind scrap. |
| `say_camp` | sl_ratchet_moving "Find me at the camp by the lion." | The meadow road at evening: Ratchet walking away from us with his tools and canisters strapped high on his back, toward a small camp — a drum fire and a torn awning — beside the tall barred gate of a great enclosure. |

---

## 2bv. THE CATS LIE DOWN, AND THE ORACLE STANDS ✔ FIRED AND WIRED 2026-11-17 (the Oracle's notice turn and a clean-keyed work take still to fire)

**Fired 2026-11-17** (job ids in `assets/source/README.md`): the cat's fold —
six beats picked off one filmed take, `cheetahDown6`, played over 0.8 s from
the moment her blow binds it (`CHEETAH_ART.down.fall`, `e._fallAt`) and then
held, breathing; the Oracle's RESTING plate and TALK pair (`NPC_TALL.mono.rest`
/ `.talk`); `ch2_b` with UNDERTOW's own figure. `tests/fired-art.cjs` D and E.
What is below is the brief as it was queued.

Three things the owner pointed at on one evening, each of which the code has
taken as far as existing art goes:

- **A cheetah, BOUND** — *"its standing still !!!"* (a downed cat with the
  marker over it). It had no low pose and wore the WARNING plate. It now holds
  the lowest cell of its own filmed landing (`CHEETAH_ART.down`, wolves.js),
  which is a crouch, not a body on its side. Fire: one continuous side-on take
  of the cat folding down onto its chest and flank and lying there breathing —
  8 cells, the last four a loop — facing LEFT, transparent ground, the same
  gold-plated machine cheetah as `cheetah_walk8` (shape reference: that strip).
  Key `cheetahDown8`; wire as `CHEETAH_ART.down` (`once` for the fold, `loop`
  for the breath). The wolves' own lying take is §2cc-ix.
- **The Oracle (mono), as a merchant** — *"the npc needs a lot of improvement to
  be like [Ratchet]"*. It now wears its filmed body everywhere at 188 px
  (`NPC_TALL`), and `tools/shroudback.cjs` puts back the inside of the robe the
  key cut away. What it lacks that Ratchet has: a RESTING plate (powered down —
  screen dead, shroud slack, one standby lamp), a TALK pair (screen showing a
  face of scan-lines, a hand raised), a NOTICE turn, and a work take keyed with
  its dark interior intact so no backing is needed. Same figure as
  `assets/source/npc/mono/work_loop_keyed.webp`, 2k, transparent, facing RIGHT.
- **The chapter-two teaser, `ch2_b`** — *"is this story correct timewise? didnt
  i defeat it?"* The outline in the cable ring reads as the first agent, whom
  she has purified by then. The caption now names UNDERTOW (`pt_keeper`).
  Re-fire the panel with UNDERTOW's own outline (§2bu: a drowned, dripping
  robe, cable-weed hanging from it, water to the knees in a flooded canal) so
  the picture cannot be mistaken for TALLYMAN. Same crop, 1600 x 893.

---

## 2bw. RIGS — one sheet of parts instead of a picture per move ◐ TALLYMAN SHIPS THE MIX 2026-11-17; six agents wait on a parts sheet each (about 1 credit each)

The owner: *"Do you have the ability to animate those agents between those
moves?... instead of generating the artwork for every single move... to
minimize the amount of artwork needed."* **Fired 2026-11-17**: TALLYMAN's
parts sheet (job `0d8bc2f9-5503-480d-a629-1cd36830c30c`, 1 credit, first
attempt) — hood and head, torso, robe skirt, upper arm, forearm and hand, lower
leg and foot, staff. `tools/agentparts.cjs` cuts and anchors it;
`js/agentrig.js` poses it. `tests/agent-rig.cjs`. The method, the brief that
worked and the cloth rules are the `rig-animation` skill.

**His decision, having seen it (2026-11-17): "mix them, rig for motion and
plates for big poses".** TALLYMAN ships that way in GA1D: the rig stands,
walks and travels into every pose; the fired plate holds the pose (skill §5a).
`?rig=0` is plates only, `?rig=1` the rig only.

**To give the other six the same:** one parts sheet per agent, against that
agent's own stand plate, same brief with its own pieces named (about 1 credit
each at 2k medium — the balance was 0.37 when this was written); a row in
`AGENT_RIG_ROOM`; nothing else. Until then they are all plates, as before. A
sleeve that is raised often wants a second, raised forearm on the sheet
(skill §4).

---

## 2bu. THE EYE'S AGENTS — seven bodies, not one ✔ ALL SEVEN FIRED AND WIRED 2026-11-17

**Fired 2026-11-17**, in two rounds (the second on the owner's word after he
saw the first: *"fire the rest of the agents"*): TALLYMAN (GA1D), LEASH (GA2D),
UNDERTOW (GB1D), SLAGFATHER (GC1D), REDACTOR (GD1D), LAPIDARY (GX1D) and PUPIL
(GE1D) each have their own eight states — stand, a filmed walk cut from ONE
stride, exhale, coil, lunge, gather, lock, pure — under
`assets/characters/agents/<name>/`, keyed by chamber in `AGENT_ART`
(js/sage-motion.js) with one height table for both drawings (`AGENT_H`,
`agentHeight`). Masters, job ids and each walk's stride:
`assets/source/agents/` (`jobs.json`). `tests/fired-art.cjs` A and B.
**Not fired for any of them:** the multi-cell LUNGE and EXHALE takes of the
original brief — each is one plate.

The owner, on the second robed duelist: *"it looks exactly like the first one I
fought, which means there is no story behind it... Each one has a fragment that
we need."* And on the first: *"its movement needs a lot of improvement. The
frames need to be better, more. It looks glitchy and fake."*

The code side is done: they are AGENTS now, named (TALLYMAN, LEASH, UNDERTOW,
SLAGFATHER, REDACTOR, LAPIDARY, PUPIL — docs/STORY_CANON.md), and the body
stands one and a half times her height (`EKIND.sage` 58 x 124). All seven still
wear ONE set of plates (`sageStand`, `sageWalk8`, `sageExhale`) at three times
the size they were drawn for, and one eight-cell walk.

Per agent, against the approved stand plate as the SHAPE reference and with its
own silhouette change named in the brief (TALLYMAN: an abacus-frame of counting
beads across the chest and a surveyor's staff; LEASH: chains gathered in one
hand, a collar ring at the hip; UNDERTOW: a drowned, dripping robe, cable-weed;
SLAGFATHER: a crusted iron apron and a ladle; REDACTOR: a blackout-bar visor and
a stylus; LAPIDARY: faceted glass pauldrons and a cutter's wheel; PUPIL: one
great lens where the hood opens):

- a STAND plate and a 12-cell side-on WALK filmed as one continuous take
  (`vidstrip`), not eight separate drawings;
- a 10-cell LUNGE (coil, commit, recover) and a 6-cell EXHALE (the opening);
- 2k, transparent ground, lit from above, facing LEFT.

Archive under `assets/source/agents/<name>/`; wire through `js/sage-motion.js`
(`SAGE_DUEL_PROFILE` is per room already).

---

## 2bs. COMIC PANELS OFF MODEL — re-fire with the canon elements ✔ ALL FIRED AND INSTALLED 2026-11-17

**Fired 2026-11-17** (GPT Image 2.6, 2k HIGH, each against its own refused
panel as the SHAPE reference, the hero as her canon element, NULLFANG against
his studio stand plate, the keeper against TALLYMAN's own stand plate): every
row of the table below, and the four keeper panels (`s_ring`, `s_cleanse`,
`s_cell`, `sage_rev`), which now draw TALLYMAN — abacus, striped robe,
surveyor's staff — and are captioned with his name (`pc_knelt`, `pc_letgo`,
`pc_p_tunnel`, `pn_s_sage`, five languages). `passage_a` stands a machine ring
where the steel slab was. Masters, the refused panels and the job ids:
`assets/source/manhua/refire-2026-11/` (`jobs.json`). The table is the audit as
it was written.

The owner, on the passage panel: *"please, you need to review all the images we
have, analyze them, and see if there's anything like just this one. This one is
for the hero that does not look like our hero from behind. He looks more like a
ninja, not like my hero, like my robot hero."* And on the meeting: *"in the
comics that comes afterwards, he's looking white and does not look like the
actual Nilfang."* And: *"this is not a sage, so you should change this image.
The sage is the protector of the kingdom, which is Nilfang... This one is an
agent."*

Every panel under `assets/manhua/ch1/game/` was looked at, one by one, against
the canon hero element and NULLFANG's studio plates. What is wrong, by panel:

| panel | what is off | status |
|---|---|---|
| `passage_b` | the hero from behind as a tan hooded cat | **RE-FIRED 2026-11-16** (job `d903567c…`), installed |
| `passage_a` | still shows the steel-slab door the ring gates replaced | **RE-FIRED 2026-11-17**, installed |
| `cv_mouth`, `cv_walk` | the hero as a tan cat, no helmet, no blade | **RE-FIRED 2026-11-17**, installed |
| `d_door`, `d_walk` | the same tan cat | **RE-FIRED 2026-11-17**, installed |
| `f_blade`, `f_strike` | the same; the blade is not her sword | **RE-FIRED 2026-11-17**, installed |
| `fight_a` | the hero off model; NULLFANG lilac | **RE-FIRED 2026-11-17**, installed |
| `break_a` | NULLFANG drawn WHITE | **RE-FIRED 2026-11-17**, installed |
| `f_walk` | NULLFANG ice-blue | **RE-FIRED 2026-11-17**, installed |
| `m_down` | NULLFANG lilac | **RE-FIRED 2026-11-17**; **deleted 2026-11-30**: the meeting no longer touches her, so the panel of her in the scrap went with the swipe |
| the keeper's kneeling panel | captioned and drawn as "the sage": he is the Eye's AGENT (see STORY_CANON) | **RE-FIRED 2026-11-17** as TALLYMAN, with the three panels after it |

Brief for each: the panel's own composition kept (use the existing panel as the
SHAPE reference), the hero embedded as `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`,
NULLFANG from `assets/source/beast/` studio plates as the STYLE reference —
gunmetal and violet, never white. 1600 px, 16:9, unlettered. Archive each as
`assets/source/manhua/refire-2026-11/<panel>.webp` with the refused panel
beside it as `<panel>_before.jpg`.

---

## 2br. GRAVEHORN'S TURN at full quality ✔ FIRED AND WIRED 2026-11-17 (his phase-two plates still to fire)

**Fired 2026-11-17** at 2k HIGH: three-quarter, head-on and REAR three-quarter
(job `162d01c2-6d32-44e0-bc6d-108d20cfc665`) and a tail-on plate
(`df985622-6430-42d5-afce-cd08a95ee7d8`). Every second turn now goes round
AWAY from the camera through the rear and tail-on views (`b.turnAway`,
`GH_TURN.turn_rear` / `.turn_tail`). `tests/turn-roar.cjs` A2.

The turn plate in the game was fired at 1k MEDIUM on the last half-credit and
keyed hard to lose a haze. Fire it again at 2k HIGH against the same design
plate (job `0e24ded2-51c3-4033-b84b-ca8b19818195`): the same two views —
three-quarter and head-on, standing, facing LEFT — plus a REAR three-quarter so
a turn away from the camera has its own picture. Cut with `tools/ghturn.cjs`;
`GH_TURN` in `js/gravehorn.js` holds the anchors, and `tests/turn-roar.cjs`
measures the result.

---

## 2bt. PLATFORMS AS OBJECTS — one plate set per zone ◐ THREE ZONES FIRED AND WIRED 2026-11-17 (city, caves, Conduits); Foundry, Glacier, Prism to fire

**Fired 2026-11-17**: a gantry grating for the city (zone A), a rock shelf for
every cave, a cable tray for the Conduits (zone B) — three lengths each on one
plate, cut and measured by `tools/platobj.cjs` into `assets/tiles/platobj_*`.
`PLAT_OBJ` / `platObjFinish` (js/game.js) lay the object over the finished tile
layer in place of the slab. `tests/fired-art.cjs` C. **Still to fire: zones C,
D, E** (a slag crust, an ice shelf, a glass ledge) — one plate each, 2.75
credits; add the row `tools/platobj.cjs` prints to `PLAT_OBJ`.

The owner: *"the platforms are so translucent, it does not actually indicate a
platform or something that I have to walk on. It should have its own objective
structure drawn and showing."* Every one-way deck is still the engine's
stand-in bar. Per the standing order (structures are Higgsfield's), each zone
needs a deck plate that is an OBJECT from that room's own backdrop: a gantry
grating and a cable tray for the city, a rock shelf with a root for the caves,
a slag crust for the Foundry. Three lengths per zone (2, 4 and 6 tiles), side
on, opaque, transparent ground, lit from above. The code side already removed
the decks that had no reason to exist (`platformHeadroom`, and the cave
shelves); what is left is where a deck is the way up.

---

## 2bq. THE CHEETAH'S STALK, SKID AND BREAK — three filmed takes ✱ QUEUED 2026-11-15 (owner's order, this thread; VIDEO binding, waiting on credits)

The owner: *"Inside the caves, those cheetahs are actually not moving in a good
manner... look for how cheetahs move and then convert it into real movement."*
The MOVEMENT is done in code and shipped (`js/cheetahhunt.js`,
`tests/cheetah-hunt.cjs`): the creep that freezes under her eye, the sprint, the
skid on an overshoot, the withdrawal after a bite, the pacing. Every one of
those wears a picture the cat already had — the filmed walk for the creep, the
gallop for the sprint, the landing strip for the skid. Three of them deserve
bodies of their own, and all three are continuous-motion takes for
`tools/vidstrip.cjs`, same recipe and same canon plate as `cheetahWalk8` /
`cheetahRun6` (side-on, facing LEFT, flat key-colour field, locked camera, feet
on one floor line, no ground, no shadow):

| key | the take | reference to hold it to |
|---|---|---|
| `cheetahStalk8` | the STALK: belly low, shoulders above the spine, head level and dead still, one forepaw placed at a time — 8 frames, loops | a real cheetah's stalk: the body sinks, the head does not bob |
| `cheetahSkid6` | the SKID: hindquarters dropped, forelegs braced straight ahead, claws out, tail thrown up and across as the counterweight — 6 frames, plays once | a real cheetah braking out of a turn; the tail is the whole picture |
| `cheetahBreak5` | the BREAK: from the stalk crouch into the first gallop stride, spine uncoiling — 5 frames, plays once before `cheetahRun6` | the launch out of cover: hind legs drive first |

Wiring when they land: `CHEETAH_ART` rows in `js/wolves.js`; the stalk replaces
the walk strip while `e.hunt && !e.running`, the skid replaces the landing
strip while `e.skidT > 0`, the break plays on the frame `e.running` turns on.
Nothing in `cheetahhunt.js` changes. Until they land the cat is correct in
motion and borrowed in pose; it is not a stand-in drawing, so nothing
procedural is waiting to be replaced.

## 2bp. THE RING GATES — every walk-in passage is a machine ring ✔ FIRED AND WIRED 2026-11-15 (owner's order, this thread)

The owner on the outline arches that first answered "the doors fade into the
background": *"You have all the tools to build up awesome doors, and you end up
with neon doors?... We are in a universe full of robots... something that looks
like a Stargate."* The outline pass (`drawDoorSigns`) is deleted. In its place:

| plate | job | stands at |
|---|---|---|
| `backgrounds/ring_quarry.webp` | `94c0203a` | the keeper's maintenance passage, CV3 ↔ GA1T |
| `backgrounds/ring_meadow.webp` | `36e2377d` | every passage out of the meadow's open rooms (A5 → CV1, A4 → GA1) |
| `backgrounds/ring_den.webp` | `0a219dfd` | the Wolf King's den, A2 ↔ A10, and the grotto door inside it |
| `backgrounds/ring_cave.webp` | `378bae95` | every passage inside a cave or grotto, all kingdoms |

GPT Image 2.6, 1:1, transparent, `gate_conduits.jpg` as style reference. True
alpha and a closed ring on all four; `tools/ringgate.cjs` cuts the shipped copies
and measures each opening into `RING_GATE` (js/game.js). The field in the ring is
the engine's light — live in its place's colour, GOLD on the door the errand goes
through, DEAD while the passage is buried — so one plate carries all three states.
`tests/ring-gate.cjs` holds it. Archive: `assets/source/gates/ring_*`.

**Still owed, in firing order:**
1. **The five guardian gates' openings.** `gate_{conduits,foundry,archives,nest,deep}.jpg`
   are opaque rectangles with a painted interior, so they cannot take the live
   field. Re-fire each on a transparent ground with an EMPTY opening (same brief
   shape as above, its own kingdom's monument as the shape reference), run
   `tools/ringgate.cjs`, add the row.
2. **The shop fronts are not rings and should not be** — a stall is a building.
3. **STORY session:** the comic page `passage` (js/panels.js) still draws the
   quarry door as a riveted steel slab. Re-fire it with `ring_quarry.webp` as the
   door's reference.

## 2bo. THE SEALS' CUTS — six crest arcs over her swing ✱ QUEUED 2026-10-12 (code session, handoff Part 2 C1)

A seal of two or more sockets now changes how she fights (`CREST_ATTACK` in
`js/game.js`, `docs/CRESTS.md` "Seals that change how she fights"), and the
player sees which: over every weapon's own cut the slash layer draws one
crescent in the seal's tint, sized from the box the swing really has
(`drawCrestEdge` in `js/entities.js` — a procedural additive stand-in, the one
function these plates replace). Fire them as ENERGY ON BLACK, like the
supercharge effects (§2az): pure black background, the arc only, no hand, no
weapon, no body, no ground; it is composited with `lighter`, so black is
transparent and the core may blow out to white. Each strip is drawn facing
RIGHT, the arc's outer rim touching the right edge of the cell (the code puts
that rim on the cut's reach), its chord vertical and spanning the cell's
middle 80 % (the code stretches it to the cut's width).

| key | seal / style | tint (core → rim) | the arc's character | cells |
|---|---|---|---|---|
| `crestCutReach` | Sharpened Claws — Long reach | acid green `#2dff1e` | a long thin crescent with a needle-sharp leading point; the edge of a cutter's blade | 6: gather → open → full → thin → wisp → gone |
| `crestCutSlam` | Thick Plating — Heavy slam | slate `#5c7aa8` | a broad, flat-faced wedge of force, almost a slab, with a dust-like grain on its trailing side | 6, the same beats, held one cell longer on "full" |
| `crestCutQuick` | Actuator Overclock — Quick swipes | pink `#ff9be0` | a short flick, two parallel hair-thin streaks, motion-blurred | 6 |
| `crestCutLunge` | Phase Coil — Lunge | lavender `#b8a0ff` | a crescent that smears BACKWARD into an after-image trail, as if the cut arrived ahead of her | 6 |
| `crestCutRooted` | Insulated Soles — Rooted | teal `#16a596` | a crescent with a heavy base, small arcs of grounding current crawling along its inner rim | 6 |
| `crestCutTwo` | Emergency Restart Unit — Two-beat | moss `#69872d` | a crescent with a second, fainter echo arc 15 % inside it — the restart's double pulse | 6 |

One 6×6 sheet (rows = seals in the order above, columns = the six beats),
each cell square, 256 px master. Negatives: no red, no amber, no lime, no
gold glints (the registry reserves them — `docs/combat/GLOBAL_REGISTRY.md` §2,
"Crest cuts" lists these six tints), no sparks that read as a hostile hit, no
text, no frame.

Wire: key with `tools/blackkey.cjs`, archive in `assets/source/`, add the six
keys to the media manifest; in `drawCrestEdge` blit the cell at the swing's
progress (`1 - sv.t / sv.t0`), rotated to `sv.ang`, scaled so the rim lands on
`sv.reach` and the chord spans `2 × sv.half`, keeping the stroked crescent as
the fallback; derive the low tier with `tools/lowres.cjs` (RULE ZERO).
`node tests/run.cjs crestfight slashlayer glowcost`.

---

## 2bm. THE LOADOUT FRAMES — arm hex, crest diamond, relic seal ✱ QUEUED 2026-10-12 (code session, handoff Part 2 C2)

Arms, crests and relics are colour-coded on every screen now (shop, Gear /
Tokens, relic case, pause rows, item cards, the HUD row, the suit seat on the
touch wheel) — each system one hue and one frame SHAPE, registered in
`docs/combat/GLOBAL_REGISTRY.md` §2 "UI loadout". The frames are stroked
procedural stand-ins (`drawLoadoutFrame` in `js/loadout.js`, the one function
these plates replace). Fire them as UI ornaments: pure black background, the
frame only, centred, front-on, no perspective, no glow halo baked in (the game
adds its own), machined metal with an enamel inlay in the system's hue, worn
like her own plating — the same hand as the suit badges, not a fantasy-RPG gilt.

| key | frame | hue (enamel) | states (one cell each) | sizes |
|---|---|---|---|---|
| `loFrameArm` | pointy-top HEX bezel, bolt-head chamfer on each corner | coral `#ffb4a5` (was rose `#ff45b4`, retired 2026-10-12: ΔE 9 from Kingdom X's glow) | filled (lit inlay), empty (inlay dark, rim intact), locked (rim only, dull) | 128 px master; HUD cut at 36 px |
| `loFrameCrest` | DIAMOND socket, a stepped inner bevel the crest jewel sits in | cobalt `#4a7bff` | filled (jewel seated), empty (open socket), locked | 128 px master; HUD cut at 20 px |
| `loFrameRelic` | ROUND double-ringed SEAL, a ring of eight small rivets between the rings | trail green `#4fe36a` | filled (inlay lit), empty, locked | 128 px master; HUD cut at 20 px |

Nine cells: one 3×3 sheet (rows arm / crest / relic, columns filled / empty /
locked) is the cheapest fire. The centre of each frame stays EMPTY — the game
draws the arm's element glyph or the relic's icon inside it. Silhouettes must
stay distinct at 20 px with the colour removed (photograph a greyscale cut
before wiring: hex, diamond, seal must not blur together).

Wire: key with `tools/blackkey.cjs`, archive in `assets/source/`, add the
three keys to the media manifest, and in `drawLoadoutFrame` blit the cell for
`(kind, state)` at `2r × 2r` when the sheet is loaded, keeping the stroked path
as the fallback; the HUD cut comes from `tools/lowres.cjs` (RULE ZERO).
`node tests/run.cjs loadout tap glowcost`.

---

## 2bl. CONTEXT IDLES — the last core, the wind, the updraft ✱ QUEUED 2026-10-11 (code session, handoff Part 2 D5)

Her idle is one authored strip plus scripted fidgets. Three context idles,
fired like `hzdIdle` (black background, side view facing right, whole body,
no ground, canon element `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`):

| key | cells | the idle | trigger |
|---|---|---|---|
| `idleLowCore` | 6 | on her last core: shoulders down, weight on one leg, the pack's light guttering, a hand to her chest | `cores <= 1` while idle — **live now**: the pack already sputters (sparks + an eye-light dip, `Player.update`), this strip replaces the standing body |
| `idleWind` | 6 | leaning into a side wind, scarf streaming, ears flattened, eyes narrowed | idle within a vent's blast — **needs a world source**: no room has a wind vent yet; a kingdom/TERRAIN session adds the vent object, then the trigger is its rect |
| `idleUpdraft` | 6 | hovering slightly on rising air, scarf and tail lifted, paws loose | idle over an updraft column — **needs a world source** the same way |

Wire `idleLowCore` into the idle branch of `drawRoboPlate` (in place of `HERO_IDLE` when `cores <= 1`);
`node tests/run.cjs face hero artbible`.

---

## 2bk. HER VISOR, ACTING — mood plates for the eye lights ✱ QUEUED 2026-10-11 (code session, handoff Part 2 D4)

`drawHeroEyes` repaints her two eye-lights per mood (HERO_MOOD: calm, happy,
excited, determined, angry, sad, hurt, curious, weary, and now effort, relief,
afraid) as procedural ellipses over the plate's baked pair. They read, but
they are shapes, not a face. Fire a VISOR SHEET: her visor band alone, front
three-quarter as on the idle plate, one cell per mood, eye-lights in the cyan
`#37ffd0` with a white-hot core, on black, canon element
`<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>` for the visor's exact shape.

| cell | mood | the lights |
|---|---|---|
| 0 | calm | two soft ovals |
| 1 | effort | squeezed hard, one tighter than the other, a strain flicker in the glow |
| 2 | relief | soft, slightly drooped at the outer corners, half-lidded |
| 3 | afraid | wide, round, lifted at the outer corners, a tremble in the light |
| 4 | hurt | screwed shut, two bright slits |
| 5 | determined | narrowed, inner corners down |
| 6 | happy | the ^^ smile, shut upward |
| 7 | weary | guttering, low, outer corners down |

Wire as a `visorFx` media key sampled by `heroMood()` in `drawHeroEyes`, keeping
the ellipse path as the fallback while the sheet loads; `node tests/run.cjs face hero artbible`.

---

## 2bj. THE TRANSITION SET — six strips between the poses she already has ✱ QUEUED 2026-10-11 (code session, handoff Part 2 D3)

`HERO_TRANS` (js/entities.js) covers land, skid, dash, hurt, heal and guard;
everything else cuts straight from pose to pose. Each strip below is a short
in-between, fired like `transLand` (black background, side view facing right,
whole body, no ground, canon element
`<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>` in every prompt), cut to cells
with the existing strip tool. The trigger column is the wiring contract: the
event already exists in the engine, so wiring is one `HERO_TRANS` row (plus, for
the turn, the 0.14 s timer it names).

| key | cells | the in-between | trigger (already in the engine) |
|---|---|---|---|
| `transTurn` | 4 | standing turn-in-place: weight shifts back, head leads, body follows, tail whips round | `face` flips while `on` and `|vx| < 60` (new timer `turnT`, 0.14 s, set on that flip) |
| `transWallAir` | 4 | kick off a wall: crouched against it, shove, body uncoils away into the air | wall jump (`flipT = FLIP_DUR` at the wall-jump line in `Player.update`) |
| `transFallRun` | 4 | landing at speed into the run: no full squash, one paw catches, she rolls into the stride | `col.d` with `wasFalling > 420` and `|vx| > 200` (`landT` path, run branch) |
| `transAtkRec` | 3 | attack recovery: the paw drawn back in, shoulders settle, ready stance | `swingVis` ending (`atkCD` tail after the strike) |
| `transGrapThrow` | 4 | the claw throw: arm snaps forward, cable pays out from the pack | `player.grap.st === 'throw'` |
| `transGrapReel` | 3 | being reeled: body stretched toward the anchor, claws forward, legs trailing | `player.grap.st === 'pull'` (today it borrows the dash plate) |
| `transGlideIn` / `transGlideOut` | 3 + 3 | the glide (handoff B3, when it ships): scarf/jets open, then fold | the glide state (B3) |

Silhouettes must differ from both neighbouring poses (artbible IoU ≤ 0.86);
`node tests/run.cjs hero-move-coverage artbible` after wiring — the coverage
harness prints how many of these are fired.
## 2bn. FURNACE CHOIR — the bellows, the drop, and the bell's own pose ✱ QUEUED 2026-10-12 (code session, handoff Part 2 A5)

His new move set (`js/furnace-fight.js`, `docs/combat/BOSS_FURNACE.md`) ships
on the owner's existing sheet: the bellows' breath and blast rock and lunge the
IDLE figure, the drop gathers and flies the FLY figure, and every opening is
the slumped IDLE under the sheet's own warm-shadow copy. That passes the
silhouette and hue laws (`tests/artbible.cjs`: IoU 0.41–0.63 between the new
states, every tell +14–37 points of amber over rest) — but a transform of a
standing drawing is not a pose, and two older tells still SHARE one: the hymn
and the forge bell both rear into the HERO figure. These plates fix that.

Reference: attach the archived source plates in `assets/source/furnace/`
(`idle.jpg`, `fly.jpg`, `hero.jpg`) and match the sheet exactly — the same
corrupted mecha dragon, chrome-and-bone plating and molten orange seams, art
FACING RIGHT. Preserve the eye geometry but paint no eye emission: as an
infected boss, FURNACE receives the established PURPLE eye and trail at runtime,
not red baked into a plate. Pure black background, whole body, side view, no
ground plane, no cast shadow, no fire or glow painted in (the cone, the steam
and every light are procedural and must stay so — ART_BIBLE: additive light is
never generated).

| plate | archive as | what it is | replaces in `drawFurnaceBody` |
|---|---|---|---|
| breath | `assets/source/furnace/breath.jpg` | THE BELLOWS' TELL: sat back hard on the haunches, chest thrust up and OPEN — the breast plates lifted apart on their hinges to show the core cavity — head drawn back and up, jaw shut, wings half-raised and pressed back | `ventwarn` (today: idle scaled 0.9 × 1.1, tilted back) |
| blast | `assets/source/furnace/blast.jpg` | the backdraft going off: lunged forward low, forelegs braced wide, the opened chest pushed toward the viewer's right, jaw dropped, wings flung back | `vent` (today: idle tilted forward) |
| spent | `assets/source/furnace/spent.jpg` | EVERY OPENING: slumped, head hanging to the floor, wings drooped open on the ground, the chest plates shut and dull — a furnace gone cold | `recover` after the vent/drop, `stagger`, `daze` (today: idle + the dark copy) |
| gather | `assets/source/furnace/gather.jpg` | THE DROP'S TELL: crouched to spring, haunches loaded, wings raised high and cupped above the back, head low, looking UP | `dropcrouch` (today: FLY figure squashed) |
| dive | `assets/source/furnace/dive.jpg` | falling nose-first, wings swept back flat, all four claws reaching down | `dive` (today: FLY figure rotated) |
| bell | `assets/source/furnace/bell.jpg` | THE FORGE BELL'S TELL, so it stops sharing the hymn's: standing tall on the hind legs, one forepaw raised and striking his OWN chest plate like a clapper, head tipped up, wings closed | `forgebell` (today: the HERO figure, the hymn's pose) |

Wiring notes: composite each keyed plate into `assets/characters/dragon_parts.webp`
(`tools/lowres.cjs` regenerates the low tier), add its rect to `DRG_P` under
the SAME key as its archive file (the archive rule in `tests/artbible.cjs`),
and swap the branch's `drgFig(c, 'idle'|'fly'|'hero', …)` for the new key.
Feet stay bottom-anchored at the origin. Then add `forgebell` to the FURNACE
cast in `tests/artbible.cjs` with a `['hymn', 'forgebell', 0.86]` pair and run
`node tests/run.cjs artbible furnace infection-roster` (every plate must carry
his infection eye — `infEyeArt` is called by `drgFig`; mark the eye on the new
key in `js/infection-eyes.js` if the pose moves the head).

---

## 2bi. VOLT SOAR — the launch and the rise ✱ QUEUED 2026-10-11 (code session, handoff Part 2 B2)

UP + claw on the ground launches her straight up six tiles (`js/soar.js`); it
borrows the double-jump pose and draws its exhaust as sparks. Embed the canon
element `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`; black background, whole
body, side view facing right, no ground.

| plate | key | what it is |
|---|---|---|
| soar | `hzdSoar` (3 cells) | cell 0 the crouch-and-fire (pack vents flaring downward, claws tucked); cell 1 the rise, body straight as a spear, claws raised overhead to cut; cell 2 the crest, body uncurling at the top of the arc |

Wire into `HERO_TRANS` while `player.soar` is set, then `node tests/run.cjs soar artbible`.

---

## 2bh. THE PARRY — her perfect guard, the counter, and the clash ✱ QUEUED 2026-10-11 (code session, handoff Part 2 A4)

The parry shipped on stand-ins (`js/parry.js`): the clash flare, the lime glint
on a parryable blow and the counter's cross-cut are procedural LIGHT and stay
that way (ART_BIBLE: additive glow is never generated). What is missing is HER:
the turn and the answer currently reuse the guard plate and the dash pose.
Embed the canon element `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>` in every
prompt; black background, whole body, side view facing right, no ground.

| plate | key | what it is |
|---|---|---|
| parry turn | `hzdParry` (2 cells) | cell 0: the brace snapping forward into the blow, forearm plate angled to deflect, weight on the front paw; cell 1: the follow-through, plate swept outward, body opened for the answer |
| counter | `hzdCounter` (3 cells) | the Cross Stitch answer: a low lunge, both claws crossing in an X, then the recovery stance |

Silhouettes must differ from `hzdGuard` (artbible IoU ≤ 0.86). Wire into
`HERO_TRANS` (state `parry` while `counterT` is open, `counter` while
`counterAct` runs) and run `node tests/run.cjs guard artbible`.

---

## 2bg. THE GRAPPLING CLAW — head, cable, throw strip, latch sparks ✱ QUEUED 2026-10-11 (code session, from docs/handoff/GRAPPLE_AND_IMPROVEMENTS.md Part 1)

The claw shipped live on stand-ins: the cable and claw head are drawn in code
behind her body (`grapDraw` in `js/grapple.js`), and the reel borrows her dash
plate (`heroState` returns `dash`). Owner reviews each plate before it is keyed;
wire into `HERO_TRANS` and `grapDraw` only after approval.

| # | file | what | model |
|---|---|---|---|
| 1 | `assets/characters/gear/grap_head.webp` | the claw head alone: three hooked brass-and-steel talons on a cylindrical socket, a cyan lit seam, side view pointing RIGHT, pure black bg | gpt_image_2_5, ref her canon element `467c8e08…` for materials |
| 2 | `assets/characters/gear/grap_cable.webp` | a 1-tile repeating cable segment: braided steel with a cyan core thread, horizontal, tiles seamlessly left-right | gpt_image_2_5 |
| 3 | `assets/characters/hero/grap_throw.webp` | a 4-cell strip (one row): HZD-99 throws the claw from her wrist — wind, fling, follow-through, recover — side view facing RIGHT, same scale as her run strip | nano_banana_pro with the canon element |
| 4 | `assets/characters/hero/grap_reel.webp` | optional 2-cell reel pose: body stretched toward the anchor, cape streaming back (the dash plate stands in until then) | nano_banana_pro with the canon element |
| 5 | `assets/fx/grap_spark.webp` | latch-spark sheet, 4 cells: the bite on stone (orange sparks + grit) and on metal (white-cyan sparks) — drawn as objects with a dark base, NOT additive light | gpt_image_2_5 |

Rules: pure flat black backgrounds, no ground, no shadow, no text; key with
`tools/blackkey.cjs`; archive in `assets/source/grapple/` with job ids.

---

## 2bf. GRAVEHORN — the Eye's rhino, the marble's guard (chapter one boss) ◐ PHASE ONE FIRED AND WIRED 2026-11-15 — phase-two plates and the four panels still owed

**Landed 2026-11-15** (owner: "the rhino looks so fake... it's the same box"): rows 1–11
below are in the game — `design` (job `0e24ded2`), a body-and-heads sheet (`0d8755d3`),
and the horns, leg segments, a separate level HOOF and the tail cut from the design by
`tools/ghparts.cjs`, which also prints every anchor row. Archive and what was refused
for lack of credits: `assets/source/gravehorn/provenance.json`.

**Still owed, in firing order (needs credits — the balance was 1.12 when this was written):**
1. **Rows 12–15, phase two**: `body2`, `head2`, `horn_big2`, `horn_small2` as edits of
   `assets/characters/gravehorn/{body,head,horn_big,horn_small}.webp` — same silhouette
   exactly, plates blown open, molten cracks, jet vents. Until then phase two is light
   on the phase-one plates (`drawGravehorn`), which reads but is not a new body.
2. **A true hind leg** (`hleg_up`, `hleg_low`): the design hides it behind the far leg,
   so the hind legs wear the foreleg's plates.
3. **Rows 16–19**, the four comic panels, with `design.webp` as his reference.

The original brief, kept:


**The owner, 2026-10-11:** *"a very dangerous, evil rhino that works under the
robot that stole the mother's song ... let it introduce itself as its right hand
or its soldier ... this rhino shoots missiles as its horn leaves its body. It
charges at you to hit you with the horn ... second phase will have an advanced
rhino with two horns being shot, the small and the large ... it can kick if
you're standing behind it."* And: *"send this rhino's concept to the artwork
agent to generate it through Higgsfield."* The code session is building the
fight now (`js/gravehorn.js`, CV3) on stand-in silhouettes that each plate below
replaces the moment it lands — every renderer guards "the sheet is not here yet".

**Who he is.** GRAVEHORN, *First Soldier of the Eye*. Not infected by accident:
the Eye's own heavy trooper, posted in the quarry (CV3) to guard the raw marble
— the one thing that can make a blade that cures. A huge armoured robot
RHINOCEROS, about 2.2× her height at the shoulder and 3.6× her height long. A
war machine, not an animal in armour: riveted gunmetal and blackened bronze
plate, a heavy shoulder hump of layered armour, hazard-red markings, one
glowing RED eye per side in a deep brow slot, a mouth grille. TWO horns sit in
SOCKETS on the snout: a huge curved front horn and a short rear horn — each
horn is a separate weapon with a small rocket nozzle hidden in its base,
because his horns LEAVE HIS BODY as missiles and slot back in.

**Palette, in words:** gunmetal grey, blackened bronze, oiled steel; hazard red
stripes; eyes and nozzle glow RED-ORANGE; horn tips bone-ivory. Phase 2 adds
molten red-orange cracks and jet vents. No cyan anywhere until he is beaten.

**Rules for every plate:** strict SIDE VIEW facing LEFT, pure flat black
background, subject only, no ground, no cast shadow, no text, one key light
from upper left, same scale and same light across all parts (fire parts as
edits WITH THE DESIGN PLATE ATTACHED as the reference, so shape and paint
match). Separate parts must be complete where they are hidden by the body
(overdraw the joint ends), cut flat at the joint.

| # | file (`assets/characters/gravehorn/`) | what | model |
|---|---|---|---|
| 1 | `design.png` (archive only) | full body, standing, both horns seated — THE reference | nano_banana_pro 2k, 16:9 |
| 2 | `body.webp` | torso barrel + shoulder hump + back plates; no head, no legs, no tail | gpt_image_2_5 edit of #1 |
| 3 | `head.webp` | head + neck stub, jaw shut, horn SOCKETS EMPTY (no horns) | gpt edit |
| 4 | `head_roar.webp` | same head, jaw open roaring, eye flared, sockets empty | gpt edit |
| 5 | `horn_big.webp` | the big front horn alone, base nozzle visible | gpt edit |
| 6 | `horn_small.webp` | the small rear horn alone, base nozzle visible | gpt edit |
| 7–10 | `fleg_up`, `fleg_low` (with hoof), `hleg_up`, `hleg_low` (with hoof) | the four leg segments, cut flat at joints | gpt edits |
| 11 | `tail.webp` | short armoured tail | gpt edit |
| 12–15 | `body2`, `head2`, `horn_big2`, `horn_small2` | PHASE 2 "advanced": armour plates blown open, molten red cracks, jet vents along the spine, horns war-tipped red | gpt edits of 2/3/5/6 |
| 16 | `assets/manhua/ch1/game/gh_intro_a.webp` | panel: he bursts out of the quarry dust in front of the glowing marble rock, towering over the tiny cat (canon element `467c8e08…`) | nano_banana_pro 2k 16:9 |
| 17 | `…/gh_intro_b.webp` | panel: close-up of his head, red eye, horn raised, sneering (caption: he introduces himself) | nano 2k 16:9 |
| 18 | `…/gh_phase2.webp` | panel: his armour bursts open, both horns ignite | nano 2k 16:9 |
| 19 | `…/gh_down.webp` | panel: beaten, big horn snapped, he backs into the rock wall vowing the Eye will come | nano 2k 16:9 |

Make a Higgsfield ELEMENT `gravehorn-drawn` from #1 once approved, so 16–19
match the rig. Archive everything in `assets/source/gravehorn/` with
`provenance.json` (job ids). Budget ≈ 2 + 13 × 0.25 + 4 × 2 ≈ 13 credits.

**Wiring (code session owns it):** part names above are the keys `js/gravehorn.js`
reads (`GH_PARTS`); pivots are measured from the keyed plates by the rig's own
anchor table, so no plate needs hand-placed coordinates. Drop the files in and
rebuild — the stand-in disappears part by part.

---

## 2be. CHAPTER ONE AFTER THE OWNER'S CORRECTION — what art is still owed ✱ QUEUED 2026-10-09 (code session)

Landed this pass (Higgsfield, wired, credited): the pack filmed whole (§2cc-0),
the Spare Power Cell and the scrap heap (`characters/gear/spare_cell.webp`,
`scrap_pile.webp`). Derived, not fired: the freed NULLFANG's teal joints
(media.js `pureArt`), the tamed pack's cyan (wolves.js `tameArt`).

Still owed, in firing order:

1. ~~**THE ALPHA in the new pack's design.**~~ **LANDED 2026-10-10.** A boss
   plate of the pack's breed (GPT Image 2.5 off `source/beasts/wolf2/green_plate.jpg`,
   job 97a4c845 — heavier chest, fuller crest, violet seams and eyes) filmed in
   place with Seedance 2.5: idle 334e5815, prowl b25c4a9f, roar 44b8f868, howl
   e50c95a9, leap 2e7f0226, claw 0ea34fcb, yield 11d48212; bite efe151c1 and
   clinch 28795a2e re-fired from a shrunken plate because the first takes
   lunged out of frame (first takes 97d3d911, 6840ab2f refused); claw re-fire d61e3c72
   refused (giraffe paw, baked glow) and roar re-fire a3f26e21 unused — the
   first takes' clean frames were cut instead. Ten strips, one scale, one floor
   (`source/beasts/alpha2/`, `tests/wolves.cjs` §2c).
2. ~~**Manhwa panels the game's chapter one needs and the approved pages lack**~~
   **LANDED 2026-10-10** — seventeen single panels (nano_banana_pro, elements
   bound) and twelve unlettered copies of the approved pages; map, triggers and
   job ids in docs/MANHWA_EVENT_MAP.md and `source/manhua/ch1/{game,clean}/prompts.json`.
   Still owed: an actual drawn chapter two (the teaser is three panels).
   The original brief:
   (docs/MANHWA_EVENT_MAP.md, MISSING PANELS): the raw-marble burst at the CV3
   boulder; Ratchet's letter as the game writes it (drawer, battery, repair);
   NULLFANG's break; the sage's revelation ("CHIME writes the command back");
   the maintenance door and GA1T; the corridor meeting and the lair fight with
   the game's lion; her climb up the camp hatch; any chapter-two page. Pages
   p06–p12 draw the OLD opening order (a crawler before the booth, "One Power
   Cell", Servo's controls speech) and are not used for those beats.
3. Optional: a Volt Pack object plate for its card and shop row.

## 2ba. THE ARCHIVES' INSTRUMENTS — the filed card, the redaction bar, the index sweep ✱ NEW 2026-09-18 (kingdom D session) — wired, procedural stand-ins live, nothing fired

Kingdom D's three new enemy moves (`recall`, `erasure`, `redact`, `crossref`
in `js/entities.js`; measured by `tests/archives.cjs`) put three things on
screen that the Archives did not previously own. All three are drawn
procedurally today and all three are STAND-INS under the standing order —
"all arts, images, STRUCTURES should be created through Higgsfield" — so the
briefs are written here rather than generated, and the code session is not
waiting on them: the moves ship and play correctly without a single plate.

They are effect plates, not character plates, so ART_BIBLE's four-class rule
does not bind them; §3.2's rules do (pure black background, subject only, no
ground plane, no cast shadow, palette in words, negatives stated).

**The one thing that must survive whatever comes back:** every one of these
wears AMBER while it is a warning and the registry's DANGER RED only while it
is real, and the two states must be unmistakable across a room. That is not a
style note — it is the law the fights are tuned against ("an enemy is never
harder because it warned you less"), and a plate that blurs the two makes an
honest move dishonest. Fire each as a PAIR: settling, then live.

### 2ba-i. THE FILED INDEX CARD ×2 — `recall`

What it is: the Rime Coil records the ground she was standing on when it began
to charge, and plants the record there. A single hoarfrost index card, about a
head high, standing upright in a small crust of frost as though it had been
pushed into the floor — a card from a frozen card-index, not a sign and not a
tombstone. Bone-white paper gone translucent with cold, one ruled line of
illegible script across it, a hairline amber tick at its top edge.

- Plate A `rime_card_filed` — the card standing, quiet, amber tick unlit-warm.
- Plate B `rime_card_armed` — the same card at the instant it is collecting:
  paper curling back, the ruled line burning through, frost throwing out along
  the floor from its base in a low ring. Same object, unmistakably a later
  moment of it.
- Palette: bone white, glacier blue-white, pale steel; amber only on the tick.
- Negatives: no gravestone silhouette, no rectangle standing perfectly square
  to the floor (NO RIGHT ANGLES — it leans and its edges are eroded), no text
  that resolves into readable letters, no red in plate A.

### 2ba-ii. THE REDACTION BAR ×2 — `redact` / `erasure`

What it is: a strip of the floor struck out of the record. Not a puddle and
not ice: a low, wide bar of frozen crust with a single ruled strike-through
drawn along its length, as though someone had put a pen through a line in a
ledger and the floor had taken it.

- Plate A `blot_settling` — pale, frost-blue, the strike-through only half
  ruled across it, edges still crystallising outward.
- Plate B `blot_live` — the same bar with the strike-through complete and the
  whole crust gone red-hot-cold: the registry's danger red, the hue this game
  reserves for "the floor is hostile now".
- Palette: A — glacier white, pale steel blue, amber rule. B — infection red
  over the same crust, darker at the edges.
- Negatives: no organic puddle (that is the blob's, and the two must never be
  confused at a glance), no square edge, no depth — it lies ON the floor.

### 2ba-iii. THE GUARD'S CARD DRAWER + INDEX SWEEP ×2 — `crossref`

What it is: the Archives guard's plate is a card drawer, and when it files a
sighting the drawer edge lifts and a pale sweep goes out across the room.

- Plate A `guard_drawer_D` — an Archives-liveried variant of the guard's
  plate: the same defensive slab, but faced as a shallow card drawer with a
  pull, a label window and a frost rime along its lower lip. This one IS a
  character-adjacent plate; match the guard rig's existing scale and the
  cold-steel palette the kingdom's other machines wear.
- Plate B `index_sweep` — the sweep itself as a ring effect: a thin, fast,
  pale-amber expanding ring of ruled tick-marks (not a smooth circle — a ring
  made of short index ticks, which is what makes it read as cataloguing rather
  than as a shockwave).
- Negatives: no shockwave dust, no impact, nothing that suggests force — this
  move hits nobody and must not look as though it does.

### WIRING NOTES (for whoever keys these)

`drawRimeCard`, `drawBlot` and the `refT`/`refd` block in `Enemy.draw`
(js/entities.js) are the three draw sites. Each already separates its settling
state from its live state, so a plate drops into an existing branch rather
than needing new logic; follow the `drawPlateAnchored` pattern the rime body
already uses, and keep the procedural drawing as the loading fallback exactly
as the breaker and the coil do.
## 2bc. KINGDOM 5'S THREE NEW MOVES — the Nest's own biology, procedural stand-ins in the game now ✱ QUEUED 2026-09-18 (kingdom E session)

Owner, 2026-09-18: *"Improve enemy level and skills point with more moves that
need to be created for them with every kingdom."* Kingdom E's answer is three
moves on the shared roster plus its own machine — `thornbed` (blob@E),
`shed` (guard@E) and `infest` (snare@E) in `FOE_MOVES`, behaviour and
telegraphs shipped, measured by `tests/nestmoves.cjs`.

**All four reads below are drawn procedurally today, as wiring stand-ins**, the
same arrangement every structure in this game is under (CLAUDE.md, ART IS
HIGGSFIELD'S: anything that reads as a built or natural THING is a Higgsfield
plate). The Nest's whole idea is *machinery that has stopped being machinery* —
which is exactly the register procedural paths are worst at and a painted plate
is best at. Nothing here blocks the moves; each plate replaces a drawing.

Same rules as every entry in this file: pure black background, subject only, no
ground plane, no cast shadow, palette in words, negatives stated. Zone-E
palette reference — infection red `#ff4d4d`/`#c4384a`, spore green `#9fffa8`,
dead-cable violet-grey shell, telegraph amber `#ffc24a` (the game's one warning
hue, and the plate must carry it in the warning state and NOT in the live one).

**`nestThorn` — 2 cells, the stalk that grows out of a Nest blob's pool.**
A single barbed thorn of wet red tissue, roughly 36 px tall at the game's
scale, rooted in a spreading pool of the same matter.
- cell 0 **growing**: half height, translucent, sheathed in telegraph amber —
  it is a *warning*, not yet a thing that can cut. Soft edges, unfinished barbs.
- cell 1 **live**: full height, opaque, infection red with a burning tip, two
  hooked barbs low on the shaft. Hard edges.
The two cells must read as the same organism at two moments, and cell 0 must be
unmistakably harmless. Negatives: no metal, no machined edges, no spikes-as-
geometry, no ground plane.

**`nestCreep` — 1 cell, the torn plate crawling.**
The guard's plate after the grown tissue that held it tears loose: a low, wide
mat of red thorn-tissue about 30 px across and 12 px tall, three feeler thorns
raised at one end (they are the only part that says which way it is going),
half-machined plate still embedded in it and being digested. Must NOT read as a
thin fast line — that shape belongs to the Conduits' charge wave and these two
hazards are answered differently. Negatives: no energy glow, no lightning, no
clean edges, no ground plane.

**`nestSac` — 2 cells, the spore sac on a limp snare's maw.**
- cell 0 **swelling**: a translucent membrane sac the size of a fist, amber-lit
  from inside, veins visible through it, hanging off a slack thorned maw.
- cell 1 **ripe**: the same sac at twice the size, spore-green, taut, the veins
  gone bright, about to let go.
The sac is the longest tell any minion in this game wears, so cell 0 must be
legible at a glance across a room. Negatives: no eye, no face, no mechanism.

**`nestCarrier` — 1 cell, the overlay that marks an infested machine.**
Not a body: a transparent OVERLAY sheet of spore-green veins and a broken
containment ring, meant to composite over any of the shared roster (crawler,
guard, flier, turret, hopper, blob, bat) whatever its size. Must be readable at
a glance and must not hide the machine's own silhouette, because the whole
mechanic is a decision about kill order and the player has to be able to read
which machine is carrying *before* choosing. Negatives: no solid fill, no
opaque shapes over the body, no text, no icons.

**MOTHER-V IS NOT THE REFERENCE.** She is this kingdom's guardian and her
tendrils, her null ring and her black halo are hers. These four are minion
biology — smaller, wetter, uglier, and nothing on them is a shrunken copy of a
plate in `assets/characters/motherParts`.

---

## 2bb. THE FOUNDRY POURS — kingdom C's three new moves need two plates ✱ QUEUED 2026-09-18 (kingdom C session)

Owner, 2026-09-18: *"Improve enemy level and skills point with more moves that
need to be created for them with every kingdom."* Kingdom C's answer shipped in
code — `cinder`, `slagsplash` and `pour` in `FOE_MOVES` (js/entities.js), all
scoped `@C`, all measured by `tests/foundry.cjs`. The move FX are procedural and
stay procedural (melt is light, not a structure). Two things in them are NOT
effects, and those are queued here rather than drawn, per ART IS HIGGSFIELD'S:

1. **`kilnPour`** — a FOURTH state plate for the kiln, joining `kilnRest` /
   `kilnTell` / `kilnSpent` from §2l, drawn at the same anchor, same scale,
   same atlas-creature family. The pot has TIPPED: the whole crucible canted
   maybe 20° onto one lip (the plate is drawn tipping to the LEFT — the engine
   already mirrors per `pourSide`), the bronze mouth collar rolled low on that
   side, the three ceramic damper petals hanging wide and asymmetric with the
   downhill one flooded, a rope of melt breaking off the low lip, the feed
   pipes on the high side pulled taut against the lean, and the cooled slag
   skirt at the base broken open on the downhill side where the runnel has cut
   a channel through it. Silhouette must differ from all three existing states
   (ART_BIBLE §3.3) — the lean IS the read, and it is what tells the player
   which side of the pot is about to stop being hers. NEGATIVE: no legs, no
   horizontal drum (never the breaker), no barrel (never the turret), no
   second character, no text, no watermark, dark-room phrasing, subject only.

2. **`slagCrust` ×4** — a small decal sheet of COOLED spill shapes for the
   Foundry floor: four irregular puddle silhouettes, 96 px wide each, every one
   a different outline, none of them circular and none of them with a straight
   edge anywhere (NO RIGHT ANGLES — and per the mimic rule these ARE the
   Foundry's own furniture, the same crust the kiln's skirt and the room's
   backdrop are made of). Rim blistered and lumpy, surface crazed into plates
   with dark seams between them. Painted COLD — dead grey-brown with a faint
   iridescent bloom. The HEAT is code: `js/game.js` grades a hot pool from
   white at the middle to danger red at the rim across its life, and the plate
   is what the grade is painted onto, so a cold sheet is the correct sheet and
   a glowing one would fight the fade. NEGATIVE: no glow, no embers, no
   perspective, no ground plane beyond the puddle itself, no text.

Until both land the engine draws its own — `js/game.js`'s pool renderer for the
spill, `case 'kiln'` in Enemy.draw plus the world-space pour tell in
js/entities.js for the pot — exactly as §2l's fallback works. Nothing is
blocked; these make it look like the Foundry instead of like a gradient.

## 2bd. THE MEADOW'S OWN AMMUNITION — three scrap props kingdom A's machines now carry ✱ BRIEF QUEUED 2026-09-18 (kingdom 1 session)

Kingdom A's enemy moves landed today (`FOE_MOVES['crawler@A' | 'hopper@A' |
'blob@A']` in `js/entities.js`, measured by `tests/scrapmoves.cjs`). All three
are the same idea — the Scrap Meadows are made of scrap, and a machine that has
been standing in them long enough learns to PICK THE SCRAP UP — and all three
therefore put a THING on screen that the player has to read before it is thrown
at her. Under ART IS HIGGSFIELD'S (CLAUDE.md), a thing is a structure and a
structure is Higgsfield's, so what ships today is a **procedural stand-in** and
this brief is the plate that replaces it. Nothing was generated here.

Each of these is a telegraph before it is anything else. It appears during the
wind-up, at a size that grows with the wind-up, and its SIZE is what tells her
the reach — so legibility at 24-34 px tall, against the meadow's green-gold
backdrop, beats detail every time.

**1. THE DRAGGED PLATE** (`crawler@A / scrapdrag`) — one buckled panel of hull
plating the crawler hooks off the meadow floor with its tow-coupling and shoves
ahead of its lunge. Roughly 16 x 5 px in play. Wants a 5-cell strip: flat on
the ground, edge-on coming up, half-raised, presented flat in front of the nose,
and SHEARED (the broken version, for the frame it is knocked off by a wall or by
the lunge ending). Rusted steel, torn edge bright where it has just been
scraped, the rest oxidised deep orange-brown. Currently drawn in
`js/entities.js` as a rotating rounded rect with a rust top edge.

**2. THE RAKED HEAP** (`hopper@A / scrapkick`) — the low mound of loose scrap
the hopper scrapes in under its springs while it crouches, then kicks out along
the floor when it lands. Wants **two** pieces: (a) a 4-cell heap strip, small to
large, roughly 20-52 px wide and 6 px tall, silhouette irregular per NO RIGHT
ANGLES — bolts, bar ends, a wheel rim, never a pile of triangles; and (b) a
**floor wash** effect strip, 6 cells, the heap coming apart into a low skimming
spray that reaches 96 px either side and dies flat. The wash must read as
GROUNDED — she jumps it — so it stays under 10 px tall for its whole life.
Currently a drawn ellipse plus two quadratic arcs.

**3. THE BLOOM MARKS** (`blob@A / rustbloom`) — the two patches of ground the
blob is about to throw its rust-water onto, 30 px either side of it. These are
the fairest telegraph in the set and the one most worth authoring: a ring that
fills in over 0.62 s, on the exact tile the hazard will land on. Wants a 6-cell
fill strip, ~26 x 9 px, in the reserved wind-up amber `#ffc24a` ONLY — this is
the one hue the game has reserved for "something is about to happen here" and
nothing else may use it. The rust-water pool it becomes is already drawn
(`G.pools`, `js/game.js`); this is only the warning.

**Negatives, all three**: no ground plane, no cast shadow, no green — the meadow
behind them is already green and a green prop vanishes into it. Pure black
background, subject only, per ART_BIBLE §3.2.

**Wiring site**: `js/entities.js`, the `KINGDOM A — WHAT THE MEADOW PICKED UP,
DRAWN` block, immediately before the `drawAtlas` call in `Enemy.draw`. The three
stand-ins hang off `drag0`/`plate`, `rake0`/`washT`/`washR`, and
`bloom`/`drip0` respectively; a fired plate swaps into the same four branches
with no logic change. `tests/scrapmoves.cjs` measures the behaviour, not the
picture, so it stays green across the swap — but `tests/artbible.cjs` will start
measuring the plates once they are declared.

---

## 2az. SUPERCHARGE EFFECTS — LANDED 2026-09-16 (art session)

`assets/source/hero/delivered/v3/supercharge_fx.png` →
`assets/characters/hero/swing/burst_fx.webp`, 19 cells, wired as `HERO_BURST_FX`.

**It was declared unusable earlier the same day and that was wrong** — worth
recording, because the mistake was in the tool, not the sheet. Every method
tried read frames as COLUMNS: runs, forced division into 12, the bridged-frame
splitter. The sheet's release arcs are drawn overlapping each other's columns,
so all three read four arcs as one frame 726 px wide, and the conclusion drawn
from that ("12 frames are not in it") was a fact about projection, not about the
art. `tools/sheetslice.cjs --cc` finds frames as SHAPES instead — connected
components on the solid core, grouped back into frames by the gaps between them,
cut at the midpoints so no falloff is clipped. It finds 22, of which 19 are
frames and three are tail fragments (one is a 2 px speck between two wisps;
playing it blinks the effect out).

**Nineteen cells over a twelve-cell body strip, deliberately.** An effect has no
obligation to share the body's cell count — both are sampled by progress. Tying
them together would have meant discarding two thirds of what was drawn.

The sheet is two animations and is wired as two:

| range | clock | what it is |
|---|---|---|
| cells 0–13 | `chargeT / 0.6`, holding on 13 | the crackle that grows while she holds the charge |
| cells 14–18 | the swing's own progress | compression, crescent, two arcs, break-up |

Playing all 19 over the swing was the first attempt and it failed for a reason
worth keeping: the burst's own procedural flash whites the screen out for the
first frames, so the entire build played where nothing could be seen. The build
belongs to `chargeT`, which is the timer that IS the build.

Measured on screen by nulling the layer and differencing: the charge contributes
91 → 250 → 434 px as it fills and then holds; the release 367 → 2167 → 7225 →
4032 px, peaking mid-swing.

## 2ay. THE HEAL'S LIGHT — LANDED 2026-09-16 (art session)

`assets/source/hero/delivered/v4/heal_fx.png` → `assets/characters/hero/heal_fx.webp`,
five cells, drawn with `'lighter'` over her chest through the whole 0.85 s mend.
It replaces a 2 px stroked mint circle, which stays as the fallback because the
engine never assumes it has the good version.

This is the first EFFECTS sheet in the game, and it needed its own pipeline —
`tools/fxstrip.cjs`, plus `--fx`/`--nosplit` on the slicer. The body tools are
actively wrong on a glow: `movestrip` anchors on her feet (a bloom has none) and
normalises every cell to the median height (on an effect the growth IS the
animation), and the slicer's body-edge threshold cuts a glow's falloff off both
sides, leaving a straight vertical edge where the light was still fading. All
three of those shipped as visible defects before they were measured and fixed.

---

## 2w. THE SWING IS A POSE, NOT A MOVE — every attack snaps still-to-hit ✱ DIAGNOSED 2026-08-23 (art session)

**The owner's words:** *"The act of scratching and hitting with a sword need to
be dynamic more. It's not an image that shows hits as images. It should
transition in milliseconds from one frame to another showing like a cartoonish
slash or hit with a sword. And this is a standard for all sword moods and the
slash. What you're doing is three kind of hits with three moves that changes
from still to hit without transitions in between."*

**He is describing one line of code, and the same file already does it right for
the other game.** `js/entities.js`:

```js
// CLAWBYTE — one pose for the whole swing; swingVis.t is never read
if (this.swingVis) {
  if (this.swingVis.charged) return 'burst';
  return this.swingVis.combo >= 3 ? 'finisher' : this.swingVis.combo === 2 ? 'claw_2' : 'claw_1';
}

// NOSTOS — six frames stepped across the swing
key = 'heroAtk'; n = 6;
const p = clamp(1 - this.swingVis.t / this.swingVis.t0, 0, 0.999);
fr = Math.floor(p * n);
```

`swingVis` runs **240 ms** for an ordinary blow and 320 ms for a charged one.
For all of it her body holds ONE cell, then snaps back to idle. Three attacks,
three stills. That is the whole defect, and no amount of effect work covers it.

**And the mismatch makes it worse.** The blade's arc DOES animate —
`swAng = -1.5 + p * 2.7` sweeps the sword through the swing — so the weapon
travels while the body behind it is frozen. A moving blade bolted to a still
body reads as a sticker being dragged, which is why the sword feels faker than
the claw.

**THE ART THIS NEEDS, and why it is video and not stills.** Every attack wants
the classic four beats — anticipation, the SMEAR through the arc, contact fully
extended, recovery — at roughly 40 ms a frame, which is exactly the "milliseconds
from one frame to another" the owner asked for. Stills cannot deliver it: the
run pass immediately before this one asked the image generator five times, three
different phrasings, to move a limb from one place to another and it refused
every time, once returning a pixel-near copy of its own reference. The video
model does move limbs, and `tools/vidstrip.cjs` already cuts a clip into a
registered, bottom-aligned strip — that is how the five NPC work loops were
made.

`tools/vidstrip.cjs` gained a **time window** for this: an idle loop fills its
whole clip and can be sampled end to end, but a STRIKE is a fraction of one. The
generator is asked for several swings so at least one comes out clean, and then
exactly one of them is cut out. Sampling the whole clip instead gives six frames
spread across three strikes and two guards — a flipbook of unrelated poses.

**Four strips are wanted**, one per attack: `claw_1` (combo 1), `claw_2`
(combo 2), `finisher` (combo 3) and `burst` (charged). The wiring is the shape
`drawNPCLoop` already has and the shape `heroAtk` already has — index the cell
by `p` instead of returning one pose name — so the code owed to this is small
and the plates are the expensive part.

**Fire one, key it, look at it in play, then continue.** This is a §1f-class row:
four strips at six frames each is twenty-four drawings of the character the
player looks at all game, and a wrong call found at strip four costs all of them.

### ✔ ALL FOUR STRIPS ARE FIRED AND WIRED (art session, 2026-08-23)

`claw_1` went first and shipped alone on purpose; the other three followed once
it read correctly in play. Every attack now steps six frames across its own
240 ms (320 ms charged): `claw_2` is the backhand — guard, reach, extension,
smear across the body, pull, recovery; `finisher` is the two-paw overhead slam
that lands her on all fours in her own dust; `burst` is the charged release —
tuck, rise, and two frames of arms blurring open. Fired on the state sheet's own
cell as the start frame, so the strip and the sheet are the same character.

Two things were learned cutting them, and both are now in the tools:

**A LINE ACROSS THE PLATE IS NOT THE CHARACTER.** The generator drew a
one-pixel horizon behind her. The flood-fill key cannot cross a line brighter
than its threshold, so the union box came back 1280 wide for a cat 400 wide and
every cell framed the room instead of her. Raising the threshold cannot fix it
— the line is brighter than her cape — so `tools/vidstrip.cjs` now trims the
box to the columns that carry real MASS: a horizon puts two pixels in a column,
a shoulder puts three hundred. Columns only; her ear tips are legitimately thin
rows and a row rule strict enough to drop a horizon would cut the top off her
head.

**THE DRAW SCALE IS PER STRIP AND IT IS MEASURED.** A strip cell is square and
the figure fills whatever fraction of it that swing's widest frame allows, so
one shared constant makes her swell on one attack and shrink on the next.
`tools/swingk.cjs` measures each strip against THE CELL THAT HOLDS THE SAME
POSE as the sheet cell it replaces — the video is started from that pose, so
the comparison is like for like. Measuring cell 0 blindly reads the burst's
tuck against the sheet's arms-wide release and comes back 27% out. It
reproduces claw_1's hand-derived constant to four decimals, which is how the
method was checked before the other three trusted it.

## 2x. THE TRANSITION STRIPS — the rest of the body, in census order ✔ SHIPPED 2026-09-02

**The owner's ask:** *"How can you transform the game into the same quality of
motion done by the studio of those games? ... So to achieve double pleasure of
the actual gameplay and the videos."*

**The gap is not the physics.** Coyote time, jump buffering, a variable-height
jump, weight-scaled hitstop, a camera that leads — all measured present in
`js/entities.js` and `js/engine.js`. What Hollow Knight and Prince of Persia
have that this does not is that their motion vocabulary is TRANSITIONS and
ours is POSES: their animation layer owns the state, and the body cannot leave
a move until the move has played.

**The layer is now in** (`js/entities.js` HERO_TRANS / HERO_AIR_STRIP). It is
`drawRoboSwing` generalised — a fired strip indexed by the clock the physics
already keeps for that moment (`landT`, `skidT`, `takeoffT`), with the pose cell
as the fallback for everything not fired. `tests/frames.cjs` measures both the
wiring and the defect itself: a verb whose consecutive frames do not change is
a held pose, and that is now a failing number rather than a thing the owner has
to notice on his own screen.

**WHAT TO FIRE, AND IN WHAT ORDER — measured, not guessed.**
`tools/statecensus.cjs` plays the real game headlessly across fifteen rooms and
counts what the body actually does: **446 pose changes a minute.** In order of
what each strip buys:

| strip | what it replaces | per minute | notes |
|---|---|---|---|
| `transAir` | rise → apex → fall | **53** | ONE strip for the whole arc, indexed by her own `vy` — 12% of every pose change in the game. Fire this first. |
| `transLand` | fall → land | 8 | the impact. Lowest count of the top rows and the most conspicuous when missing: a drop that ends with no compression is the clearest "this body has no weight" tell there is. |
| `transTurn` | the run-turnaround (`skid`) | 6 | plant, lean against the momentum, whip the shoulders round |
| `transWall` | apex → wall_cling → rise | 15 | the catch and the kick-off, two clips |
| `transDash` | idle/run → dash → out | 12 | |

The three start frames are prepped and uploaded
(`scratchpad/trans/{land,skid,rise}.png`, the state sheet's own cells on the
black field). **The firing itself is blocked on credits** — see below.

**And `run_c` is still the missing opposite contact**, which is a cycle rather
than a transition: `run_a>run_b` and back is 55/min, the largest single pair in
the census, and it is two poses where a stride is four.

### 🎬 THE FILM GALLERY IS IN (2026-08-24)

The other half of the owner's ask — *"maintaining the nice videos as a reward"*.
Every film was seen once and gone, which is the wrong shape for a reward. The
pause menu has a **Films** row now: the seven single-clip films, earned ones
watchable by name, unearned ones a shape with nothing in it (naming them would
spoil how many guardians are left). Playing one hands back to the gallery
through `G.cutEnd`, the same one-shot the memory film already used. Recorded in
`G.save.films` at `startPurifyCut`, which is the single place every path into a
film goes through. Five languages, and the tap targets come off `filmsLayout()`
so the phone cannot select a different row than the drawing shows.

The opening and the ending are REELS, not clips — eight shots cut to what the
player did, played through `G.reel`, which hands its ending to the comic or the
win screen. Listing one behind a menu row needs that path to learn where it was
started from. Deliberately left out, not overlooked.

### ⛔ BLOCKED: THE HIGGSFIELD BALANCE IS SPENT (2026-08-24)

`98.53 → 1.03` credits: the four swing strips took it. The three transition
clips above were submitted and refused — *"Out of credits on pro (annual) plan
in Private workspace"*. Start frames are prepped and uploaded, the prompts are
written, the code that consumes them is in and tested. **Only the owner can
clear this.** Everything downstream of it is one `vidstrip` cut and one line in
`HERO_TRANS` per strip.

### ✔ ALL FIVE ARE FIRED, KEYED AND DRAWN (2026-09-02)

Every row of the table above has its strip in `assets/characters/hero/` and its
line in `js/entities.js`, photographed from the live `Player.draw` in all
fourteen moments (idle, three landings, both skid cells, dash both ways, rise,
apex, fall, three wall clings both ways) before it was committed:

| strip | cells | k (tools/swingk.cjs, vs sheet cell) | how it was made |
|---|---|---|---|
| `trans_land` | 12 | 1.049 vs `land` | video, from her own land plate — recover from the squash to standing |
| `trans_dash` | 8 | 1.063 vs `dash` | video, the run-lean burst, windowed to its last 2.6 s |
| `trans_skid` | 2 | 0.766 vs `skid` | two STILLS: the brace, then the front-on whip-round |
| `trans_air` | 3 | 0.735 vs `apex` | three STILLS: takeoff stretch, tuck, the reach for the ground |
| `trans_wall` | 3 @ 5 fps | 0.744 vs `wall_cling` | three STILLS: cling, slip (cape up), catch |

Masters: `assets/source/takes/trans_{dash,land}.webm`, `assets/source/hero/trans/*.jpg`.

**What twenty-one video takes taught, so nobody fires them again:**

- **A held or airborne moment is a STILL, not a film.** Every video take of
  the wall slide (five, three recipes) painted her a POLE to hold — a visible
  bar at the frame edge, refused by the gate for touching the border and
  unusable anyway. Every jump take (six) either stood her still for three of
  its five seconds and jumped in the last half-second, or hovered the apex
  plate without moving. Starting from her own state plate made the take a
  slow drift of that plate with the plate's corner artefacts baked in. Three
  image plates from the canon element, in strict profile, came back right the
  first time, in one batch, and the keyer cut them through the same
  `vidstrip` path (a 4 fps concat of the stills) so the strips are built like
  every other strip.
- **A grounded continuous move IS a film**: the dash and the landing came out
  of video clean, because the body travels through the whole take.
- **The generator paints a floor when she lands.** The land take carried a
  near-black floor slab that the 26/255 key kept, so the gate refused it for
  touching the border. It was cut at 64 and the gate grew `--key PCT` so the
  measurement uses the key that will actually cut the take — never lower the
  gate, raise the key and say so.
- **The wall strip is NOT flipped by facing** (the fidget is). She faces the
  wall, the body transform already mirrors with her facing, and the plate has
  the wall at her right; cancelling the flip put the wall on the wrong side
  for every left-hand slide.
- The turnaround (skid) is two cells over 0.14 s: a brace, then the front-on
  twist. A third cell would want a `skid0` longer than the physics gives it.

Feel is measured alongside: `tests/feel.cjs` — run answers in 1 frame, jump in
1, hit-stop 3 frames, camera reversal 1. The strip layer changes none of them.

## 2ad. FOUR OF THE FIVE ZONE GATES ARE PARKED AGAINST A WALL ✱ MEASURED 2026-08-25 — for the code session

The six repainted gate plates were keyed and the game rebuilt, and in five of
the six rooms the screen barely changed. The art was not the problem: the plate
loads, the door exists, the prompt is up.

The doors are at the room edge. `GATE_ROOM` puts B4 at `at: 0.86`, C3 at 0.12,
D3 at 0.86, E3 at 0.86 and X1 at 0.45, and the gate plate is drawn 591 px wide
centred on the door. The camera clamps to the room, so at 0.86 of a 1024-wide
room in a 960-wide view the plate hangs off the side of the screen. Measured, as
the share of the frame that changes when the plate is withheld:

| room | door at | frame that is plate |
|---|---|---|
| X1 | 0.45 | **~15%** |
| C3 | 0.12 | 0.16% |
| B4 | 0.86 | 0.09% |
| D3 | 0.86 | 0.09% |
| E3 | 0.86 | 0.09% — a 93 px sliver at the border |

X1 is the one door standing in open room, and it is the one whose monument you
can see. The other four are fired, keyed, shipped art that a player never gets a
look at.

**This is a placement question, not an art question, so it belongs to the code
session.** Either the doors move off the wall, or the camera is allowed to lead
past the clamp when she is at a depth door, or the plate is drawn against the
room edge instead of centred on the door. Any of the three shows the art; none
of them is the art session's to choose.

## 2ae. HER SOUND — the motif and the foley ✔ SHIPPED 2026-08-26 (art session)

**The owner:** *"did you create rich audio ost and sounds for my hero" → "do it
all."* The OST had a theme for every place and every guardian and none for HER,
and every move she makes was synthesized. Both gaps are closed:

- **`mus_hero.m4a`** — her motif: a rising five-note music-box line alone, a
  cello under it, the arrangement growing and falling away for the loop. Three
  takes fired, measured, one kept (LRA 14.1 against the flat take's 5.2 — the
  build is real), mastered to −14 LUFS like the other openers. It LEADS the
  title slot; `mus_title` stands behind it per the displacement rule.
- **Eleven foley takes** (`assets/sfx/hz_*.ogg`) — paired swings, the finisher
  (the third combo beat now announces itself as `sfx('finisher')`), the volt
  burst, dash, the charge swell under the rising ticks, charge-ready chime,
  jump, land, paired footsteps. Every take measured before keying: six of the
  first eleven came back near-silent (peak −38 dB) and were REFUSED and
  re-fired — the same lottery the intake gate catches in pictures, caught by
  ffmpeg instead. Her voice still rides where it rode; the synth stays as the
  floor for a slow connection.
- **`tests/herofoley.cjs`** decodes every take the way the game does and fails
  on a silent container, because playBuf's fallback makes a corrupt file
  inaudible by construction.
- **Her feet know the floor** (owner, 2026-08-26: "now do the footsteps per
  surface too"): five authored pairs — metal (the original pair), grass for the
  meadow's open ground, rock for the caves and the Deep, ice for the Archives,
  roots-and-husks for the Nest — picked in `sfx()` from the room's own flags
  the same way the renderer picks its materials. Eight fired, every take
  measured and gain-matched to −6 dB peak before keying (the model returns
  footsteps as quiet as −32; a step at three different loudnesses per surface
  reads as a limp). The synth step stays the floor under all ten.
- **The NPCs hum their own presence** (owner, 2026-08-26: "do the same for
  npcs and sages voices too"): six authored ambient loops — Servo's warm old
  motor, Ratchet's generator-and-lamp-fizz, Mono's CRT drone, the sage's
  glass-harmonic chord, Patch's tool-taps-and-arc-snaps, Lumen's wandering
  shimmer — each cut into a seamless 3s loop (tail crossfaded into head) and
  gain-matched. The upgrade hook for these was DEAD CODE: npcVoxBuild checked
  for a recorded `hum_<id>` that nothing ever fetched, and a voice built
  before its loop landed kept the synth forever. npcVoxTick now kicks the
  fetch and rebuilds the voice mid-fade when the loop arrives — verified by
  measurement, synth-then-loop. The CAVE keeps its synth on purpose: its thin
  searching line changes when the beacon is found, and a recording cannot
  change its mind. The spoken lines (assets/vox) were already authored; the
  sage duelists already speak the authored telegraph tiers.
- **The foes speak the same language** (owner, 2026-08-26: "do the same rich
  sounds for all enemies and bosses"): twenty authored takes for the shared
  combat vocabulary — the three telegraph tiers, slam, phase, wave, spike
  eruption, summon, the big wreck, the part-break, and the three elemental
  casts — plus a ROAR PER GUARDIAN, picked in `sfx()` by who is actually
  roaring (`G.boss.kind`): the lion-machine, the raptor shriek, the furnace
  bellow, the glacial groan, the crystal scream, and the Mother's layered
  siren. Twenty-seven firings for twenty keepers; seven near-silent takes
  refused on measurement and re-fired. Everything gain-matched to −4 dB peak,
  synth engine under every key as the floor.
- **A SOUND ENDS BY DECAYING, NOT BY HITTING THE WALL** (owner, 2026-08-30:
  "sounds produced are always cut and not smooth or complete" — and he was
  right about 36 of 39). The generator fills exactly the duration asked, so
  every decay ran into the end of its window and stopped dead: measured, the
  worst takes ended 6-15 dB below their own peak where a complete sound ends
  50+ dB down. Every take now carries a duration-proportioned fade to silence
  (25% of length, 90-600 ms) and a 5 ms click-guard fade-in. THE RULE FOR ALL
  FUTURE AUDIO FIRINGS: measure the final 30 ms against the peak before
  keying; refuse anything hotter than -35 dB, and either fire longer than the
  sound needs and trim to its natural decay, or fade what cannot be refired.
- **The motif is QUOTED at her moments** (owner, 2026-08-26: "do the motif in
  evolution and victory too"): two ten-second stings cut from `mus_hero`
  itself — the same five notes, not a soundalike — layer over the existing
  fanfares. `sfx('evoSting')` at the evolution tier-up (the full-arrangement
  statement, 25-35s of the master), `sfx('winSting')` at both guardian-death
  branches (the motif-and-cello statement, 10-20s). The old fanfares stay
  underneath as the floor, so an undecoded sting costs nothing.

  **Integrator note (code session, 2026-08-26):** the two stings were keyed
  into `MEDIA_SRC.audio`, which is the decoded map — ten seconds each, twenty
  of the seventy-two seconds the game now holds as raw PCM. They were moved to
  `MEDIA_SRC.sting` and go out through an `<audio>` element instead, the same
  ruling the eighteen spoken lines got. Nothing about the takes changed and
  nothing got quieter. **Anything fired longer than about five seconds belongs
  in that streamed map** — `tests/herofoley.cjs` now fails the build on a long
  clip in the decoded one. Every one of these files is also declared in
  `assets/CREDITS.md` now, which `tests/credits.cjs` keeps true.

## 2ac. THE HOUSE STYLE — Hollow Knight staging, Mega Man X energy ✱ PILOT FIRED 2026-08-25

**The owner's brief:** *"I need it more lively, but as a modern Mega Man X
instead of the old one. It doesn't have to be complete 3D, but it is a 3D. So
it's hand drawn images like Hollow Knight, but with a feeling of Mega Man X."*
And: *"do it all character by character, wallpaper by wallpaper."*

**What was wrong with the art it replaces.** The shipped hero plates are a 3D
render — smooth gradient shading, no line, a soft contact shadow. That reads as
a toy photograph, and at gameplay size it reads as a pale blob: nothing holds
the edge, so the silhouette dissolves into whatever is behind it. It is the same
defect the owner reported as *"background is toooooo dark"* seen from the other
side — the character had no separation of its own, so the only lever left was
the room.

**The style, as a block to paste into every brief.** Six pilots were fired and
measured; these are the words that produced them.

> Hand-painted 2D game art. Painted illustration with brush texture in the broad
> forms, over confident ink linework of varying weight that holds every edge.
> Dimensional volume built from broad flat planes of light and shadow under one
> warm key light. A single cool cyan rim light down one edge of the silhouette
> only, leaving the other edge dark. Small deliberate palette — bone white, warm
> shadow grey, one red, one gold — with one saturated cyan accent. Poster-clear
> shapes, readable at thumbnail size.

Characters add: *clean bevelled armour panels with visible seams, thin cyan
energy lines running along those seams and around the chest core* — that is the
Mega Man X half, and it is what the Hollow-Knight-only pilot (A) had none of.

Backgrounds add: *staged depth in three bands SEPARATED BY VALUE — a near-black
foreground, the subject of the room in mid tone catching the key, and a far
layer clearly apart from both; cool complementary fill in every shadow so the
darks carry colour; thin light strips on the machinery as the one accent.* The
complementary rust-against-teal is what carries the Mega Man X feel into a room
with no character in it.

**"Pale hazy far layer" is wrong and cost two re-fires.** It is right for an
outdoor vista and wrong everywhere else: written into a tomb brief it turned the
far band bone-white and the nest gate stopped reading as a tomb, and into the
conduits brief it filled a void that should swallow cables with lavender fog.
What the band actually needs is to be *separated in value*, and for an interior
that means DARKER — "the darkest thing in the picture, an unlit void". Both
plates passed the numeric gate while doing this, which is the honest limit of
the gate: it measures whether depth was painted, not whether it was painted the
right way round.

And every character brief ends with the intake gate's own requirement, because a
plate that cannot be cut is not art: *alone on a pure flat black field, the whole
silhouette well inside the frame with generous margin on every side.*

**The four balances, measured 14.7% apart at worst, all ACCEPTED by
`tools/intake.cjs`:**

| pilot | what it is | verdict |
|---|---|---|
| A | Hollow Knight lean — painterly, warm, ink line | no machine in it; the panels are gone |
| B | Mega Man X lean — panels, seams, cyan lines | reads cold and toy-like; the ink line went thin, the body lost its weight |
| C | hybrid, rim light only | best separation of the four, but a full neon outline rather than a rim, and no panels |
| **D** | **hybrid + panels** | **the recommendation** — chubby body kept, brush texture, ink line, panel seams with cyan energy lines, one-sided rim |

`assets/source/style/` holds all six plates including the gameplay frame, which
is the one that answers the question the owner actually asked: a side-on
platformer frame in the new style, the character rim-lit hard against a
three-band rust-and-teal backdrop, on eroded rock with no straight ledge in it.

**The wallpaper took two passes.** The first restyle kept the composition and
added the ink line, and that was too small a change to be worth forty firings.
The second pushed the palette to complementary — teal shadow fill against rust
orange, saturation up, a hot amber core through the gap — and that is the pass
the campaign runs on.

**THE CAMPAIGN**, once the owner picks the balance: every character plate and
every wallpaper re-fired through this block, in kingdom order, each batch
measured by `tools/intake.cjs` and shown to the owner before it is keyed.

## 2af. THE IMPATIENT WAIT — her first idle act, and her first word ✔ SHIPPED 2026-08-27

**The owner:** *"when Sonic the Hedgehog was left without doing any work, it
used to stamp its feet acting impatient... like a cute kid waiting anxiously
for something from a grown-up. They would cross their hands... tapping one leg
on the floor, and saying the word: Yalla!"*

- **The take**: fired from her idle reference (seedance, locked camera, black
  field, the continuous-motion brief). The intake gate measured 74 distinct
  pictures at a 6% selector — the strongest take any brief has returned — and
  `vidstrip auto:16` kept 16 cells with zero dead ones.
- **The strip** (`assets/characters/hero/fidget.webp`): cells 0-6 cross the
  arms, 7-15 bounce and tap. She plays the intro ONCE and holds the loop, so
  the wrap lands bounce-to-bounce instead of snapping back through the
  arm-cross (the raw seam measured 30%). Starts after 6s of stillness; any
  input returns her instantly to the ordinary idle. k 0.78, measured so she
  stays her own size the moment she gets impatient.
- **YALLA — her first word.** The voice was built wordless on purpose (the
  Silksong register, five languages). "Yalla" is the owner's own word asked
  for by name, needs no translating anywhere, and is the exception that
  proves the rule. Spoken by her own cloned voice (NYA-9-1), trimmed and
  normalised through tools/voxtrim.cjs like every bark before it. Once when
  patience breaks, then every 7-11 seconds of being ignored — never often
  enough to become the room's metronome.
- Take archived in `assets/source/takes/fidget.webm`; verified in-game by
  instrumented playthrough (the strip draws at her size on the floor, the
  word fires once at the break).

**NEXT IN THE FAMILY, when the owner asks**: more waits to rotate through —
sitting down cross-legged, pulling out a little screen, the Sonic look-at-
the-camera. The mechanism (HERO_FIDGET, intro+loop) takes a second strip by
adding an entry, not by new code.

## 2am. ONE LOOK — HER RESTYLE, the corridor film's paint on every cell she has ✔ SHIPPED 2026-09-03 (art session)

**The owner's question:** *"How can we transform the whole game to this type of
art?"* — the corridor film's frames: hand-painted 2D, brush texture in the
panels, confident ink line, one warm key and a cyan rim, bone white / warm grey
/ one red / one gold / one cyan. That frame is now THE STYLE ANCHOR
(`assets/source/style/anchor_corridor_frame.png`, media
`ed1a56ad-39b1-4460-908c-935e7ed49117`, with pilot D `33152abd-…` beside it),
and the campaign runs character by character, wallpaper by wallpaper, her
first.

**What shipped for her:**

- `assets/characters/hzd_8yaw.webp` (armed) and `hzd_8yaw_bare.webp` — both
  turnarounds refired from the old 3D front/back plates as geometry only, the
  anchor as style, cut into the 8-yaw sheet by `tools/herosheet.cjs`.
- `assets/characters/hero/states.webp` — all 24 state cells (22 poses plus
  walk_c / run_c), each fired from its own 3D plate as IMAGE 1 (shape only)
  against the two anchors (style only), keyed with `tools/blackkey.cjs`, laid
  by `tools/herostates.cjs` at one global scale, and the fitted cells by
  `tools/herocell.cjs`. The recipe is `.claude/skills/art-prompts` §1; what it
  taught this time: state the stride, the mouthlessness and the empty hands
  explicitly, because the model closes strides, zooms and adds a mouth; and a
  faithful take of a source plate that carries a bowl, a beam or a rod is
  CORRECT — the plate is the brief.
- Two refires after the harness spoke: walk_a came back with the stride closed
  (62 px of sole in a 300 px cell) and was refired wide; walk_b came back as
  an early swing with the rear foot trailing 98 px behind and was refired as
  the passing pose it is supposed to be — feet together under the hips.
- `assets/source/hero/style_d/` — every plate, both turnarounds, and the
  before-sheets (`*_before.webp`) so the change can be diffed, not believed.
  `assets/lowres/` regenerated (heroYaw, heroStates).

**What the harnesses had to learn:** a painted contact pose lifts the trailing
heel onto its toe and hangs the cape's edge into the ankle band, so
`tests/gait.cjs` now finds the two FEET as blobs (bottom 8 % of the cell, blobs
narrower than 4.5 % of it are the cape) and measures sole to sole across them —
25.0 units against HERO_STEP_WALK 23, the same step the 3D plates measured,
with the passing pose at 0. `tests/hero.cjs` reads her mood from the visor band
alone, because cyan seams across the whole body diluted the eye-colour test.
`hero artbible gait frames feel` green.

**Her strips followed the same afternoon** — eight stills refired as plates
(rise / apex / fall → `trans_air`, brace / whip-round → `trans_skid`, cling /
slip / catch → `trans_wall`, laid by the new `tools/stillstrip.cjs` at one scale
per strip, feet on the floor) and six Seedance takes started FROM her painted
plates (`trans_land` 12 cells over the 2.6 s recovery, `trans_dash` 8, and the
four swings — claw_1 11, claw_2 11, finisher 9, burst 9 — each windowed to one
strike; the auto selector hits its ceiling inside a slow wind-up, so the burst
and the finisher are sampled evenly across the strike instead). The four
back-walk plates (armed and bare) refired as stills. Every k re-measured by
`tools/swingk.cjs` against the sheet cell of the same moment and written into
`HERO_TRANS` / `HERO_AIR_STRIP` / `HERO_WALL_STRIP` / `SWING_STRIP`. Takes in
`assets/source/takes/style_d/`, stills in `assets/source/hero/style_d/{trans,
backwalk}/`. `frames feel hero artbible gait` green with the new strips.

The fidget too: the first painted take folded her arms and then barely
moved, so it was refired with the stomp written large — arms cross over six
cells, then ten cells of the foot lifted high and slapped down with the body
bouncing (`intro: 6`, k 0.8).

**THE CAST FOLLOWED (same day).** The owner's phone showed him why the old
NPC sheet had to go before anything else: *"Why are they all pixeled and not
blended"* — 150×195-pixel cells keyed with a hard cut, and Ratchet drawn at
2.6× that. All 42 cells (six machine folk and the gate guard, six yaws each)
refired from their own blurred cell as the shape reference, each one's OWN
palette named in words and the corridor anchors as the rendering only, and
laid by the new `tools/yawsheet.cjs` — one scale per row so the turntable does
not pump, feet on the cell floor, 4× the old cell — shipped at 1800×2730.
Four refires: one welder cell that timed out, one tinker cell that came back
dark and mossy (the palette line now says "NOT dark, NOT green" and it
obeyed), and the two guard cells that came back on WHITE despite the black
line (§4's old lesson; a louder black line fixed both). The six dialogue
busts re-cut from the new sheet by `tools/npcbusts.cjs` (now reading the
webp). Plates in `assets/source/npc/style_d/`, before-sheet beside them,
contact in `_sheets/npc_6yaw_style_d_contact.png`. `artbible lowres folk
npcstrip` green; the six NPC rooms photographed by `tools/roomshot.cjs`.

**Ratchet's eight act plates and the six work loops, same sitting.** His
notice / talk_1 / talk_2 / tic / vent / work_1 / work_2 / resting plates were
refired with the OLD plate as pose only and the NEW painted front cell of his
row as the character — so the booth's Ratchet and the walking Ratchet are one
copper machine for the first time (the old act plates were a pale bone-white
body the sheet never had). The five machine-folk loops and his bench loop are
Seedance takes started from each body's painted three-quarter cell, cut by
`vidstrip auto:24` (`NPC_LOOP_CELLS` re-counted: servo 24, mono 24, patch 24,
sage 24, lumen 10 — the nymph's take grows slowly through the clip, so only
the first ten cells keep her under the 15 % pump ceiling; `ratchetLoop` 24 at
its draw site). Takes in `assets/source/takes/style_d/loops/`, plates in
`assets/source/ratchet/style_d/`. `npcstrip folk` green.

**The Scrap Meadows skyline** was the last PIXEL ART on the first outdoor
screen: three 272-pixel CC0 parallax layers (`ind_far/mid/fg`) stair-stepping
at 168 px tall. Refired as three painted 21:9 plates — the near factories
from the old layer as a blurred layout reference, the mid ruins and the far
towers freehand in the anchor's paint — keyed (`--white` for the two that
came back on white), made to repeat by the new `tools/wraptile.cjs` (the
last 7 % cross-faded over the first, so the strip wraps without a wall in
the sky), shipped at 1600 / 1400 / 1200 wide with alpha. `silTint` still
turns the far and mid layers into zone-gradient silhouettes and washes the
near one toward the zone, so every zone keeps its colour. Masters in
`assets/source/sky/`.

**The roster's five enemies** (crawler, hopper, blob, flier, turret — the
five rows Kingdom 1 fights) refired, all 40 cells, each from its own blurred
156×114 cell with its palette named, laid by `tools/yawsheet.cjs --cols=8`
at 4× the old cell and — measured off the old sheet — the old rows' TIGHT
fill (1.0, feet on the cell edge; blob 0.94 / 0.06), because `drawAtlas`
sizes an enemy by its cell and a looser row would have shrunk every one of
them. The untouched rows (hzd, brood, atlas, zero, prism, mother) ride along
upscaled; the sheet ships at 2496×2508. Two white-field refires. Plates in
`assets/source/roster/style_d/`, contact in `_sheets/`. `artbible lowres
frames` green; A1 / A6 / A7 / A2 photographed.

**NULLFANG, the first guardian, painted** — the bossparts pipeline exactly as
`.claude/skills/art-prompts` §5 lays it out: `extract` (16 blurred rects),
the whole figure and the HEAD fired first as the anchor, the other fourteen
fired against the painted head as IMAGE 2. Three small round joints (hip,
shoulder, neck) came back as HEADS — the anchor outshouting the blurred
part, §2's lesson in reverse — and tail1 as a curved chain; all four refired
against the painted BODY as the anchor with "NOT a head, NO face, NO mane"
and came back as parts. `rebuild` from 1024-px copies (the 2K plates as data
URIs crash the page): 16/16, five joints letterboxed for aspect drift
(neck 29 %, bleg0 −24 %), and `tools/bossshot.cjs A4 idle,walk,roar,atk`
shows him assembled without a gap the eye finds. `artbible bosspace lowres`
green. Plates in `assets/source/beast/style_d/`, before-atlas beside them.

**THE WOLF LINE, painted** — the Alpha's eleven states, the wolf's seven,
the cheetah's seven. The first take was fired from the shipped renders
themselves and came back as the renders with a rim light: §2 of
`art-prompts` in reverse — an unblurred reference carries its rendering
style however loudly the prompt says not to. Refired from copies blurred to
nothing but shape (sigma 5 at 1280 px) with "NOT a 3D render, NOT photoreal
metal, no specular highlights" as the loudest line, and the second take is
paint: brush planes, ink, the cyan rim. `drawBeastPlate` scales the WHOLE
IMAGE by k, so the new plates were refitted by the new `tools/refit.cjs`
into each old plate's frame at the old subject's size — every Alpha k and
foot stays true, and `bossshot A10 rest,coil,roar,leap` shows him his own
size. `artbible lowres` green. Plates in `assets/source/beasts/style_d/`.

**Reviewed and KEPT** (contact-sheeted, judged against the anchor, left
alone): the six NPC places (`booth_front`, `forge_front/interior/table`,
`carrel_front/interior`, `hollow_front/interior`, `den_interior`,
`oracle_booth/interior`) and Kingdom 1's structures and terrain (`gate_city`,
the cave mouths, `lair_den`, `lair_nest`, the obelisk, `rock_a`, `ceil_a`,
`fore_a`, `edge_a`) — all already illustrated plates from §1g's world pass,
brush and ink, and they sit beside the painted cast without a seam. Kingdom
1 is one look end to end.

**The kingdom harness is green again** (owner: "fix all"). The two reds were
the instrument, not the game: the new first-scrap ACQUIRED card opened under
the harness's stationary player and froze the room, so every enemy stopped
mid-measure (the hopper in the Cache read 3 pictures) — the boot now sets
`sawScrap` the way it sets `tut`; and the plate-share measure shot a gate
without its plate and got the procedural cave mouth in its place, which for
`gateDeep`'s dark rock is the same picture (3 %) — under `G.artProbe` a
declared-but-missing plate now draws nothing, and the deep gate reads 10.0 of
12.2. Blob and Cache keeper were already fixed by the painted roster and the
Cutter.

**Still in the old 3D look, on THE FIRING LIST in order** (Kingdoms 2–5, the
same pipelines): the four guardian atlases — eagle, furnace, glaciere, prism,
mother (`bossparts extract` → head first → the rest against it → `rebuild`
from 1024-px copies → `bossshot`); the kingdom enemies outside the roster
(`characters/{kiln,rime,snare,bat,breaker,sage}` and `beast/`,
`eye/`) — blurred cells, palette named, `refit.cjs` into the old frames; the wallpapers via `bgderive`; the guardian parts
atlases (75 parts); the enemy briefs (§2i, §2l, §2n, §2p); the lairs and gates
(§2f, §2g); the four §2aj plates.

## 2al. THE KINGDOM HARNESS — the protocol, driven live, every door walked ✔ IN THE SUITE 2026-09-02

`tests/kingdom.cjs [zone…]` asks the running game, kingdom by kingdom, for
what CLAUDE.md's KINGDOMS ARE THE UNIT promises:

- every room's declared art (`assets/roomassets.json`) is a real file the
  media manifest knows;
- every enemy placed in the kingdom, measured WHERE its room places it,
  shows at least four different pictures alive against a player stepping in
  and out of its reach;
- the guardian can be hurt by her real claw, can be staggered, can die, and
  has a lair (its arena's door into the kingdom's grotto);
- every NPC has a place of their own — an interior behind a door, a housing
  in `ROOM_PROPS`, or a cave — the trader's camp counts because the den is his;
- a bench stands on the road from the kingdom's entry to its guardian;
- **every depth door is WALKED**: the room loads, she stands before the
  door, the frame is drawn, the door is withheld from `GATE_ROOM`, the frame
  is drawn again, and the door's 440 px of frame must change. Where the
  door's family wears a plate (the zone gates, the cave mouths) the plate
  alone is withheld too and must account for its own share — the check that
  would have caught §2ag the day it happened;
- every one-shot sound decays (`tests/tails.cjs`, run once for everyone);
- the zone's music slot streams from files the build knows.

**Day one, measured honestly**: every door in every kingdom draws; every
guardian is hurt, staggered, killed and lairs; every NPC has a place; every
road has its bench; every room's art resolves. The reds are the enemies
whose bodies hold fewer than four pictures alive — the blob everywhere (two),
and in Kingdom X there is no NPC. Those are Category 3's enemy briefs
(§2i, §2l, §2n, §2p) and the Cache's missing keeper, and the harness stays
red until the plates land, which is what it is for.

## 2ak. THE SCORE, MEASURED — six guardian themes at the house level, and the tail gate in the suite ✔ SHIPPED 2026-09-02

**What was already there**: one theme per guardian (`mus_nullfang`,
`mus_talonhost`, `mus_furnace`, `mus_glaciere`, `mus_prism`, `mus_mother`, and
the Alpha's), wired ahead of `mus_boss` in `RECORDED_TRACKS`. What nobody had
done was measure them (composer §4). Measured:

| cue | was | now |
|---|---|---|
| nullfang | −9.3 LUFS, peak **+0.2 dBFS**, LRA 14.7 | −14.1 LUFS, −4.3 dBFS, LRA 14.6 |
| talonhost | −9.2, **+0.5**, 12.5 | −14.1, −4.3, 12.5 |
| furnace | −9.8, +0.1, 8.8 | −14.1, −4.0, 8.7 |
| glaciere | −9.1, −0.1, 19.4 | −14.1, −4.3, 19.5 |
| prism | −9.7, **+0.5**, **5.2** (flat: the build was a lie) | **re-fired** — see below |
| mother | −9.7, −0.1, 18.3 | −14.0, −4.4, 18.2 |
| alpha | −10.3, −0.0, 12.9 | −14.0, −3.4, 12.8 |
| boss / hero / meadows (reference) | −15.3 / −14.1 / −16.3 | unchanged |

Five of seven clipped at or over 0 dBFS and sat 5 dB above every other cue
in the game at the same 0.6 slot gain. Mastered with a LINEAR loudnorm to
−14 LUFS / −1 dBTP — a gain change, no compression, so every LRA is what it
was; the as-fired masters are in `assets/source/music/asfired/` (RULE ZERO).
The 1–4 kHz gameplay band sits 8–10 dB under full-band on all seven.

**PRISM PROWLER re-fired** (composer §1–§3, two takes, `sonilo_music`):
*a hunter you cannot tell from its reflection — her five-note motif turned
upside down on bowed glass, a second voice one beat behind it, struck glass
and taiko climbing, a drop to one shimmer, both voices together, cut
mid-phrase.* Take b measured LRA 18.4 with a 17 dB climb across the piece
(take a: 13.7, a dead 0.9 s at its end); cut to a seamless loop (2 s tail
crossfaded into 2 s head, seam at 0:02), gained to −14 LUFS. Both takes
archived.

**THE TAIL GATE** (`tests/tails.cjs`, in the suite): every one-shot under
`assets/sfx/` must end at least 35 dB under its own peak and not start on a
click. First run: 27 of 108 failed — the six guardian roars, the landings,
the purr, two of her voice takes, nine of the swing/foe set. All faded per
§2ae (25% of length, 90–600 ms, exp), originals in
`assets/source/sfx/asfired/`. `hz_swing1` had a container start offset that
made the fade read it as 20 ms; rebuilt from a decoded copy.

## 2aj. KINGDOM 1's SECRETS — two hollow walls, a cellar, a pit only the dash crosses ✔ WIRED 2026-09-02 — plates on THE FIRING LIST

**The gap** (the review's level-density mark): Kingdom 1 had its side wings
(A5–A9, the sage cave) and nothing hidden behind what she could break, and no
reason to walk back through it once NULLFANG fell. Three rooms now, each
paying what a dead end owes (`tests/deadend.cjs`), each measured by
`tests/secrets.cjs` with the real claw, the real pogo and the real jump:

| room | where | what | pays |
|---|---|---|---|
| **A11** | behind A9's west wall (the chime's arena) | two columns of brittle rock, cut sideways with a claw — the same `B` the pogo floors use | the Ancient Coin (`secret`), scrap |
| **A12** | under the camp: a brittle floor between the bench and the trader in A3 | a twelve-tile spike pit. A full run-up jump measures 312 px, the pit is 384, the dash adds 150 — so it is the reason to come BACK once the lion has given her the dash | the Star Fragment, scrap |
| **A13** | behind A6's west wall (the vent climb) | the Deaf System's pocket: a terminal with their story (`t5`), nothing that hunts | the second coin, scrap |

The bench before NULLFANG already stands in A3 (col 8); `tests/kingdom1.cjs`
holds it.

**Stand-ins, and the plates they wait for (ART IS HIGGSFIELD'S — every
structure is a Higgsfield plate; these are `B`-tile stand-ins until fired):**

- **2aj-1 THE HOLLOW WALL** (×2: A9 west, A6 west). Brief: *"A plug of loose
  grey-green rubble and cracked concrete filling a rock passage, two tiles wide
  and three tall, the stones fitted but not mortared, dust in the joints, one
  hairline of cave-dark showing through near the top — the same spoil and
  slab language as the meadow's mounds. Side view, pure black field, no
  ground, no shadow."* Keyed as a `B`-wall plate: drawn over the brittle
  columns, gone when they are cut. Palette: the meadow's stone (§2ab), no
  amber.
- **2aj-2 THE CELLAR HATCH** (A3, cols 10–11). Brief: *"Two floor tiles of the
  camp's packed earth and plank, sagging, a dark seam between the boards, a
  ring of worn ground around them where feet have avoided the soft spot."*
  Drawn in the floor plane over the `B` pair.
- **2aj-3 THE VAULT** (A12 backdrop). Brief: *"A buried machine cellar under a
  meadow camp: earth walls held by rusted girders, roots through the ceiling,
  a twelve-tile trench of rusted spike-rail in the floor, the far shelf a
  fallen generator housing. Three depth bands, the far band dark (§9)."*
  `--bg` intake, derived by `tools/bgderive.cjs`.
- **2aj-4 THE DEAF POCKET** (A13 backdrop + terminal alcove). Brief: *"A low
  rock pocket wired by touch and light: no speakers, no antennae — braided
  copper lines along the walls, small lamps at hand height, a terminal set
  into a niche, everything worn smooth by hands. The Deaf System's make
  (docs/DEAF_SYSTEM.md)."*

## 2ai. THE UNDERDOG ARC — the loss, the world noticing, the change on the victory ✔ SHIPPED 2026-09-02

**The skill** (.claude/skills/underdog-arc): growth is felt when she was
genuinely weak and it cost her, the world noticed out loud, each power is
attached to what taught it, and she LOOKS different — on a victory, not on a
hidden threshold three rooms later. The machinery was 80% built; what was
missing was authored. Five things, in the skill's own impact order:

1. **The unwinnable first meeting** (`meetCheck`/`meetStep`, js/game.js;
   `tests/meet.cjs`). On the A2 crest, before the Alpha and long before A4,
   NULLFANG drops out of the sky, walks up, swats her the length of the mound
   and bounds away east. Staged per manga-direction as an impact triple with a
   silence on each side — music gone, controls gone, hints muted, the paw held
   a hair too long, the frame stopped white, the aftermath with the camera
   holding both of them. It costs her one core and never the last: a survival,
   not a scripted death. A4 wakes as the rematch (the same slam, "It remembers
   the corridor"), Ratchet names the dent until she has answered it, the Braid
   marks meeting and rematch, and the gallery keeps THE CORRIDOR — one Seedance
   film from her canon element and a bossshot of the lion
   (`assets/source/films/meet_asfired_1280.mp4` → `assets/video/meet.*` and
   the light tier), unlocked by the meeting itself.
2. **The world says what it makes of her.** The eighteen standing lines
   (dismissive → surprised → deferential, six NPCs) existed in English and
   Arabic and fell back to English in Turkish, Chinese and Russian. All five
   languages carry them now; `tests/arc.cjs` refuses a language that quietly
   says the English one.
3. **The silhouette changes on the victory** (`evoTier`, js/entities.js;
   `checkEvo`, js/game.js). It fired at 5/14/26 hidden points — tier 1 in a
   corridor on two abilities. The tier is the count of guardians she has put
   down (1 / 3 / 5), it lands on the frame the guardian falls, before its flag
   (which waits for the cut), the card is held until the cut hands back, and
   a save that already wore a higher tier keeps it.
4. **A death is a beat** (`onPlayerDeath`, `brDeath`). One rotating line under
   the toll, the Braid keeps where she fell, and the trader says "You came
   back" once per fall, ahead of his standing line.
5. **The Braid, shown** (`pauseWorldLine`). The pause screen carries the
   world's code, which way it leans and its laws — the screen she opens most,
   not only behind its own button.

Measured by `tests/arc.cjs` and `tests/meet.cjs`; `kingdom1`, `opening`,
`cutskip`, `film`, `regress` stay green.

## 2ah. THE OPENINGS, MEASURED — Nullfang and the Alpha against the ladder ✔ SHIPPED 2026-09-02

**The owner's law** (.claude/skills/boss-openings): *"a minimal opening ...
obvious, but also still minimal ... there should always be an opening."* In
this engine `opening_ms = recovery − 33`: under 250 fits nothing, 250–500 is
the minimal default, 500–900 is generous, over 900 is a gift the fight may
hand out ONCE, tied to its hardest bait.

**It was never measured, so it was wrong in both directions.** Read off the
timers, the swipe was "minimal"; driven against a scripted player
(`tests/openings.cjs`, now in the suite), the swipe's cooldown handed out a
1.2 s opening three times in four, the pounce 2.1–5.5 s (a quarter-second
settle, a half-second idle, then 1.4–2.4 s of prowling before the coil was
allowed to fire), and the dive never came at all — its clock only ran during
the prowl. The Alpha's "deliberately not generous" claw measured 1.2 s: a 0.62
rest with three 0.3 s band walks stacked on top.

**The rung of every move, and what it opens for now** (ms, p75 across the
stand-and-trade and moving scenarios, both phases):

| fight | move | rung | tell | opening now | was |
|---|---|---|---|---|---|
| NULLFANG | swipe (×2 in phase 2) | 1 obvious | paw rises, 0.5 s | 367–717 | 400–2533 |
| NULLFANG | pounce | 2 positional (it leads her) | the coil, 1.0 s | 683–933 | 2100–5483 |
| NULLFANG | dive (spring→perch→dive) | 4 delayed | the perch flattens, last 0.45 s | 650–833 | never fired |
| NULLFANG | roar | — damage-free (shove + a crawler) | 0.75 s | open time | |
| NULLFANG | null crash (3 blind pounces → stunned) | 4 delayed | the field is the tell | **1.7–2.1 s — THE GIFT** | |
| NULLFANG | daze (a hit-group breaks it) | reward, not a move | | 1.6 s + settle | |
| THE ALPHA | claw / bite | 1 obvious | 0.35 s step-in | 350–667 | 467–1233 |
| THE ALPHA | leap → miss → spin | 1 (the spin is the read) | the coil, 0.5 s | **1.6–1.9 s — THE GIFT** | same |
| THE ALPHA | roar (stun radius) | 1, with a positional reward | 0.7 s + the floor ring | 667–817 | 817–1633 |
| THE ALPHA | howl (summons) | — damage-free | 0.7 s | open time | |

**What changed to get there** (`js/entities.js`, `js/wolves.js`):

- NULLFANG's prowl is 0.4–0.8 s (was 1.4–2.4); the coil fires straight out of
  the idle when she is in its band and the last move was not already a pounce
  (recency debt — a pounce loop is one skill wearing a coat); the swipe
  cooldown is 0.9–1.3 s (was 1.5–2.4) so the idle, not the cooldown, is the
  opening; the landing settle after the dive matches the pounce's; the ambush
  clock runs in the idle too, so the dive exists again.
- The Alpha's claw and bite rest at 0.45 of the guardian rest (was 0.62), the
  band walk is two 0.2 s beats (was three of 0.3), the roar is 0.4 s + a 0.6
  rest (was 0.5 + 1.05), the howl 0.45 s + 0.6.
- **The cold-dice floor** (§4 of the skill) in both fights: three landed blows
  in a row (`denied`) buy her an extra 0.7–0.8 s beat of stillness and the
  rung-1 move next — the swipe path for Nullfang, the close pair for the Alpha.
  A rest she is not hit through clears the debt.

**The tells that shared a drawing** (ART_BIBLE §3.3 / §3.5): the Alpha's coil
borrowed the roar's plate, so the mid-band tell and the far-band tell were one
picture; and drawAlpha returned before Boss.draw's rising amber, so four of its
five wind-ups wore no amber beyond the roar's floor ring. Fired: `alpha_coil`
(crouched, loaded, amber in the seams — `assets/source/beasts/alpha_coil.jpg`),
and an amber wash that climbs over every named wind-up (`alphaTint`). The
leap plate's amber corkscrew measured 18.5% amber on a strike, which is the
one thing the hue law forbids, so it was repainted with the wolf's own red.
`tests/artbible.cjs` now measures THE ALPHA: shapes, amber above rest on
coil/clawwarn/roarwarn, no amber on rest/leap, feet on the floor.

## 2ag. THE MONUMENTS WERE ORPHANED FOR HALF A DAY ✔ REWIRED 2026-08-29

**The owner, holding his own Higgsfield library up: "Why aren't you using any
of those?!"** He was right for five of the six. The repainted city gate was
visibly live in W2 — but the morning's door reshuffle (2cf31e7, the fix for
§2ad) made every guardian grotto a `cave` room, and the cave-mouth branch of
drawGateDoors runs before the zone-gate branch. All five kingdom monuments
went from reachable to declared-and-never-drawn in one commit, silently — the
exact §7 failure, created by a fix for a different visibility failure.

The rewire: a door INTO a guardian grotto, seen from outside, wears its
kingdom's monument (cable iris, furnace horseshoe, split archive, bone arch,
flesh iris); from inside the grotto, and at every ordinary rock passage, the
mouth family keeps the job. Photographed at all six doors; seam, shopread and
grammar green.

**The lesson for both sessions**: a draw site is not a place, it is a PATH —
tests/artbible's declared-and-drawn check runs the rooms it knows, and none of
them was a guardian door. Reachability changed by a commit that never touched
the plates or their draw code.

## 2ab. THE INTAKE GATE — nothing is keyed until it has been measured ✔ SHIPPED 2026-08-25

**The owner's instruction:** *"pipeline to check all artwork that lands from
Higgsfield to make sure they do not have this type of error again. It should
check all the artwork, make sure every single image is different, create an
error free prompt to generate such an image and refuse anything less than
that."*

**`tools/intake.cjs`** is that gate. Everything Higgsfield returns goes through
it before a single pixel is keyed, and it exits non-zero when the take is not
good enough — so it can stand in front of the build rather than beside it.

```
node tools/intake.cjs <clip.webm> [--from S --to S --want N]   # a take
node tools/intake.cjs a.png b.png c.png                        # a set of plates
node tools/intake.cjs --dir <folder>
```

Four measurements, all of them the reasons art has actually failed here:

| check | what it refuses | bar |
|---|---|---|
| **distinct** | a take that is a photograph with a wobble | 9 pictures, found without dropping the selector below 3.0% |
| **field** | a background the key cannot cut cleanly | field sd under 26 |
| **edge** | a silhouette walking out of frame | 4 px slack on every border |
| **cover** | a character too small in frame to cut | 4% of the frame |

**The distance is measured against the SUBJECT, not the frame.** That was the
bug that made the first version disagree with the cutter: normalising by frame
area lets a big flat field swamp a real change of pose, so a clean take read as
100% still. It now normalises by coverage — alpha where the plate is keyed,
value where it is not — and it finds the subject by distance from the *border
median in either direction*, because one take came back on a white field and a
dark-field assumption reported a character filling a third of the frame as 0.1%.

**A refusal is not a verdict, it is a brief.** On any fault the tool prints the
correction to fire, phrased positively — naming a thing forbids nothing, so
"continuous travel, the body somewhere new in every frame" is written rather
than "no repeated frames". Faults map to briefs for distinct / threshold, field,
and edge / cover.

It vetted its own first batch: the three style pilots below measured 14.7%
apart at worst, every field flat, no silhouette on a border. ACCEPTED.

## 2aa. THE TAKES CONTAIN FEWER PICTURES THAN THEY CONTAIN FRAMES ✱ MEASURED 2026-08-24

**The owner, from a contact sheet:** *"the images that Higgsfield is generating
for the artwork does not always create the correct sequence of the movements of
the character. Most of them are actually replicated... instead of a sequence of
images to generate a movement."*

**He is right, and `tools/framedupe.cjs` now puts a number on it.** Measured on
the strips as shipped, cell against the cell before it:

| strip | cells | DEAD (same drawing twice) |
|---|---|---|
| patch | 24 | **19** |
| mono | 24 | **12** |
| lumen | 24 | 4 |
| claw_1 / claw_2 / burst | 13 / 11 / 10 | 1 each |
| servo, sage, ratchet, finisher | — | 0 |

**Thirty-eight dead cells**, and the cause was mine: sampling on a CLOCK. A
generated take is not a metronome — the model holds a pose, moves fast, holds
again — so N evenly spaced samples spend most of their cells inside the holds
and skip through the part where the body actually moves. Doubling the count
(§2z) made the two worst takes worse.

**The frames are chosen by CONTENT now** — `tools/vidstrip.cjs auto:N` walks the
window finely and keeps a frame only when it differs from the last one KEPT. N
is a ceiling, not a count. Dead cells across the whole game: **38 → 1**, and
`tests/frames.cjs` fails the build if a strip of repeats is ever cut again.

**WHAT THIS SAYS ABOUT THE GENERATION, which is the owner's real point.** The
tool reports how much movement each take actually contains, and two of them are
duds:

- **patch — 10 distinct pictures in five seconds**, and the threshold had to
  drop to 1.5% to find even those.
- **mono — 9.**
- servo, sage and lumen genuinely hold 24 each at full threshold, as do all
  four attacks.

So it is not the model in general; it is those two takes. **`patch` and `mono`
need re-firing with the brief pushed toward continuous motion** — bigger travel,
no held beats — and they go on THE FIRING LIST. Until then they carry their real
frames and nothing else, which is why `NPC_LOOP_CELLS` is per-body.

**And every future take should be measured before it is keyed.** `framedupe`
against a fresh cut says in one line whether the generator gave a movement or a
photograph with a wobble.

## 2z. THE FILMS WERE BEING PLAYED AT HALF THEIR FRAME RATE ✔ SHIPPED 2026-08-24

**The owner:** *"use the films to actually improve the actual ingame move by
maximizing frames for each move."*

He is describing something that was really happening. Six cells per attack was
chosen before a single clip existed. The takes are **24 fps** and the blows run
0.30 to 0.54 seconds, so each film HELD nine to thirteen distinct frames of the
move — and the game was showing six of them. The other frames were sitting in
the scratchpad, already paid for.

Re-cut at the source frame rate, from the same clips, at **no credit cost**:

| attack | window | was | now | per frame |
|---|---|---|---|---|
| `claw_1` | 3.02–3.56 s | 6 | **13** | 40 ms → 18 ms |
| `claw_2` | 1.90–2.34 s | 6 | **11** | 40 ms → 22 ms |
| `finisher` | 2.56–2.95 s | 6 | **9** | 40 ms → 27 ms |
| `burst` | 3.17–3.58 s | 6 | **10** | 53 ms → 32 ms |

Past that there is nothing to gain: a strip longer than the moving part of its
clip is duplicate frames wearing a bigger file. Each window is the stretch of
that take where the body is actually moving.

**AND THE FIVE JOB LOOPS WERE WORSE.** Those clips are 5.04 s at 24 fps — 121
filmed frames — cut to **twelve**, one in ten. Re-cut at 24 from the same
clips: servo, mono, patch, sage and lumen. The tempo doubles with them, because
`fps` is columns a second and `run` is a burst measured in columns, so twice as
many columns for the same movement needs twice as many of both to take the same
time; the holds are seconds and do not move.

This does not contradict the cadence work of 2026-08-23. That note is right —
more frames never stops a cycle reading as a cycle, and the fix for loopiness
was bursts, varying tempo and holds. Frame count is the other axis entirely:
whether the motion inside a burst is smooth or steps. Both were wrong, and this
is the other half. Ratchet keeps his twelve until his clip is re-fired, which
is why `NPC_LOOP_CELLS` is a table and not a constant — the literal `12` at the
draw site was true of every strip when it was written and false the moment one
was re-cut.

**A cell count is not a constant, it is a fact about a file** — and getting it
wrong is silent. Re-cutting turned six cells into thirteen, and until the table
caught up the game played cells 0-5 of 13: the first 46% of the swing, ending on
the wind-up, with nothing on screen looking broken. `tests/frames.cjs` asserts
the declared count against the sheet's own width/height now, so the next re-cut
cannot ship half a move.

The reference cell each draw scale is measured against moved with the recount
too — it is a moment in the move, not a fixed slot. `tools/swingk.cjs` DEF is
re-pointed and re-run whenever a strip is re-cut.

## 2y. THE MINI STAGE — a tree that sells verbs has to show them ✔ SHIPPED 2026-08-24

**The owner:** *"when I choose the skill from the tree, it should open a window
next to it showing me the character doing it in a mini screen... And the same
goes with the upgrades I would get when beating the bosses — the jet, the
slash, getting the new sword."*

A node called "Quantum Claw" with a line of description under it is a purchase
made on faith. `js/riddles.js` `drawSkillDemo` is a window that plays the move:
her own cells from her own sheet, in the order the game plays them, with the
thing the skill ADDS drawn beside her in the game's own vocabulary of light —
the crescent leaving the blade for the wave, the third jet for the triple
jump, the shockwave for the plunge, the blade going out and coming back for
the boomerang. Eleven skill scripts and six power scripts; anything without a
script draws her standing, which is honest rather than misleading.

The same component draws the ACQUIRED card when a boss hands over a power, so
the jet and the sword are shown doing their job rather than sitting still as
an object.

**Two things fell out of building it.** The tree now has a column for the
window rather than the window covering the tree; and the touch hit-test was
written against the TWO-column layout and never learned about the three-column
one the purifier branch grows — so on a phone, with the sword, every node past
the second column selected the wrong skill. Both screens read one
`skillLayout()` now, the same fix the pause menu and the film gallery already
carry.

**What is NOT in it:** the scripts are pose sequences plus procedural light,
not fired video. If the owner wants these to be little films of her performing
each move, that is a firing list of seventeen clips and it goes on THE FIRING
LIST — the mechanism to play them already exists (`vidstrip` → strip →
`drawStripCell`), which is how the four attack strips work.

### ⚠ tests/tells.cjs ASSERTS A STRING ITS OWN ENGINE NO LONGER HAS (art session, 2026-08-24)

**For the code session.** `the central cue hook is gone from the build — TELL_ST
matches nothing to a sound`. It is not gone: commit `63571c8` ("The warning is
one sound at three sizes, and that is on purpose") changed the hook from
`sfx('tell')` to `sfx('tellbig')`, and the harness still greps `index.html` for
the literal `if (TELL_ST.test(this.st || '')) sfx('tell')`. The rule is being
applied; the test is looking for last week's spelling of it.

### ⚠ tests/terrainrun.cjs "she gets moving in every room" FAILS IN C2 — PRE-EXISTING (art session, 2026-08-24)

**For the code session; not touched from here.** `C2 0px` — she never moves at
all in that room. **Reproduced with this session's changes stashed and the
build regenerated from the stash-clean tree**, so it is not the NPC voice, the
gate walk or the grade pass. It also fails on its own, twice out of two, so it
is a real defect rather than a load flake: something in C2 is holding her still
from the first frame.

`tests/twin.cjs` "...but reaches no further — centre unchanged" fails the same
way and for the same reason: **twice out of two alone, and it still fails with
this session's changes stashed.** Also the code session's.

`tests/tutor.cjs` failed in the same suite run and PASSES ALONE — that one is
the load-dependent kind: it stalls on the `coin` step under a full suite and
completes the whole `move → out → jump → gate → atk → kill → coin → buy → heal
→ node → skill → go` chain when run by itself.

### ⚠ tests/cavedark.cjs "the dark stays in the cave" FLAKES UNDER LOAD (art session, 2026-08-24)

**For the code session, whose harness it is — not touched from here, because it
is new and being worked on.** In a full-suite run it reported
`A1 reads 17.37 with the pass and 60.7 without it`, i.e. the cave-dark pass
darkening a room that is not a cave. Run on its own on the same build,
three times: `60.88/60.83`, `60.78/60.85`, `61.35/61.43` — the pass correctly
makes no difference in A1.

So the measurement is being taken before the room it names is actually the room
on screen. Two other harnesses in this suite had the same shape of defect and
both were fixed the same way — by waiting on the STATE rather than on a number
of frames (see gait's stride bob below, and grammar's resolution pin).

### ⚠ tests/gait.cjs HAD TWO LOAD-DEPENDENT CHECKS — both fixed (art session, 2026-08-24)

Neither was a game defect, and both failed only inside a full suite run:

**"a light push on the phone stick is a walk, not a sprint"** — `186 px/s at a
light push vs 100 at full`. It measured the stick by letting her RUN for 45 real
frames and reading her speed at the end, which also measured whatever she ran
into: the light-push leg carries her ~140 px before the full-push leg starts
from there, and on a loaded machine the bigger frame deltas carried her into a
wall. She accelerates in place now — `player.x` is pinned each frame, `vx` is
integrated independently of it, so the number is the control's.

**"her body rises and falls as she strides"** — `1.34 px` against a 1.5 px floor
and a 2.94 px norm. The bob is a function of `stridePh`, and 48 real frames
cover however much of a stride the frame rate happens to deliver. It samples
until the stride itself has advanced two full cycles now: 2.25 / 2.79 / 3.10 /
2.96 over four runs.

### ⚠ tests/folk.cjs "the strip advances while it plays" IS FLAKY — 3 in 5 (art session, 2026-08-23)

**Not caused by the run fix above.** Measured on `4b3afe9` itself, in a clean
worktree with that commit's own build and this change absent: **three failures
in five runs.** On the branch with the run fix it is the same rate, and the run
fix touches `states.png`, `HERO_REG`, `tools/herocell.cjs` and docs — nothing
the NPC job system reads.

The failing line, across runs:

```
FAIL ...and the strip advances while it plays  servo 22  mono  6  patch 19  sage  8  lumen  9
FAIL ...and the strip advances while it plays  servo  8  mono 13  patch 28  sage  6  lumen 16
FAIL ...and the strip advances while it plays  servo 21  mono 11  patch  0  sage 12  lumen 14
ok   ...and the strip advances while it plays  servo 25  mono 11  patch 12  sage  8  lumen 17
```

**It is asserting a floor on a quantity the design deliberately randomises.**
The commit that added it says so itself: bursts play "at a tempo re-rolled per
burst, with holds between", and `NPC_WORK` sets 3-5 fps for the sage against
9-14 for Patch-7. A fixed sample window over a re-rolled tempo with holds has a
low tail, and the low tail crosses the floor. `patch 0` in one run is the same
cause at its limit — the window closed inside a hold.

**This is the code session's to retune, not the art session's**, because the
floor encodes what the job system is meant to guarantee and only its author
knows which. Two shapes that would both keep the check honest: sample until
every body has been observed inside a burst rather than for a fixed span, or
assert per-character against that character's own `NPC_WORK` fps rather than one
shared number.

Worth fixing quickly rather than living with: this is a NEW check, it is the
one that caught real wiring rot, and a check that is red three runs in five is
one everybody learns to scroll past.

**FIXED by the code session, 2026-08-23.** The diagnosis above is right and the
measurement was worth more than the fix. Both suggested shapes were taken, and
there was a SECOND cause the art session could not have seen from the outside:

1. **It sampled a fixed window.** Now it accumulates only frames where that body
   is genuinely mid-burst (`work && hold <= 0 && play > 0`) and stops once it
   has seen 90 such frames. A hold is a designed pause, so counting it as
   evidence of a frozen strip was the check misreading the design. `patch 0` was
   a window that closed inside a hold, exactly as diagnosed.
2. **It asserted one shared floor.** Now each body is compared against its OWN
   `NPC_WORK` slowest tempo over the seconds it was actually seen playing.
3. **AND IT MEASURED NET DISPLACEMENT** — `|end - start|`. Bursts ping-pong on
   purpose (a stroke and a return), so a burst that runs out and back nets to
   nearly nothing while playing perfectly. It accumulates per-frame `|Δph|` now.

It cannot flake any more, and that is arithmetic rather than luck: the smallest
value the measurement can take is `fpsMin × playedSeconds`, and the floor is
0.9 of that same quantity. Six consecutive runs green, tightest margin 11%.

Thank you for measuring the rate instead of just reporting a red — "3 in 5, and
not from the run fix" is what made it a five-minute fix instead of an argument.

## 1i. THE RUN HAD NO CONTACT POSE ✅ FIXED 2026-08-23 (art session)

**The owner's report:** *"While the hero runs, you are only moving the back leg,
the one that is grayed out, which makes the other one seem as if it is just
sliding forward without actually running. As if we're standing on a scooter and
pushing with the other leg. That's why it looks fake."*

He was describing the cause, not just the symptom, and the sheet confirms it.
Counting the soles that sit near the floor line in each cell:

| cell | soles near the floor | sole-to-sole |
|---|---|---|
| `walk_a` | 2 | **69 px** |
| `walk_c` | 2 | **64 px** |
| `run_a` | **1** | 0 |
| `run_b` | **1** | 0 |

**The run had no contact pose at all.** Both run cells were single-support poses
with the SAME knee up, so the near leg never travelled and the only thing
changing between frames was one bent knee while the body slid forward. The walk
has a 69px stride to stand on; the run had nothing. js/entities.js had already
written the number down without drawing the conclusion: *"run_a and run_b span
20 and 18 cell-pixels — neither is a contact pose."*

**Fixed** by firing a real running contact into `run_a` — foot planted well
ahead of the body, trailing leg extended back and lifted. The cycle is now
contact → passing → contact → passing instead of passing → passing.
`HERO_REG.run_a`/`run_b` were re-measured with it: the new cell carries her
skull 0.045 of a cell further right than the pose it replaced, which is the same
size of head drift this table was built to cancel.

### THE GENERATOR WILL NOT SWAP TWO LIMBS — FIVE ATTEMPTS

`run_c`, the opposite contact, was asked for five times and refused every time:

1. as a described pose, from `run_a` — same leg leading;
2. as an absolute description naming which leg is dark and which is bright —
   same leg leading, and measurably so (forward mass 142.6 vs trailing 139.4:
   the two legs came back lit almost identically, so it had not swapped them,
   it had only opened the stride wider);
3. as an explicit "reverse the stride, the near leg goes back" instruction —
   came back a pixel-near copy of its own reference;
4. from `walk_c` as a pose template, asking only to convert a walk contact into
   a sprint without changing which leg leads — same leg leading;
5. with the head and lighting locked and only the legs described — same again.

**Mirroring the legs mechanically does not work either**, and it was worth
trying because that is the move that beat the black-margin problem
(`tools/replate.cjs`). A horizontal mirror of the leg band about the torso's own
axis SHOULD swap which leg leads and carry each leg's shading with it. It does —
but the cape and the pelvis do not separate on a horizontal cut, so every cut
line either mangled the scarf or left a seam at the hip. The tool was written,
measured, and deleted rather than shipped.

**This matters less than it looks, because of what the walk turned out to be
doing.** `walk_c` — the shipped "opposite contact" — ALSO leads with the near
leg (forward mass 153.1 vs trailing 96.2, the same sign as `walk_a`). The walk
has never had a true left/right alternation. It reads correctly because both
feet plant WIDE APART, not because the legs alternate. Wide contacts are what
sell a gait at this size. The run now has one.

### A FIRING CAME BACK WITH HER EYES OFF

The first accepted contact had an unlit visor — a dark empty lens where the rest
of the sheet carries two glowing cyan eye-lights. Cycled at 1:1 against `run_b`
that strobes her face on and off every other frame, which is a worse defect than
the one being fixed. Caught by laying the cycle out in play order rather than
looking at the cell alone, and re-fired with the glow named explicitly: the
replacement measures 79 against `run_b`'s 79.

**The lesson for the next pose fired into this sheet:** name the lit parts. The
identity lock in §1 lists silhouette, proportion, palette and costume, and the
generator honoured all four while quietly switching her eyes off — because
nothing in the brief said they were ON.

### WHAT IS STILL OPEN

`run_c` stays benched and the run stays two-beat. An on-model opposite contact
needs a source the generator cannot drift: a render from the model, or a hand
pose-over of `run_a`. The brief stays here.
---

## 1g. THE WORLD, DRAWN — 40 plates restyled, and the RULE that made it safe ✅ SHIPPED 2026-08-22 (art session)

**The owner's standing line for this pass:** *"the only change in the branch is
the artwork for the characters as drawings. also, the background should follow
those drawings alongside the floor and the walls and the terrain."* The cast,
the rock, the roofs, the strata and the backdrops went first. These forty were
what was left in 3D — the depth planes she stands on, the cave mouths, the
kingdom gates, the interiors, the NPCs' own places and the six guardian lairs.

Every one is **image-to-image from the plate already on disk**. Nothing here is
a new composition; the identity lock in §1 is not reopened.

### THE FINDING THAT SHOULD OUTLIVE THIS ENTRY

Told, in the loudest terms the prompt could carry, that *the black margins are
emptiness and must stay black*, the generator painted into them anyway.
Measured with the new `tools/alphacmp.cjs` on the eight terrain depth planes:
**seven of eight came back with a different silhouette**, and `edge_c` went
from 39% alpha coverage to 86% because it had filled the empty half of the
frame with a lava cavern and handed back a rectangle. A rectangle dropped into
a room does not read as bad art; it reads as a rendering bug.

Saying it louder is not the fix — that is the standing lesson of this pipeline
(NAMING A THING FORBIDS NOTHING). The fix is to stop asking:

> **`tools/replate.cjs`: RGB comes from the restyle, ALPHA comes from the plate
> on disk.**

which makes "restyle only" true by construction instead of true by inspection.
Alignment is arithmetic — the same 18% square padding `tools/plateprep.cjs`
applies, inverted — so it does not depend on the generator's framing either.
All forty plates then measured at **100% silhouette overlap** with what they
replaced. Every anchor, occluder rect and exit alignment in the game is
untouched, which is why this pass needed no code change at all.

### WHAT WENT IN

| group | plates |
|---|---|
| terrain depth planes | `fore_a` `fore_c` (the `edge_` pair and `fore_b/d/e/x` were never drawn and were deleted 2026-10-09) |
| cave mouths | `cave_mouth` `cave_exit` `cave_mouth_a`…`cave_mouth_e` |
| kingdom gates | `gate_city` `gate_foundry` `gate_archives` `gate_conduits` `gate_nest` `gate_deep` |
| interiors | `den_interior` `oracle_interior` `forge_interior` `carrel_interior` `hollow_interior` |
| the NPCs' places | `booth_front` `oracle_booth` `forge_front` `forge_table` `carrel_front` `hollow_front` (`winch_house` deleted 2026-10-09, never drawn) |
| guardian lairs | `lair_den` `lair_nest` `lair_forge` `lair_peak` `lair_vault` `lair_cradle` |
| the monument | `mindnode_obelisk` |

**They came back DARKER, which the grammar wanted anyway.** `tools/platemeas.cjs`
measured every backdrop against the plate it replaces: mean luminance fell on
17 of 18 and blown highlights went from 33.4% of the frame to 0.0% on
`cave_mouth_d`, 9.0% to 0.6% on `carrel_interior`. Chroma fell too. §9.1 and
§9.4 are further from their ceilings than before this pass, not nearer.

**One refusal, and it was the owner's kind of refusal:** `cave_mouth_c` came
back with a small human figure standing in the cave opening — a person, in a
machine kingdom, in a plate the player walks up to. Re-fired with the picture
named as empty of life, and the second take is what shipped.

**The 3D masters are not archived to `assets/source/`** and deliberately so:
git already holds the exact bytes at `e48e2fd`. Duplicating six megabytes into
the tree to say "we kept the master" is weight for a claim git already makes.
`git show e48e2fd:assets/backgrounds/<name>` is the recovery path.

## 1h. FIVE WORK STRIPS, FIRED AND ARCHIVED — ⚠ THE CODE SESSION OWES THEM A DRAW SITE (art session, 2026-08-22)

**The art is done and shipped. It is not drawn yet, and that is deliberate —
read this before wiring anything.**

Five twelve-frame strips, cut from generated clips of each machine-person doing
its own job: the warden works its console, the archivist draws tape through its
hands, the tinker welds, the orrery turns, the nymph breathes light.

    assets/characters/npc/{servo,mono,patch,sage,lumen}/work_loop.png
    manifest keys: servoLoop monoLoop patchLoop sageLoop lumenLoop

`tests/npcstrip.cjs` measures all sixty cells through `drawStripCell` — every
cell draws a body, no two cells are the same cell, the feet hold to ±1px, and
the body does not pump. Green.

### WHY THEY ARE NOT WIRED, and it is the protocol working rather than failing

This session fired these against the owner's *"npc movements looks as a its a
slide show gif"*. **The code session was solving the same complaint at the same
time, and got further:** `NPC_JOB` gives all six bodies a job on the six-angle
turntable with eased turns, and `TINKER_JOB` / `tinkerTask` plays Ratchet's
strip in bursts with varying tempo, ping-pong and a phase that never resets —
because the owner had already come back with *"the loop where I see the NPC
working is somewhat short... make it not repeat"*, which is a verdict on any
fixed-rate cycle, including the one this session had written.

So the art session's own `drawNPCLoop` was **dropped on the rebase, on purpose.**
A flat 12-cell strip at a fixed 10 fps is the thing the owner has already
rejected once, and `NPC_JOB` and the task machine are game logic — which
CLAUDE.md puts with the code session, not this one. Two draw paths competing
for the same five bodies is worse than one good one.

### THE WIRING NOTE — what to do with them

The two systems are on **different axes and both are wanted**: `NPC_JOB` says
where a body is LOOKING, the strip says what its hands are DOING. A turnaround
cell cannot show an arm welding, and a flat strip cannot turn away into its
work. The composition that fits what is already built:

1. Play each strip through the **same machine `tinkerTask` already is** —
   bursts, per-burst tempo, ping-pong, phase that carries across pauses. Do not
   give them a fixed rate; that is the rejected version.
2. Let the strip draw on the beats where the body is **turned into its job**
   and let `drawAtlas` with the eased `jobCol` carry the beats where it looks
   up and around. Ratchet's renderer is already exactly this shape: the loop on
   the work beats, a held plate for the acts.
3. **Facing is per character, and it is not `yawCol()`** — measured off the cut
   strips, servo, patch, sage and lumen face frame-LEFT and mono faces RIGHT.
   The archivist works its tape to the right, and a mirrored NPC works its
   bench through its own back. Values as measured: `servo -1, mono +1,
   patch -1, sage -1, lumen -1`.
4. Scale is the atlas row's own `k` (`ATLAS.sub[name].k`), so the strip lands at
   the height the still it replaces used to. Anchor is the bottom centre of the
   cell — `tools/vidstrip.cjs` writes them that way and `drawStripCell` assumes
   it, so no `plateFoot` is needed.
5. Add **no procedural bob under them.** The clip already moves, and a bob under
   real motion is the double-motion that made the guardians look like they were
   floating.

Until that lands the five draw exactly as they do today and nothing regresses —
this is the same "the key is here, the draw site is coming" arrangement every
other entry in this file has, inverted.

### THE MEASUREMENT THAT SHOULD OUTLIVE THIS ENTRY

**A BLACK SUBJECT CANNOT BE FIRED ON A BLACK FIELD.** The archivist's cable
cloak and the tinker's coat came back at **luminance 2 — the same value as the
empty corner of the frame.** There is no information in those pixels for any
key to find, and the first cut of both was a hollow outline with the chest and
legs punched out. No threshold recovers it, and neither does a flood fill.

So `tools/vidstrip.cjs` now DETECTS the field instead of assuming it:

- **black field** → flood fill from the border, so black in a fold, a hollow or
  under an arm survives (the `tools/blackkey.cjs` lesson, ported);
- **chroma field** → colour distance with a despill pass, because a chroma
  screen separates a black coat from its background by HUE, which is exactly
  the axis luminance threw away.

Those two clips were re-fired on green and both came back whole. **Any future
clip of a dark-costumed character is fired on green, not on black.**

### NEW TOOLS THIS PASS

| tool | what it settles |
|---|---|
| `tools/replate.cjs` | restyle in, plate's own alpha out — the geometry contract, enforced |
| `tools/alphacmp.cjs` | did the silhouette survive? coverage + overlap, so nobody squints at a contact sheet |
| `tools/platemeas.cjs` | luminance / chroma / blown-highlight drift against the plate being replaced |
| `tools/insidemeas.cjs` | the same, measured INSIDE the silhouette only — catches a detailed band flattened to a solid shape |
| `tools/npccut.cjs` | lifts one NPC cell off `npc_6yaw` onto black, square, as a generation source |
| `tests/npcstrip.cjs` | all sixty cells of the five strips: they land, no two are the same, feet stay down, no pumping |

**`tests/npcstrip.cjs` reported two false failures before it was right, and the
reason is worth keeping.** It judged movement by SILHOUETTE overlap, the way
§3.3 judges a guardian pose — and called the warden and the tinker static at
98.6% identical. They are not: the warden sweeps an arm across a console it is
already holding and irises a lens, the tinker tracks a torch along a seam.
Almost all of that happens INSIDE an outline that barely changes. A pose IS an
outline and is rightly measured as one; a work loop is not. It now measures
mean luminance change over the pixels either frame covers — twelve copies of
one cell score exactly 0, and the quietest real pair scores 1.8.

---

## 1. HZD-99, REGENERATED — the full character, all angles, all moves ✱ FIRST

**The ruling (owner, 2026-08-14):** the procedural body is visibly below the
rest of the cast — "not as good as the bosses and wolves" — and has no back
view. *"Use it as a template and let Higgsfield do a clean new one with all
needed angles."* ART_BIBLE.md §2 records the exception as revoked.

**The template is mandatory on every plate:** `assets/source/ref/hzd99_body.png`
— three facings of her live in-engine body. Generated FROM her, or not
generated. (`roster_8yaw.png` row 0 is a turnaround of a DIFFERENT robot cat;
it reached the screen once. Never again.)

**Step 0 when the connector is back:** call
`get_workflow_instructions({ workflow: "character-sheet" })` and follow it —
the server's own turnaround workflow outranks a hand-rolled batch.

**The identity line, verbatim in every prompt:**

> The same small robot cat as the reference image, kept EXACTLY: rounded
> off-white ceramic head, dark visor band with two bright cyan eye-lights, two
> upright ears with mint-green inner surfaces, short whiskers, BRUSHED-STEEL
> chest plate with a dark vent grille on the belly (canonical — see below),
> gold shoulder discs, a red scarf at the neck. Each arm is ONE smooth tapered
> piece from shoulder to paw — no elbow hardware, no rings, no segments, no
> exposed joints. Two arms, always.
>
> WEAPON RULE (supersedes every older line naming a mint-green blade): she is
> UNARMED by default — the weapon arrives mid-game as the PURIFIER WHITE
> CRYSTAL sword (§1b). Armed plates carry the white crystal, never a green
> blade. Any plate generated with a green blade after 2026-08-14 is off-model.

**The standing negatives, verbatim in every prompt:**

> NEGATIVE: no segmented arms, no elbow joints, no visible hinges, no staff,
> no tan or brown palette, no second character, no text, no watermark, no flat
> 2D drawing, no cartoon outline, no cast shadow, no ground plane. Pure black
> background, subject only.

**Style line:** clean high-detail 3D render, soft specular ceramic, brushed
steel, cyan/mint emissive accents, key light fixed to the WORLD upper-left in
every plate (the turnaround rule — a turn must read as a volume rotating).

### THE IDENTITY LOCK (owner, 2026-08-14, session B) — read before firing anything
The owner stopped the queue to say the obvious thing: **every sheet was a
different cat.** He was right, and it was not one bad plate — it was structural.
The two committed 8-yaw sheets each contain TWO cats, because `herosheet.cjs`
stitches a front half-turn and a back half-turn that were generated
INDEPENDENTLY: ear shape, head size and cape length all change across the seam.
The action plates drifted the same way against each other.

**The cause:** prose plus a loose reference image does not pin geometry. Every
plate was an independent roll.

**The fix, now mandatory:** the owner named `assets/source/ref/hzd99_canon.jpg`
as canon. It is registered as the generator's reference element `hzd99-canon`
= `467c8e08-8161-483f-a4cf-439875ff04e2`, and **every future plate, sheet and
VIDEO of her must embed `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>` in its
prompt.** The weapon has the same treatment: `purifier-crystal` =
`d0a03e79-2887-4bcd-a209-11732c6754ef`, `purifier-double` =
`bf160a06-9e42-46d0-a9f1-bc7c5dd1fcb5`.

Two consequences of the canon plate, both settled:
- **CHEST, INVERTED.** The canon plate has a WHITE/IVORY belly with the dark
  vent grille. The earlier ruling that the brushed-STEEL chest plate was
  canonical is **reversed** — the owner picked the white belly, and every brief
  must now name that.
- **The canon plate carries the old GREEN blade. It does not license green.**
  The lock covers body, face, materials and proportions ONLY; the weapon is the
  white crystal or nothing.
- **Retire the stale element.** The workspace still holds a hero element named
  `NYA-9` describing a *different* cat ("scuffed white and grey plating"). Never
  use it.

### STATUS LEDGER (2026-08-14, session B)
DONE and locked to canon, in `assets/source/`: the unarmed SIDE action set in
TRUE profile (idle/walk_a/walk_b/run_a/run_b) · the six missing states (apex,
burst, heal, song, slump, wall_cling) · the full former-green action set
regenerated unarmed (rise, fall, land, dash, skid, claw_1, claw_2, finisher,
charge, hurt) · §1b-i slash light-sheets ×4 · §1b-ii regrips ×2 + thrown rescale
(all three fixed: the paws now close ON the hilt, the thrown crystal fills its
frame) · §1c back-jet gear ×2 + her jet double-jump plate · `canon_front.jpg`,
the neutral standing plate. The 12 green-blade plates and `sword_full.jpg` are
DELETED, not superseded-in-place.

### CLOSING THE LOCK (2026-08-14, session B, second pass) — §1 IS FIRED
The wired art is now locked too, and this is the part that actually changed
what is on screen:
- **Both 8-yaw turnarounds rebuilt** from matched half-turn strips —
  `hzd_8yaw.png` (crystal on her back) and `hzd_8yaw_bare.png`. The two-cats
  defect is gone; so is the black ground line the old bare sheet carried under
  columns 4–7.
- **The back-walk pairs and the ground sword re-fired and re-keyed** — these are
  what the gate walk and the pickup actually draw. **WIRED IN FULL 2026-08-20:**
  the bare pair (`bare_bwalk_a/b`) had been fired, keyed and then never reached,
  because `drawGateWalk` only used a back plate once she carried the crystal and
  fell back to her SIDE view otherwise — so every gate and cave in the opening
  showed her running sideways into the backdrop. Both pairs are now prefetched
  when the walk arms, the unarmed run wears the bare pair, and the side view is
  reachable only if neither pair decodes. `tests/opening.cjs` measures the plate.
- **The green `sword_full.png` deleted**: orphan art, referenced by nothing.
- **Films:** `intro7` (she sits offline, never wired to the Song) and `intro8`
  (she wakes and goes) re-shot against the canon element — the old `intro8` was
  a visibly DIFFERENT cat with square green eyes and green body markings. Plus
  `sword_gift.mp4`, the §1d handover, ready for task #79.

**Three warnings for whoever fires the next batch:**
1. **"Pure black background" is not enough.** Two strips came back on WHITE
   despite the negative. What worked on the third try was describing the
   LIGHTING SITUATION instead: *"photographed in a pitch-dark room, no backdrop,
   no floor, four spotlights pick out the figures and nothing else receives any
   light."* A background colour reads as a style token; a dark room reads as a
   scene.
2. **Do NOT white-key her.** `blackkey.cjs --white` on a white-field plate of
   her eats the ear tips and DELETES the white crystal blade outright — a white
   subject cannot be keyed off a white field. Re-fire instead.
3. **Say "bright and even exposure" on BOTH halves of a turnaround.** The first
   armed pair came back with a bright front and a dark back, and the seam lands
   exactly where `herosheet.cjs` joins them — which undoes the world-fixed key
   light that makes a turn read as a volume.

STILL TO FIRE: the armed-with-crystal variants of the action set, when sword
mode needs them on screen · `intro7.webm` / `intro8.webm` (see below).

**Both gaps are closed.** A static ffmpeg from npm (kept out of `package.json`
— the game still ships nothing from npm) re-encoded `intro7.webm` /
`intro8.webm` and decoded all three films for review. `sword_gift` was re-shot:
the first take flared the crystal while it was still in the trader's hands, and
the handover IS the beat.

### ✅ SHE IS WIRED. One thing is still provisional — read it.
`Player.draw()` now draws her from `assets/characters/hero/states.png` through
`drawRoboPlate()`, with the procedural body as the loading fallback exactly as
§2 asks. `tests/hero.cjs` measures it and the silhouette numbers IMPROVED
against the procedural rig it replaced — run 0.198 (was 0.569), air 0.613 (was
0.858), charge 0.259 (was 0.441). Lower IoU is the §3.3 law being obeyed harder:
these are genuinely different drawings per state, not one drawing re-posed.

**RESOLVED: the sheet on disk is now the FRONT-ON set**, which is the
presentation the game has always used — both eye-lights, both ears, the visor
read. The profile set it replaced is gone from `hero/`. Swapping took no code
change at all, which is the point of the split: `node tools/herostates.cjs <dir>
<out>`, re-crush to `assets/characters/hero/states.png`, done.

**Model note.** The front-on set is **Seedream 4.5**, not Nano Banana Pro. Every
Nano Banana job — a fresh single-image test included — sat in `waiting` for over
half an hour while Seedream ran in seconds, so the jam was the provider's and
model-specific. The canon element pins identity across models, which is exactly
what it is for; the swap cost nothing in likeness. If Nano Banana is healthy
when you next fire, either is fine — keep a whole SET on one model rather than
mixing within a sheet.

### THE PRESENTATION DECISION BEHIND THAT — READ BEFORE #79/#80/#81

`tools/herostates.cjs` and `assets/source/_sheets/hero_state_sheet.jpg` exist:
22 keyed, foot-aligned, uniformly-scaled cells, one per state. The renderer was
NOT switched over, for a reason worth stating plainly:

**The game draws her ALMOST FRONT-ON.** `js/entities.js` says so at the body
shell — *"SHE IS DRAWN ALMOST FRONT-ON — one visor, two eyes, both ears"* — and
`assets/source/ref/hzd99_states.png`, the checklist this whole section was built
from, shows every single state that way. **The action plates in `hero/` are TRUE
SIDE PROFILE**, because session B forced profile on the reasoning that "a
side-scroller needs profile". That is a real convention in other games and it is
NOT this game's convention.

So wiring the sheet as it stands would not merely make her body authored — it
would silently change her presentation from front-on to profile, which is a much
larger visual change than the one that was asked for, and it would throw away
what the procedural body is carefully doing (both ears, both eyes, the visor
read, the committed upper-left key, the core shadow, the head's cast shadow).

Two ways forward, and it is the owner's call, not the pipeline's:
- **Keep front-on** (matches everything shipped): regenerate the grounded states
  — idle, walk ×2, run ×2, land, skid, claw ×2, finisher, charge, burst, heal,
  song, slump, hurt — as three-quarter FRONT views, then wire. The profile set
  stays archived and is still right for `wall_cling` and `dash`.
- **Move to profile** (a deliberate restyle): wire what exists, and accept that
  she now reads side-on, losing the two-eye visor read that the front-on
  presentation was built around.

Whichever is chosen, the renderer work is the same shape: a sprite short-circuit
in the ROBO-CAT branch of `Player.draw()` — NOT `drawHeroSprite`/`drawHeroRig`,
which belong to NOSTOS's human hero behind `isHero()`.

**And that hero is the precedent to copy, not a cautionary tale.** He is ALREADY
sprite-first: `drawHeroSprite` picks a frame out of `heroIdle`/`heroRun`/
`heroJump`/`heroAtk` (the `gothic-hero-*.png` sheets, which are on disk and in
`MEDIA_SRC`), returns true, and `drawHeroRig` — the procedural body — only runs
when those images have not loaded. That is exactly the arrangement §2 asks for
on HZD-99: authored art first, procedural body as the loading fallback. The
shape is proven in this codebase; it just has never been pointed at her.

For her, the split is: `js/entities.js` **1481–2232 is the body** (scarf, rear
arm, shell, head, ears, visor, legs) and is what a plate replaces; **2233–2269
is the jet plume** and stays. Scarf, jets, charge aura and claw arcs stay
procedural overlays — except the scarf/cape, which is BAKED INTO the plates, so
drawing the procedural scarf on top would double it.

**AUTO-APPROVAL (owner, 2026-08-16): the art session fires this list and
keys, archives, commits and pushes WITHOUT waiting for per-plate review.**
The owner's words: "you have my auto approval." Discipline replaces the
wait: every plate is self-reviewed against its brief and the bible before
keying (identity lines honoured, negatives absent, silhouette/palette
right — the measurable parts are enforced by tests/artbible.cjs on the
integrator side), and the owner may refuse any plate AFTER the fact, which
sends it back here as a re-fire with his correction. Generation still
belongs to the art session alone; the code session wires and verifies.

==== THE KEYING FAULT (2026-08-21, code session) — READ BEFORE RE-FIRING ====

**`assets/characters/npc_6yaw.png` shipped with 45.6% of Ratchet's interior
keyed away.** Not dark — GONE. His shoulder, the middle of his pack and his
legs are transparent, and the room shows through them. The owner circled those
three areas on a contact sheet; before that he had called it "a ghost" twice and
"all so dark" three times, and three rounds went into chasing brightness before
anyone looked at the alpha channel. Nothing about a hole gets brighter.

**The cause was `tools/turnsheet.cjs`, in two compounding ways, both now fixed:**

1. **It keyed by a global luminance threshold with no idea of inside or
   outside.** `lum < 26 -> alpha 0`, applied to every pixel in the frame. Every
   shadowed pocket WITHIN a figure fell below it. The comment in that function
   had already named the trade-off — "a flat threshold either eats the dark
   parts of a gunmetal robot or keeps the halo" — and the ramp that was supposed
   to split the difference ate the robot. Background is now what the OUTSIDE CAN
   REACH: a flood from the border, so anything the figure encloses stays opaque
   however dark it is. Real see-through gaps still key out, because they reach
   the border.
2. **The band was hard-coded far above the actual backdrop.** Measured on the
   surviving source (`assets/source/ratchet/ratchet_ref_npc6yaw.png`): the
   backdrop is TRUE BLACK, 99.9th percentile of the border ring is 0, no floor
   gradient at all. A floor at 26 was discarding everything from 1 to 25, which
   on a machine-person lit by one key is most of the shadow side. The band is
   read off the border ring now and sits just above whatever is really there.

**THE SHIPPED SHEET CANNOT BE REPAIRED FROM ITSELF.** The key zeroed the colour
along with the alpha — only 5.5% of the hole pixels retain any RGB. It needs a
RE-KEY from the raw strips, and **those strips are not in this repo**: the tool
reads `<indir>/<subject>.png` and `<subject>_r.png` for all seven subjects and
only a two-pose Ratchet reference survives in `assets/source/`. Whoever holds
them can re-run `node tools/turnsheet.cjs <indir> assets/characters/npc_6yaw.png`
and the fixed key does the rest — no credits.

**AND THE NEXT FIRE SHOULD NOT USE A PURE-BLACK BACKDROP.** Part of this loss is
not the key's fault at all: the render's own shadow side reaches EXACT ZERO in
places, which no keying can tell from a black backdrop. On the surviving strip
1.5% of the frame is exact-black enclosed by the figure — recoverable, and the
fix recovers it — but the black-on-black at the silhouette edge is gone for
good. Fire against a backdrop the subject never matches: a mid-grey, or a
saturated key colour. Then the alpha is exact instead of inferred.

**WHAT IS AND IS NOT AFFECTED**, measured with `node tools/holecheck.cjs`:
- `npc_6yaw.png` — the fault. Every standing NPC in the game comes off it.
- `npc/ratchet_resting.png` — ZERO holes. It came through a different route and
  it is the best-looking NPC art in the game (mid 98, contrast 206). It is the
  reference for what the others should look like.
- `hero/states.png` — 1.3%, and those read as genuine gaps between limbs.
- 68 of 112 sheets report SOME enclosed transparency, but parts atlases have
  gutters between their pieces and bodies have real gaps, so that number is a
  starting point for looking, not a defect count. Compare against the source
  before acting on any of it — that comparison is what made this case certain.

==== THE FIRING LIST (2026-08-15, consolidated — run top to bottom) =========
Whoever holds the Higgsfield binding (session B, or this session once it
rebinds) fires these in order. Reference for her body: media_id
4bca85e7-7e54-4d0b-b80a-4b947f12545a (assets/source/ref/hzd99_body.png).
Every item's full brief is in its section below; this is the checklist.

**ONE BRANCH (owner's order — see CLAUDE.md top):** all work, art firing
included, happens ON `claude/clawbyte-repo-migration-byhyl8` — pull --rebase
before starting, push after every commit, mirror to main/odyssey. No new
branches, ever. §1 is DONE and merged; the list below is what remains.

  1. §1b-i  slash light-sheets ×4        ✅ SHIPPED 2026-08-16 (were fired+archived, never keyed) — needs wiring
  2. §1b-ii regrips ×2 + thrown blade ×1 (thrown = BODY LENGTH — owner ruling)
  3. §1c    back-jet gear ×3             ✅ SHIPPED 2026-08-16 (were fired+archived, never keyed) — needs wiring
  4. §1d    THE FORGING CINEMATIC ×1     ✅ WIRED 2026-08-16 — the forging plays at the grant (code session)
  5. §1e    RUN PAIR RE-FIRE ×2          ✅ RE-FIRED v3 2026-08-16 to all four constraints — awaiting owner + the unpark
  6. §2e    sage plates ×6               ✅ WIRED 2026-08-16 — drawSage is plate-first, six states (code session)
  7. §2d    robot bat plates ×5          ✅ WIRED 2026-08-16 — drawBat is plate-first, five states (code session)
  8. §2c    caveMouth + caveExit + pillar ×3  ✅ WIRED 2026-08-16 — vistas + pillar plate live; cave tile deck still to fire
  9. §2f    GATE SHAPES ×6 + CAVE MOUTHS ×5   ✅ WIRED 2026-08-16 — per-zone maps live, feather-masked; city monument untouched
 10. §2g    THE TRADER'S BOOTH + DEN ×3       ✅ CLOSED 2026-08-16 — all three plates fired, approved and wired
 11. §3m    BOSS MOTION PLATES (task #93)     ◐ 1 of 10 WIRED 2026-08-21 — see the WIRING AUDIT in §3m: six plates are the wrong creature, two need their pair
 12. §1     PAIRED PAW SET — every pose WITH and WITHOUT the claw (owner's ruling 2026-08-16) + apex/burst/heal/Song/slump/wallcling
 13. §2     zone terrain briefs (edge_/fore_ per zone — task #76)
 14. §2h    THE ORACLE'S SHRINE + PARLOR ×2   ✅ WIRED 2026-08-16 — shrine plate + parlor vista live (code session)
 15. §2i    THE BREAKER ×3                    ✅ WIRED 2026-08-16 — surge is plate-first, three states (code session)
 16. §2j    SERVO'S WINDING HOUSE ×1          ✅ SHIPPED 2026-08-16 on the third fire — needs wiring
 17. §2k    THE TINKER'S QUENCH HOOD + FORGE ×2 ✅ FIRED 2026-08-16 — needs wiring
 18. §2l    THE KILN VENT ×3                  ✅ FIRED 2026-08-16 — assets/characters/kiln/, needs wiring
 19. §2m    THE SAGE'S STACKS + CARREL ×2     ✅ FIRED 2026-08-16 — needs wiring
 20. §2n    THE RIME COIL ×3                  ✅ FIRED 2026-08-16 — assets/characters/rime/, needs wiring
 21. §2o    THE NYMPH'S POD + HOLLOW ×2       ✅ FIRED 2026-08-16 — needs wiring
 22. §2p    THE NEST SNARE ×3                 ✅ FIRED 2026-08-16 — assets/characters/snare/, needs wiring
 23. §2q    BEAST GAIT REPAIR ×8              (wolf+cheetah walk pairs RE-FIRED + run pairs — see §2q, the leg and identity faults are written there)
 24. §2r    THE FORGE TABLE ×1                (the den bench as a matted object — crop stand-in wired, fire against it)
 25. §2aq   THE CUTTER'S SPLIT STONE + KERF ×2 + KERF HERSELF ×3  ✱ NEW 2026-09-02 (kingdom X pass) — wired, procedural stand-ins live, nothing fired
 26. §2aw   THE RIG ROUTE — her rigged model + clips + motion control   ✱ APPROVED 2026-09-05 — makes §2av (attacks in profile) and §2au (gait cycles); bake3d --clip is built; tests/hero.cjs red until it lands
 27. §2ba   THE ARCHIVES' INSTRUMENTS ×6   ✦ NEW 2026-09-18 (kingdom D) — card ×2, redaction bar ×2, drawer + index sweep; wired, stand-ins live, nothing fired
 28. §2by   KINGDOM B MOVE STATES ×5       ✱ NEW 2026-09-18 (kingdom B) — repeater charge, wall latch, courier packet + spill, gun pips; wired, engine-drawn warnings live, nothing fired
 29. §2ca   THE CACHE SPAR ×1              ✱ NEW 2026-09-19 (kingdom X) — seam-crystal growth hung from V1's roof, the bat's perch; wired, procedural stand-in live, nothing fired
 30. §2cb   NULLFANG, A LION THAT MOVES LIKE ONE ×4 STRIPS  ✱ NEW 2026-09-27 (owner) — gallop, full-stretch leap, rear-up double swipe, hit recoil; slots named, code-side weight shipped, nothing fired
 29. §2au/§2av  (folded into 26 — the briefs remain as the acceptance laws; docs/GAIT.md is the study)

### 3m. BOSS MOTION PLATES (task #93 — owner: "bosses graphics and
movements need a lot of improvements")

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. The ten guardian motion plates were deleted from the game — nothing drew them (`BOSS_MOTION` was empty and is gone); every guardian moves on its filmed §2ax strips or its parts rig. Sources stay in `assets/source/guardians/`.

**WIRING AUDIT 2026-08-21 (code session). SIX OF THE TEN ARE A DIFFERENT
CREATURE FROM THE GUARDIAN THAT SHIPPED — do not re-fire blind, and do not
wire them.** Every plate was photographed against the rig it was meant to
replace, in the same state, in the same frame, using the BOSS_MOTION_OFF
switch in js/entities.js (set it true and the rig draws where a plate would).
The comparisons are reproducible from that switch.

| plate | verdict |
|---|---|
| `nullfang_coil` | **WIRED.** Species, silhouette and armour match the rig. Two faults fixed in code: it is drawn facing RIGHT while every other plate and the engine's own convention face LEFT (per-plate `faceRight` now), and its matte carries a soft contact shadow below the feet, so it floated until the anchor was lowered. **One open question for the owner: its seams and eyes are RED; the rig's virus glow is VIOLET.** The swap lasts about a second, so it may read as a colour flicker. |
| `nullfang_walk` | Not wired, and not a fault of the art. §3m asked for walk_a AND walk_b so travel is a CYCLE; one stride pose came back. A held stride slid along the floor is the skating that took three passes to get out of the wolves and out of her. **Fire its partner and it wires immediately.** |
| `prism_stalk` | Same: one stride pose, needs its partner. |
| `prism_coil` | Held. Same species and colour family as the rig, but much PALER — the rig is dark magenta with red core light, the plate is pale pink crystal. Borderline; held pending the owner's eye rather than wired on my judgement. |
| `glaciere_travel` | **MISS.** The shipped GLACIERE is a horned unicorn-serpent with a flowing violet mane and hooved legs. The plate is a hornless, maneless, legless gharial. Same palette, different animal. |
| `glaciere_coil` | **MISS.** Same fault — a coiled snake where the guardian has a horn, a mane and legs. |
| `choir_drift` | **MISS.** The shipped FURNACE CHOIR is a winged mechanical DRAGON. The plate is a haloed bell/jellyfish. Not the same creature at all. |
| `choir_clench` | **MISS.** Same. |
| `talonhost_glide` | **MISS.** The shipped TALONHOST is a large teal-and-orange mechanical bird on a cable. The plate is a small brown-and-gold eagle. Wrong palette, wrong scale. |
| `talonhost_strike` | **MISS.** Same. |

**What the re-fire needs.** The brief already said it — "every fire uses the
guardian's own current sheet as reference media so identity holds" — and the
six misses are what happens when that step is skipped. The reference for each
is its parts atlas in `assets/characters/guardians/`: `glaciere_parts.png`,
`beast_parts.png`, `eagle_parts.png`, `prism_parts.png`. Fire against those,
not against the guardian's NAME: "FURNACE CHOIR" reads as a bell if you have
never seen the dragon.

**And every travel pose is a PAIR or it is not wired.** One stride is a
statue. This is now a rule of the section, not a preference.

The code half shipped 2026-08-16: every guardian now leans into its own
acceleration, bobs with its stride and compresses on landing (the weight
pass in Boss.update/Boss.draw). What code cannot do is move the LIMBS —
that is these plates. Per guardian (NULLFANG, TALONHOST, FURNACE CHOIR,
GLACIERE, PRISM PROWLER — MOTHER-V is stationary and exempt):

- **walk_a / walk_b** — two stride poses of its existing body (same sheet
  identity, same fixed key light), legs genuinely committed per §3.3
  (silhouette IoU ≤ 0.86 against each other and against idle).
- **attack anticipation** — one plate per signature attack: the drawn-back
  frame the wind-up holds (coil deeper, wings higher, lance further back
  than any existing pose). The amber wash is code; the POSE is the plate.

Wire notes: the parts-rig guardians (beast/eagle) take these as new atlas
rows for their existing draw files; the sheet guardians swap cells. Every
fire uses the guardian's own current sheet as reference media so identity
holds. tests/artbible.cjs silhouette + tell measurements bind them all.

Estimated spend: ~45-55 credits of session B's balance. After each block:
git pull, run the pipeline (blackkey -> img-crush -> archive -> wire), and
node tests/run.cjs artbible hero sage combat platform.
=============================================================================

WIRING NOTE (2026-08-15): the crystal arc is LIVE in code and every asset
above has a hook waiting for it — nothing blocks on art, and nothing needs
re-plumbing when it lands:
- §1b-i slash sheets → replace `drawCrystalArc` in js/entities.js (the
  procedural white crescent is the declared fallback; the function is the
  single place the swap happens).
- §1b-ii thrown plate → replace the polygon blades in `drawBoomer`
  (js/entities.js). Scale law: the thrown blade is BODY LENGTH — the owner
  already rejected a thrown sprite smaller than the held one.
- §1d is now THE FORGING CINEMATIC (owner's rewrite 2026-08-15, supersedes
  the handover video): a short CARTOONISH film — Ratchet at his bench, the
  pillar shard going in, sparks, the white crystal sword taking shape, her
  paws receiving it. It plays from `forgeCrystal()` in js/game.js (the
  ratchet_forge quest's payoff — the hook is live, the grant never waits).
  Brief notes: Ratchet has a SMALL CRYSTAL ON HIS CHEST (his backstory — it
  once burned the corrupted song out of him); make it visible and glowing in
  the film, and queue a chest-crystal touch-up of his NPC plate to match.
- §2e THE SAGE (docs/combat/SAGE.md): atlas-creature plates for the robed
  machine monk — standing (hooded, ember eyes), coil (drawn back, sleeves
  tight), lunge, gather (ember pooling in both sleeves), the KNEELING
  song-lock chant, and the purified variant re-lit blue. Hero-scale
  (duelist class). `drawSage` in js/entities.js is the placement reference.
- §2d THE ROBOT BAT (new enemy, owner 2026-08-15): atlas-creature plates —
  hanging (wings folded around the body, head down, one dull optic),
  shiver (same pose, wings rustling, optic hot), dive (wings swept back,
  optic hot), flight ×2 (wing up / wing down for the flap). Small machine
  in the minion family style; the engine-drawn fallback in js/entities.js
  drawBat is the placement reference.
- §2c THE CRYSTAL CAVE (new, quest 1): two backdrop paintings —
  `caveMouth` (A5: the kingdom's rock face with a dark cave opening she can
  walk INTO; the depth door aims at gx 0.50 / gy 0.86 of the plate) and
  `caveExit` (CV1: the view back out — bright mouth in dark rock, same
  anchor). Plus a `pillar` plate: a tall pure-crystal pillar, three white
  spears from a rock socle, to replace the procedural light version drawn in
  js/game.js drawStatics.
- The buried half sits in world.js X1 (`['secret', 29, 15, 'crystal2']`);
  a bespoke ground plate for it can replace the generic glimmer.
- tests/crystal.cjs measures the arc end-to-end (14 checks) and stays green
  through any art swap — it reads state, not pixels.

### 1d. THE FORGING CINEMATIC ✅ FIRED AND SHIPPED 2026-08-16 (art session)

**Done.** Opening frame 8742e113 (Seedream 4.5), animated by 52 credits of
Seedance 2.5 omni_reference, job b83d3226. Eight seconds, one continuous
shot, and it hits every beat the owner asked for: Ratchet at his anvil with
the raw shard, the strikes and the spark showers, his CHEST CRYSTAL pulsing
brighter with each blow, the shard elongating and faceting into the blade
with the dark hilt and gold pommel ring resolving last, the offer across both
palms, her paws closing on it, and the white flare that fills frame and ends
the film. Both characters hold identity the whole way through.

Shipped as `assets/video/sword_forge.mp4` + `.webm`, light tier derived.
Opening frame archived at `assets/source/forge/forge_openframe.jpg`.

**NEEDS THE HOOK REPOINTED (code session).** `js/game.js` line ~2630 still
has `gift: 'assets/video/sword_gift.mp4'` for `forgeCrystal()`. That file is
the SUPERSEDED HANDOVER — a tight close-up of hands passing the finished
sword, no forging, no Ratchet, no chest crystal. It is deliberately NOT
overwritten: it is good work, it still ends on the same white flare, and the
two could even run in sequence (forge, then the handover as its coda). The
one-line decision is the code session's: repoint `gift` to `sword_forge`, or
add a second entry and play both.

Two production notes for the next film:
- **Seedance returns HEVC.** The raw job mp4 is `hevc`, which browsers will
  not reliably decode. Every film has to be re-encoded to h264 (and to VP9
  webm) before it goes in `assets/video/` — the house format is h264
  1920x1080. The repo still ships nothing from npm; a static ffmpeg outside
  the tree does the work, and `FFMPEG=/path/to/ffmpeg node tools/lightvid.cjs`
  then derives the light tier.
- **Audio off.** Generated with `generate_audio: false` on purpose — the game
  scores its own cinematics through audio.js, and a baked soundtrack would
  play over the top of it.

### 2e. THE SAGE ✅ FIRED AND SHIPPED 2026-08-16 (art session)

Six plates in `assets/characters/sage/` — `stand`, `coil`, `lunge`,
`gather`, `lock`, `pure` — sources in `assets/source/sage/`, contact sheet
at `assets/source/_sheets/sage_contact.png`. The robed machine monk of
docs/combat/SAGE.md and `drawSage`: pointed hood over a faceplate with two
ember eye-lights, tapered plum-and-charcoal robe with a torn hem that never
makes a straight line, gunmetal segmented hands.

The set was built to be MEASURABLE against the bible, not just to look
right:
- **§3.5, the hue law.** Amber appears on exactly the three telegraph
  states — `coil` (seams bleeding amber), `gather` (ember pooling in both
  open sleeves, motes drawn INWARD because he is storing it) and `lock`
  (amber pouring out of the split faceplate). `stand` and `lunge` carry
  none: the warning has to mean something, so it cannot be decoration.
- **§3.3, the silhouette law.** Five genuinely different shapes — narrow
  upright, compressed and wound, long horizontal at full extension, widest
  spread, low kneel. Nothing here is one drawing rescaled.
- **`pure`** is the same body with its light changed: ember gone, crystal
  blue-white in the eyes and seams, cloth lifted from dusty plum to clean
  slate-blue, faceplate closed, hands loose. The robe is washed, not
  replaced — the hem is still torn.

**NEEDS WIRING (code session).** These replace `drawSage` in js/entities.js
at the same anchor, indexed by state name. Six media.js entries and the
state→plate mapping are the wiring; `tests/sage.cjs` and
`tests/artbible.cjs` both stay green as they read state, not pixels.

Three things this batch cost a round each, worth knowing before the next set:
1. **Naming a state in the prompt prints the name.** `coil` and `gather`
   came back with "THE COIL" and two "The Gather" callout labels rendered
   into the frame, because the prompt used those words as headings. Describe
   the pose; never title it.
2. **"Whole body in frame" needs "zoom out" next to it.** The first `pure`
   framed her hood off the top edge. Asking for margin is not enough — say
   the figure is SMALL in the frame.
3. **Ambient effects survive matting.** The first `lock` was rendered
   sitting in a dust cloud, and the matte kept it as a grey smear stuck to
   the robe. Negatives for dust, smoke, mist and haze belong on every
   subject-only plate.

### 2d. THE ROBOT BAT ✅ FIRED AND SHIPPED 2026-08-16 (art session)

Five plates in `assets/characters/bat/` — `hang`, `shiver`, `dive`,
`flap_up`, `flap_dn` — sources in `assets/source/bat/`, contact sheet at
`assets/source/_sheets/bat_contact.png`. A small machine the size of a cat:
riveted gunmetal barrel body, blunt snout with two pointed metal ears, ONE
round amber optic, thin segmented wings on jointed steel ribs, little hooked
steel claws. All five matted.

The five silhouettes are five shapes, which is the whole point of a minion
you have to read at speed: compact folded teardrop hanging head-down, the
same teardrop rattling with amber leaking out of its seams, a narrow
swept-back arrowhead diving, wings high and wide at the top of the beat,
wings driven low beneath the body at the bottom of it. `hang` is the only one
with its optic DARK — that is the difference the player reads before it
drops on them.

**NEEDS WIRING (code session).** These replace `drawBat` in js/entities.js at
the same anchor: `hang`/`shiver` for the perched states, `flap_up`/`flap_dn`
alternating on the stride counter for flight, `dive` for the attack run.

**THE LESSON, AND IT COST FIVE PLATES.** The first batch was fired from prose
alone — one careful paragraph of description, five times. It came back as
FIVE DIFFERENT BATS: different bodies, different wings, different scales, one
with a cat's face, one on a riveted metal wall the negatives had forbidden,
and one that was a zeppelin with a small animal hanging underneath it. This
is exactly the failure THE IDENTITY LOCK records for the hero, arriving again
at the other end of the roster, and the fix is the same one §2 of the
art-prompts skill already prescribes: **generate ONE plate, pick the best,
and make it the reference for every other plate in the set.** The four
re-fires against `flap_up` are all recognisably the same machine. Do this
first next time rather than second — it would have halved the spend.

Second, smaller: "infinite empty black void" alone did not stop backdrops
appearing. What stopped them was naming the offence — no wall, no backdrop,
no metal panels, no rivets in the background, no gradient, no vignette — as
explicit negatives. Generic void language describes a mood; a negative names
a thing.

### 2c. THE CRYSTAL CAVE ✅ THREE PLATES FIRED 2026-08-16 (art session)

- `assets/backgrounds/cave_mouth.jpg` (job 35528818) — room A5's rock face
  with the opening she walks into.
- `assets/backgrounds/cave_exit.jpg` (job c76e8ac5) — room CV1, the view
  back out: near-black interior rock, one hole full of daylight, roots
  silhouetted against the glare, light dying across the floor. Fired against
  the mouth as reference so both sides are the same rock.
- `assets/characters/gear/pillar.png` (job ea28f95e, matted) — three white
  crystal spears out of an irregular broken rock clump, lit from inside.
  Replaces the procedural light version in `drawStatics`.

Sources in `assets/source/cave/`.

**THE DOOR ANCHORS DO NOT MATCH THE BRIEF, AND THE PLATES ARE RIGHT.** The
brief specified gx 0.50 / gy 0.86 for both. What the plates actually have,
measured off the images rather than guessed:

- **cave_exit**: opening centre **gx 0.516 / gy 0.563**, its base at gy 0.79.
  Measured cleanly — the daylight hole is the only bright thing in the frame.
- **cave_mouth**: opening centre **gx 0.68 / gy 0.62** by inspection, base
  around gy 0.85. Read off the image, not measured: a darkest-pixel centroid
  is contaminated here by the dusk sky and the wall shadow, so treat this one
  as approximate and check it against the running room.

Set the anchors to the plates. Aiming the walk at 0.50/0.86 on cave_mouth
would send her into solid rock a fifth of a screen left of the hole. The
scratch tool that measured this is in the session scratchpad; it finds the
extreme 6% of pixels by luminance and averages their positions.

Two things the first round got wrong, both about composition rather than
material:
1. **A rock face wants "flat and straight on" said explicitly.** The first
   cave_mouth came back in perspective, the wall receding to the left, with
   the opening halfway up it — unreachable for a character standing on the
   ground. Naming the ground ("a stony floor across the bottom eighth of the
   frame") and putting the opening ON it fixed both faults at once.
2. **"No square base" is not enough for a socle.** The first pillar grew a
   neat cut plinth with flat faces and a level bottom — a right angle in a
   game whose standing order forbids them. What worked was describing the
   base as a thing rather than negating a shape: "a jagged, lumpy, eroded
   mass of fractured stone, torn out of the ground, not a carved pedestal".

Still to fire in this section: the cave tile deck.

### 2f. GATE SHAPES + CAVE MOUTHS ✱ FIRE ON REBIND (owner, 2026-08-15)

The owner's order, verbatim intent: **"Ask Higgsfield to produce different
shapes of gates! And caves should look like a cave opening, not a door!"**
Every depth door currently draws the same rectangular multilayer city-gate
structure. Two families replace it:

**Gates ×6 — one per built zone, DIFFERENT SHAPES.** Each is a backdrop
plate of a monumental doorway matching its kingdom, and none of them is a
plain rectangle (the NO RIGHT ANGLES rule binds art too): the city gets its
towering leaves, the Foundry a furnace-arch with a poured-metal rim, the
Archives a split shelf-stack, the Conduits a cable-parted iris, the Nest a
woven talon arch, the Eye an organic sphincter-iris. Closed + open variant
each (or a parted pair the engine can slide). Dark-room phrasing, subject
only, per the standing §3.2 rules.

**Terrain rule that binds EVERY plate in this section (owner, 2026-08-15):
elevations, steps and obstacles MIMIC OBJECTS FROM THE ROOM'S BACKGROUND** —
a city ledge is a vent housing, a crate stack, a fallen sign; a Foundry step
is a slag mound or machine housing; a cave step is rock. The platform deck
plates (§2a-2l) and every future step/obstacle plate are generated as the
backdrop's own furniture, matched to that zone's painted vista, so terrain
feels like part of the room rather than blocks placed on it. And per the NO
RIGHT ANGLES law: no plate presents a square silhouette.

**Cave mouths ×5 — irregular ROCK OPENINGS, never doors.** For the cave
networks (A/B/C/D/E grottoes + the crystal cave): a jagged-edged dark
opening in living rock — asymmetric, weather-worn, roots/moss per zone,
absolutely no straight jambs, no lintel, no symmetry. The engine's
procedural fallback (drawCaveMouth in game.js) is the placement reference;
the plate replaces it at the same anchor.

### 2h + 2i + 2j — KINGDOM 2 PLATES, FIRED 2026-08-16 (art session)

**§2h THE ORACLE ✅ both plates shipped** —
`assets/backgrounds/oracle_booth.png` (matted) and `oracle_interior.jpg`.
The shrine is leaning pipe-bundle posts with junction housings, a sagging
swag of dead cable thrown over as a canopy, fibre-optic strands hanging with
blue-lit tips, parted cable curtains over a doorway glowing cold cathode
blue, a cracked monitor hung crooked with one sine wave alive on it, one
magenta indicator. The parlor is leaning monitor stacks, a sagging rack,
drooping cable swags, one live screen, magenta accent, and floor left clear
across the middle for the play plane.

**The first oracleBooth came back as a STONE CHAPEL WITH A CROSS ON IT.** The
verbatim brief opens "a small roadside shrine", and that noun dragged a whole
building typology in behind it — masonry, columns, a pediment, a crucifix —
and comfortably outvoted every clause about conduit parts that followed. The
fix was to lead with the material and refuse the typology outright: "made
ENTIRELY of salvaged electrical and data-cable parts; it is scrap, not
architecture; no stone, no masonry, no columns, no religious building of any
kind." **A noun that names a building type is a style token with a floor plan
attached** — watch for it in any brief that says shrine, temple, altar, tomb.

**§2i THE BREAKER ✅ all three shipped**, `assets/characters/breaker/`.
Three genuinely different silhouettes, which is the whole job for a machine
whose purpose is teaching a timing lesson: `rest` low and shut with the three
ceramic fins folded flat along its back, `tell` risen with the fins upright
and spread, `vented` slumped off-level with a side panel fallen open on its
hinge showing hot amber slots inside. No legs and no barrel, so it never
reads as the turret.

It got there by accident and the accident is worth keeping: the plate fired
for `rest` came back with its fins standing up, which is not rest — it is the
tell. Rather than re-roll it, it was kept AS the tell and the other two were
fired against it as reference. One wrong plate became the anchor the set
needed, which is the §2d rule arriving early for once.

**§2j SERVO'S WINDING HOUSE ⚠ FIRED TWICE, NEITHER KEYABLE, NOT SHIPPED.**
Both plates are archived —
`assets/source/kingdom2/winchHouse_asfired.jpg` and `winchHouse_v2_asfired.jpg`
— and the second is the better winch: spoked wheel, drum wound with cable,
scalloped canvas awning, lantern, spare coil, crooked stool, teal-and-gunmetal
poles.

What stops it is the CUT-OUT. The first came back on a pale studio field with
the canvas nearly white — the white-on-white case the §1 warnings say to
re-fire rather than key. The re-fire used the corrected void phrasing this
session leaned on everywhere else, naming each offence (no floor, no ground,
no grass, no backdrop, no gradient, no vignette, no visible lamps) — and came
back on a lit warm floor with a cast shadow ANYWAY. `remove_background`
refused both jobs, four calls, the same server error each time, while
accepting every other subject fired today.

**A hypothesis for the third attempt, instead of a third identical one.**
This is the only subject in the session that is a large structure STANDING ON
LEGS, and legs imply ground: a four-legged frame appears to pull a floor in
behind it the same way "shrine" pulled in a chapel, because the model
resolves what the thing is standing on. Say what the legs DO rather than only
forbidding the floor — suspended, hanging in darkness, feet ending in
nothing, seen from slightly below. And fire it to be BLACK-KEYED rather than
matted, since the matte service is declining this one subject: field
genuinely at value zero, canvas kept dark grey-brown rather than pale.

### ⚠ tests/hero.cjs's two-arm check is SITTING ON ITS THRESHOLD (noticed 2026-08-16)

Not a break, and not caused by any plate in this session — but it will bite
whoever unparks the run, so it is written down here.

`tests/hero.cjs` fails a pose when the quieter side of her body carries less
than **0.16** of the busier side at shoulder height. The run pose currently
measures **145–147 against 906, i.e. 0.160–0.162** — over the line by about
one part in five hundred. It failed once during this session's §2h/§2i test
run and passed three consecutive runs immediately afterwards, at the
committed state and with the working tree both. Nothing changed between; the
sample did.

Two things follow:

- **The measurement is real, not noise.** The run pose IS lopsided, because
  `heroState()` still substitutes the WALK pair for the run (the §1e cells
  are parked), and the walk cells hide the far arm behind the body and cape.
  It has always been this close to failing; it just never tipped before.
- **Unparking the run probably HELPS, and that is now measured rather than
  hoped.** `node tools/armbal.cjs` (new, this commit) reports the same
  quantity per CELL on the sheet, before anything is wired. The cells the run
  currently borrows are the weaker pair — `walk_a` 0.751 and `walk_b` **0.541**
  — while the §1e run cells are `run_a` **0.888** and `run_b` **0.777**. So the
  pose that is scraping the floor in-game is being drawn by the most lopsided
  plate on the sheet, and the parked replacements are markedly better balanced.
- Sheet ratios are not game ratios — the game adds facing, lean, scarf and
  jets on top, which is why 0.541 on the sheet reads as ~0.16 on screen. Read
  `armbal.cjs` for "does the far arm exist at all" and `tests/hero.cjs` for
  the verdict. If the number still drops under 0.16 after the revert, the fix
  is a re-fire with the far arm clear of the body, NOT a loosened threshold:
  the threshold is what stops a one-armed cat reaching the screen.

### THE ORPHAN AUDIT (art session, 2026-08-16) — three items were never missing, they were never SHIPPED

The owner asked what was missing. The most useful answer was not in the
backlog: **items 1, 2 and 3 at the top of this list had already been fired and
archived, and never reached the game.** They sat in `assets/source/` with no
counterpart in the shipped tree and no manifest key, which is invisible to
every check the project has — `tests/platform.cjs` catches a manifest name
with no FILE, and nothing catches a file with no manifest name.

The cause is a word. This ledger's STATUS section calls §1b-i / §1b-ii / §1c
"DONE", and in that section done means FIRED. The checklist ticks mean
SHIPPED. Two meanings, one word, and the gap between them held seven plates
for two days.

**Fixed in this commit:**
- **§1b-i — the four crystal slash light-sheets** are now
  `assets/fx/slash_h.png`, `slash_d.png`, `slash_u.png`, `slash_dn.png`.
  They keep their BLACK FIELD on purpose: these are additive-light plates
  drawn with `'lighter'` where brightness IS the alpha, exactly like the
  existing rake sheet. Alpha-keying them would be wrong.
- **§1c — the back-jet gear** is now `assets/characters/gear/jetpack.png` and
  `jetpack_fire.png`, black-keyed like its siblings. Every other plate in
  that folder (boots, pod, cradle) already had both an archive entry and a
  shipped file; the jet pack had only the archive.

**Still orphaned: §1b-ii.** `assets/source/crystal/held_guard.jpg`,
`double_guard.jpg` and `throw_pose.jpg` are archived and unshipped. They are
left alone deliberately — unlike the other two, their wiring note calls for
replacing the polygon blades inside `drawBoomer` (js/entities.js:6172), which
is a rendering change and the code session's call, not a file drop. Shipping
the plate without that decision would just move the orphan.

**WIRING (code session), both of the above:**
- `drawCrystalArc` (js/entities.js:6129) is still the procedural white
  crescent, which its own comment names as the declared fallback. The four
  sheets replace it: `slash_h` horizontal, `slash_d` diagonal, `slash_u` the
  upward burst, `slash_dn` the air-down pogo with its impact splash. Four
  media.js keys.
- The jet pack draws at her back through the double-jump; `jetpack_fire` is
  the full-burn variant, though note the plume itself is already procedural
  additive light per §0.0, so the fire plate may serve as reference rather
  than as a drawn sheet. Two media.js keys.

**And a check worth keeping:** anything in `assets/source/` whose name has no
counterpart in the shipped tree and appears nowhere in `js/` is either
composited into an atlas (the boss parts, the turnarounds — legitimate) or it
is an orphan. That sweep is how these three were found and it takes seconds.

### 2j CLOSED + 2l / 2n / 2p FIRED (art session, 2026-08-16)

**§2j SERVO'S WINDING HOUSE ✅ SHIPPED on the third fire**, as
`assets/backgrounds/winch_house.png`. The hypothesis in the previous entry
was right: this is the only subject in the queue that is a large structure
STANDING ON LEGS, and legs imply ground — the model kept resolving what it
stood on. Naming the floor in the negatives never worked. What worked was
saying what the legs DO: *"it is not standing on anything; it hangs
suspended in empty darkness, the four feet of its frame END IN NOTHING."*
No floor, no shadow, first try. Sources for all three attempts are archived.

**§2l THE KILN VENT ✅ · §2n THE RIME COIL ✅ · §2p THE NEST SNARE ✅** —
nine plates in `assets/characters/{kiln,rime,snare}/`, sources in
`assets/source/kingdom345/`, contact sheet at
`assets/source/_sheets/kingdom345_enemies.png`. All matted.

Each is a three-silhouette read, which is the entire job for machines whose
purpose is teaching a beat:
- **kiln** — `rest` capped and dark; `tell` mouth open with the throat lit
  and the side grate hot; `spent` petals flung wide and drooping, side grate
  fallen open on its hinge, throat dead.
- **rime** — `rest` frost needles folded low against the collar; `tell`
  needles standing and fanned, the body taller; `dark` needles snapped over,
  frost-vent panels hanging open showing pale slots, core dead, shell cracked.
- **snare** — `rest` bulb bunched with the thorn ring curled shut and a dull
  red heartbeat; `tell` crown spread wide with one long tendril arcing out of
  the maw, hook open, core burning; `limp` tendril fallen slack, thorns
  drooping, light out.

**THE ACCIDENT THAT KEEPS PAYING.** Twice more the first plate of a triad
came back in the WRONG state — the rime with its needles up, the kiln with
its mouth open — and both times the answer was not to re-roll it but to
RELABEL it as the tell and fire the other two against it as reference. That
is now three enemies built this way (the breaker was the first). A plate in
the wrong state is not waste; it is the anchor, and it is usually the most
expressive plate in the set because the model reaches for the dramatic pose
by default. Fire the dramatic state first ON PURPOSE next time.

**NEW, AND IT EXPLAINS EVERY MATTE REFUSAL SO FAR:** `remove_background`
refuses very large sources. `kiln_spent` (21.6 MB, 4096²) failed four calls
with a server error; the identical image downscaled to 1400 px was accepted
immediately and matted perfectly. The §2e `pure` plate and both earlier winch
attempts were the largest files of their batches too, so this was never about
the subject. **Downscale to ~1400 px before matting** — the shipped plate is
640 px anyway, so nothing is lost.

**WIRING (code session):** ten media.js entries and the state maps. Each
enemy replaces its engine-drawn fallback at the same anchor —
`case 'kiln'` / `case 'rime'` / `case 'snare'` in `Enemy.draw` — and the
winch replaces `drawWinchHouse` at the ROOM_PROPS A1 anchor, with the
procedural version kept as the loading fallback.

### 2k + 2m + 2o — KINGDOMS 3, 4 AND 5 GET THEIR PLACES (art session, 2026-08-16)

Six plates. Fronts matted to `assets/backgrounds/{forge,carrel,hollow}_front.png`;
interiors crushed to `{forge,carrel,hollow}_interior.jpg`. Sources in
`assets/source/kingdom345/`, contact sheet
`assets/source/_sheets/kingdom345_places.png`.

**The five silhouettes stay five silhouettes**, which is what these briefs
were really asking for — each kingdom's doorway has to be recognisable at a
glance and none may repeat another's shape:
- kiosk canopy (Ratchet) · cable swag (the Oracle) · **quench-hood bell**
  (the Tinker) · **crevice-arch of leaning ledger stacks** (the Archivist) ·
  **hanging cocoon pod** (Lumen).

And each keeps its own light, which is the other half of telling them apart:
molten orange in the forge doorway, pale glacial blue in the carrel crevice,
leaf-green at the pod's tear — never Ratchet's lamp amber and never the
Oracle's CRT blue. On the hollow, the Nest's red infection veins run on the
columns' OUTER edges and die to grey near the mouth, because Lumen's light
keeps that one pocket clean; that detail survived the fire intact.

**One incidental win worth recording:** `forgeFront` came back with a small
brick building grown behind the hood — the "shrine → chapel" pull from §2h,
in its Foundry dialect. The MATTE removed it for free, because the brickwork
was background and the hood was subject. When a plate is going to be cut out
anyway, a stray background structure is not always worth a re-fire: check
what the matte does with it first.

**WIRING (code session):** six media.js entries. The fronts replace
`drawTinkerForge` / `drawSageCarrel` / `drawLumenHollow` at their existing
anchors (same bottom anchor and ~236 px height as boothFront); the interiors
are ROOM_VISTA backdrops for C5B, D1B and E1B.

### ⬛ FIVE OWNER REPORTS FROM PLAY (2026-08-16, in his words) — ROUTED

He played the build and sent five. Two are art and go on this list; three are
CODE and are logged here only so they are not lost. Nothing below is fixed
yet except where it says so.

**1. THE GATE TRANSITION IS FAR TOO LONG — CODE.** *"Going inside or outside
a gate should not take that much... I'm just passing from one gate to another
... you should recognise if it's just a gate, I'm just passing through, so
I'm turning my head back, going inside, fading into the black. I don't have
to keep running for long."* The walk-into-depth is the CITY-GATE ceremony
being spent on ordinary doorways. A plain gate wants: turn, one or two steps
in, fade to black — about a third of the current distance and time. The long
version should be reserved for the one monument that earns it.

**2. THE SUPERCHARGE POSE MUST NOT BE A CROUCH — ART (this list) + code.**
*"When I recharge or charge for the supercharge hit, the character should not
be crouching down. It can just put its arms together like a cross to charge,
like a Wolverine putting its arms."* And his reason is a real bug, not a
preference: *"when it jumps, it can't stay crouching and jump and charged at
the same time."* A crouch is a GROUNDED pose being drawn in mid-air. The new
`charge` plate is arms crossed in front of the chest, body UPRIGHT, feet
neutral so it composites over a jump — fired as a §1 state-sheet cell
replacement (cell 16).

**3. THE MIND NODE IS INVISIBLE — ART (this list) + code placement.** *"The
node that requires thinking or solving a problem is not visible for the
players. Find an appropriate futuristic object — a pillar made of metal that
looks like the Egyptian pillar, with holographic inscriptions on it, but make
it the robotic alien language shining from it in an electrical way. It should
be obvious to go to it. It should be like a MONUMENT, not a small object."*
So: an OBELISK, hero-scale, taller than she is by several times, its faces
carrying electric holographic glyphs in the machine tongue.

**And it must MOVE OUT OF THE NPC's ROOM:** *"it should not be inside the
room of the NPC. It should be outside, next to it, or in the next room, or in
the next frame."* That is a world change and belongs to the code/kingdom
session — the plate is useless if it stays where it is now, tucked behind
Ratchet's bench where the screenshot shows it.

**4. THE GROUND GLOW UNDER HER FEET IS STILL THERE AT REST — CODE (probably).**
*"I can still see the light shining underneath the legs when the character is
standing. When it runs, it goes. But when it stands, it's still there."* Note
the tell: it disappears when she RUNS and returns when she STANDS. That means
it is tied to the idle/standing state specifically, not to a global ground
FX — either baked into the standing cell of the sheet or drawn by a
rest-state effect. A previous pass already found one of these baked into art
("the last light under her feet was IN the art"); this is another instance
and the state it belongs to is the clue.

**5. THE RUN MOVES THE WHOLE BODY — CODE, plus one art-tool bug now FIXED.**
*"The walking also is not smooth... It should move its legs without moving a
lot in its body, or making it smaller and bigger. It's just running or
jogging, but you're moving the whole body."*

Two separate causes, and only one of them is art:
- **Code:** `drawRoboPlate` adds a mechanical lean and bounce on top of the
  plates (`rotate(0.055)` and a vertical `translate` per step at run
  cadence), and `heroState()` is still substituting the WALK pair for the
  run. Body-level rotation and translation are exactly "moving the whole
  body". With authored run cells that carry their own motion, most of that
  overlay should come off.
- **Art, and this was mine:** `tools/herocell.cjs` normalised EACH cell to
  the same height independently, so a tucked pose — genuinely shorter than a
  standing one — got scaled UP for that frame. Played at run cadence that is
  literally "making it smaller and bigger". **Fixed in this commit:** one
  scale is derived from the first plate in the call and every other plate
  inherits it, which is the rule `herostates.cjs` already followed. The §1e
  run cells were re-placed with it (they happened to differ by under 1%, so
  the shipped pair was not visibly affected — but the tool was wrong and
  would have bitten the next set).

### ⬛ FOUR MORE OWNER REPORTS — THE TALKING AND TEACHING PASS (2026-08-16)

All four are about how the game SPEAKS to the player. Three are code/UX; one
uncovered a real art gap. Logged in his words so none of it is lost.

**6. THE SKILL UNLOCK DOES NOT SHOW WHERE THE SKILL LIVES — CODE/UX.** *"When
it asked me to add a skill, it did not guide me to the skill button. It just
told me to add it."* Telling a player they have a point to spend is not
teaching them where to spend it. The prompt needs to POINT — highlight or
arrow the actual button, the way the guided walk already points at controls.

**7. THE HEALING GIFT'S STORY IS LOST IN THE CLICK-THROUGH — CODE/UX.** *"The
story behind the healing gift was mixed up with other instructions and
stories. So if the user is just clicking, it will miss the story."* His fix
is a staged beat rather than a line buried in a queue: *"the healing object
should be HANDED to the hero from the NPC, and it should show on the screen
that it was handed to me as a healing object. Then it should show the healing
icon."* Hand-over first, name the object, then the icon appears — three
readable steps instead of one paragraph competing with tutorial text.

**8. THE NPC's FACE SHOULD BE IN THE SPEECH BOX — CODE + AN ART GAP.** *"The
NPC face should appear when it's talking, in the speech screen."*

**Checked, and he is pointing at a real defect:** `drawDialog` in js/game.js
(~line 8551) calls `drawPortrait(...)` unconditionally, and `drawPortrait`
draws **HZD-99's** face. So when Ratchet or the Oracle or Servo speaks, the
bust above their words is HER, not them. The comment beside it is about
keeping the bust and her sprite in agreement — which is right, and is the
wrong rule when somebody else is doing the talking.

Two halves, and the art half is genuinely missing:
- **Code:** pick the portrait by SPEAKER — her face when she speaks, the
  NPC's when they do.
- **ART ✅ DONE IN THE SAME SITTING, for nothing.** Six busts now exist at
  `assets/characters/npc/bust/{servo,ratchet,mono,patch,sage,lumen}.png`,
  cut from `npc_6yaw.png`'s front column by the new `tools/npcbusts.cjs` —
  no generation, and the bust is therefore guaranteed to be the same
  character the player is standing in front of. Contact sheet at
  `assets/source/_sheets/npc_busts.png`. Each reads clearly at bust size:
  Servo's dome and antenna, Ratchet's amber optics over his brass rig,
  Mono's waveform screen, Patch's goggles, the Sage's caged orb, Lumen's
  petals. Six media.js entries and a speaker check in `drawDialog` are all
  that is left, and both are code.

**9. DIALOGUE SKIPS ON ANY TAP — CODE/UX.** *"Don't make it easy to skip by
touching the screen. If I'm on mobile it should be kept on, and advance by
clicking a certain button, maybe like an attack or another button on a
controller."* Advancing on any screen touch means a player who taps to move
destroys the line they were reading. Bind advance to a specific control on
every platform, and make an accidental tap do nothing.

### ⬛ THE GLOW UNDER HER FEET IS **CODE**, AND HERE IS THE LINE (2026-08-16)

Owner, twice, and on the title screen too: *"I do not want the glow. Looks
fake."* / *"I can still see the light shining underneath the legs when the
character is standing. When it runs, it goes. But when it stands, it's still
there."*

**It is not baked into the art, and that was checked rather than assumed.**
`tools/herobase.cjs` (new, this commit) hunts a figurine display base by
SHAPE — a disc is far wider than the legs standing on it — across all 22
cells of the state sheet. It found **zero**. The earlier scrub of the
figurine bases worked; nothing is left in the plates.

**It is the CONTACT SHADOW, and on the title screen it is provably so.**
`drawMenuCat` (js/game.js ~8242) builds a live `Player` and calls `p.draw(c)`,
and because the contact-shadow probe walks the grid looking for floor, the
menu deliberately **lends it one tile** — `if (!G.grid) G.grid = [['#']]`,
with the comment "she stands on nothing here". So the title screen is
literally drawing ground-contact light under a character standing in space.
In play it is the same effect (js/entities.js ~1877), which "tightens and
darkens as the hero nears the ground" — hence his exact observation that it
is worst when she STANDS and goes when she runs, because running keeps her
bobbing off the floor.

**The fix is code, in two places, and no re-fire will help:**
1. **Title screen:** stop lending the floor tile, or set the art-probe
   suppression flag the harness already uses (`G.artProbe` suppresses
   ground-anchored decoration for exactly this reason), so the menu cat has
   no ground contact at all.
2. **In play:** the owner's ruling is that the effect looks fake, so it wants
   removing or reducing far below its current strength — not just at rest.

### ⬛ HANGING PLATFORMS NEED VISIBLE SUPPORT — ART, NEW (owner, 2026-08-16)

*"Anything that is hanging in the room should either have something it stands
on in the background as a layer, to show how this thing is hanging in the air
— whether something is holding it from up or something is holding it from
down — as a drawing to complete it."*

Every floating platform in the game currently hangs on nothing, which reads
as a game object rather than as part of the world. Each needs a SUPPORT
LAYER drawn behind it, per zone and in that zone's own furniture (the
mimic-the-background rule): chains and hooks into the ceiling, a bracket arm
off the back wall, a pillar or strut up from the floor, cable bundles, a
gantry.

**And it must be built for MOTION, because it is coming:** *"in the later
stages platforms will be moving, so it needs to show wheels or something
that's moving behind it — like gears moving."* So the support art wants a
static layer plus a MOVING element the engine can animate: a geared rack the
platform climbs, a chain that scrolls, a winch drum that turns.

**The end state he named, and it should shape the design now:** *"later on we
can make it as if DRONES are moving, and the platform is actually the back of
the drone that we can jump on."* A drone-backed platform is a different asset
class — a creature-machine with a flat deck, hovering, with its own idle and
travel states. Anything fired for supports should not contradict that: prefer
supports that read as machinery rather than as masonry, so a zone can later
swap a strut for a drone without redrawing the room.

Scope, unfired: one support set per built zone (A/B/C/D/E/X) — static support
+ moving element — plus the drone-platform creature when its kingdom arrives.
`MovingPlat` in js/entities.js is the placement reference.

### ⬛ WIRED IN (art session, 2026-08-16) — the owner asked, so this session did it

Normally generation is this session's and wiring is the code session's. The
owner overrode that ("wire it all in the game and fix any errors"), so it is
done here. Three parts:

**1. FORTY-NINE MANIFEST KEYS.** Most of the wiring was never code at all —
the draw sites were already written and waiting on their names.
`drawTinkerForge` already called `mediaFetch('forgeFront')` and drew the
plate if it was there; `js/wolves.js` already resolved `wolfRunA` and fell
back to the walk pair without it; `ROOM_VISTA` already pointed at the
interiors. Adding the keys is what switched all of it on: the slash sheets,
the jet gear, the winch, the forge table, the Mind Node, the three kingdom
doorways and dens, the nine enemy states, the ten guardian motion plates, the
four beast run frames and the six NPC busts.

**2. THREE PLATE-FIRST ENEMY BRANCHES.** `kiln`, `rime` and `snare` now draw
their authored plates through the same `drawPlateAnchored` helper the breaker
uses, picking by state — rest / tell / spent — with the engine drawing kept
underneath as the loading fallback. Each branch is inserted after its own
state variables so it reads `tell`, `spent`/`dark`/`limp` from the case that
owns them, and each undoes the horizontal flip first, because these are
symmetric machines that must never appear to jump sides.

**3. THE SPEECH BOX SHOWS THE SPEAKER.** `drawDialog` drew HZD-99's portrait
in every conversation, including the ones where somebody else was talking.
`G.dialog.npc` already carried the speaker id, so the bust is now chosen from
it — `bustRatchet`, `bustServo` and so on — clipped to the same 64 px circle
the portrait used. **Her portrait remains the fallback**, so an unnamed
speaker or a bust that has not loaded yet draws exactly what it always did;
nothing regresses if a file is missing.

**Not wired, and deliberately:** the guardian motion plates have their keys
but no draw site yet, because that is the atlas-row-versus-separate-sheet
decision — parts atlases are addressed by ABSOLUTE PIXEL RECT, so new rows
shift every rect in `js/` and in `tools/bossparts.cjs`'s mirror table at
once. The plates and their names are in place for whoever takes that
decision; guessing it here would be the one change that breaks six bosses
invisibly.

### THE FINAL BATCH — 11 PLATES FIRED, 4 KEYED AND SHIPPED (2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** The `guardians/*` and `beasts/*_run{a,b}` plates listed here were deleted from the game (sources stay archived). Re-fire none of them.

Everything remaining that could be generated was fired in one batch of
eleven. **All eleven as-fired sources are committed** (`assets/source/` under
`guardians/`, `beasts/`, `hero/`, `monument/`, `kingdom2/`), contact sheets at
`_sheets/final_batch.png` and `final_batch_keyed.png`, so nothing here has to
be paid for twice.

**Shipped, keyed clean on the first pass:**
`guardians/talonhost_glide.png` · `guardians/prism_stalk.png` ·
`beasts/wolf_runa.png` · `beasts/cheetah_runa.png`.

**✅ ALL ELEVEN NOW SHIPPED.** The seven that would not black-key went
through `remove_background` and cut clean:
`guardians/talonhost_strike.png` · `guardians/prism_coil.png` ·
`beasts/wolf_runb.png` · `beasts/cheetah_runb.png` ·
`backgrounds/mindnode_obelisk.png` · `backgrounds/forge_table.png` · and the
charge pose, which went into the STATE SHEET at cell 16 through
`tools/herocell.cjs` rather than shipping as a loose file.

**A trap the charge cell walked into, worth the warning.** After placing a
new cell, `heroeyeclean.cjs` was run with the OLD anchor table still in
`tools/heroeye.json` — and the new pose has her head in a different place, so
it painted over her SCARF instead of her eyes (the sampled fill came back
red, which is what gave it away). **Order matters: place the cell, re-measure
with `heroeyes.cjs`, update `tools/heroeye.json` AND `HERO_EYE`, and only
then clean.** Cleaning with a stale anchor damages the plate silently.

**What they are, so the next pass does not re-derive it:**
- **TALONHOST** glides level with wings wide and talons tucked; strikes
  reared upright with wings thrown up and back and both taloned legs swung
  forward, claws spread.
- **PRISM PROWLER** stalks with all four legs in different positions; coils
  crouched almost to the ground with every shoulder and spine shard flared
  and the internal glow risen to fierce magenta.
- **The beast run pairs** are reach (all four legs at full extension, back
  hollowed) and gather (all four paws folded under the belly, back arched) —
  fired against the repaired walk pairs, and the cheetah held its tan-and-gold
  identity this time, which was the whole point of §2q.
- **The charge pose** answers the owner directly: she stands FULLY UPRIGHT,
  legs straight and neutral, arms crossed in a tight X at her chest with the
  power gathering cyan-white where the forearms meet. Because nothing about
  it is grounded, it composites over a jump — which is exactly why the crouch
  had to go.
- **The Mind Node obelisk** is a monument, several times her height, its
  faces carrying dense vertical columns of angular machine glyphs blazing
  electric cyan with current crawling between the cuts. It is meant to be
  seen across a room and walked to. **It does nothing until the node moves
  out of the NPC's room** — that placement is the code/kingdom session's.

**KEYING NOTE:** a batch fired on mixed backgrounds cannot be keyed with one
polarity. Four of these arrived on near-black and keyed straight; the rest
came on white or grey studio fields where `blackkey --white` leaves bands.
Those want `remove_background`, downscaled to ~1400 px first per the size
ceiling recorded in the kingdom-345 entry.

### 3m — GLACIERE AND THE FURNACE CHOIR SHIPPED TOO (2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** These plates were deleted with the rest of §3m — see the RETIRED note on §3m above.

`assets/characters/guardians/`: `glaciere_travel.png` + `glaciere_coil.png`,
`choir_drift.png` + `choir_clench.png`. All matted, sources archived.

- **GLACIERE** travels as a low shallow S-curve with its crystal spines laid
  back along the line of motion, and winds up REARED — neck hauled high and
  drawn back over its own coils like a snake loading, jaws parted, every
  shard along the spine flared and standing. A serpent has no stride, so
  "walk" is a travel pose for this one; the pair still obeys §3.3 because the
  two silhouettes could not be less alike.
- **THE FURNACE CHOIR** drifts with its petal-blades hanging loose and
  splayed and a low red throat, and winds up CLENCHED — blades drawn tight
  into a closed downward spike, pod hauled up above them, fin ring snapped
  upright, white-hot light blazing through the seams. It hovers, so neither
  plate touches ground.

**I re-broke my own §2e rule and paid for it in one round.** Three of the
first four plates came back with their own state names rendered into the
picture — "THE WIND-UP", "THE FURNACE CHOIR", "BLOOM" — because the prompts
used the state as a HEADING ("THE POSE — THE WIND-UP:"). §2e already says
never to title a pose, and a heading is a title. Rewritten as plain prose
("Give it this posture:"), with `ABSOLUTELY NO WRITING ANYWHERE IN THE IMAGE`
carried explicitly, all three came back clean.

The rule is therefore stronger than it was written: **the state name must not
appear in the prompt AT ALL** — not as a heading, not in caps, not as a
label. Describe the posture and never name it.

### 3m STARTED — NULLFANG FIRST, AND THE RECIPE IS PROVEN (2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** These plates were deleted with the rest of §3m — see the RETIRED note on §3m above.

**Shipped:** `assets/characters/guardians/nullfang_walk.png` and
`nullfang_coil.png` (jobs ad218a4e, 1781bba8), matted, sources archived.

**The owner asked why this was still open and he was right to.** It was held
back on the argument that the rows-vs-new-sheet decision belongs to the code
session and changes what the plates must be. That argument is wrong: the
POSES do not change either way — only where the pixels are pasted does — so
the plates could have been fired at any point. Held work is not caution.

**The recipe works and costs two fires per guardian.** The in-game
screenshot, cropped to the boss, is a good SHAPE reference precisely because
it is small and soft — art-prompts §2 wants a reference with no rendering
style worth stealing. Everything else comes from prose: the creature named
concretely, the palette in words, the black void, the pose stated as which
limb goes where.

- **walk** — diagonal-pair stride, all four legs in different positions, the
  same rule that repaired the wolf in §2q.
- **coil** — the wind-up: body gathered low, hindquarters hunched over folded
  back legs, head thrust forward along the charge line, and the blade-mane
  RAISED and flared far wider than it sits when walking. Its silhouette has
  to be the most drawn-back shape the animal makes, per §3.3.

**Two things to fix or accept when the next four are fired:**
1. **Facing drifted.** The walk faces left (the house facing for these
   plates); the coil came back angled with its head toward the right. Fire
   the second plate of each pair AGAINST THE FIRST rather than against the
   screenshot — the §2q lesson, where the wolf pair only matched once walkB
   was anchored on walkA instead of on their common ancestor.
2. Both came back on studio backgrounds despite the void phrasing and needed
   matting; budget for that.

**Remaining: TALONHOST (atlas, room C3), FURNACE CHOIR (brood, B4), GLACIERE
(zero, D3), PRISM PROWLER (prism, X1)** — screenshots already committed in
`assets/source/guardians/`. MOTHER-V is stationary and exempt.

**Wiring is still the code session's decision** (new atlas rows shift every
absolute rect in `js/` and in `tools/bossparts.cjs`'s mirror table; a
separate sheet does not). That decision no longer blocks generation.

### 3m. BOSS MOTION PLATES — PREPARED, NOT FIRED (art session, 2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE — see the RETIRED note on §3m above.

**Not started, and deliberately so.** This is the largest block left — five
guardians × (walk pair + one anticipation frame) is fifteen plates minimum,
each needing TWO reference images, and half-firing it is worse than not
firing it: a fight where one guardian has authored stride frames and the
four beside it do not reads as broken rather than unfinished. It wants a
session that can carry the whole block.

**The preparation is done and committed**, so the next session starts at the
prompts rather than at the plumbing:

1. **The guardians are photographed in the running game** —
   `assets/source/guardians/{alpha,atlas,brood,zero,prism}_ingame.jpg`,
   captured with `node tools/bossshot.cjs <room> <out.png> 90` against a
   served build. Boss→room map, which is not written down anywhere else:
   `alpha` A10 · `atlas` C3 · `brood` B4 · `zero` D3 · `prism` X1 ·
   `mother` E3 (exempt, stationary).
2. **Each shot needs cropping to the boss** before use — the guardian is
   roughly a sixth of a 1280×720 frame and the HUD is in shot. Crop, upscale,
   and let it stay soft: art-prompts §2 wants the shape reference to have no
   rendering style worth stealing.
3. **Fire with TWO references, stated as two jobs**, which is the technique
   that fixed the lion: *"IMAGE 1 is a soft plate of the assembled guardian —
   take from it ONLY the silhouette, proportions and orientation. IMAGE 2 is
   this guardian's own parts atlas — copy its MATERIAL, LIGHTING and FINISH
   exactly, and ignore which body part each piece shows."* The parts atlases
   are `assets/characters/{beast,eagle,glaciere,dragon}_parts.png`.

**And read this before writing a single prompt:** the composition contract
from §2c/§2f applies to every plate — whole creature small in frame, flat
black field with the offences named (no wall, no backdrop, no gradient, no
vignette), no dust or haze, and never put the state's NAME in the prompt or
it gets rendered into the picture (§2e). Matting via `remove_background`
rather than `blackkey.cjs`, per §2g.

**The wiring is not a media.js line this time and should be scoped before
firing.** Parts atlases are addressed by ABSOLUTE PIXEL RECT — that is why
they are the six sheets `tools/lowres.cjs` excludes — so adding atlas rows
moves every rect below them, in `js/` and in `tools/bossparts.cjs`'s mirror
table both. `bossparts.cjs verify <boss>` exists precisely because those two
tables drifting apart makes every slice wrong invisibly. Whether the new
poses go in as extra rows or as a separate sheet is a CODE decision and
belongs to the code session; the art session should ask before firing, since
the answer changes what the plates have to be.

### 2f. GATE SHAPES + CAVE MOUTHS ✅ TEN PLATES FIRED 2026-08-16 (art session)

The owner's order was *"ask Higgsfield to produce different shapes of gates,
and caves should look like a cave opening, not a door"*. Both halves are
done, and no two of these are the same shape.

**Gates ×5**, in `assets/backgrounds/`:
- `gate_foundry.jpg` — a horseshoe furnace arch whose rim is poured metal,
  frozen mid-run in lobed drips, orange still alive in the cracks; two cast
  slabs meeting in a ragged seam that reads as sliding apart.
- `gate_archives.jpg` — a wall of stacked shelves and drawers PARTED down
  the middle into a stepped cleft, shelf-ends interlocking, frost on every
  lip and loose index cards caught in the gap.
- `gate_conduits.jpg` — a lopsided cable iris: dozens of bundles drawn in
  from the rim to a knotted centre, fibre-optic light bleeding from the
  broken ends.
- `gate_nest.jpg` — two enormous horn talons leaning together over a wide
  teardrop opening, packed around with woven branch, wire, bone and feather.
- `gate_deep.jpg` — a ringed organic iris of dull flesh in wet mineral,
  violet light only in the tendrils.

**(Superseded 2026-11-20: the owner asked for it — re-fired, §2ce item 4.)** **THE CITY GATE IS DELIBERATELY NOT RE-FIRED.** `gate_city.jpg` already
exists and is the one gate the standing order singles out as the huge epic
multilayer monument. Re-rolling it would have been duplication, which the
ledger forbids, so the sixth slot is spent and closed rather than filled.

**Cave mouths ×5**, in `assets/backgrounds/` as `cave_mouth_a` … `_e`, one
per grotto network: scrap plate and wire-grass (A), cable bundles with
fibre-optic strands hanging out of the breaks (B), scorched slag with frozen
metal drips and orange in the cracks (C), frost-shot stone with ice growing
down the lip like teeth (D), dark mineral crusted with pale fleshy growth
and violet tendrils (E). All five were fired against `cave_mouth.jpg` as
reference, so the whole family shares one composition and one grammar of
opening while the material changes per kingdom — the anchor-first rule from
§2d, applied on purpose this time instead of after a failed batch.

Sources in `assets/source/gates/`; contact sheets at
`assets/source/_sheets/gates_contact.png` and `cave_mouths_contact.png`.

**NEEDS WIRING (code session).** Ten media.js entries and the per-zone
depth-door mapping. Every plate uses the same composition contract as §2c:
flat-on, ground across the bottom eighth, opening standing ON that ground in
the horizontal centre — so one anchor rule covers the whole family instead of
eleven measured exceptions. Verify against the running rooms and adjust per
plate if any opening sits off centre.

The composition contract is the reusable part of this section. Every one of
these plates says the same four things before it says anything about
material: flat and straight on with no perspective, the ground across the
bottom eighth, the opening standing ON that ground in the horizontal centre,
and no right angles anywhere. Fired that way, ten independent generations
came back as one coherent set. The one plate that broke rank was the first
nest gate, which read its brief's "tall pointed opening" as a narrow vertical
slot with straight parallel sides; naming the shape wanted — "wide,
asymmetric, lopsided, like a leaf or a teardrop" — and forbidding the slot
outright fixed it in one.

### 2g. THE TRADER'S BOOTH + DEN — PARTIALLY FIRED 2026-08-16, READ BEFORE FIRING

**STATUS (2026-08-16, code session — do not double-fire):**
- **boothFront — REPLACED BY THE ART SESSION 2026-08-16** (job b983ed7a).
  The code session's plate (d469ad29) keyed cleanly but the art session's
  re-fire beats it on material, canopy and interior read, so it took over
  `assets/backgrounds/booth_front.png` — same path, zero re-plumbing, as
  the owner's quality ruling allows. Fired-as-is archived at
  `assets/source/booth/booth_front_artsession_asfired.jpg`.
- **denInterior — THE CODE SESSION'S PLATE STANDS** (job 3bd98cc3). The
  art session fired a competing interior and judged it WORSE for the room
  and did not ship it: its foreground bench fills the lower right, which
  is exactly where the player walks, while the wired plate keeps open
  floor across the middle. A prettier picture that eats the play plane is
  not an upgrade. Not re-fired again.
- **ratchetResting — RE-FIRED AND SHIPPED 2026-08-16** (job 6b2a7128).
  Fired against Ratchet's own atlas row as reference media, so the
  resting figure is recognisably the same vendor unit: pot belly, bone
  plating, the strapped canister rig, eye-lights dark, chest crystal the
  only light. Keyed to `assets/characters/npc/ratchet_resting.png`,
  sources + the reference strip in `assets/source/ratchet/`.
  **WIRED 2026-08-16 by the code session** (commit fd2d93e): media.js
  knows `ratchetResting`, and the A0B npc anchor draws the plate at 1.5×
  npc height whenever he is a dark unit — skipping the grayscale-and-dim
  treatment, because the plate IS the powered-down read and the filter
  would kill the chest-crystal glow the image is about. The moment a cell
  wakes him the standing atlas takes over exactly as before. Lowres tier
  + roomassets regenerated. §2g is CLOSED end to end.

**KEYING NOTE, learned on both plates (2026-08-16).** `tools/blackkey.cjs`
failed on both and for the same reason twice: it decides by luminance, and
these plates have dark subject against dark field. Ratchet's shadowed far
leg keyed as background and came back full of holes; the booth's render
carried a soft glow in one corner that survived every threshold that did
not also eat the teal panels. Raising the threshold ate the subject,
lowering it kept the field — there is no threshold that works, so stop
sweeping for one. **What worked was Higgsfield's own matting pass
(`remove_background` on the generation job id), which reads the subject
rather than the exposure.** Both shipped plates are matted, not keyed. Use
it first on any plate whose subject has genuinely dark regions; blackkey
stays right for bright subjects on clean black.

The code session fired the first three before this ledger entry existed —
that mistake is why this block leads the section now. Generation belongs
to the art session; the code session wires and verifies.

Ratchet's booth is LIVE in code as a procedural stand-in (drawBooth in
js/game.js; the den is room A0B in js/world.js) — the owner asked whether
Higgsfield built it, and the answer is not yet: this session does not hold
the binding. Three plates replace the stand-in at the same anchors:

1. **boothFront** — a scrap-market kiosk standing on the meadow: leaning
   tapered posts, a sagging scallop-hemmed canopy, cloth flaps over a warm
   doorway, a small hung sign with a bolt glyph. Built from the SAME
   furniture the Scrap Meadows backdrop paints (mimic-the-background rule),
   nothing plumb or square (NO RIGHT ANGLES). Closed + flaps-parted variant.
2. **denInterior** — a backdrop painting for A0B: a one-room workshop —
   crafting bench, hanging tools, coil bundles, shelf clutter, one warm
   lamp — cosy, low, lived-in. The depth door back out sits at gx 0.12.
3. **ratchetResting** — a pose plate of Ratchet POWERED DOWN in his chair
   by the bench, slumped, dark, the small chest crystal barely glowing
   (his backstory made visible). drawSage-style placement at the A0B npc
   anchor; the standing plate takes over after the waking.

Estimated 3 fires. After keying: archive sources, wire (ROOM_VISTA.A0B is
already pointed at `denInterior`; add the three media.js entries in the
same commit as the files), photograph, then
node tests/run.cjs tutor battery crystal deadend platform.

**The prompts, verbatim — fire as-is:**

> (boothFront) A small scrap-market vendor kiosk seen straight on, built
> from salvaged machine parts: two leaning tapered metal poles, a sagging
> canvas canopy with a scalloped worn hem thrown over the top, patched
> cloth flaps hanging over a doorway glowing warm amber from inside, a
> small metal sign hanging crooked from one pole bearing a lightning-bolt
> glyph. Weathered teal-and-gunmetal palette with warm amber light in the
> doorway only. Nothing plumb, nothing square — every edge leans, sags or
> curves. Clean high-detail 3D render, soft specular metal, dark moody
> dusk lighting. NEGATIVE: no text, no watermark, no characters, no
> straight rectangular frame, no cast shadow, no ground plane. Dark
> unlit room behind the subject, subject only.

> (denInterior, 16:9 backdrop) The inside of a one-room machine-tinker's
> workshop, wide interior view: a heavy workbench along the right wall
> covered in coils and small tools, tools hanging from hooks, shelf
> clutter of jars and scrap parts, cable bundles drooping from a low
> ceiling, wooden crates, one warm hanging lamp pooling amber light over
> the bench, the rest falling into cosy teal darkness. Lived-in, low,
> warm. Weathered teal-gunmetal-amber palette. No right angles
> presenting: shelves sag, the bench leans, the lamp hangs crooked.
> Clean high-detail 3D render. NEGATIVE: no characters, no text, no
> watermark, no doors, no windows with daylight.

> (ratchetResting) A boxy vendor robot slumped POWERED DOWN in a worn
> chair beside a workbench, seen from the side: head bowed, arms hanging,
> body dark and unlit except a SINGLE SMALL CRYSTAL embedded in its chest
> giving a faint dying white-blue glow. Weathered gunmetal body with
> brass fittings. The pose reads instantly as switched off, not dead —
> intact, waiting. Clean high-detail 3D render, soft specular metal.
> NEGATIVE: no cast shadow, no ground plane, no second character, no
> text, no watermark. Dark unlit room, subject only.

### 2h. THE ORACLE'S SHRINE + PARLOR ✱ NEW (2026-08-16, kingdom 2 pass)

Mono — the Oracle — has her own place now: a depth door at mid-B3 (the
A0/A0B booth pattern, GATE_ROOM style `oracle`) into the parlor room B3B.
Two plates replace the procedural stand-ins at the same anchors, both built
from the CONDUITS backdrop's own furniture (the mimic rule) and nothing
plumb or square (NO RIGHT ANGLES):

1. **oracleBooth** — the shrine standing in the corridor: two leaning
   conduit-pipe posts with junction-box hips, a heavy sagging swag of dead
   cable bundles thrown over them as a canopy, loose fibre-optic strands
   hanging like roots with faintly lit tips, parted cable curtains over a
   doorway glowing CRT blue (NOT amber — amber is Ratchet's lamp; blue is
   the Oracle's screen), and a small cracked monitor hung crooked from one
   post with a single sine wave still alive on it. `drawOracleBooth` in
   js/game.js is the placement reference; same bottom anchor and ~236 px
   height as boothFront.
2. **oracleInterior** — a 16:9 backdrop for B3B: a one-room data-den —
   stacks of dead monitors along one wall, one alive with drifting glyphs,
   cable drapery drooping from a low ceiling, a leaning rack shelf, junction
   clutter, the whole room pooled in cold CRT blue-on-dark with one deep
   pink accent (zone B's acc2). Cosy the way a server closet is cosy.
   The depth door back out sits at gx 0.12. `ROOM_VISTA.B3B` is already
   pointed at `oracleInterior`; add the media.js entries in the same commit
   as the files.

**The prompts, verbatim — fire as-is:**

> (oracleBooth) A small roadside shrine built from salvaged data-conduit
> parts, seen straight on: two leaning bundles of vertical pipes as posts
> with boxy junction housings, a heavy sagging swag of dead cable bundles
> thrown over the top as a canopy, loose fibre-optic strands hanging down
> like roots with faint blue-lit tips, parted hanging-cable curtains over a
> doorway glowing cold cathode blue from inside, and a small cracked
> monitor hanging crooked from one post showing a single faint sine wave.
> Deep navy and gunmetal palette with cold blue light in the doorway only,
> one small magenta indicator. Nothing plumb, nothing square — every edge
> leans, sags or curves. Clean high-detail 3D render, soft specular metal,
> dark moody lighting. NEGATIVE: no text, no watermark, no characters, no
> straight rectangular frame, no cast shadow, no ground plane. Photographed
> in a pitch-dark room, no backdrop, no floor, spotlights pick out the
> shrine and nothing else receives any light.

> (oracleInterior, 16:9 backdrop) The inside of a one-room data-den, wide
> interior view: a wall of stacked dead monitors with one screen still
> alive showing drifting glyphs, heavy cable bundles drooping from a low
> ceiling like vines, a leaning equipment rack shelf, junction boxes and
> coiled fibre clutter on the floor, cold cathode blue light pooling from
> the live screen over everything, the rest falling into deep navy
> darkness, one small magenta status lamp. Lived-in, low, humming. No
> right angles presenting: racks lean, shelves sag, cables curve. Clean
> high-detail 3D render. NEGATIVE: no characters, no text, no watermark,
> no doors, no windows with daylight.

### 2i. THE BREAKER (surge — new zone-B enemy, 2026-08-16) ✱ NEW

The Data Conduits' own machine (js/entities.js, kind `surge`): a squat
breaker drum bolted to the conduit rail that vents its overload as a charge
wave crawling the floor BOTH ways — the kingdom's lesson in being airborne
on a beat, taught before TALONHOST asks "where are you standing?" for
keeps. Atlas-creature plates in the minion family style (small machine,
reads smaller than HZD-99); the engine-drawn fallback (`case 'surge'` in
Enemy.draw, js/entities.js) is the placement reference:

- **rest** — the drum low and latched on its bolted saddle, three ceramic
  insulator fins folded flat along its back, bronze end caps, cable stubs
  arcing into the ground on both sides, one dull violet charge-window.
- **tell** — fins FLARED upright and spread, body lifted off the saddle,
  charge-window hot (the amber wash is code; the POSE is the plate —
  silhouette must differ from rest per ART_BIBLE §3.3).
- **vented** — side vents fallen open showing hot amber slots, fins
  drooped, body sagging: visibly spent, the punish window made readable.

NEGATIVE for all: no legs, no barrel or gun (it must never read as the
turret), no second character, no text, no watermark; dark-room phrasing
per the §1 warnings, subject only.

### 2j. SERVO'S WINDING HOUSE ✱ FIRE ON REBIND (kingdom 1 session, 2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. `winch_house` was fired and never drawn (the yard winch is `props/winch/base|arm.png`, drawn by `drawWinchHouse`); the plate and its key were deleted.

The kingdom protocol asks that every NPC have a PLACE or a reason; Old Servo
now has both. His coil errand already says he cannot climb any more, and his
standing line says he built half the district — so the structure behind him
in A1 is the winch he raised the gantries with: drum, A-frame, sagging
canvas, the cable still made off toward the climb. `drawWinchHouse` in
js/game.js (drawn via ROOM_PROPS) is the procedural stand-in and the
placement reference — one plate replaces it at the same ground anchor
(tile 3, ground line, roughly 110×100 px on screen). Mimic-the-background
rule: it is built from the same scrap furniture the Scrap Meadows backdrop
paints. NO RIGHT ANGLES: every edge leans, sags or curves.

> (winchHouse) A small salvaged cable-winch station on a scrap meadow, seen
> straight on: a big round cable drum with worn spokes hung slightly askew
> in a leaning A-frame of two tapered scrap-metal poles, a patched canvas
> sheet with a sagging scalloped hem thrown over the top, a heavy cable
> running off the drum up toward the upper right and out of frame, a coil
> of spare cable and a crooked one-legged stool at the base, one small
> work lamp hanging from the frame giving a tired warm amber glow.
> Weathered teal-and-gunmetal palette, verdigris staining, warm amber only
> at the lamp. Nothing plumb, nothing square — every edge leans, sags or
> curves. Clean high-detail 3D render, soft specular metal, dark moody
> dusk lighting. NEGATIVE: no text, no watermark, no characters, no
> straight rectangular frame, no cast shadow, no ground plane.
> Photographed in a pitch-dark room, no backdrop, no floor, spotlights
> pick out the structure and nothing else receives any light.

After keying: archive the source, wire as a media.js entry drawn at the
ROOM_PROPS A1 anchor with `drawWinchHouse` kept as the loading fallback,
photograph, then node tests/run.cjs boot deadend platform.

### 2k. THE TINKER'S QUENCH HOOD + FORGE ✱ NEW (2026-08-16, kingdom 3 pass)

Patch-7 — the Tinker — has his own place now: a depth door at the right end
of the Pour Gallery (GATE_ROOM C5, the A0/A0B booth pattern, style `forge`)
into the workshop room C5B, under the very platform one of his errand's gun
emplacements holds. Two plates replace the procedural stand-ins at the same
anchors, both built from the FOUNDRY backdrop's own furniture (the mimic
rule: pour ladles, slag, chains, machine hoods) and nothing plumb or square
(NO RIGHT ANGLES):

1. **forgeFront** — the quench hood standing in the gallery: a scorched
   extraction bell sagging between two leaning chain-wrapped pipe
   stanchions, slag crusted and heaped around the base with ember seams
   still alive in it, a tipped pour ladle resting against the left post,
   hanging chains with hooks off the hood lip, a chain curtain over a
   doorway breathing molten orange from inside (NOT lamp amber — that is
   Ratchet's; not CRT blue — that is the Oracle's; this is the pour light
   the hall already casts), and a small gear-wheel sign hung crooked from
   the hood lip. `drawTinkerForge` in js/game.js is the placement
   reference; same bottom anchor and ~236 px height as boothFront.
2. **forgeInterior** — a 16:9 backdrop for C5B: a one-room smithy — a low
   hearth glowing at one side, an anvil-block and scattered tongs, a
   slag-crusted tool loft sagging along one wall hung with hammers and
   ladles, coiled chain and cog clutter on the floor, the whole room lit
   by the hearth's molten orange with deep rust-brown darkness above and
   one pale-gold accent (zone C's acc2). Lived-in the way a one-man
   workshop is lived-in. The depth door back out sits at gx 0.12.
   `ROOM_VISTA.C5B` is already pointed at `forgeInterior`; add the
   media.js entries in the same commit as the files.

**The prompts, verbatim — fire as-is:**

> (forgeFront) A small salvaged smithy entrance built from foundry
> equipment, seen straight on: a big scorched sheet-metal extraction hood
> sagging between two leaning pipe stanchions wrapped in slack chain
> loops, cooled slag heaped and crusted around the base with faint orange
> ember seams still glowing in the crust, a tipped metal pour ladle
> resting against the left post with a residue of molten glow inside, a
> few hanging chains with open hooks swinging from the hood lip, a
> hanging-chain curtain over a doorway breathing warm molten orange light
> from inside, and a small worn gear wheel hung crooked from the hood lip
> as a sign. Deep rust-brown and soot-black palette, molten orange light
> in the doorway and ember seams only. Nothing plumb, nothing square —
> every edge leans, sags or curves. Clean high-detail 3D render, soft
> specular scorched metal, dark moody lighting. NEGATIVE: no text, no
> watermark, no characters, no straight rectangular frame, no cast
> shadow, no ground plane. Photographed in a pitch-dark room, no
> backdrop, no floor, spotlights pick out the structure and nothing else
> receives any light.

> (forgeInterior, 16:9 backdrop) The inside of a one-room machine smithy,
> wide interior view: a low open hearth glowing molten orange at one
> side, a heavy anvil block with scattered tongs and a half-finished
> mechanism on it, a sagging slag-crusted loft shelf along one wall hung
> with hammers and ladles, coiled chains and gear wheels cluttering the
> floor, warm molten light pooling from the hearth over everything, the
> rest falling into deep rust-brown darkness, one pale gold indicator
> lamp. Lived-in, low, warm, one machine's whole life in one room. No
> right angles presenting: shelves sag, posts lean, chains curve. Clean
> high-detail 3D render. NEGATIVE: no characters, no text, no watermark,
> no doors, no windows with daylight.

### 2l. THE KILN VENT (kiln — new zone-C enemy, 2026-08-16) ✱ NEW

The Foundry's own machine (js/entities.js, kind `kiln`): a squat casting
pot plumbed into the floor that blows a standing column of furnace heat
straight up off its mouth on a told beat — the kingdom's lesson in heat
running on a rhythm and in how much of the quiet you dare spend, taught
before FURNACE CHOIR runs the greed test for keeps (registry §4). Atlas-
creature plates in the minion family style (small machine, reads smaller
than HZD-99); the engine-drawn fallback (`case 'kiln'` in Enemy.draw,
js/entities.js) is the placement reference:

- **rest** — a squat vertical crucible with a flared mouth, sitting in its
  own cooled slag skirt (never a square plinth), bronze mouth collar,
  three ceramic damper petals folded flat over the mouth, feed pipes
  arcing into the ground both sides, a dull ember light in the throat.
- **tell** — damper petals HINGED WIDE off the rim, the middle one lifted,
  throat white-hot (the amber wash is code; the POSE is the plate —
  silhouette must differ from rest per ART_BIBLE §3.3), body swelling.
- **spent** — petals hanging drooped past wide, throat dead dark, side
  grates fallen open showing hot amber slots: visibly empty, the punish
  window made readable across a room.

NEGATIVE for all: no legs, no horizontal drum (it must never read as the
breaker), no barrel or gun (nor the turret), no second character, no
text, no watermark; dark-room phrasing per the §1 warnings, subject only.

### 2m. THE SAGE'S STACKS + CARREL ✱ NEW (2026-08-16, kingdom 4 pass)

The Nine-Lives Sage — the Archivist orb — has its own place now: a depth
door at mid-D1 (GATE_ROOM D1, the A0/A0B booth pattern, style `carrel`)
into the reading den D1B, dug into the frozen card-index behind the
corridor. Two plates replace the procedural stand-ins at the same anchors,
both built from the ARCHIVES backdrop's own furniture (the mimic rule:
shelf stacks, card drawers, ledgers, hoarfrost) and nothing plumb or
square (NO RIGHT ANGLES):

1. **carrelFront** — the shelf-stacks standing in the corridor: two piles
   of frozen ledger slabs leaning TOWARD each other into an accidental
   crevice-arch (a fourth silhouette — not the kiosk's canopy, not the
   shrine's cable swag, not the quench hood's bell), every course a
   different length and lean, a frost sheet flowed over the taller pile,
   icicles off the lintel spines, a drift of spilled index cards frozen
   mid-slide at the base, the crevice doorway breathing pale glacial
   glyph-light (NOT lamp amber — Ratchet's; not CRT blue — the Oracle's;
   not molten orange — the Tinker's; this is the Archivist's own reading
   light, the #9fe8ff the sage itself glows), and a small hooded reading
   lamp hung crooked from one lintel spine as a sign. `drawSageCarrel` in
   js/game.js is the placement reference; same bottom anchor and ~236 px
   height as boothFront.
2. **carrelInterior** — a 16:9 backdrop for D1B: a one-room reading den —
   a wall of frozen card-index drawers with one drawer half-open and
   faintly glowing, a lectern with an open ledger and a pool of pale
   reading light over it, a sagging loft shelf stacked with ledger slabs
   along one wall, hoarfrost feathering every shadowed edge but pulled
   back around the lectern (the one floor in the kingdom the frost never
   took), the whole room in deep archive blue-dark with one violet accent
   (zone D's acc2). Quiet the way a library after closing is quiet. The
   depth door back out sits at gx 0.12. `ROOM_VISTA.D1B` is already
   pointed at `carrelInterior`; add the media.js entries in the same
   commit as the files.

**The prompts, verbatim — fire as-is:**

> (carrelFront) A small reading-den entrance built from salvaged archive
> shelving, seen straight on: two tall piles of thick frozen ledger slabs
> and data-cassettes stacked like books, leaning toward each other until
> they touch and form a narrow crevice doorway, every slab a different
> length and angle, a smooth sheet of ice flowed over the taller left
> pile, thin icicles hanging from the slabs that bridge the top, a drift
> of spilled index cards frozen mid-slide around the base, the crevice
> breathing a pale glacial blue-white light from inside with faint
> geometric glyphs drifting up in it, and a small hooded reading lamp
> hanging crooked from one protruding slab. Deep archive navy and
> blue-grey palette, pale ice-white light in the doorway only, one small
> violet indicator. Nothing plumb, nothing square — every slab leans,
> sags or overhangs. Clean high-detail 3D render, soft frosted specular,
> dark moody lighting. NEGATIVE: no text, no watermark, no characters, no
> straight rectangular frame, no cast shadow, no ground plane.
> Photographed in a pitch-dark room, no backdrop, no floor, spotlights
> pick out the structure and nothing else receives any light.

> (carrelInterior, 16:9 backdrop) The inside of a one-room frozen reading
> den, wide interior view: a wall of old card-index drawers furred with
> hoarfrost with one drawer half-open and glowing faintly, a leaning
> lectern holding an open oversized ledger under a pool of pale blue-white
> reading light, a sagging loft shelf stacked with thick ledger slabs
> along one wall, frost feathering every dark edge but melted back to
> clean floor in a circle around the lectern, the rest falling into deep
> archive navy darkness, one small violet status lamp. Hushed, cold,
> lived-in by something that reads forever. No right angles presenting:
> shelves sag, drawers sit crooked, ice rounds every corner. Clean
> high-detail 3D render. NEGATIVE: no characters, no text, no watermark,
> no doors, no windows with daylight.

### 2n. THE RIME COIL (rime — new zone-D enemy, 2026-08-16) ✱ NEW

The Frozen Archives' own machine (js/entities.js, kind `rime`): a waisted
condenser bobbin bolted into the stacks' floor that grows a frost ring to
a told edge and SNAPS everything inside the circle, grounded or airborne
alike — the kingdom's lesson that the cold closes as a RADIUS and jumping
is not an answer to a radius, distance is, taught before GLACIERE's
ABSOLUTE ZERO hush asks it for keeps ("be outside it when the silence
lands"). Atlas-creature plates in the minion family style (small machine,
reads smaller than HZD-99); the engine-drawn fallback (`case 'rime'` in
Enemy.draw, js/entities.js) is the placement reference:

- **rest** — a waisted vertical bobbin (two rounded lobes, pinched
  middle) standing in its own hoarfrost skirt (never a square plinth), a
  bronze cooling coil wrapped in three sagging turns around the waist,
  feed lines arcing into the ground both sides, three short frost
  needles laid low around the upper collar, a dull pale-ice pulse in the
  upper lobe.
- **tell** — the frost-needle crown EXTENDED and fanned upright off the
  collar, body lifted, core white-bright (the amber wash and the growing
  ring are code; the POSE is the plate — silhouette must differ from
  rest per ART_BIBLE §3.3).
- **dark** — crown needles snapped over and drooping, core dead dark,
  side frost-vents fallen open showing pale glowing slots: visibly
  empty, the punish window made readable across a room.

NEGATIVE for all: no legs, no horizontal drum (it must never read as the
breaker), no flared open mouth (nor the kiln), no barrel or gun (nor the
turret), no second character, no text, no watermark; dark-room phrasing
per the §1 warnings, subject only.

### 2o. THE NYMPH'S POD + HOLLOW ✱ NEW (2026-08-16, kingdom 5 pass)

Lumen — the Lost Nymph, the leaf-wrapped light — has her own place now: a
depth door at mid-E1 (GATE_ROOM E1, the A0/A0B booth pattern, style
`hollow`) into the den E1B, a burst cocoon-pod behind the Nest's tissue
columns. Two plates replace the procedural stand-ins at the same anchors,
both built from the VIRUS NEST backdrop's own furniture (the mimic rule:
tissue-of-cable columns, cocoon pods, infection veins) and nothing plumb
or square (NO RIGHT ANGLES):

1. **hollowFront** — the pod standing in the corridor: a burst teardrop
   cocoon woven of dead cable-strands, slung LOW between two cable-tissue
   columns that lean together (a fifth silhouette — not the kiosk's
   canopy, not the shrine's cable swag, not the quench hood's bell, not
   the stacks' crevice-arch: a HANGING POD), every strand course a
   different sag, an off-centre tear for a doorway with curled-back lips,
   the tear breathing LEAF-GREEN light (#7dff9a, zone E's acc2 — NOT lamp
   amber (Ratchet's), not CRT blue (the Oracle's), not molten orange (the
   Tinker's), not pale ice (the Archivist's): Lumen's own glow), the
   Nest's red/magenta infection veins pulsing on the columns' OUTER edges
   and running dead grey where they near the mouth — her light keeps this
   one pocket clean — a drift of dry shed leaf-scales at the base, and a
   lantern-bud (a closed leaf-flower glowing from inside) drooping off
   one column as a sign. `drawLumenHollow` in js/game.js is the placement
   reference; same bottom anchor and ~236 px height as boothFront.
2. **hollowInterior** — a 16:9 backdrop for E1B: a one-room den inside
   the cocoon — woven cable-tissue walls curving up like the inside of a
   basket, a nest of soft dry leaves in the middle under a pool of warm
   leaf-green light, small lantern-buds strung off the weave at different
   heights each glowing faintly, one sagging strand-hammock along a wall,
   the walls' infection veins visible but GREY and still wherever the
   green light reaches with one faint magenta pulse far up in the dark of
   the ceiling (the Nest is still out there), the whole room in deep
   violet-dark. Safe the way a blanket fort is safe: the only calm room
   in the kingdom, and the light is why. The depth door back out sits at
   gx 0.12. `ROOM_VISTA.E1B` is already pointed at `hollowInterior`; add
   the media.js entries in the same commit as the files.

**The prompts, verbatim — fire as-is:**

> (hollowFront) A small den entrance grown rather than built, seen
> straight on: a large burst teardrop-shaped cocoon pod woven from dead
> grey-violet cables and organic strands, slung low between two thick
> columns of cable-tissue that lean toward each other, every woven strand
> sagging a different amount, an off-centre vertical tear in the pod
> forming a narrow doorway with softly curled-back lips, the tear
> breathing a gentle leaf-green light from inside with tiny green motes
> drifting out, thin red and magenta veins pulsing faintly on the outer
> edges of the columns but fading to dead grey where they approach the
> glowing doorway, a drift of dry fallen leaves around the base, and a
> single closed flower-bud lantern glowing green from inside, drooping on
> a curved stem from one column. Deep violet and dark purple palette,
> soft leaf-green light in the doorway only. Nothing plumb, nothing
> square — every strand sags, leans or curls. Clean high-detail 3D
> render, soft organic specular, dark moody lighting. NEGATIVE: no text,
> no watermark, no characters, no straight rectangular frame, no cast
> shadow, no ground plane. Photographed in a pitch-dark room, no
> backdrop, no floor, spotlights pick out the structure and nothing else
> receives any light.

> (hollowInterior, 16:9 backdrop) The inside of a one-room den within a
> woven cocoon, wide interior view: walls of tightly woven dead cables
> and organic strands curving up and inward like the inside of a basket,
> a round nest of soft dry leaves on the floor under a pool of warm
> leaf-green light, several small closed flower-bud lanterns strung from
> the weave at different heights each glowing gentle green, a sagging
> strand-hammock along one wall, thin infection veins visible in the
> weave but dead grey and still wherever the green light reaches, one
> faint magenta pulse far up in the dark of the ceiling, everything else
> falling into deep violet darkness. Safe, warm, hidden — the only calm
> room in an infected place. No right angles presenting: every line of
> the room is a curve of the weave. Clean high-detail 3D render.
> NEGATIVE: no characters, no text, no watermark, no doors, no windows
> with daylight.

### 2aq. THE CUTTER'S SPLIT STONE + KERF ✱ NEW (2026-09-02, kingdom X pass)

Kingdom X — THE CRYSTAL CACHE — had no NPC at all, which is the one thing
every kingdom must have (CLAUDE.md, KINGDOMS ARE THE UNIT), and
`node tests/kingdom.cjs X` said so out loud. It has one now, and she is the
answer to "why is there a person at the bottom of the world".

**KERF, THE LAST CUTTER** (hero world: THE LAST TELCHINE). Her receivers were
stamped dead at the factory, so she has never heard a sound — which is the
only reason the Song never reached her and the only machine in the game who
was never switched off (`NPC_AWAKE` in js/game.js; the cell economy is closed
and exact, and she is outside it by construction rather than by exception).
The Deaf System quarried this seam and she cut what came out of it. A whole
purifier is the last thing left that can burn the Song out of anything, so
she SPLIT IT: one end laid where a clever machine would find it and forge it,
the other buried at the bottom of the world — and she sat down at the last
room before it and has not moved since. The Prowler is hers; so is the
Grounded Vault, because a lock made of live current is the lock a machine
that cannot be sung to would build.

Her place is **V1B, THE KERF** — a one-room cutting shop inside a split
boulder in the wall of V1, the Cache's antechamber (GATE_ROOM V1, the
A0/A0B booth pattern, style `kerf`, at 0.75). It is the sixth of the
booth/den family and it must not look like the other five.

Everything below is built from the CRYSTAL CACHE's own furniture (the mimic
rule: plum crystal-veined rock, cut faces, cut spoil, strung signal cable)
and nothing plumb or square (NO RIGHT ANGLES) — a cut in crystal follows the
crystal's cleavage, so the kerf wanders the whole way down.

1. **kerfFront** — the structure standing in V1: ONE BOULDER, CUT ONCE. A
   lumpy plum-rock boulder split top to bottom by a single wandering cut, the
   two halves settled apart by unequal amounts so the gap is a wedge that
   changes its mind, the split itself the doorway. A sixth silhouette — not
   the kiosk's canopy, not the shrine's cable swag, not the quench hood's
   bell, not the stacks' crevice-arch, not the pod's hanging teardrop: a
   CLOVEN STONE. Crystal veins wander across both faces and brighten toward
   the cut; shallow saw-score arcs mark the inner third of each face where
   the wire went through. The split breathes the PURIFIER'S OWN WHITE
   (#eaf6ff — NOT lamp amber (Ratchet's), not CRT blue (the Oracle's), not
   molten orange (the Tinker's), not pale ice (the Archivist's), not
   leaf-green (Lumen's): she is lit by the stuff she cuts, not by a lamp she
   lit), with crystal dust hanging in it. A signal line is strung from the
   left crown down to a peg in the floor, sagging in a real catenary — THE
   DOORBELL SHE CAN FEEL, because the Deaf System is wired by touch and light
   and she cannot hear anyone arrive. Her sign, where the others hang a lamp,
   a monitor, a gear, a reading hood and a lantern-bud: a slack cutting wire
   in a curved bow-frame. Cut spoil — small crystal chips — scattered at the
   foot. `drawKerfStone` in js/game.js is the placement reference; same
   bottom anchor and ~236 px height as boothFront.
2. **kerfInterior** — a 16:9 backdrop for V1B: the inside of the split
   boulder. A low rock chamber with a flat CUT wall at the back (the only
   flat thing in the room, and it is flat because she cut it), the seam's
   raw crystal breaking out of the rock above it, a heavy stone cutting jig
   on the floor with a chunk of crystal clamped in it, a bow-saw frame
   racked on the wall, tailings of crystal chips heaped in one corner,
   signal cables pegged across the ceiling at different sags, and the whole
   room lit ONLY by the crystal in the jig — a hard white pool falling off
   fast into plum darkness. Cold, dry, orderly, and very old: somebody has
   sat in this room for a very long time. The depth door back out sits at
   gx 0.12. `ROOM_VISTA.V1B` is already pointed at `kerfInterior`; add the
   media.js entries in the same commit as the files.
3. **KERF HERSELF ×3** — standing-NPC class (ART_BIBLE): a turnaround, a
   dialogue bust, and a work loop, the same three every other machine person
   has. `drawNPCBody`'s `case 'kerf'` in js/game.js is the placement
   reference and carries the read: LOW, WIDE and HEAVY — four short splayed
   legs, a broad settled shell, built to hold still against a cut rather
   than to travel. **The silhouette's whole job is the absence.** Every
   other body in the cast has ear-cowls, a dish, an antenna or a listening
   face; hers is a SMOOTH BLANK CROWN where the receivers would be, and one
   wide, dim, steady optic band that never darts. Crystal dust worked into
   every seam. Palette: cold grey-violet chassis, plum shadow, the white of
   the crystal she works as her only emissive.
   - **turnaround** (`kerf` row, six columns: right profile → left, plus
     back). ATLAS2 in js/atlas.js is a 6 × 7 sheet and **all seven rows are
     taken** — so this needs the npcs sheet grown to eight rows
     (tools/turnsheet.cjs SUBJECTS, tools/npccut.cjs ROWS, ATLAS2.rows and
     ATLAS2.sub together) or a sheet of her own. Until then she draws
     procedurally, which is why she is deliberately NOT in NPC_JOB /
     NPC_LOOP: a turntable angle with no turntable behind it is the
     declared-and-never-drawn failure ART_BIBLE §7 exists for. Wiring her
     into all four tables (NPC_JOB, NPC_LOOP, NPC_LOOP_CELLS, NPC_WORK) is
     the code session's one-commit job the day the sheet lands.
   - **bust** (`bustKerf`, 64 × 64, tools/npcbusts.cjs) — the blank crown and
     the optic band, three-quarter, lit from below by the work.
   - **work loop** (`kerfLoop`, `assets/characters/npc/kerf/work_loop.webp`,
     24 cells at 24 fps per §2aa) — THE CUT: a slow one-directional bow
     stroke with a pause at the far end, and the crystal in the jig
     answering it with light. A saw cut is a push and a wait; it is never a
     scrub, and it must not read as a loop played at speed.
4. **hum_kerf** (audio session, `assets/sfx/hum_kerf.ogg`) — her voice loop.
   The synth stand-in is live in js/audio.js (`case 'kerf'`): a lapidary
   wheel turning under a struck crystal that never quite stops ringing, and
   the one voice in the cast with no pitch movement at all — she cannot hear
   her own machine, so nothing in it was ever tuned. Drop the file at that
   path and `npcVoxTick` swaps the synth out mid-fade; add it to MEDIA_SRC
   and to tests/herofoley.cjs's KEYS in the same commit.
5. **her spoken lines** (audio session, `assets/vox/kerf0.ogg` … `kerf2.ogg`,
   the five `d_kerf` lines in js/i18n.js). Her CHASSIS is written and waiting
   but deliberately NOT in the table: `NPC_CHASSIS` shapes recorded takes and
   nothing else, so a row with no takes behind it shapes nothing and
   tests/voxmeas.cjs falls over fetching the file. Add this row to
   `NPC_CHASSIS` in js/audio.js in the same commit as the takes —

   ```js
   kerf: { ring: 17, mix: 0.28, lo: 130, hi: 3600, comb: 0.018, rate: 0.82 },
   ```

   — big, slow and coming out of a narrow old speaker. **Direction for the
   read:** flat. She has never heard a voice, her own included, so nothing in
   her delivery was ever corrected by hearing it back — no rise at the end of
   a question, no softening, a shade too loud throughout, and the pauses in
   the wrong places. Warm underneath, all the same: she is not cold, she is
   unmonitored.

**The prompts, verbatim — fire as-is:**

> (kerfFront) A doorway cut into a boulder, seen straight on: one large
> lumpy boulder of dark plum-purple rock shot through with pale crystal
> veins, split from top to bottom by a single wandering cut, the two halves
> settled apart by unequal amounts so the gap between them is an irregular
> wedge, widest at the ground where it forms a narrow doorway. Brilliant
> cold white light breathes out of the split with fine crystal dust hanging
> in it, and the crystal veins in both faces catch that light and brighten
> toward the cut. Shallow curved saw-score marks on the inner third of each
> cut face. A thin cable is strung taut from the top of the left half down
> to an iron peg in the ground on the right, sagging in a natural curve. A
> small curved bow-frame holding a slack cutting wire hangs from the left
> half like a shop sign. Chips and shards of pale crystal scattered around
> the base. Deep plum and violet rock, brilliant white light in the split
> only. Nothing plumb, nothing square — the cut wanders, the halves lean
> unequally, no straight edge anywhere. Clean high-detail 3D render, hard
> white key from inside the split, dark moody lighting. NEGATIVE: no text,
> no watermark, no characters, no straight rectangular frame, no cast
> shadow, no ground plane. Photographed in a pitch-dark room, no backdrop,
> no floor, spotlights pick out the structure and nothing else receives any
> light.

> (kerfInterior, 16:9 backdrop) The inside of a small workshop hollowed out
> of a split boulder deep underground, wide interior view: rough plum-purple
> rock walls curving in overhead, one flat cut wall at the back with raw
> pale crystal breaking out of the rock above it, a heavy low stone cutting
> jig on the floor with a chunk of white crystal clamped in it, a curved
> bow-saw frame racked on the wall, a heaped pile of pale crystal tailings
> in one corner, thin cables pegged across the ceiling sagging by different
> amounts, and the whole room lit only by the clamped crystal — a hard white
> pool on the floor falling off fast into plum darkness. Cold, dry, orderly
> and very old, as if somebody has sat here alone for a lifetime. No right
> angles presenting except the one cut wall: every other line is rock. Clean
> high-detail 3D render. NEGATIVE: no characters, no text, no watermark, no
> doors, no windows with daylight.

> (Kerf turnaround / bust / work loop) A squat, wide, heavy machine
> stonecutter standing on four short splayed legs, built to brace against a
> cut rather than to walk: a broad low grey-violet chassis dusted with pale
> crystal grit in every seam, and a SMOOTH BLANK DOME for a head with no
> ears, no antenna, no dish and no listening apparatus of any kind — only
> one wide, dim, steady horizontal optic band. She holds a small stone jig
> with a chunk of white crystal clamped in it against her chest, and a
> curved bow-frame with a fine cutting wire in her other arm. Cold
> grey-violet metal, plum shadow, and the white glow of the clamped crystal
> as the only light on her. Weathered, patient, very old. NEGATIVE: no text,
> no watermark, no ears, no antenna, no dish, no humanoid face.


### 2p. THE NEST SNARE (snare — new zone-E enemy, 2026-08-16) ✱ NEW

The Virus Nest's own machine (js/entities.js, kind `snare`): a thorned
polyp rooted where it grew that reaches a tendril out through its whole
tell, LATCHES anything inside the told radius and reels it into the
thorns — the kingdom's lesson that the Nest does not strike you, it
DRAWS YOU IN, and the failure is recoverable: run against the reel and
the overstretched line snaps. It is MOTHER-V's tendril-grab read ("break
line-of-pull by MOVING"), taught a kingdom before the guardian asks it
for keeps, and the first minion to glow with the infection's own red
(MIMIC_EL `vizrr`). Atlas-creature plates in the minion family style
(small machine-flesh hybrid, reads smaller than HZD-99); the engine-drawn
fallback (`case 'snare'` in Enemy.draw, js/entities.js) is the placement
reference:

- **rest** — a woven teardrop bulb of grey-violet cable-tissue rooted to
  the floor by four splayed holdfast tendrils (never a plinth), two dead
  cable-strands wrapped sagging around its belly, a ring of four short
  thorn hooks folded low around its crown, a dull red pulse deep in the
  bulb's heart — a slow heartbeat, the broadcast's own.
- **tell** — the thorn crown SPREAD wide open and the bulb leaning, one
  long tendril arced up and out of the maw with an open hook at its tip
  (the amber wash and the reach arc are code; the POSE is the plate —
  silhouette must differ from rest per ART_BIBLE §3.3), core burning
  bright red.
- **limp** — the tendril fallen and lying slack along the ground, thorn
  hooks drooped over the crown's rim, bulb sagged sideways off its
  rooting, core dead dark: visibly spent, the punish window made
  readable across a room.

NEGATIVE for all: no legs, no horizontal drum (it must never read as the
breaker), no flared metal crucible mouth (nor the kiln), no waisted
bobbin (nor the rime), no barrel or gun (nor the turret), no face, no
second character, no text, no watermark; dark-room phrasing per the §1
warnings, subject only.

### 1e. THE RUN PAIR RE-FIRE ✅ FIRED AND SHIPPED 2026-08-16 (art session)

**Done.** Jobs e53d354e (run_a) and f997ec67 (run_b). She hurries upright now —
torso vertical, head level, one leg reaching and one pushing off, cape
trailing — instead of lunging along the floor like a cat, which is what the
owner rejected. Both cells are in `assets/characters/hero/states.png` at cells
3 and 4, sources archived to `assets/source/hero/run_a.jpg` / `run_b.jpg`,
eye anchors re-measured and updated, `tests/run.cjs hero artbible` green.

**STILL PARKED IN CODE.** `heroState()` in js/entities.js is still substituting
the walk pair at 13 fps for the run — the two-line revert is the code session's
and the new cells do not reach the screen until it lands.

Three things this fire taught, all of them about COMPOSITION rather than pose:

1. **A strip reference makes a strip.** The first pair was fired with three
   cells of her own sheet attached as reference, to pin camera and scale. It
   pinned those perfectly and then also copied the LAYOUT: both results came
   back as three-panel strips with the figure cut by the panel borders. The
   fix is to say the composition out loud and first — "ONE SINGLE FIGURE,
   alone, centred, entire body inside the frame, not a sheet, not a strip, not
   split into panels" — before any word about the character.
2. **Even then it may hand you two.** The second run_b came back as two
   figures side by side. That is recoverable and worth recovering: they share
   one camera, one light and one scale, so splitting them yields a genuinely
   matched pair. `tools/herocell.cjs` and the split are in this commit's
   scratch work; the two shipped cells are one from each fire.
3. **The strides must actually differ.** The two figures in a single plate
   looked like a pair and were nearly the same stride — §3.3 would have called
   that one drawing twice. The shipped pair is one figure from each fire, with
   opposite legs forward.

Wiring, for whoever does it: `node tools/herocell.cjs <sheet> <out>
run_a=<a>,ground run_b=<b>,air` replaces cells in place without rebuilding the
sheet — which matters, because `herostates.cjs` re-derives the global scale
from whatever directory it is given and would move the other twenty cells.

---

### 1e (original brief, kept for the record) — the owner rejected v1

The fired `run_a`/`run_b` cells came back as a LOW FELINE LUNGE — body
horizontal, paws forward like a sprinting cat. The owner's exact words
(2026-08-15): *"Hero is moving like a cat instead of running like a cute
robot."* Those two cells are PARKED — `heroState()` in js/entities.js
substitutes the walk pair at 13 fps with a mechanical lean+bounce
(drawRoboPlate) until the re-fire lands. Wiring is a two-line revert in
`heroState()` once the new cells pass review.

The brief, per cell (canon element `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`
in the prompt, identity line + standing negatives as always):

- **run_a**: UPRIGHT hurrying jog, torso vertical with a slight forward
  lean, front leg reaching, back leg pushing off — a wind-up-toy hurry, not
  an animal sprint. Side view facing right.
- **run_b**: the opposite stride — other leg forward, arms swapped — same
  upright carriage, same lean. Side view facing right.

Hard requirements learned from v1: NO ground streaks, NO motion-blur smears,
NO baked cast shadow or floor patch under her (v1 shipped with gray slab
remnants in 8 cells — `tools/cleanstates.cjs` had to scrub them; the
generation warnings in the STATUS LEDGER apply: dark-room phrasing beats
"pure black background", never white-key her, bright and even exposure).
After keying: paste into `assets/characters/hero/states.png` cells 3 and 4
(HERO_CELL run_a/run_b), archive the fired originals in
`assets/source/hero/`, re-run `tools/heroeyes.cjs` for the two cells' eye
rects, then `node tools/lowres.cjs && node build.cjs` and
`node tests/run.cjs hero artbible`.

### 1a. The turnaround — 8 yaw angles, one prompt each  ✅ DONE (both variants)
`hzd_yaw0 … hzd_yaw7`: 0° (facing screen-right), 45°, 90° (facing camera),
135°, 180° (facing screen-left), 225°, **270° (directly away — the back the
gate walk needs)**, 315°. Standing neutral, feet on the bottom ground line,
blade on her back, scarf hanging. Assemble with `tools/turnsheet.cjs` exactly
as the NPC sheet was.

### 1b. The action plates — one per statesheet cell that needs a body
From `assets/source/ref/hzd99_states.png` (the checklist): run contact + run
passing · rise · apex · fall · double-jump tuck (mid-rotation) · land squash ·
dash lunge · skid lean-back · wall cling (side-on against a vertical) · claw
swing 1 / 2 / cross-finisher (arm thrown, ONE-PIECE limb) · charge crouch
(braced, glowing) · burst release · hurt recoil · heal kneel · the Song (head
up, visor bright, mouth open) · low-health slump · back-walk contact +
back-walk passing (for the gates).

**Wiring when they land:** her body switches to the plates behind the same
yaw/cross-fade renderer the bosses use (`drawAtlas` grammar, new sheet — NOT
roster row 0, which is retired); scarf, blade glow, jets, charge aura and claw
arcs stay procedural overlays. The gate walk uses yaw 270° + the two back-walk
plates on the wolves' stride counter. `tests/hero.cjs` gains: every named
state's plate exists, and no state silhouette matches idle above the §3.3 IoU
line. Keep the procedural body as the loading fallback only.

---

## 1b. THE SWORD ARC (owner's design, 2026-08-14) — briefs pending

The weapon is a PURIFIER WHITE CRYSTAL shaped like a sword (owner's final
form): translucent faceted white crystal blade, dark-steel hilt, gold pommel
ring that is a visible CONNECTOR. It is the instrument that DISINFECTS the
sages when fought — the purification fork and the weapon are the same object,
which is the story doing its own mechanics.

The first NPC GIVES it to her (a short Higgsfield VIDEO of the handover
plays). The OTHER HALF is buried somewhere secret late-game; the two pommel
connectors LOCK into the double-ended purifier crystal, which opens a NEW
SKILL TREE ending in the boomerang throw (attack = throw the spinning crystal,
it returns). With the sword: three authored slash light-sheets (horizontal,
diagonal, directional up / air-down) and Lost Crown-style combos.

Full crystal art set fired 2026-08-14: single alone, reunited alone, held
(guard + horizontal slash), double held (staff guard + spin), thrown (weapon
spinning boomerang + her follow-through). The earlier green-blade sword_full
plate is superseded by the crystal set.
Tasks #79/#80/#81 carry the wiring; the video brief and slash-sheet briefs go
here when written.

### 1b-i. THE SLASH LIGHT-SHEETS ✱ FIRE ON REBIND — the single crystal's patterns

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. `slash_h/d/u/dn` were keyed and never drawn — her blows carry their own FX strips (`swing*Fx`); the four sheets and keys were deleted. `slashFx` (the rake sheet) stays.
Four plates, 1:1, additive-light style (painted as pure light on black, drawn
with 'lighter' like the RAKE sheet — brightness IS the alpha). Each is the ARC
the crystal leaves, alone, no character: a ribbon of pure white light with a
crystalline faceted edge and a white-hot leading rim, motes shedding off the
trailing edge.
  slash_h   a wide flat HORIZONTAL crescent, swept left, thickest mid-stroke
  slash_d   a DIAGONAL crescent rising left-to-right at ~40°
  slash_u   a vertical crescent bursting UPWARD, widest overhead
  slash_dn  a downward-driving crescent with impact splash at its foot (the
            air-down pogo slash)
NEGATIVE for all: no character, no sword visible, no green, no text, no
watermark, no cartoon outline. These become the sword-mode replacements for
the RAKE arcs; combos re-tint the same four (task #81).

### 1b-ii. REGRIPS + RESCALE ✱ FIRE ON REBIND
  held_guard, double_guard  regenerate with: "her paw WRAPPED AROUND the hilt,
    fingers closed over it, the hilt visibly INSIDE the grip" — the first pass
    overlapped paw and hilt without gripping.
  thrown  regenerate with: "the weapon LARGE in frame, the same apparent size
    as when held — a two-ended crystal the length of her whole body, spinning"
    — the owner caught the thrown plate reading smaller than the held one.
    (In-engine the scale is set by the renderer, so gameplay never inherits
    the plate's size; the archive still must not lie about it.)

### 1b-iii. THE TWO-HAND TECHNIQUE  ✅ DONE (2026-08-15, canon + crystal elements)
Four plates, fired against the canon element so the dancing cat is the same cat
as everywhere else. Archived to `assets/source/crystal/`, contact sheet at
`assets/source/_sheets/crystal_twin.jpg`.
  twin_guard   both halves up, one high one low, the ready stance of the
               six-second twin window
  swirl_wind   up onto one toe, the turn beginning, scarf already carrying it
  swirl_peak   mid-dance, both blades out, the ring half-drawn
  swirl_fx     the arc ALONE, no character: a five-petal crystalline flower of
               white light — additive, black ground, brightness IS the alpha
The in-game ring is procedural and drawn from `swirl_fx`'s shape (a five-petal
rose curve, squashed to the ground plane); the three character plates are the
reference the pose was animated against, not sheets the engine loads. The move
itself — every number and why — is `docs/combat/HERO_SWIRL.md`, measured by
`tests/twin.cjs`.

### 1c. THE BACK JET ✱ FIRE ON REBIND — the double jump is hardware now

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** `jetpack_fire` is retired (never drawn; the plume is code) and was deleted — NEVER FIRE it. The `jetpack` gear plate stays live (gear card, MOD_ART).
The double jump is a BACK JET THRUST (owner's call; the pirouette is retired —
wired procedurally already, the plume is additive light per §0.0). Two gear
plates, same treatment as the thrust boots:
  jetpack        the pack alone as equipment: a compact dark-steel back unit
                 with twin ribbed pressure bottles, one down-angled nozzle,
                 cyan light seams, worn edges — bolted-on, not born-with
  jetpack_fire   the same pack at FULL BURN, a hard cyan-white plume with
                 shock diamonds blasting down-behind
...and one character plate: her mid double-jump from the side, body stretched
along the thrust, tipped back, the pack firing. Reference mandatory.

### 1d. THE HANDOVER FILM ✱ FIRE ON REBIND (generate_video)
Short clip for task #79: the first machine-folk trader holds out the single
purifier crystal sword in both hands; the small robot cat takes it; the
crystal flares white as her paw closes on it. Style matched to the intro
films; her identity from the reference plate; end on the white flare (cuts to
gameplay). ~6-8s.

**CANONICAL CHEST, settled:** the owner spotted two chest treatments across the
sheets — brushed-STEEL plate with the dark vent grille vs an all-white belly.
The STEEL PLATE + GRILLE (the reference's own chest) is canonical; the unarmed
front half-turn was regenerated to match, and every future brief must name it.

## 2. TERRAIN DEPTH — the front layer (task #76)

**Why:** the play plane is flat next to the backdrop. The brief came with a
Silksong reference: the ledge tops carry a crust, the SIDES and undersides carry
real material, roots and teeth hang off every lip, and foreground growth rises
from the bottom of the screen past the platform line — so the layer the player
is standing on has depth of its own, not just the sky behind it.

The procedural half is done (the bite, the lip, the hang — see `drawTiles`).
These are the authored materials that replace the flat rock on the vertical
faces.

**Model:** `nano_banana_pro` · **aspect:** `16:9` · no reference needed

### 2a-2f. `edge_<zone>` — one per kingdom, horizontally tileable

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. `drawDepthPlane` only ever draws the `fore` plane; `edge_a`/`edge_c` were deleted unused and no other zone gets one.

Substitute the kingdom line into the template:

| key | kingdom | material line |
|---|---|---|
| `edgeA` | Scrap Meadows | rusted scrap plate and packed grey dirt, wire-grass roots trailing out of it, verdigris staining |
| `edgeB` | Data Conduits | dark polymer and cable bundles, loose fibre-optic strands hanging like roots, faint blue light inside the breaks |
| `edgeC` | Foundry | scorched slag and cracked firebrick, cooled drip-formations hanging, orange heat still in the deepest cracks |
| `edgeD` | Archives | frost-shot pale stone with ice growing along the underside in ragged columns |
| `edgeE` | the Deep | dark mineral crusted with fleshy growth, thin violet-lit tendrils hanging |
| `edgeX` | Prism | fractured rose crystal, broken shards hanging point-down, dispersion along every edge |

> A HORIZONTAL STRIP OF BROKEN GROUND, seen straight on from the side, filling
> the full width of the frame. The TOP THIRD is the walking surface, cut off
> flat. Below it the strip is a torn cross-section of <MATERIAL LINE>, and the
> BOTTOM EDGE IS RAGGED — an irregular fringe of hanging roots, teeth and broken
> pieces of differing lengths dropping off the underside, some long, some short,
> never a straight line.
>
> The LEFT AND RIGHT EDGES of the strip must be identical so the strip tiles
> seamlessly when repeated horizontally.
>
> STYLE: high-detail three-dimensional render with real volume and depth, lit
> from the upper left so the top lip catches light and the underside falls into
> shadow.
>
> Pure black background above and below the strip, no scenery, no characters.
>
> NEGATIVE: no straight bottom edge, no floating pieces, no text, no watermark,
> no flat 2D drawing, no cartoon outline, no grass lawn, no tiling seam.

### 2g-2l. `fore_<zone>` — the foreground occluders

> **2026-10-09 (cleanup):** only `fore_a` and `fore_c` are wired. `fore_b/d/e/x` were fired 2026-08-18, never given a key, and deleted unseen-in-game (floating-island and outline shapes that do not sit on her walk line); zones B/D/E/X draw no near plane. Do not re-fire unless the owner asks.

> A SINGLE TALL FOREGROUND ELEMENT for a side-scrolling game, rising from the
> BOTTOM of the frame to the TOP, seen straight on and very close to camera:
> <FOREGROUND SUBJECT>. It is a silhouette-first shape — read as a dark mass
> with only its edges catching light, because it will be drawn in front of the
> play area and must never compete with what is behind it.
>
> Foreground subjects: **A** a leaning tower of stacked scrap chassis with cable
> ivy · **B** a bundle of vertical conduit pipes with junction boxes · **C** a
> soot-black chimney stack with iron banding · **D** a column of layered ice over
> a frozen ladder · **E** a fleshy stalk crusted with pods · **X** a cluster of
> crystal columns.
>
> STYLE: high-detail three-dimensional render, very dark, rim light only.
> Pure black background, subject only, no ground plane, no cast shadow.
>
> NEGATIVE: no bright interior detail, no text, no watermark, no characters,
> no flat 2D drawing.

**Wiring when they land:** `edge_<zone>` replaces the flat rock sample on the
vertical faces in `drawTiles`; `fore_<zone>` becomes a parallax layer drawn
AFTER the player at ~1.15 travel, two or three per room, placed off the room's
own hash so they never land on a doorway.

### 2q. THE PACK'S RUN PAIRS ×4 ✱ FIRE ON REBIND (code session, 2026-08-16)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. Superseded by the filmed strides of §2cc (`wolfRun6` / `cheetahRun6`); the run pairs and walk pairs were deleted from the game.

The gait now SPLITS AT SPEED (js/wolves.js): above 95 px/s a wolf or cheetah
is running — longer stride, suspension beat, back flexion — with the motion
timing taken from the measured CC0 reference (docs/MOVEMENT_SOURCES.md §2:
ScratchIO's wolf, 6-frame run vs 8-frame walk). The transforms carry the run
today over the WALK plates; what is missing is the two run poses themselves.

Four plates, keys `wolfRunA` / `wolfRunB` / `cheetahRunA` / `cheetahRunB`
(js/wolves.js already resolves these and falls back to the walk pair until
they land — add the media.js entries in the wiring commit):

- **runA — REACH**: full extension. Forelegs stretched far forward, hind
  legs driving off behind, back long and slightly hollowed, head level with
  the spine. The wolf bounds; the cheetah's reach is longer and lower.
- **runB — GATHER**: the airborne fold. All four paws off the ground and
  gathered under the body, back FLEXED into an arch, head driven forward.
  This is the suspension frame — the one the walk pair cannot fake.

Same animal, same palette, same fixed key light and same scale as the wired
walk pairs (`wolfWalkA` … `cheetahWalkB` are the references — fire AGAINST
them, identity-lock style, one per animal then the second against the
first). Side view facing LEFT like every plate in js/wolves.js. NEGATIVE:
no ground, no dust, no motion blur, no background, subject only — the
engine draws the ground and the speed.

### §1e ADDENDUM — THE RUN PAIR REFUSED (owner, 2026-08-16, in play)

The re-fired run_a/run_b are REFUSED on three counts, in the owner's words:
"my character is hopping in one leg and backward" and "I specifically
instructed you to keep the short legs in the game but you now changed it to
the long version." The cells are re-parked (the run is the walk pair,
hurried, which he approved) until a re-fire that satisfies ALL of:
1. **SHORT LEGS** — the in-game proportions he explicitly kept, NOT the
   model sheet's longer legs. Fire against walk_a as the proportion AND
   identity reference; the model render is only the face/material canon.
2. **THE HOUSE FACING** — same facing as walk_a/dash/claw in
   assets/characters/hero/states.png. Compare against those cells before
   keying; a run that reads backward in motion is an automatic refuse.
3. **TWO DISTINCT STRIDES** — run_a and run_b must differ in BOTH legs and
   the arm swing (reach vs gather), or the cycle reads as hopping on one
   leg. Overlay the two frames before shipping: if the silhouettes match
   anywhere below the waist, re-fire.
4. **NO pedestal, NO ground pool, NO baked shadow** — the idle cell shipped
   standing on a figurine display base and it took three passes to cut out.
   Negatives on every ground-touching plate: no base, no plinth, no ground
   glow, no floor shadow.

### §1e v3 — RE-FIRED TO ALL FOUR CONSTRAINTS (art session, 2026-08-16)

Jobs 7471abbd (`run_a`, the step) and 9bca5a37 (`run_b`, the airborne tuck),
both matted, both placed with `tools/herocell.cjs`. Sources in
`assets/source/hero/run_a.jpg` / `run_b.jpg`. Eye anchors re-measured —
the detector is confident on both.

**Against the owner's four constraints, measured rather than claimed:**
1. **SHORT LEGS** — fired against `walk_a` as the proportion authority, and
   the thing that actually worked was constraining the STRIDE GEOMETRICALLY
   instead of asking for short legs: *"the horizontal gap between her two
   feet is no wider than her own body is wide."* A stumpy-legged body cannot
   take a long stride, so pinning the stride pins the legs. Two earlier
   attempts asked for "short legs" in prose and got a lean sprinter both
   times — the model's prior for "running character" is athletic and it wins
   every argument made in adjectives.
2. **HOUSE FACING** — three-quarter FRONT, both eye-lights and both ears
   visible, body angled RIGHT, cape trailing LEFT, leading foot ahead of the
   nose-line. This is what the refused pair got wrong: it faced right while
   its stride reached left, which is precisely the "backward" the owner saw.
   Checked against `walk_a`, `dash` and `claw_1` before keying.
3. **TWO DISTINCT STRIDES** — the owner asked for the two frames to be
   overlaid. They were, by a scratch tool that normalises both to one height
   and bottom-aligns them: **silhouette IoU 0.40 whole-body, 0.53 below the
   waist**, against the §3.3 line of 0.86. The legs genuinely differ.
4. **NO pedestal, ground pool or baked shadow** — flat black field, nothing
   under her, matted rather than keyed.

**A fifth thing, unasked but worth having:** `tools/armbal.cjs` puts the new
cells at **run_a 0.926 and run_b 0.552**, where the walk cells they replace
measure 0.751 and 0.541. So the two-arm check gets safer when the run is
unparked, not more dangerous — which is what the earlier flake note predicted.

`run_b` took one extra fire. The first tuck leaned BACK, and given constraint
2 makes a backward read an automatic refuse, a plate that merely might read
that way is not worth shipping. Re-fired with the lean stated as the most
important thing in the picture — head and chest leading, out ahead of the
hips — and the arm balance doubled as a side effect.

**STILL PARKED IN CODE**, and that is correct until the owner has looked:
`heroState()` still substitutes the walk pair. The two-line revert is the
code session's, and it should follow the owner's word on these cells, not
precede it.

### 2q. BEAST GAIT REPAIR ×8 (expanded 2026-08-16 — the owner saw the seams)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER FIRE. Superseded by §2cc (filmed 8-cell walks and 6-cell runs); the `wolf_walka/b`, `wolf_runa/b`, `cheetah_walka/b`, `cheetah_runa/b` plates were deleted.

Owner, watching the pack: "wolf walking with only one leg while sliding the
rest." Measured against the plates, he is exactly right, twice over:

- **wolf.png / wolf_walka.png / wolf_walkb.png are nearly one drawing** —
  the only difference between the walk pair is ONE front leg. A two-frame
  cycle where one limb moves reads as one leg pumping while the body glides.
  RE-FIRE the wolf walk pair: walkA = diagonal pair forward (left fore +
  right hind reaching, the other two planted and pushing), walkB = the
  mirror diagonal. ALL FOUR legs must differ between the frames — overlay
  them before keying, and if any leg matches, re-fire. Same wolf, same
  palette, fire against wolf.png as the identity.
- **cheetah_walka/walkb are DIFFERENT MACHINES from cheetah.png** — the
  rest plate is a gold/tan unit, walkA is a white skeletal one, walkB is
  silver with orange seams: the walking cheetah shape-shifts every half
  step. THE IDENTITY LOCK exists for exactly this (§2d's five-bats lesson).
  RE-FIRE both walk cells against cheetah.png as the one identity, with the
  same all-four-legs rule as the wolf.
- The RUN PAIRS (wolfRunA/B, cheetahRunA/B) stay as briefed above — reach
  and gather, fired against the REPAIRED walk pairs once those land.

Keys and fallbacks are already wired in js/wolves.js; media.js entries for
the run keys land with the plates.

### §1 ADDENDUM — THE PAIRED PAW RULE (owner, 2026-08-16)

Owner, reading the state cells side by side: "why different paw situations
showing here? each pose needs to show with and without the claw." He is
looking at a real inconsistency: the cells were fired across different
batches with no rule about claw state, so some poses carry the claws out
and some do not, arbitrarily — the paw state flickers as she changes state.

THE RULE, from here on: **every pose in the state sheet exists as a PAIR —
one cell with the claws out, one without — and the two cells of a pair are
IDENTICAL except for the claws.** Fire the clawless cell first, then the
clawed one against it as reference (same pose, same light, same frame), the
way the 8-yaw sheet already pairs hzd_8yaw with hzd_8yaw_bare. Any state
where the pair differs in anything but the claws is a refuse.

Wiring note (code session): heroState will select armed/unarmed by the
weapon state once the bare sheet lands — the same switch the back-walk
already makes between backwalk_* and bare_bwalk_*.

### §2g ADDENDUM — THE INTERIOR SCALE CONTRACT (owner, 2026-08-16)

Owner, in the den: "use logic when you create a background! ... the
background was supposed to be a representation of the room in a size
proportionate to the hero and npc" and "the table in the background is
bigger than the npc." He is right and no code zoom can fix it — the
denInterior painting is composed at photographic wide-angle, so its
workbench and the spools on it tower over a character standing in the room.

**THE SCALE CONTRACT, binding EVERY interior plate from now on (den re-fire,
oracle/forge/carrel/hollow interiors, and any future room):** compose the
room around an implied standing character on the floor line —
- the floor is the bottom eighth of the frame, the ceiling is the top edge;
- a standing adult machine-person on that floor reaches ~40% of frame
  height (state this in the prompt as an invisible scale reference);
- a workbench or table top meets that figure's waist (~20-22% of frame
  height off the floor line), a stool seat their knee, a shelf their head;
- NO prop on any surface larger than that figure's head — no barrel-sized
  spools, no oversized tools;
- NEGATIVE: no people, no characters (the reference figure is scale only,
  never drawn).

RE-FIRE denInterior against this contract (it replaces the wired plate at
the same path, assets/backgrounds/den_interior.jpg). The §2h/§2m/§2o
interior briefs inherit this contract without re-stating it.

**REPORTED AGAIN 2026-08-24, AND THE CODE SIDE IS NOW EXHAUSTED.** The owner,
in the den: "a huge image of a workshop that is not proportionate to the
actual characters and the actual table in the terrain. These items are smaller
than the background... as if I'm looking at a framed image instead of an
actual background of the actual shop with the actual portions of the items in
it." Same fault, same room, eight days on. **This contract has never been
fired.** The plate on disk is still the original wide-angle one.

Measured this time rather than argued, so the re-fire has a number to hit: the
play plane runs at about **70 pixels to the metre** (a 32px tile, a 36px
character), and the den painting runs at about **180** — its camera stands at
eye level inside the room, so a person in it fills most of the frame. It is
roughly **2.5x overscale by composition**. No fit value can correct that, and
the attempt is now on record twice: INTERIOR_FIT was raised 0.62 -> 0.88 on
2026-08-23 to fill the empty upper frame and it made every part of the report
worse, exactly as the note in js/game.js said it would. It is back at 0.62 and
carries a warning.

Everything else in that report WAS code and is fixed (2026-08-24): the plate
is graded up (it was authored dark and desaturated), the surround is sampled
from the plate instead of filled with black so it stops reading as a framed
picture, and bgPlanePass — the §9.1 aerial-perspective law, which was stripping
94% of the background's chroma — now scales with actual distance, because the
wall of a shed is a metre away and not a horizon. What is LEFT of the report
after all of that is the proportion, and only the re-fire can move it.

**FIRE THIS FIRST of the interior briefs.** It is the room the player meets in
the first ten minutes, it is the kingdom's only NPC interior, and it has been
reported twice.

### 2r. THE FORGE TABLE ×1 ✱ FIRE ON REBIND (owner's design, 2026-08-16)

The owner's order in the den: the workbench from the denInterior painting
becomes an OBJECT — same shape, same size — standing in front of Ratchet,
because "this is where the NPC will start working on the sword, from the
crystal." The stand-in ships already: the lamplit bench region of the den
painting (x 0.520-0.970, y 0.435-0.895 — the bench silhouette with its
backboard, top, drawer and legs), cropped, every cut edge feathered and the
wall corner above its left surface faded out diagonally, stood on the floor
at his right hand (js/game.js workTablePlate + the drawStatics tail). Fire
the real object plate
AGAINST that crop as reference: the same heavy timber bench, same tools and
spools, matted subject-only on transparency, lit by the same overhead lamp
warmth, no background wall, no floor, no right angles presenting (the
timber sags and leans). Key `forgeTable`, and the wiring swap is one line
where the crop draws today.

### 3n. THE MEMORY FILM ×1 ✱ FIRE ON REBIND (generate_video — owner's design, 2026-08-16)

The owner's story order, beat for beat. When the hero puts Ratchet's cell
back in, he tells what happened to the city — as a FILM, played through the
purify-cut player the moment the wake gift closes. The wiring is live: the
clip lands as `assets/video/ratchet_memory.mp4` and registers itself
(PURIFY_VID.memory, guarded on the build manifest — until the file exists
the wake skips straight to the lessons, nothing waits on black).

The film, in the owner's words, structured:

1. **The city, the day it began.** The broadcast takes the machines —
   show it as the neighbours going quiet and turning, not as violence.
2. **The necklace.** Close on Ratchet: a small crystal pendant at his
   chest, shining WHITE.
3. **The infection reaches him.** His eye-lights flicker RED — the song
   is taking him like everyone else.
4. **The crystal answers.** He closes his eyes; the pendant's shine
   swells; when the eyes open they are BLUE again. The infection is
   prevented — the crystal did it.
5. **The sane move.** Knowing red comes for everyone who stays powered,
   he opens his own chest and takes out his own battery — writes the note,
   sets it on his chest plate, and goes dark in his chair to wait for
   someone worth waking for.

Continuity locks: the pendant crystal is THE crystal family (same cut and
light as the chest crystal / sword shard canon); the den is HIS den
(denInterior is the set); resting pose ends exactly where
ratchet_resting.png begins, so the film's last frame hands off to the body
she actually finds. Eye colour grammar is canon now: red = infected,
blue = himself, and nothing else in the film may use those two colours for
anything eye-like. In-game, the same story is told again in five spoken
fragments (sl_rfrag1-5, one per guardian fork answered) — the film is the
whole; the fragments are the shards, and they must not contradict it.

### 2s. TERRAIN DEPTH PLATES — FIRST FOUR FIRED (art session, 2026-08-18)

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** The `edge_` half of this was never drawn and is deleted; only `fore_a` / `fore_c` remain wired. See §2a-2f / §2g-2l.

**The owner asked what terrain in a futuristic kingdom should look like, and
for it in two depths.** This is task #76 / §2's `edge_` + `fore_` layers, and
it is the fix for the finding that closed the last round: the floor reads as a
bar because it is nearly the same VALUE as the room behind it, and no amount of
procedural shape work repairs that. Authored depth planes do.

**Fired** (jobs 9ecae8f1, d113839b, 29fe7e04, 800f2953), sources archived in
`assets/source/terrain/`:

- `edge_A` / `fore_A` — Scrap Meadows. **Both good, and the pair works.**
- `edge_C` / `fore_C` — The Foundry. fore_C is good; **edge_C needs a re-fire**,
  see below.

**The design, for the next zone's brief.** A futuristic kingdom's ground should
not read as rock or as floor — it reads as A CITY THAT FELL OVER AND HAS BEEN
WALKED ON FOR A CENTURY. Strata of collapsed infrastructure: buckled hull
plating, a burst conduit bundle re-fused into the mass, a service rail swallowed
by pressed earth. Neon survives only in the cracks — light that LEAKS rather
than light that illuminates. That last clause is what keeps §9.4's chroma budget
intact: the saturation is sparse and small, so the cast still owns the frame.

**Two planes, because one plate cannot do both jobs:**

| plane | value | detail | job |
|---|---|---|---|
| `edge_` mid | 35–60% | full material, lit crest, broken skirt | the band she stands on |
| `fore_` near | near-black | almost none — outline only | crosses in FRONT of her |

The fore plate is the counter-intuitive one and the brief has to say it
outright: **a foreground occluder works by SHAPE, not by texture.** Ask for
detail and the model returns a midground.

**edge_C must be re-fired.** It filled the frame instead of sitting as a band
with black above it, so it carries a hard straight top edge — the exact defect
the whole grammar exists to prevent. The band-in-the-lower-half instruction
needs to be the loudest line in the prompt, the same promotion that fixed the
cropped guardians.

**Two of the four came back on a WHITE field despite the prompt naming black.**
Budget for it: the keyer must detect the field rather than assume it. That cost
a compositing pass that showed white sheets and read as broken art.

**Not wired.** `tools/depthdemo.cjs` composites them for review. Wiring is a
render-order change in the code session's hands: `edge_` draws after the
backdrop and before the cast, `fore_` draws after the cast.

### 2s ADDENDUM — RE-FIRED, KEYED AND WIRED (art session, 2026-08-18)

The owner's correction, and it is a fair one: *"why do you keep telling me the
problems that you can actually fix without telling me"*. Everything the previous
entry listed as outstanding is done.

- **edge_C re-fired** (job edfde8f9). The fix was promoting the composition to
  the FIRST line of the prompt — "the picture is mostly EMPTY BLACK, a narrow
  band along the bottom third, the ground must NOT fill the frame". Stated last,
  it was ignored; stated first, it came back correct. Same promotion that fixed
  the cropped guardians.
- **All four keyed** to `assets/backgrounds/{edge,fore}_{a,c}.png` via the new
  `tools/terrainkey.cjs`, which DETECTS the field rather than assuming it — two
  of the five plates came back on white despite the brief naming black.
- **Wired.** `drawDepthPlane()` in game.js, `edge` after the background pass and
  `fore` after the cast, both anchored to the room's floor row and parallaxed
  (0.82 behind, 1.16 in front) so they separate as she moves.

**The one number that mattered was the anchor.** Anchoring to the bottom of the
VIEWPORT put the crest wherever the camera happened to be, so she stood below
her own ground; and offsetting the band downward buried the whole plate under
the tile layer, leaving a sliver of glow that looked like a bug in the art. The
plate is a band whose lower part meets the floor and whose upper part is the
wreck standing behind it, so most of it belongs ABOVE the walk line.

**Zones B, D, E and X still have no pair** — they draw nothing and fall back
exactly as before, which is the same guard every other plate takes.

### 1f. THE DRAWN PASS — every character re-rendered as an ILLUSTRATION ✱ NEW, FIRE ON REBIND (owner, 2026-08-18)

**The owner's words:** *"can you generate from the three d model of the game's
hero, NPC, enemies, boss, a drawing character just like Hornet and Silksong? The
artwork looks like a drawing instead of pure three d."*

This is a STYLE pass over the whole cast, not new characters. Every plate the
game already ships was generated as a 3D render, and a 3D render put next to a
hand-painted backdrop reads as a model standing in a painting. Silksong's cast
is the reference because it solves exactly this: the characters are drawn —
inked contour, few flat value steps, painted texture inside the line — and they
sit INSIDE their world instead of on top of it.

**THE SOURCE IS THE EXISTING PLATE.** Every firing in this section is
image-to-image from the sheet already on disk, never text-to-image from
scratch. The identity lock in §1 is not reopened by this brief: same silhouette,
same proportions, same palette, same costume, same number of arms. If a
regenerated head is a different head, the plate is refused — the owner reviews
every result and that is the first thing to check.

**THE STYLE, stated as the loudest line in every prompt:**

> Hand-drawn 2D game-art illustration. A clean dark ink contour around the whole
> figure and around each major form inside it. Interior shading in three or four
> FLAT value steps, not a smooth gradient. Visible painted texture — dry brush,
> gouache grain — inside the flats. One warm rim light along a single edge.
> Matte, absorbent surfaces; NO photoreal specular highlights, NO subsurface
> glow, NO rendered metal reflections. It must read as a drawing, not as a
> render.

**AND WHAT MUST NOT CHANGE, stated second:**

> Keep the pose, the framing, the scale within the frame, the exact silhouette
> and the exact colours of the source image. Restyle only.

**THE GEOMETRY IS A CONTRACT, and this is the part that breaks the build if it
is missed.** Three families of sheet, three different rules:

| family | sheet | rule |
|---|---|---|
| the protagonist | the 11×8 turnaround atlas | the CELL GRID is addressed by index — every cell must land in the same cell, same size, same footprint on the floor line |
| the guardians | six parts atlases | addressed by **absolute pixel rect**. A part that moves by 3px dislocates the rig. Re-fire PART BY PART, back into its own rect, never as a whole new sheet |
| NPCs + creatures | `npcs` / `roster` atlases | same cell-grid rule as the protagonist |

The guardian atlases are also the six sheets `tools/lowres.cjs` deliberately
excludes from the small tier (`tests/lowres.cjs` re-derives that rule from the
source). Nothing about that changes; the drawn plate replaces the rendered one
at the same size, in the same rect.

**FIRING ORDER — one owner review per row, and stop at the first refusal:**

1. **HZD-99 / NYA-9** — the 8-yaw turnaround first. She is the character the
   player looks at for the whole game, and she is also the calibration: if the
   drawn style is right on her, every later prompt reuses her result as a style
   reference image. If it is wrong on her, nothing else should be spent.
2. **Her action plates** — run pair, slash set, jet, hurt, the rest of §1b.
3. **The NPCs** — Ratchet first (he is the one the player meets first and stands
   still next to for the longest), then the Oracle, the Tinker, the Sage, the
   Nymph, Servo, the merchant.
4. **The creature roster** — wolves, the cheetah, the blobs, the five Eye
   mini-bosses, the per-kingdom enemies (breaker, kiln, rime, snare).
5. **The guardians, part by part** — NULLFANG, TALONHOST, FURNACE CHOIR,
   GLACIERE, PRISM PROWLER, MOTHER-V. Six atlases, and the most expensive row:
   fire one part, key it, look at the rig in play, then continue. A guardian is
   ~20 parts and a wrong style choice found at part 20 costs the whole sheet.

**WHAT THE CODE SESSION OWES THIS, and it is nothing.** No renderer change, no
new key, no new manifest entry: the drawn plate lands on the same filename at
the same size and the game draws it exactly as before. That is the whole reason
the geometry contract above is written the way it is. The only code work is the
regeneration chain after each batch — `node tools/lowres.cjs && node build.cjs`
— and `tests/artbible.cjs`, which will keep measuring silhouette difference,
telegraph amber and feet-on-floor against the new plates and should stay green
by construction if the restyle really was a restyle.

**THE ONE JUDGEMENT CALL TO PUT TO THE OWNER BEFORE ROW 2.** Silksong's cast
carries almost no interior detail at small sizes — the read is silhouette plus
two values. This game's characters currently carry a lot of panel-line and
mechanical detail, which is what makes them legible as MACHINES. Row 1 should
come back in two variants — one that keeps the machine detail inside the ink,
one that strips it to the Silksong density — and the owner picks which one the
other four rows are fired to. Firing rows 2-5 before that choice is made is how
a hundred plates get generated twice.

### 1f ADDENDUM — THE DRAWN PASS, TRIAL FIRED (art session, 2026-08-18)

**Four cells restyled as a trial before committing to all 22**: idle, walk_a,
run_a, claw_1. Sources archived in `assets/source/hero/drawn_trial/`, cut with
the new `tools/herocut.cjs`.

**The style works and the identity holds.** Ink contour, three or four flat
value steps, gouache grain inside the flats, one warm rim. Same head, ears,
scarf, collar, cyan lenses. This is the fix for the teardown's §1 finding — the
game currently ships FOUR material languages and she is the only asset in one
nothing else shares.

**herocut.cjs puts each cell on FLAT BLACK and pads it.** Both are lessons paid
for elsewhere: a generator handed transparency invents its own background, and
a subject touching the frame edge comes back cropped (four guardian plates).
She is near-white, so black is the field her silhouette can actually be keyed
off — the inverse mistake is what turned the foreground plates into floating
blue pips.

**FRAMING HAS TO BE THE FIRST LINE OF THE PROMPT.** Stated after the style, v1
came back at four different scales with claw_1 cropped to a close-up of head and
chest — its thrown-out arm, which is the entire point of that cell, gone.
Promoted to the top with "do NOT zoom, do NOT crop, the same fraction of the
picture as the reference", v2 kept the full body in every cell. Same promotion
that fixed the cropped guardians and edge_C.

**Two open questions put to the owner rather than decided:**

1. **The plates bake her eyes.** §2 says the eye-lights are never baked — they
   are covered at runtime and repainted live, because art with an expression
   baked in gives her one face per pose forever. The pipeline exists
   (`tools/heroeyeclean.cjs`) but it is a per-cell step and it once painted over
   her scarf when run against a stale anchor. Order matters: place cells, then
   re-measure anchors into `tools/heroeye.json`, THEN clean.
2. **The contour is heavier than the reference.** She reads as a mascot sticker
   with a thick white halo rather than as Hornet — Silksong's ink is thin and
   broken, its value steps darker, the figure sitting IN shadow. One more trial
   cell should land the weight before 18 more are fired against it.

**Known and mine to fix, not a question:** walk_a came back with a painted panel
border despite the ban. Either a re-fire or a trim pass.

### 1g. THE RUN AND WALK CYCLES ✱ NEW, FIRE ON REBIND (owner, 2026-08-19)

**The owner's report:** *"The cat movement is horrible. I mean, very, very, very
bad."* Half of that was code and is fixed (see the gait commits: she was
airborne a third of the time while running, her cadence was ten footfalls a
second, and the authored body had no vertical at all). **The half that is left
is this section, and no code closes it.**

**HER RUN IS HER WALK.** `run_a` and `run_b` exist in the sheet and are not
drawn. `heroState()` returns the walk pair for running too — the comment there
records why: the re-fired run cells came back with the long-legged proportions
the owner rejected, a facing that reads backward in motion, and two poses too
alike to cycle. So the game alternates **two plates**, and two plates is not a
cycle at any cadence. Hornet's run is eight frames. Nothing in the engine turns
two pictures into eight.

**WHAT TO FIRE — and the first line is the one that matters most:**

> **ONE CYCLE FROM ONE RIG.** All frames of a cycle are the same character in
> the same costume at the same scale, drawn as consecutive moments of a single
> continuous motion — not N independent illustrations of "a cat running".

That constraint is not style, it is the difference between a cycle and a
flicker, and this repo has already paid for ignoring it: `HERO_REG` in
entities.js carries hand-measured horizontal nudges (`walk_a -0.046`,
`walk_b +0.046`, and the same again for the run pair) because two
independently-generated plates put her head in two different places and she
strobed as she walked. Eight independent plates would need eight such
corrections and would still swim.

| cycle | frames | notes |
|---|---|---|
| run | 8 | contact, down, passing, up — twice, once per leg |
| walk | 6 | the same shape, slower and lower |
| turn | 2 | the plant and the push-off of a direction change |
| land | 2 | the absorb and the recover, to follow the existing `land` cell |

**LANDED 2026-08-21 — and one of the two is benched.** The opposite-beat pair
arrived as cells 22 (`walk_c`) and 23 (`run_c`) on a 24-cell sheet, cells 0–21
byte-identical to the shipped one.

- **`walk_c` is in.** Measured against the walk pair at the same figure height
  (130px) its skull is 58 cell-pixels wide against their 62 and 70-at-the-pass —
  in family — and its soles are 64px apart against `walk_a`'s 68, i.e. the same
  step on the other leg, which is exactly what an opposite contact is. The walk
  is a four-beat cycle now: contact → passing → opposite contact → passing.
- **`run_c` is keyed but NOT cycled.** At the same 130px figure height its skull
  measures **72 cell-pixels wide against run_a's 60 and run_b's 56** — a quarter
  wider — its ears are longer and thinner, and its whiskers are two marks on one
  cheek where the rest of the sheet carries three plus the far-side pair. Cycled
  in, her head would swell every fourth frame of every sprint. **What to re-fire:
  one run contact pose, same rig and same scale as cells 3 and 4**, and the day
  it lands `heroState`'s run branch becomes `['run_a','run_b','run_c'][k]` and
  the run has four beats too. The cell index is already reserved.

Nothing else on this list changes: the run still wants its full eight and the
walk its six. These two bought the walk its opposite beat, which is the single
biggest step toward it.

**THE CONSTRAINTS THE OWNER HAS ALREADY GIVEN, restated because the last fire
broke all three:**

- **Short legs.** The stubby proportions of the shipped body. He asked for this
  explicitly and the re-fire came back long-legged.
- **The house facing.** She reads as travelling the way she is drawn to face.
  The rejected run pair read as running backward.
- **Poses that differ.** Two cells too alike to cycle is what put the run back
  on the walk pair in the first place. Consecutive frames of one motion differ
  by construction; independent illustrations do not.

**THE GEOMETRY CONTRACT (same as §1f):** the sheet is addressed by CELL INDEX.
New cells append to `tools/herostates.cjs`'s STATES array and to `HERO_CELL` in
entities.js; every cell is the same size with the same footprint on the floor
line. Airborne cells are centred, grounded cells stand on the cell floor —
`HERO_AIR` records which is which and a new cell must be declared there.

**WHAT THE CODE WILL DO WITH THEM, so the frame count is not wasted.** The
stride phase already exists and is already speed-driven: `this.stridePh`
advances at `|vx| / 88` steps per second, capped at 4.6, and both the cell
choice and the body's rise and fall read from it. Going from 2 frames to 8 is
one line — `Math.floor(stridePh * 4) % 8` instead of `Math.floor(stridePh) % 2`
— and the bob, the contact squash and the cadence all keep working unchanged.
**The engine is waiting for the frames; nothing else has to be built.**

And `tests/gait.cjs` already measures the result: that she stays on the ground,
that her body rises and falls as she strides, and that she steps at a rate a
body could produce.

---

### 2t. RATCHET IS A CHARACTER NOW — FIRED, WIRED, SHIPPED (2026-08-21)

**The owner's brief, verbatim:** *"Refire it in a way that is unique. Give it
gestures, moves, a tick or something since it was deactivated for a while. Give
it, like, uncontrollable tick or something. Keeps happening while working or
while talking. And maybe smoke coming out of it. I don't know. Give it a
character. Think of it first. Then create it. Then create the artwork that has
all the movements that allows for this artwork to move and make the movement
freely. It can be working, busy working, doing something, creating something on
the table, crafting something. I'm not sure. Just keep it busy until I talk to
it."*

**THE CHARACTER — RATCHET, THE ONE WHO NEVER FINISHED.** He was mid-reach for a
tool when the Song fell. That instruction never completed, and it still fires:
the arm goes out, the fingers open, there is nothing there. **That is the tic**
— not a twitch bolted on for flavour, but the one thing that broke and was never
repaired. His coolant regulator did not come back either, so he runs hot and
blows it off through the canister rack already strapped to his back. **That is
the smoke**, and it has a rule rather than a mood. And what he is building,
endlessly, out of salvage that does not fit, is a replacement regulator — which
is why he is always busy, always hot, never done, and why he wants her scrap.
The existing shop hook was waiting for exactly this reason.

**HE CHANGES CLASS.** ART_BIBLE §1 class D is one 6-yaw sheet and a breathe
cycle: it can turn and it can bob, and that is the entire vocabulary. None of
the above fits in it. He is a PLATE SET now — seven authored poses of one body,
`assets/characters/npc/ratchet/`, and `drawTinker` in js/game.js chooses which
and when. This also retires his row on `npc_6yaw.png`, which is the row the
keyer punched 45.6% of the body out of (see THE KEYING FAULT above): the booth
was showing the room through his chest, and it no longer is.

| plate | the beat |
|---|---|
| `work_1` | hammering — hammer cocked, part held at the belly, head bowed |
| `work_2` | folded double from the waist, turning the piece over near his shins |
| `tic` | the spasm: arm bolt straight out, fingers splayed, head snapped away |
| `notice` | straightened right out of the hunch, looking at her |
| `talk_1` | weight on one hip, hand up on his own helmet |
| `talk_2` | leaning in, presenting the part as the evidence in an argument |
| `vent` | head back, shoulders up, arms swept back — bracing against the heat |

**THE SMOKE IS CODE, DELIBERATELY.** art-prompts §0: additive glow handed to a
generator comes back as a beautifully lit SOLID OBJECT. So every plate was fired
with "no smoke, no steam, no vapour" in its negatives, and the vent is particles
drawn over the plate from a point measured off his rack — which also lets it
react to the beat instead of being baked into one frame of it. `sfx('vent')` is
a new cue in the vocabulary: pressure out, then the rack ringing.

#### TWO FAILURES, BOTH NOW ARITHMETIC — read this before firing the next set

**1. The first firing did not animate.** All seven were fired against the anchor
plate with *"same camera, same framing, CHANGE ONLY THE POSE"*, and an editing
model told to preserve a composition preserves it — it moves as little as it can
get away with. `notice` vs `work_1` came back at **0.992 silhouette IoU**: the
same drawing with the hands moved. Twenty of the twenty-one pairs were over the
§3.3 line. Every one of them looked fine on the contact sheet.

*The fix:* fire from the **SEATED reference** — a pose the new plate cannot be
an edit of — with the pose stated **first** and at length, and the framing lock
removed entirely. Re-fired that way the worst pair is 0.73.

**2. The second firing did not register.** The generator decides for itself how
much of the frame to fill and varies it by a **third** between plates of the
same character. A set is therefore not registered by construction and cannot be
made so by asking for it. It is registered by MEASUREMENT, at load, in
`plateFoot` (js/media.js): feet to the bottom of the mask, horizontal to the
centroid of the mask's bottom slice — because an arm thrown out sideways moves
the bounding box and must not drag the body with it — and **scale to silhouette
AREA**.

Area and not bounding box, and that distinction cost a round on its own: this
character's box is topped by his canister rack, so a small body under a high
rack measures the same as a big body under a low one. Every pose measured within
2% by box height while one of them was visibly a third smaller. Silhouette area
is what the eye is comparing. The payoff is that a re-fired plate now registers
itself — no re-cropping, no per-key table.

**`tests/tinker.cjs`** is both failures as measurements — every pose draws, no
two share a silhouette, feet on the floor, one size across the set — and
**`tools/tinkershot.cjs`** photographs the set the way the game draws it.
Sources for all three firings are in `assets/source/ratchet/`.

---

### 2u. INTERIOR FLOORS — THE ROOM IS NOT ITS KINGDOM ✱ FIRE ON REBIND (2026-08-21)

**The owner, on a screenshot of Ratchet's den: "why is the terrain inside tent
same as outside!"** It was, and the code side of it shipped in the same commit
as this entry. What is left is the art.

**WHY IT HAPPENED, because the shape of the bug matters more than the fix.**
Every ground decision in this engine was keyed on the room's ZONE, and an
interior room keeps its kingdom's zone because it belongs to that kingdom. So
the workshop — walls, roof, bench, hanging lamp — was floored with Scrap
Meadows five times over, by five systems that had never been asked whether the
room has a roof:

1. **the material** — `rockTex(zone)` + the zone's strata plate;
2. **the surface** — wire-grass tufts sprouting along the boards in the
   kingdom's own teal;
3. **the garden** — the flora planter walks every room the zone owns, so cable
   creeper was rooted in the floorboards;
4. **the light** — the tile layer is finished with a screen wash in
   `ZONE_LIGHT`, and zone A's is dead teal daylight [120,190,175], which
   neutralised the warm boards back to meadow grey;
5. **the crest** — `strokeCurve(P.edge, …)`, a continuous 3px polyline of the
   kingdom's rim colour traced along the whole walk surface. Outdoors that is
   the walk line reading at a glance in a dark room and it is right. Indoors it
   is a strip light buried in the floor, and it is the glowing ribbon in the
   owner's screenshot.

All five now branch on `indoor` on the room def, and the interior's own
material, light and crest colour come from `INDOOR_PAL` in js/game.js. The
terrain grammar gets an interior variant too (`TERRAIN_INDOOR`): a floor is not
weathered by anything, so rough/lip/skirt come down and nothing grows on it —
but NOT to zero, because the no-right-angles order is global and a floor ruled
straight across a room is exactly what it forbids.

**WHAT IS UNFIRED.** `floorBake()` is a procedural STAND-IN and is deliberately
a plain worn floor rather than an attempt at art — per the owner's standing
order, structures are Higgsfield's. Five plates, keyed in media.js in the same
commit as the files, at which point `floorTex` picks them up and nothing else
changes. Each is a seamless tiling floor texture, 1024×512, no perspective, no
objects standing on it, lit flat:

1. **floorDen** (A0B, Ratchet's workshop) — oiled dark boards laid in courses,
   almost black in the joins, worn pale where feet fall, swarf and filings
   trodden in, two or three old burn scars and an oil stain.
2. **floorParlor** (B3B, the Oracle's data-den) — riveted deck plate in cold
   gunmetal, cable gutters running with the courses, screen-blue grime in the
   seams, worn bright along one walking line.
3. **floorForge** (C5B, Patch-7's smithy) — heavy plate crusted with cooled
   slag, quench stains, scale flakes, a few spatter pits still dark orange.
4. **floorCarrel** (D1B, the Sage's carrel) — dry pale boards, drifted paper
   dust in the joins, ink spots, the grain lifted and split with age.
5. **floorHollow** (E1B, Lumen's hollow) — grown rather than laid: soft chitin
   plates with organic seams, faintly translucent, a wet sheen in the hollows.

Common to all five: **NOTHING PLUMB, NOTHING SQUARE** — courses wander, joins
are not parallel, no course runs the full width. NEGATIVE on every one: no
objects, no furniture, no characters, no perspective, no vignette, no text, no
watermark, no strong directional light, no shadows cast by anything outside
the frame.

---

### 2v. RATCHET'S OTHER ACTIONS ✱ FIRE ON REBIND (2026-08-22)

**The owner:** *"the loop where I see the NPC working is somewhat short. I
needed to do some work that does not look repeated... doing something instead
of actually naturally doing something."*

**The CODE half shipped in the same commit as this entry** and it is the half
that was actually broken: twelve cells at a fixed 10 fps is a 1.2-second cycle
played forever, and no length of cycle fixes that — a 3-second loop is a loop
you notice four seconds later. It is now a JOB with stages (shape → check →
fit → reject, 14-26s, re-rolled every time), played in bursts of 2-5 strokes at
a tempo that varies per burst, with holds between them, ping-pong on some
strokes, and a phase that never resets. `tests/tinker.cjs` autocorrelates the
frames he actually draws over thirty seconds: the strongest repeat inside five
seconds now matches 24%, where a loop would sit near 100%.

**What CODE cannot fix is the VOCABULARY.** Every stage is still played out of
one twelve-cell strip of one hammer swing. Cadence makes it stop reading as a
loop; it cannot make him do a second thing. Three more strips would, and they
are what turns "he is animated" into "he is working":

1. **work_reach** (12 cells) — he turns from the bench, reaches UP AND BACK to
   a shelf out of frame, takes something, and brings it down to the bench. The
   turn is the point: it is the only time his back changes angle.
2. **work_wipe** (12 cells) — he sweeps the bench with the side of one hand,
   twice, and shakes the swarf off his fingers. Short, low, lateral — the
   opposite axis to the hammer.
3. **work_set** (10 cells) — he sets the piece DOWN, straightens, and rolls the
   shoulder that has been doing the work. This is the one that reads as fatigue
   and it is the strongest of the three.

All three: same body, same camera, same distance, same light as
`assets/characters/npc/ratchet/work_loop.png`, cut as a horizontal strip of
equal cells on a FLAT NEUTRAL MID-GREY FIELD, feet on the same line in every
cell, first and last cell continuous with the neutral standing pose so the job
machine can cut into and out of them. NEGATIVE: no bench, no shelf, no props
beyond what is in his hands, no ground plane, no cast shadow, no smoke, no
sparks, no text, no watermark.

Wiring is one line each: add the key to `TINKER_STRIP` and the stage to
`TINKER_JOB` / `TINKER_NEXT` in js/game.js. The machine already varies tempo,
bursts and order, so a new action inherits all of that for free.

**MEASURED 2026-09-03, and it is the art session's call.** `tests/tinker.cjs`
was sampling ONE cell six times and reporting that the loop does not move —
it set `_tk.ph` and then called drawTinker, which runs `tinkerTask` first and
recomputes `ph` from its own clock; hand-setting `job` alongside it left the
burst state (`play`/`fps`) uninitialised, so `ph` went NaN and every cell
resolved to 0. That is fixed (the harness drives the clock and keeps the first
six DISTINCT cells the game reports in `G.tinkerFrame`), and with an honest
measurement the current strip reads:

- closest pair of six drawn cells: **0.867–0.890 IoU**, against the 0.86
  ceiling the check inherits from ART_BIBLE §3.3
- drawn size spread across the loop: 6–7 % (well inside the 15 % pump ceiling)

So the loop moves, but only just, and the check is red by a hair. Two honest
readings and the art session owns the choice between them: either the twelve
cells need more travel between neighbours — §3.3's margin was written for
distinct STATES (idle vs leap), and adjacent frames of one continuous animation
are legitimately similar — or the check needs a law written for animation
rather than for states. The code session will not move that threshold on art it
did not make.

---

### 0-icon. THE APP ICON ✅ FIRED AND WIRED 2026-11-14 — AWAITING THE OWNER'S EYE

Both native shells carried Capacitor's placeholder icon and splash (a blue X on white), which App Review rejects. One GPT Image 2.6 take of HZD-99 from her canon element — bust, three-quarter, claw raised, teal night behind — two variants; the chosen one is `assets/source/brand/appicon.png`, the other is kept beside it. `tools/appicon.cjs` cuts the iOS App Store icon and launch images and every Android launcher and splash size from that one master. Prompt and job ids: `assets/source/brand/jobs.json`. If the owner refuses it, re-fire, replace the master, run the tool.

### 2ax. THE GUARDIANS MOVE — filmed takes per move, Nullfang first ✱ FIRING (owner "Ok", 2026-09-05)

> **FIRED AND WIRED 2026-11-13 (code session, handoff: "produce the necessary authored … turn and recovery sequence through the project's approved artwork pipeline") — AWAITING THE OWNER'S EYE.** Two more Nullfang takes, 28 credits each, Seedance 2.5, started from frame 0.02 s of the pounce master so they begin on the pose the game already draws: **`turn`** (end frame = the start mirrored; an in-place pivot through the front, cut to 18 cells, played mirrored for the other direction) and **`idle`** (end frame = start; a four-second standing loop, 24 cells). Masters, prompts and job ids: `assets/source/beast/studio-2026-11-13/`. The same day every lion strip was re-derived to one tone curve and its standing anchor recorded (`tools/lion-studio.py --grade`, `anchor`). Do not re-fire either without reading that folder's `jobs.json`.
>
> **TURN REJECTED BY THE OWNER AND RE-FIRED 2026-11-14 — AWAITING HIS EYE.** *"He is turning as if it's a 3D object just rotating like a paper, instead of an actual lion turning around… Look for any video of a lion turning around and replicate it with a metallic version."* Two jobs, 28 credits each: a realistic lion turning round (`turn2-reference-lion`, text-to-video, motion reference only — no freely licensed real clip was found) and the mechanical lion performing that turn (`turn2`, start frame + mirrored end frame + the reference video). Wired as `studio-turn.webp`, 24 cells, 0.52 s. A brief for any other guardian's turn should follow this two-stage shape: film the animal, then film the machine doing what the animal did.


**The owner, on part 2 of the cast reel:** *"the boss fight and boss
characters, movements, and attacks are bad, like, super bad. How can we
improve that?"*

The reel shows the cause. Part 1 and part 2 were filmed by the same camera;
the difference is the art. HER moves are filmed motion — every strip 9–16
frames from a Seedance take, so a swing has a wind-up, a snap and a
follow-through. THE GUARDIANS are stills cut together: Nullfang has 16 states
and 16 pictures, one drawing per state held until the next, and a pounce is
one picture slid across the floor. The telegraph is a ring on the ground and
the hit is a white flash; nothing in the body coils, commits or recovers. The
plates translate but the feet never stride. And a 56-px guardian in a 540-px
arena under a static camera never gets to be big.

**Two halves.**

**ART (this session, Higgsfield).** The route that fixed her: one
continuous-motion take per move (Seedance 2.5 omni_reference, started FROM
the assembled painted body, `generate_audio:false`), cut to a 12–24 cell strip
by `tools/vidstrip.cjs`, the strip driving the state instead of a still. The
§2aw rig route cannot serve this: the library auto-rig is humanoid only and
every guardian is a lion, a wolf, an eagle, a unicorn or a dragon. Cost is
known from her strips — 32.5 credits a take.

| | takes | credits |
|---|---|---|
| Nullfang, every move | ~10 | ~325 |
| Kingdom 1 (Nullfang, Alpha, Chime) | ~28 | ~900 |
| all twelve | ~110 | ~3,600 |

**The pilot is Nullfang alone**, owner reviewing every take before it is
keyed: stalk (walk cycle) · roar · swipe (wind-up → strike → recover) ·
spring → pounce → land · daze · dive → perch · the null charge → hop → end ·
the fall. Reference still: the rig's own `stalk` frame (`tools/bossshot.cjs
A4`), so the take starts from the body the game already draws. Takes archived
in `assets/source/beast/takes/`, strips in `assets/characters/beast/`. The
finished fight goes in front of the owner as a reel section
(`tools/castreel.cjs --only=boss`) before any other guardian is fired.

**FIRED — the Nullfang pilot, all eight moves (art session, 2026-09-05,
325 credits: ten Seedance takes, two of them camera refires).** Owner saw
every take as a twelve-frame sheet. Camera lesson, learned on the first two:
"camera locked" is not enough — the model pushed in on the stalk (paws cut
off) and pulled out during the swipe (body changed size). The wording that
held: *"WIDE LOCKED SHOT … THE CAMERA DOES NOT MOVE, DOES NOT ZOOM, DOES NOT
FOLLOW: the framing of the first frame is the framing of every frame, the
lion is SMALL in the frame with empty dark space all around it, the whole
body stays visible and the same size in every frame."* Every take after that
came back one size. The takes' field is dark grey, not black, so `vidstrip`
keys at threshold 56 (26 kept the whole frame as subject).

Takes archived `assets/source/beast/takes/*.mp4` (h264 as delivered;
transcode to VP9 before `vidstrip`, Chromium will not decode the h264).
Strips shipped `assets/characters/beast/*.webp`, 320-px cells, feet on the
cell floor, one scale per strip:

> **RETIRED 2026-10-09 (cleanup, owner: "these fallbacks should have been deleted to prevent wasting tokens").** NEVER RE-FIRE this first-take table. Every strip below except `fall` was replaced by the 2026-10-04 studio takes (`studio-*.webp`, `BEAST_STRIP` in js/beast.js) and deleted from `assets/characters/beast/`; `stalk.webp` is kept only as a scale reference at `assets/source/beast/stalk.webp`.

| strip | cells | from the take | plays the state(s) |
|---|---|---|---|
| `stalk` | 16, auto | stalk.mp4 whole | `stalk` (loop; the walk cycle) |
| `roar` | 12 | roar.mp4 whole | `roar`, `intro` |
| `swipe` | 12 | swipe.mp4 whole | `swipewarn` (cells 0–5, the raised paw HOLDS) → `swipe` (6–8) → recover (9–11) |
| `leap` | 12 | leap.mp4 whole | `crouch`/`springwarn` (0–5) → `spring`/`pounce` (6–8) → land/`recover` (9–11) |
| `springup` | 8 | diveperch.mp4 0.0–1.25 s | the bound up out of frame before `dive` |
| `dive` | 5 | diveperch.mp4 3.6–4.1 s | `dive` (drops in from above, lands) |
| `perch` | 8, auto | diveperch.mp4 4.1–6.0 s | `perch` (crouched hold, tail lashing) |
| `daze` | 12, auto | daze.mp4 whole | `daze` (loop) |
| `nullcharge` | 12 | nullcharge.mp4 whole | `nullcharge` (0–3) → `nullhop` (4–8, it floats) → `nullend` (9–11) |
| `fall` | 12 | fall.mp4 whole | the death (`dead`, plays once, holds the last cell) |

Jobs: stalk 2ff211c6 · roar 3c582e46 · swipe 1020f2ed · leap 789fa77f ·
diveperch fb131c7f · daze fd5cb506 · nullcharge e2e27a06 · fall 669594db
(first-take stalk 8261d50d and swipe 1fbd8ade declined for camera, not
shipped).

**✔ WIRED (code session, 2026-09-05 20:40).** `BEAST_STRIP` in js/beast.js maps
seventeen states onto the ten strips over each state's own clock (the
transition's `t` taken as the length on the first frame seen; loops on
`anim`; the pounce by its own `vy`; spring and dive by `u`; the death by
`deathAnimT`), drawn in rig space so the body transform mirrors them with
him. One k per strip, measured off the resting body length in each take
against the stalk's 291 px (swipe 1.42, leap 1.35, springup 1.14, the rest
1); BEAST_STRIP_PX = 280/210 puts the stalk's lion at the rig's standing
height. The rig stays as the fallback (no strip, strip not loaded, mid-turn,
staggered). Nullfang's coil plate left BOSS_MOTION — it drew before the strip
could. Prefetched at boss entry with beastParts. `tests/motion.cjs` measures
every strip state: the take draws (>2000 px differ from the rig), it mirrors
with his facing, and the grounded states' feet sit on the rig's sole line.
Claw trails are skipped when the take draws (they were fitted to the rig's
paw); the coil rings, the flash, the daze and null glows still land on top.

**WIRING (code session).** `drawBeast` in js/beast.js draws the parts rig
per state; each state above becomes a `drawStripCell(c, key, cell, cells,
cx, footY, h*k, flip)` over the state's own timer (`b.t / dur` for one-shot
states, `b.anim * fps` for the loops), the way `HERO_TRANS` and the NPC loops
already do, with the rig kept as the fallback while a strip has not landed.
`k` per strip measured by `tools/swingk.cjs` against the rig's plate of the
same moment so the lion does not change size between a strip and the rig.
The takes face LEFT; mirror for `face > 0`. Then `bosspace artbible frames`
and a `castreel --only=boss` section in front of the owner.

**FIRED — THE ALPHA and CHIME, Kingdom 1 complete (art session, 2026-09-05,
13 takes, 422.5 credits; owner: "do them").** Same recipe as Nullfang:
reference still from the rig's own `rest` frame (`tools/bossshot.cjs A10` /
`A9`), §2ax camera lock, one take per move. Takes archived
`assets/source/alpha/takes/*.mp4`, `assets/source/chime/takes/*.mp4`; strips
`assets/characters/alpha/*.webp`, `assets/characters/chime/*.webp`, 320-px
cells, feet on the cell floor. **Keying lesson:** the Alpha is gunmetal on a
dark field — `vidstrip` at threshold 56 (Nullfang's) ate the body and left a
skeleton; 30 keeps it whole. Chime cut at 36. The Chime's own glow lights the
field around it, so a soft dark halo survives the key on the `note` and `ring`
cells — invisible in its dark room, note it if it ever hovers over light.

| strip | cells | plays the state(s) |
|---|---|---|
| `alpha/prowl` | 16 auto | movement (`alphaMove`) |
| `alpha/roar` | 12 | `roarwarn` (0–3, head back) → `roar` (4–9) → recover |
| `alpha/howl` | 12 | `broodcall` → `howl` (sits, muzzle up, spines pulse) |
| `alpha/leap` | 12 | `coil` (0–4) → `leap` (5–8) → land (9–11) |
| `alpha/claw` | 12 | `clawwarn` (0–5, paw raised) → `claw` (6–8) → recover |
| `alpha/bite` | 12 | `bitewarn` (0–4, jaw wide) → `bite` (5–7) → recover |
| `alpha/clinch` | 12 | `clinch` (0–3) → `shake` (4–8) → `recoil` (9–11) |
| `alpha/rest` | 9 auto | `rest` (loop) |
| `alpha/yield` | 12 | `free` (plays once, holds the last cell — light cooled to blue) |
| `chime/rest` | 9 auto | `rest` / hover (loop) |
| `chime/ring` | 12 | `ringwarn` (0–4, lens brightens, pendants draw in) → `ring` (5–7) → settle |
| `chime/note` | 12 | `notewarn` (0–3) → `note` (4–6, the strike and the bolt) → settle |
| `chime/fall` | 12 | the death (plays once, holds the last cell) |

**Her punches, refired (65 credits):** `hero/swing/uppercut.webp` is now a
true uppercut (dip → fist rises above the head, 10 cells 1.0–3.6 s). The hook
came back a straight punch with a cyan trail on both fires — this body does
not throw a hook; `hero/swing/hook.webp` ships as that straight punch and the
string reads jab / cross / uppercut.

**✔ WIRED — THE ALPHA AND CHIME (code session, 2026-09-05 23:40).**
`ALPHA_STRIP` in js/wolves.js maps seventeen of the Alpha's states onto the
nine strips over the state machine's own timers (the constants it sets:
TELL_HEAVY, TELL_SWIPE, TELL_FAST, the 1.1 s leap, the 0.26 s blows, the
0.18 s clinch), the prowl on ground covered like the wolf's walk, the rest
and the shake on `anim`, the yield once from first sight holding its last
cell. Drawn in the plate's frame (foot on the hitbox floor, the same mirror,
bob and lean) without the plate's choreography — the corkscrew, the shake
and the howl's rise are IN the takes. The wind-up amber tints the strip cell
itself through a scratch canvas. Scale: the rest plate is all wolf at 2.05
hitbox heights and the rest take's wolf is 227 of 320, so cells draw at
2.05 * 320/227 heights; k per take from resting body length against the rest
take's 304 px (roar 1.17, leap 1.6, claw 1.19, clinch 1.25, yield 1.04).

`MINI_STRIP.chime` in js/entities.js maps the hover loop, ring, note and the
death onto Chime's four; drawn about its centre like its plate at
1.9 * 320/310 heights (ring k 1.95, note 1.46, fall 0.97). Two things had to
open for the fall to play: Boss.draw dropped every dead construct at its
first line, and its per-guardian death block never knew the constructs —
a construct with a filmed death now goes to its own renderer, which fades it
only in the last third of a second.

`tests/motion.cjs` measures all of it: the take draws (>2000 px from the
plate) in every state, mirrors with the facing (the harness now flips the
velocity with the facing, since a moving body leans into its motion), and
the grounded Alpha's feet sit on the plate's bottom within 8 px.

**WIRING (code session):** *(2026-10-09: the Alpha now draws ONLY its filmed strips — `ALPHA_STRIP`; the `ALPHA_ART` plates were retired and deleted.)* `drawAlpha` in js/wolves.js drew `ALPHA_ART`
plates per state — each becomes a `drawStripCell` over the state's timer with
the plate as fallback; the constructs draw from `MINI_ART` in entities.js, same
swap. Faces LEFT as fired; mirror for `face > 0`. Then `bosspace minis
artbible frames` and a `castreel --only=boss` section for the owner.

**GAMEPLAY (code session)** — the half no plate can supply, against the
repo's own `boss-patterns`, `boss-openings` and `boss-scale` skills:
- hit-stop and a camera shake on every boss impact, hers and its;
- a HELD anticipation frame before each attack (the strip's wind-up cells
  hold, then release) and a visible recovery the player can punish;
- feet-driven locomotion — the body's x moves with the stride cells, never a
  glide under a still;
- a camera that pushes in for the arena (boss-scale: the guardian should own
  a third of the frame, not a tenth);
- fewer repeats per minute: the deck weights so the same move does not come
  three times running.

Wiring of the strips is the code session's: each state's plate call becomes
a `drawStripCell` over the state's own timer, `k` measured by
`tools/swingk.cjs` against the plate it replaces, `bosspace artbible frames`
green.

---

### 2at. THE CAST REEL — every character, every move, its own sound (2026-09-04)

**The owner:** *"generate one video showing all characters in the game using
their artwork to do all movements alongside its voices or audio that it
generates when it does the movement, if there is any."*

Not a Higgsfield job — it is the GAME filmed, so what the reel shows is what
ships. `tools/castreel.cjs` boots the built page in a real browser, drives the
real `update()` one fixed step at a time, paints every frame with the real
`draw()` and crops the camera to whoever is on set. Every sound the game asks
for while the film runs — `sfx()`, a foley take through `playBuf()`, a
machine-person's recorded line through `npcSay()` — is rendered through an
OfflineAudioContext at the moment it is asked for, with the game's state as it
was at that moment, and laid on the reel's own clock at the frame it fired.
The wall clock is replaced by the simulated clock for the length of the film,
so wall-timed animation (the tinker's tics, her fidget) runs at the reel's
speed. Caption bar: name, the state the renderer is in, and a ticker of what
fired.

```
npx http-server -p 8220 -s &
node tools/castreel.cjs restyle/reel/cast_reel.mp4 [--only=hero,npc,enemy,boss] [--max=N]
```

The programme, top to bottom: HZD-99 (idle → fidget, run, turn, jump, double
jump, dash, wall cling, wall jump, the claw string, the charged burst, the cast,
hurt, destroyed) · the seven machine folk (at work on the turntable, noticing
her, the conversation on their busts with their recorded lines) · every enemy
kind in its own room, wolves in A/B and cheetahs in C–E (as found, wound up,
struck, destroyed) · every guardian and construct (dormant, the wake, a thirty
second fight, a tour of the states the fight did not reach, the fall).

**What the first showing found — and what it fixed, same commit:**

- **The wolf's rest plate was on a WHITE FIELD.** `wolf.webp` shipped 81%
  opaque, 55% pure white: the restyle came back on white and was keyed as if
  black. Every resting wolf in Kingdom 1 stood in a white card. Re-keyed from
  `assets/source/beasts/style_d/wolf.jpg` with `blackkey --white`, refit into
  the old plate's frame (`tools/refit.cjs`, so `k: 2.35` still holds).
- **The bar over the Alpha read `b_alpha`, and over the constructs `b_chime`,
  `b_lattice`…** — `t()` hands back the key when it has nothing, and only the
  six guardians had a `b_` line. `bossBarName()` in game.js: the Alpha takes
  `alpha_name`, a construct the head of its meeting toast.
- **Every construct's fall toasted the word "undefined"** over the next room:
  the purification line table only knows the five guardians. Guarded.

The tool joins the harness family: a claim like "the guardian was restyled" can
now be checked by watching it, and the film is regenerated from the game rather
than kept.

---

### 2aw. THE RIG ROUTE — one rigged model of her, clips from the library, the look from motion control ✱ APPROVED BY THE OWNER 2026-09-05 — the art session's next job

**The ruling.** Asked what on Futurepedia could improve the game, the answer
was that the one tool that fits is already in the Higgsfield binding:
`generate_3d` rigs a model and applies any of 678 library clips (walks, runs,
sprints, guard punches, jumps, hit reactions, idles). The owner approved the
route. It replaces §2au (the gait cycles) and §2av (the attacks in profile) as
the WAY those get made — the laws in `tests/gait.cjs` and `tests/hero.cjs`
still judge the result.

**Why.** Every movement fault reported this month has one cause: each plate
was fired on its own, so the frames between poses never existed and every
firing chose its own camera. A rig plays one continuous motion from one
locked camera, and it turns toward the target because the clip does.

**Costs, preflighted (no job submitted):** textured + rigged model 35 credits;
38 with the first clip attached; each further clip on the same model 8.

**The pipeline, in order — the owner approves at steps 1 and 2.**

1. **One rigged model of her.** `multi_image_to_3d`, 2–4 views cut from
   `assets/characters/hzd_8yaw.webp` (front, three-quarter, profile, back —
   the canon body), `should_texture: true`, `enable_rigging: true`,
   `pose_mode: 'a-pose'`, `rigging_height_meters: 1.0` (she is a small
   biped; the humanoid rig is right for her). Show the owner the preview.
   Archive the GLB under `assets/source/hero/rig/`.
2. **Clips, chosen from previews.** `animation_actions` is a read-only
   catalogue with a GIF per clip. Show the owner the candidates and let him
   pick, then `3d_rigging` on the model's URL with `enable_animation` and the
   chosen `animation_action_id` — one job per clip, 8 credits each. Start with:
   - walk: Casual_Walk (30) or Quick_Walk (115)
   - run: Run_02 (14), RunFast (16) or Lean_Forward_Sprint (509)
   - the combo: Left_Jab_from_Guard (191), Right_Hook (193/195), Right_Uppercut_from_Guard (194)
   - jump: Regular_Jump (466) / Jump_Run (13); hit: Face_Punch_Reaction (174); idle: 0
   Archive each animated GLB beside the model.
3. **The driving video and the strip, by code — already built.**
   `node tools/bake3d.cjs <clip.glb> hero --clip=0 --frames=12 --yaw=30`
   plays the clip from the house camera (walk_a's three-quarter, facing
   screen-right), pins every translated node against root motion so she runs
   on the spot while her bob and flight are kept, and writes
   `assets/source/hero/clips/hero_<clip>_12.png` (the strip) and
   `hero_<clip>_24fps.webm` (the driving video). `--margin=1.4` for a jump.
   `tests/bake3d.cjs` proves all of this on a fixture with a real track.
4. **Her painted look.** `generate_video` with `hf_mult_motion_control`: the
   driving video from step 3 as the motion, her canon plate (element
   `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`) as the subject, black field,
   locked camera. The rig supplies the exact motion; the model supplies the
   look. This is the step the eleven failed jump takes never had.
5. **Cut and measure with what exists.** `tools/vidstrip.cjs auto:N`,
   `tools/swingk.cjs` for k, then wire: `HERO_GAIT` (walk/run),
   `SWING_STRIP` (the three hits + burst), `HERO_TRANS` / `HERO_AIR_STRIP`.
   `node tests/run.cjs hero gait artbible` judges it.

**Fallback.** If motion control cannot hold her look over the driving video,
the bake's own render is a legitimate SHAPE reference for a per-cell restyle
(`tools/bossparts.cjs` restyle, the two-reference prompt in
`.claude/skills/art-prompts`). Only if both fail is a second art tool worth
the owner's time.

**FIRED — step 1 (art session, 2026-09-05).** `multi_image_to_3d`, four
views cut from `hzd_8yaw.webp` at 3× (front, three-quarter, profile, back),
textured, rigging on, a-pose, 1.0 m. 35 credits, job
`164e4284-b8c9-4001-bc61-6a6b9543d73a`. The GLB is
`assets/source/hero/rig/hzd_rig_apose.glb` (4.9 MB, one mesh, one texture —
the skeleton arrives with each clip job, which is why `3d_rigging` takes the
model URL). Preview sheet shown to the owner; clip previews shown, picks
pending. Each clip preflighted at 8 credits on this model's URL.

**FIRED — step 2, the owner said "choose for me" (art session, 2026-09-05,
64 credits net).** Eight clips rigged onto the model via `3d_rigging`:
walk 30 Casual_Walk (e5ef78ba) · run 509 Lean_Forward_Sprint (9d62654a) ·
jab 191 (7c8dafbd) · hook 195 Right_Upper_Hook (68be8f5f) · uppercut 194
(0cccb96f) · jump 466 Regular_Jump (f85f6ed6) · hit 174 Face_Punch_Reaction
(cef0aabb) · idle 0 (1066f979). GLBs in `assets/source/hero/rig/clip_*.glb`.
Two library clips FAIL on this rig every time and were refunded each time:
the runs 16 RunFast and 14 Run_02, and the hooks 193 Left_Hook and 197
Left_Short_Hook — 509 and 195 took in their place. Submitting eight at once
also lost five to a transient failure (refunded); resubmitted in twos and
they landed.

**bake3d learned skinned meshes.** Meshy's rigged GLB keeps the mesh in
metres under an Armature scaled 0.01 with bones in centimetres, so
`Box3.setFromObject` framed a one-centimetre box and the first clip bake was
twelve close-ups of a cape. The bake now takes the box from the SKINNED
vertices (`boneTransform` over the posed skeleton, then the mesh's world
matrix). The driving webm it records is real-time and lands at 7.5 fps on
a headless render; re-timed with ffmpeg (`setpts=N/24/TB -r 24`) to the
24 fps clip it is, before motion control. All eight baked to 12-cell strips
and driving videos (scratch `restyle/rig/clips/`).

**STEP 4 — MOTION CONTROL REFUSES THE RIG; SEEDANCE TAKES THE DRIVER
(art session, 2026-09-05).** Kling motion control failed twice on the walk
(512 px and 1280×720 drivers alike, both refunded): its driver has to be a
detectable HUMAN performance, and a grey robot cat is not one. The route
that works is Seedance 2.5 omni_reference with the rig's driving video as
`video_references` and her painted `states/idle.jpg` as `image_references`,
prompted "copy its MOTION exactly, nothing of its grey look" — 32.5 credits
a take, and the walk came back in her paint, at the house three-quarter
camera, FACING SCREEN-RIGHT, striding in place. Two rules the API taught:
the reference video must run at least ~2 s (every driver under that was
refused with a 422; the sprint's one cycle is 0.67 s), so short clips are
LOOPED to 4–6 s with `-stream_loop` before upload; and a one-shot action
looped this way comes back as repeated actions, which `vidstrip`'s window
cuts down to one. Takes and their drivers in `assets/source/hero/rig/takes/`.

**STEP 5 IS THE ART SESSION'S TOO — the cut (code session, 2026-09-05 20:10).**
The takes are h264 and this container has no ffmpeg and a Chromium that will
not decode h264, so the code session cannot run `vidstrip` on them. Cut them
where the Nullfang strips were cut: transcode to VP9, `tools/vidstrip.cjs
auto:N` (walk and run 12–16 cells, one cycle each — trim the looped driver's
repeats to ONE stride; jab/hook/uppercut 9–12; jump 8–10; hit 8; idle 12),
key at the threshold the field needs, feet on the cell floor, and ship them to
`assets/characters/hero/gait/walk.webp`, `run.webp` and
`assets/characters/hero/swing/claw_1.webp` (jab), `claw_2.webp` (hook),
`finisher.webp` (uppercut) — replacing the camera-facing strips — plus
`trans_air.webp` (jump), `hurt.webp` (hit) and `idle.webp`. Run
`node tools/swingk.cjs` for the swing k values and put the numbers in the
ledger; the code session fills `HERO_GAIT` / `SWING_STRIP` and runs hero,
gait and artbible. Nullfang's strips are wired by the code session in the same
commit as this note.

**STEPS 2–4 RUN, AND THE RIG IS RETIRED AS A DRIVER (art session, 2026-09-05).**
Eight clips rigged and archived (`assets/source/hero/rig/clip_*.glb`, 8
credits each; the library's run 16/14 and hook 193/197 fail on this model
every time, 509 and 195 took). `tools/bake3d.cjs` gained a skinned-mesh
bounding box (`Box3.setFromObject` on a Meshy rig measured the 1 cm bind
box) and the driving videos re-timed to a true 24 fps (`setpts=N/24/TB`;
the recorder wrote 7.5 fps wall-clock). Kling motion control REFUSED the
driver twice — a round-bodied cat is not a human performance — refunded.
Seedance 2.5 with the driver as `video_references` and her plate as
`image_references` works (the walk is a keeper), with a floor of about 2 s
on the reference clip (shorter ones 422; loop them).

**The owner, on the rig sheet: "there are so many defects in here."** He is
right and they are the rig's: the humanoid auto-skeleton twists her round
body through the punches so cells face away, the cape and sword clip the
torso, the mesh carries seams the paint has not — and the video model copied
the mannequin. Of eight painted takes (260 credits) one is clean (walk), four
are compromised (idle/hit/jump front-facing, idle turns away), three not
shippable (jab/hook/uppercut spin; run came back chrome). Her claw string
and transition strips, and Nullfang's ten takes, were made WITHOUT a rig,
from a painted plate with the motion in words, and came back clean.

**Ruling ("fix it"): the rig drives nothing.** The walk take is kept
(`assets/source/hero/rig/takes/walk.mp4`). Run, jump, hit, idle, jab, hook,
uppercut refired as plain takes from her own painted plates (`run_a`,
`rise`, `hurt`, `idle`, `claw_1` as start frames), the §2ax camera lock, the
facing named (three-quarter, screen-right; idle front). Rig GLBs and the
eight rig-driven takes stay archived under `rig/` for the record.

**SHIPPED — her eight moves as plain painted takes (art session, 2026-09-05,
7 × 32.5 = 227.5 credits + the kept walk).** Every take started from her own
painted plate (`assets/source/hero/style_d/states/*.jpg`) with the §2ax
camera lock; takes archived `assets/source/hero/takes2/*.mp4` (the walk under
`rig/takes/walk.mp4`). Strips 300-px cells, feet on the cell floor, black =
alpha, cut at `vidstrip` threshold 26. Two cutting lessons: the `auto:N`
selector fills its N inside a held guard before the strike (known from her
first swings) — the punches are sampled EVENLY across the strike window
instead; and the jab was a 0.3 s snap held for three seconds, so its strip is
the snap alone (6 cells, 0.0–0.9 s) and the return is the strip played back.

| strip | cells | window | facing | notes |
|---|---|---|---|---|
| `hero/gait/walk.webp` | 16 auto | whole 5 s | ¾ screen-right | the one rig-driven keeper |
| `hero/gait/run.webp` | 16 auto | whole 5 s | ¾ screen-right | flight phase present |
| `hero/idle.webp` | 11 auto | whole 5 s | front | breath, weight shift, one blink |
| `hero/jump.webp` | 8 | 0.9–3.4 s | front-¾ | crouch → launch → apex → drop; the standing crouch cells touch the frame floor |
| `hero/hurt.webp` | 6 | 0.0–1.8 s | ¾ → front | flung back with impact sparks, lands, straightens |
| `hero/swing/jab.webp` | 6 | 0.0–0.9 s | ¾ screen-right | guard → snap, cyan trail; play back for the return |
| `hero/swing/hook.webp` | 10 | 1.6–3.6 s | ¾ screen-right | reads as a cross more than a hook; cape whip |
| `hero/swing/uppercut.webp` | 10 | 1.0–3.6 s | ¾ screen-right | dip → straight punch → return; not a true uppercut |

**Not overwritten:** `swing/claw_1 / claw_2 / finisher` (the owner-approved
claw string) stay as they are; the punches ship BESIDE them as `jab / hook /
uppercut`, and which set drives the three-hit string is the code session's
call (the code session's step-5 note above asked for a replacement — it is
one rename away if that is the decision). `trans_air` likewise keeps its
still-strip; `jump.webp` is the filmed alternative.

**WALK RE-CUT (art session, 2026-09-05 21:50).** The stride was measured, not
eyed: ankle-band spread per frame at 24 fps autocorrelates at lag 33 (1.375 s
a stride; the cycle restarts at frames 42, 73, 106). `gait/walk.webp` is now
16 cells sampled EVENLY over 1.75–3.08 s of `rig/takes/walk.mp4` — left
contact to left contact, one stride. Same file name, so `HERO_GAIT.walk`
takes its cell count and k from the sheet as before.

**✔ WIRED (code session, 2026-09-05 21:20) — six of the eight, and the walk
sent back.** Measured before wiring, strip by strip:

- **run**: one stride in its first NINE cells — silhouettes repeat at lag 9
  (IoU 0.935 against ~0.7 at every other lag), ankle spread peaks at cells 4
  and 13. `HERO_GAIT.run` loops cells 0–8 on the stride phase, k 0.92.
- **walk: NOT A CYCLE AS CUT.** IoU falls monotonically 0.97 → 0.81 across
  the sixteen cells and the ankle spread shrinks 182 → 166 with no return:
  `auto:16` filled its sixteen inside the first moments of the five-second
  take, before a stride happened (the same trap the punches' held guard set,
  noted above). The take may well be the keeper it was called; the CUT is a
  still. **Re-cut `rig/takes/walk.mp4` evenly across ONE stride** — find the
  window by eye (left contact to left contact, ~0.5 s at a walk), 12–16 cells
  sampled evenly inside it, then ship `gait/walk.webp` again. `HERO_GAIT.walk`
  sits at zero cells until then and the three plates keep drawing.
- **idle**: `HERO_IDLE`, 11 cells at 9 fps, front view (cancels the body
  mirror like the fidget), k 0.79; the fidget still takes over after six seconds.
- **hurt**: `HERO_TRANS.hurt` over the 0.3 s pose timer, k 0.90.
- **jab / hook / uppercut: WIRED, MEASURED, PUT BACK.** They drove the string
  for an hour and failed `tests/frames.cjs` — the owner's earlier ruling that
  a blow is a MOVE, not a pose held for the whole swing: the hook is two guard
  cells, six extended cells 0.3% apart, two guard cells; the jab holds two
  dead duplicates in six. The claw strips are the wrong facing with a real
  motion; the punches are the right facing with none, and a still in profile
  reads worse than a motion toward the lens. The claws drive the string again,
  the punches stay on disk unwired, and the facing law stays red on the claws.
  The take that closes both: her guard in the three-quarter, the HEAD turned
  to the target with the far eye foreshortened, and the strike sampled by
  content with the held guard trimmed to one cell — wind-up, contact, recoil,
  return, each a different picture.
- **the facing law on the punches** (`tests/hero.cjs`): the JAB passes
  (eye gap over height 0.090, under the walk's widest 0.099). The HOOK
  (0.113) and the UPPERCUT (0.116) do not: looking at the strips, the BODY
  turns three-quarter to the target from cell 2 / cell 4 on and the arm
  drives screen-right — which is what the claw strips never did — but the
  HEAD stays on the camera, visor square to the lens, both eyes wide. They
  are wired because they are the better strips; the law stays red on them
  and on the burst until a take turns the head with the body: "the head
  turns to the target, the far eye foreshortened toward the near one". That
  sentence is what the next hook / uppercut / burst take needs.
- **the cross and the uppercut, refired, WIRED (code session, 2026-09-05 23:20).**
  Both pass the facing law now (eye gap over height 0.083 and 0.092 against
  the walk's widest 0.099) and both move. They take the second and third hit;
  the jab was not refired and the claw strip keeps the first. One law left on
  the cross: `tests/frames.cjs` reads it as held — cells 3–7 are the fist at
  full extension, five near-identical cells of ten, because the strip was
  sampled EVENLY across 1.6–3.6 s and the take holds the punch out for a
  second. **Re-cut `takes2/hook.mp4` by content** (`auto:10` inside the same
  window): the hold collapses to one cell and the wind-up, snap, contact and
  return get the cells instead. No credits; the take is right, the sampling
  is not. The uppercut passes as cut.
- **jump**: left on `trans_air` — the take is front-three-quarter and the
  house facing is the profile; the three stills are in profile.

**WIRING (code session):** `HERO_GAIT` walk/run over `HERO_STEP_WALK/RUN`
distance-phase like the plates; `idle` as the standing loop (the fidget
strip still plays after `FIDGET_AFTER`); `hurt` over `hurtT`; `jump` over the
air arc if chosen over `trans_air`; the punches over `swingVis` like
`SWING_STRIP`. `k` per strip by `tools/swingk.cjs`. Then `hero gait artbible
frames feel`.

**After her:** the wolves and the cheetah (§2q) go the same way — a rigged
quadruped may rig poorly, so preview before paying for clips.

---

### 2au. HER WALK AND RUN ARE POSES, NOT MOVES — the two gait cycles ✱ FIRE (2026-09-05)

**The owner, reading the state sheet:** *"These are multiple moves instead of
single one like walking and running."* And before it: *"the dynamics of
movement is so bad. How can I make you study how a character should move?"*

He read the sheet correctly. Her walk is three stills (contact, passing,
opposite contact) and her run two (contact, passing; the third benched
off-model, §1i) — each fired on its own as a POSE. A gait is ONE move: a loop
of a whole stride, keyed at contact / down / passing / up on each leg, eight
keys and the in-betweens between them. The frames that make a walk read as
weight (the recoil after the heel lands, the rise over the planted foot) do
not exist on the sheet, and no code can invent them. `docs/GAIT.md` is the
study — what a cycle is, the numbers for her body, and what the code now
holds (the cadence bands in `tests/gait.cjs`) versus what only the plates can
fix (this brief).

**What the code already provides:** a slot, `HERO_GAIT` in js/entities.js —
`{ walk: { key: 'gaitWalk', cells: 0 }, run: { key: 'gaitRun', cells: 0 } }` —
drawn by `drawRoboTrans` and indexed by `stridePh % 4` across the strip, so
the feet keep agreeing with the floor. Zero cells = not fired = the pose cells
draw as now. Fill `cells` and `k`, add the two keys to js/media.js, done.

**TWO TAKES, video, cut by content.** Her body (canon element, ART_BIBLE §2),
the walk's three-quarter profile FACING RIGHT (match `walk_a`, cell 1 of
`assets/characters/hero/states.webp` — same camera height, same distance,
same light), treadmill: she stays centred, the ground scrolls, the camera is
locked. Plain black field, no ground plate, no cast shadow, no text.
One full stride per take — left contact back round to left contact.

1. **`gaitWalk`** — an upright walk. Contact (front heel down, back toe still
   touching), DOWN (knee bends, the body at its lowest, arms at their widest
   counter-swing), PASSING (feet cross under the hips, body rising), UP (pushed
   off the back toe, body at its highest, the free leg swinging through) — on
   each leg. Head level; a bob of a few percent of her height, no more. Two
   steps a second.
2. **`gaitRun`** — the same four keys with an AIRBORNE moment after each
   push-off (both feet off the floor), the whole spine leaned 10–15° forward,
   arms driving rather than swinging, the scarf trailing straight back. The
   stride is LONG: feet spread at least her body height at contact. This is
   the drawing that hides the ground slip a game speed forces (GAIT.md §2) —
   a short-stride run reads as jogging on the spot at 340 px/s. Three steps a
   second.

**Cut** with `tools/vidstrip.cjs auto:12` (a ceiling, not a count — keep what
differs), **measure k** with `tools/swingk.cjs` against `walk_a` / `run_a`
so she stays her size crossing into and out of the loop, **archive** the takes
and the strips under `assets/source/hero/gait/`, and **wire** the two keys.
`tests/gait.cjs` holds the cadence bands either way; `tests/hero.cjs` holds
the facing (every cell must face the same way as the sheet — a cycle that
turns her round mid-stride fails the mirror vote).

---

### 2av. EVERY ATTACK LOOKS AT THE CAMERA — the four swing strips, in profile ✱ RE-FIRE (2026-09-05)

**The owner:** *"When the character hits, it should be looking at whatever
it's heading, not looking at the screen like what you're doing right now."*
Then, with `claw_1.webp` open: *"All of them looking at me instead of turning
to enemy and hit."*

Measured (`tests/hero.cjs`, the attack-facing law): the eye-lights' gap over
the figure's height, which a head turned to the camera makes wide and a head
in the walk's three-quarter profile makes narrow.

| plate | eye gap / height | reads as |
|---|---|---|
| walk_a / walk_c / run_a / run_b | 0.067 – 0.085 | profile, the house facing |
| walk_b (passing, the widest locomotion cell) | 0.099 | the line: ×1.05 = 0.104 |
| **claw_1 strip** (11 cells, median) | **0.113** | the camera |
| **claw_2 strip** (11 cells, median) | **0.131** | the camera |
| **finisher strip** (9 cells, median) | **0.139** | the camera |
| **burst strip** (9 cells, median) | **0.116** | the camera |
| sheet cells claw_1 / claw_2 / finisher / burst | 0.107 – 0.25 | the camera too |

Every strip fails; so do the four pose cells they fall back to. This is not a
wiring fault — a frontal figure cannot be turned into a profile at the blit —
so `tests/hero.cjs` is RED on this law until the re-fire lands, and goes green
on its own when it does.

**RE-FIRE ALL FOUR STRIPS AND THE FOUR SHEET CELLS.** Her body (canon element,
ART_BIBLE §2), the SAME three-quarter profile FACING RIGHT as `walk_a` (cell 1
of `states.webp`) — same camera height, distance and light — and the blow
travels RIGHT, along the direction she faces: the arm and the claw extend
toward the right edge of the frame, the head turned to the target, never to
the viewer. The eyes must read as the profile pair (the far eye foreshortened
toward the near one). Plain black field, no ground, no cast shadow, no text.

- **`swingClaw1`** — guard, wind-up behind the shoulder, the rake forward and
  across, the recovery: the first hit of the combo, six to eleven distinct
  pictures.
- **`swingClaw2`** — the return rake from the other side, arm fully extended
  at the contact frame.
- **`swingFinisher`** — both arms, the overhead double rake that ends the
  combo, the body leaning INTO the target.
- **`swingBurst`** — the charged release: the crouch, the explosive extension,
  the arms flung forward-and-wide rather than wide-to-camera.
- **Sheet cells 13, 14, 15, 17** (`claw_1`, `claw_2`, `finisher`, `burst`) —
  one still each, the contact frame of its strip, so the fallback matches.

Cut by content (`tools/vidstrip.cjs auto:N`), `k` re-measured by
`tools/swingk.cjs` (the `SWING_STRIP` table names its reference cell for each
strip), archived under `assets/source/hero/swing/`, `tools/heroeyes.cjs` re-run
for the four sheet cells so `HERO_EYE` repaints the right pair. The law's
threshold is in the harness, not in this text: a strip whose median cell keeps
its eyes within 0.104 of her height passes.

---

### 2as. TWO OF HER WORDS ARE IN SOMEBODY ELSE'S VOICE ✱ RE-FIRE (2026-09-04)

**The owner, on the idle line:** *"the sound itself, it's grown up more than
childish now, which is not derived from the audio I gave you."*

He is right, and it is measurable off her own voice — no reference take needed,
because the rest of the set IS the reference. Strongest partial below 1200 Hz,
measured on the shipped files:

| in her register | | out of it |
|---|---|---|
| atk1 364 · atk3 386 · release 434 · jump 460 | | **yalla 216** |
| hurtbad 517 · evo 581 · die 653 · win 653 | | **atk2 95** |
| heal 875 · hurt 928 · djump 984 · dash 1172 | | |

Her spoken takes cluster 364–1172 Hz — bright, young, a kitten. `hzd_yalla`
sits at 216 and `hzd_atk2` at **95**, which is a bass grunt in the middle of a
three-hit string whose first and third hits are 364 and 386. A different
character is speaking inside her own combo.

**Re-fire both against her own set** — same speaker, same room, same distance
as `hzd_atk1` and `hzd_atk3`, which are the two takes closest to what the owner
supplied. `atk2` is the MIDDLE hit and should sit between them in effort, not
below both in pitch. Body sounds are exempt and stay as they are: `hzd_purr`,
`hzd_land` and `hzd_charge` are not words and have no register to keep.

`tests/hzdvox.cjs` holds the floor at 300 Hz (her lowest passing word is 364)
and names any take that falls under it, so this cannot land quietly again.

The idle line's TIMING is fixed in code and is not part of this brief: she
fidgets for five seconds before the first word now, and repeats are 14–22 s
apart rather than 7–11.

---

### 2ar. HZD-99's `run_a` CELL IS FACING THE WRONG WAY ✱ RE-FIRE (2026-09-04)

`assets/characters/.../hero_states` cell 3 (`run_a`) was fired facing the
opposite direction from every other cell on the sheet. Every cell there is a
RIGHT-facing body that the renderer mirrors for left; this one is not.

Measured off the sheet, every comparison involving it prefers the MIRROR while
every pair that does not involve it prefers as-is:

| pair | as-is | mirrored |
|---|---|---|
| run_a vs walk_a | 0.500 | **0.678** |
| run_a vs walk_c | 0.417 | **0.558** |
| run_a vs run_b | 0.364 | **0.437** |
| walk_a vs walk_c | 0.676 | 0.398 |

Her run cycle steps `run_a → run_b → run_c`, so one frame in three had her
facing away and then forwards again — the owner's report was "its shape is
moving forward while it's flipping... back and front simultaneously".

**It is corrected in code meanwhile** (`HERO_CELL_MIRROR` in js/entities.js
turns that one cell round where it is blitted), so the game is right now and
this is not urgent. But the SHEET is still wrong, and the correction should not
outlive it: re-fire cell 3 facing the same way as `run_b` and `run_c` — same
body, same camera, same distance, same light, right-facing — and delete the
`HERO_CELL_MIRROR` entry in the same commit. `tests/hero.cjs` measures the
facing of every locomotion cell through that table, so it stays green across
the swap and fails the moment another cell lands backwards.

---

### 2w. THE BURIED MOUTH — the first tunnel's rubble ✱ FIRE ON REBIND (2026-08-23)

**The owner:** *"The first cave or tunnel that I face needs to be covered with
rubbles, and it should emit a sound from within that attracts me to go there…
there should be a rubble. There should be a sound from within that I hear, and
I have to go and hit the rubble to go inside."*

**Everything that is not the pixels shipped in the same commit as this entry.**
The A5 mouth is buried on a fresh save (`GATE_ROOM.A5.rubble`); it refuses the
walk-in and says so; the blade takes it down over six blows, metered by MASS so
every blow removes the same share of the heap; it collapses over 0.6s instead
of blinking off; a new `cave` voice in `npcVoxBuild` calls from behind it with
gain driven purely by distance and muffled by the rock still standing, so it
opens up as she digs. `tests/rubble.cjs` measures all of it, including the
ART_BIBLE §3.3 silhouette rule applied to a structure (worst consecutive state
pair, IoU 0.84 against a 0.86 ceiling) and the §3.4 feet rule (the pile's foot
is within 7 px of the floor her body stands on).

**What is a stand-in is the ROCK.** `drawRubble` in js/game.js draws seeded
eroded boulders with fracture lines and a light leaking between them. It is
honest terrain and it obeys the no-right-angles rule, but it is a procedural
structure, and structures are Higgsfield's. Three plates replace it:

1. **rubble_full** — the heap at rest, completely closing an irregular rock
   opening about 156 px wide and 178 px tall at game scale. Broken slabs and
   scree of the zone-A material: dry grey-brown stone with a few sheets of
   fallen machine plating mixed in, because the roof of a hole in the scrap
   fields is half machine. NO opening visible; a hairline of cold blue-white
   light escaping between two stones near the crown is the only tell.
2. **rubble_half** — the same heap with its top third gone, the crown stones
   scattered at the foot as fresh chips. A gap the width of two stones open at
   the top, the cold light now clearly pouring out of it. The shoulders are
   still packed.
3. **rubble_last** — the last course: two or three heavy base slabs and a low
   scree bank, the opening above them clear. This is what she sees on the blow
   before it goes.

All three: same camera, same distance, same key light (from above and slightly
left, matching the meadow's overcast), on a FLAT NEUTRAL MID-GREY FIELD, the
heap's contact line at the same y in every plate so the code can swap them
without the pile jumping. Aspect as close to 1:1 as the frame set allows.
NEGATIVE: no cave interior painted behind it, no ground plane, no cast shadow,
no grass, no text, no watermark, no pixel grid, no outline, no cel shading.

Wiring is a key check in `drawRubble`: three plates, chosen by
`r.hp / r.max`, drawn through `scenePlate` with the procedural heap as the
fallback it already is. The collapse, the shake, the dust, the light and the
whole hit machine stay where they are.

**And a sound, if the art session is firing audio:** a `hum_cave` loop —
30-60s, seamless, a hollow sub-bass with a slow breath in it and a thin
irregular metallic ring far away inside the rock. `npcVoxBuild` picks up
`MBUF['hum_cave']` automatically and retires the synth voice the moment it
lands; nothing else changes.

**Addendum, same day — THE SEAM.** The rubble machine grew a second customer
in the same commit: `GATE_ROOM` rows may now be ARRAYS of doors (`gateDoors`
in js/game.js), CV1 is the first row to use it, and its second door is a
buried side passage into **CV1B, the Seam** — the tunnel's save point. Its
pile is the same stand-in and it wants the same three plates, in the tunnel's
own rock rather than the meadow's: colder grey, no machine plating, wetter.
Fire `rubble_full/half/last` for zone X alongside the zone-A set, same camera
and contact line, and both mouths key from one wiring line.

---

### 2x. THE SHOP WAS THE WALL — the plane fix, and what it leaves for the plates (2026-08-23)

**The owner, about the first shop:** *"the colors are still in dull faded three
d instead of drawings like the characters. So it's might... the player might
actually miss it. It's not appealing to the… human player to enter."*

**He was reading a number.** Every depth-door structure was drawn inside
`drawBG`, which put it under `bgPlanePass` — the pass that pulls **94% of the
chroma out** of the far plane and multiplies its value to 42%, so the picture
has depth. Measured in A0: the booth's mean saturation was **12.4 against a
backdrop of 11.9**. To within a point and a half, the shop WAS the wall behind
it. ART_BIBLE §9.4 had already written the rule — "the reserved chroma belongs
to the cast and the interactables, not to the wall behind them" — and the booth
was on the wrong side of it.

**Fixed in code, in the same commit as this entry.** `gateDoorNear` splits the
table: anything she walks up to and presses UP at (booth, shrine, forge hood,
carrel, hollow, and every cave mouth) is now drawn in world space immediately
before the standing NPCs, so a stall and the person who runs it take the same
light; the monumental zone gates stay in the painting, which is what they are.
Every one of them also carries the always-on ember the trader's stall had to
itself. `tests/shopread.cjs` measures it by taking the structure away and
comparing the pixels it owned with what was behind them.

**A0 now reads 2.60** (sat 18.3 vs 10.5, value ×2.13). Two other stand-ins came
along for free: the quench hood 1.90, the carrel 1.82, the hollow 1.10.

**What is left is the PLATES, and here are the numbers for whoever fires them:**

| room | structure | pixels that survive contrast | reads |
|---|---|---|---|
| A0 | the trader's stall (fired) | 16 644 | **2.60** |
| C5 | the quench hood (stand-in) | 15 905 | 1.90 |
| D1 | the Sage's carrel (stand-in) | 19 528 | 1.82 |
| E1 | the Nymph's hollow (stand-in) | 16 961 | 1.10 |
| A5 | the first cave mouth (fired) | 36 681 | **0.32** |
| B3 | the Oracle's shrine (stand-in) | **38** | 1.06 |

Two are failures of the ART, not of the wiring:

1. **§2h — THE ORACLE'S SHRINE IS INVISIBLE.** Thirty-eight pixels of it
   survive a contrast test against its own room. It is a dark blue-black
   silhouette standing on the Conduits' dark brown wall, and the two are within
   noise of each other. When the shrine plate is fired it must sit at least
   **40% above the Conduits wall in value** — a lit shrine, lamps burning
   inside it, not a shape cut out of the dark. Warm light will not save it: an
   amber ember in an amber room was tried and measured, and it cancelled.
   Its own light must be COLD (the Oracle is cyan/violet) so that hue as well
   as value separates it from the kingdom.
2. **§2f — THE FIRST CAVE MOUTH READS 0.32.** It is 16% BRIGHTER than the rock
   it is cut into, and a hole is not brighter than the wall. The fired
   `caveMouthA` plate needs a genuinely black throat — the interior at or below
   half the rock's value — with the light confined to a thin rim on the upper
   lip. Every zone's mouth plate takes the same note.

Nothing here changes the wiring: all six already stand in the right plane, and
`tests/shopread.cjs` will hold that. The plates only have to be legible.

---

### 2y. THE MEADOW READ PALE BLUE — the code half, and the plates that are left (2026-08-23)

**The owner, looking at the scrap meadow:** *"This greenery background is giving
me very pale blue vibe instead of vibrant one even though it's in a scrapyard
or whatever. It shouldn't be so electronic. It needs to be even though
electronic, but vibrant, even though all the machines are dead right now."*

**Measured before it was believed.** The wire-grass fringe canvas ALONE is
**49.7 saturation at hue 100** — a true yellow-green, exactly as authored. On
screen it came out at **27.8 at hue 113**. The cinematic grade was innocent:
turning `lightPass` off changed the numbers by 0.1. The loss was a per-blade
alpha that started at **0.55** — a blade at 55% over dark teal rock is 45%
rock, so half the chroma went and the hue was dragged toward the ground it
stands on.

**Fixed in code, same commit.** The alpha floor is 0.86, the greens go a step
up in chroma and a step toward yellow, and every blade now gets a thin OPAQUE
lit core down its middle — which is also the story: in a kingdom where every
machine is dead, the grass is the thing still running. On screen the greenery
is now **36.8 saturation at hue 105**, and `tests/meadow.cjs` holds it by
taking the fringe away and measuring the pixels it owns.

**What is left is the PLATES, with numbers:**

1. **`floraA1` / `floraA2` measure 28 saturation at hue 130.** The blades
   around them are 63 at hue 98. Hue 130 is cyan-green — the sky's half of the
   wheel — so the plants read as part of the backdrop rather than as things
   growing out of the floor, and no compositing change can fix a plate that is
   painted that colour. Re-fire the meadow flora at **45-60 saturation and hue
   90-110**: yellow-green, lit from within, wire and leaf. Keep them
   electronic — this is a machine meadow — but a machine meadow that is ALIVE
   while everything around it is dead. That contrast is the whole image.
2. **The scrap-meadow backdrop is the other half of the pale blue.** It is the
   largest surface in the room and it sets the eye's white point; grass at 37
   against a wall at 12 is already a strong read, but the room will keep its
   "pale blue vibe" until the painting itself has some warmth in the wreckage —
   rust, sodium lamps, oxidised copper — against the cold. Not a re-fire of the
   whole plate necessarily: a warm pass over the near wreck field would do it.

---

### 2z. THE CAVE IS DARK NOW — what that changes for every plate down there (2026-08-23)

`world.js` has called the crystal cave *"the long dark"* since it was written,
and said of its far end *"the pillar SHINING at the end of the dark — the shine
is the guide"*. Neither sentence was true on screen. The cave was lit end to
end like a corridor with the lights on: the beacon terminal she is meant to
walk sixty tiles toward was six pixels of amber in a fully lit magenta room,
and the buried branch into the Seam was exactly as legible as the way on.
Nothing could be a guide, because everything was equally visible.

**Shipped in code:** `drawCaveDark()` — a half-resolution shadow plate in the
zone's own tint with holes punched in it by every light in the room, plus an
additive glow pass on the quality dial. It runs in `cave: 1` rooms only.
`tests/cavedark.cjs` holds it, and every number in it is measured POST-LIFT.

Two findings that bind anything fired for these rooms:

1. **`drawScreenLift` is affine and it flattens everything.** The accessibility
   floor is a `screen` with grey 46 at the default setting — `out = 46 + 0.82 ×
   raw` — so every contrast in a dark room is compressed into the top of the
   range. The first version of the pass took a patch of rock from raw 32 to raw
   13.9, a 57% cut, and the player saw 72 → 57. It now draws AFTER the lift for
   that reason. **A plate judged in a screenshot taken with the lift off is not
   the plate the owner will see.** Anything fired for the caves should be
   checked against the shipped page, not against the raw canvas.
2. **The cave mouths now have a light budget, and it is the opposite of §2f's
   note.** A mouth is a LIGHT SOURCE from inside the cave — daylight leaking
   down the throat, and the way back that is never lost — and a DARK HOLE from
   outside it. Both are already wired (`gateDoors` feeds the light list; a
   buried door under rubble emits nothing until it is broken open, which is the
   rubble's reward stated in light instead of in a toast, measured at 25 → 109).
   §2f's standing note still holds for the OUTSIDE face: black throat, light on
   a thin rim of the upper lip. The plate does not need to paint the spill —
   the pass does that, and a plate that paints its own glow will double it.

**The numbers the room now hits, for whoever fires into it:**

| what | measured |
|---|---|
| far rock, lit vs dark | 61.6 → 29.8 — a 52% cut |
| the unlit floor she still has to read | 29.8 (the harness floor is 22) |
| the ground beside her vs across the room | ×2.8 |
| the beacon's corner, with it and without | 152.9 vs 76.9 — ×2.0 |
| the rock beside the pillar | 104.3 vs 24.0 — ×4.4 |
| the pillar's reach at 300 px | ×1.74, where the beacon is ×1.00 |
| a buried mouth, before and after the rubble | 25.3 → 109.4 |

**What a plate must NOT do down here:** paint its own ambient light. Every
fixture in a cave room already casts — the terminal warm, the pillar cold and
further, the bench warm and small, the sage in his own light, and every animal
a pair of dim red embers before it is an animal. A plate that arrives with a
baked glow gets it twice and the pool goes white.

### 2026-09-06 — continuous motion correction and claw-scratch direction

Owner: replicated body artwork is not continuous motion; change the new jab
study to a CLAW SCRATCH. Canonical Higgsfield references were resolved.
Jab study `813782b0-4a2f-4ad8-bf8f-f966501cf718` was submitted, then superseded
by that direction. The scratch submission was rejected: Private workspace
out of credits. Exact replacement brief: `docs/CLAW_SCRATCH_BRIEF.md`.
No new scratch art has been wired. Do not re-fire the superseded jab.

The content sampler now scans the full action, retains recovery and rejects
weak/replicated sources rather than lowering its threshold. Body/limb ROI
sampling and an unreviewed source-time sidecar accompany each cut.
The existing hook re-cut failed this screen and was not installed.
See `docs/ANIMATION_COMBAT_UPDATE.md` for the code changes and validation.


### Claw scratch retry accepted — 2026-09-06

Owner requested retry. Higgsfield accepted Seedance 2.5, 1080p, 4s, square,
canonical reference, no audio. Job `b936deda-09b2-468c-9a28-5162acaf8fe5`
was pending at submission. Follow `CLAW_SCRATCH_BRIEF.md`; review raw limb
motion, identity, facing and recovery before extraction or integration.
This supersedes the previous credit blocker for this job only.

### Scratch take 1 inspection and correction — 2026-09-06

`b936deda-09b2-468c-9a28-5162acaf8fe5` completed. Raw video and contact
sheet archived under assets/source/hero/scratch-review. Real claw motion,
but raised-paw hold and missing complete return: not integrated. Correction
`24a75599-3590-4edd-addf-0b80ccc65b60` requests contact by 0.9s and a full
return by 2.5s. Owner-facing preview must precede wiring per CLAUDE.md.


### Owner sword storyline correction — 2026-09-06

`docs/SWORD_STORY.md` governs all hero artwork and progression. Scratch takes
are UNARMED opening moves. Armed sets must separately cover single sword,
dual swords with hurricane charge, and connector-joined weapon with returning
throw. The second sword does not automatically grant the connector. Existing
code gaps and acceptance scenarios are recorded in the governing document.


### Gear interface — 2026-09-06

Crest presentation is replaced by physical equipment for CLAWBYTE. See
`GEAR_UPDATE.md`. Existing boot and jetpack assets appear as acquired item
inspection cards alongside the character preview. Future wearable art must
match installed hardware and preserve the unarmed sword-story start; never
paste boot or jet art across the character without reviewed attachment poses.


### Scratch take 2 rejected; unarmed endpoints — 2026-09-06

Take 2 (24a75599-3590-4edd-addf-0b80ccc65b60) is archived but NOT wired:
sword on back and hovering feet violate the opening story. Take 3
(1b300d11-a054-4a5e-8b29-066de26e3644) uses the reviewed, existing unarmed
idle_side.jpg for both start/end frames. Keep camera fixed, feet grounded,
right profile, bare paws and back. Review before extraction or wiring.

Take 3 completed and was inspected: unarmed, returns to idle, prolonged extended-paw hold. Contact sheet archived as `assets/source/hero/scratch-review/take3-contact.jpg`. Candidate only; not wired.

## 2026-09-07 weapon motion review

Five generated motion studies (single, dual, joined, hurricane, scratch) and two revised weapon-reference images completed. Job IDs and permanent source URLs: `assets/source/hero/weapon-review/review.json`. Contact sheets archived beside it. None accepted or wired: long holds, camera-facing dual, missing second joined blade, added tail and incorrect replacement reference geometry remain. No repeated-frame fallback has been installed. Continuous weapon-body animation and owner art review remain required.

### PRIORITY — 2av is half-fixed and the owner is seeing the broken half (2026-09-10)

Owner, unprompted, on the live build: *"I still have the same old cat and the
same old bad move with headbutting even though we pushed new ones... I still
have the old ones."* Checked: not a caching issue — the live page's bytes
match `HEAD` exactly (md5 compared directly). This is §2av's original defect,
still shipping, on the two strips nobody has re-fired successfully yet.

Of the four strips §2av asked for: **`swingClaw2` and `swingFinisher` were
re-fired and now pass** `tests/hero.cjs`'s facing law. `swingClaw1` was never
replaced — the five weapon-review takes above target the sword combo, not the
bare-claw first hit, so it is still the original camera-facing footage.
`swingBurst` WAS re-cut since (`6e642bc`, 24 cells) but the new take **still
fails, and reads worse than before**:

| strip | eye gap / height (median) | vs 0.104 line |
|---|---|---|
| claw_1 (unchanged since 2av) | 0.113 | facing camera |
| burst (re-cut in 6e642bc) | 0.406 | facing camera, badly |

A figure thrusting toward the lens on the charged release is almost certainly
the "headbutting" the owner is describing — it is a claw game with a move that
currently reads as a head-first lunge at the viewer.

**What's actually needed, concretely:**
- `swingClaw1` — the brief in §2av above is unchanged and unfired: guard,
  wind-up behind the shoulder, the rake forward and across, recovery, three-
  quarter profile facing right, blow travels right. Nothing has been generated
  against this brief specifically; the weapon-review takes don't cover it.
- `swingBurst` — the 6e642bc take needs to be looked at directly
  (`assets/source/hero/swing/burst.webp` is the archived source) before
  re-firing again: whatever brief produced it drifted back to camera-facing,
  so re-reading §2av's exact wording ("the arms flung forward-and-wide rather
  than wide-to-camera") before the next generation matters more than another
  blind retry.
- Confirm both with `node tests/hero.cjs` before calling either done — the
  0.104 line is the pass/fail, not a judgment call.

### §2bx. WEAPON-MODE COMBAT ART — single / dual / joined, normal + supercharge — FIRED, AWAITING OWNER REVIEW (2026-09-16)

`SWORD_STORY.md`'s v4.5 status flags this directly: "Weapon-specific
body-animation integration is NOT complete... Five new videos and two
revised reference images were reviewed... defects include framing,
facing, holds and lost/extra blade geometry. None is installed." This
brief re-attempts it as stills (the recipe that actually shipped
claw_1/claw_2/finisher/burst), not video, and pulls beats from the
owner's second reference batch — ChatGPT-generated, archived at
`assets/source/hero/weapon-mode-ref-chatgpt/`, explicitly NOT usable as
art (flat 2D, violates ART_BIBLE §0.0) and used ONLY for pose/beat
composition per the `art-prompts` skill.

**The weapon is not a generic sword.** The identity lock (§ above,
2026-08-14) already settled this: her weapon is the white purifier
crystal, registered as two elements — `purifier-crystal` =
`d0a03e79-2887-4bcd-a209-11732c6754ef` (the single blade) and
`purifier-double` = `bf160a06-9e42-46d0-a9f1-bc7c5dd1fcb5`, which turns
out to already BE the joined double-bladed form (one shaft, a crystal
blade at each end) — so "joined weapon" needed no new prop design, only
her wielding it. "Dual swords" has no dedicated element; those stills
embed `purifier-crystal` once and describe two identical copies, one
per paw, since the established shape is one blade and dual mode is two
of them independently held (not the joined form).

Five stills each, six sequences, 30 total, one Higgsfield batch per
sequence:
- **single-sword normal** (guard/windup/slash1/slash2/recovery) and
  **single-sword supercharge dash** (charge/peak/dash-release/
  dash-contact/recovery)
- **dual-sword normal swirl** (guard/windup/spin-mid/spin-peak/recovery)
  and **dual-sword supercharge cross** (charge/peak/cross-windup/
  cross-release/recovery)
- **joined-weapon normal spin** (guard/windup/spin/release/recovery) and
  **joined-weapon supercharge throw** (charge/peak/throw-release/
  weapon-in-flight-alone/catch-recovery)

Every prompt embeds `hzd99-canon` (body identity) plus the relevant
crystal element, explicitly instructs the generator to IGNORE the
weapon shown in the canon reference photo (its own sword-and-jets
landmine, same as every unarmed brief above) and use only the crystal
element's blade design, and carries "no jet-boot flames" throughout.
Same three-quarter profile facing right as the established swing
strips. Verified before archiving: black background on all 30, no
duplicate poses within any sequence, weapon geometry consistent with
the established crystal design in all three modes.

Contact sheets sent to the owner for review. **Not yet archived, keyed,
composited or wired** — this needs its own routing work first
(`drawRoboSwing` currently selects claw strips without distinguishing
equipped weapon, per `SWORD_STORY.md`'s implementation-gap list), which
is a code-session task once the art itself is approved. Do not key or
commit any of the 30 stills until the owner has signed off.

### §2by. KINGDOM B MOVE STATES — the three conduit moves' art (2026-09-18, kingdom B session)

**Queued, not fired. Art is the ART session's job and Higgsfield's alone**
(CLAUDE.md, ART IS HIGGSFIELD'S) — this brief exists because the moves
shipped in the same commit, per the standing rule that no new thing may be
added without its brief going on the list beside it.

**What shipped without art.** Kingdom B's machines gained three moves
(`FOE_MOVES['surge@B' | 'flier@B' | 'turret@B']` in `js/entities.js`): the
breaker's wave RELAYS off a wall, the survey lens delivers a PACKET to the
floor, the turret spends a metered TRAIN of three. Every one of them warns
first, and every warning is currently **engine-drawn** by `drawConduitFX` —
rings, chevrons, a dashed drop lane, pips. Those are wiring stand-ins and they
are honest ones: `tests/conduits.cjs` renders each of them to an offscreen
canvas and counts the pixels, so a plate that replaces one has a number to
beat, not an opinion.

**The five plates, and what each has to READ as.** Same four-class rules as
§2i (the breaker's own three states), same cut-out discipline, same "no floor,
no ground, no backdrop, no gradient, no vignette" void phrasing that §2j's
failures wrote.

1. **`breakerRepeat`** — the breaker (§2i's machine, `assets/characters/breaker/`)
   in its charge, but as a REPEATER: the three ceramic fins upright and spread
   as in `breakerTell`, PLUS a second insulator ring standing proud around the
   drum, arcing. It must be distinguishable from `breakerTell` at a glance and
   across a room — that difference is the whole warning that this wave comes
   back. Silhouette difference, not colour difference.
2. **`surgeLatch`** — an effect plate, not a machine: the charge wave stopped
   dead against a conduit wall, arcs climbing the wall face, a hard amber core
   at the contact point. Read: *held, about to let go the other way.*
3. **`courierPacket`** — a small braced data cube, maybe 16 px on the drawn
   side: dark shell, corner braces, one amber lamp. It is a THING that falls,
   so it needs weight and a top/bottom; it must not read as a particle or a
   projectile bolt.
4. **`packetSpill`** — what the cube leaves on the floor when it lands: a low
   charge patch, danger red (the hue this game reserves for the floor going
   hostile — the breaker's wave wears it), arcs rather than liquid. It must NOT
   look like the blob's green pool; they are different lessons.
5. **`gunPips`** — the conduit turret's declared count: a three-pip meter that
   fills. This one is the least likely to need a plate at all, and it is listed
   so the ART session can decide that rather than have it decided for them.

**Sizes.** Per the owner's 2026-09-18 note that enemies must read in the hero's
weight class (`EDRAW_ROBO`, `tests/foescale.cjs`), plate 1 is fired to the
breaker's existing scale and nothing here changes a body size.


### §2bz. KINGDOM X MOVE STATES — the Crystal Cache's three moves' art (2026-09-18, kingdom X session)

**Why this is queued and not drawn.** ART IS HIGGSFIELD'S: the three moves
kingdom X filed this session (`facet` / crawler@X, `refract` / hopper@X,
`glint` / bat@X — `FOE_MOVES` in `js/entities.js`) ship with procedural
telegraphs only. Every one of them is a shape drawn with paths — a dashed
amber strip on the floor, a caustic ellipse with a cross in it, a hollow ring
that tightens into a six-point splinter. Those are wiring stand-ins and they
are honest ones: `tests/cachemoves.cjs` drives each state and measures that
the warning fires, that it is harmless while it is only a warning, and that
the thing it promised lands where it was drawn — so a plate that replaces one
has a number to beat rather than an opinion.

**The kingdom's one sentence, because every plate has to carry it.** THE
CRYSTAL CACHE REFRACTS THE ANSWER. Not fire, not frost, not rot: seam crystal
grown THROUGH a machine, bending the line its attack travels. The palette the
code uses is `#8fe8ff` (seam blue, the thing itself) over the reserved amber
`TELL_COL` (the warning). Whatever comes back must keep that split — amber
while it is a promise, seam blue once it is real — because that is the rule
every other kingdom's art is already held to.

**The four plates, and what each has to READ as.** Same four-class rules as
§2i, same cut-out discipline, same "no floor, no ground, no backdrop, no
gradient, no vignette" void phrasing that §2j's failures wrote.

1. **`crawlerFacet`** — the cave crawler (`crawler` body, Cache dressing) in
   its coil, with a SPLIT CRYSTAL FACET grown along the spine and lit. It must
   differ from a plain crawler's coil in SILHOUETTE, not just in colour — the
   growth stands proud of the shell and is the reason this one owns the ground
   behind it. Read: *gathering, and about to throw a second edge backwards.*
2. **`facetLance`** — an effect plate, not a machine: a flat pane of split
   light lying ON the floor, 34 px long, brightest at the ground line and
   fading upward, with two or three hard refraction lines through it. Read:
   *the floor it just left is a blade for a moment.* It must not read as the
   Conduits' charge wave (a thin fast line) or as the Foundry's melt.
3. **`refractMark`** — the painted landing spot: a caustic pool of bent light
   on the ground, an ellipse about 32 px wide with the crystal's own cross
   through it, amber and pulsing. This is the single most important plate on
   this list, because the whole move is the claim that THE FLOOR DOES NOT LIE.
   It has to read as a PLACE at a glance, from across a room, over cave rock.
4. **`glintMote`** — one suspended splinter, ~22 px across, six-pointed and
   sharp-edged, for the airborne hazard a Cache bat sheds down its dive. Two
   states in one sheet if possible: HOLLOW AND AMBER while it arms (it cannot
   touch her yet) and SOLID SEAM-BLUE once it bites. The two states must be
   different SHAPES, not two brightnesses of the same shape — the read has to
   survive being glanced at mid-dive.

**Sizes.** Nothing here changes a body size: per the owner's 2026-09-18 note
that enemies must read in the hero's weight class (`EDRAW_ROBO`,
`tests/foescale.cjs`), plate 1 is fired to the existing crawler scale, and
plates 2-4 are effects measured in the pixel sizes above.


### §2ca. THE CACHE SPAR — the bat's perch in V1, a growth not a lintel (2026-09-19, kingdom X session)

**Why it exists.** Kingdom X's three moves (§2bz) were filed against a roster the
Cache did not have: V1, V1B, V2 and X1 declared no machines, so `glint` /
`facet` / `refract` could never be met. The Cache now has them — a bat and a
hopper in V1, a hopper and a crawler in V2, V1B (the Kerf's home) and X1
(PRISM's arena) untouched; `tests/cacheroster.cjs` measures the wiring on
machines the rooms actually spawn. The bat is the reason for this plate: a bat
dives from where it hangs, the crystal cave hangs its bats at row 6 under
carved rock, and a 17-row frame room's roof is nine rows too high for a dive
to ever reach the floor. So V1 grows a SPAR of seam crystal down from its roof
over the ledge (`spar()` in `js/world.js`, columns 6..14, four rows deep at
the crest, thinning to nothing at both shoulders) and the bat hangs under it.

**What it has to READ as.** NO RIGHT ANGLES and the mimic rule both bind: the
spar is an OBJECT of the Cache's own backdrop — the same seam crystal the
Kerf cuts (§2aq's split stone), the same `#8fe8ff` seam blue the moves use —
grown through the rock of the roof and hanging as one cluster. Not a
stalactite of plain stone, not a chandelier of separate needles: one growth,
faceted, heaviest in the middle, with its underside a broken profile a bat can
hang under. Cut-out, void phrasing per §2j: no ceiling, no backdrop, no
gradient, no vignette. Read at a glance: *the roof is grown through here, and
something is hanging under it.*

**Size and fit.** The procedural stand-in is 9 tiles wide and 4 deep (288 ×
128 px at TILE 32), contiguous with the roof row so the surface curve reads it
as ceiling. A plate is fired to that footprint and hung from row 1; nothing
about it changes the collision profile, which stays `spar()`'s heap. If the
plate wants to be taller or wider the tile profile is changed to match it,
never the other way round — the bat's hang is measured against the tiles.

**Wiring note.** `spar()` returns its per-column profile the same way `mound()`
does, so the plate is keyed to the room the way the meadow's mounds are. One
plate, one room; if a second Cache room ever needs a perch it reuses this one.

## 2cb. NULLFANG, A LION THAT MOVES LIKE ONE — four strips ✱ NEW 2026-09-27

**Owner, 2026-09-27:** "for the first stage the lion I need you to get inspired
from the Lion King game — the lion motion, movement, jump, hit etc, especially
when Simba got bigger."

What that asks for is WEIGHT AND CONTINUITY: a grown lion that is always
moving, whose leap is a committed arc with the whole body extended, whose
strikes carry the shoulders into them, and who visibly takes a hit. **Take the
motion principles only.** Do NOT reproduce, trace or evoke any Disney
character, design, colour scheme or frame — NULLFANG is our ivory-and-violet
machine lion (assets/characters/beast/, the parts atlas) and stays exactly that.
Every prompt anchors to his existing strips as the SHAPE/STYLE reference
(art-prompts skill §1–§2), side view facing LEFT, same scale as the archived first-take stalk strip (`assets/source/beast/stalk.webp`).

Code already shipped the weight it can (2026-09-27, GLOBAL_REGISTRY changelog):
a real ballistic leap (apex 129–176 px, 0.62–0.88 s), the body pitching along
the arc, a touchdown squash, a breathing idle, a prowl paced to ground speed,
a follow-through lurch on the swipe. What code cannot do is draw poses the
current strips do not contain. These four strips are those poses:

| # | strip key (slot) | cells | the beats | replaces / adds |
|---|---|---|---|---|
| 1 | `beastGallop` | 12 | a true run cycle — gather, full extension, both forepaws reaching, hind legs driving; the spine flexes | new: a `run` state between prowl and pounce |
| 2 | `beastLeap` v2 | 12 | coil (0–3), launch with hind legs straightening (4), **full-body extension mid-air, forepaws reaching forward, tail streaming** (5–7), forepaws down (8), landing absorb (9–11) | the pounce's 3 airborne cells become 3 real ones |
| 3 | `beastRearSwipe` | 12 | rise onto the hind legs (0–4, the tell), a two-paw downward rake (5–8), drop back to all fours (9–11) | a phase-two variant of `swipe`, silhouette distinct from the one-paw swipe |
| 4 | `beastHurt` | 6 | a recoil: head snapped back, forequarters lifting, one paw off the ground, back to stance | draws when a hit lands (today the body only flashes) |

Each cell: pure black background, whole body in frame, feet on the cell
floor at the same line in every cell, no ground plane, no cast shadow, no
dust, no effects (the engine draws those), no text. Palette named in every
prompt: ivory armour plates, graphite joints, violet virus light in the seams,
amber only where the existing strips put it. Negatives: no pixel grid, no
outline, no cel shading, no Disney likeness, no cartoon face.

Wiring (code session, when fired and approved): `BEAST_STRIP` in js/beast.js
takes each key; #2 replaces `pounce` `from/to` with the air cells indexed by
arc progress (`b.leapT0`); #1 needs a `run` state in the glitch step logic;
#3 and #4 need their states. `tests/artbible.cjs` measures silhouettes and
feet; `tests/openings.cjs` must stay green for every move touched.

## 2cc. THE ROSTER WALKS — walk and run strips per creature, and a body for every opening ✱ NEW 2026-10-08 (code session, enemy motion pass) — §i-vii FIRED + WIRED 2026-10-09; §viii optional

**Why.** The owner's study (plan §1): *"Enemies look like paper because they are
single still images being slid around … Code fixes the motion; real walk and run
frames need art."* The code half shipped with this brief: every machine now
knows when it is on the floor, accelerates, brakes and turns on its feet, flies
the same path at any frame rate, and clocks its stride by FLOOR COVERED, not by
time (`tests/enemygait.cjs`). Every attack also has a wind-up and a recovery
silhouette (`tests/artbible.cjs`, the ENEMY cast) — but the recoveries of the
pack, the hopper's landing and the sage's exhale are an existing plate RE-POSED
by a transform (`BEAST_RECOVER` in js/wolves.js, `ATLAS_POSE` in js/atlas.js),
which ART_BIBLE §3.3 rightly calls a stand-in. Two drawings cannot make a walk
and one cannot make a recovery. These strips are the art half. **Owner reviews
every strip before it is keyed; credits are his.**

**Rules for every strip below** (ART_BIBLE §3.2, §2q, the §1 paired-paw rule's
spirit): pure black background, subject only, NO ground plane, NO cast shadow,
NO dust, NO motion blur, no text. Side view facing **LEFT**, the house facing of
every plate in js/wolves.js. Identity-locked to the wired plate named for each
(same animal, same palette, same key light, same scale) — fire cell 0 against
that plate, then every later cell against cell 0. Square cells laid out as ONE
horizontal strip, subject bottom-aligned and centred on the cell floor, **feet on
the same line in every cell** (the `tools/vidstrip.cjs` contract `drawStripCell`
reads). Overlay consecutive cells before keying: **all four legs must differ
cell to cell** — a cycle where one limb moves reads as one leg pumping while the
body glides (§2q, the owner's own words). Palette named in words in every
prompt; negatives stated.

**How the code will play them (so the stride in the art matches the floor).**
The cycle is driven by distance, not time: `wolfPose` banks floor covered in
half-steps of `STRIDE` (30 px walking) / `STRIDE_RUN` (46 px running; ×1.22 for
the cheetah). A full strip is ONE full stride cycle = two half-steps = **60 px
of floor walking, 92 px running (112 px cheetah)** at the drawn size, so the
planted paw must travel backward across the cell by that much over the cycle
(at the plate scale: the wolf draws 2.35 hitbox heights = 47 px tall, the
cheetah 2.10 = 42 px). A paw that slides against that number is the moonwalk
again, in the art.

### 2cc-0. THE PACK, FILMED WHOLE — the owner's new wolf design (2026-10-09)

**FIRED + WIRED 2026-10-09.** Twelve strips, every state the pack has, cut at
one scale and one floor line from eleven Seedance takes off one green start
plate: `wolfIdle6` (rest, 2 s breath loop), `wolfProwl8` (walk, distance
clocked), `wolfGallop6` (run), `wolfCoil6` (the crawler's tell, once over
coilT), `wolfBite6` (its lunge, once over lungeT), `wolfCrouch4` (the hopper's
tell), `wolfLeap6` (airborne, by vertical velocity), `wolfLanding4`,
`wolfRecoil6` (knock-back; its first three cells are the flinch on a hit),
`wolfPant6` (winded loop), `wolfPurify6` + `wolfSit6` (the tamed pack). Eye
anchors per cell in `assets/eyes.json`; the infection smoke stays runtime-only.
Measured by `tests/wolves.cjs` (scale, floor, per-cell silhouette) and
`tests/infection-eyes.cjs`. §2cc-i and §2cc-iii below are SUPERSEDED for the
wolf (their files are deleted); they still stand for the cheetah.

**ALPHA RE-FIRE LANDED 2026-10-09:** the dedicated `assets/characters/alpha/`
rest, prowl, roar, howl, leap, air, claw, bite, clinch and yield strips replace
the old animal across its authored states. Preserve these strips and their
purple runtime infection treatment; this paragraph is not a regeneration brief.

### 2cc-0b. THE PACK'S AGGRESSIVE SET — FIRED AND WIRED 2026-11-15, AWAITING OWNER REVIEW (code session, owner's order)

Owner: "do the same thing as you did for the lion ... find wolves, see how they
move, how they attack, how they roll, and replicate it with the wolves that we
have as robots ... concentrate on the aggressive attacking moods of the wolf."

| strip | cells | from | what it is |
|---|---|---|---|
| `wolfSnarl8` | 8 | attack take c06f371f | the threat display that opens a hunt |
| `wolfLunge6` | 6 | attack take | the lunge, jaws open — replaces the standing snap as the bite |
| `wolfThrash8` | 8 | attack take | a bite that landed, held and worried |
| `wolfBay6` | 6 | roll take f0e730f2 | the low snarl it holds while it waits on her |
| `wolfRoll12` | 12 | roll take | thrown off its feet: over its back and up |
| `wolfStalk10` | 10 | stalk take f87a5ff6 | the hunting walk |
| `wolfCharge8` | 8 | stalk take | the rush |

Motion references (realistic wolf, generated, never shipped): attack 4193cd78,
stalk aebfcfec, roll 70f5993a. Six jobs, 168 credits. Archive, prompts and cut
spec: `assets/source/beasts/wolf3/`. Behaviour: `js/wolfhunt.js`; measured by
`tests/wolf-hunt.cjs`. Not yet re-filmed and still the first set: the idle, the
patrol prowl, the coil (its amber is in the art), the hopper's crouch / leap /
landing, the pant, the recoil.


### 2cc-0c. THE DIVE — FIRED AND WIRED 2026-11-15, AWAITING OWNER REVIEW (code session, owner's order)

Owner, 2026-11-15, in three messages: the down-strike "should have its own
graphics... the Superman pose where she hits the floor"; then, on seeing the
fist, "going down should be with a claw, not just a fist. The motion is correct,
but it needs to show the cat's claw with an after effect of the same blue...
radiating blue going upward... just like a meteor coming down, but blue with a
claw. Also create the same motion or different motion for swords, but the same
concept"; and "the 3 lines you created is working with a slash, not with going
down... Create its own VFX."

- **Fired (Higgsfield, GPT Image 2.6, canon element embedded):** four 4x2
  sheets — claws, single blade, twin blades, joined blade — on the fist take's
  motion, each blade copied from her own swing strip. Jobs, prompts and the cut:
  `assets/source/hero/plunge/prompts.json`.
- **Wired:** `hero/swing/down.webp` (claws) and `hero/swing/down_{single,dual,
  joined}.webp` (`HERO_PLUNGE`, js/entities.js); eight cells each — tuck, dive,
  two falling cells held for as long as she falls, landed, held, rising, standing.
- **The blue is code** (additive light, the channel the art rules leave to us):
  `drawPlungeMeteor` on the way down, `drawPlungeImpact` and `plungeLand` where
  she lands. The claw rake's three crescents are no longer drawn on a dive.
- **Measured:** `tests/plunge.cjs`.
- **Owner's eye still owed** on all four strips and on the effect.

### 2cc-i. THE WOLF — `wolfWalk` (8 cells) and `wolfRun` (6 cells)

**FIRED + WIRED 2026-10-09 (code session, owner's order "use Higgsfield for the complete artwork").** `wolf_walk8.webp` (8×192, 62 KB) and `wolf_run6.webp` (6×192, 53 KB), keys `wolfWalk8` / `wolfRun6`, drawn by `drawBeastPlate` as one cell of a real stride on the distance-driven phase; the rest plate is the fallback while a strip loads (the two-plate walk pair was deleted 2026-10-09). Takes and the uniqueness numbers: `assets/source/README.md`, `beasts/cycles/`.

Identity: `wolfRest` (assets/characters/beasts/) and the archived walk plate `assets/source/beasts/wolf_walka.jpg`. Palette:
gunmetal plates over dark graphite, red optic, cyan seam light — as wired.

- **wolfWalk ×8** — a four-beat lateral walk, two contacts per side:
  0 left-fore + right-hind contact (diagonal pair reaching), 1 down (weight
  onto them, back dips), 2 passing (the other diagonal swings under the
  body), 3 up (push-off, back highest), 4 right-fore + left-hind contact
  (mirror of 0), 5 down, 6 passing, 7 up. Head level and steady; the tail
  counter-sways a little against the hips.
- **wolfRun ×6** — a bound (docs/MOVEMENT_SOURCES.md §2, the CC0 wolf's
  6-frame run): 0 hind legs driving off behind, forelegs reaching far forward
  (full extension), 1 forepaws strike, 2 forelegs pull under, back FLEXED into
  an arch (gather), 3 **suspension — all four paws off the floor, folded
  under**, 4 hind paws strike ahead of where the fore left, 5 push-off into 0.
  This replaces the §2q run PAIR (`wolfRunA/B`): six cells, not two.

### 2cc-ii. THE CHEETAH — `cheetahWalk` (8) and `cheetahRun` (6)

**FIRED + WIRED 2026-10-09.** `cheetah_walk8.webp` (8×192, 62 KB) and `cheetah_run6.webp` (6×192, 34 KB) — the gallop came back with both suspensions; keys `cheetahWalk8` / `cheetahRun6`, wired as the wolf's.

Identity: `cheetahRest` (the gold unit — §2q found the walk pair drifted into
two other machines; lock to the REST plate). Palette: brushed gold and tan
plating, dark spine, amber-free eye (amber is the telegraph's).

- **cheetahWalk ×8** — the same four-beat structure as the wolf, longer and
  lower: shoulder blades visibly rolling over the top line, head carried below
  the shoulders.
- **cheetahRun ×6** — a rotary gallop with TWO suspensions, longer reach than
  the wolf, deeper back flexion: 0 extended suspension (all legs stretched
  out), 1 hind lead strikes, 2 hind trail strikes, 3 gathered suspension (all
  legs folded under, spine coiled hard), 4 fore lead strikes, 5 fore trail
  pushes off into 0.

### 2cc-iii. THE PACK'S OPENINGS — `wolfWinded` / `cheetahWinded` (6, loop) and `wolfLand` / `cheetahLand` (4, once)

**FIRED + WIRED 2026-10-09.** `wolf_winded6` / `cheetah_winded6` (6×192, 62 / 54 KB) and `wolf_land4` / `cheetah_land4` (4×192, 29 / 27 KB). The first winded takes panted too gently (6 cells only 0.7-1.0% apart — copies) and were re-fired with the heave spelled out (now ≥ 5.3%); the first wolf landing leapt out of frame and flashed white and was re-fired as a short hop. The landing is cut at hand-picked beats (`VIDSTRIP_TIMES`: strike on the first frame the paws are down, fold, lowest, half-risen). `drawBeastPlate` plays winded as a loop on the sim clock (one breath per 0.6 s) and land once across the landing timer; `BEAST_RECOVER` is now only the fallback while they load.

These replace the re-posed rest plate (`BEAST_RECOVER`) the code draws today.
- **Winded ×6, looping** — after the lunge: head hung BELOW the shoulder line,
  forelegs splayed a little wide, back sagging, flanks heaving (cells 0-5 are
  one breath: in over 0-2, out over 3-5). Nothing coiled, nothing pointed at
  her — it must read as SPENT from across a room. Its silhouette must differ
  from the coil plate (`wolfCoil` / `cheetahWarn`): coil is low and FORWARD,
  winded is low and SLACK.
- **Land ×4, once** — the hopper touching down from its leap: 0 forepaws
  strike with legs nearly straight, 1 elbows and hocks fold deep, chest almost
  to the floor, 2 lowest point, 3 half-risen, still heavy. Feet on the cell
  floor in every cell.

### 2cc-iv. THE GUARD — `guardWalk` (8)

**FIRED + WIRED 2026-10-09.** `roster/guard_walk8.webp` (8×192, 79 KB), key `guardWalk8`, two heavy steps under a steady plate (cells ≥ 8.1% apart). `drawRosterWalk` (entities.js) routes a walking guard through it on the turntable's own gait clock (walkD, one cycle per two `ATLAS_STRIDE`s) once it is settled into a heading; turns, tells and the shed plate stay on the turntable. It takes the npcs sheet's pop grade (lift 0.45) so the body does not change colour when it starts walking.

Identity: the guard row of `npc_6yaw.png` (row 6), in profile facing LEFT, the
riot plate carried UP on its leading side, red sensor slit, hazard striping on
the plate edge. A heavy two-legged mech walk: 0 lead foot plants, 1 weight
drops through the hip, 2 trail foot passes, 3 rise; 4-7 the mirror. The plate
does NOT bob with the body — it is held steady (a shield bearer keeps the
shield still and walks under it). **Class note for the wiring session:** the
guard is ART_BIBLE class C (one turnaround, no per-state art); a walk strip
promotes it, and `Enemy.draw` must route the guard through `drawStripCell`
while walking and keep the turnaround for turns. Until wired, the atlas rig's
distance-clocked cut-out walk stays.

### 2cc-v. THE BLOB — `blobCrawl` (8)

**FIRED + WIRED 2026-10-09.** `roster/blob_crawl8.webp` (8×192, 69 KB), key `blobCrawl8` — the shipped roster blob walks on stone legs, so the strip is that blob's leg ripple, not a legless roll (cells ≥ 4.8% apart). The roster sheet's colour/form/rim grade is baked into the file and the pop grade applied at draw, matching the turntable; the drip tell and rebound stay on the turntable's deformation.

Identity: the blob row of the roster atlas (molten mass, slag crust, red core).
A peristaltic roll: 0 mass gathered at the rear, 1-2 the front edge flows
forward and thins, 3 the bulk rolls over its own leading edge, 4-6 the rear
draws up after it, 7 settled. No legs appearing; the contact edge stays on the
floor line in every cell; the core light rides the bulk. The drip tell and its
rebound stay code deformation — this is the travel only.

### 2cc-vi. THE FLYING MINION — `talonMiniCruise` (8) and `talonMiniChase` (6)

**FIRED + WIRED 2026-10-09.** `talon/chase6.webp` (6×192, 41 KB, cells ≥ 32% apart), `talon/cruise8.webp` (8×192, 67 KB, cells ≥ 25% apart), `talon/perch.webp` (one 256 cell). Seedance turned the three-quarter plate FRONT-ON in flight, which is how the mini was always drawn (and banked), so it is kept front-on. The first cruise take clipped its wingtips on every downstroke and was re-fired from a smaller-framed start plate. `tools/vidstrip.cjs` grew `VIDSTRIP_FLOAT=1` for fliers: no floor line clipping the downstroke, and shed flecks dropped.

Identity: the small TALONHOST (`eagleParts`, the `pDown`/`pUp` figures the mini
flaps between today). Three-quarter side view facing LEFT, so it can face its
travel (the code mirrors it).
- **Cruise ×8** — a full wing-beat at patrol pace: power stroke over 0-2
  (snapping down fast), glide 3, slow recovery 4-7 (wings sweeping up). Body
  level, talons tucked.
- **Chase ×6** — the pursuit beat: shorter, harder strokes, body pitched nose-
  down toward its quarry, talons half-dropped.
- **Plus one cell, `talonMiniPerch`** — sat on a ledge, wings folded, talons
  gripping the floor line (today the code borrows the boss's `pRest`).

### 2cc-vii. THE BAT — `batFlight` (6) and THE SAGE — `sageWalk` (8)

**FIRED + WIRED 2026-10-09.** `bat/flight6.webp` (6×192, 43 KB, cells ≥ 18.5% apart) on the same 18 rad/s beat the two plates alternated on; `sage/walk8.webp` (8×192, 34 KB, ≥ 9.8%) clocked by floor covered; `sage/exhale.webp` (one 256 cell) replaces the bow transform. Also fixed: the flap plates face LEFT and the dive RIGHT, and one shared mirror rule had flown the flapping bat backwards between dives — facing is per plate now.

- **batFlight ×6** — identity `batFlapUp`/`batFlapDn` (§2d): a full flap,
  wings fully up (0), sweeping down (1-2), fully down (3), recovering (4-5).
  Replaces the two-plate flap the stride counter alternates today.
- **sageWalk ×8** — identity `sageStand`: the duelist's measured step, robe
  hem swinging, hood steady, ember eyes level; 0 lead foot forward under the
  hem … 4 the other. Plus **`sageExhale` ×1**: bowed forward over the spent
  breath, shoulders sunk, sleeves hanging — replaces the code's bow transform
  on the standing plate.

### 2cc-viii. OPTIONAL RE-FIRE — the kingdom machines' spent plates

The four rooted machines (breaker, kiln vent, rime coil, nest snare) have
authored rest / tell / spent plates (§2i, §2l, §2n, §2p) and do not walk — no
strip is needed. Their SPENT plates sit close to rest in silhouette (measured
rest/spent IoU 0.61-0.86, held to the authored-plate ceiling of 0.95, where the
code-posed roster is held to 0.86). If any is re-fired, push the spent plate
FURTHER from rest: fins/petals/crown drooped flat and the body slumped a
quarter lower, so the opening reads from across a room.

**The turret and the four rooted machines are deliberately absent from the
walk/run list:** they are bolted where they stand; their motion is the sweep,
the lock and the recoil, which the code poses.

### 2cc-ix. THE BOUND BODY — `wolfDown` (4, hold) ✱ NEW 2026-10-16 (code session, owner's A2 note)

Owner, on the A2 screenshot: *"If the enemy is waiting to be cleansed, it should
be down on the floor and crouched or sleeping or whatever naturally defeated
position, not standing still like a mannequin."* Wired today as a STAND-IN: a
disabled wolf holds cell 0 of `wolfCrouch4` under a flattening transform
(`WOLF_ART.down`, `BEAST_RECOVER.down` in js/wolves.js), and every other bound
machine slumps via `foeDrawDown` in js/foeread.js. A take of its own replaces it.

- **Subject:** the owner's 2026-10-09 wolf (canon from §2cc-0), lying on its
  side/belly on the floor, legs folded under, head resting on the forepaws, the
  infection light in its eyes dimmed to an ember, chest rising — asleep, beaten,
  waiting. Facing LEFT like every plate in the pack.
- **Strip:** 4 cells, a slow breath (chest up / hold / down / hold), same cell
  size and floor line as `wolfCrouch4`, so `wolfStrip('wolfDown4', 4, 97)` drops in.
- **Negatives:** no blood, no broken parts lying apart, no standing pose, no
  ground shadow or floor drawn, no outline, pure black background.
- **Wiring:** replace `wolfCrouch4` in `WOLF_ART.down`, delete the `hold` and
  `BEAST_RECOVER.down` flattening; `tests/artbible.cjs` feet rule applies.
- **Cheetah:** the same brief for `cheetahDown4` once the wolf take is approved.

### 2r-iii. THE DEN TOOLBOX ×2, and the two comic panels round it ✔ LANDED 2026-11-15 (owner's order, fired and wired by the code session the same day)

**The order, in his words:** *"the hero is looking in the drawers for the battery
when it's actually in the toolbox down. You need to change it."* — *"improve the
art of the toolbox to make it show uniquely on the ground when I enter the room.
Make it shiny ... to blend with the ground, but in a unique way to direct the
player there."* — *"Differentiate between a toolbox and working station for the
NPC. This is the working table station, not the toolbox."*

**What it is:** the chest `it:batt` in A0B was the generic brown procedural chest,
the words called it a drawer, and the comic drew a waist-high drawer. It is now
one object everywhere: a small **oxblood-red steel toolbox** with brass latches
and corner caps, on the floor at Ratchet's LEFT. The work table (§2r) is a
different object on his right and is untouched.

- **Plates** (nano_banana_pro 2k, 4:3): `assets/backgrounds/toolbox.webp` — shut,
  the lid a finger ajar, the battery's cyan leaking under it (job `b039228b`);
  `assets/backgrounds/toolbox_open.webp` — the same box, lid up, empty, dark
  (job `4995abaa`, the closed plate as its reference). Cut on one scale with one
  right edge and one floor line. 8 credits with the refused takes.
- **Wired:** `denToolbox` / `denToolboxOpen` in js/media.js; `drawDenToolbox` in
  js/game.js draws them BY WIDTH (60 px) on the heightfield she stands on. The
  light is ours and is the direction: a cyan pool on the floorboards and the seam
  both breathing, a brass glint whose first flash comes half a second after she
  walks in, a mote now and then, and a cyan `lightAt` reaching further than a
  chest's gold latch. All of it stops when the battery is out. `G.artProbe`
  suppresses the ground light. The generic chest stands in until the plate decodes.
- **Panels** (nano_banana_pro 2k, 16:9, drawn from the plate, the old panel handed
  back as "this is wrong about where the battery is"): `game/toolbox.webp`
  replaces `game/drawer.webp` in the `drawer` sequence (job `7a08eab6`);
  `game/l_cell.webp` redrawn in place — he lowers it into the toolbox (job
  `95691dc4`). 8 credits.
- **Words:** drawer → toolbox in all five languages (letter, hint, card, captions),
  docs/STORY_SCRIPT.md §2.4, docs/MANHWA_EVENT_MAP.md, and the p07 row of the
  manhua ruling in docs/MANHUA.md.
- **Measured by** tests/toolbox.cjs. Archive: `assets/source/den/toolbox/`,
  `assets/source/manhua/ch1/game/toolbox-2026-11-15.json`.
- **Open:** every OTHER chest in the game is still the procedural stand-in (its
  plate is not briefed here); the lettered manhua page p07 does not show the box
  at all and waits on the owner's ruling like the rest of that list.

### 2r-ii. RATCHET, REPAINTED AS METAL — the seven plates + `ratchetLoop` ✔ LANDED 2026-11-15 (fired and wired by the code session on the owner's "finish it all properly"; brief 2026-11-14)

Owner, on the A0B screenshot: *"The NPC is not well defined. The characters'
features are not showing correctly, just like the others. It looks like scrap of
metal blended with the background. It does not have its own identity or presence
in the screen. The colors are very dull, needs to be brighter, richer in color,
and give it the metallic, nice metallic tint color with a little bit of rust, a
little bit of shine here and there, make it more lively."*

Wired today, render-side, on the art he already has: `NPC_LOOK` (brightness /
saturation / contrast around every live machine NPC) and `npcSheen` (his own
highlights under a slow travelling band) in js/media.js. That gives him presence;
it cannot give him a SECOND COLOUR. His plates are one copper from head to boot,
and that is the half only a repaint fixes.

- **Subject:** the same Ratchet, same seven poses and the six-cell work loop
  (`work_1, work_2, tic, notice, talk_1, talk_2, vent`, `work_loop_six`) — shape
  taken from the current plates exactly (art-prompts §1: SHAPE from the plate,
  STYLE from the words; restyle `talk_1` first and use it as the style anchor).
- **Palette, in words:** polished warm copper body plates; darker oiled bronze
  joints; brushed steel on the pack frame, bolts and tools; a dull teal-green
  verdigris in the seams and a few patches of orange-brown RUST on the belly
  plate, one shoulder and the boot rims — a little, not a wreck; hard white-gold
  specular highlights on every curved plate, one committed key light from upper
  right (his own lamp); eyes a bright amber-yellow glow. Clean readable face: the
  two round eye lenses and the jaw line must read at 150 px tall.
- **Negatives:** no cyan/white outline halo (the current plates carry one), no
  flat single-hue copper, no pixel grid, no cel outline, no background, no floor,
  no cast shadow, pure black backdrop, whole figure in frame.
- **Wiring:** drop-in over `assets/characters/npc/ratchet/*.webp`; then
  `node tools/lowres.cjs && node build.cjs`, `node tests/run.cjs tinker artbible`.
  Re-judge `NPC_LOOK` against the new plates — it may want to come down once the
  paint itself is rich.
- **The others:** the owner said "just like the others" — once Ratchet's take is
  approved, the same palette brief runs for `servoLoop`, `patchLoop`, `lumenLoop`.
- **FIRED 2026-11-14, AWAITING THE OWNER'S PICK (code session, on his "finish it
  all properly").** The style anchor only — `talk_1`, Nano Banana Pro, 2k, 1:1,
  the current plate as the shape reference, the palette above in words. Two takes,
  Higgsfield jobs `0f440ce1-02d6-4a00-a7e9-0e64bad2810b` (A) and
  `368b40e6-3ce8-437f-8229-f3a8c3e65736` (B), 4 credits. Both held his outline
  (aspect 0.698 against the plate's 0.700), both carry the steel pack, verdigris
  seams, rust on belly/shoulder/boots and lit amber lenses. Shown to him in the
  den at game scale with and without `NPC_LOOK`. NOT keyed, NOT archived, NOT in
  the game: the other six plates and the loop fire from whichever he approves.
  Keying note for whoever lands it: the plate has two ENCLOSED pockets of the
  black field (hand-to-helmet, arm-to-hip) that `tools/blackkey.cjs`'s border
  flood leaves in — they need a second pass.
- **LANDED 2026-11-15 — ELEVEN IMAGES, NOT SEVEN.** The owner was shown the
  A/B board and answered twice with "finish it all properly"; take A is the
  anchor on the code session's pick, said to him plainly in the report, and every
  replaced file is kept so his refusal costs one file copy. The brief above
  counted seven plates and the loop; the den actually draws eleven pictures of
  him, and one left unpainted would have changed his metal mid-scene: the seven
  plates, `ratchet_resting` (eyes DARK — he is switched off), the dialogue bust,
  `work_loop_six` and `wrist_release` (both the owner's own 2026-09-24 strips,
  repainted in place; originals kept byte for byte as `supplied.webp` beside
  their manifests). Ten fired in one batch against the old plate (shape) and
  anchor A (finish): jobs e25d0e70 · 2d15ecaf · 2df214e0 · 5ca29ddb · 54689366 ·
  55e8a46b · d652f7cb · d4c154da · 5e03604a, and `wrist_release` twice (36c98f32
  came back on white; faadea7f is the one in the game). 24 credits with the two
  anchor takes. Cut by `tools/reframe.cjs` (new): every plate and every strip
  cell held its aspect within 1%. Archive `assets/source/ratchet/metal/`,
  previous plates `assets/source/ratchet/pre-metal/`.
- **`NPC_LOOK` re-judged, as the wiring note asked:** it overcooked the repaint
  (the belly clipped to one orange). `NPC_LOOK_PAINTED.ratchet` in js/media.js is
  the gentler look a repainted NPC wears, with a quieter sheen; the other three
  keep the full one until their own repaint lands and then move into that table.
- **Still open under this brief:** `servoLoop`, `patchLoop`, `lumenLoop` — the
  same palette brief, the same two-reference method, `talk_1` of each first.
  And the repair board's own picture of him (`assets/source/repair-parts`) is
  the old copper; it is a close-up of an open chest and reads as the same
  machine, but it is the next place a sharp eye will find the old paint.

### 1-imp. SHE RUNS OUT OF PATIENCE — `heroImpatient` (8, loop) ✔ LANDED 2026-11-15 (bare costume; code session, owner's order)

Owner: *"Look for how Sonic used to stamp with his feet and cross his hand when
he's idle and waiting, and give the character the same move when it says yalla."*

Wired today: the patience clock itself (js/entities.js `heroOccupied`) — "yalla"
and the fidget now come only out of real idleness, never out of a conversation,
a lesson, a toast or a reward. What the fidget strip CANNOT do is this pose: its
eight cells are all front-on, arms at her sides (assets/characters/hero/fidget.webp).
The crossed arms and the tapping foot are a new strip.

- **Subject:** HZD-99, canon element `<<<467c8e08-8161-483f-a4cf-439875ff04e2>>>`
  embedded in every plate (ART_BIBLE §2). Three-quarter view toward camera,
  ARMS CROSSED over her chest, weight on the back leg, head tipped a few degrees,
  visor eyes half-lidded / flat — unimpressed, waiting. The front foot TAPS: heel
  planted, toe up, toe down.
- **Strip:** 8 cells, one row, same cell size and floor line as `fidget.webp`
  (so `drawStripCell('heroImpatient', cell, 8, …)` drops in at HERO_FLOOR):
  0 settle into the cross · 1 toe up · 2 toe down (small dust tick at the toe) ·
  3 toe up · 4 toe down · 5 toe up · 6 toe down, a glance at the camera ·
  7 hold, one ear flick. Cells 1–6 are the tap and must differ ONLY in the foot,
  the scarf tip and the ear — the body does not pump between them (art-prompts §3).
- **Costumes:** bare first (the opening); then one per weapon tier with the blade
  on her back, as the gate clips are done (`GATE_CLIP_ARMED`).
- **Negatives:** no arms at her sides, no walking, no smile, no speech bubble,
  no text, no ground, no cast shadow, no outline, pure black background, whole
  figure in frame facing three-quarter RIGHT.
- **Wiring — DONE 2026-11-14, inert until the sheet lands.** js/entities.js:
  `HERO_IMPATIENT`, `HERO_IMPATIENT_BEATS`, `heroImpatientReady()`; `heroIdleClip`
  gives bouts 0, 2, 4… to this strip and leaves the fidget the bouts between, so
  the bout "yalla" is said over opens on the settle cell (0), taps 1-2-3-4-5-…
  at **3.5 taps a second** (0.14 s a cell — the "~7 a second" first written here
  was a flicker, and the 2026-09-27 ruling is against flicker), looks at the
  player on 6, flicks an ear on 7. Its flip is NOT cancelled the way the front-on fidget's
  is: a three-quarter view turns with her. With no `heroImpatient` in the manifest none
  of it is reachable and nothing is fetched. `tests/impatient.cjs` holds both
  sides of that. **To land the approved sheet:** `node tools/gridstrip.cjs
  <sheet.png> <strip.png> [--per] [--h=…]` cuts the 4×2 sheet to one row of eight
  320-px cells, soles at y=312 (fidget.webp's frame), dropping the glow and any
  mark that is not her; save as
  `assets/characters/hero/impatient.webp`; add `heroImpatient` to js/media.js,
  `HERO_MOTION_KEYS` (js/mobility_fix.js) and `BODY_KEYS` (js/preload.js); a row
  in `tests/hero-move-coverage.cjs`; `node tools/lowres.cjs && node build.cjs`.
  A soft toe-tick SFX on the down cells is the audio session's (AUDIO_QUEUE).
- **FIRED 2026-11-14, AWAITING THE OWNER'S PICK.** GPT Image 2.6 through
  Higgsfield, canon element embedded, the fidget strip as the design reference,
  one 16:9 sheet of 4×2 cells. Two takes, jobs
  `3e374119-6966-4c4c-883c-04255736a59b` (A) and
  `dc66b53a-49b3-4211-a7c5-75af1354624c` (B), 0.5 credit. Both hold her size
  to a pixel or two across all eight cells; B's toe lift reads more clearly; both
  draw her slimmer than her sprites and WITHOUT their dark outline — the fidget
  strip is a front view and was the wrong thing to hand a three-quarter pose.
  **Round two, same day:** `assets/source/hero/delivered/b5_interact.png` (her own
  three-quarter cells, first and last figure) as the lead reference, the fidget
  second, the outline and the head-wider-than-the-body said in words. Jobs
  `203a1e3f-554a-47e4-b74a-45ea29cd7087` (C) and
  `1185263c-b8d9-4e44-85b5-77c980551dd1` (D), 0.5 credit. Both carry the outline
  and her proportions. **C is the code session's pick**: its eight cells sit on a
  regular grid (left edge 55–57 px, height 319–320 of a 376 cell — nothing to
  re-register), the toe lifts clearly, cell 7 opens her eyes at the player. It
  drew a "!!" spark beside the ear in cell 8, which the cut drops (largest
  connected body per cell). D's cells drift 45 px across a row and need
  per-cell anchoring. Scale at landing: match her HEAD to the idle's, not the
  cell height — a three-quarter head is narrower than a front one and height
  alone lands her a size small. Shown to him as strips against the fidget and
  on the meadow.
- **LANDED 2026-11-15 — and C was NOT the one.** Measured against her idle and
  walk cells at equal height, C's head is about 42% of her where the game draws
  about half: at any scale either her head or her body was the wrong size beside
  the frame before it. Round three ("her head is half her height") overshot to
  a bobblehead. **Round four handed both failures back as references — "this one
  too small, this one too big, draw halfway between", her model sheet as the
  tiebreak — and all four takes landed on the game's proportion.** Jobs a7a99c47
  (G1) · e44345f1 · 3b5710b0 · 42e3c6ac, 1 credit; 2 credits across the four
  rounds. **G1 is in the game**: left edge 63 px and height 283 px in all eight
  cells, so the cut needed no re-registration and no `--h` — the default 203
  puts her ear-tips, chin and soles on her idle's own lines
  (`assets/source/_sheets/impatient_round4_vs_game.jpg`). Cell order as
  briefed: 0 settle · 1/3/5 toe up · 2/4 toe down · 6 toe down, eyes open at the
  player · 7 eyes open, ear flicked. `assets/characters/hero/impatient.webp`;
  as-fired sheet and the refused C and E in `assets/source/hero/impatient/`.
  Wired: `heroImpatient` in js/media.js, `HERO_MOTION_KEYS`, `BODY_KEYS`;
  tests/impatient.cjs now measures the shipped sheet; hero-move-coverage has the
  row. **Still open:** one strip per weapon tier with the blade on her back
  (today the armed costume crosses her arms without it), and the toe-tick cue
  (AUDIO_QUEUE A-TAP).

## THE CONDUITS' ROAD — what is still owed (2026-11-21)

Shipped: the Silt Mire (three paintings, the culvert, Bilge, the raft, the insects), MIREJAW on
the lion engine (Kling 3.0 Turbo takes), the order NULLFANG → Prowler → FURNACE → TALONHOST →
GLACIERE → MOTHER-V. Owed, in order:

1. **The PRISM PROWLER on the lion engine** (the Conduits' sage now): a design still from
   `prism_parts.webp` in the NULLFANG material, then takes over a real leopard/panther — stalk,
   pounce, swipe, the light-split vanish, hurt, purify. ~8 takes × 10 credits (Kling 3.0 Turbo).
2. **TALONHOST rebuilt to need the throw**: its breast plate turns blade, shards and grapple;
   the joined blade's return pass strikes the engine on its back during its climb-out. Fight
   code + takes of a real eagle's stoop and climb.
3. ~~MIREJAW's death roll as its own take~~ — DELIVERED 2026-11-22 (Kling, second prompt: a
   log roll, belly up and over), with the rest of his move set (docs/SPECIES_MOVESET.md).
   The older species' gaps against that template are in `assets/movesets.json` (`missing`).
4. **Bilge poling**: his loop sways; he should plant the pole and push.

## NULLFANG'S AMBUSH FROM THE LEAVES — what is still owed (2026-11-25)

**Built from the art we have, the same day** (owner: "Try to use whatever art we have to create
whatever missing from Nilfang. Burst art."): the burst now opens the clump round his forequarters
as he breaks out, tears the tips off the clump's own cut leaves and throws them the way he went
(tumbling, settling into the grass), and going in he drops low behind the leaves instead of fading
(`js/nfcover.js` nfCoverTear / nfCoverDrawOpen, `js/nullfang-duel.js` Boss.draw;
`tests/nf-ambush.cjs` holds it). His body in the burst is still the leap's flight cells: the two
filmed takes below would replace that body, not the leaves.

The cover itself LANDED (metal banana clumps and six leaves, `assets/source/nfcover/`,
`js/nfcover.js`). What his going in and coming out still borrow:

- **`beastStudioBurst` — NULLFANG bursting out of leaves at her** (Seedance, omni-reference from
  `beast/studio-2026-11-13/start_left.png`, the realistic-lion motion reference first as the rear
  was; ~30 credits per take on 2026-11-25, which the account did not have). Low, fast, the
  forequarters leading through parting fronds, claws out, landing into a crouch; on black; cut by
  `tools/lion-studio.py` with the leap's grade. Today the burst plays the pounce's flight cells
  (`beastStudioLeap` 11-23) with the clump drawn over his rear.
- **`beastStudioLurk` — him crouched low, sliding into cover** (the same session, one take): the
  last metre of the leap in, the shoulders dropping and the body going flat. Today the body sinks
  over 0.18 s behind the leaves.

## THE DROWNED CANAL AND ITS PIRANHAS — on THE FIRING LIST (2026-11-30)

Built (owner, 2026-11-30: "a watery challenge or passage or chapter in the kingdom that has
piranha"): SW6 the drowned canal, SW7 the culvert run, SW8 the weir head, between the reedbank
and MIREJAW (`js/drowned.js`, `js/piranha.js`, `tests/piranha.cjs`). Everything below is a
CODE STAND-IN today and is owed as fired art. The hook is one folder: a `.webp` dropped into
`assets/characters/swamp/water/` under the name given here replaces its stand-in on the next
`node build.cjs` (build.cjs hands the page `window.SWAMP_WATER_ART`; nothing is named that is
not on disk).

1. **THE MACHINE PIRANHA — its whole move set first** (the rule of 2026-11-22,
   `docs/SPECIES_MOVESET.md`; a real red-bellied piranha's deep short body, blunt head, the
   UNDERBITE with a row of triangular teeth, forked tail — built of riveted gunmetal plate, a red
   belly, the infection's red eye; side view facing right, on black, square cells):
   `piranha_swim` (8, loop: tail-driven, never sliding), `piranha_leap` (6: bursting the surface,
   body arched, jaws opening), `piranha_bite` (4: the jaws snapping shut), plus for the template:
   the fin breaking the surface (its tell), hurt/broken in the air, sinking dead. Higgsfield
   design still first (GPT Image 2.6), then takes (Kling 3.0 Turbo) of a real piranha school.
2. **Flotsam plates** (one each, the deck line at a quarter of the plate's height): `drum` (a
   rusted oil drum on its side), `crate` (a riveted machine crate), `buoy` (a red-and-white
   channel buoy), `lid` (a rusted round hatch lid, the sinking pad), `plank` (a waterlogged
   plank, moss on its back), `pipe` (a length of rusted conduit, flanged, for the swing; its
   chains stay code).
3. **The culvert run's sagging vault** (SW7): a plate of the collapsed roof with the reedbank's
   roots through it, to replace `DcRoof`'s drawn mass (its collision stays the room's tiles).
4. **The weir's fall** (SW8): a looped strip of the canal pouring through the broken sill.
5. **Recorded already** (no work owed): the bites, fin, leap and the school's chatter are CC0
   recordings cut by `tools/piranha-audio.py` (`assets/CREDITS.md`).

## THE JUICE — impact bursts, breaks and her footstep dust — on THE FIRING LIST (2026-11-30)

Built (owner, 2026-11-30: "I need juice to be in the game for all kingdoms and enemies"): every enemy and
boss of every kingdom now answers a blow in its own material and falls in it, and her feet answer every dry
surface (`js/juice.js`, `tests/juice.cjs`). The SOUND is recorded and done (CC0, `assets/CREDITS.md`). The
PICTURES are small code-drawn debris today (metal shards and screws, glass slivers, ice chips, slag clods
with glowing cracks, ichor drops that splat, chitin flakes, wax flakes, cloth fibres; grass blades, grit,
cinders, snow puffs, nest drops, silk fibres, sand puffs) and are owed as fired art:

1. **One IMPACT burst and one BREAK per material** (8-frame 4×2 sheets on pure black, played as light):
   metal, heavy plate, electric (the breaker), crystal/glass, ice, slag and embers, the nest's ichor,
   chitin, wax, cloth (the agents' robes) — 20 sheets.
2. **Her footstep dust per surface** (a step, a landing, a dash's scuff in one sheet): grass, metal deck,
   rock, slag, ice and snow, the nest, silk, sand — 8 sheets.

The prompts, ready for the browser agent: `docs/logbook/web/juicefx.md` (GPT Image 2.6, Unlimited pack,
16:9, 2 images each, the style reference `assets/source/logbook/refs/slash_style.jpg`). Nothing is wired to
these names yet: they land as the approved sheets are cut, the code stand-in staying until then.

## HOARFROST, the ice griffin — what its fight uses, and the two sheets it still needs (2026-12-04)

Built: `js/hoarfrost.js`, the Peaks (D7, up the Cold Stacks' shaft). It is drawn ONLY from ChatGPT's fourteen griffin
sheets of 2026-12-03 (idle, walk, run, air, awake, the four attacks, both specials, hide, hurt, end), cut by
`tools/hoarfrost-cut.py`, and its four effects (the feather B, the dive impact, the hail gust, the screech), keyed by
`tools/hoarfrost-fx.py`. Owed (prompts ready, `docs/logbook/web/griffin_more.md`, also in the ChatGPT file):

1. **griffin.sheet.turn** — turning round on the spot through the head-on view. Today it hops on its wings and is
   MIRRORED at the top of the hop: a flip, which the ledger refuses.
2. **griffin.sheet.pure** — purified: kneeling, rising, a look back, a bow, then flying off, pale-blue eyes and no
   purple. Today it rises on the `end` sheet's frame, looks at her with the `awake` sheet's blue-eyed frames and
   flies off on the `air` sheet (purple eyes).

Drawn as they came, not repainted: the screech sheet (special2) has pale-blue eyes while every other attack sheet has
the Eye's purple, so the eyes change colour while it screeches.


## TALONHOST, the robot peregrine — in the game (2026-12-09)

The owner's ChatGPT round (the pack `docs/handoff/talonhost_gpt/`, prompts 001-017; archived as made in
`assets/source/logbook/talonhost/falcon_2026-12-09/`) is in: the plate, thirteen move sheets, its thrown feather and
the aerie. `tools/talon-cut.py` keys and cuts them into `assets/characters/talonhost/th_*.webp` (one scale, every
frame on one root) and `js/talon.js` draws every beat of the fight from them: the power-flight wingbeat while it
hunts, the volley (wings drawn back, snapped forward), the swoop, THE STOOP (climb, turn-over, the teardrop fold,
the dive, the talons thrown forward), the carry and the throw, its talons stuck in the floor, the mantle on the
ground, the break, the fall and the purification. It wakes on the floor and climbs. The heraldic eagle on its cable
(`eagleParts`, js/eagle.js) is no longer drawn for it; its brood (the small fliers) keep their own strips.
`tests/talon-art.cjs`, `tests/artbible.cjs` (idle vs stoop), `tests/sharp.cjs` (the feather blade).

**The aerie is its arena** (`js/aerie.js`): B4 is 46 tiles wide (it was 32), built on the painting mirrored so its
low deck meets the doorway from B3 and its raised deck runs to the breakable wall to B5. The painted deck is her
floor (the tiles follow it, the surface is laid on its line, read off the painting every 50 px), both broken dishes
are perches along their painted rims, the room is open sky over the mast (no roof plate), and the painting is drawn
as the backdrop and over the room's own ground, so no tile-drawn square ground shows; only the wall to B5 is drawn
by the tiles. Coming in from either side she arrives standing (a side crossing now lifts her out of a higher floor
at the edge: `js/game.js`). `tests/aerie.cjs`, `tests/kingdom-ground.cjs` (no straight run, the swell).

Not yet: **the purification film** (prompt 018, the owner's video tool; `purify_brood.mp4` is still the old one).
