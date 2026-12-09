# CLAWBYTE — Third-Party Asset Credits & Licenses

**Published by VibeSolutions.** Every release out of this repository — the web
build, the native app and the desktop shell — carries that name, and it is the
entity the licence obligations below are met by.

Every asset in this folder was downloaded from OpenGameArt.org and is published
under **CC0 1.0 (public domain dedication)** — verified on each source page at
the time of download (2026-07-19). CC0 permits commercial use, modification and
redistribution with no attribution required; we credit the authors anyway out
of respect. License text: https://creativecommons.org/publicdomain/zero/1.0/

## backgrounds/

| File | Author | Source |
|---|---|---|
| sci_fi_bg1.jpg | hassekf | https://opengameart.org/content/sci-fi-background |

## characters/

| Files | Author | Source |
|---|---|---|
| gothic-hero-{idle,run,jump,attack}.png | Luis Zuno (ansimuz) | https://opengameart.org/content/gothicvania-patreons-collection — pack's own `public-license.txt` states **public domain, free for personal or commercial use, credit appreciated** (verified 2026-07-26). Hand-animated hero used for the Odyssey world's player character (idle 4 / run 12 / jump 5 / attack 6 frames). |
| hell-hound-{run,idle}.png, ghost-idle.png, fire-skull.png | Luis Zuno (ansimuz) | same pack/licence. Odyssey-world enemies: hound → crawler (run 5 / idle 6), ghost → flier (7), fire-skull → hopper (12). |
| hell-beast-idle.png, demon-idle.png | Luis Zuno (ansimuz) | same pack/licence. Odyssey-world bosses: beast → the Bronze Boar (6), demon → Talos the Forge-Giant (6); the ghost sheet doubles as the Judge of the Dead. |

The robo-cat world deliberately keeps its ORIGINAL code-drawn robots — the two
worlds are meant to look like different games.

**Rejected during sourcing (recorded so we don't revisit):** rgsdev's "Animated
Knight Character Pack v2.0" — **CC-BY-SA 4.0**, a share-alike licence that would
force the whole game to become share-alike. Never use SA-licensed art here.

## music/

| File | Author | Source |
|---|---|---|
| battleThemeA.mp3 | cynicmusic (pixelsphere.org) | https://opengameart.org/content/battle-theme-a |
| boss_encounter.wav | cynicmusic (pixelsphere.org) | https://opengameart.org/content/dramatic-boss-encounter |

**Removed 2026-08-30.** `epic_combat.ogg` (Chester01) and
`ambient_observing_the_star.ogg` (yd) were the last two CC0 music files and are
no longer in the repo. The authored score replaced every slot they filled, and
leaving them in the fallback chains is how five commissioned guardian themes
became unreachable — a table edit put `epic_combat` in front of them. Deleting
the files means the reach cannot come back by reordering. Both remain CC0 and
freely re-downloadable from OpenGameArt if a slot ever wants them again.

Larger CC0 tracks reviewed but not stored in the repo (download if wanted):
- "Determined Pursuit" epic orchestra loop by Emma_MA (18 MB WAV) —
  https://opengameart.org/content/determined-pursuit-epic-orchestra-loop
- "Epic Endgame Cinematic" by cynicmusic (31 MB WAV) —
  https://opengameart.org/content/epic-endgame-cinematic

## sfx/

| Files | Author | Source |
|---|---|---|
| hit_01.ogg, hit_02.ogg, metal_05.ogg, explosion.ogg | rubberduck | https://opengameart.org/content/100-cc0-sfx |
| laser2.mp3, zapTwoTone.mp3 | Kenney (kenney.nl) | https://opengameart.org/content/63-digital-sound-effects-lasers-phasers-space-etc |

## Generated art — declared, per Steam's disclosure requirement

Everything in this section was **generated with Higgsfield** (image models,
the model named per entry in `docs/ART_QUEUE.md`) and then keyed, crushed and
composited by the tools in `tools/`. It is original to this project: no entry
is derived from, traced over, or trained on a specific copyrighted published
artwork, and no scans of third-party art exist in this repo. Steam requires AI
generation to be disclosed at store-page level — `docs/STEAM.md` carries that
plan, and this table is the source it draws from.

The as-fired originals live in `assets/source/<subject>/`, so every shipped
plate can be traced back to the generation it came from.

| Files | Generated | Notes |
|---|---|---|
| `characters/cover/clump_a.webp`, `clump_b.webp`, `leaf0-5.webp`, `source/nfcover/*` | Higgsfield, GPT Image 2.6 | NULLFANG's cover (2026-11-25): metal banana clumps and six single leaves, fired on transparent backgrounds against the meadow flora plate for material only; cut by `tools/nfcover.py`; jobs 1b8c70e7, 0e0fd4ee (clumps), b3f629ec, e4350f32 (leaves; the second sheet archived, not shipped) |
| `characters/cover/clump_c.webp`, `clump_d.webp`, `clump_e.webp`, `source/nfcover/plants_c.webp` | Higgsfield, GPT Image 2.6 | three more shapes of NULLFANG's cover (2026-11-25): a tall weeping tree, a low wide thicket, a bent broken clump — one sheet on a transparent background, the arena's first clump given for material only; split by `tools/nfcover.py`; job 98264269 |
| `source/hum/gpt/venomspire_plate.png` | OpenAI GPT Image (ChatGPT) | VENOMSPIRE, the Hum's scorpion sage (2026-11-29): one still on a #FF00FF field, 2172×800, fired by the owner in ChatGPT against `source/beasts/alpha2/green_plate.jpg` as style reference (prompt: docs/ART_PROMPTS_GPT_HUM.md §1). Archived as delivered; the reference the owner's articulated kit (below) is laid to |
| `characters/hum/venomspire/*.webp` (12 plates), `source/hum/venomspire_kit/` | the owner (generated in ChatGPT, OpenAI GPT Image) | VENOMSPIRE's ARTICULATED KIT (2026-11-29): twelve RGBA part plates (head, back, tail link, telson, the claw's upper arm, forearm, palm and two jaws, the leg's upper, lower and foot), a one-row #FF00FF sheet, the six-piece reference and the kit's notes, archived as delivered (SHA256SUMS.txt verified); its plate reference is `source/hum/gpt/venomspire_plate.png`. Cut and measured by `tools/vsparts.cjs`, SHIPPED: the fight is drawn from them |
| `backgrounds/cave/*.webp` (depths, mid, drape_a/b, sheet_a/b, funnel_a/b, orb, strand, sp_hang, sp_climb, sp_crawl, sp_cluster0-4), `source/logbook/cave/*` | Higgsfield, GPT Image 2.6 | THE SPIDER CAVE (2026-11-29, zone F between WAXWARD and WIDOWLOOM): the cave's far and middle planes, its silk (drapes, sheet, funnel and orb webs, strands) and the faded spiders that live in its dark, fired two takes each in the logbook round (ids in `docs/logbook/takes.json`, `cave.env.*`); one take of each derived by `tools/spidercave-art.cjs` (silk keyed to alpha from luminance, sheets feathered, strands straightened, spiders cropped). The masters are archived unaltered |
| `characters/hum/{dangler,spiderling,jumper,trapdoor,orbweaver,huntsman,widowloom}/*.webp` + `rig.json`, `source/logbook/<kind>/parts_*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | THE SPIDERS' PARTS SHEETS (2026-11-30, after the owner's "Widow looks like an ant"): one row each of cephalothorax, abdomen, femur, tibia, tarsus and fang on transparency (`docs/logbook/web/spiderparts.md`), cut by `tools/spiderparts.cjs`; the dangler and the spiderling share one take; the jumper's tarsus anchors swapped by hand (its foot block is the thick end). The masters are archived unaltered |
| `characters/swamp/water/piranha_{swim,leap,bite}.webp`, `source/logbook/{piranha,water}/*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | THE PIRANHAS (2026-11-30, `docs/logbook/web/piranha.md`): the swim and bite sheets (8 frames) and the leap sheet's first two, made into one row of square cells facing right by `tools/sheetstrip.py`; the water plates, school, flotsam and splash are archived for the passage's next pass |
| `fx/water/{splash_0,splash_1,splash_breach_1,splash_out_0,melt_splash_0,melt_splash_1}.webp`, `source/logbook/{water,melt}/vfx_splash_*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | THE SPLASH IN FRAMES (2026-12-01, `docs/logbook/web/waterfx.md`: "The splash needs a real animation, not one picture growing"): each 4x2 sheet cut into the 8-cell strip the water plays by `tools/waterfx.py`; the step sheets (a robot foot in both takes), the second splash-out (a figure in the water) and the first breach (a grey matte) are archived, not cut |
| `fx/skill/*.webp`, `source/logbook/skillfx/*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | HER SKILLS IN LIGHT (2026-12-01, `docs/logbook/web/skillfx.md`): rising cut, plunge, purity, quantum claw wave, long rake, EMP bolt, thruster jet, reflex, returning blade — each sheet cut into an 8-cell light strip by `tools/fxsheets.py`, played by `js/bossvfx.js` |
| `fx/juice/*.webp`, `source/logbook/juicefx/*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | THE JUICE IN LIGHT (2026-12-01, `docs/logbook/web/juicefx.md`): an impact and a break per material and the dust of eight grounds, cut by `tools/fxsheets.py`, played by `js/juice.js` over the code-drawn debris |
| `world/<zone>/{ground_body,wall_body,fringe}.webp`, `source/logbook/world/*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | THE KINGDOMS' GROUND (2026-12-01, `docs/logbook/web/world_*.md`): ground and wall bodies made seamless and fringes keyed off black by `tools/worldart.py`, worn by `js/kingdom-ground.js`; the concept paintings, far/mid layers, passages, props, ledges and fx of the seven world pages are archived for approval, not in the game |
| `world/{C,E}/ledge_{s,m,l}.webp`, `source/logbook/world/{dragon_ledges_3,dragon_ledges_4,nest_ledges_0}.webp`, `source/logbook/final/world_ledges_4.webp`, `source/logbook/salamander/approve_plate_1.webp`, `source/logbook/rider/plate__0.webp` | OpenAI GPT Image (ChatGPT) | THE FOUNDRY'S AND THE NEST'S LEDGES (2026-12-03): ChatGPT's verified retakes (its own sha256 check, matched on intake) of `world.dragon.ledges`, `world.nest.ledges` and `final.world.ledges`, the salamander's original plate reissued, and the rider plate (HZD-99 on THE ALPHA, the reference for the rider sheets); the ledges cut by `tools/worldart.py` into the crowns `js/kingdom-ground.js` drawPlatRock stands on their stems |
| `source/logbook/griffin/fx_{ice_feather,dive_impact,hail_gust,screech}_0.webp` | OpenAI GPT Image (ChatGPT) | HOARFROST'S EFFECTS (2026-12-03): the thrown ice feather (take B, end over end), the dive's impact, the hail gust and the screech, from the CLAWBYTE-Art handoff `art-handoff-2026-12-03` (its sha256 sums checked on download); masters for `tools/hoarfrost-fx.py`, which keys and cuts them; they go into the game with HOARFROST's fight |
| `characters/hoarfrost/hf_*.webp` (14 moves), `characters/hoarfrost/hoarfrost.json`, `js/hoarfrost-art.js`, `fx/boss/hf_{ice_feather,dive_impact,hail_gust,screech}.webp`, `source/logbook/griffin/sheet_*_0.webp` | OpenAI GPT Image (ChatGPT) | HOARFROST'S FIGHT (2026-12-04, js/hoarfrost.js, the Peaks D7): the griffin's fourteen move sheets of the ChatGPT round of 2026-12-03 (the takes whose `hf` is `gpt:griffin.sheet.<move>__A.png`), cut, scaled to one body and registered on one root by `tools/hoarfrost-cut.py`; its four effects keyed by `tools/hoarfrost-fx.py` and scaled into strips by the same tool. Crop, key, scale and placement only; nothing drawn. Still to draw: `docs/logbook/web/griffin_more.md` (its turn, its purified rise) |
| `characters/npc/ratchet/work/{boot,axe,gauntlet,blade,helmet}8.webp`, `characters/npc/ratchet/work/work.json`, `source/logbook/ratchet/work_*_0.webp` | OpenAI GPT Image (ChatGPT) | RATCHET AT WORK (2026-12-03, `docs/logbook/web/npc_work.md`): six loops of him at a real job in his den, verified by ChatGPT's SHA256 sums; five cut by `tools/ratchet-work.py` and played by `js/game.js` (TINKER_JOBS), one picked per visit; the shield's take is archived and drawn again (its frames barely move). The blows are the existing Kenney impacts (`sfx/hits/`) and generated spark strips (`fx/juice/`) |
| `characters/npc/ratchet/turn_talk.webp`, `source/logbook/ratchet/turn_talk_0.webp`, `characters/hero/wake_down.webp`, `source/logbook/hero/sheet_chair_down_0.webp` | OpenAI GPT Image (ChatGPT) | THE OWNER'S TWO SHEETS OF 2026-12-06 (`docs/logbook/web/npc_work.md` 007, `docs/logbook/web/wake_room3.md` 002): Ratchet turning from his bench to talk, and HZD-99 climbing down out of the Cradle, 16 frames each on flat green, archived as delivered (lossless) and cut by `tools/sheet16-cut.py` |
| `characters/npc/ratchet/work/{boot,axe,gauntlet,blade,helmet}_station.webp` | OpenAI GPT Image (ChatGPT), derived | Each job's station lifted out of Ratchet's own job frames (above) by `tools/ratchet-station-cut.py` — the median of the job's eight frames, his body removed; no pixel drawn — so the station stays when he turns from it |
| `source/logbook/{motherv,theeye}/*` (the finale), `source/logbook/<agent>/sheet_*` | Higgsfield, GPT Image 2.6 (Unlimited pack, 2K) | the kingdom finale's MOTHER-V and THE EYE plates and move sheets, and the agents' move sheets: archived for approval, not in the game |
| `backgrounds/booth_front.png` | Higgsfield, Seedream 4.5 | Ratchet's kiosk (ART_QUEUE §2g); matted with Higgsfield `remove_background` |
| `characters/hero/gear/{boots,jets}_{0-7}.webp`, `characters/hero/gear/shirt_tex.webp`, `source/gear/movement_kit/` | the owner (generated in ChatGPT, OpenAI GPT Image) | HER GEAR MOVEMENT KIT (2026-11-29): the air-jump boots, the dash jets (a pack) and the hide shirt as eight-yaw RGBA item sprites, their #00FF00 angle sheets, the single-item originals, the hide's seamless tile, his offline motion proof (`motion/`, 38 hand-placed cells) and his notes, archived as delivered (SHA256SUMS.txt verified; the five hero strips and the bare turnaround it carried are already in the repo and not duplicated). Shipped copies are webp re-encodes made by `tools/gearfit.cjs` (the tile at 512 px). A PREVIEW behind a switch that is off (`js/gearworn.js`); the review clip is `source/gear/movement_kit/review/gear_worn_preview.mp4` |
| `backgrounds/kerf_front.webp`, `source/kingdomX/kerf_front.png` | Higgsfield, GPT Image 2.5 | THE KERF — the Cutter's cloven stone, kingdom X's structure (ART_QUEUE §2aq); fired 2026-09-29 to the written brief, keyed with `tools/blackkey.cjs` |
| `backgrounds/kerf_interior.jpg`, `source/kingdomX/kerf_interior.png` | Higgsfield, GPT Image 2.5 | V1B, the inside of the Kerf (ART_QUEUE §2aq): the cutting jig, the sawn back wall and the crystal that is the room's only light |
| `characters/npc_6yaw.webp` row 8, `source/kingdomX/kerf_turn.png` | Higgsfield, GPT Image 2.5 | KERF's six-view turnaround (ART_QUEUE §2aq), appended to the shared NPC sheet by `tools/npcrow.cjs`; rows 1-7 are unchanged |
| `characters/npc/kerf/work_loop.webp`, `source/kingdomX/kerf_work.png` | Higgsfield, GPT Image 2.5 | KERF's work loop — THE CUT (ART_QUEUE §2aq), eight cells, fired against her own turnaround as the identity reference |
| `characters/npc/bust/kerf.webp` | derived, not generated | KERF's dialogue bust, cut from column 2 of her turnaround row by `tools/npcbusts.cjs` — same provenance as the other six |
| `backgrounds/den_interior.jpg` | Higgsfield | the A0B workshop backdrop (§2g) |
| `characters/npc/ratchet_resting.png` | Higgsfield, Seedream 4.5 | Ratchet powered down (§2g); fired against his own atlas row as reference |
| `characters/npc/ratchet/work_1.png` | Higgsfield, Nano Banana Pro | Ratchet at work: hammering (§2t) |
| `characters/npc/ratchet/work_2.png` | Higgsfield, Nano Banana Pro | Ratchet at work: folded over, turning the piece (§2t) |
| `characters/npc/ratchet/tic.png` | Higgsfield, Nano Banana Pro | Ratchet's tic — the reach that never completed (§2t) |
| `characters/npc/ratchet/notice.png` | Higgsfield, Nano Banana Pro | Ratchet looks up: she is here (§2t) |
| `characters/npc/ratchet/talk_1.png` | Higgsfield, Nano Banana Pro | Ratchet talking, hand on his own helmet (§2t) |
| `characters/npc/ratchet/talk_2.png` | Higgsfield, Nano Banana Pro | Ratchet talking, presenting the part (§2t) |
| `characters/npc/ratchet/vent.png` | Higgsfield, Nano Banana Pro | Ratchet braced, blowing off heat (§2t) |
| `characters/npc/ratchet/work_loop_six.webp` | Higgsfield | Ratchet's six-frame work cycle, the owner's 2026-09-24 upload (`character-artwork-20260924-212948.zip`, fetched from the Higgsfield CDN), wired as `ratchetLoop`; sha256 and pivot in `source/ratchet/work-loop-six/manifest.json` |
| `characters/npc/ratchet/{work_1,work_2,tic,notice,talk_1,talk_2,vent}.webp`, `characters/npc/ratchet_resting.webp`, `characters/npc/bust/ratchet.webp`, `characters/npc/ratchet/{work_loop_six,wrist_release}.webp` (as shipped from 2026-11-15) | Higgsfield, Nano Banana Pro | RATCHET REPAINTED AS METAL (ART_QUEUE §2r-ii). The same eleven images — same poses, same boxes — restyled from the plates they replace: `talk_1` first as the style anchor, the other ten against the old plate (shape) and the anchor (finish). The two strips are restyles of the owner's own 2026-09-24 uploads, which are kept byte for byte in `source/ratchet/work-loop-six/supplied.webp` and `source/ratchet/wrist-release/supplied.webp`; the nine earlier plates are in `source/ratchet/pre-metal/`. As-fired takes in `source/ratchet/metal/`, cut by `tools/reframe.cjs` |
| `characters/hero/impatient.webp`, `source/hero/impatient/*` | Higgsfield, GPT Image 2.6, the HZD-99 canon element embedded | HZD-99's impatient wait — arms crossed, foot tapping, eight cells (ART_QUEUE §1-imp). Generated against her own delivered three-quarter sheet (`source/hero/delivered/b5_interact.png`); the as-fired sheet and the two refused rounds are archived, cut by `tools/gridstrip.cjs` |
| `backgrounds/toolbox.webp`, `backgrounds/toolbox_open.webp`, `manhua/ch1/game/toolbox.webp`, `manhua/ch1/game/l_cell.webp`, `source/den/toolbox/*`, `source/manhua/ch1/game/toolbox-2026-11-15.json` | Higgsfield, Nano Banana Pro 2k | THE DEN TOOLBOX and the two comic panels round it (owner, 2026-11-15: the battery is in the toolbox on the floor, not a drawer, and the toolbox is not the work table). An oxblood-red steel toolbox with brass latches, shut with the battery's cyan light under its lid, and open and empty; then the panel where she takes the battery out of it and the letter panel where he puts it in, both drawn from the plate. AI-generated; prompts and job ids in the two JSON files. |
| `characters/sage/*.png` | Higgsfield, Seedream 4.5 | the sage's six states (§2e); five matted with `remove_background`, all six one identity |
| `characters/bat/*.png` | Higgsfield, Seedream 4.5 | the robot bat's five states (§2d); one plate anchored the design, four fired against it |
| `backgrounds/cave_mouth.jpg` / `cave_exit.jpg`, `characters/gear/pillar.png` | Higgsfield, Seedream 4.5 | the crystal cave (§2c); the exit fired against the mouth so both sides are one rock |
| `backgrounds/gate_*.jpg`, `backgrounds/cave_mouth_[a-e].jpg` | Higgsfield, Seedream 4.5 | the five kingdom gates and five grotto mouths (§2f); the mouths fired against `cave_mouth.jpg` |
| `backgrounds/oracle_booth.png` / `oracle_interior.jpg`, `characters/breaker/*.png` | Higgsfield, Seedream 4.5 | the Oracle's shrine and parlor (§2h) and the Breaker's three states (§2i) |
| `video/sword_forge.mp4` / `.webm` | Higgsfield, Seedance 2.5 | the forging cinematic (§1d), animated from a Seedream opening frame |
| `video/ratchet_wake.mp4` / `.webm` | Higgsfield, Kling 3.0 | THE WAKING — she pushes Ratchet's cell home and he comes on (2026-10-12), animated from a Nano Banana opening frame drawn with both canon elements; as fired in `source/films/` |
| `video/intro6b.mp4` / `.webm`, `video/light/intro6b.mp4`, `intro/intro6b.jpg` | Higgsfield, GPT Image 2.6 + Seedance 2.5 | THE OPENING'S SCORPION SHOT (2026-12-02): VENOMSPIRE taken by the corrupted light where it lay, cut in after the guardians' shot; filmed from a start frame drawn from its own plate. As fired in `source/films/intro_scorpion_asfired_1280.mp4`, the frame takes in `source/logbook/intro/` |
| `characters/beasts/{salamander,icewolf}_{idle,walk,run,coil,lunge,air,hurt,end,winded,land}*.webp`, `characters/beasts/wyrmling_{idle,glide,fly,coil,lunge,air,hurt,end}*.webp`, `characters/beasts/kbeast.json` | OpenAI GPT Image (ChatGPT; the Fenrir pup's idle and walk Higgsfield GPT Image 2.6) | THE KINGDOMS' OWN BEASTS (2026-12-03): the Foundry's salamander and cinder wyrmling and the Frozen Archives' Fenrir pup, each move a 4x2 sheet the owner made from `docs/logbook/chatgpt/CLAWBYTE_CHATGPT.md`, cut into strips at one scale and one floor line by `tools/kbeast-strips.py` from `source/logbook/{salamander,icewolf,wyrmling}/sheet_*_0.webp` |
| `characters/glaciere/glc_*.webp` (19 moves), `js/glaciere-art.js`, `source/logbook/glaciere/sheet_*_{0,1,2}.webp` (the takes whose `hf` is `gpt:`), `source/logbook/glaciere/handoff_2026-12-03/` | OpenAI GPT Image (ChatGPT) | GLACIERE ON THE ICE (2026-12-03): her moves as 4x2 sheets on green — idle, walk, run, the jump (air), the wake, lance, shard fan, frost dash, nova, absolute zero, the cage, hurt, end, and the supplements stagger, orbs, data corruption, thunderbolt (a pose reference), collapse, purify, brace, plus reference-only flight studies (airgallop, hover, bank, recover, airlance, airshard) and the hide concept — from the ChatGPT handoff (its SHA256 sums checked), archived by `tools/logbook-take.cjs`; the supplements are NOT blocks of the intake registry and are marked so in `docs/logbook/takes.json`. Keyed, seam-cut and registered on one root at one scale by `tools/glaciere-cut.py`; drawn by `js/glaciere.js` |
| `fx/boss/glc_storm_{snow,gust}.webp` | OpenAI GPT Image (Higgsfield GPT Image 2.6) | GLACIERE'S SNOWSTORM (2026-12-03): take 0 of the Frozen Archives' own `world.unicorn.fx_snow` and `world.unicorn.fx_gust` sheets (`source/logbook/world/unicorn_fx_{snow,gust}_0.webp`, `docs/logbook/web/world_unicorn.md` blocks 017-018), cut into loop strips by `tools/glaciere-storm-fx.py` |
| `video/meet.mp4` / `.webm` | Higgsfield, Seedance 2.5 | THE CORRIDOR — the first meeting with NULLFANG, from her canon element and a screenshot of the lion; as fired in `source/films/` |
| `characters/chime/*.webp`, `source/alpha/takes/*.mp4`, `source/chime/takes/*.mp4` | Higgsfield, Seedance 2.5 | CHIME's move strips and the first Alpha's takes (ART_QUEUE §2ax; the first Alpha's strips are retired): takes started from each rig's own assembled rest frame, cut by `tools/vidstrip.cjs` |
| `characters/alpha/{rest,prowl,roar,howl,leap,air,claw,bite,clinch,yield}.webp` | Higgsfield, GPT Image 2.5 + Seedance 2.5 | THE ALPHA, THE PACK'S BREED (2026-10-10, ART_QUEUE §2be): a boss plate re-drawn from the pack's approved design and filmed in place, every state cut at one scale and one floor line by `tools/fixcut.py`; plate, take sheets, cut spec and anchor sheets in `source/beasts/alpha2/` |
| `characters/alpha/{ride_gallop,ride_leap,ride_rear}.webp` | Higgsfield, Seedance 2.0 (fast, 480p) | RIDING THE ALPHA (2026-11-26): one 5 s take of her riding the Alpha (job `9ad74e1d-85f5-434f-96b6-82f8d50a4ee2`), the Alpha's design plate as reference and her canon element in the prompt, cut at the Alpha's scale by `tools/fixcut.py`; take, spec and contact sheet in `source/beasts/alpha2/ride/` |
| `characters/beast/*.webp`, `source/beast/takes/*.mp4` | Higgsfield, Seedance 2.5 | NULLFANG's move strips: the `studio-*` takes (2026-10-04) and the first-take `fall`, cut by `tools/vidstrip.cjs`; the takes archived in `source/beast/`. The rest of the first-take set (ART_QUEUE §2ax) was retired 2026-10-09; its `stalk` strip is kept as a scale reference at `source/beast/stalk.webp` |
| `characters/hero/gait/*`, `hero/idle.webp`, `hero/hurt.webp`, `hero/swing/uppercut.webp`, `source/hero/takes2/*.mp4`, `source/hero/rig/*` | Higgsfield — Seedance 2.5, Meshy multi_image_to_3d / 3d_rigging | HZD-99's filmed move strips (ART_QUEUE §2aw): takes started from her own painted plates; the rigged model and its clips archived for the record |
| `characters/hero/idle.webp`, `hero/gait/walk|run.webp`, `hero/fidget.webp`, `hero/heal.webp`, `hero/heal_fx.webp`, `hero/death.webp`, `hero/hurt.webp`, `hero/trans_{air,land,skid,dash,wall,takeoff}.webp`, `hero/gate_walk.webp`, `hero/gate_run.webp`, `hero/gate_walk_{single,dual,joined}.webp`, `hero/swing/{claw_1,claw_2,burst,burst_fx}.webp` (claw_2 and burst are 2026-09-18 delivery outputs pinned by tests/hero-delivery.cjs; SWING_STRIP draws claw_1/uppercut/claw_charge for those blows), `source/hero/delivered/*` | OpenAI GPT Image, prompted and reviewed by the owner | HZD-99's DRAWN animation sheets (2026-09-15/16). Generated outside this repo to the briefs in `docs/ART_PROMPTS_GPT.md` and handed over as finished sheets; every one is archived unaltered in `source/hero/delivered/` and cut into strips here by `tools/sheetslice.cjs` + `tools/movestrip.cjs` (bodies) or `tools/fxstrip.cjs` (effects). These supersede the filmed and Higgsfield-painted versions of the same moves, which stay on disk as the record |
| `characters/hero/gate_{climb,hop}_{bare,single,dual,joined}.webp`, `source/hero/gate-step/*` | Higgsfield, GPT Image 2.6 | HER STEP UP INTO A RAISED DOOR (2026-11-21): seen from behind she climbs over a machine ring's sill or hops into the swamp's culvert, one sheet per weapon tier, redrawn from her delivered walk-away sheets; cut by `tools/stepstrip.cjs` keeping the height she gains. Job ids and the refused sheet in `source/hero/gate-step/jobs.json` |
| `characters/hero/held_roll_{bare,single,dual,joined}.webp`, `source/hero/held-roll/*` | Higgsfield, GPT Image 2.6 | HER IN MIREJAW'S JAWS (2026-11-22): caught at the waist and spun round in his death roll, one sheet per weapon tier, from her delivered hurt sheet; keyed by `tools/keyheld.py`, cut by `tools/stepstrip.cjs --center`. Job ids in `source/hero/held-roll/jobs.json` |
| `characters/hero/*`, `characters/hzd_8yaw*.webp` | Higgsfield | HZD-99's body and turnarounds (§1), all pinned to the canon reference element; restyled 2026-09-03 into the corridor film's painted look (ART_QUEUE §2am), every plate archived in `source/hero/style_d/` |
| `characters/gear/jetpack.webp` | Higgsfield | the back-jet gear (§1c) |
| `characters/{kiln,rime,snare}/*.png` | Higgsfield, Seedream 4.5 | the zone C/D/E enemies (§2l, §2n, §2p) |
| `backgrounds/{forge,carrel,hollow}_front.png` / `_interior.jpg` | Higgsfield, Seedream 4.5 | the Tinker's forge (§2k), the Archivist's carrel (§2m) and Lumen's hollow (§2o) |
| `characters/npc_6yaw.webp`, `characters/roster_8yaw.png` | Higgsfield | the NPC and creature turnaround sheets; the NPC sheet refired 2026-09-03 into the corridor film's painted look, 42 cells, every plate in `source/npc/style_d/`; the roster's five enemy rows refired the same day, 40 cells, in `source/roster/style_d/` (ART_QUEUE §2am) |
| `characters/beasts/*`, `characters/flora/*`, `characters/gear/*` | Higgsfield | the animal line, the flora deck, the equipment plates; the wolf line (the cheetah plates; the Alpha's plates, the two-frame walk/run pairs and every earlier wolf plate were retired 2026-10-09) refired 2026-09-03 into the corridor film's painted look, in `source/beasts/style_d/` (ART_QUEUE §2am) |
| `characters/gear/spare_cell.webp`, `scrap_pile.webp` | Higgsfield, GPT Image 2.5 | the opening's Spare Power Cell (for Servo) and the handful of scrap Ratchet pays for the repair — styled against `repair_battery.webp`, keyed off chroma green (2026-10-09); sources in `source/gear/` |
| `characters/gear/repair_panel.webp`, `repair_battery.webp`, `wake_lamp.webp` | Higgsfield, GPT Image 2.5 | Ratchet's repair board and power cell (loaded by URL from js/story-repair.js), the wake-room lamp (2026-10-09); sources in `source/gear/` |
| `characters/beasts/cheetah_{walk8,run6}.webp` | Higgsfield, GPT Image 2.5 + Seedance 2.5 | the cheetah's filmed walk and run cycles, one stride each, cut by `tools/vidstrip.cjs` (2026-10-09); takes in `source/beasts/cycles/` |
| `manhua/ch1/game/*.webp`, `manhua/ch1/clean/*.webp` | Higgsfield, Nano Banana Pro (+ one GPT Image 2.5 edit) | THE GAME'S CHAPTER-ONE PANELS (2026-10-10): seventeen unlettered panels for the scenes the approved pages never drew, and the approved pages re-drawn with their lettering removed so the game can letter them in five languages; prompts and job ids in `source/manhua/ch1/{game,clean}/prompts.json` |
| `characters/beasts/wolf_{idle6,prowl8,gallop6,coil6,bite6,crouch4,leap6,landing4,recoil6,pant6,purify6,sit6}.webp` | Higgsfield, GPT Image 2.5 + Seedance 2.5 | THE PACK, FILMED WHOLE (2026-10-09): the owner's new wolf design re-plated onto chroma green and filmed in eleven takes off one start plate, every state cut at one scale and one floor line by `tools/fixcut.py`; plates, take sheets and the cut spec in `source/beasts/wolf2/`. Replaces every earlier wolf plate and strip |
| `characters/beasts/wolf_{snarl8,lunge6,thrash8,bay6,roll12,stalk10,charge8}.webp` | Higgsfield, Seedance 2.5 | THE PACK'S AGGRESSIVE SET (2026-11-15): the same wolf, from the same start plate, re-filmed in three takes — threat display / lunge / bite held and thrashed; hunting stalk / charge; thrown off its feet, the roll and the low snarl it comes up in. Each take is performed over a MOTION REFERENCE of a realistic wolf doing the same thing, and those three references were themselves generated with Higgsfield Seedance 2.5 (no freely licensed side-view footage of these behaviours was found; no third-party footage was used; the references are never shipped). Masters, reference sheets, prompts, job ids and the cut spec in `source/beasts/wolf3/`. `wolf_bite6` stays in use as the air snap a wolf at bay makes between bites |
| `characters/gravehorn/*.webp`, `source/gravehorn/*` | Higgsfield, GPT Image 2.6 | GRAVEHORN (2026-11-15): the Eye's rhino as a machine built on real white-rhinoceros anatomy — design plate and a body-and-heads sheet, fired against the stand-in rig (geometry only) and one cell of the Wolf King (finish only). Horns, leg segments, hoof and tail are cut from the design plate by `tools/ghparts.cjs`. The eye, the nozzle glow, the wind-up amber and phase two's molten seams are the game's own light. Job ids in `source/gravehorn/provenance.json`. |
| `characters/gravehorn/turn34.webp`, `characters/gravehorn/turn_front.webp`, `source/gravehorn/turn.webp` | Higgsfield, GPT Image 2.6 (1k, MEDIUM quality — credits) | GRAVEHORN'S TURN (2026-11-16, owner: "now it's just rotating as a simple paper leaf instead of actually rotating like a normal animal"): one plate of the same machine at three-quarter and head-on, fired against the design plate (job `0637ba68-7940-4ce1-b14a-3bb3aef167c6`), cut and anchored by `tools/ghturn.cjs`. The plate came back with a part-transparent haze: it is keyed at alpha >= 235 and opened. A HIGH-quality re-fire is on ART_QUEUE §2br. |
| `manhua/ch1/game/passage_b.webp`, `source/manhua/refire-2026-11/*` | Higgsfield, GPT Image 2.6 | THE PASSAGE, RE-DRAWN ON MODEL (2026-11-16, owner: "This one is for the hero that does not look like our hero from behind. He looks more like a ninja"): the panel fired again with the canon hero element embedded (job `d903567c-c576-40c9-89e7-8e268c53a9da`); the panel it replaces is kept beside it as `passage_b_before.jpg`. The other off-model panels are listed on ART_QUEUE §2bs. |
| `backgrounds/ring_{quarry,meadow,den,cave}.webp`, `source/gates/ring_*` | Higgsfield, GPT Image 2.6 | THE RING GATES (2026-11-15): the machine ring that stands at every walk-in passage — set in cut marble at the quarry, overgrown in the meadow, fanged and crowned with the pack's skull at the Wolf King's den, braced into a rock mouth in the caves. Fired against `gate_conduits.jpg` for finish only. The live field inside each ring, the lamps on its band and its light on the floor are the game's own, drawn behind and over the plate. Prompts and job ids in `source/gates/ring_prompts.json`. |
| `backgrounds/ring_conduit.webp`, `backgrounds/ring_conduit_vines.webp`, `source/gates/ring_conduit.webp`, `source/gates/vines_conduit.webp` | Higgsfield, GPT Image 2.6 | THE DOOR TO KINGDOM 2 (2026-11-25): the Conduits' own ring (cables wound round the band, knotted at the crown; fired against `gate_conduits.jpg` for finish and `ring_meadow` for format; job 5ac50bab) and the curtain of metal vines grown over it, in the ring's own frame (the arena's `clump_a` for material, `ring_meadow` for framing; job 0f4c9020). Cut by `tools/ringgate.cjs` and `tools/vinecut.py`; NULLFANG's roar tears the vines off in the game (`js/k2door.js`). |
| `characters/hero/swing/down.webp`, `hero/swing/down_{single,dual,joined}.webp`, `source/hero/plunge/*` | Higgsfield, GPT Image 2.6 | THE DIVE (2026-11-15): her down-strike as its own move — claws first, and the same dive with each blade point-down in her paws. Eight drawn cells a sheet (tuck, dive, two falling, landed, held, rising, standing), every one embedding her canon element, the blades copied from her own swing strips. The blue she falls in and the blue that comes back up where she lands are the game's own light, drawn over the plates. Prompts, job ids and the cut are in `source/hero/plunge/prompts.json`. |
| `characters/beasts/cheetah_{winded6,land4}.webp`, `characters/roster/*`, `characters/talon/*`, `characters/bat/flight6.webp`, `characters/sage/{walk8,exhale}.webp` | Higgsfield, GPT Image 2.5 + Seedance 2.5 | the pack's openings and the roster's filmed walks and flights, plus the minion's perch and the sage's exhale (ART_QUEUE §2cc-iii…vii, 2026-10-09); sources in `source/beasts/cycles/`, `source/roster/cycles/`, `source/talon/`, `source/bat/cycles/`, `source/sage/` |
| `backgrounds/ceil_*.jpg`, `backgrounds/lair_*.png`, `backgrounds/gate_city.jpg` | Higgsfield | ceiling tiers, guardian lairs, the city gate monument |
| boss parts atlases (per-guardian) | Higgsfield | restyled through `tools/bossparts.cjs`; see ART_BIBLE.md §3. NULLFANG's atlas refired 2026-09-03 into the corridor film's painted look, 16 parts in `source/beast/style_d/` (ART_QUEUE §2am) |
| `video/*.mp4` | Higgsfield | the intro films and cinematics |

### Generated audio — the score, the voices and the foley

Same declaration, same rule: everything below was **generated with Higgsfield**
and then normalised, trimmed, looped or cut by hand into the shipped file. None
of it samples a published recording, and nothing here is a performance by a
person. It is listed separately from the picture table only because it is
measured differently — a take is refused on peak level and loudness range
rather than on a contact sheet.

| Files | Generated | Notes |
|---|---|---|
| `music/mus_title.m4a`, `mus_meadows.m4a`, `mus_conduits.m4a`, `mus_foundry.m4a`, `mus_archives.m4a`, `mus_nest.m4a`, `mus_cache.m4a`, `mus_eye.m4a`, `mus_ending.m4a` | Higgsfield | the score: title, the six kingdoms and the ending (the comic intro's own track, mus_intro, retired 2026-12-06: the opening plays under her theme). Every track carries the same four-note falling motif. Normalised to −3 dBFS on encode, 128 kbps AAC so Safari decodes it |
| `music/mus_boss.m4a`, `mus_nullfang.m4a`, `mus_talonhost.m4a`, `mus_furnace.m4a`, `mus_glaciere.m4a`, `mus_prism.m4a`, `mus_mother.m4a`, `mus_alpha.m4a`, `mus_alphatame.m4a` | Higgsfield | one theme per guardian, plus the alpha duel and the tamed reprise |
| `music/mus_hero.m4a` | Higgsfield | HER motif (ART_QUEUE §2ae) — the rising five-note music-box line the score never had. Three takes fired, the flat one refused on loudness range (LRA 5.2 against 14.1), the keeper mastered to −14 LUFS. Leads the title slot |
| `characters/npc/mono/work_loop.webp` (robe backing) | derived | `tools/shroudback.cjs` fills the inside of the cable shroud that the key removed, behind the Higgsfield take; the keyed master is `assets/source/npc/mono/work_loop_keyed.webp`. No new art. |
| `sfx/vox/hzd_*.wav` | Higgsfield | HZD-99's own voice: the kiai that escalates with the combo, hurt, death, dash, jump, land, heal, evolution, the charge release. −17 LUFS, mono, trimmed to game length |
| `sfx/vox/roar_*.ogg`, `purr.ogg`, `win.ogg` | Higgsfield | the guardians' roars — each one its own animal — and her purr and win (the first-pass barks were retired for the `hzd_*.wav` set) |
| `vox/*.ogg` | Higgsfield | the machine folk speaking: eighteen lines, six characters, one voice each. Streamed, never decoded |
| `manhua/ch1/game/{cv_mouth,cv_walk,m_stalk}.webp` | Higgsfield, GPT Image 2.6 | CONTINUITY (2026-11-17, owner: "why images show me entering cave with marble holding my sword when i dont have it yet ?"): the two cave panels fired again with her hands empty, and one new panel of NULLFANG in his own gunmetal for the corridor meeting, which used to crop a white lion off page 14. Masters, the refused sworded versions and job ids in `source/manhua/refire-2026-11/`; what was looked at is recorded in `source/manhua/continuity.json`. |
| `manhua/ch1/game/c_bell.webp` | Higgsfield, GPT Image 2.6 | AFTER THE BELL, ON MODEL (2026-11-27, owner: "This is a wrong art"): her canon element, the broken CHIME of page 20 as the bell's design, the old panel for composition only (job `95a02b3d-68c4-470b-afd8-531d226eb6b9`); master in `source/manhua/refire-2026-11/c_bell.webp`. |
| `sfx/hz_*.ogg` | Higgsfield | her foley (§2ae): paired swings, the finisher, the volt burst, dash, the charge swell, the ready chime, jump and land (both replaced by CC0 recordings 2026-11-27 — see "The fight, recorded"), and five authored footstep pairs — metal, grass, rock, ice, and the Nest's roots. Gain-matched to −6 dB peak; near-silent takes refused on measurement and re-fired |
| `sfx/hz_evosting.ogg`, `hz_winsting.ogg` | cut from `mus_hero.m4a` | her motif quoted at her moments — the same five notes, not a soundalike |
| `sfx/fz_*.ogg` | Higgsfield | the foes' shared combat vocabulary (§2ae): three telegraph tiers, slam, phase, wave, spike, summon, wreck, part-break, the three elemental casts — plus a roar per guardian, picked at play time by who is roaring. Gain-matched to −4 dB peak |
| `sfx/hum_*.ogg` | Higgsfield | the NPC presence loops (§2ae): six ambient beds, each cut to a seamless three seconds with the tail crossfaded into the head. The cave keeps its synth on purpose — its line changes when the beacon is found |
| `manhua/ch1/p01.webp` … `p27.webp` | Higgsfield | THE MANHUA, chapter one, second edition (docs/MANHUA.md): 27 full-colour pages drawn from `docs/STORY_SCRIPT.md` §1–2 to the `manga-writing` skill — spoken lines, logs, signs and narrator cards verbatim, the game's UI told as narration — with every character anchored to elements made from the plates the game draws today (HZD-99, Ratchet, the crawler, the ivory NULLFANG, the quilled pack and its Alpha, the hooded sage, Chime, Old Servo, the shield guard); as-fired masters in `source/manhua/ch1/` (`*_asfired.jpg`, the refused first edition kept as `*_ed1_asfired.jpg`), exact prompts and every take in `source/manhua/ch1/prompts.json`; **generated with Higgsfield** |

Every one of these has a **synthesised floor underneath it** in `js/audio.js`.
That is a licensing fact as much as an engineering one: no shipped moment
depends on a generated file being present, so a take that ever had to be pulled
could be pulled.

**Rule for adding to this table:** a generated asset is not finished until it
has a line here and its as-fired original is in `assets/source/`, both in the
same commit as the asset itself.

## ui/skills/ — the skill reels (derived, 2026-11-29)

`ui/skills/*.webp` are not new art: each is the shipped game FILMED by `tools/skillreel.cjs` — her
fired strips, the slash sheet, the meadow and the wolf, all credited above — cropped round a move and
packed 6x3. Re-derived by the tool whenever a move changes (RULE ZERO).

## Integration notes

- The playable single-file build (`play.html`) still uses the procedural
  art/audio so it stays a small self-contained artifact.
- The multi-file build (`index.html` + `js/`) is where these assets get wired
  in: backgrounds as parallax image layers, music via an `<audio>`/WebAudio
  buffer path replacing or layering over the synth OST, SFX buffers replacing
  the synth effects one by one.
- Rule for any future additions to this folder: only CC0 or CC-BY (with the
  credit recorded here BEFORE committing); never "free for personal use",
  never ripped game assets.

## Hero voice cleanup — 2026-09-11

The existing hzd_atk2 recording has low-frequency rumble removed; hzd_yalla is pitch-shifted with preserved duration. Both keep mono output, a 0.78 peak ceiling, and smooth attack/tail fades. No new source recording or license was introduced. Original and result SHA-256 values and exact filters are in docs/AUDIO_POLISH.json.


### HZD-99 source-preserving delivery (2026-09-18)

The owner supplied the ChatGPT-generated hero PNGs inventoried in `source/hero/delivery-2026-09-18/supplied-inventory.json`. Sixteen new run frames were generated with OpenAI ChatGPT image generation using the approved guard as reference (`source/hero/delivery-2026-09-18/run{A,B,C,D}.png`). These hero assets are not Higgsfield generations. Source hashes and transformations are in the delivery manifest; see `docs/ART_IMPORT_2026-09-18.md`.

Recovered single/dual/joined weapon actions, claw variants, recharge and aerial actions, and the two additional effect sheets were generated with OpenAI ChatGPT image generation from the owner-supplied references. The unmodified inputs, recovered outputs and source-to-runtime mapping are archived under `source/hero/delivery-2026-09-18/`. Existing Higgsfield child-voice recordings are preserved; this delivery generates no new vocals.

## Nullfang motion and creature foley — 2026-10-04

`characters/beast/studio-*.webp` are frames from original Higgsfield Seedance 2.5 performances, anchored to this repository's Nullfang reference. No third-party game frames or recordings were used. Original takes and job IDs are retained under `assets/source/beast/studio-2026-10-04/`. The turn and the standing idle (`studio-turn.webp`, `studio-idle.webp`, 2026-11-13) are two further Seedance 2.5 takes started from frame 0.02 s of the pounce master; masters, prompts and job ids in `source/beast/studio-2026-11-13/`. All nine strips were re-derived that day to one tone curve (`source/beast/studio-2026-10-04/grade.json`); no pixel in them is hand-drawn. **Generated with Higgsfield.**

`sfx/nullfang/{step,coil,leap,swipe,land,hurt,roar,arrive,awake,breath}.ogg` are generated creature sound and foley from those same Higgsfield performances, trimmed to event timing, peak-normalized, and faded with `tools/lion-audio.py`. `audio-cuts.json` records exact source windows and timing. These are generated audio, not field recordings or a licensed Disney soundtrack.

`source/brand/appicon.png` — the app icon (HZD-99, bust, claw raised), Higgsfield GPT Image 2.6 from the canon HZD-99 element, 2026-11-14; prompt and job ids in `source/brand/jobs.json`. Every launcher icon and launch image in `ios/` and `android/` is cut from it by `tools/appicon.cjs`. **Generated with Higgsfield.** `aac/**` is a derived copy of `sfx/**/*.ogg` and `vox/*.ogg` (AAC, for devices that cannot decode Ogg) — no new recordings.

`characters/beast/studio-turn.webp` was re-filmed 2026-11-14 (Higgsfield Seedance 2.5; master `source/beast/studio-2026-11-13/turn2.mp4`), performed over a motion reference of a realistic lion turning round that was itself generated with Higgsfield Seedance 2.5 (`turn2-reference-lion.mp4`, archived, never shipped). No third-party footage was used. The first take stays in the archive as `turn.mp4`.

`characters/beast/studio-turn-front.webp` and `characters/beast/studio-turn-back.webp` (2026-12-05) are NULLFANG turning round through his face and through his back: two 16-pose sheets generated with OpenAI GPT image generation by the owner from the prompts in `docs/logbook/web/nullfang_turn.md` (references: his in-game start frame, the generated lion turn reference above, the shipped turn), archived as received in `source/beast/turn-gpt-2026-12-05/`, keyed and placed by `tools/nf-turn-cut.py`. No pixel is hand-drawn. **Generated with GPT.**

`characters/beast/studio-roar.webp` was re-filmed 2026-11-14 (Higgsfield Seedance 2.5, clean black, from the same standing frame; master `source/beast/studio-2026-11-13/roar.mp4`); the 2026-10-04 take it replaces stays in `source/beast/studio-2026-10-04/`.

`characters/agents/{tally,leash,undertow}/*.webp` — three of the Eye's agents, eight states each (2026-11-17): stills by Higgsfield GPT Image 2.6, walks filmed with Higgsfield Kling 4.0 Flash from each agent's own stand plate; masters, job ids and the cut in `source/agents/`. `tiles/platobj_{a,x,b}.webp` — deck objects for the city, the caves and the Conduits (GPT Image 2.6; `source/platforms/`, cut by `tools/platobj.cjs`). `characters/beasts/cheetah_down6.webp` — the cat folding down (Kling 4.0 Flash; `source/beasts/cycles/cheetah_down_take.jpg`). `characters/npc/mono/{resting,talk_1,talk_2}.webp` — the Oracle resting and speaking (GPT Image 2.6; `source/npc/mono/`). `characters/gravehorn/turn{34,_front,_rear,_tail}.webp` — GRAVEHORN's turn at 2k with the rear and tail-on views (GPT Image 2.6; `source/gravehorn/turn3.webp`, `turn_tail.webp`, cut by `tools/ghturn.cjs`). `manhua/ch1/game/ch2_b.webp` re-fired with UNDERTOW's own figure (`source/manhua/refire-2026-11/`). **Generated with Higgsfield.** No third-party artwork or footage was used.
| `tiles/platpalm_a.webp`, `source/platforms/palms_a.webp` | Higgsfield, GPT Image 2.6 | the meadow's ledges as small metal palms (2026-11-25): three palms with level crowns, narrow, medium and wide, on one transparent sheet, the arena's clump given for material only; cut and measured by `tools/palmcut.py`; job f03d9fbf |

`manhua/ch1/game/{passage_a,cv_mouth,cv_walk,d_door,d_walk,f_blade,f_strike,fight_a,break_a,f_walk,s_ring,sage_rev,s_cell,s_cleanse}.webp` were re-fired 2026-11-17 (Higgsfield GPT Image 2.6) so the hero, NULLFANG and TALLYMAN are on model; masters, the refused panels and job ids in `source/manhua/refire-2026-11/`. **Generated with Higgsfield.** (`m_down`, her lying in the scrap after his swipe, was deleted 2026-11-30 with the swipe: the meeting no longer touches her.)

`manhua/ch1/game/{d_walk,d_door,d_road}.webp` — the road pages, which played as she stepped out of the service bay — were taken out of the game 2026-11-19 on the owner's word (comics only from the city gate on) and moved, unchanged, to `source/manhua/ch1/game/retired-bay/`.

`characters/agents/{slag,redact,lapid,pupil}/*.webp` — the other four of the Eye's agents (SLAGFATHER, REDACTOR, LAPIDARY, PUPIL), eight states each (2026-11-17): stills by Higgsfield GPT Image 2.6, walks filmed with Higgsfield Kling 4.0 Flash from each agent's own stand plate; masters, job ids and the cut in `source/agents/`. **Generated with Higgsfield.**

`characters/agents/tally/rig/*.webp` — TALLYMAN's body as seven separate parts for the rig (2026-11-17, Higgsfield GPT Image 2.6 against his own stand plate; master `source/agents/tally/parts_asfired.webp`, cut by `tools/agentparts.cjs`). **Generated with Higgsfield.**
`characters/beast/studio-rear.webp` — NULLFANG rearing on his hind legs, two swats and the slam (2026-11-21, Higgsfield Seedance 2.5 from his own standing frame over a generated real-lion motion reference; masters and jobs in `source/beast/studio-2026-11-21/`, cut by `tools/lion-studio.py`). **Generated with Higgsfield.**
`sfx/nullfang/lion/{roar1,roar2,roar3,roar_big,grunt1,grunt2,grunt3}.ogg` — NULLFANG's voice: cut from **"Lion loud.mp3" by Bidone** (Freesound 69570, a field recording of a lion's roar bout), **CC0 1.0** — https://freesound.org/s/69570/ . Master in `source/audio/lion/` with the CC0 compilation "G12-47-Lions Roaring" by craigsmith (Freesound 437980), kept as an alternate. Real recordings, not generated.
`backgrounds/gate_city.jpg` re-fired 2026-11-20 — the city gate in armour plate, rust and hydraulic hinges, its own old plate as the composition reference (Higgsfield GPT Image 2.6, job `f2147536-ce5b-4e5c-a7dd-3a76b12c8f64`; master `source/gates/gate_city_asfired.jpg`). **Generated with Higgsfield.**
`characters/agents/tally/hit{high,low}.webp` — TALLYMAN struck and staggered (2026-11-20, Higgsfield GPT Image 2.6 against his own stand plate; masters `source/agents/tally/hit{high,low}_asfired.jpg`, cut by `tools/plate.cjs`). **Generated with Higgsfield.**

## The Alpha's voice and the struck-metal hits — 2026-11-20

`sfx/alpha/howl.ogg` — a real wolf: National Park Service recording, Denali National Park
(`nps.gov/subjects/sound/sounds-wolf.htm`, `nri-WolfDENA.mp3`), a work of the U.S. Government,
public domain. Cut and level-normalised; master `source/audio/alpha/nps_wolf_dena.mp3`.

`sfx/alpha/howl_far.ogg` — real wolves: National Park Service recording, Yellowstone National Park,
25 December 2013 (`yell-YELLWolvesDec252013.mp3`, the park's sound library), public domain. Cut,
low-passed and normalised; master `source/audio/alpha/nps_yell-YELLWolvesDec252013.mp3`.

`sfx/alpha/{bark,snap,bite,claw,leap,growl,fury,rend}.ogg` were generated wolf foley (Higgsfield,
Mirelo) until 2026-11-27; the owner asked for real recordings ("I asked for real sound effects for
wolves and attacks and fights") and they are now cut from the CC0 recordings below. The generated
masters (`source/audio/alpha/hf_{bark,snap,bite,claw,leap,growl,fury,rend}.mp3`) were deleted.

## The fight, recorded — 2026-11-27

Every file below is cut by `tools/fight-audio.py` (layers, cut points and levels in the script;
`source/audio/fight/cuts.json`) from **CC0 1.0** recordings on Freesound, archived unchanged (the
public HQ previews) in `source/audio/fight/` with `SOURCES.json`. Real recordings, never generated or
synthesised.

| file | made from | source |
|---|---|---|
| `sfx/alpha/bark.ogg` | three barks | **"Large Dog Aggressive Bark.mp3" by mrrap4food** — https://freesound.org/people/mrrap4food/sounds/619045/ |
| `sfx/alpha/growl.ogg` | a held growl | the same recording (619045) |
| `sfx/alpha/snap.ogg` | teeth, with a snarl under them | **"Dog Teeth Clattering Clicking" by qubodup** — https://freesound.org/people/qubodup/sounds/841350/ ; **"R01-63-Dog Snarling and Attacking.wav" by craigsmith** — https://freesound.org/people/craigsmith/sounds/479633/ |
| `sfx/alpha/bite.ogg` | teeth and a snarl | 841350 and 479633, as above |
| `sfx/alpha/claw.ogg` | a swipe through air over a claw on metal | **"Swish Swipe Short" by Qvantor** — https://freesound.org/people/Qvantor/sounds/877976/ ; **"metal plate scratch and hit" by Ridderick** — https://freesound.org/people/Ridderick/sounds/707638/ |
| `sfx/alpha/rend.ogg` | claws raking metal | 707638 and 877976, as above |
| `sfx/alpha/leap.ogg` | a dog's push off, a snarl | **"Dog Jumps Off Tree On Grass" by qubodup** — https://freesound.org/people/qubodup/sounds/827435/ ; 479633 |
| `sfx/alpha/fury.ogg` | a long snarl and a bark | **"Angry Dog" by CmdRobot** — https://freesound.org/people/CmdRobot/sounds/439535/ ; 619045 |
| `sfx/alpha/quake.ogg` | a heavy body falling on dirt | **"BODY FALL - V HVY - DIRT" by leonelmail** — https://freesound.org/people/leonelmail/sounds/504626/ |
| `sfx/alpha/step1.ogg`, `step2.ogg` | heavy steps | **"Heavy steps on gravel.wav" by IlMotografo** — https://freesound.org/people/IlMotografo/sounds/679108/ |
| `sfx/alpha/yelp.ogg` | a dog's yelp | **"Dog's Yelping 7" by unfa** — https://freesound.org/people/unfa/sounds/160478/ |
| `sfx/hz_jump.ogg` | cloth and a boot's push off rock (replacing the generated take of 2026-08-26) | **"Jacket/Cloth Rustle 9" by brandondelehoy** — https://freesound.org/people/brandondelehoy/sounds/494797/ ; **"Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav" by Nox_Sound** — https://freesound.org/people/Nox_Sound/sounds/558477/ |
| `sfx/hz_land.ogg` | a landing on rock (replacing the generated take) | 558477, as above |
| `sfx/foley/swing1.ogg`, `swing2.ogg` | a sword through air: the crystal blade | **"Sword Swing 1"** and **"Sword Swing 3" by Nomagician** — https://freesound.org/people/Nomagician/sounds/840716/ , https://freesound.org/people/Nomagician/sounds/840717/ |
| `sfx/foley/swish.ogg` | a short swish | 877976, as above |
| `sfx/foley/clash1.ogg`, `clash2.ogg` | steel on steel | **"Sword_Clash (7).wav" by JohnBuhr** — https://freesound.org/people/JohnBuhr/sounds/326868/ ; **"Sword clash 1.wav" by spycrah** — https://freesound.org/people/spycrah/sounds/471095/ |
| `sfx/cat/hiss1.ogg`, `hiss2.ogg` | a cat's hiss | **"Cat Hissing" by aunrea** — https://freesound.org/people/aunrea/sounds/485952/ ; **"catHisses1.wav" by Zabuhailo** — https://freesound.org/people/Zabuhailo/sounds/146963/ |

`sfx/hits/*.ogg` — 45 impacts (metal, plate, tin, glass, bell, punch, soft, generic; three takes
each) from **Impact Sounds** by Kenney (www.kenney.nl), CC0 1.0 — no attribution required, given
anyway. Licence: `source/audio/kenney-impact/License.txt`.

## The Silt Mire — Kingdom 2's swamp (2026-11-21)

| file | source | notes |
|---|---|---|
| `backgrounds/swamp_far.jpg`, `swamp_wallow.jpg`, `swamp_outfall.jpg` | Higgsfield, GPT Image 2.6 | the Mire's three paintings, fired against `gate_conduits.jpg` and `cave_mouth_a.jpg` as style references only; as-fired in `source/swamp/2026-11-21/` |
| `characters/swamp/culvert.webp`, `raft.webp`, `dragonfly.webp`, `mosquito.webp`, `bilge.webp` | Higgsfield, GPT Image 2.6 | the drain culvert (the kingdom's door), Bilge's raft, the insects, and Bilge the robot frog ferryman; keyed by `tools/plate.cjs` |
| `characters/swamp/bilge_pole.webp`, `bilge_talk.webp` | Higgsfield, Kling 3.0 Turbo | Bilge's two loops, filmed from his plate, cut by `tools/vidstrip.cjs`; takes in `source/swamp/croc-takes/` |
| `characters/croc/*.webp` | Higgsfield, GPT Image 2.6 (design) + Kling 3.0 Turbo (takes) | MIREJAW, the swamp crocodile: the design fired against NULLFANG's start frame for material only, then eleven filmed takes of it performing a real crocodile's high walk, swim, crushing bite, leaping strike, tail slam, bellow, hurt and collapse; cut by `tools/lion-studio.py` (cell 640x300, envelope 520x140, one grade). His whole move set (2026-11-22, `docs/SPECIES_MOVESET.md`): run, turn, notice, crouch, land, threat gape, daze and the death roll are each their own take (the first roll, a twist, and a rise that stood still were refused); every job in `source/swamp/jobs.json` |
| `music/mus_swamp.m4a`, `mus_mirejaw.m4a` | Higgsfield, Sonilo | the Mire's zone loop and the crocodile's fight cue, mastered to −17 / −15 LUFS; as-fired in `source/music/` |
| `sfx/swamp/mj_bellow.ogg` | **U.S. National Park Service**, "Alligator" (American alligator, Everglades National Park) — https://www.nps.gov/subjects/sound/sounds-alligator.htm | **public domain** (U.S. federal work). MIREJAW's phase-two bellow |
| `sfx/swamp/mj_growl.ogg` | **"G12-01-Alligator Growl" by craigsmith** — https://freesound.org/people/craigsmith/sounds/437933/ | **CC0 1.0** |
| `sfx/swamp/mj_hiss.ogg` | **"S27-21 Alligator hiss twice" by craigsmith** — https://freesound.org/people/craigsmith/sounds/675513/ | **CC0 1.0**. His warning |
| `sfx/swamp/mj_snap.ogg` | **"Jaw or teeth bite at air" by Wigglesworth** — https://freesound.org/people/Wigglesworth/sounds/830093/ layered under **"Rock Splash" by Fission9** — https://freesound.org/people/Fission9/sounds/583348/ | both **CC0 1.0**. No free recording of a crocodile's jaws exists; this is real teeth over a real heavy splash, layered, not synthesized |
| `sfx/swamp/mj_splash.ogg` | **"5 meters dive" by bruno.auzet** — https://freesound.org/people/bruno.auzet/sounds/529794/ | **CC0 1.0**. The eruption out of the water |
| `sfx/swamp/k2_splash.ogg` | **"Rock Splash" by Fission9** — https://freesound.org/people/Fission9/sounds/583348/ | **CC0 1.0**. Her falling in |
| `sfx/swamp/mj_slap.ogg` | **"water splashes big hand slaps spray and wave" by kyles** — https://freesound.org/people/kyles/sounds/637974/ | **CC0 1.0**. The tail slam |
| `sfx/swamp/k2_amb.ogg` | **"Froggy Swamp at Night" by flumpytripod** — https://freesound.org/people/flumpytripod/sounds/828795/ | **CC0 1.0**. Frogs and crickets under the score |
| `sfx/swamp/k2_mosq.ogg` | **"Mosquito, buzzing around bathroom" by TRP** — https://freesound.org/people/TRP/sounds/717891/ | **CC0 1.0** |
| `sfx/swamp/k2_punt.ogg` | **"Punting on Cam water lapping 2" by itinerantmonk108** — https://freesound.org/people/itinerantmonk108/sounds/700576/ | **CC0 1.0**. The raft's pole |
| `sfx/swamp/pr_bite1.ogg`, `pr_bite2.ogg`, `pr_bite3.ogg` | **"Jaw or teeth bite at air" by Wigglesworth** — https://freesound.org/people/Wigglesworth/sounds/830093/ over **"water splashes big hand slaps spray and wave" by kyles** — https://freesound.org/people/kyles/sounds/637974/ (and, in the third, **"Rock Splash" by Fission9** — https://freesound.org/people/Fission9/sounds/583348/) | all **CC0 1.0**. The piranhas' bites, teeth pitched up a little, the water under them (`tools/piranha-audio.py`) |
| `sfx/swamp/pr_fin.ogg` | **kyles**, the same hand slaps on water (CC0 1.0), one small slap pitched up | the fin cutting the surface: the leap's tell |
| `sfx/swamp/pr_leap.ogg`, `pr_back.ogg` | **"Rock Splash" by Fission9** (CC0 1.0), its plunge and its slosh, pitched up | a piranha breaking the surface, and falling back |
| `sfx/swamp/pr_chatter.ogg` | **"Dog Teeth Clattering Clicking" by qubodup** — https://freesound.org/people/qubodup/sounds/841350/ (CC0 1.0), low-passed | the school's teeth round her in the water |

Masters (the public preview MP3s) and `SOURCES.json` with every page and licence are in `source/audio/swamp/`. Real recordings, never oscillators.

## The water and the melt — every liquid in the game (2026-11-30)

The owner: "water that has lines in it instead of actual water texture with water effects" and "splashing
sounds, ripple in the water when I walk on, or splashes, all of that. I need juice to be in the game for
all kingdoms." Drawn by `js/water.js`.

| file | source | what |
|---|---|---|
| `fx/water/body_a.webp`, `body_b.webp`, `shafts.webp`, `surf.webp` | Higgsfield, GPT Image 2.6 (the owner's run, 2K) — `source/logbook/water/env_surface_0.webp`, `env_surface_1.webp` | the water's two drifting body layers, its light shafts and the band of waves its surface is drawn from; cut, made seamless and sized by `tools/waterfx.py` (scale, fade and alpha only) |
| `fx/water/splash_0.webp`, `splash_1.webp` | Higgsfield, GPT Image 2.6 — `source/logbook/water/vfx_splash_0.webp`, `vfx_splash_1.webp` | each splash still keyed off its black and cut into eight frames (thrown up from its foot, then thinning and falling back) by `tools/waterfx.py`; a stand-in until the sequences on `docs/logbook/web/waterfx.md` are fired |
| `fx/water/flot_{drum,lid,crate,buoy,elbow,plank}.webp` | Higgsfield, GPT Image 2.6 — `source/logbook/water/env_flotsam_0.webp` | the flotsam on SW7's current, each object cut out on its own alpha |
| `fx/water/melt_body.webp`, `melt_surf.webp` | derived from the same surface plates | the Foundry's melt: the plates' structure gradient-mapped to molten iron by `tools/waterfx.py`, a stand-in until the molten plate on `docs/logbook/web/waterfx.md` is fired |
| `sfx/water/aq_wade1-4.ogg`, `aq_wade5.ogg` | **"Wading in Shallow Water.wav" by ryansitz** — https://freesound.org/people/ryansitz/sounds/342932/ ; **"Splashing Footsteps Shallow Water" by ChristopherJngs** — https://freesound.org/people/ChristopherJngs/sounds/861369/ | **CC0 1.0**. Her strokes in the water |
| `sfx/water/aq_in1-3.ogg`, `aq_in4.ogg` | **"Foley_Natural_Water_Jump_Mono.wav" by Nox_Sound** — https://freesound.org/people/Nox_Sound/sounds/585744/ ; **"5 meters dive" by bruno.auzet** — https://freesound.org/people/bruno.auzet/sounds/529794/ | **CC0 1.0**. Her falling in |
| `sfx/water/aq_out1-3.ogg` | **"water movement body step out of pool splash drips" by kyles** — https://freesound.org/people/kyles/sounds/637948/ (the third with a lap of 637206 under it) | **CC0 1.0**. Her climbing out |
| `sfx/water/aq_breach1-3.ogg` | **"Fish Jumping Splash 1.wav"** and **"Fish Jumping Splash 2.wav" by paulprit** — https://freesound.org/people/paulprit/sounds/507092/ , https://freesound.org/people/paulprit/sounds/507091/ | **CC0 1.0**. A fish breaking the surface (among the piranhas' leap takes) |
| `sfx/water/aq_bob1-3.ogg` | **"boat knocks fiberglass water laps on hull" by kyles** — https://freesound.org/people/kyles/sounds/637206/ | **CC0 1.0**. A float taking her weight |
| `sfx/water/aq_strike1-2.ogg` | **"water splashes big hand slaps spray and wave" by kyles** — https://freesound.org/people/kyles/sounds/637974/ | **CC0 1.0**. Her blade into the water |
| `sfx/water/amb_aqlap.ogg` | **"Water lapping gurgling under dock 05" by TRP** — https://freesound.org/people/TRP/sounds/574869/ | **CC0 1.0**. Looped near the water |
| `sfx/water/amb_aqunder.ogg` | **"Ambiance_Underwater_Stereo.wav" by Nox_Sound** — https://freesound.org/people/Nox_Sound/sounds/482116/ | **CC0 1.0**. Looped, low-passed, while she is in it (the score steps back) |
| `sfx/water/aq_bubble1-3.ogg`, `amb_aqmelt.ogg` | **"Hot Bubbling Mud" by Breviceps** — https://freesound.org/people/Breviceps/sounds/456806/ | **CC0 1.0**. The melt's boil and its bubbles |
| `sfx/water/aq_sizzle1-2.ogg` | **"ShovelSizzle8_mod.MP3" by rabban625** — https://freesound.org/people/rabban625/sounds/436470/ | **CC0 1.0**. What touches the melt |
| `sfx/water/aq_fire1-2.ogg` | **"fire-whoosh.wav" by hnhnh** — https://freesound.org/people/hnhnh/sounds/244926/ with 585744 / 529794 pitched down under it | **CC0 1.0**. The fire the melt throws up |

Masters (the public preview MP3s, unchanged) and `SOURCES.json` with every page and licence are in `source/audio/water/`; the cuts and each one's measured loudness in `source/audio/water/cuts.json` (`tools/water-audio.py`). Real recordings, never oscillators.

## The sewer — UNDERTOW's caves in the robot world (2026-11-24)

| file | source | what |
|---|---|---|
| `backgrounds/sewer_gallery.jpg`, `sewer_tunnel.jpg`, `sewer_cistern.jpg` | Higgsfield, GPT Image 2.6 | the sewer's three paintings; as-fired in `source/sewer/2026-11-24/` |
| `characters/sewer/hatch.webp` | Higgsfield, GPT Image 2.6 | the rusty floor hatch in four states, closed to thrown open, sunk in a smashed stretch of floor with the shaft cut down below (2026-11-25; the first, standing sheet is kept in `source/sewer/2026-11-24/`); as fired in `source/sewer/2026-11-25/` |
| `characters/hero/hatch_{bare,single,dual,joined}.webp` | Higgsfield, GPT Image 2.6 | HER, OPENING IT: crouch, strain, lift, push, look, hop, air, drop — one sheet per blade, from her canon element; cut by `tools/stepstrip.cjs --feet` |
| `characters/sewer/smith.webp`, `smith_talk.webp` | Higgsfield, GPT Image 2.6 (design) + Kling 3.0 Turbo (take) | Rivet the pipe-smith, and his loop cut by `tools/vidstrip.cjs`; take in `source/sewer/takes/` |
| `characters/sewer/skin.webp`, `shell_side.webp`, `shell_back.webp` | Higgsfield, GPT Image 2.6 | MIREJAW's shed skin and the hide shell made of it |
| `music/mus_sewer.m4a` | Higgsfield, ElevenLabs Music v2.5 | the sewer's zone loop, mastered to −17 LUFS; as-fired in `source/music/mus_sewer_asfired.mp3` |
| `sfx/sewer/sw_creak.ogg` | **"gate big rusty metal door garage open heavy creak rattle" by kyles** — https://freesound.org/people/kyles/sounds/637583/ layered over **"Manhole Cover Moving" by WolfpackBrickfilms** — https://freesound.org/people/WolfpackBrickfilms/sounds/708772/ | both **CC0 1.0**. The hatch's groan and scrape |
| `sfx/sewer/sw_clang.ogg` | **"door metal big heavy close kinda slam thud echo offmic" by kyles** — https://freesound.org/people/kyles/sounds/406197/ | **CC0 1.0**. The lid falling open; Rivet's hammer |
| `sfx/sewer/sw_amb.ogg` | **"StormSewer" by klangfabrik** — https://freesound.org/people/klangfabrik/sounds/123721/ | **CC0 1.0**. Water running through the tunnels under the score |

Masters (the public preview MP3s), the alternates and `SOURCES.json` with every page and licence are in `source/audio/sewer/`. Real recordings, never oscillators.

`fx/boss/*.webp` — the bosses' attack effects (2026-11-24): frames of original Higgsfield Seedance 2.0 Mini clips generated on black for this game (masters, briefs and job ids in `source/vfx/boss-2026-11-24/`), cut by `tools/vfxstrip.py`. AI-generated; no third-party footage or game assets were used.

`fx/grass/grass_meadow.webp`, `fx/grass/grass_frond.webp`, `fx/grass/grass_reed.webp` — the grass (2026-11-25; the swamp's reeds 2026-11-30): "grass blades alpha card texture (side view)" (`vegetation_grass_card_03.png`) by **para**, OpenGameArt, https://opengameart.org/content/grass-blades-alpha-card-texture-side-view — **CC0** (public domain). The owner asked for a free library's grass. Archived unchanged in `source/grass/`; tinted to the meadow's yellow-green, the Nest's violet and the swamp's moss-and-reed olive and halved by `tools/grasstint.py`; drawn as bending columns by `js/grass.js`.

`fx/insects/butterfly.webp`, `fx/insects/moth.webp`, `fx/insects/dragonfly.webp` — the insects (2026-11-25): original Higgsfield images (gpt_image_2_6) generated for this game — a mechanical butterfly, moth and dragonfly from above on black. Masters in `source/insects/`; keyed, cut symmetrically about the body and shrunk by `tools/bugcut.py`; flown by `js/insects.js`.

`ui/skilltree/frame.webp`, `ui/skilltree/socket.webp`, `ui/skilltree/card.webp` — her skill trees' frame, node sockets and card (2026-11-26): **"Assets: UI Minimalism SciFi" by Wenrexa**, OpenGameArt, https://opengameart.org/content/assets-ui-minimalism-scifi — **CC0** (public domain). The owner asked for open-source skill-tree art that fits the game; this kit's dark slate panels with teal edges are the game's own colours. Its `MainPanel01.png`, `Button07.png` and `MainPanel03.png` are archived unchanged in `source/ui/skilltree/` and converted to webp; drawn by `js/packtree.js` (the creatures in the sockets are cut from the game's own filmed wolf and Alpha strips).

`ui/menu/card.webp`, `cardDim.webp`, `row.webp`, `rowOn.webp`, `slot.webp`, `slotOn.webp`, `title.webp`, `grid.webp`, `tall.webp` — her character menu's cards, rows, sockets, title bar and grid (2026-11-28): the same **"Assets: UI Minimalism SciFi" by Wenrexa**, OpenGameArt, https://opengameart.org/content/assets-ui-minimalism-scifi — **CC0** (public domain). `SelectPanel03`, `SelectPanel01`, `Button01`, `Button16`, `Button03`, `Button02`, `TitlePanel01`, `Grid` and `MainPanel02` are archived unchanged in `source/ui/menu/`; drawn by `js/charmenu.js`.

`ui/menu/swordSingle.webp`, `ui/menu/swordJoined.webp` — the crystal sword and the joined blade in the menu's weapon socket: the game's own canon plates (`source/crystal/crystal_single.jpg`, `crystal_double.jpg`, Higgsfield), cropped to the blade, nothing generated (registered in `source/weapons/canon.json`).

`characters/gear/blade_single.webp`, `blade_joined.webp` — the same two blades cut out of those menu pictures by `tools/bladecut.py` (2026-11-29): the blade alone, no glow, carried on her back in the Gear portrait. Nothing generated.

`fonts/cinzel-latin.woff2`, `fonts/cinzel-latin-ext.woff2` — **Cinzel** by Natanael Gama (The Cinzel Project Authors, https://github.com/NDISCOVER/Cinzel), **SIL Open Font License 1.1** (`fonts/Cinzel-OFL.txt`), the Google Fonts woff2 subsets, unmodified; the character menu's page names.


## THE HUM — its foes and the agent SMOKER (2026-11-28)

The insects and SMOKER are drawn in code as stand-ins until their Higgsfield art is fired (the owner, 2026-11-28); nothing of theirs is generated. What they SOUND like is recorded: cut by `tools/hum-audio.py` (cuts in `source/audio/hum/cuts.json`) into `sfx/hum/*.ogg` from **CC0 1.0** recordings on Freesound, archived unchanged (the public preview MP3s) in `source/audio/hum/` with `SOURCES.json` — every page, author and licence, each licence read on the sound's own page.

| file | what | source (all **CC0 1.0**) |
|---|---|---|
| `sfx/hum/bee1.ogg` | the worker's wings | **"Insects - Bee; Honeybee, Buzz, Close Perspective" by TheKingOfGeeks360** — https://freesound.org/people/TheKingOfGeeks360/sounds/846433/ |
| `sfx/hum/bee2.ogg` | the worker's wings, another bee | **"Bee buzzing.wav" by DrDufus** — https://freesound.org/people/DrDufus/sounds/462875/ |
| `sfx/hum/wasp.ogg` | the lancer's hover and aim | **"Wasp Buzzing 02" by loganzsound** — https://freesound.org/people/loganzsound/sounds/856766/ |
| `sfx/hum/dive.ogg` | the lancer's dive | **"Wasp Wings 2" by Wakerone** — https://freesound.org/people/Wakerone/sounds/398487/ |
| `sfx/hum/sting.ogg` | the sting going into the floor | **"Porre_Stabbing_Knife_Various.wav" by LamaMakesMusic** — https://freesound.org/people/LamaMakesMusic/sounds/403532/ |
| `sfx/hum/nurse.ogg` | the nurse | **"Bumblebee" by Breviceps** — https://freesound.org/people/Breviceps/sounds/466795/ |
| `sfx/hum/spit.ogg`, `wax.ogg` | the grub's spit, the wax landing | **"squelch_3" by QuantumFellow** — https://freesound.org/people/QuantumFellow/sounds/734836/ ; **"Squelching SFX [6]" by SoundDesignForYou** — https://freesound.org/people/SoundDesignForYou/sounds/649982/ |
| `sfx/hum/skit1.ogg`, `skit2.ogg` | the spiders' legs | **"Cockroaches scurrying and scratching within a cage" by ThabzMalik** — https://freesound.org/people/ThabzMalik/sounds/767054/ |
| `sfx/hum/silk.ogg` | the dangler's drop and swing on its thread | **"Foley_Whoosh_Rope_Mono.wav" by Nox_Sound** — https://freesound.org/people/Nox_Sound/sounds/473583/ |
| `sfx/hum/snap.ogg` | the thread cut | **"Guitar string snap or breaks - various sounds" by khenshom** — https://freesound.org/people/khenshom/sounds/537084/ |
| `sfx/hum/puff.ogg`, `douse.ogg` | SMOKER's smoke, and the smoke going out | **"Steam/hiss" by wubitog** — https://freesound.org/people/wubitog/sounds/234782/ (douse layered with 571330) |
| `sfx/hum/bank.ogg` | THE SMOKE BANK rolling out | **"G39-24-Steam Hiss.wav" by craigsmith** — https://freesound.org/people/craigsmith/sounds/438641/ |
| `sfx/hum/chain1.ogg`, `chain2.ogg` | the censer's chain swung | **"chain" by Nireesa** — https://freesound.org/people/Nireesa/sounds/871608/ ; **"Chain rustle" by Mafon2** — https://freesound.org/people/Mafon2/sounds/347820/ |
| `sfx/hum/clank.ogg` | the censer struck | **"Metal chain set down on hard floor.wav" by 99021905683** — https://freesound.org/people/99021905683/sounds/571330/ |

Real recordings, never oscillators. A blow on one of them is the game's existing Kenney impacts (`sfx/hits/`).
## THE HUM — the insects' voices and their silk (2026-11-28)

Every file below is cut by `tools/hum-boss-audio.py` (layers, cut points and rates in the script;
`source/audio/hum/cuts-bosses.json`) from **CC0 1.0** recordings on Freesound, archived unchanged (the public HQ
previews) in `source/audio/hum/` with `SOURCES.json` (each licence read off its page). Real recordings,
never generated or synthesised. The fights play them through `FIGHT_VOICE` (js/hum-bosses.js `HUM_VOICE`).

| file | what | source |
|---|---|---|
| `sfx/hum/wx_buzz.ogg`, `wx_tell.ogg` | WAXWARD's wings and the colony's anger (the ram, its rising warning) | **"Agressive Bees" by dlp_coasters** — https://freesound.org/people/dlp_coasters/sounds/462867/ ; **"Bee recorded individually \| Johanna" by felix.blume** — https://freesound.org/people/felix.blume/sounds/588533/ |
| `sfx/hum/wx_pass.ogg` | a bee passing close | 588533, as above |
| `sfx/hum/wx_wing.ogg` | wings thrown up (the lift, the buffet) | **"Wasp Wings 2" by Wakerone** — https://freesound.org/people/Wakerone/sounds/398487/ |
| `sfx/hum/wx_wax.ogg` | mandibles working the wax | **"180813 Wasp, scratching wood, collecting for nest" by TRP** — https://freesound.org/people/TRP/sounds/571097/ ; **"Foley_Leather_Stress_Mono.wav" by Nox_Sound** — https://freesound.org/people/Nox_Sound/sounds/559079/ |
| `sfx/hum/wx_sting.ogg` | the sting: a burst of wings over a point into stone | 462867 ; **"Garden pickaxe hitting rock" by Sadiquecat** — https://freesound.org/people/Sadiquecat/sounds/855629/ |
| `sfx/hum/web_snap.ogg`, `web_twang.ogg`, `web_creak.ogg` | a thread parting, a thread strung, silk under strain | **"rubber band snap.wav" by justinstroud** — https://freesound.org/people/justinstroud/sounds/180149/ ; **"Rubber Band Twang" by Qvantor** — https://freesound.org/people/Qvantor/sounds/882279/ ; 559079 |
| `sfx/hum/wd_hiss.ogg`, `wd_hiss2.ogg` | WIDOWLOOM's hiss: a real arthropod's (a Madagascar hissing cockroach), pitched down | **"Insects - Madagascar Hissing Cockroach, Several Hisses" by TheKingOfGeeks360** — https://freesound.org/people/TheKingOfGeeks360/sounds/811205/ |
| `sfx/hum/wd_steps.ogg` | her feet | **"10. Pasos de araña Spider steps.wav" by cabusta9** — https://freesound.org/people/cabusta9/sounds/443723/ |
| `sfx/hum/wd_bite.ogg` | her fangs | the swamp's archived **"Jaw or teeth bite at air" by Wigglesworth** (830093, CC0, `source/audio/swamp/`) with 811205 |
| `sfx/hum/vs_click.ogg`, `vs_click2.ogg`, `vs_step.ogg` | VENOMSPIRE's claws and legs | **"Crayfish clicking sound - out of water" by felix.blume** — https://freesound.org/people/felix.blume/sounds/867031/ |
| `sfx/hum/vs_hiss.ogg`, `vs_break.ogg` | its hiss, and the stages' hiss (pitched down to its size) | 811205, as above |
| `sfx/hum/vs_stab.ogg` | the stinger into stone | 855629 and 867031, as above |
| `sfx/hum/vs_dig.ogg`, `vs_emerge.ogg`, `vs_sweep.ogg` | the burrow, the burst up out of the sand, the sand-sweep | **"digging in sand" by DigPro120** — https://freesound.org/people/DigPro120/sounds/859916/ ; **"digging sand with hands.WAV" by schneidi67** — https://freesound.org/people/schneidi67/sounds/662864/ ; 855629 |

WAXWARD and WIDOWLOOM are drawn in code as stand-ins (`js/hum-rig.js`) until their parts sheets land
(docs/ART_QUEUE.md §2ci). VENOMSPIRE is drawn from the owner's articulated kit (below).

`source/logbook/**` — the character logbook (2026-11-29): original images generated for this game on Higgsfield (GPT Image 2.6) from the game's own plates as references; not shipped until the owner approves and they are cut into the game.

## THE JUICE — every body's own hit, fall and wind-up; her feet on every dry ground (2026-11-30)

The owner: "I need juice to be in the game for all kingdoms and enemies." Every take in `sfx/juice/` is cut by
`tools/juice-audio.py` (layers, cut points and rates in the script; `source/audio/juice/cuts.json`, with each
take's measured loudness) from **CC0 1.0** recordings on Freesound, archived unchanged (the public HQ preview MP3s)
in `source/audio/juice/` with `SOURCES.json` — every page, author and licence, each licence read on the sound's own
page (fetched by `tools/juice-fetch.py`). Real recordings, never oscillators. `js/juice.js` plays them through
`FIGHT_VOICE`, at the level each take's measured loudness asks for. Some takes also layer recordings already
archived and credited above (the hive's squelches, sand and cockroach; the fight's yelping dog, gravel steps, rock
jump, cloth, plate scratch and body fall) and the Kenney impacts (`sfx/hits/`).

| file | what | source (all **CC0 1.0**) |
|---|---|---|
| `sfx/juice/jg_*.ogg` | glass and crystal struck and shattered (PRISM, LENS, LATTICE) | **"neon tube smash explode shatter glass debris.flac" by kyles** — https://freesound.org/people/kyles/sounds/453499/ |
| `sfx/juice/ji_*.ogg` | ice struck and shattered (the rime coil, GLACIERE) | **"Breaking icicles 3" by AugustSandberg** — https://freesound.org/people/AugustSandberg/sounds/677717/ ; **"Ice crackles under pressure" by Wigglesworth** — https://freesound.org/people/Wigglesworth/sounds/838106/ |
| `sfx/juice/jc_*.ogg` | chitin: the hive's and the spiders' shells cracking | **"R21-39-Nut Shells Breaking.wav" by craigsmith** — https://freesound.org/people/craigsmith/sounds/481915/ ; **"Egg shell crunching" by greenlinker** — https://freesound.org/people/greenlinker/sounds/757512/ |
| `sfx/juice/jo_*.ogg` | the nest's ichor (the snare, MOTHER, the grub) | **"Step on a slug (Splat!) 1"**, **"Mud Splat"** by Breviceps — https://freesound.org/people/Breviceps/sounds/447929/ , https://freesound.org/people/Breviceps/sounds/445109/ ; **"Icky Worm Slime Monster" by qubodup** — https://freesound.org/people/qubodup/sounds/200279/ |
| `sfx/juice/js_*.ogg` | slag and embers (the blob, the kiln vent, FURNACE CHOIR, the moth) | **"Combust.wav" by GrimGrum** — https://freesound.org/people/GrimGrum/sounds/412558/ ; **"Water Poured onto a Burning Fireplace – Hissing Steam and Sizzling Embers" by bassimat** — https://freesound.org/people/bassimat/sounds/870180/ ; **"Rocks Crumbling from room or cave" by ALLANZ10D** — https://freesound.org/people/ALLANZ10D/sounds/155934/ |
| `sfx/juice/jm_*.ogg` | a machine coming apart; the breaker's sparks | **"Scrap metal dropping / crashing" by SamsterBirdies** — https://freesound.org/people/SamsterBirdies/sounds/587443/ ; **"Welding_1_short_bursts.wav" by ivolipa** — https://freesound.org/people/ivolipa/sounds/385993/ |
| `sfx/juice/jb_*.ogg`, `fz_tbell.ogg` | CHIME's break; FURNACE CHOIR's wind-up | **"Montbell (Bonshō) von Japan" by Vurca** — https://freesound.org/people/Vurca/sounds/397352/ |
| `sfx/juice/fz_tlion.ogg` | NULLFANG's wind-up | **"lion_mad.wav" by Brazilio123** — https://freesound.org/people/Brazilio123/sounds/663856/ |
| `sfx/juice/fz_thawk.ogg` | TALONHOST's wind-up | **"hawk.wav" by denalwa** — https://freesound.org/people/denalwa/sounds/582183/ |
| `sfx/juice/fz_tglass.ogg`, `fz_tice.ogg` | PRISM's wind-up; GLACIERE's (a frost ring under icicles cracking) | **"ANI - Wine glass - Rubbing 1a" by ani_music** — https://freesound.org/people/ani_music/sounds/198403/ ; 677717, as above |
| `sfx/juice/fz_tslime.ogg` | MOTHER's wind-up | 200279, as above |
| `sfx/juice/al_yelp2.ogg`, `al_fall.ogg`, `jx_*.ogg` | a wolf going down; a heavy body falling; an agent's robe | the fight's archived **"Dog Yelping" by unfa** (160478), **body fall** by leonelmail (504626), **cloth rustle** by brandondelehoy (494797) — `source/audio/fight/` |
| `sfx/juice/jf_grass_*.ogg` | her landing and dash on grass | **"Footsteps on grass" by ChloePieterse** — https://freesound.org/people/ChloePieterse/sounds/764531/ ; **"Footsteps and Scuffing Grass and Gravel" by DaniloSFX** — https://freesound.org/people/DaniloSFX/sounds/672743/ |
| `sfx/juice/jf_metal_*.ogg` | her landing and dash on a metal deck | **"Footsteps On Metal" by IENBA** — https://freesound.org/people/IENBA/sounds/834029/ ; the fight's plate scratch (707638) |
| `sfx/juice/jf_rock_*.ogg`, `jf_slag_*.ogg` | her landing, dash and (slag) steps on rock and cinder | **"Human jumping down to gravel w/ impact" by DeqstersLab** — https://freesound.org/people/DeqstersLab/sounds/819656/ ; the fight's gravel steps (679108) and rock jump (558477); 870180 |
| `sfx/juice/jf_ice_*.ogg` | her landing and dash on ice and snow | **"Snow Footsteps Crunch 1 Mono.wav" by JRWEntertainment** — https://freesound.org/people/JRWEntertainment/sounds/614137/ |
| `sfx/juice/jf_org_*.ogg` | her landing and dash on the nest | **"Muddy Boots" by Breviceps** — https://freesound.org/people/Breviceps/sounds/447928/ ; 447929 ; the hive's squelch (649982) |
| `sfx/juice/jf_silk_*.ogg` | her feet in the spider cave's silk | **"Peeling and Ripping Off Tape" by Jarebear1223** — https://freesound.org/people/Jarebear1223/sounds/618541/ |
| `sfx/juice/jf_sand_*.ogg` | her steps, landing and dash on sand | **"Footsteps wearing sneakers and jeans walking on dry sand in the desert" by felix.blume** — https://freesound.org/people/felix.blume/sounds/705743/ ; the hive's sand digging (859916, 662864) |

The debris that flies off a struck body and the dust her feet throw up are small code-drawn pieces (as the
game's sparks and scrap always were); the bigger impact and break pictures and the ground's dust are the
generated strips of `fx/juice/` (above), played over them.

## THE WAKE ROOM (2026-12-02/03)

The owner: "a light bulb in the room breaks ... we HEAR the machine starting up". Every take in `sfx/wake/` is cut
by `tools/wake-audio.py` (cut points in `source/audio/wake/cuts.json`) from **CC0 1.0** recordings on Freesound,
archived unchanged (the public HQ preview MP3s) in `source/audio/wake/` with `SOURCES.json`, each licence read on
the sound's own page. Real recordings, never oscillators; her trills and mew are pitched a touch up and given the
hall's short echo (`tools/wake-audio.py`).

| file | what it is | source |
|---|---|---|
| `sfx/wake/wk_bulb.ogg` | the bulb over the Cradle breaking | **"Light Bulb - Round Halogen - Breaking.wav" by R_Auten02** — https://freesound.org/s/167695/ |
| `sfx/wake/wk_arc.ogg` | the surge down the wire into the chair | **"ELECArc_Sparking Electricity Bed" by harrisonlace** — https://freesound.org/s/871766/ |
| `sfx/wake/wk_power.ogg` | the Cradle starting up, its gauge filling | **"Mech Power-up" by Breviceps** — https://freesound.org/s/557593/ |
| `sfx/wake/wk_trill.ogg` | her small wondering trill, looking round | **"Cat trills shortly (calm/quiet)" by CatPhony** — https://freesound.org/s/850104/ |
| `sfx/wake/wk_eyes.ogg` | her trill as her eyes come on | **"Cat trill 4" by MBPL** — https://freesound.org/s/668825/ |
| `sfx/wake/wk_mew.ogg` | her startled mew at the plug's spark | **"Kitten mewing / young baby cat meowing" by XxTamisxx** — https://freesound.org/s/735643/ |
| `sfx/wake/wk_unplug.ogg` | the cable pulled out of the back of her head, in the Cradle (2026-12-04) | **"Pulling the JACK Cable Plug" by qubodup** — https://freesound.org/s/163304/ |
| `sfx/wake/wk_cables.ogg` | the cables coming free of her and dropping against the Cradle (2026-12-04) | **"cable noise unplug plug back in.wav" by lyd4tuna** — https://freesound.org/s/453262/ |

The pictures of the wake (her five moves `characters/hero/wake_{seat,rise,unplug,steps,hatch}.webp`, the Cradle in four
states `characters/wake/cradle_*.webp`, the hall's planes `backgrounds/wake/`, its ground, wall and edging
`world/wake/`, its props and the hatch `characters/wake/`, the three effects `fx/wake/`) are generated (Higgsfield;
her moves and the Cradle's states are ChatGPT's verified takes from the CLAWBYTE-Art handoff), archived in
`source/logbook/{hero,cradle,wake}/` and cut by `tools/wakeart.py` — keyed, trimmed, scaled, nothing drawn.
Round 2 (`docs/logbook/web/wake_room2.md`, OpenAI GPT Image via ChatGPT, masters unchanged in `source/logbook/`): the
hanging bulb whole to broken `characters/wake/bulb.webp` (`wake/prop_bulb_0`), its burst with the arc down the cable
`fx/wake/burst.webp` (`wake/fx_bulb_burst_0`, light on black, added as light), the Cradle's gauge filling red to green
`fx/wake/gauge.webp` (`cradle/fx_gauge_green_0`, likewise), and the hatch from outside opening, the door she comes out
of on the road, `characters/wake/door_out.webp` (`wake/prop_door_out_0`) — each a 4x2 sheet cut on its own grid.

## THE BUTTON GLYPHS (2026-12-03)

| file | what it is | source |
|---|---|---|
| `ui/prompts/key_*.png`, `xb_*.png`, `touch_*.png` | the keyboard keys (with the two walking arrows as one cap, `key_arrows_h`, and Page Up/Down), the Xbox Series buttons, d-pad and left stick (any pad not a PlayStation one wears them), and the phone's gestures — tap, hold, the swipes, and the close cross (`touch_close`, Kenney's Flairs `flair_cross`) — as the prompts and the on-screen buttons show them (`js/glyphs.js`) | **"Input Prompts" (1.5A) by Kenney** (www.kenney.nl), **CC0 1.0** — https://opengameart.org/content/input-prompts ; originals and `License.txt` in `source/ui/prompts/kenney/` |
| `ui/prompts/ps_*.png` | the PlayStation (PS5) buttons, d-pad (`ps_12`-`ps_15`) and left stick, which Kenney's pack does not carry | **"Free Controller & Key Prompts" by Xelu** (Those Awesome Guys), **CC0 1.0** — https://thoseawesomeguys.com/prompts/ ; originals and `Readme.txt` in `source/ui/prompts/xelu/` |

Kept by `tools/prompt-glyphs.py`: only the glyphs a binding can name, each at 64 px.

- `fx/boss/glc_thunder_*`: Glaciere horn charge, branching lightning and ice shockwave, authored with ChatGPT ImageGen for CLAWBYTE. Original 4×2 sheets in `assets/source/vfx/glaciere-thunderbolt/`; derived with `tools/glaciere-thunder-media.py`.
- `sfx/glaciere/thunder_*`: original foley edits using the credited CC0 recordings already archived by the game: [Welding Bursts by IvoLipa](https://freesound.org/s/385993/), [Icicles Breaking by AugustSandberg](https://freesound.org/s/677717/), [Ice Crackles by Wigglesworth](https://freesound.org/s/838106/), and [Scrap Metal Crash by SamsterBirdies](https://freesound.org/s/587443/). No samples from other games, anime, or their scores.
- `sfx/glaciere/glc_{push,land0,land1,hoof0,hoof1,storm_tell,storm_gust0,storm_gust1}.ogg`: GLACIERE's hooves on the ice and her snowstorm (2026-12-03), original edits (cut, pitched, filtered, layered — nothing synthesised) by `tools/glaciere-storm-fx.py` of CC0 recordings the game already archives and credits above: **"Snow Footsteps Crunch 1 Mono.wav" by JRWEntertainment** (614137), **"Human jumping down to gravel w/ impact" by DeqstersLab** (819656), **"Footsteps On Metal" by IENBA** (834029), the boot's push off rock (558477), **"Swish Swipe Short" by Qvantor** (877976), **"Jacket/Cloth Rustle 9" by brandondelehoy** (494797) and **"Ice crackles under pressure" by Wigglesworth** (838106).
- `sfx/hoarfrost/hf_*.ogg`: HOARFROST's voice and foley (2026-12-04), original edits (cut, pitched, filtered, layered - nothing synthesised) by `tools/hoarfrost-audio.py` of CC0 1.0 recordings: its screech and its wind-up a real red-tailed hawk slowed to its size ([hawk.wav by denalwa](https://freesound.org/people/denalwa/sounds/582183/), archived by the juice); its wings [Giant Wings Flapping by shatterstars](https://freesound.org/people/shatterstars/sounds/572216/) and [Wings flapping by DigPro120](https://freesound.org/people/DigPro120/sounds/395242/) (both CC0 1.0, read on their own pages; the public HQ previews archived unchanged in `source/audio/hoarfrost/` with `SOURCES.json`); the dive, the rake and the beak [Swish short by Qvantor](https://freesound.org/s/877976/), [Sword Swing 1 by Nomagician](https://freesound.org/people/Nomagician/sounds/840716/) and the plate scratch by ridderick (707638); the impact and the feathers breaking [Breaking icicles 3 by AugustSandberg](https://freesound.org/people/AugustSandberg/sounds/677717/), [Ice crackles under pressure by Wigglesworth](https://freesound.org/s/838106/), DeqstersLab's gravel landing (819656) and JRWEntertainment's snow crunch (614137); its fall leonelmail's body fall (504626).

## TALONHOST'S FALCON REFERENCES (2026-12-07) — NOT SHIPPED

`source/reference/falcon/pf_*.jpg`: 36 photographs of real peregrine falcons (Falco peregrinus) from iNaturalist research-grade observations, chosen for their motion (stoop, power stroke, strike, bind and carry, mantling, braking, take-off), used only as references for the TALONHOST prompts in `docs/logbook/web/talonhost.md`; never shipped. Each photo's licence (CC0 1.0, CC BY 4.0 or CC BY-SA 4.0), photographer attribution, photo page and observation page are listed file by file in `source/reference/falcon/SOURCES.json`. `_study.jpg` is a labelled contact sheet of them.

## TALONHOST, THE ROBOT PEREGRINE (2026-12-09)

| file | what it is | source |
|---|---|---|
| `characters/talonhost/th_*.webp` | TALONHOST's fourteen moves and its thrown feather blade | **AI-generated** with ChatGPT (GPT Image) by the owner for CLAWBYTE, from the prompts in `docs/handoff/talonhost_gpt/PROMPTS.md`; originals in `source/logbook/talonhost/falcon_2026-12-09/`; keyed and cut by `tools/talon-cut.py` |
| `backgrounds/talon_aerie.webp` | THE AERIE, the top of a broken relay mast above the clouds | **AI-generated** with ChatGPT (GPT Image) by the owner for CLAWBYTE (prompt 017) |

Motion references for the prompts only (never in the art): the peregrine photos credited above (`source/reference/falcon/`).
